import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  GRANNY_SPAWN,
  GRANNY_STUN_SECONDS,
  GRANNY_TRAP_SECONDS,
  GrannyAI,
} from '../entities/grannyAI';
import { NeedleProjectileController } from '../entities/needleProjectile';
import type { PlacedTrap } from '../types/game';
import { createFullHouseWorldSpec } from '../world/houseLayout';
import { findNavPath } from '../world/navGraph';

describe('Stage 3: 3-floor NavGraph, Granny AI, Traps, 1-Use Needle & 69C Barrier', () => {
  it('finds 3-floor paths across 2F, 1F, and B1 and respects room gates', () => {
    const path2fToB1 = findNavPath(
      { x: 0, y: 4.0, z: 0 },
      { x: 10.0, y: -4.0, z: 7.2 },
    );
    expect(path2fToB1.length).toBeGreaterThan(5);
    expect(path2fToB1[path2fToB1.length - 1].y).toBe(-4.0);

    // Granny bedroom blocked when heated
    const blockedPath = findNavPath(
      { x: -1.5, y: 0, z: -5.2 },
      { x: -3.8, y: 0, z: 5.2 },
      { blockGrannyBedroom: true },
    );
    expect(blockedPath.every((p) => p.z < 1.9)).toBe(true);
  });

  it('stays DORMANT until woken up, investigates noise, and chases on line-of-sight', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    expect(granny.state).toBe('DORMANT');

    // No action while dormant
    const idleRes = granny.update(0.1, {
      playerPos: { x: 0, y: 4.0, z: 5.5 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(idleRes.caughtPlayer).toBe(false);
    expect(granny.pos).toEqual(GRANNY_SPAWN);

    // Wake up when player exits start room
    granny.wakeUp({ x: 0, y: 4.0, z: 0 });
    expect(granny.state).toBe('INVESTIGATE');

    // Clear LOS on 1F triggers CHASE
    granny.pos = { x: -1.5, y: 0.0, z: -5.2 };
    granny.yaw = 0; // Facing +Z toward player at (-1.5, 0, -2.0)
    granny.update(0.05, {
      playerPos: { x: -1.5, y: 0.0, z: -2.0 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(granny.state).toBe('CHASE');
  });

  it('catches player hiding only when spotted beforehand, passing safely if hidden unseen', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.pos = { x: -0.9, y: 4.0, z: 5.9 };

    // Unseen hide -> Granny does not spot or catch player
    const spottedFalse = granny.notifyPlayerEnteredHide(
      'start_bed',
      { x: 10, y: 0, z: 0 }, // far away / not visible
      world.walls,
    );
    expect(spottedFalse).toBe(false);

    const passRes = granny.update(0.05, {
      playerPos: { x: -2.0, y: 4.0, z: 5.9 },
      playerHidingSpotId: 'start_bed',
      playerHidingPos: { x: -1.45, y: 4.55, z: 5.9 },
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(passRes.caughtPlayer).toBe(false);

    // Spotted while chasing -> Granny drags player out of hiding spot!
    granny.state = 'CHASE';
    const spottedTrue = granny.notifyPlayerEnteredHide(
      'start_bed',
      { x: -1.4, y: 4.0, z: 5.9 },
      world.walls,
    );
    expect(spottedTrue).toBe(true);

    const catchRes = granny.update(0.05, {
      playerPos: { x: -2.0, y: 4.0, z: 5.9 },
      playerHidingSpotId: 'start_bed',
      playerHidingPos: { x: -1.45, y: 4.55, z: 5.9 },
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(catchRes.caughtPlayer).toBe(true);
  });

  it('immobilizes Granny for 10s when stepping on a placed bear trap', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.pos = { x: 0, y: 4.0, z: 0.2 };

    const traps: PlacedTrap[] = [
      { id: 'trap_1', x: 0.1, y: 4.0, z: 0.2, triggered: false },
    ];

    const res = granny.update(0.05, {
      playerPos: { x: -6, y: 4.0, z: 0 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps,
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    });
    expect(res.steppedTrapId).toBe('trap_1');
    expect(traps[0].triggered).toBe(true);
    expect(granny.state).toBe('TRAPPED');
    expect(granny.trapTimer).toBe(GRANNY_TRAP_SECONDS);
  });

  it('stuns Granny for 30s on needle hit and discards missed 1-use needle', () => {
    const world = createFullHouseWorldSpec();
    const scene = new THREE.Scene();
    const projectile = new NeedleProjectileController(scene);

    // Fire directly at Granny at (0, 4, -2)
    projectile.fire({ x: 0, y: 5.1, z: 0.5 }, { x: 0, y: 0, z: -1 });
    let outcome = 'FLYING';
    for (let i = 0; i < 15 && outcome === 'FLYING'; i++) {
      outcome = projectile.update(0.02, world.walls, { x: 0, y: 4.0, z: -1.5 }, true);
    }
    expect(outcome).toBe('HIT_GRANNY');

    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.applyNeedleHit();
    expect(granny.state).toBe('STUNNED');
    expect(granny.stunTimer).toBe(GRANNY_STUN_SECONDS);

    // Fire into wall -> MISSED
    projectile.fire({ x: 0, y: 5.1, z: 0.5 }, { x: 0, y: 0, z: -1 });
    let missOutcome = 'FLYING';
    for (let i = 0; i < 20 && missOutcome === 'FLYING'; i++) {
      missOutcome = projectile.update(0.02, world.walls, { x: -10, y: 0, z: -10 }, true);
    }
    expect(missOutcome).toBe('MISSED');
  });

  it('blocks Granny from entering heated 69C Granny bedroom', () => {
    const world = createFullHouseWorldSpec();
    const grannyDoor = world.doors.find((d) => d.id === 'granny_door')!;
    const grannyDoorWall = world.walls.find((w) => w.id === 'door_wall_granny')!;
    grannyDoor.isOpen = true;
    grannyDoorWall.solid = false;

    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.pos = { x: -4.25, y: 0.0, z: 1.55 };
    granny.yaw = 0; // Facing +Z into Granny bedroom doorway
    granny.state = 'CHASE';

    const res = granny.update(0.15, {
      playerPos: { x: -4.25, y: 0.0, z: 5.5 },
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
    expect(granny.pos.z).toBeLessThan(1.65);
  });
});
