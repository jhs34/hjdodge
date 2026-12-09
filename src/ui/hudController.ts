import type { HudSnapshot } from '../types/game';

export interface HudCallbacks {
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
}

const HEART_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>';

export class HudController {
  public readonly canvasHost = document.getElementById(
    'canvas-host',
  ) as HTMLElement;
  public readonly hudRoot = document.getElementById('hud') as HTMLElement;
  public readonly joystickZone = document.getElementById(
    'joystick-zone',
  ) as HTMLElement;
  public readonly joystickKnob = document.getElementById(
    'joystick-knob',
  ) as HTMLElement;
  public readonly titleScreen = document.getElementById(
    'title-screen',
  ) as HTMLElement;
  public readonly dayCurtain = document.getElementById(
    'day-curtain',
  ) as HTMLElement;

  private readonly gameoverScreen = document.getElementById(
    'gameover-screen',
  ) as HTMLElement;
  private readonly gameoverReason = document.getElementById(
    'gameover-reason',
  ) as HTMLElement;
  private readonly endingScreen = document.getElementById(
    'ending-screen',
  ) as HTMLElement;
  private readonly endingEyebrow = document.getElementById(
    'ending-eyebrow',
  ) as HTMLElement;
  private readonly endingTitle = document.getElementById(
    'ending-title',
  ) as HTMLElement;
  private readonly endingImg = document.getElementById(
    'ending-img',
  ) as HTMLImageElement;
  private readonly endingDesc = document.getElementById(
    'ending-desc',
  ) as HTMLElement;
  private readonly cutsceneCaption = document.getElementById(
    'cutscene-caption',
  ) as HTMLElement;

  private readonly dayCurtainLabel = document.getElementById(
    'day-curtain-label',
  ) as HTMLElement;
  private readonly dayCurtainSub = document.getElementById(
    'day-curtain-sub',
  ) as HTMLElement;

  private readonly dayBadge = document.getElementById(
    'day-badge',
  ) as HTMLElement;
  private readonly hpBar = document.getElementById('hp-bar') as HTMLElement;
  private readonly staminaFill = document.getElementById(
    'stamina-fill',
  ) as HTMLElement;
  private readonly noiseIndicator = document.getElementById(
    'noise-indicator',
  ) as HTMLElement;
  private readonly heatPill = document.getElementById(
    'heat-pill',
  ) as HTMLElement;
  private readonly grannyStatusPill = document.getElementById(
    'granny-status-pill',
  ) as HTMLElement;

  private readonly heldItemName = document.getElementById(
    'held-item-name',
  ) as HTMLElement;
  private readonly btnUseItem = document.getElementById(
    'btn-use-item',
  ) as HTMLButtonElement;
  private readonly needleLabel = document.getElementById(
    'needle-label',
  ) as HTMLElement;
  private readonly btnDrop = document.getElementById(
    'btn-drop',
  ) as HTMLButtonElement;
  private readonly dropChargeBar = document.getElementById(
    'drop-charge-bar',
  ) as HTMLElement;
  private readonly dropLabel = document.getElementById(
    'drop-label',
  ) as HTMLElement;

  private readonly crosshair = document.getElementById(
    'crosshair',
  ) as HTMLElement;
  private readonly interactPrompt = document.getElementById(
    'interact-prompt',
  ) as HTMLElement;
  private readonly toastBanner = document.getElementById(
    'toast-banner',
  ) as HTMLElement;

  private readonly btnSprint = document.getElementById(
    'btn-sprint',
  ) as HTMLButtonElement;
  private readonly sprintLabel = document.getElementById(
    'sprint-label',
  ) as HTMLElement;
  private readonly btnTrap = document.getElementById(
    'btn-trap',
  ) as HTMLButtonElement;
  private readonly trapLabel = document.getElementById(
    'trap-label',
  ) as HTMLElement;
  private readonly btnInteract = document.getElementById(
    'btn-interact',
  ) as HTMLButtonElement;
  private readonly interactLabel = document.getElementById(
    'interact-label',
  ) as HTMLElement;

  private readonly analogOverlay = document.getElementById(
    'analog-overlay',
  ) as HTMLElement;
  private readonly dangerVignette = document.getElementById(
    'danger-vignette',
  ) as HTMLElement;
  private readonly damageFlash = document.getElementById(
    'damage-flash',
  ) as HTMLElement;
  private readonly hideOverlay = document.getElementById(
    'hide-overlay',
  ) as HTMLElement;
  private readonly jumpscareOverlay = document.getElementById(
    'jumpscare-overlay',
  ) as HTMLElement;
  private readonly jumpscareImg = document.getElementById(
    'jumpscare-img',
  ) as HTMLImageElement;

  private readonly controlsDialog = document.getElementById(
    'controls-dialog',
  ) as HTMLDialogElement;
  private readonly noteDialog = document.getElementById(
    'note-dialog',
  ) as HTMLDialogElement;

  private readonly iosFullscreenHint = document.getElementById(
    'ios-fullscreen-hint',
  ) as HTMLElement | null;

  private readonly callbacks: HudCallbacks;
  private heartElements: HTMLSpanElement[] = [];
  private toastTimer: number | null = null;
  private flashTimer: number | null = null;
  private dropPointerId: number | null = null;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.initHpHearts(3);
    this.bindAntiZoomGuards();
    this.bindEvents();
  }

  private bindAntiZoomGuards(): void {
    const prevent = (e: Event) => {
      e.preventDefault();
    };
    document.addEventListener('gesturestart', prevent, { passive: false });
    document.addEventListener('gesturechange', prevent, { passive: false });
    document.addEventListener('gestureend', prevent, { passive: false });
    document.addEventListener('dblclick', prevent, { passive: false });

    let lastTouchEnd = 0;
    document.addEventListener(
      'touchend',
      (e) => {
        const now = Date.now();
        if (
          now - lastTouchEnd <= 320 &&
          !(e.target instanceof HTMLInputElement)
        ) {
          e.preventDefault();
        }
        lastTouchEnd = now;
      },
      { passive: false },
    );
  }

  private initHpHearts(count: number): void {
    this.hpBar.innerHTML = '';
    this.heartElements = [];
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'hp-heart';
      span.innerHTML = HEART_SVG;
      this.hpBar.appendChild(span);
      this.heartElements.push(span);
    }
  }

  private requestFullscreenLandscape(): void {
    const isMobileOrTouch =
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      Math.min(window.innerWidth, window.innerHeight) <= 540;
    if (!isMobileOrTouch) return;

    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      const req =
        docEl.requestFullscreen?.() ?? docEl.webkitRequestFullscreen?.();
      if (req && typeof (req as Promise<void>).catch === 'function') {
        void (req as Promise<void>).catch(() => {});
      }
    } catch {
      // Ignore restricted browsers (e.g., iOS Safari non-PWA)
    }

    try {
      window.scrollTo(0, 1);
    } catch {
      // Ignore
    }

    try {
      const orientation = screen.orientation as unknown as {
        lock?: (mode: string) => Promise<void>;
      };
      const lockPromise = orientation?.lock?.('landscape');
      if (lockPromise && typeof lockPromise.catch === 'function') {
        void lockPromise.catch(() => {});
      }
    } catch {
      // Ignore iOS Safari / desktop
    }
  }

  private bindActionButton(
    btn: HTMLButtonElement,
    handler: () => void,
  ): void {
    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      handler();
    });

    // Keyboard activation (Enter / Space) fallback
    btn.addEventListener('click', (e) => {
      if (btn.disabled || e.detail !== 0) return;
      e.preventDefault();
      handler();
    });
  }

  private bindEvents(): void {
    const btnStart = document.getElementById('btn-start');
    btnStart?.addEventListener('click', () => {
      this.requestFullscreenLandscape();
      this.callbacks.onStartGame();
    });

    const btnRestart = document.getElementById('btn-restart');
    btnRestart?.addEventListener('click', () => {
      this.requestFullscreenLandscape();
      this.callbacks.onRestartGame();
    });

    const btnEndingRestart = document.getElementById('btn-ending-restart');
    btnEndingRestart?.addEventListener('click', () => {
      this.requestFullscreenLandscape();
      this.callbacks.onRestartGame();
    });

    const btnControlsOpen = document.getElementById('btn-controls-open');
    btnControlsOpen?.addEventListener('click', () => {
      this.openDialog(this.controlsDialog);
    });

    const btnMenu = document.getElementById('btn-menu');
    btnMenu?.addEventListener('click', () => {
      this.callbacks.onMenuOpen();
      this.openDialog(this.controlsDialog);
    });

    this.bindActionButton(this.btnInteract, () =>
      this.callbacks.onInteractClick(),
    );
    this.bindActionButton(this.btnSprint, () =>
      this.callbacks.onSprintToggleClick(),
    );
    this.bindActionButton(this.btnTrap, () => this.callbacks.onTrapClick());
    this.bindActionButton(this.btnUseItem, () =>
      this.callbacks.onUseItemClick(),
    );

    // Integrated hold-to-throw / tap-to-drop button
    this.btnDrop.addEventListener('pointerdown', (e) => {
      if (this.btnDrop.hidden || this.btnDrop.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      this.dropPointerId = e.pointerId;
      try {
        this.btnDrop.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      this.callbacks.onDropHoldStart();
    });

    const releaseDrop = (e: PointerEvent) => {
      if (e.pointerId !== this.dropPointerId) return;
      this.dropPointerId = null;
      this.callbacks.onDropHoldEnd();
    };
    this.btnDrop.addEventListener('pointerup', releaseDrop);
    this.btnDrop.addEventListener('pointercancel', releaseDrop);
    this.btnDrop.addEventListener('click', (e) => {
      if (e.detail !== 0 || this.btnDrop.hidden) return;
      this.callbacks.onDropHoldStart();
      this.callbacks.onDropHoldEnd();
    });

    for (const dlg of [this.controlsDialog, this.noteDialog]) {
      dlg.addEventListener('close', () => {
        dlg.returnValue = '';
        this.callbacks.onDialogClose();
      });
    }
  }

  private openDialog(dialog: HTMLDialogElement): void {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  public isModalOpen(): boolean {
    return document.querySelector('dialog[open]') !== null;
  }

  public openDeskNote(): void {
    this.openDialog(this.noteDialog);
  }

  public showTitle(): void {
    this.titleScreen.hidden = false;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.dayCurtain.hidden = true;
    this.hudRoot.hidden = true;
    this.analogOverlay.classList.remove('active');
    this.dangerVignette.style.opacity = '0';
    this.hideOverlay.dataset.mode = 'none';
    this.jumpscareOverlay.hidden = true;
    if (this.iosFullscreenHint) {
      const isIos =
        /iP(ad|hone|od)/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        (navigator as unknown as { standalone?: boolean }).standalone === true;
      this.iosFullscreenHint.hidden = !(isIos && !isStandalone);
    }
  }

  public showDayIntro(day: number, subtitle: string): void {
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.hudRoot.hidden = false;
    this.dayCurtainLabel.textContent = `DAY ${day}`;
    this.dayCurtainSub.textContent = subtitle;
    this.dayCurtain.classList.remove('fading');
    this.dayCurtain.hidden = false;
  }

  public hideDayIntro(): void {
    this.dayCurtain.classList.add('fading');
    window.setTimeout(() => {
      this.dayCurtain.hidden = true;
    }, 350);
  }

  public showGameOver(reason: string): void {
    this.hudRoot.hidden = true;
    this.dayCurtain.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.gameoverReason.textContent = reason;
    this.gameoverScreen.hidden = false;
  }

  public startCutsceneUi(caption: string): void {
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.dayCurtain.hidden = true;
    this.hudRoot.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.dangerVignette.style.opacity = '0';
    this.analogOverlay.classList.remove('active');
    this.hideOverlay.dataset.mode = 'none';
    this.cutsceneCaption.textContent = caption;
    this.cutsceneCaption.hidden = false;
  }

  public setCutsceneCaption(caption: string): void {
    this.cutsceneCaption.textContent = caption;
  }

  public showEnding(
    endingNumber: 1 | 2,
    title: string,
    desc: string,
    imageUrl: string,
  ): void {
    this.cutsceneCaption.hidden = true;
    this.hudRoot.hidden = true;
    this.endingEyebrow.textContent = `ENDING ${endingNumber}`;
    this.endingTitle.textContent = title;
    this.endingDesc.textContent = desc;
    this.endingImg.src = imageUrl;
    this.endingScreen.hidden = false;
  }

  public setJumpscareImageSrc(url: string): void {
    this.jumpscareImg.src = url;
  }

  public showJumpscare(visible: boolean): void {
    this.jumpscareOverlay.hidden = !visible;
  }

  public flashDamage(): void {
    this.damageFlash.classList.add('active');
    if (this.flashTimer !== null) {
      window.clearTimeout(this.flashTimer);
    }
    this.flashTimer = window.setTimeout(() => {
      this.damageFlash.classList.remove('active');
    }, 240);
  }

  public showToast(message: string, durationMs = 2600): void {
    this.toastBanner.textContent = message;
    this.toastBanner.hidden = false;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.hidden = true;
    }, durationMs);
  }

  public update(snap: HudSnapshot): void {
    this.dayBadge.textContent = `DAY ${snap.day}`;

    if (this.heartElements.length !== snap.maxHp) {
      this.initHpHearts(snap.maxHp);
    }
    for (let i = 0; i < this.heartElements.length; i++) {
      this.heartElements[i].classList.toggle('lost', i >= snap.hp);
    }
    this.hpBar.setAttribute(
      'aria-label',
      `체력 ${snap.maxHp}칸 중 ${snap.hp}칸`,
    );

    this.staminaFill.style.width = `${Math.round(snap.stamina)}%`;
    this.staminaFill.classList.toggle('exhausted', snap.exhausted);
    this.noiseIndicator.dataset.level = snap.noiseLevel;

    if (snap.heatTimerSec > 0) {
      this.heatPill.hidden = false;
      this.heatPill.textContent = `69°C · ${Math.ceil(snap.heatTimerSec)}초`;
    } else {
      this.heatPill.hidden = true;
    }

    if (snap.grannyStunSec > 0) {
      this.grannyStatusPill.hidden = false;
      this.grannyStatusPill.classList.remove('is-trapped');
      this.grannyStatusPill.textContent = `기절 ${Math.ceil(snap.grannyStunSec)}초`;
    } else if (snap.grannyTrapSec > 0) {
      this.grannyStatusPill.hidden = false;
      this.grannyStatusPill.classList.add('is-trapped');
      this.grannyStatusPill.textContent = `덫 ${Math.ceil(snap.grannyTrapSec)}초`;
    } else {
      this.grannyStatusPill.hidden = true;
    }

    this.heldItemName.textContent = snap.heldItemLabel ?? '빈 손';

    // Integrated drop/throw button with hold charge bar
    this.btnDrop.hidden = !snap.hasHeldItem || snap.hidingMode !== 'none';
    const chargePct = Math.max(
      0,
      Math.min(100, Math.round(snap.throwCharge * 100)),
    );
    this.dropChargeBar.style.width = `${chargePct}%`;
    this.dropLabel.textContent =
      snap.throwCharge > 0.05 ? `던지기 ${chargePct}%` : '놓기/던지기';

    // Needle fire button OR 90s reuse cooldown indicator
    if (snap.heldItem === 'needle' && snap.hidingMode === 'none') {
      this.btnUseItem.hidden = false;
      if (snap.needleCooldownSec > 0) {
        const secsTotal = Math.ceil(snap.needleCooldownSec);
        const mins = Math.floor(secsTotal / 60);
        const secs = String(secsTotal % 60).padStart(2, '0');
        this.needleLabel.textContent = `바늘 ${mins}:${secs}`;
        this.btnUseItem.disabled = true;
        this.btnUseItem.classList.add('is-cooldown');
      } else {
        this.needleLabel.textContent = '바늘 쏘기';
        this.btnUseItem.disabled = !snap.canFireNeedle;
        this.btnUseItem.classList.remove('is-cooldown');
      }
    } else {
      this.btnUseItem.hidden = true;
    }

    this.analogOverlay.classList.toggle('active', snap.inBloodyBathroom);
    this.dangerVignette.style.opacity = String(snap.grannyDanger);

    // No fake CSS overlay bars for lockers — only subtle shadow for under-bed peek
    this.hideOverlay.dataset.mode = snap.hidingMode === 'bed' ? 'bed' : 'none';
    this.joystickZone.classList.toggle(
      'is-hiding-mode',
      snap.hidingMode !== 'none',
    );

    this.btnSprint.setAttribute('aria-pressed', String(snap.sprintSelected));
    this.sprintLabel.textContent = snap.exhausted ? '탈진' : '달리기';

    this.trapLabel.textContent = `덫 ${snap.trapsRemaining}/${snap.maxTraps}`;
    this.btnTrap.disabled =
      snap.trapsRemaining <= 0 || snap.hidingMode !== 'none';

    if (snap.hidingMode !== 'none') {
      this.btnInteract.disabled = false;
      this.btnInteract.classList.add('is-hiding');
      this.interactLabel.textContent = '나가기';
      this.crosshair.classList.remove('active');
      this.interactPrompt.hidden = true;
    } else if (snap.interactLabel) {
      this.btnInteract.disabled = false;
      this.btnInteract.classList.remove('is-hiding');
      this.interactLabel.textContent = snap.interactLabel;
      this.crosshair.classList.add('active');
      this.interactPrompt.textContent = snap.interactLabel;
      this.interactPrompt.hidden = false;
    } else {
      this.btnInteract.disabled = true;
      this.btnInteract.classList.remove('is-hiding');
      this.interactLabel.textContent = '상호작용';
      this.crosshair.classList.remove('active');
      this.interactPrompt.hidden = true;
    }
  }
}
