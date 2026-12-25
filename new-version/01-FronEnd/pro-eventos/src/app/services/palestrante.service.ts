import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Palestrante } from '../models/Palestrante';
import { PaginatedResult } from '../models/Pagination';

@Injectable({ providedIn: 'root' })
export class PalestranteService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiURL}api/palestrantes`;

  getPalestrantes(
    page: number,
    itemsPerPage: number,
    term = '',
  ): Observable<PaginatedResult<Palestrante[]>> {
    let params = new HttpParams().set('pageNumber', page).set('pageSize', itemsPerPage);
    if (term) params = params.set('term', term);

    return this.http
      .get<Palestrante[] | null>(`${this.baseUrl}/all`, { observe: 'response', params })
      .pipe(
        map((response) => {
          const header = response.headers.get('Pagination');
          return {
            result: response.body ?? [],
            pagination: header
              ? JSON.parse(header)
              : { currentPage: page, itemsPerPage, totalItems: 0, totalPages: 0 },
          };
        }),
      );
  }

  getPalestrante(): Observable<Palestrante | null> {
    return this.http.get<Palestrante | null>(this.baseUrl);
  }

  /** Cria o palestrante do usuário logado, se ainda não existir. */
  post(): Observable<Palestrante> {
    return this.http.post<Palestrante>(this.baseUrl, {});
  }

  put(palestrante: Partial<Palestrante>): Observable<Palestrante> {
    return this.http.put<Palestrante>(this.baseUrl, palestrante);
  }
}
