import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EMPTY, catchError, debounceTime, switchMap, tap } from 'rxjs';
import { PalestranteService } from '../../../services/palestrante.service';
import { ToastService } from '../../../shared/toast/toast.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-palestrante-detalhe',
  styleUrl: './palestrante-detalhe.css',
  templateUrl: './palestrante-detalhe.html',
})
export class PalestranteDetalhe {
  private readonly palestranteService = inject(PalestranteService);
  private readonly toast = inject(ToastService);

  protected readonly form = inject(FormBuilder).nonNullable.group({ miniCurriculo: [''] });
  protected readonly situacao = signal({ texto: '', cor: '' });

  constructor() {
    this.palestranteService.getPalestrante().subscribe({
      next: (palestrante) =>
        // emitEvent: false para o carregamento não disparar o salvamento automático.
        this.form.patchValue(
          { miniCurriculo: palestrante?.miniCurriculo ?? '' },
          { emitEvent: false },
        ),
      error: () => this.toast.error('Erro ao carregar o palestrante'),
    });

    this.form.valueChanges
      .pipe(
        tap(() =>
          this.situacao.set({ texto: 'Minicurrículo está sendo atualizado!', cor: 'text-warning' }),
        ),
        debounceTime(1000),
        switchMap(() =>
          this.palestranteService.put(this.form.getRawValue()).pipe(
            catchError(() => {
              this.situacao.set({ texto: 'Minicurrículo não foi salvo.', cor: 'text-danger' });
              this.toast.error('Erro ao tentar atualizar palestrante');
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(() =>
        this.situacao.set({ texto: 'Minicurrículo foi atualizado!', cor: 'text-success' }),
      );
  }
}
