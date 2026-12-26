import { HttpParams } from '@angular/common/http';

export interface ListQuery {
  page: number;
  pageSize: number;
  search: string;
  sort: string;
  descending: boolean;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
}

export function listParams(query: ListQuery): HttpParams {
  let params = new HttpParams().set('page', query.page).set('pageSize', query.pageSize);
  if (query.search) params = params.set('search', query.search);
  if (query.sort) params = params.set('sort', query.sort).set('descending', query.descending);
  return params;
}
