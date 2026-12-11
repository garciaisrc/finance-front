import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CreditoRepository } from '../credito.repository';
import { SimulacionRequest, SimulacionResponse } from '../../models/credito.model';

@Injectable({ providedIn: 'root' })
export class HttpCreditoRepository extends CreditoRepository {
  private readonly api = `${environment.apiUrl}/creditos`;

  constructor(private http: HttpClient) {
    super();
  }

  simular(data: SimulacionRequest): Observable<SimulacionResponse> {
    return this.http.post<SimulacionResponse>(`${this.api}/simular`, data);
  }
}
