import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Login } from './login';

describe('Login', () => {
  let fixture: ComponentFixture<Login>;
  let element: HTMLElement;
  let http: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Login);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  async function submit() {
    for (const [id, value] of [['username', 'teste'], ['password', '1234']]) {
      const input = element.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    return http.expectOne((request) => request.url.endsWith('api/account/login'));
  }

  it('should save the user and go to the dashboard', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);

    const request = await submit();
    expect(request.request.body).toEqual({ userName: 'teste', password: '1234' });
    request.flush({ userName: 'teste', token: 'abc' });

    expect(JSON.parse(localStorage.getItem('user')!).token).toBe('abc');
    expect(navigate).toHaveBeenCalledWith('/dashboard');
  });

  it('should show a message on invalid credentials', async () => {
    (await submit()).flush('', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();

    expect(element.querySelector('.alert')?.textContent).toContain('Usuário ou senha inválido');
    expect(localStorage.getItem('user')).toBeNull();
  });
});
