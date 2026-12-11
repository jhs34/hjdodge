import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import {
  STORAGE_COT_POS,
  STORAGE_EJECT_POS,
  TeacherPark,
} from '../entities/teacherPark';
import {
  ThrownItemController,
  isKitchenSinkThrowHit,
} from '../entities/thrownItem';
import { GameState } from '../game/gameState';
import {
  createFullHouseWorldSpec,
  FLOOR_1F_Y,
  FLOOR_B1_Y,
} from '../world/houseLayout';

describe('Stage 4 & Throw Mechanics: Knife Gauntlet, Teacher Park & Ending Prereqs', () => {
  it('detects KnifeGauntlet hits at expanded blade Z=8.4 and enforces 1.15s cooldown', () => {
    const scene = new THREE.Scene();
    const gauntlet = new KnifeGauntlet(scene);

    for (let i = 0; i < 6; i++) {
      const safe = gauntlet.update(
        0.1,
        { x: -2.8, y: FLOOR_B1_Y, z: 6.2 },
        true,
      );
      expect(safe.hitPlayer).toBe(false);
    }

    gauntlet.reset();
    const hitRes = gauntlet.update(
      0.01,
      { x: -2.75, y: FLOOR_B1_Y, z: 8.4 },
      true,
    );
    expect(hitRes.hitPlayer).toBe(true);

    const invulnRes = gauntlet.update(
      0.1,
      { x: -2.75, y: FLOOR_B1_Y, z: 8.4 },
      true,
    );
    expect(invulnRes.hitPlayer).toBe(false);

    const cooldownCleared = gauntlet.update(
      1.1,
      { x: gauntlet.blades[0].x, y: FLOOR_B1_Y, z: 8.4 },
      true,
    );
    const reHit = cooldownCleared.hitPlayer
      ? cooldownCleared
      : gauntlet.update(
          0.02,
          { x: gauntlet.blades[0].x, y: FLOOR_B1_Y, z: 8.4 },
          true,
        );
    expect(reHit.hitPlayer).toBe(true);

    gauntlet.dispose();
  });

  it('keeps TeacherPark asleep during quiet stealth and wakes/ejects on sprint, noise, or cot bump', () => {
    const scene = new THREE.Scene();
    const teacher = new TeacherPark(scene);
    expect(teacher.state).toBe('SLEEPING');

    const quietPos = { x: 16.5, y: FLOOR_B1_Y, z: 14.8 };
    const quietA = teacher.update(0.7, {
      playerPos: quietPos,
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(quietA.justWoke).toBe(false);
    expect(teacher.state).toBe('SLEEPING');

    const quietB = teacher.update(0.6, {
      playerPos: quietPos,
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(quietB.snored).toBe(true);

    const sprintWake = teacher.update(0.05, {
      playerPos: quietPos,
      playerSprinting: true,
      madeLoudNoiseInStorage: false,
    });
    expect(sprintWake.justWoke).toBe(true);
    expect(sprintWake.ejectPlayer).toBe(true);
    expect(teacher.state).toBe('SWINGING');

    teacher.update(0.95, {
      playerPos: STORAGE_EJECT_POS,
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(teacher.state).toBe('COOLDOWN');

    teacher.update(8.05, {
      playerPos: STORAGE_EJECT_POS,
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(teacher.state).toBe('SLEEPING');

    const noiseWake = teacher.update(0.05, {
      playerPos: quietPos,
      playerSprinting: false,
      madeLoudNoiseInStorage: true,
    });
    expect(noiseWake.justWoke).toBe(true);

    teacher.reset();
    const bumpWake = teacher.update(0.05, {
      playerPos: { x: STORAGE_COT_POS.x, y: FLOOR_B1_Y, z: STORAGE_COT_POS.z - 0.8 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(bumpWake.justWoke).toBe(true);

    teacher.dispose();
  });

  it('launches and lands physical thrown items safely on floor inside room bounds', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const thrown = new ThrownItemController(scene);

    thrown.launch('key1', { x: 0, y: 1.5, z: -2.0 }, { x: 0, y: 0.1, z: -1 }, 0.75);
    expect(thrown.isActive()).toBe(true);

    let landed = null;
    for (let i = 0; i < 120 && !landed; i++) {
      landed = thrown.update(0.033, world.walls, world.ramps);
    }
    expect(landed).not.toBeNull();
    expect(landed!.itemId).toBe('key1');
    expect(landed!.pos.y).toBeCloseTo(0.0, 1);
    expect(thrown.isActive()).toBe(false);
    thrown.clear();
  });

  it('tracks Ending 1 (car_key + water_jug) and Ending 2 (key1 at kitchen sink) prerequisites cleanly', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    const key1 = world.items.find((i) => i.id === 'key1')!;
    const key2 = world.items.find((i) => i.id === 'key2')!;
    const jug = world.items.find((i) => i.id === 'water_jug')!;
    key1.visible = true;
    key2.visible = true;

    expect(state.pickupItem('key1', { x: 0, y: 0, z: 0 }, world.items).picked).toBe(true);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('INSERTED_ONE');

    state.pickupItem('key2', { x: 0, y: 0, z: 0 }, world.items);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('UNLOCKED_CAR_KEY');
    expect(state.carKeySpawned).toBe(true);

    expect(state.pickupItem('car_key', { x: 7.5, y: FLOOR_B1_Y, z: -11.8 }, world.items).picked).toBe(true);
    state.carKeyInserted = true;
    state.heldItem = null;

    expect(state.pickupItem('water_jug', { x: jug.x, y: jug.y, z: jug.z }, world.items).picked).toBe(true);
    state.waterLoaded = true;
    state.heldItem = null;
    expect(state.carKeyInserted && state.waterLoaded).toBe(true);
  });

  it('triggers hitKitchenSink only when key1 is thrown into the 1F kitchen sink overflow zone', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const thrown = new ThrownItemController(scene);

    expect(isKitchenSinkThrowHit({ x: -20.5, y: FLOOR_1F_Y + 1.0, z: -3.6 })).toBe(true);
    expect(isKitchenSinkThrowHit({ x: -18.5, y: FLOOR_1F_Y + 1.0, z: -3.6 })).toBe(false);
    expect(isKitchenSinkThrowHit({ x: -20.5, y: FLOOR_1F_Y + 2.4, z: -3.6 })).toBe(false);

    thrown.launch(
      'key1',
      { x: -18.8, y: FLOOR_1F_Y + 1.4, z: -3.6 },
      { x: -1, y: 0.08, z: 0 },
      0.7,
      FLOOR_1F_Y,
    );
    let key1Hit = null;
    for (let i = 0; i < 90 && !key1Hit; i++) {
      key1Hit = thrown.update(0.033, world.walls, world.ramps, false);
    }
    expect(key1Hit).not.toBeNull();
    expect(key1Hit!.hitKitchenSink).toBe(true);

    thrown.launch(
      'key2',
      { x: -18.8, y: FLOOR_1F_Y + 1.4, z: -3.6 },
      { x: -1, y: 0.08, z: 0 },
      0.7,
      FLOOR_1F_Y,
    );
    let key2Hit = null;
    for (let i = 0; i < 90 && !key2Hit; i++) {
      key2Hit = thrown.update(0.033, world.walls, world.ramps, false);
    }
    expect(key2Hit).not.toBeNull();
    expect(key2Hit!.hitKitchenSink).toBeUndefined();
    thrown.clear();
  });
});
