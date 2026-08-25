import {
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';

import {
  Region,
} from '../../../../core/models/region';
import {
  WrfApi,
} from '../../../../core/services/wrf-api';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private readonly api = inject(WrfApi);

  readonly regiones = signal<Region[]>([]);
  readonly regionSeleccionada = signal<
    Region | null
  >(null);
  readonly cargando = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.obtenerRegiones().subscribe({
      next: (respuesta) => {
        this.regiones.set(respuesta.regiones);

        const primeraDisponible =
          respuesta.regiones.find(
            (region) => region.disponible,
          ) ?? respuesta.regiones[0];

        this.regionSeleccionada.set(
          primeraDisponible ?? null,
        );

        this.cargando.set(false);
      },
      error: () => {
        this.error.set(
          'No fue posible consultar las regiones.',
        );
        this.cargando.set(false);
      },
    });
  }

  seleccionarRegion(evento: Event): void {
    const id = (
      evento.target as HTMLSelectElement
    ).value;

    const region =
      this.regiones().find(
        (item) => item.id === id,
      ) ?? null;

    this.regionSeleccionada.set(region);
  }
}