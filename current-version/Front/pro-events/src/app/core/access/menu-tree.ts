import { MenuItem } from './access.models';

export interface MenuNode extends MenuItem {
  children: MenuNode[];
}

export interface MenuModule {
  name: string;
  icon: string;
  items: MenuNode[];
}

/** Agrupa por módulo e monta a árvore pelo recurso pai, mantendo a ordem enviada pela API. */
export function buildMenu(menu: MenuItem[]): MenuModule[] {
  const nodes = new Map<string, MenuNode>(menu.map((item) => [item.id, { ...item, children: [] }]));
  const modules = new Map<string, MenuModule>();

  for (const node of nodes.values()) {
    let module = modules.get(node.module);
    if (!module) {
      module = { name: node.module, icon: node.moduleIcon, items: [] };
      modules.set(node.module, module);
    }

    // Sem acesso ao pai, o item aparece no primeiro nível.
    const parent = node.parentId ? nodes.get(node.parentId) : undefined;
    (parent?.children ?? module.items).push(node);
  }

  return [...modules.values()];
}
