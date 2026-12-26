import { Dialog } from '../../../ui/dialog';
import { Toast } from '../../../ui/toast';
import { Paginator } from '../../../ui/paginator';
import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { filter, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { ADMINISTRATOR_ROLE_ID, RolesApi, ROLES_RESOURCE, RoleSummary } from './roles.api';

@Component({
  selector: 'app-roles-list',
  imports: [ReactiveFormsModule, RouterLink, Paginator],
  templateUrl: './roles-list.html',
})
export class RolesList {
  private readonly api = inject(RolesApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(Dialog);
  private readonly toast = inject(Toast);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly list = pagedList<RoleSummary>((query) => this.api.list(query));
  protected readonly administratorRoleId = ADMINISTRATOR_ROLE_ID;
  protected readonly canCreate = computed(() =>
    this.access.can(ROLES_RESOURCE, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(ROLES_RESOURCE, SecurityAction.delete),
  );

  protected remove(role: RoleSummary): void {
    this.dialog
      .open(ConfirmDialog, {
        data: {
          title: 'Excluir perfil',
          message: `Excluir o perfil "${role.name}" e as permissões dele?`,
          action: 'Excluir',
        },
      })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(() => this.api.delete(role.id)),
        tap(() => this.list.load()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.toast.open('Perfil excluído.', undefined, { duration: 3000 }),
        error: (error) => this.toast.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
