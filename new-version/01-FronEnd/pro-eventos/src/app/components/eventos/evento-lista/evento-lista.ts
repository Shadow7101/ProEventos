import { UpperCasePipe } from '@angular/common';
import { Component, TemplateRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { NgbModal, NgbPagination, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { EMPTY, Subject, catchError, debounceTime, distinctUntilChanged, map, merge, switchMap, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { DateTimeFormatPipe } from '../../../helpers/DateTimeFormat.pipe';
import { Evento } from '../../../models/Evento';
import { EventoService } from '../../../services/evento.service';
import { ToastService } from '../../../shared/toast/toast.service';

@Component({
  imports: [DateTimeFormatPipe, NgbPagination, NgbTooltip, RouterLink, UpperCasePipe],
  selector: 'app-evento-lista',
  styleUrl: './evento-lista.css',
  templateUrl: './evento-lista.html',
})
export class EventoLista {
  private readonly eventoService = inject(EventoService);
  private readonly modalService = inject(NgbModal);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly eventos = signal<Evento[]>([]);
  protected readonly carregando = signal(true);
  protected readonly exibirImagem = signal(true);
  protected readonly pagina = signal(1);
  protected readonly totalItens = signal(0);
  protected readonly itensPorPagina = 3;
  protected eventoId = 0;

  private termo = '';
  private readonly busca = new Subject<string>();
  private readonly recarregar = new Subject<void>();

  constructor() {
    const filtro = this.busca.pipe(
      debounceTime(1000),
      distinctUntilChanged(),
      // Um filtro novo volta para a primeira página.
      tap((termo) => {
        this.termo = termo;
        this.pagina.set(1);
      }),
      map(() => undefined),
    );

    merge(filtro, this.recarregar)
      .pipe(
        tap(() => this.carregando.set(true)),
        // switchMap descarta a resposta de uma consulta que já foi substituída.
        switchMap(() =>
          this.eventoService.getEventos(this.pagina(), this.itensPorPagina, this.termo).pipe(
            catchError((error) => {
              console.error(error);
              this.carregando.set(false);
              this.toast.error('Erro ao carregar os eventos');
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ result, pagination }) => {
        this.eventos.set(result);
        this.totalItens.set(pagination.totalItems);
        this.carregando.set(false);
      });

    this.recarregar.next();
  }

  protected filtrarEventos(event: Event): void {
    this.busca.next((event.target as HTMLInputElement).value);
  }

  protected mudarPagina(pagina: number): void {
    this.pagina.set(pagina);
    this.recarregar.next();
  }

  protected mostraImagem(imagemURL: string | null): string {
    return imagemURL ? `${environment.apiURL}Resources/Images/${imagemURL}` : 'semImagem.jpeg';
  }

  protected detalheEvento(id: number): void {
    this.router.navigate(['/eventos/detalhe', id]);
  }

  protected openModal(event: Event, template: TemplateRef<unknown>, eventoId: number): void {
    event.stopPropagation(); // não abre o detalhe da linha
    this.eventoId = eventoId;
    this.modalService.open(template, { size: 'sm' }).result.then(
      () => this.excluir(eventoId),
      () => undefined, // modal fechado sem confirmar
    );
  }

  private excluir(id: number): void {
    this.carregando.set(true);
    this.eventoService.deleteEvento(id).subscribe({
      next: (resposta) => {
        if (resposta?.message !== 'Deletado') {
          this.carregando.set(false);
          this.toast.error(`Não foi possível excluir o evento ${id}`);
          return;
        }

        this.toast.success('O evento foi excluído com sucesso.');
        // Se era o último item da página, volta uma.
        if (this.eventos().length === 1 && this.pagina() > 1) this.pagina.update((p) => p - 1);
        this.recarregar.next();
      },
      error: (error) => {
        console.error(error);
        this.carregando.set(false);
        this.toast.error(`Erro ao tentar excluir o evento ${id}`);
      },
    });
  }
}
