import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AccountService } from '../services/account.service';

/** Envia o token nas chamadas à API e encerra a sessão quando ela o recusa. */
export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const accountService = inject(AccountService);
  const router = inject(Router);
  const token = accountService.currentUser()?.token;

  if (!token || !request.url.startsWith(environment.apiURL)) return next(request);

  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        accountService.logout();
        router.navigateByUrl('/user/login');
      }
      return throwError(() => error);
    }),
  );
};
