import { Injectable, signal } from '@angular/core';

export interface Toast {
  message: string;
  classname: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly items = signal<Toast[]>([]);
  readonly toasts = this.items.asReadonly();

  success(message: string): void {
    this.show(message, 'text-bg-success');
  }

  error(message: string): void {
    this.show(message, 'text-bg-danger');
  }

  remove(toast: Toast): void {
    this.items.update((items) => items.filter((item) => item !== toast));
  }

  private show(message: string, classname: string): void {
    this.items.update((items) => [...items, { message, classname }]);
  }
}
