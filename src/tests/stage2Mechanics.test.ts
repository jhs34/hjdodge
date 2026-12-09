import { describe, expect, it } from 'vitest';
import {
  GameState,
  HEAT_BARRIER_SECONDS,
  NEEDLE_REUSE_COOLDOWN_SECONDS,
} from '../game/gameState';
import { createFullHouseWorldSpec } from '../world/houseLayout';

describe('Stage 2 & Overhaul Puzzle Mechanics', () => {
  it('generates randomized 3-digit prison password, bathroom clue sink, and safe/deadly tub pair', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState([4, 7, 2], 1, 0);

    expect(state.clueSinkIndex).toBe(1);
    expect(state.safeTubIndex).toBe(0);
    expect(state.checkPrisonPassword('000')).toBe(false);
    expect(state.prisonBridgeLocked).toBe(false);

    expect(state.checkPrisonPassword('472')).toBe(true);
    expect(state.prisonBridgeLocked).toBe(true);

    const tubs = world.hidingSpots.filter((s) => s.type === 'tub');
    expect(tubs).toHaveLength(2);
    expect(world.interactables.find((i) => i.id === 'interact_prison_keypad')).toBeDefined();
  });

  it('keeps 1F empty room light switch deep on East wall far from door', () => {
    const world = createFullHouseWorldSpec();
    const emptyDoor = world.interactables.find((i) => i.id === 'interact_empty_door')!;
    const lightSwitch = world.interactables.find((i) => i.id === 'interact_empty_switch')!;

    const dist = Math.hypot(
      emptyDoor.worldPos.x - lightSwitch.worldPos.x,
      emptyDoor.worldPos.z - lightSwitch.worldPos.z,
    );
    expect(dist).toBeGreaterThan(4.5);
  });

  it('tracks 69C electric blanket heat barrier and 90s needle reuse cooldown cleanly', () => {
    const state = new GameState();

    expect(state.setElectricBlanketTemp(68)).toBe('TOO_COOL');
    expect(state.setElectricBlanketTemp(71)).toBe('OVERHEAT');
    expect(state.setElectricBlanketTemp(69)).toBe('ACTIVATED');
    expect(state.electricBlanketTimerSec).toBe(HEAT_BARRIER_SECONDS);
    expect(state.isGrannyRoomHeated()).toBe(true);

    expect(state.tickTimers(44.5)).toBe(false);
    expect(state.isGrannyRoomHeated()).toBe(true);
    expect(state.tickTimers(1.0)).toBe(true);
    expect(state.isGrannyRoomHeated()).toBe(false);

    expect(NEEDLE_REUSE_COOLDOWN_SECONDS).toBe(90);
    state.startNeedleRecoveryCooldown();
    expect(state.needleCooldownSec).toBe(90);
    state.tickTimers(45);
    expect(state.needleCooldownSec).toBe(45);
    state.tickTimers(45);
    expect(state.needleCooldownSec).toBe(0);
  });
});
