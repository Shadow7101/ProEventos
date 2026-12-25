import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PalestranteDetalhe } from './palestrante-detalhe';

describe('PalestranteDetalhe', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [PalestranteDetalhe],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    expect(TestBed.createComponent(PalestranteDetalhe).componentInstance).toBeTruthy();
  });
});
