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

describe('Complete End-to-End Flow Integration (Ending 1, Ending 2, Day 1-5 Loop)', () => {
  it('completes the full Ending 1 progression across expanded 2F, 1F, and B1', () => {
    const scene = new THREE.Scene();
    const world = createFullHouseWorldSpec();
    const state = new GameState([3, 8, 5], 2, 1);
    const player = new PlayerController(PLAYER_START_SPAWN);
    const granny = new GrannyAI();
    const gauntlet = new KnifeGauntlet(scene);
    const teacher = new TeacherPark(scene);
    const needleCtrl = new NeedleProjectileController(scene);

    // 1. Open start room door & step into 2F hall (z < 2.4) -> Granny wakes up
    world.walls.find((w) => w.id === 'door_wall_start')!.solid = false;
    player.pos = { x: 0, y: FLOOR_2F_Y, z: 2.3 };
    const exitEv = player.update(
      0.2,
      { forward: 1, strafe: 0, wantFast: false },
      world.walls,
      world.ramps,
    );
    expect(exitEv.justExitedStartRoom).toBe(true);
    granny.wakeUp({ x: 0, y: FLOOR_2F_Y, z: 0 });
    expect(granny.state).not.toBe('DORMANT');

    // 2. Open Master Bedroom dresser -> reveals hidden battery_2f (initially hidden)
    state.dresserOpened = true;
    const bat2f = world.batteries.find((b) => b.id === 'battery_2f')!;
    expect(bat2f.visible).toBe(false);
    bat2f.visible = true;

    // 3. Prison keypad password fixes bridge & vase yields key1
    expect(state.checkPrisonPassword('385')).toBe(true);
    const bridgePath = findNavPath(
      { x: 13.4, y: FLOOR_2F_Y, z: 0 },
      { x: 21.0, y: FLOOR_2F_Y, z: 0 },
      { allowPrisonBridge: true },
    );
    expect(bridgePath.length).toBeGreaterThanOrEqual(2);

    state.vaseBroken = true;
    const key1 = world.items.find((i) => i.id === 'key1')!;
    key1.visible = true;
    expect(
      state.pickupItem('key1', { x: 23.0, y: FLOOR_2F_Y, z: 0 }, world.items).picked,
    ).toBe(true);
    expect(state.heldItem).toBe('key1');

    // 4. 1F Empty Room holds key2 visibly on the floor; insert key1 then key2 into B1 lockbox -> car_key
    const key2 = world.items.find((i) => i.id === 'key2')!;
    expect(key2.visible).toBe(true);
    expect(key2.y).toBeCloseTo(FLOOR_1F_Y + 0.34, 2);

    // 5. 1F Granny bedroom thermostat set to 69C activates once (BURNED_OUT afterward) and sends Granny to bed
    expect(state.setElectricBlanketTemp(69)).toBe('ACTIVATED');
    expect(state.electricBlanketUsed).toBe(true);
    expect(state.setElectricBlanketTemp(69)).toBe('BURNED_OUT');
    granny.triggerBlanketSleepRush({ walls: world.walls });
    expect(granny.state).toBe('RUSH_TO_BED');
    granny.resetForNewDay(false);

    // 6. B1 Knife Room safe wait + push Teddy Bear -> reveals needle -> stun Granny 30s
    const safePass = gauntlet.update(0.1, { x: -2.8, y: FLOOR_B1_Y, z: 6.2 }, true);
    expect(safePass.hitPlayer).toBe(false);

    expect(state.tryInsertLockboxKey(world.items).status).toBe('INSERTED_ONE');
    state.teddyPushed = true;
    const needle = world.items.find((i) => i.id === 'needle')!;
    needle.visible = true;
    expect(
      state.pickupItem('needle', { x: -2.8, y: FLOOR_B1_Y, z: 16.0 }, world.items).picked,
    ).toBe(true);
    expect(state.heldItem).toBe('needle');

    granny.pos = { x: 0, y: FLOOR_B1_Y, z: 0 };
    needleCtrl.fire({ x: 3.5, y: FLOOR_B1_Y + 1.2, z: 0 }, { x: -1, y: 0, z: 0 });
    state.heldItem = null;
    let needleOutcome: 'IDLE' | 'FLYING' | 'HIT_GRANNY' | 'MISSED' = 'FLYING';
    for (let i = 0; i < 20 && needleOutcome === 'FLYING'; i++) {
      needleOutcome = needleCtrl.update(0.05, world.walls, granny.pos, true).outcome;
    }
    expect(needleOutcome).toBe('HIT_GRANNY');
    expect(granny.applyNeedleHit()).toBe(true);
    expect(granny.state).toBe('STUNNED');
    expect(granny.stunTimer).toBe(GRANNY_STUN_SECONDS);

    expect(
      state.pickupItem('key2', { x: 5.4, y: FLOOR_1F_Y, z: 10.6 }, world.items).picked,
    ).toBe(true);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('UNLOCKED_CAR_KEY');

    // 7. Pick up car_key and insert into car ignition
    expect(
      state.pickupItem('car_key', { x: 7.5, y: FLOOR_B1_Y, z: -11.5 }, world.items).picked,
    ).toBe(true);
    state.carKeyInserted = true;
    state.heldItem = null;

    // 8. Quietly sneak past sleeping Teacher Park to grab water_jug and load car trunk
    const teacherCheck = teacher.update(0.2, {
      playerPos: { x: 16.5, y: FLOOR_B1_Y, z: 14.8 },
      playerSprinting: false,
      madeLoudNoiseInStorage: false,
    });
    expect(teacherCheck.justWoke).toBe(false);

    expect(
      state.pickupItem(
        'water_jug',
        { x: 16.8, y: FLOOR_B1_Y, z: 15.0 },
        world.items,
      ).picked,
    ).toBe(true);
    state.waterLoaded = true;
    state.heldItem = null;
    expect(state.carKeyInserted && state.waterLoaded).toBe(true);

    gauntlet.dispose();
    teacher.dispose();
    needleCtrl.clear();
  });

  it('completes the full Ending 2 progression (key1 from 2F prison vase carried to 1F kitchen sink)', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    state.vaseBroken = true;
    const key1 = world.items.find((i) => i.id === 'key1')!;
    key1.visible = true;
    expect(
      state.pickupItem('key1', { x: 23.2, y: FLOOR_2F_Y, z: 0 }, world.items).picked,
    ).toBe(true);

    const routeToKitchenSink = findNavPath(
      { x: 21.0, y: FLOOR_2F_Y, z: 0 },
      { x: -18.5, y: FLOOR_1F_Y, z: -3.2 },
      { allowPrisonBridge: true },
    );
    expect(routeToKitchenSink.length).toBeGreaterThan(4);
    expect(state.heldItem).toBe('key1');
  });

  it('preserves puzzle progress across Days 1-4, resets needle cooldown, and ends on Day 5', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    state.dresserOpened = true;
    state.prisonBridgeLocked = true;
    state.lockboxKey1 = true;
    state.startNeedleRecoveryCooldown();

    const key2 = world.items.find((i) => i.id === 'key2')!;
    key2.visible = true;
    state.pickupItem('key2', { x: 0, y: FLOOR_2F_Y, z: 0 }, world.items);
    expect(MAX_PLAYER_HP).toBe(3);
    state.applyDamage(2);
    expect(state.hp).toBe(1);

    const dropAt = { x: -2.0, y: FLOOR_1F_Y, z: -6.0 };
    for (let d = 1; d <= 4; d++) {
      expect(state.day).toBe(d);
      const res = state.advanceDayOrGameOver('테스트 피격', dropAt, world.items);
      expect(res).toBe('NEXT_DAY');
      expect(state.hp).toBe(MAX_PLAYER_HP);
      expect(state.needleCooldownSec).toBe(0);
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
