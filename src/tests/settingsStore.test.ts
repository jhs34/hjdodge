import { describe, expect, it } from 'vitest';
import {
  clampSensitivity,
  clampVolume,
  DEFAULT_GAME_SETTINGS,
  loadEndingsProgress,
  loadSettings,
  markEndingUnlocked,
  saveSettings,
  type StorageLike,
} from '../game/settingsStore';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, val) => {
      map.set(key, val);
    },
  };
}

describe('settingsStore', () => {
  it('returns default settings when storage is null or corrupted', () => {
    expect(loadSettings(null)).toEqual(DEFAULT_GAME_SETTINGS);

    const broken: StorageLike = {
      getItem: () => '{not-valid-json',
      setItem: () => {},
    };
    expect(loadSettings(broken)).toEqual(DEFAULT_GAME_SETTINGS);
  });

  it('clamps volume and sensitivity strictly within allowed bounds', () => {
    expect(clampVolume(-0.4)).toBe(0);
    expect(clampVolume(1.5)).toBe(1);
    expect(clampVolume(Number.NaN)).toBe(DEFAULT_GAME_SETTINGS.volume);

    expect(clampSensitivity(0.1)).toBe(0.5);
    expect(clampSensitivity(4.0)).toBe(2.0);
    expect(clampSensitivity(Number.NaN)).toBe(
      DEFAULT_GAME_SETTINGS.sensitivity,
    );
  });

  it('round-trips settings and ending unlock progress reliably', () => {
    const store = createMemoryStorage();
    const saved = saveSettings(
      { muted: true, volume: 0.35, sensitivity: 1.65 },
      store,
    );
    expect(saved).toEqual({ muted: true, volume: 0.35, sensitivity: 1.65 });
    expect(loadSettings(store)).toEqual(saved);

    expect(loadEndingsProgress(store)).toEqual({
      ending1: false,
      ending2: false,
    });
    markEndingUnlocked(1, store);
    expect(loadEndingsProgress(store)).toEqual({
      ending1: true,
      ending2: false,
    });
    markEndingUnlocked(2, store);
    expect(loadEndingsProgress(store)).toEqual({
      ending1: true,
      ending2: true,
    });
  });
});
