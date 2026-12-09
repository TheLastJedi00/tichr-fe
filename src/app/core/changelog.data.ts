export type CategoriaMudanca = 'Nova feature' | 'Melhoria' | 'Correção';

export interface ItemMudanca {
  categoria: CategoriaMudanca;
  texto: string;
}

export interface VersaoChangelog {
  versao: string;
  data: string; // 'YYYY-MM-DD'
  titulo: string;
  itens: ItemMudanca[];
}

/**
 * Histórico de novidades — espelha o README e é atualizado no fechamento de
 * cada release (junto do README, conforme a strategy).
 */
export const CHANGELOG: VersaoChangelog[] = [
  {
    versao: 'v0.46.0',
    data: '2026-12-08',
    titulo: 'Nova página inicial e visual renovado',
    itens: [
      { categoria: 'Nova feature', texto: 'Página inicial nova, focada nos jogos: o telão mostra uma prévia animada do Tichr Qlick, do Tichr Wor e do Tichr Isolateus, e cada jogo tem a sua seção contando o que acontece no telão e no celular do aluno.' },
      { categoria: 'Nova feature', texto: 'As prévias têm botão de pausar e ficam paradas para quem desativou as animações no sistema.' },
      { categoria: 'Melhoria', texto: 'Visual renovado em todo o app: novas cores nos temas claro e escuro, títulos com fonte nova e botões com mais profundidade.' },
      { categoria: 'Melhoria', texto: 'Novo link "Sou aluno" no topo da página inicial, direto para a entrada do portal.' },
      { categoria: 'Correção', texto: 'O plano PhD agora lista o Tichr Isolateus entre os jogos incluídos.' },
    ],
  },
  {
    versao: 'v0.45.1',
    data: '2026-11-25',
    titulo: 'Trabalhos valendo mais pontos',
    itens: [
      { categoria: 'Correção', texto: 'Um trabalho agora pode valer até 99.999 pontos no ranking (antes o limite era 1.000).' },
    ],
  },
  {
    versao: 'v0.45.0',
    data: '2026-11-25',
    titulo: 'Envio de trabalhos',
    itens: [
      { categoria: 'Nova feature', texto: 'Detalhe da turma: nova aba Trabalhos. Crie um trabalho com título, descrição, prazo com data e hora limite e quanto ele vale em pontos.' },
      { categoria: 'Nova feature', texto: 'Portal do aluno: novo atalho Trabalhos. O aluno escreve ou cola o texto do trabalho (até 10.000 caracteres) e anexa até 5 arquivos HTML, CSS, PDF ou Word, de até 4 MB cada.' },
      { categoria: 'Nova feature', texto: 'O aluno pode alterar a entrega até o prazo acabar ou o professor avaliar. Só ele e o professor veem a entrega.' },
      { categoria: 'Nova feature', texto: 'O professor vê quem entregou e quem falta, lê o texto, baixa os arquivos e dá uma nota de 0 a 10 com comentário. A nota vira pontos no ranking: nota 8 num trabalho de 100 pontos vale 80.' },
      { categoria: 'Melhoria', texto: 'A aba Trabalhos mostra quantas entregas esperam nota, e o painel do aluno mostra quantos trabalhos faltam entregar.' },
    ],
  },
  {
    versao: 'v0.44.0',
    data: '2026-11-24',
    titulo: 'Perguntas ao professor',
    itens: [
      { categoria: 'Nova feature', texto: 'Portal do aluno: o novo atalho "Perguntar ao professor" abre uma conversa privada com o professor. Só o aluno e o professor veem a pergunta.' },
      { categoria: 'Nova feature', texto: 'O aluno pode anexar um arquivo HTML, CSS, PDF ou Word (até 4 MB) à pergunta ou à resposta. Imagens não são aceitas.' },
      { categoria: 'Nova feature', texto: 'Detalhe da turma: nova aba Perguntas, com o número das que esperam resposta. O professor responde, baixa os arquivos e encerra ou reabre cada pergunta.' },
      { categoria: 'Nova feature', texto: 'O professor abre e fecha as perguntas da turma, como nas denúncias. Fechadas, o aluno só lê as respostas. Toda turma começa com as perguntas fechadas.' },
      { categoria: 'Melhoria', texto: 'O aluno marca "Minha dúvida foi resolvida" para encerrar a pergunta.' },
    ],
  },
  {
    versao: 'v0.43.0',
    data: '2026-11-23',
    titulo: 'Isolateus: noite com movimentação livre e chat da vila',
    itens: [
      { categoria: 'Nova feature', texto: 'Tichr Isolateus: a noite virou o tempo de movimentação. O professor escolhe no lobby quanto ela dura (de 10 a 60 segundos; 20 por padrão), e vale o setor onde cada um estiver quando o tempo acabar.' },
      { categoria: 'Nova feature', texto: 'Ande até uma porta e toque no botão "Entrar em…" que aparece acima dela para trocar de setor na hora, quantas vezes quiser. Quem está no setor vê você sair e chegar.' },
      { categoria: 'Nova feature', texto: 'No computador, dá para jogar com o teclado: WASD ou setas para andar, W para atravessar a porta e S para ficar no setor.' },
      { categoria: 'Nova feature', texto: 'Chat da vila durante a partida inteira, no celular, no modo simples e no telão. Quem foi abduzido ou preso só lê. Palavrão não é publicado e custa 1000 pontos a quem escreveu.' },
      { categoria: 'Melhoria', texto: 'A Ameaça abduz tocando direto no boneco da vítima, sem abrir menu. Depois de agir, ela fica no setor até o amanhecer.' },
      { categoria: 'Melhoria', texto: 'A Quarentena abre direto na votação: o debate saiu, e a conversa acontece no chat da vila.' },
    ],
  },
  {
    versao: 'v0.42.1',
    data: '2026-11-18',
    titulo: 'Correções no Isolateus e no Wor',
    itens: [
      { categoria: 'Correção', texto: 'Tichr Isolateus: os pontos da partida entravam multiplicados no ranking da turma no fim do jogo. Agora cada aluno recebe exatamente o que fez na partida.' },
      { categoria: 'Melhoria', texto: 'Tichr Isolateus: a noite ficou mais rápida — são 15 segundos para se deslocar, em vez de 60.' },
      { categoria: 'Correção', texto: 'Tichr Wor: quem está na Horda e não sabe a palavra pode tocar em "Não arriscar nesta rodada". Conta como jogada, não gera alerta de ociosidade e a rodada não fica esperando.' },
    ],
  },
  {
    versao: 'v0.42.0',
    data: '2026-11-18',
    titulo: 'Cronômetro de entrada e Wor em pixel art',
    itens: [
      { categoria: 'Nova feature', texto: 'Cronômetro de entrada no lobby do Qlick, do Wor e do Isolateus: escolha 30 segundos a 5 minutos e, quando zerar, a partida começa sozinha com quem entrou.' },
      { categoria: 'Nova feature', texto: 'No painel do aluno, o card do jogo mostra quanto falta para a entrada fechar. Quem não entrou a tempo vê o card apagado com "Tempo encerrado para entrar".' },
      { categoria: 'Nova feature', texto: 'Tichr Wor em pixel art: um mapa de reinos com o castelo de cada equipe no centro, no telão e no celular.' },
      { categoria: 'Nova feature', texto: 'No fim de cada rodada do Wor, o mapa mostra os ataques, a Catapulta, a cura, os castelos caindo e a Horda tomando castelos. A próxima rodada começa depois da animação.' },
      { categoria: 'Melhoria', texto: 'No celular do Wor, toque num castelo do mapa para escolher quem atacar. O botão Modo simples volta à tela anterior.' },
    ],
  },
  {
    versao: 'v0.41.0',
    data: '2026-11-12',
    titulo: 'Isolateus em pixel art',
    itens: [
      { categoria: 'Nova feature', texto: 'Tichr Isolateus virou um jogo em pixel art, em tela cheia: cada setor é uma cena, com os habitantes andando e as portas que levam aos setores vizinhos. À noite as portas se abrem com luz; entre numa para sair do setor.' },
      { categoria: 'Nova feature', texto: 'Toque no chão para andar e veja os colegas do mesmo setor caminhando ao vivo. A abdução e a sabotagem aparecem como uma luz verde sobre o setor, e o setor sabotado troca para a versão destruída.' },
      { categoria: 'Nova feature', texto: 'Reparo, resgate e Quarentena são objetos no centro do setor. Quando não dá para usar, o objeto aparece apagado com um cadeado e, ao tocar, explica o motivo.' },
      { categoria: 'Nova feature', texto: 'A Ameaça agora tem uma barra de energia alien: cada acerto enche a barra e, cheia, libera um superpoder (Controle Mental, Contágio ou Delírio).' },
      { categoria: 'Melhoria', texto: 'A Quarentena passou a ser convocada à noite, de dentro da Comunicação, e o Dia de 15 segundos deixou de existir: o resultado da rodada aparece antes de a noite começar.' },
      { categoria: 'Melhoria', texto: 'A partida dura todas as questões do jogo. A Esperança em zero vira colapso (não encerra), e prender a última Ameaça sorteia um novo infiltrado. O vencedor sai só depois da última questão.' },
      { categoria: 'Melhoria', texto: 'Se o celular for fraco, o botão Modo simples volta à tela em lista.' },
      { categoria: 'Melhoria', texto: 'O telão do professor ganhou o mesmo visual em pixel art: mapa da vila, barra de Esperança, a rodada atual e o aviso de colapso.' },
      { categoria: 'Melhoria', texto: 'O Manual de Guerra explica as regras novas do Isolateus: a rodada, a energia alien, o resgate e o fim da partida.' },
    ],
  },
  {
    versao: 'v0.40.0',
    data: '2026-11-12',
    titulo: 'Denúncias agrupadas e com horário de abertura',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Denúncias: você abre e fecha as denúncias da turma com um botão no detalhe da turma. Abra no começo da aula e feche no fim: com elas fechadas, o aluno não consegue denunciar.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Denúncias: quando vários alunos denunciam a mesma pessoa pelo mesmo motivo, elas aparecem juntas como sugestão de grupo. Ao validar o grupo, você escolhe uma pontuação só, que sai do denunciado e é dividida entre quem denunciou.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Denúncias: a aba agora organiza as pendentes por aluno denunciado e mostra a data e a hora exatas de cada denúncia, com o filtro por aula (janela em que foram feitas).',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Denúncias: o aluno não anexa mais foto. A denúncia fica só com o tópico e o texto.',
      },
    ],
  },
  {
    versao: 'v0.39.0',
    data: '2026-11-04',
    titulo: 'Denúncias, Wor por rodada e ociosidade',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Denúncias: pelo portal, o aluno denuncia um colega escolhendo um tópico que você criou (como "Uso de celular em sala") ou escrevendo o que aconteceu, e pode anexar uma foto. Só você vê quem denunciou.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Denúncias: a nova aba Denúncias da turma mostra as pendentes com um aviso vermelho. Ao validar, você escolhe quantos pontos passam do denunciado para quem denunciou. Crie os tópicos em Configurações → Tópicos de denúncia.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Wor: os ataques, a Catapulta e o Recuperar HP agora acontecem todos juntos no fim da rodada. Um castelo que cai ainda dá o golpe dele, e acertar a palavra não interrompe as outras equipes.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Wor: só uma pessoa por equipe pode arriscar a palavra em cada rodada. Assim, ninguém dispara a Catapulta várias vezes na mesma rodada.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Qlick, Wor e Isolateus: o aluno que fica rodadas sem jogar recebe o alerta "Ociosidade detectada" no celular. No fim, ele aparece em vermelho no ranking e você pode descontar os pontos dele. O limite de rodadas é escolhido no lobby.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Wor: quando só falta jogar quem já está ocioso, a rodada fecha sem esperar o cronômetro.',
      },
    ],
  },
  {
    versao: 'v0.38.0',
    data: '2026-10-28',
    titulo: 'Qlick contra a cola',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Tichr Qlick: no lobby, escolha embaralhar as perguntas, as alternativas ou as duas. Cada aluno recebe as perguntas em outra ordem e vê as alternativas em outra posição, então "é a C" não serve para o colega ao lado.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Qlick: o telão mostra quantos alunos já responderam a pergunta. Com as perguntas embaralhadas, o telão mostra só a rodada e o cronômetro, e cada aluno vê a sua pergunta no celular.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Qlick: se o aluno recarregar a página no meio da pergunta, a resposta que ele já deu continua marcada.',
      },
      {
        categoria: 'Correção',
        texto:
          'Tichr Qlick: o resultado da rodada voltou a aparecer no celular do aluno, com a resposta certa e se ele acertou.',
      },
    ],
  },
  {
    versao: 'v0.37.0',
    data: '2026-10-28',
    titulo: 'Isolateus revelado e medalhas na lista de alunos',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Tichr Isolateus: no fim da partida, o ranking revela quem era o Alienígena e quem foi contagiado, e mostra o nome de quem jogava cada cidade. O resultado final também diz quem era o Alienígena.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Lista de alunos da turma: ao ordenar pela pontuação, cada aluno mostra a colocação, com medalhas para os três primeiros.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Lista de alunos da turma: o card de cada aluno ganha a cor do seu nível. Diamante e Platina brilham, e a Platina tem um reflexo metálico.',
      },
    ],
  },
  {
    versao: 'v0.36.0',
    data: '2026-10-21',
    titulo: 'Wor: todas as equipes ao mesmo tempo',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Tichr Wor sem turno: agora todas as equipes jogam a mesma palavra ao mesmo tempo, no mesmo cronômetro de 1 minuto. A equipe que fecha a rodada primeiro ataca primeiro, e uma equipe que perde o castelo antes de fechar perde o ataque. Turmas grandes não esperam mais a vez.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Tichr Wor: bônus pessoal para quem joga bem. Acertar a palavra ao arriscar vale +1000 e cada letra certa vale +300, só para quem acertou, mesmo numa equipe que não venceu.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Tichr Wor: as letras e as dicas aparecem quando a rodada acaba, junto de um resumo de cada equipe na ordem em que fecharam. Durante a rodada, você vê as letras que a sua equipe já jogou, e os ataques aparecem num aviso rápido que não trava a tela.',
      },
    ],
  },
  {
    versao: 'v0.35.0',
    data: '2026-10-15',
    titulo: 'Pausa, fuga e linguagem',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Pausar a partida: no Qlick, no Wor e no Isolateus, o professor pausa o jogo pelo telão. Todas as telas mostram o aviso de pausa, os cronômetros param e ninguém joga até ele retomar. Ao retomar, cada etapa volta com o tempo que faltava.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Isolateus: a Ameaça presa pode tentar fugir. De noite ela força a invasão, e a vila só fica sabendo que algo tenta romper a Quarentena. Se ela acertar a questão e a maioria da vila errar, ela volta livre para a vila.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Isolateus: o Contágio agora recarrega. A Ameaça original só contagia a cada 2 acertos dela, e o card mostra quantos faltam.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Isolateus: palavrão no debate ou no Sinal de Rádio não é publicado e custa 1000 XP a quem escreveu. Só o celular dele é avisado, e o texto continua no campo para ser corrigido.',
      },
    ],
  },
  {
    versao: 'v0.34.0',
    data: '2026-10-15',
    titulo: 'De onde veio cada ponto',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'No fim de qualquer jogo, toque em um jogador do ranking para ver de onde vieram os pontos dele: cada acerto, ataque ou bônus, e quanto entrou no ranking da turma. Todo mundo da partida vê o detalhe de todo mundo.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Partida casual: no lobby do Qlick, do Wor e do Isolateus, o professor desmarca "Vale para o ranking da turma" e a partida vira um treino. Os pontos aparecem no fim, mas não somam no ranking. Um selo "Casual" avisa a sala.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'No Isolateus, Aldeões e Ameaças agora pontuam do mesmo jeito: acertando a questão. Vencer a partida ou a vila errar não dá mais pontos.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'No fim do Wor e do Isolateus, o celular do aluno também mostra o ranking de todos os jogadores.',
      },
      {
        categoria: 'Correção',
        texto:
          'Turma criada dentro do painel de uma instituição ficava em "Sem instituição". Agora ela já nasce na escola, inclusive em módulo fechado, e você volta para o painel depois de criar.',
      },
    ],
  },
  {
    versao: 'v0.33.0',
    data: '2026-10-08',
    titulo: 'Tichr Wor valendo mais',
    itens: [
      {
        categoria: 'Correção',
        texto:
          'O Tichr Wor rendia pouco XP: agora os pontos de combate viram XP na mesma proporção do Qlick e do Isolateus (1 para 1). A equipe campeã leva o valor cheio; as demais, metade.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Partida valendo mais: no lobby do Tichr Wor, o professor escolhe quanto vale a batalha, de 1x a 10x. Todos os pontos das equipes, e o XP do ranking, são multiplicados.',
      },
    ],
  },
  {
    versao: 'v0.32.0',
    data: '2026-10-08',
    titulo: 'Movimentação em tempo real no Isolateus',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Agora você vê, do seu setor, quem está partindo e para onde: o colega ganha um aviso com o destino e a estrada pulsa com quantos vão por ela. Quem muda de ideia, muda o aviso também.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'No amanhecer, quem saiu desliza pela estrada do destino, quem chegou entra pela estrada de onde veio, e um aviso conta quem partiu e quem acabou de chegar.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Mudou de ideia depois de andar? A barra "Mudar" mostra os outros caminhos de onde a noite começou, e também o de voltar.',
      },
      {
        categoria: 'Correção',
        texto:
          'Com muitos celulares na partida, um movimento feito no último instante da noite podia não valer. Agora todo movimento confirmado chega ao amanhecer.',
      },
    ],
  },
  {
    versao: 'v0.31.0',
    data: '2026-10-07',
    titulo: 'Brilho, Resgate e Chat de Equipe',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Chat privado da equipe no Tichr Wor: só os membros leem. Linguagem imprópria é bloqueada na hora — quem escreveu perde 1000 de XP, o castelo da equipe perde 100 de HP e o professor recebe o alerta com o nome.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Mais discrição no Isolateus: o papel não aparece mais na tela. Para ver se você é Aldeão ou Ameaça, e as suas ações, toque no seu personagem. E um olho abaixo do seu codinome esconde o nome de quem espia.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'O brilho misterioso: a cada 3 noites, alguns setores da vila irradiam um brilho sem explicação. O mapa mostra quantas noites faltam.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Resgate pelo Setor de Saúde: com pelo menos 2 habitantes lá, a vila pode trazer de volta alguém abduzido ou preso. Se a maioria dos aldeões acertar a questão, a turma escolhe quem volta e a Esperança sobe 10.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Quarentena com responsabilidade: quem convoca aparece para toda a vila, quem prende um inocente fica uma rodada sem convocar e só os votos dos jogadores reais contam.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Delírio coletivo pelo professor: se a turma estiver combinando por fora, o telão troca o codinome de todos na hora.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Na turma, o professor pode adicionar ou remover até 99999 de XP de uma vez.',
      },
    ],
  },
  {
    versao: 'v0.30.0',
    data: '2026-09-29',
    titulo: 'Poderes Alienígenas e a Catapulta',
    itens: [
      {
        categoria: 'Correção',
        texto:
          'No Tichr Isolateus, a noite volta a cair sozinha depois que a vila prende um inocente. Antes, o cronômetro de 15 segundos travava e a partida só andava quando o professor clicava em "Adiantar noite".',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Poderes Alienígenas no Isolateus: o voto da Ameaça não conta mais na defesa da vila, e, se ela acertar a questão, ganha um poder — Controle Mental (age a partir do setor de outro habitante, que não fica sabendo), Contágio (um colega vira Ameaça também, e a Esperança cai em silêncio) ou Delírio Coletivo (a vila inteira troca de nome). Cada poder vem explicado na tela antes da escolha.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O professor controla o ritmo do Isolateus pelo telão: dá para pular o tempo restante de qualquer etapa — noite, questão, debate ou votação — e o jogo segue como se o relógio tivesse zerado.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Antes de iniciar o Isolateus, o professor escolhe se haverá debate na Quarentena. Sem debate, a vila vai direto para a votação.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Mais segredo no Isolateus: para onde cada um anda só aparece no mapa quando a noite termina, e o chat de rumores saiu — as falas automáticas entregavam quem era habitante virtual. Os Sinais de Rádio dos abduzidos continuam.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Na mesma turma, ninguém volta a ser a Ameaça do Isolateus antes que todos os presentes tenham tido a vez.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Catapulta no Tichr Wor: quem arrisca a palavra escolhe a recompensa se acertar — recuperar 400 de HP do próprio castelo ou disparar 300 de dano num castelo rival.',
      },
    ],
  },
  {
    versao: 'v0.29.1',
    data: '2026-08-16',
    titulo: 'A noite do Isolateus destravou',
    itens: [
      {
        categoria: 'Correção',
        texto:
          'O alienígena voltou a poder sabotar e abduzir depois de se deslocar. Antes, andar fechava a noite dele e o painel de ataque sumia da tela — ele ficava com uma das duas jogadas, nunca as duas.',
      },
      {
        categoria: 'Correção',
        texto:
          'A partida não trava mais quando o cronômetro zera. Qualquer celular da turma agora cobra o prazo vencido, e a cobrança é repetida até a rodada virar — antes o telão tinha uma única chance por fase, e bastava um tropeço de rede para a investigação parar até alguém recarregar a página.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A janela para escolher o deslocamento subiu de 20 para 60 segundos. E quando a vila inteira já decidiu, o relógio salta em vez de correr até o fim.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A tela do aluno mostra quanto falta para a noite cair, e ela cai sozinha: o professor não precisa mais clicar para a investigação seguir.',
      },
      {
        categoria: 'Correção',
        texto:
          'O botão de convocar a Quarentena só aparece para quem está no Setor de Comunicação com o rádio de pé — antes aparecia para todos e o servidor recusava. A convocação é da vila: o telão passa a apenas narrar.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'O professor pode encerrar a investigação do Isolateus a qualquer momento, sem esperar as questões acabarem. Quando o sinal da aula bate, o veredito sai pelo estado da vila naquele instante e o XP já conquistado é creditado.',
      },
    ],
  },
  {
    versao: 'v0.29.0',
    data: '2026-08-16',
    titulo: 'O Isolateus ganhou um mapa',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'A vila do Isolateus virou um mapa de 6 setores ligados por estradas. Cada habitante ocupa um setor, escolhe para onde caminhar a cada noite e só enxerga quem está com ele — o resto da vila ele descobre conversando.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'O alienígena agora precisa estar no lugar para agir: ele só sabota o setor onde está e só escolhe a vítima entre quem divide o setor com ele. À distância, resta arriscar uma abdução às cegas — apostando num setor sem saber quem está lá.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Setor destruído pode ser reconstruído: alguém precisa marchar até a ruína e organizar o reparo, e é isso que abre a questão para a turma. Acertando, o setor volta de pé e a Esperança sobe.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'A Quarentena só pode ser convocada de dentro do Setor de Comunicação — e se o alienígena derrubar o rádio, a vila fica sem convocar até reconstruí-lo.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'O Diário da Vila registra tudo o que aconteceu na partida. Cada novidade aparece na tela e depois fica guardada ali, para a turma reler enquanto discute.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Ninguém digita mais o nome de personagem: ao começar a investigação, cada habitante recebe um codinome de cidade (Reykjavík, Bucareste, Nairóbi…). Isso mantém o mistério de pé — antes, a lista de nomes no telão entregava quem era jogador de verdade.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O professor não precisa mais clicar em "Próxima noite": o jogo avança sozinho, com uma janela para a vila decidir se convoca a Quarentena. O botão continua lá para adiantar quando quiser.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A passagem do dia para a noite virou uma cena: o sol se põe, o tema escurece e a lua sobe. A abdução também ganhou animação — a nave desce sobre o setor e leva o habitante.',
      },
    ],
  },
  {
    versao: 'v0.28.0',
    data: '2026-07-22',
    titulo: 'Plano de aula por unidades no ensino regular',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Turmas de ensino regular agora organizam o plano de aula em um sanfona por Ano Letivo → Semestres (1º e 2º) → Unidades (1ª a 4ª), no lugar da lista sem fim de dias.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Arraste um tópico para dentro de uma Unidade e ele é empilhado e numerado automaticamente; reordene arrastando para cima ou para baixo que a numeração se atualiza na hora.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Todo o quadro é empilhado em coluna, sem rolagem lateral nem vazamento de conteúdo no celular.',
      },
    ],
  },
  {
    versao: 'v0.27.2',
    data: '2026-07-21',
    titulo: 'Ano em vez de série, com nível nas boas-vindas',
    itens: [
      {
        categoria: 'Melhoria',
        texto:
          'As turmas de ensino regular passam a usar a nomenclatura de "Ano" também no Ensino Médio (1º, 2º e 3º Ano), no lugar de "Série".',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A "Próxima aula" no painel agora sempre diz o nível da turma: "…com a turma do 1º Ano do Médio" / "…do 6º Ano do Fundamental".',
      },
    ],
  },
  {
    versao: 'v0.27.1',
    data: '2026-07-21',
    titulo: 'Disciplina na hora de criar a turma',
    itens: [
      {
        categoria: 'Melhoria',
        texto:
          'Não tem disciplina cadastrada ainda? Agora dá para criar uma ali mesmo, na tela de nova turma, sem precisar ir até as Configurações — e ela já fica selecionada na turma.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O aviso de "complete seu perfil" no painel agora também lembra de cadastrar suas disciplinas.',
      },
    ],
  },
  {
    versao: 'v0.27.0',
    data: '2026-07-21',
    titulo: 'Férias por escola, sem bagunçar a agenda',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Agora dá para cadastrar férias/recesso de uma escola específica (na tela de turmas da instituição). Elas afetam só as turmas daquela escola — turmas de outras escolas continuam na agenda normalmente.',
      },
      {
        categoria: 'Correção',
        texto:
          'Férias de uma turma ou escola não pintam mais o calendário inteiro de vermelho nem escondem as aulas de outras escolas. O destaque vermelho fica reservado para as férias globais (que valem para tudo).',
      },
      {
        categoria: 'Correção',
        texto:
          'Aulas marcadas propositalmente dentro de um recesso voltam a aparecer no calendário — a aula prevalece sobre o indicador de férias.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Ao cadastrar uma turma cujo início cai dentro das férias da própria escola, o sistema pergunta se você tem certeza antes de agendar.',
      },
    ],
  },
  {
    versao: 'v0.26.0',
    data: '2026-07-21',
    titulo: 'Próxima aula ainda mais clara',
    itens: [
      {
        categoria: 'Melhoria',
        texto:
          'O painel inicial agora fala o período do dia: "Hoje à tarde você entra no 2º horário na escola X com a turma do 9º Ano".',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Ao cadastrar/editar uma escola, você pode marcar "uma aula por turno" (quando o turno inteiro é uma aula só). Nesse caso, o painel mostra apenas o período — "Hoje à tarde você tem aula com a turma do 9º Ano" — sem número de horário.',
      },
    ],
  },
  {
    versao: 'v0.25.0',
    data: '2026-07-21',
    titulo: 'Escolas com turnos',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'As instituições agora têm turnos: marque Matutino, Vespertino e/ou Noturno e configure os horários e recreios de cada um — a grade de cada turno é montada e mostrada separadamente, com sua própria prévia.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Ao criar uma turma de ensino regular, você escolhe em qual turno da escola ela funciona, e a grade de horários passa a ser a daquele turno.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Na tela de turmas de uma escola, o seletor para trocar de instituição só aparece nas turmas que ainda não têm escola — se a turma já pertence a uma, a troca é feita ao editá-la.',
      },
    ],
  },
  {
    versao: 'v0.24.0',
    data: '2026-07-21',
    titulo: 'Turmas por escola, mais redondas',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Cada escola agora tem a sua própria tela de turmas: toque no card da instituição em "Minhas turmas" e veja só as turmas dela, com filtro por Ativas/Encerradas e busca por nome.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Precisou mover uma turma de escola? Agora tem um seletor de instituição na própria turma — dá para trocar a escola (ou deixar sem instituição) na hora.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'As instituições passam a aceitar mais de um intervalo/recreio na grade — adicione quantos precisar ao cadastrar a escola.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Todas as telas de turma ganharam um botão de voltar para o menu anterior, deixando a navegação mais previsível.',
      },
    ],
  },
  {
    versao: 'v0.23.0',
    data: '2026-07-21',
    titulo: 'Tichr para a escola: ensino regular',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Chegou a organização por Escola. Em "Minhas turmas", cadastre sua instituição informando o horário de início e fim do dia, a duração da aula e o intervalo — e o Tichr monta a grade de horários sozinho (1º Horário, 2º Horário, Intervalo…), com uma prévia ao vivo enquanto você preenche. As turmas passam a ficar agrupadas por escola.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Ao criar uma turma, escolha a modalidade "Ensino Regular" para vinculá-la a uma escola, definir o nível (Fundamental ou Médio), o ano/série e marcar em quais horários da grade ela tem aula em cada dia da semana.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Nova agenda diária: um deslize para o lado troca de dia (Segunda a Sexta), já abrindo no dia de hoje, com a lista de horários na vertical — 1º Horário, 2º Horário, Intervalo — mostrando a turma de cada horário ou uma janela livre.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A agenda mensal ficou mais limpa: os dias com aula são destacados por cor e um "i" — toque no dia para abrir os horários daquele dia num quadro, sem mudar de tela.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'No painel inicial, a "Próxima aula" fala a língua da escola: "Hoje você entra no 1º horário na escola [Nome] com a turma do 9º Ano".',
      },
    ],
  },
  {
    versao: 'v0.22.0',
    data: '2026-07-20',
    titulo: 'Menos atrito na hora do jogo',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Vai começar um jogo numa turma que ainda não tem alunos? Agora dá para cadastrar todo mundo ali mesmo, antes de abrir a partida: digite os nomes numa linha só (separados por vírgula, hífen ou quebra de linha) e a partida já começa com a turma montada.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Ao criar um jogo, agora você escolhe a turma ou a disciplina. Informando só a disciplina, o jogo fica disponível para todas as suas turmas dela. E, quando a turma não usa plano de tópicos, dá para dizer em qual aula (Aula 1, Aula 2…) o jogo deve rodar.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O painel inicial ficou mais direto: a "Próxima aula" aparece no topo, com um novo atalho "Meu Plano". E os avisos de jogo da próxima aula agora mostram só o que é daquela aula — jogos soltos, sem tópico nem aula definida, não poluem mais o painel.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'A geração de conteúdo por IA pode liberar mais de um uso por dia (o limite é ajustável), e a tela mostra quantas gerações você ainda tem no dia.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Todo recurso que precisa de um plano superior agora mostra um cadeadinho no menu (não só "Plano de Aula", como antes) — inclusive os Jogos, exclusivos do PhD. O botão continua clicável para você ver do que se trata e decidir se quer fazer upgrade.',
      },
      {
        categoria: 'Correção',
        texto:
          'A geração de perguntas por IA no Teach War (e nos demais jogos) voltou a funcionar — ela estava falhando por um problema de configuração do modelo de IA.',
      },
    ],
  },
  {
    versao: 'v0.21.0',
    data: '2026-07-17',
    titulo: 'Pagamentos de verdade',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Agora dá para assinar e trocar de plano pagando de verdade, com PIX ou cartão. No PIX, o QR Code e o copia-e-cola aparecem na própria tela e o plano é liberado assim que o pagamento cai; no cartão, você é levado a um checkout seguro. A compra de vaga avulsa de turma também passou a funcionar assim.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Se a assinatura vencer, seus dados ficam intactos — turmas, jogos e histórico continuam salvos. O acesso aos recursos do plano só fica pausado até você renovar, com um aviso e um botão de renovação em "Meu Plano".',
      },
    ],
  },
  {
    versao: 'v0.20.0',
    data: '2026-07-16',
    titulo: 'Por dentro do Tichr',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Tem uma página nova no rodapé, a "Vitrine técnica", que mostra como o Tichr é construído por dentro: como as suas turmas e os seus jogos ficam guardados, por que os jogos ao vivo respondem na hora e o que impede um aluno de burlar a pontuação. É leitura para quem tem curiosidade — nada muda no seu dia a dia.',
      },
    ],
  },
  {
    versao: 'v0.19.0',
    data: '2026-07-16',
    titulo: 'Fale com a gente',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Achou um bug, teve uma ideia ou ficou com uma dúvida? Agora tem um botão "Enviar feedback" no menu, em qualquer tela. Você escolhe o assunto — bug, sugestão, dúvida ou elogio —, escreve, e pronto: chega direto em quem desenvolve o Tichr.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'Você não precisa explicar onde estava nem qual aparelho usa: o Tichr anexa isso sozinho ao seu relato. Assim dá para reproduzir o problema no mesmo lugar em que ele aconteceu, em vez de ficar num vai e vem de perguntas.',
      },
    ],
  },
  {
    versao: 'v0.18.0',
    data: '2026-07-16',
    titulo: 'Sua conta, mais segura',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Agora o Tichr confirma o seu e-mail quando você cria a conta. Assim que se cadastrar, você recebe um link — é só tocar nele para liberar o painel. A tela de espera se atualiza sozinha e tem um botão de reenviar, caso a mensagem demore ou se perca no spam.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Esqueceu a senha? A tela de login agora tem "Esqueci minha senha". Você informa o e-mail, recebe um link e cadastra uma senha nova na hora — sem precisar falar com ninguém.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Uma área de Segurança nova nas Configurações, onde você troca o e-mail de acesso ou pede a redefinição da senha. A troca de e-mail é confirmada na caixa nova antes de valer: se você errar o endereço, o e-mail antigo continua funcionando e nada se perde.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O Tichr não desconecta mais você no meio da aula. Antes, depois de cerca de uma hora, o sistema pedia login de novo — às vezes bem na hora de rodar um jogo com a turma. Agora a sessão se renova sozinha.',
      },
    ],
  },
  {
    versao: 'v0.17.1',
    data: '2026-07-16',
    titulo: 'Acertos no Wor e no Isolateus',
    itens: [
      {
        categoria: 'Correção',
        texto:
          'No Tichr Wor, o rodízio de equipes agora continua de onde parou quando a turma vira a palavra. Antes, cada palavra nova recomeçava na equipe 1 — quem jogava por último acabava esperando duas vezes seguidas. Pular a palavra pelo telão não custa mais o turno de quem estava na vez.',
      },
      {
        categoria: 'Correção',
        texto:
          'No Tichr Wor, o aluno agora vê os nomes dos colegas da própria equipe na tela dele, com o próprio nome em destaque. Antes dava para jogar a partida inteira sem saber com quem se estava jogando.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'No Tichr Isolateus, a Quarentena pode ser convocada depois de cada noite, e não mais uma única vez por partida. Continua cabendo uma por rodada: a vila não consegue emendar acusações até prender todo mundo, e errar segue custando Esperança.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'No Tichr Isolateus, quem já se decidiu pode pular o debate da Quarentena. Se todos pularem, a votação começa na hora, sem ninguém esperar o cronômetro à toa. A vila vê quantos já pularam, mas nunca quem — isso entregaria quem é habitante real.',
      },
      {
        categoria: 'Correção',
        texto:
          'No Tichr Isolateus, o professor agora troca o apelido de um aluno no lobby: é só tocar no nome. Antes a única saída era vetar o nome e pedir para o aluno entrar de novo. Depois que a investigação começa o apelido fica fixo — é o que impede a turma de descobrir quem é habitante virtual.',
      },
    ],
  },
  {
    versao: 'v0.17.0',
    data: '2026-07-14',
    titulo: 'Tichr Isolateus: a vila sob invasão',
    itens: [
      {
        categoria: 'Nova feature',
        texto:
          'Chegou o Tichr Isolateus, o terceiro jogo do ecossistema. A turma vira uma vila isolada no extremo norte, invadida por uma ameaça que se esconde entre os próprios alunos. A cada noite o infiltrado sabota um setor ou tenta abduzir um morador — e a única defesa é a turma acertar a questão da sua matéria. Errar derruba a Barra de Esperança; acertar salva o setor. É dedução e debate por cima do conteúdo da sua aula, não no lugar dele.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Ninguém joga com o nome verdadeiro: cada aluno entra com um nome de personagem, e você aprova ou veta os nomes no lobby antes de começar. Em turmas pequenas, a vila é preenchida por habitantes virtuais para o infiltrado ter onde se esconder — os alunos não conseguem distinguir quem é real e quem não é, nem inspecionando o aplicativo.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Durante cada questão corre um chat de rumores. O infiltrado sabe a resposta certa e pode transmitir um argumento falso assinado com o nome de outro habitante, tentando levar a turma ao erro. Quem já foi abduzido não sai do jogo: continua respondendo (e pontuando) numa tela hackeada, de onde pode mandar sinais de rádio anônimos para tentar salvar a vila.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'Quando a desconfiança aperta, a turma convoca a Quarentena: um debate cronometrado seguido de votação no suspeito. Acertar o infiltrado encerra a partida com vitória da vila. Prender um inocente custa caro — e a identidade do preso continua em segredo, para o mistério não acabar antes da hora. A Quarentena só pode ser convocada uma vez por partida.',
      },
      {
        categoria: 'Nova feature',
        texto:
          'As 10 questões da investigação podem ser escritas por você ou geradas pela IA a partir da disciplina e do tópico da aula, como já acontece no Qlick e no Wor. A geração continua limitada a 1 vez por dia, com cota própria — usar a IA do Isolateus não consome a dos outros jogos.',
      },
      {
        categoria: 'Melhoria',
        texto:
          'O Manual do aluno e a tela de regras ganharam a aba do Isolateus, com o passo a passo do jogo e a Tabela de Recompensas: quanto vale acertar a defesa, o bônus de rapidez, quanto o infiltrado ganha ao enganar a vila e o bônus de vitória. Todo mundo joga sabendo exatamente o que está em disputa.',
      },
    ],
  },
  {
    versao: 'v0.16.1',
    data: '2026-07-14',
    titulo: 'Janelas longas agora rolam no celular',
    itens: [
      { categoria: 'Correção', texto: 'No celular, a janela de "Regras e Pontuações" era mais alta que a tela e o final ficava inacessível — não dava para ler a tabela de recompensas inteira nem alcançar o botão de fechar. Agora o conteúdo rola dentro da janela, com o título e o botão sempre visíveis. A correção vale para todas as janelas do app com conteúdo longo.' },
    ],
  },
  {
    versao: 'v0.16.0',
    data: '2026-07-14',
    titulo: 'Batalhas narradas ao vivo, Manual de Guerra e patentes corretas',
    itens: [
      { categoria: 'Nova feature', texto: 'As jogadas de impacto do Tichr Wor agora são narradas ao vivo: quando uma equipe derruba HP de um castelo, quando alguém arrisca a palavra e cura (ou erra e sofre Dano Crítico), quando uma Horda rouba o castelo do líder ou quando uma equipe sacrifica o ataque para comprar uma dica, um aviso aparece no centro da tela de TODOS os alunos e no telão, ao mesmo tempo. O jogo pausa por 3 segundos durante o aviso — inclusive o cronômetro — para que ninguém perca o que aconteceu enquanto estava esperando a sua vez.' },
      { categoria: 'Nova feature', texto: 'Os alunos ganharam a aba "Manual de Guerra": as regras completas do Tichr Wor e do Tichr Qlick e a tabela de quanto vale cada jogada, para a turma poder montar estratégia antes da partida.' },
      { categoria: 'Nova feature', texto: 'Na sua lista de batalhas e de Qlicks, o botão "Regras e Pontuações" abre um resumo das regras e a tabela de recompensas — um guia de consulta rápida para usar durante a aula.' },
      { categoria: 'Nova feature', texto: 'As páginas de apresentação do Tichr Wor e do Tichr Qlick passaram a mostrar a Tabela de Recompensas, para você saber exatamente quanto cada ação do jogo vale antes de montar a atividade.' },
      { categoria: 'Correção', texto: 'A patente exibida no painel do aluno (Bronze, Prata, Ouro, Diamante, Platina) agora respeita os limiares de XP que você configurou na turma. Antes ela usava sempre os valores padrão, então um aluno podia aparecer com uma patente diferente da que a sua régua de pontuação dizia.' },
      { categoria: 'Correção', texto: 'A apresentação do Tichr Wor dizia que errar uma letra causava dano ao próprio castelo — não é o que acontece no jogo. O texto foi corrigido.' },
    ],
  },
  {
    versao: 'v0.15.0',
    data: '2026-07-12',
    titulo: 'Tichr Wor: arsenal inteiro forjado por IA',
    itens: [
      { categoria: 'Nova feature', texto: 'No estúdio do Tichr Wor, o botão "Forjar arsenal com IA" abre um espaço onde você descreve o que a batalha deve cobrar e, em um clique, a IA cria 5 palavras secretas já com as 3 dicas de cada uma — usando a disciplina e o tópico escolhidos como contexto. Antes era preciso digitar cada palavra e pedir as dicas uma por uma; agora o arsenal nasce pronto e você só ajusta o que quiser.' },
      { categoria: 'Melhoria', texto: 'A geração continua limitada a 1 vez por dia, e agora ela rende muito mais: em vez de gastar a cota com as dicas de uma única palavra, você recebe a batalha inteira de uma vez. Escrever palavras e dicas na mão segue sempre disponível.' },
    ],
  },
  {
    versao: 'v0.14.3',
    data: '2026-07-09',
    titulo: 'Jogos: vincular só a turmas ativas',
    itens: [
      { categoria: 'Correção', texto: 'Ao criar ou editar um Tichr Qlick ou um Tichr Wor, a lista de turmas para vincular o jogo agora mostra apenas turmas ativas — as turmas já encerradas deixaram de aparecer, já que não faz sentido preparar um jogo para uma turma encerrada. Se um jogo já estava vinculado a uma turma que encerrou depois, ela continua visível na edição para você poder removê-la.' },
    ],
  },
  {
    versao: 'v0.14.2',
    data: '2026-07-09',
    titulo: 'Painel: jogo da próxima aula por assunto',
    itens: [
      { categoria: 'Correção', texto: 'No painel, o aviso de jogo pronto para a próxima aula agora leva em conta o assunto da aula: em vez de repetir sempre o mesmo jogo da turma, aparece o jogo do mesmo assunto da próxima aula — bem mais preciso. Quando a aula ainda não tem um assunto definido, o painel continua mostrando os jogos daquela turma.' },
      { categoria: 'Melhoria', texto: 'O aviso de jogo pronto no painel passou a incluir também as batalhas do Tichr Wor, e não só o Tichr Qlick.' },
      { categoria: 'Melhoria', texto: 'O card da próxima aula no painel ganhou um botão "Detalhes da turma" para abrir a turma direto dali.' },
    ],
  },
  {
    versao: 'v0.14.1',
    data: '2026-07-09',
    titulo: 'Ordenar alunos por pontuação',
    itens: [
      { categoria: 'Correção', texto: 'Na lista de alunos da turma, ao ordenar por pontuação, quem tem mais pontos fica no topo e os alunos empatados agora aparecem em ordem alfabética — antes o empate caía numa ordem aparentemente aleatória.' },
    ],
  },
  {
    versao: 'v0.14.0',
    data: '2026-07-09',
    titulo: 'Tichr Qlick: perguntas geradas por IA',
    itens: [
      { categoria: 'Nova feature', texto: 'No estúdio do Tichr Qlick agora tem "Gerar perguntas com IA": você abre um campo, descreve como quer as questões e a IA cria 10 perguntas com 4 alternativas cada, usando a disciplina e o tópico como contexto. As perguntas ficam prontas para você revisar e editar do jeito de sempre. Limite de 1 geração por dia (independente da geração de dicas do Tichr Wor).' },
    ],
  },
  {
    versao: 'v0.13.1',
    data: '2026-07-09',
    titulo: 'Excluir a própria conta',
    itens: [
      { categoria: 'Nova feature', texto: 'Em Meu Perfil você agora pode excluir a própria conta. Por segurança, é preciso confirmar a senha e digitar uma palavra de confirmação — a exclusão é definitiva e apaga todos os dados atrelados (turmas, alunos, jogos e histórico).' },
    ],
  },
  {
    versao: 'v0.13.0',
    data: '2026-07-09',
    titulo: 'Cadastro, Termos de Uso e Privacidade',
    itens: [
      { categoria: 'Nova feature', texto: 'Chegaram os Termos de Uso e a Política de Privacidade: duas páginas próprias, acessíveis pelo rodapé do site, pelas Configurações e direto na hora de criar a conta.' },
      { categoria: 'Melhoria', texto: 'Tela de criar conta repaginada: agora você informa o nome, vê o plano escolhido (e pode trocá-lo ali mesmo) e o campo de cupom aparece só nos planos pagos.' },
      { categoria: 'Melhoria', texto: 'Para criar a conta é preciso marcar que leu e concorda com os Termos de Uso e a Política de Privacidade — os documentos abrem em uma janela sem sair do cadastro. O botão "Criar Conta" só habilita depois do aceite.' },
    ],
  },
  {
    versao: 'v0.12.1',
    data: '2026-07-09',
    titulo: 'Tichr Wor: pontos que viram ranking, níveis e férias na agenda',
    itens: [
      { categoria: 'Melhoria', texto: 'No Tichr Wor, cada equipe agora tem uma barra de pontuação acima da vida: o dano causado vira pontos. A vitória continua sendo de quem tem mais vida, mas os pontos servem de desempate — e terminar com o castelo mais intacto, ou arriscar a palavra inteira e acertar, rende pontos extras.' },
      { categoria: 'Melhoria', texto: 'Os pontos conquistados na batalha do Wor passam a contar no ranking da turma: a equipe campeã leva a pontuação cheia e as demais metade, refletindo direto na pontuação de cada aluno.' },
      { categoria: 'Melhoria', texto: 'Ao configurar a pontuação de uma turma, o professor agora define com quantos pontos o aluno sobe de Bronze para Prata, Ouro, Diamante e Platina. O nível do aluno aparece abaixo do nome na lista da turma.' },
      { categoria: 'Correção', texto: 'Na Minha Agenda, os dias marcados como férias agora aparecem com um contorno vermelho, ficando fáceis de identificar no calendário.' },
    ],
  },
  {
    versao: 'v0.12.0',
    data: '2026-07-07',
    titulo: 'Planos: novos limites e recursos por nível',
    itens: [
      { categoria: 'Melhoria', texto: 'O plano Estagiário agora permite até 5 turmas simultâneas (antes eram 2), e todos os planos pagos vão até 99 turmas.' },
      { categoria: 'Melhoria', texto: 'O plano de aula modular — arrastar tópicos direto para as aulas da grade — passou a estar disponível já no plano Graduado.' },
      { categoria: 'Melhoria', texto: 'O cadastro nominal de alunos passou a fazer parte do plano Mestre. Nos planos abaixo, a aba de alunos mostra um convite para desbloquear o recurso.' },
      { categoria: 'Melhoria', texto: 'Textos dos planos atualizados: a diferença entre os planos pagos passa a ser pelos recursos (planejamento, gestão de alunos e equipes, gamificação e jogos), não mais pela quantidade de turmas.' },
    ],
  },
  {
    versao: 'v0.11.5',
    data: '2026-07-06',
    titulo: 'Página inicial: a arena dos dois jogos',
    itens: [
      { categoria: 'Melhoria', texto: 'A página inicial deixou de falar só do Tichr Qlick: agora apresenta uma "arena de jogos" com os dois jogos lado a lado — Tichr Qlick (quiz ao vivo) e Tichr Wor (batalha de palavras em equipes) — cada um com a sua identidade.' },
      { categoria: 'Melhoria', texto: 'Nova seção de destaque do Tichr Wor com um mockup da batalha (castelos, vida e palavra sendo revelada) e um card "novos jogos em breve", deixando claro que o arsenal vai crescer.' },
    ],
  },
  {
    versao: 'v0.11.4',
    data: '2026-07-06',
    titulo: 'Tichr Wor: rodada em equipe e descoberta como o Qlick',
    itens: [
      { categoria: 'Melhoria', texto: 'O Tichr Wor agora aparece como um card no painel do aluno (igual ao Tichr Qlick), sem uma aba separada — o aluno descobre a batalha do dia e entra por ali.' },
      { categoria: 'Melhoria', texto: 'Nova dinâmica de rodada: cada integrante da equipe joga uma letra e vota em qual castelo atacar; se todos acertarem, o ataque é crítico. As equipes são formadas automaticamente (duplas a partir de 4 alunos, trios a partir de 6, quartetos a partir de 8).' },
      { categoria: 'Melhoria', texto: 'No fim da batalha ficou claro quem venceu: a equipe campeã aparece em destaque, com confete para quem ganhou.' },
      { categoria: 'Melhoria', texto: 'Durante a batalha o aluno vê os castelos de todas as equipes (HP e de quem é a vez) e, a cada rodada, um resumo de quem acertou a letra e quem atacou quem — com um aviso na tela quando o seu castelo leva dano.' },
      { categoria: 'Melhoria', texto: 'Cada rodada tem 1 minuto, com cronômetro visível para todos; ao zerar, a rodada é encerrada automaticamente.' },
      { categoria: 'Correção', texto: 'Contraste do Tichr Wor no tema escuro: textos e cartas de dica que ficavam difíceis de ler foram clareados.' },
    ],
  },
  {
    versao: 'v0.11.3',
    data: '2026-07-06',
    titulo: 'Tichr Wor: sala do professor e entrada dos alunos',
    itens: [
      { categoria: 'Correção', texto: 'No Tichr Wor, o botão "Rodar" agora abre corretamente a sala do professor (antes não acontecia nada na tela).' },
      { categoria: 'Melhoria', texto: 'A sala de espera do professor no Tichr Wor ficou igual à do Tichr Qlick: o PIN da turma em destaque, uma indicação animada de que está aguardando os alunos entrarem, e o "Distribuir equipes" só libera quando há alunos suficientes na sala (com aviso de quantos faltam).' },
    ],
  },
  {
    versao: 'v0.11.2',
    data: '2026-07-06',
    titulo: 'Ajustes do painel, turmas e jogos',
    itens: [
      { categoria: 'Correção', texto: 'No painel, a aula em foco agora considera o horário, não só o dia: uma aula que já terminou some da tela e a que está acontecendo aparece marcada como "Em andamento".' },
      { categoria: 'Correção', texto: 'Turma encerrada por ter acabado os dias de aula: a tela de edição agora tem um botão "Reabrir turma" (que reagenda a grade a partir de hoje) e também dá para reabrir ajustando a data de início.' },
      { categoria: 'Correção', texto: 'A dica de primeiro acesso da área de Jogos ficou geral (fala do conjunto de jogos, como Tichr Qlick e Tichr Wor) em vez de mencionar só o Qlick.' },
    ],
  },
  {
    versao: 'v0.11.1',
    data: '2026-07-06',
    titulo: 'Tichr Wor no mesmo fluxo do Tichr Qlick',
    itens: [
      { categoria: 'Correção', texto: 'Ao criar um Tichr Wor você agora escolhe a disciplina, o tópico do plano de aula e as turmas do mesmo jeito que no Tichr Qlick — e a turma da partida é sugerida na hora de rodar.' },
      { categoria: 'Melhoria', texto: 'Criar e iniciar batalhas do Tichr Wor passou a fazer parte do plano PhD, como os demais jogos ao vivo. A página de apresentação continua aberta para todos.' },
    ],
  },
  {
    versao: 'v0.11.0',
    data: '2026-07-05',
    titulo: 'Tichr Wor',
    itens: [
      { categoria: 'Nova feature', texto: 'Tichr Wor: uma guerra de castelos em equipes. Os alunos decifram palavras, atacam rivais e defendem o HP da sua fortaleza — sobrevivência épica, sem eliminação.' },
      { categoria: 'Nova feature', texto: 'Monte o "arsenal" de palavras com 3 dicas cada; a IA pode criar os enigmas para você (1 geração por dia), e você reordena as palavras arrastando.' },
      { categoria: 'Nova feature', texto: 'Tela do projetor mostra a palavra, as cartas de dica e o HP de cada castelo ao vivo; os alunos jogam pelo celular, com Dilema Tático, Risco Heroico e a Horda (quem cai vira Usurpador e pode roubar a liderança).' },
    ],
  },
  {
    versao: 'v0.10.0',
    data: '2026-07-05',
    titulo: 'Nova Landing Page',
    itens: [
      { categoria: 'Melhoria', texto: 'Página inicial repaginada com foco em gamificação: o Tichr Qlick vira o destaque, com uma seção para cada vantagem (quiz ao vivo, acesso por PIN, ranking e Hall da Fama, equipes, plano de aula e agenda).' },
      { categoria: 'Melhoria', texto: 'Layout que alterna imagem e texto no computador e empilha no celular, com mais respiro entre as seções e ilustrações leves (carrega rápido).' },
    ],
  },
  {
    versao: 'v0.9.1',
    data: '2026-07-05',
    titulo: 'Ajustes do cadastro e do painel',
    itens: [
      { categoria: 'Nova feature', texto: 'Já dá para aplicar um cupom de desconto na hora de criar a conta.' },
      { categoria: 'Correção', texto: 'O aviso de "Falta pouco" no painel deixou de aparecer colado ao card da próxima aula.' },
    ],
  },
  {
    versao: 'v0.9.0',
    data: '2026-07-05',
    titulo: 'Cadastro rápido, Tutoriais & Painel Admin',
    itens: [
      { categoria: 'Nova feature', texto: 'Cadastro grátis em segundos: só e-mail e senha. Você já entra no painel e conclui o perfil depois.' },
      { categoria: 'Nova feature', texto: 'Um lembrete em destaque no painel ajuda a concluir seu perfil (nome, nome de usuário e foto) para liberar todas as ferramentas.' },
      { categoria: 'Nova feature', texto: 'Dicas de primeiro acesso: ao abrir uma área pela primeira vez, uma dica rápida explica o que ela faz e qual o primeiro passo.' },
      { categoria: 'Nova feature', texto: 'Resgate de cupom em "Meu Plano": aplique um código para ganhar desconto ou meses grátis.' },
      { categoria: 'Nova feature', texto: 'Painel administrativo para a equipe Tichr (métricas de uso, suporte a contas e cupons) — visível apenas para administradores.' },
      { categoria: 'Melhoria', texto: 'Visual mais consistente: os últimos emojis viraram ícones e as telas novas ganharam microinterações suaves.' },
    ],
  },
  {
    versao: 'v0.8.1',
    data: '2026-07-05',
    titulo: 'Ajustes de interface',
    itens: [
      { categoria: 'Melhoria', texto: 'Agora dá para sair da conta direto pelo menu lateral, com uma confirmação antes.' },
      { categoria: 'Melhoria', texto: 'Menu lateral e janelas (modais) abrem e fecham com animações suaves — respeitando quem prefere menos movimento.' },
      { categoria: 'Melhoria', texto: 'Em "Minhas Turmas", o card ficou mais limpo e clicável; para encerrar uma turma, use agora a tela de edição.' },
      { categoria: 'Melhoria', texto: 'O detalhe do dia na agenda foi repensado para o celular e ganhou um botão "Ver turma" que leva direto ao painel.' },
      { categoria: 'Correção', texto: 'Informações não se espremem mais: os cards de turma e de aula empilham nome, modalidade e disciplina e quebram linha quando o texto é longo.' },
      { categoria: 'Correção', texto: 'Espaçamentos ajustados em janelas e formulários — inclusive as alternativas e os cards do Tichr Qlick, que apareciam colados.' },
      { categoria: 'Correção', texto: 'Clicar no logo no topo leva ao painel quando você já está logado (antes voltava para a página inicial).' },
    ],
  },
  {
    versao: 'v0.8.0',
    data: '2026-07-04',
    titulo: 'Hall da Fama & Jogos flexíveis',
    itens: [
      { categoria: 'Nova feature', texto: 'Turmas agora têm abas Ativas e Encerradas: ao encerrar uma turma, ela vira somente leitura e libera o PIN para uma nova turma.' },
      { categoria: 'Nova feature', texto: 'Hall da Fama: os alunos acessam as turmas encerradas do professor e veem o ranking final — sem precisar de PIN.' },
      { categoria: 'Nova feature', texto: 'Um mesmo Tichr Qlick pode ser atribuído a várias turmas; ao rodar, o sistema pergunta para qual turma.' },
      { categoria: 'Nova feature', texto: 'No estúdio, marque as turmas do jogo; no painel da turma, use "Adicionar jogo" para puxar um Qlick da sua biblioteca.' },
      { categoria: 'Nova feature', texto: 'Sala de espera do professor mostra o PIN da turma em tamanho grande e uma lista de alunos onde o PIN de cada um se revela ao toque (ajuda quem esqueceu).' },
      { categoria: 'Melhoria', texto: 'Dashboard ganhou uma grade de Acesso Rápido espelhando o menu, otimizada para o celular.' },
      { categoria: 'Melhoria', texto: 'Emojis substituídos por ícones para um visual mais consistente entre aparelhos, com espaçamentos e cards mais adaptados ao mobile.' },
    ],
  },
  {
    versao: 'v0.7.0',
    data: '2026-07-04',
    titulo: 'Smart PINs',
    itens: [
      { categoria: 'Nova feature', texto: 'PINs curtos de 2 dígitos para a turma e para cada aluno — bem mais fáceis de digitar na hora de entrar na aula.' },
      { categoria: 'Nova feature', texto: 'Turmas antigas ganham um aviso e um botão para atualizar aos novos PINs (o sistema regenera o PIN da sala e o de cada aluno em sequência).' },
      { categoria: 'Melhoria', texto: 'O portal do aluno ajusta sozinho a quantidade de dígitos do PIN, então turmas novas e antigas convivem sem confusão.' },
    ],
  },
  {
    versao: 'v0.6.0',
    data: '2026-07-04',
    titulo: 'Perfil, Mídias & Experiência',
    itens: [
      { categoria: 'Nova feature', texto: 'Foto de perfil do professor: recorte quadrado, otimização automática e upload — com um avatar de iniciais quando não há foto.' },
      { categoria: 'Nova feature', texto: 'Configurações viraram um Hub com atalhos para "Meu Perfil" e "Meu Plano".' },
      { categoria: 'Nova feature', texto: 'Nome de usuário (@) do portal com trava de 60 dias para evitar trocas frequentes.' },
      { categoria: 'Nova feature', texto: 'O avatar do professor aparece na busca do aluno no portal.' },
      { categoria: 'Melhoria', texto: 'Disciplinas agora são cards com um modal para renomear ou excluir.' },
      { categoria: 'Melhoria', texto: 'Tichr Qlick mais divertido: lobby animado, alternativas coloridas (A/B/C/D), animação ao responder e revelação com confete no acerto.' },
      { categoria: 'Melhoria', texto: 'Carregamentos com "esqueletos" (skeleton) e bloqueio do formulário enquanto salva, evitando cliques duplos.' },
      { categoria: 'Melhoria', texto: 'Painel mais rápido: dados carregados de forma agregada e em paralelo.' },
      { categoria: 'Correção', texto: 'Ajuste visual no aviso de atribuição de cargos (cantos arredondados demais).' },
    ],
  },
  {
    versao: 'v0.5.0',
    data: '2026-07-03',
    titulo: 'Tichr Qlick',
    itens: [
      { categoria: 'Nova feature', texto: 'Tichr Qlick: quiz ao vivo estilo Kahoot, exclusivo do plano PhD. Estúdio para montar perguntas e alternativas.' },
      { categoria: 'Nova feature', texto: 'Partida em tempo real: lobby, pergunta com cronômetro, revelação da resposta e pódio final — tudo sincronizado ao vivo.' },
      { categoria: 'Nova feature', texto: 'No portal, o aluno entra pelo "Tichr Qlick de hoje", responde e vê sua colocação na hora.' },
      { categoria: 'Nova feature', texto: 'Os pontos da partida entram no XP do portal (motivo Qlick), somando ao ranking da turma.' },
      { categoria: 'Melhoria', texto: 'Novo menu "Jogos" com a vitrine do Tichr Qlick.' },
    ],
  },
  {
    versao: 'v0.4.0',
    data: '2026-07-03',
    titulo: 'Plano de Aula & Agenda',
    itens: [
      { categoria: 'Nova feature', texto: 'Plano de Aula por disciplina (Graduado), com tópicos e alocação por arrastar-e-soltar na grade (Mestre).' },
      { categoria: 'Nova feature', texto: 'Sincronização dos tópicos no Portal do Aluno (PhD): "o que já vimos" e "o que vem por aí".' },
      { categoria: 'Melhoria', texto: 'Dashboard destaca o assunto/tópico da próxima aula.' },
      { categoria: 'Melhoria', texto: 'Agenda com alternância Calendário (5 semanas) / Detalhado (15 dias por turnos).' },
      { categoria: 'Nova feature', texto: 'Rodapé global e esta página de Novidades.' },
    ],
  },
  {
    versao: 'v0.3.0',
    data: '2026-07-03',
    titulo: 'Portal PhD & Gamificação',
    itens: [
      { categoria: 'Nova feature', texto: 'Portal do aluno por @username do professor + PIN da turma.' },
      { categoria: 'Nova feature', texto: 'Gamificação exclusiva do plano PhD, com pontuação base pelo andamento do curso.' },
      { categoria: 'Melhoria', texto: 'PINs de turma e de aluno visíveis para o professor repassar.' },
      { categoria: 'Correção', texto: 'Portal do aluno deixou de receber 403 ao carregar o painel.' },
    ],
  },
  {
    versao: 'v0.2.0',
    data: '2026-07-03',
    titulo: 'Alunos, Equipes & Planos',
    itens: [
      { categoria: 'Nova feature', texto: 'Gestão de equipes com arrastar-e-soltar e cargos atribuíveis aos membros.' },
      { categoria: 'Nova feature', texto: 'Pontuação customizável por turma (nome, rótulos, ranking on/off).' },
      { categoria: 'Melhoria', texto: 'Planos de assinatura com gating de recursos e upsell.' },
    ],
  },
  {
    versao: 'v0.1.0',
    data: '2026-07-02',
    titulo: 'MVP',
    itens: [
      { categoria: 'Nova feature', texto: 'Motor de agendamento orientado a regras (deslizamento e grade fixa).' },
      { categoria: 'Nova feature', texto: 'Turmas, agenda, exceções e férias.' },
      { categoria: 'Nova feature', texto: 'Portal do aluno com XP e ranking.' },
    ],
  },
];
