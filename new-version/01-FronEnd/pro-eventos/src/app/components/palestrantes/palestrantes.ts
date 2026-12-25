import { Component } from '@angular/core';
import { Titulo } from '../../shared/titulo/titulo';
import { PalestranteLista } from './palestrante-lista/palestrante-lista';

@Component({
  imports: [PalestranteLista, Titulo],
  selector: 'app-palestrantes',
  styleUrl: './palestrantes.css',
  templateUrl: './palestrantes.html',
})
export class Palestrantes {}
