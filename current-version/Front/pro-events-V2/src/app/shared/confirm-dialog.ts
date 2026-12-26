import { DIALOG_DATA, DialogRef } from '../ui/dialog';
import { Component, inject } from '@angular/core';

export interface ConfirmData {
  title: string;
  message: string;
  action: string;
}

/** Fecha com true somente quando a pessoa confirma. */
@Component({
  selector: 'app-confirm-dialog',
  template: `
    <h2 class="dialog-title">{{ data.title }}</h2>
    <div class="dialog-content">{{ data.message }}</div>
    <div class="dialog-actions">
      <button class="btn" type="button" (click)="ref.close()">Cancelar</button>
      <button class="btn btn-primary" type="button" (click)="ref.close(true)">
        {{ data.action }}
      </button>
    </div>
  `,
})
export class ConfirmDialog {
  protected readonly data = inject<ConfirmData>(DIALOG_DATA);
  protected readonly ref = inject(DialogRef);
}
