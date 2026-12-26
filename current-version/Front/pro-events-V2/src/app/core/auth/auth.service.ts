import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, Observable, of, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, AuthUser } from './auth.models';

export const REFRESH_TOKEN_KEY = 'proevents.refreshToken';

/**
 * Sessão do usuário. O access token fica somente em memória e o refresh token no sessionStorage,
 * para a sessão sobreviver ao recarregar a página e acabar ao fechar a aba.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly url = `${environment.apiUrl}/api/auth`;

  private readonly currentUser = signal<AuthUser | null>(null);
  private token: string | null = null;
  private refreshing: Observable<AuthResponse> | null = null;

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  get accessToken(): string | null {
    return this.token;
  }

  get canRestore(): boolean {
    return sessionStorage.getItem(REFRESH_TOKEN_KEY) !== null;
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.url}/login`, { email, password })
      .pipe(tap((response) => this.start(response)));
  }

  /**
   * Uma renovação por vez: a API troca o refresh token a cada uso e trata o reuso como roubo,
   * encerrando todas as sessões.
   */
  refresh(): Observable<AuthResponse> {
    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY);
    if (!refreshToken) return throwError(() => new Error('Sem sessão.'));

    this.refreshing ??= this.http.post<AuthResponse>(`${this.url}/refresh`, { refreshToken }).pipe(
      tap((response) => this.start(response)),
      catchError((error: HttpErrorResponse) => {
        // Falha de rede ou limite de tentativas não encerram a sessão.
        if (error.status === 400 || error.status === 401) this.clear();
        return throwError(() => error);
      }),
      finalize(() => (this.refreshing = null)),
      shareReplay(1),
    );
    return this.refreshing;
  }

  logout(): void {
    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY);
    const revoke: Observable<unknown> = refreshToken
      ? this.http.post(`${this.url}/logout`, { refreshToken })
      : of(null);

    // Sai da tela mesmo que a API não responda.
    revoke.pipe(catchError(() => of(null))).subscribe(() => this.expire());
  }

  /** Encerra a sessão local e volta para o login. */
  expire(): void {
    this.clear();
    void this.router.navigate(['/login']);
  }

  forgotPassword(email: string): Observable<unknown> {
    return this.http.post(`${this.url}/forgot-password`, { email });
  }

  resetPassword(email: string, code: string, newPassword: string): Observable<unknown> {
    return this.http.post(`${this.url}/reset-password`, { email, code, newPassword });
  }

  changePassword(currentPassword: string, newPassword: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.url}/change-password`, { currentPassword, newPassword })
      .pipe(tap((response) => this.start(response)));
  }

  private start(response: AuthResponse): void {
    this.token = response.accessToken;
    sessionStorage.setItem(REFRESH_TOKEN_KEY, response.refreshToken);
    this.currentUser.set(response.user);
  }

  private clear(): void {
    this.token = null;
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    this.currentUser.set(null);
  }
}
