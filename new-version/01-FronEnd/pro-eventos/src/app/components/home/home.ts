import { Component } from '@angular/core';
import { Titulo } from '../../shared/titulo/titulo';

@Component({
  imports: [Titulo],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
