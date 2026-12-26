import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { ResourceDialog } from './resource-dialog';

const api = `${environment.apiUrl}/api`;
const list = 'page=1&pageSize=100';

describe('Recursos', () => {
  it('mantém o endereço de um recurso de sistema ao gravar', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MAT_DIALOG_DATA, useValue: { id: 'r1' } },
        { provide: MatDialogRef, useValue: { close: vi.fn() } },
      ],
    });
    const server = TestBed.inject(HttpTestingController);
    TestBed.inject(AccessService).load();
    server.expectOne(`${api}/security/access`).flush({
      isAdministrator: true,
      menu: [],
      permissions: [{ url: '/resources', securityActionId: 4, scopeId: 4 }],
    });

    const fixture = TestBed.createComponent(ResourceDialog);
    server.expectOne(`${api}/modules?${list}`).flush({ items: [], totalCount: 0 });
    server.expectOne(`${api}/resources?${list}`).flush({ items: [], totalCount: 0 });
    const resource = {
      moduleId: 'm1',
      parentId: null,
      name: 'Usuários',
      url: '/users',
      icon: 'group',
      displayOrder: 1,
      isMenu: true,
      isFeatureEnabled: true,
      version: 'v1',
    };
    server.expectOne(`${api}/resources/r1`).flush({ ...resource, id: 'r1', isSystem: true });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector<HTMLInputElement>('[formcontrolname=url]')!.disabled).toBe(true);
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const request = server.expectOne(`${api}/resources/r1`).request;
    expect(request.method).toBe('PUT');
    expect(request.body).toEqual(resource);
  });

  it('oferece como pai os recursos do módulo escolhido ao incluir', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MAT_DIALOG_DATA, useValue: { id: null } },
        { provide: MatDialogRef, useValue: { close: vi.fn() } },
      ],
    });
    const server = TestBed.inject(HttpTestingController);
    TestBed.inject(AccessService).load();
    server.expectOne(`${api}/security/access`).flush({
      isAdministrator: true,
      menu: [],
      permissions: [{ url: '/resources', securityActionId: 3, scopeId: 4 }],
    });

    const fixture = TestBed.createComponent(ResourceDialog);
    server.expectOne(`${api}/modules?${list}`).flush({
      items: [{ id: 'm1', name: 'Administração' }],
      totalCount: 1,
    });
    server.expectOne(`${api}/resources?${list}`).flush({
      items: [
        { id: 'r1', name: 'Usuários', moduleId: 'm1', parentId: null },
        { id: 'r2', name: 'Eventos', moduleId: 'm2', parentId: null },
      ],
      totalCount: 2,
    });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const open = async (name: string) => {
      const select = element.querySelector<HTMLElement>(`mat-select[formcontrolname=${name}]`)!;
      select.click();
      await fixture.whenStable();
      const panel = document.getElementById(select.getAttribute('aria-controls')!)!;
      return [...panel.querySelectorAll<HTMLElement>('mat-option')];
    };
    (await open('moduleId'))[0].click();
    await fixture.whenStable();

    const parents = (await open('parentId')).map((x) => x.textContent!.trim());
    expect(parents).toEqual(['Nenhum', 'Usuários']);
  });
});
