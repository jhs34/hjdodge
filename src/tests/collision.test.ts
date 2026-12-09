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
  getRoomAtPosition,
} from '../world/houseLayout';
import { findNavPath } from '../world/navGraph';

describe('World Collision, Expanded Layout & Navigation', () => {
  it('blocks solid walls/closed doors and opens when door wall becomes non-solid', () => {
    const world = createFullHouseWorldSpec();

    const southBlocked = resolveCircleVsWalls(0, 10.2, 0.34, FLOOR_2F_Y, world.walls);
    expect(southBlocked.z).toBeLessThan(10.0);

    const doorBlocked = resolveCircleVsWalls(0, 2.7, 0.34, FLOOR_2F_Y, world.walls);
    expect(doorBlocked.z).toBeLessThanOrEqual(2.8 - 0.12 - 0.34 + 1.0);

    const startDoorWall = world.walls.find((w) => w.id === 'door_wall_start')!;
    startDoorWall.solid = false;
    const passThrough = resolveCircleVsWalls(0, 2.8, 0.34, FLOOR_2F_Y, world.walls);
    expect(passThrough.x).toBeCloseTo(0, 2);
    expect(passThrough.z).toBeCloseTo(2.8, 2);
  });

  it('seals the 1F Living Room East wall mesh/collider completely', () => {
    const world = createFullHouseWorldSpec();
    const eastWall = world.walls.find((w) => w.id === 'f1_east_main');
    expect(eastWall).toBeDefined();
    expect(eastWall!.solid).toBe(true);

    // Trying to cross x=7.0 at z=-5.0 from Living Room inside is pushed back inside (< 7.0)
    const pushed = resolveCircleVsWalls(6.85, -5.0, 0.34, FLOOR_1F_Y, world.walls);
    expect(pushed.x).toBeLessThan(6.6);
  });

  it('samples 2F->1F creaky stairs and 1F->B1 basement stairs accurately', () => {
    const world = createFullHouseWorldSpec();

    const topStair = sampleFloorHeightDetailed(8.4, -2.8, FLOOR_2F_Y, world.ramps);
    expect(topStair.y).toBeCloseTo(FLOOR_2F_Y, 2);
    expect(topStair.creaky).toBe(true);

    const midStair = sampleFloorHeightDetailed(8.4, -7.2, 2.0, world.ramps);
    expect(midStair.y).toBeCloseTo(2.0, 1);
    expect(midStair.creaky).toBe(true);

    const botStair = sampleFloorHeightDetailed(8.4, -11.6, FLOOR_1F_Y, world.ramps);
    expect(botStair.y).toBeCloseTo(FLOOR_1F_Y, 2);

    const midB1Stair = sampleFloorHeightDetailed(15.6, -13.6, -2.0, world.ramps);
    expect(midB1Stair.y).toBeCloseTo(-2.0, 1);
    expect(midB1Stair.creaky).toBe(false);
    expect(getRoomAtPosition({ x: 15.6, y: FLOOR_B1_Y, z: 0 })).toBe('basement_hall');
  });

  it('supports Granny-style 2F back-loop passage, 1F dual kitchen doors, and prison bridge lock', () => {
    const world = createFullHouseWorldSpec();

    const blockedBridge = findNavPath(
      { x: 13.4, y: FLOOR_2F_Y, z: 0 },
      { x: 21.0, y: FLOOR_2F_Y, z: 0 },
      { allowPrisonBridge: false },
    );
    expect(blockedBridge.some((p) => p.x >= 20)).toBe(false);

    const unlockedBridge = findNavPath(
      { x: 13.4, y: FLOOR_2F_Y, z: 0 },
      { x: 21.0, y: FLOOR_2F_Y, z: 0 },
      { allowPrisonBridge: true },
    );
    expect(unlockedBridge.length).toBeGreaterThanOrEqual(2);
    expect(unlockedBridge[unlockedBridge.length - 1].x).toBeGreaterThanOrEqual(20);

    const backLoopRoute = findNavPath(
      { x: -13.6, y: FLOOR_2F_Y, z: -3.2 },
      { x: 0, y: FLOOR_2F_Y, z: 0 },
    );
    expect(backLoopRoute.length).toBeGreaterThanOrEqual(3);

    const multiFloorRoute = findNavPath(
      { x: 0, y: FLOOR_2F_Y, z: 6.2 },
      { x: 12.8, y: FLOOR_B1_Y, z: 10.5 },
    );
    expect(multiFloorRoute.length).toBeGreaterThan(8);

    // Structural walls block line of sight between start room and living room
    expect(
      hasLineOfSight(
        { x: 0, y: FLOOR_2F_Y + 1.4, z: 7.0 },
        { x: 0, y: FLOOR_2F_Y + 1.4, z: 0 },
        world.walls,
      ),
    ).toBe(false);
  });
});
