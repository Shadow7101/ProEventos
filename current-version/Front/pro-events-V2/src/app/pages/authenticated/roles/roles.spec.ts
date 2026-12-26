import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { RoleForm } from './role-form';
import { ADMINISTRATOR_ROLE_ID } from './roles.api';

const api = `${environment.apiUrl}/api`;
const role = {
  id: 'r1',
  name: 'Produção',
  description: '',
  isSystem: false,
  version: 'v1',
  privileges: [
    { id: 'p1', resourceId: 'ev', securityActionId: 1, scopeId: 1, version: 'a' },
    { id: 'p2', resourceId: 'ev', securityActionId: 2, scopeId: 1, version: 'b' },
  ],
};

function setup(id: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'roles', children: [] }]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id }) } } },
    ],
  });
  const server = TestBed.inject(HttpTestingController);
  TestBed.inject(AccessService).load();
  server.expectOne(`${api}/security/access`).flush({
    isAdministrator: true,
    menu: [],
    permissions: ['/roles', '/resources', '/privileges'].flatMap((url) =>
      [1, 2, 3, 4, 5].map((securityActionId) => ({ url, securityActionId, scopeId: 4 })),
    ),
  });
  return server;
}

describe('Perfis', () => {
  it('grava somente o que mudou na grade', async () => {
    const server = setup('r1');
    const fixture = TestBed.createComponent(RoleForm);
    server.expectOne(`${api}/roles/r1`).flush(role);
    await fixture.whenStable();
    server.expectOne(`${api}/resources?pageSize=100`).flush({
      items: [{ id: 'ev', name: 'Eventos', url: '/events', moduleName: 'Eventos' }],
      totalCount: 1,
    });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const choose = (action: number, value: string) => {
      const select = element.querySelector<HTMLSelectElement>(`[data-cell="/events:${action}"]`)!;
      select.value = value;
      select.dispatchEvent(new Event('change'));
    };
    choose(1, '3'); // muda o alcance
    choose(2, '0'); // retira
    choose(3, '1'); // concede
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    server.expectOne(`${api}/roles/r1`).flush(null);

    const grant = { roleId: 'r1', resourceId: 'ev' };
    const change = server.expectOne(`${api}/privileges/p1`);
    expect(change.request.body).toEqual({
      ...grant,
      securityActionId: 1,
      scopeId: 3,
      version: 'a',
    });
    change.flush(null);
    const revoke = server.expectOne(`${api}/privileges/p2`);
    expect(revoke.request.method).toBe('DELETE');
    revoke.flush(null);
    const create = server.expectOne(`${api}/privileges`);
    expect(create.request.body).toEqual({ ...grant, securityActionId: 3, scopeId: 1 });
    create.flush({});

    server.expectOne(`${api}/security/access`); // o menu é recarregado
    server.verify({ ignoreCancelled: true });
  });

  it('não permite alterar o perfil Administrador', async () => {
    const server = setup(ADMINISTRATOR_ROLE_ID);
    const fixture = TestBed.createComponent(RoleForm);
    server
      .expectOne(`${api}/roles/${ADMINISTRATOR_ROLE_ID}`)
      .flush({ ...role, id: ADMINISTRATOR_ROLE_ID, privileges: [] });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('button[type=submit]')).toBeNull();
    expect(element.querySelector('table')).toBeNull();
    server.verify();
  });
});
