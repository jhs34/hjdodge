export interface SyntheticClickGuardParams {
  detail: number;
  wasButtonPointer: boolean;
  nowMs: number;
  lastButtonPointerUpMs: number;
  lastAnyActionPointerMs: number;
  anyActionPointerDown: boolean;
}

export function shouldSuppressSyntheticClick(
  params: SyntheticClickGuardParams,
): boolean {
  const {
    detail,
    wasButtonPointer,
    nowMs,
    lastButtonPointerUpMs,
    lastAnyActionPointerMs,
    anyActionPointerDown,
  } = params;

  if (detail === 0) {
    return (
      anyActionPointerDown ||
      nowMs - lastAnyActionPointerMs < 450
    );
  }

  return (
    wasButtonPointer ||
    nowMs - lastButtonPointerUpMs < 1000 ||
    nowMs - lastAnyActionPointerMs < 750 ||
    anyActionPointerDown
  );
}

export function canShowHideExitButton(
  hideExitReady: boolean,
  interactPointerHeld: boolean,
): boolean {
  return hideExitReady && !interactPointerHeld;
}

export function canShowInteractButton(
  hasTarget: boolean,
  currentlyHidden: boolean,
  interactPointerHeld: boolean,
): boolean {
  if (!hasTarget) return false;
  if (currentlyHidden && interactPointerHeld) return false;
  return true;
}
