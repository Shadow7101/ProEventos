import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Dialog, DIALOG_DATA, DialogRef } from './dialog';

@Component({
  template: `<h2 class="dialog-title">{{ name }}</h2>
    <button type="button" (click)="ref.close(true)">ok</button>`,
})
class Example {
  protected readonly name = inject<string>(DIALOG_DATA);
  protected readonly ref = inject(DialogRef);
}

describe('Dialog', () => {
  // O jsdom não implementa showModal.
  beforeAll(() => (HTMLDialogElement.prototype.showModal ??= () => {}));

  function open() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const results: unknown[] = [];
    TestBed.inject(Dialog)
      .open(Example, { data: 'Título' })
      .afterClosed()
      .subscribe((result) => results.push(result));
    return { results, element: () => document.querySelector('dialog') };
  }

  it('entrega os dados, devolve o resultado e sai da página', () => {
    const { results, element } = open();
    const title = element()!.querySelector('.dialog-title')!;
    expect(title.textContent).toBe('Título');
    expect(element()!.getAttribute('aria-labelledby')).toBe(title.id);

    element()!.querySelector('button')!.click();

    expect(results).toEqual([true]);
    expect(element()).toBeNull();
  });

  it('Esc fecha sem confirmar', () => {
    const { results, element } = open();
    element()!.dispatchEvent(new Event('cancel', { cancelable: true }));
    expect(results).toEqual([undefined]);
    expect(element()).toBeNull();
  });
});
