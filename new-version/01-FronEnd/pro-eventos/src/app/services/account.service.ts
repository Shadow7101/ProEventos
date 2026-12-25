import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { User } from '../models/identity/User';
import { UserLogin } from '../models/identity/UserLogin';
import { UserRegister } from '../models/identity/UserRegister';
import { UserUpdate } from '../models/identity/UserUpdate';

@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiURL}api/account/`;

  private readonly user = signal<User | null>(JSON.parse(localStorage.getItem('user') ?? 'null'));
  readonly currentUser = this.user.asReadonly();

  login(model: UserLogin): Observable<void> {
    return this.http.post<User>(`${this.baseUrl}login`, model).pipe(
      tap((user) => this.setCurrentUser(user)),
      map(() => undefined),
    );
  }

  register(model: UserRegister): Observable<void> {
    return this.http.post<User>(`${this.baseUrl}register`, model).pipe(
      tap((user) => this.setCurrentUser(user)),
      map(() => undefined),
    );
  }

  getUser(): Observable<UserUpdate> {
    return this.http.get<UserUpdate>(`${this.baseUrl}getUser`);
  }

  updateUser(model: Partial<UserUpdate>): Observable<void> {
    return this.http.put<User | null>(`${this.baseUrl}updateUser`, model).pipe(
      tap((user) => {
        // A API responde sem corpo quando nada é salvo.
        if (user) this.setCurrentUser(user);
      }),
      map(() => undefined),
    );
  }

  uploadImage(file: File): Observable<UserUpdate | null> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<UserUpdate | null>(`${this.baseUrl}upload-image`, formData);
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
    this.user.set(user);
  }

  logout(): void {
    localStorage.removeItem('user');
    this.user.set(null);
  }
}
