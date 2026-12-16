import { Component, inject, signal, ViewChild } from '@angular/core';
import type { OnInit } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

import type { TagModelo } from '../../../modelos/tag-modelo';
import { TagServicio } from '../../../servicios/tag-servicio';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-modificar-dialogo',
  imports: [
    MatDialogModule,
    MatTableModule,
    MatSort,
    MatSortHeader,
    MatFormField,
    MatInput,
    MatLabel,
    MatButton,
    FormsModule,
    MatIconButton,
    MatIcon,
  ],
  templateUrl: './modificar-dialogo.html',
  styleUrl: './modificar-dialogo.css',
})
export class ModificarDialogo implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  private readonly tagServicio = inject(TagServicio);
  private readonly dialogRef = inject(MatDialogRef<ModificarDialogo>);
  readonly displayedColumns = ['id', 'name', 'acciones'];
  readonly dataSource = new MatTableDataSource<TagModelo>([]);
  readonly error = signal('');
  readonly nombreEtiqueta = signal('');
  readonly guardando = signal(false);
  readonly eliminandoId = signal<number | null>(null);

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void {
    this.cargarData();
  }

  private cargarData(): void {
    this.error.set('');

    this.tagServicio.listarTags().subscribe({
      next: (tags) => {
        this.dataSource.data = tags;
      },
      error: () => this.error.set('No se pudieron cargar las etiquetas.'),
    });
  }

  registrarEtiqueta(): void {
    const nombre = this.nombreEtiqueta().trim();
    if (!nombre || this.guardando()) {
      return;
    }

    this.error.set('');
    this.guardando.set(true);

    this.tagServicio
      .crearTag(nombre)
      .pipe(finalize(() => this.guardando.set(false)))
      .subscribe({
        next: () => {
          this.nombreEtiqueta.set('');
          this.cargarData();
        },
        error: (respuesta) => {
          this.error.set(
            respuesta.status === 409
              ? 'Ya existe una etiqueta con ese nombre.'
              : 'No se pudo crear la etiqueta.',
          );
        },
      });
  }

  OnSubmit(): void {
    this.registrarEtiqueta();
  }

  cerrarDialogo(): void {
    this.dialogRef.close();
  }

  eliminarEtiqueta(tagId: number): void {
    if (this.eliminandoId() !== null || this.guardando()) {
      return;
    }

    this.error.set('');
    this.eliminandoId.set(tagId);

    this.tagServicio
      .eliminarTag(tagId)
      .pipe(finalize(() => this.eliminandoId.set(null)))
      .subscribe({
        next: () => {
          this.dataSource.data = this.dataSource.data.filter((etiqueta) => etiqueta.id !== tagId);
        },
        error: () => this.error.set('No se pudo eliminar la etiqueta.'),
      });
  }
}
