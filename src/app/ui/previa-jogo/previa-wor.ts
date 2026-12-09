import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MolduraPrevia } from './moldura-previa';

/** Um castelo em pixel art (12×16): [x, y, largura, altura, cor]. `cor` vazia = cor da equipe. */
const CASTELO: ReadonlyArray<readonly [number, number, number, number, string]> = [
  [0, 5, 3, 11, '#94a3b8'], [9, 5, 3, 11, '#64748b'],
  [0, 4, 1, 1, '#94a3b8'], [2, 4, 1, 1, '#94a3b8'], [9, 4, 1, 1, '#64748b'], [11, 4, 1, 1, '#64748b'],
  [3, 8, 6, 8, '#cbd5e1'], [3, 7, 1, 1, '#cbd5e1'], [5, 7, 1, 1, '#cbd5e1'], [7, 7, 1, 1, '#cbd5e1'],
  [5, 12, 2, 4, '#4a2f22'], [1, 8, 1, 1, '#0e1830'], [10, 8, 1, 1, '#0e1830'],
  [5, 1, 1, 7, '#4a2f22'], [6, 1, 4, 3, ''],
];

/**
 * Prévia animada do Tichr Wor (spec 039, dumb). Ciclo de 12 s, CSS puro, em pixel
 * art com a paleta de `pixel/paleta.ts`: as letras da palavra vão aparecendo, a
 * equipe Azul acerta e lança a catapulta no castelo Vermelho e, no mesmo ciclo, a
 * Roxa ataca a Azul (todas as equipes jogam ao mesmo tempo, spec 029). No celular,
 * o teclado de letras e o voto de atacar. Quadro estático: depois dos dois ataques.
 */
@Component({
  selector: 'app-previa-wor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MolduraPrevia],
  template: `
    <app-moldura-previa
      jogo="wor"
      descricao="Prévia do Tichr Wor: o mapa de reinos mostra os castelos das equipes; cada equipe acerta letras da palavra pelo celular e, acertando, lança a catapulta no castelo rival, que perde vida. Todas as equipes jogam ao mesmo tempo."
      [pausada]="pausada()"
      [visivel]="visivel()"
      (alternarPausa)="alternarPausa.emit()"
    >
      <div telao class="mapa">
        <span class="rio"></span>

        <div class="castelo castelo--azul">
          <svg viewBox="0 0 12 16" shape-rendering="crispEdges">
            @for (r of castelo; track $index) {
              <rect [attr.x]="r[0]" [attr.y]="r[1]" [attr.width]="r[2]" [attr.height]="r[3]" [attr.fill]="r[4] || 'currentColor'" />
            }
          </svg>
          <span class="hp"><i class="hp__fill hp__fill--azul"></i></span>
          <span class="nome">Azul</span>
          <span class="dano dano--azul">-100</span>
          <span class="boom boom--azul"></span>
        </div>
        <div class="castelo castelo--verm">
          <svg viewBox="0 0 12 16" shape-rendering="crispEdges">
            @for (r of castelo; track $index) {
              <rect [attr.x]="r[0]" [attr.y]="r[1]" [attr.width]="r[2]" [attr.height]="r[3]" [attr.fill]="r[4] || 'currentColor'" />
            }
          </svg>
          <span class="hp"><i class="hp__fill hp__fill--verm"></i></span>
          <span class="nome">Vermelha</span>
          <span class="dano dano--verm">-200</span>
          <span class="boom boom--verm"></span>
        </div>
        <div class="castelo castelo--roxa">
          <svg viewBox="0 0 12 16" shape-rendering="crispEdges">
            @for (r of castelo; track $index) {
              <rect [attr.x]="r[0]" [attr.y]="r[1]" [attr.width]="r[2]" [attr.height]="r[3]" [attr.fill]="r[4] || 'currentColor'" />
            }
          </svg>
          <span class="hp"><i class="hp__fill"></i></span>
          <span class="nome">Roxa</span>
        </div>

        <span class="tiro tiro--1"><i class="pedra"></i></span>
        <span class="tiro tiro--2"><i class="pedra"></i></span>

        <div class="palavra">
          <span class="palavra__dica">Dica: dá a cor verde às plantas</span>
          <span class="letras">
            <i>C</i><i class="l l--1">L</i><i class="l l--0">O</i><i class="l l--2">R</i><i class="l l--0">O</i
            ><i class="vazia">F</i><i class="l l--2">I</i><i class="l l--1">L</i><i class="l l--3">A</i>
          </span>
        </div>
      </div>

      <div celular class="cel">
        <span class="cel__eq">Equipe Azul</span>
        <span class="cel__rod">Rodada 2</span>
        <div class="teclas">
          <i>A</i><i>C</i><i>E</i><i>F</i>
          <i>I</i><i class="k k--l">L</i><i>M</i><i>N</i>
          <i class="k k--o">O</i><i>R</i><i>S</i><i class="k k--t">T</i>
        </div>
        <span class="voto">Atacar</span>
        <span class="voto voto--dica">Comprar dica</span>
      </div>
    </app-moldura-previa>
  `,
  styles: `
    :host {
      display: block;
      --dur: 12s;
      --azul: #3b82f6;
      --verm: #ef4444;
      --roxa: #a78bfa;
    }

    /* ===== Mapa ===== */
    .mapa {
      position: absolute;
      inset: 0;
      overflow: hidden;
      font-family: 'Pixelify Sans', system-ui, sans-serif;
      color: #f1f5f9;
      background-color: #44752e;
      /* Grama em "pixels": dois tons alternados num grid grosso. */
      background-image:
        linear-gradient(45deg, #548a37 25%, transparent 25%, transparent 75%, #548a37 75%),
        linear-gradient(45deg, #548a37 25%, transparent 25%, transparent 75%, #548a37 75%);
      background-size: 4cqw 4cqw;
      background-position: 0 0, 2cqw 2cqw;
      image-rendering: pixelated;
    }
    .rio {
      position: absolute;
      left: 44%;
      top: -5%;
      width: 6cqw;
      height: 120%;
      background: #1e40af;
      box-shadow: inset 1.2cqw 0 0 #2563eb;
      transform: skewX(-12deg);
    }
    .castelo {
      position: absolute;
      display: grid;
      justify-items: center;
      gap: 0.6cqw;
      width: 13cqw;
    }
    .castelo svg {
      width: 9cqw;
      height: 12cqw;
      filter: drop-shadow(0.6cqw 0.6cqw 0 rgba(5, 7, 15, 0.45));
    }
    .castelo--azul { left: 9%; top: 20%; color: var(--azul); animation: wr-treme-azul var(--dur) linear infinite; }
    .castelo--verm { left: 74%; top: 11%; color: var(--verm); animation: wr-treme-verm var(--dur) linear infinite; }
    .castelo--roxa { left: 68%; top: 37%; color: var(--roxa); }
    .nome {
      padding: 0.2cqw 1cqw;
      background: #0e1830;
      font-size: 1.9cqw;
      font-weight: 600;
    }
    .hp {
      display: block;
      width: 100%;
      height: 1.3cqw;
      background: #05070f;
      box-shadow: 0 0 0 0.35cqw #05070f;
    }
    .hp__fill {
      display: block;
      height: 100%;
      width: 100%;
      background: #22c55e;
    }
    /* Estado-base = depois dos ataques (quadro estático). */
    .hp__fill--verm { width: 80%; background: #f59e0b; animation: wr-hp-verm var(--dur) steps(1) infinite; }
    .hp__fill--azul { width: 90%; animation: wr-hp-azul var(--dur) steps(1) infinite; }
    .dano {
      position: absolute;
      top: -3cqw;
      font-family: 'Press Start 2P', monospace;
      font-size: 2.4cqw;
      color: #fcd34d;
      text-shadow: 0.35cqw 0.35cqw 0 #05070f;
      opacity: 0;
    }
    .dano--verm { animation: wr-dano-1 var(--dur) linear infinite; }
    .dano--azul { animation: wr-dano-2 var(--dur) linear infinite; }
    .boom {
      position: absolute;
      top: 3cqw;
      width: 8cqw;
      height: 8cqw;
      background:
        radial-gradient(circle, #fef3c7 0 22%, #f59e0b 23% 45%, #b91c1c 46% 60%, transparent 61%);
      opacity: 0;
    }
    .boom--verm { animation: wr-boom-1 var(--dur) linear infinite; }
    .boom--azul { animation: wr-boom-2 var(--dur) linear infinite; }

    /* Catapulta: o pai anda no X, a pedra faz o arco no Y. */
    .tiro {
      position: absolute;
      opacity: 0;
    }
    .pedra {
      display: block;
      width: 2.2cqw;
      height: 2.2cqw;
      background: #475569;
      box-shadow:
        inset -0.6cqw -0.6cqw 0 #334155,
        0 0 0 0.35cqw #05070f;
    }
    .tiro--1 { left: 20%; top: 30%; animation: wr-x1 var(--dur) linear infinite; }
    .tiro--1 .pedra { animation: wr-y1 var(--dur) linear infinite; }
    .tiro--2 { left: 73%; top: 44%; animation: wr-x2 var(--dur) linear infinite; }
    .tiro--2 .pedra { animation: wr-y2 var(--dur) linear infinite; }

    .palavra {
      position: absolute;
      left: 3%;
      right: 17%;
      bottom: 3.5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2cqw;
      padding: 1.6cqw 2.2cqw;
      background: #111a2e;
      box-shadow:
        0 0 0 0.45cqw #cbd5e1,
        inset -0.45cqw -0.45cqw 0 rgba(0, 0, 0, 0.45);
    }
    .palavra__dica {
      font-size: 1.8cqw;
      color: #94a3b8;
    }
    .letras {
      display: flex;
      gap: 0.8cqw;
    }
    .letras i {
      display: grid;
      place-items: center;
      width: 3.6cqw;
      height: 4.4cqw;
      font-style: normal;
      font-family: 'Press Start 2P', monospace;
      font-size: 2.2cqw;
      color: #f1f5f9;
      border-bottom: 0.45cqw solid #cbd5e1;
    }
    .letras .vazia {
      color: transparent;
    }
    .l--0 { animation: wr-l0 var(--dur) steps(1) infinite; }
    .l--1 { animation: wr-l1 var(--dur) steps(1) infinite; }
    .l--2 { animation: wr-l2 var(--dur) steps(1) infinite; }
    .l--3 { animation: wr-l3 var(--dur) steps(1) infinite; }

    /* ===== Celular ===== */
    .cel {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      gap: 4cqw;
      padding: 11cqw 7cqw 9cqw;
      background: #0e1830;
      color: #e2e8f0;
      font-family: 'Pixelify Sans', system-ui, sans-serif;
    }
    .cel__eq {
      align-self: flex-start;
      padding: 1.5cqw 4cqw;
      background: var(--azul);
      color: #fff;
      font-weight: 600;
      font-size: 7.5cqw;
    }
    .cel__rod {
      font-size: 7cqw;
      color: #94a3b8;
    }
    .teclas {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 3cqw;
      align-content: center;
    }
    .teclas i {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      font-style: normal;
      font-family: 'Press Start 2P', monospace;
      font-size: 6.5cqw;
      background: #1e293b;
      box-shadow:
        0 0 0 1.2cqw #475569,
        inset -1.2cqw -1.2cqw 0 rgba(0, 0, 0, 0.45);
    }
    /* Teclas já usadas (estado-base): O e L certas, T errada. */
    .teclas .k--o, .teclas .k--l { background: #16a34a; }
    .teclas .k--t { background: #7f1d1d; color: #fca5a5; }
    .k--o { animation: wr-k-o var(--dur) steps(1) infinite; }
    .k--l { animation: wr-k-l var(--dur) steps(1) infinite; }
    .k--t { animation: wr-k-t var(--dur) steps(1) infinite; }
    .voto {
      display: block;
      padding: 3.4cqw 0;
      text-align: center;
      font-weight: 600;
      font-size: 8cqw;
      background: #b91c1c;
      color: #fff;
      box-shadow:
        0 0 0 1.2cqw #fca5a5,
        inset -1.2cqw -1.2cqw 0 rgba(0, 0, 0, 0.4);
      animation: wr-voto var(--dur) linear infinite;
    }
    .voto--dica {
      background: #1e293b;
      box-shadow:
        0 0 0 1.2cqw #475569,
        inset -1.2cqw -1.2cqw 0 rgba(0, 0, 0, 0.4);
      animation: none;
    }

    /* ===== Roteiro (12 s) =====
       12% O certa (aparecem os dois O)    22% L certa
       28% T errada                        31% a equipe vota Atacar
       34–44% pedra Azul → Vermelha        44% Vermelha −200
       48% R e I aparecem                  56–66% pedra Roxa → Azul
       66% Azul −100                       74% A aparece
       96% tudo volta ao começo */
    @keyframes wr-k-o { 0% { background: #1e293b; } 12%, 96% { background: #16a34a; } 100% { background: #1e293b; } }
    @keyframes wr-k-l { 0% { background: #1e293b; } 22%, 96% { background: #16a34a; } 100% { background: #1e293b; } }
    @keyframes wr-k-t {
      0% { background: #1e293b; color: #e2e8f0; }
      28%, 96% { background: #7f1d1d; color: #fca5a5; }
      100% { background: #1e293b; color: #e2e8f0; }
    }
    @keyframes wr-voto {
      0%, 30% { transform: none; filter: none; }
      31% { transform: translateY(1.2cqw); filter: brightness(1.3); }
      33%, 100% { transform: none; filter: none; }
    }
    @keyframes wr-l0 { 0% { color: transparent; } 12%, 96% { color: #f1f5f9; } 100% { color: transparent; } }
    @keyframes wr-l1 { 0% { color: transparent; } 22%, 96% { color: #f1f5f9; } 100% { color: transparent; } }
    @keyframes wr-l2 { 0% { color: transparent; } 48%, 96% { color: #f1f5f9; } 100% { color: transparent; } }
    @keyframes wr-l3 { 0% { color: transparent; } 74%, 96% { color: #f1f5f9; } 100% { color: transparent; } }

    @keyframes wr-x1 {
      0%, 33.9% { opacity: 0; transform: translateX(0); }
      34% { opacity: 1; transform: translateX(0); }
      44% { opacity: 1; transform: translateX(58cqw); }
      44.1%, 100% { opacity: 0; transform: translateX(58cqw); }
    }
    @keyframes wr-y1 {
      0%, 34% { transform: translateY(0); animation-timing-function: ease-out; }
      39% { transform: translateY(-14cqw); animation-timing-function: ease-in; }
      44%, 100% { transform: translateY(-9cqw); }
    }
    @keyframes wr-x2 {
      0%, 55.9% { opacity: 0; transform: translateX(0); }
      56% { opacity: 1; transform: translateX(0); }
      66% { opacity: 1; transform: translateX(-56cqw); }
      66.1%, 100% { opacity: 0; transform: translateX(-56cqw); }
    }
    @keyframes wr-y2 {
      0%, 56% { transform: translateY(0); animation-timing-function: ease-out; }
      61% { transform: translateY(-12cqw); animation-timing-function: ease-in; }
      66%, 100% { transform: translateY(-11cqw); }
    }
    @keyframes wr-boom-1 {
      0%, 43.9% { opacity: 0; transform: scale(0.3); }
      44% { opacity: 1; transform: scale(0.6); }
      48%, 100% { opacity: 0; transform: scale(1.4); }
    }
    @keyframes wr-boom-2 {
      0%, 65.9% { opacity: 0; transform: scale(0.3); }
      66% { opacity: 1; transform: scale(0.6); }
      70%, 100% { opacity: 0; transform: scale(1.4); }
    }
    @keyframes wr-dano-1 {
      0%, 44% { opacity: 0; transform: translateY(0); }
      45% { opacity: 1; }
      58% { opacity: 1; transform: translateY(-3cqw); }
      62%, 100% { opacity: 0; transform: translateY(-3cqw); }
    }
    @keyframes wr-dano-2 {
      0%, 66% { opacity: 0; transform: translateY(0); }
      67% { opacity: 1; }
      80% { opacity: 1; transform: translateY(-3cqw); }
      84%, 100% { opacity: 0; transform: translateY(-3cqw); }
    }
    @keyframes wr-hp-verm {
      0% { width: 100%; background: #22c55e; }
      44.5%, 96% { width: 80%; background: #f59e0b; }
      100% { width: 100%; background: #22c55e; }
    }
    @keyframes wr-hp-azul { 0% { width: 100%; } 66.5%, 96% { width: 90%; } 100% { width: 100%; } }
    @keyframes wr-treme-verm {
      0%, 44%, 49%, 100% { transform: none; }
      45% { transform: translate(-0.6cqw, 0); }
      46% { transform: translate(0.6cqw, 0.3cqw); }
      47% { transform: translate(-0.4cqw, -0.3cqw); }
      48% { transform: translate(0.3cqw, 0); }
    }
    @keyframes wr-treme-azul {
      0%, 66%, 71%, 100% { transform: none; }
      67% { transform: translate(0.6cqw, 0); }
      68% { transform: translate(-0.6cqw, 0.3cqw); }
      69% { transform: translate(0.4cqw, -0.3cqw); }
      70% { transform: translate(-0.3cqw, 0); }
    }
  `,
})
export class PreviaWor {
  readonly pausada = input(false);
  readonly visivel = input(true);
  readonly alternarPausa = output<void>();

  protected readonly castelo = CASTELO;
}
