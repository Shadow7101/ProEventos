import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { apiErrorMessage } from '../../../core/api-error';
import { AuthService } from '../../../core/auth/auth.service';
import { PASSWORD_RULE, passwordPolicy, passwordsMatch } from '../../../core/password.validators';

/** Obrigatória para quem recebeu uma senha temporária do administrador. */
@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.html',
  styleUrl: '../../no-authenticated/auth-form.scss',
})
export class ChangePassword {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly passwordRule = PASSWORD_RULE;
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, passwordPolicy]],
      confirmation: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );

  protected submit(): void {
    if (this.form.invalid || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    const { currentPassword, newPassword } = this.form.getRawValue();
    this.loading.set(true);
    this.error.set('');
    this.auth
      .changePassword(currentPassword, newPassword)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/home']),
        error: (error) => this.error.set(apiErrorMessage(error)),
      });
  }
}
