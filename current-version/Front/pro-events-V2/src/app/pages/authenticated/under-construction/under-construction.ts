import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';

/** Endereços ainda sem tela. Se estiverem no menu do usuário, mostra o nome do recurso. */
@Component({
  selector: 'app-under-construction',
  template: `
    @if (item(); as item) {
      <header class="page-header">
        <h1>{{ item.resource }}</h1>
      </header>
      <p class="panel empty">Esta tela ainda está em construção.</p>
    } @else if (access.loaded()) {
      <header class="page-header">
        <h1>Página não encontrada</h1>
      </header>
      <p class="panel empty">O endereço não existe ou você não tem acesso a ele.</p>
    }
  `,
})
export class UnderConstruction {
  protected readonly access = inject(AccessService);
  private readonly router = inject(Router);

  // O mesmo componente é reaproveitado de um endereço para outro.
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly item = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return this.access.items().find((x) => x.url === path);
  });
}
