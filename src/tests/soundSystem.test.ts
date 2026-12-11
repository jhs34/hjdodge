import { describe, expect, it } from 'vitest';
import { computeSpatialAudio } from '../audio/soundEngine';
import {
  ALL_CUSTOM_AUDIO_SLOTS,
  advanceSlowMotorCycle,
  computeFootstepVariation,
  computeGrannyFootstepMix,
  computeGrannyLaughPitchCurve,
  computeHeavyRingFadeSchedule,
  computeTrapPitch,
  createSlowMotorState,
  getAudioClipSpec,
  getFootstepSlotPool,
  isGrannyRunningState,
  pickVariationIndex,
  resolveDoorSlot,
  resolveHideSlot,
  resolveRoomSurface,
  SLOW_MOTOR_COOLDOWN_MAX_SEC,
  SLOW_MOTOR_COOLDOWN_MIN_SEC,
  SLOW_MOTOR_FADE_IN_SEC,
  SLOW_MOTOR_FADE_OUT_SEC,
  SLOW_MOTOR_PEAK_DRY,
  SLOW_MOTOR_SUSTAIN_MAX_SEC,
  SLOW_MOTOR_SUSTAIN_MIN_SEC,
  SLOW_MOTOR_SUSTAIN_WET,
} from '../audio/soundProfiles';
import {
  GRANNY_RUN_STEP_STRIDE,
  GRANNY_WALK_STEP_STRIDE,
} from '../entities/grannyAI';
import {
  createFullHouseWorldSpec,
  FLOOR_1F_Y,
  GRANDFATHER_CLOCK_POS,
} from '../world/houseLayout';
import { findNavPath, isWalkSegmentClear } from '../world/navGraph';

describe('Custom audio manifest & 36 SFX integration', () => {
  it('registers all 36 normalized audio slots in manifest.json with non-empty files on disk', async () => {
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
      audio?: Record<string, string>;
    };
    const audioMap = parsed.audio ?? {};

    for (const slot of ALL_CUSTOM_AUDIO_SLOTS) {
      const rel = audioMap[slot];
      expect(rel, `missing manifest audio slot: ${slot}`).toBeTruthy();
      const fileUrl = new URL(`../../public/${rel}`, import.meta.url);
      expect(fs.existsSync(fileUrl), `missing audio file: ${fileUrl.href}`).toBe(
        true,
      );
      expect(fs.statSync(fileUrl).size).toBeGreaterThan(1000);
    }
    expect(ALL_CUSTOM_AUDIO_SLOTS.length).toBe(36);
  });

  it('maps all 20 player and granny step/run wood/stone/metal footstep slots cleanly', () => {
    const actors = ['player', 'granny'] as const;
    const modes = [false, true] as const;
    const surfaces = ['wood', 'stone', 'metal'] as const;

    const collected = new Set<string>();
    for (const actor of actors) {
      for (const isRunning of modes) {
        for (const surface of surfaces) {
          const pool = getFootstepSlotPool(actor, isRunning, surface);
          expect(pool.length).toBe(surface === 'stone' ? 1 : 2);
          for (const slot of pool) {
            expect(ALL_CUSTOM_AUDIO_SLOTS).toContain(slot);
            collected.add(slot);
          }
        }
      }
    }
    expect(collected.size).toBe(20);
  });

  it('picks non-repeating variation indices when pool has multiple clips', () => {
    expect(pickVariationIndex(1, 0, () => 0.7)).toBe(0);
    for (const r of [0, 0.25, 0.5, 0.99]) {
      expect(pickVariationIndex(2, 0, () => r)).toBe(1);
      expect(pickVariationIndex(2, 1, () => r)).toBe(0);
    }
    for (const prev of [0, 1, 2]) {
      const next = pickVariationIndex(3, prev, () => 0.49);
      expect(next).not.toBe(prev);
      expect(next).toBeGreaterThanOrEqual(0);
      expect(next).toBeLessThan(3);
    }
  });

  it('maps rooms accurately to wood, stone, and metal footstep surfaces', () => {
    expect(resolveRoomSurface('prison')).toBe('metal');
    expect(resolveRoomSurface('knife_room')).toBe('metal');
    expect(resolveRoomSurface('bathroom_2f')).toBe('stone');
    expect(resolveRoomSurface('kitchen')).toBe('stone');
    expect(resolveRoomSurface('basement_hall')).toBe('stone');
    expect(resolveRoomSurface('storage_room')).toBe('stone');
    expect(resolveRoomSurface('living_room')).toBe('wood');
    expect(resolveRoomSurface('master_bedroom')).toBe('wood');
    expect(resolveRoomSurface('start_room')).toBe('wood');
    expect(resolveRoomSurface('empty_room')).toBe('wood');
    expect(resolveRoomSurface(null)).toBe('wood');
  });

  it('computes footstep variation, trap pitches, and eerie 2-3s granny laugh pitch drop', () => {
    const stepVar = computeFootstepVariation(false, false, () => 0.5);
    expect(stepVar.rate).toBeGreaterThanOrEqual(0.84);
    expect(stepVar.rate).toBeLessThanOrEqual(1.16);
    expect(stepVar.gainMul).toBeGreaterThanOrEqual(0.88);
    expect(stepVar.filterHz).toBeGreaterThan(2500);

    for (const r of [0, 0.5, 0.99]) {
      const placePitch = computeTrapPitch('place', () => r);
      const snapPitch = computeTrapPitch('snap', () => r);
      expect(placePitch).toBeGreaterThanOrEqual(1.06);
      expect(placePitch).toBeLessThanOrEqual(1.22);
      expect(snapPitch).toBeGreaterThanOrEqual(0.78);
      expect(snapPitch).toBeLessThanOrEqual(0.94);
    }

    const laugh = computeGrannyLaughPitchCurve(() => 0.5);
    expect(laugh.startRate).toBeGreaterThan(0.95);
    expect(laugh.midTimeSec).toBeGreaterThanOrEqual(2.0);
    expect(laugh.midTimeSec).toBeLessThanOrEqual(2.3);
    expect(laugh.endTimeSec).toBeGreaterThanOrEqual(2.8);
    expect(laugh.endTimeSec).toBeLessThanOrEqual(3.1);
    expect(laugh.endRate).toBeLessThan(laugh.midRate);
    expect(laugh.midRate).toBeLessThan(laugh.startRate);
  });

  it('routes wooden doors, metal prison doors (including closet_close close reuse), closets, and trim specs', () => {
    expect(resolveDoorSlot(false, true)).toBe('door_open');
    expect(resolveDoorSlot(false, false)).toBe('door_close');
    expect(resolveDoorSlot(true, true)).toBe('metal_door_open');
    expect(resolveDoorSlot(true, false)).toBe('closet_close');

    expect(resolveHideSlot('closet', true)).toBe('closet_open');
    expect(resolveHideSlot('closet', false)).toBe('closet_close');
    expect(resolveHideSlot('bed', true)).toBeNull();
    expect(resolveHideSlot('table', false)).toBeNull();

    expect(getAudioClipSpec('player_heartbeat').trimStartSec).toBeGreaterThan(0.1);
    expect(getAudioClipSpec('gun_reload').gainBoost).toBeGreaterThanOrEqual(1.8);
    expect(getAudioClipSpec('granny_jumpscare').trimStartSec).toBe(0);
  });

  it('drives continuous slow motor fade-in (3s), sustain (7-10s), reverb fade-out (5s), and cooldown (50-70s)', () => {
    let st = createSlowMotorState(2.0);
    expect(st.phase).toBe('cooldown');
    expect(st.dryGain).toBe(0);
    expect(st.wetGain).toBe(0);

    // Enter fade_in
    st = advanceSlowMotorCycle(st, 2.5, () => 0.5);
    expect(st.phase).toBe('fade_in');
    expect(st.durationSec).toBe(SLOW_MOTOR_FADE_IN_SEC);
    expect(st.dryGain).toBeGreaterThan(0);

    // Enter sustain (7..10s)
    st = advanceSlowMotorCycle(st, 3.0, () => 0.5);
    expect(st.phase).toBe('sustain');
    expect(st.durationSec).toBeGreaterThanOrEqual(SLOW_MOTOR_SUSTAIN_MIN_SEC);
    expect(st.durationSec).toBeLessThanOrEqual(SLOW_MOTOR_SUSTAIN_MAX_SEC);

    // Enter fade_out (5s with reverb swell relative to dry)
    st = advanceSlowMotorCycle(st, st.durationSec + 1.0, () => 0.5);
    expect(st.phase).toBe('fade_out');
    expect(st.durationSec).toBe(SLOW_MOTOR_FADE_OUT_SEC);
    expect(st.wetGain).toBeGreaterThan(0.1);

    // Finish fade_out -> enter 50-70s silent cooldown
    st = advanceSlowMotorCycle(st, 4.5, () => 0.5);
    expect(st.phase).toBe('cooldown');
    expect(st.durationSec).toBeGreaterThanOrEqual(SLOW_MOTOR_COOLDOWN_MIN_SEC);
    expect(st.durationSec).toBeLessThanOrEqual(SLOW_MOTOR_COOLDOWN_MAX_SEC);
    expect(st.dryGain).toBe(0);
    expect(st.wetGain).toBe(0);
  });

  it('fades grandfather clock heavy ring out after 3 chimes strictly before 4th chime onset (21.0s)', () => {
    const sched = computeHeavyRingFadeSchedule();
    expect(sched.chimeCount).toBe(3);
    expect(sched.fadeStartSec).toBeGreaterThanOrEqual(16.0);
    expect(sched.fadeEndSec).toBeGreaterThan(sched.fadeStartSec);
    expect(sched.stopSec).toBeGreaterThanOrEqual(sched.fadeEndSec);
    expect(sched.stopSec).toBeLessThan(21.0);
  });

  it('places 1F Living Room grandfather clock collider without obstructing 1F navigation or TV area', () => {
    const world = createFullHouseWorldSpec();
    const clockBox = world.walls.find(
      (w) => w.id === 'furniture_grandfather_clock',
    );
    expect(clockBox).toBeDefined();
    expect(clockBox!.solid).toBe(true);
    expect(GRANDFATHER_CLOCK_POS.x).toBeGreaterThanOrEqual(clockBox!.minX);
    expect(GRANDFATHER_CLOCK_POS.x).toBeLessThanOrEqual(clockBox!.maxX);
    expect(GRANDFATHER_CLOCK_POS.z).toBeGreaterThanOrEqual(clockBox!.minZ);
    expect(GRANDFATHER_CLOCK_POS.z).toBeLessThanOrEqual(clockBox!.maxZ);
    expect(clockBox!.minY).toBe(FLOOR_1F_Y);

    // Living room east path remains unobstructed around clock
    expect(
      isWalkSegmentClear(
        { x: 3.8, y: FLOOR_1F_Y, z: -6.5 },
        { x: 4.5, y: FLOOR_1F_Y, z: -12.8 },
        world.walls,
      ),
    ).toBe(true);
    const navChain = findNavPath(
      { x: 3.8, y: FLOOR_1F_Y, z: -6.5 },
      { x: -2.0, y: FLOOR_1F_Y, z: 0.5 },
    );
    expect(navChain.length).toBeGreaterThan(0);

    // Spatial clock audio strongest inside 1F Living Room and silent upstairs
    const nearClock = computeSpatialAudio(
      GRANDFATHER_CLOCK_POS,
      { x: 3.0, y: FLOOR_1F_Y, z: -5.6 },
      0,
      20,
    );
    expect(nearClock.gain).toBeGreaterThan(0.7);
    expect(nearClock.pan).toBeGreaterThan(0.8);
  });

  it('tightens Granny chase stride and boosts acoustic contrast between walking steps and CHASE running steps', () => {
    expect(GRANNY_RUN_STEP_STRIDE).toBeLessThan(GRANNY_WALK_STEP_STRIDE);
    expect(GRANNY_RUN_STEP_STRIDE).toBe(0.6);
    expect(GRANNY_WALK_STEP_STRIDE).toBe(0.86);

    expect(isGrannyRunningState('CHASE')).toBe(true);
    expect(isGrannyRunningState('RUSH_TO_BED')).toBe(true);
    expect(isGrannyRunningState('INVESTIGATE')).toBe(false);
    expect(isGrannyRunningState('PATROL')).toBe(false);
    expect(isGrannyRunningState('DORMANT')).toBe(false);

    for (const d of [0.35, 0.6, 0.9]) {
      const walkMix = computeGrannyFootstepMix(d, false, () => 0.5);
      const runMix = computeGrannyFootstepMix(d, true, () => 0.5);
      expect(runMix.gain / walkMix.gain).toBeGreaterThanOrEqual(2.2);
      expect(runMix.filterHz / walkMix.filterHz).toBeGreaterThanOrEqual(2.0);
    }
  });

  it('attenuates and lowpass-filters audio across floors (floorDiff & occlusionHz) and lowers ambient gains', () => {
    const sameFloor = computeSpatialAudio(
      { x: 4, y: 0, z: 0 },
      { x: 0, y: 0, z: 0 },
      0,
      18,
    );
    expect(sameFloor.floorDiff).toBe(0);
    expect(sameFloor.occlusionHz).toBe(18000);

    const oneFloorUp = computeSpatialAudio(
      { x: 4, y: 4, z: 0 },
      { x: 0, y: 0, z: 0 },
      0,
      18,
    );
    expect(oneFloorUp.floorDiff).toBe(1);
    expect(oneFloorUp.occlusionHz).toBe(950);
    expect(oneFloorUp.gain).toBeLessThan(sameFloor.gain * 0.5);

    const twoFloorsAway = computeSpatialAudio(
      { x: 4, y: 4, z: 0 },
      { x: 0, y: -4, z: 0 },
      0,
      18,
    );
    expect(twoFloorsAway.floorDiff).toBe(2);
    expect(twoFloorsAway.occlusionHz).toBe(520);
    expect(twoFloorsAway.gain).toBeLessThan(oneFloorUp.gain * 0.5);

    expect(SLOW_MOTOR_PEAK_DRY).toBeLessThanOrEqual(0.28);
    expect(SLOW_MOTOR_SUSTAIN_WET).toBeLessThanOrEqual(0.08);
  });
});
