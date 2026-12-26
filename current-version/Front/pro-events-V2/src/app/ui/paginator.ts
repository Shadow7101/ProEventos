import { Component, computed, input, output } from '@angular/core';

export interface PageEvent {
  pageIndex: number;
  pageSize: number;
}

@Component({
  selector: 'app-paginator',
  template: `
    <label>
      Itens por página
      <select class="control" (change)="resize($any($event.target).value)">
        @for (option of pageSizeOptions(); track option) {
          <option [value]="option" [selected]="option === pageSize()">{{ option }}</option>
        }
      </select>
    </label>
    <span>{{ range() }}</span>
    <button
      type="button"
      class="btn-icon"
      aria-label="Página anterior"
      title="Página anterior"
      [disabled]="pageIndex() === 0"
      (click)="go(pageIndex() - 1)"
    >
      <span class="icon" aria-hidden="true">chevron_left</span>
    </button>
    <button
      type="button"
      class="btn-icon"
      aria-label="Próxima página"
      title="Próxima página"
      [disabled]="last()"
      (click)="go(pageIndex() + 1)"
    >
      <span class="icon" aria-hidden="true">chevron_right</span>
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      padding-top: 12px;
      color: var(--muted);
      font-size: 0.8125rem;
    }

    label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-right: 16px;
    }

    select.control {
      width: auto;
      min-height: 34px;
      padding-block: 4px;
    }
  `,
})
export class Paginator {
  readonly length = input.required<number>();
  readonly pageIndex = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly pageSizeOptions = input<number[]>([10, 20, 50, 100]);
  readonly page = output<PageEvent>();

  protected readonly last = computed(
    () => (this.pageIndex() + 1) * this.pageSize() >= this.length(),
  );
  protected readonly range = computed(() => {
    const length = this.length();
    if (length === 0) return '0 de 0';
    const start = this.pageIndex() * this.pageSize();
    return `${start + 1} – ${Math.min(start + this.pageSize(), length)} de ${length}`;
  });

  protected go(pageIndex: number): void {
    this.page.emit({ pageIndex, pageSize: this.pageSize() });
  }

  protected resize(size: string): void {
    this.page.emit({ pageIndex: 0, pageSize: Number(size) });
  }
}
