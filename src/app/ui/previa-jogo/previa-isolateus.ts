import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MolduraPrevia } from './moldura-previa';

/**
 * Prévia animada do Tichr Isolateus (spec 039, dumb). Ciclo de 12 s, CSS puro, em
 * pixel art: noite na vila com os habitantes andando entre os setores → a nave
 * acende a luz verde de abdução sobre o Comércio → amanhecer → o Diário da Vila
 * conta o que houve e a Barra de Esperança cai um segmento. No celular, a cena do
 * próprio setor com o botão de porta e o chat da vila. Sem spoiler de papel: a
 * prévia mostra só o que o telão mostra numa partida real.
 * Quadro estático: a noite com a luz de abdução acesa.
 */
@Component({
  selector: 'app-previa-isolateus',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MolduraPrevia],
  template: `
    <app-moldura-previa
      jogo="isolateus"
      descricao="Prévia do Tichr Isolateus: à noite, os habitantes andam entre os setores da vila e uma luz verde abduz alguém no Setor de Comércio; ao amanhecer, o Diário da Vila conta o que aconteceu e a Barra de Esperança cai. A turma investiga pelo chat para descobrir quem é a ameaça."
      [pausada]="pausada()"
      [visivel]="visivel()"
      (alternarPausa)="alternarPausa.emit()"
    >
      <div telao class="vila">
        <span class="ceu-dia"></span>
        <span class="estrelas"></span>

        <div class="hud">
          <span class="hud__rod">Rodada 2/5</span>
          <span class="hud__esp">
            Esperança
            <span class="barra">
              @for (i of segmentos; track i) {
                <i [class.on]="i < 6" [class.cai]="i === 6"></i>
              }
            </span>
          </span>
        </div>

        <span class="nave"></span>
        <span class="raio"></span>

        <div class="casas">
          @for (c of casas; track c) {
            <div class="casa" [class.casa--alvo]="c === 'Comércio'">
              <span class="casa__teto"></span>
              <span class="casa__corpo"><i></i><i></i></span>
              <span class="casa__nome">{{ c }}</span>
            </div>
          }
        </div>
        <span class="chao"></span>

        <span class="hab hab--1"></span>
        <span class="hab hab--2"></span>
        <span class="hab hab--3 alvo"></span>

        <div class="diario">
          <span class="diario__tit">Diário da Vila</span>
          <span>Amanheceu. Um habitante sumiu do Setor de Comércio.</span>
        </div>
      </div>

      <div celular class="cel">
        <span class="cel__setor">Setor de Energia</span>
        <span class="cel__porta"></span>
        <span class="cel__eu"></span>
        <span class="cel__entrar">Entrar em Comércio</span>
        <span class="cel__chat">quem tava no comércio ontem?</span>
      </div>
    </app-moldura-previa>
  `,
  styles: `
    :host {
      display: block;
      --dur: 12s;
      --sinal: #39ff88;
    }

    /* ===== Vila ===== */
    .vila {
      position: absolute;
      inset: 0;
      overflow: hidden;
      font-family: 'Pixelify Sans', system-ui, sans-serif;
      color: #e2e8f0;
      background: linear-gradient(#05070f 0%, #0a1122 55%, #0e1830 100%);
    }
    .ceu-dia {
      position: absolute;
      inset: 0;
      background: linear-gradient(#5b7fb8 0%, #f59e0b 62%, #fcd34d 76%);
      opacity: 0;
      animation: is-dia var(--dur) linear infinite;
    }
    .estrelas {
      position: absolute;
      left: 0;
      top: 0;
      width: 0.5cqw;
      height: 0.5cqw;
      background: #f1f5f9;
      box-shadow:
        8cqw 14cqw #f1f5f9, 19cqw 9cqw #cbd5e1, 27cqw 19cqw #f1f5f9, 41cqw 11cqw #cbd5e1,
        52cqw 17cqw #f1f5f9, 63cqw 8cqw #f1f5f9, 74cqw 15cqw #cbd5e1, 88cqw 10cqw #f1f5f9,
        93cqw 21cqw #cbd5e1, 34cqw 6cqw #f1f5f9, 12cqw 24cqw #cbd5e1, 80cqw 25cqw #f1f5f9;
      animation: is-estrelas var(--dur) linear infinite;
    }
    .hud {
      position: absolute;
      inset: 2.4cqw 3cqw auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 2.1cqw;
    }
    .hud__rod {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.8cqw;
    }
    .hud__esp {
      display: flex;
      align-items: center;
      gap: 1.2cqw;
    }
    .barra {
      display: flex;
      gap: 0.4cqw;
    }
    .barra i {
      width: 1.2cqw;
      height: 2.4cqw;
      background: #1f2937;
    }
    .barra i.on,
    .barra i.cai {
      background: #22c55e;
    }
    /* Estado-base: o segmento ainda aceso (é a noite). Ele apaga no amanhecer. */
    .barra i.cai {
      animation: is-cai var(--dur) steps(1) infinite;
    }

    .nave {
      position: absolute;
      left: 27.5%;
      top: 11%;
      width: 11cqw;
      height: 3.4cqw;
      background: #94a3b8;
      clip-path: polygon(0 60%, 18% 30%, 35% 30%, 40% 0, 60% 0, 65% 30%, 82% 30%, 100% 60%, 85% 100%, 15% 100%);
      box-shadow: inset 0 -1cqw 0 #475569;
      animation: is-nave var(--dur) linear infinite;
    }
    .raio {
      position: absolute;
      left: 28.5%;
      top: 17%;
      width: 9cqw;
      height: 66%;
      background: linear-gradient(color-mix(in srgb, var(--sinal) 75%, transparent), color-mix(in srgb, var(--sinal) 25%, transparent));
      clip-path: polygon(30% 0, 70% 0, 100% 100%, 0 100%);
      filter: drop-shadow(0 0 2cqw var(--sinal));
      animation: is-raio var(--dur) linear infinite;
    }

    .casas {
      position: absolute;
      left: 3%;
      right: 15%;
      bottom: 14%;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .casa {
      display: grid;
      justify-items: center;
      width: 15cqw;
    }
    .casa__teto {
      width: 100%;
      height: 6cqw;
      background: #6b4430;
      clip-path: polygon(50% 0, 100% 100%, 0 100%);
    }
    .casa__corpo {
      display: flex;
      justify-content: space-around;
      align-items: center;
      width: 84%;
      height: 9cqw;
      background: #334155;
      box-shadow: inset -1cqw 0 0 #1e293b;
    }
    .casa__corpo i {
      width: 3cqw;
      height: 3cqw;
      background: #fcd34d;
      box-shadow: 0 0 2cqw rgba(252, 211, 77, 0.5);
    }
    .casa__nome {
      margin-top: 0.8cqw;
      padding: 0.2cqw 0.8cqw;
      background: #05070f;
      font-size: 1.8cqw;
    }
    .casa--alvo .casa__corpo {
      box-shadow:
        inset -1cqw 0 0 #1e293b,
        0 0 0 0.3cqw color-mix(in srgb, var(--sinal) 60%, transparent);
    }
    .chao {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 14%;
      background: #1f3d1a;
      box-shadow: inset 0 0.8cqw 0 #2f6b2a;
    }

    /* Habitantes: um corpo com a cabeça no ::before; as perninhas no ::after. */
    .hab {
      position: absolute;
      bottom: 8%;
      width: 2cqw;
      height: 3cqw;
      background: var(--cor);
    }
    .hab::before {
      content: '';
      position: absolute;
      left: 0.3cqw;
      top: -1.6cqw;
      width: 1.4cqw;
      height: 1.4cqw;
      background: #f1c27d;
    }
    .hab::after {
      content: '';
      position: absolute;
      left: 0.2cqw;
      bottom: -1cqw;
      width: 0.5cqw;
      height: 1cqw;
      background: #0e1830;
      box-shadow: 1.1cqw 0 0 #0e1830;
      animation: is-passo 0.4s steps(2) infinite;
    }
    .hab--1 { --cor: #3b82f6; left: 10%; animation: is-anda-1 var(--dur) linear infinite; }
    .hab--2 { --cor: #f59e0b; left: 64%; animation: is-anda-2 var(--dur) linear infinite; }
    /* O abduzido: estado-base = suspenso na luz. */
    .hab--3 {
      --cor: #ef4444;
      left: 32%;
      transform: translateY(-12cqw);
      animation: is-abduz var(--dur) linear infinite;
    }

    .diario {
      position: absolute;
      left: 22%;
      right: 22%;
      top: 22%;
      display: grid;
      gap: 1cqw;
      padding: 2.2cqw 2.6cqw;
      background: #111a2e;
      font-size: 2.3cqw;
      line-height: 1.35;
      box-shadow:
        0 0 0 0.45cqw #cbd5e1,
        inset -0.45cqw -0.45cqw 0 rgba(0, 0, 0, 0.45);
      opacity: 0;
      animation: is-diario var(--dur) linear infinite;
    }
    .diario__tit {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.7cqw;
      color: #fcd34d;
    }

    /* ===== Celular ===== */
    .cel {
      position: absolute;
      inset: 0;
      overflow: hidden;
      font-family: 'Pixelify Sans', system-ui, sans-serif;
      color: #e2e8f0;
      background:
        linear-gradient(transparent 70%, #1e293b 70%),
        repeating-linear-gradient(90deg, #111a2e 0 14cqw, #0e1830 14cqw 28cqw);
    }
    .cel__setor {
      position: absolute;
      left: 6cqw;
      top: 11cqw;
      padding: 1cqw 3cqw;
      background: #05070f;
      font-size: 7cqw;
    }
    .cel__porta {
      position: absolute;
      right: 8cqw;
      bottom: 30%;
      width: 20cqw;
      height: 30cqw;
      background: #4a2f22;
      box-shadow:
        inset 0 0 0 2cqw #6b4430,
        0 0 6cqw rgba(252, 211, 77, 0.55);
    }
    .cel__eu {
      position: absolute;
      left: 28cqw;
      bottom: 30%;
      width: 10cqw;
      height: 16cqw;
      background: #3b82f6;
      animation: is-eu var(--dur) linear infinite;
    }
    .cel__eu::before {
      content: '';
      position: absolute;
      left: 1.5cqw;
      top: -8cqw;
      width: 7cqw;
      height: 7cqw;
      background: #f1c27d;
    }
    .cel__entrar {
      position: absolute;
      left: 8cqw;
      right: 8cqw;
      bottom: 11%;
      padding: 3cqw 0;
      text-align: center;
      font-weight: 600;
      font-size: 7cqw;
      background: #1d4ed8;
      color: #fff;
      box-shadow:
        0 0 0 1.2cqw #cbd5e1,
        inset -1.2cqw -1.2cqw 0 rgba(0, 0, 0, 0.45);
      animation: is-entrar var(--dur) linear infinite;
    }
    .cel__chat {
      position: absolute;
      left: 6cqw;
      right: 10cqw;
      top: 26cqw;
      padding: 2.6cqw 3.4cqw;
      background: #f1f5f9;
      color: #0e1830;
      font-size: 6.5cqw;
      line-height: 1.25;
      box-shadow: 1.2cqw 1.2cqw 0 #05070f;
      animation: is-chat var(--dur) linear infinite;
    }

    /* ===== Roteiro (12 s) =====
       0–40%  noite: habitantes andando     38% a nave chega
       42–56% luz verde, alguém é levado     58–64% amanhece
       64% a Esperança cai                    66–94% Diário da Vila
       no celular: anda até a porta (0–30%), o botão aparece, o chat chega aos 68% */
    @keyframes is-anda-1 {
      0% { transform: translateX(0); }
      50% { transform: translateX(22cqw); }
      100% { transform: translateX(0); }
    }
    @keyframes is-anda-2 {
      0% { transform: translateX(0); }
      50% { transform: translateX(-18cqw); }
      100% { transform: translateX(0); }
    }
    @keyframes is-passo {
      50% { transform: translateY(-0.3cqw); }
    }
    @keyframes is-nave {
      0%, 34% { transform: translateX(-60cqw); }
      40%, 56% { transform: none; }
      62%, 100% { transform: translateX(60cqw); }
    }
    @keyframes is-raio {
      0%, 41% { opacity: 0; }
      43%, 55% { opacity: 1; }
      57%, 100% { opacity: 0; }
    }
    @keyframes is-abduz {
      0%, 43% { transform: none; opacity: 1; }
      53% { transform: translateY(-14cqw); opacity: 1; }
      55%, 96% { transform: translateY(-16cqw); opacity: 0; }
      100% { transform: none; opacity: 0; }
    }
    @keyframes is-dia {
      0%, 57% { opacity: 0; }
      64%, 94% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes is-estrelas {
      0%, 56% { opacity: 1; }
      62%, 95% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes is-cai {
      0% { background: #22c55e; }
      64% { background: #ef4444; }
      67%, 97% { background: #1f2937; }
      100% { background: #22c55e; }
    }
    @keyframes is-diario {
      0%, 65% { opacity: 0; transform: translateY(2cqw); }
      68%, 93% { opacity: 1; transform: none; }
      96%, 100% { opacity: 0; transform: none; }
    }
    @keyframes is-eu {
      0% { transform: translateX(-14cqw); }
      30%, 100% { transform: translateX(16cqw); }
    }
    @keyframes is-entrar {
      0%, 29% { opacity: 0; transform: translateY(4cqw); }
      32%, 100% { opacity: 1; transform: none; }
    }
    @keyframes is-chat {
      0%, 67% { opacity: 0; transform: translateY(3cqw); }
      70%, 95% { opacity: 1; transform: none; }
      98%, 100% { opacity: 0; }
    }
  `,
})
export class PreviaIsolateus {
  readonly pausada = input(false);
  readonly visivel = input(true);
  readonly alternarPausa = output<void>();

  protected readonly casas = ['Energia', 'Comércio', 'Saúde', 'Comunicação'];
  protected readonly segmentos = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
}
