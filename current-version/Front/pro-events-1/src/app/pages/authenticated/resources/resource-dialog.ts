import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { ModulesApi, ModuleSummary } from '../modules/modules.api';
import { ResourcesApi, ResourceSummary, RESOURCES_URL } from './resources.api';

export interface ResourceDialogData {
  /** Ausente na inclusão. */
  id: string | null;
}

const ALL = { page: 1, pageSize: 100, search: '', sort: '', descending: false };

/** Fecha com true quando grava. */
@Component({
  selector: 'app-resource-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './resource-dialog.html',
})
export class ResourceDialog {
  protected readonly data = inject<ResourceDialogData>(MAT_DIALOG_DATA);
  private readonly api = inject(ResourcesApi);
  private readonly access = inject(AccessService);
  private readonly ref = inject(MatDialogRef<ResourceDialog>);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(256)]],
    url: [
      '',
      [Validators.required, Validators.maxLength(256), Validators.pattern(/^(\/[a-z0-9-]+)+$/)],
    ],
    moduleId: ['', Validators.required],
    parentId: [''],
    icon: ['', Validators.maxLength(256)],
    displayOrder: [0, [Validators.required, Validators.pattern(/^\d{1,4}$/)]],
    isMenu: [true],
    isFeatureEnabled: [true],
  });

  protected readonly modules = signal<ModuleSummary[]>([]);
  private readonly resources = signal<ResourceSummary[]>([]);
  private readonly moduleId = toSignal(this.form.controls.moduleId.valueChanges, {
    initialValue: '',
  });

  /** O pai é do mesmo módulo e não pode ser o próprio recurso nem um descendente dele. */
  protected readonly parents = computed(() => {
    const all = this.resources();
    // Na inclusão não há id: um null aqui excluiria todos os recursos sem pai.
    const excluded = new Set<string>(this.data.id ? [this.data.id] : []);
    for (let size = 0; size !== excluded.size;) {
      size = excluded.size;
      all.filter((x) => x.parentId && excluded.has(x.parentId)).forEach((x) => excluded.add(x.id));
    }
    return all.filter((x) => x.moduleId === this.moduleId() && !excluded.has(x.id));
  });

  protected readonly isSystem = signal(false);
  protected readonly ready = signal(this.data.id === null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  protected readonly canSave = computed(() =>
    this.access.can(RESOURCES_URL, this.data.id ? SecurityAction.update : SecurityAction.create),
  );

  constructor() {
    const fail = (error: unknown) => this.error.set(apiErrorMessage(error));
    if (!this.canSave()) this.form.disable();

    inject(ModulesApi)
      .list(ALL)
      .subscribe({ next: (result) => this.modules.set(result.items), error: fail });
    this.api
      .list(ALL)
      .subscribe({ next: (result) => this.resources.set(result.items), error: fail });

    if (!this.data.id) return;
    this.api.get(this.data.id).subscribe({
      next: (resource) => {
        this.version = resource.version;
        this.isSystem.set(resource.isSystem);
        this.form.patchValue({
          name: resource.name,
          url: resource.url,
          moduleId: resource.moduleId,
          parentId: resource.parentId ?? '',
          icon: resource.icon ?? '',
          displayOrder: resource.displayOrder,
          isMenu: resource.isMenu,
          isFeatureEnabled: resource.isFeatureEnabled,
        });
        // A Url de um recurso de sistema é a chave das permissões.
        if (resource.isSystem) this.form.controls.url.disable();
        this.ready.set(true);
      },
      error: fail,
    });
  }

  protected moduleChanged(): void {
    this.form.controls.parentId.setValue('');
  }

  protected save(): void {
    if (!this.canSave() || !this.ready() || this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saving.set(true);
    this.error.set('');
    this.api
      .save(this.data.id, {
        ...value,
        name: value.name.trim(),
        parentId: value.parentId || null,
        icon: value.icon.trim() || null,
        displayOrder: Number(value.displayOrder),
        version: this.version,
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.ref.close(true),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }
}
