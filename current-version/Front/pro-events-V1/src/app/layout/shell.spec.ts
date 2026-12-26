import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../environments/environment';
import { Shell } from './shell';

describe('Shell', () => {
  it('mostra somente os recursos do módulo escolhido no topo', async () => {
    await TestBed.configureTestingModule({
      imports: [Shell],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    const fixture = TestBed.createComponent(Shell);
    const item = (id: string, module: string, url: string) => ({
      id,
      parentId: null,
      module,
      resource: id,
      url,
      icon: 'event',
      moduleIcon: 'event',
    });

    TestBed.inject(HttpTestingController)
      .expectOne(`${environment.apiUrl}/api/security/access`)
      .flush({
        isAdministrator: false,
        menu: [
          item('Agenda', 'Eventos', '/events'),
          item('Usuários', 'Administração', '/users'),
          item('Unidades', 'Administração', '/units'),
          { ...item('Perfis do usuário', 'Administração', '/user-roles'), parentId: 'Usuários' },
        ],
        permissions: [],
      });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const links = () => [...element.querySelectorAll('nav a')].map((x) => x.getAttribute('href'));
    expect(links()).toEqual(['/home', '/events']);

    const select = element.querySelector<HTMLElement>('mat-select')!;
    select.click();
    await fixture.whenStable();
    const panel = document.getElementById(select.getAttribute('aria-controls')!)!;
    const options = [...panel.querySelectorAll<HTMLElement>('mat-option')];
    expect(options.length).toBe(2);
    options[1].click();
    await fixture.whenStable();

    expect(links()).toEqual(['/home', '/users', '/user-roles', '/units']);

    element.querySelector<HTMLButtonElement>('[aria-label="Recolher Usuários"]')!.click();
    await fixture.whenStable();
    expect(links()).toEqual(['/home', '/users', '/units']);
  });
});
