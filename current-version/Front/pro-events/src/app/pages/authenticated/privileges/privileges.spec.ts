import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { PrivilegeDialog } from './privilege-dialog';

const api = `${environment.apiUrl}/api`;

describe('Permissões', () => {
  it('altera a permissão enviando a versão lida', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MAT_DIALOG_DATA, useValue: { id: 'p1' } },
        { provide: MatDialogRef, useValue: { close: vi.fn() } },
      ],
    });
    const server = TestBed.inject(HttpTestingController);
    TestBed.inject(AccessService).load();
    server.expectOne(`${api}/security/access`).flush({
      isAdministrator: true,
      menu: [],
      permissions: [{ url: '/privileges', securityActionId: 4, scopeId: 4 }],
    });

    const fixture = TestBed.createComponent(PrivilegeDialog);
    server.expectOne(`${api}/roles?page=1&pageSize=100`).flush({ items: [], totalCount: 0 });
    server.expectOne(`${api}/resources?pageSize=100`).flush({ items: [], totalCount: 0 });
    const privilege = {
      roleId: 'r1',
      resourceId: 'x1',
      securityActionId: 1,
      scopeId: 2,
      version: 'v1',
    };
    server.expectOne(`${api}/privileges/p1`).flush({ ...privilege, id: 'p1' });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const request = server.expectOne(`${api}/privileges/p1`).request;
    expect(request.method).toBe('PUT');
    expect(request.body).toEqual(privilege);
  });
});
