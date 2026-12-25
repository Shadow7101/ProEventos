import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { jwtInterceptor } from '../../../interceptors/jwt.interceptor';
import { Profile } from './profile';

describe('Profile', () => {
  let fixture: ComponentFixture<Profile>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const usuario = {
    userName: 'ana',
    imagemURL: null,
    titulo: 'Bacharel',
    primeiroNome: 'Ana',
    ultimoNome: 'Silva',
    email: 'ana@exemplo.com',
    phoneNumber: '1199999999',
    descricao: 'Dev',
    funcao: 'Participante',
    password: null,
  };

  beforeEach(async () => {
    localStorage.setItem('user', JSON.stringify({ userName: 'ana', token: 'abc' }));
    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideHttpClient(withInterceptors([jwtInterceptor])),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Profile);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  const request = (path: string, method: string) =>
    http.expectOne((r) => r.url.endsWith(path) && r.method === method);

  async function load(dados: object) {
    const get = request('account/getUser', 'GET');
    expect(get.request.headers.get('Authorization')).toBe('Bearer abc');
    get.flush(dados);
    await fixture.whenStable();
  }

  const save = () => element.querySelector('form')!.dispatchEvent(new Event('submit'));

  it('should show the loaded user without the speaker tabs', async () => {
    await load(usuario);

    expect(element.textContent).toContain('@ana');
    expect(element.querySelector<HTMLInputElement>('#primeiroNome')!.value).toBe('Ana');
    expect(element.querySelectorAll('[ngbNavLink]').length).toBe(1);
  });

  it('should save without sending an empty password', async () => {
    await load(usuario);
    save();

    const put = request('account/updateUser', 'PUT');
    expect(put.request.body.password).toBeUndefined();
    expect(put.request.body.primeiroNome).toBe('Ana');
    put.flush({ userName: 'ana', token: 'novo' });

    expect(localStorage.getItem('user')).toContain('novo');
  });

  it('should create the speaker before showing the speaker tabs', async () => {
    await load(usuario);
    const funcao = element.querySelector<HTMLSelectElement>('#funcao')!;
    funcao.value = 'Palestrante';
    funcao.dispatchEvent(new Event('change'));
    save();

    request('api/palestrantes', 'POST').flush({ id: 1 });
    request('account/updateUser', 'PUT').flush({ userName: 'ana', token: 'abc' });
    await fixture.whenStable();

    expect(element.querySelectorAll('[ngbNavLink]').length).toBe(3);
    request('api/palestrantes', 'GET').flush({ id: 1, miniCurriculo: 'x' });
    request('redesSociais/palestrante', 'GET').flush([]);
  });

  it('should log out when the API rejects the token', () => {
    request('account/getUser', 'GET').flush('', { status: 401, statusText: 'Unauthorized' });

    expect(localStorage.getItem('user')).toBeNull();
  });
});
