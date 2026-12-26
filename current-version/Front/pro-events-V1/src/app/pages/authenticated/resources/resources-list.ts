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
import { ResourceDialog, ResourceDialogData } from './resource-dialog';
import { ResourcesApi, ResourceSummary, RESOURCES_URL } from './resources.api';

@Component({
  selector: 'app-resources-list',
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
  templateUrl: './resources-list.html',
})
export class ResourcesList {
  private readonly api = inject(ResourcesApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  // A API devolve por módulo, na ordem do menu.
  protected readonly list = pagedList<ResourceSummary>((query) => this.api.list(query));
  protected readonly columns = ['name', 'moduleName', 'url', 'actions'];
  protected readonly canCreate = computed(() =>
    this.access.can(RESOURCES_URL, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(RESOURCES_URL, SecurityAction.delete),
  );

  /** Os recursos formam o menu lateral. */
  private reload(): void {
    this.list.load();
    this.access.refresh();
  }

  protected open(id: string | null): void {
    const data: ResourceDialogData = { id };
    this.dialog
      .open(ResourceDialog, { data, width: '32rem' })
      .afterClosed()
      .pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.snackBar.open('Cadastro salvo.', undefined, { duration: 3000 });
        this.reload();
      });
  }

  protected remove(item: ResourceSummary): void {
    this.dialog
      .open(ConfirmDialog, {
        data: {
          title: 'Excluir',
          message: `Excluir o recurso "${item.name}"?`,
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
