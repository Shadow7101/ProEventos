import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, map, of, switchMap } from 'rxjs';
import { ValidatorField } from '../../../../helpers/ValidatorField';
import { UserUpdate } from '../../../../models/identity/UserUpdate';
import { AccountService } from '../../../../services/account.service';
import { PalestranteService } from '../../../../services/palestrante.service';
import { ToastService } from '../../../../shared/toast/toast.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-profile-detalhe',
  styleUrl: './profile-detalhe.css',
  templateUrl: './profile-detalhe.html',
})
export class ProfileDetalhe {
  private readonly accountService = inject(AccountService);
  private readonly palestranteService = inject(PalestranteService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly changeFormValue = output<Partial<UserUpdate>>();
  readonly funcaoSalva = output<string>();

  protected readonly ocupado = signal(true);
  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      userName: [''],
      imagemURL: [''],
      titulo: ['NaoInformado', Validators.required],
      primeiroNome: ['', Validators.required],
      ultimoNome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      descricao: ['', Validators.required],
      funcao: ['NaoInformado', Validators.required],
      password: ['', Validators.minLength(4)],
      confirmePassword: [''],
    },
    { validators: ValidatorField.mustMatch('password', 'confirmePassword') },
  );
  protected readonly f = this.form.controls;
  /** Últimos valores salvos, usados em "Cancelar Alteração". */
  private salvo = this.form.getRawValue();

  constructor() {
    this.form.valueChanges.subscribe(() => this.changeFormValue.emit(this.form.getRawValue()));
    this.carregarUsuario();
  }

  atualizarImagem(imagemURL: string): void {
    this.salvo = { ...this.salvo, imagemURL };
    this.form.patchValue({ imagemURL });
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { confirmePassword, password, ...usuario } = this.form.getRawValue();
    const palestrante: Observable<unknown> =
      usuario.funcao === 'Palestrante' ? this.palestranteService.post() : of(null);

    this.ocupado.set(true);
    palestrante
      .pipe(
        // Senha em branco não é enviada, para a API manter a atual.
        switchMap(() => this.accountService.updateUser({ ...usuario, password: password || undefined })),
        map(() => usuario.funcao),
      )
      .subscribe({
        next: (funcao) => {
          this.ocupado.set(false);
          this.form.patchValue({ password: '', confirmePassword: '' });
          this.salvo = this.form.getRawValue();
          this.funcaoSalva.emit(funcao);
          this.toast.success('Usuário atualizado!');
        },
        error: (error) => {
          this.ocupado.set(false);
          console.error(error);
          this.toast.error('Não foi possível atualizar o usuário');
        },
      });
  }

  protected resetForm(): void {
    this.form.reset(this.salvo);
  }

  private carregarUsuario(): void {
    this.accountService.getUser().subscribe({
      next: (usuario) => {
        if (!usuario) {
          this.ocupado.set(false);
          this.toast.error('Usuário não carregado');
          this.router.navigateByUrl('/dashboard');
          return;
        }
        // Campos vazios chegam como null e a senha nunca é preenchida.
        const valores = Object.fromEntries(
          Object.entries(usuario).filter(([campo, valor]) => valor !== null && campo !== 'password'),
        );
        this.form.patchValue(valores);
        this.salvo = this.form.getRawValue();
        this.funcaoSalva.emit(this.salvo.funcao);
        this.ocupado.set(false);
      },
      error: (error) => {
        console.error(error);
        // No 401 o interceptor já leva para o login.
        if (error.status === 401) return;
        this.toast.error('Usuário não carregado');
        this.router.navigateByUrl('/dashboard');
      },
    });
  }
}
