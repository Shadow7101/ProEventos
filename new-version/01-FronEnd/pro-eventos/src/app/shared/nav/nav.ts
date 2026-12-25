import { TitleCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgbCollapse, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { filter, map } from 'rxjs';
import { AccountService } from '../../services/account.service';

@Component({
  imports: [NgbCollapse, NgbDropdownModule, RouterLink, RouterLinkActive, TitleCasePipe],
  selector: 'app-nav',
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  private readonly router = inject(Router);
  protected readonly accountService = inject(AccountService);
  protected readonly isCollapsed = signal(true);

  // O menu não aparece na tela de login.
  protected readonly showMenu = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects !== '/user/login'),
    ),
    { initialValue: this.router.url !== '/user/login' },
  );

  logout(): void {
    this.accountService.logout();
    this.router.navigateByUrl('/user/login');
  }
}
