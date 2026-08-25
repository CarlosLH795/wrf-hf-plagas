import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  RegionesResponse,
} from '../models/region';

@Injectable({
  providedIn: 'root',
})
export class WrfApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api';

  obtenerRegiones(): Observable<RegionesResponse> {
    return this.http.get<RegionesResponse>(
      `${this.apiUrl}/regiones`,
    );
  }
}