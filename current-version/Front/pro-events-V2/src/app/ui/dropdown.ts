import { Directive, ElementRef, inject } from '@angular/core';

/** Fecha um <details> ao clicar fora dele ou apertar Esc. */
@Directive({
  selector: 'details[appDropdown]',
  host: {
    '(document:click)': 'outside($event)',
    '(keydown.escape)': 'escape($event)',
  },
})
export class Dropdown {
  private readonly element = inject<ElementRef<HTMLDetailsElement>>(ElementRef).nativeElement;

  protected outside(event: Event): void {
    if (!this.element.contains(event.target as Node)) this.element.open = false;
  }

  protected escape(event: Event): void {
    if (!this.element.open) return;
    event.stopPropagation(); // dentro de um diálogo, o primeiro Esc fecha só a lista
    event.preventDefault();
    this.element.open = false;
    this.element.querySelector('summary')?.focus();
  }
}
