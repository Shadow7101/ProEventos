import { Dialog } from '../../../ui/dialog';
import { Toast } from '../../../ui/toast';
import { Paginator } from '../../../ui/paginator';
import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { filter, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { ACTIONS, SCOPES } from '../roles/permissions';
import { PRIVILEGES_RESOURCE } from '../roles/roles.api';
import { PrivilegeDialog, PrivilegeDialogData } from './privilege-dialog';
import { PrivilegesApi, PrivilegeSummary } from './privileges.api';

@Component({
  selector: 'app-privileges-list',
  imports: [ReactiveFormsModule, Paginator],
  templateUrl: './privileges-list.html',
})
export class PrivilegesList {
  private readonly api = inject(PrivilegesApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(Dialog);
  private readonly toast = inject(Toast);
  private readonly destroyRef = inject(DestroyRef);

  // A API devolve por perfil, recurso e ação.
  protected readonly list = pagedList<PrivilegeSummary>((query) => this.api.list(query));
  protected readonly canCreate = computed(() =>
    this.access.can(PRIVILEGES_RESOURCE, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(PRIVILEGES_RESOURCE, SecurityAction.delete),
  );

  /** A mudança pode alcançar o menu de quem está usando a tela. */
  private reload(): void {
    this.list.load();
    this.access.refresh();
  }

  protected actionName(id: number): string {
    return ACTIONS.find((x) => x.id === id)?.name ?? '';
  }

  protected scopeName(id: number): string {
    return SCOPES.find((x) => x.id === id)?.name ?? '';
  }

  protected describe(item: PrivilegeSummary): string {
    return `${this.actionName(item.securityActionId)} ${item.resourceName}`;
  }

  protected open(id: string | null): void {
    const data: PrivilegeDialogData = { id };
    this.dialog
      .open(PrivilegeDialog, { data, width: '32rem' })
      .afterClosed()
      .pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.toast.open('Cadastro salvo.', undefined, { duration: 3000 });
        this.reload();
      });
  }

  protected remove(item: PrivilegeSummary): void {
    this.dialog
      .open(ConfirmDialog, {
        data: {
          title: 'Excluir permissão',
          message: `Excluir a permissão "${this.describe(item)}" do perfil "${item.roleName}"?`,
          action: 'Excluir',
        },
      })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(() => this.api.delete(item.id)),
        tap(() => this.reload()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.toast.open('Cadastro excluído.', undefined, { duration: 3000 }),
        error: (error) => this.toast.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
