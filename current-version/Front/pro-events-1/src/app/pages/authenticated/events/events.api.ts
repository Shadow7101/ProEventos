import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

export const EVENTS_RESOURCE = '/events';

export interface EventSummary {
  id: string;
  name: string;
  location: string;
  startDate: string;
  capacity: number;
}

export interface EventData {
  name: string;
  description: string | null;
  location: string;
  startDate: string;
  endDate: string | null;
  capacity: number;
  imageUrl: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  /** Obrigatória na alteração: a API recusa a gravação sobre uma leitura antiga. */
  version?: string;
}

export interface EventDetails extends EventData {
  id: string;
  version: string;
}

@Injectable({ providedIn: 'root' })
export class EventsApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/events`;

  list(query: ListQuery): Observable<PagedResult<EventSummary>> {
    return this.http.get<PagedResult<EventSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<EventDetails> {
    return this.http.get<EventDetails>(`${this.url}/${id}`);
  }

  create(data: EventData): Observable<unknown> {
    return this.http.post(this.url, data);
  }

  update(id: string, data: EventData): Observable<unknown> {
    return this.http.put(`${this.url}/${id}`, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
