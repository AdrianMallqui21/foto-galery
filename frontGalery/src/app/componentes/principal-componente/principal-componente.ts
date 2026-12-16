import { Component } from '@angular/core';
import { GaleriaComponente } from '../galeria-componente/galeria-componente';
import { FiltroComponente } from '../filtro-componente/filtro-componente';
import { CabeceraComponente } from '../cabecera-componente/cabecera-componente';
import { PiePaginaComponente } from '../pie-pagina-componente/pie-pagina-componente';

@Component({
  imports: [GaleriaComponente, FiltroComponente, CabeceraComponente, PiePaginaComponente],
  selector: 'app-principal-componente',
  styleUrl: './principal-componente.css',
  templateUrl: './principal-componente.html',
})
export class PrincipalComponente {}
