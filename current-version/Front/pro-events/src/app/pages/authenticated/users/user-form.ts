import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { concat, finalize, last, map, Observable, of, switchMap, toArray } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { AuthService } from '../../../core/auth/auth.service';
import { PASSWORD_RULE, passwordPolicy } from '../../../core/password.validators';
import {
  ADMINISTRATOR_ROLE_ID,
  Item,
  LINK_KINDS,
  LinkKind,
  PROTECTED_ADMIN_ID,
  UserData,
  UserDetails,
  UsersApi,
  USERS_RESOURCE,
} from './users.api';

@Component({
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
  ],
  templateUrl: './user-form.html',
})
export class UserForm {
  private readonly api = inject(UsersApi);
  private readonly access = inject(AccessService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  /** Ausente na inclusão. */
  protected readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  protected readonly isSelf = this.id !== null && this.id === this.auth.user()?.id;
  protected readonly passwordRule = PASSWORD_RULE;
  protected readonly linkKinds = LINK_KINDS;

  protected readonly form = inject(FormBuilder).nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(80)]],
    lastName: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    position: ['', [Validators.required, Validators.maxLength(80)]],
    password: ['', passwordPolicy],
    mustChangePassword: [this.id === null],
    isAdmin: [false],
    roles: [[] as string[]],
    units: [[] as string[]],
    teams: [[] as string[]],
  });

  protected readonly user = signal<UserDetails | null>(null);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  private readonly options = signal<Record<LinkKind['key'], Item[]>>({
    roles: [],
    units: [],
    teams: [],
  });
  private readonly selectedRoles = toSignal(this.form.controls.roles.valueChanges, {
    initialValue: [] as string[],
  });
  protected readonly noRole = computed(() => this.selectedRoles().length === 0);

  /**
   * As opções de cada vínculo, incluindo o que o usuário já tem e está fora do alcance de quem
   * edita. O perfil Administrador é concedido pela caixa do formulário, não por aqui.
   */
  protected readonly links = computed(() =>
    LINK_KINDS.map((kind) => {
      const linked = this.user()?.[kind.key] ?? [];
      const options = this.options()[kind.key];
      const known = new Set(options.map((x) => x.id));
      return {
        ...kind,
        options: [...options, ...linked.filter((x) => !known.has(x.id))].filter(
          (x) => x.id !== ADMINISTRATOR_ROLE_ID,
        ),
        linked: new Set(linked.map((x) => x.id)),
        canAdd: this.access.can(kind.resource, SecurityAction.create),
        canRemove: this.access.can(kind.resource, SecurityAction.delete),
      };
    }),
  );

  /** O Admin do sistema só é alterado por ele mesmo. */
  protected readonly canSave = computed(
    () =>
      this.access.can(USERS_RESOURCE, this.id ? SecurityAction.update : SecurityAction.create) &&
      (this.id !== PROTECTED_ADMIN_ID || this.isSelf),
  );

  constructor() {
    effect(() => {
      if (!this.canSave()) {
        this.form.disable();
        return;
      }
      this.form.enable();
      // Só um administrador concede o perfil, e o Admin do sistema não o perde.
      if (!this.access.isAdministrator() || this.id === PROTECTED_ADMIN_ID) {
        this.form.controls.isAdmin.disable();
      }
    });

    // As permissões podem chegar depois da tela: cada lista é buscada quando liberada.
    const requested = new Set<string>();
    effect(() => {
      for (const kind of LINK_KINDS) {
        if (
          requested.has(kind.key) ||
          !this.access.can(kind.optionsResource, SecurityAction.list)
        ) {
          continue;
        }
        requested.add(kind.key);
        this.api
          .options(kind)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (items) => this.options.update((all) => ({ ...all, [kind.key]: items })),
            error: (error) => this.error.set(apiErrorMessage(error)),
          });
      }
    });

    if (this.id) this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api
      .get(this.id!)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (user) => {
          this.fill(user);
          this.user.set(user);
        },
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }

  protected save(): void {
    if (!this.canSave() || this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // getRawValue inclui os campos desabilitados: isAdmin vai como foi lido.
    const { roles, units, teams, ...value } = this.form.getRawValue();
    const data: UserData = {
      ...value,
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      email: value.email.trim(),
      position: value.position.trim(),
      password: value.password || null,
      version: this.version,
    };

    this.saving.set(true);
    this.error.set('');
    const saved: Observable<string> = this.id
      ? this.api.update(this.id, data).pipe(map(() => this.id!))
      : this.api.create(data).pipe(map((response) => response.id));
    let savedId: string | null = null;

    saved
      .pipe(
        switchMap((userId) => {
          savedId = userId;
          return this.saveLinks(userId, { roles, units, teams });
        }),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          if (this.isSelf) this.access.load(); // o próprio menu pode ter mudado
          this.snackBar.open('Usuário salvo.', undefined, { duration: 3000 });
          void this.router.navigate(['/users']);
        },
        error: (error) => this.fail(savedId, apiErrorMessage(error)),
      });
  }

  /** Grava só a diferença, uma chamada de cada vez. */
  private saveLinks(userId: string, selected: Record<LinkKind['key'], string[]>) {
    const calls = this.links().flatMap((kind) => {
      const wanted = new Set(selected[kind.key]);
      return [
        ...[...wanted]
          .filter((id) => !kind.linked.has(id))
          .map((id) => this.api.link(kind, userId, id)),
        ...[...kind.linked]
          .filter((id) => !wanted.has(id) && id !== ADMINISTRATOR_ROLE_ID)
          .map((id) => this.api.unlink(kind, userId, id)),
      ];
    });
    return calls.length ? concat(...calls).pipe(toArray(), last()) : of([]);
  }

  /** Se o usuário já foi gravado e só um vínculo falhou, abre o cadastro dele com o que ficou. */
  private fail(savedId: string | null, message: string): void {
    if (!savedId) {
      this.error.set(message);
      return;
    }

    this.snackBar.open(`Usuário salvo, mas houve falha nos vínculos: ${message}`, 'Fechar');
    if (this.id) this.load();
    else void this.router.navigate(['/users', savedId]);
  }

  private fill(user: UserDetails): void {
    this.version = user.version;
    this.form.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      position: user.position,
      mustChangePassword: user.mustChangePassword,
      isAdmin: user.isAdmin,
      roles: user.roles.map((x) => x.id).filter((id) => id !== ADMINISTRATOR_ROLE_ID),
      units: user.units.map((x) => x.id),
      teams: user.teams.map((x) => x.id),
    });
  }
}
