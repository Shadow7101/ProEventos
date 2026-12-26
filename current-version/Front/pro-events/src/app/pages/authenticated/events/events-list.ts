import { DatePipe } from '@angular/common';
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
import { RouterLink } from '@angular/router';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { pagedList } from '../../../shared/paged-list';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { PortuguesePaginatorIntl } from '../../../shared/paginator-intl';
import { EventsApi, EVENTS_RESOURCE, EventSummary } from './events.api';

@Component({
  selector: 'app-events-list',
  imports: [
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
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
  templateUrl: './events-list.html',
})
export class EventsList {
  private readonly api = inject(EventsApi);
  private readonly access = inject(AccessService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly list = pagedList<EventSummary>((query) => this.api.list(query));

  protected readonly canCreate = computed(() =>
    this.access.can(EVENTS_RESOURCE, SecurityAction.create),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(EVENTS_RESOURCE, SecurityAction.delete),
  );
  protected readonly columns = computed(() => [
    'startDate',
    'name',
    'location',
    'capacity',
    ...(this.canDelete() ? ['actions'] : []),
  ]);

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
            this.snackBar.open('Evento excluído.', undefined, { duration: 3000 });
            this.list.load();
          },
          error: (error) =>
            this.snackBar.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
        });
      });
  }
}
