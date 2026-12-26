import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { CatalogList } from './catalog-list';
import { SCOPES_CATALOG } from './catalog.kinds';

describe('Escopos', () => {
  it('mostra o nome em português e a descrição', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { data: { kind: SCOPES_CATALOG } } } },
      ],
    });
    const fixture = TestBed.createComponent(CatalogList);
    TestBed.inject(HttpTestingController)
      .expectOne(`${environment.apiUrl}/api/scopes`)
      .flush({
        items: [{ id: 2, name: 'Team', description: 'Registros da mesma equipe' }],
        totalCount: 1,
      });
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Equipe');
    expect(text).toContain('Registros da mesma equipe');
  });
});
