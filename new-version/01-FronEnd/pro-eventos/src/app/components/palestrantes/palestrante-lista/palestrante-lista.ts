import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { EMPTY, Subject, catchError, debounceTime, distinctUntilChanged, map, merge, switchMap, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Palestrante } from '../../../models/Palestrante';
import { PalestranteService } from '../../../services/palestrante.service';
import { ToastService } from '../../../shared/toast/toast.service';

@Component({
  imports: [NgbPagination],
  selector: 'app-palestrante-lista',
  styleUrl: './palestrante-lista.css',
  templateUrl: './palestrante-lista.html',
})
export class PalestranteLista {
  private readonly palestranteService = inject(PalestranteService);
  private readonly toast = inject(ToastService);

  protected readonly palestrantes = signal<Palestrante[]>([]);
  protected readonly carregando = signal(true);
  protected readonly pagina = signal(1);
  protected readonly totalItens = signal(0);
  protected readonly itensPorPagina = 3;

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
          this.palestranteService
            .getPalestrantes(this.pagina(), this.itensPorPagina, this.termo)
            .pipe(
              catchError((error) => {
                console.error(error);
                this.carregando.set(false);
                this.toast.error('Erro ao carregar os palestrantes');
                return EMPTY;
              }),
            ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ result, pagination }) => {
        this.palestrantes.set(result);
        this.totalItens.set(pagination.totalItems);
        this.carregando.set(false);
      });

    this.recarregar.next();
  }

  protected filtrarPalestrantes(event: Event): void {
    this.busca.next((event.target as HTMLInputElement).value);
  }

  protected mudarPagina(pagina: number): void {
    this.pagina.set(pagina);
    this.recarregar.next();
  }

  protected getImagemURL(imagemURL: string | null): string {
    return imagemURL ? `${environment.apiURL}Resources/Perfil/${imagemURL}` : 'perfil.png';
  }
}
