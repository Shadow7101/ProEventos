import { DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  Observable,
  of,
  Subject,
  switchMap,
} from 'rxjs';
import { apiErrorMessage } from '../core/api-error';
import { ListQuery, PagedResult } from '../core/list';

/**
 * Estado de uma listagem paginada: busca, ordenação e página, todas feitas pela API.
 * Chame em um contexto de injeção (campo ou construtor do componente).
 */
export function pagedList<T>(fetch: (query: ListQuery) => Observable<PagedResult<T>>) {
  const destroyRef = inject(DestroyRef);
  const search = new FormControl('', { nonNullable: true });
  const query = signal<ListQuery>({
    page: 1,
    pageSize: 20,
    search: '',
    sort: '',
    descending: false,
  });
  const items = signal<T[]>([]);
  const total = signal(0);
  const loading = signal(true);
  const error = signal('');
  const requests = new Subject<ListQuery>();

  const load = (change: Partial<ListQuery> = {}) => {
    query.update((current) => ({ ...current, ...change }));
    loading.set(true);
    requests.next(query());
  };

  // switchMap: a resposta de uma busca antiga nunca sobrescreve a mais nova.
  requests
    .pipe(
      switchMap((current) =>
        fetch(current).pipe(
          map((result) => ({ result, error: '' })),
          catchError((failure) =>
            of({ result: { items: [] as T[], totalCount: 0 }, error: apiErrorMessage(failure) }),
          ),
        ),
      ),
      takeUntilDestroyed(destroyRef),
    )
    .subscribe((response) => {
      loading.set(false);
      error.set(response.error);
      items.set(response.result.items);
      total.set(response.result.totalCount);

      // A exclusão do último item de uma página volta para a anterior.
      const { page } = query();
      if (!response.result.items.length && response.result.totalCount && page > 1) {
        load({ page: page - 1 });
      }
    });

  search.valueChanges
    .pipe(
      map((value) => value.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed(destroyRef),
    )
    .subscribe((value) => load({ search: value, page: 1 }));

  load();

  return {
    search,
    query: query.asReadonly(),
    items: items.asReadonly(),
    total: total.asReadonly(),
    loading: loading.asReadonly(),
    error: error.asReadonly(),
    load,
    sort: ({ active, direction }: Sort) =>
      load({ sort: direction ? active : '', descending: direction === 'desc', page: 1 }),
    page: ({ pageIndex, pageSize }: PageEvent) => load({ page: pageIndex + 1, pageSize }),
  };
}
