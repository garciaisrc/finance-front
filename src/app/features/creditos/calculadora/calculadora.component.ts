import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreditoRepository } from '../../../core/repositories/credito.repository';
import { SimulacionResponse } from '../../../core/models/credito.model';

@Component({
  selector: 'app-calculadora-credito',
  imports: [FormsModule],
  templateUrl: './calculadora.component.html',
  styleUrls: ['../../../shared/table-module.css', './calculadora.component.css'],
})
export class CalculadoraComponent {
  private creditoRepository = inject(CreditoRepository);

  monto: number | null = null;
  tasaPeriodica: number | null = null;
  numeroCuotas: number | null = null;

  resultado = signal<SimulacionResponse | null>(null);
  error = signal('');
  cargando = signal(false);

  onSubmit() {
    if (!this.monto || !this.tasaPeriodica || !this.numeroCuotas) return;

    this.error.set('');
    this.resultado.set(null);
    this.cargando.set(true);

    this.creditoRepository
      .simular({
        monto: this.monto,
        tasaPeriodica: this.tasaPeriodica,
        numeroCuotas: this.numeroCuotas,
      })
      .subscribe({
        next: (res) => {
          this.resultado.set(res);
          this.cargando.set(false);
        },
        error: (err) => {
          this.error.set(err.error?.message || 'No se pudo calcular la simulación.');
          this.cargando.set(false);
        },
      });
  }

  formatear(valor: number): string {
    return new Intl.NumberFormat('es-CO').format(valor);
  }
}
