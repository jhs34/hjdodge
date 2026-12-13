import * as THREE from 'three';
import type { GamePhase } from '../types/game';

const STAND_OFFSET_X = 0.13;
const STAND_OFFSET_Y = -0.14;
const STAND_OFFSET_Z = -0.06;

const HIDE_OFFSET_X = 0.02;
const HIDE_OFFSET_Y = -0.05;
const HIDE_OFFSET_Z = -0.04;

const TARGET_DEPTH_Z = -4.0;
const MAX_LAG_X = 0.36;
const MAX_LAG_Y = 0.22;
const SPRING_RECOVERY_RATE = 11.5;

export class FlashlightSwayRig {
  private prevYaw = 0;
  private prevPitch = 0;
  private lagX = 0;
  private lagY = 0;
  private hideBlend = 0;
  private idlePhase = 0;
  private initialized = false;

  public reset(
    yaw: number,
    pitch: number,
    isHiding: boolean,
    outLightPos?: THREE.Vector3,
    outTargetPos?: THREE.Vector3,
  ): void {
    this.prevYaw = yaw;
    this.prevPitch = pitch;
    this.lagX = 0;
    this.lagY = 0;
    this.hideBlend = isHiding ? 1 : 0;
    this.initialized = true;

    if (outLightPos) {
      outLightPos.set(
        STAND_OFFSET_X + (HIDE_OFFSET_X - STAND_OFFSET_X) * this.hideBlend,
        STAND_OFFSET_Y + (HIDE_OFFSET_Y - STAND_OFFSET_Y) * this.hideBlend,
        STAND_OFFSET_Z + (HIDE_OFFSET_Z - STAND_OFFSET_Z) * this.hideBlend,
      );
    }
    if (outTargetPos) {
      outTargetPos.set(0, 0, TARGET_DEPTH_Z);
    }
  }

  public update(
    dt: number,
    yaw: number,
    pitch: number,
    bobPhase: number,
    isMoving: boolean,
    isSprinting: boolean,
    isHiding: boolean,
    outLightPos: THREE.Vector3,
    outTargetPos: THREE.Vector3,
  ): void {
    const clampedDt = Math.max(0, Math.min(0.1, dt));

    const dYaw = Math.atan2(
      Math.sin(yaw - this.prevYaw),
      Math.cos(yaw - this.prevYaw),
    );
    const dPitch = pitch - this.prevPitch;

    if (!this.initialized) {
      this.lagX = 0;
      this.lagY = 0;
      this.hideBlend = isHiding ? 1 : 0;
      this.initialized = true;
    } else if (Math.abs(dYaw) <= 0.75 && Math.abs(dPitch) <= 0.6) {
      this.lagX = Math.max(
        -MAX_LAG_X,
        Math.min(MAX_LAG_X, this.lagX + dYaw * 1.15),
      );
      this.lagY = Math.max(
        -MAX_LAG_Y,
        Math.min(MAX_LAG_Y, this.lagY - dPitch * 0.9),
      );
    }

    const decay = Math.exp(-clampedDt * SPRING_RECOVERY_RATE);
    this.lagX *= decay;
    this.lagY *= decay;

    this.prevYaw = yaw;
    this.prevPitch = pitch;

    const blendAlpha = 1 - Math.exp(-clampedDt * 10);
    this.hideBlend += ((isHiding ? 1 : 0) - this.hideBlend) * blendAlpha;
    const motionScale = 1 - this.hideBlend;

    this.idlePhase += clampedDt * 1.9;
    let swayX = 0;
    let swayY = 0;
    let posBobX = 0;
    let posBobY = 0;

    if (isMoving) {
      const ampX = isSprinting ? 0.11 : 0.06;
      const ampY = isSprinting ? 0.07 : 0.04;
      swayX = Math.cos(bobPhase * 0.5) * ampX * motionScale;
      swayY =
        (Math.sin(bobPhase) * ampY + Math.sin(this.idlePhase) * 0.008) *
        motionScale;
      posBobX = Math.cos(bobPhase * 0.5) * 0.009 * motionScale;
      posBobY = Math.sin(bobPhase) * 0.011 * motionScale;
    } else {
      swayX = Math.cos(this.idlePhase * 0.5) * 0.008 * motionScale;
      swayY = Math.sin(this.idlePhase) * 0.016 * motionScale;
      posBobY = Math.sin(this.idlePhase) * 0.003 * motionScale;
    }

    outLightPos.set(
      STAND_OFFSET_X +
        (HIDE_OFFSET_X - STAND_OFFSET_X) * this.hideBlend +
        posBobX,
      STAND_OFFSET_Y +
        (HIDE_OFFSET_Y - STAND_OFFSET_Y) * this.hideBlend +
        posBobY,
      STAND_OFFSET_Z + (HIDE_OFFSET_Z - STAND_OFFSET_Z) * this.hideBlend,
    );
    outTargetPos.set(
      this.lagX * motionScale + swayX,
      this.lagY * motionScale + swayY,
      TARGET_DEPTH_Z,
    );
  }
}

const COLOR_2F = new THREE.Color(0x050408);
const COLOR_1F = new THREE.Color(0x060506);
const COLOR_B1 = new THREE.Color(0x05080b);
const COLOR_ENDING1 = new THREE.Color(0x060912);

const DENSITY_2F = 0.042;
const DENSITY_1F = 0.046;
const DENSITY_B1 = 0.068;
const DENSITY_ENDING1 = 0.024;

export function resolveTargetAtmosphere(
  playerY: number,
  phase: GamePhase,
  outColor: THREE.Color,
): number {
  if (phase === 'ENDING_1') {
    outColor.copy(COLOR_ENDING1);
    return DENSITY_ENDING1;
  }

  const y = Math.max(-4, Math.min(4, playerY));
  if (y >= 0) {
    const t = y / 4;
    outColor.copy(COLOR_1F).lerp(COLOR_2F, t);
    return DENSITY_1F + (DENSITY_2F - DENSITY_1F) * t;
  }

  const t = -y / 4;
  outColor.copy(COLOR_1F).lerp(COLOR_B1, t);
  return DENSITY_1F + (DENSITY_B1 - DENSITY_1F) * t;
}

export class AtmosphereFogController {
  private readonly currentColor = new THREE.Color(0x050408);
  private readonly targetColor = new THREE.Color(0x050408);
  private currentDensity = DENSITY_2F;
  private initialized = false;

  public update(
    scene: THREE.Scene,
    dt: number,
    playerY: number,
    phase: GamePhase,
    snap = false,
  ): void {
    const targetDensity = resolveTargetAtmosphere(
      playerY,
      phase,
      this.targetColor,
    );

    if (!this.initialized || snap) {
      this.currentColor.copy(this.targetColor);
      this.currentDensity = targetDensity;
      this.initialized = true;
    } else {
      const alpha = 1 - Math.exp(-Math.max(0, dt) * 4.5);
      this.currentColor.lerp(this.targetColor, alpha);
      this.currentDensity += (targetDensity - this.currentDensity) * alpha;
    }

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(this.currentColor);
      scene.fog.density = this.currentDensity;
    }
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(this.currentColor);
    }
  }
}
