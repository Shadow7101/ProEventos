import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { AuthService } from './auth.service';

/** Recupera a sessão guardada, se houver, e informa se existe um usuário autenticado. */
function hasSession(auth: AuthService): Observable<boolean> {
  if (auth.isAuthenticated()) return of(true);
  if (!auth.canRestore) return of(false);
  return auth.refresh().pipe(
    map(() => true),
    catchError(() => of(false)),
  );
}

/** Telas internas. Com senha temporária, só a troca de senha é acessível (a API também recusa). */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return hasSession(auth).pipe(
    map((authenticated) => {
      if (!authenticated) {
        return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
      }
      if (auth.user()?.mustChangePassword && !state.url.startsWith('/change-password')) {
        return router.createUrlTree(['/change-password']);
      }
      return true;
    }),
  );
};

/** Login e recuperação de senha: quem já entrou vai para o início. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return hasSession(auth).pipe(
    map((authenticated) => (authenticated ? router.createUrlTree(['/home']) : true)),
  );
};
