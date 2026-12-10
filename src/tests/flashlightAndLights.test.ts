import { describe, expect, it } from 'vitest';
import { GrannyAI } from '../entities/grannyAI';
import {
  FLASHLIGHT_DRAIN_DURATION_SEC,
  FLASHLIGHT_MAX_BATTERY,
  GameState,
} from '../game/gameState';
import {
  createFullHouseWorldSpec,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
} from '../world/houseLayout';

describe('Flashlight, Batteries, Room Light Switches & Granny AI', () => {
  it('drains flashlight battery over 300s, turns off at 0%, and recharges without affecting heldItem', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState([2, 4, 6], 1, 0);

    expect(state.flashlightOn).toBe(false);
    expect(state.flashlightBattery).toBe(FLASHLIGHT_MAX_BATTERY);
    expect(FLASHLIGHT_DRAIN_DURATION_SEC).toBe(300);

    expect(state.toggleFlashlight()).toBe('ON');
    expect(state.flashlightOn).toBe(true);

    // Mid-way drain check (150s -> ~50%)
    for (let i = 0; i < 150; i++) {
      const tick = state.tickFlashlight(1);
      expect(tick.depleted).toBe(false);
    }
    expect(state.flashlightBattery).toBeCloseTo(50, 4);
    expect(state.flashlightOn).toBe(true);

    // Pick up key1 while flashlight is on
    const key1 = world.items.find((i) => i.id === 'key1')!;
    key1.visible = true;
    const pickup = state.pickupItem(
      'key1',
      { x: 0, y: FLOOR_2F_Y, z: 0 },
      world.items,
    );
    expect(pickup.picked).toBe(true);
    expect(state.heldItem).toBe('key1');

    // Remaining 150s drains to 0 and shuts flashlight off
    let depletedCount = 0;
    for (let i = 0; i < 150; i++) {
      const tick = state.tickFlashlight(1);
      if (tick.depleted) depletedCount += 1;
    }
    expect(depletedCount).toBe(1);
    expect(state.flashlightBattery).toBe(0);
    expect(state.flashlightOn).toBe(false);

    // Cannot toggle ON with empty battery
    expect(state.toggleFlashlight()).toBe('EMPTY');
    expect(state.flashlightOn).toBe(false);

    // Recharging restores 100% and preserves heldItem
    expect(state.rechargeFlashlight()).toBe(true);
    expect(state.flashlightBattery).toBe(100);
    expect(state.heldItem).toBe('key1');

    // Already full cannot consume another battery unnecessarily
    expect(state.rechargeFlashlight()).toBe(false);
  });

  it('defines 11 wall light switches, start-room cue, 3 batteries, and preserves the spider trap', () => {
    const world = createFullHouseWorldSpec();

    expect(world.lightSwitches).toHaveLength(11);
    const startCue = world.lightSwitches.find((s) => s.id === 'start_room');
    expect(startCue?.isStartCue).toBe(true);

    expect(world.batteries).toHaveLength(3);

    const switchInteractables = world.interactables.filter(
      (i) => i.kind === 'room_light_switch',
    );
    const batteryInteractables = world.interactables.filter(
      (i) => i.kind === 'battery',
    );
    const spiderTrap = world.interactables.find(
      (i) => i.id === 'interact_empty_switch',
    );

    expect(switchInteractables).toHaveLength(11);
    expect(batteryInteractables).toHaveLength(3);
    expect(world.batteries.find((b) => b.id === 'battery_2f')?.visible).toBe(false);
    expect(batteryInteractables.find((b) => b.batteryId === 'battery_2f')?.active).toBe(false);
    expect(batteryInteractables.find((b) => b.batteryId === 'battery_1f')?.active).toBe(true);
    expect(spiderTrap?.kind).toBe('light_switch');
  });

  it('has Granny turn off a lit switch discovered along patrol on the same floor', () => {
    const world = createFullHouseWorldSpec();
    const hallSw = world.lightSwitches.find((s) => s.id === 'hallway_2f')!;
    const granny = new GrannyAI();

    granny.wakeUp({ x: 0, y: FLOOR_2F_Y, z: 0 });
    granny.pos = { x: -1.5, y: FLOOR_2F_Y, z: 0.5 };
    granny.state = 'PATROL';

    let turnedOff: string | null = null;
    for (let step = 0; step < 80; step++) {
      const res = granny.update(0.1, {
        playerPos: { x: 16, y: FLOOR_B1_Y, z: 14 },
        playerHidingSpotId: null,
        playerHidingPos: null,
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [],
        prisonBridgeLocked: true,
        litSwitches: [
          {
            id: hallSw.id,
            room: hallSw.room,
            switchPos: hallSw.switchPos,
            standPos: hallSw.standPos,
            lightPos: hallSw.lightPos,
            isOn: true,
          },
        ],
      });
      if (res.turnedOffSwitchId) {
        turnedOff = res.turnedOffSwitchId;
        break;
      }
    }

    expect(turnedOff).toBe('hallway_2f');
  });

  it('ignores lit switches on other floors and prioritizes CHASE over switches', () => {
    const world = createFullHouseWorldSpec();
    const hallSw = world.lightSwitches.find((s) => s.id === 'hallway_2f')!;
    const basementSw = world.lightSwitches.find(
      (s) => s.id === 'basement_hall',
    )!;
    const granny = new GrannyAI();

    granny.wakeUp({ x: 0, y: FLOOR_2F_Y, z: 0 });
    granny.pos = { x: 0, y: FLOOR_2F_Y, z: 0.4 };
    granny.state = 'PATROL';

    // B1 light switch should not trigger 2F Granny to abandon 2F patrol
    for (let step = 0; step < 20; step++) {
      const res = granny.update(0.1, {
        playerPos: { x: 16, y: FLOOR_B1_Y, z: 14 },
        playerHidingSpotId: null,
        playerHidingPos: null,
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [],
        prisonBridgeLocked: true,
        litSwitches: [
          {
            id: basementSw.id,
            room: basementSw.room,
            switchPos: basementSw.switchPos,
            standPos: basementSw.standPos,
            lightPos: basementSw.lightPos,
            isOn: true,
          },
        ],
      });
      expect(res.turnedOffSwitchId).toBeNull();
    }

    // Start targeting nearby hallway_2f switch, then put player directly in front of Granny
    granny.pos = { x: -2.0, y: FLOOR_2F_Y, z: 0.5 };
    granny.state = 'PATROL';
    const preChase = granny.update(0.1, {
      playerPos: { x: 16, y: FLOOR_B1_Y, z: 14 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      prisonBridgeLocked: true,
      litSwitches: [
        {
          id: hallSw.id,
          room: hallSw.room,
          switchPos: hallSw.switchPos,
          standPos: hallSw.standPos,
          lightPos: hallSw.lightPos,
          isOn: true,
        },
      ],
    });
    expect(preChase.turnedOffSwitchId).toBeNull();

    // Player enters plain line-of-sight -> must immediately switch to CHASE
    const chaseRes = granny.update(0.05, {
      playerPos: { x: -2.0, y: FLOOR_2F_Y, z: -1.4 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      prisonBridgeLocked: true,
      litSwitches: [
        {
          id: hallSw.id,
          room: hallSw.room,
          switchPos: hallSw.switchPos,
          standPos: hallSw.standPos,
          lightPos: hallSw.lightPos,
          isOn: true,
        },
      ],
    });
    expect(granny.state).toBe('CHASE');
    expect(chaseRes.turnedOffSwitchId).toBeNull();
  });

  it('registers all 8 custom horror WebP assets in manifest.json and backs them on disk', async () => {
    const fsModuleId = 'node:fs';
    const fs = (await import(/* @vite-ignore */ fsModuleId)) as {
      existsSync: (p: URL) => boolean;
      readFileSync: (p: URL, encoding: 'utf8') => string;
      statSync: (p: URL) => { size: number };
    };
    const manifestUrl = new URL(
      '../../public/assets/custom/manifest.json',
      import.meta.url,
    );
    expect(fs.existsSync(manifestUrl)).toBe(true);

    const parsed = JSON.parse(fs.readFileSync(manifestUrl, 'utf8')) as {
      images: Record<string, string>;
    };
    const requiredSlots = [
      'granny_face',
      'granny_jumpscare',
      'granny_ending1',
      'granny_ending2',
      'tv_static_photo',
      'portrait_1',
      'portrait_2',
      'portrait_3',
    ];
    for (const slot of requiredSlots) {
      const rel = parsed.images[slot];
      expect(rel).toMatch(/^assets\/custom\/.+\.webp$/);
      const assetUrl = new URL(`../../public/${rel}`, import.meta.url);
      expect(fs.existsSync(assetUrl)).toBe(true);
      expect(fs.statSync(assetUrl).size).toBeGreaterThan(1024);
    }
  });

  it('allows toggling and draining flashlight across hiding transitions at >0% and rejects at 0%', () => {
    const state = new GameState([1, 2, 3], 0, 0);
    expect(state.toggleFlashlight()).toBe('ON');
    expect(state.flashlightOn).toBe(true);

    // Entering hiding preserves flashlightOn and drains normally while hiding
    const tickMid = state.tickFlashlight(60);
    expect(tickMid.depleted).toBe(false);
    expect(state.flashlightOn).toBe(true);
    expect(state.flashlightBattery).toBeCloseTo(80, 4);

    // Toggle off and back on inside hiding
    expect(state.toggleFlashlight()).toBe('OFF');
    expect(state.flashlightOn).toBe(false);
    expect(state.toggleFlashlight()).toBe('ON');
    expect(state.flashlightOn).toBe(true);

    // Drain remaining battery
    const tickEnd = state.tickFlashlight(250);
    expect(tickEnd.depleted).toBe(true);
    expect(state.flashlightBattery).toBe(0);
    expect(state.flashlightOn).toBe(false);
    expect(state.toggleFlashlight()).toBe('EMPTY');
  });

  it('resets flashlight battery to 100% and turns flashlight off when respawning on next day after death', () => {
    const world = createFullHouseWorldSpec();
    const state = new GameState([1, 2, 3], 0, 0);

    expect(state.toggleFlashlight()).toBe('ON');
    state.tickFlashlight(180);
    expect(state.flashlightBattery).toBeCloseTo(40, 4);
    expect(state.flashlightOn).toBe(true);

    const outcome = state.advanceDayOrGameOver(
      '형진할매에게 붙잡혔다.',
      { x: 0, y: FLOOR_2F_Y, z: 0 },
      world.items,
    );
    expect(outcome).toBe('NEXT_DAY');
    expect(state.day).toBe(2);
    expect(state.flashlightOn).toBe(false);
    expect(state.flashlightBattery).toBe(FLASHLIGHT_MAX_BATTERY);
  });
});
