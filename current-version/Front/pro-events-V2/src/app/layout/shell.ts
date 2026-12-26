import { Component, computed, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AccessService } from '../core/access/access.service';
import { AuthService } from '../core/auth/auth.service';
import { Dropdown } from '../ui/dropdown';

/** Mesmo corte do CSS: celulares e tablets em pé. */
function smallScreen() {
  const query = window.matchMedia?.('(max-width: 959.98px)');
  const small = signal(query?.matches ?? false);
  const update = () => small.set(query.matches);
  query?.addEventListener('change', update);
  inject(DestroyRef).onDestroy(() => query?.removeEventListener('change', update));
  return small.asReadonly();
}

/** Moldura das telas internas: barra superior, menu lateral e conteúdo. */
@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Dropdown],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  protected readonly auth = inject(AuthService);
  protected readonly access = inject(AccessService);

  /** Em telas pequenas o menu abre por cima do conteúdo e fecha ao navegar. */
  protected readonly small = smallScreen();
  /** Volta ao padrão quando o tamanho da tela muda. */
  protected readonly opened = linkedSignal(() => !this.small());

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  private readonly chosen = signal('');

  /** Itens recolhidos: todos começam abertos. */
  protected readonly closed = signal<ReadonlySet<string>>(new Set());

  protected toggle(id: string, event: Event): void {
    event.stopPropagation(); // recolher não fecha o menu em telas pequenas
    this.closed.update((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  /** O menu mostra um módulo por vez: o escolhido, senão o da tela aberta, senão o primeiro. */
  protected readonly module = computed(() => {
    const modules = this.access.modules();
    const path = this.url().split(/[?#]/)[0];
    const current = this.access
      .items()
      .find((x) => path === x.url || path.startsWith(`${x.url}/`))?.module;

    return (
      [this.chosen(), current].map((name) => modules.find((x) => x.name === name)).find(Boolean) ??
      modules[0]
    );
  });

  protected choose(module: string, list: HTMLDetailsElement): void {
    this.chosen.set(module);
    this.close(list);
  }

  protected close(list: HTMLDetailsElement): void {
    list.open = false;
  }

  protected closeIfSmall(): void {
    if (this.small()) this.opened.set(false);
  }

  constructor() {
    this.access.load();
  }
}
