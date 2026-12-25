import { Component, inject } from '@angular/core';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap';
import { ToastService } from './toast.service';

@Component({
  imports: [NgbToast],
  selector: 'app-toasts',
  template: `
    <div class="toast-container position-fixed bottom-0 end-0 p-3">
      @for (toast of toastService.toasts(); track toast) {
        <ngb-toast [class]="toast.classname" [delay]="4000" (hidden)="toastService.remove(toast)">
          {{ toast.message }}
        </ngb-toast>
      }
    </div>
  `,
})
export class Toasts {
  protected readonly toastService = inject(ToastService);
}
