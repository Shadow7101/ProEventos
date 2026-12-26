import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth.guards';
import { SCOPES_CATALOG, ACTIONS_CATALOG } from './pages/authenticated/catalog/catalog.kinds';
import { TEAMS, UNITS } from './pages/authenticated/organization/organization.api';

const centeredLayout = () =>
  import('./pages/no-authenticated/no-authenticated-layout/no-authenticated-layout').then(
    (m) => m.NoAuthenticatedLayout,
  );

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '',
    loadComponent: centeredLayout,
    children: [
      {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () => import('./pages/no-authenticated/login/login').then((m) => m.Login),
      },
      {
        path: 'remember-password',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('./pages/no-authenticated/remember-password/remember-password').then(
            (m) => m.RememberPassword,
          ),
      },
      {
        path: 'change-password',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/authenticated/change-password/change-password').then(
            (m) => m.ChangePassword,
          ),
      },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () => import('./layout/shell').then((m) => m.Shell),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/authenticated/home/home').then((m) => m.Home),
      },
      {
        path: 'events',
        loadComponent: () =>
          import('./pages/authenticated/events/events-list').then((m) => m.EventsList),
      },
      {
        path: 'events/new',
        loadComponent: () =>
          import('./pages/authenticated/events/event-form').then((m) => m.EventForm),
      },
      {
        path: 'events/:id',
        loadComponent: () =>
          import('./pages/authenticated/events/event-form').then((m) => m.EventForm),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/authenticated/users/users-list').then((m) => m.UsersList),
      },
      {
        path: 'users/new',
        loadComponent: () =>
          import('./pages/authenticated/users/user-form').then((m) => m.UserForm),
      },
      {
        path: 'users/:id',
        loadComponent: () =>
          import('./pages/authenticated/users/user-form').then((m) => m.UserForm),
      },
      {
        path: 'units',
        data: { kind: UNITS },
        loadComponent: () =>
          import('./pages/authenticated/organization/organization-list').then(
            (m) => m.OrganizationList,
          ),
      },
      {
        path: 'teams',
        data: { kind: TEAMS },
        loadComponent: () =>
          import('./pages/authenticated/organization/organization-list').then(
            (m) => m.OrganizationList,
          ),
      },
      {
        path: 'roles',
        loadComponent: () =>
          import('./pages/authenticated/roles/roles-list').then((m) => m.RolesList),
      },
      {
        path: 'roles/new',
        loadComponent: () =>
          import('./pages/authenticated/roles/role-form').then((m) => m.RoleForm),
      },
      {
        path: 'roles/:id',
        loadComponent: () =>
          import('./pages/authenticated/roles/role-form').then((m) => m.RoleForm),
      },
      {
        path: 'modules',
        loadComponent: () =>
          import('./pages/authenticated/modules/modules-list').then((m) => m.ModulesList),
      },
      {
        path: 'resources',
        loadComponent: () =>
          import('./pages/authenticated/resources/resources-list').then((m) => m.ResourcesList),
      },
      {
        path: 'privileges',
        loadComponent: () =>
          import('./pages/authenticated/privileges/privileges-list').then((m) => m.PrivilegesList),
      },
      {
        path: 'scopes',
        data: { kind: SCOPES_CATALOG },
        loadComponent: () =>
          import('./pages/authenticated/catalog/catalog-list').then((m) => m.CatalogList),
      },
      {
        path: 'security-actions',
        data: { kind: ACTIONS_CATALOG },
        loadComponent: () =>
          import('./pages/authenticated/catalog/catalog-list').then((m) => m.CatalogList),
      },
      {
        path: '**',
        loadComponent: () =>
          import('./pages/authenticated/under-construction/under-construction').then(
            (m) => m.UnderConstruction,
          ),
      },
    ],
  },
];
