import { MenuItem } from './access.models';
import { buildMenu } from './menu-tree';

const item = (id: string, module: string, parentId: string | null = null): MenuItem => ({
  id,
  parentId,
  module,
  resource: id,
  url: `/${id}`,
  icon: '',
  moduleIcon: '',
});

describe('buildMenu', () => {
  it('agrupa por módulo e põe os filhos no pai, na ordem recebida', () => {
    const menu = buildMenu([
      item('events', 'Eventos'),
      item('users', 'Administração'),
      item('user-roles', 'Administração', 'users'),
      item('units', 'Administração'),
      item('user-units', 'Administração', 'users'),
    ]);

    expect(menu.map((m) => m.name)).toEqual(['Eventos', 'Administração']);
    expect(menu[1].items.map((x) => x.id)).toEqual(['users', 'units']);
    expect(menu[1].items[0].children.map((x) => x.id)).toEqual(['user-roles', 'user-units']);
  });

  it('mantém o item cujo pai o usuário não pode ver', () => {
    const [module] = buildMenu([item('user-roles', 'Administração', 'users')]);

    expect(module.items.map((x) => x.id)).toEqual(['user-roles']);
  });
});
