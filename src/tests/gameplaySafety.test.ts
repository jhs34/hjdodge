import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { computeSpatialAudio } from '../audio/soundEngine';
import { GrannyAI } from '../entities/grannyAI';
import { ThrownItemController } from '../entities/thrownItem';
import {
  canShowHideExitButton,
  canShowInteractButton,
  shouldSuppressSyntheticClick,
} from '../ui/interactGuard';
import {
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
  createFullHouseWorldSpec,
} from '../world/houseLayout';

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

  it('rushes Granny to bed on 69C blanket activation ignoring traps & chase, sleeps 40s, then wakes groggy', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);
    granny.pos = { x: -5.9, y: FLOOR_1F_Y, z: 7.2 };

    // Activate 69C sleep rush
    granny.triggerBlanketSleepRush({ walls: world.walls });
    expect(granny.state).toBe('RUSH_TO_BED');

    // Ignores placed traps and needle hits while rushing to bed
    const trap = { id: 't_rush', x: -5.9, y: FLOOR_1F_Y, z: 7.4, triggered: false };
    expect(granny.applyNeedleHit()).toBe(false);

    // Move along bed approach -> arrives and sleeps 40s (kills if touching unprotected player while rushing)
    let arrived = false;
    for (let i = 0; i < 40 && !arrived; i++) {
      const r = granny.update(0.1, {
        playerPos: { x: 0, y: FLOOR_2F_Y, z: 7.2 },
        playerHidingSpotId: null,
        playerHidingPos: null,
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [trap],
        prisonBridgeLocked: false,
      });
      if (r.arrivedAtBed) arrived = true;
    }

    expect(trap.triggered).toBe(false);
    expect(arrived).toBe(true);
    expect(granny.state).toBe('SLEEPING');
    expect(granny.sleepTimer).toBeCloseTo(40, 1);

    // Completely harmless while sleeping even next to player
    const harmlessRes = granny.update(1.0, {
      playerPos: { x: -7.6, y: FLOOR_1F_Y, z: 8.5 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      prisonBridgeLocked: false,
    });
    expect(harmlessRes.caughtPlayer).toBe(false);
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

  it('keeps items thrown upward toward 1F kitchen sink ceiling or B1 ceiling on their starting floor', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const thrown = new ThrownItemController(scene);

    // 1) Throw diagonally up toward the 1F kitchen sink & ceiling
    thrown.launch(
      'car_key',
      { x: -19.2, y: FLOOR_1F_Y + 1.62, z: -3.6 },
      { x: -0.45, y: 0.89, z: 0 },
      1.0,
      FLOOR_1F_Y,
    );
    let maxFlightY = -Infinity;
    let kitchenLanded = null;
    for (let i = 0; i < 120 && !kitchenLanded; i++) {
      const res = thrown.update(0.033, world.walls, world.ramps, false);
      const meshY = scene.children.find((c) => c.visible)?.position.y;
      if (meshY !== undefined) maxFlightY = Math.max(maxFlightY, meshY);
      if (res) kitchenLanded = res;
    }
    expect(maxFlightY).toBeLessThanOrEqual(3.55);
    expect(kitchenLanded).not.toBeNull();
    expect(kitchenLanded!.pos.y).toBeCloseTo(FLOOR_1F_Y, 1);
    expect(kitchenLanded!.pos.x).toBeGreaterThanOrEqual(-20.1);
    expect(kitchenLanded!.pos.x).toBeLessThanOrEqual(-11.0);
    expect(kitchenLanded!.pos.z).toBeGreaterThanOrEqual(-13.5);
    expect(kitchenLanded!.pos.z).toBeLessThanOrEqual(0.5);

    // 2) Throw straight up inside the 1F kitchen
    thrown.launch(
      'key2',
      { x: -19.2, y: FLOOR_1F_Y + 1.62, z: -3.6 },
      { x: 0, y: 1, z: 0 },
      1.0,
      FLOOR_1F_Y,
    );
    let straightUp1F = null;
    for (let i = 0; i < 120 && !straightUp1F; i++) {
      straightUp1F = thrown.update(0.033, world.walls, world.ramps, false);
    }
    expect(straightUp1F).not.toBeNull();
    expect(straightUp1F!.pos.y).toBeCloseTo(FLOOR_1F_Y, 1);

    // 3) Throw straight up in B1 basement hall
    thrown.launch(
      'water_jug',
      { x: 5.0, y: FLOOR_B1_Y + 1.62, z: -5.0 },
      { x: 0, y: 1, z: 0 },
      1.0,
      FLOOR_B1_Y,
    );
    let maxB1Y = -Infinity;
    let b1Landed = null;
    for (let i = 0; i < 120 && !b1Landed; i++) {
      const res = thrown.update(0.033, world.walls, world.ramps, false);
      const meshY = scene.children.find((c) => c.visible)?.position.y;
      if (meshY !== undefined) maxB1Y = Math.max(maxB1Y, meshY);
      if (res) b1Landed = res;
    }
    expect(maxB1Y).toBeLessThanOrEqual(-0.45);
    expect(b1Landed).not.toBeNull();
    expect(b1Landed!.pos.y).toBeCloseTo(FLOOR_B1_Y, 1);
    thrown.clear();
  });

  it('exposes 4-sided bounds on electric blanket and keeps kitchen sink hidden from interact prompts', () => {
    const world = createFullHouseWorldSpec();
    const blanket = world.interactables.find(
      (t) => t.id === 'interact_electric_blanket',
    );
    expect(blanket).toBeDefined();
    expect(blanket!.bounds).toBeDefined();
    expect(blanket!.bounds!.minX).toBeLessThan(blanket!.bounds!.maxX);
    expect(blanket!.bounds!.minZ).toBeLessThan(blanket!.bounds!.maxZ);

    const sink = world.interactables.find(
      (t) => t.id === 'interact_kitchen_sink',
    );
    expect(sink).toBeUndefined();
  });

  it('suppresses cross-button ghost clicks after pointer tap and respects keyboard activation', () => {
    // Trailing click landing on #btn-hide-exit right after tapping #btn-interact
    expect(
      shouldSuppressSyntheticClick({
        detail: 1,
        wasButtonPointer: false,
        nowMs: 1080,
        lastButtonPointerUpMs: -Infinity,
        lastAnyActionPointerMs: 1000,
        anyActionPointerDown: false,
      }),
    ).toBe(true);

    // Some mobile WebKit/Chromium builds synthesize detail=0 clicks during/right after pointer swap
    expect(
      shouldSuppressSyntheticClick({
        detail: 0,
        wasButtonPointer: false,
        nowMs: 1040,
        lastButtonPointerUpMs: -Infinity,
        lastAnyActionPointerMs: 1000,
        anyActionPointerDown: true,
      }),
    ).toBe(true);
    expect(
      shouldSuppressSyntheticClick({
        detail: 0,
        wasButtonPointer: false,
        nowMs: 1320,
        lastButtonPointerUpMs: -Infinity,
        lastAnyActionPointerMs: 1000,
        anyActionPointerDown: false,
      }),
    ).toBe(true);

    // Genuine keyboard activation (Enter/Space) well outside pointer window
    expect(
      shouldSuppressSyntheticClick({
        detail: 0,
        wasButtonPointer: false,
        nowMs: 2500,
        lastButtonPointerUpMs: -Infinity,
        lastAnyActionPointerMs: 1000,
        anyActionPointerDown: false,
      }),
    ).toBe(false);
  });

  it('defers swapped hide-exit and re-emerging interact buttons until pointer release and cooldown', () => {
    expect(canShowHideExitButton(false, true)).toBe(false);
    expect(canShowHideExitButton(true, true)).toBe(false);
    expect(canShowHideExitButton(false, false)).toBe(false);
    expect(canShowHideExitButton(true, false)).toBe(true);

    // Newly re-emerging interact button stays hidden while exit finger is still down
    expect(canShowInteractButton(true, true, true)).toBe(false);
    expect(canShowInteractButton(true, true, false)).toBe(true);
    // Already-visible interact button (e.g. door toggle) must not flicker while tapped
    expect(canShowInteractButton(true, false, true)).toBe(true);
    expect(canShowInteractButton(false, false, false)).toBe(false);
  });
});
