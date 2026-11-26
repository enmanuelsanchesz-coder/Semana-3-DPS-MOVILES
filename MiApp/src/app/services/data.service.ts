import { Injectable, computed, signal } from '@angular/core';

/** Un álbum (o playlist) que se ve en Inicio. */
export interface Album {
  id: number;
  titulo: string;
  artista: string;
  genero: string;
  portada: string;
}

/** Una canción de "Tu playlist". */
export interface Item {
  id: number;
  titulo: string;
  artista: string;
  duracion: number; // en segundos
  portada: string;
  favorito: boolean;
}

/** Portadas originales hechas para la app (src/assets/musica). */
const portada = (nombre: string): string => `assets/musica/${nombre}.svg`;

/** Artistas y canciones inventados para la app. */
const ALBUMES: Album[] = [
  { id: 1, titulo: 'Noches de Neón', artista: 'Kora Vega', genero: 'Pop', portada: portada('noches-de-neon') },
  { id: 2, titulo: 'Marea Alta', artista: 'Mar de Fondo', genero: 'Indie', portada: portada('marea-alta') },
  { id: 3, titulo: 'Ciudad Dormida', artista: 'Los Satélites', genero: 'Rock', portada: portada('ciudad-dormida') },
  { id: 4, titulo: 'Fuego Lento', artista: 'Luna Roja', genero: 'Reguetón', portada: portada('fuego-lento') },
  { id: 5, titulo: 'Jardín Secreto', artista: 'Brisa Norte', genero: 'Indie', portada: portada('jardin-secreto') },
  { id: 6, titulo: 'Ruta 66', artista: 'Neón 84', genero: 'Rock', portada: portada('ruta-66') },
];

/** Álbumes que "salen" al deslizar hacia abajo en Inicio (pull-to-refresh). */
const NUEVOS: Omit<Album, 'id'>[] = [
  { titulo: 'Lluvia Lo-fi', artista: 'Dúo Cometa', genero: 'Lo-fi', portada: portada('lluvia-lofi') },
  { titulo: 'Ritmo Caribe', artista: 'Tropicanos', genero: 'Reguetón', portada: portada('ritmo-caribe') },
];

/** Canciones de cada álbum (título y duración en segundos). */
const CANCIONES: Record<string, [string, number][]> = {
  'Noches de Neón': [
    ['Luces de la ciudad', 204],
    ['Bailando sola', 187],
    ['Neón', 221],
  ],
  'Marea Alta': [
    ['Sal en la piel', 236],
    ['Faro', 198],
  ],
  'Ciudad Dormida': [
    ['Insomnio', 245],
    ['Calle 8', 212],
  ],
  'Fuego Lento': [
    ['Fuego lento', 193],
    ['Contigo', 178],
  ],
  'Jardín Secreto': [
    ['Primavera', 201],
    ['Raíces', 229],
  ],
  'Ruta 66': [
    ['Kilómetro cero', 254],
    ['Motor', 207],
  ],
  'Lluvia Lo-fi': [
    ['Gotas', 165],
    ['Café y lluvia', 182],
  ],
  'Ritmo Caribe': [
    ['Arena', 190],
    ['Verano eterno', 205],
  ],
};

@Injectable({ providedIn: 'root' })
export class DataService {
  private siguienteId = 100;
  private nuevos = 0;
  private temporizador?: ReturnType<typeof setInterval>;

  /** Álbumes de Inicio. */
  albumes = signal<Album[]>([...ALBUMES]);

  /** "Tu playlist" (empieza con algunas canciones para la demostración). */
  items = signal<Item[]>([
    this.cancion(ALBUMES[0], 0),
    this.cancion(ALBUMES[3], 0, true),
    this.cancion(ALBUMES[1], 0),
    this.cancion(ALBUMES[2], 0),
    this.cancion(ALBUMES[4], 0),
    this.cancion(ALBUMES[5], 1),
  ]);

  /** Mini reproductor: canción actual, si está sonando y segundos transcurridos. */
  actual = signal<Item | null>(this.items()[0] ?? null); // empieza con la primera canción en pausa
  sonando = signal(false);
  segundos = signal(0);
  progreso = computed(() => {
    const c = this.actual();
    return c ? this.segundos() / c.duracion : 0;
  });

  /** Duración total de la playlist en minutos. */
  minutosTotales = computed(() => Math.round(this.items().reduce((s, i) => s + i.duracion, 0) / 60));

  private cancion(album: Album | Omit<Album, 'id'>, n: number, favorito = false): Item {
    const [titulo, duracion] = CANCIONES[album.titulo][n];
    return { id: this.siguienteId++, titulo, artista: album.artista, duracion, portada: album.portada, favorito };
  }

  // ---------- Reproductor (simulado: no suena audio, solo avanza el tiempo) ----------
  reproducir(c: Item): void {
    this.actual.set(c);
    this.segundos.set(0);
    this.sonando.set(true);
    this.iniciarTemporizador();
  }

  /** Reproduce la primera canción de un álbum (y la agrega a la playlist si no está). */
  reproducirAlbum(a: Album): void {
    const c = this.cancion(a, 0);
    const existente = this.items().find((i) => i.titulo === c.titulo && i.artista === c.artista);
    if (!existente) this.items.update((l) => [c, ...l]);
    this.reproducir(existente ?? c);
  }

  alternar(): void {
    if (!this.actual()) {
      const primera = this.items()[0];
      if (primera) this.reproducir(primera);
      return;
    }
    this.sonando.update((s) => !s);
  }

  aleatorio(): void {
    const l = this.items();
    if (l.length) this.reproducir(l[Math.floor(Math.random() * l.length)]);
  }

  siguiente(): void {
    const l = this.items();
    if (!l.length) return;
    const i = l.findIndex((c) => c.id === this.actual()?.id);
    this.reproducir(l[(i + 1) % l.length]);
  }

  private iniciarTemporizador(): void {
    if (this.temporizador) return;
    this.temporizador = setInterval(() => {
      const c = this.actual();
      if (!c || !this.sonando()) return;
      if (this.segundos() + 1 >= c.duracion) this.siguiente();
      else this.segundos.update((s) => s + 1);
    }, 1000);
  }

  // ---------- Playlist ----------
  eliminar(id: number): void {
    this.items.update((l) => l.filter((i) => i.id !== id));
    if (this.actual()?.id === id) {
      this.actual.set(null);
      this.sonando.set(false);
    }
  }

  alternarFavorito(id: number): void {
    this.items.update((l) => l.map((i) => (i.id === id ? { ...i, favorito: !i.favorito } : i)));
    const c = this.actual();
    if (c?.id === id) this.actual.set({ ...c, favorito: !c.favorito });
  }

  /** Pull-to-refresh en la playlist: se agrega una canción recomendada. */
  recomendar(): void {
    const todos = [...ALBUMES, ...NUEVOS];
    const album = todos[this.siguienteId % todos.length];
    const canciones = CANCIONES[album.titulo];
    this.items.update((l) => [...l, this.cancion(album, canciones.length - 1)]);
  }

  /** Pull-to-refresh en Inicio: aparece un álbum nuevo. */
  refrescar(): void {
    const nuevo = NUEVOS[this.nuevos % NUEVOS.length];
    this.nuevos++;
    this.albumes.update((l) => [{ ...nuevo, id: this.siguienteId++ }, ...l]);
  }
}
