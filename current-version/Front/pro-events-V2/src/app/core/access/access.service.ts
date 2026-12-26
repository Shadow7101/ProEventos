import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';
import { apiErrorMessage } from '../api-error';
import { UserAccess } from './access.models';
import { buildMenu } from './menu-tree';

/** Menu e permissões do usuário. Serve para mostrar ou esconder; quem autoriza é a API. */
@Injectable({ providedIn: 'root' })
export class AccessService {
  private readonly http = inject(HttpClient);
  private readonly access = signal<UserAccess | null>(null);
  private request?: Subscription;

  readonly error = signal('');
  readonly loaded = computed(() => this.access() !== null);
  readonly isAdministrator = computed(() => this.access()?.isAdministrator ?? false);
  readonly items = computed(() => this.access()?.menu ?? []);
  readonly modules = computed(() => buildMenu(this.items()));

  load(): void {
    this.request?.unsubscribe();
    this.access.set(null); // nada do usuário anterior
    this.refresh();
  }

  /** Busca de novo o menu do mesmo usuário, sem esvaziar o que está na tela. */
  refresh(): void {
    this.request?.unsubscribe();
    this.error.set('');
    this.request = this.http
      .get<UserAccess>(`${environment.apiUrl}/api/security/access`)
      .subscribe({
        next: (access) => this.access.set(access),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }

  can(url: string, securityActionId: number): boolean {
    return this.scopeOf(url, securityActionId) > 0;
  }

  /** Abrangência da ação no recurso: 0 = sem acesso. */
  scopeOf(url: string, securityActionId: number): number {
    const permission = this.access()?.permissions.find(
      (x) => x.url === url && x.securityActionId === securityActionId,
    );
    return permission?.scopeId ?? 0;
  }
}
