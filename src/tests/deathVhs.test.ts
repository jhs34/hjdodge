import { describe, expect, it } from 'vitest';
import {
  computeDeathVhsState,
  DEATH_VIDEO_BURN_END_SEC,
  DEATH_VIDEO_BURN_START_SEC,
  DEATH_VIDEO_FPS,
  DEATH_VIDEO_TEXT_SHOW_SEC,
  DEATH_VIDEO_TOTAL_SEC,
} from '../game/deathSequenceTiming';

describe('VHS death blackout video timeline and asset setup', () => {
  it('keeps random death text hidden before 2s+22f (frame 70 @ 24fps) and reveals on frame 70', () => {
    expect(DEATH_VIDEO_FPS).toBe(24);
    expect(DEATH_VIDEO_TEXT_SHOW_SEC).toBeCloseTo(70 / 24, 6);

    const beforeFrame70 = computeDeathVhsState(69 / 24);
    expect(beforeFrame70.showText).toBe(false);
    expect(beforeFrame70.enteringGlitch).toBe(false);
    expect(beforeFrame70.burnProgress).toBe(0);
    expect(beforeFrame70.shouldComplete).toBe(false);

    const atFrame70 = computeDeathVhsState(70 / 24);
    expect(atFrame70.showText).toBe(true);
    expect(atFrame70.enteringGlitch).toBe(true);
    expect(atFrame70.trackingGlitch).toBe(false);
    expect(atFrame70.burnProgress).toBe(0);
    expect(atFrame70.shouldComplete).toBe(false);
  });

  it('triggers settle, tracking glitch, burn-out dissolve, and exact 9s+13f completion', () => {
    const settled = computeDeathVhsState(3.4);
    expect(settled.showText).toBe(true);
    expect(settled.enteringGlitch).toBe(false);

    const tracking = computeDeathVhsState(7.2);
    expect(tracking.trackingGlitch).toBe(true);
    expect(tracking.burnProgress).toBe(0);

    const midBurn = computeDeathVhsState(
      (DEATH_VIDEO_BURN_START_SEC + DEATH_VIDEO_BURN_END_SEC) / 2,
    );
    expect(midBurn.burnProgress).toBeCloseTo(0.5, 4);
    expect(midBurn.shouldComplete).toBe(false);

    const fullBurn = computeDeathVhsState(DEATH_VIDEO_BURN_END_SEC);
    expect(fullBurn.burnProgress).toBe(1);

    const endFrame = computeDeathVhsState(229 / 24);
    expect(DEATH_VIDEO_TOTAL_SEC).toBeCloseTo(229 / 24, 6);
    expect(endFrame.shouldComplete).toBe(true);
  });

  it('registers faststart death_blackout.mp4 (moov before mdat) in manifest.json', async () => {
    const fsModuleId = 'node:fs';
    const fs = (await import(/* @vite-ignore */ fsModuleId)) as {
      existsSync: (p: URL) => boolean;
      readFileSync: (p: URL, encoding?: 'utf8') => string | Uint8Array;
      statSync: (p: URL) => { size: number };
    };
    const manifestUrl = new URL(
      '../../public/assets/custom/manifest.json',
      import.meta.url,
    );
    expect(fs.existsSync(manifestUrl)).toBe(true);

    const parsed = JSON.parse(fs.readFileSync(manifestUrl, 'utf8') as string) as {
      video?: Record<string, string>;
    };
    const rel = parsed.video?.death_blackout;
    expect(rel).toBe('assets/custom/video/death_blackout.mp4');

    const videoUrl = new URL(`../../public/${rel}`, import.meta.url);
    expect(fs.existsSync(videoUrl)).toBe(true);
    expect(fs.statSync(videoUrl).size).toBeGreaterThan(1_000_000);

    // Check top-level MP4 boxes to ensure moov precedes mdat for fast playback start
    const raw = fs.readFileSync(videoUrl) as Uint8Array;
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    const boxOffsets = new Map<string, number>();
    let pos = 0;
    while (pos + 8 <= raw.byteLength) {
      const size = view.getUint32(pos, false);
      const type = String.fromCharCode(
        raw[pos + 4] ?? 0,
        raw[pos + 5] ?? 0,
        raw[pos + 6] ?? 0,
        raw[pos + 7] ?? 0,
      );
      if (!boxOffsets.has(type)) boxOffsets.set(type, pos);
      if (size < 8) break;
      pos += size;
    }
    expect(boxOffsets.has('moov')).toBe(true);
    expect(boxOffsets.has('mdat')).toBe(true);
    expect(boxOffsets.get('moov')!).toBeLessThan(boxOffsets.get('mdat')!);
  });
});
