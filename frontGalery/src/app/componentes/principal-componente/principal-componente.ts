import { Component } from '@angular/core';
import { GaleriaComponente } from '../galeria-componente/galeria-componente';
import { FiltroComponente } from '../filtro-componente/filtro-componente';

@Component({
  imports: [GaleriaComponente, FiltroComponente],
  selector: 'app-principal-componente',
  styleUrl: './principal-componente.css',
  templateUrl: './principal-componente.html',
})
export class PrincipalComponente {}
