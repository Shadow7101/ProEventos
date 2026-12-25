import { Component, OnInit, TemplateRef, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RedeSocial } from '../../models/RedeSocial';
import { RedeSocialService } from '../../services/redeSocial.service';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-redes-sociais',
  styleUrl: './redes-sociais.css',
  templateUrl: './redes-sociais.html',
})
export class RedesSociais implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly redeSocialService = inject(RedeSocialService);
  private readonly modalService = inject(NgbModal);
  private readonly toast = inject(ToastService);

  readonly eventoId = input(0);

  protected readonly nomes = [
    'Youtube', 'Instagram', 'Facebook', 'Twitter', 'Google', 'Linkedin',
    'Pinterest', 'Whatsapp', 'Telegram', 'Skype', 'Vimeo',
  ].map((titulo) => ({ titulo, valor: `fab fa-${titulo.toLowerCase()}` }));

  protected readonly redes = this.fb.array<ReturnType<RedesSociais['criarRedeSocial']>>([]);
  protected readonly form = this.fb.group({ redesSociais: this.redes });
  protected readonly ocupado = signal(true);

  ngOnInit(): void {
    this.carregar();
  }

  protected titulo(valor: string): string {
    return this.nomes.find((nome) => nome.valor === valor)?.titulo ?? 'Rede Social';
  }

  protected adicionar(): void {
    this.redes.push(this.criarRedeSocial());
  }

  protected carregar(): void {
    this.ocupado.set(true);
    this.redeSocialService.getRedesSociais(this.eventoId()).subscribe({
      next: (redes) => this.preencher(redes ?? []),
      error: (error) => this.falhou('Erro ao tentar carregar as redes sociais', error),
    });
  }

  protected salvar(): void {
    if (this.form.invalid) return;

    this.ocupado.set(true);
    this.redeSocialService.saveRedesSociais(this.eventoId(), this.redes.getRawValue()).subscribe({
      next: (redes) => {
        // Recarrega os ids novos, para um segundo salvamento não duplicar os registros.
        if (redes) this.preencher(redes);
        else this.carregar();
        this.toast.success('Redes sociais salvas com sucesso!');
      },
      error: (error) => this.falhou('Erro ao tentar salvar as redes sociais', error),
    });
  }

  protected remover(template: TemplateRef<unknown>, indice: number): void {
    const { id, nome } = this.redes.at(indice).getRawValue();

    this.modalService.open(template, { size: 'sm' }).result.then(
      () => {
        // Rede ainda não salva sai só da tela.
        if (id === 0) {
          this.redes.removeAt(indice);
          return;
        }

        this.ocupado.set(true);
        this.redeSocialService.deleteRedeSocial(this.eventoId(), id).subscribe({
          next: () => {
            this.redes.removeAt(indice);
            this.ocupado.set(false);
            this.toast.success(`${this.titulo(nome)} excluída com sucesso`);
          },
          error: (error) => this.falhou('Erro ao tentar excluir a rede social', error),
        });
      },
      () => undefined, // modal fechado sem confirmar
    );
  }

  private criarRedeSocial(rede?: RedeSocial) {
    return this.fb.group({
      id: [rede?.id ?? 0],
      nome: [rede?.nome ?? '', Validators.required],
      url: [rede?.url ?? '', Validators.required],
    });
  }

  private preencher(redes: RedeSocial[]): void {
    this.redes.clear();
    redes.forEach((rede) => this.redes.push(this.criarRedeSocial(rede)));
    this.ocupado.set(false);
  }

  private falhou(mensagem: string, error: unknown): void {
    this.ocupado.set(false);
    console.error(error);
    this.toast.error(mensagem);
  }
}
