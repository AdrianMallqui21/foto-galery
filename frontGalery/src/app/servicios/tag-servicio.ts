import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { TagModelo } from '../modelos/tag-modelo';

@Service()
export class TagServicio {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  listarTags(): Observable<TagModelo[]> {
    return this.http.get<TagModelo[]>(`${this.apiUrl}/tags`);
  }

  crearTag(nombre: string): Observable<TagModelo> {
    return this.http.post<TagModelo>(`${this.apiUrl}/tag`, { name: nombre });
  }

  eliminarTag(tagId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tag/${tagId}`);
  }
}
