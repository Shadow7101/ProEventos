import { Injectable } from '@angular/core';

export interface ToastConfig {
  /** Em milissegundos. Sem duração, o aviso fica até a pessoa fechar. */
  duration?: number;
}

/** Aviso curto no rodapé, um por vez. */
@Injectable({ providedIn: 'root' })
export class Toast {
  private region?: HTMLElement;
  private timer?: ReturnType<typeof setTimeout>;

  open(message: string, action?: string, { duration }: ToastConfig = {}): void {
    const region = this.liveRegion();
    clearTimeout(this.timer);

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.append(message);
    if (action) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = action;
      button.addEventListener('click', () => toast.remove());
      toast.append(button);
    }
    region.replaceChildren(toast);

    if (duration) this.timer = setTimeout(() => toast.remove(), duration);
  }

  /** A região precisa existir antes do texto para o leitor de tela anunciá-lo. */
  private liveRegion(): HTMLElement {
    if (!this.region?.isConnected) {
      this.region = document.createElement('div');
      this.region.className = 'toast-region';
      this.region.setAttribute('role', 'status');
      document.body.append(this.region);
    }
    return this.region;
  }
}
