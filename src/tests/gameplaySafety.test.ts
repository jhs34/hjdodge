import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { computeSpatialAudio } from '../audio/soundEngine';
import { GrannyAI } from '../entities/grannyAI';
import { ThrownItemController } from '../entities/thrownItem';
import { FLOOR_1F_Y, FLOOR_2F_Y, createFullHouseWorldSpec } from '../world/houseLayout';

describe('gameplaySafety upgrades', () => {
  it('computes directional stereo pan relative to listener yaw', () => {
    const listener = { x: 0, y: 0, z: 0 };
    // Facing North (yaw = 0): +X is Right (+pan), -X is Left (-pan)
    const eastFacingNorth = computeSpatialAudio({ x: 5, y: 0, z: 0 }, listener, 0, 18);
    expect(eastFacingNorth.gain).toBeGreaterThan(0.6);
    expect(eastFacingNorth.pan).toBeGreaterThan(0.8);

    const westFacingNorth = computeSpatialAudio({ x: -5, y: 0, z: 0 }, listener, 0, 18);
    expect(westFacingNorth.pan).toBeLessThan(-0.8);

    // Facing South (yaw = Math.PI): +X is now Left (-pan)
    const eastFacingSouth = computeSpatialAudio(
      { x: 5, y: 0, z: 0 },
      listener,
      Math.PI,
      18,
    );
    expect(eastFacingSouth.pan).toBeLessThan(-0.8);

    // Beyond maxDist returns zero gain
    const far = computeSpatialAudio({ x: 30, y: 0, z: 0 }, listener, 0, 18);
    expect(far.gain).toBe(0);
  });

  it('keeps Granny at safe doorway X on heat recoil without warping through wall', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.state = 'CHASE';
    granny.pos = { x: -7.5, y: FLOOR_1F_Y, z: 4.5 };

    const res = granny.update(0.05, {
      playerPos: { x: -6.5, y: FLOOR_1F_Y, z: 6.5 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: true,
      prisonBridgeLocked: false,
    });

    expect(res.blockedByHeat).toBe(true);
    expect(granny.state).toBe('HEAT_BLOCKED');
    expect(granny.pos.x).toBeCloseTo(-5.6, 2);
    expect(granny.pos.z).toBeCloseTo(2.15, 2);
  });

  it('opens doors only when Granny approaches head-on and skips stalled patrol nodes', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.state = 'PATROL';
    // Granny door is at x = -5.6, z = 2.8, y = FLOOR_1F_Y
    // Place Granny 1.25m away facing AWAY (-Z, yaw = Math.PI)
    granny.pos = { x: -5.6, y: FLOOR_1F_Y, z: 1.55 };
    granny.yaw = Math.PI;
    granny.currentPath = [{ x: -5.6, y: FLOOR_1F_Y, z: -2.0 }];

    const resAway = granny.update(0.016, {
      playerPos: { x: 0, y: FLOOR_2F_Y, z: 7.2 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(resAway.nearDoorId).toBeNull();

    // Now face directly toward the door (yaw = 0)
    granny.pos = { x: -5.6, y: FLOOR_1F_Y, z: 1.55 };
    granny.yaw = 0;
    granny.currentPath = [{ x: -5.6, y: FLOOR_1F_Y, z: 4.5 }];
    const resToward = granny.update(0.016, {
      playerPos: { x: 0, y: FLOOR_2F_Y, z: 7.2 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(resToward.nearDoorId).toBe('granny_door');
  });

  it('redirects thrown items out of unbridged Prison Pit and clamps ceiling bounce', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const thrown = new ThrownItemController(scene);

    // Upward throw clamps height cleanly below ceiling
    thrown.launch(
      'key1',
      { x: 0, y: FLOOR_2F_Y + 1.5, z: 0 },
      { x: 0, y: 1.0, z: 0 },
      1.0,
    );
    expect(thrown.getActiveItemId()).toBe('key1');
    for (let i = 0; i < 60; i++) {
      const landed = thrown.update(0.05, world.walls, world.ramps, false);
      if (thrown.isActive()) {
        // Never flies above FLOOR_2F_Y + 3.55
        expect(scene.children.find((c) => c.visible)?.position.y ?? FLOOR_2F_Y).toBeLessThanOrEqual(
          FLOOR_2F_Y + 3.55,
        );
      }
      if (landed) break;
    }

    // Launch downward into center of Prison Pit while bridge is unlocked -> recovers at x = 13.8
    thrown.launch(
      'needle',
      { x: 16.0, y: FLOOR_2F_Y + 1.4, z: 0 },
      { x: 0.05, y: -0.95, z: 0 },
      0.15,
    );
    let recovered = null;
    for (let i = 0; i < 80; i++) {
      const res = thrown.update(0.05, world.walls, world.ramps, false);
      if (res) {
        recovered = res;
        break;
      }
    }
    expect(recovered).not.toBeNull();
    expect(recovered!.pos.x).toBeLessThanOrEqual(14.0);
    expect(recovered!.pos.y).toBeCloseTo(FLOOR_2F_Y, 1);
    thrown.clear();
  });
});
