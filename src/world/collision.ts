import type { RampZone, Vec3, WallBox } from '../types/game';

export function resolveCircleVsWalls(
  x: number,
  z: number,
  radius: number,
  floorY: number,
  walls: readonly WallBox[],
): { x: number; z: number } {
  let px = x;
  let pz = z;

  const bodyMinY = floorY + 0.15;
  const bodyMaxY = floorY + 1.65;

  // Two solver passes prevent corner jittering
  for (let pass = 0; pass < 2; pass++) {
    for (const wall of walls) {
      if (!wall.solid) continue;
      if (wall.maxY <= bodyMinY || wall.minY >= bodyMaxY) continue;

      const closestX = Math.max(wall.minX, Math.min(px, wall.maxX));
      const closestZ = Math.max(wall.minZ, Math.min(pz, wall.maxZ));

      const dx = px - closestX;
      const dz = pz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq >= radius * radius) continue;

      if (distSq > 1e-8) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        px += (dx / dist) * push;
        pz += (dz / dist) * push;
      } else {
        // Center is inside AABB; push out along shallowest penetration axis
        const penLeft = Math.abs(px - wall.minX);
        const penRight = Math.abs(wall.maxX - px);
        const penTop = Math.abs(pz - wall.minZ);
        const penBottom = Math.abs(wall.maxZ - pz);
        const minPen = Math.min(penLeft, penRight, penTop, penBottom);

        if (minPen === penLeft) px = wall.minX - radius;
        else if (minPen === penRight) px = wall.maxX + radius;
        else if (minPen === penTop) pz = wall.minZ - radius;
        else pz = wall.maxZ + radius;
      }
    }
  }

  return { x: px, z: pz };
}

export interface RampSample {
  y: number;
  rampId: string | null;
  creaky: boolean;
  ramp?: RampZone | null;
}

export function sampleFloorHeightDetailed(
  x: number,
  z: number,
  currentY: number,
  ramps: readonly RampZone[],
): RampSample {
  for (const ramp of ramps) {
    if (x < ramp.minX || x > ramp.maxX || z < ramp.minZ || z > ramp.maxZ) {
      continue;
    }
    const minY = Math.min(ramp.startY, ramp.endY) - 0.65;
    const maxY = Math.max(ramp.startY, ramp.endY) + 0.65;
    if (currentY < minY || currentY > maxY) continue;

    const coord = ramp.axis === 'x' ? x : z;
    const span = ramp.endPos - ramp.startPos;
    if (Math.abs(span) < 1e-5) {
      return { y: ramp.startY, rampId: ramp.id, creaky: Boolean(ramp.creaky), ramp };
    }
    const t = Math.max(0, Math.min(1, (coord - ramp.startPos) / span));
    return {
      y: ramp.startY + (ramp.endY - ramp.startY) * t,
      rampId: ramp.id,
      creaky: Boolean(ramp.creaky),
      ramp,
    };
  }
  return { y: currentY, rampId: null, creaky: false, ramp: null };
}

export function sampleFloorHeight(
  x: number,
  z: number,
  currentY: number,
  ramps: readonly RampZone[],
): number {
  return sampleFloorHeightDetailed(x, z, currentY, ramps).y;
}

function rayIntersectsAabb(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  box: WallBox,
): boolean {
  let tMin = 0;
  let tMax = maxDist;

  const axes: Array<[number, number, number, number]> = [
    [origin.x, dir.x, box.minX, box.maxX],
    [origin.y, dir.y, box.minY, box.maxY],
    [origin.z, dir.z, box.minZ, box.maxZ],
  ];

  for (const [orig, d, bMin, bMax] of axes) {
    if (Math.abs(d) < 1e-8) {
      if (orig < bMin || orig > bMax) return false;
    } else {
      const invD = 1 / d;
      let t1 = (bMin - orig) * invD;
      let t2 = (bMax - orig) * invD;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return false;
    }
  }
  return true;
}

export function hasLineOfSight(
  from: Vec3,
  to: Vec3,
  walls: readonly WallBox[],
): boolean {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dz = to.z - from.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 1e-4) return true;

  const dir: Vec3 = { x: dx / dist, y: dy / dist, z: dz / dist };
  for (const wall of walls) {
    if (!wall.solid) continue;
    if (rayIntersectsAabb(from, dir, dist - 0.05, wall)) {
      return false;
    }
  }
  return true;
}
