import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { UserForm } from './user-form';
import { UsersList } from './users-list';
import { ADMINISTRATOR_ROLE_ID, PROTECTED_ADMIN_ID } from './users.api';

const api = `${environment.apiUrl}/api`;
const user = {
  id: 'u1',
  firstName: 'Ana',
  lastName: 'Lima',
  email: 'ana@exemplo.com',
  position: 'Produtora',
  mustChangePassword: false,
  isAdmin: false,
  isActive: true,
  roles: [],
  units: [],
  teams: [],
  version: 'AAAAAAAAB9E=',
};

/** Administrador: todas as ações nos recursos usados pelas telas. */
function setup(id?: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'users', children: [] }]),
      provideHttpClient(),
      provideHttpClientTesting(),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap(id ? { id } : {}) } },
      },
    ],
  });
  const server = TestBed.inject(HttpTestingController);
  TestBed.inject(AccessService).load();
  const resources = [
    '/users',
    '/roles',
    '/units',
    '/teams',
    '/user-roles',
    '/user-units',
    '/user-teams',
  ];
  server.expectOne(`${api}/security/access`).flush({
    isAdministrator: true,
    menu: [],
    permissions: resources.flatMap((url) =>
      [1, 2, 3, 4, 5].map((securityActionId) => ({ url, securityActionId, scopeId: 4 })),
    ),
  });
  return server;
}

describe('Usuários', () => {
  it('não oferece bloquear nem excluir o Admin do sistema', async () => {
    const server = setup();
    const fixture = TestBed.createComponent(UsersList);
    const row = { name: 'x', email: 'x@x.com', position: 'x', isAdmin: false, isActive: true };
    server.expectOne(`${api}/users?page=1&pageSize=20`).flush({
      items: [
        { ...row, id: PROTECTED_ADMIN_ID },
        { ...row, id: 'u1' },
      ],
      totalCount: 2,
    });
    await fixture.whenStable();

    const rows = (fixture.nativeElement as HTMLElement).querySelectorAll('tr[mat-row]');
    expect(rows[0].querySelectorAll('button').length).toBe(0);
    expect(rows[1].querySelectorAll('button').length).toBe(2);
  });

  it('inclui sem senha enviando nulo', async () => {
    const server = setup();
    const fixture = TestBed.createComponent(UserForm);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    for (const name of ['firstName', 'lastName', 'email', 'position']) {
      const input = element.querySelector<HTMLInputElement>(`[formcontrolname=${name}]`)!;
      input.value = name === 'email' ? user.email : 'Ana';
      input.dispatchEvent(new Event('input'));
    }

    element.querySelector('form')!.dispatchEvent(new Event('submit'));

    const request = server.expectOne(`${api}/users`);
    expect(request.request.body).toMatchObject({ password: null, mustChangePassword: true });
  });

  it('grava várias unidades e equipes de um usuário novo, sem oferecer o perfil Administrador', async () => {
    const server = setup();
    const fixture = TestBed.createComponent(UserForm);
    await fixture.whenStable();
    const items = (...ids: string[]) => ({
      items: ids.map((id) => ({ id, name: id })),
      totalCount: ids.length,
    });
    server.expectOne(`${api}/roles?pageSize=100`).flush(items(ADMINISTRATOR_ROLE_ID, 'r1'));
    server.expectOne(`${api}/units?pageSize=100`).flush(items('un1', 'un2'));
    server.expectOne(`${api}/teams?pageSize=100`).flush(items('eq1', 'eq2'));
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    for (const name of ['firstName', 'lastName', 'email', 'position']) {
      const input = element.querySelector<HTMLInputElement>(`[formcontrolname=${name}]`)!;
      input.value = name === 'email' ? user.email : 'Ana';
      input.dispatchEvent(new Event('input'));
    }

    const offered: (string | undefined)[][] = [];
    for (const select of element.querySelectorAll<HTMLElement>('mat-select')) {
      select.click();
      await fixture.whenStable();
      const panel = document.getElementById(select.getAttribute('aria-controls')!)!;
      const options = [...panel.querySelectorAll<HTMLElement>('mat-option')];
      offered.push(options.map((x) => x.textContent?.trim()));
      options.forEach((option) => option.click());
      document.querySelector<HTMLElement>('.cdk-overlay-backdrop')!.click();
      await fixture.whenStable();
    }
    expect(offered).toEqual([['r1'], ['un1', 'un2'], ['eq1', 'eq2']]);

    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    server.expectOne(`${api}/users`).flush({ id: 'novo' });

    const sent: unknown[] = [];
    for (const resource of ['user-roles', 'user-units', 'user-units', 'user-teams', 'user-teams']) {
      const request = server.expectOne(`${api}/${resource}`);
      sent.push(request.request.body);
      request.flush({});
    }
    expect(sent).toEqual([
      { userId: 'novo', roleId: 'r1' },
      { userId: 'novo', unitId: 'un1' },
      { userId: 'novo', unitId: 'un2' },
      { userId: 'novo', businessTeamId: 'eq1' },
      { userId: 'novo', businessTeamId: 'eq2' },
    ]);
    server.verify();
  });
});
