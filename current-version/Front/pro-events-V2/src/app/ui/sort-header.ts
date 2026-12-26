import { Component, computed, input, output } from '@angular/core';
import { ListQuery } from '../core/list';

export interface Sort {
  active: string;
  direction: 'asc' | 'desc' | '';
}

/** Cabeçalho ordenável. O clique alterna entre crescente, decrescente e sem ordem. */
@Component({
  selector: 'th[appSort]',
  host: { '[attr.aria-sort]': 'ariaSort()' },
  template: `
    <button type="button" class="sort" (click)="next()">
      <ng-content />
      <span class="icon" aria-hidden="true">
        {{ direction() === 'desc' ? 'arrow_downward' : 'arrow_upward' }}
      </span>
    </button>
  `,
})
export class SortHeader {
  readonly name = input.required<string>({ alias: 'appSort' });
  readonly query = input.required<ListQuery>();
  readonly sortChange = output<Sort>();

  protected readonly direction = computed(() => {
    const { sort, descending } = this.query();
    if (sort !== this.name()) return '';
    return descending ? 'desc' : 'asc';
  });
  protected readonly ariaSort = computed(
    () => ({ asc: 'ascending', desc: 'descending', '': null })[this.direction()],
  );

  protected next(): void {
    const direction = ({ '': 'asc', asc: 'desc', desc: '' } as const)[this.direction()];
    this.sortChange.emit({ active: this.name(), direction });
  }
}
