import { Dialog } from '../../../ui/dialog';
import { Toast } from '../../../ui/toast';
import { Paginator } from '../../../ui/paginator';
import { SortHeader } from '../../../ui/sort-header';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { pagedList } from '../../../shared/paged-list';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { EventsApi, EVENTS_RESOURCE, EventSummary } from './events.api';

@Component({
  selector: 'app-events-list',
  imports: [DatePipe, DecimalPipe, ReactiveFormsModule, RouterLink, Paginator, SortHeader],
  templateUrl: './events-list.html',
})
export class EventsList {
  private readonly api = inject(EventsApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(Dialog);
  private readonly toast = inject(Toast);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly list = pagedList<EventSummary>((query) => this.api.list(query));

  protected readonly canCreate = computed(() =>
    this.access.can(EVENTS_RESOURCE, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(EVENTS_RESOURCE, SecurityAction.delete),
  );

  protected remove(event: EventSummary): void {
    this.dialog
      .open(ConfirmDialog, {
        data: {
          title: 'Excluir evento',
          message: `Excluir o evento "${event.name}"?`,
          action: 'Excluir',
        },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed) => {
        if (!confirmed) return;
        this.api.delete(event.id).subscribe({
          next: () => {
            this.toast.open('Evento excluído.', undefined, { duration: 3000 });
            this.list.load();
          },
          error: (error) => this.toast.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
        });
      });
  }
}
