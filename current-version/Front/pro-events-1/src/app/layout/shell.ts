import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AccessService } from '../core/access/access.service';
import { AuthService } from '../core/auth/auth.service';

/** Moldura das telas internas: barra superior, menu lateral e conteúdo. */
@Component({
  selector: 'app-shell',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSidenavModule,
    MatToolbarModule,
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  protected readonly auth = inject(AuthService);
  protected readonly access = inject(AccessService);

  /** Em telas pequenas o menu abre por cima do conteúdo e fecha ao navegar. */
  protected readonly small = toSignal(
    inject(BreakpointObserver)
      .observe([Breakpoints.XSmall, Breakpoints.Small])
      .pipe(map((state) => state.matches)),
    { initialValue: false },
  );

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

  protected choose(module: string): void {
    this.chosen.set(module);
  }

  constructor() {
    this.access.load();
  }
}
