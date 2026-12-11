import type { RoomId } from '../types/game';

export type SurfaceType = 'wood' | 'stone' | 'metal';

export function resolveRoomSurface(room: RoomId | null): SurfaceType {
  if (room === 'prison' || room === 'knife_room') return 'metal';
  if (
    room === 'bathroom_2f' ||
    room === 'kitchen' ||
    room === 'basement_hall' ||
    room === 'storage_room'
  ) {
    return 'stone';
  }
  return 'wood';
}

export const ALL_CUSTOM_AUDIO_SLOTS = [
  'bg_menu_loop',
  'bear_trap',
  'gun_shot',
  'gun_reload',
  'granny_jumpscare',
  'granny_laugh_1',
  'granny_laugh_2',
  'granny_step_wood_1',
  'granny_step_wood_2',
  'granny_step_stone_1',
  'granny_step_metal_1',
  'granny_step_metal_2',
  'granny_run_wood_1',
  'granny_run_wood_2',
  'granny_run_stone_1',
  'granny_run_metal_1',
  'granny_run_metal_2',
  'player_step_wood_1',
  'player_step_wood_2',
  'player_step_stone_1',
  'player_step_metal_1',
  'player_step_metal_2',
  'player_run_wood_1',
  'player_run_wood_2',
  'player_run_stone_1',
  'player_run_metal_1',
  'player_run_metal_2',
  'player_heartbeat',
  'slow_motor_loop',
  'clock_ticking',
  'clock_heavy_ring',
  'closet_open',
  'closet_close',
  'door_open',
  'door_close',
  'metal_door_open',
] as const;

export interface AudioClipSpec {
  trimStartSec: number;
  gainBoost: number;
}

export const AUDIO_CLIP_SPECS: Record<string, AudioClipSpec> = {
  player_heartbeat: { trimStartSec: 0.18, gainBoost: 1.18 },
  closet_open: { trimStartSec: 0.18, gainBoost: 1.05 },
  closet_close: { trimStartSec: 0.09, gainBoost: 1.05 },
  metal_door_open: { trimStartSec: 0.13, gainBoost: 1.05 },
  door_open: { trimStartSec: 0.02, gainBoost: 1.0 },
  door_close: { trimStartSec: 0.02, gainBoost: 1.0 },
  gun_shot: { trimStartSec: 0.01, gainBoost: 1.0 },
  gun_reload: { trimStartSec: 0.02, gainBoost: 2.0 },
  bear_trap: { trimStartSec: 0.015, gainBoost: 1.05 },
  granny_jumpscare: { trimStartSec: 0.0, gainBoost: 1.15 },
  granny_laugh_1: { trimStartSec: 0.02, gainBoost: 1.12 },
  granny_laugh_2: { trimStartSec: 0.02, gainBoost: 1.12 },
};

export function getAudioClipSpec(slot: string): AudioClipSpec {
  return AUDIO_CLIP_SPECS[slot] ?? { trimStartSec: 0, gainBoost: 1.0 };
}

export function pickVariationIndex(
  poolLength: number,
  lastIndex: number,
  rand: () => number = Math.random
): number {
  if (poolLength <= 1) return 0;
  const r = Math.min(0.999999, Math.max(0, rand()));
  if (lastIndex >= 0 && lastIndex < poolLength) {
    const pick = Math.floor(r * (poolLength - 1));
    return pick >= lastIndex ? pick + 1 : pick;
  }
  return Math.floor(r * poolLength);
}

export function getFootstepSlotPool(
  actor: 'player' | 'granny',
  isRunning: boolean,
  surface: SurfaceType
): readonly string[] {
  const mode = isRunning ? 'run' : 'step';
  if (surface === 'stone') {
    return [`${actor}_${mode}_stone_1`];
  }
  if (surface === 'metal') {
    return [`${actor}_${mode}_metal_1`, `${actor}_${mode}_metal_2`];
  }
  return [`${actor}_${mode}_wood_1`, `${actor}_${mode}_wood_2`];
}

export function isGrannyRunningState(state: string): boolean {
  return state === 'CHASE' || state === 'RUSH_TO_BED';
}

export function computeFootstepVariation(
  isRunning: boolean,
  isGranny: boolean,
  rand: () => number = Math.random
): { rate: number; gainMul: number; filterHz: number } {
  const r1 = Math.min(0.999999, Math.max(0, rand()));
  const r2 = Math.min(0.999999, Math.max(0, rand()));
  const r3 = Math.min(0.999999, Math.max(0, rand()));
  const baseRate = isGranny
    ? isRunning
      ? 1.02
      : 0.91
    : isRunning
      ? 1.04
      : 1.0;
  const rate = Math.max(0.84, Math.min(1.16, baseRate + (r1 - 0.5) * 0.12));
  const gainMul = 0.88 + r2 * 0.24;
  const filterHz = 2600 + r3 * 1600;
  return { rate, gainMul, filterHz };
}

export function computeGrannyFootstepMix(
  distanceFactor: number,
  isRunning: boolean,
  rand: () => number = Math.random
): { gain: number; rate: number; filterHz: number } {
  const d = Math.max(0, Math.min(1, distanceFactor));
  const variation = computeFootstepVariation(isRunning, true, rand);
  if (isRunning) {
    return {
      gain: Math.min(1.22, 1.08 * Math.pow(d, 0.88) * variation.gainMul),
      rate: variation.rate,
      filterHz: Math.min(6800, 2200 + d * 4400),
    };
  }
  return {
    gain: Math.min(0.46, 0.4 * Math.pow(d, 1.15) * variation.gainMul),
    rate: variation.rate,
    filterHz: Math.min(2400, 680 + d * 1720),
  };
}

export function computeTrapPitch(
  action: 'place' | 'snap',
  rand: () => number = Math.random
): number {
  const r = Math.min(0.999999, Math.max(0, rand()));
  if (action === 'place') {
    return 1.06 + r * 0.16;
  }
  return 0.78 + r * 0.16;
}

export function computeGrannyLaughPitchCurve(
  rand: () => number = Math.random
): {
  startRate: number;
  midTimeSec: number;
  midRate: number;
  endTimeSec: number;
  endRate: number;
} {
  const r = Math.min(0.999999, Math.max(0, rand()));
  const startRate = 0.98 + r * 0.08;
  return {
    startRate,
    midTimeSec: 2.1,
    midRate: 0.62,
    endTimeSec: 3.0,
    endRate: 0.44,
  };
}

export function resolveDoorSlot(isMetal: boolean, opening: boolean): string {
  if (isMetal) {
    return opening ? 'metal_door_open' : 'closet_close';
  }
  return opening ? 'door_open' : 'door_close';
}

export function resolveHideSlot(
  hideType: 'closet' | 'bed' | 'table',
  entering: boolean
): string | null {
  if (hideType !== 'closet') return null;
  return entering ? 'closet_open' : 'closet_close';
}

export const SLOW_MOTOR_FADE_IN_SEC = 3.0;
export const SLOW_MOTOR_SUSTAIN_MIN_SEC = 7.0;
export const SLOW_MOTOR_SUSTAIN_MAX_SEC = 10.0;
export const SLOW_MOTOR_FADE_OUT_SEC = 5.0;
export const SLOW_MOTOR_COOLDOWN_MIN_SEC = 50.0;
export const SLOW_MOTOR_COOLDOWN_MAX_SEC = 70.0;

export function rollSlowMotorSustainSec(rand: () => number = Math.random): number {
  const r = Math.min(0.999999, Math.max(0, rand()));
  return (
    SLOW_MOTOR_SUSTAIN_MIN_SEC +
    r * (SLOW_MOTOR_SUSTAIN_MAX_SEC - SLOW_MOTOR_SUSTAIN_MIN_SEC)
  );
}

export function rollSlowMotorCooldownSec(rand: () => number = Math.random): number {
  const r = Math.min(0.999999, Math.max(0, rand()));
  return (
    SLOW_MOTOR_COOLDOWN_MIN_SEC +
    r * (SLOW_MOTOR_COOLDOWN_MAX_SEC - SLOW_MOTOR_COOLDOWN_MIN_SEC)
  );
}

export type SlowMotorPhase = 'cooldown' | 'fade_in' | 'sustain' | 'fade_out';

export interface SlowMotorState {
  phase: SlowMotorPhase;
  elapsedSec: number;
  durationSec: number;
  dryGain: number;
  wetGain: number;
}

export const SLOW_MOTOR_PEAK_DRY = 0.24;
export const SLOW_MOTOR_SUSTAIN_WET = 0.07;

export function createSlowMotorState(initialCooldownSec = 16.0): SlowMotorState {
  return {
    phase: 'cooldown',
    elapsedSec: 0,
    durationSec: Math.max(0.1, initialCooldownSec),
    dryGain: 0,
    wetGain: 0,
  };
}

function computeSlowMotorGains(
  phase: SlowMotorPhase,
  elapsedSec: number,
  durationSec: number
): { dryGain: number; wetGain: number } {
  const t = Math.max(0, Math.min(1, elapsedSec / Math.max(0.001, durationSec)));
  if (phase === 'fade_in') {
    return {
      dryGain: t * SLOW_MOTOR_PEAK_DRY,
      wetGain: t * SLOW_MOTOR_SUSTAIN_WET,
    };
  }
  if (phase === 'sustain') {
    return {
      dryGain: SLOW_MOTOR_PEAK_DRY,
      wetGain: SLOW_MOTOR_SUSTAIN_WET,
    };
  }
  if (phase === 'fade_out') {
    const dryFade = (1 - t) * (1 - t);
    const wetEnvelope = (1 - t) * (SLOW_MOTOR_SUSTAIN_WET + Math.sin(t * Math.PI) * 0.22);
    return {
      dryGain: dryFade * SLOW_MOTOR_PEAK_DRY,
      wetGain: t >= 0.999 ? 0 : wetEnvelope,
    };
  }
  return { dryGain: 0, wetGain: 0 };
}

export function advanceSlowMotorCycle(
  state: SlowMotorState,
  dt: number,
  rand: () => number = Math.random
): SlowMotorState {
  let phase = state.phase;
  let durationSec = state.durationSec;
  let elapsedSec = state.elapsedSec + Math.max(0, dt);

  let guard = 0;
  while (elapsedSec >= durationSec && guard < 8) {
    guard += 1;
    elapsedSec -= durationSec;
    if (phase === 'cooldown') {
      phase = 'fade_in';
      durationSec = SLOW_MOTOR_FADE_IN_SEC;
    } else if (phase === 'fade_in') {
      phase = 'sustain';
      durationSec = rollSlowMotorSustainSec(rand);
    } else if (phase === 'sustain') {
      phase = 'fade_out';
      durationSec = SLOW_MOTOR_FADE_OUT_SEC;
    } else {
      phase = 'cooldown';
      durationSec = rollSlowMotorCooldownSec(rand);
    }
  }

  const gains = computeSlowMotorGains(phase, elapsedSec, durationSec);
  return {
    phase,
    elapsedSec,
    durationSec,
    dryGain: gains.dryGain,
    wetGain: gains.wetGain,
  };
}

export const CLOCK_HEAVY_RING_CHIME_COUNT = 3;
export const CLOCK_HEAVY_RING_FADE_START_SEC = 16.5;
export const CLOCK_HEAVY_RING_FADE_END_SEC = 20.5;
export const CLOCK_HEAVY_RING_STOP_SEC = 20.7;
export const CLOCK_HEAVY_RING_INTERVAL_MIN_SEC = 55.0;
export const CLOCK_HEAVY_RING_INTERVAL_MAX_SEC = 85.0;

export function rollClockHeavyRingIntervalSec(
  rand: () => number = Math.random
): number {
  const r = Math.min(0.999999, Math.max(0, rand()));
  return (
    CLOCK_HEAVY_RING_INTERVAL_MIN_SEC +
    r * (CLOCK_HEAVY_RING_INTERVAL_MAX_SEC - CLOCK_HEAVY_RING_INTERVAL_MIN_SEC)
  );
}

export function computeHeavyRingFadeSchedule(): {
  chimeCount: number;
  fadeStartSec: number;
  fadeEndSec: number;
  stopSec: number;
} {
  return {
    chimeCount: CLOCK_HEAVY_RING_CHIME_COUNT,
    fadeStartSec: CLOCK_HEAVY_RING_FADE_START_SEC,
    fadeEndSec: CLOCK_HEAVY_RING_FADE_END_SEC,
    stopSec: CLOCK_HEAVY_RING_STOP_SEC,
  };
}
