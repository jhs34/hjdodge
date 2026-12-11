export class KeypadDialogController {
  private readonly dialog: HTMLDialogElement;
  private readonly display: HTMLElement;
  private readonly status: HTMLElement;
  private readonly submitBtn: HTMLButtonElement;
  private readonly backBtn: HTMLButtonElement;
  private readonly clearBtn: HTMLButtonElement;
  private code = '';
  private shakeTimer: number | null = null;
  private clearTimer: number | null = null;
  private isClosing = false;
  private suppressNextCloseCallback = false;
  private openedAt = 0;

  constructor(
    private readonly onTap: () => void,
    private readonly onSubmitCode: (code: string) => boolean,
    private readonly onClose: () => void,
  ) {
    this.dialog = document.getElementById('keypad-dialog') as HTMLDialogElement;
    this.display = document.getElementById('keypad-display')!;
    this.status = document.getElementById('keypad-status')!;
    this.submitBtn = document.getElementById('kp-submit') as HTMLButtonElement;
    this.backBtn = document.getElementById('kp-back') as HTMLButtonElement;
    this.clearBtn = document.getElementById('kp-clear') as HTMLButtonElement;

    this.dialog
      .querySelectorAll<HTMLButtonElement>('.kp-btn[data-digit]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          this.appendDigit(btn.dataset.digit ?? '');
        });
      });

    this.backBtn.addEventListener('click', () => {
      this.onTap();
      if (this.code.length > 0) {
        this.code = this.code.slice(0, -1);
        this.clearErrorState();
        this.status.textContent = '3자리 숫자를 입력하세요';
        this.renderDisplay();
      }
    });

    this.clearBtn.addEventListener('click', () => {
      this.onTap();
      this.code = '';
      this.clearErrorState();
      this.status.textContent = '3자리 숫자를 입력하세요';
      this.renderDisplay();
    });

    this.submitBtn.addEventListener('click', () => {
      this.submit();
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
      this.dialog.removeAttribute('data-closing');
      this.isClosing = false;
      if (this.suppressNextCloseCallback) {
        this.suppressNextCloseCallback = false;
        return;
      }
      this.onClose();
    });

    this.dialog.addEventListener('keydown', (e) => {
      if (!this.dialog.open) return;
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        this.appendDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        this.backBtn.click();
      } else if (e.key === 'Delete') {
        e.preventDefault();
        this.clearBtn.click();
      } else if (e.key === 'Enter' && this.code.length === 3) {
        e.preventDefault();
        this.submit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        this.requestClose();
      }
    });
  }

  public open(): void {
    this.code = '';
    this.isClosing = false;
    this.suppressNextCloseCallback = false;
    this.dialog.removeAttribute('data-closing');
    this.clearErrorState();
    this.status.textContent = '3자리 숫자를 입력하세요';
    this.renderDisplay();
    if (!this.dialog.open) {
      this.openedAt = performance.now();
      this.dialog.showModal();
    }
  }

  public requestClose(): void {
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
    if (this.shakeTimer !== null) {
      window.clearTimeout(this.shakeTimer);
      this.shakeTimer = null;
    }
    if (this.clearTimer !== null) {
      window.clearTimeout(this.clearTimer);
      this.clearTimer = null;
    }
    this.dialog.removeAttribute('data-closing');
    this.isClosing = false;
    if (this.dialog.open) {
      this.suppressNextCloseCallback = true;
      this.dialog.close('abort');
    }
  }

  private appendDigit(digit: string): void {
    if (!digit) return;
    this.onTap();
    if (this.clearTimer !== null) {
      window.clearTimeout(this.clearTimer);
      this.clearTimer = null;
      this.code = '';
    }
    if (this.code.length >= 3) return;
    this.clearErrorState();
    this.code += digit;
    this.status.textContent =
      this.code.length === 3 ? '해제를 눌러 확인하세요' : '3자리 숫자를 입력하세요';
    this.renderDisplay();
  }

  private submit(): void {
    if (this.code.length !== 3) return;
    this.onTap();
    const ok = this.onSubmitCode(this.code);
    if (ok) {
      this.requestClose();
      return;
    }

    this.dialog.classList.remove('is-error');
    void this.dialog.offsetWidth;
    this.dialog.classList.add('is-error');
    this.display.classList.add('is-error');
    this.status.textContent = '틀린 비번입니다.';

    if (this.shakeTimer !== null) window.clearTimeout(this.shakeTimer);
    this.shakeTimer = window.setTimeout(() => {
      this.dialog.classList.remove('is-error');
    }, 420);

    if (this.clearTimer !== null) window.clearTimeout(this.clearTimer);
    this.clearTimer = window.setTimeout(() => {
      this.clearTimer = null;
      this.code = '';
      this.display.classList.remove('is-error');
      this.renderDisplay();
    }, 480);
  }

  private clearErrorState(): void {
    if (this.shakeTimer !== null) {
      window.clearTimeout(this.shakeTimer);
      this.shakeTimer = null;
    }
    this.dialog.classList.remove('is-error');
    this.display.classList.remove('is-error');
  }

  private renderDisplay(): void {
    const padded = this.code.padEnd(3, '-').split('').join(' ');
    this.display.textContent = padded;
    this.submitBtn.disabled = this.code.length !== 3;
  }
}
