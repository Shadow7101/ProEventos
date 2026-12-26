import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AccessService } from '../../../core/access/access.service';
import { EventForm } from './event-form';
import { EventsList } from './events-list';

const url = `${environment.apiUrl}/api/events`;
const event = {
  id: '1',
  name: 'Semana do .NET',
  location: 'Recife',
  startDate: '2027-03-10T19:00:00',
  endDate: null,
  capacity: 80,
  description: null,
  imageUrl: null,
  contactEmail: null,
  contactPhone: null,
  version: 'AAAAAAAAB9E=',
};

/** Carrega o menu e as permissões com as ações informadas sobre /events. */
function setup(actions: number[], id?: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'events', children: [] }]),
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
  server.expectOne(`${environment.apiUrl}/api/security/access`).flush({
    isAdministrator: false,
    menu: [],
    permissions: actions.map((securityActionId) => ({
      url: '/events',
      securityActionId,
      scopeId: 4,
    })),
  });
  return server;
}

const text = (element: unknown) => (element as HTMLElement).textContent ?? '';

describe('Eventos', () => {
  it('lista os eventos e só mostra o que o usuário pode fazer', async () => {
    const server = setup([1, 2]);
    const fixture = TestBed.createComponent(EventsList);
    server.expectOne(`${url}?page=1&pageSize=20`).flush({ items: [event], totalCount: 1 });
    await fixture.whenStable();

    expect(text(fixture.nativeElement)).toContain('Semana do .NET');
    expect(text(fixture.nativeElement)).toContain('2027, 19:00');
    expect(text(fixture.nativeElement)).not.toContain('Novo evento');
    expect((fixture.nativeElement as HTMLElement).querySelector('td button')).toBeNull();
  });

  it('altera enviando a versão lida e nulo nos campos vazios', async () => {
    const server = setup([1, 2, 4], '1');
    const fixture = TestBed.createComponent(EventForm);
    server.expectOne(`${url}/1`).flush(event);
    await fixture.whenStable();

    (fixture.nativeElement as HTMLElement)
      .querySelector('form')!
      .dispatchEvent(new Event('submit'));

    const request = server.expectOne(`${url}/1`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toMatchObject({
      version: event.version,
      startDate: '2027-03-10T19:00',
      endDate: null,
      contactEmail: null,
    });
  });

  it('sem permissão de alterar, apenas consulta', async () => {
    const server = setup([1, 2], '1');
    const fixture = TestBed.createComponent(EventForm);
    server.expectOne(`${url}/1`).flush(event);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('input')!.disabled).toBe(true);
    expect(element.querySelector('button[type=submit]')).toBeNull();
  });
});
