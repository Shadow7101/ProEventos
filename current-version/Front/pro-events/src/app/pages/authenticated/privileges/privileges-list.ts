import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { filter, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { PortuguesePaginatorIntl } from '../../../shared/paginator-intl';
import { ACTIONS, SCOPES } from '../roles/permissions';
import { PRIVILEGES_RESOURCE } from '../roles/roles.api';
import { PrivilegeDialog, PrivilegeDialogData } from './privilege-dialog';
import { PrivilegesApi, PrivilegeSummary } from './privileges.api';

@Component({
  selector: 'app-privileges-list',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatTableModule,
    MatTooltipModule,
  ],
  providers: [{ provide: MatPaginatorIntl, useClass: PortuguesePaginatorIntl }],
  templateUrl: './privileges-list.html',
})
export class PrivilegesList {
  private readonly api = inject(PrivilegesApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  // A API devolve por perfil, recurso e ação.
  protected readonly list = pagedList<PrivilegeSummary>((query) => this.api.list(query));
  protected readonly columns = ['roleName', 'resourceName', 'action', 'scope', 'actions'];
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
        this.snackBar.open('Cadastro salvo.', undefined, { duration: 3000 });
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
        next: () => this.snackBar.open('Cadastro excluído.', undefined, { duration: 3000 }),
        error: (error) => this.snackBar.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
