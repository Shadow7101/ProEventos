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
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute } from '@angular/router';
import { filter, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { PortuguesePaginatorIntl } from '../../../shared/paginator-intl';
import { OrganizationDialog, OrganizationDialogData } from './organization-dialog';
import { OrganizationApi, OrganizationKind, OrganizationSummary } from './organization.api';

/** Listagem de unidades ou de equipes, conforme a rota. */
@Component({
  selector: 'app-organization-list',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
  ],
  providers: [{ provide: MatPaginatorIntl, useClass: PortuguesePaginatorIntl }],
  templateUrl: './organization-list.html',
})
export class OrganizationList {
  private readonly api = inject(OrganizationApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly kind = inject(ActivatedRoute).snapshot.data['kind'] as OrganizationKind;
  protected readonly list = pagedList<OrganizationSummary>((query) =>
    this.api.list(this.kind, query),
  );
  protected readonly columns = ['name', ...(this.kind.hasUnit ? ['unitName'] : []), 'actions'];
  protected readonly canCreate = computed(() =>
    this.access.can(this.kind.resource, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(this.kind.resource, SecurityAction.delete),
  );

  protected open(id: string | null): void {
    const data: OrganizationDialogData = { kind: this.kind, id };
    this.dialog
      .open(OrganizationDialog, { data, width: '32rem' })
      .afterClosed()
      .pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.snackBar.open('Cadastro salvo.', undefined, { duration: 3000 });
        this.list.load();
      });
  }

  protected remove(item: OrganizationSummary): void {
    this.dialog
      .open(ConfirmDialog, {
        data: {
          title: 'Excluir',
          message: `Excluir ${this.kind.article} "${item.name}"?`,
          action: 'Excluir',
        },
      })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(() => this.api.delete(this.kind, item.id)),
        tap(() => this.list.load()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.snackBar.open('Cadastro excluído.', undefined, { duration: 3000 }),
        error: (error) => this.snackBar.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
