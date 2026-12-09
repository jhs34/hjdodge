import { describe, expect, it } from 'vitest';
import { GameState, HEAT_BARRIER_SECONDS, MAX_DAYS } from '../game/gameState';
import {
  createFullHouseWorldSpec,
  getFloorFromY,
  getRoomAtPosition,
} from '../world/houseLayout';

describe('Stage 2 mechanics: single-item inventory, 69C blanket, lockbox, and Day 1-5 loop', () => {
  it('enforces Granny-style single held item with floor drop swap', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    const key1 = world.items.find((i) => i.id === 'key1')!;
    const needle = world.items.find((i) => i.id === 'needle')!;
    key1.visible = true;
    needle.visible = true;

    const p1 = state.pickupItem('key1', { x: 1, y: 4, z: 1 }, world.items);
    expect(p1.picked).toBe(true);
    expect(p1.swappedFrom).toBeNull();
    expect(state.heldItem).toBe('key1');

    // Picking up needle drops key1 at drop position
    const p2 = state.pickupItem('needle', { x: 15, y: 4, z: 0 }, world.items);
    expect(p2.picked).toBe(true);
    expect(p2.swappedFrom).toBe('key1');
    expect(state.heldItem).toBe('needle');
    expect(key1.visible).toBe(true);
    expect(key1.pickedUp).toBe(false);
    expect(key1.x).toBe(15);

    const drop = state.dropHeldItem({ x: 5, y: 0, z: -5 }, world.items);
    expect(drop.droppedItem).toBe('needle');
    expect(state.heldItem).toBeNull();
    expect(needle.visible).toBe(true);
    expect(needle.y).toBeCloseTo(0.14, 2);
  });

  it('activates Granny bedroom heat barrier for 45s only at exact 69C', () => {
    const state = new GameState();

    expect(state.setElectricBlanketTemp(68)).toBe('TOO_COOL');
    expect(state.isGrannyRoomHeated()).toBe(false);

    expect(state.setElectricBlanketTemp(70)).toBe('OVERHEAT');
    expect(state.isGrannyRoomHeated()).toBe(false);

    expect(state.setElectricBlanketTemp(69)).toBe('ACTIVATED');
    expect(state.isGrannyRoomHeated()).toBe(true);
    expect(state.electricBlanketTimerSec).toBe(HEAT_BARRIER_SECONDS);

    expect(state.tickTimers(44)).toBe(false);
    expect(state.isGrannyRoomHeated()).toBe(true);

    expect(state.tickTimers(1.5)).toBe(true);
    expect(state.isGrannyRoomHeated()).toBe(false);
  });

  it('unlocks car_key once both key1 and key2 are inserted into basement lockbox', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();

    const key1 = world.items.find((i) => i.id === 'key1')!;
    const key2 = world.items.find((i) => i.id === 'key2')!;
    const carKey = world.items.find((i) => i.id === 'car_key')!;
    key1.visible = true;
    key2.visible = true;

    state.pickupItem('key1', { x: 0, y: 0, z: 0 }, world.items);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('INSERTED_ONE');
    expect(carKey.visible).toBe(false);

    state.pickupItem('key2', { x: 0, y: 0, z: 0 }, world.items);
    expect(state.tryInsertLockboxKey(world.items).status).toBe('UNLOCKED_CAR_KEY');
    expect(carKey.visible).toBe(true);
    expect(carKey.pickedUp).toBe(false);
  });

  it('advances Days 1..5 on death, drops held item safely, and triggers GAME_OVER after Day 5', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState();
    const jug = world.items.find((i) => i.id === 'water_jug')!;

    state.pickupItem('water_jug', { x: 0, y: 0, z: 0 }, world.items);
    expect(state.heldItem).toBe('water_jug');

    for (let d = 1; d < MAX_DAYS; d++) {
      const outcome = state.advanceDayOrGameOver(
        `사망 테스트 ${d}`,
        { x: 10, y: -4, z: 2 },
        world.items,
      );
      expect(outcome).toBe('NEXT_DAY');
      expect(state.day).toBe(d + 1);
      expect(state.hp).toBe(5);
      expect(state.heldItem).toBeNull();
      expect(jug.visible).toBe(true);
    }

    const finalOutcome = state.advanceDayOrGameOver(
      '5일째 사망',
      { x: 0, y: 4, z: 5 },
      world.items,
    );
    expect(finalOutcome).toBe('GAME_OVER');
  });

  it('correctly identifies floors and special rooms across 2F, 1F, and B1', () => {
    expect(getFloorFromY(4.0).label).toBe('2층');
    expect(getFloorFromY(0.0).label).toBe('1층');
    expect(getFloorFromY(-4.0).label).toBe('지하');

    expect(getRoomAtPosition({ x: 6.5, y: 4.0, z: 5.5 })).toBe('bathroom_2f');
    expect(getRoomAtPosition({ x: -12.0, y: 0.0, z: -5.0 })).toBe('kitchen');
    expect(getRoomAtPosition({ x: -5.0, y: 0.0, z: 5.5 })).toBe('granny_bedroom');
    expect(getRoomAtPosition({ x: 2.5, y: 0.0, z: 5.5 })).toBe('empty_room');
    expect(getRoomAtPosition({ x: 10.0, y: -4.0, z: 9.0 })).toBe('storage_room');
  });
});
