# Sonora — AP3 (Equipo 2)

App de música hecha con **Ionic 8 + Angular (standalone)** y **Capacitor** para Android.

## Estructura
| Carpeta | Contenido |
|---|---|
| `MiApp/` | Proyecto completo (código fuente y plataforma `android/`) |
| `interfaces/` | 3 pantallas (Inicio, Tu playlist, Festival) + capturas |
| `gestos/` | 4 gestos: swipe para eliminar, pull-to-refresh, pinch/zoom, long-press + `PROPOSITOS.md` |
| `menu/` | Menú lateral (`ion-menu` + `ion-split-pane`) + capturas |

## Ejecutar
```bash
cd MiApp
npm install
npx ionic serve          # en el navegador
npx ng build && npx cap sync android && npx cap open android   # en Android Studio
```
