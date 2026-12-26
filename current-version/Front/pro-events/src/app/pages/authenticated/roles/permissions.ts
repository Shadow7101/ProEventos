import { concat, last, Observable, of, toArray } from 'rxjs';
import { Privilege, PrivilegeData, Resource, RolesApi } from './roles.api';

export const ACTIONS = [
  { id: 1, name: 'Listar' },
  { id: 2, name: 'Consultar' },
  { id: 3, name: 'Incluir' },
  { id: 4, name: 'Alterar' },
  { id: 5, name: 'Excluir' },
];

/** Do menor para o maior alcance; cada um inclui os anteriores. Zero é a ausência da permissão. */
export const SCOPES = [
  { id: 1, name: 'Próprio' },
  { id: 2, name: 'Equipe' },
  { id: 3, name: 'Unidade' },
  { id: 4, name: 'Empresa' },
];

/** Alcance escolhido por recurso e ação. */
export type Grid = Record<string, number>;

export const cell = (resourceId: string, actionId: number) => `${resourceId}:${actionId}`;

export const toGrid = (privileges: Privilege[]): Grid =>
  Object.fromEntries(privileges.map((x) => [cell(x.resourceId, x.securityActionId), x.scopeId]));

/** Grava somente a diferença entre o que o perfil tem e a grade, uma chamada de cada vez. */
export function savePermissions(
  api: RolesApi,
  roleId: string,
  current: Privilege[],
  resources: Resource[],
  grid: Grid,
): Observable<unknown> {
  const existing = new Map(current.map((x) => [cell(x.resourceId, x.securityActionId), x]));
  const calls: Observable<unknown>[] = [];

  for (const resource of resources) {
    for (const action of ACTIONS) {
      const key = cell(resource.id, action.id);
      const before = existing.get(key);
      const scopeId = grid[key] ?? 0;
      if (scopeId === (before?.scopeId ?? 0)) continue;

      const data: PrivilegeData = {
        roleId,
        resourceId: resource.id,
        securityActionId: action.id,
        scopeId,
      };
      if (!before) calls.push(api.grant(data));
      else if (!scopeId) calls.push(api.revoke(before.id));
      else calls.push(api.changeScope(before.id, { ...data, version: before.version }));
    }
  }

  return calls.length ? concat(...calls).pipe(toArray(), last()) : of([]);
}
