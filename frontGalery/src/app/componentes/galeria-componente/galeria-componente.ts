import { Component } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardImage, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatChip, MatChipSet } from '@angular/material/chips';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    MatCardImage,
    MatCardActions,
    MatButton,
    MatChipSet,
    MatChip,
  ],
  selector: 'app-galeria-componente',
  styleUrl: './galeria-componente.css',
  templateUrl: './galeria-componente.html',
})
export class GaleriaComponente {}
