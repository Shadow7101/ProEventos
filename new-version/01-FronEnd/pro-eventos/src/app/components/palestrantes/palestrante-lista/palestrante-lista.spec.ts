import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PalestranteLista } from './palestrante-lista';

describe('PalestranteLista', () => {
  let fixture: ComponentFixture<PalestranteLista>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const palestrante = {
    id: 1,
    miniCurriculo: 'Especialista em Angular',
    user: { userName: 'ana', primeiroNome: 'Ana', ultimoNome: 'Silva', imagemURL: null },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestranteLista],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PalestranteLista);
    element = fixture.nativeElement;
  });

  afterEach(() => {
    vi.useRealTimers();
    http.verify();
  });

  const get = () => http.expectOne((r) => r.url.endsWith('api/palestrantes/all'));

  async function responder(palestrantes: object[]) {
    get().flush(palestrantes, {
      headers: { Pagination: JSON.stringify({ totalItems: palestrantes.length }) },
    });
    await fixture.whenStable();
  }

  it('should list the speakers', async () => {
    await responder([palestrante]);

    expect(element.textContent).toContain('@ana');
    expect(element.textContent).toContain('Especialista em Angular');
    expect(element.querySelector('img')!.getAttribute('src')).toBe('perfil.png');
  });

  it('should show a message when there are no speakers', async () => {
    await responder([]);

    expect(element.textContent).toContain('Nenhum palestrante encontrado!');
  });

  it('should filter after the user stops typing', async () => {
    await responder([palestrante]);
    vi.useFakeTimers();

    const filtro = element.querySelector<HTMLInputElement>('#filtro')!;
    filtro.value = 'ana';
    filtro.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(1000);

    const request = get();
    expect(request.request.params.get('term')).toBe('ana');
    expect(request.request.params.get('pageNumber')).toBe('1');
    request.flush([]);
  });
});
