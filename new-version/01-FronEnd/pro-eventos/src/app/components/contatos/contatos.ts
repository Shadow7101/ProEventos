import { Component } from '@angular/core';
import { Titulo } from '../../shared/titulo/titulo';

@Component({
  imports: [Titulo],
  selector: 'app-contatos',
  styleUrl: './contatos.css',
  templateUrl: './contatos.html',
})
export class Contatos {}
