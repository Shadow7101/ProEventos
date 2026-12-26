import { Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { filter, Observable, switchMap, tap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { AuthService } from '../../../core/auth/auth.service';
import { ConfirmData, ConfirmDialog } from '../../../shared/confirm-dialog';
import { pagedList } from '../../../shared/paged-list';
import { PortuguesePaginatorIntl } from '../../../shared/paginator-intl';
import { PROTECTED_ADMIN_ID, UsersApi, USERS_RESOURCE, UserSummary } from './users.api';

@Component({
  selector: 'app-users-list',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
  ],
  providers: [{ provide: MatPaginatorIntl, useClass: PortuguesePaginatorIntl }],
  templateUrl: './users-list.html',
})
export class UsersList {
  private readonly api = inject(UsersApi);
  private readonly access = inject(AccessService);
  private readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly list = pagedList<UserSummary>((query) => this.api.list(query));
  protected readonly columns = ['name', 'email', 'position', 'isActive', 'actions'];
  protected readonly canCreate = computed(() =>
    this.access.can(USERS_RESOURCE, SecurityAction.create),
  );
  protected readonly canUpdate = computed(() =>
    this.access.can(USERS_RESOURCE, SecurityAction.update),
  );
  protected readonly canDelete = computed(() =>
    this.access.can(USERS_RESOURCE, SecurityAction.delete),
  );

  /** A própria conta e o Admin do sistema não podem ser bloqueados nem excluídos. */
  protected isProtected(user: UserSummary): boolean {
    return user.id === PROTECTED_ADMIN_ID || user.id === this.auth.user()?.id;
  }

  protected toggleBlock(user: UserSummary): void {
    const block = user.isActive;
    const action = block ? 'Bloquear' : 'Desbloquear';
    this.run(
      { title: `${action} usuário`, message: `${action} "${user.name}"?`, action },
      () => this.api.setBlocked(user.id, block),
      block ? 'Usuário bloqueado.' : 'Usuário desbloqueado.',
    );
  }

  protected remove(user: UserSummary): void {
    this.run(
      { title: 'Excluir usuário', message: `Excluir o usuário "${user.name}"?`, action: 'Excluir' },
      () => this.api.delete(user.id),
      'Usuário excluído.',
    );
  }

  private run(data: ConfirmData, action: () => Observable<unknown>, done: string): void {
    this.dialog
      .open(ConfirmDialog, { data })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(action),
        tap(() => this.list.load()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.snackBar.open(done, undefined, { duration: 3000 }),
        error: (error) => this.snackBar.open(apiErrorMessage(error), 'Fechar', { duration: 8000 }),
      });
  }
}
