/* Missão · Matemática 07 · Análise combinatória (PFC, combinação, permutação)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-07'] = {
  id: 'mat-07',
  materia: 'mat',
  titulo: 'Análise combinatória (PFC, combinação, permutação)',
  gancho: 'Esqueça decorar dez fórmulas: decida primeiro se a ordem importa, depois conte pelas etapas.',
  minutos: 35,

  abertura: {
    incidencia: '≈ 4,1% das questões de Matemática (Nota 8/10 · Núcleo)',
    porque: 'Análise combinatória aparece de forma consistente no ENEM em situações de senhas, placas, rotas, escalação de equipes, formação de comissões, organização de filas e mesas. A prova não cobra identidades algébricas de fatoriais — ela testa se você sabe estruturar a contagem, lidar com <b>restrições</b> (elementos distintos, juntos ou separados) e distinguir quando a <b>ordem importa</b> ou não.',
    estudar: [
      'Princípio Fundamental da Contagem (PFC): multiplicar escolhas em etapas independentes',
      'Decisão central: a ordem altera o resultado? (PFC/Arranjo vs. Combinação)',
      'Combinação simples C(n, p) para grupos, comissões, duplas e jogos',
      'Permutação simples (n!) e permutação com restrição de bloco (elementos juntos)',
      'Permutação com repetição (anagramas e caminhos em malha) e permutação circular (n − 1)!'
    ],
    formulas: [
      ['PFC: m₁ × m₂ × … × mₖ', 'decisões sucessivas (comece sempre pela posição com restrição)'],
      ['C(n, p) = n! ÷ [p! · (n − p)!]', 'ordem NÃO importa (grupos, comissões, partidas)'],
      ['Pₙ = n!', 'trocar todos os n elementos distintos de posição'],
      ['Pₙᵃ,ᵇ = n! ÷ (a! · b! · …)', 'permutação com elementos repetidos (anagramas, malha)'],
      ['PCₙ = (n − 1)!', 'permutação circular (mesa redonda, roda, pulseira orientada)']
    ],
    napratica: 'Faça o teste da troca de nome: troque "Ana e Bruno" por "Bruno e Ana". Mudou o resultado (ex.: presidente e vice, senha AB e BA)? Use tracinhos (PFC). Continuou o mesmo grupo (ex.: dupla de trabalho, partida de xadrez)? Use Combinação.'
  },

  teoria: [
    {
      titulo: 'Princípio Fundamental da Contagem (PFC) e restrições',
      html: '<p>Se uma tarefa é realizada em etapas sucessivas — com <i>m</i> opções na 1ª etapa, <i>n</i> opções na 2ª etapa e assim por diante — o total de maneiras distintas de completá-la é o produto <b>m × n × …</b>. O PFC resolve praticamente todos os problemas de senhas, placas, códigos, cardápios e rotas sem precisar memorizar a fórmula de Arranjo.</p>' +
        '<div class="alerta"><b>Regra de ouro das restrições:</b> se uma posição tiver alguma exigência (por exemplo, "o código deve ser par" ou "não pode começar com zero"), <b>preencha essa posição primeiro</b>. Só depois preencha os outros tracinhos.</div>' +
        '<div class="exemplo"><b>Exemplo.</b> Quantos números pares de 3 algarismos distintos podem ser formados com {1, 2, 3, 4, 5}?<br>' +
        '• 1º passo (restrição — último dígito par): <b>2</b> opções (2 ou 4).<br>' +
        '• 2º passo (1º dígito, sem repetir o último): sobram <b>4</b> opções.<br>' +
        '• 3º passo (2º dígito, sem repetir os dois já usados): sobram <b>3</b> opções.<br>' +
        'Total = 4 × 3 × 2 = <b>24 números</b>.</div>' +
        '<p>Cuidado com a palavra <b>distintos</b>: sem ela, os algarismos ou letras podem se repetir (multiplicação com o mesmo número); com ela, a cada tracinho descontamos 1 opção já utilizada.</p>',
      guarde: 'Use tracinhos (PFC) sempre que a ordem importar. Preencha o tracinho com restrição antes de qualquer outro.'
    },
    {
      titulo: 'A grande decisão: a ordem importa? (PFC vs. Combinação)',
      html: '<p>O erro número 1 em combinatória é trocar Arranjo/PFC por Combinação (ou o contrário). Para decidir em 3 segundos, imagine um exemplo concreto e <b>inverta a ordem</b> dos elementos escolhidos:</p>' +
        '<table class="tab"><tr><th>Teste da inversão</th><th>O que usar</th><th>Exemplos clássicos</th></tr>' +
        '<tr><td>Trocar a ordem gera um resultado <b>diferente</b></td><td>PFC (tracinhos) ou Arranjo A(n, p)</td><td>Senha, placa, pódio (1º/2º/3º), presidente e vice, fila</td></tr>' +
        '<tr><td>Trocar a ordem gera o <b>mesmo</b> resultado</td><td>Combinação C(n, p) = n! ÷ [p!(n − p)!]</td><td>Comissão sem cargos, dupla, sorteio de mega-sena, apertos de mão, partidas</td></tr></table>' +
        '<p><b>Atalho rápido para calcular C(n, p):</b> abra <i>p</i> fatores decrescentes a partir de <i>n</i> no numerador e divida por <i>p!</i>. Exemplo: C(8, 3) = (8 × 7 × 6) ÷ (3 × 2 × 1) = 8 × 7 = <b>56</b>.</p>' +
        '<div class="exemplo"><b>Etapas combinadas.</b> Para escolher 2 homens entre 5 e 2 mulheres entre 4 para uma comissão, a ordem não importa dentro de cada grupo, mas você precisa realizar as duas escolhas (etapa 1 <b>E</b> etapa 2): C(5, 2) × C(4, 2) = 10 × 6 = <b>60 comissões</b>.</div>',
      guarde: 'Ordem importa → tracinhos (PFC). Ordem não importa → Combinação (divide por p! para eliminar as repetições de ordem).'
    },
    {
      titulo: 'Permutações: simples, com bloco, com repetição e circular',
      html: '<p>Permutar é reorganizar <b>todos</b> os elementos disponíveis. Conforme a situação, há quatro variações que caem no ENEM:</p>' +
        '<table class="tab"><tr><th>Tipo</th><th>Fórmula</th><th>Como reconhecer</th></tr>' +
        '<tr><td>Simples</td><td>Pₙ = n!</td><td>Fila ou prateleira com n objetos todos diferentes</td></tr>' +
        '<tr><td>Com bloco ("juntos")</td><td>(blocos)! × (dentro do bloco)!</td><td>"A e B devem ficar lado a lado" → amarre-os como 1 objeto e depois permute dentro do bloco</td></tr>' +
        '<tr><td>Com repetição</td><td>n! ÷ (a! · b! · …)</td><td>Anagramas com letras repetidas (ex.: BANANA) ou caminhos mínimos em grade (L, L, L, N, N)</td></tr>' +
        '<tr><td>Circular</td><td>PCₙ = (n − 1)!</td><td>Pessoas ao redor de uma mesa redonda ou roda onde rotações contam como a mesma disposição</td></tr></table>' +
        '<div class="exemplo"><b>Por que a circular é (n − 1)!?</b> Numa mesa redonda sem cadeiras numeradas, girar todo mundo uma cadeira para a direita não muda quem está ao lado de quem. Fixamos 1 pessoa como referência e permutamos as outras (n − 1) ao redor dela.</div>' +
        '<p><b>Atalho para "separados" (não adjacentes):</b> calcule <b>Total − Juntos</b>. É mais rápido e menos sujeito a erro do que tentar posicionar cada pessoa diretamente.</p>',
      guarde: 'Juntos = amarre em bloco e multiplique pela permutação interna. Separados = Total − Juntos. Repetidos = divida pelos fatoriais das repetições. Circular = (n − 1)!.'
    }
  ],

  dica: {
    itens: [
      ['Teste da troca antes de escrever fórmula', 'Escreva dois nomes: "Ana e Bia" é igual a "Bia e Ana"? Se for igual, Combinação. Se mudar o cargo, o lugar ou o código, tracinhos (PFC).'],
      ['Nunca calcule fatorial gigante', 'Em C(10, 3) ou P₇⁴,³, sempre corte o maior fatorial de baixo com o de cima antes de multiplicar. Conta pequena significa menos erro aritmético.'],
      ['Malha quadriculada = anagrama', 'Ir do ponto A ao ponto B dando 4 passos para o Leste (L) e 3 para o Norte (N) é apenas permutar LLLLNNN: 7! ÷ (4! · 3!) = 35 caminhos.'],
      ['Zero conta como algarismo par!', 'Em problemas de senhas e códigos numéricos, os algarismos pares são 5: {0, 2, 4, 6, 8}. Esquecer o zero é uma das fontes mais comuns de erro em PFC.']
    ],
    mnemonico: 'Ordem importa? Traço! Não importa? Combina! Repete? Divide! Em roda? Tira um!',
    mnemonicoNota: 'Resumo em 4 passos para classificar qualquer questão de combinatória em segundos.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um aplicativo bancário gera códigos de verificação compostos por 4 caracteres: as 2 primeiras posições são ocupadas por vogais distintas escolhidas no conjunto {A, E, I, O, U} e as 2 últimas posições são ocupadas por algarismos pares distintos escolhidos no conjunto {0, 2, 4, 6, 8}.</p><p>Quantos códigos diferentes podem ser gerados por esse aplicativo?</p>',
        alternativas: { A: '100', B: '240', C: '400', D: '500', E: '625' },
        correta: 'C'
      },
      passos: [
        'Em códigos e senhas, a <b>ordem importa</b> (AE02 é diferente de EA20). Use o PFC com 4 tracinhos.',
        'Posições das vogais (distintas entre 5 opções): <b>5</b> escolhas para a 1ª e <b>4</b> para a 2ª → 5 × 4 = 20.',
        'Posições dos algarismos pares (distintos entre 5 opções — incluindo o 0!): <b>5</b> escolhas para o 1º e <b>4</b> para o 2º → 5 × 4 = 20.',
        'Multiplique as etapas: 20 × 20 = <b>400 códigos</b>.'
      ],
      atalho: 'A alternativa E (625 = 5⁴) esquece a palavra "distintos"; a B (240 = 5 × 4 × 4 × 3) esquece que 0 é par; a A (100 = 10 × 10) usa Combinação onde a ordem importa.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma escola precisa formar uma comissão de 4 representantes para organizar a feira de ciências, escolhendo entre 6 estudantes do 2º ano e 4 estudantes do 3º ano. A comissão deve conter exatamente 2 estudantes do 2º ano e 2 estudantes do 3º ano.</p><p>De quantas maneiras distintas essa comissão pode ser formada?</p>',
        alternativas: { A: '21', B: '90', C: '180', D: '210', E: '360' },
        correta: 'B'
      },
      passos: [
        'Todos os membros têm a mesma função ("representantes"), logo a <b>ordem não importa</b> → Combinação.',
        'Escolher 2 entre 6 do 2º ano: C(6, 2) = (6 × 5) ÷ 2 = <b>15</b>.',
        'Escolher 2 entre 4 do 3º ano: C(4, 2) = (4 × 3) ÷ 2 = <b>6</b>.',
        'Como a comissão exige as duas seleções (2º ano <b>E</b> 3º ano), multiplique: 15 × 6 = <b>90</b>.'
      ],
      atalho: 'A alternativa A (21 = 15 + 6) soma em vez de multiplicar; a D (210 = C(10,4)) ignora a exigência de 2 de cada série; a E (360 = 30 × 12) usa Arranjo em vez de Combinação.'
    }
  ],

  pegadinhas: [
    ['Somar quando deveria multiplicar (ou multiplicar quando deveria somar)', 'Etapas que ocorrem juntas ("E") multiplicam. Casos separados que se excluem ("OU": comissão com 2 ou 3 mulheres) somam. Leia o conectivo lógico da frase antes de operar.'],
    ['Esquecer de permutar dentro do bloco de elementos "juntos"', 'Amarrar 2 livros juntos reduz 5 objetos para 4 blocos (4! = 24), mas os 2 livros também podem trocar de lugar entre si (× 2! = 48). Se forem 3 juntos, multiplique por 3! = 6.'],
    ['Tratar grupo/partida como arranjo', 'Num campeonato em turno único, o jogo "Time A × Time B" é o mesmo que "Time B × Time A". Fazer 9 × 8 = 72 conta cada jogo duas vezes (turno e returno); o correto é dividir por 2! = 36.'],
    ['Aplicar n! em mesa circular sem descontar rotações', 'Em fila, girar todos um passo para o lado gera outra fila. Em mesa circular sem cadeiras identificadas, girar todo mundo gera a mesma configuração — por isso o total é (n − 1)!, e não n!.']
  ],

  checagem: [
    'Fiz o teste da troca para decidir entre PFC/Arranjo e Combinação?',
    'Preenchi primeiro a posição que tem restrição (par, distinto, não zero)?',
    'Se amarrei elementos juntos em um bloco, multipliquei pela permutação interna do bloco?',
    'Se há elementos idênticos ou mesa circular, dividi pelas repetições ou usei (n − 1)!?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Para ir da cidade A até a cidade C passando obrigatoriamente pela cidade B, um motorista dispõe de 5 rodovias distintas entre A e B e de 3 rodovias distintas entre B e C. Ele fará o percurso de ida (A → B → C) e o de volta (C → B → A) no mesmo dia, sem utilizar na volta nenhuma rodovia já percorrida na ida.</p><p>De quantas maneiras distintas esse motorista pode realizar o trajeto completo de ida e volta?</p>',
      alternativas: { A: '15', B: '30', C: '90', D: '120', E: '225' },
      correta: 'D',
      comentario: 'Pelo PFC, temos 4 etapas sucessivas: ida A → B (5 opções), ida B → C (3 opções), volta C → B sem repetir a rodovia usada (3 − 1 = 2 opções) e volta B → A sem repetir a rodovia usada (5 − 1 = 4 opções). Total = 5 × 3 × 2 × 4 = 120 trajetos. A letra A (15) conta só a ida e a E (225 = 15 × 15) permite repetir as rodovias na volta.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um torneio escolar de xadrez reúne 9 estudantes. Na primeira fase da competição, cada estudante enfrenta todos os demais participantes exatamente uma vez.</p><p>Quantas partidas serão disputadas nessa primeira fase?</p>',
      alternativas: { A: '18', B: '36', C: '45', D: '72', E: '81' },
      correta: 'B',
      comentario: 'Cada partida é definida por uma dupla de jogadores, e enfrentar "Ana contra Bruno" é a mesma partida que "Bruno contra Ana" (a ordem não importa). Logo, usamos Combinação: C(9, 2) = (9 × 8) ÷ 2 = 36 partidas. A letra D (72 = 9 × 8) conta cada jogo duas vezes (como se houvesse turno e returno) e a E (81 = 9²) inclui partidas de um jogador contra si mesmo.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Cinco livros de disciplinas diferentes — Matemática, Física, Química, Biologia e História — serão organizados lado a lado em uma prateleira reta. Um estudante deseja que os livros de Matemática e Física fiquem <b>sempre juntos</b>, em qualquer ordem entre si.</p><p>De quantas maneiras diferentes esses cinco livros podem ser enfileirados na prateleira?</p>',
      alternativas: { A: '24', B: '36', C: '48', D: '72', E: '120' },
      correta: 'C',
      comentario: 'Amarre os livros de Matemática e Física em um bloco único: agora há 4 elementos para permutar ([Mat+Fís], Quí, Bio, His), o que dá 4! = 24 arranjos. Dentro do bloco, Matemática e Física podem trocar de posição de 2! = 2 maneiras (MF ou FM). Logo, o total é 24 × 2 = 48. A letra A (24) esquece de permutar o bloco internamente, a D (72 = 120 − 48) calcula os casos separados e a E (120 = 5!) ignora a restrição.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma simulação em malha quadriculada, um robô parte do ponto inicial e precisa alcançar a estação de recarga executando exatamente 4 deslocamentos para o Leste (L) e 3 deslocamentos para o Norte (N), em qualquer sequência, como L-N-L-L-N-N-L.</p><p>Quantos caminhos mínimos diferentes o robô pode percorrer até a estação de recarga?</p>',
      alternativas: { A: '35', B: '42', C: '144', D: '210', E: '5 040' },
      correta: 'A',
      comentario: 'Cada caminho corresponde a um anagrama da sequência LLLLNNN (7 movimentos no total, com 4 repetições de L e 3 repetições de N). Aplicando permutação com repetição: P₇⁴,³ = 7! ÷ (4! · 3!) = (7 × 6 × 5) ÷ (3 × 2 × 1) = 35 caminhos. A letra D (210 = 7!/4!) esquece de dividir por 3! e a E (5 040 = 7!) trata os 7 movimentos como todos distintos.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Seis colegas — entre eles os irmãos Lucas e Marina — vão se sentar ao redor de uma mesa circular com 6 cadeiras igualmente espaçadas para discutir um projeto. Duas disposições são consideradas iguais se puderem ser obtidas uma da outra por rotação da mesa. Sabendo que Lucas e Marina combinam de <b>não</b> se sentar em cadeiras adjacentes (lado a lado), de quantas maneiras distintas o grupo pode se acomodar?</p>',
      alternativas: { A: '24', B: '36', C: '48', D: '60', E: '72' },
      correta: 'E',
      comentario: 'Primeiro calcule o total de permutações circulares de 6 pessoas: PC₆ = (6 − 1)! = 5! = 120. Agora calcule em quantas disposições Lucas e Marina ficam juntos: amarre-os em 1 bloco, formando 5 elementos na mesa circular → PC₅ = (5 − 1)! = 4! = 24, multiplicado por 2! = 2 (troca entre Lucas e Marina) = 48. Subtraindo do total: 120 − 48 = 72 disposições separados. Conferência direta: fixe Lucas em uma cadeira; sobram 3 cadeiras não adjacentes para Marina e 4! = 24 modos para os demais → 3 × 24 = 72. A letra C (48) conta os casos juntos em vez de separados.'
    }
  ]
};
