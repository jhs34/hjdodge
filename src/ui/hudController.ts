import type { HudSnapshot } from '../types/game';

export interface HudCallbacks {
  onStartGame: () => void;
  onRestartGame: () => void;
  onInteractClick: () => void;
  onSprintToggleClick: () => void;
  onTrapClick: () => void;
  onDropClick: () => void;
  onUseItemClick: () => void;
  onMenuOpen: () => void;
  onDialogClose: () => void;
}

const HEART_SVG = `
<svg class="hp-heart" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
</svg>
`;

export class HudController {
  public readonly titleScreen = document.getElementById('title-screen') as HTMLElement;
  public readonly gameoverScreen = document.getElementById('gameover-screen') as HTMLElement;
  public readonly gameoverReason = document.getElementById('gameover-reason') as HTMLElement;
  public readonly endingScreen = document.getElementById('ending-screen') as HTMLElement;
  public readonly endingEyebrow = document.getElementById('ending-eyebrow') as HTMLElement;
  public readonly endingTitle = document.getElementById('ending-title') as HTMLElement;
  public readonly endingImg = document.getElementById('ending-img') as HTMLImageElement;
  public readonly endingDesc = document.getElementById('ending-desc') as HTMLElement;
  public readonly cutsceneCaption = document.getElementById('cutscene-caption') as HTMLElement;
  public readonly dayCurtain = document.getElementById('day-curtain') as HTMLElement;
  public readonly dayCurtainLabel = document.getElementById('day-curtain-label') as HTMLElement;
  public readonly dayCurtainSub = document.getElementById('day-curtain-sub') as HTMLElement;
  public readonly hudRoot = document.getElementById('hud') as HTMLElement;
  public readonly hideOverlay = document.getElementById('hide-overlay') as HTMLElement;
  public readonly analogOverlay = document.getElementById('analog-overlay') as HTMLElement;
  public readonly dangerVignette = document.getElementById('danger-vignette') as HTMLElement;
  public readonly damageFlash = document.getElementById('damage-flash') as HTMLElement;
  public readonly jumpscareOverlay = document.getElementById('jumpscare-overlay') as HTMLElement;
  public readonly jumpscareImg = document.getElementById('jumpscare-img') as HTMLImageElement;

  public readonly joystickZone = document.getElementById('joystick-zone') as HTMLElement;
  public readonly joystickKnob = document.getElementById('joystick-knob') as HTMLElement;
  public readonly canvasHost = document.getElementById('canvas-host') as HTMLElement;

  private readonly dayBadge = document.getElementById('day-badge') as HTMLElement;
  private readonly floorBadge = document.getElementById('floor-badge') as HTMLElement;
  private readonly heatPill = document.getElementById('heat-pill') as HTMLElement;
  private readonly grannyStatusPill = document.getElementById('granny-status-pill') as HTMLElement;
  private readonly hpBar = document.getElementById('hp-bar') as HTMLElement;
  private readonly staminaFill = document.getElementById('stamina-fill') as HTMLElement;
  private readonly noiseIndicator = document.getElementById('noise-indicator') as HTMLElement;
  private readonly heldName = document.getElementById('held-item-name') as HTMLElement;
  private readonly btnDrop = document.getElementById('btn-drop') as HTMLButtonElement;

  private readonly crosshair = document.getElementById('crosshair') as HTMLElement;
  private readonly interactPrompt = document.getElementById('interact-prompt') as HTMLElement;
  private readonly toastBanner = document.getElementById('toast-banner') as HTMLElement;

  private readonly btnInteract = document.getElementById('btn-interact') as HTMLButtonElement;
  private readonly interactLabel = document.getElementById('interact-label') as HTMLElement;
  private readonly btnSprint = document.getElementById('btn-sprint') as HTMLButtonElement;
  private readonly sprintLabel = document.getElementById('sprint-label') as HTMLElement;
  private readonly btnTrap = document.getElementById('btn-trap') as HTMLButtonElement;
  private readonly trapLabel = document.getElementById('trap-label') as HTMLElement;
  private readonly btnUseItem = document.getElementById('btn-use-item') as HTMLButtonElement;

  private readonly controlsDialog = document.getElementById('controls-dialog') as HTMLDialogElement;
  private readonly noteDialog = document.getElementById('note-dialog') as HTMLDialogElement;
  private readonly thermostatDialog = document.getElementById('thermostat-dialog') as HTMLDialogElement;

  private toastTimer: number | null = null;
  private damageTimer: number | null = null;
  private heartElements: HTMLElement[] = [];

  constructor(callbacks: HudCallbacks) {
    this.buildHpHearts(5);

    const btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    const btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
    const btnEndingRestart = document.getElementById('btn-ending-restart') as HTMLButtonElement;
    const btnControlsOpen = document.getElementById('btn-controls-open') as HTMLButtonElement;
    const btnMenu = document.getElementById('btn-menu') as HTMLButtonElement;

    btnStart.addEventListener('click', () => callbacks.onStartGame());
    btnRestart.addEventListener('click', () => callbacks.onRestartGame());
    btnEndingRestart.addEventListener('click', () => callbacks.onRestartGame());

    btnControlsOpen.addEventListener('click', () => {
      callbacks.onMenuOpen();
      this.controlsDialog.showModal();
    });

    btnMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      callbacks.onMenuOpen();
      this.controlsDialog.showModal();
    });

    this.btnInteract.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onInteractClick();
    });

    this.btnSprint.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onSprintToggleClick();
    });

    this.btnTrap.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onTrapClick();
    });

    this.btnDrop.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onDropClick();
    });

    this.btnUseItem.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onUseItemClick();
    });

    const handleClose = (dialog: HTMLDialogElement) => {
      dialog.returnValue = '';
      callbacks.onDialogClose();
    };

    this.controlsDialog.addEventListener('close', () =>
      handleClose(this.controlsDialog),
    );
    this.noteDialog.addEventListener('close', () =>
      handleClose(this.noteDialog),
    );
  }

  private buildHpHearts(maxHp: number): void {
    this.hpBar.innerHTML = '';
    this.heartElements = [];
    for (let i = 0; i < maxHp; i++) {
      const span = document.createElement('span');
      span.innerHTML = HEART_SVG.trim();
      const svg = span.firstElementChild as HTMLElement;
      this.hpBar.appendChild(svg);
      this.heartElements.push(svg);
    }
  }

  public setJumpscareImageSrc(src: string): void {
    this.jumpscareImg.src = src;
  }

  public showJumpscare(visible: boolean): void {
    this.jumpscareOverlay.hidden = !visible;
  }

  public showTitle(): void {
    this.titleScreen.hidden = false;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = true;
    this.dayCurtain.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.cutsceneCaption.hidden = true;
  }

  public showGameOver(reason: string): void {
    this.titleScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = true;
    this.dayCurtain.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.analogOverlay.classList.remove('active');
    this.dangerVignette.style.opacity = '0';
    this.hideOverlay.dataset.mode = 'none';
    this.gameoverReason.textContent = reason;
    this.gameoverScreen.hidden = false;
  }

  public startCutsceneUi(initialCaption: string): void {
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = true;
    this.dayCurtain.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.analogOverlay.classList.remove('active');
    this.dangerVignette.style.opacity = '0';
    this.hideOverlay.dataset.mode = 'none';
    this.cutsceneCaption.textContent = initialCaption;
    this.cutsceneCaption.hidden = false;
  }

  public setCutsceneCaption(text: string): void {
    this.cutsceneCaption.textContent = text;
    this.cutsceneCaption.hidden = false;
  }

  public showEnding(
    endingNum: 1 | 2,
    title: string,
    description: string,
    imgSrc: string,
  ): void {
    this.hudRoot.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.endingEyebrow.textContent =
      endingNum === 1 ? 'ENDING 1 · 차량 탈출' : 'ENDING 2 · 씽크대 엔딩';
    this.endingTitle.textContent = title;
    this.endingDesc.textContent = description;
    this.endingImg.src = imgSrc;
    this.endingScreen.hidden = false;
  }

  public showDayIntro(day: number, subtitle: string): void {
    this.titleScreen.hidden = true;
    this.gameoverScreen.hidden = true;
    this.endingScreen.hidden = true;
    this.hudRoot.hidden = true;
    this.jumpscareOverlay.hidden = true;
    this.cutsceneCaption.hidden = true;
    this.dangerVignette.style.opacity = '0';
    this.dayCurtain.classList.remove('fading');
    this.dayCurtain.hidden = false;
    this.dayCurtainLabel.textContent = `DAY ${day}`;
    this.dayCurtainSub.textContent = subtitle;
  }

  public hideDayIntro(): void {
    this.dayCurtain.classList.add('fading');
    this.hudRoot.hidden = false;
    window.setTimeout(() => {
      this.dayCurtain.hidden = true;
    }, 550);
  }

  public openDeskNote(): void {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.noteDialog.showModal();
  }

  public isModalOpen(): boolean {
    return (
      this.controlsDialog.open ||
      this.noteDialog.open ||
      this.thermostatDialog.open
    );
  }

  public flashDamage(): void {
    this.damageFlash.classList.add('active');
    if (this.damageTimer !== null) {
      window.clearTimeout(this.damageTimer);
    }
    this.damageTimer = window.setTimeout(() => {
      this.damageFlash.classList.remove('active');
      this.damageTimer = null;
    }, 240);
  }

  public showToast(message: string, durationMs = 3800): void {
    this.toastBanner.textContent = message;
    this.toastBanner.hidden = false;

    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.hidden = true;
      this.toastTimer = null;
    }, durationMs);
  }

  public update(snapshot: HudSnapshot): void {
    this.dayBadge.textContent = `DAY ${snapshot.day}`;
    this.floorBadge.textContent = snapshot.floorLabel;

    if (snapshot.heatTimerSec > 0) {
      this.heatPill.hidden = false;
      this.heatPill.textContent = `전기장판 69°C · ${Math.ceil(snapshot.heatTimerSec)}초`;
    } else {
      this.heatPill.hidden = true;
    }

    if (snapshot.grannyStunSec > 0) {
      this.grannyStatusPill.hidden = false;
      this.grannyStatusPill.classList.remove('is-trapped');
      this.grannyStatusPill.textContent = `할머니 기절 · ${Math.ceil(snapshot.grannyStunSec)}초`;
    } else if (snapshot.grannyTrapSec > 0) {
      this.grannyStatusPill.hidden = false;
      this.grannyStatusPill.classList.add('is-trapped');
      this.grannyStatusPill.textContent = `할머니 덫 속박 · ${Math.ceil(snapshot.grannyTrapSec)}초`;
    } else {
      this.grannyStatusPill.hidden = true;
    }

    this.analogOverlay.classList.toggle('active', snapshot.inBloodyBathroom);
    this.dangerVignette.style.opacity = String(
      Math.max(0, Math.min(0.85, snapshot.grannyDanger)),
    );

    this.hpBar.setAttribute(
      'aria-label',
      `체력 ${snapshot.maxHp}칸 중 ${snapshot.hp}칸`,
    );
    this.heartElements.forEach((el, idx) => {
      el.classList.toggle('lost', idx >= snapshot.hp);
    });

    this.staminaFill.style.width = `${Math.round(snapshot.stamina)}%`;
    this.staminaFill.classList.toggle('exhausted', snapshot.exhausted);

    this.noiseIndicator.dataset.level = snapshot.noiseLevel;
    this.noiseIndicator.setAttribute(
      'aria-label',
      snapshot.noiseLevel === 'loud' ? '소음 상태: 큼' : '소음 상태: 조용함',
    );

    this.heldName.textContent = snapshot.heldItemLabel ?? '빈 손';
    this.btnDrop.hidden = snapshot.heldItem === null;
    this.btnUseItem.hidden = !snapshot.canFireNeedle;

    this.hideOverlay.dataset.mode = snapshot.hidingMode;

    this.btnSprint.setAttribute('aria-pressed', String(snapshot.sprintSelected));
    this.sprintLabel.textContent = snapshot.sprintSelected ? '빠르게' : '적당히';

    this.trapLabel.textContent = `덫 ${snapshot.trapsRemaining}/${snapshot.maxTraps}`;
    this.btnTrap.disabled =
      snapshot.trapsRemaining <= 0 || snapshot.hidingMode !== 'none';

    if (snapshot.hidingMode !== 'none') {
      this.btnInteract.disabled = false;
      this.btnInteract.classList.add('is-hiding');
      this.interactLabel.textContent = '나오기';
      this.crosshair.classList.remove('active');
      this.interactPrompt.hidden = false;
      this.interactPrompt.textContent = '숨는 중 — [나오기]로 밖으로 나갑니다';
    } else if (snapshot.interactLabel) {
      this.btnInteract.disabled = false;
      this.btnInteract.classList.remove('is-hiding');
      if (snapshot.interactLabel.includes('숨기')) {
        this.interactLabel.textContent = '숨기';
      } else if (snapshot.interactLabel.includes('문')) {
        this.interactLabel.textContent = snapshot.interactLabel.includes('닫기')
          ? '문 닫기'
          : '문 열기';
      } else if (snapshot.interactLabel.includes('줍기')) {
        this.interactLabel.textContent = '줍기';
      } else {
        this.interactLabel.textContent = '확인';
      }
      this.crosshair.classList.add('active');
      this.interactPrompt.hidden = false;
      this.interactPrompt.textContent = snapshot.interactLabel;
    } else {
      this.btnInteract.disabled = true;
      this.btnInteract.classList.remove('is-hiding');
      this.interactLabel.textContent = '상호작용';
      this.crosshair.classList.remove('active');
      this.interactPrompt.hidden = true;
    }
  }
}
