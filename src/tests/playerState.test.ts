import { describe, expect, it } from 'vitest';
import { MAX_TRAPS, PlayerController } from '../entities/playerController';
import {
  createStage1WorldSpec,
  PLAYER_START_SPAWN,
} from '../world/houseLayout';

describe('Player state, speed/noise, hiding, and traps', () => {
  it('distinguishes quiet slow walk vs loud fast walk with stamina drain & recovery', () => {
    const world = createStage1WorldSpec();
    const player = new PlayerController(PLAYER_START_SPAWN);

    const slowRes = player.update(
      0.5,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(player.sprinting).toBe(false);
    expect(player.noiseLevel).toBe('quiet');
    expect(player.stamina).toBe(100);
    expect(slowRes.justExitedStartRoom).toBe(false);

    const zAfterSlow = player.pos.z;
    player.update(
      0.5,
      { forward: 1, strafe: 0, wantFast: true },
      world.walls,
      world.ramps,
    );
    expect(player.sprinting).toBe(true);
    expect(player.noiseLevel).toBe('loud');
    expect(player.stamina).toBeLessThan(100);
    expect(zAfterSlow - player.pos.z).toBeGreaterThan(1.5);
  });

  it('enters and exits hiding spots safely and resets position to exitPos', () => {
    const world = createStage1WorldSpec();
    const player = new PlayerController(PLAYER_START_SPAWN);
    const bed = world.hidingSpots.find((s) => s.id === 'start_bed')!;

    player.enterHiding(bed);
    expect(player.hidingSpot?.id).toBe('start_bed');
    const hidePose = player.getCameraPose();
    expect(hidePose.pos.y).toBeCloseTo(bed.hideCameraPos.y, 4);

    player.exitHiding();
    expect(player.hidingSpot).toBeNull();
    expect(player.pos).toEqual(bed.exitPos);
  });

  it('allows placing at most 2 bear traps and stops at 0', () => {
    const world = createStage1WorldSpec();
    const player = new PlayerController(PLAYER_START_SPAWN);

    expect(player.trapsRemaining).toBe(MAX_TRAPS);
    const t1 = player.placeTrap(world.walls);
    const t2 = player.placeTrap(world.walls);
    const t3 = player.placeTrap(world.walls);

    expect(t1).not.toBeNull();
    expect(t2).not.toBeNull();
    expect(t3).toBeNull();
    expect(player.trapsRemaining).toBe(0);
    expect(player.placedTraps).toHaveLength(2);
  });

  it('detects exiting start room threshold once door opens', () => {
    const world = createStage1WorldSpec();
    const player = new PlayerController({ x: 0, y: 4.0, z: 2.3 });
    const doorWall = world.walls.find((w) => w.id === 'door_wall_start')!;
    doorWall.solid = false;

    const res = player.update(
      0.4,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(res.justExitedStartRoom).toBe(true);
    expect(player.hasExitedStartRoom).toBe(true);
  });
});
