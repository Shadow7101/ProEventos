import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize, Observable } from 'rxjs';
import { apiErrorMessage } from '../../../core/api-error';
import { AuthService } from '../../../core/auth/auth.service';
import { PASSWORD_RULE, passwordPolicy, passwordsMatch } from '../../../core/password.validators';

/** Três passos: pedir o código, informar o código com a nova senha e confirmação. */
@Component({
  selector: 'app-remember-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './remember-password.html',
  styleUrl: '../auth-form.scss',
})
export class RememberPassword {
  private readonly auth = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder).nonNullable;

  protected readonly passwordRule = PASSWORD_RULE;
  protected readonly step = signal<'email' | 'code' | 'done'>('email');
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected readonly emailForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
  });
  protected readonly resetForm = this.formBuilder.group(
    {
      code: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
      newPassword: ['', [Validators.required, passwordPolicy]],
      confirmation: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );

  protected requestCode(): void {
    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }
    this.send(this.auth.forgotPassword(this.email), () => this.step.set('code'));
  }

  protected resetPassword(): void {
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }
    const { code, newPassword } = this.resetForm.getRawValue();
    this.send(this.auth.resetPassword(this.email, code, newPassword), () => this.step.set('done'));
  }

  private get email(): string {
    return this.emailForm.getRawValue().email.trim();
  }

  private send(request: Observable<unknown>, done: () => void): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    request.pipe(finalize(() => this.loading.set(false))).subscribe({
      next: done,
      error: (error) => this.error.set(apiErrorMessage(error)),
    });
  }
}
