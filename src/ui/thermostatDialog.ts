export class ThermostatDialogController {
  private readonly dialog: HTMLDialogElement;
  private readonly readout: HTMLElement;
  private readonly slider: HTMLInputElement;
  private readonly downBtn: HTMLButtonElement;
  private readonly upBtn: HTMLButtonElement;
  private readonly applyBtn: HTMLButtonElement;

  private value = 24;
  private holdDelayTimer: number | null = null;
  private holdRepeatTimer: number | null = null;
  private isClosing = false;
  private suppressNextCloseCallback = false;
  private openedAt = 0;

  constructor(
    private readonly onConfirm: (tempC: number) => void,
    private readonly onClose: () => void,
    private readonly onTick?: () => void,
  ) {
    this.dialog = document.getElementById(
      'thermostat-dialog',
    ) as HTMLDialogElement;
    this.readout = document.getElementById('thermo-temp')!;
    this.slider = document.getElementById('thermo-slider') as HTMLInputElement;
    this.downBtn = document.getElementById(
      'btn-temp-down',
    ) as HTMLButtonElement;
    this.upBtn = document.getElementById('btn-temp-up') as HTMLButtonElement;
    this.applyBtn = document.getElementById(
      'btn-temp-apply',
    ) as HTMLButtonElement;

    this.slider.addEventListener('input', () => {
      const next = Number(this.slider.value);
      if (next !== this.value) {
        this.value = next;
        this.render();
        this.onTick?.();
      }
    });

    this.bindStepButton(this.downBtn, -1);
    this.bindStepButton(this.upBtn, 1);

    this.applyBtn.addEventListener('click', () => {
      this.onConfirm(this.value);
      this.requestClose();
    });

    this.dialog.addEventListener('click', (e) => {
      if (e.target !== this.dialog) return;
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (this.dialog.getAttribute('closedby') !== 'any') return;
      if (performance.now() - this.openedAt < 220) return;
      const rect = this.dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        this.requestClose();
      }
    });

    this.dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      this.requestClose();
    });

    this.dialog.addEventListener('close', () => {
      this.stopHoldRepeat();
      this.dialog.removeAttribute('data-closing');
      this.isClosing = false;
      if (this.suppressNextCloseCallback) {
        this.suppressNextCloseCallback = false;
        return;
      }
      this.onClose();
    });

    this.render();
  }

  private bindStepButton(btn: HTMLButtonElement, delta: number): void {
    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      this.step(delta);
      this.stopHoldRepeat();
      this.holdDelayTimer = window.setTimeout(() => {
        this.holdRepeatTimer = window.setInterval(() => {
          this.step(delta);
        }, 85);
      }, 360);
    });

    const stop = () => this.stopHoldRepeat();
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointercancel', stop);
    btn.addEventListener('pointerleave', stop);

    // Keyboard activation (Enter / Space) fires click with detail === 0
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) {
        this.step(delta);
      }
    });
  }

  private stopHoldRepeat(): void {
    if (this.holdDelayTimer !== null) {
      window.clearTimeout(this.holdDelayTimer);
      this.holdDelayTimer = null;
    }
    if (this.holdRepeatTimer !== null) {
      window.clearInterval(this.holdRepeatTimer);
      this.holdRepeatTimer = null;
    }
  }

  private step(delta: number): void {
    const next = Math.max(15, Math.min(85, this.value + delta));
    if (next !== this.value) {
      this.value = next;
      this.render();
      this.onTick?.();
    }
  }

  public reset(): void {
    this.value = 24;
    this.stopHoldRepeat();
    this.render();
  }

  public open(currentTemp?: number): void {
    if (typeof currentTemp === 'number') {
      this.value = Math.max(15, Math.min(85, Math.round(currentTemp)));
    }
    this.isClosing = false;
    this.suppressNextCloseCallback = false;
    this.dialog.removeAttribute('data-closing');
    this.render();
    if (!this.dialog.open) {
      this.openedAt = performance.now();
      this.dialog.showModal();
    }
  }

  public requestClose(): void {
    this.stopHoldRepeat();
    if (!this.dialog.open || this.isClosing) return;
    this.isClosing = true;
    this.dialog.setAttribute('data-closing', '');
    window.setTimeout(() => {
      if (this.dialog.open) {
        this.dialog.close('cancel');
      }
      this.dialog.removeAttribute('data-closing');
      this.isClosing = false;
    }, 150);
  }

  public forceClose(): void {
    this.stopHoldRepeat();
    this.dialog.removeAttribute('data-closing');
    this.isClosing = false;
    if (this.dialog.open) {
      this.suppressNextCloseCallback = true;
      this.dialog.close('abort');
    }
  }

  private render(): void {
    this.slider.value = String(this.value);
    const pct = ((this.value - 15) / (85 - 15)) * 100;
    this.slider.style.setProperty('--slider-progress', `${pct.toFixed(1)}%`);
    this.slider.setAttribute('aria-valuetext', `${this.value}도`);
    this.readout.textContent = `${this.value}°C`;
  }
}
