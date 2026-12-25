import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Evento } from '../models/Evento';
import { PaginatedResult } from '../models/Pagination';

@Injectable({ providedIn: 'root' })
export class EventoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiURL}api/eventos`;

  getEventos(page: number, itemsPerPage: number, term = ''): Observable<PaginatedResult<Evento[]>> {
    let params = new HttpParams().set('pageNumber', page).set('pageSize', itemsPerPage);
    if (term) params = params.set('term', term);

    return this.http.get<Evento[] | null>(this.baseUrl, { observe: 'response', params }).pipe(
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

  getEventoById(id: number): Observable<Evento | null> {
    return this.http.get<Evento | null>(`${this.baseUrl}/${id}`);
  }

  post(evento: Partial<Evento>): Observable<Evento | null> {
    return this.http.post<Evento | null>(this.baseUrl, evento);
  }

  put(id: number, evento: Partial<Evento>): Observable<Evento | null> {
    return this.http.put<Evento | null>(`${this.baseUrl}/${id}`, evento);
  }

  uploadImage(id: number, file: File): Observable<Evento | null> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Evento | null>(`${this.baseUrl}/upload-image/${id}`, formData);
  }

  deleteEvento(id: number): Observable<{ message: string } | null> {
    return this.http.delete<{ message: string } | null>(`${this.baseUrl}/${id}`);
  }
}
