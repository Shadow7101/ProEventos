import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserLogin } from '../../../models/identity/UserLogin';
import { AccountService } from '../../../services/account.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly accountService = inject(AccountService);
  private readonly router = inject(Router);

  protected readonly model: UserLogin = { userName: '', password: '' };
  protected readonly errorMessage = signal('');

  protected login(): void {
    this.errorMessage.set('');
    this.accountService.login(this.model).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.errorMessage.set('Usuário ou senha inválido');
        } else {
          console.error(error);
          this.errorMessage.set('Não foi possível entrar. Tente novamente.');
        }
      },
    });
  }
}
