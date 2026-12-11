import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  GRANNY_CHASE_SPEED,
  GRANNY_GROGGY_CHASE_SPEED,
  GRANNY_GROGGY_SECONDS,
  GRANNY_SLEEP_SECONDS,
  GRANNY_SPAWN,
  GRANNY_STUN_SECONDS,
  GRANNY_TRAP_SECONDS,
  GrannyAI,
} from '../entities/grannyAI';
import { NeedleProjectileController } from '../entities/needleProjectile';
import { PlayerController, WALK_SPEED_SLOW } from '../entities/playerController';
import { hasLineOfSight } from '../world/collision';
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
        prisonBridgeLocked: false,
      });
      caught = res.caughtPlayer;
    }
    expect(caught).toBe(true);
  });

  it('supports bear trap capture (10s), stair traps, 69C sleep/wake cycle, needle hit/miss recovery & stuck needle retrieval', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    expect(granny.pos).toEqual(GRANNY_SPAWN);

    // 1. Needle hit sets 30s stun + stuck needle flag
    const needle = new NeedleProjectileController(scene);
    granny.pos = { x: 0, y: FLOOR_2F_Y, z: 0 };
    needle.fire({ x: 0, y: FLOOR_2F_Y + 1.2, z: 2.4 }, { x: 0, y: 0, z: -1 });
    let hitOutcome = 'FLYING';
    for (let i = 0; i < 12 && hitOutcome === 'FLYING'; i++) {
      hitOutcome = needle.update(0.05, world.walls, granny.pos, true).outcome;
    }
    expect(hitOutcome).toBe('HIT_GRANNY');
    expect(granny.applyNeedleHit()).toBe(true);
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

    // 3. Bear trap placed on 2F->1F stairs sits on the ramp height with matching rotX slope pitch
    const stairPlayer = new PlayerController({ x: 8.4, y: 2.3, z: -6.2 });
    stairPlayer.yaw = Math.PI;
    const stairTrap = stairPlayer.placeTrap(world.walls, world.ramps);
    expect(stairTrap).not.toBeNull();
    expect(stairTrap!.y).toBeGreaterThan(FLOOR_1F_Y + 1.0);
    expect(stairTrap!.y).toBeLessThan(FLOOR_2F_Y);
    expect(Math.abs(stairTrap!.rotX ?? 0)).toBeGreaterThan(0.2);

    // 4. 69C RUSH_TO_BED -> 40s SLEEPING -> wakes with 20s groggy slower chase (still faster than player walk!)
    expect(GRANNY_SLEEP_SECONDS).toBe(40);
    expect(GRANNY_GROGGY_SECONDS).toBe(20);
    const sleepGranny = new GrannyAI();
    sleepGranny.resetForNewDay(false);
    sleepGranny.pos = { x: -5.9, y: FLOOR_1F_Y, z: 6.2 };
    sleepGranny.triggerBlanketSleepRush({ walls: world.walls });
    expect(sleepGranny.state).toBe('RUSH_TO_BED');

    // Contact with unprotected player while rushing still kills without stopping sprint
    const rushContact = sleepGranny.update(0.05, {
      ...ctxNoTrap,
      playerPos: { x: -5.9, y: FLOOR_1F_Y, z: 6.8 },
    });
    expect(rushContact.caughtPlayer).toBe(true);

    let arrived = false;
    for (let i = 0; i < 25 && !arrived; i++) {
      const r = sleepGranny.update(0.08, ctxNoTrap);
      if (r.arrivedAtBed) arrived = true;
    }
    expect(arrived).toBe(true);
    expect(sleepGranny.state).toBe('SLEEPING');
    expect(sleepGranny.sleepTimer).toBe(40);

    // Advance full 40s sleep (should not wake before 40s, wakes at 40s)
    let woke = false;
    for (let i = 0; i < 42; i++) {
      const r = sleepGranny.update(1.0, ctxNoTrap);
      if (r.wokeFromSleep) {
        woke = true;
        break;
      }
    }
    expect(woke).toBe(true);
    expect(sleepGranny.groggyTimer).toBe(20);
    expect(GRANNY_GROGGY_CHASE_SPEED).toBeLessThan(GRANNY_CHASE_SPEED);
    expect(GRANNY_GROGGY_CHASE_SPEED).toBeGreaterThan(WALK_SPEED_SLOW);

    const groggyChase = sleepGranny.update(0.05, {
      ...ctxNoTrap,
      playerPos: { x: -5.9, y: FLOOR_1F_Y, z: 4.5 },
    });
    expect(sleepGranny.state).toBe('CHASE');
    expect(groggyChase.currentSpeed).toBe(GRANNY_GROGGY_CHASE_SPEED);

    // 5. Missed needle aimed sharply downward lands cleanly on current floor (2F, never falling through to 1F)
    const downOrigin = { x: 0, y: FLOOR_2F_Y + 1.5, z: 6.0 };
    needle.fire(downOrigin, { x: 0, y: -1, z: -0.6 }, FLOOR_2F_Y);
    let downRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    for (let i = 0; i < 20 && downRes.outcome === 'FLYING'; i++) {
      downRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    }
    expect(downRes.outcome).toBe('MISSED');
    expect(downRes.impactPos.y).toBeCloseTo(FLOOR_2F_Y + 0.14, 1);

    // 6. Missed needle shot point-blank into thin start-room partition stays on player side of wall
    const wallShotOrigin = { x: -1.8, y: FLOOR_2F_Y + 1.5, z: 3.05 };
    needle.fire(wallShotOrigin, { x: 0, y: 0, z: -1 }, FLOOR_2F_Y);
    let wallRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    for (let i = 0; i < 10 && wallRes.outcome === 'FLYING'; i++) {
      wallRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    }
    expect(wallRes.outcome).toBe('MISSED');
    expect(wallRes.impactPos.z).toBeGreaterThan(2.8);
    expect(
      hasLineOfSight(
        { x: wallShotOrigin.x, y: FLOOR_2F_Y + 0.5, z: wallShotOrigin.z },
        { x: wallRes.impactPos.x, y: FLOOR_2F_Y + 0.5, z: wallRes.impactPos.z },
        world.walls,
      ),
    ).toBe(true);

    // 7. Missed needle over unbridged prison pit recovers onto walkable 2F floor (outside pit gap)
    const pitOrigin = { x: 13.6, y: FLOOR_2F_Y + 1.4, z: 0 };
    needle.fire(pitOrigin, { x: 0.9, y: -0.45, z: 0 }, FLOOR_2F_Y);
    let pitRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    for (let i = 0; i < 20 && pitRes.outcome === 'FLYING'; i++) {
      pitRes = needle.update(0.05, world.walls, granny.pos, false, world.ramps, false);
    }
    expect(pitRes.outcome).toBe('MISSED');
    expect(pitRes.impactPos.y).toBeCloseTo(FLOOR_2F_Y + 0.14, 1);
    expect(
      pitRes.impactPos.x < 14.12 || pitRes.impactPos.x > 18.48,
    ).toBe(true);

    // 8. Bathtub interactables define full AABB rim bounds for side entry
    const tub0 = world.interactables.find((t) => t.id === 'interact_bath_tub_0');
    const tub1 = world.interactables.find((t) => t.id === 'interact_bath_tub_1');
    expect(tub0?.bounds).toEqual({ minX: 9.95, maxX: 11.55, minZ: 4.1, maxZ: 6.9 });
    expect(tub1?.bounds).toEqual({ minX: 9.95, maxX: 11.55, minZ: 7.9, maxZ: 10.7 });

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

  it('descends 2F->1F stairs in CHASE without stair oscillation', () => {
    const world = createFullHouseWorldSpec();
    const baseCtx = {
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      prisonBridgeLocked: false,
    };

    const gDesc21 = new GrannyAI();
    gDesc21.resetForNewDay(false);
    gDesc21.pos = { x: 8.4, y: FLOOR_2F_Y, z: 0 };
    gDesc21.state = 'CHASE';
    const target1F = { x: -2.0, y: FLOOR_1F_Y, z: -12.6 };
    let prevY21 = gDesc21.pos.y;
    for (let i = 0; i < 120; i++) {
      if (i % 15 === 0) gDesc21.hearNoise(target1F, 40);
      gDesc21.update(0.1, { ...baseCtx, playerPos: target1F });
      if (gDesc21.pos.z <= -2.8 && gDesc21.pos.z >= -11.6) {
        expect(gDesc21.pos.y).toBeLessThanOrEqual(prevY21 + 0.05);
      }
      prevY21 = gDesc21.pos.y;
      if (gDesc21.pos.y <= 0.15 && gDesc21.pos.z < -11.5) break;
    }
    expect(gDesc21.pos.y).toBeLessThanOrEqual(0.15);
    expect(gDesc21.pos.z).toBeLessThan(-11.5);
  });

  it('ascends 1F->2F stairs in CHASE without oscillation', () => {
    const world = createFullHouseWorldSpec();
    const baseCtx = {
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      prisonBridgeLocked: false,
    };

    const gAsc12 = new GrannyAI();
    gAsc12.resetForNewDay(false);
    gAsc12.pos = { x: 8.8, y: FLOOR_1F_Y, z: -13.6 };
    gAsc12.state = 'CHASE';
    const target2F = { x: 0, y: FLOOR_2F_Y, z: 0 };
    let prevY12 = gAsc12.pos.y;
    for (let i = 0; i < 120; i++) {
      if (i % 15 === 0) gAsc12.hearNoise(target2F, 40);
      gAsc12.update(0.1, { ...baseCtx, playerPos: target2F });
      if (gAsc12.pos.z <= -2.8 && gAsc12.pos.z >= -11.6) {
        expect(gAsc12.pos.y).toBeGreaterThanOrEqual(prevY12 - 0.05);
      }
      prevY12 = gAsc12.pos.y;
      if (gAsc12.pos.y >= 3.85 && gAsc12.pos.z > -2.5) break;
    }
    expect(gAsc12.pos.y).toBeGreaterThanOrEqual(3.85);
    expect(gAsc12.pos.z).toBeGreaterThan(-2.5);
  });

  it('descends 1F->B1 stairs in CHASE without oscillation', () => {
    const world = createFullHouseWorldSpec();
    const baseCtx = {
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      prisonBridgeLocked: false,
    };

    const gDesc1B = new GrannyAI();
    gDesc1B.resetForNewDay(false);
    gDesc1B.pos = { x: 8.8, y: FLOOR_1F_Y, z: -13.6 };
    gDesc1B.state = 'CHASE';
    const targetB1 = { x: 10.0, y: -4.0, z: -9.5 };
    let maxReachedX = gDesc1B.pos.x;
    for (let i = 0; i < 140; i++) {
      if (i % 15 === 0) gDesc1B.hearNoise(targetB1, 40);
      gDesc1B.update(0.1, { ...baseCtx, playerPos: targetB1 });
      maxReachedX = Math.max(maxReachedX, gDesc1B.pos.x);
      if (gDesc1B.pos.y <= -3.85 && maxReachedX > 20.0) break;
    }
    expect(gDesc1B.pos.y).toBeLessThanOrEqual(-3.85);
    expect(maxReachedX).toBeGreaterThan(20.0);
  });

  it('descends 2F->1F stairs smoothly when player is visible in 1F Living Room instead of bouncing against railing', () => {
    const world = createFullHouseWorldSpec();
    const baseCtx = {
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [] as { id: string; x: number; y: number; z: number; triggered: boolean }[],
      prisonBridgeLocked: false,
    };

    const gMidStair = new GrannyAI();
    gMidStair.resetForNewDay(false);
    gMidStair.pos = { x: 8.4, y: 2.0, z: -7.2 };
    gMidStair.yaw = -Math.PI + 0.35;
    gMidStair.state = 'CHASE';
    const visibleAtriumTarget = { x: 5.5, y: FLOOR_1F_Y, z: -13.0 };
    for (let i = 0; i < 50; i++) {
      gMidStair.update(0.1, { ...baseCtx, playerPos: visibleAtriumTarget });
      if (gMidStair.pos.y <= 0.15) break;
    }
    expect(gMidStair.pos.y).toBeLessThanOrEqual(0.15);
  });
});
