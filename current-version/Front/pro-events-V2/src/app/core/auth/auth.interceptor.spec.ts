import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { authInterceptor } from './auth.interceptor';
import { AuthService, REFRESH_TOKEN_KEY } from './auth.service';

const api = (path: string) => `${environment.apiUrl}/api/${path}`;
const session = (n: number) => ({
  accessToken: `access-${n}`,
  refreshToken: `refresh-${n}`,
  user: { firstName: 'Ana', mustChangePassword: false },
});
const unauthorized = { status: 401, statusText: 'Unauthorized' };

describe('authInterceptor', () => {
  let http: HttpClient;
  let server: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'login', children: [] }]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    server = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);

    auth.login('ana@exemplo.com', 'Senha@123').subscribe();
    server.expectOne(api('auth/login')).flush(session(1));
  });

  afterEach(() => server.verify());

  it('envia o token somente para a API', () => {
    http.get(api('events')).subscribe();
    http.get('https://outro.exemplo.com/dados').subscribe();

    expect(server.expectOne(api('events')).request.headers.get('Authorization')).toBe(
      'Bearer access-1',
    );
    expect(
      server.expectOne('https://outro.exemplo.com/dados').request.headers.has('Authorization'),
    ).toBe(false);
  });

  it('renova a sessão uma única vez e repete as chamadas recusadas', () => {
    const results: unknown[] = [];
    http.get(api('events')).subscribe((x) => results.push(x));
    http.get(api('units')).subscribe((x) => results.push(x));
    server.expectOne(api('events')).flush(null, unauthorized);
    server.expectOne(api('units')).flush(null, unauthorized);

    server.expectOne(api('auth/refresh')).flush(session(2));

    for (const path of ['events', 'units']) {
      const retry = server.expectOne(api(path));
      expect(retry.request.headers.get('Authorization')).toBe('Bearer access-2');
      retry.flush(path);
    }
    expect(results).toEqual(['events', 'units']);
    expect(sessionStorage.getItem(REFRESH_TOKEN_KEY)).toBe('refresh-2');
  });

  it('encerra a sessão quando a renovação é recusada', () => {
    let failed = false;
    http.get(api('events')).subscribe({ error: () => (failed = true) });
    server.expectOne(api('events')).flush(null, unauthorized);
    server.expectOne(api('auth/refresh')).flush(null, unauthorized);

    expect(failed).toBe(true);
    expect(auth.isAuthenticated()).toBe(false);
    expect(sessionStorage.getItem(REFRESH_TOKEN_KEY)).toBeNull();
  });
});
