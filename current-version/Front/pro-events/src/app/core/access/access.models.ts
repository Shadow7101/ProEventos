/** Item de GET /api/security/access, já filtrado pelo que o usuário pode listar. */
export interface MenuItem {
  id: string;
  parentId: string | null;
  module: string;
  resource: string;
  url: string;
  icon: string;
  moduleIcon: string;
}

export interface Permission {
  resourceId: string;
  url: string;
  securityActionId: number;
  scopeId: number;
}

export interface UserAccess {
  isAdministrator: boolean;
  menu: MenuItem[];
  permissions: Permission[];
}
