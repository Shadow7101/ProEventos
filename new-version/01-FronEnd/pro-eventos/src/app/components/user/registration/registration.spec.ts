import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Registration } from './registration';

describe('Registration', () => {
  let fixture: ComponentFixture<Registration>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const user = {
    primeiroNome: 'Ana',
    ultimoNome: 'Silva',
    email: 'ana@exemplo.com',
    userName: 'ana',
    password: '1234',
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Registration],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Registration);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  async function fill(values: Record<string, string>) {
    for (const [id, value] of Object.entries(values)) {
      const input = element.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
      input.dispatchEvent(new Event('blur'));
    }
    await fixture.whenStable();
  }

  const button = () => element.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const submit = () => element.querySelector('form')!.dispatchEvent(new Event('submit'));

  it('should block the submit when the passwords differ', async () => {
    await fill({ ...user, confirmePassword: '4321' });

    expect(button().disabled).toBe(true);
    expect(element.querySelector('#confirmePassword')!.classList).toContain('is-invalid');
  });

  it('should register and go to the dashboard', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    await fill({ ...user, confirmePassword: '1234' });
    expect(button().disabled).toBe(false);

    submit();
    const request = http.expectOne((r) => r.url.endsWith('api/account/register'));
    expect(request.request.body).toEqual(user);
    request.flush({ userName: 'ana', token: 'abc' });

    expect(localStorage.getItem('user')).toContain('abc');
    expect(navigate).toHaveBeenCalledWith('/dashboard');
  });

  it('should show the API error message', async () => {
    await fill({ ...user, confirmePassword: '1234' });

    submit();
    http
      .expectOne((r) => r.url.endsWith('api/account/register'))
      .flush('Usuário já existe', { status: 400, statusText: 'Bad Request' });
    await fixture.whenStable();

    expect(element.querySelector('.alert')?.textContent).toContain('Usuário já existe');
  });
});
