import { Directive, ElementRef, OnDestroy, OnInit, inject, output } from '@angular/core';

/**
 * Avisa quando o elemento entra e sai da tela (IntersectionObserver, sem libs).
 * Usada pela landing (spec 039) para só animar a prévia de jogo que está visível.
 *
 * Uso: <section appVisivel (visivel)="naTela.set($event)">
 * Sem IntersectionObserver (navegador antigo), emite `true` uma vez.
 */
@Directive({
  selector: '[appVisivel]',
  standalone: true,
})
export class VisivelDirective implements OnInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly visivel = output<boolean>();

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.visivel.emit(true);
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) this.visivel.emit(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    this.observer.observe(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
