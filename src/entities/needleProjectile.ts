import * as THREE from 'three';
import type { Vec3, WallBox } from '../types/game';
import { hasLineOfSight, resolveCircleVsWalls } from '../world/collision';

export type NeedleStepOutcome = 'IDLE' | 'FLYING' | 'HIT_GRANNY' | 'MISSED';

export interface NeedleUpdateResult {
  outcome: NeedleStepOutcome;
  impactPos: Vec3;
}

export class NeedleProjectileController {
  private readonly scene: THREE.Scene;
  private mesh: THREE.Group | null = null;
  private pos: Vec3 = { x: 0, y: 0, z: 0 };
  private dir: Vec3 = { x: 0, y: 0, z: -1 };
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

  public fire(origin: Vec3, direction: Vec3): void {
    this.clear();

    const len = Math.hypot(direction.x, direction.y, direction.z) || 1;
    this.dir = {
      x: direction.x / len,
      y: direction.y / len,
      z: direction.z / len,
    };
    this.pos = {
      x: origin.x + this.dir.x * 0.45,
      y: origin.y + this.dir.y * 0.45,
      z: origin.z + this.dir.z * 0.45,
    };
    this.traveled = 0;
    this.active = true;

    const grp = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0xaee6f5 });
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.28, 6),
      mat,
    );
    shaft.rotation.x = Math.PI / 2;
    grp.add(shaft);
    grp.position.set(this.pos.x, this.pos.y, this.pos.z);
    grp.lookAt(
      this.pos.x + this.dir.x,
      this.pos.y + this.dir.y,
      this.pos.z + this.dir.z,
    );
    this.scene.add(grp);
    this.mesh = grp;
  }

  private snapDropFloorPos(rawPos: Vec3, walls: readonly WallBox[]): Vec3 {
    const floorY =
      rawPos.y >= 2.2 ? 4.0 : rawPos.y >= -2.0 ? 0.0 : -4.0;
    const resolved = resolveCircleVsWalls(
      rawPos.x,
      rawPos.z,
      0.26,
      floorY,
      walls,
    );
    return { x: resolved.x, y: floorY + 0.14, z: resolved.z };
  }

  public update(
    dt: number,
    walls: readonly WallBox[],
    grannyPos: Vec3,
    grannyCanBeHit: boolean,
  ): NeedleUpdateResult {
    if (!this.active) {
      return { outcome: 'IDLE', impactPos: { ...this.pos } };
    }

    const step = this.speed * dt;
    const nextPos: Vec3 = {
      x: this.pos.x + this.dir.x * step,
      y: this.pos.y + this.dir.y * step,
      z: this.pos.z + this.dir.z * step,
    };

    if (grannyCanBeHit) {
      for (const frac of [0.33, 0.66, 1.0]) {
        const sx = this.pos.x + (nextPos.x - this.pos.x) * frac;
        const sy = this.pos.y + (nextPos.y - this.pos.y) * frac;
        const sz = this.pos.z + (nextPos.z - this.pos.z) * frac;
        const distXZ = Math.hypot(sx - grannyPos.x, sz - grannyPos.z);
        if (
          distXZ < 0.62 &&
          sy >= grannyPos.y + 0.05 &&
          sy <= grannyPos.y + 1.85
        ) {
          this.clear();
          return {
            outcome: 'HIT_GRANNY',
            impactPos: { x: sx, y: sy, z: sz },
          };
        }
      }
    }

    // Collide with ALL solid walls + furniture and drop retrievable needle safely
    if (!hasLineOfSight(this.pos, nextPos, walls)) {
      const dropPos = this.snapDropFloorPos(this.pos, walls);
      this.clear();
      return { outcome: 'MISSED', impactPos: dropPos };
    }

    this.pos = nextPos;
    this.traveled += step;
    if (this.mesh) {
      this.mesh.position.set(this.pos.x, this.pos.y, this.pos.z);
    }

    if (this.traveled >= this.maxDist) {
      const dropPos = this.snapDropFloorPos(this.pos, walls);
      this.clear();
      return { outcome: 'MISSED', impactPos: dropPos };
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
