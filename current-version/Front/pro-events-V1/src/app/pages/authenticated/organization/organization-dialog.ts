import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { OrganizationApi, OrganizationKind, OrganizationSummary } from './organization.api';

export interface OrganizationDialogData {
  kind: OrganizationKind;
  /** Ausente na inclusão. */
  id: string | null;
}

/** Fecha com true quando grava. */
@Component({
  selector: 'app-organization-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './organization-dialog.html',
})
export class OrganizationDialog {
  protected readonly data = inject<OrganizationDialogData>(MAT_DIALOG_DATA);
  private readonly api = inject(OrganizationApi);
  private readonly access = inject(AccessService);
  private readonly ref = inject(MatDialogRef<OrganizationDialog>);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    unitId: ['', this.data.kind.hasUnit ? Validators.required : []],
    description: ['', Validators.maxLength(255)],
  });
  protected readonly units = signal<OrganizationSummary[]>([]);
  protected readonly ready = signal(this.data.id === null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  protected readonly canSave = computed(() =>
    this.access.can(
      this.data.kind.resource,
      this.data.id ? SecurityAction.update : SecurityAction.create,
    ),
  );

  constructor() {
    if (!this.canSave()) this.form.disable();
    const fail = (error: unknown) => this.error.set(apiErrorMessage(error));

    if (this.data.kind.hasUnit) {
      this.api.units().subscribe({ next: (result) => this.units.set(result.items), error: fail });
    }
    if (this.data.id) {
      this.api.get(this.data.kind, this.data.id).subscribe({
        next: (item) => {
          this.version = item.version;
          this.form.patchValue({
            name: item.name,
            unitId: item.unitId ?? '',
            description: item.description ?? '',
          });
          this.ready.set(true);
        },
        error: fail,
      });
    }
  }

  protected save(): void {
    if (!this.canSave() || !this.ready() || this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, unitId, description } = this.form.getRawValue();
    this.saving.set(true);
    this.error.set('');
    this.api
      .save(this.data.kind, this.data.id, {
        name: name.trim(),
        description: description.trim() || null,
        unitId: this.data.kind.hasUnit ? unitId : undefined,
        version: this.version,
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.ref.close(true),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }
}
