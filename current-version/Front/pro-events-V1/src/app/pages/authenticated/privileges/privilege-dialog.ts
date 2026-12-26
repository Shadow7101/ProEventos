import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ACTIONS, SCOPES } from '../roles/permissions';
import {
  ADMINISTRATOR_ROLE_ID,
  PRIVILEGES_RESOURCE,
  Resource,
  RolesApi,
  RoleSummary,
} from '../roles/roles.api';
import { PrivilegesApi } from './privileges.api';

export interface PrivilegeDialogData {
  /** Ausente na inclusão. */
  id: string | null;
}

/** Fecha com true quando grava. */
@Component({
  selector: 'app-privilege-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  templateUrl: './privilege-dialog.html',
})
export class PrivilegeDialog {
  protected readonly data = inject<PrivilegeDialogData>(MAT_DIALOG_DATA);
  private readonly api = inject(PrivilegesApi);
  private readonly access = inject(AccessService);
  private readonly ref = inject(MatDialogRef<PrivilegeDialog>);

  protected readonly actions = ACTIONS;
  protected readonly scopes = SCOPES;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    roleId: ['', Validators.required],
    resourceId: ['', Validators.required],
    securityActionId: [0, Validators.min(1)],
    scopeId: [0, Validators.min(1)],
  });

  protected readonly roles = signal<RoleSummary[]>([]);
  protected readonly resources = signal<Resource[]>([]);
  protected readonly ready = signal(this.data.id === null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  protected readonly canSave = computed(() =>
    this.access.can(
      PRIVILEGES_RESOURCE,
      this.data.id ? SecurityAction.update : SecurityAction.create,
    ),
  );

  constructor() {
    const fail = (error: unknown) => this.error.set(apiErrorMessage(error));
    const rolesApi = inject(RolesApi);
    if (!this.canSave()) this.form.disable();

    rolesApi.list({ page: 1, pageSize: 100, search: '', sort: '', descending: false }).subscribe({
      // O Administrador já tem acesso total: não recebe permissões.
      next: (result) => this.roles.set(result.items.filter((x) => x.id !== ADMINISTRATOR_ROLE_ID)),
      error: fail,
    });
    rolesApi
      .resources()
      .subscribe({ next: (result) => this.resources.set(result.items), error: fail });

    if (!this.data.id) return;
    this.api.get(this.data.id).subscribe({
      next: (privilege) => {
        this.version = privilege.version;
        this.form.patchValue(privilege);
        this.ready.set(true);
      },
      error: fail,
    });
  }

  protected save(): void {
    if (!this.canSave() || !this.ready() || this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.error.set('');
    this.api
      .save(this.data.id, { ...this.form.getRawValue(), version: this.version })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.ref.close(true),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }
}
