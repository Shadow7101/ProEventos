import { Dialog } from '../../../ui/dialog';
import { Toast } from '../../../ui/toast';
import { Paginator } from '../../../ui/paginator';
import { SortHeader } from '../../../ui/sort-header';
import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { filter, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { OrganizationDialog, OrganizationDialogData } from './organization-dialog';
import { OrganizationApi, OrganizationKind, OrganizationSummary } from './organization.api';

/** Listagem de unidades ou de equipes, conforme a rota. */
@Component({
  selector: 'app-organization-list',
  imports: [ReactiveFormsModule, Paginator, SortHeader],
  templateUrl: './organization-list.html',
})
export class OrganizationList {
  private readonly api = inject(OrganizationApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(Dialog);
  private readonly toast = inject(Toast);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly kind = inject(ActivatedRoute).snapshot.data['kind'] as OrganizationKind;
  protected readonly list = pagedList<OrganizationSummary>((query) =>
    this.api.list(this.kind, query),
  );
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
        this.toast.open('Cadastro salvo.', undefined, { duration: 3000 });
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
        next: () => this.toast.open('Cadastro excluído.', undefined, { duration: 3000 }),
        error: (error) => this.toast.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
