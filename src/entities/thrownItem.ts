import * as THREE from 'three';
import type { ItemId, RampZone, Vec3, WallBox } from '../types/game';
import { createPickupMesh } from '../world/buildHouseScene';
import { resolveCircleVsWalls, sampleFloorHeight } from '../world/collision';

export interface ThrownLandedResult {
  itemId: ItemId;
  pos: Vec3;
}

export class ThrownItemController {
  private readonly scene: THREE.Scene;
  private active = false;
  private itemId: ItemId = 'key1';
  private pos: Vec3 = { x: 0, y: 0, z: 0 };
  private vel: Vec3 = { x: 0, y: 0, z: 0 };
  private mesh: THREE.Group | null = null;
  private age = 0;
  private startFloorY = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public isActive(): boolean {
    return this.active;
  }

  public getActiveItemId(): ItemId | null {
    return this.active ? this.itemId : null;
  }

  public launch(
    itemId: ItemId,
    origin: Vec3,
    dir: Vec3,
    power01: number,
  ): void {
    this.clear();
    const p = Math.max(0.15, Math.min(1, power01));
    const len = Math.hypot(dir.x, dir.y, dir.z) || 1;
    const nx = dir.x / len;
    const ny = dir.y / len;
    const nz = dir.z / len;

    const speed = 5.2 + p * 7.8;
    this.itemId = itemId;
    this.startFloorY =
      origin.y >= 3.0 ? 4.0 : origin.y >= -1.0 ? 0.0 : -4.0;
    this.pos = {
      x: origin.x + nx * 0.4,
      y: origin.y - 0.1 + ny * 0.35,
      z: origin.z + nz * 0.4,
    };
    this.vel = {
      x: nx * speed,
      y: ny * speed + 2.4 + p * 1.4,
      z: nz * speed,
    };
    this.age = 0;
    this.active = true;

    const mesh = createPickupMesh(itemId);
    mesh.position.set(this.pos.x, this.pos.y, this.pos.z);
    this.scene.add(mesh);
    this.mesh = mesh;
  }

  public update(
    dt: number,
    walls: readonly WallBox[],
    ramps: readonly RampZone[],
    prisonBridgeLocked = true,
  ): ThrownLandedResult | null {
    if (!this.active) return null;
    this.age += dt;
    this.vel.y -= 15.5 * dt;

    const nextX = this.pos.x + this.vel.x * dt;
    const ceilingY = this.startFloorY + 3.45;
    let nextY = this.pos.y + this.vel.y * dt;
    if (nextY >= ceilingY) {
      nextY = ceilingY;
      if (this.vel.y > 0) this.vel.y *= -0.35;
    }
    const nextZ = this.pos.z + this.vel.z * dt;

    const floorYGuess =
      nextY >= 2.2 ? 4.0 : nextY >= -2.0 ? 0.0 : -4.0;
    const resolved = resolveCircleVsWalls(
      nextX,
      nextZ,
      0.22,
      floorYGuess,
      walls,
    );

    if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.03) {
      // Bounce softly off walls/furniture
      this.vel.x *= -0.32;
      this.vel.z *= -0.32;
    }

    this.pos.x = resolved.x;
    this.pos.z = resolved.z;
    this.pos.y = nextY;

    const floorY = sampleFloorHeight(
      this.pos.x,
      this.pos.z,
      floorYGuess,
      ramps,
    );
    const groundY = Math.max(-4.0, floorY) + 0.14;

    if (this.pos.y <= groundY || this.age >= 2.2) {
      const landedPos: Vec3 = {
        x: this.pos.x,
        y: Math.max(-4.0, floorY),
        z: this.pos.z,
      };
      if (
        !prisonBridgeLocked &&
        landedPos.y >= 3.0 &&
        landedPos.x >= 14.2 &&
        landedPos.x <= 18.4 &&
        Math.abs(landedPos.z) <= 4.1
      ) {
        landedPos.x = 13.8;
        landedPos.y = 4.0;
        landedPos.z = Math.max(-2.6, Math.min(2.6, landedPos.z));
      }
      const landedId = this.itemId;
      this.clear();
      return { itemId: landedId, pos: landedPos };
    }

    if (this.mesh) {
      this.mesh.position.set(this.pos.x, this.pos.y, this.pos.z);
      this.mesh.rotation.x += dt * 7.5;
      this.mesh.rotation.y += dt * 5.0;
    }
    return null;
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
