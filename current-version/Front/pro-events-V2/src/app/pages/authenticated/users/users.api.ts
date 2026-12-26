import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ListQuery, listParams, PagedResult } from '../../../core/list';

export const USERS_RESOURCE = '/users';

/** Os mesmos ids de ProtectedAccounts no back-end. */
export const PROTECTED_ADMIN_ID = 'da304dc7-e3fd-49e2-81c6-697a414ede45';
export const ADMINISTRATOR_ROLE_ID = '7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a01';

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  position: string;
  isAdmin: boolean;
  /** Falso quando a conta está bloqueada. */
  isActive: boolean;
}

export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  password: string | null;
  mustChangePassword: boolean;
  isAdmin: boolean;
  version?: string;
}

export interface Item {
  id: string;
  name: string;
}

export interface UserDetails extends Omit<UserData, 'password' | 'version'> {
  id: string;
  isActive: boolean;
  roles: Item[];
  units: Item[];
  teams: Item[];
  version: string;
}

/** Um tipo de vínculo do usuário: onde gravar, de onde vêm as opções e qual permissão vale. */
export interface LinkKind {
  key: 'roles' | 'units' | 'teams';
  label: string;
  resource: string;
  optionsResource: string;
  idField: string;
}

export const LINK_KINDS: LinkKind[] = [
  {
    key: 'roles',
    label: 'Perfis',
    resource: '/user-roles',
    optionsResource: '/roles',
    idField: 'roleId',
  },
  {
    key: 'units',
    label: 'Unidades',
    resource: '/user-units',
    optionsResource: '/units',
    idField: 'unitId',
  },
  {
    key: 'teams',
    label: 'Equipes',
    resource: '/user-teams',
    optionsResource: '/teams',
    idField: 'businessTeamId',
  },
];

@Injectable({ providedIn: 'root' })
export class UsersApi {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api`;
  private readonly url = `${this.base}/users`;

  list(query: ListQuery): Observable<PagedResult<UserSummary>> {
    return this.http.get<PagedResult<UserSummary>>(this.url, { params: listParams(query) });
  }

  get(id: string): Observable<UserDetails> {
    return this.http.get<UserDetails>(`${this.url}/${id}`);
  }

  create(data: UserData): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(this.url, data);
  }

  update(id: string, data: UserData): Observable<unknown> {
    return this.http.put(`${this.url}/${id}`, data);
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }

  setBlocked(id: string, blocked: boolean): Observable<unknown> {
    return this.http.post(`${this.url}/${id}/${blocked ? 'block' : 'unblock'}`, null);
  }

  /** Opções para vincular. As equipes trazem o nome da unidade. */
  options(kind: LinkKind): Observable<Item[]> {
    const params = new HttpParams().set('pageSize', 100);
    return this.http
      .get<PagedResult<Item & { unitName?: string }>>(`${this.base}${kind.optionsResource}`, {
        params,
      })
      .pipe(
        map((result) =>
          result.items.map((x) => ({
            id: x.id,
            name: x.unitName ? `${x.name} (${x.unitName})` : x.name,
          })),
        ),
      );
  }

  link(kind: LinkKind, userId: string, targetId: string): Observable<unknown> {
    return this.http.post(`${this.base}${kind.resource}`, { userId, [kind.idField]: targetId });
  }

  unlink(kind: LinkKind, userId: string, targetId: string): Observable<unknown> {
    return this.http.delete(`${this.base}${kind.resource}/${userId}/${targetId}`);
  }
}
