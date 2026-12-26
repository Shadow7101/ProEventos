import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccessService } from '../../../core/access/access.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly auth = inject(AuthService);
  protected readonly access = inject(AccessService);
}
