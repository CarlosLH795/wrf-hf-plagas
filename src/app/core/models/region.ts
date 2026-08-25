export interface Region {
  id: string;
  nombre: string;
  tipo: string;
  zona_horaria: string;
  activa: boolean;
  disponible: boolean;
  ultima_corrida: string | null;
  cantidad_corridas: number;
}

export interface RegionesResponse {
  total: number;
  regiones: Region[];
}