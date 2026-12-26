import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

export const ROLES_RESOURCE = '/roles';
export const PRIVILEGES_RESOURCE = '/privileges';
export const RESOURCES_RESOURCE = '/resources';

/** Acesso total, imutável: o mesmo id de ProtectedAccounts no back-end. */
export const ADMINISTRATOR_ROLE_ID = '7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a01';

export interface RoleSummary {
  id: string;
  name: string;
}

export interface RoleData {
  name: string;
  description: string | null;
  isSystem: boolean;
  version?: string;
}

export interface Privilege {
  id: string;
  resourceId: string;
  securityActionId: number;
  scopeId: number;
  version: string;
}

export interface RoleDetails extends RoleData {
  id: string;
  version: string;
  privileges: Privilege[];
}

export interface Resource {
  id: string;
  name: string;
  url: string;
  moduleName: string;
}

export interface PrivilegeData {
  roleId: string;
  resourceId: string;
  securityActionId: number;
  scopeId: number;
  version?: string;
}

@Injectable({ providedIn: 'root' })
export class RolesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/roles`;
  private readonly privileges = `${environment.apiUrl}/api/privileges`;

  list(query: ListQuery): Observable<PagedResult<RoleSummary>> {
    return this.http.get<PagedResult<RoleSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<RoleDetails> {
    return this.http.get<RoleDetails>(`${this.url}/${id}`);
  }

  create(data: RoleData): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(this.url, data);
  }

  update(id: string, data: RoleData): Observable<unknown> {
    return this.http.put(`${this.url}/${id}`, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }

  resources(): Observable<PagedResult<Resource>> {
    const params = new HttpParams().set('pageSize', 100);
    return this.http.get<PagedResult<Resource>>(`${environment.apiUrl}/api/resources`, { params });
  }

  grant(data: PrivilegeData): Observable<unknown> {
    return this.http.post(this.privileges, data);
  }

  changeScope(id: string, data: PrivilegeData): Observable<unknown> {
    return this.http.put(`${this.privileges}/${id}`, data);
  }

  revoke(id: string): Observable<unknown> {
    return this.http.delete(`${this.privileges}/${id}`);
  }
}
