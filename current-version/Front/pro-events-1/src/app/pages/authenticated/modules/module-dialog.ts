import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { finalize } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ModulesApi, MODULES_RESOURCE } from './modules.api';

export interface ModuleDialogData {
  /** Ausente na inclusão. */
  id: string | null;
}

/** Fecha com true quando grava. */
@Component({
  selector: 'app-module-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './module-dialog.html',
})
export class ModuleDialog {
  protected readonly data = inject<ModuleDialogData>(MAT_DIALOG_DATA);
  private readonly api = inject(ModulesApi);
  private readonly access = inject(AccessService);
  private readonly ref = inject(MatDialogRef<ModuleDialog>);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    icon: ['', Validators.maxLength(50)],
    displayOrder: [0, [Validators.required, Validators.pattern(/^\d{1,4}$/)]],
    description: ['', Validators.maxLength(255)],
  });
  protected readonly resources = signal<string[]>([]);
  protected readonly ready = signal(this.data.id === null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  protected readonly canSave = computed(() =>
    this.access.can(MODULES_RESOURCE, this.data.id ? SecurityAction.update : SecurityAction.create),
  );

  constructor() {
    if (!this.canSave()) this.form.disable();
    if (!this.data.id) return;

    this.api.get(this.data.id).subscribe({
      next: (module) => {
        this.version = module.version;
        this.resources.set(module.resources.map((x) => x.name).sort((a, b) => a.localeCompare(b)));
        this.form.patchValue({
          name: module.name,
          icon: module.icon ?? '',
          displayOrder: module.displayOrder,
          description: module.description ?? '',
        });
        this.ready.set(true);
      },
      error: (error) => this.error.set(apiErrorMessage(error)),
    });
  }

  protected save(): void {
    if (!this.canSave() || !this.ready() || this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, icon, displayOrder, description } = this.form.getRawValue();
    this.saving.set(true);
    this.error.set('');
    this.api
      .save(this.data.id, {
        name: name.trim(),
        icon: icon.trim() || null,
        displayOrder: Number(displayOrder),
        description: description.trim() || null,
        version: this.version,
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.ref.close(true),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }
}
