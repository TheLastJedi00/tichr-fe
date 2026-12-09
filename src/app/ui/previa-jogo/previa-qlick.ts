import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { MolduraPrevia } from './moldura-previa';

/**
 * Prévia animada do Tichr Qlick (spec 039, dumb). Ciclo de 12 s, CSS puro:
 * pergunta no telão com o tempo correndo e as respostas chegando → o aluno toca
 * na B → revelação (a certa brilha, as erradas apagam) → "Acertou! +950" no
 * celular → pódio. Quadro estático (reduced-motion): a revelação.
 *
 * Cores das alternativas = as do jogo (A vermelho, B azul, C âmbar, D verde), um
 * tom mais escuro para o texto branco ter contraste AA.
 */
@Component({
  selector: 'app-previa-qlick',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MolduraPrevia, Icon],
  template: `
    <app-moldura-previa
      jogo="qlick"
      descricao="Prévia do Tichr Qlick: a pergunta aparece no telão, cada aluno responde no celular tocando numa das quatro alternativas coloridas, o telão revela a resposta certa e mostra o pódio com os pontos."
      [pausada]="pausada()"
      [visivel]="visivel()"
      (alternarPausa)="alternarPausa.emit()"
    >
      <div telao class="tl">
        <div class="tl__topo">
          <span>Pergunta 3 de 10</span>
          <span class="tl__resp"><span class="tl__n"></span> responderam</span>
        </div>
        <div class="tl__tempo"><span></span></div>
        <p class="tl__q">Qual planeta é conhecido como o planeta vermelho?</p>
        <div class="tl__alts">
          <span class="alt alt--a errada"><b>A</b> Vênus</span>
          <span class="alt alt--b certa"><b>B</b> Marte <i class="alt__ok"><app-icon name="check" [size]="14" /></i></span>
          <span class="alt alt--c errada"><b>C</b> Júpiter</span>
          <span class="alt alt--d errada"><b>D</b> Saturno</span>
        </div>
        <div class="podio">
          <span class="podio__tit">Pódio da rodada</span>
          <ol>
            <li><b>1º</b> Duda <em>+950</em></li>
            <li><b>2º</b> Caio <em>+870</em></li>
            <li><b>3º</b> Bia <em>+820</em></li>
          </ol>
        </div>
      </div>

      <div celular class="cel">
        <span class="cel__topo">Pergunta 3</span>
        <div class="cel__alts">
          <span class="ca ca--a">A</span>
          <span class="ca ca--b">B</span>
          <span class="ca ca--c">C</span>
          <span class="ca ca--d">D</span>
        </div>
        <span class="toque"></span>
        <div class="cel__espera">Resposta enviada</div>
        <div class="cel__acerto">
          <span class="cel__acerto-tit">Acertou!</span>
          <span class="cel__xp">+950</span>
          <i class="cf cf--1"></i><i class="cf cf--2"></i><i class="cf cf--3"></i><i class="cf cf--4"></i><i class="cf cf--5"></i>
        </div>
      </div>
    </app-moldura-previa>
  `,
  styles: `
    @property --qk-n {
      syntax: '<integer>';
      inherits: false;
      initial-value: 28;
    }

    :host {
      display: block;
      /* As cores das alternativas do jogo, um tom abaixo para o branco passar AA. */
      --qk-a: #dc2626;
      --qk-b: #2563eb;
      --qk-c: #b45309;
      --qk-d: #15803d;
      --dur: 12s;
    }

    /* ===== Telão ===== */
    .tl {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      gap: 2.2cqw;
      padding: 3.4cqw 4cqw;
      background: #eef3ff;
      color: #131a3a;
      font-family: var(--font-family);
      animation: qk-ciclo var(--dur) linear infinite;
    }
    .tl__topo {
      display: flex;
      justify-content: space-between;
      font-size: 2.1cqw;
      font-weight: 700;
      color: #4f5b7d;
    }
    .tl__n {
      counter-reset: n var(--qk-n);
      animation: qk-conta var(--dur) linear infinite;
    }
    .tl__n::after {
      content: counter(n);
      color: #2563eb;
    }
    .tl__tempo {
      height: 1.1cqw;
      border-radius: 99px;
      background: #d6def3;
      overflow: hidden;
    }
    .tl__tempo span {
      display: block;
      height: 100%;
      width: 0;
      background: linear-gradient(90deg, #2563eb, #60a5fa);
      animation: qk-tempo var(--dur) linear infinite;
    }
    .tl__q {
      margin: 1cqw 0 0;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 4.3cqw;
      line-height: 1.2;
      letter-spacing: -0.01em;
      max-width: 60%;
    }
    .tl__alts {
      margin-top: auto;
      margin-right: 8cqw;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.6cqw;
    }
    .alt {
      position: relative;
      display: flex;
      align-items: center;
      gap: 1.6cqw;
      padding: 2.2cqw 2.4cqw;
      border-radius: 1.4cqw;
      color: #fff;
      font-weight: 700;
      font-size: 2.8cqw;
      box-shadow: 0 0.6cqw 0 rgba(0, 0, 0, 0.18);
    }
    .alt b {
      display: grid;
      place-items: center;
      width: 4.4cqw;
      height: 4.4cqw;
      border-radius: 0.9cqw;
      background: rgba(255, 255, 255, 0.22);
      font-size: 2.4cqw;
    }
    .alt--a { background: var(--qk-a); }
    .alt--b { background: var(--qk-b); }
    .alt--c { background: var(--qk-c); }
    .alt--d { background: var(--qk-d); }
    /* Estado-base = revelação (o quadro estático). */
    .errada {
      opacity: 0.28;
      filter: grayscale(0.85);
      animation: qk-errada var(--dur) linear infinite;
    }
    .certa {
      transform: scale(1.04);
      box-shadow:
        0 0 0 0.5cqw #fff,
        0 0 4cqw 0.6cqw color-mix(in srgb, var(--qk-b) 70%, transparent);
      animation: qk-certa var(--dur) linear infinite;
    }
    .alt__ok {
      margin-left: auto;
      display: grid;
      place-items: center;
      width: 4cqw;
      height: 4cqw;
      border-radius: 99px;
      background: #fff;
      color: var(--qk-b);
      animation: qk-ok var(--dur) linear infinite;
    }
    .podio {
      position: absolute;
      inset: 12cqw 4cqw auto auto;
      width: 34%;
      padding: 2.4cqw 2.8cqw;
      border-radius: 2cqw;
      background: #131a3a;
      color: #eef2ff;
      opacity: 0;
      transform: translateY(6cqw);
      box-shadow: 0 2cqw 5cqw -1cqw rgba(11, 20, 48, 0.5);
      animation: qk-podio var(--dur) linear infinite;
    }
    .podio__tit {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 2.2cqw;
    }
    .podio ol {
      list-style: none;
      margin: 1.4cqw 0 0;
      padding: 0;
      display: grid;
      gap: 0.9cqw;
      font-size: 2.3cqw;
    }
    .podio li {
      display: flex;
      gap: 1.2cqw;
    }
    .podio b {
      color: #ffb020;
    }
    .podio em {
      margin-left: auto;
      font-style: normal;
      font-weight: 800;
      color: #ffb020;
    }

    /* ===== Celular ===== */
    .cel {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      gap: 4cqw;
      padding: 12cqw 7cqw 9cqw;
      background: #131e42;
      color: #eef2ff;
      font-family: var(--font-family);
    }
    .cel__topo {
      font-size: 7cqw;
      font-weight: 700;
      color: #9aa6c8;
    }
    .cel__alts {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5cqw;
    }
    .ca {
      display: grid;
      place-items: center;
      border-radius: 7cqw;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 13cqw;
      color: #fff;
      box-shadow: 0 2.4cqw 0 rgba(0, 0, 0, 0.3);
    }
    .ca--a { background: var(--qk-a); }
    .ca--b { background: var(--qk-b); animation: qk-aperta var(--dur) linear infinite; }
    .ca--c { background: var(--qk-c); }
    .ca--d { background: var(--qk-d); }
    .toque {
      position: absolute;
      left: 67%;
      top: 38%;
      width: 16cqw;
      height: 16cqw;
      margin: -8cqw 0 0 -8cqw;
      border-radius: 99px;
      border: 1.6cqw solid #fff;
      opacity: 0;
      animation: qk-toque var(--dur) linear infinite;
    }
    .cel__espera,
    .cel__acerto {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 3cqw;
      text-align: center;
    }
    .cel__espera {
      background: #131e42;
      font-weight: 700;
      font-size: 8cqw;
      color: #9aa6c8;
      opacity: 0;
      animation: qk-espera var(--dur) linear infinite;
    }
    .cel__acerto {
      overflow: hidden;
      background: linear-gradient(170deg, #16a34a, #0f5132);
      animation: qk-acerto var(--dur) linear infinite;
    }
    .cel__acerto-tit {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 13cqw;
    }
    .cel__xp {
      padding: 2cqw 6cqw;
      border-radius: 99px;
      background: #ffb020;
      color: #2a1a00;
      font-weight: 800;
      font-size: 10cqw;
    }
    .cf {
      position: absolute;
      top: -6cqw;
      width: 5cqw;
      height: 8cqw;
      border-radius: 1cqw;
      opacity: 0;
      animation: qk-confete var(--dur) linear infinite;
    }
    .cf--1 { left: 12%; background: #ffb020; }
    .cf--2 { left: 32%; background: #fff; animation-delay: 0.15s; }
    .cf--3 { left: 52%; background: #60a5fa; animation-delay: 0.05s; }
    .cf--4 { left: 70%; background: #ffb020; animation-delay: 0.25s; }
    .cf--5 { left: 86%; background: #fff; animation-delay: 0.1s; }

    /* ===== Roteiro (12 s) =====
       0–4%   tudo entra             20% o aluno toca na B
       5–46%  tempo correndo         50% revelação
       52–92% "Acertou!" no celular  64–92% pódio
       95–100% sai para recomeçar */
    @keyframes qk-ciclo {
      0% { opacity: 0; }
      4%, 95% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes qk-tempo {
      0%, 5% { width: 100%; }
      46%, 100% { width: 0; }
    }
    @keyframes qk-conta {
      0%, 6% { --qk-n: 0; }
      45%, 100% { --qk-n: 28; }
    }
    @keyframes qk-errada {
      0%, 49% { opacity: 1; filter: none; }
      54%, 100% { opacity: 0.28; filter: grayscale(0.85); }
    }
    @keyframes qk-certa {
      0%, 49% { transform: none; box-shadow: 0 0.6cqw 0 rgba(0, 0, 0, 0.18); }
      53% { transform: scale(1.08); }
      56%, 100% {
        transform: scale(1.04);
        box-shadow:
          0 0 0 0.5cqw #fff,
          0 0 4cqw 0.6cqw color-mix(in srgb, var(--qk-b) 70%, transparent);
      }
    }
    @keyframes qk-ok {
      0%, 51% { transform: scale(0); }
      55% { transform: scale(1.25); }
      58%, 100% { transform: scale(1); }
    }
    @keyframes qk-podio {
      0%, 63% { opacity: 0; transform: translateY(6cqw); }
      68%, 92% { opacity: 1; transform: none; }
      95%, 100% { opacity: 0; transform: none; }
    }
    @keyframes qk-aperta {
      0%, 19% { transform: none; }
      20.5% { transform: scale(0.9); }
      23%, 100% { transform: none; }
    }
    @keyframes qk-toque {
      0%, 19% { opacity: 0; transform: scale(0.4); }
      20% { opacity: 0.9; transform: scale(0.6); }
      26%, 100% { opacity: 0; transform: scale(1.5); }
    }
    @keyframes qk-espera {
      0%, 23% { opacity: 0; }
      25%, 50% { opacity: 1; }
      52%, 100% { opacity: 0; }
    }
    @keyframes qk-acerto {
      0%, 50% { opacity: 0; transform: scale(0.96); }
      53%, 92% { opacity: 1; transform: none; }
      96%, 100% { opacity: 0; }
    }
    @keyframes qk-confete {
      0%, 52% { opacity: 0; transform: translateY(0) rotate(0); }
      53% { opacity: 1; }
      70% { opacity: 1; transform: translateY(190cqw) rotate(320deg); }
      71%, 100% { opacity: 0; transform: translateY(190cqw) rotate(320deg); }
    }
  `,
})
export class PreviaQlick {
  readonly pausada = input(false);
  readonly visivel = input(true);
  readonly alternarPausa = output<void>();
}
