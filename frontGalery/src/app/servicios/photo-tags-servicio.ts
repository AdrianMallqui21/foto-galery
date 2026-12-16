import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Service()
export class PhotoTagsServicio {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  asignarTag(photoId: number, tagId: number): Observable<void> {
    const url = `${this.apiUrl}/photo/${photoId}/tags/${tagId}`;

    return this.http.put<void>(url, null);
  }
}
