# Tichr — Frontend

> **A agenda que se adapta à sua aula, e não o contrário.**

Aplicação web (Angular) do Tichr — uma ferramenta de agenda **feita de professor para
professor**, que projeta e reorganiza as aulas automaticamente a partir de regras.

---

## O problema

Professores gerenciam o tempo em planilhas engessadas ou cadastrando aula por aula no
calendário. O trabalho é manual e frágil: bastou surgir um feriado, uma reunião ou um
período de férias no meio do caminho e é preciso **remexer tudo à mão** — reposicionar
cada aula seguinte, recalcular quando o curso termina, refazer a grade. E a docência tem
duas realidades bem diferentes:

- **Escola pública / grade contínua** — dias fixos na semana, o ano inteiro.
- **Cursos livres / módulos fechados** — um número exato de encontros, com uma data de
  término que *importa* (e que muda toda vez que uma aula precisa ser remarcada).

Nenhuma agenda comum entende essas duas lógicas — muito menos as reconcilia sozinha.

## A solução

O Tichr é **orientado a regras**. Em vez de cadastrar aulas, o professor descreve a
turma (dias da semana, modalidade, início) e o sistema **projeta as aulas**. Quando um
imprevisto entra no calendário, a grade se reorganiza sozinha:

- **Grade contínua:** um feriado apenas **suspende** a aula do dia — o cronograma das
  demais não muda.
- **Módulo fechado:** um bloqueio **empurra** a aula afetada e todas as seguintes para as
  próximas datas válidas (o "deslizamento"), e a **data de término é recalculada na
  hora**.

O diferencial visível está na **demonstração interativa da landing page** e no
**dashboard**, onde a próxima aula e a agenda refletem qualquer mudança instantaneamente.

---

## O que o produto faz (telas)

| Rota | Tela | Papel |
|---|---|---|
| `/` | **Landing** | Spec 039, "a aula vira partida": só **gamificação**. Hero escuro com o **telão** alternando as **prévias animadas** do Qlick, do Wor e do Isolateus (seletor de jogo; CSS/SVG em loop de 12 s, sem Phaser nem Firebase), um **palco de largura total por jogo** com o que acontece no telão, no celular e para o professor, "como a turma entra" (PIN 2+2), a camada de **progresso** (XP, níveis, ranking, medalhas, Hall da Fama), planos com o **PhD em destaque**, FAQ dos jogos e CTA final → `/cadastro`. As cenas (`ui/previa-jogo/`) só animam visíveis, têm **botão de pausa** e viram quadro estático com `prefers-reduced-motion`. Agenda, plano de aula e equipes não aparecem na landing. |
| `/login` | **Login** | Entrada (email/senha) — MVP *invite-only*. Traz o atalho **"Entrar como aluno"** → `/entrar`. |
| `/entrar` | **Entrar como aluno** *(pública)* | Jornada em etapas: busca do **@usuário do professor** (avatar + nome) → turma → **PIN da turma** → nome → **PIN do aluno** (slots dinâmicos 2/6-4 díg). Traz também o **🏆 Hall da Fama**: turmas encerradas com o **ranking final, sem PIN**. |
| `/dashboard` | **Dashboard** | Recepção: saudação por horário, **próxima aula** em destaque, **grade de Acesso Rápido** (espelha o menu lateral, mobile-first) e o gatilho de "Exceção". Enriquecido com o **plano de aula** (contexto/tópico) e o aviso de Qlick. |
| `/agenda` | **Minha Agenda** | Alternância **Calendário** (grade de 5 semanas — dias com aula em **cor de destaque + ícone "i"**, sem nomes de turma; toque abre um **modal com a grade do dia**) e **Detalhado** (**carrossel por dia** Seg–Sex, foco em hoje com *peek* dos vizinhos, grade vertical **Horário → turma / Janela / Intervalo** do ensino regular + aulas modulares da data); a escolha é memorizada. |
| `/plano-aula` | **Plano de Aula** | Escopo geral por disciplina **e** o **quadro modular** (backlog de tópicos + **alocação drag-and-drop** na grade da turma) — tudo no **plano Graduado+** (Estagiário vê cadeado). Para turmas de **Ensino Regular**, a lista linear de aulas dá lugar a um **accordion Ano Letivo → Semestres (1º/2º) → Unidades Eletivas (1ª–4ª)**: arrasta-se o tópico para o bloco da **Unidade** (não para um dia), que **empilha e numera automaticamente**; reordenar dentro da unidade recalcula a numeração na hora. Layout em coluna (mobile-first). |
| `/turmas` | **Minhas Turmas** | Centro do fluxo do **ensino regular**. Conta virgem: um **card-botão "Criar Instituição de Ensino"** (passo obrigatório antes das turmas). Com dados: **cards por instituição** que **navegam** para a tela dedicada da escola, e um bloco **"Turmas sem uma instituição de ensino"** para o legado. Instituições são criadas/editadas aqui, em modal com **turnos** (Matutino/Vespertino/Noturno — cada um com horários e recreios próprios e **prévia ao vivo da sua grade**), além da opção **"uma aula por turno"** (turno inteiro = uma aula). |
| `/instituicoes/:id/turmas` | **Turmas da escola** | Tela dedicada às turmas de uma instituição (`:id = sem-instituicao` para o legado): filtro **Ativas / Encerradas** + **busca por nome**, e o **gerenciador de férias da escola** (`<app-ferias-manager [instituicaoId]>`). O botão **"Nova turma"** leva a escola junto (`/turmas/nova?instituicao=<id>`): a turma nasce nela e, ao salvar, volta para este painel. O **seletor para mover a turma de escola** aparece só nas turmas **sem instituição** (as que já têm escola trocam ao editar). |
| `/turmas/nova` · `/turmas/:id/editar` | **Nova / Editar turma** | Formulário reativo com modalidade, cor, disciplina e a config de **Pontuação & Gamificação** (liga/desliga, nome da pontuação, rótulos dos botões, ranking on/off). A **Modalidade** é **Ensino Regular** (escola) ou **Módulo fechado**: o campo **Instituição** é geral (pré-selecionado quando vem do painel da escola; obrigatório só no *Ensino Regular*, opcional no *Módulo*); em *Ensino Regular*, escolhe-se **turno + nível + ano/série** e a **grade de alocação** (dia × horário) do turno, com os dias derivados das alocações; em *Módulo*, define-se dias/horários/total de aulas. A disciplina pode ser **criada inline** (sem sair para Configurações). Editar **reprojeta** a agenda. Criar respeita a **cota do plano** (com *upsell* ao estourar). |
| `/turmas/:id` | **Detalhe da turma** | Exibe o **PIN da turma** e uma **barra de progresso** do curso (que segue o nome da pontuação como base coletiva quando ativa). Turmas legadas (PIN 6 díg) mostram um **aviso + modal para migrar aos Smart PINs** (2 díg). Abas: **Agenda**, **Alunos** (cartas + **modal do aluno**; cadastro é recurso do **plano Mestre** — planos inferiores veem bloqueio), **Equipes** (*kanban* + **cargos**) e **Jogos** (Qlicks da turma, com **Adicionar jogo** da biblioteca — N:N). |
| `/turmas/:id/dinamica` | **Nova dinâmica** | Sorteio de **squads**: nº de equipes, papéis/temas em *chips*, e a **roleta** que renderiza os grupos. Recurso do **plano Mestre**. |
| `/jogos` · `/jogos/qlick` | **Jogos / Tichr Qlick** | Vitrine de jogos e a mini-landing do **Tichr Qlick** (quiz ao vivo). Recurso do **plano PhD** (upsell nos inferiores). |
| `/jogos/wor` · `.../novo` · `.../meus` · `.../partida/:id` | **Tichr Wor** | Guerra de castelos PvP: landing interna, **wizard de criação** (arsenal **forjado por IA** — 5 palavras com 3 dicas a partir de uma instrução —, reordenar por drag-and-drop), lista de batalhas e a **tela do projetor** (lobby → jogo, realtime). |
| `/jogos/isolateus` · `.../novo` · `.../editar/:id` · `.../partida/:id` | **Tichr Isolateus** | Dedução social: landing de primeiro uso, **estúdio** das 10 questões (com geração por IA) e o **telão do Comando Central** em pixel art (034) — lobby cego, Barra de Esperança segmentada com "COLAPSO", "RODADA n/N", o **mapa da vila em SVG pixel com quantos estão em cada setor** (sem as posições na cena, que só existem nos celulares do setor), Sinais Interceptados, Diário da Vila e card de veredito. O telão conduz o relógio — mas não sozinho: qualquer aparelho da partida cobra a fase vencida, e o professor pode **encerrar a investigação a qualquer momento**. Recurso do **plano PhD**. |
| `/aluno/wor` | **Wor (aluno)** | Cliente **mobile-first**: teclado de letras aberto a cada rodada (todas as equipes jogam juntas), voto (atacar/comprar dica), **Risco Heroico**, letras da equipe na rodada, feed dos ataques, reveal do fim da rodada, **modal da Queda da Horda**, animação de dano, **bônus pessoal** no fim e o **chat privado da equipe**. Escuta só o próprio castelo (realtime barato). |
| `/jogos/qlick/meus` | **Meus Qlicks** | Lista dos quizzes do professor; **Rodar** pergunta "para qual turma?" quando o Qlick está em várias (N:N). |
| `/jogos/qlick/novo` · `/editar/:id` | **Estúdio do Qlick** | Formulário reativo (FormArray) de perguntas → alternativas, com marcação da correta e duração. |
| `/jogos/qlick/partida/:id` | **Sala do professor** | Comanda a partida em tempo real; o **lobby** exibe o **PIN da turma em tamanho grande** + um **modal de assistência** (grid de alunos com o PIN revelado por toque, em *flip*). No lobby, as opções **Embaralhar perguntas** e **Embaralhar alternativas**. Depois: pergunta (timer + "X de Y responderam" + revelar; sem enunciado quando as perguntas estão embaralhadas), ranking da rodada e pódio. |
| `/planos` | **Assinatura** | Vitrine dos 4 planos com o **plano atual em destaque** e troca de plano (mock). Destino do botão "Fazer upgrade" quando um recurso exige um plano superior. |
| `/configuracoes` | **Hub de Configurações** | Índice da conta: cabeçalho com **avatar + nome** do professor e um menu para **Meu Perfil**, **Meu Plano** e a seção **Legal** (**Termos de Uso** e **Política de Privacidade**). |
| `/configuracoes/perfil` | **Meu Perfil** | **Foto de perfil** (editar → recorte 1:1 → compressão → upload pelo backend), dados (nome, disciplina, bio), **@username** com disponibilidade em tempo real e **trava de 60 dias**, **disciplinas como cards** (modal para renomear/excluir) e **férias globais**. |
| `/configuracoes/plano` | **Meu Plano** | Resumo da assinatura atual (plano, limite, vagas avulsas, features) + **upsell** e atalho de gestão. |
| `/novidades` | **Novidades (Changelog)** *(pública)* | Timeline das versões (Nova feature / Melhoria / Correção), alimentada por `changelog.data.ts` e espelhando o README. Linkada no **rodapé global**. |
| `/termos` · `/privacidade` | **Documentos legais** *(públicas)* | Termos de Uso e Política de Privacidade (foco **LGPD**), a partir de `core/legal.data.ts` e do componente reutilizável `<app-legal-doc>`. Linkados no **rodapé** da landing, no hub de **Configurações** e abertos em **modais** no cadastro. |

### Planos, limites e gating

Ladder de assinatura (fonte única de gating em `core/recursos.ts` +
`core/plano.util.ts`; o backend reforça cada regra):

| Plano | Limite de turmas | Desbloqueia |
| --- | --- | --- |
| **Estagiário** (grátis) | **5** | Agenda + motor de deslizamento |
| **Graduado** | **99** | Plano de aula **geral e modular** (arraste tópicos para as aulas) |
| **Mestre** | **99** | **Cadastro de alunos**, equipes/squads e papéis |
| **PhD** | **99** | Portal do aluno, gamificação (XP/ranking) e jogos (Qlick e Wor) |

O teto de **99 turmas** vale para todos os planos pagos: o **PIN da turma é de 2 dígitos**
(`01`–`99`) e não pode repetir entre turmas ativas — por isso nenhum plano é "ilimitado". O
**indicador de cota** no menu mostra sempre `ativas/99` (ou `/5` no Estagiário) e o
`limiteDoPlano` soma slots avulsos limitando a esse teto. Criar turma respeita a cota (com
*upsell* ao estourar).

**Pagamento real (Abacate Pay).** Assinar ou trocar de plano (e comprar vaga avulsa) passa pela
tela `/checkout`: escolhe-se **PIX** (QR + copia-e-cola, confirmação por *polling*) ou **cartão**
(redireciona para o checkout hospedado). O plano só é liberado **após o pagamento** — nada de
concessão instantânea. Plano **vencido** preserva os dados (turmas, jogos, histórico) e apenas
rebaixa o acesso na interface, com banner e CTA de renovar em **Meu Plano**. Admin é isento.
Cupom de cortesia (`Meu Plano`) segue concedendo sem pagamento.

### Equipes, cargos e gating (aba Equipes)

A aba **Equipes** é um quadro visual, recurso do **plano Mestre** (planos inferiores veem
uma tela de bloqueio que leva a `/planos`):

- **Arrastar-e-soltar:** cada aluno é um card arrastável; o professor cria **equipes**
  (título, descrição e cor de destaque, com um modal de informações no botão "i") e move os
  alunos entre o *pool* "Sem equipe" e as colunas. Um botão **Distribuir** reparte todos de
  forma equilibrada num clique.
- **Cargos (papéis):** o professor cadastra cargos em lote (ex.: "Líder", "Redator") e entra
  no **modo de atribuição** — escolhe um cargo, as colunas **balançam**, os cards dos membros
  **brilham** e um aviso flutuante pede para selecionar os responsáveis. Ao finalizar, cada
  membro exibe os cargos como *bullets* abaixo do nome. Um membro pode ter vários cargos e um
  cargo pode ser dividido entre vários membros.

### Gamificação: exclusiva do plano PhD

Pontuação, ranking e Portal do Aluno são recursos do **plano PhD**. Nos planos inferiores a
UI de pontuação aparece **visível porém travada** (opacidade + cadeado + `cursor:not-allowed`)
e o clique abre um **upsell** que leva a `/planos`; o toggle "Habilitar Portal Gamificado" no
formulário de turma fica **travado em off**. O backend reforça com `403 GAMIFICACAO_LOCKED`.

**Medalhas na lista de alunos (aba Alunos):** com a pontuação ativa, cada card de aluno ganha um
gradiente quase transparente na cor do seu nível (Bronze, Prata, Ouro, Diamante, Platina);
Diamante e Platina brilham em volta do card, e a Platina tem um reflexo metálico no fundo e no
texto do nível. Ao ordenar pela pontuação, a lista mostra a **colocação** no estilo de partida
ranqueada (medalhas ouro/prata/bronze no top 3, depois 4º, 5º…), na mesma ordem do ranking do
portal.

### Portal do aluno (Plano PhD)

Experiência **isolada** do painel do professor (sem menu lateral, com barra inferior
estilo app), autenticada por **PIN** e com token próprio. O aluno entra pela jornada
`/entrar`: **@usuário do professor → turma → PIN da turma → nome → PIN do aluno** (Smart PINs de
2 díg, ou 6-4 díg em turmas legadas ainda não migradas — o portal adapta os slots).

| Rota | Tela | Papel |
|---|---|---|
| `/entrar` · `/t/:turmaId` | **Login do aluno** *(pública)* | Jornada por `@username` + PIN da turma; `/t/:turmaId` é o atalho legado direto. |
| `/aluno/dashboard` | **Início** | Cards **"… de hoje"** dos jogos (`<app-card-jogo>`, cor sólida): com o cronômetro de entrada ligado mostram **"entrada fecha em m:ss"**; se a partida começou sem o aluno, o card fica **cinza, sem link, com "Tempo encerrado para entrar"** (o servidor diz quem participa, campo `participa`). A sonda continua enquanto a partida está no lobby. Card **"O que vem por aí"** com o **tópico da próxima aula**; **barra de nível** + **barra de evolução da turma**; o rótulo da pontuação segue o **nome definido na turma** (ex.: "Aura"). A **patente** (Bronze → Platina) é calculada com os **limiares da própria turma**, que chegam no login (`turma.niveis`) — sem eles a barra cairia nos defaults e mostraria um tier diferente do que o professor configurou. |
| `/aluno/agenda` | **Agenda** | Dias letivos com status dinâmico (Concluída / Em andamento / Agendada) e o **tópico** de cada aula ("o que já vimos") — sincronizados do Plano de Aula quando o professor é PhD. |
| `/aluno/ranking` | **Ranking** | Pódio (🥇🥈🥉) da turma, com o **card do próprio aluno destacado**. A aba **some** quando a turma desativa o ranking. |
| `/aluno/qlick` | **Tichr Qlick** | Entra no quiz "de hoje": **lobby animado** (loader temático), alternativas **color-coded A/B/C/D** com feedback de clique (press/scale) e estado de espera, **revelação animada** (correta brilha, erradas em cinza, confete no acerto / shake no erro) e **pódio final** com os pontos somados ao XP. |
| `/aluno/isolateus` (e `/aluno/isolateus/simples`) | **Tichr Isolateus em pixel art (spec 034)** | Jogo 2D em tela cheia (Phaser 3, carregado só nesta rota): uma **cena por setor** com fundo intacto/destruído **desenhado em código** (interface `FonteFundo`, dá para trocar por PNG), habitantes com perninhas sempre mexendo, **portas** que abrem com luz à noite (spec 036: na zona da porta aparece o botão flutuante **"ENTRAR EM {SETOR}"**, e tocar nele — ou **W** — troca de setor na hora, quantas vezes quiser; **WASD/setas** andam no computador), **abdução com um toque** no boneco da vítima (Ameaça), **chat da vila** como sobreposição (botão CHAT com contador), objetos do centro (reparo, resgate, botão da Quarentena) apagados com **cadeado e motivo** quando indisponíveis, **luz verde** de abdução/sabotagem, HUD retrô (Esperança, mensagem do turno "RODADA n/N", minimapa SVG) e todos os menus como sobreposições. Posição ao vivo pelo **Realtime Database** (canal com token por setor). O **modo simples** é a tela em lista anterior. A tela antiga, abaixo, segue valendo no modo simples. |
| `/aluno/isolateus/simples` | Modo simples do Isolateus | O celular do habitante: entrada com um toque, o **Despertar** (só o **codinome de cidade** — o papel fica no **popup do personagem**, com o **olho** para esconder o nome), o **mapa da vila** (zoom-out somente-leitura) e a **visão do próprio setor** — com as saídas para caminhar (036: o boneco anda até a porta e atravessa ao chegar), o botão de **reparo** e só os habitantes que estão ali. Mais a jogada secreta da Ameaça, o **chat da vila** (036), a **Quarentena**, o **Diário da Vila** e a **tela hackeada** de quem foi abduzido. |
| `/aluno/denuncias` | **Denunciar** | O aluno escolhe um colega da turma, um **tópico** criado pelo professor (ex.: "Uso de celular em sala") e/ou escreve o que aconteceu. Sem foto. Só funciona com as **denúncias abertas** pelo professor; fechadas, a tela mostra "As denúncias estão fechadas. O professor abre durante a aula." Só o professor vê quem denunciou. Abaixo, **"Minhas denúncias"** com o status (aguardando, aceita, não aceita). Atalho no Início. |
| `/aluno/manual` | **Manual de Guerra** | Regras completas do **Tichr Wor**, do **Tichr Qlick** e do **Tichr Isolateus** + a **Tabela de Recompensas** (quanto vale cada jogada), para a turma montar estratégia **antes** da partida. |

### Denúncias entre alunos (Plano PhD, junto do portal)

- **Configurações → Tópicos de denúncia** (`/configuracoes/denuncias`): o professor cria as opções
  prontas, cada uma com a **pontuação sugerida**. Valem para todas as turmas; remover arquiva.
- **Abrir e fechar denúncias:** uma faixa no detalhe da turma (e no topo da aba Denúncias) mostra
  se a turma pode denunciar, com "aberta desde HH:mm", e o botão **Abrir/Fechar denúncias**. Toda
  turma começa fechada. A ideia é abrir no começo da aula e fechar no fim; fechar não impede
  resolver as pendentes.
- **Detalhe da turma → aba Denúncias**, com **badge vermelho** de pendentes, **agrupada por aluno
  denunciado**:
  - **Sugestão de grupo:** denúncias pendentes contra o mesmo aluno pelo mesmo tópico aparecem
    juntas com o botão **Agrupar**. Também dá para marcar avulsas e **Agrupar selecionadas**, ou
    **Adicionar ao grupo**.
  - **Grupo:** autores em ordem, com horário de cada um e o intervalo entre a primeira e a última;
    denúncia de outro tópico ganha o aviso **"motivo diferente"**; **Desassociar** devolve a
    denúncia para a lista (o grupo com uma só se desfaz). **Validar grupo** tira uma pontuação do
    denunciado e divide igualmente entre quem denunciou, com a prévia "−1000 de Bruno → +334 Ana,
    +333 Caio, +333 Duda" (a sobra vai para quem denunciou primeiro).
  - **Avulsa:** **Validar** abre um modal com a pontuação sugerida (editável, até 10.000) e o
    resumo da transferência; **Invalidar** só arquiva.
  - Em todas: se o denunciado tem menos pontos que o escolhido, a tela avisa que a transferência
    fica limitada ao que ele tem. Cada denúncia mostra **data e hora com segundos**, o tempo
    relativo ("há 12 min") e a **janela** em que foi feita; o filtro **Janela** mostra só as de uma
    aula. As resolvidas ficam no histórico da aba.
  - Denúncias antigas com foto (anteriores a esta versão) mantêm o **Ver foto** até serem
    resolvidas; depois a foto é apagada.

### Perguntas ao professor (Plano PhD, junto do portal)

- **Portal do aluno → Perguntar ao professor** (`/aluno/perguntas`, atalho no painel ao lado de
  "Denunciar"): o aluno escreve o assunto e a dúvida e pode **anexar um arquivo** (HTML, CSS, PDF
  ou Word, até 4 MB; imagens não). A tela recusa o tipo/tamanho errado antes de enviar. Só ele e o
  professor veem.
- **Minhas perguntas:** cada uma com o selo **Aguardando o professor**, **Respondida** ou
  **Encerrada**. Abrindo, a conversa aparece em ordem, com as mensagens do aluno à direita, o
  campo de resposta (com anexo) e o botão **Minha dúvida foi resolvida**.
- **Abrir e fechar perguntas:** faixa no detalhe da turma (e no topo da aba Perguntas) com
  "abertas desde HH:mm" e o botão **Abrir/Fechar perguntas**. Toda turma começa fechada. Fechada,
  o aluno só lê as respostas; o professor continua respondendo.
- **Detalhe da turma → aba Perguntas**, com **badge** das que esperam resposta: filtro
  **Abertas/Encerradas/Todas**, as que esperam o professor primeiro (borda amarela, "Aguardando
  você"), nome do aluno, ícone de anexo e "há 5 min". Abrindo: a conversa, **Responder**,
  **Encerrar** e **Reabrir**. Anexo vira um chip "nome.pdf · 1,2 MB · Baixar": o arquivo sempre
  **baixa**, nunca abre na tela (HTML e CSS chegam como texto).
- Sem tempo real: as telas se atualizam a cada 30 s enquanto estão abertas.

### Envio de trabalhos (Plano PhD, junto do portal)

- **Detalhe da turma → aba Trabalhos**, com **badge** das entregas para avaliar. **Novo trabalho**:
  título, descrição, **prazo com data e hora limite** (obrigatórios) e quanto vale em pontos
  (padrão 100). Cada trabalho mostra o prazo ("05/12/2026 às 23:59", **Recebendo** ou
  **Encerrado**), "12/30 entregaram" e "3 para avaliar". **Editar** muda qualquer campo (mudar o
  prazo encerra antes ou reabre); **Excluir** só sem entregas.
- **Ver entregas:** todos os alunos da turma, **Para avaliar** primeiro, depois **Avaliada · 8,5**,
  **Pendente** e **Não entregou**. Abrindo uma entrega: o texto do aluno, os arquivos para
  **baixar** (nunca abrem na tela) e o campo de **nota de 0 a 10** (aceita vírgula) com comentário.
  A tela mostra quanto a nota vale ("Vale +85 pontos") e, ao reavaliar, a diferença.
- **Portal do aluno → Trabalhos** (`/aluno/trabalhos`, atalho no painel com "N para entregar"):
  os trabalhos da turma com o prazo e quanto falta ("encerra hoje às 23:59"). Na entrega, o aluno
  escreve ou cola o texto (**até 10.000 caracteres**, com contador e **Salvar texto**) e **anexa
  até 5 arquivos** (HTML, CSS, PDF ou Word, até 4 MB cada; imagens não), um de cada vez com
  barra de progresso. Dá para trocar o texto e remover arquivos **até o prazo ou a avaliação**;
  depois fica só leitura, com a nota, os pontos e o comentário do professor.
- Turma de professor fora do PhD: o atalho não aparece.

### Ociosidade nos jogos (Qlick, Wor e Isolateus)

- **Lobby:** "Alerta de ociosidade" com − / + (1 a 10), ao lado de "Vale para o ranking". Padrão:
  3 perguntas no Qlick, 2 rodadas no Wor e 2 fases no Isolateus.
- **Celular:** ao atingir o limite, o aluno vê o banner vermelho **"Ociosidade detectada"** (fecha
  com ×, volta a cada falta nova). Em partida casual, o banner não fala em desconto.
- **Fim da partida:** no ranking final do telão, o ocioso fica **em vermelho** com "N rodadas sem
  jogar" e o botão **Descontar**: "zerar os pontos desta partida" ou um valor. Depois, a linha
  mostra quanto foi descontado. Partida casual não tem desconto.

### Criando jogos e começando a partida (comum aos três jogos)

- **Turma ou disciplina (obrigatório):** ao criar/editar um Qlick, Wor ou Isolateus, o
  professor precisa atribuir **uma ou mais turmas** ou informar uma **disciplina**. Só com a
  disciplina, o jogo vale para **todas** as turmas dela. Quando a turma não usa plano de
  tópicos, um **select "Aula N"** deixa fixar o jogo numa aula específica.
- **Painel enxuto:** no card da próxima aula, aparecem só os jogos **daquela aula** (pelo
  tópico alocado ou pela aula fixada). Jogo sem tópico e sem aula definida **não** polui o
  painel.
- **Cadastro rápido de alunos:** mandar rodar uma partida numa turma **sem alunos** abre, antes
  do lobby, o cadastro em massa (nomes por vírgula/hífen/linha) — cadastra na turma e já segue
  para a partida.
- **IA com saldo do dia:** o botão de gerar conteúdo por IA mostra quantas gerações ainda
  restam no dia (o limite é ajustável pelo admin) em vez de travar sempre no primeiro uso.
- **Partida casual:** no lobby dos três jogos, o checkbox **"Vale para o ranking da turma"**
  (`<app-vale-ranking>`, marcado por padrão) decide se a partida soma no ranking. Desmarcado, a
  partida é um treino: placar e log no fim, sem XP. Só aparece com turma e trava ao iniciar. O
  selo **"Casual"** (classe global `.selo-casual`) avisa no telão e no celular.
- **Log de pontuação:** no fim de qualquer partida, cada jogador do ranking é clicável e abre
  `<app-log-pontuacao>` (modal no telão, folha no celular): os eventos que geraram pontos, o
  total e o que entrou no ranking da turma (ou "Partida casual" / "Partida sem turma"). É
  público para toda a sala. No Wor, o celular e o telão listam os jogadores ordenados pelo que
  cada um levou (com o ×0,5 da equipe não campeã); no Isolateus, o celular ganhou o ranking final.
- **Pausa (spec 028):** nos três jogos, o telão do professor tem **"Pausar"** com a partida em
  andamento. Pausada, todas as telas (os três telões e os três celulares) mostram o modal
  `<app-partida-pausada>` (`ui/`, dumb) com o nome do jogo, o título da partida e *"Partida
  pausada. Aguardando o professor retomar."*, cobrindo e bloqueando o fundo; no telão ele traz
  **"Retomar partida"**. Os cronômetros congelam (`core/pausa.ts`: o relógio da partida conta até
  `pausadaEm`), o telão para de cobrar o `/tempo` e o pulso da noite, e o servidor recusa todo
  comando (409 `PARTIDA_PAUSADA`, sem o modal global de erro). Ao retomar, cada relógio volta com
  o tempo que faltava. Para encerrar, retoma-se antes.
- **Cronômetro de entrada (spec 035):** no lobby dos três jogos, `<app-cronometro-entrada>`
  (`ui/`, dumb) oferece **30s, 1, 2, 3 ou 5 min** (padrão 2 min). Ligado, a contagem aparece no
  telão, no lobby do aluno (`<app-aviso-entrada>`) e no card do painel. No zero, o telão pede
  `iniciar-automatico` e a partida começa sozinha com quem entrou (no Wor, as equipes são
  distribuídas na hora; no Isolateus, vale o **tempo de movimentação** escolhido, que fica travado
  enquanto o cronômetro corre). Se a aba do professor estiver fechada, a leitura do aluno também inicia. Com
  gente de menos no zero, o cronômetro desliga e o lobby mostra o aviso. O início manual continua
  e o professor pode cancelar a contagem. Utilitários em `core/entrada.ts`.

### Tichr Qlick: quiz ao vivo em tempo real (Plano PhD)

O **Tichr Qlick** é um quiz estilo Kahoot com estado **sincronizado ao vivo** entre o
professor e todos os alunos. É o primeiro ponto do app a **ler** o Firestore direto no
cliente (ver [arquitetura](#arquitetura--stack)):

- **Estúdio (professor):** monta o quiz num formulário reativo — perguntas, alternativas,
  correta e duração por pergunta. Cada quiz vira um *template* reutilizável.
- **Sala (professor):** ao **Rodar**, abre-se o lobby; conforme os alunos entram, seus nomes
  aparecem na hora. O professor **inicia**, vê a pergunta com **cronômetro**, **revela** a
  resposta certa, avança para a **próxima** e, ao fim, **encerra** no pódio.
- **Portal (aluno):** o card **"Tichr Qlick de hoje"** leva à sala; o aluno se inscreve,
  responde tocando na alternativa (com trava otimista + timer), vê se **acertou** e sua
  colocação, e termina no **pódio** — com os **pontos somados ao XP** do portal.
- **Comando via REST, estado por realtime:** toda escrita vai ao backend (fonte única);
  o cliente só **observa** o documento da partida via `onSnapshot`. A resposta correta
  nunca trafega durante a pergunta.
- **Embaralhamento anticola:** no lobby, duas caixas independentes (ligadas por padrão):
  **Embaralhar perguntas** (cada aluno recebe as perguntas em outra ordem) e **Embaralhar
  alternativas** (cada aluno vê A/B/C/D em outra ordem). O aluno busca a **própria pergunta**
  por REST (`minha-pergunta`), o que também restaura a resposta ao recarregar a página. O
  telão se adapta: com perguntas embaralhadas mostra só a rodada, o cronômetro e
  "X de Y responderam"; com só as alternativas, mostra o enunciado e as alternativas **sem
  letra** e revela a correta pelo texto.

### Tichr Wor: todas as equipes ao mesmo tempo

Desde a v0.36.0 não há turno: em cada rodada, **todas as equipes** jogam a mesma palavra no
mesmo cronômetro de 1 minuto, como no Qlick. Turma grande não espera mais o rodízio.

- **Tudo acontece no fim da rodada (v0.39.0):** a equipe que terminou aparece como "jogou", e os
  ataques, a Catapulta e o Recuperar HP entram todos juntos quando a rodada fecha. Um castelo
  que cai nessa rodada ainda dá o golpe dele. A rodada fecha quando todos jogaram, quando só
  falta quem já está marcado como ocioso, ou quando o tempo acaba.
- **Arriscar uma vez por equipe:** quando alguém da equipe arrisca a palavra, o botão trava para
  os colegas ("Arriscar já foi usado nesta rodada"). Acertar não encerra a palavra na hora: a
  recompensa entra no fim da rodada e a palavra muda depois dela.
- **Letras às cegas:** as letras e as dicas só aparecem quando a rodada acaba. Cada aluno vê as
  letras que a própria equipe já jogou, sem saber se acertaram; as rivais não veem nada.
- **Fim da rodada:** um painel mostra o resultado de cada equipe (quem acertou, quem atacou quem,
  quem comprou dica, quem arriscou e o que aconteceu, quem caiu).
- **Bônus pessoal:** quem acerta a palavra ao arriscar ganha **+1000** e cada letra certa vale
  **+300**, só para quem acertou e sem o corte da equipe não campeã. O celular mostra o bônus no
  fim da batalha.

### Tichr Wor: mapa de reinos em pixel art (spec 035)

O telão e o celular mostram um **mapa de reinos**, um por equipe, com o **castelo no centro**,
desenhado em código (Phaser 3, carregado só nas telas do Wor) com a paleta comum de `pixel/`.

- **Mapa determinístico:** o gerador (`wor/mapa/gerar-mapa.ts`) usa o id da partida como
  semente, então telão e celulares desenham o mesmo mapa sem guardar nada. Quem é dono de qual
  reino vem do campo `reinos` da partida (troca na Usurpação).
- **Castelo por estado:** inteiro, rachado (até 600 HP), em ruínas (até 300) e Horda (pedra
  escura, bandeira negra, criaturas em volta), com número da equipe e barra de HP.
- **Animação do fim da rodada:** a fila sai do `resumoRodada` (`wor/mapa/fila-eventos.ts`),
  na ordem da resolução: ataques na ordem de chegada (tropas marchando, crítico com tremida),
  Catapulta em arco, cura, dano do arriscar errado, queda virando Horda e a **Horda tomando o
  reino do líder**. Uma legenda retrô narra cada evento; os eventos grandes viram card. A próxima
  rodada espera a animação (o servidor marca o início no futuro) e o telão mostra
  "PRÓXIMA RODADA EM n"; no celular, os botões travam com cadeado. O placar do HUD acompanha a
  animação. Quem abre a tela no meio vê o estado final, a pausa congela a animação e
  `prefers-reduced-motion` tira marcha e tremida.
- **Celular:** o mapa fica no topo, com o próprio reino piscando e o selo "VOCÊ"; tocar num
  castelo escolhe o alvo do ataque (destacado no voto).
- **Modo simples:** um botão nas duas telas volta à tela antiga (preferência do aparelho).

### Tichr Wor: narração ao vivo (Action Cards)

Os eventos grandes da batalha são narrados **ao mesmo tempo em todas as telas**, no celular de
cada aluno e no telão:

- **Os gatilhos:** Risco Heroico certo (cura ou Catapulta), Usurpação (a Horda roubou o castelo
  do líder), **Queda** (um castelo caiu e virou Horda) e a moderação do chat.
- **A interrupção:** o card ocupa o centro da tela por **3 segundos**, com os inputs
  **travados** — e o **cronômetro não corre** nesse intervalo.
- **Feed sem interrupção:** ataques, compra de dica e erro ao arriscar acontecem muitas vezes por
  rodada com as equipes em paralelo, então aparecem num **feed** (lateral no telão, aviso curto no
  celular) que não trava ninguém.
- **Recuperar HP ou Catapulta:** quem arrisca a palavra escolhe, junto do palpite, a recompensa
  da equipe se acertar — **curar 400 de HP** do próprio castelo ou disparar a **Catapulta**, 300 de
  dano num castelo rival de pé (que pode cair e virar Horda). A Horda continua usurpando.
- **Chat privado da equipe:** cada equipe conversa num chat que só os membros leem — nem as
  rivais, nem o professor. Linguagem imprópria é **barrada pelo servidor**: a mensagem não chega
  à equipe, o aluno perde **1000 de XP** no ranking, o castelo perde **100 de HP**, e o telão e a
  equipe recebem o alerta com o nome de quem escreveu. (Exige o deploy das `firestore.rules`.)
- **XP na mesma régua dos outros jogos:** no fim da batalha, os pontos de combate viram XP do
  ranking na proporção de **1 para 1** (antes era 1 para 10 e o Wor rendia muito menos que o Qlick
  e o Isolateus). A equipe campeã leva o valor cheio; as demais, metade.
- **Partida valendo mais:** no lobby, enquanto os alunos entram, o professor escolhe quanto vale
  a partida, de **1x a 10x**. Todos os pontos das equipes (e o XP) são multiplicados; o dano nos
  castelos não muda. O celular dos alunos mostra o valor no lobby e no placar da equipe, e o
  telão mostra o selo "Valendo Nx" durante a batalha.

### Tichr Isolateus: dedução social sobre a sua matéria (Plano PhD)

A turma vira uma **vila isolada** no extremo norte, invadida por uma ameaça que se esconde
entre os próprios alunos. A vila é um **mapa de 6 setores** ligados por estradas: cada
habitante ocupa um, caminha um por noite e **só enxerga quem está com ele**. O infiltrado
precisa estar no lugar para agir — e é a turma **acertando a questão da sua aula** que
repele as abduções e reergue os setores destruídos. Errar derruba a **Barra de Esperança**.
O jogo é o embrulho; o conteúdo cobrado é o seu.

- **Pontua quem acerta:** Aldeões e Ameaças pontuam do mesmo jeito, só pela resposta certa
  (acerto + rapidez). Vencer a partida ou a vila errar não dá pontos (Tabela de Recompensas
  atualizada).

- **O Voto de Silêncio:** ninguém joga com o nome real, e ninguém escolhe o próprio. Ao
  começar a investigação, cada habitante recebe um **codinome de cidade** (Reykjavík,
  Bucareste, Nairóbi…). O lobby é **cego** de propósito: o telão mostra quantos entraram,
  nunca os nomes — a lista enchendo entregaria quem é jogador de verdade assim que os
  habitantes virtuais chegassem. O professor ainda **remove** quem entrou por engano.
- **Onde você está importa:** o alienígena **sabota apenas o setor onde está** e escolhe a
  vítima **entre quem divide o setor com ele**. À distância, resta arriscar uma **abdução às
  cegas** — apostar num setor sem saber quem está lá. A conta é fina: a sabotagem entrega
  onde ele passou a noite; a abdução não entrega nada, porque ninguém distingue o golpe de
  perto do tiro de longe.
- **A Reconstrução:** setor destruído não se conserta sozinho. Alguém precisa **marchar até
  a ruína** e organizar o reparo — e é isso que abre a questão para a turma. Acertando, o
  setor volta de pé e a Esperança sobe. A mobilização é anônima: assinar denunciaria quem é
  jogador de verdade.
- **A Névoa de Guerra:** em turmas pequenas, habitantes virtuais preenchem a vila para o
  infiltrado ter onde se esconder. Os alunos **não conseguem distingui-los dos reais** — nem
  inspecionando o app: o documento que o cliente escuta em tempo real é cego de propósito
  (sem o papel de ninguém, sem marca de NPC, sem a alternativa correta, e **sem placar ao
  vivo** — um ranking parcial denunciaria quem é real). O papel de cada aluno chega por uma
  rota autenticada, recortada por pessoa.
- **Sinais de Rádio:** quem foi abduzido não sai do jogo: segue respondendo (e pontuando) numa
  **tela hackeada**, de onde manda Sinais anônimos para tentar salvar a vila. (O antigo chat de
  rumores saiu: as falas automáticas saíam sempre em nome de habitantes virtuais e entregavam quem
  era real.)
- **A noite é o tempo de movimentação (spec 036):** o professor escolhe no lobby quanto a noite
  dura (`<app-tempo-movimentacao>`, chips de **10 a 60s**, padrão 20s). Durante ela, todos andam
  pela vila: o boneco vai até a porta (toque no chão ou **WASD/setas**), aparece o botão
  **"ENTRAR EM {SETOR}"** acima dela e tocar nele (ou **W**) troca de setor na hora, com a cortina e
  a entrada pela porta de chegada. Dá para atravessar quantas vezes quiser; vale onde você estiver
  quando o tempo acabar. Quem está no setor vê você sair pela porta, e quem está no vizinho vê você
  chegar. Os habitantes virtuais também atravessam. Quem organiza reparo ou resgate, e a Ameaça
  depois de agir, fica no setor até o amanhecer (o motivo aparece na porta). A dica *"WASD ou
  setas para andar"* aparece na primeira noite em telas com teclado; `Esc` tira o foco do chat.
- **Abdução com um toque:** à noite, a Ameaça toca no boneco de quem está no mesmo setor e a
  abdução fica marcada na hora (contorno verde e *"Abdução marcada"* só no celular dela); fugir
  depois não salva a vítima. Para os outros, tocar num boneco é só andar até ali.
- **O voto da Ameaça não defende a vila, e o acerto dela vale um poder:** o infiltrado responde
  como todos, mas o voto dele não conta na defesa. Se acertar, ganha um **Poder Alienígena**,
  escolhido em cards que explicam o que cada um faz:
  **Controle Mental** (na noite seguinte, age a partir do setor de outro habitante, que não fica
  sabendo — preso, ele conta como inocente), **Contágio** (um colega sorteado vira Ameaça também,
  e a Esperança cai em silêncio; só a Ameaça original contagia, e só a cada **2 acertos** dela: o
  card mostra *"Contágio: 1 de 2 acertos"* enquanto recarrega) e **Delírio Coletivo** (a vila
  inteira troca de nome entre si). Com mais de uma Ameaça, a vila só vence prendendo todas.
- **A fuga da Quarentena:** com mais de uma Ameaça, a que está presa vê na tela hackeada, de
  noite, o botão **"Forçar invasão"** (o Aldeão preso não vê). A vila só fica sabendo que *"algo
  tenta romper a Quarentena"*, sem nome, e a questão do dia abre mesmo sem outra disputa. Se a
  Ameaça presa acertar e a maioria dos aldeões na vila errar, ela foge e volta livre a um setor
  sorteado, com um card que diz quem fugiu; senão, *"A Quarentena resistiu"*. Uma tentativa por
  noite.
- **Chat da vila (spec 036):** um canal só, a partida inteira, em todas as fases
  (`<app-isolateus-chat>`, `ui/`, dumb): sobreposição no jogo em pixel art (botão CHAT com
  contador de não lidas), painel no modo simples e coluna só de leitura no telão. Assina com o
  codinome; abduzidos e presos só leem.
- **Linguagem imprópria no Isolateus:** palavrão no chat da vila ou no Sinal de Rádio não
  é publicado: o campo avisa *"Mensagem bloqueada por linguagem imprópria. Você perdeu 1000 XP."*
  e mantém o texto para o aluno editar. Ninguém mais fica sabendo (o Sinal é anônimo).
- **A Ameaça não repete:** numa mesma turma, quem já foi o infiltrado só volta a ser depois que
  todos os presentes tiverem sido.
- **A Quarentena:** votação no suspeito (desde a 036, sem debate: a conversa fica no chat da vila), convocada de
  dentro do **Setor de Comunicação** — e **só de lá**, nem o telão do professor abre exceção:
  derrubar o rádio cala a vila até ela reconstruí-lo. Quem está fora vê escrito o motivo, em vez
  de um botão que não funciona.
  Cabe uma por noite (a vila não emenda acusações até prender todo mundo).
  Prendeu a ameaça, a vila vence; prendeu um inocente, a Esperança despenca — e a identidade
  do preso **continua em segredo**.
- **Discrição (o popup do personagem):** o papel não aparece na tela de ninguém. Quem quiser
  saber se é Aldeão ou Ameaça **toca no próprio personagem** — no nome, no avatar do setor ou no
  "Você está aqui" do mapa — e um popup com fundo desfocado mostra o papel (azul para o aldeão,
  azul → verde tóxico para a Ameaça) e as ações. O popup é igual para os dois papéis, e o ponto
  de novidade acende para todos a cada noite e a cada dia, para não apontar ninguém. Um **olho**
  abaixo do nome esconde o codinome de quem espia a tela.
- **Quem convoca, responde:** o codinome de quem convoca a Quarentena aparece para toda a vila
  e no Diário; quem prender um inocente fica a rodada seguinte sem convocar. Na votação, **só os
  jogadores reais** contam (empate vira sorteio).
- **O brilho misterioso:** a cada 3 noites, alguns setores irradiam um brilho sem explicação —
  e o mapa público conta quantas noites faltam. (Dica: é onde a Ameaça estava, se ela não tentou
  atacar naquela noite.)
- **O Resgate:** do Setor de Saúde, com pelo menos 2 habitantes nela, a vila organiza a volta de
  quem foi abduzido ou preso. Se a maioria dos aldeões acertar a questão, a turma vota quem volta
  e a Esperança sobe 10.
- **Delírio do professor:** se a turma estiver combinando por fora, o telão embaralha os
  codinomes de todos na hora, com o mesmo aviso anônimo do poder da Ameaça.
- **O Diário da Vila** guarda tudo o que aconteceu na partida. Cada novidade aparece na tela
  e depois fica ali, para a turma reler enquanto discute. O que ele **não** registra é o
  deslocamento: a lista de quem foi para onde entregaria o mapa inteiro.
- **A noite tem duas decisões, e a Ameaça faz as duas:** todo habitante escolhe **onde passa a
  noite** (andar um setor ou ficar) dentro de **60 segundos**; o infiltrado, além disso, escolhe
  **o que faz** — e uma coisa não consome a outra, em qualquer ordem. Quando a vila inteira já
  decidiu, o relógio **salta**: cai na hora se a Ameaça já jogou, ou encurta para poucos segundos
  se ela ainda não — para todos ao mesmo tempo, sem que a tela diga quem falta (dizer entregaria o
  alienígena por eliminação).
- **O ciclo dia/noite corre sozinho:** o professor não precisa mais avançar a noite — o sol
  se põe, o tema escurece e a lua sobe, com uma janela para a vila decidir se convoca a
  Quarentena, cronometrada **no telão e nos celulares**. E o avanço não depende de uma tela só:
  qualquer aparelho da partida cobra o prazo vencido, então a investigação não para se a aba do
  professor dormir ou a rede dele oscilar. E o professor **pula o tempo restante de qualquer
  etapa** pelo telão — noite, questão ou votação —, com o jogo seguindo como se o relógio
  tivesse zerado. Depois de prender um inocente, a noite também cai sozinha (antes o cronômetro
  travava em 15s).
- **Encerrar quando o sinal bate:** o professor termina a investigação **a qualquer momento**,
  sem esperar as questões acabarem. O veredito sai pelo estado da vila naquele instante — setores
  de pé, habitantes na vila — e o XP já conquistado é creditado normalmente.
- **A revelação no fim:** quando a partida acaba, o ranking final mostra quem jogava cada
  cidade (o nome do aluno aparece acima do codinome) e quem era a Ameaça: selo **Alienígena**
  para a original, com a linha destacada, e **Contagiado** para quem foi convertido. O card do
  resultado nomeia o Alienígena. Vale no telão e no celular; durante a partida nada disso
  aparece.
- **As 10 questões** são escritas pelo professor ou **geradas por IA** a partir da disciplina
  e do tópico (1×/dia, com cota própria — não consome a do Qlick nem a do Wor).

### Transparência das regras e da economia de XP

As regras e a **Tabela de Recompensas** dos três jogos vivem numa **fonte única**
(`core/regras-jogo.data.ts`, espelhando as constantes do backend) e aparecem em três
lugares: nas **landings** dos jogos, no botão **"Regras e Pontuações"** acima da lista de
batalhas/Qlicks do professor, e no **Manual de Guerra** do aluno. No Wor a tabela deixa
explícito que as jogadas rendem **pontos de combate**, e que os pontos só viram XP **ao fim
da partida** (campeã com o valor cheio, demais com metade).

Recursos transversais: **modal global de erro** (toda falha de rede vira um aviso
claro — exceto a cota e a **trava de @username**, tratadas *inline*), **estados de carregamento**
consistentes, **tema claro/escuro** nativo, **cores por turma**, o **indicador de cota** no menu
lateral, o **card de upsell** ao atingir o limite do plano, o selo **Beta** no header
(aviso de que recursos experimentais podem conter bugs e perder dados) e o **rodapé global**
(autoria, GitHub e âncora para as Novidades). O menu lateral inclui **"Plano de Aula"**
(com cadeado + upsell para o Estagiário).

### Foto de perfil, mídia e trava de identificador

- **Avatar:** ao trocar a foto, o Angular abre um **modal de recorte 1:1**
  (`ngx-image-cropper`), **comprime** silenciosamente para ~50KB / 250px
  (`browser-image-compression`) e envia o micro-arquivo por **multipart ao backend**
  (`POST /profile/avatar`). O upload é **server-side**: o cliente não mantém sessão do
  Firebase Auth, então o Storage nega escrita anônima — quem grava é o backend, via Admin
  SDK, que devolve o perfil já com o `avatarUrl` novo. O `<app-avatar>` mostra a foto ou um
  **placeholder** com as iniciais. As regras do Storage/Firestore (`storage.rules`,
  `firestore.rules`) negam escrita ao cliente e têm **deploy manual** (`firebase deploy`).
- **Trava de @username:** o handle só troca a cada **60 dias**; dentro do período o campo fica
  **desabilitado** com a microcópia "Você poderá alterar… em X dias" (o backend responde
  `409 USERNAME_COOLDOWN`).

### Cadastro, onboarding e tutoriais

- **Cadastro com plano e aceite legal:** a tela `/cadastro` é um **formulário reativo** com
  **Nome, E-mail e Senha**, botão **"← Voltar ao site"** e o **card do plano** escolhido na
  landing (via `?plano=`), trocável por **modal**. O **cupom** aparece só nos planos pagos; o
  **aceite dos Termos de Uso e da Política de Privacidade** (dois checkboxes que abrem os
  documentos em **modais**) é obrigatório — o botão **"Criar Conta"** só libera com o form
  válido e ambos marcados. Ao criar (`POST /auth/signup` com nome + aceites, plano Estagiário)
  o usuário já é autenticado; em seguida aplica o **cupom** ou faz o **upgrade** do plano
  escolhido e cai em **`/verificar-email`**.
- **Confirmação de e-mail:** a conta nasce **sem e-mail confirmado** e o painel fica travado
  até o clique no link (o backend responde `403 EMAIL_NAO_VERIFICADO` e o interceptor traz de
  volta para a tela de espera). A tela consulta o estado sozinha a cada 5s e tem botão de
  **reenviar**; ao confirmar, **renova a sessão e segue direto** — sem pedir novo login,
  porque o token novo já nasce verificado.
- **Soft-block de perfil:** enquanto faltar **nome, @username ou foto**, o painel exibe o
  `<app-onboarding-card>` em destaque ("Falta pouco!") com um checklist e o atalho para
  concluir o perfil.
- **Tutoriais de primeiro acesso:** na primeira visita a `/dashboard`, `/agenda`, `/turmas`
  ou `/jogos`, o `DashboardLayout` escurece o fundo e mostra o `<app-tutorial-overlay>` com
  uma dica rápida e o "primeiro passo" (marca como visto no `localStorage`; respeita
  `prefers-reduced-motion`).

### Conta e segurança (Configurações → Segurança)

- **E-mail de acesso:** mostra o e-mail atual com selo **Confirmado**. Ao alterar, um modal
  pede o **novo e-mail + a senha atual** (reautenticação, mesma UX do card de excluir conta).
  A troca é em **duas etapas**: o link vai para a caixa **nova** e o e-mail atual **continua
  valendo até o clique**. O card avisa que será preciso **entrar de novo depois de confirmar**
  — o Firebase revoga a sessão ao completar a troca, e sem o aviso o logout pareceria um bug.
- **Senha:** "Alterar" dispara o mesmo link de redefinição da tela pública para o e-mail da
  conta, em vez de um formulário de troca autenticada.
- **Esqueci minha senha** (`/recuperar-senha`, pública): um campo, e a mensagem de sucesso é
  **genérica de propósito** — *"Se o e-mail estiver cadastrado, as instruções foram enviadas"*.
  Confirmar se a conta existe transformaria a tela num oráculo de quem usa o Tichr.
- **Sessão que não expira no meio da aula:** o ID token dura ~1h; o interceptor **renova**
  sozinho no primeiro 401 e refaz a requisição, em vez de jogar o professor no `/login`. O
  refresh vive num **cookie `HttpOnly`** — fora do alcance do JavaScript.
- Nada disso afeta o **aluno**: ele entra por PIN, não tem e-mail e sua sessão não se renova.

### Painel Administrativo (backoffice — só admins)

- Atalho **"Painel Admin"** nas Configurações, exibido só quando o perfil é admin (o
  `adminGuard` confirma pelo `GET /admin/ping`). Rotas isoladas `/admin`, `/admin/usuarios`,
  `/admin/cupons`, `/admin/feedbacks` e `/admin/prompts`.
- **Dashboard** com métricas (total, ativos, distribuição por plano); **CRM** com busca de
  professores e uso (turmas/alunos/Qlicks) e um modal de ações (redefinir senha, limpar dados,
  desativar/excluir, override de plano, conceder/revogar admin); **Cupons** (CRUD);
  **Feedbacks** (caixa de entrada dos relatos dos professores — ver [Feedback e
  suporte](#feedback-e-suporte)).
- **Governança de IA** (`/admin/prompts`): edita o *prompt* que instrui a IA de cada jogo
  (salvo no banco, sem novo deploy — dá para restaurar o padrão) e ajusta o **limite global de
  gerações por dia**. Some daí a manutenção do conteúdo gerado sem tocar no código.
- **Resgate de cupom** em "Meu Plano": o professor digita o código e ganha desconto/meses
  grátis (`POST /checkout/cupom`).

### Vitrine técnica (`/tecnologia`, pública)

- Página de **portfólio de engenharia** no rodapé público, ao lado de "O que há de novo?".
  É a única página cujo público não é professor: existe para um recrutador ou Tech Lead
  entender a arquitetura sem clonar o repositório.
- **Sai do design system de propósito** (precedente: a landing) — escura sempre, sem reagir
  ao `data-theme`, com tokens `--vt-*` escopados no `:host` da página, que **herdam** para os
  blocos filhos. Nada migra para o `styles.scss`.
- **Sem biblioteca de diagrama:** SVG inline escrito à mão. Embarcar centenas de kB para
  desenhar cinco caixas numa página cujo argumento é engenharia seria a contradição perfeita.
- As três cores são uma **legenda**, não decoração: verde = leitura direta, azul = escrita
  pelo juiz, laranja = selado. Valem igual em todos os diagramas.
- Conteúdo em **nomes de módulo, fluxos e decisões** — sem contagens (endpoints, linhas,
  cobertura) que ficariam erradas no primeiro commit seguinte.
- Limitação conhecida: o `<title>` da aba é o global do app. *Link preview* decente exigiria
  SSR ou pré-render, que é outra spec.

### Feedback e suporte

- **Botão "Enviar feedback"** no menu, disponível de qualquer tela do painel (acima de "Sair
  da conta"). Abre um modal com **categoria** (Relato de Bug, Sugestão de Melhoria, Dúvida
  Técnica, Elogio) e a mensagem; o botão só habilita com os dois preenchidos.
- **Contexto invisível:** o professor não precisa dizer onde estava nem qual aparelho usa — a
  **rota** e o **navegador** vão junto, lidos no clique de enviar. A identidade **não** é
  anexada pelo cliente: o backend a resolve pelo token (dado do cliente é spoofável).
- Não é um FAB: `nav-links.ts` é a fonte única do menu e todo item de lá é uma **rota** —
  feedback é modal. O botão mora no `mobile-menu`, que já é o dono do estado do drawer.
- **Triagem** em `/admin/feedbacks` (só admins): lista com **badges** de categoria e status,
  detalhe com o relato completo e os metadados, três botões de status e uma **nota interna**
  (invisível para o professor). A tela tem **botão "Atualizar"** em vez de tempo real —
  a coleção é privada e não é lida pelo cliente (ver o README do backend).

### Feedback de carregamento e performance

- **Skeleton screens:** listas (Minhas Turmas, Meus Qlicks) renderizam **silhuetas com shimmer**
  no lugar de uma tela em branco durante o `GET`.
- **UI-blocking em submits:** ao salvar, o formulário inteiro **esmaece** e ganha um *overlay*
  com spinner (`<app-form-blocker>`), cortando cliques duplos.
- **Paralelismo:** o painel consome um **agregador (BFF `GET /home`)** que devolve perfil +
  turmas num único roundtrip, combinado com as sessões via **`forkJoin`** — fim do efeito cascata.

---

## Como funciona (visão do usuário)

1. O professor entra e **completa o perfil** (nome, disciplinas/competências).
2. Cria uma **turma**: escolhe a modalidade, os dias, a cor e — se for módulo — o total
   de aulas. O Tichr projeta toda a agenda na hora.
3. Acompanha no **Dashboard** qual é a próxima aula e navega para a **Agenda** para ver o
   mês inteiro.
4. Quando surge um imprevisto, lança uma **exceção** (data pontual) ou um **período de
   férias** (intervalo, global ou de uma turma específica). A agenda **se reorganiza
   automaticamente** e, nos módulos, a data de término é recalculada.
5. Ao **criar turmas além do limite do plano**, o backend responde `403 LIMIT_REACHED` e a
   tela troca o formulário pelo **card de upsell** — comprar vaga avulsa ou subir de nível
   — e **retenta o cadastro** automaticamente. O consumo aparece no **indicador de cota**.
6. Na turma, cadastra a **lista de chamada** (nomes em lote). Cada aluno é uma **carta**;
   clicar abre o **modal do aluno** — PIN do aluno, editar nome, excluir e pontuar com os
   **rótulos que ele mesmo escolheu** (ex.: "Moggar" / "Punir"). A pontuação e o ranking
   podem ser **ligados ou desligados** por turma. Uma **barra de progresso** acompanha as
   aulas concluídas (e vira a base coletiva quando há pontuação).
7. Na aba **Equipes** (plano Mestre), monta as equipes **arrastando** os alunos ou pelo
   botão **Distribuir**, e atribui **cargos** aos membros no modo de atribuição animado.
   Para dinâmicas rápidas, ainda pode usar a **roleta** de sorteio de squads.
8. Ao tentar um recurso de um plano superior (equipes = Mestre; gamificação = PhD), é levado
   ao **painel de planos** (`/planos`) para **fazer upgrade** — a troca reflete na hora (mock).
9. No **Plano PhD**, o professor define seu **@username** e o **PIN da turma**; os alunos
   entram no **portal** por essa jornada (`@username → turma → PIN turma → nome → PIN aluno`)
   para acompanhar a agenda, o próprio nível (com o nome de pontuação da turma), a **evolução
   da turma** e o **ranking**.

---

## Arquitetura & stack

> A versão navegável desta seção é a **[Vitrine técnica](#vitrine-técnica-tecnologia-pública)**
> (`/tecnologia`), com os diagramas do fluxo de dados.

- **Angular 20** *standalone* + **Signals** (estado reativo, sem NgRx). Componentes
  *OnPush*. **Angular CDK** (`@angular/cdk/drag-drop`) sustenta o quadro de equipes.
- **Gating por plano:** um mapa único (`core/recursos.ts` + `planoAtendeMinimo`) liga cada
  recurso ao plano mínimo; um `planoGuard` redireciona rotas premium para `/planos` e a aba
  Equipes mostra `app-recurso-bloqueado` *inline* quando o plano não alcança.
- **Smart vs. Dumb:** as *Pages* detêm estado e chamam os serviços; os componentes de UI
  (`app-card`, `app-icon`, `app-modal`, `app-spinner`, `app-turma-form`, …) só recebem
  `@Input` e emitem `@Output`.
- **Design system (identidade da spec 039):** texto em **Inter**, títulos de destaque em
  **Unbounded** 600/800 (`--font-display`, auto-hospedada em `public/fonts`). Paleta-base
  **Projeção** `#0b1430`, **Luz do dia** `#f4f7ff`, **Tinta** `#131a3a`, **Azul Tichr**
  `#2563eb`, **Placar** `#ffb020` (XP/conquistas/CTA) e **Sinal** `#39ff88` (Isolateus), com os
  tokens semânticos (`--bg`, `--surface`, `--primary`…) por tema via **CSS Variables**, contraste
  AA conferido. **A regra flat foi revogada:** gradiente, glow e sombras suaves são permitidos
  (`--shadow-sm/md/lg`, `--glow-primary`, `--grad-primary`). Classes globais `.tichr-input`,
  `.btn-primary`, `.btn-outline` e `.btn-placar` no `styles.scss`; `.previa-parada` e a regra
  de reduced-motion das prévias também são globais.
- **Backend como fonte, Firebase só-leitura no Qlick:** o app fala com a **API do backend**,
  que é o dono das credenciais e o **intermediário do login** — toda **escrita** passa por
  ela. A **única** exceção é o **Tichr Qlick**, que reintroduz o **Firebase JS SDK apenas
  para leitura em tempo real**: o `RealtimeService` (`initializeApp` + `getFirestore`)
  escuta o documento da partida via `onSnapshot`, enquanto os comandos continuam indo por
  REST (CQRS). A `apiKey` web fica no `environment` — é **pública por design** e as
  `firestore.rules` liberam só a leitura de `qlick_partidas`. O `AuthService` guarda o token
  no `localStorage`; um `HttpInterceptor` injeta o `Bearer` e trata `401` (→ `/login`); um
  segundo interceptor abre o **modal global de erro** para as demais falhas. Um *route
  guard* protege as telas do painel.
- **Dois mundos de sessão:** professor (`AuthService`) e aluno (`StudentAuthService`)
  têm **tokens separados** no `localStorage`. O interceptor de auth escolhe qual `Bearer`
  enviar e roteia o `401` para o login certo (`/login` ou `/t/:turmaId`); um `studentGuard`
  protege as rotas `/aluno/*`. O portal do aluno usa o `StudentLayout` (moldura própria).
- **Ambientes:** `src/environments/environment.ts` (produção → API na Vercel) e
  `environment.development.ts` (dev → `http://localhost:3000`), trocados por
  `fileReplacements` no build.

```
src/app/
  core/        # serviços (api, auth, student-auth, profile, quota, tema, realtime → Firestore onSnapshot), guards (auth, plano), interceptors, models, dados de planos/recursos, status-sessao (status dinâmico)
  ui/          # componentes burros (card, icon, modal, spinner, quota-tracker, upsell-card, chips-input, xp-bar, aluno-card, equipe-coluna, equipe-form, recurso-bloqueado, beta-badge…)
  pages/       # telas smart do painel (turma-detalhe, planos, jogos/qlick…) + portal do aluno (student-entrar, -login, -dashboard, -agenda, -ranking, -qlick…)
  layout/      # molduras: dashboard-layout (painel) e student-layout (portal do aluno)
```

O design de UI também reúne peças reutilizáveis dessas features: `app-quota-tracker`
(consumo de cota), `app-upsell-card`, `app-recurso-bloqueado` (bloqueio de plano),
`app-chips-input` (entradas em *chips* via Enter), `app-xp-bar` (nível + progresso
animado), `app-aluno-card` (card arrastável com cargos), `app-equipe-coluna`,
`app-equipe-form` e `app-beta-badge`.

---

## Marca

Azul da marca: **`#2563eb`**, fixo. Ele **não** acompanha o `--primary` (que muda de tom no
tema escuro) — é a constante que torna a marca reconhecível.

Dois componentes são a **fonte única**; nenhuma tela desenha a marca por conta própria:

```html
<app-logo />                             <!-- lockup (símbolo + "Tichr"), 32px -->
<app-logo [size]="30" />                 <!-- header -->
<app-logo variant="mark" />              <!-- só o símbolo -->

<app-game-logo game="qlick" [size]="56" />   <!-- qlick | wor | isolateus -->
```

O padrão é o **lockup**, não o símbolo sozinho: é a repetição do par símbolo+nome que ensina
o usuário a reconhecer o símbolo isolado depois. A palavra "Tichr" é texto e acompanha o
`currentColor` do contexto — clareia sobre superfície escura e escurece sobre clara sozinha.

### Variante única: o tile é autossuficiente

O símbolo é um tile com **campo em gradiente** (`#2563eb → #153885`) e glifo branco com folga
da borda. A silhueta é do próprio tile, então a marca recorta em qualquer superfície — clara
ou escura — com **uma variante só**. É o mesmo princípio dos logos dos jogos, e por isso não
há mais o par claro/escuro nem os tokens `--logo-field` / `--logo-glyph` que a marca antiga
(glifo "T" sangrando até a borda) exigia.

### Logos dos jogos: mesma lógica

| Jogo | Campo |
| --- | --- |
| Qlick | `#2563eb` (azul da marca) |
| Wor | `#b45309` |
| Isolateus | `#84cc16` |

Aqui o campo é colorido e sólido e o glifo **não** encosta na borda: a silhueta se sustenta
em qualquer fundo. O contorno branco é só uma keyline — recorta o tile no escuro e some no
claro, sem prejuízo. Uma variante resolve os dois temas.

⚠️ Os retângulos de contorno dependem de `fill="none"`. Sem isso o SVG cai para preto e o
traço cobre o campo inteiro. No componente o `fill="none"` está explícito em cada forma só de
traço, além de na raiz.

### Ícones (favicon, PWA, iOS)

`favicon.svg`, `favicon.ico` (16/32/48) e `brand/icon-*.png` usam a marca com o tile
arredondado, direto do símbolo — o glifo já tem folga da borda, então não precisa de ajuste
óptico. O campo em gradiente dispensa o par claro/escuro em qualquer aba.

O `icon-maskable-512` e o `apple-touch-icon` são **full-bleed e sem cantos arredondados de
propósito**: o sistema operacional aplica a própria máscara, e arredondar aqui daria canto
duplo. No *maskable* o glifo ainda encolhe (~76%) para caber na **zona segura** do recorte do
SO. O card **Open Graph** (`brand/og-image.png`, 1200×630) é o que aparece quando alguém
compartilha o link — o `og:image` precisa de URL absoluta, senão WhatsApp e X não renderizam.

Os binários (`.ico`, `.png`) são gerados a partir do próprio símbolo; para regerá-los depois
de mudar a marca, renderize o SVG de `brand/tichr-mark.svg` nos tamanhos acima.

### Regras de uso

- **Respiro** de no mínimo 30% do lado do símbolo em volta (o componente já reserva no `gap`).
- **Tamanho mínimo** do lockup: símbolo a 20px. Abaixo disso, use `variant="mark"`.
- Não recolorir, girar, esticar nem aplicar sombra. Não trocar o azul pelo `--primary`.
- **Logo ≠ ícone.** Use a logo do jogo só onde ele aparece *como produto* (vitrine de Jogos,
  hero da mini-landing, cards da landing). Em uso funcional inline — chips, botões, rótulos de
  equipe — continue com o `<app-icon>`. Logo repetido em toda posição vira ruído e perde força.

---

## Rodando

```bash
npm install
npm start                       # dev (localhost:4200) → API em localhost:3000
npm run build                   # produção → API na Vercel
```

> O backend precisa estar no ar (localhost:3000 em dev) para login e dados. Veja o
> `README` do `tichr-be` para a estrutura de dados, endpoints e as regras do motor de
> agendamento.
