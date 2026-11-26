import type { OnDestroy, OnInit } from '@angular/core';
import { Directive, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';

/**
 * Gesto 4: long-press. Se dispara si el dedo (o el mouse) queda quieto `ms` milisegundos.
 *
 * Usa pointer events "pasivos" en lugar de GestureController: así NO captura el gesto
 * y no bloquea el swipe de ion-item-sliding ni el scroll de ion-content.
 */
@Directive({ selector: '[appLongPress]', standalone: true })
export class LongPressDirective implements OnInit, OnDestroy {
  @Input() ms = 600;
  @Output() appLongPress = new EventEmitter<void>();

  private timer?: ReturnType<typeof setTimeout>;
  private inicioX = 0;
  private inicioY = 0;
  private disparado = false;
  private readonly tolerancia = 10; // px: si se mueve más, es swipe/scroll, no long-press
  private quitarListeners: (() => void)[] = [];

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);

  ngOnInit(): void {
    const el = this.el.nativeElement;
    // Fuera de la zona de Angular para no disparar detección de cambios en cada pointermove
    this.zone.runOutsideAngular(() => {
      this.escuchar(el, 'pointerdown', (e) => this.inicio(e as PointerEvent));
      this.escuchar(el, 'pointermove', (e) => this.mover(e as PointerEvent));
      this.escuchar(el, 'pointerup', () => this.cancelar());
      this.escuchar(el, 'pointercancel', () => this.cancelar());
      this.escuchar(el, 'pointerleave', () => this.cancelar());
      // Evita el menú nativo del navegador (y la selección de texto) al mantener presionado
      this.escuchar(el, 'contextmenu', (e) => e.preventDefault());
      // Si ya se disparó el long-press, el "click" al soltar no debe ejecutar otra acción
      this.escuchar(
        el,
        'click',
        (e) => {
          if (this.disparado) {
            e.preventDefault();
            e.stopPropagation();
            this.disparado = false;
          }
        },
        true,
      );
    });
    el.style.setProperty('-webkit-user-select', 'none');
    el.style.setProperty('user-select', 'none');
    el.style.setProperty('-webkit-touch-callout', 'none');
  }

  private escuchar(el: HTMLElement, tipo: string, fn: (e: Event) => void, captura = false): void {
    el.addEventListener(tipo, fn, { passive: tipo !== 'contextmenu' && tipo !== 'click', capture: captura });
    this.quitarListeners.push(() => el.removeEventListener(tipo, fn, { capture: captura }));
  }

  private inicio(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && e.button !== 0) return; // solo botón izquierdo
    this.cancelar();
    this.disparado = false;
    this.inicioX = e.clientX;
    this.inicioY = e.clientY;
    this.timer = setTimeout(() => {
      this.disparado = true;
      this.zone.run(() => this.appLongPress.emit());
    }, this.ms);
  }

  private mover(e: PointerEvent): void {
    if (!this.timer) return;
    if (Math.abs(e.clientX - this.inicioX) > this.tolerancia || Math.abs(e.clientY - this.inicioY) > this.tolerancia) {
      this.cancelar();
    }
  }

  private cancelar(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
  }

  ngOnDestroy(): void {
    this.cancelar();
    this.quitarListeners.forEach((q) => q());
  }
}
