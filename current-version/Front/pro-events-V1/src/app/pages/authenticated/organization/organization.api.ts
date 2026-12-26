import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

/** Unidades e equipes têm o mesmo cadastro; a equipe pertence a uma unidade. */
export interface OrganizationKind {
  resource: '/units' | '/teams';
  title: string;
  newLabel: string;
  /** "a unidade", "a equipe". */
  article: string;
  hasUnit: boolean;
}

export const UNITS: OrganizationKind = {
  resource: '/units',
  title: 'Unidades',
  newLabel: 'Nova unidade',
  article: 'a unidade',
  hasUnit: false,
};

export const TEAMS: OrganizationKind = {
  resource: '/teams',
  title: 'Equipes',
  newLabel: 'Nova equipe',
  article: 'a equipe',
  hasUnit: true,
};

export interface OrganizationSummary {
  id: string;
  name: string;
  unitName?: string;
}

export interface OrganizationData {
  name: string;
  description: string | null;
  unitId?: string;
  version?: string;
}

export interface OrganizationDetails extends OrganizationData {
  id: string;
  version: string;
}

@Injectable({ providedIn: 'root' })
export class OrganizationApi {
  private readonly http = inject(HttpClient);

  private url(kind: OrganizationKind): string {
    return `${environment.apiUrl}/api${kind.resource}`;
  }

  list(kind: OrganizationKind, query: ListQuery): Observable<PagedResult<OrganizationSummary>> {
    return this.http.get<PagedResult<OrganizationSummary>>(this.url(kind), {
      params: listParams(query),
    });
  }

  get(kind: OrganizationKind, id: string): Observable<OrganizationDetails> {
    return this.http.get<OrganizationDetails>(`${this.url(kind)}/${id}`);
  }

  save(kind: OrganizationKind, id: string | null, data: OrganizationData): Observable<unknown> {
    return id
      ? this.http.put(`${this.url(kind)}/${id}`, data)
      : this.http.post(this.url(kind), data);
  }

  delete(kind: OrganizationKind, id: string): Observable<unknown> {
    return this.http.delete(`${this.url(kind)}/${id}`);
  }

  units(): Observable<PagedResult<OrganizationSummary>> {
    const params = new HttpParams().set('pageSize', 100);
    return this.http.get<PagedResult<OrganizationSummary>>(this.url(UNITS), { params });
  }
}
