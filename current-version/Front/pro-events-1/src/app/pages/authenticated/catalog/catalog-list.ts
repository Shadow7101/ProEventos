import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { apiErrorMessage } from '../../../core/api-error';
import { PagedResult } from '../../../core/list';
import { CatalogKind } from './catalog.kinds';

interface CatalogItem {
  id: number;
  name: string;
  description: string | null;
}

/** Listagem de escopos ou de ações, conforme a rota. */
@Component({
  selector: 'app-catalog-list',
  imports: [MatProgressBarModule, MatTableModule],
  templateUrl: './catalog-list.html',
})
export class CatalogList {
  protected readonly kind = inject(ActivatedRoute).snapshot.data['kind'] as CatalogKind;
  protected readonly columns = ['name', 'description'];
  protected readonly items = signal<CatalogItem[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  constructor() {
    inject(HttpClient)
      .get<PagedResult<CatalogItem>>(`${environment.apiUrl}/api${this.kind.resource}`)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (result) => {
          this.items.set(result.items);
          this.loading.set(false);
        },
        error: (error) => {
          this.error.set(apiErrorMessage(error));
          this.loading.set(false);
        },
      });
  }

  protected name(item: CatalogItem): string {
    return this.kind.names.find((x) => x.id === item.id)?.name ?? item.name;
  }
}
