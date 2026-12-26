import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Dropdown } from './dropdown';

export interface Option {
  id: string;
  name: string;
}

/** Lista suspensa de várias escolhas. O valor é a lista de ids, na ordem das opções. */
@Component({
  selector: 'app-multi-select',
  imports: [Dropdown],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MultiSelect), multi: true },
  ],
  template: `
    <details appDropdown class="dropdown">
      <summary
        class="control select"
        [attr.aria-label]="label() + ': ' + (summary() || 'nenhum')"
        [attr.aria-disabled]="disabled()"
        (click)="block($event)"
      >
        {{ summary() }}
      </summary>
      <div class="dropdown-panel" role="group" [attr.aria-label]="label()">
        @for (option of options(); track option.id) {
          <label class="check">
            <input
              type="checkbox"
              [checked]="value().includes(option.id)"
              [disabled]="disabled() || optionDisabled()(option.id)"
              (change)="toggle(option.id, $any($event.target).checked)"
            />
            <span>{{ option.name }}</span>
          </label>
        } @empty {
          <p class="dropdown-empty">Nenhuma opção.</p>
        }
      </div>
    </details>
  `,
})
export class MultiSelect implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly options = input.required<Option[]>();
  readonly optionDisabled = input<(id: string) => boolean>(() => false);

  protected readonly value = signal<string[]>([]);
  protected readonly disabled = signal(false);
  protected readonly summary = computed(() =>
    this.options()
      .filter((x) => this.value().includes(x.id))
      .map((x) => x.name)
      .join(', '),
  );

  private changed: (value: string[]) => void = () => {};
  private touched: () => void = () => {};

  /** <details> não tem estado desabilitado: basta impedir que abra. */
  protected block(event: Event): void {
    if (this.disabled()) event.preventDefault();
  }

  protected toggle(id: string, checked: boolean): void {
    const wanted = new Set(this.value());
    if (checked) wanted.add(id);
    else wanted.delete(id);
    const value = this.options()
      .map((x) => x.id)
      .filter((x) => wanted.has(x));
    this.value.set(value);
    this.changed(value);
    this.touched();
  }

  writeValue(value: string[] | null): void {
    this.value.set(value ?? []);
  }

  registerOnChange(changed: (value: string[]) => void): void {
    this.changed = changed;
  }

  registerOnTouched(touched: () => void): void {
    this.touched = touched;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }
}
