import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonContent,
  IonList,
  IonListHeader,
  IonItem,
  IonIcon,
  IonLabel,
  IonMenuToggle,
  IonRouterOutlet,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeOutline, musicalNotesOutline, ticketOutline, musicalNote } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonHeader,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonIcon,
    IonLabel,
    IonMenuToggle,
    IonRouterOutlet,
  ],
})
export class AppComponent {
  paginas = [
    { titulo: 'Inicio', url: '/inicio', icono: 'home-outline' },
    { titulo: 'Tu playlist', url: '/lista', icono: 'musical-notes-outline' },
    { titulo: 'Festival', url: '/galeria', icono: 'ticket-outline' },
  ];
  constructor() {
    addIcons({ homeOutline, musicalNotesOutline, ticketOutline, musicalNote });
  }
}
