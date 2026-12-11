import { Observable } from 'rxjs';
import { SimulacionRequest, SimulacionResponse } from '../models/credito.model';

export abstract class CreditoRepository {
  abstract simular(data: SimulacionRequest): Observable<SimulacionResponse>;
}
