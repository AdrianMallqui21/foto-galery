import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent, MatCardImage } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { PhotoServicio } from '../../servicios/photo-servicio';
import { PhotoModelo } from '../../modelos/photo-modelo';
import { finalize } from 'rxjs';
import { TagServicio } from '../../servicios/tag-servicio';
import { PhotoTagsServicio } from '../../servicios/photo-tags-servicio';
import { TagModelo } from '../../modelos/tag-modelo';

@Component({
  imports: [MatCard, MatCardContent, MatCardImage, MatCardActions, MatButton, MatChipSet, MatChip],
  selector: 'app-galeria-componente',
  styleUrl: './galeria-componente.css',
  templateUrl: './galeria-componente.html',
})
export class GaleriaComponente implements OnInit {
  private readonly photoServicio = inject(PhotoServicio);

  readonly fotos = signal<PhotoModelo[]>([]);
  readonly cargando = signal(false);
  readonly error = signal('');
  readonly subiendo = signal(false);

  private readonly tagServicio = inject(TagServicio);
  private readonly photoTagsServicio = inject(PhotoTagsServicio);

  readonly fotoConSelector = signal<number | null>(null);
  readonly tagsDisponibles = signal<TagModelo[]>([]);
  readonly procesandoTag = signal(false);

  ngOnInit(): void {
    this.cargarFotos();
  }

  cargarFotos(tagId?: number): void {
    this.cargando.set(true);
    this.error.set('');

    this.photoServicio
      .listarFotos(tagId)
      .pipe(finalize(() => this.cargando.set(false)))
      .subscribe({
        next: (fotos) => this.fotos.set(fotos),
        error: () => this.error.set('No se pudieron cargar las fotos.'),
      });
  }

  eliminarFoto(fotoId: number): void {
    this.error.set('');

    this.photoServicio.eliminarFoto(fotoId).subscribe({
      next: () => this.fotos.update((fotos) => fotos.filter((foto) => foto.id !== fotoId)),
      error: () => this.error.set('No se pudo eliminar la foto.'),
    });
  }

  subirFoto(selector: HTMLInputElement): void {
    const archivo = selector.files?.[0];
    if (!archivo) {
      return;
    }

    selector.value = '';
    this.error.set('');
    this.subiendo.set(true);

    this.photoServicio
      .subirFoto(archivo)
      .pipe(finalize(() => this.subiendo.set(false)))
      .subscribe({
        next: () => this.cargarFotos(),
        error: (respuesta) => {
          const detalle = respuesta.error?.detail;
          this.error.set(typeof detalle === 'string' ? detalle : 'No se pudo subir la imagen.');
        },
      });
  }

  mostrarEtiquetas(foto: PhotoModelo): void {
    if (this.fotoConSelector() === foto.id) {
      this.fotoConSelector.set(null);
      return;
    }

    this.error.set('');
    this.procesandoTag.set(true);

    this.tagServicio
      .listarTags()
      .pipe(finalize(() => this.procesandoTag.set(false)))
      .subscribe({
        next: (tags) => {
          const asignadas = new Set(foto.tags.map((tag) => tag.id));
          this.tagsDisponibles.set(tags.filter((tag) => !asignadas.has(tag.id)));
          this.fotoConSelector.set(foto.id);
        },
        error: () => this.error.set('No se pudieron cargar las etiquetas.'),
      });
  }

  asignarEtiqueta(fotoId: number, selector: HTMLSelectElement): void {
    const tag = this.tagsDisponibles().find((item) => item.id === Number(selector.value));
    if (!tag) return;

    selector.value = '';
    this.error.set('');
    this.procesandoTag.set(true);

    this.photoTagsServicio
      .asignarTag(fotoId, tag.id)
      .pipe(finalize(() => this.procesandoTag.set(false)))
      .subscribe({
        next: () => {
          this.fotos.update((fotos) =>
            fotos.map((foto) =>
              foto.id === fotoId ? { ...foto, tags: [...foto.tags, tag] } : foto,
            ),
          );
          this.fotoConSelector.set(null);
        },
        error: () => this.error.set('No se pudo asignar la etiqueta.'),
      });
  }
}
