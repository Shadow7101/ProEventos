import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { EventoLista } from './evento-lista';

describe('EventoLista', () => {
  let fixture: ComponentFixture<EventoLista>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const evento = {
    id: 7,
    tema: 'Angular 22',
    local: 'São Paulo',
    dataEvento: '25/12/2026 14:30:00',
    qtdPessoas: 100,
    imagemURL: null,
    lotes: [{ nome: 'primeiro' }],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventoLista],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    // Sem animação o modal fecha na hora, antes de o teste ser desmontado.
    TestBed.inject(NgbConfig).animation = false;
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EventoLista);
    element = fixture.nativeElement;
  });

  afterEach(() => {
    vi.useRealTimers();
    http.verify();
  });

  const get = () => http.expectOne((r) => r.url.endsWith('api/eventos') && r.method === 'GET');

  async function responder(eventos: object[], totalItems = eventos.length) {
    get().flush(eventos, { headers: { Pagination: JSON.stringify({ totalItems }) } });
    await fixture.whenStable();
  }

  it('should list the events', async () => {
    await responder([evento]);

    const linha = element.querySelector('tbody tr')!.textContent;
    expect(linha).toContain('Angular 22');
    expect(linha).toContain('25/12/2026 02:30 PM');
    expect(linha).toContain('PRIMEIRO');
    expect(element.querySelector('img')!.getAttribute('src')).toBe('semImagem.jpeg');
  });

  it('should show a message when there are no events', async () => {
    await responder([]);

    expect(element.textContent).toContain('Nenhum evento encontrado!');
  });

  it('should filter after the user stops typing', async () => {
    await responder([evento]);
    vi.useFakeTimers();

    const filtro = element.querySelector<HTMLInputElement>('#filtro')!;
    filtro.value = 'ang';
    filtro.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(1000);

    const request = get();
    expect(request.request.params.get('term')).toBe('ang');
    expect(request.request.params.get('pageNumber')).toBe('1');
    request.flush([]);
  });

  it('should open the detail when a row is clicked', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await responder([evento]);

    element.querySelector<HTMLElement>('tbody tr')!.click();

    expect(navigate).toHaveBeenCalledWith(['/eventos/detalhe', 7]);
  });

  it('should delete only after the confirmation', async () => {
    await responder([evento]);
    element.querySelector<HTMLElement>('tbody button')!.click();
    await fixture.whenStable();
    http.expectNone((r) => r.method === 'DELETE');

    const sim = [...document.querySelectorAll<HTMLElement>('.modal-body button')].find(
      (botao) => botao.textContent?.trim() === 'Sim',
    )!;
    sim.click();
    await new Promise((resolve) => setTimeout(resolve));

    http.expectOne((r) => r.url.endsWith('api/eventos/7')).flush({ message: 'Deletado' });
    await responder([]);
  });
});
