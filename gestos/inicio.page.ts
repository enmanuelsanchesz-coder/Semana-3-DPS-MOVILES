import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter,
  IonButtons,
  IonMenuButton,
  IonSearchbar,
  IonChip,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonRefresher,
  IonRefresherContent,
  IonFab,
  IonFabButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { play, shuffle, searchOutline, musicalNotes } from 'ionicons/icons';

import { MiniReproductorComponent } from '../../components/mini-reproductor.component';
import type { Album } from '../../services/data.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-inicio',
  templateUrl: 'inicio.page.html',
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFooter,
    IonButtons,
    IonMenuButton,
    IonSearchbar,
    IonChip,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonRefresher,
    IonRefresherContent,
    IonFab,
    IonFabButton,
    IonIcon,
    MiniReproductorComponent,
  ],
})
export class InicioPage {
  data = inject(DataService);

  generos = ['Todos', 'Pop', 'Rock', 'Indie', 'Reguetón', 'Lo-fi'];
  genero = signal('Todos');
  busqueda = signal('');

  /** Saludo según la hora del día. */
  saludo = ((h) => (h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'))(new Date().getHours());

  /** Álbumes filtrados por la búsqueda (título o artista) y el género. */
  filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const g = this.genero();
    return this.data
      .albumes()
      .filter((a) => g === 'Todos' || a.genero === g)
      .filter((a) => !texto || `${a.titulo} ${a.artista}`.toLowerCase().includes(texto));
  });

  constructor() {
    addIcons({ play, shuffle, searchOutline, musicalNotes });
  }

  reproducir(a: Album): void {
    this.data.reproducirAlbum(a);
  }

  // Gesto 2: pull-to-refresh
  refrescar(ev: CustomEvent): void {
    setTimeout(() => {
      this.data.refrescar();
      (ev.target as HTMLIonRefresherElement).complete();
    }, 800);
  }
}
