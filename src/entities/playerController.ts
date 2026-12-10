import type {
  HidingSpot,
  NoiseLevel,
  PlacedTrap,
  RampZone,
  Vec3,
  WallBox,
} from '../types/game';
import {
  resolveCircleVsWalls,
  sampleFloorHeightDetailed,
} from '../world/collision';

export const PLAYER_RADIUS = 0.34;
export const EYE_HEIGHT = 1.62;
export const WALK_SPEED_SLOW = 2.45;
export const WALK_SPEED_FAST = 4.35;
export const MAX_STAMINA = 100;
export const MAX_HP = 3;
export const MAX_TRAPS = 2;

export interface MovementInput {
  forward: number; // -1..1
  strafe: number; // -1..1
  wantFast: boolean;
}

export interface PlayerStepEvents {
  stepped: boolean;
  fastStep: boolean;
  creakedStairs: boolean;
  justExitedStartRoom: boolean;
}

export class PlayerController {
  public pos: Vec3;
  public yaw = 0; // 0 looks North (-Z)
  public pitch = 0;

  public hp = MAX_HP;
  public stamina = MAX_STAMINA;
  public exhausted = false;
  public sprinting = false;
  public noiseLevel: NoiseLevel = 'quiet';

  public trapsRemaining = MAX_TRAPS;
  public placedTraps: PlacedTrap[] = [];

  public hidingSpot: HidingSpot | null = null;
  private hideBaseYaw = 0;
  public hasExitedStartRoom = false;

  public headBobPhase = 0;
  private stepAccumulator = 0;

  constructor(spawn: Vec3) {
    this.pos = { ...spawn };
  }

  public resetPosition(spawn: Vec3): void {
    this.pos = { ...spawn };
    this.yaw = 0;
    this.pitch = 0;
    this.hidingSpot = null;
    this.hideBaseYaw = 0;
    this.headBobPhase = 0;
    this.stepAccumulator = 0;
  }

  public applyLookDelta(deltaYaw: number, deltaPitch: number): void {
    if (this.hidingSpot) {
      let relYaw = this.yaw + deltaYaw - this.hideBaseYaw;
      while (relYaw > Math.PI) relYaw -= Math.PI * 2;
      while (relYaw < -Math.PI) relYaw += Math.PI * 2;
      const clampedYaw = Math.max(-0.56, Math.min(0.56, relYaw));
      this.yaw = this.hideBaseYaw + clampedYaw;
      this.pitch = Math.max(-0.36, Math.min(0.32, this.pitch + deltaPitch));
      return;
    }
    this.yaw += deltaYaw;
    this.pitch = Math.max(-1.25, Math.min(1.25, this.pitch + deltaPitch));
  }

  public enterHiding(spot: HidingSpot): void {
    this.hidingSpot = spot;
    this.sprinting = false;
    this.noiseLevel = 'quiet';
    const dx = spot.hideLookTarget.x - spot.hideCameraPos.x;
    const dz = spot.hideLookTarget.z - spot.hideCameraPos.z;
    this.hideBaseYaw = Math.atan2(-dx, -dz);
    this.yaw = this.hideBaseYaw;
    this.pitch = 0;
  }

  public exitHiding(): void {
    if (!this.hidingSpot) return;
    const spot = this.hidingSpot;
    this.pos = { ...spot.exitPos };
    this.hidingSpot = null;
    this.pitch = 0;
  }

  public placeTrap(
    walls: readonly WallBox[],
    ramps: readonly RampZone[] = [],
  ): PlacedTrap | null {
    if (this.hidingSpot || this.trapsRemaining <= 0) {
      return null;
    }

    const forwardX = -Math.sin(this.yaw);
    const forwardZ = -Math.cos(this.yaw);
    const rawX = this.pos.x + forwardX * 0.95;
    const rawZ = this.pos.z + forwardZ * 0.95;
    const resolved = resolveCircleVsWalls(
      rawX,
      rawZ,
      0.26,
      this.pos.y,
      walls,
    );

    const sampled = sampleFloorHeightDetailed(
      resolved.x,
      resolved.z,
      this.pos.y,
      ramps,
    );
    const trapY = sampled.ramp ? sampled.y + 0.11 : sampled.y;
    let rotX = 0;
    let rotZ = 0;
    if (sampled.ramp) {
      const span = sampled.ramp.endPos - sampled.ramp.startPos;
      if (Math.abs(span) > 0.01) {
        const slope = Math.atan((sampled.ramp.endY - sampled.ramp.startY) / span);
        if (sampled.ramp.axis === 'z') {
          rotX = -slope;
        } else {
          rotZ = slope;
        }
      }
    }

    this.trapsRemaining -= 1;
    const trap: PlacedTrap = {
      id: `trap_${MAX_TRAPS - this.trapsRemaining}`,
      x: resolved.x,
      y: trapY,
      z: resolved.z,
      rotX,
      rotZ,
      triggered: false,
    };
    this.placedTraps.push(trap);
    return trap;
  }

  public update(
    dt: number,
    input: MovementInput,
    walls: readonly WallBox[],
    ramps: readonly RampZone[],
  ): PlayerStepEvents {
    if (this.hidingSpot) {
      this.stamina = Math.min(MAX_STAMINA, this.stamina + 20 * dt);
      if (this.stamina >= 20) this.exhausted = false;
      this.sprinting = false;
      this.noiseLevel = 'quiet';
      return {
        stepped: false,
        fastStep: false,
        creakedStairs: false,
        justExitedStartRoom: false,
      };
    }

    const mag = Math.hypot(input.forward, input.strafe);
    const isMoving = mag > 0.05;
    const normF = isMoving ? input.forward / Math.max(1, mag) : 0;
    const normS = isMoving ? input.strafe / Math.max(1, mag) : 0;

    if (input.wantFast && isMoving && !this.exhausted && this.stamina > 0) {
      this.sprinting = true;
      this.stamina = Math.max(0, this.stamina - 26 * dt);
      if (this.stamina <= 0.5) {
        this.stamina = 0;
        this.exhausted = true;
        this.sprinting = false;
      }
    } else {
      this.sprinting = false;
      const recovery = isMoving ? 15 : 24;
      this.stamina = Math.min(MAX_STAMINA, this.stamina + recovery * dt);
      if (this.exhausted && this.stamina >= 22) {
        this.exhausted = false;
      }
    }

    if (!isMoving) {
      this.noiseLevel = 'quiet';
      this.headBobPhase = 0;
      return {
        stepped: false,
        fastStep: false,
        creakedStairs: false,
        justExitedStartRoom: false,
      };
    }

    const speed = this.sprinting ? WALK_SPEED_FAST : WALK_SPEED_SLOW;
    this.noiseLevel = this.sprinting ? 'loud' : 'quiet';

    const forwardX = -Math.sin(this.yaw);
    const forwardZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    const moveX = (forwardX * normF + rightX * normS) * speed * dt;
    const moveZ = (forwardZ * normF + rightZ * normS) * speed * dt;

    const next = resolveCircleVsWalls(
      this.pos.x + moveX,
      this.pos.z + moveZ,
      PLAYER_RADIUS,
      this.pos.y,
      walls,
    );

    const movedDist = Math.hypot(next.x - this.pos.x, next.z - this.pos.z);
    this.pos.x = next.x;
    this.pos.z = next.z;
    const rampSample = sampleFloorHeightDetailed(
      this.pos.x,
      this.pos.z,
      this.pos.y,
      ramps,
    );
    this.pos.y = rampSample.y;

    let stepped = false;
    let fastStep = false;
    let creakedStairs = false;
    if (movedDist > 0.001) {
      this.headBobPhase += movedDist * (this.sprinting ? 3.5 : 2.8);
      this.stepAccumulator += movedDist;
      const stride = this.sprinting ? 1.15 : 1.05;
      if (this.stepAccumulator >= stride) {
        this.stepAccumulator -= stride;
        stepped = true;
        fastStep = this.sprinting;
        creakedStairs = rampSample.creaky;
      }
    }

    let justExitedStartRoom = false;
    if (!this.hasExitedStartRoom && this.pos.z < 2.4 && this.pos.y >= 3.5) {
      this.hasExitedStartRoom = true;
      justExitedStartRoom = true;
    }

    return { stepped, fastStep, creakedStairs, justExitedStartRoom };
  }

  public getCameraPose(): { pos: Vec3; yaw: number; pitch: number } {
    if (this.hidingSpot) {
      return {
        pos: { ...this.hidingSpot.hideCameraPos },
        yaw: this.yaw,
        pitch: this.pitch,
      };
    }

    const bobY = Math.sin(this.headBobPhase) * 0.032;
    return {
      pos: {
        x: this.pos.x,
        y: this.pos.y + EYE_HEIGHT + bobY,
        z: this.pos.z,
      },
      yaw: this.yaw,
      pitch: this.pitch,
    };
  }
}
