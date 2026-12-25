import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Lote } from '../models/Lote';

@Injectable({ providedIn: 'root' })
export class LoteService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiURL}api/lotes`;

  getLotesByEventoId(eventoId: number): Observable<Lote[] | null> {
    return this.http.get<Lote[] | null>(`${this.baseUrl}/${eventoId}`);
  }

  saveLotes(eventoId: number, lotes: Partial<Lote>[]): Observable<Lote[] | null> {
    return this.http.put<Lote[] | null>(`${this.baseUrl}/${eventoId}`, lotes);
  }

  deleteLote(eventoId: number, loteId: number): Observable<unknown> {
    return this.http.delete(`${this.baseUrl}/${eventoId}/${loteId}`);
  }
}
