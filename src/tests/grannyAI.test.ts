import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  GRANNY_SPAWN,
  GRANNY_STUN_SECONDS,
  GRANNY_TRAP_SECONDS,
  GrannyAI,
} from '../entities/grannyAI';
import { NeedleProjectileController } from '../entities/needleProjectile';
import { createFullHouseWorldSpec, FLOOR_1F_Y, FLOOR_2F_Y } from '../world/houseLayout';

describe('Granny AI Collision, LOS, Trap/Needle Recovery & Hearing', () => {
  it('prevents clipping through solid furniture during chase and blocks LOS via tall furniture', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);

    // Living Room sofa AABB: minX=-3.4, maxX=-0.6, minZ=-4.05, maxZ=-2.75
    granny.pos = { x: -2.0, y: FLOOR_1F_Y, z: -2.2 };
    granny.yaw = Math.PI; // looking toward -Z (across sofa)

    // Stepping straight toward sofa cannot place Granny inside sofa bounds
    for (let i = 0; i < 8; i++) {
      granny.update(0.1, {
        playerPos: { x: -2.0, y: FLOOR_1F_Y, z: -5.5 },
        playerHidingSpotId: null,
        playerHidingPos: null,
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [],
        grannyRoomHeated: false,
        prisonBridgeLocked: false,
      });
    }
    const insideSofa =
      granny.pos.x > -3.4 &&
      granny.pos.x < -0.6 &&
      granny.pos.z > -4.05 &&
      granny.pos.z < -2.75;
    expect(insideSofa).toBe(false);

    // Tall furniture obstacle in B1 (pillar W: X in [4.85, 6.15], Z in [-4.25, -2.95], height 3.6) blocks LOS
    granny.pos = { x: 2.8, y: -4.0, z: -3.6 };
    granny.yaw = Math.PI / 2;
    expect(
      granny.canSeePosition({ x: 8.5, y: -4.0, z: -3.6 }, world.walls),
    ).toBe(false);
  });

  it('catches player ONLY if spotted hiding, otherwise forgets & patrols away', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);

    // Safe hide out of sight
    granny.pos = { x: -2.0, y: FLOOR_1F_Y, z: -6.2 };
    const startLocker = world.hidingSpots.find((s) => s.id === 'start_locker')!;
    const safeHide = granny.notifyPlayerEnteredHide(
      startLocker.id,
      startLocker.interactPos,
      world.walls,
    );
    expect(safeHide).toBe(false);

    // Spotted in direct sight -> CHASE/spottedHideSpotId catches on arrival (+PI/2 faces +X East toward start_locker)
    granny.pos = { x: 0, y: FLOOR_2F_Y, z: 7.2 };
    granny.yaw = Math.PI / 2;
    const caughtHide = granny.notifyPlayerEnteredHide(
      startLocker.id,
      startLocker.interactPos,
      world.walls,
    );
    expect(caughtHide).toBe(true);

    let caught = false;
    for (let i = 0; i < 15 && !caught; i++) {
      const res = granny.update(0.1, {
        playerPos: startLocker.interactPos,
        playerHidingSpotId: startLocker.id,
        playerHidingPos: startLocker.interactPos,
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [],
        grannyRoomHeated: false,
        prisonBridgeLocked: false,
      });
      caught = res.caughtPlayer;
    }
    expect(caught).toBe(true);
  });

  it('supports bear trap capture (10s), 69C room recoil, needle hit/miss recovery & stuck needle retrieval', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    expect(granny.pos).toEqual(GRANNY_SPAWN);

    // 1. Needle hit sets 30s stun + stuck needle flag
    const needle = new NeedleProjectileController(scene);
    granny.pos = { x: 0, y: FLOOR_2F_Y, z: 0 };
    needle.fire({ x: 0, y: FLOOR_2F_Y + 1.2, z: 3.0 }, { x: 0, y: 0, z: -1 });
    let hitOutcome = 'FLYING';
    for (let i = 0; i < 12 && hitOutcome === 'FLYING'; i++) {
      hitOutcome = needle.update(0.05, world.walls, granny.pos, true).outcome;
    }
    expect(hitOutcome).toBe('HIT_GRANNY');
    granny.applyNeedleHit();
    expect(granny.state).toBe('STUNNED');
    expect(granny.stunTimer).toBe(GRANNY_STUN_SECONDS);
    expect(granny.hasStuckNeedle).toBe(true);
    // Cannot recover while merely stunned (must wait for bear trap!)
    expect(granny.recoverNeedle()).toBe(false);

    // Expire stun -> returns to PATROL, then step onto bear trap -> becomes TRAPPED 10s -> needle recoverable once
    const ctxNoTrap = {
      playerPos: { x: 10, y: FLOOR_1F_Y, z: -10 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    };
    granny.update(GRANNY_STUN_SECONDS + 0.1, ctxNoTrap);
    expect(granny.state).toBe('PATROL');

    const trap = { id: 't1', x: 0, y: FLOOR_2F_Y, z: 0, triggered: false };
    const trapStep = granny.update(0.05, {
      ...ctxNoTrap,
      traps: [trap],
    });
    expect(trapStep.steppedTrapId).toBe('t1');
    expect(granny.state).toBe('TRAPPED');
    expect(granny.trapTimer).toBeLessThanOrEqual(GRANNY_TRAP_SECONDS);
    expect(granny.recoverNeedle()).toBe(true);
    expect(granny.hasStuckNeedle).toBe(false);
    expect(granny.recoverNeedle()).toBe(false);

    // 2. Needle miss returns floor-snapped recovery coordinates
    needle.fire({ x: 0, y: FLOOR_2F_Y + 1.2, z: 8.5 }, { x: 0, y: 0, z: 1 });
    let missRes = needle.update(0.05, world.walls, granny.pos, false);
    for (let i = 0; i < 20 && missRes.outcome === 'FLYING'; i++) {
      missRes = needle.update(0.05, world.walls, granny.pos, false);
    }
    expect(missRes.outcome).toBe('MISSED');
    expect(missRes.impactPos.y).toBeCloseTo(FLOOR_2F_Y + 0.14, 1);

    // 3. Heated bedroom blocks Granny when stepping into Granny Bedroom threshold
    const grannyBedroomTest = new GrannyAI();
    grannyBedroomTest.resetForNewDay(false);
    grannyBedroomTest.pos = { x: -5.6, y: FLOOR_1F_Y, z: 4.0 };
    const recoil = grannyBedroomTest.update(0.05, {
      playerPos: { x: 0, y: FLOOR_2F_Y, z: 0 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      grannyRoomHeated: true,
      prisonBridgeLocked: false,
    });
    expect(recoil.blockedByHeat).toBe(true);
    expect(grannyBedroomTest.state).toBe('HEAT_BLOCKED');

    needle.clear();
  });

  it('investigates loud thrown-item / sprint noise within radius', () => {
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.pos = { x: -2.0, y: FLOOR_1F_Y, z: -6.2 };

    // Noise out of radius ignored
    expect(granny.hearNoise({ x: -18, y: FLOOR_1F_Y, z: -6.2 }, 8.0)).toBe(false);
    // Thrown item noise (28m radius) switches to INVESTIGATE
    expect(granny.hearNoise({ x: 3.5, y: FLOOR_1F_Y, z: -4.0 }, 28.0)).toBe(true);
    expect(granny.state).toBe('INVESTIGATE');
  });

  it('sees across low sofa furniture, keeps chase for 3s on brief LOS loss, and hears 6m walking from behind', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);

    // Waist-height Living Room sofa does NOT block Granny line of sight
    granny.pos = { x: -2.0, y: FLOOR_1F_Y, z: -2.0 };
    granny.yaw = Math.PI; // looking -Z across sofa
    expect(
      granny.canSeePosition({ x: -2.0, y: FLOOR_1F_Y, z: -5.5 }, world.walls),
    ).toBe(true);

    // Acquire CHASE in Living Room then step behind a structural wall (2F bathroom wall) -> persists ~3s
    const chaseCtx = {
      playerPos: { x: -2.0, y: FLOOR_1F_Y, z: -5.5 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      grannyRoomHeated: false,
      prisonBridgeLocked: false,
    };
    granny.update(0.1, chaseCtx);
    expect(granny.state).toBe('CHASE');

    // Break LOS behind Kitchen wall -> still CHASE during first 2.5s
    const hiddenCtx = {
      ...chaseCtx,
      playerPos: { x: -16.0, y: FLOOR_1F_Y, z: -6.0 },
    };
    for (let i = 0; i < 15; i++) {
      granny.update(0.1, hiddenCtx);
    }
    expect(granny.state).toBe('CHASE');

    // After > 3.0s grace expires, switches to INVESTIGATE sweep
    for (let i = 0; i < 20; i++) {
      granny.update(0.1, hiddenCtx);
    }
    expect(granny.state).toBe('INVESTIGATE');

    // Normal walking noise (6m) triggers even directly behind Granny's back
    const hearingGranny = new GrannyAI();
    hearingGranny.resetForNewDay(false);
    hearingGranny.pos = { x: -2.0, y: FLOOR_1F_Y, z: -6.0 };
    hearingGranny.yaw = 0; // facing +Z, noise at -Z behind her
    expect(
      hearingGranny.hearNoise({ x: -2.0, y: FLOOR_1F_Y, z: -11.4 }, 6.0),
    ).toBe(true);
    expect(hearingGranny.state).toBe('INVESTIGATE');
  });
});
