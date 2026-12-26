import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

/** Endpoints que não usam access token: um 401 neles é a própria resposta. */
const ANONYMOUS = ['login', 'refresh', 'logout', 'forgot-password', 'reset-password'].map(
  (path) => `${environment.apiUrl}/api/auth/${path}`,
);

const withToken = (request: HttpRequest<unknown>, token: string | null) =>
  token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request;

/** Envia o access token à API e, quando ele vence, renova a sessão e repete a chamada uma vez. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  // O token nunca é enviado para outros endereços.
  if (!request.url.startsWith(`${environment.apiUrl}/`) || ANONYMOUS.includes(request.url)) {
    return next(request);
  }

  const auth = inject(AuthService);
  return next(withToken(request, auth.accessToken)).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401 || !auth.canRestore) return throwError(() => error);

      return auth.refresh().pipe(
        catchError(() => {
          if (!auth.canRestore) auth.expire();
          return throwError(() => error);
        }),
        switchMap((response) => next(withToken(request, response.accessToken))),
      );
    }),
  );
};
