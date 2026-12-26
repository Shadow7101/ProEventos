import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-no-authenticated-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './no-authenticated-layout.html',
  styleUrl: './no-authenticated-layout.scss',
})
export class NoAuthenticatedLayout {}
