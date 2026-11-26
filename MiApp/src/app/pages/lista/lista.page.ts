import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonIcon,
  IonThumbnail,
  IonRefresher,
  IonRefresherContent,
  IonFab,
  IonFabButton,
  ActionSheetController,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  trash,
  heart,
  heartOutline,
  play,
  pause,
  shareSocial,
  handLeftOutline,
  volumeHigh,
  musicalNotesOutline,
} from 'ionicons/icons';

import { MiniReproductorComponent } from '../../components/mini-reproductor.component';
import { LongPressDirective } from '../../directives/long-press.directive';
import type { Item } from '../../services/data.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-lista',
  templateUrl: 'lista.page.html',
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFooter,
    IonButtons,
    IonMenuButton,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonIcon,
    IonThumbnail,
    IonRefresher,
    IonRefresherContent,
    IonFab,
    IonFabButton,
    LongPressDirective,
    MiniReproductorComponent,
  ],
})
export class ListaPage {
  data = inject(DataService);
  private sheet = inject(ActionSheetController);
  private toast = inject(ToastController);

  constructor() {
    addIcons({
      trash,
      heart,
      heartOutline,
      play,
      pause,
      shareSocial,
      handLeftOutline,
      volumeHigh,
      musicalNotesOutline,
    });
  }

  tiempo(s: number): string {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  private async avisar(mensaje: string): Promise<void> {
    const t = await this.toast.create({ message: mensaje, duration: 1600, cssClass: 'toast-app' });
    await t.present();
  }

  // Gesto 1: swipe para eliminar (ion-item-sliding)
  async eliminar(item: Item, sliding: IonItemSliding): Promise<void> {
    await sliding.close();
    this.data.eliminar(item.id);
  }

  // Gesto 2: pull-to-refresh
  refrescar(ev: CustomEvent): void {
    setTimeout(() => {
      this.data.recomendar();
      (ev.target as HTMLIonRefresherElement).complete();
      void this.avisar('Agregamos una canción recomendada al final 🎵');
    }, 800);
  }

  // Gesto 4: long-press -> menú contextual
  async menuContextual(item: Item): Promise<void> {
    const a = await this.sheet.create({
      header: item.titulo,
      subHeader: item.artista,
      buttons: [
        { text: 'Reproducir', icon: 'play', handler: () => this.data.reproducir(item) },
        {
          text: item.favorito ? 'Quitar de Me gusta' : 'Me gusta',
          icon: item.favorito ? 'heart-outline' : 'heart',
          handler: () => this.data.alternarFavorito(item.id),
        },
        {
          text: 'Compartir',
          icon: 'share-social',
          handler: () => void this.avisar(`Enlace de "${item.titulo}" copiado`),
        },
        {
          text: 'Quitar de la playlist',
          role: 'destructive',
          icon: 'trash',
          handler: () => this.data.eliminar(item.id),
        },
        { text: 'Cancelar', role: 'cancel' },
      ],
    });
    await a.present();
  }
}
