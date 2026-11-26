# Gestos implementados — Sonora (app de música)
| # | Gesto | Propósito (1 frase) | Código | Captura |
|---|---|---|---|---|
| 1 | **Swipe para eliminar** (ion-item-sliding) | Permite quitar una canción de la playlist rápido, sin abrir otra pantalla. | `lista.page.html`, `lista.page.ts` (`eliminar`) | `swipe.png` |
| 2 | **Pull-to-refresh** (ion-refresher) | Busca lanzamientos nuevos en Inicio (y recomendaciones en la playlist) con un gesto natural, sin un botón extra. | `inicio.page.html`, `inicio.page.ts` (`refrescar`); también en Tu playlist | `refresh.png` |
| 3 | **Pinch/Zoom** sobre una imagen | Permite ampliar el cartel del festival para leer todos los artistas y la letra pequeña. | `pinch-zoom.directive.ts`, usada en `galeria.page.html` | `zoom.png` |
| 4 | **Long-press** para menú contextual | Abre un menú con acciones de la canción (reproducir, Me gusta, compartir, quitar) sin llenar la pantalla de botones. | `long-press.directive.ts`, usada en `lista.page.html`; menú en `lista.page.ts` (`menuContextual`) | `longpress.png` |

## Errores encontrados y solución
- **Long-press bloqueaba el swipe:** la directiva usaba `GestureController` con `threshold: 0`, que "captura" el toque al instante y puede impedir que `ion-item-sliding` reciba el deslizamiento. Se cambió a pointer events pasivos (sin capturar), y además se evita el menú nativo del navegador al mantener presionado.
- **Evitar que el long-press también reproduzca la canción:** al soltar el dedo después de mantener presionado, el navegador manda un "click", y como tocar una canción la reproduce, el menú y la reproducción se activarían a la vez. Por eso la directiva cancela ese click cuando ya se disparó el long-press.
- **Pinch/Zoom:** `touch-action: none` impedía hacer scroll con un dedo sobre la imagen (ahora solo se bloquea cuando hay zoom); un toque justo después de pellizcar reiniciaba el zoom por error; podía dividir entre 0 si los dedos empezaban juntos. También se agregó arrastrar la imagen ampliada, un indicador "Zoom 2.6x" y un Ctrl+rueda más suave en PC.
