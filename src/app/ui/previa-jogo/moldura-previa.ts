import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * Moldura comum das prévias de jogo da landing (spec 039, dumb): o **telão** do
 * projetor (slot `[telao]`) com o **celular** de um aluno sobreposto (slot
 * `[celular]`) e o botão de pausar.
 *
 * As cenas são CSS puro em loop. Quem para a animação é a classe global
 * `.previa-parada` (styles.scss), aplicada quando o usuário pausa **ou** quando a
 * prévia está fora da tela (`visivel=false`, decidido pela página). Com
 * `prefers-reduced-motion` as cenas mostram o quadro estático (o estilo-base de
 * cada elemento) e o botão some, porque não há o que pausar.
 *
 * A cena é decorativa (`aria-hidden`); o que ela mostra vai em `descricao`, lido
 * pelo leitor de tela na legenda.
 */
@Component({
  selector: 'app-moldura-previa',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <figure class="moldura previa-cena" [class.previa-parada]="parada()" [attr.data-jogo]="jogo()">
      <div class="telao" aria-hidden="true">
        <div class="telao__tela"><ng-content select="[telao]" /></div>
      </div>
      <div class="celular" aria-hidden="true">
        <div class="celular__tela"><ng-content select="[celular]" /></div>
      </div>
      <figcaption class="sr-only">{{ descricao() }}</figcaption>
      <button
        class="pausa"
        type="button"
        [attr.aria-label]="pausada() ? 'Retomar a prévia do jogo' : 'Pausar a prévia do jogo'"
        [attr.aria-pressed]="pausada()"
        (click)="alternarPausa.emit()"
      >
        <app-icon [name]="pausada() ? 'play' : 'pause'" [size]="16" />
      </button>
    </figure>
  `,
  styles: `
    :host {
      display: block;
    }
    .moldura {
      position: relative;
      margin: 0;
      /* O fundo reserva a faixa do botão de pausa (44 px) em qualquer largura. */
      padding: 0 15% max(8%, 54px) 0;
    }
    .telao {
      position: relative;
      padding: 1.2%;
      border-radius: clamp(10px, 1.6vw, 18px);
      background: linear-gradient(160deg, #1d2a55, #0b1430 60%);
      box-shadow:
        0 0 0 1px rgba(255, 255, 255, 0.06) inset,
        var(--shadow-lg);
    }
    .telao__tela {
      position: relative;
      aspect-ratio: 16 / 10;
      overflow: hidden;
      border-radius: clamp(6px, 1vw, 12px);
      container-type: inline-size;
      background: #0b1430;
    }
    .celular {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 22%;
      padding: 1.6% 1.4%;
      border-radius: clamp(14px, 2.4vw, 28px);
      background: #0a0f22;
      box-shadow:
        0 0 0 2px #2e3f74,
        0 18px 40px -12px rgba(0, 0, 0, 0.6);
    }
    .celular__tela {
      position: relative;
      aspect-ratio: 9 / 17;
      overflow: hidden;
      border-radius: clamp(10px, 1.8vw, 22px);
      container-type: inline-size;
      background: #131e42;
    }
    .pausa {
      position: absolute;
      left: 0;
      bottom: 0;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      box-shadow: var(--shadow-sm);
    }
    .pausa:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
    .pausa:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) {
      .pausa {
        display: none;
      }
    }
  `,
})
export class MolduraPrevia {
  /** Jogo da cena (`qlick` | `wor` | `isolateus`): vira `data-jogo` para o CSS. */
  readonly jogo = input.required<string>();
  /** O que a cena mostra, para o leitor de tela. */
  readonly descricao = input.required<string>();
  /** Pausada pelo usuário (o botão reflete só esta). */
  readonly pausada = input(false);
  /** A prévia está na tela? Fora dela a animação para. */
  readonly visivel = input(true);

  readonly alternarPausa = output<void>();

  protected readonly parada = computed(() => this.pausada() || !this.visivel());
}
