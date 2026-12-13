declare module 'n8ao' {
  import type * as THREE from 'three';
  import type { Pass } from 'postprocessing';

  export const DepthType: {
    readonly Default: 1;
    readonly Log: 2;
    readonly Reverse: 3;
  };

  export type N8AODisplayMode = 'Combined' | 'AO' | 'No AO' | 'Split' | 'Split AO';

  export type N8AOQualityMode =
    | 'Performance'
    | 'Low'
    | 'Medium'
    | 'High'
    | 'Ultra'
    | 'Neural-Performance'
    | 'Neural-Low'
    | 'Neural-Medium'
    | 'Neural-High';

  export interface N8AOConfiguration {
    aoSamples: number;
    aoRadius: number;
    aoTones: number;
    denoiseSamples: number;
    denoiseRadius: number;
    distanceFalloff: number;
    intensity: number;
    denoiseIterations: number;
    renderMode: 0 | 1 | 2 | 3 | 4;
    biasOffset: number;
    biasMultiplier: number;
    color: THREE.Color;
    gammaCorrection: boolean;
    depthBufferType: 1 | 2 | 3;
    screenSpaceRadius: boolean;
    halfRes: boolean;
    depthAwareUpsampling: boolean;
    colorMultiply: boolean;
    transparencyAware: boolean;
    accumulate: boolean;
    neuralDenoise: boolean;
    depthMips: boolean;
  }

  export interface N8AOPassConfiguration extends N8AOConfiguration {
    autoRenderBeauty: boolean;
    stencil: boolean;
  }

  export class N8AOPostPass extends Pass {
    constructor(
      scene: THREE.Scene,
      camera: THREE.Camera,
      width?: number,
      height?: number,
    );

    scene: THREE.Scene;
    camera: THREE.Camera;
    width: number;
    height: number;
    clear: boolean;
    debugMode: boolean;
    lastTime: number;
    timeRollingAverage: number;
    readonly configuration: N8AOConfiguration;
    readonly effectiveConfiguration: Record<string, unknown>;

    setSize(width: number, height: number): void;
    setDepthTexture(
      depthTexture: THREE.Texture,
      depthPacking?: THREE.DepthPackingStrategies,
    ): void;
    firstFrame(): void;
    enableDebugMode(): void;
    disableDebugMode(): void;
    setDisplayMode(mode: N8AODisplayMode): void;
    setQualityMode(mode: N8AOQualityMode): void;
    render(
      renderer: THREE.WebGLRenderer,
      inputBuffer: THREE.WebGLRenderTarget | null,
      outputBuffer: THREE.WebGLRenderTarget | null,
      deltaTime?: number,
      stencilTest?: boolean,
    ): void;
  }

  export class N8AOPass {
    constructor(
      scene: THREE.Scene,
      camera: THREE.Camera,
      width?: number,
      height?: number,
    );

    scene: THREE.Scene;
    camera: THREE.Camera;
    width: number;
    height: number;
    enabled: boolean;
    clear: boolean;
    needsSwap: boolean;
    renderToScreen: boolean;
    debugMode: boolean;
    lastTime: number;
    timeRollingAverage: number;
    readonly configuration: N8AOPassConfiguration;
    readonly effectiveConfiguration: Record<string, unknown>;

    setSize(width: number, height: number): void;
    firstFrame(): void;
    enableDebugMode(): void;
    disableDebugMode(): void;
    setDisplayMode(mode: N8AODisplayMode): void;
    setQualityMode(mode: N8AOQualityMode): void;
    render(
      renderer: THREE.WebGLRenderer,
      writeBuffer: THREE.WebGLRenderTarget,
      readBuffer: THREE.WebGLRenderTarget,
      deltaTime?: number,
      maskActive?: boolean,
    ): void;
    dispose(): void;
  }
}
