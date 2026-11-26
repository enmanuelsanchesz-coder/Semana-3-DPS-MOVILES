# Interfaces — Sonora (app de música)
3 pantallas, mínimo 3 componentes Ionic cada una.

| Pantalla | Código | Componentes | Captura |
|---|---|---|---|
| Inicio | `inicio.page.html` | ion-card (álbumes y banner), ion-refresher, ion-fab (aleatorio), ion-menu (botón ☰), ion-searchbar, ion-chip (géneros) | `inicio.png` |
| Tu playlist | `lista.page.html` | ion-list, ion-item-sliding, ion-refresher, ion-fab (reproducir/pausar), ion-card (cabecera y pista) | `lista.png` |
| Festival | `galeria.page.html` | ion-card (cartel con zoom), ion-list (información), ion-fab (ayuda) | `galeria.png` |

Las 3 pantallas comparten un **mini reproductor** en la parte inferior (`mini-reproductor.component.ts`, dentro de un `ion-footer`): muestra la canción actual, el progreso, Me gusta, reproducir/pausar y siguiente. El reproductor es simulado (avanza el tiempo, pero no suena audio).

Diseño consistente en las 3 pantallas: tema oscuro (negro) con acento verde, tarjetas redondeadas con sombra suave y fuente Poppins. Estilos en `global.scss`.
El buscador y los géneros de Inicio filtran los álbumes.
Los artistas, canciones, portadas y el cartel del festival son inventados y diseñados para la app (SVG en `src/assets/musica`); no se usa música ni imágenes de artistas reales.
