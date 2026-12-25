import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RedesSociais } from './redes-sociais';

describe('RedesSociais', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [RedesSociais],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    expect(TestBed.createComponent(RedesSociais).componentInstance).toBeTruthy();
  });
});
