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
import { ResourceDialog, ResourceDialogData } from './resource-dialog';
import { ResourcesApi, ResourceSummary, RESOURCES_URL } from './resources.api';

@Component({
  selector: 'app-resources-list',
  imports: [ReactiveFormsModule, Paginator],
  templateUrl: './resources-list.html',
})
export class ResourcesList {
  private readonly api = inject(ResourcesApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(Dialog);
  private readonly toast = inject(Toast);
  private readonly destroyRef = inject(DestroyRef);

  // A API devolve por módulo, na ordem do menu.
  protected readonly list = pagedList<ResourceSummary>((query) => this.api.list(query));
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
        this.toast.open('Cadastro salvo.', undefined, { duration: 3000 });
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
        next: () => this.toast.open('Cadastro excluído.', undefined, { duration: 3000 }),
        error: (error) => this.toast.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
