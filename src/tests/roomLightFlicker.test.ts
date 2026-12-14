import { describe, expect, it } from 'vitest';
import { RoomLightFlickerController } from '../graphics/roomLightFlicker';
import { createFullHouseWorldSpec } from '../world/houseLayout';

function createDeterministicRng(seed = 1337): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('RoomLightFlickerController & warm indoor light palette', () => {
  it('returns 1.0 for unknown lights, triggers occasional bounded dips over 20s, recovers to 1.0, and resets cleanly', () => {
    const controller = new RoomLightFlickerController(createDeterministicRng(42));
    expect(controller.getMultiplier('start_room')).toBe(1.0);
    expect(controller.getMultiplier('unknown_light')).toBe(1.0);

    const activeIds = ['start_room', 'living_room'];
    const dt = 1 / 60;
    const totalSteps = 20 * 60;

    let dippedCount = 0;
    let minObserved = 1.0;
    let maxObserved = 0.0;
    let recoveredAfterDip = false;
    let hadDip = false;

    for (let step = 0; step < totalSteps; step++) {
      controller.update(dt, activeIds);
      const mult = controller.getMultiplier('start_room');
      const livingMult = controller.getMultiplier('living_room');

      expect(mult).toBeGreaterThanOrEqual(0.68);
      expect(mult).toBeLessThanOrEqual(1.0);
      expect(livingMult).toBeGreaterThanOrEqual(0.68);
      expect(livingMult).toBeLessThanOrEqual(1.0);

      minObserved = Math.min(minObserved, mult);
      maxObserved = Math.max(maxObserved, mult);

      if (mult < 0.95) {
        dippedCount += 1;
        hadDip = true;
      } else if (hadDip && mult === 1.0) {
        recoveredAfterDip = true;
      }
    }

    // Mostly steady with occasional subtle dips (< 25% of frames)
    expect(dippedCount).toBeGreaterThan(0);
    expect(dippedCount).toBeLessThan(totalSteps * 0.25);
    expect(minObserved).toBeLessThan(0.95);
    expect(minObserved).toBeGreaterThanOrEqual(0.68);
    expect(maxObserved).toBe(1.0);
    expect(recoveredAfterDip).toBe(true);

    // Advance until at least one channel is actively mid-dip to verify reset(id) and reset()
    let midDipId: string | null = null;
    for (let step = 0; step < totalSteps; step++) {
      controller.update(dt, activeIds);
      for (const id of activeIds) {
        if (controller.getMultiplier(id) < 0.96) {
          midDipId = id;
          break;
        }
      }
      if (midDipId) break;
    }
    expect(midDipId).not.toBeNull();
    if (midDipId) {
      controller.reset(midDipId);
      expect(controller.getMultiplier(midDipId)).toBe(1.0);
    }

    for (let step = 0; step < totalSteps; step++) {
      controller.update(dt, activeIds);
      if (
        controller.getMultiplier('start_room') < 0.96 ||
        controller.getMultiplier('living_room') < 0.96
      ) {
        break;
      }
    }
    controller.reset();
    expect(controller.getMultiplier('start_room')).toBe(1.0);
    expect(controller.getMultiplier('living_room')).toBe(1.0);
  });

  it('all 11 indoor lightSwitches use warm red-dominant tungsten colors (R >= G >= B)', () => {
    const world = createFullHouseWorldSpec();
    expect(world.lightSwitches).toHaveLength(11);

    for (const sw of world.lightSwitches) {
      const r = (sw.color >> 16) & 0xff;
      const g = (sw.color >> 8) & 0xff;
      const b = sw.color & 0xff;
      expect(r).toBeGreaterThanOrEqual(g);
      expect(g).toBeGreaterThanOrEqual(b);
      expect(r).toBeGreaterThan(b);
    }
  });
});
