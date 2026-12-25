import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { EventoDetalhe } from './evento-detalhe';

describe('EventoDetalhe', () => {
  let fixture: ComponentFixture<EventoDetalhe>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const evento = {
    id: 7,
    tema: 'Angular 22',
    local: 'São Paulo',
    dataEvento: '25/12/2026 14:30:00',
    qtdPessoas: 100,
    imagemURL: 'capa.png',
    telefone: '1199999999',
    email: 'a@b.com',
  };
  const lote = {
    id: 3,
    nome: 'primeiro',
    preco: 10.5,
    quantidade: 20,
    dataInicio: '01/12/2026 00:00:00',
    dataFim: null,
  };

  async function criar(id?: number) {
    await TestBed.configureTestingModule({
      imports: [EventoDetalhe],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap(id ? { id } : {}) } },
        },
      ],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EventoDetalhe);
    element = fixture.nativeElement;
    await fixture.whenStable();
  }

  afterEach(() => http.verify());

  const request = (path: string, method = 'GET') =>
    http.expectOne((r) => r.url.endsWith(path) && r.method === method);
  const campo = (id: string) => element.querySelector<HTMLInputElement>(`#${id}`)!;

  async function editar() {
    await criar(7);
    request('api/eventos/7').flush(evento);
    request('api/lotes/7').flush([lote]);
    await fixture.whenStable();
    request('redesSociais/evento/7').flush([]);
    await fixture.whenStable();
  }

  function preencher(valores: Record<string, string>) {
    for (const [id, value] of Object.entries(valores)) {
      campo(id).value = value;
      campo(id).dispatchEvent(new Event('input'));
    }
  }

  const enviar = () => element.querySelector('#formEvento')!.dispatchEvent(new Event('submit'));

  it('should create a new event and open its detail', async () => {
    await criar();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(element.textContent).not.toContain('Lotes do Evento');

    preencher({
      tema: 'Angular 22',
      local: 'Recife',
      dataEvento: '2026-12-25T14:30',
      qtdPessoas: '50',
      telefone: '8199999999',
      email: 'a@b.com',
    });
    enviar();

    const post = request('api/eventos', 'POST');
    expect(post.request.body.dataEvento).toBe('2026-12-25T14:30');
    expect(post.request.body.qtdPessoas).toBe(50);
    post.flush({ id: 9 });

    expect(navigate).toHaveBeenCalledWith(['/eventos/detalhe', 9]);
  });

  it('should load the event and keep its image when saving', async () => {
    await editar();

    expect(campo('dataEvento').value).toBe('2026-12-25T14:30');
    expect(campo('nome0').value).toBe('primeiro');
    expect(campo('dataInicio0').value).toBe('2026-12-01');
    enviar();

    const put = request('api/eventos/7', 'PUT');
    expect(put.request.body.imagemURL).toBe('capa.png');
    expect(put.request.body.lotes).toBeUndefined();
    put.flush(evento);
  });

  it('should save the lots sending empty dates as null', async () => {
    await editar();
    const salvar = [...element.querySelectorAll('button')].find(
      (botao) => botao.textContent?.trim() === 'Salvar Lotes',
    )!;
    salvar.click();

    const put = request('api/lotes/7', 'PUT');
    expect(put.request.body).toEqual([
      { ...lote, dataInicio: '2026-12-01', dataFim: null, eventoId: 7 },
    ]);
    put.flush([lote]);
  });
});
