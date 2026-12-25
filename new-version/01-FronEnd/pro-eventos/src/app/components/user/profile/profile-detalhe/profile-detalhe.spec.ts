import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProfileDetalhe } from './profile-detalhe';

describe('ProfileDetalhe', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileDetalhe],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    expect(TestBed.createComponent(ProfileDetalhe).componentInstance).toBeTruthy();
  });
});
