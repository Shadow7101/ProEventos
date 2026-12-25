import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '../../../../environments/environment';
import { UserUpdate } from '../../../models/identity/UserUpdate';
import { AccountService } from '../../../services/account.service';
import { Titulo } from '../../../shared/titulo/titulo';
import { ToastService } from '../../../shared/toast/toast.service';
import { PalestranteDetalhe } from '../../palestrantes/palestrante-detalhe/palestrante-detalhe';
import { RedesSociais } from '../../redes-sociais/redes-sociais';
import { ProfileDetalhe } from './profile-detalhe/profile-detalhe';

@Component({
  imports: [NgbNavModule, PalestranteDetalhe, ProfileDetalhe, RedesSociais, Titulo],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  private readonly accountService = inject(AccountService);
  private readonly toast = inject(ToastService);
  private readonly detalhe = viewChild.required(ProfileDetalhe);

  protected readonly usuario = signal<Partial<UserUpdate>>({});
  /** Função já salva na API: as abas de palestrante só valem depois disso. */
  protected readonly funcaoSalva = signal('');
  protected readonly ehPalestrante = computed(() => this.funcaoSalva() === 'Palestrante');
  protected readonly enviandoImagem = signal(false);
  protected readonly imagemURL = computed(() => {
    const imagem = this.usuario().imagemURL;
    return imagem ? `${environment.apiURL}Resources/Perfil/${imagem}` : 'perfil.png';
  });

  protected onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.enviandoImagem.set(true);
    this.accountService.uploadImage(file).subscribe({
      next: (usuario) => {
        this.enviandoImagem.set(false);
        if (!usuario?.imagemURL) {
          this.toast.error('A imagem não foi atualizada');
          return;
        }
        this.detalhe().atualizarImagem(usuario.imagemURL);
        this.usuario.update((atual) => ({ ...atual, imagemURL: usuario.imagemURL }));
        this.toast.success('Imagem atualizada com sucesso');
      },
      error: (error) => {
        this.enviandoImagem.set(false);
        console.error(error);
        this.toast.error('Erro ao fazer upload de imagem');
      },
    });
  }
}
