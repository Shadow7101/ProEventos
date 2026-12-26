import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
  InjectionToken,
  Injector,
  Type,
} from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { filter, Observable, Subject } from 'rxjs';

export const DIALOG_DATA = new InjectionToken<unknown>('DIALOG_DATA');

/** O que o componente aberto usa para fechar a própria janela. */
export class DialogRef<R = unknown> {
  private readonly closed = new Subject<R | undefined>();

  constructor(private readonly destroy: () => void = () => {}) {}

  close(result?: R): void {
    if (this.closed.closed) return;
    this.destroy();
    this.closed.next(result);
    this.closed.complete();
    this.closed.unsubscribe();
  }

  afterClosed(): Observable<R | undefined> {
    return this.closed.asObservable();
  }
}

export interface DialogConfig {
  data?: unknown;
  width?: string;
}

/** Abre um componente sobre o elemento <dialog> do navegador, que já prende o foco. */
@Injectable({ providedIn: 'root' })
export class Dialog {
  private readonly app = inject(ApplicationRef);
  private readonly environment = inject(EnvironmentInjector);
  private readonly open_ = new Set<DialogRef>();
  private nextId = 0;

  constructor() {
    inject(Router)
      .events.pipe(filter((event) => event instanceof NavigationStart))
      .subscribe(() => this.open_.forEach((ref) => ref.close()));
  }

  open<C>(component: Type<C>, { data, width = '28rem' }: DialogConfig = {}): DialogRef<unknown> {
    const element = document.createElement('dialog');
    element.className = 'dialog';
    element.style.width = width;
    const opener = document.activeElement as HTMLElement | null;

    const ref: DialogRef = new DialogRef(() => {
      this.open_.delete(ref);
      this.app.detachView(content.hostView);
      content.destroy();
      element.remove();
      opener?.focus();
    });

    const content = createComponent(component, {
      environmentInjector: this.environment,
      elementInjector: Injector.create({
        parent: this.environment,
        providers: [
          { provide: DIALOG_DATA, useValue: data },
          { provide: DialogRef, useValue: ref },
        ],
      }),
    });
    this.app.attachView(content.hostView);
    element.append(content.location.nativeElement);
    document.body.append(element);
    content.changeDetectorRef.detectChanges();

    const title = element.querySelector('.dialog-title');
    if (title) {
      title.id = `dialog-title-${++this.nextId}`;
      element.setAttribute('aria-labelledby', title.id);
    }

    // Esc e clique fora fecham sem resultado.
    element.addEventListener('cancel', (event) => {
      event.preventDefault();
      ref.close();
    });
    let pressedOutside = false;
    element.addEventListener('pointerdown', (event) => (pressedOutside = event.target === element));
    element.addEventListener('click', (event) => {
      if (pressedOutside && event.target === element) ref.close();
    });

    element.showModal();
    this.open_.add(ref);
    return ref;
  }
}
