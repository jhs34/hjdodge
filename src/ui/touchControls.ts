import type { MovementInput } from '../entities/playerController';

export interface TouchControlCallbacks {
  onLookDelta: (deltaYaw: number, deltaPitch: number) => void;
  onInteract: () => void;
  onTrap: () => void;
  onDropHoldStart: () => void;
  onDropHoldEnd: () => void;
  onQuickThrow: () => void;
  onUseItem: () => void;
  onUserGesture: () => void;
}

export class InputController {
  private readonly joystickZone: HTMLElement;
  private readonly joystickBase: HTMLElement | null;
  private readonly joystickKnob: HTMLElement;
  private readonly canvasHost: HTMLElement;
  private readonly callbacks: TouchControlCallbacks;

  private joyPointerId: number | null = null;
  private joyOriginX = 0;
  private joyOriginY = 0;
  private joyVecX = 0;
  private joyVecY = 0;

  private lookPointerId: number | null = null;
  private lastLookX = 0;
  private lastLookY = 0;

  private keys = new Set<string>();
  private touchSprintToggle = false;
  private enabled = false;

  constructor(
    joystickZone: HTMLElement,
    joystickKnob: HTMLElement,
    canvasHost: HTMLElement,
    callbacks: TouchControlCallbacks,
  ) {
    this.joystickZone = joystickZone;
    this.joystickBase = joystickZone.querySelector('#joystick-base');
    this.joystickKnob = joystickKnob;
    this.canvasHost = canvasHost;
    this.callbacks = callbacks;

    this.bindJoystick();
    this.bindLookSurface();
    this.bindKeyboard();
  }

  public setEnabled(active: boolean): void {
    this.enabled = active;
    if (active) {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    } else {
      this.resetJoystick();
      this.lookPointerId = null;
      this.keys.clear();
      if (document.pointerLockElement === this.canvasHost) {
        document.exitPointerLock();
      }
    }
  }

  public isTouchSprintToggled(): boolean {
    return this.touchSprintToggle;
  }

  public isFastWalkWanted(): boolean {
    return (
      this.touchSprintToggle ||
      this.keys.has('ShiftLeft') ||
      this.keys.has('ShiftRight')
    );
  }

  public toggleSprintMode(): boolean {
    this.touchSprintToggle = !this.touchSprintToggle;
    return this.touchSprintToggle;
  }

  public setTouchSprintMode(on: boolean): void {
    this.touchSprintToggle = on;
  }

  public getKeyboardTurnInput(): number {
    let turn = 0;
    if (this.keys.has('ArrowLeft')) turn += 1;
    if (this.keys.has('ArrowRight')) turn -= 1;
    return turn;
  }

  public getMovementInput(): MovementInput {
    let forward = -this.joyVecY;
    let strafe = this.joyVecX;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;
    if (this.keys.has('KeyD')) strafe += 1;
    if (this.keys.has('KeyA')) strafe -= 1;

    forward = Math.max(-1, Math.min(1, forward));
    strafe = Math.max(-1, Math.min(1, strafe));

    const keyShift =
      this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    return {
      forward,
      strafe,
      wantFast: this.touchSprintToggle || keyShift,
    };
  }

  private resetJoystick(): void {
    this.joyPointerId = null;
    this.joyVecX = 0;
    this.joyVecY = 0;
    this.joystickZone.classList.remove('active');
    this.joystickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    if (this.joystickBase) {
      this.joystickBase.style.left = '';
      this.joystickBase.style.top = '';
      this.joystickBase.style.bottom = '';
      this.joystickBase.style.transform = '';
    }
  }

  private bindJoystick(): void {
    const maxRadius = 30;

    const updateStick = (clientX: number, clientY: number) => {
      const dx = clientX - this.joyOriginX;
      const dy = clientY - this.joyOriginY;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, maxRadius);
      const angle = Math.atan2(dy, dx);
      const offsetX = Math.cos(angle) * clamped;
      const offsetY = Math.sin(angle) * clamped;

      this.joyVecX = clamped < 4 ? 0 : offsetX / maxRadius;
      this.joyVecY = clamped < 4 ? 0 : offsetY / maxRadius;
      this.joystickKnob.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0px)`;
    };

    this.joystickZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.callbacks.onUserGesture();
      if (e.pointerType === 'touch') {
        document.body.classList.add('force-touch-ui');
      }
      if (!this.enabled || this.joyPointerId !== null) return;

      this.joyPointerId = e.pointerId;
      const rect = this.joystickZone.getBoundingClientRect();
      const pad = 44;
      const localX = Math.max(
        pad,
        Math.min(Math.max(pad, rect.width - pad), e.clientX - rect.left),
      );
      const localY = Math.max(
        pad,
        Math.min(Math.max(pad, rect.height - pad), e.clientY - rect.top),
      );

      if (this.joystickBase) {
        this.joystickBase.style.left = `${localX}px`;
        this.joystickBase.style.top = `${localY}px`;
        this.joystickBase.style.bottom = 'auto';
        this.joystickBase.style.transform = 'translate(-50%, -50%)';
      }

      this.joyOriginX = rect.left + localX;
      this.joyOriginY = rect.top + localY;
      this.joystickZone.classList.add('active');
      try {
        this.joystickZone.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      updateStick(e.clientX, e.clientY);
    });

    this.joystickZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });

    const release = (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.resetJoystick();
    };

    this.joystickZone.addEventListener('pointerup', release);
    this.joystickZone.addEventListener('pointercancel', release);
  }

  private bindLookSurface(): void {
    this.canvasHost.addEventListener('pointerdown', (e) => {
      this.callbacks.onUserGesture();
      if (!this.enabled) return;

      if (e.pointerType === 'touch') {
        document.body.classList.add('force-touch-ui');
      } else if (
        e.pointerType === 'mouse' &&
        document.pointerLockElement !== this.canvasHost &&
        this.canvasHost.requestPointerLock
      ) {
        try {
          const maybePromise = this.canvasHost.requestPointerLock() as unknown;
          if (maybePromise && typeof (maybePromise as Promise<void>).catch === 'function') {
            (maybePromise as Promise<void>).catch(() => {
              // Fallback drag-look continues below
            });
          }
        } catch {
          // Ignore
        }
      }

      if (this.lookPointerId === null) {
        this.lookPointerId = e.pointerId;
        this.lastLookX = e.clientX;
        this.lastLookY = e.clientY;
        try {
          this.canvasHost.setPointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      }
    });

    this.canvasHost.addEventListener('pointermove', (e) => {
      if (!this.enabled) return;

      if (document.pointerLockElement === this.canvasHost) {
        if (Math.abs(e.movementX) > 120 || Math.abs(e.movementY) > 120) return;
        const sens = 0.0025;
        this.callbacks.onLookDelta(-e.movementX * sens, -e.movementY * sens);
        return;
      }

      if (e.pointerId !== this.lookPointerId) return;
      const dx = e.clientX - this.lastLookX;
      const dy = e.clientY - this.lastLookY;
      this.lastLookX = e.clientX;
      this.lastLookY = e.clientY;

      // Boosted finger touch drag sensitivity (~1.65x) for quick turns on mobile landscape
      const touchSens = e.pointerType === 'touch' ? 0.0086 : 0.0044;
      this.callbacks.onLookDelta(-dx * touchSens, -dy * touchSens);
    });

    const releaseLook = (e: PointerEvent) => {
      if (e.pointerId === this.lookPointerId) {
        this.lookPointerId = null;
      }
    };

    this.canvasHost.addEventListener('pointerup', releaseLook);
    this.canvasHost.addEventListener('pointercancel', releaseLook);
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (!this.enabled || e.repeat) return;
      this.keys.add(e.code);

      if (e.code === 'KeyE') {
        e.preventDefault();
        this.callbacks.onInteract();
      } else if (e.code === 'KeyQ') {
        e.preventDefault();
        this.callbacks.onTrap();
      } else if (e.code === 'KeyG') {
        e.preventDefault();
        this.callbacks.onDropHoldStart();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        this.callbacks.onQuickThrow();
      } else if (e.code === 'KeyF') {
        e.preventDefault();
        this.callbacks.onUseItem();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'KeyG' && this.enabled) {
        this.callbacks.onDropHoldEnd();
      }
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.resetJoystick();
      this.lookPointerId = null;
    });
  }
}
