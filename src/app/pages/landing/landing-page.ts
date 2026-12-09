import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Plano, PLANOS } from '../../core/planos.data';
import { ThemeService } from '../../core/theme.service';
import { Footer } from '../../ui/footer/footer';
import { GameLogo, GameName } from '../../ui/game-logo/game-logo';
import { Icon } from '../../ui/icon/icon';
import { IconButton } from '../../ui/icon-button/icon-button';
import { Logo } from '../../ui/logo/logo';
import { Modal } from '../../ui/modal/modal';
import { PreviaIsolateus } from '../../ui/previa-jogo/previa-isolateus';
import { PreviaQlick } from '../../ui/previa-jogo/previa-qlick';
import { PreviaWor } from '../../ui/previa-jogo/previa-wor';
import { VisivelDirective } from '../../ui/visivel.directive';

/** Um jogo na vitrine. A ordem aqui é a ordem do telão e dos palcos. */
interface JogoVitrine {
  id: GameName;
  nome: string;
  genero: string;
  pitch: string;
  telao: string[];
  celular: string[];
  professor: string;
}

/**
 * Fonte única dos jogos da landing (spec 039). Um jogo novo entra aqui e ganha
 * uma prévia em `ui/previa-jogo/`; o layout não muda.
 */
const JOGOS: readonly JogoVitrine[] = [
  {
    id: 'qlick',
    nome: 'Tichr Qlick',
    genero: 'Quiz ao vivo',
    pitch: 'A pergunta aparece no telão e a sala inteira responde ao mesmo tempo.',
    telao: [
      'A pergunta com o cronômetro e quantos alunos já responderam',
      'A revelação da resposta certa e o pódio de cada rodada',
    ],
    celular: [
      'Quatro botões coloridos, um toque para responder',
      'Na hora, se acertou e quantos pontos ganhou',
    ],
    professor: 'Você monta as perguntas uma vez e reaproveita o quiz em qualquer turma, com a opção de embaralhar perguntas e alternativas.',
  },
  {
    id: 'wor',
    nome: 'Tichr Wor',
    genero: 'Guerra de palavras em equipes',
    pitch: 'Cada equipe defende um castelo. Acertar letras da palavra arma a catapulta contra os rivais.',
    telao: [
      'O mapa de reinos com o castelo e a vida de cada equipe',
      'Os ataques chegando, de todas as equipes ao mesmo tempo',
    ],
    celular: [
      'O teclado de letras a cada rodada de 1 minuto',
      'O voto da equipe: atacar ou comprar uma dica, e o chat privado do time',
    ],
    professor: 'Você descreve o conteúdo numa frase e a IA sugere as palavras e as dicas. Dá para ajustar tudo antes da batalha.',
  },
  {
    id: 'isolateus',
    nome: 'Tichr Isolateus',
    genero: 'Dedução social',
    pitch: 'Uma vila isolada, uma ameaça disfarçada entre os alunos. A turma responde para defender os setores e conversa para descobrir quem é.',
    telao: [
      'O mapa da vila, a Barra de Esperança e a rodada atual',
      'O Diário da Vila contando o que aconteceu a cada amanhecer',
    ],
    celular: [
      'A vila em pixel art: andar pelos setores e entrar pelas portas',
      'As questões para consertar o setor, o chat da vila e o voto da Quarentena',
    ],
    professor: 'Você prepara as questões da partida, com ajuda da IA se quiser, e pode encerrar a investigação a qualquer momento.',
  },
];

/** Uma volta completa de cada cena (os keyframes de `ui/previa-jogo` usam 12 s). */
const CICLO_MS = 12_000;

/**
 * Landing page (rota /). Spec 039: vende a gamificação. O telão do hero alterna
 * as prévias dos três jogos; cada jogo tem um palco de largura total com a sua
 * cena; depois, como a turma entra, o progresso (XP, níveis, ranking, Hall da
 * Fama), os planos com o PhD em destaque, o FAQ dos jogos e o CTA final.
 * Agenda, plano de aula e equipes não aparecem aqui.
 */
@Component({
  selector: 'app-landing-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Icon,
    IconButton,
    RouterLink,
    Modal,
    Footer,
    Logo,
    GameLogo,
    PreviaQlick,
    PreviaWor,
    PreviaIsolateus,
    VisivelDirective,
  ],
  template: `
    <!-- ===== Hero: a sala com as luzes apagadas e o telão aceso ===== -->
    <section class="hero" appVisivel (visivel)="heroVisivel.set($event)">
      <header class="topo container">
        <app-logo [size]="34" />
        <nav class="topo__acoes" aria-label="Acesso">
          <a class="topo__link" routerLink="/entrar">Sou aluno</a>
          <a class="topo__link topo__link--borda" routerLink="/login">Entrar</a>
          <app-icon-button
            [name]="theme.theme() === 'dark' ? 'sun' : 'moon'"
            variant="ghost"
            ariaLabel="Alternar tema"
            (clicked)="theme.toggle()"
          />
        </nav>
      </header>

      <div class="hero__corpo container">
        <div class="hero__texto">
          <h1>A aula vira partida.</h1>
          <p class="hero__sub">
            O telão mostra o jogo, cada aluno joga pelo celular e cada acerto vira XP no
            ranking da turma. Três jogos prontos para revisar a matéria com a sala inteira
            participando.
          </p>
          <div class="hero__cta">
            <a class="btn-placar cta-grande" routerLink="/cadastro">Criar conta grátis</a>
            <a class="hero__ver" href="#jogos">Ver os jogos</a>
          </div>
          <p class="hero__nota">Grátis para começar, sem cartão. Os jogos fazem parte do plano PhD.</p>
        </div>

        <div class="hero__palco">
          <div class="luz" aria-hidden="true"></div>
          <div class="hero__cena">
            @switch (jogoHero()) {
              @case ('qlick') {
                <app-previa-qlick
                  [pausada]="heroPausado()"
                  [visivel]="heroVisivel()"
                  (alternarPausa)="alternarHero()"
                />
              }
              @case ('wor') {
                <app-previa-wor
                  [pausada]="heroPausado()"
                  [visivel]="heroVisivel()"
                  (alternarPausa)="alternarHero()"
                />
              }
              @case ('isolateus') {
                <app-previa-isolateus
                  [pausada]="heroPausado()"
                  [visivel]="heroVisivel()"
                  (alternarPausa)="alternarHero()"
                />
              }
            }
          </div>
          <div class="seletor" role="group" aria-label="Escolher o jogo do telão">
            @for (j of jogos; track j.id) {
              <button
                type="button"
                class="seletor__item"
                [class.is-ativo]="j.id === jogoHero()"
                [attr.aria-pressed]="j.id === jogoHero()"
                (click)="escolherHero(j.id)"
              >
                <app-game-logo [game]="j.id" [size]="26" />
                <span>{{ j.nome }}</span>
              </button>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Os jogos: um palco por jogo ===== -->
    <section id="jogos" class="jogos">
      <div class="container jogos__intro">
        <h2>Três jogos, a mesma sala</h2>
        <p>
          Cada um tem a sua mecânica, mas o palco é o mesmo: o telão para a turma toda e o
          celular na mão de cada aluno. Ninguém instala nada.
        </p>
      </div>

      @for (j of jogos; track j.id; let i = $index) {
        <article
          class="palco palco--{{ j.id }}"
          [class.palco--invertido]="i % 2 === 1"
          appVisivel
          (visivel)="marcarVisivel(j.id, $event)"
          [attr.aria-labelledby]="'palco-' + j.id"
        >
          <div class="container palco__grade">
            <div class="palco__cena">
              @switch (j.id) {
                @case ('qlick') {
                  <app-previa-qlick
                    [pausada]="pausados().has('qlick')"
                    [visivel]="visiveis().has('qlick')"
                    (alternarPausa)="alternarPalco('qlick')"
                  />
                }
                @case ('wor') {
                  <app-previa-wor
                    [pausada]="pausados().has('wor')"
                    [visivel]="visiveis().has('wor')"
                    (alternarPausa)="alternarPalco('wor')"
                  />
                }
                @case ('isolateus') {
                  <app-previa-isolateus
                    [pausada]="pausados().has('isolateus')"
                    [visivel]="visiveis().has('isolateus')"
                    (alternarPausa)="alternarPalco('isolateus')"
                  />
                }
              }
            </div>
            <div class="palco__texto">
              <div class="palco__marca">
                <app-game-logo [game]="j.id" [size]="48" />
                <div>
                  <h3 [id]="'palco-' + j.id">{{ j.nome }}</h3>
                  <span class="palco__genero">{{ j.genero }}</span>
                </div>
              </div>
              <p class="palco__pitch">{{ j.pitch }}</p>
              <div class="palco__colunas">
                <div>
                  <h4>No telão</h4>
                  <ul>
                    @for (t of j.telao; track t) { <li>{{ t }}</li> }
                  </ul>
                </div>
                <div>
                  <h4>No celular do aluno</h4>
                  <ul>
                    @for (c of j.celular; track c) { <li>{{ c }}</li> }
                  </ul>
                </div>
              </div>
              <p class="palco__prof">{{ j.professor }}</p>
            </div>
          </div>
        </article>
      }
    </section>

    <!-- ===== Como a turma entra (é uma sequência de verdade) ===== -->
    <section class="entrada">
      <div class="container">
        <h2>Da chamada ao primeiro ponto em um minuto</h2>
        <ol class="passos">
          <li class="passo">
            <span class="passo__n">1</span>
            <h3>Você abre a partida no telão</h3>
            <p>O PIN da turma aparece grande, para todo mundo ver.</p>
            <div class="passo__vis passo__vis--telao" aria-hidden="true">
              <span>PIN da turma</span>
              <b>12</b>
            </div>
          </li>
          <li class="passo">
            <span class="passo__n">2</span>
            <h3>O aluno entra pelo celular</h3>
            <p>Seu &#64;usuário, o PIN da turma e o PIN dele, de 2 dígitos. Sem conta e sem e-mail.</p>
            <div class="passo__vis" aria-hidden="true">
              <span class="pin"><i>1</i><i>2</i></span>
              <span class="pin pin--eu"><i>0</i><i>5</i></span>
            </div>
          </li>
          <li class="passo">
            <span class="passo__n">3</span>
            <h3>A partida começa</h3>
            <p>Quando você mandar, ou sozinha quando o cronômetro de entrada zerar.</p>
            <div class="passo__vis passo__vis--lobby" aria-hidden="true">
              <span>28 na sala</span>
              <span class="lobby-pontos"><i></i><i></i><i></i><i></i><i></i><i></i></span>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- ===== Progresso: o que liga os jogos ===== -->
    <section class="progresso" appVisivel (visivel)="progressoVisto.set(progressoVisto() || $event)">
      <div class="container progresso__grade">
        <div class="progresso__texto">
          <h2>Cada jogada vira XP</h2>
          <p>
            Os pontos de todos os jogos caem no mesmo ranking da turma. Trabalhos avaliados
            também contam. Quem calcula é o servidor, não o celular do aluno, então o placar
            é justo.
          </p>
          <ul class="progresso__lista">
            <li><app-icon name="medal" [size]="18" /> Níveis de Bronze a Platina, com os limites que você definir</li>
            <li><app-icon name="trophy" [size]="18" /> Ranking da turma e medalhas no pódio de cada partida</li>
            <li><app-icon name="sparkles" [size]="18" /> Hall da Fama: quando a turma encerra, o ranking final fica guardado</li>
          </ul>
        </div>

        <div class="cartao" [class.is-visto]="progressoVisto()" aria-label="Exemplo: a aluna Duda com 2.340 de XP, nível Diamante, em 1º lugar na turma">
          <div class="cartao__topo">
            <span class="cartao__avatar" aria-hidden="true">D</span>
            <div>
              <strong>Duda</strong>
              <span class="cartao__nivel">Diamante</span>
            </div>
            <span class="cartao__pos">1º da turma</span>
          </div>
          <div class="xp" aria-hidden="true">
            <div class="xp__trilho"><span class="xp__fill"></span></div>
            <div class="xp__marcos">
              @for (n of niveis; track n.nome) {
                <span [style.left.%]="n.pct" [style.--cor]="n.cor">{{ n.nome }}</span>
              }
            </div>
          </div>
          <span class="cartao__total">2.340 XP</span>
          <ul class="ganhos" aria-hidden="true">
            <li><app-game-logo game="qlick" [size]="20" /> Qlick: 2 acertos seguidos <b>+950</b></li>
            <li><app-game-logo game="wor" [size]="20" /> Wor: bônus de quem derrubou o castelo <b>+300</b></li>
            <li><span class="ganhos__ic"><app-icon name="book" [size]="13" /></span> Trabalho avaliado com nota 9 <b>+90</b></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== Planos ===== -->
    <section id="planos" class="planos">
      <div class="container">
        <h2>Comece grátis. Os jogos estão no PhD.</h2>
        <p class="planos__lead">
          Crie a conta sem cartão e conheça o Tichr. Quando quiser jogar com a turma, mude
          para o PhD.
        </p>
        <div class="planos__lista">
          @for (p of planos; track p.plano) {
            <article class="plano" [class.plano--phd]="p.plano === 'PHD'">
              @if (p.plano === 'PHD') {
                <span class="plano__selo"><app-icon name="game" [size]="14" /> Libera os jogos</span>
              }
              <h3 class="plano__nome">{{ p.nome }}</h3>
              <p class="plano__preco">
                <strong>{{ p.preco }}</strong>
                @if (p.periodo) { <span>{{ p.periodo }}</span> }
              </p>
              <p class="plano__pitch">{{ p.pitch }}</p>
              <button class="plano__ver" type="button" (click)="abrirPlano(p)">Ver o que inclui</button>
              <a
                class="plano__cta"
                [class.btn-placar]="p.plano === 'PHD'"
                [class.btn-outline]="p.plano !== 'PHD'"
                routerLink="/cadastro"
                [queryParams]="{ plano: p.plano }"
              >
                {{ p.cta }}
              </a>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- ===== FAQ ===== -->
    <section class="faq">
      <div class="container container--estreito">
        <h2>Perguntas de quem vai jogar com a turma</h2>
        <div class="faq__lista">
          @for (f of faqs; track f.q) {
            <details class="faq__item">
              <summary>{{ f.q }}</summary>
              <p>{{ f.a }}</p>
            </details>
          }
        </div>
      </div>
    </section>

    <!-- ===== CTA final ===== -->
    <section class="final">
      <div class="container">
        <h2>Sua próxima aula pode ser uma partida.</h2>
        <p>Crie a conta, monte o primeiro quiz e chame a turma.</p>
        <div class="final__cta">
          <a class="btn-placar cta-grande" routerLink="/cadastro">Criar conta grátis</a>
          <a class="final__planos" href="#planos">Ver os planos</a>
        </div>
      </div>
    </section>

    <app-footer />

    <!-- CTA fixo no rodapé (só mobile) -->
    <a class="cta-fixo btn-placar" routerLink="/cadastro">Criar conta grátis</a>

    @defer (when planoAberto()) {
      @if (planoAberto(); as p) {
        <app-modal [open]="true" [title]="p.nome" (close)="fecharPlano()">
          <p class="modal-preco">
            <strong>{{ p.preco }}</strong>{{ p.periodo }}, {{ p.limite }}
          </p>
          <ul class="feat-list">
            @for (f of p.features; track f) {
              <li>{{ f }}</li>
            }
          </ul>
          <a
            modal-actions
            class="btn-primary modal-cta"
            routerLink="/cadastro"
            [queryParams]="{ plano: p.plano }"
          >
            {{ p.cta }}
          </a>
        </app-modal>
      }
    }
  `,
  styles: `
    :host {
      display: block;
    }
    @media (max-width: 759px) {
      /* Espaço para o CTA fixo não cobrir o rodapé. */
      :host {
        padding-bottom: 5.5rem;
      }
    }
    .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 1.25rem;
    }
    .container--estreito {
      max-width: 760px;
    }
    h2 {
      margin: 0 0 1rem;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: clamp(1.75rem, 3.6vw, 2.6rem);
      line-height: 1.12;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    h3 {
      margin: 0;
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1.5rem;
      line-height: 1.2;
    }
    .cta-grande {
      padding: 1rem 1.6rem;
      font-size: 1.05rem;
      font-weight: 700;
    }

    /* ===== Hero ===== */
    .hero {
      /* A sala de luz apagada: escura nos dois temas. Os tokens são redefinidos
         aqui para os componentes de dentro (botão de tema, moldura) lerem certo. */
      --text: #eef2ff;
      --text-muted: #9aa6c8;
      --border: #2e3f74;
      --surface: #131e42;
      position: relative;
      overflow: hidden;
      color: var(--text);
      background:
        radial-gradient(ellipse 60% 70% at 78% 0%, rgba(79, 139, 255, 0.22), transparent 70%),
        var(--projecao);
    }
    .topo {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-block: 1.25rem;
    }
    .topo__acoes {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .topo__link {
      padding: 0.55rem 0.85rem;
      border-radius: var(--radius);
      border: 1px solid transparent;
      color: var(--text);
      font-weight: 600;
      white-space: nowrap;
    }
    @media (max-width: 420px) {
      .topo__link {
        padding-inline: 0.6rem;
        font-size: 0.92rem;
      }
    }
    .topo__link:hover {
      background: rgba(238, 242, 255, 0.08);
    }
    .topo__link--borda {
      border-color: rgba(238, 242, 255, 0.28);
    }
    .topo__link:focus-visible,
    .hero__ver:focus-visible,
    .final__planos:focus-visible {
      outline: 2px solid var(--placar);
      outline-offset: 2px;
    }
    .hero__corpo {
      display: grid;
      gap: 2.5rem;
      align-items: center;
      padding-block: 2rem 4.5rem;
    }
    @media (min-width: 1000px) {
      .hero__corpo {
        grid-template-columns: 0.85fr 1.15fr;
        padding-block: 3rem 6rem;
      }
    }
    h1 {
      margin: 0;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: clamp(2.6rem, 6.4vw, 4.6rem);
      line-height: 1;
      letter-spacing: -0.035em;
    }
    .hero__sub {
      max-width: 34rem;
      margin: 1.5rem 0 2rem;
      font-size: 1.15rem;
      line-height: 1.6;
      color: #c8d1ec;
    }
    .hero__cta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem 1.5rem;
    }
    .hero__ver {
      color: var(--text);
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: rgba(238, 242, 255, 0.35);
      text-underline-offset: 0.3em;
    }
    .hero__ver:hover {
      text-decoration-color: var(--placar);
    }
    .hero__nota {
      margin: 1.25rem 0 0;
      font-size: 0.9rem;
      color: var(--text-muted);
    }
    .hero__palco {
      position: relative;
    }
    /* O cone do projetor: o único momento orquestrado da página (acende 1 vez). */
    .luz {
      position: absolute;
      inset: -30% -10% 10% 10%;
      background: radial-gradient(ellipse 50% 45% at 50% 40%, rgba(79, 139, 255, 0.35), transparent 70%);
      pointer-events: none;
      animation: acende 1.4s ease-out both;
    }
    .hero__cena {
      position: relative;
      animation: liga 0.9s 0.25s cubic-bezier(0.2, 0.8, 0.2, 1) both;
    }
    @keyframes acende {
      from { opacity: 0; }
    }
    @keyframes liga {
      from { opacity: 0; transform: scale(0.97); filter: brightness(2.2) saturate(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .luz,
      .hero__cena {
        animation: none;
      }
    }
    .seletor {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    .seletor__item {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 44px;
      padding: 0.35rem 0.85rem 0.35rem 0.4rem;
      border: 1px solid rgba(238, 242, 255, 0.16);
      border-radius: 999px;
      background: transparent;
      color: var(--text-muted);
      font: inherit;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }
    .seletor__item:hover {
      color: var(--text);
      border-color: rgba(238, 242, 255, 0.4);
    }
    .seletor__item.is-ativo {
      background: rgba(238, 242, 255, 0.1);
      border-color: var(--placar);
      color: var(--text);
    }
    .seletor__item:focus-visible {
      outline: 2px solid var(--placar);
      outline-offset: 2px;
    }

    /* ===== Jogos ===== */
    .jogos {
      padding-top: clamp(4rem, 8vw, 6.5rem);
    }
    .jogos__intro {
      margin-bottom: 3rem;
    }
    .jogos__intro p {
      max-width: 40rem;
      margin: 0;
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--text-muted);
    }
    .palco {
      padding-block: clamp(3.5rem, 7vw, 5.5rem);
    }
    .palco__grade {
      display: grid;
      gap: 2.5rem;
      align-items: center;
    }
    @media (min-width: 1000px) {
      .palco__grade {
        grid-template-columns: 1.1fr 0.9fr;
        gap: 4rem;
      }
      .palco--invertido .palco__cena {
        order: 2;
      }
      .palco--invertido .palco__grade {
        grid-template-columns: 0.9fr 1.1fr;
      }
    }
    .palco__marca {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.25rem;
    }
    .palco__genero {
      display: block;
      margin-top: 0.2rem;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--palco-acento);
    }
    .palco__pitch {
      margin: 0 0 1.75rem;
      font-size: 1.15rem;
      line-height: 1.55;
    }
    .palco__colunas {
      display: grid;
      gap: 1.25rem 2rem;
    }
    @media (min-width: 560px) {
      .palco__colunas {
        grid-template-columns: 1fr 1fr;
      }
    }
    .palco h4 {
      margin: 0 0 0.6rem;
      padding-bottom: 0.45rem;
      border-bottom: 2px solid var(--palco-acento);
      font-size: 0.95rem;
      font-weight: 700;
    }
    .palco ul {
      margin: 0;
      padding-left: 1.1rem;
      display: grid;
      gap: 0.5rem;
      color: var(--palco-muted);
      line-height: 1.5;
    }
    .palco__prof {
      margin: 1.75rem 0 0;
      padding: 1rem 1.1rem;
      border-radius: var(--radius);
      background: var(--palco-caixa);
      color: var(--palco-muted);
      line-height: 1.55;
    }
    /* Cada jogo acende o seu mundo. */
    .palco--qlick {
      --palco-acento: var(--primary);
      --palco-muted: var(--text-muted);
      --palco-caixa: var(--surface-alt);
      background:
        linear-gradient(90deg, #ef4444 0 25%, #3b82f6 25% 50%, #f59e0b 50% 75%, #22c55e 75%) top / 100% 6px no-repeat,
        var(--surface);
    }
    .palco--wor {
      --text: #f1f5f9;
      --palco-acento: #fcd34d;
      --palco-muted: #cfe3c4;
      --palco-caixa: rgba(5, 7, 15, 0.35);
      color: var(--text);
      background:
        linear-gradient(45deg, rgba(84, 138, 55, 0.22) 25%, transparent 25%, transparent 75%, rgba(84, 138, 55, 0.22) 75%) 0 0 / 28px 28px,
        linear-gradient(45deg, rgba(84, 138, 55, 0.22) 25%, transparent 25%, transparent 75%, rgba(84, 138, 55, 0.22) 75%) 14px 14px / 28px 28px,
        #1c3a17;
    }
    .palco--isolateus {
      --text: #e2e8f0;
      --palco-acento: var(--sinal);
      --palco-muted: #a8b3cf;
      --palco-caixa: rgba(57, 255, 136, 0.07);
      color: var(--text);
      background:
        radial-gradient(1.5px 1.5px at 12% 20%, #f1f5f9 50%, transparent 51%),
        radial-gradient(1.5px 1.5px at 38% 70%, #cbd5e1 50%, transparent 51%),
        radial-gradient(1.5px 1.5px at 66% 30%, #f1f5f9 50%, transparent 51%),
        radial-gradient(1.5px 1.5px at 88% 80%, #cbd5e1 50%, transparent 51%),
        radial-gradient(ellipse 50% 60% at 85% 100%, rgba(57, 255, 136, 0.12), transparent 70%),
        #070b17;
    }
    .palco--isolateus .palco__prof {
      border: 1px solid rgba(57, 255, 136, 0.25);
    }
    .palco--wor .palco__cena,
    .palco--isolateus .palco__cena {
      /* Botão de pausa legível sobre o fundo do mundo. */
      --surface: rgba(5, 7, 15, 0.6);
      --border: rgba(241, 245, 249, 0.3);
    }

    /* ===== Entrada ===== */
    .entrada {
      padding-block: clamp(4rem, 8vw, 6.5rem);
    }
    .passos {
      list-style: none;
      margin: 2.5rem 0 0;
      padding: 0;
      display: grid;
      gap: 1.25rem;
    }
    @media (min-width: 860px) {
      .passos {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .passo {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      padding: 1.5rem;
      border-radius: var(--radius-lg);
      background: var(--surface);
      border: 1px solid var(--border);
    }
    .passo__n {
      display: grid;
      place-items: center;
      width: 2.2rem;
      height: 2.2rem;
      border-radius: 999px;
      background: var(--primary);
      color: var(--primary-contrast);
      font-family: var(--font-display);
      font-weight: 800;
    }
    .passo h3 {
      font-size: 1.2rem;
    }
    .passo p {
      margin: 0;
      color: var(--text-muted);
      line-height: 1.55;
    }
    .passo__vis {
      margin-top: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.25rem;
      min-height: 6rem;
      margin-block-start: 1rem;
      border-radius: var(--radius);
      background: var(--surface-alt);
    }
    .passo__vis--telao {
      flex-direction: column;
      gap: 0.1rem;
      background: var(--projecao);
      color: #eef2ff;
      font-size: 0.85rem;
    }
    .passo__vis--telao b {
      font-family: var(--font-display);
      font-size: 2.4rem;
      line-height: 1;
      color: var(--placar);
    }
    .pin {
      display: flex;
      gap: 0.3rem;
    }
    .pin i {
      display: grid;
      place-items: center;
      width: 2.2rem;
      height: 2.8rem;
      border-radius: 6px;
      border: 2px solid var(--primary);
      background: var(--surface);
      font-style: normal;
      font-weight: 800;
      font-size: 1.2rem;
    }
    .pin--eu i {
      border-color: var(--placar);
    }
    .passo__vis--lobby {
      flex-direction: column;
      gap: 0.5rem;
      font-weight: 700;
    }
    .lobby-pontos {
      display: flex;
      gap: 0.3rem;
    }
    .lobby-pontos i {
      width: 1.1rem;
      height: 1.1rem;
      border-radius: 999px;
      background: var(--primary);
      opacity: 0.85;
    }
    .lobby-pontos i:nth-child(2n) {
      background: var(--placar);
    }

    /* ===== Progresso ===== */
    .progresso {
      padding-block: clamp(4rem, 8vw, 6.5rem);
      background: var(--surface-alt);
    }
    .progresso__grade {
      display: grid;
      gap: 3rem;
      align-items: center;
    }
    @media (min-width: 1000px) {
      .progresso__grade {
        grid-template-columns: 1fr 1fr;
      }
    }
    .progresso__texto p {
      max-width: 34rem;
      margin: 0 0 1.75rem;
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--text-muted);
    }
    .progresso__lista {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.9rem;
    }
    .progresso__lista li {
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      line-height: 1.5;
    }
    .progresso__lista app-icon {
      flex: none;
      margin-top: 0.15rem;
      color: var(--primary);
    }
    .cartao {
      padding: 1.75rem;
      border-radius: var(--radius-lg);
      background: var(--projecao);
      color: #eef2ff;
      box-shadow: var(--shadow-lg);
    }
    .cartao__topo {
      display: flex;
      align-items: center;
      gap: 0.9rem;
    }
    .cartao__avatar {
      display: grid;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border-radius: 999px;
      background: var(--nivel-diamante);
      color: #0b1430;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.3rem;
    }
    .cartao__topo strong {
      display: block;
      font-size: 1.15rem;
    }
    .cartao__nivel {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--nivel-diamante);
    }
    .cartao__pos {
      margin-left: auto;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      background: var(--placar);
      color: var(--placar-ink);
      font-size: 0.85rem;
      font-weight: 800;
    }
    .xp {
      margin-top: 1.75rem;
    }
    .xp__trilho {
      height: 14px;
      border-radius: 999px;
      background: #1d2a55;
      overflow: hidden;
    }
    .xp__fill {
      display: block;
      height: 100%;
      width: 58.5%;
      border-radius: inherit;
      background: linear-gradient(
        90deg,
        var(--nivel-bronze) 0%,
        var(--nivel-prata) 12.5%,
        var(--nivel-ouro) 25%,
        var(--nivel-diamante) 50%,
        var(--nivel-platina) 100%
      );
      background-size: 171% 100%;
    }
    .xp__marcos {
      position: relative;
      height: 1.6rem;
      margin-top: 0.4rem;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .xp__marcos span {
      position: absolute;
      transform: translateX(-50%);
      /* Clareado: o bronze puro fica abaixo de 4,5:1 sobre a Projeção. */
      color: color-mix(in srgb, var(--cor) 80%, #fff);
      white-space: nowrap;
    }
    .xp__marcos span:first-child {
      transform: none;
    }
    .xp__marcos span:last-child {
      transform: translateX(-100%);
    }
    .cartao__total {
      display: block;
      margin-top: 0.25rem;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 2rem;
      color: var(--placar);
    }
    .ganhos {
      list-style: none;
      margin: 1.25rem 0 0;
      padding: 0;
      display: grid;
      gap: 0.6rem;
    }
    .ganhos li {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.6rem 0.75rem;
      border-radius: var(--radius);
      background: rgba(238, 242, 255, 0.06);
      font-size: 0.92rem;
    }
    .ganhos b {
      margin-left: auto;
      color: var(--placar);
    }
    .ganhos__ic {
      display: grid;
      place-items: center;
      width: 20px;
      height: 20px;
      border-radius: 5px;
      background: #4f8bff;
      color: #fff;
    }
    /* Ao entrar na tela: a barra enche e os ganhos chegam (uma vez). */
    @media (prefers-reduced-motion: no-preference) {
      .cartao:not(.is-visto) .xp__fill {
        width: 0;
      }
      .cartao:not(.is-visto) .ganhos li {
        opacity: 0;
        transform: translateX(0.75rem);
      }
      .xp__fill {
        transition: width 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s;
      }
      .ganhos li {
        transition: opacity 0.4s ease, transform 0.4s ease;
      }
      .ganhos li:nth-child(1) { transition-delay: 0.3s; }
      .ganhos li:nth-child(2) { transition-delay: 0.75s; }
      .ganhos li:nth-child(3) { transition-delay: 1.2s; }
    }

    /* ===== Planos ===== */
    .planos {
      padding-block: clamp(4rem, 8vw, 6.5rem);
    }
    .planos__lead {
      max-width: 38rem;
      margin: 0 0 2.5rem;
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--text-muted);
    }
    .planos__lista {
      display: grid;
      gap: 1rem;
    }
    @media (min-width: 700px) {
      .planos__lista {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (min-width: 1100px) {
      .planos__lista {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    .plano {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      padding: 1.5rem;
      border-radius: var(--radius-lg);
      background: var(--surface);
      border: 1px solid var(--border);
    }
    @media (max-width: 699px) {
      /* Empilhados, o plano dos jogos vem primeiro. */
      .plano--phd {
        order: -1;
      }
    }
    .plano--phd {
      border: 2px solid var(--placar);
      box-shadow: 0 18px 50px -20px color-mix(in srgb, var(--placar) 60%, transparent);
    }
    .plano__selo {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.25rem 0.6rem;
      border-radius: 999px;
      background: var(--placar);
      color: var(--placar-ink);
      font-size: 0.8rem;
      font-weight: 800;
    }
    .plano__nome {
      font-size: 1.15rem;
    }
    .plano__preco {
      margin: 0;
      color: var(--text-muted);
    }
    .plano__preco strong {
      font-family: var(--font-display);
      font-size: 1.6rem;
      color: var(--text);
    }
    .plano__pitch {
      margin: 0;
      color: var(--text-muted);
      line-height: 1.5;
    }
    .plano__ver {
      align-self: flex-start;
      min-height: 44px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--primary);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
    .plano__cta {
      margin-top: auto;
      text-decoration: none;
    }

    /* ===== FAQ ===== */
    .faq {
      padding-block: clamp(4rem, 8vw, 6rem);
      background: var(--surface-alt);
    }
    .faq__lista {
      display: grid;
      gap: 0.6rem;
      margin-top: 2rem;
    }
    .faq__item {
      border-radius: var(--radius);
      background: var(--surface);
      border: 1px solid var(--border);
    }
    .faq__item summary {
      padding: 1rem 1.2rem;
      font-weight: 700;
      cursor: pointer;
      list-style-position: inside;
    }
    .faq__item summary:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
      border-radius: var(--radius);
    }
    .faq__item p {
      margin: 0;
      padding: 0 1.2rem 1.1rem;
      color: var(--text-muted);
      line-height: 1.6;
    }

    /* ===== Final ===== */
    .final {
      padding-block: clamp(4.5rem, 9vw, 7rem);
      text-align: center;
      color: #eef2ff;
      background:
        radial-gradient(ellipse 60% 80% at 50% 0%, rgba(79, 139, 255, 0.25), transparent 70%),
        var(--projecao);
    }
    .final p {
      margin: 0 0 2rem;
      font-size: 1.1rem;
      color: #c8d1ec;
    }
    .final__cta {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 1rem 1.5rem;
    }
    .final__planos {
      color: #eef2ff;
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: rgba(238, 242, 255, 0.35);
      text-underline-offset: 0.3em;
    }

    /* ===== CTA fixo (mobile) ===== */
    .cta-fixo {
      position: fixed;
      left: 1rem;
      right: 1rem;
      bottom: 1rem;
      z-index: 20;
      padding: 0.95rem;
      font-size: 1rem;
      font-weight: 700;
    }
    @media (min-width: 760px) {
      .cta-fixo {
        display: none;
      }
    }

    /* ===== Modal de plano ===== */
    .modal-preco {
      margin: 0 0 1rem;
      color: var(--text-muted);
    }
    .modal-preco strong {
      color: var(--text);
      font-size: 1.25rem;
    }
    .feat-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 0.6rem;
    }
    .feat-list li {
      position: relative;
      padding-left: 1.6rem;
    }
    .feat-list li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--success);
      font-weight: 700;
    }
    .modal-cta {
      text-decoration: none;
    }
  `,
})
export class LandingPage {
  protected readonly theme = inject(ThemeService);

  protected readonly jogos = JOGOS;
  protected readonly planos = PLANOS;
  protected readonly planoAberto = signal<Plano | null>(null);

  // ----- Hero: o telão alterna os jogos a cada ciclo de cena -----
  private readonly heroIndice = signal(0);
  protected readonly jogoHero = computed(() => JOGOS[this.heroIndice()].id);
  protected readonly heroPausado = signal(false);
  protected readonly heroVisivel = signal(true);
  /** O usuário escolheu um jogo: o telão para de alternar sozinho. */
  private readonly heroFixado = signal(false);

  // ----- Palcos: cada cena anima só na tela e pausa por conta própria -----
  protected readonly visiveis = signal<ReadonlySet<GameName>>(new Set());
  protected readonly pausados = signal<ReadonlySet<GameName>>(new Set());

  protected readonly progressoVisto = signal(false);

  /** Marcos dos níveis na barra de XP (limites padrão da turma, escala até 4.000). */
  protected readonly niveis = [
    { nome: 'Bronze', pct: 0, cor: 'var(--nivel-bronze)' },
    { nome: 'Prata', pct: 12.5, cor: 'var(--nivel-prata)' },
    { nome: 'Ouro', pct: 25, cor: 'var(--nivel-ouro)' },
    { nome: 'Diamante', pct: 50, cor: 'var(--nivel-diamante)' },
    { nome: 'Platina', pct: 100, cor: 'var(--nivel-platina)' },
  ];

  protected readonly faqs: ReadonlyArray<{ q: string; a: string }> = [
    {
      q: 'Os alunos precisam instalar alguma coisa?',
      a: 'Não. Eles jogam pelo navegador do celular. Para entrar, digitam o seu @usuário, o PIN da turma e o PIN pessoal, de 2 dígitos cada. Não precisam de conta nem de e-mail.',
    },
    {
      q: 'O que eu preciso ter na sala?',
      a: 'Um computador ligado ao projetor ou à TV para o telão, e internet nos celulares dos alunos. O professor comanda a partida pelo próprio telão.',
    },
    {
      q: 'Quanto tempo dura uma partida?',
      a: 'Você controla. No Qlick, cada pergunta tem a duração que você escolher. No Wor, cada rodada dura 1 minuto. No Isolateus, a partida corre em rodadas e você pode encerrar a investigação quando quiser. Os três jogos também têm pausa.',
    },
    {
      q: 'Funciona com turma grande?',
      a: 'Sim. No Qlick todo mundo responde ao mesmo tempo, e no Wor todas as equipes jogam juntas na mesma rodada, então ninguém fica esperando a vez.',
    },
    {
      q: 'E o aluno que só fica olhando?',
      a: 'Os jogos marcam quem passou várias rodadas sem jogar, e você decide se desconta os pontos dele no ranking.',
    },
    {
      q: 'Qual plano libera os jogos?',
      a: 'O Tichr PhD. Você cria a conta grátis, sem cartão, e muda para o PhD quando quiser jogar com a turma.',
    },
  ];

  constructor() {
    const reduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = setInterval(() => {
      if (reduzido || this.heroFixado() || this.heroPausado() || !this.heroVisivel()) return;
      this.heroIndice.update((i) => (i + 1) % JOGOS.length);
    }, CICLO_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected escolherHero(id: GameName): void {
    this.heroIndice.set(JOGOS.findIndex((j) => j.id === id));
    this.heroFixado.set(true);
  }

  protected alternarHero(): void {
    this.heroPausado.update((v) => !v);
  }

  protected marcarVisivel(id: GameName, visivel: boolean): void {
    this.visiveis.update((s) => alternar(s, id, visivel));
  }

  protected alternarPalco(id: GameName): void {
    this.pausados.update((s) => alternar(s, id, !s.has(id)));
  }

  protected abrirPlano(plano: Plano): void {
    this.planoAberto.set(plano);
  }

  protected fecharPlano(): void {
    this.planoAberto.set(null);
  }
}

function alternar<T>(conjunto: ReadonlySet<T>, item: T, presente: boolean): ReadonlySet<T> {
  const novo = new Set(conjunto);
  if (presente) novo.add(item);
  else novo.delete(item);
  return novo;
}
