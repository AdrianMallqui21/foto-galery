import { Component } from '@angular/core';
import { GaleriaComponente } from '../galeria-componente/galeria-componente';

@Component({
  imports: [GaleriaComponente],
  selector: 'app-principal-componente',
  styleUrl: './principal-componente.css',
  templateUrl: './principal-componente.html',
})
export class PrincipalComponente {}
