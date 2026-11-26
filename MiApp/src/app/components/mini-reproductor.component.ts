import { Component, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { play, pause, heart, heartOutline, playSkipForward, musicalNotes } from 'ionicons/icons';

import { DataService } from '../services/data.service';

/** Barra inferior con la canción que está sonando (se usa en las 3 pantallas). */
@Component({
  selector: 'app-mini-reproductor',
  imports: [IonIcon],
  template: `
    <div class="mini">
      <div class="mini-barra"><span [style.width.%]="data.progreso() * 100"></span></div>
      @if (data.actual(); as c) {
        <img [src]="c.portada" [alt]="'Portada de ' + c.titulo" />
        <div class="mini-texto">
          <strong>{{ c.titulo }}</strong>
          <span>{{ c.artista }} · {{ tiempo(data.segundos()) }} / {{ tiempo(c.duracion) }}</span>
        </div>
        <button class="mini-btn" (click)="data.alternarFavorito(c.id)" aria-label="Me gusta">
          <ion-icon [name]="c.favorito ? 'heart' : 'heart-outline'" [class.activo]="c.favorito"></ion-icon>
        </button>
      } @else {
        <div class="mini-icono"><ion-icon name="musical-notes"></ion-icon></div>
        <div class="mini-texto">
          <strong>Nada sonando</strong>
          <span>Toca una canción para empezar</span>
        </div>
      }
      <button
        class="mini-btn play"
        (click)="data.alternar()"
        [attr.aria-label]="data.sonando() ? 'Pausar' : 'Reproducir'"
      >
        <ion-icon [name]="data.sonando() ? 'pause' : 'play'"></ion-icon>
      </button>
      <button class="mini-btn" (click)="data.siguiente()" aria-label="Siguiente">
        <ion-icon name="play-skip-forward"></ion-icon>
      </button>
    </div>
  `,
})
export class MiniReproductorComponent {
  data = inject(DataService);
  constructor() {
    addIcons({ play, pause, heart, heartOutline, playSkipForward, musicalNotes });
  }
  tiempo(s: number): string {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
}
