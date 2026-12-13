import * as THREE from 'three';
import {
  BlendFunction,
  ChromaticAberrationEffect,
  EffectComposer,
  EffectPass,
  NoiseEffect,
  Pass,
  RenderPass,
  ToneMappingEffect,
  ToneMappingMode,
  VignetteEffect,
} from 'postprocessing';
import { N8AOPostPass, type N8AOQualityMode } from 'n8ao';
import type { HeldItemView } from '../entities/heldItemView';
import type { ShadowQuality } from '../types/game';

export interface PostFxPresetConfig {
  useComposer: boolean;
  rendererToneMapping: THREE.ToneMapping;
  n8aoHalfRes: boolean;
  n8aoQualityMode: N8AOQualityMode;
}

export interface DangerPostFxValues {
  vignetteDarkness: number;
  noiseOpacity: number;
  aberrationX: number;
  aberrationY: number;
}

/**
 * Resolves single-ownership AgX tone-mapping & EffectComposer preset per quality tier.
 * Hardware `medium` / `high` run EffectComposer + ToneMappingEffect(AGX) with
 * `renderer.toneMapping = THREE.NoToneMapping`, whereas `off` or software WebGL
 * fallback render directly with `THREE.AgXToneMapping`.
 */
export function resolvePostFxPreset(
  quality: ShadowQuality,
  isSoftwareRenderer: boolean,
  forceAllowComposer = false,
): PostFxPresetConfig {
  if (quality === 'off' || (isSoftwareRenderer && !forceAllowComposer)) {
    return {
      useComposer: false,
      rendererToneMapping: THREE.AgXToneMapping,
      n8aoHalfRes: true,
      n8aoQualityMode: 'Low',
    };
  }

  if (quality === 'high') {
    return {
      useComposer: true,
      rendererToneMapping: THREE.NoToneMapping,
      n8aoHalfRes: false,
      n8aoQualityMode: 'Medium',
    };
  }

  return {
    useComposer: true,
    rendererToneMapping: THREE.NoToneMapping,
    n8aoHalfRes: true,
    n8aoQualityMode: 'Low',
  };
}

/**
 * Computes danger-reactive vignette, film grain, and micro chromatic aberration
 * without heap allocations. Aberration stays strictly `(0, 0)` when calm.
 */
export function computeDangerPostFx(
  danger: number,
  out: DangerPostFxValues,
): DangerPostFxValues {
  const d = Math.max(0, Math.min(1, Number.isFinite(danger) ? danger : 0));
  out.vignetteDarkness = 0.44 + d * 0.14;
  out.noiseOpacity = 0.042 + d * 0.033;

  if (d <= 0.02) {
    out.aberrationX = 0;
    out.aberrationY = 0;
  } else {
    const pulse = (d - 0.02) / 0.98;
    out.aberrationX = 0.0018 * pulse;
    out.aberrationY = 0.0009 * pulse;
  }

  return out;
}

type HeldItemPassTarget = Pick<
  HeldItemView,
  'isVisible' | 'overlayScene' | 'overlayCamera'
>;

/**
 * Renders the 1st-person held item overlay inside the linear HDR EffectComposer
 * buffer right after N8AOPostPass (preventing background AO halos) and right
 * before EffectPass (sharing single AgX tone mapping and film grain).
 */
export class HeldItemRenderPass extends Pass {
  private readonly heldItemView: HeldItemPassTarget;

  constructor(heldItemView: HeldItemPassTarget) {
    super('HeldItemRenderPass');
    this.heldItemView = heldItemView;
    this.needsSwap = false;
    this.needsDepthBlit = false;
    this.needsDepthTexture = false;
  }

  public override render(
    renderer: THREE.WebGLRenderer,
    inputBuffer: THREE.WebGLRenderTarget | null,
  ): void {
    if (!this.heldItemView.isVisible()) return;
    renderer.setRenderTarget(this.renderToScreen ? null : inputBuffer);
    renderer.clearDepth();
    renderer.render(
      this.heldItemView.overlayScene,
      this.heldItemView.overlayCamera,
    );
  }
}

interface DisposableLike {
  dispose?: () => void;
}

function disposeN8AOPostPass(pass: N8AOPostPass): void {
  const p = pass as unknown as Record<string, DisposableLike | null | undefined>;
  const keys = [
    'writeTargetInternal',
    'readTargetInternal',
    'outputTargetInternal',
    'accumulationRenderTarget',
    'depthDownsampleTarget',
    'depthDownsampleQuad',
    'depthMipAtlas',
    'effectShaderQuad',
    'poissonBlurQuad',
    'standardDenoiseMaterial',
    'neuralDenoiseMaterial',
    'effectCompositerQuad',
    'standardCompositerMaterial',
    'neuralCompositerMaterial',
    'copyQuad',
    'accumulationQuad',
    'bluenoise',
    'transparencyRenderTargetDWFalse',
    'transparencyRenderTargetDWTrue',
    'depthCopyPass',
  ] as const;

  for (const key of keys) {
    p[key]?.dispose?.();
  }
}

export class HorrorPostPipeline {
  private readonly composer: EffectComposer;
  private readonly renderPass: RenderPass;
  private readonly n8aoPass: N8AOPostPass;
  private readonly heldItemPass: HeldItemRenderPass;
  private readonly effectPass: EffectPass;

  private readonly chromaticAberrationEffect: ChromaticAberrationEffect;
  private readonly toneMappingEffect: ToneMappingEffect;
  private readonly vignetteEffect: VignetteEffect;
  private readonly noiseEffect: NoiseEffect;

  private readonly tmpSize = new THREE.Vector2();
  private readonly dangerValues: DangerPostFxValues = {
    vignetteDarkness: 0.44,
    noiseOpacity: 0.042,
    aberrationX: 0,
    aberrationY: 0,
  };
  private smoothedDanger = 0;
  private appliedHalfRes: boolean | null = true;
  private appliedQualityMode: N8AOQualityMode | null = 'Low';

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    heldItemView: HeldItemView,
  ) {
    if (!renderer.capabilities.isWebGL2) {
      throw new Error('HorrorPostPipeline requires WebGL2');
    }

    this.composer = new EffectComposer(renderer, {
      depthBuffer: true,
      stencilBuffer: false,
      multisampling: 0,
      frameBufferType: THREE.HalfFloatType,
    });

    this.renderPass = new RenderPass(scene, camera);

    renderer.getDrawingBufferSize(this.tmpSize);
    const drawingW = Math.max(2, Math.floor(this.tmpSize.x));
    const drawingH = Math.max(2, Math.floor(this.tmpSize.y));

    this.n8aoPass = new N8AOPostPass(scene, camera, drawingW, drawingH);
    this.n8aoPass.setQualityMode('Low');
    this.n8aoPass.configuration.aoRadius = 0.95;
    this.n8aoPass.configuration.distanceFalloff = 0.85;
    this.n8aoPass.configuration.intensity = 2.0;
    this.n8aoPass.configuration.color = new THREE.Color(0x080606);
    this.n8aoPass.configuration.screenSpaceRadius = false;
    this.n8aoPass.configuration.gammaCorrection = false;
    (
      this.n8aoPass as unknown as { autoDetectTransparency?: boolean }
    ).autoDetectTransparency = false;
    this.n8aoPass.configuration.transparencyAware = false;
    this.n8aoPass.configuration.halfRes = true;

    this.heldItemPass = new HeldItemRenderPass(heldItemView);

    this.chromaticAberrationEffect = new ChromaticAberrationEffect({
      offset: new THREE.Vector2(0, 0),
      radialModulation: true,
      modulationOffset: 0.22,
    });
    this.toneMappingEffect = new ToneMappingEffect({
      mode: ToneMappingMode.AGX,
    });
    this.vignetteEffect = new VignetteEffect({
      offset: 0.28,
      darkness: 0.44,
    });
    this.noiseEffect = new NoiseEffect({
      blendFunction: BlendFunction.OVERLAY,
      premultiply: false,
    });
    this.noiseEffect.blendMode.opacity.value = 0.042;

    this.effectPass = new EffectPass(
      camera,
      this.chromaticAberrationEffect,
      this.toneMappingEffect,
      this.vignetteEffect,
      this.noiseEffect,
    );
    this.effectPass.dithering = true;

    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.n8aoPass);
    this.composer.addPass(this.heldItemPass);
    this.composer.addPass(this.effectPass);
  }

  public applyPreset(preset: PostFxPresetConfig): void {
    if (this.appliedQualityMode !== preset.n8aoQualityMode) {
      this.n8aoPass.setQualityMode(preset.n8aoQualityMode);
      this.appliedQualityMode = preset.n8aoQualityMode;
    }
    if (this.appliedHalfRes !== preset.n8aoHalfRes) {
      this.n8aoPass.configuration.halfRes = preset.n8aoHalfRes;
      this.appliedHalfRes = preset.n8aoHalfRes;
    }
  }

  public setSize(width: number, height: number): void {
    const safeW = Math.max(2, Math.floor(width));
    const safeH = Math.max(2, Math.floor(height));
    this.composer.setSize(safeW, safeH, false);
  }

  public resetTemporalState(): void {
    this.smoothedDanger = 0;
    this.n8aoPass.firstFrame();
  }

  public render(dt: number, grannyDanger: number): void {
    const clampedDt = Math.max(0, Math.min(0.1, dt));
    const targetDanger = Math.max(
      0,
      Math.min(1, Number.isFinite(grannyDanger) ? grannyDanger : 0),
    );
    const alpha = 1 - Math.exp(-clampedDt * 8.5);
    this.smoothedDanger += (targetDanger - this.smoothedDanger) * alpha;

    computeDangerPostFx(this.smoothedDanger, this.dangerValues);
    this.vignetteEffect.darkness = this.dangerValues.vignetteDarkness;
    this.noiseEffect.blendMode.opacity.value = this.dangerValues.noiseOpacity;
    this.chromaticAberrationEffect.offset.set(
      this.dangerValues.aberrationX,
      this.dangerValues.aberrationY,
    );

    this.composer.render(clampedDt);
  }

  public dispose(): void {
    disposeN8AOPostPass(this.n8aoPass);
    this.composer.dispose();
  }
}
