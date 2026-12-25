import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RedeSocial } from '../models/RedeSocial';

/** Com `eventoId` 0 as redes sociais são as do palestrante logado; senão, as do evento. */
@Injectable({ providedIn: 'root' })
export class RedeSocialService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiURL}api/redesSociais`;

  getRedesSociais(eventoId: number): Observable<RedeSocial[] | null> {
    return this.http.get<RedeSocial[] | null>(this.url(eventoId));
  }

  saveRedesSociais(eventoId: number, redes: Partial<RedeSocial>[]): Observable<RedeSocial[] | null> {
    return this.http.put<RedeSocial[] | null>(this.url(eventoId), redes);
  }

  deleteRedeSocial(eventoId: number, redeSocialId: number): Observable<unknown> {
    return this.http.delete(`${this.url(eventoId)}/${redeSocialId}`);
  }

  private url(eventoId: number): string {
    return eventoId === 0 ? `${this.baseUrl}/palestrante` : `${this.baseUrl}/evento/${eventoId}`;
  }
}
