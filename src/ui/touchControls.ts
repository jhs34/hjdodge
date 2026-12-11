export interface MoveInput {
  forward: number;
  strafe: number;
  wantFast: boolean;
}

export interface InputCallbacks {
  onLookDelta: (dyaw: number, dpitch: number) => void;
  onInteract: () => void;
  onTrap: () => void;
  onDropHoldStart: () => void;
  onDropHoldEnd: () => void;
  onQuickThrow?: () => void;
  onUseItem: () => void;
  onFlashlightToggle?: () => void;
  onUserGesture: () => void;
  onPauseToggle?: () => void;
}

export class InputController {
  private enabled = false;
  private keys = new Set<string>();
  private touchSprint = false;
  private shiftHeld = false;
  private sensitivityMultiplier = 1.0;

  private joyPointerId: number | null = null;
  private joyOriginX = 0;
  private joyOriginY = 0;
  private joyX = 0;
  private joyY = 0;
  private readonly joyMaxRadius = 46;

  private lookPointerId: number | null = null;
  private lastLookX = 0;
  private lastLookY = 0;

  private readonly joystickBase: HTMLElement | null;

  constructor(
    private readonly joystickZone: HTMLElement,
    private readonly joystickKnob: HTMLElement,
    private readonly lookSurface: HTMLElement,
    private readonly callbacks: InputCallbacks,
  ) {
    this.joystickBase = document.getElementById('joystick-base');
    this.bindKeyboard();
    this.bindTouchJoystick();
    this.bindLookSurface();
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.keys.clear();
      this.shiftHeld = false;
      this.resetJoystick();
      this.lookPointerId = null;
      if (document.pointerLockElement === this.lookSurface) {
        document.exitPointerLock?.();
      }
    }
  }

  public setSensitivityMultiplier(mult: number): void {
    this.sensitivityMultiplier = Math.max(0.4, Math.min(2.2, mult));
  }

  public setTouchSprintMode(on: boolean): void {
    this.touchSprint = on;
  }

  public toggleSprintMode(): boolean {
    this.touchSprint = !this.touchSprint;
    return this.touchSprint;
  }

  public isFastWalkWanted(): boolean {
    return this.touchSprint || this.shiftHeld;
  }

  public isTouchSprintToggled(): boolean {
    return this.touchSprint;
  }

  public getMovementInput(): MoveInput {
    if (!this.enabled) {
      return { forward: 0, strafe: 0, wantFast: false };
    }

    let forward = 0;
    let strafe = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;
    if (this.keys.has('KeyD')) strafe += 1;
    if (this.keys.has('KeyA')) strafe -= 1;

    forward += -this.joyY;
    strafe += this.joyX;

    const len = Math.hypot(forward, strafe);
    if (len > 1) {
      forward /= len;
      strafe /= len;
    }

    return {
      forward,
      strafe,
      wantFast: this.isFastWalkWanted(),
    };
  }

  public getKeyboardTurnInput(): number {
    if (!this.enabled) return 0;
    let yawDelta = 0;
    if (this.keys.has('ArrowLeft')) yawDelta += 1;
    if (this.keys.has('ArrowRight')) yawDelta -= 1;
    return yawDelta;
  }

  private resetJoystick(): void {
    this.joyPointerId = null;
    this.joyX = 0;
    this.joyY = 0;
    this.joystickZone.classList.remove('is-active');
    if (this.joystickBase) {
      this.joystickBase.style.left = '';
      this.joystickBase.style.top = '';
    }
    this.joystickKnob.style.transform = 'translate3d(0px, 0px, 0)';
  }

  private updateJoystickFromPoint(clientX: number, clientY: number): void {
    const dx = clientX - this.joyOriginX;
    const dy = clientY - this.joyOriginY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, this.joyMaxRadius);
    const angle = Math.atan2(dy, dx);
    const kx = dist > 0.001 ? Math.cos(angle) * clamped : 0;
    const ky = dist > 0.001 ? Math.sin(angle) * clamped : 0;
    this.joyX = kx / this.joyMaxRadius;
    this.joyY = ky / this.joyMaxRadius;
    this.joystickKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0)`;
  }

  private bindTouchJoystick(): void {
    this.joystickZone.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      if (this.joyPointerId !== null) return;
      e.preventDefault();
      e.stopPropagation();
      this.callbacks.onUserGesture();
      this.joyPointerId = e.pointerId;
      this.joystickZone.setPointerCapture?.(e.pointerId);

      const rect = this.joystickZone.getBoundingClientRect();
      const pad = 54;
      const cx = Math.max(
        rect.left + pad,
        Math.min(rect.right - pad, e.clientX),
      );
      const cy = Math.max(
        rect.top + pad,
        Math.min(rect.bottom - pad, e.clientY),
      );
      this.joyOriginX = cx;
      this.joyOriginY = cy;
      this.joystickZone.classList.add('is-active');

      if (this.joystickBase) {
        const baseW = this.joystickBase.offsetWidth || 108;
        const baseH = this.joystickBase.offsetHeight || 108;
        this.joystickBase.style.left = `${(cx - rect.left - baseW / 2).toFixed(1)}px`;
        this.joystickBase.style.top = `${(cy - rect.top - baseH / 2).toFixed(1)}px`;
      }
      this.updateJoystickFromPoint(e.clientX, e.clientY);
    });

    this.joystickZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      this.updateJoystickFromPoint(e.clientX, e.clientY);
    });

    const endJoy = (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.resetJoystick();
    };
    this.joystickZone.addEventListener('pointerup', endJoy);
    this.joystickZone.addEventListener('pointercancel', endJoy);
    this.joystickZone.addEventListener('lostpointercapture', endJoy);
  }

  private bindLookSurface(): void {
    this.lookSurface.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          '#joystick-zone, #action-buttons, #interact-anchor, #hud-top, dialog',
        )
      ) {
        return;
      }
      this.callbacks.onUserGesture();

      if (
        e.pointerType === 'mouse' &&
        document.pointerLockElement !== this.lookSurface &&
        typeof this.lookSurface.requestPointerLock === 'function'
      ) {
        try {
          const maybePromise = this.lookSurface.requestPointerLock() as unknown;
          if (
            maybePromise &&
            typeof (maybePromise as Promise<void>).catch === 'function'
          ) {
            void (maybePromise as Promise<void>).catch(() => {});
          }
        } catch {
          // Fallback to drag-look below
        }
      }

      if (this.lookPointerId === null) {
        this.lookPointerId = e.pointerId;
        this.lastLookX = e.clientX;
        this.lastLookY = e.clientY;
        this.lookSurface.setPointerCapture?.(e.pointerId);
      }
    });

    this.lookSurface.addEventListener('pointermove', (e) => {
      if (!this.enabled) return;
      if (document.pointerLockElement === this.lookSurface) return;
      if (e.pointerId !== this.lookPointerId) return;
      const dx = e.clientX - this.lastLookX;
      const dy = e.clientY - this.lastLookY;
      this.lastLookX = e.clientX;
      this.lastLookY = e.clientY;
      const sens =
        (e.pointerType === 'mouse' ? 0.003 : 0.0052) *
        this.sensitivityMultiplier;
      this.callbacks.onLookDelta(-dx * sens, -dy * sens);
    });

    const endLook = (e: PointerEvent) => {
      if (e.pointerId === this.lookPointerId) {
        this.lookPointerId = null;
      }
    };
    this.lookSurface.addEventListener('pointerup', endLook);
    this.lookSurface.addEventListener('pointercancel', endLook);
    this.lookSurface.addEventListener('lostpointercapture', endLook);

    document.addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (document.pointerLockElement !== this.lookSurface) return;
      const sens = 0.0024 * this.sensitivityMultiplier;
      this.callbacks.onLookDelta(-e.movementX * sens, -e.movementY * sens);
    });
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyP' && !e.repeat) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          this.callbacks.onPauseToggle?.();
          return;
        }
      }
      if (!this.enabled) return;
      this.callbacks.onUserGesture();
      this.keys.add(e.code);

      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.shiftHeld = true;
      } else if (e.code === 'KeyE' && !e.repeat) {
        this.callbacks.onInteract();
      } else if (e.code === 'KeyR' && !e.repeat) {
        this.callbacks.onTrap();
      } else if (e.code === 'KeyG' && !e.repeat) {
        this.callbacks.onDropHoldStart();
      } else if (e.code === 'KeyQ' && !e.repeat) {
        this.callbacks.onUseItem();
      } else if (e.code === 'KeyF' && !e.repeat) {
        this.callbacks.onFlashlightToggle?.();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.shiftHeld = false;
      } else if (e.code === 'KeyG') {
        this.callbacks.onDropHoldEnd();
      }
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.shiftHeld = false;
      this.resetJoystick();
      this.lookPointerId = null;
    });
  }
}
