import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonFab,
  IonFabButton,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { informationCircle, close, calendarOutline, locationOutline, ticketOutline, timeOutline } from 'ionicons/icons';

import { MiniReproductorComponent } from '../../components/mini-reproductor.component';
import { PinchZoomDirective } from '../../directives/pinch-zoom.directive';

@Component({
  selector: 'app-galeria',
  templateUrl: 'galeria.page.html',
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFooter,
    IonButtons,
    IonMenuButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonFab,
    IonFabButton,
    PinchZoomDirective,
    MiniReproductorComponent,
  ],
})
export class GaleriaPage {
  ayuda = false;
  zoom = 1;
  datos = [
    { titulo: 'Fechas', valor: '12, 13 y 14 de diciembre', icono: 'calendar-outline' },
    { titulo: 'Lugar', valor: 'Parque Central · 3 escenarios', icono: 'location-outline' },
    { titulo: 'Entradas', valor: 'Desde $25 por día', icono: 'ticket-outline' },
    { titulo: 'Puertas', valor: 'Abren a las 4:00 p. m.', icono: 'time-outline' },
  ];
  constructor() {
    addIcons({ informationCircle, close, calendarOutline, locationOutline, ticketOutline, timeOutline });
  }
}
