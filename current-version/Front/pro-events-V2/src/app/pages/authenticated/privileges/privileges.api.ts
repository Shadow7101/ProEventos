import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';
import { PrivilegeData, PRIVILEGES_RESOURCE } from '../roles/roles.api';

export interface PrivilegeSummary {
  id: string;
  roleId: string;
  roleName: string;
  resourceName: string;
  securityActionId: number;
  scopeId: number;
}

export interface PrivilegeDetails extends PrivilegeData {
  id: string;
  version: string;
}

@Injectable({ providedIn: 'root' })
export class PrivilegesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api${PRIVILEGES_RESOURCE}`;

  list(query: ListQuery): Observable<PagedResult<PrivilegeSummary>> {
    return this.http.get<PagedResult<PrivilegeSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<PrivilegeDetails> {
    return this.http.get<PrivilegeDetails>(`${this.url}/${id}`);
  }

  save(id: string | null, data: PrivilegeData): Observable<unknown> {
    return id ? this.http.put(`${this.url}/${id}`, data) : this.http.post(this.url, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
