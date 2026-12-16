import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PhotoModelo } from '../modelos/photo-modelo';
import { environment } from '../../environments/environment';

@Service()
export class PhotoServicio {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  listarFotos(tagId?: number): Observable<PhotoModelo[]> {
    const params: Record<string, number> = tagId === undefined ? {} : { tag_id: tagId };
    return this.http.get<PhotoModelo[]>(`${this.apiUrl}/photos`, { params });
  }

  subirFoto(archivo: File): Observable<PhotoModelo> {
    const formulario = new FormData();
    formulario.append('file', archivo);

    return this.http.post<PhotoModelo>(`${this.apiUrl}/photo`, formulario);
  }

  eliminarFoto(fotoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/photo/${fotoId}`);
  }
}
