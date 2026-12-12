import {
  DEFAULT_GAME_SETTINGS,
  loadEndingsProgress,
  type EndingsProgress,
  type GameSettings,
} from '../game/settingsStore';
import type { HudSnapshot } from '../types/game';
import { getInteractIconSpec } from './interactIcons';
import {
  canShowHideExitButton,
  canShowInteractButton,
  shouldSuppressSyntheticClick,
} from './interactGuard';

export interface HudCallbacks {
  onFlashlightClick?: () => void;
  onStartGame: () => void;
  onRestartGame: () => void;
  onInteractClick: () => void;
  onSprintToggleClick: () => void;
  onTrapClick: () => void;
  onDropHoldStart: () => void;
  onDropHoldEnd: () => void;
  onUseItemClick: () => void;
  onMenuOpen: () => void;
  onDialogClose: () => void;
  onReturnToTitle?: () => void;
  onSettingsChange?: (settings: GameSettings) => void;
}

function getEl<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing HUD DOM element: #${id}`);
  }
  return el as T;
}

function formatSecondsMMSS(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isIosNonStandalone(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!isIos) return false;
  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true;
  return !standalone;
}

export class HudController {
  public readonly canvasHost: HTMLElement;
  public readonly hudRoot: HTMLElement;
  public readonly joystickZone: HTMLElement;
  public readonly joystickKnob: HTMLElement;
  public readonly dayCurtain: HTMLElement;
  public readonly titleScreen: HTMLElement;

  private readonly gameoverScreen: HTMLElement;
  private readonly endingScreen: HTMLElement;

  private readonly badgeEnding1: HTMLElement;
  private readonly badgeEnding2: HTMLElement;
  private readonly iosFsHintTitle: HTMLElement;

  private readonly dayTitle: HTMLElement;
  private readonly daySub: HTMLElement;
  private readonly dayText: HTMLElement;
  private readonly timerText: HTMLElement;

  private readonly hearts: HTMLElement[];
  private readonly trapBadgeEl: HTMLElement;
  private readonly needleCdPill: HTMLElement;
  private readonly needleCdValue: HTMLElement;
  private readonly interactIcon: HTMLElement;
  private readonly hideExitIcon: HTMLElement;
  private readonly heldSlot: HTMLElement;
  private readonly heldDot: HTMLElement;
  private readonly heldLabel: HTMLElement;
  private readonly staminaFill: HTMLElement;
  private readonly dangerVignette: HTMLElement;
  private readonly bloodOverlay: HTMLElement;

  private lastHudHp = -1;
  private lastHudDay = -1;
  private lastHudTimerSec = -1;
  private lastHudBattery = -1;
  private lastHudNeedleCd = -1;
  private lastHudTraps = -1;
  private lastHudHeldLabel = '';
  private lastHudAccent = '';
  private lastHudInteractText = '';
  private lastHudInteractIcon = '';
  private lastHudExitIconVisible = false;
  private readonly jumpscareOverlay: HTMLElement;
  private readonly jumpscareImg: HTMLImageElement;
  private readonly deathBlackout: HTMLElement;
  private readonly deathBlackoutVideo: HTMLVideoElement;
  private readonly deathBlackoutTextWrap: HTMLElement;
  private readonly deathBlackoutText: HTMLElement;
  private readonly deathBlackoutGhostR: HTMLElement;
  private readonly deathBlackoutGhostC: HTMLElement;
  private readonly deathBlackoutGlitchSlice: HTMLElement;
  private readonly crosshair: HTMLElement;
  private readonly throwBar: HTMLElement;
  private readonly throwFill: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly cutsceneBanner: HTMLElement;
  private readonly cutsceneCaption: HTMLElement;

  private readonly btnStart: HTMLButtonElement;
  private readonly btnTitleSettings: HTMLButtonElement;
  private readonly btnMenu: HTMLButtonElement;
  private readonly actionRowItem: HTMLElement;
  private readonly actionRowBase: HTMLElement;
  private readonly btnSprint: HTMLButtonElement;
  private readonly btnInteract: HTMLButtonElement;
  private readonly btnUseItem: HTMLButtonElement;
  private readonly btnDrop: HTMLButtonElement;
  private readonly btnTrap: HTMLButtonElement;
  private readonly btnHideExit: HTMLButtonElement;
  private readonly btnRetryGameover: HTMLButtonElement;
  private readonly btnGameoverTitle: HTMLButtonElement;
  private readonly btnPlayAgain: HTMLButtonElement;
  private readonly btnEndingTitle: HTMLButtonElement;

  private readonly pauseDialog: HTMLDialogElement;
  private readonly btnResume: HTMLButtonElement;
  private readonly btnFullscreenToggle: HTMLButtonElement;
  private readonly pauseIosFsHint: HTMLElement;
  private readonly btnMuteToggle: HTMLButtonElement;
  private readonly btnShadowPrev: HTMLButtonElement;
  private readonly btnShadowToggle: HTMLButtonElement;
  private readonly btnShadowNext: HTMLButtonElement;
  private readonly batteryPill: HTMLElement;
  private readonly batteryPct: HTMLElement;
  private readonly btnFlashlight: HTMLButtonElement;
  private readonly sliderVolume: HTMLInputElement;
  private readonly valVolume: HTMLElement;
  private readonly sliderSensitivity: HTMLInputElement;
  private readonly valSensitivity: HTMLElement;
  private readonly pauseIngameActions: HTMLElement;
  private readonly btnRestartRun: HTMLButtonElement;
  private readonly btnBackTitle: HTMLButtonElement;
  private readonly teacherImpactEl: HTMLElement;

  private readonly noteDialog: HTMLDialogElement;
  private readonly keypadDialog: HTMLDialogElement;
  private readonly thermostatDialog: HTMLDialogElement;

  private readonly gameoverReason: HTMLElement;
  private readonly gameoverStats: HTMLElement;
  private readonly endingBadge: HTMLElement;
  private readonly endingTitle: HTMLElement;
  private readonly endingImage: HTMLImageElement;
  private readonly endingSummary: HTMLElement;
  private readonly endingStats: HTMLElement;

  private toastTimer: number | null = null;
  private teacherImpactTimer: number | null = null;
  private dayCurtainHideTimer: number | null = null;
  private hitmarkerTimer: number | null = null;
  private damageFlashTimer: number | null = null;
  private pickupPopTimer: number | null = null;
  private lastHeldItemId: string | null = null;
  private dropHoldActive = false;
  private dropPointerId: number | null = null;
  private isDayCurtainOpaque = false;

  private currentSettings: GameSettings = { ...DEFAULT_GAME_SETTINGS };
  private pauseClosing = false;
  private pauseOpenedFromTitle = false;
  private repromoteCloseSkipCount = 0;
  private noteClosing = false;
  private activeActionPointerId: number | null = null;
  private lastInstantPointerAt = -Infinity;
  private interactPointerHeld = false;
  private interactPointerId: number | null = null;
  private interactPointerSafetyTimer: number | null = null;
  private readonly activePointers = new Set<number>();
  private pauseOpenedAt = 0;
  private noteOpenedAt = 0;

  private deathVideoUrl = '';
  private deathVideoUnlocked = false;
  private deathVideoEnded = false;
  private deathVideoError = false;
  private deathVideoVolume = DEFAULT_GAME_SETTINGS.volume;
  private deathVideoMuted = DEFAULT_GAME_SETTINGS.muted;
  private lastDeathMessage: string | null = null;

  constructor(private readonly callbacks: HudCallbacks) {
    this.canvasHost = getEl('canvas-host');
    this.hudRoot = getEl('hud');
    this.joystickZone = getEl('joystick-zone');
    this.joystickKnob = getEl('joystick-knob');
    this.dayCurtain = getEl('day-curtain');

    this.titleScreen = getEl('title-screen');
    this.gameoverScreen = getEl('gameover-screen');
    this.endingScreen = getEl('ending-screen');

    this.badgeEnding1 = getEl('badge-ending-1');
    this.badgeEnding2 = getEl('badge-ending-2');
    this.iosFsHintTitle = getEl('ios-fullscreen-hint');

    this.dayTitle = getEl('day-title');
    this.daySub = getEl('day-sub');
    this.dayText = getEl('day-text');
    this.timerText = getEl('timer-text');

    this.hearts = Array.from(document.querySelectorAll('#hearts-row .heart'));
    this.trapBadgeEl = getEl('btn-trap-badge');
    this.needleCdPill = getEl('needle-cooldown-pill');
    this.needleCdValue = getEl('needle-cd-value');
    this.interactIcon = getEl('interact-icon');
    this.hideExitIcon = getEl('hide-exit-icon');
    this.heldSlot = getEl('held-item-slot');
    this.heldDot = getEl('held-item-dot');
    this.heldLabel = getEl('held-item-label');
    this.staminaFill = getEl('stamina-fill');
    this.dangerVignette = getEl('danger-vignette');
    this.bloodOverlay = getEl('blood-bath-overlay');
    this.jumpscareOverlay = getEl('jumpscare-overlay');
    this.jumpscareImg = getEl('jumpscare-img');
    this.deathBlackout = getEl('death-blackout');
    this.deathBlackoutVideo = getEl('death-blackout-video');
    this.deathBlackoutTextWrap = getEl('death-blackout-text-wrap');
    this.deathBlackoutText = getEl('death-blackout-text');
    this.deathBlackoutGhostR = getEl('death-blackout-ghost-r');
    this.deathBlackoutGhostC = getEl('death-blackout-ghost-c');
    this.deathBlackoutGlitchSlice = getEl('death-blackout-glitch-slice');
    this.crosshair = getEl('crosshair');
    this.throwBar = getEl('throw-reticle-bar');
    this.throwFill = getEl('throw-reticle-fill');
    this.toastEl = getEl('toast');
    this.cutsceneBanner = getEl('cutscene-banner');
    this.cutsceneCaption = getEl('cutscene-caption');

    this.btnStart = getEl('btn-start');
    this.btnTitleSettings = getEl('btn-title-settings');
    this.btnMenu = getEl('btn-menu');
    this.actionRowItem = getEl('action-row-item');
    this.actionRowBase = getEl('action-row-base');
    this.btnSprint = getEl('btn-sprint');
    this.btnInteract = getEl('btn-interact');
    this.btnUseItem = getEl('btn-use-item');
    this.btnDrop = getEl('btn-drop');
    this.btnTrap = getEl('btn-trap');
    this.btnHideExit = getEl('btn-hide-exit');
    this.btnRetryGameover = getEl('btn-retry-gameover');
    this.btnGameoverTitle = getEl('btn-gameover-title');
    this.btnPlayAgain = getEl('btn-play-again');
    this.btnEndingTitle = getEl('btn-ending-title');

    this.pauseDialog = getEl('pause-dialog');
    this.btnResume = getEl('btn-resume');
    this.btnFullscreenToggle = getEl('btn-fullscreen-toggle');
    this.pauseIosFsHint = getEl('pause-ios-fs-hint');
    this.btnMuteToggle = getEl('btn-mute-toggle');
    this.btnShadowPrev = getEl('btn-shadow-prev');
    this.btnShadowToggle = getEl('btn-shadow-toggle');
    this.btnShadowNext = getEl('btn-shadow-next');
    this.batteryPill = getEl('battery-pill');
    this.batteryPct = getEl('battery-pct');
    this.btnFlashlight = getEl('btn-flashlight');
    this.sliderVolume = getEl('slider-volume');
    this.valVolume = getEl('val-volume');
    this.sliderSensitivity = getEl('slider-sensitivity');
    this.valSensitivity = getEl('val-sensitivity');
    this.pauseIngameActions = getEl('pause-ingame-actions');
    this.btnRestartRun = getEl('btn-restart-run');
    this.btnBackTitle = getEl('btn-back-title');
    this.teacherImpactEl = getEl('teacher-impact-text');

    this.noteDialog = getEl('note-dialog');
    this.keypadDialog = getEl('keypad-dialog');
    this.thermostatDialog = getEl('thermostat-dialog');

    this.gameoverReason = getEl('gameover-reason');
    this.gameoverStats = getEl('gameover-stats');
    this.endingBadge = getEl('ending-badge');
    this.endingTitle = getEl('ending-title');
    this.endingImage = getEl('ending-image');
    this.endingSummary = getEl('ending-summary');
    this.endingStats = getEl('ending-stats');

    this.deathBlackoutVideo.addEventListener('ended', () => {
      this.deathVideoEnded = true;
    });
    this.deathBlackoutVideo.addEventListener('error', () => {
      this.deathVideoError = true;
    });

    this.bindEvents();
    this.bindAntiZoomGuards();
    this.bindGlobalPointerTracker();
    this.syncFullscreenUi();
    this.updateEndingsProgress(loadEndingsProgress());
  }

  private bindGlobalPointerTracker(): void {
    window.addEventListener(
      'pointerdown',
      (e) => {
        this.activePointers.add(e.pointerId);
      },
      true,
    );
    const dropPointer = (e: PointerEvent) => {
      this.activePointers.delete(e.pointerId);
    };
    window.addEventListener('pointerup', dropPointer, true);
    window.addEventListener('pointercancel', dropPointer, true);
    window.addEventListener('blur', () => {
      this.activePointers.clear();
    });
  }

  public deferModalOpen(fn: () => void): void {
    this.runAfterPointerRelease(fn);
  }

  public guardDialogLightDismiss(dialog: HTMLDialogElement): void {
    const heldAtOpen = new Set(this.activePointers);
    dialog.setAttribute('closedby', 'closerequest');

    let settleTimer: number | null = null;
    let safetyTimer: number | null = null;
    let cleaned = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('pointerup', onRelease, true);
      window.removeEventListener('pointercancel', onRelease, true);
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
    };

    const restore = () => {
      cleanup();
      dialog.setAttribute('closedby', 'any');
    };

    const onRelease = (e: PointerEvent) => {
      if (!heldAtOpen.has(e.pointerId)) return;
      heldAtOpen.delete(e.pointerId);
      if (heldAtOpen.size === 0 && settleTimer === null) {
        settleTimer = window.setTimeout(restore, 120);
      }
    };

    dialog.addEventListener('close', restore, { once: true });

    if (heldAtOpen.size === 0) {
      settleTimer = window.setTimeout(restore, 120);
    } else {
      window.addEventListener('pointerup', onRelease, true);
      window.addEventListener('pointercancel', onRelease, true);
      safetyTimer = window.setTimeout(restore, 4000);
    }
  }

  private runAfterPointerRelease(fn: () => void): void {
    const pid = this.activeActionPointerId;
    if (pid === null) {
      fn();
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.removeEventListener('pointerup', onUp, true);
      window.removeEventListener('pointercancel', onUp, true);
      window.clearTimeout(fallbackTimer);
      if (this.activeActionPointerId === pid) {
        this.activeActionPointerId = null;
      }
      window.setTimeout(fn, 0);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId === pid) {
        finish();
      }
    };
    window.addEventListener('pointerup', onUp, true);
    window.addEventListener('pointercancel', onUp, true);
    const fallbackTimer = window.setTimeout(finish, 220);
  }

  private clearInteractPointerHold(): void {
    this.interactPointerHeld = false;
    this.interactPointerId = null;
    if (this.interactPointerSafetyTimer !== null) {
      window.clearTimeout(this.interactPointerSafetyTimer);
      this.interactPointerSafetyTimer = null;
    }
  }

  private bindInstantActionButton(
    btn: HTMLButtonElement,
    handler: () => void,
    trackInteractHold = false,
  ): void {
    let pointerHandled = false;
    let lastPointerUpAt = -Infinity;
    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      pointerHandled = true;
      const downNow = performance.now();
      this.lastInstantPointerAt = downNow;
      this.activeActionPointerId = e.pointerId;
      if (trackInteractHold) {
        if (this.interactPointerSafetyTimer !== null) {
          window.clearTimeout(this.interactPointerSafetyTimer);
        }
        this.interactPointerHeld = true;
        this.interactPointerId = e.pointerId;
        this.interactPointerSafetyTimer = window.setTimeout(() => {
          this.clearInteractPointerHold();
        }, 1500);
      }

      const releasePid = e.pointerId;
      const clearPid = (ev: PointerEvent) => {
        if (ev.pointerId !== releasePid) return;
        window.removeEventListener('pointerup', clearPid, true);
        window.removeEventListener('pointercancel', clearPid, true);
        const releaseNow = performance.now();
        lastPointerUpAt = releaseNow;
        this.lastInstantPointerAt = releaseNow;
        if (this.activeActionPointerId === releasePid) {
          this.activeActionPointerId = null;
        }
        if (trackInteractHold && this.interactPointerId === releasePid) {
          this.clearInteractPointerHold();
        }
      };
      window.addEventListener('pointerup', clearPid, true);
      window.addEventListener('pointercancel', clearPid, true);

      try {
        handler();
      } catch (err) {
        clearPid(e);
        throw err;
      }
    });
    btn.addEventListener('pointerup', () => {
      const upNow = performance.now();
      lastPointerUpAt = upNow;
      this.lastInstantPointerAt = upNow;
    });
    btn.addEventListener('pointercancel', () => {
      pointerHandled = false;
    });
    btn.addEventListener('click', (e) => {
      if (btn.disabled) return;
      const wasPointer = pointerHandled;
      pointerHandled = false;
      if (
        shouldSuppressSyntheticClick({
          detail: e.detail,
          wasButtonPointer: wasPointer,
          nowMs: performance.now(),
          lastButtonPointerUpMs: lastPointerUpAt,
          lastAnyActionPointerMs: this.lastInstantPointerAt,
          anyActionPointerDown: this.activeActionPointerId !== null,
        })
      ) {
        e.stopPropagation();
        return;
      }
      e.stopPropagation();
      handler();
    });
  }

  private bindTapReleaseButton(
    btn: HTMLButtonElement,
    handler: () => void,
  ): void {
    let activePointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let pointerHandled = false;
    let lastPointerTime = -Infinity;

    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      btn.setPointerCapture?.(e.pointerId);
    });

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== activePointerId) return;
      activePointerId = null;
      e.preventDefault();
      e.stopPropagation();
      if (btn.disabled) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) <= 56) {
        pointerHandled = true;
        lastPointerTime = performance.now();
        window.setTimeout(() => handler(), 0);
      }
    };

    const onCancel = (e: PointerEvent) => {
      if (e.pointerId === activePointerId) {
        activePointerId = null;
        pointerHandled = false;
      }
    };

    btn.addEventListener('pointerup', onUp);
    btn.addEventListener('pointercancel', onCancel);
    btn.addEventListener('click', (e) => {
      if (btn.disabled) return;
      const wasPointer = pointerHandled;
      pointerHandled = false;
      if (
        e.detail !== 0 &&
        (wasPointer || performance.now() - lastPointerTime < 1000)
      ) {
        e.stopPropagation();
        return;
      }
      e.stopPropagation();
      handler();
    });
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      void this.requestFullscreenLandscapeIfMobile();
      this.callbacks.onStartGame();
    });
    this.btnRetryGameover.addEventListener('click', () => {
      void this.requestFullscreenLandscapeIfMobile();
      this.callbacks.onRestartGame();
    });
    this.btnPlayAgain.addEventListener('click', () => {
      void this.requestFullscreenLandscapeIfMobile();
      this.callbacks.onRestartGame();
    });
    this.btnGameoverTitle.addEventListener('click', () => {
      this.callbacks.onReturnToTitle?.();
    });
    this.btnEndingTitle.addEventListener('click', () => {
      this.callbacks.onReturnToTitle?.();
    });

    this.bindInstantActionButton(
      this.btnInteract,
      () => {
        this.callbacks.onInteractClick();
      },
      true,
    );
    this.bindInstantActionButton(
      this.btnHideExit,
      () => {
        this.callbacks.onInteractClick();
      },
      true,
    );
    this.bindInstantActionButton(this.btnSprint, () => {
      this.callbacks.onSprintToggleClick();
    });
    this.bindInstantActionButton(this.btnTrap, () => {
      this.callbacks.onTrapClick();
    });
    this.bindInstantActionButton(this.btnUseItem, () => {
      this.callbacks.onUseItemClick();
    });
    this.bindInstantActionButton(this.btnFlashlight, () => {
      this.callbacks.onFlashlightClick?.();
    });

    this.btnDrop.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      this.dropHoldActive = true;
      this.dropPointerId = e.pointerId;
      this.btnDrop.setPointerCapture?.(e.pointerId);
      this.callbacks.onDropHoldStart();
    });
    const endDrop = (e: PointerEvent) => {
      if (!this.dropHoldActive) return;
      if (this.dropPointerId !== null && e.pointerId !== this.dropPointerId) return;
      e.stopPropagation();
      this.dropHoldActive = false;
      this.dropPointerId = null;
      this.callbacks.onDropHoldEnd();
    };
    this.btnDrop.addEventListener('pointerup', endDrop);
    this.btnDrop.addEventListener('pointercancel', endDrop);
    this.btnDrop.addEventListener('lostpointercapture', endDrop);
    this.btnDrop.addEventListener('click', (e) => {
      if (e.detail === 0) {
        this.callbacks.onDropHoldStart();
        this.callbacks.onDropHoldEnd();
      }
    });

    this.btnTitleSettings.addEventListener('click', () => {
      this.openPauseMenu(true);
    });

    this.bindTapReleaseButton(this.btnMenu, () => {
      this.openPauseMenu(false);
    });

    this.btnResume.addEventListener('click', () => {
      this.closePauseMenu();
    });

    this.btnRestartRun.addEventListener('click', () => {
      this.closePauseMenu(true);
      this.callbacks.onRestartGame();
    });

    this.btnBackTitle.addEventListener('click', () => {
      this.closePauseMenu(true);
      this.callbacks.onReturnToTitle?.();
    });

    this.btnFullscreenToggle.addEventListener('click', () => {
      void this.toggleFullscreen();
    });

    this.btnMuteToggle.addEventListener('click', () => {
      this.currentSettings = {
        ...this.currentSettings,
        muted: !this.currentSettings.muted,
      };
      this.syncSettings(this.currentSettings);
      this.callbacks.onSettingsChange?.({ ...this.currentSettings });
    });

    const cycleShadowQuality = (dir: 1 | -1) => {
      const order: Array<GameSettings['shadowQuality']> = ['off', 'medium', 'high'];
      const curIdx = order.indexOf(this.currentSettings.shadowQuality);
      const nextIdx =
        (curIdx + dir + order.length) % order.length;
      this.currentSettings = {
        ...this.currentSettings,
        shadowQuality: order[nextIdx],
      };
      this.syncSettings(this.currentSettings);
      this.callbacks.onSettingsChange?.({ ...this.currentSettings });
    };

    this.btnShadowPrev.addEventListener('click', () => cycleShadowQuality(-1));
    this.btnShadowNext.addEventListener('click', () => cycleShadowQuality(1));
    this.btnShadowToggle.addEventListener('click', () => cycleShadowQuality(1));

    this.sliderVolume.addEventListener('input', () => {
      const vol = Math.max(0, Math.min(1, Number(this.sliderVolume.value) / 100));
      this.currentSettings = {
        ...this.currentSettings,
        volume: vol,
        muted: vol <= 0,
      };
      this.syncSettings(this.currentSettings);
      this.callbacks.onSettingsChange?.({ ...this.currentSettings });
    });

    this.sliderSensitivity.addEventListener('input', () => {
      const sens = Math.max(
        0.5,
        Math.min(2.0, Number(this.sliderSensitivity.value) / 100),
      );
      this.currentSettings = {
        ...this.currentSettings,
        sensitivity: sens,
      };
      this.syncSettings(this.currentSettings);
      this.callbacks.onSettingsChange?.({ ...this.currentSettings });
    });

    // Dialog animations & Safari fallback for closedby="any"
    this.pauseDialog.addEventListener('click', (e) => {
      if (e.target !== this.pauseDialog) return;
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (this.pauseDialog.getAttribute('closedby') !== 'any') return;
      if (performance.now() - this.pauseOpenedAt < 220) return;
      const rect = this.pauseDialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        this.closePauseMenu();
      }
    });
    this.pauseDialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      this.closePauseMenu();
    });
    this.pauseDialog.addEventListener('close', () => {
      if (this.repromoteCloseSkipCount > 0) {
        this.repromoteCloseSkipCount -= 1;
        return;
      }
      this.pauseDialog.removeAttribute('data-closing');
      this.pauseClosing = false;
      if (!this.pauseOpenedFromTitle) {
        this.callbacks.onDialogClose();
      }
    });

    this.noteDialog.addEventListener('click', (e) => {
      if (e.target !== this.noteDialog) return;
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (this.noteDialog.getAttribute('closedby') !== 'any') return;
      if (performance.now() - this.noteOpenedAt < 220) return;
      const rect = this.noteDialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        this.closeNoteDialog();
      }
    });
    this.noteDialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      this.closeNoteDialog();
    });
    this.noteDialog.addEventListener('close', () => {
      this.noteDialog.removeAttribute('data-closing');
      this.noteClosing = false;
      this.callbacks.onDialogClose();
    });

    document.addEventListener('fullscreenchange', () => {
      this.syncFullscreenUi();
      this.repromotePauseDialogToTopLayer();
    });
    document.addEventListener('webkitfullscreenchange', () => {
      this.syncFullscreenUi();
      this.repromotePauseDialogToTopLayer();
    });
  }

  private bindAntiZoomGuards(): void {
    let lastTouchEnd = 0;
    document.addEventListener(
      'touchend',
      (e) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('button, input, label, select, summary, a')) {
          lastTouchEnd = performance.now();
          return;
        }
        const now = performance.now();
        if (now - lastTouchEnd < 320) {
          e.preventDefault();
        }
        lastTouchEnd = now;
      },
      { passive: false },
    );

    const blockGesture = (e: Event) => {
      e.preventDefault();
    };
    document.addEventListener('gesturestart', blockGesture, { passive: false });
    document.addEventListener('gesturechange', blockGesture, { passive: false });
    document.addEventListener('gestureend', blockGesture, { passive: false });
  }

  private getFullscreenElement(): Element | null {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
    };
    return document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
  }

  private syncFullscreenUi(): void {
    const iosBanner = isIosNonStandalone();
    this.iosFsHintTitle.hidden = !iosBanner;
    this.pauseIosFsHint.hidden = !iosBanner;

    const fsSupported = Boolean(
      document.documentElement.requestFullscreen ||
        (document.documentElement as HTMLElement & { webkitRequestFullscreen?: unknown })
          .webkitRequestFullscreen,
    );
    const active = Boolean(this.getFullscreenElement());

    if (iosBanner && !fsSupported) {
      this.btnFullscreenToggle.textContent = '[ 홈 화면 안내 ]';
      this.btnFullscreenToggle.setAttribute('aria-pressed', 'false');
    } else if (!fsSupported) {
      this.btnFullscreenToggle.textContent = '[ 미지원 ]';
      this.btnFullscreenToggle.disabled = true;
    } else {
      this.btnFullscreenToggle.disabled = false;
      this.btnFullscreenToggle.textContent = active ? '[ 켜짐 ]' : '[ 꺼짐 ]';
      this.btnFullscreenToggle.setAttribute('aria-pressed', active ? 'true' : 'false');
      this.btnFullscreenToggle.classList.toggle('is-active', active);
    }
  }

  private repromotePauseDialogToTopLayer(): void {
    if (!this.pauseDialog.open || this.pauseClosing) return;
    this.repromoteCloseSkipCount += 1;
    this.pauseDialog.close('repromote');
    this.pauseDialog.showModal();
  }

  public async requestFullscreenLandscapeIfMobile(): Promise<void> {
    const isMobileOrTouch =
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    if (!isMobileOrTouch) return;
    if (this.getFullscreenElement()) return;
    if (isIosNonStandalone() && !document.documentElement.requestFullscreen) {
      return;
    }
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    try {
      if (rootEl.requestFullscreen) {
        await rootEl.requestFullscreen();
      } else if (rootEl.webkitRequestFullscreen) {
        await Promise.resolve(rootEl.webkitRequestFullscreen());
      }
      try {
        await (
          screen.orientation as ScreenOrientation & {
            lock?: (mode: string) => Promise<void>;
          }
        )?.lock?.('landscape');
      } catch {
        // Ignore unsupported orientation lock
      }
    } catch {
      // Safe fallback if browser rejects fullscreen
    } finally {
      this.syncFullscreenUi();
    }
  }

  public async toggleFullscreen(): Promise<void> {
    if (isIosNonStandalone() && !document.documentElement.requestFullscreen) {
      this.pauseIosFsHint.hidden = false;
      this.showToast('iPhone Safari는 공유 → 홈 화면에 추가로 전체화면을 사용하세요.', 3200);
      return;
    }
    const active = this.getFullscreenElement();
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      if (active) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await Promise.resolve(doc.webkitExitFullscreen());
        }
        try {
          (
            screen.orientation as ScreenOrientation & { unlock?: () => void }
          )?.unlock?.();
        } catch {
          // Ignore unsupported unlock
        }
      } else {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen();
        } else if (rootEl.webkitRequestFullscreen) {
          await Promise.resolve(rootEl.webkitRequestFullscreen());
        }
        // Wait for fullscreen settling before orientation lock
        try {
          await (
            screen.orientation as ScreenOrientation & {
              lock?: (mode: string) => Promise<void>;
            }
          )?.lock?.('landscape');
        } catch {
          // Safe fallback when orientation lock isn't permitted
        }
      }
    } catch {
      this.showToast('전체화면 전환이 브라우저에서 차단되었습니다.', 2400);
    } finally {
      this.syncFullscreenUi();
      this.repromotePauseDialogToTopLayer();
      window.setTimeout(() => {
        this.syncFullscreenUi();
        this.repromotePauseDialogToTopLayer();
      }, 60);
    }
  }

  public syncSettings(settings: GameSettings): void {
    this.currentSettings = { ...settings };
    const volPct = Math.round(settings.volume * 100);
    const sensPct = Math.round(settings.sensitivity * 100);

    this.btnMuteToggle.textContent = settings.muted ? '[ 꺼짐 ]' : '[ 켜짐 ]';
    this.btnShadowToggle.textContent =
      settings.shadowQuality === 'high'
        ? '[ 높음 ]'
        : settings.shadowQuality === 'off'
          ? '[ 꺼짐 ]'
          : '[ 보통 ]';
    this.btnMuteToggle.setAttribute('aria-pressed', settings.muted ? 'false' : 'true');
    this.btnMuteToggle.classList.toggle('is-active', !settings.muted);

    this.sliderVolume.value = String(volPct);
    this.sliderVolume.style.setProperty('--slider-progress', `${volPct}%`);
    this.sliderVolume.setAttribute('aria-valuetext', `${volPct}%`);
    this.valVolume.textContent = `${volPct}%`;

    this.sliderSensitivity.value = String(sensPct);
    const sensProgress = ((sensPct - 50) / (200 - 50)) * 100;
    this.sliderSensitivity.style.setProperty('--slider-progress', `${sensProgress}%`);
    this.sliderSensitivity.setAttribute('aria-valuetext', `${sensPct}%`);
    this.valSensitivity.textContent = `${sensPct}%`;
  }

  public updateEndingsProgress(progress: EndingsProgress): void {
    this.badgeEnding1.classList.toggle('is-unlocked', progress.ending1);
    this.badgeEnding2.classList.toggle('is-unlocked', progress.ending2);
  }

  public openPauseMenu(fromTitle = false): void {
    this.clearInteractPointerHold();
    this.pauseOpenedFromTitle = fromTitle;
    this.pauseIngameActions.hidden = fromTitle;
    this.btnResume.innerHTML = fromTitle ? '닫기' : '이어하기 <kbd>P</kbd>';
    this.syncFullscreenUi();
    this.syncSettings(this.currentSettings);
    this.pauseClosing = false;
    this.pauseDialog.removeAttribute('data-closing');
    if (!this.pauseDialog.open) {
      if (!fromTitle) {
        this.callbacks.onMenuOpen();
      }
      this.runAfterPointerRelease(() => {
        if (this.pauseDialog.open || this.isModalOpen()) return;
        this.pauseClosing = false;
        this.pauseDialog.removeAttribute('data-closing');
        this.pauseOpenedAt = performance.now();
        this.guardDialogLightDismiss(this.pauseDialog);
        this.pauseDialog.showModal();
      });
    }
  }

  public closePauseMenu(immediate = false): void {
    if (!this.pauseDialog.open) return;
    if (immediate) {
      this.pauseDialog.removeAttribute('data-closing');
      this.pauseClosing = false;
      this.pauseDialog.close('cancel');
      return;
    }
    if (this.pauseClosing) return;
    this.pauseClosing = true;
    this.pauseDialog.setAttribute('data-closing', '');
    window.setTimeout(() => {
      if (this.pauseDialog.open) {
        this.pauseDialog.close('cancel');
      }
      this.pauseDialog.removeAttribute('data-closing');
      this.pauseClosing = false;
    }, 150);
  }

  public togglePauseMenu(): void {
    if (this.pauseDialog.open) {
      this.closePauseMenu();
    } else if (!this.isModalOpen() && !this.hudRoot.hidden) {
      this.openPauseMenu(false);
    }
  }

  public openDeskNote(): void {
    this.noteClosing = false;
    this.noteDialog.removeAttribute('data-closing');
    if (!this.noteDialog.open) {
      this.runAfterPointerRelease(() => {
        if (this.noteDialog.open || this.isModalOpen()) return;
        this.noteClosing = false;
        this.noteDialog.removeAttribute('data-closing');
        this.noteOpenedAt = performance.now();
        this.guardDialogLightDismiss(this.noteDialog);
        this.noteDialog.showModal();
      });
    }
  }

  public closeNoteDialog(): void {
    if (!this.noteDialog.open || this.noteClosing) return;
    this.noteClosing = true;
    this.noteDialog.setAttribute('data-closing', '');
    window.setTimeout(() => {
      if (this.noteDialog.open) {
        this.noteDialog.close('close');
      }
      this.noteDialog.removeAttribute('data-closing');
      this.noteClosing = false;
    }, 150);
  }

  public isPauseMenuOpen(): boolean {
    return this.pauseDialog.open;
  }

  public isPauseBlockingModalOpen(): boolean {
    return this.pauseDialog.open || this.noteDialog.open;
  }

  public isLiveDialogOpen(): boolean {
    return this.keypadDialog.open || this.thermostatDialog.open;
  }

  public isModalOpen(): boolean {
    return (
      this.pauseDialog.open ||
      this.noteDialog.open ||
      this.keypadDialog.open ||
      this.thermostatDialog.open
    );
  }

  public isOpaqueScreenVisible(): boolean {
    return (
      !this.gameoverScreen.hidden ||
      !this.endingScreen.hidden ||
      !this.deathBlackout.hidden ||
      (!this.dayCurtain.hidden && this.isDayCurtainOpaque)
    );
  }

  public showTitle(progress?: EndingsProgress): void {
    this.clearInteractPointerHold();
    if (progress) {
      this.updateEndingsProgress(progress);
    }
    if (this.dayCurtainHideTimer !== null) {
      window.clearTimeout(this.dayCurtainHideTimer);
      this.dayCurtainHideTimer = null;
    }
    this.closePauseMenu(true);
    this.hideTeacherImpact();
    this.titleScreen.hidden = false;
    this.hudRoot.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.dayCurtain.hidden = true;
    this.isDayCurtainOpaque = false;
    this.cutsceneBanner.hidden = true;
    this.showJumpscare(false);
    this.hideDeathBlackout();
    this.bloodOverlay.hidden = true;
    this.syncFullscreenUi();
  }

  public showDayIntro(day: number, subtitle: string): void {
    if (this.dayCurtainHideTimer !== null) {
      window.clearTimeout(this.dayCurtainHideTimer);
      this.dayCurtainHideTimer = null;
    }
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = false;
    this.cutsceneBanner.hidden = true;
    this.hideTeacherImpact();
    this.showJumpscare(false);
    this.hideDeathBlackout();

    this.dayTitle.textContent = `DAY ${day}`;
    this.daySub.textContent = subtitle;
    this.dayCurtain.style.opacity = '1';
    this.dayCurtain.hidden = false;
    this.isDayCurtainOpaque = true;
  }

  public hideDayIntro(): void {
    if (this.dayCurtainHideTimer !== null) {
      window.clearTimeout(this.dayCurtainHideTimer);
    }
    this.isDayCurtainOpaque = false;
    this.dayCurtain.style.opacity = '0';
    this.dayCurtainHideTimer = window.setTimeout(() => {
      this.dayCurtain.hidden = true;
      this.dayCurtainHideTimer = null;
    }, 380);
  }

  public showGameOver(
    cause: string,
    stats?: { elapsedSec?: number; day?: number; endings?: EndingsProgress },
  ): void {
    this.clearInteractPointerHold();
    if (this.dayCurtainHideTimer !== null) {
      window.clearTimeout(this.dayCurtainHideTimer);
      this.dayCurtainHideTimer = null;
    }
    this.closePauseMenu(true);
    this.hideTeacherImpact();
    this.hudRoot.hidden = true;
    this.dayCurtain.hidden = true;
    this.isDayCurtainOpaque = false;
    this.showJumpscare(false);
    this.hideDeathBlackout();
    this.gameoverReason.textContent = cause;
    if (stats) {
      const unlocked =
        (stats.endings?.ending1 ? 1 : 0) + (stats.endings?.ending2 ? 1 : 0);
      this.gameoverStats.textContent = `생존 시간 ${formatSecondsMMSS(stats.elapsedSec ?? 0)} · DAY ${stats.day ?? 1} · 엔딩 해금 ${unlocked}/2`;
    } else {
      this.gameoverStats.textContent = '';
    }
    this.gameoverScreen.hidden = false;
  }

  public startCutsceneUi(caption: string): void {
    this.hideTeacherImpact();
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = false;
    this.cutsceneCaption.textContent = caption;
    this.cutsceneBanner.hidden = false;
  }

  public setCutsceneCaption(caption: string): void {
    this.cutsceneCaption.textContent = caption;
    this.cutsceneBanner.hidden = false;
  }

  public showEnding(
    endingNum: 1 | 2,
    title: string,
    summary: string,
    imageSrc: string,
    stats?: { elapsedSec?: number; day?: number; endings?: EndingsProgress },
  ): void {
    this.clearInteractPointerHold();
    this.closePauseMenu(true);
    this.hideTeacherImpact();
    this.hudRoot.hidden = true;
    this.cutsceneBanner.hidden = true;
    this.showJumpscare(false);
    this.hideDeathBlackout();
    this.endingBadge.textContent = `ENDING ${endingNum}`;
    this.endingTitle.textContent = title;
    this.endingSummary.textContent = summary;
    this.endingImage.src = imageSrc;
    if (stats) {
      const unlocked =
        (stats.endings?.ending1 ? 1 : 0) + (stats.endings?.ending2 ? 1 : 0);
      this.endingStats.textContent = `클리어 기록 ${formatSecondsMMSS(stats.elapsedSec ?? 0)} · DAY ${stats.day ?? 1} · 수집 엔딩 ${unlocked}/2`;
      if (stats.endings) {
        this.updateEndingsProgress(stats.endings);
      }
    } else {
      this.endingStats.textContent = '';
    }
    this.endingScreen.hidden = false;
  }

  public setJumpscareImageSrc(src: string): void {
    this.jumpscareImg.src = src;
  }

  public showJumpscare(show: boolean, replayZoom = true): void {
    this.jumpscareOverlay.hidden = !show;
    this.jumpscareOverlay.classList.remove('is-zooming');
    if (show && replayZoom) {
      this.jumpscareImg.style.animation = '';
      this.jumpscareImg.style.transform = '';
      void this.jumpscareOverlay.offsetWidth;
      this.jumpscareOverlay.classList.add('is-zooming');
    }
  }

  public setDeathVideoSrc(url: string): void {
    if (!url || url === this.deathVideoUrl) return;
    this.deathVideoUrl = url;
    this.deathVideoError = false;
    this.deathVideoEnded = false;
    this.deathBlackoutVideo.src = url;
    this.deathBlackoutVideo.load();
  }

  public setDeathVideoAudio(volume: number, muted: boolean): void {
    const clampedVol = Number.isFinite(volume)
      ? Math.max(0, Math.min(1, volume))
      : 1;
    this.deathVideoVolume = clampedVol;
    this.deathVideoMuted = muted || clampedVol <= 0;
    this.deathBlackoutVideo.volume = clampedVol;
    this.deathBlackoutVideo.muted = this.deathVideoMuted;
  }

  public unlockDeathVideo(): void {
    if (
      this.deathVideoUnlocked ||
      !this.deathVideoUrl ||
      !this.deathBlackout.hidden
    ) {
      return;
    }
    this.deathVideoUnlocked = true;
    const vid = this.deathBlackoutVideo;
    const targetMuted = this.deathVideoMuted;
    const targetVolume = this.deathVideoVolume;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (this.deathBlackout.hidden) {
            vid.pause();
            try {
              vid.currentTime = 0;
            } catch {
              // Ignore seek errors before metadata load
            }
          }
          vid.volume = targetVolume;
          vid.muted = targetMuted;
        })
        .catch(() => {
          this.deathVideoUnlocked = false;
          vid.volume = targetVolume;
          vid.muted = targetMuted;
        });
    }
  }

  public startDeathBlackoutVideo(volume: number, muted: boolean): void {
    this.deathBlackout.hidden = false;
    this.updateDeathBlackoutText(null, {
      enteringGlitch: false,
      trackingGlitch: false,
      burnProgress: 0,
    });
    this.deathVideoEnded = false;
    this.deathVideoError = false;
    this.setDeathVideoAudio(volume, muted);

    const vid = this.deathBlackoutVideo;
    try {
      vid.currentTime = 0;
    } catch {
      // Ignore if not seekable yet
    }
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        const errName =
          typeof err === 'object' && err && 'name' in err
            ? String((err as { name?: string }).name)
            : '';
        if (errName === 'NotAllowedError' && !vid.muted) {
          vid.muted = true;
          void vid.play().catch(() => {
            this.deathVideoError = true;
          });
        } else if (errName !== 'AbortError') {
          this.deathVideoError = true;
        }
      });
    }
  }

  public updateDeathBlackoutText(
    message: string | null,
    opts: {
      enteringGlitch: boolean;
      trackingGlitch: boolean;
      burnProgress: number;
    },
  ): void {
    const wrap = this.deathBlackoutTextWrap;
    if (!message) {
      wrap.hidden = true;
      wrap.classList.remove('is-entering', 'is-tracking-glitch');
      if (this.lastDeathMessage !== null) {
        this.lastDeathMessage = null;
        this.deathBlackoutText.textContent = '';
        this.deathBlackoutGhostR.textContent = '';
        this.deathBlackoutGhostC.textContent = '';
        this.deathBlackoutGlitchSlice.textContent = '';
      }
      wrap.style.setProperty('--vhs-burn-opacity', '1');
      wrap.style.setProperty('--vhs-burn-blur', '0.45px');
      wrap.style.setProperty('--vhs-burn-bright', '1');
      wrap.style.setProperty('--vhs-burn-scalex', '1');
      return;
    }

    if (this.lastDeathMessage !== message) {
      this.lastDeathMessage = message;
      this.deathBlackoutText.textContent = message;
      this.deathBlackoutGhostR.textContent = message;
      this.deathBlackoutGhostC.textContent = message;
      this.deathBlackoutGlitchSlice.textContent = message;
    }
    wrap.hidden = false;
    wrap.classList.toggle('is-entering', opts.enteringGlitch);
    wrap.classList.toggle('is-tracking-glitch', opts.trackingGlitch);

    const p = Math.max(0, Math.min(1, opts.burnProgress));
    const ease = p * p;
    wrap.style.setProperty('--vhs-burn-opacity', (1 - ease).toFixed(3));
    wrap.style.setProperty(
      '--vhs-burn-blur',
      `${(0.45 + ease * 7.5).toFixed(2)}px`,
    );
    wrap.style.setProperty('--vhs-burn-bright', (1 + p * 2.4).toFixed(2));
    wrap.style.setProperty('--vhs-burn-scalex', (1 + ease * 0.08).toFixed(3));
  }

  public getDeathVideoStatus(): {
    currentTime: number;
    readyState: number;
    ended: boolean;
    errored: boolean;
    paused: boolean;
  } {
    const vid = this.deathBlackoutVideo;
    return {
      currentTime: Number.isFinite(vid.currentTime) ? vid.currentTime : 0,
      readyState: vid.readyState,
      ended: this.deathVideoEnded || vid.ended,
      errored: this.deathVideoError || vid.error !== null,
      paused: vid.paused,
    };
  }

  public setDeathVideoPaused(paused: boolean): void {
    if (this.deathBlackout.hidden) return;
    const vid = this.deathBlackoutVideo;
    if (paused) {
      if (!vid.paused) vid.pause();
    } else if (vid.paused && !this.deathVideoEnded) {
      void vid.play().catch(() => {});
    }
  }

  public seekDeathBlackoutPreview(
    timeSec: number,
    message: string | null,
    opts: {
      enteringGlitch: boolean;
      trackingGlitch: boolean;
      burnProgress: number;
    },
  ): void {
    this.deathBlackout.hidden = false;
    this.deathVideoEnded = false;
    this.updateDeathBlackoutText(message, opts);
    const vid = this.deathBlackoutVideo;
    vid.muted = true;
    vid.pause();
    const applySeek = () => {
      try {
        vid.currentTime = Math.max(0, timeSec);
      } catch {
        // Ignore seek failure
      }
    };
    if (vid.readyState >= 1) {
      applySeek();
    } else {
      vid.addEventListener('loadedmetadata', applySeek, { once: true });
      if (this.deathVideoUrl) {
        vid.load();
      }
    }
  }

  public showDeathBlackout(message: string | null): void {
    this.deathBlackout.hidden = false;
    this.updateDeathBlackoutText(message, {
      enteringGlitch: Boolean(message),
      trackingGlitch: false,
      burnProgress: 0,
    });
  }

  public hideDeathBlackout(): void {
    const vid = this.deathBlackoutVideo;
    vid.pause();
    try {
      vid.currentTime = 0;
    } catch {
      // Ignore reset errors before metadata load
    }
    this.deathVideoEnded = false;
    this.deathBlackout.hidden = true;
    this.updateDeathBlackoutText(null, {
      enteringGlitch: false,
      trackingGlitch: false,
      burnProgress: 0,
    });
  }

  public flashHitmarker(): void {
    this.crosshair.classList.remove('is-hit');
    void this.crosshair.offsetWidth;
    this.crosshair.classList.add('is-hit');
    if (this.hitmarkerTimer !== null) {
      window.clearTimeout(this.hitmarkerTimer);
    }
    this.hitmarkerTimer = window.setTimeout(() => {
      this.crosshair.classList.remove('is-hit');
      this.hitmarkerTimer = null;
    }, 280);
  }

  public flashDamage(): void {
    this.dangerVignette.classList.add('is-damage-flash');
    if (this.damageFlashTimer !== null) {
      window.clearTimeout(this.damageFlashTimer);
    }
    this.damageFlashTimer = window.setTimeout(() => {
      this.dangerVignette.classList.remove('is-damage-flash');
      this.damageFlashTimer = null;
    }, 300);
  }

  public showToast(message: string, durationMs = 2400): void {
    this.toastEl.textContent = message;
    this.toastEl.hidden = false;
    this.toastEl.classList.add('is-visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
      this.toastEl.hidden = true;
      this.toastTimer = null;
    }, durationMs);
  }

  public showTeacherImpact(
    message = '자는데 조용히 해주시와요~',
    durationMs = 2400,
  ): void {
    this.teacherImpactEl.textContent = message;
    this.teacherImpactEl.hidden = false;
    this.teacherImpactEl.classList.remove('is-visible');
    void this.teacherImpactEl.offsetWidth;
    this.teacherImpactEl.classList.add('is-visible');
    if (this.teacherImpactTimer !== null) {
      window.clearTimeout(this.teacherImpactTimer);
    }
    this.teacherImpactTimer = window.setTimeout(() => {
      this.hideTeacherImpact();
    }, durationMs);
  }

  public hideTeacherImpact(): void {
    if (this.teacherImpactTimer !== null) {
      window.clearTimeout(this.teacherImpactTimer);
      this.teacherImpactTimer = null;
    }
    this.teacherImpactEl.classList.remove('is-visible');
    this.teacherImpactEl.hidden = true;
  }

  public update(snapshot: HudSnapshot): void {
    if (snapshot.day !== this.lastHudDay) {
      this.lastHudDay = snapshot.day;
      this.dayText.textContent = `DAY ${snapshot.day}`;
    }

    const totalSec = Math.max(0, Math.floor(snapshot.elapsedSec ?? 0));
    if (totalSec !== this.lastHudTimerSec) {
      this.lastHudTimerSec = totalSec;
      this.timerText.textContent = formatSecondsMMSS(totalSec);
    }

    const hpInt = Math.round(snapshot.hp);
    if (hpInt !== this.lastHudHp) {
      this.lastHudHp = hpInt;
      this.hearts.forEach((h, idx) => {
        h.classList.toggle('is-empty', idx >= hpInt);
      });
    }

    const isHiding = snapshot.hidingMode !== 'none';
    const trapsRem = snapshot.trapsRemaining;
    if (trapsRem !== this.lastHudTraps) {
      this.lastHudTraps = trapsRem;
      this.trapBadgeEl.textContent = String(trapsRem);
    }
    this.btnTrap.hidden = false;
    this.btnTrap.disabled = trapsRem <= 0 || isHiding;
    this.btnTrap.classList.toggle('is-hidden-slot', isHiding);

    const cdCeil = snapshot.needleCooldownSec > 0.1 ? Math.ceil(snapshot.needleCooldownSec) : 0;
    if (cdCeil !== this.lastHudNeedleCd) {
      this.lastHudNeedleCd = cdCeil;
      if (cdCeil > 0) {
        this.needleCdPill.hidden = false;
        this.needleCdValue.textContent = `${cdCeil}s`;
      } else {
        this.needleCdPill.hidden = true;
      }
    }

    if (snapshot.heldItem !== this.lastHeldItemId) {
      this.lastHeldItemId = snapshot.heldItem;
      if (snapshot.heldItem) {
        this.heldSlot.classList.remove('is-pickup-pop');
        void this.heldSlot.offsetWidth;
        this.heldSlot.classList.add('is-pickup-pop');
        if (this.pickupPopTimer !== null) {
          window.clearTimeout(this.pickupPopTimer);
        }
        this.pickupPopTimer = window.setTimeout(() => {
          this.heldSlot.classList.remove('is-pickup-pop');
          this.pickupPopTimer = null;
        }, 280);
      }
    }

    const heldText = snapshot.heldItemLabel ?? '빈 손';
    const accentHex = snapshot.itemAccentHex ?? '';
    if (heldText !== this.lastHudHeldLabel || accentHex !== this.lastHudAccent) {
      this.lastHudHeldLabel = heldText;
      this.lastHudAccent = accentHex;
      this.heldLabel.textContent = heldText;
      this.heldSlot.classList.toggle('is-holding', snapshot.hasHeldItem);
      if (snapshot.hasHeldItem && snapshot.itemAccentHex) {
        this.heldDot.style.background = snapshot.itemAccentHex;
        this.heldDot.hidden = false;
      } else {
        this.heldDot.hidden = !snapshot.hasHeldItem;
      }
    }

    const staminaPct = Math.max(0, Math.min(100, snapshot.stamina));
    this.staminaFill.style.transform = `scaleX(${(staminaPct / 100).toFixed(3)})`;
    this.staminaFill.classList.toggle('is-exhausted', snapshot.exhausted);

    this.btnSprint.hidden = false;
    this.btnSprint.disabled = isHiding;
    this.btnSprint.classList.toggle('is-hidden-slot', isHiding);
    this.btnSprint.classList.toggle('is-active', snapshot.sprintSelected);
    this.btnSprint.classList.toggle('is-exhausted', snapshot.exhausted);

    this.crosshair.classList.toggle(
      'is-needle',
      snapshot.heldItem === 'needle',
    );
    this.crosshair.classList.toggle(
      'is-needle-ready',
      snapshot.canFireNeedle,
    );

    if (snapshot.throwCharge > 0.01) {
      this.throwBar.hidden = false;
      this.throwFill.style.transform = `scaleX(${Math.min(1, snapshot.throwCharge).toFixed(3)})`;
    } else {
      this.throwBar.hidden = true;
    }

    const batPct = Math.max(
      0,
      Math.min(100, Math.ceil(snapshot.flashlightBattery)),
    );
    if (batPct !== this.lastHudBattery) {
      this.lastHudBattery = batPct;
      this.batteryPct.textContent = `${batPct}%`;
      this.batteryPill.classList.toggle('is-low', batPct > 0 && batPct <= 25);
      this.batteryPill.classList.toggle('is-critical', batPct > 0 && batPct <= 10);
      this.batteryPill.classList.toggle('is-empty', batPct <= 0);
      this.btnFlashlight.classList.toggle('is-empty', batPct <= 0);
    }
    this.batteryPill.hidden = false;
    this.batteryPill.classList.toggle('is-on', snapshot.flashlightOn);
    this.joystickZone.hidden = isHiding;
    this.actionRowBase.hidden = false;
    this.btnFlashlight.hidden = false;
    this.btnFlashlight.classList.toggle('is-on', snapshot.flashlightOn);
    this.btnFlashlight.setAttribute(
      'aria-pressed',
      snapshot.flashlightOn ? 'true' : 'false',
    );

    if (isHiding) {
      this.btnInteract.hidden = true;
      const showExit = canShowHideExitButton(
        snapshot.hideExitReady ?? true,
        this.interactPointerHeld,
      );
      this.btnHideExit.hidden = !showExit;
      if (showExit && !this.lastHudExitIconVisible) {
        this.lastHudExitIconVisible = true;
        const exitSpec = getInteractIconSpec('hide_exit');
        this.hideExitIcon.innerHTML = exitSpec.svg;
        this.btnHideExit.dataset.tone = exitSpec.tone;
      }
    } else {
      this.btnHideExit.hidden = true;
      const showInteract = canShowInteractButton(
        Boolean(snapshot.interactLabel),
        this.btnInteract.hidden,
        this.interactPointerHeld,
      );
      if (showInteract && snapshot.interactLabel) {
        this.btnInteract.hidden = false;
        const iconKey = snapshot.interactIcon ?? 'default';
        if (snapshot.interactLabel !== this.lastHudInteractText) {
          this.lastHudInteractText = snapshot.interactLabel;
          this.btnInteract.setAttribute('aria-label', snapshot.interactLabel);
        }
        if (iconKey !== this.lastHudInteractIcon) {
          this.lastHudInteractIcon = iconKey;
          const spec = getInteractIconSpec(iconKey);
          this.interactIcon.innerHTML = spec.svg;
          this.btnInteract.dataset.tone = spec.tone;
        }
      } else {
        this.btnInteract.hidden = true;
      }
    }

    const showUseItem = snapshot.canFireNeedle && !isHiding;
    const showDrop = snapshot.hasHeldItem && !isHiding;
    this.btnUseItem.hidden = !showUseItem;
    this.btnDrop.hidden = !showDrop;
    this.actionRowItem.hidden = !showUseItem && !showDrop;

    this.dangerVignette.style.setProperty(
      '--danger-alpha',
      snapshot.grannyDanger.toFixed(3),
    );
    this.dangerVignette.classList.toggle(
      'is-critical',
      snapshot.grannyDanger >= 0.65,
    );

    this.bloodOverlay.hidden = !snapshot.inBloodyBathroom;
  }
}
