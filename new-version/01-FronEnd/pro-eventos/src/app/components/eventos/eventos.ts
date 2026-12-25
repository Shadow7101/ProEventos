import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Titulo } from '../../shared/titulo/titulo';

@Component({
  imports: [RouterOutlet, Titulo],
  selector: 'app-eventos',
  styleUrl: './eventos.css',
  templateUrl: './eventos.html',
})
export class Eventos {}
