import { Component } from '@angular/core';
import { Titulo } from '../../shared/titulo/titulo';

@Component({
  imports: [Titulo],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
