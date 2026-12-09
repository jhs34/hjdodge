export class ThermostatDialogController {
  private readonly dialog = document.getElementById(
    'thermostat-dialog',
  ) as HTMLDialogElement;
  private readonly readout = document.getElementById(
    'thermostat-readout',
  ) as HTMLElement;
  private readonly slider = document.getElementById(
    'thermostat-slider',
  ) as HTMLInputElement;
  private readonly btnDown = document.getElementById(
    'btn-temp-down',
  ) as HTMLButtonElement;
  private readonly btnUp = document.getElementById(
    'btn-temp-up',
  ) as HTMLButtonElement;
  private readonly btnApply = document.getElementById(
    'btn-temp-apply',
  ) as HTMLButtonElement;

  private currentTemp = 36;

  constructor(
    onApply: (tempC: number) => void,
    onClose: () => void,
  ) {
    this.slider.addEventListener('input', () => {
      this.setTemp(Number(this.slider.value));
    });

    this.btnDown.addEventListener('click', () => {
      this.setTemp(this.currentTemp - 1);
    });

    this.btnUp.addEventListener('click', () => {
      this.setTemp(this.currentTemp + 1);
    });

    this.btnApply.addEventListener('click', () => {
      const chosen = this.currentTemp;
      this.dialog.close('apply');
      onApply(chosen);
    });

    this.dialog.addEventListener('close', () => {
      this.dialog.returnValue = '';
      onClose();
    });

    this.setTemp(36);
  }

  private setTemp(val: number): void {
    const clamped = Math.max(30, Math.min(80, Math.round(val)));
    this.currentTemp = clamped;
    this.slider.value = String(clamped);
    this.readout.textContent = `${clamped}°C`;
    this.readout.classList.toggle('is-69', clamped === 69);
  }

  public open(): void {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.dialog.showModal();
  }

  public isOpen(): boolean {
    return this.dialog.open;
  }
}
