import { ACTIONS, SCOPES } from '../roles/permissions';

/** Escopos e ações são listas fixas, das quais a autorização depende: só consulta. */
export interface CatalogKind {
  resource: '/scopes' | '/security-actions';
  title: string;
  hint: string;
  /** Nomes em português; a API devolve o identificador em inglês. */
  names: readonly { id: number; name: string }[];
}

export const SCOPES_CATALOG: CatalogKind = {
  resource: '/scopes',
  title: 'Escopos',
  hint: 'Alcance de uma permissão, do menor para o maior. Cada um inclui os anteriores.',
  names: SCOPES,
};

export const ACTIONS_CATALOG: CatalogKind = {
  resource: '/security-actions',
  title: 'Ações',
  hint: 'O que uma permissão deixa fazer em um recurso.',
  names: ACTIONS,
};
