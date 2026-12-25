import { Routes } from '@angular/router';

import { Contatos } from './components/contatos/contatos';
import { Dashboard } from './components/dashboard/dashboard';
import { EventoDetalhe } from './components/eventos/evento-detalhe/evento-detalhe';
import { EventoLista } from './components/eventos/evento-lista/evento-lista';
import { Eventos } from './components/eventos/eventos';
import { Home } from './components/home/home';
import { Palestrantes } from './components/palestrantes/palestrantes';
import { Login } from './components/user/login/login';
import { Profile } from './components/user/profile/profile';
import { Registration } from './components/user/registration/registration';
import { User } from './components/user/user';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '',
    runGuardsAndResolvers: 'always',
    canActivate: [authGuard],
    children: [
      { path: 'user', redirectTo: 'user/perfil', pathMatch: 'full' },
      { path: 'user/perfil', component: Profile },
      { path: 'eventos', redirectTo: 'eventos/lista', pathMatch: 'full' },
      {
        path: 'eventos',
        component: Eventos,
        children: [
          { path: 'detalhe/:id', component: EventoDetalhe },
          { path: 'detalhe', component: EventoDetalhe },
          { path: 'lista', component: EventoLista },
        ],
      },
      { path: 'dashboard', component: Dashboard },
      { path: 'palestrantes', component: Palestrantes },
      { path: 'contatos', component: Contatos },
    ],
  },
  {
    path: 'user',
    component: User,
    children: [
      { path: 'login', component: Login },
      { path: 'registration', component: Registration },
    ],
  },
  { path: 'home', component: Home },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
