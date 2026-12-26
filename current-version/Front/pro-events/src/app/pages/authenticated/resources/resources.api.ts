import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

export const RESOURCES_URL = '/resources';

export interface ResourceSummary {
  id: string;
  name: string;
  url: string;
  icon: string | null;
  moduleId: string;
  moduleName: string;
  parentId: string | null;
  isSystem: boolean;
}

export interface ResourceData {
  moduleId: string;
  parentId: string | null;
  name: string;
  url: string;
  icon: string | null;
  displayOrder: number;
  isMenu: boolean;
  isFeatureEnabled: boolean;
  version?: string;
}

export interface ResourceDetails extends ResourceData {
  id: string;
  version: string;
  isSystem: boolean;
}

@Injectable({ providedIn: 'root' })
export class ResourcesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api${RESOURCES_URL}`;

  list(query: ListQuery): Observable<PagedResult<ResourceSummary>> {
    return this.http.get<PagedResult<ResourceSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<ResourceDetails> {
    return this.http.get<ResourceDetails>(`${this.url}/${id}`);
  }

  save(id: string | null, data: ResourceData): Observable<unknown> {
    return id ? this.http.put(`${this.url}/${id}`, data) : this.http.post(this.url, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
