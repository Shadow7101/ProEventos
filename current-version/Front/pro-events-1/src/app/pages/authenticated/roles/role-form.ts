import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize, map, Observable, switchMap } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ACTIONS, cell, Grid, savePermissions, SCOPES, toGrid } from './permissions';
import {
  ADMINISTRATOR_ROLE_ID,
  PRIVILEGES_RESOURCE,
  Resource,
  RESOURCES_RESOURCE,
  RoleDetails,
  RolesApi,
  ROLES_RESOURCE,
} from './roles.api';

@Component({
  selector: 'app-role-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
  ],
  templateUrl: './role-form.html',
  styleUrl: './role-form.css',
})
export class RoleForm {
  private readonly api = inject(RolesApi);
  private readonly access = inject(AccessService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  /** Ausente na inclusão. */
  protected readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  protected readonly isAdministratorRole = this.id === ADMINISTRATOR_ROLE_ID;
  protected readonly actions = ACTIONS;
  protected readonly scopes = SCOPES;
  protected readonly cell = cell;

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    description: ['', Validators.maxLength(255)],
  });

  protected readonly role = signal<RoleDetails | null>(null);
  private readonly resources = signal<Resource[]>([]);
  protected readonly grid = signal<Grid>({});
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  protected readonly canSave = computed(
    () =>
      !this.isAdministratorRole &&
      this.access.can(ROLES_RESOURCE, this.id ? SecurityAction.update : SecurityAction.create),
  );
  protected readonly showPermissions = computed(
    () => !this.isAdministratorRole && this.access.can(RESOURCES_RESOURCE, SecurityAction.list),
  );
  private readonly canGrant = computed(() =>
    this.access.can(PRIVILEGES_RESOURCE, SecurityAction.create),
  );
  private readonly canChange = computed(() =>
    this.access.can(PRIVILEGES_RESOURCE, SecurityAction.update),
  );
  private readonly canRevoke = computed(() =>
    this.access.can(PRIVILEGES_RESOURCE, SecurityAction.delete),
  );

  /** Recursos por módulo, na ordem do menu. */
  protected readonly modules = computed(() => {
    const order = new Map(this.access.items().map((x, index) => [x.url, index]));
    const position = (x: Resource) => order.get(x.url) ?? order.size;
    const groups = new Map<string, Resource[]>();
    for (const resource of [...this.resources()].sort((a, b) => position(a) - position(b))) {
      groups.set(resource.moduleName, [...(groups.get(resource.moduleName) ?? []), resource]);
    }
    return [...groups].map(([name, resources]) => ({ name, resources }));
  });

  constructor() {
    effect(() => {
      if (this.canSave()) this.form.enable();
      else this.form.disable();
    });

    // As permissões podem chegar depois da tela.
    let requested = false;
    effect(() => {
      if (requested || !this.showPermissions()) return;
      requested = true;
      this.api
        .resources()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (result) => this.resources.set(result.items),
          error: (error) => this.error.set(apiErrorMessage(error)),
        });
    });

    if (this.id) this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.api
      .get(this.id!)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (role) => {
          this.role.set(role);
          this.form.patchValue({ name: role.name, description: role.description ?? '' });
          this.grid.set(toGrid(role.privileges));
        },
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }

  /** Só se altera a célula que dá para gravar: conceder, mudar o alcance ou retirar. */
  protected isLocked(key: string): boolean {
    if (!this.canSave()) return true;
    const granted = this.role()?.privileges.some(
      (x) => cell(x.resourceId, x.securityActionId) === key,
    );
    return granted ? !this.canChange() && !this.canRevoke() : !this.canGrant();
  }

  protected set(resourceId: string, actionId: number, value: string): void {
    this.grid.update((grid) => ({ ...grid, [cell(resourceId, actionId)]: Number(value) }));
  }

  /** Aplica o mesmo alcance a todas as ações do recurso. */
  protected setRow(resourceId: string, select: HTMLSelectElement): void {
    for (const action of ACTIONS) {
      if (!this.isLocked(cell(resourceId, action.id))) {
        this.set(resourceId, action.id, select.value);
      }
    }
    select.value = '';
  }

  protected save(): void {
    if (!this.canSave() || this.saving() || (this.id && !this.role())) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, description } = this.form.getRawValue();
    const role = this.role();
    const data = {
      name: name.trim(),
      description: description.trim() || null,
      isSystem: role?.isSystem ?? false,
      version: role?.version,
    };

    this.saving.set(true);
    this.error.set('');
    const saved: Observable<string> = this.id
      ? this.api.update(this.id, data).pipe(map(() => this.id!))
      : this.api.create(data).pipe(map((response) => response.id));
    let savedId: string | null = null;

    saved
      .pipe(
        switchMap((roleId) => {
          savedId = roleId;
          return savePermissions(
            this.api,
            roleId,
            role?.privileges ?? [],
            this.resources(),
            this.grid(),
          );
        }),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          this.access.load(); // o próprio usuário pode ter este perfil
          this.snackBar.open('Perfil salvo.', undefined, { duration: 3000 });
          void this.router.navigate(['/roles']);
        },
        error: (error) => this.fail(savedId, apiErrorMessage(error)),
      });
  }

  /** Se o perfil já foi gravado e uma permissão falhou, abre o cadastro com o que ficou. */
  private fail(savedId: string | null, message: string): void {
    if (!savedId) {
      this.error.set(message);
      return;
    }

    this.snackBar.open(`Perfil salvo, mas houve falha nas permissões: ${message}`, 'Fechar');
    if (this.id) this.load();
    else void this.router.navigate(['/roles', savedId]);
  }
}
