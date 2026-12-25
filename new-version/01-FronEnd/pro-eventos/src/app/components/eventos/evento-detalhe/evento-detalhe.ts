import { DatePipe } from '@angular/common';
import { Component, TemplateRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { lerDataApi } from '../../../helpers/DataApi';
import { Evento } from '../../../models/Evento';
import { Lote } from '../../../models/Lote';
import { EventoService } from '../../../services/evento.service';
import { LoteService } from '../../../services/lote.service';
import { ToastService } from '../../../shared/toast/toast.service';
import { Constants } from '../../../util/constants';
import { RedesSociais } from '../../redes-sociais/redes-sociais';

@Component({
  imports: [DatePipe, NgbTooltip, ReactiveFormsModule, RedesSociais],
  selector: 'app-evento-detalhe',
  styleUrl: './evento-detalhe.css',
  templateUrl: './evento-detalhe.html',
})
export class EventoDetalhe {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly eventoService = inject(EventoService);
  private readonly loteService = inject(LoteService);
  private readonly modalService = inject(NgbModal);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly datePipe = new DatePipe('en-US');

  /** 0 quando é um evento novo. */
  protected readonly eventoId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id') ?? 0);
  protected readonly modoEditar = this.eventoId > 0;
  protected readonly formatoData = Constants.DATE_TIME_FMT;

  protected readonly form = this.fb.group({
    tema: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
    local: ['', Validators.required],
    dataEvento: ['', Validators.required],
    qtdPessoas: [
      null as number | null,
      [Validators.required, Validators.min(1), Validators.max(120000)],
    ],
    telefone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    imagemURL: [''],
  });
  protected readonly f = this.form.controls;

  protected readonly lotes = this.fb.array<ReturnType<EventoDetalhe['criarLote']>>([]);
  protected readonly formLotes = this.fb.group({ lotes: this.lotes });

  protected readonly resumo = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );
  protected readonly imagemURL = computed(() => {
    const imagem = this.resumo().imagemURL;
    return imagem ? `${environment.apiURL}Resources/Images/${imagem}` : 'upload.png';
  });

  protected readonly salvando = signal(false);
  protected readonly carregando = signal(this.modoEditar);
  protected readonly salvandoLotes = signal(this.modoEditar);
  protected readonly enviandoImagem = signal(false);

  /** Últimos valores salvos, usados em "Cancelar Alteração". */
  private salvo = this.form.getRawValue();

  constructor() {
    if (this.modoEditar) {
      this.carregarEvento();
      this.carregarLotes();
    }
  }

  protected salvarEvento(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Os lotes e as redes sociais são salvos pelas próprias telas.
    const evento = this.form.getRawValue() as Partial<Evento>;
    const requisicao = this.modoEditar
      ? this.eventoService.put(this.eventoId, { ...evento, id: this.eventoId })
      : this.eventoService.post(evento);

    this.salvando.set(true);
    requisicao.subscribe({
      next: (retorno) => {
        this.salvando.set(false);
        if (!retorno) {
          this.toast.error('O evento não foi salvo');
          return;
        }

        this.salvo = this.form.getRawValue();
        this.toast.success('Evento salvo com sucesso!');
        if (!this.modoEditar) this.router.navigate(['/eventos/detalhe', retorno.id]);
      },
      error: (error) => {
        this.salvando.set(false);
        this.falhou('Erro ao salvar evento', error);
      },
    });
  }

  protected resetForm(): void {
    this.form.reset(this.salvo);
  }

  protected onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.enviandoImagem.set(true);
    this.eventoService.uploadImage(this.eventoId, file).subscribe({
      next: (evento) => {
        this.enviandoImagem.set(false);
        if (!evento) {
          this.toast.error('A imagem não foi atualizada');
          return;
        }

        // Atualiza só a imagem, sem perder o que está sendo editado.
        this.salvo = { ...this.salvo, imagemURL: evento.imagemURL };
        this.form.patchValue({ imagemURL: evento.imagemURL });
        this.toast.success('Imagem atualizada com sucesso');
      },
      error: (error) => {
        this.enviandoImagem.set(false);
        this.falhou('Erro ao fazer upload de imagem', error);
      },
    });
  }

  protected adicionarLote(): void {
    this.lotes.push(this.criarLote());
  }

  protected carregarLotes(): void {
    this.salvandoLotes.set(true);
    this.loteService.getLotesByEventoId(this.eventoId).subscribe({
      next: (lotes) => this.preencherLotes(lotes ?? []),
      error: (error) => {
        this.salvandoLotes.set(false);
        this.falhou('Erro ao tentar carregar lotes', error);
      },
    });
  }

  protected salvarLotes(): void {
    if (this.formLotes.invalid) return;

    const lotes = this.lotes.getRawValue().map((lote) => ({
      ...lote,
      preco: lote.preco!,
      quantidade: lote.quantidade!,
      // Data em branco vai como null; a API não converte texto vazio.
      dataInicio: lote.dataInicio || null,
      dataFim: lote.dataFim || null,
      eventoId: this.eventoId,
    }));

    this.salvandoLotes.set(true);
    this.loteService.saveLotes(this.eventoId, lotes).subscribe({
      next: (retorno) => {
        // Recarrega os ids novos, para um segundo salvamento não duplicar os lotes.
        if (retorno) this.preencherLotes(retorno);
        else this.carregarLotes();
        this.toast.success('Lotes salvos com sucesso!');
      },
      error: (error) => {
        this.salvandoLotes.set(false);
        this.falhou('Erro ao tentar salvar lotes', error);
      },
    });
  }

  protected removerLote(template: TemplateRef<unknown>, indice: number): void {
    const { id, nome } = this.lotes.at(indice).getRawValue();

    this.modalService.open(template, { size: 'sm' }).result.then(
      () => {
        // Lote ainda não salvo sai só da tela.
        if (id === 0) {
          this.lotes.removeAt(indice);
          return;
        }

        this.salvandoLotes.set(true);
        this.loteService.deleteLote(this.eventoId, id).subscribe({
          next: () => {
            this.lotes.removeAt(indice);
            this.salvandoLotes.set(false);
            this.toast.success(`Lote ${nome} excluído com sucesso`);
          },
          error: (error) => {
            this.salvandoLotes.set(false);
            this.falhou(`Erro ao tentar excluir o lote ${nome}`, error);
          },
        });
      },
      () => undefined, // modal fechado sem confirmar
    );
  }

  private carregarEvento(): void {
    this.eventoService.getEventoById(this.eventoId).subscribe({
      next: (evento) => {
        // Sem corpo: o evento não existe ou é de outro usuário.
        if (!evento) {
          this.toast.error('Evento não encontrado');
          this.router.navigateByUrl('/eventos/lista');
          return;
        }

        this.form.reset({
          tema: evento.tema ?? '',
          local: evento.local ?? '',
          dataEvento: this.paraCampo(evento.dataEvento, "yyyy-MM-dd'T'HH:mm"),
          qtdPessoas: evento.qtdPessoas,
          telefone: evento.telefone ?? '',
          email: evento.email ?? '',
          imagemURL: evento.imagemURL ?? '',
        });
        this.salvo = this.form.getRawValue();
        this.carregando.set(false);
      },
      error: (error) => this.falhou('Erro ao tentar carregar o evento', error),
    });
  }

  private criarLote(lote?: Lote) {
    return this.fb.group({
      id: [lote?.id ?? 0],
      nome: [lote?.nome ?? '', Validators.required],
      quantidade: [lote?.quantidade ?? (null as number | null), Validators.required],
      preco: [lote?.preco ?? (null as number | null), Validators.required],
      dataInicio: [this.paraCampo(lote?.dataInicio, 'yyyy-MM-dd')],
      dataFim: [this.paraCampo(lote?.dataFim, 'yyyy-MM-dd')],
    });
  }

  private preencherLotes(lotes: Lote[]): void {
    this.lotes.clear();
    lotes.forEach((lote) => this.lotes.push(this.criarLote(lote)));
    this.salvandoLotes.set(false);
  }

  /** Converte a data da API para o formato aceito pelos campos de data do navegador. */
  private paraCampo(value: string | null | undefined, formato: string): string {
    const data = lerDataApi(value);
    return data ? (this.datePipe.transform(data, formato) ?? '') : '';
  }

  private falhou(mensagem: string, error: unknown): void {
    console.error(error);
    this.toast.error(mensagem);
  }
}
