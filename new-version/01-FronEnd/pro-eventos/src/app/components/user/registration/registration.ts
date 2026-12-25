import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ValidatorField } from '../../../helpers/ValidatorField';
import { AccountService } from '../../../services/account.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registration',
  styleUrl: './registration.css',
  templateUrl: './registration.html',
})
export class Registration {
  private readonly accountService = inject(AccountService);
  private readonly router = inject(Router);

  protected readonly errorMessage = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      primeiroNome: ['', Validators.required],
      ultimoNome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      userName: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]],
      confirmePassword: ['', Validators.required],
    },
    { validators: ValidatorField.mustMatch('password', 'confirmePassword') },
  );
  protected readonly f = this.form.controls;

  protected register(): void {
    this.errorMessage.set('');
    const { confirmePassword, ...user } = this.form.getRawValue();

    this.accountService.register(user).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: (error: HttpErrorResponse) => {
        console.error(error);
        // A API devolve um texto nos erros de negócio, como "Usuário já existe".
        this.errorMessage.set(
          typeof error.error === 'string' && error.error
            ? error.error
            : 'Não foi possível cadastrar. Tente novamente.',
        );
      },
    });
  }
}
