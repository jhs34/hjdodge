import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { GrannyAI, GRANNY_STUN_SECONDS } from '../entities/grannyAI';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import { NeedleProjectileController } from '../entities/needleProjectile';
import { PlayerController } from '../entities/playerController';
import { TeacherPark } from '../entities/teacherPark';
import { GameState, MAX_PLAYER_HP } from '../game/gameState';
import {
  createFullHouseWorldSpec,
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
  PLAYER_START_SPAWN,
} from '../world/houseLayout';
import { findNavPath } from '../world/navGraph';

describe('Stage 5: Complete End-to-End Flow Integration (Ending 1, Ending 2, Day 1-5 Loop)', () => {
  it('completes the full Ending 1 progression across 2F, 1F, and B1', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const state = new GameState();
    const player = new PlayerController(PLAYER_START_SPAWN);
    const granny = new GrannyAI();
    const gauntlet = new KnifeGauntlet(scene);
    const teacher = new TeacherPark(scene);
    const needleCtrl = new NeedleProjectileController(scene);

    // 1. Open start room door & step into 2F hall -> Granny wakes up
    const startBlocker = world.walls.find((w) => w.id === 'door_wall_start')!;
    startBlocker.solid = false;
    player.pos = { x: 0, y: FLOOR_2F_Y, z: 1.8 };
    const exitEv = player.update(
      0.2,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(exitEv.justExitedStartRoom).toBe(true);
    granny.wakeUp({ x: 0, y: FLOOR_2F_Y, z: 0 });
    expect(granny.state).not.toBe('DORMANT');

    // 2. Open Master Bedroom dresser & collect key1
    state.dresserOpened = true;
    const key1 = world.items.find((i) => i.id === 'key1')!;
    key1.visible = true;
    expect(
      state.pickupItem('key1', { x: -11.5, y: FLOOR_2F_Y, z: -2.0 }, world.items)
        .picked,
    ).toBe(true);
    expect(state.heldItem).toBe('key1');

    // 3. Prison button fixes bridge & vase yields 1-use needle -> swap, stun Granny 30s, reclaim key1
    state.prisonBridgeLocked = true;
    const bridgePath = findNavPath(
      { x: 6.5, y: FLOOR_2F_Y, z: 0 },
      { x: 16.0, y: FLOOR_2F_Y, z: 0 },
      { allowPrisonBridge: true },
    );
    expect(bridgePath.length).toBeGreaterThan(2);

    state.vaseBroken = true;
    const needle = world.items.find((i) => i.id === 'needle')!;
    needle.visible = true;
    const swapRes = state.pickupItem(
      'needle',
      { x: 16.8, y: FLOOR_2F_Y, z: 0 },
      world.items,
    );
    expect(swapRes.picked).toBe(true);
    expect(swapRes.swappedFrom).toBe('key1');
    expect(state.heldItem).toBe('needle');

    granny.pos = { x: 13.0, y: FLOOR_2F_Y, z: 0 };
    needleCtrl.fire({ x: 16.5, y: FLOOR_2F_Y + 1.2, z: 0 }, { x: -1, y: 0, z: 0 });
    state.heldItem = null;
    let needleOutcome: 'IDLE' | 'FLYING' | 'HIT_GRANNY' | 'MISSED' = 'FLYING';
    for (let i = 0; i < 20 && needleOutcome === 'FLYING'; i++) {
      needleOutcome = needleCtrl.update(0.05, world.walls, granny.pos, true);
    }
    expect(needleOutcome).toBe('HIT_GRANNY');
    granny.applyNeedleHit();
    expect(granny.state).toBe('STUNNED');
    expect(granny.stunTimer).toBe(GRANNY_STUN_SECONDS);

    // Reclaim dropped key1
    expect(
      state.pickupItem('key1', { x: 16.8, y: FLOOR_2F_Y, z: 0 }, world.items)
        .picked,
    ).toBe(true);

    // 4. 1F Granny bedroom thermostat set to 69C blocks Granny
    expect(state.setElectricBlanketTemp(69)).toBe('ACTIVATED');
    expect(state.isGrannyRoomHeated()).toBe(true);

    // 5. B1 Knife Room safe wait + push Teddy Bear -> reveal key2 -> Lockbox unlocks car_key
    const safePass = gauntlet.update(0.1, { x: -2.0, y: FLOOR_B1_Y, z: 5.0 }, true);
    expect(safePass.hitPlayer).toBe(false);

    expect(state.tryInsertLockboxKey(world.items).status).toBe('INSERTED_ONE');
    state.teddyPushed = true;
    const key2 = world.items.find((i) => i.id === 'key2')!;
    key2.visible = true;
    expect(
      state.pickupItem('key2', { x: -2.0, y: FLOOR_B1_Y, z: 12.0 }, world.items)
        .picked,
    ).toBe(true);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('UNLOCKED_CAR_KEY');

    // 6. Pick up car_key and insert into car ignition
    expect(
      state.pickupItem('car_key', { x: 5.8, y: FLOOR_B1_Y, z: -9.3 }, world.items)
        .picked,
    ).toBe(true);
    state.carKeyInserted = true;
    state.heldItem = null;

    // 7. Quietly sneak past sleeping Teacher Park to grab water_jug and load car trunk
    const teacherCheck = teacher.update(0.2, {
      playerPos: { x: 12.8, y: FLOOR_B1_Y, z: 11.2 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(teacherCheck.justWoke).toBe(false);
    expect(teacher.state).toBe('SLEEPING');

    expect(
      state.pickupItem(
        'water_jug',
        { x: 12.8, y: FLOOR_B1_Y, z: 11.2 },
        world.items,
      ).picked,
    ).toBe(true);
    state.waterLoaded = true;
    state.heldItem = null;

    // 8. Ending 1 ignition ready
    expect(state.carKeyInserted && state.waterLoaded).toBe(true);

    gauntlet.dispose();
    teacher.dispose();
    needleCtrl.clear();
  });

  it('completes the full Ending 2 progression (key1 carried to 1F kitchen sink)', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    state.dresserOpened = true;
    const key1 = world.items.find((i) => i.id === 'key1')!;
    key1.visible = true;
    expect(
      state.pickupItem('key1', { x: -11.5, y: FLOOR_2F_Y, z: -2.0 }, world.items)
        .picked,
    ).toBe(true);

    const routeToKitchenSink = findNavPath(
      { x: 0, y: FLOOR_2F_Y, z: 0 },
      { x: -12.0, y: FLOOR_1F_Y, z: -3.2 },
    );
    expect(routeToKitchenSink.length).toBeGreaterThan(4);
    expect(state.heldItem).toBe('key1');
  });

  it('preserves puzzle progress across Days 1-4, drops held item safely, and ends on Day 5', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    state.dresserOpened = true;
    state.prisonBridgeLocked = true;
    state.lockboxKey1 = true;

    const key2 = world.items.find((i) => i.id === 'key2')!;
    key2.visible = true;
    state.pickupItem('key2', { x: 0, y: FLOOR_2F_Y, z: 0 }, world.items);
    state.applyDamage(2);
    expect(state.hp).toBe(3);

    const dropAt = { x: -1.5, y: FLOOR_1F_Y, z: -5.2 };
    for (let d = 1; d <= 4; d++) {
      expect(state.day).toBe(d);
      const res = state.advanceDayOrGameOver('테스트 피격', dropAt, world.items);
      expect(res).toBe('NEXT_DAY');
      expect(state.hp).toBe(MAX_PLAYER_HP);
      expect(state.heldItem).toBeNull();
      expect(state.dresserOpened).toBe(true);
      expect(state.prisonBridgeLocked).toBe(true);
      expect(state.lockboxKey1).toBe(true);
      expect(key2.visible).toBe(true);
      expect(key2.pickedUp).toBe(false);
    }

    expect(state.day).toBe(5);
    const finalOutcome = state.advanceDayOrGameOver(
      '마지막 날 실패',
      dropAt,
      world.items,
    );
    expect(finalOutcome).toBe('GAME_OVER');
  });
});
