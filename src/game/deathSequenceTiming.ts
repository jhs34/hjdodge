export const DEATH_VIDEO_FPS = 24;
export const DEATH_VIDEO_TEXT_SHOW_SEC = 70 / DEATH_VIDEO_FPS; // 2s+22f (2.9167s) @ 24fps — 2 frames earlier than 3.0s
export const DEATH_VIDEO_TOTAL_SEC = 3 + 6 + 13 / DEATH_VIDEO_FPS; // 9.5416667s (229 frames @ 24fps)
export const DEATH_VIDEO_ENTER_GLITCH_DURATION_SEC = 0.34;
export const DEATH_VIDEO_TRACKING_GLITCH_START_SEC = 6.85;
export const DEATH_VIDEO_TRACKING_GLITCH_END_SEC = 7.75;
export const DEATH_VIDEO_BURN_START_SEC = 8.15;
export const DEATH_VIDEO_BURN_END_SEC = 9.35;

export interface DeathVhsTimelineState {
  showText: boolean;
  enteringGlitch: boolean;
  trackingGlitch: boolean;
  burnProgress: number;
  shouldComplete: boolean;
}

export function computeDeathVhsState(timeSec: number): DeathVhsTimelineState {
  const safeTime = Number.isFinite(timeSec) ? Math.max(0, timeSec) : 0;
  const showText = safeTime >= DEATH_VIDEO_TEXT_SHOW_SEC;
  const enteringGlitch =
    safeTime >= DEATH_VIDEO_TEXT_SHOW_SEC &&
    safeTime < DEATH_VIDEO_TEXT_SHOW_SEC + DEATH_VIDEO_ENTER_GLITCH_DURATION_SEC;
  const trackingGlitch =
    safeTime >= DEATH_VIDEO_TRACKING_GLITCH_START_SEC &&
    safeTime <= DEATH_VIDEO_TRACKING_GLITCH_END_SEC;
  const burnSpan = Math.max(0.01, DEATH_VIDEO_BURN_END_SEC - DEATH_VIDEO_BURN_START_SEC);
  const burnProgress = Math.max(
    0,
    Math.min(1, (safeTime - DEATH_VIDEO_BURN_START_SEC) / burnSpan),
  );
  const shouldComplete = safeTime >= DEATH_VIDEO_TOTAL_SEC;

  return {
    showText,
    enteringGlitch,
    trackingGlitch,
    burnProgress,
    shouldComplete,
  };
}
