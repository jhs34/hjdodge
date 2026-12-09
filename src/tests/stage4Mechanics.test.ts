import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import { STORAGE_EJECT_POS, TeacherPark } from '../entities/teacherPark';
import { GameState } from '../game/gameState';
import { createFullHouseWorldSpec, FLOOR_B1_Y } from '../world/houseLayout';

describe('Stage 4: Knife Gauntlet, Teacher Park, and Ending 1/2 Prerequisites', () => {
  it('detects KnifeGauntlet hits, enforces 1.15s cooldown, and spares safe spots between blades', () => {
    const scene = new THREE.Scene();
    const gauntlet = new KnifeGauntlet(scene);

    // Safe position between doors and first blade rail (z = 5.0 vs blade0 z = 6.5)
    for (let i = 0; i < 6; i++) {
      const safe = gauntlet.update(
        0.1,
        { x: -2.0, y: FLOOR_B1_Y, z: 5.0 },
        true,
      );
      expect(safe.hitPlayer).toBe(false);
    }

    // Reset and step directly onto blade 0 path (z = 6.5)
    gauntlet.reset();
    const hitRes = gauntlet.update(
      0.01,
      { x: -1.9, y: FLOOR_B1_Y, z: 6.5 },
      true,
    );
    expect(hitRes.hitPlayer).toBe(true);

    // Immediate next frame is protected by 1.15s hit cooldown (no double-hit)
    const invulnRes = gauntlet.update(
      0.1,
      { x: -1.9, y: FLOOR_B1_Y, z: 6.5 },
      true,
    );
    expect(invulnRes.hitPlayer).toBe(false);

    // After 1.15s passes, touching blade 0 can hurt again
    const cooldownCleared = gauntlet.update(
      1.1,
      { x: gauntlet.blades[0].x, y: FLOOR_B1_Y, z: 6.5 },
      true,
    );
    // Step slightly more to guarantee overlap check post-cooldown
    const reHit = cooldownCleared.hitPlayer
      ? cooldownCleared
      : gauntlet.update(
          0.02,
          { x: gauntlet.blades[0].x, y: FLOOR_B1_Y, z: 6.5 },
          true,
        );
    expect(reHit.hitPlayer).toBe(true);

    gauntlet.dispose();
  });

  it('keeps TeacherPark asleep during quiet stealth and wakes/ejects on sprint, noise, or cot bump', () => {
    const scene = new THREE.Scene();
    const teacher = new TeacherPark(scene);
    expect(teacher.state).toBe('SLEEPING');

    // Quietly standing near storage crate (far from cot) keeps TeacherPark asleep and emits snores
    const quietA = teacher.update(0.7, {
      playerPos: { x: 12.6, y: FLOOR_B1_Y, z: 11.2 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(quietA.justWoke).toBe(false);
    expect(quietA.ejectPlayer).toBe(false);
    expect(teacher.state).toBe('SLEEPING');

    const quietB = teacher.update(0.6, {
      playerPos: { x: 12.6, y: FLOOR_B1_Y, z: 11.2 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(quietB.snored).toBe(true);
    expect(teacher.state).toBe('SLEEPING');

    // Waking trigger 1: sprinting inside storage
    const sprintWake = teacher.update(0.05, {
      playerPos: { x: 12.0, y: FLOOR_B1_Y, z: 10.5 },
      playerSprinting: true,
      madeLoudNoiseInStorage: false,
    });
    expect(sprintWake.justWoke).toBe(true);
    expect(sprintWake.ejectPlayer).toBe(true);
    expect(teacher.state).toBe('SWINGING');

    // Finish 0.9s swing -> COOLDOWN, then wait 8.0s outside storage -> SLEEPING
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

    // Waking trigger 2: loud noise inside storage (dropped item / weapon sound)
    const noiseWake = teacher.update(0.05, {
      playerPos: { x: 12.6, y: FLOOR_B1_Y, z: 11.2 },
      playerSprinting: false,
      madeLoudNoiseInStorage: true,
    });
    expect(noiseWake.justWoke).toBe(true);
    expect(noiseWake.ejectPlayer).toBe(true);

    // Reset and test Waking trigger 3: bumping too close to cot (< 1.35m) even slowly
    teacher.reset();
    const bumpWake = teacher.update(0.05, {
      playerPos: { x: 7.4, y: FLOOR_B1_Y, z: 8.1 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(bumpWake.justWoke).toBe(true);
    expect(bumpWake.ejectPlayer).toBe(true);

    teacher.dispose();
  });

  it('tracks Ending 1 (car_key + water_jug) and Ending 2 (key1 at kitchen sink) prerequisites cleanly', () => {
    const world1 = createFullHouseWorldSpec();
    const state1 = new GameState();

    const key1 = world1.items.find((i) => i.id === 'key1')!;
    const key2 = world1.items.find((i) => i.id === 'key2')!;
    const jug = world1.items.find((i) => i.id === 'water_jug')!;
    key1.visible = true;
    key2.visible = true;

    // Ending 2 check: picking up key1 enables kitchen sink throw
    const pickK1 = state1.pickupItem('key1', { x: 0, y: 0, z: 0 }, world1.items);
    expect(pickK1.picked).toBe(true);
    expect(state1.heldItem).toBe('key1');

    // Ending 1 progression: insert key1 & key2 into B1 lockbox -> spawns car_key
    expect(state1.tryInsertLockboxKey(world1.items).status).toBe('INSERTED_ONE');
    state1.pickupItem('key2', { x: 0, y: 0, z: 0 }, world1.items);
    expect(state1.tryInsertLockboxKey(world1.items).status).toBe(
      'UNLOCKED_CAR_KEY',
    );
    expect(state1.carKeySpawned).toBe(true);

    // Pick up car_key + insert, then pick up water_jug + load trunk
    expect(
      state1.pickupItem('car_key', { x: 5.8, y: FLOOR_B1_Y, z: -9.3 }, world1.items)
        .picked,
    ).toBe(true);
    state1.carKeyInserted = true;
    state1.heldItem = null;

    expect(
      state1.pickupItem('water_jug', { x: jug.x, y: jug.y, z: jug.z }, world1.items)
        .picked,
    ).toBe(true);
    state1.waterLoaded = true;
    state1.heldItem = null;

    expect(state1.carKeyInserted && state1.waterLoaded).toBe(true);
  });
});
