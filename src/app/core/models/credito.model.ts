export interface SimulacionRequest {
  monto: number;
  tasaPeriodica: number;
  numeroCuotas: number;
}

export interface SimulacionResponse {
  valorCuota: number;
  totalAPagar: number;
  interesesAPagar: number;
}
