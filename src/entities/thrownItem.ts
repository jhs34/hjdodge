import * as THREE from 'three';
import type { ItemId, RampZone, Vec3, WallBox } from '../types/game';
import { createPickupMesh } from '../world/buildHouseScene';
import {
  hasLineOfSight,
  resolveCircleVsWalls,
  sampleFloorHeight,
} from '../world/collision';

export interface ThrownLandedResult {
  itemId: ItemId;
  pos: Vec3;
  hitKitchenSink?: boolean;
}

export function isKitchenSinkThrowHit(pos: Vec3): boolean {
  return (
    pos.x >= -21.5 &&
    pos.x <= -19.65 &&
    pos.z >= -4.65 &&
    pos.z <= -2.55 &&
    pos.y >= 0.35 &&
    pos.y <= 1.85
  );
}

function inferLaunchFloorY(originY: number): number {
  return originY >= 3.2 ? 4.0 : originY >= -0.8 ? 0.0 : -4.0;
}

function has2fFloorSlab(
  x: number,
  z: number,
  prisonBridgeLocked: boolean,
): boolean {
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

function resolveThrownCeilingY(
  x: number,
  z: number,
  activeFloorY: number,
): number {
  if (activeFloorY >= 3.2) return 7.45;
  if (activeFloorY >= -0.8) {
    // Living room open atrium & 2F->1F stairwell extend up to 2F roof
    if (x >= -10.8 && x <= 6.9 && z >= -15.0 && z <= -5.5) {
      return 7.45;
    }
    if (x >= 7.0 && x <= 10.9 && z >= -15.0 && z <= -2.8) {
      return 7.45;
    }
    return 3.45;
  }
  // B1->1F stairwell opens into 1F landing
  if (x >= 11.0 && x <= 20.2 && z >= -15.0 && z <= -12.2) {
    return 3.45;
  }
  return -0.55;
}

function resolveThrownGroundY(
  x: number,
  z: number,
  prevY: number,
  velY: number,
  activeFloorY: number,
  ramps: readonly RampZone[],
  prisonBridgeLocked: boolean,
): { groundFloorY: number; onRamp: boolean } {
  for (const r of ramps) {
    if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) {
      const midY = (r.startY + r.endY) * 0.5;
      const rampY = sampleFloorHeight(x, z, midY, ramps);
      if (
        rampY <= prevY + 0.45 &&
        rampY >= Math.min(activeFloorY, prevY) - 4.2
      ) {
        return { groundFloorY: rampY, onRamp: true };
      }
    }
  }

  // Never snap upward onto an upper floor slab unless already on 2F (or above 2F falling down)
  if (
    has2fFloorSlab(x, z, prisonBridgeLocked) &&
    (activeFloorY >= 3.2 || (prevY >= 4.0 && velY <= 0))
  ) {
    return { groundFloorY: 4.0, onRamp: false };
  }

  if (activeFloorY >= -0.8 || (prevY >= 0.0 && velY <= 0)) {
    return { groundFloorY: 0.0, onRamp: false };
  }

  return { groundFloorY: -4.0, onRamp: false };
}

export class ThrownItemController {
  private readonly scene: THREE.Scene;
  private active = false;
  private itemId: ItemId = 'key1';
  private pos: Vec3 = { x: 0, y: 0, z: 0 };
  private vel: Vec3 = { x: 0, y: 0, z: 0 };
  private mesh: THREE.Group | null = null;
  private age = 0;
  private activeFloorY = 0;
  private lastSafePos: Vec3 = { x: 0, y: 0, z: 0 };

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
    startFloorY?: number,
  ): void {
    this.clear();
    const p = Math.max(0.15, Math.min(1, power01));
    const len = Math.hypot(dir.x, dir.y, dir.z) || 1;
    const nx = dir.x / len;
    const ny = dir.y / len;
    const nz = dir.z / len;

    const speed = 5.2 + p * 7.8;
    const baseFloor =
      startFloorY !== undefined
        ? Math.max(-4.0, Math.min(4.0, startFloorY))
        : inferLaunchFloorY(origin.y);

    this.itemId = itemId;
    this.activeFloorY = baseFloor;

    const ceilAtOrigin = resolveThrownCeilingY(origin.x, origin.z, baseFloor);
    const spawnY = Math.max(
      baseFloor + 0.25,
      Math.min(ceilAtOrigin - 0.06, origin.y - 0.08),
    );

    this.pos = {
      x: origin.x,
      y: spawnY,
      z: origin.z,
    };
    this.lastSafePos = {
      x: origin.x,
      y: baseFloor,
      z: origin.z,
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

    const tallWalls = walls.filter((w) => w.maxY - w.minY >= 1.8);
    const estSpeed =
      Math.hypot(this.vel.x, this.vel.y, this.vel.z) + 15.5 * dt;
    const subSteps = Math.max(
      1,
      Math.min(16, Math.ceil((estSpeed * dt) / 0.12)),
    );
    const subDt = dt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      this.age += subDt;
      this.vel.y -= 15.5 * subDt;

      const prevY = this.pos.y;
      const ceilingY = resolveThrownCeilingY(
        this.pos.x,
        this.pos.z,
        this.activeFloorY,
      );

      const nextX = this.pos.x + this.vel.x * subDt;
      const nextZ = this.pos.z + this.vel.z * subDt;
      let nextY = this.pos.y + this.vel.y * subDt;

      if (nextY >= ceilingY) {
        nextY = ceilingY;
        if (this.vel.y > 0) {
          this.vel.y = -Math.max(1.2, this.vel.y * 0.35);
        }
      }

      const wallFloorY =
        this.activeFloorY >= 3.2
          ? 4.0
          : this.activeFloorY >= -0.8
            ? 0.0
            : -4.0;
      const resolved = resolveCircleVsWalls(
        nextX,
        nextZ,
        0.22,
        wallFloorY,
        walls,
      );

      if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.015) {
        // Bounce softly off walls/furniture
        this.vel.x *= -0.32;
        this.vel.z *= -0.32;
      }

      this.pos.x = resolved.x;
      this.pos.z = resolved.z;
      this.pos.y = nextY;

      if (this.itemId === 'key1' && isKitchenSinkThrowHit(this.pos)) {
        const landedPos = { ...this.pos };
        this.clear();
        return { itemId: 'key1', pos: landedPos, hitKitchenSink: true };
      }

      if (
        this.activeFloorY >= 3.2 &&
        nextY <= 4.14 &&
        isInUnbridgedPrisonPit(this.pos.x, this.pos.z, prisonBridgeLocked)
      ) {
        const landedId = this.itemId;
        this.clear();
        return {
          itemId: landedId,
          pos: {
            x: 13.8,
            y: 4.0,
            z: Math.max(-2.6, Math.min(2.6, this.pos.z)),
          },
        };
      }

      const { groundFloorY, onRamp } = resolveThrownGroundY(
        this.pos.x,
        this.pos.z,
        prevY,
        this.vel.y,
        this.activeFloorY,
        ramps,
        prisonBridgeLocked,
      );

      if (
        onRamp ||
        (groundFloorY <= this.activeFloorY + 0.05 &&
          this.pos.y <= groundFloorY + 3.45)
      ) {
        this.activeFloorY = groundFloorY;
      }

      const safeProbeY = Math.max(-4.0, groundFloorY) + 0.45;
      const prevProbeY = this.lastSafePos.y + 0.45;
      if (
        Math.abs(groundFloorY - this.lastSafePos.y) >= 1.2 ||
        hasLineOfSight(
          { x: this.lastSafePos.x, y: prevProbeY, z: this.lastSafePos.z },
          { x: this.pos.x, y: safeProbeY, z: this.pos.z },
          tallWalls,
        )
      ) {
        this.lastSafePos = {
          x: this.pos.x,
          y: Math.max(-4.0, groundFloorY),
          z: this.pos.z,
        };
      }

      const groundY = Math.max(-4.0, groundFloorY) + 0.14;
      if (this.pos.y <= groundY || this.age >= 3.2) {
        const baseLandY = Math.max(-4.0, groundFloorY);
        const safeLand = resolveCircleVsWalls(
          this.pos.x,
          this.pos.z,
          0.24,
          baseLandY,
          walls,
        );
        const landedPos: Vec3 = {
          x: safeLand.x,
          y: baseLandY,
          z: safeLand.z,
        };

        if (
          !prisonBridgeLocked &&
          landedPos.y >= 3.0 &&
          isInUnbridgedPrisonPit(landedPos.x, landedPos.z, prisonBridgeLocked)
        ) {
          landedPos.x = 13.8;
          landedPos.y = 4.0;
          landedPos.z = Math.max(-2.6, Math.min(2.6, landedPos.z));
        } else if (
          Math.abs(landedPos.y - this.lastSafePos.y) < 1.2 &&
          !hasLineOfSight(
            {
              x: this.lastSafePos.x,
              y: this.lastSafePos.y + 0.45,
              z: this.lastSafePos.z,
            },
            { x: landedPos.x, y: landedPos.y + 0.45, z: landedPos.z },
            tallWalls,
          )
        ) {
          const fallback = resolveCircleVsWalls(
            this.lastSafePos.x,
            this.lastSafePos.z,
            0.24,
            this.lastSafePos.y,
            walls,
          );
          landedPos.x = fallback.x;
          landedPos.y = this.lastSafePos.y;
          landedPos.z = fallback.z;
        }

        const landedId = this.itemId;
        const hitKitchenSink =
          landedId === 'key1' && isKitchenSinkThrowHit(landedPos);
        this.clear();
        return {
          itemId: landedId,
          pos: landedPos,
          ...(hitKitchenSink ? { hitKitchenSink: true } : {}),
        };
      }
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
