import { Component, computed, effect, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AccessService } from '../../../core/access/access.service';
import { SecurityAction } from '../../../core/access/security-actions';
import { apiErrorMessage } from '../../../core/api-error';
import { EventData, EventsApi, EVENTS_RESOURCE } from './events.api';

/** O valor do datetime-local (aaaa-mm-ddThh:mm) pode ser comparado como texto. */
function endAfterStart(group: AbstractControl): ValidationErrors | null {
  const start = group.get('startDate')?.value;
  const end = group.get('endDate')?.value;
  return start && end && end < start ? { endBeforeStart: true } : null;
}

/** A API recusa texto vazio em e-mail e endereço: campo não preenchido vai como nulo. */
const optional = (value: string): string | null => value.trim() || null;

@Component({
  selector: 'app-event-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
  ],
  templateUrl: './event-form.html',
})
export class EventForm {
  private readonly api = inject(EventsApi);
  private readonly access = inject(AccessService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  /** Ausente na inclusão. */
  protected readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(100)]],
      location: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      startDate: ['', Validators.required],
      endDate: [''],
      capacity: [
        null as number | null,
        [Validators.required, Validators.min(1), Validators.max(120000)],
      ],
      description: ['', Validators.maxLength(1000)],
      imageUrl: ['', Validators.maxLength(500)],
      contactEmail: ['', [Validators.email, Validators.maxLength(120)]],
      contactPhone: ['', Validators.maxLength(20)],
    },
    { validators: endAfterStart },
  );

  protected readonly loading = signal(false);
  protected readonly ready = signal(this.id === null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  private version?: string;

  protected readonly canSave = computed(() =>
    this.access.can(EVENTS_RESOURCE, this.id ? SecurityAction.update : SecurityAction.create),
  );

  constructor() {
    // Sem permissão de gravar, a tela serve para consulta.
    effect(() => {
      if (this.canSave()) this.form.enable();
      else this.form.disable();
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
        next: (event) => {
          this.version = event.version;
          this.form.patchValue({
            name: event.name,
            location: event.location,
            startDate: event.startDate.slice(0, 16),
            endDate: event.endDate?.slice(0, 16) ?? '',
            capacity: event.capacity,
            description: event.description ?? '',
            imageUrl: event.imageUrl ?? '',
            contactEmail: event.contactEmail ?? '',
            contactPhone: event.contactPhone ?? '',
          });
          this.ready.set(true);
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

    const value = this.form.getRawValue();
    const data: EventData = {
      name: value.name.trim(),
      location: value.location.trim(),
      startDate: value.startDate,
      endDate: value.endDate || null,
      capacity: value.capacity!,
      description: optional(value.description),
      imageUrl: optional(value.imageUrl),
      contactEmail: optional(value.contactEmail),
      contactPhone: optional(value.contactPhone),
      version: this.version,
    };

    this.saving.set(true);
    this.error.set('');
    const request = this.id ? this.api.update(this.id, data) : this.api.create(data);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.snackBar.open('Evento salvo.', undefined, { duration: 3000 });
        void this.router.navigate(['/events']);
      },
      error: (error) => this.error.set(apiErrorMessage(error)),
    });
  }
}
