import type { ShadowQuality } from '../types/game';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface GameSettings {
  muted: boolean;
  volume: number;
  sensitivity: number;
  shadowQuality: ShadowQuality;
}

export interface EndingsProgress {
  ending1: boolean;
  ending2: boolean;
}

const SETTINGS_STORAGE_KEY = 'hjdodge.settings.v1';
const ENDINGS_STORAGE_KEY = 'hjdodge.endings.v1';

export const DEFAULT_GAME_SETTINGS: Readonly<GameSettings> = {
  muted: false,
  volume: 0.85,
  sensitivity: 1.0,
  shadowQuality: 'medium',
};

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Restricted storage environment (e.g. private browsing / sandbox)
  }
  return null;
}

export function clampVolume(val: unknown): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return DEFAULT_GAME_SETTINGS.volume;
  return Math.max(0, Math.min(1, num));
}

export function clampSensitivity(val: unknown): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return DEFAULT_GAME_SETTINGS.sensitivity;
  return Math.max(0.5, Math.min(2.0, num));
}

export function sanitizeShadowQuality(val: unknown): ShadowQuality {
  if (val === 'off' || val === 'medium' || val === 'high') {
    return val;
  }
  return DEFAULT_GAME_SETTINGS.shadowQuality;
}

export function sanitizeSettings(raw: Partial<GameSettings> | null | undefined): GameSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_GAME_SETTINGS };
  }
  return {
    muted: typeof raw.muted === 'boolean' ? raw.muted : DEFAULT_GAME_SETTINGS.muted,
    volume: clampVolume(raw.volume),
    sensitivity: clampSensitivity(raw.sensitivity),
    shadowQuality: sanitizeShadowQuality(raw.shadowQuality),
  };
}

export function loadSettings(storage: StorageLike | null = getDefaultStorage()): GameSettings {
  if (!storage) return { ...DEFAULT_GAME_SETTINGS };
  try {
    const raw = storage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GAME_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return sanitizeSettings(parsed);
  } catch {
    return { ...DEFAULT_GAME_SETTINGS };
  }
}

export function saveSettings(
  settings: Partial<GameSettings>,
  storage: StorageLike | null = getDefaultStorage(),
): GameSettings {
  const clean = sanitizeSettings(settings);
  if (!storage) return clean;
  try {
    storage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore quota / security errors
  }
  return clean;
}

export function loadEndingsProgress(
  storage: StorageLike | null = getDefaultStorage(),
): EndingsProgress {
  if (!storage) return { ending1: false, ending2: false };
  try {
    const raw = storage.getItem(ENDINGS_STORAGE_KEY);
    if (!raw) return { ending1: false, ending2: false };
    const parsed = JSON.parse(raw) as Partial<EndingsProgress>;
    return {
      ending1: Boolean(parsed?.ending1),
      ending2: Boolean(parsed?.ending2),
    };
  } catch {
    return { ending1: false, ending2: false };
  }
}

export function markEndingUnlocked(
  ending: 1 | 2,
  storage: StorageLike | null = getDefaultStorage(),
): EndingsProgress {
  const current = loadEndingsProgress(storage);
  const next: EndingsProgress = {
    ending1: current.ending1 || ending === 1,
    ending2: current.ending2 || ending === 2,
  };
  if (storage) {
    try {
      storage.setItem(ENDINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / security errors
    }
  }
  return next;
}
