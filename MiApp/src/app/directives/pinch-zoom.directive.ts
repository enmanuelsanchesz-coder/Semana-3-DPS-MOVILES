import type { OnInit } from '@angular/core';
import { Directive, ElementRef, EventEmitter, HostListener, Output, Renderer2, inject } from '@angular/core';

/**
 * Gesto 3: pinch/zoom con 2 dedos.
 * - Con zoom > 1 se puede arrastrar la imagen con 1 dedo (o con el mouse).
 * - Doble toque / doble clic = restablecer.
 * - En escritorio/emulador: Ctrl + rueda del mouse (o pellizco en el touchpad).
 */
@Directive({ selector: '[appPinchZoom]', standalone: true })
export class PinchZoomDirective implements OnInit {
  private readonly min = 1;
  private readonly max = 5;

  /** Emite la escala actual (1 a 5) cada vez que cambia, para mostrarla en pantalla. */
  @Output() zoomChange = new EventEmitter<number>();

  private escala = 1;
  private x = 0;
  private y = 0;

  // estado del pellizco
  private base = 1;
  private distInicial = 0;
  // estado del arrastre
  private arrastrando = false;
  private ultimoX = 0;
  private ultimoY = 0;
  // estado del doble toque
  private ultimoTap = 0;
  private huboMultitouch = false;

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private r = inject(Renderer2);

  ngOnInit(): void {
    const el = this.el.nativeElement;
    this.r.setStyle(el, 'transform-origin', 'center center');
    this.r.setStyle(el, 'transition', 'transform .08s ease-out');
    this.r.setStyle(el, 'will-change', 'transform');
    this.r.setStyle(el, 'user-select', 'none');
    this.r.setAttribute(el, 'draggable', 'false');
    this.actualizarTouchAction();
  }

  // ---------- helpers ----------
  private dist(t: TouchList): number {
    return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  }

  /** Sin zoom se permite el scroll normal con 1 dedo; con zoom, el gesto es nuestro (para arrastrar). */
  private actualizarTouchAction(): void {
    this.r.setStyle(this.el.nativeElement, 'touch-action', this.escala > 1 ? 'none' : 'pan-x pan-y');
  }

  /** Limita el desplazamiento para que la imagen no se salga de su contenedor. */
  private limitar(): void {
    const el = this.el.nativeElement;
    const maxX = (el.offsetWidth * (this.escala - 1)) / 2;
    const maxY = (el.offsetHeight * (this.escala - 1)) / 2;
    this.x = Math.min(Math.max(this.x, -maxX), maxX);
    this.y = Math.min(Math.max(this.y, -maxY), maxY);
  }

  private aplicar(): void {
    this.escala = Math.min(Math.max(this.escala, this.min), this.max);
    if (this.escala === 1) {
      this.x = 0;
      this.y = 0;
    }
    this.limitar();
    this.r.setStyle(this.el.nativeElement, 'transform', `translate(${this.x}px, ${this.y}px) scale(${this.escala})`);
    this.zoomChange.emit(Math.round(this.escala * 10) / 10);
    this.actualizarTouchAction();
  }

  // ---------- táctil ----------
  @HostListener('touchstart', ['$event']) start(e: TouchEvent): void {
    if (e.touches.length === 2) {
      this.huboMultitouch = true;
      this.arrastrando = false;
      this.distInicial = this.dist(e.touches);
      this.base = this.escala;
      return;
    }
    if (e.touches.length === 1) {
      const ahora = Date.now();
      // Doble toque: solo cuenta si los dos toques fueron de un dedo (no al terminar un pellizco)
      if (!this.huboMultitouch && ahora - this.ultimoTap < 300) {
        this.reset();
        this.ultimoTap = 0;
        return;
      }
      this.ultimoTap = ahora;
      this.huboMultitouch = false;
      this.arrastrando = this.escala > 1;
      this.ultimoX = e.touches[0].clientX;
      this.ultimoY = e.touches[0].clientY;
    }
  }

  @HostListener('touchmove', ['$event']) move(e: TouchEvent): void {
    if (e.touches.length === 2 && this.distInicial > 0) {
      e.preventDefault();
      this.escala = this.base * (this.dist(e.touches) / this.distInicial);
      this.aplicar();
    } else if (e.touches.length === 1 && this.arrastrando) {
      e.preventDefault();
      const t = e.touches[0];
      this.x += t.clientX - this.ultimoX;
      this.y += t.clientY - this.ultimoY;
      this.ultimoX = t.clientX;
      this.ultimoY = t.clientY;
      this.aplicar();
    }
  }

  @HostListener('touchend', ['$event']) end(e: TouchEvent): void {
    if (e.touches.length < 2) this.distInicial = 0;
    if (e.touches.length === 1) {
      // queda un dedo tras el pellizco: continuar como arrastre sin saltos
      this.arrastrando = this.escala > 1;
      this.ultimoX = e.touches[0].clientX;
      this.ultimoY = e.touches[0].clientY;
    }
    if (e.touches.length === 0) this.arrastrando = false;
  }

  @HostListener('touchcancel') cancel(): void {
    this.distInicial = 0;
    this.arrastrando = false;
  }

  // ---------- escritorio / emulador ----------
  @HostListener('wheel', ['$event']) wheel(e: WheelEvent): void {
    if (!e.ctrlKey) return;
    e.preventDefault();
    // factor proporcional: funciona igual con rueda de mouse y con pellizco de touchpad
    this.escala *= Math.exp(-e.deltaY * 0.003);
    this.aplicar();
  }

  @HostListener('mousedown', ['$event']) mouseDown(e: MouseEvent): void {
    if (this.escala <= 1 || e.button !== 0) return;
    e.preventDefault();
    this.arrastrando = true;
    this.ultimoX = e.clientX;
    this.ultimoY = e.clientY;
  }

  @HostListener('window:mousemove', ['$event']) mouseMove(e: MouseEvent): void {
    if (!this.arrastrando || e.buttons !== 1) return;
    this.x += e.clientX - this.ultimoX;
    this.y += e.clientY - this.ultimoY;
    this.ultimoX = e.clientX;
    this.ultimoY = e.clientY;
    this.aplicar();
  }

  @HostListener('window:mouseup') mouseUp(): void {
    this.arrastrando = false;
  }

  @HostListener('dblclick') reset(): void {
    this.escala = 1;
    this.aplicar();
  }
}
