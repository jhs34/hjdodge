import { describe, expect, it } from 'vitest';
import {
  hasLineOfSight,
  resolveCircleVsWalls,
  sampleFloorHeightDetailed,
} from '../world/collision';
import {
  createFullHouseWorldSpec,
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
} from '../world/houseLayout';
import type { WallBox } from '../types/game';

describe('3D collision & multi-floor spatial helpers', () => {
  it('pushes player circle out of solid walls and slides smoothly', () => {
    const walls: WallBox[] = [
      { minX: -2, maxX: 2, minZ: 1.88, maxZ: 2.12, minY: 4.0, maxY: 7.4, solid: true },
    ];
    const resolved = resolveCircleVsWalls(0.2, 2.25, 0.34, 4.0, walls);
    expect(resolved.x).toBeCloseTo(0.2, 4);
    expect(resolved.z).toBeCloseTo(2.46, 4);
  });

  it('blocks start room exit when door is closed and allows exit when opened', () => {
    const world = createFullHouseWorldSpec();
    const closedResult = resolveCircleVsWalls(
      0,
      2.15,
      0.34,
      FLOOR_2F_Y,
      world.walls,
    );
    expect(closedResult.z).toBeGreaterThanOrEqual(2.45);

    const doorWall = world.walls.find((w) => w.id === 'door_wall_start');
    expect(doorWall).toBeDefined();
    doorWall!.solid = false;

    const openResult = resolveCircleVsWalls(
      0,
      1.85,
      0.34,
      FLOOR_2F_Y,
      world.walls,
    );
    expect(openResult.z).toBeCloseTo(1.85, 4);
  });

  it('isolates vertical floor walls so 2F walls never collide with 1F or B1 players', () => {
    const world = createFullHouseWorldSpec();
    // 2F start room south wall sits at Z = 8.0, Y = 4.0..7.4.
    // On 1F (Y = 0.0) at X = 0, Z = 8.0 is inside Granny/Empty wall boundary? Actually X=-0.35 has wall, X=+1.5 is open Empty Room!
    const f1Pos = resolveCircleVsWalls(1.5, 8.0, 0.34, FLOOR_1F_Y, world.walls);
    expect(f1Pos.z).toBeCloseTo(8.0, 4);

    // On B1 (Y = -4.0) at X = -2.0, Z = 8.0 is open inside Knife Room
    const b1Pos = resolveCircleVsWalls(-2.0, 8.0, 0.34, FLOOR_B1_Y, world.walls);
    expect(b1Pos.z).toBeCloseTo(8.0, 4);
  });

  it('interpolates both 2F->1F (Z-axis creaky) and 1F->B1 (X-axis) stairs', () => {
    const world = createFullHouseWorldSpec();

    const s21Mid = sampleFloorHeightDetailed(6.4, -6.0, 2.0, world.ramps);
    expect(s21Mid.y).toBeCloseTo(2.0, 3);
    expect(s21Mid.creaky).toBe(true);

    const s21Bottom = sampleFloorHeightDetailed(6.4, -10.0, 0.2, world.ramps);
    expect(s21Bottom.y).toBeCloseTo(FLOOR_1F_Y, 3);

    const s1bMid = sampleFloorHeightDetailed(12.5, -11.0, -2.0, world.ramps);
    expect(s1bMid.y).toBeCloseTo(-2.0, 3);
    expect(s1bMid.creaky).toBe(false);

    const s1bBottom = sampleFloorHeightDetailed(16.5, -11.0, -3.8, world.ramps);
    expect(s1bBottom.y).toBeCloseTo(FLOOR_B1_Y, 3);
  });

  it('correctly evaluates line-of-sight across walls', () => {
    const walls: WallBox[] = [
      { minX: -3, maxX: 3, minZ: 1.9, maxZ: 2.1, minY: 4.0, maxY: 7.4, solid: true },
    ];

    expect(
      hasLineOfSight({ x: 0, y: 5.5, z: 4 }, { x: 0, y: 5.5, z: 0 }, walls),
    ).toBe(false);

    expect(
      hasLineOfSight({ x: 0, y: 5.5, z: 4 }, { x: 0, y: 5.5, z: 2.5 }, walls),
    ).toBe(true);
  });
});
