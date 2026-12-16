import { Component, inject, OnInit, output, signal } from '@angular/core';
import { TagServicio } from '../../servicios/tag-servicio';
import { TagModelo } from '../../modelos/tag-modelo';
import { MatFormField } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ModificarDialogo } from './modificar-dialogo/modificar-dialogo';

@Component({
  imports: [MatFormField, MatSelect, MatOption, MatButton],
  selector: 'app-filtro-componente',
  styleUrl: './filtro-componente.css',
  templateUrl: './filtro-componente.html',
})
export class FiltroComponente implements OnInit {
  private readonly tagServicio = inject(TagServicio);
  private readonly dialog = inject(MatDialog);

  readonly tags = signal<TagModelo[]>([]);
  readonly tagSeleccionado = signal<number | ''>('');
  readonly error = signal('');
  readonly buscar = output<number | undefined>();

  ngOnInit(): void {
    this.tagServicio.listarTags().subscribe({
      next: (tags) => this.tags.set(tags),
      error: () => this.error.set('No se pudieron cargar las etiquetas.'),
    });
  }

  aplicarFiltro(): void {
    const tagId = this.tagSeleccionado();
    this.buscar.emit(tagId === '' ? undefined : tagId);
  }

  abrir_dialogo(): void {
    this.dialog.open(ModificarDialogo, {
      width: '865px',
      maxWidth: 'calc(100vw - 32px)',
      autoFocus: 'dialog',
      ariaLabelledBy: 'titulo-etiquetas',
    });
  }
}
