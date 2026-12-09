export class KeypadDialogController {
  private readonly dialog = document.getElementById(
    'keypad-dialog',
  ) as HTMLDialogElement;
  private readonly display = document.getElementById(
    'keypad-display',
  ) as HTMLElement;
  private readonly statusText = document.getElementById(
    'keypad-status',
  ) as HTMLElement;
  private readonly grid = document.getElementById('keypad-grid') as HTMLElement;
  private readonly btnClear = document.getElementById(
    'btn-keypad-clear',
  ) as HTMLButtonElement;
  private readonly btnSubmit = document.getElementById(
    'btn-keypad-submit',
  ) as HTMLButtonElement;

  private digits = '';
  private readonly onDigitTap: () => void;
  private readonly onSubmit: (code: string) => boolean;

  constructor(
    onDigitTap: () => void,
    onSubmit: (code: string) => boolean,
    onClose: () => void,
  ) {
    this.onDigitTap = onDigitTap;
    this.onSubmit = onSubmit;

    this.grid.addEventListener('pointerdown', (e) => {
      const btn = (e.target as HTMLElement).closest('button[data-digit]');
      if (!(btn instanceof HTMLButtonElement)) return;
      e.preventDefault();
      e.stopPropagation();
      const d = btn.dataset.digit;
      if (!d || this.digits.length >= 3) return;
      this.digits += d;
      this.statusText.textContent = '';
      this.onDigitTap();
      this.render();
    });

    this.btnClear.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.digits = '';
      this.statusText.textContent = '';
      this.onDigitTap();
      this.render();
    });

    this.btnSubmit.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this.digits.length < 3) {
        this.statusText.textContent = '3자리 숫자를 모두 입력하세요.';
        return;
      }
      const ok = this.onSubmit(this.digits);
      if (ok) {
        this.dialog.close('unlocked');
      } else {
        this.digits = '';
        this.statusText.textContent = '비밀번호가 틀렸습니다.';
        this.render();
      }
    });

    this.dialog.addEventListener('close', () => {
      this.dialog.returnValue = '';
      onClose();
    });

    this.render();
  }

  private render(): void {
    const slots = [0, 1, 2].map((i) => this.digits[i] ?? '_');
    this.display.textContent = slots.join(' ');
    this.btnSubmit.disabled = this.digits.length < 3;
  }

  public open(): void {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.digits = '';
    this.statusText.textContent = '';
    this.render();
    this.dialog.showModal();
  }

  public isOpen(): boolean {
    return this.dialog.open;
  }
}
