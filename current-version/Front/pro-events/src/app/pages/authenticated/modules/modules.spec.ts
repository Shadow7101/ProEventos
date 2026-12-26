import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { ModuleDialog } from './module-dialog';

const api = `${environment.apiUrl}/api`;

describe('Módulos', () => {
  it('altera o módulo enviando a versão lida', async () => {
    const close = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MAT_DIALOG_DATA, useValue: { id: 'm1' } },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const server = TestBed.inject(HttpTestingController);
    TestBed.inject(AccessService).load();
    server.expectOne(`${api}/security/access`).flush({
      isAdministrator: true,
      menu: [],
      permissions: [{ url: '/modules', securityActionId: 4, scopeId: 4 }],
    });

    const fixture = TestBed.createComponent(ModuleDialog);
    server.expectOne(`${api}/modules/m1`).flush({
      id: 'm1',
      name: 'Eventos',
      description: '',
      icon: 'event',
      displayOrder: 1,
      resources: [{ id: 'r1', name: 'Agenda' }],
      version: 'v1',
    });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Recursos: Agenda');
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const request = server.expectOne(`${api}/modules/m1`).request;
    expect(request.method).toBe('PUT');
    expect(request.body).toEqual({
      name: 'Eventos',
      icon: 'event',
      displayOrder: 1,
      description: null,
      version: 'v1',
    });
  });
});
