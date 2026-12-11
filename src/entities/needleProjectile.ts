import * as THREE from 'three';
import type { RampZone, Vec3, WallBox } from '../types/game';
import {
  hasLineOfSight,
  resolveCircleVsWalls,
  sampleFloorHeight,
} from '../world/collision';

export type NeedleStepOutcome = 'IDLE' | 'FLYING' | 'HIT_GRANNY' | 'MISSED';

export interface NeedleUpdateResult {
  outcome: NeedleStepOutcome;
  impactPos: Vec3;
}

function inferBaselineFloorY(y: number): number {
  return y >= 2.2 ? 4.0 : y >= -2.0 ? 0.0 : -4.0;
}

function has2fFloorSlab(x: number, z: number, prisonBridgeLocked: boolean): boolean {
  if (x >= -4.32 && x <= 4.32 && z >= 2.68 && z <= 10.52) return true; // Start room
  if (x >= -12.12 && x <= 12.12 && z >= -2.92 && z <= 2.92) return true; // Main 2F hall
  if (x >= -12.12 && x <= 2.62 && z >= -5.52 && z <= -2.68) return true; // Back loop
  if (x >= -21.12 && x <= -11.88 && z >= -5.52 && z <= 5.12) return true; // Master bedroom
  if (x >= 4.48 && x <= 12.12 && z >= 2.68 && z <= 11.72) return true; // Bathroom
  if (x >= 11.88 && x <= 14.22 && z >= -4.32 && z <= 4.32) return true; // Prison pre-bridge
  if (x >= 18.28 && x <= 25.12 && z >= -4.32 && z <= 4.32) return true; // Prison pedestal
  if (prisonBridgeLocked && x >= 14.1 && x <= 18.4 && z >= -4.2 && z <= 4.2) {
    return true;
  }
  return false;
}

function isInUnbridgedPrisonPit(
  x: number,
  z: number,
  prisonBridgeLocked: boolean,
): boolean {
  return !prisonBridgeLocked && x >= 14.12 && x <= 18.48 && Math.abs(z) <= 4.12;
}

function sampleNeedleFloorY(
  x: number,
  z: number,
  curY: number,
  ramps?: readonly RampZone[],
  prisonBridgeLocked = false,
): number | null {
  if (ramps && ramps.length > 0) {
    for (const r of ramps) {
      if (
        x >= r.minX &&
        x <= r.maxX &&
        z >= r.minZ &&
        z <= r.maxZ &&
        curY >= Math.min(r.startY, r.endY) - 0.65 &&
        curY <= Math.max(r.startY, r.endY) + 2.85
      ) {
        return sampleFloorHeight(x, z, curY, ramps);
      }
    }
  }

  if (curY >= 2.2) {
    if (isInUnbridgedPrisonPit(x, z, prisonBridgeLocked)) return null;
    if (has2fFloorSlab(x, z, prisonBridgeLocked)) return 4.0;
    return 0.0;
  }
  if (curY >= -2.0) {
    if (
      ramps &&
      x >= 11.0 &&
      x <= 20.2 &&
      z >= -15.0 &&
      z <= -12.2
    ) {
      return sampleFloorHeight(x, z, curY, ramps);
    }
    return 0.0;
  }
  return -4.0;
}

function resolveCeilingY(x: number, z: number, curY: number): number {
  if (curY >= 2.2) return 7.48;
  if (curY >= -2.0) {
    // Living room open atrium extends to the 2F roof
    if (x >= -10.8 && x <= 6.9 && z >= -15.0 && z <= -5.5) {
      return 7.48;
    }
    if (x >= 7.0 && x <= 10.9 && z >= -15.0 && z <= -2.8) {
      return 7.48;
    }
    return 3.48;
  }
  return -0.52;
}

export class NeedleProjectileController {
  private readonly scene: THREE.Scene;
  private mesh: THREE.Group | null = null;
  private pos: Vec3 = { x: 0, y: 0, z: 0 };
  private dir: Vec3 = { x: 0, y: 0, z: -1 };
  private lastSafePos: Vec3 = { x: 0, y: 0, z: 0 };
  private traveled = 0;
  private active = false;

  private readonly speed = 20.0;
  private readonly maxDist = 26.0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public isActive(): boolean {
    return this.active;
  }

  public fire(origin: Vec3, direction: Vec3, startFloorY?: number): void {
    this.clear();

    const len = Math.hypot(direction.x, direction.y, direction.z) || 1;
    this.dir = {
      x: direction.x / len,
      y: direction.y / len,
      z: direction.z / len,
    };
    this.pos = { x: origin.x, y: origin.y, z: origin.z };
    const baseFloor = startFloorY ?? inferBaselineFloorY(origin.y);
    this.lastSafePos = { x: origin.x, y: baseFloor, z: origin.z };
    this.traveled = 0;
    this.active = true;

    const grp = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x7df2ff });
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.36, 8),
      mat,
    );
    shaft.rotation.x = Math.PI / 2;
    grp.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.12, 6), mat);
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 0.22;
    grp.add(tip);

    const visX = this.pos.x + this.dir.x * 0.28;
    const visY = this.pos.y + this.dir.y * 0.28;
    const visZ = this.pos.z + this.dir.z * 0.28;
    grp.position.set(visX, visY, visZ);
    grp.lookAt(
      visX + this.dir.x,
      visY + this.dir.y,
      visZ + this.dir.z,
    );
    this.scene.add(grp);
    this.mesh = grp;
  }

  private snapDropFloorPos(
    rawPos: Vec3,
    walls: readonly WallBox[],
    ramps?: readonly RampZone[],
    prisonBridgeLocked = false,
  ): Vec3 {
    const candidateY = sampleNeedleFloorY(
      rawPos.x,
      rawPos.z,
      rawPos.y,
      ramps,
      prisonBridgeLocked,
    );
    if (
      candidateY === null ||
      isInUnbridgedPrisonPit(rawPos.x, rawPos.z, prisonBridgeLocked)
    ) {
      const safe = resolveCircleVsWalls(
        this.lastSafePos.x,
        this.lastSafePos.z,
        0.26,
        this.lastSafePos.y,
        walls,
      );
      return { x: safe.x, y: this.lastSafePos.y + 0.14, z: safe.z };
    }

    const resolved = resolveCircleVsWalls(
      rawPos.x,
      rawPos.z,
      0.26,
      candidateY,
      walls,
    );
    if (isInUnbridgedPrisonPit(resolved.x, resolved.z, prisonBridgeLocked)) {
      const safe = resolveCircleVsWalls(
        this.lastSafePos.x,
        this.lastSafePos.z,
        0.26,
        this.lastSafePos.y,
        walls,
      );
      return { x: safe.x, y: this.lastSafePos.y + 0.14, z: safe.z };
    }

    // Ensure resolving out of furniture/thin walls never pushed across a divider onto the other side
    const sightOrigin = {
      x: this.lastSafePos.x,
      y: this.lastSafePos.y + 0.45,
      z: this.lastSafePos.z,
    };
    const sightDest = {
      x: resolved.x,
      y: candidateY + 0.45,
      z: resolved.z,
    };
    if (
      Math.abs(candidateY - this.lastSafePos.y) < 1.2 &&
      !hasLineOfSight(sightOrigin, sightDest, walls)
    ) {
      const safe = resolveCircleVsWalls(
        this.lastSafePos.x,
        this.lastSafePos.z,
        0.26,
        this.lastSafePos.y,
        walls,
      );
      return { x: safe.x, y: this.lastSafePos.y + 0.14, z: safe.z };
    }

    return { x: resolved.x, y: candidateY + 0.14, z: resolved.z };
  }

  public update(
    dt: number,
    walls: readonly WallBox[],
    grannyPos: Vec3,
    grannyCanBeHit: boolean,
    ramps?: readonly RampZone[],
    prisonBridgeLocked = false,
  ): NeedleUpdateResult {
    if (!this.active) {
      return { outcome: 'IDLE', impactPos: { ...this.pos } };
    }

    const totalStep = this.speed * dt;
    const subSteps = Math.max(1, Math.ceil(totalStep / 0.14));
    const subStepDist = totalStep / subSteps;

    for (let s = 0; s < subSteps; s++) {
      const nextPos: Vec3 = {
        x: this.pos.x + this.dir.x * subStepDist,
        y: this.pos.y + this.dir.y * subStepDist,
        z: this.pos.z + this.dir.z * subStepDist,
      };

      if (grannyCanBeHit) {
        for (const frac of [0.5, 1.0]) {
          const sx = this.pos.x + (nextPos.x - this.pos.x) * frac;
          const sy = this.pos.y + (nextPos.y - this.pos.y) * frac;
          const sz = this.pos.z + (nextPos.z - this.pos.z) * frac;
          const distXZ = Math.hypot(sx - grannyPos.x, sz - grannyPos.z);
          if (
            distXZ < 0.65 &&
            sy >= grannyPos.y + 0.05 &&
            sy <= grannyPos.y + 1.88
          ) {
            this.clear();
            return {
              outcome: 'HIT_GRANNY',
              impactPos: { x: sx, y: sy, z: sz },
            };
          }
        }
      }

      if (!hasLineOfSight(this.pos, nextPos, walls)) {
        const dropPos = this.snapDropFloorPos(
          this.pos,
          walls,
          ramps,
          prisonBridgeLocked,
        );
        this.clear();
        return { outcome: 'MISSED', impactPos: dropPos };
      }

      const ceilY = resolveCeilingY(nextPos.x, nextPos.z, this.pos.y);
      if (nextPos.y >= ceilY) {
        const dropPos = this.snapDropFloorPos(
          this.pos,
          walls,
          ramps,
          prisonBridgeLocked,
        );
        this.clear();
        return { outcome: 'MISSED', impactPos: dropPos };
      }

      const nextFloorY = sampleNeedleFloorY(
        nextPos.x,
        nextPos.z,
        this.pos.y,
        ramps,
        prisonBridgeLocked,
      );
      if (nextFloorY !== null && nextPos.y <= nextFloorY + 0.05) {
        const dropPos = this.snapDropFloorPos(
          { x: nextPos.x, y: nextFloorY + 0.14, z: nextPos.z },
          walls,
          ramps,
          prisonBridgeLocked,
        );
        this.clear();
        return { outcome: 'MISSED', impactPos: dropPos };
      }

      this.pos = nextPos;
      this.traveled += subStepDist;

      if (
        nextFloorY !== null &&
        !isInUnbridgedPrisonPit(this.pos.x, this.pos.z, prisonBridgeLocked)
      ) {
        const testResolve = resolveCircleVsWalls(
          this.pos.x,
          this.pos.z,
          0.26,
          nextFloorY,
          walls,
        );
        const shift = Math.hypot(
          testResolve.x - this.pos.x,
          testResolve.z - this.pos.z,
        );
        if (shift < 0.18) {
          this.lastSafePos = { x: this.pos.x, y: nextFloorY, z: this.pos.z };
        }
      }

      if (this.traveled >= this.maxDist) {
        const dropPos = this.snapDropFloorPos(
          this.pos,
          walls,
          ramps,
          prisonBridgeLocked,
        );
        this.clear();
        return { outcome: 'MISSED', impactPos: dropPos };
      }
    }

    if (this.mesh) {
      this.mesh.position.set(this.pos.x, this.pos.y, this.pos.z);
    }

    return { outcome: 'FLYING', impactPos: { ...this.pos } };
  }

  public clear(): void {
    this.active = false;
    if (this.mesh) {
      this.mesh.removeFromParent();
      this.mesh.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (!Array.isArray(obj.material)) obj.material.dispose();
        }
      });
      this.mesh = null;
    }
  }
}
