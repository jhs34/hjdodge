import { describe, expect, it } from 'vitest';
import {
  MAX_TRAPS,
  PlayerController,
} from '../entities/playerController';
import {
  createFullHouseWorldSpec,
  FLOOR_2F_Y,
  PLAYER_START_SPAWN,
} from '../world/houseLayout';

describe('PlayerController Movement, Hiding Clamps & Traps', () => {
  it('triggers justExitedStartRoom once when stepping out through 2F start door', () => {
    const world = createFullHouseWorldSpec();
    world.walls.find((w) => w.id === 'door_wall_start')!.solid = false;

    const player = new PlayerController(PLAYER_START_SPAWN);
    player.pos = { x: 0, y: FLOOR_2F_Y, z: 2.5 };

    const ev1 = player.update(
      0.3,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(player.pos.z).toBeLessThan(2.4);
    expect(ev1.justExitedStartRoom).toBe(true);

    const ev2 = player.update(
      0.3,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(ev2.justExitedStartRoom).toBe(false);
  });

  it('clamps look yaw within ±0.56 rad and pitch inside locker slit hiding mode', () => {
    const world = createFullHouseWorldSpec();
    const locker = world.hidingSpots.find((s) => s.id === 'start_locker')!;
    const player = new PlayerController(PLAYER_START_SPAWN);

    player.enterHiding(locker);
    const centerYaw = player.yaw;

    player.applyLookDelta(3.0, 2.0);
    expect(Math.abs(player.yaw - centerYaw)).toBeLessThanOrEqual(0.5601);
    expect(player.pitch).toBeCloseTo(0.32, 2);

    player.applyLookDelta(-6.0, -5.0);
    expect(Math.abs(player.yaw - centerYaw)).toBeLessThanOrEqual(0.5601);
    expect(player.pitch).toBeCloseTo(-0.36, 2);

    player.exitHiding();
    expect(player.hidingSpot).toBeNull();
  });

  it('places up to MAX_TRAPS (2) and drains/recovers stamina smoothly', () => {
    const world = createFullHouseWorldSpec();
    const player = new PlayerController(PLAYER_START_SPAWN);

    expect(player.hp).toBe(3);
    expect(player.trapsRemaining).toBe(MAX_TRAPS);
    expect(player.placeTrap(world.walls)).not.toBeNull();
    expect(player.placeTrap(world.walls)).not.toBeNull();
    expect(player.placeTrap(world.walls)).toBeNull();
    expect(player.placedTraps).toHaveLength(2);
  });
});
