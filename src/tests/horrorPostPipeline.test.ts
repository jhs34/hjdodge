import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  computeDangerPostFx,
  HeldItemRenderPass,
  resolvePostFxPreset,
  type DangerPostFxValues,
} from '../graphics/horrorPostPipeline';
import type { ShadowQuality } from '../types/game';

describe('Stage 4 post-processing presets, danger curves, and HeldItemRenderPass', () => {
  it('resolvePostFxPreset enforces single AgX ownership and software WebGL fallback', () => {
    const qualities: ShadowQuality[] = ['off', 'medium', 'high'];

    const hwOff = resolvePostFxPreset('off', false);
    expect(hwOff.useComposer).toBe(false);
    expect(hwOff.rendererToneMapping).toBe(THREE.AgXToneMapping);

    const hwMed = resolvePostFxPreset('medium', false);
    expect(hwMed.useComposer).toBe(true);
    expect(hwMed.rendererToneMapping).toBe(THREE.NoToneMapping);
    expect(hwMed.n8aoHalfRes).toBe(true);
    expect(hwMed.n8aoQualityMode).toBe('Low');

    const hwHigh = resolvePostFxPreset('high', false);
    expect(hwHigh.useComposer).toBe(true);
    expect(hwHigh.rendererToneMapping).toBe(THREE.NoToneMapping);
    expect(hwHigh.n8aoHalfRes).toBe(false);
    expect(hwHigh.n8aoQualityMode).toBe('Medium');

    // Software WebGL bypasses EffectComposer by default across all presets
    for (const q of qualities) {
      const sw = resolvePostFxPreset(q, true, false);
      expect(sw.useComposer).toBe(false);
      expect(sw.rendererToneMapping).toBe(THREE.AgXToneMapping);
    }

    // Dev override permits composer on software WebGL only when quality !== 'off'
    expect(resolvePostFxPreset('off', true, true).useComposer).toBe(false);
    expect(resolvePostFxPreset('medium', true, true)).toMatchObject({
      useComposer: true,
      rendererToneMapping: THREE.NoToneMapping,
      n8aoHalfRes: true,
      n8aoQualityMode: 'Low',
    });
    expect(resolvePostFxPreset('high', true, true)).toMatchObject({
      useComposer: true,
      rendererToneMapping: THREE.NoToneMapping,
      n8aoHalfRes: false,
      n8aoQualityMode: 'Medium',
    });

    // Strict mutual-exclusion invariant across all combinations
    for (const sw of [false, true]) {
      for (const force of [false, true]) {
        for (const q of qualities) {
          const cfg = resolvePostFxPreset(q, sw, force);
          expect(cfg.rendererToneMapping).toBe(
            cfg.useComposer ? THREE.NoToneMapping : THREE.AgXToneMapping,
          );
        }
      }
    }
  });

  it('computeDangerPostFx keeps calm aberration at zero, rises monotonically, and clamps inputs', () => {
    const out: DangerPostFxValues = {
      vignetteDarkness: 0,
      noiseOpacity: 0,
      aberrationX: 0,
      aberrationY: 0,
    };

    computeDangerPostFx(0, out);
    expect(out.vignetteDarkness).toBeCloseTo(0.44, 6);
    expect(out.noiseOpacity).toBeCloseTo(0.042, 6);
    expect(out.aberrationX).toBe(0);
    expect(out.aberrationY).toBe(0);

    computeDangerPostFx(0.01, out);
    expect(out.aberrationX).toBe(0);
    expect(out.aberrationY).toBe(0);

    computeDangerPostFx(Number.NaN, out);
    expect(out.vignetteDarkness).toBeCloseTo(0.44, 6);
    expect(out.noiseOpacity).toBeCloseTo(0.042, 6);
    expect(out.aberrationX).toBe(0);

    computeDangerPostFx(-2, out);
    expect(out.vignetteDarkness).toBeCloseTo(0.44, 6);
    expect(out.aberrationX).toBe(0);

    const mid = computeDangerPostFx(0.5, { ...out });
    const high = computeDangerPostFx(0.85, { ...out });
    const max = computeDangerPostFx(1.0, { ...out });
    const clampedOver = computeDangerPostFx(5, { ...out });

    expect(mid.vignetteDarkness).toBeGreaterThan(0.44);
    expect(high.vignetteDarkness).toBeGreaterThan(mid.vignetteDarkness);
    expect(max.vignetteDarkness).toBeGreaterThan(high.vignetteDarkness);
    expect(max.vignetteDarkness).toBeCloseTo(0.58, 6);

    expect(mid.noiseOpacity).toBeGreaterThan(0.042);
    expect(high.noiseOpacity).toBeGreaterThan(mid.noiseOpacity);
    expect(max.noiseOpacity).toBeGreaterThan(high.noiseOpacity);
    expect(max.noiseOpacity).toBeCloseTo(0.075, 6);

    expect(mid.aberrationX).toBeGreaterThan(0);
    expect(high.aberrationX).toBeGreaterThan(mid.aberrationX);
    expect(max.aberrationX).toBeCloseTo(0.0018, 6);
    expect(max.aberrationY).toBeCloseTo(0.0009, 6);

    expect(clampedOver).toEqual(max);
  });

  it('HeldItemRenderPass disables depth/swap overhead and renders overlayScene only when visible', () => {
    const overlayScene = new THREE.Scene();
    const overlayCamera = new THREE.PerspectiveCamera(54, 16 / 9, 0.03, 4);
    let visible = false;

    const pass = new HeldItemRenderPass({
      overlayScene,
      overlayCamera,
      isVisible: () => visible,
    });

    expect(pass.needsSwap).toBe(false);
    expect(pass.needsDepthBlit).toBe(false);
    expect(pass.needsDepthTexture).toBe(false);

    const calls: string[] = [];
    const mockRenderer = {
      setRenderTarget(target: THREE.WebGLRenderTarget | null) {
        calls.push(`setRenderTarget:${target === null ? 'screen' : 'buffer'}`);
      },
      clearDepth() {
        calls.push('clearDepth');
      },
      render(scene: THREE.Scene, camera: THREE.Camera) {
        calls.push(
          `render:${scene === overlayScene && camera === overlayCamera ? 'overlay' : 'other'}`,
        );
      },
    } as unknown as THREE.WebGLRenderer;

    const mockBuffer = {} as THREE.WebGLRenderTarget;

    // Hidden: zero GPU commands issued
    pass.render(mockRenderer, mockBuffer);
    expect(calls).toEqual([]);

    // Visible: bind input buffer, clear depth only, render overlay scene in order
    visible = true;
    pass.render(mockRenderer, mockBuffer);
    expect(calls).toEqual([
      'setRenderTarget:buffer',
      'clearDepth',
      'render:overlay',
    ]);
  });
});
