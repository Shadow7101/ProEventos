import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

export const MODULES_RESOURCE = '/modules';

export interface ModuleSummary {
  id: string;
  name: string;
  icon: string | null;
  displayOrder: number;
}

export interface ModuleData {
  name: string;
  description: string | null;
  icon: string | null;
  displayOrder: number;
  version?: string;
}

export interface ModuleDetails extends ModuleData {
  id: string;
  version: string;
  resources: { id: string; name: string }[];
}

@Injectable({ providedIn: 'root' })
export class ModulesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api${MODULES_RESOURCE}`;

  list(query: ListQuery): Observable<PagedResult<ModuleSummary>> {
    return this.http.get<PagedResult<ModuleSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<ModuleDetails> {
    return this.http.get<ModuleDetails>(`${this.url}/${id}`);
  }

  save(id: string | null, data: ModuleData): Observable<unknown> {
    return id ? this.http.put(`${this.url}/${id}`, data) : this.http.post(this.url, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
