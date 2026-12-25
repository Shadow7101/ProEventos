import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  if (localStorage.getItem('user') !== null) return true;

  // TODO: trocar por um toast (o ngx-toastr 20 ainda não declara suporte ao Angular 22).
  window.alert('Usuário não autenticado!');
  return router.parseUrl('/user/login');
};
