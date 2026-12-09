import { Component, Type, provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisivelDirective } from '../visivel.directive';
import { MolduraPrevia } from './moldura-previa';
import { PreviaIsolateus } from './previa-isolateus';
import { PreviaQlick } from './previa-qlick';
import { PreviaWor } from './previa-wor';

describe('MolduraPrevia (039)', () => {
  let fixture: ComponentFixture<MolduraPrevia>;
  const el = () => fixture.nativeElement as HTMLElement;
  const fig = () => el().querySelector('figure') as HTMLElement;
  const botao = () => el().querySelector('button.pausa') as HTMLButtonElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MolduraPrevia],
      providers: [provideZonelessChangeDetection()],
    });
    fixture = TestBed.createComponent(MolduraPrevia);
    fixture.componentRef.setInput('jogo', 'qlick');
    fixture.componentRef.setInput('descricao', 'Prévia do quiz');
  });

  it('anima por padrão e descreve a cena para o leitor de tela', () => {
    fixture.detectChanges();
    expect(fig().classList).toContain('previa-cena');
    expect(fig().classList).not.toContain('previa-parada');
    expect(fig().dataset['jogo']).toBe('qlick');
    expect(el().querySelector('figcaption')?.textContent).toContain('Prévia do quiz');
    expect(el().querySelector('.telao')?.getAttribute('aria-hidden')).toBe('true');
    expect(el().querySelector('.celular')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('para quando o usuário pausa, e o botão diz como retomar', () => {
    fixture.componentRef.setInput('pausada', true);
    fixture.detectChanges();
    expect(fig().classList).toContain('previa-parada');
    expect(botao().getAttribute('aria-pressed')).toBe('true');
    expect(botao().getAttribute('aria-label')).toBe('Retomar a prévia do jogo');
  });

  it('para fora da tela sem marcar o botão como pausado', () => {
    fixture.componentRef.setInput('visivel', false);
    fixture.detectChanges();
    expect(fig().classList).toContain('previa-parada');
    expect(botao().getAttribute('aria-pressed')).toBe('false');
    expect(botao().getAttribute('aria-label')).toBe('Pausar a prévia do jogo');
  });

  it('o botão emite alternarPausa', () => {
    let vezes = 0;
    fixture.componentInstance.alternarPausa.subscribe(() => vezes++);
    fixture.detectChanges();
    botao().click();
    expect(vezes).toBe(1);
  });
});

describe('Prévias dos jogos (039)', () => {
  const casos: Array<[string, Type<unknown>, string]> = [
    ['Qlick', PreviaQlick, 'qlick'],
    ['Wor', PreviaWor, 'wor'],
    ['Isolateus', PreviaIsolateus, 'isolateus'],
  ];

  for (const [nome, tipo, jogo] of casos) {
    describe(nome, () => {
      let fixture: ComponentFixture<unknown>;
      const el = () => fixture.nativeElement as HTMLElement;

      beforeEach(() => {
        TestBed.configureTestingModule({
          imports: [tipo],
          providers: [provideZonelessChangeDetection()],
        });
        fixture = TestBed.createComponent(tipo);
      });

      it('monta o telão e o celular do jogo', () => {
        fixture.detectChanges();
        const fig = el().querySelector('figure') as HTMLElement;
        expect(fig.dataset['jogo']).toBe(jogo);
        expect(el().querySelector('.telao__tela')?.children.length).toBeGreaterThan(0);
        expect(el().querySelector('.celular__tela')?.children.length).toBeGreaterThan(0);
        expect(el().querySelector('figcaption')?.textContent?.trim().length).toBeGreaterThan(40);
      });

      it('repassa pausada à moldura e devolve o clique de pausa', () => {
        let vezes = 0;
        const inst = fixture.componentInstance as { alternarPausa: { subscribe(f: () => void): void } };
        inst.alternarPausa.subscribe(() => vezes++);
        fixture.componentRef.setInput('pausada', true);
        fixture.detectChanges();
        expect(el().querySelector('figure')?.classList).toContain('previa-parada');
        (el().querySelector('button.pausa') as HTMLButtonElement).click();
        expect(vezes).toBe(1);
      });
    });
  }
});

@Component({
  standalone: true,
  imports: [VisivelDirective],
  template: `<div appVisivel (visivel)="estado.set($event)"></div>`,
})
class HostVisivel {
  readonly estado = signal<boolean | null>(null);
}

describe('VisivelDirective (039)', () => {
  let original: typeof IntersectionObserver;
  let disparar: (visivel: boolean) => void;
  let desconectou = false;

  beforeEach(() => {
    original = window.IntersectionObserver;
    desconectou = false;
    class Falso {
      constructor(cb: IntersectionObserverCallback) {
        disparar = (v) => cb([{ isIntersecting: v } as IntersectionObserverEntry], this as never);
      }
      observe(): void {}
      disconnect(): void {
        desconectou = true;
      }
    }
    (window as { IntersectionObserver: unknown }).IntersectionObserver = Falso;
    TestBed.configureTestingModule({
      imports: [HostVisivel],
      providers: [provideZonelessChangeDetection()],
    });
  });

  afterEach(() => {
    window.IntersectionObserver = original;
  });

  it('emite a entrada e a saída da tela e desconecta ao destruir', () => {
    const fixture = TestBed.createComponent(HostVisivel);
    fixture.detectChanges();
    disparar(true);
    expect(fixture.componentInstance.estado()).toBeTrue();
    disparar(false);
    expect(fixture.componentInstance.estado()).toBeFalse();
    fixture.destroy();
    expect(desconectou).toBeTrue();
  });
});
