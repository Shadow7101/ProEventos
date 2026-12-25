import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-titulo',
  styleUrl: './titulo.css',
  templateUrl: './titulo.html',
})
export class Titulo {
  private readonly router = inject(Router);

  readonly titulo = input.required<string>();
  readonly iconClass = input('fa fa-user');
  readonly subtitulo = input('Desde 2021');
  readonly botaoListar = input(false);

  protected listar(): void {
    this.router.navigate([`/${this.titulo().toLocaleLowerCase()}/lista`]);
  }
}
