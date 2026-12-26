import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RememberPassword } from './remember-password';

describe('RememberPassword', () => {
  it('é criado', async () => {
    await TestBed.configureTestingModule({
      imports: [RememberPassword],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();

    const fixture = TestBed.createComponent(RememberPassword);
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeTruthy();
  });
});
