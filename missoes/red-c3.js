/* Missão · Redação C3 · Argumentação
   Roteiro baseado na apostila de referência, com texto e exercícios próprios.
   Os temas citados são temas oficiais do ENEM; os trechos foram escritos para o site. */
window.MISSOES = window.MISSOES || {};
window.MISSOES['red-c3'] = {
  id: 'red-c3',
  materia: 'red',
  titulo: 'C3 · Argumentação',
  gancho: 'Montar um raciocínio que o leitor consegue acompanhar, do começo ao fim.',
  minutos: 30,

  abertura: {
    incidencia: 'Vale até 200 pontos, e é onde se separa 160 de 200',
    porque: 'A Matriz do Inep descreve esta competência com quatro verbos: <b>selecionar, relacionar, organizar e interpretar</b> informações, fatos e opiniões em defesa de um ponto de vista. Selecionar é escolher o que entra. Relacionar é conectar uma ideia à outra. Organizar é decidir a ordem. Interpretar é dizer o que o dado significa para o seu argumento, e é o verbo que a maioria esquece.',
    estudar: [
      'Projeto de texto: o planejamento que o corretor enxerga',
      'Uma ideia por parágrafo',
      'Os cinco caminhos para desenvolver um argumento',
      'Interpretar o dado, em vez de só citar',
      'Fechar cada parágrafo retomando a tese'
    ],
    formulas: [
      ['tese + 2 argumentos', 'anunciados já na introdução'],
      ['1 parágrafo = 1 ideia', 'desenvolvida até o fim'],
      ['dado + "isso mostra que…"', 'seleção com interpretação']
    ],
    napratica: 'Nas redações nota 1000 publicadas pelo Inep, a introdução anuncia as duas causas que os dois parágrafos seguintes desenvolvem, uma em cada. O corretor enxerga a estratégia, e é isso que a escada chama de autoria.'
  },

  teoria: [
    {
      titulo: 'Projeto de texto: o que separa 160 de 200',
      html: '<p><b>Projeto de texto</b> é o planejamento que acontece antes da escrita e que o corretor percebe lendo o resultado: quais argumentos entram, em que ordem e por quê. A diferença entre "indícios de autoria" (160) e "autoria" (200) está aí, e não na beleza das frases.</p>' +
        '<table class="tab"><tr><th>Nota</th><th>O que o texto faz</th></tr>' +
        '<tr><td>200</td><td>informações relacionadas ao tema, consistentes e organizadas, <b>configurando autoria</b></td></tr>' +
        '<tr><td>160</td><td>organizadas, com <b>indícios</b> de autoria</td></tr>' +
        '<tr><td>120</td><td>limitadas aos argumentos dos textos motivadores, pouco organizadas</td></tr>' +
        '<tr><td>80</td><td>desorganizadas ou contraditórias</td></tr>' +
        '<tr><td>40</td><td>pouco relacionadas ao tema, sem defesa de ponto de vista</td></tr>' +
        '<tr><td>0</td><td>não relacionadas ao tema</td></tr></table>' +
        '<div class="exemplo"><b>Introdução com projeto visível (tema ENEM 2023):</b> "…Assim, a naturalização do cuidado como tarefa feminina e a ausência de políticas públicas de apoio mantêm esse trabalho invisível." O leitor já sabe: o 1º desenvolvimento fala da naturalização, e o 2º, das políticas públicas.</div>',
      guarde: 'Anuncie os dois argumentos na introdução e desenvolva um em cada parágrafo, na mesma ordem.'
    },
    {
      titulo: 'Como desenvolver um argumento',
      html: '<p>Desenvolver é explicar o que você apresentou. Um bom parágrafo costuma escolher <b>um caminho</b> e ir até o fim:</p>' +
        '<table class="tab"><tr><th>Caminho</th><th>Funciona melhor quando…</th></tr>' +
        '<tr><td>Exemplo</td><td>a ideia é abstrata e precisa de um caso concreto</td></tr>' +
        '<tr><td>Dado ou estatística</td><td>o leitor pode duvidar do tamanho do problema</td></tr>' +
        '<tr><td>Comparação</td><td>outro país, época ou setor já enfrentou a mesma questão</td></tr>' +
        '<tr><td>Definição</td><td>o termo central admite mais de uma leitura</td></tr>' +
        '<tr><td>Analogia</td><td>o mecanismo é difícil de enxergar sem um paralelo</td></tr></table>' +
        '<p><b>Estrutura de um parágrafo de desenvolvimento:</b></p><ol>' +
        '<li><b>Tópico frasal:</b> a ideia do parágrafo, ligada à tese.</li>' +
        '<li><b>Repertório:</b> o fato, dado, lei ou autor, apresentado.</li>' +
        '<li><b>Interpretação:</b> o que isso mostra sobre o tema.</li>' +
        '<li><b>Fecho:</b> uma frase curta que retoma a tese.</li></ol>',
      guarde: 'Informação sem desenvolvimento é ponto perdido. Um dado solto pesa contra, porque mostra seleção sem interpretação.'
    },
    {
      titulo: 'Interpretar: a ponte entre o dado e a conclusão',
      html: '<p>O dado sozinho não argumenta. Ele precisa de uma ponte que diga <b>o que ele prova</b> sobre o tema.</p>' +
        '<div class="alerta"><b>Sem interpretação:</b> "Segundo o IBGE, as mulheres dedicam quase o dobro de horas que os homens aos afazeres domésticos. Portanto, o trabalho de cuidado é invisível."</div>' +
        '<div class="exemplo"><b>Com interpretação:</b> "Segundo o IBGE, as mulheres dedicam quase o dobro de horas que os homens aos afazeres domésticos. <b>Essa diferença revela que</b> o cuidado é tratado como obrigação natural feminina, e não como trabalho: por isso não é remunerado, não entra nas estatísticas econômicas e raramente é dividido. Dessa forma, a naturalização do cuidado mantém sua invisibilidade."</div>' +
        '<p>O segundo parágrafo usa o mesmo dado, mas explica o mecanismo (naturalização → não é visto como trabalho → não é medido nem pago) e fecha retomando a tese.</p>' +
        '<p><b>Cuidado com dado inventado.</b> Se você não lembra o número com segurança, escreva a ideia sem o número. Um dado errado chama mais atenção do que a falta dele.</p>',
      guarde: 'Depois de todo dado, escreva uma frase que comece com "isso mostra que" ou "essa realidade revela".'
    }
  ],

  dica: {
    itens: [
      ['Uma ideia por parágrafo', 'Se você consegue resumir o mesmo parágrafo em duas frases diferentes, ele tem duas ideias e desenvolve mal as duas.'],
      ['Puxe o fio da introdução até a conclusão', 'Releia a introdução depois de terminar. Se a conclusão não responde ao que ela prometeu, o projeto de texto quebrou no meio.'],
      ['Cada parágrafo fecha o que abriu', 'Termine o desenvolvimento retomando a tese em uma frase curta. Isso obriga você a checar se o meio sustenta o começo.'],
      ['Repertório seu, não da prova', 'Parafrasear os textos motivadores trava a nota em 120. Todo mundo leu os mesmos textos, e o corretor não encontra nada seu ali.']
    ],
    mnemonico: 'Dado sem interpretação não conta ponto.',
    mnemonicoNota: 'Selecionar, relacionar, organizar e interpretar: o último verbo é o que a maioria esquece.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'Tema ENEM 2017 · trecho escrito para o exercício',
        enunciado: '<p>Tema: <b>"Desafios para a formação educacional de surdos no Brasil"</b>. Tese: a formação dos surdos é prejudicada pela falta de professores fluentes em Libras. Leia o parágrafo:</p><blockquote>Em primeiro lugar, faltam professores que saibam Libras nas escolas brasileiras. Os docentes não dominam a língua de sinais, e por isso os alunos surdos não conseguem aprender. Dessa forma, a ausência de profissionais capacitados em Libras prejudica a educação dessas pessoas.</blockquote><p>Qual é o problema do parágrafo?</p>',
        alternativas: {
          A: 'Foge do tema da redação.',
          B: 'Contradiz a tese anunciada.',
          C: 'Usa repertório de forma genérica.',
          D: 'Repete a tese três vezes, sem trazer fato, dado, lei ou exemplo.',
          E: 'Não usa nenhum conectivo.'
        },
        correta: 'D'
      },
      passos: [
        'A tese foi dada: a falta de professores fluentes em Libras prejudica a formação dos surdos.',
        'Procure no parágrafo alguma informação nova: lei, dado, autor, caso concreto, comparação. <b>Não há nenhuma.</b>',
        'As três frases dizem a mesma coisa com palavras diferentes: faltam professores com Libras → os alunos não aprendem → falta de profissionais prejudica.',
        'É argumento que <b>repete a tese</b>. O parágrafo parece maior e argumenta o mesmo tanto que antes.'
      ],
      atalho: 'A alternativa E é a armadilha: os conectivos ("Em primeiro lugar", "por isso", "Dessa forma") estão lá, e a coesão está boa. Uma versão desenvolvida citaria, por exemplo, a Lei 10.436/2002, que reconhece a Libras como meio legal de comunicação, e explicaria a distância entre a lei e a sala de aula.'
    },
    {
      questao: {
        ano: 'Projeto de texto · trecho escrito para o exercício',
        enunciado: '<p>Uma introdução anuncia: "Esse problema decorre da <b>falta de fiscalização</b> e da <b>desinformação da população</b>". Os dois parágrafos de desenvolvimento tratam, respectivamente, da <b>falta de investimento em escolas</b> e do <b>papel das redes sociais</b>.</p><p>Qual é o efeito disso na C3?</p>',
        alternativas: {
          A: 'Nenhum, porque os parágrafos estão bem escritos.',
          B: 'O texto perde pontos na C1, por escolha vocabular.',
          C: 'O projeto de texto quebra: a introdução promete uma coisa e o desenvolvimento entrega outra, e o corretor não enxerga a estratégia.',
          D: 'A redação é zerada por fuga ao tema.'
        },
        correta: 'C'
      },
      passos: [
        'Compare o que a introdução <b>promete</b> com o que os parágrafos <b>entregam</b>.',
        'Prometido: fiscalização e desinformação. Entregue: investimento em escolas e redes sociais.',
        'Redes sociais até se aproximam de desinformação, mas a fiscalização desapareceu, e a escola apareceu do nada.',
        'O raciocínio não se acompanha: é o oposto de projeto de texto. A nota sai do degrau de "autoria".'
      ],
      atalho: 'Escreva os dois argumentos no rascunho <b>antes</b> da introdução e copie-os para ela no fim. Assim a promessa e a entrega são sempre as mesmas.'
    }
  ],

  pegadinhas: [
    ['Argumento que repete a tese', 'O parágrafo reafirma a introdução trocando o vocabulário. Não entra fato, exemplo, dado nem comparação. O texto parece maior e argumenta nada.'],
    ['Ideia presa ao texto motivador', 'Parafrasear o que já estava impresso na prova. O corretor não encontra nada seu ali, e o teto cai para 120.'],
    ['Parágrafo que abre uma ideia e não fecha', 'Você apresenta um fato, começa a explicar e muda de assunto. O leitor precisa completar a lacuna sozinho, e a escada chama isso de informação desorganizada.'],
    ['Dado solto', 'Um número verdadeiro, mas sem ponte com a conclusão. Mostra que você selecionou, mas não interpretou.']
  ],
  checagem: [
    'A introdução anuncia os dois argumentos?',
    'Cada parágrafo tem uma ideia só, desenvolvida até o fim?',
    'Todo dado tem uma frase dizendo o que ele mostra?',
    'Cada desenvolvimento fecha retomando a tese?'
  ],

  praticar: [
    {
      ano: 'Diagnóstico · Tema ENEM 2023',
      enunciado: '<p>Qual o problema deste trecho?</p><blockquote>O desemprego no Brasil atinge milhões de pessoas, segundo o IBGE. Portanto, é preciso reconhecer o trabalho de cuidado realizado pelas mulheres.</blockquote>',
      alternativas: {
        A: 'Dado apresentado sem interpretação que o ligue à conclusão.',
        B: 'Ausência total de repertório.',
        C: 'Uso incorreto da conjunção "portanto" segundo a norma culta.',
        D: 'Fuga completa ao tema.'
      },
      correta: 'A',
      comentario: 'O dado existe (há repertório), mas fala de desemprego, e a conclusão fala de trabalho de cuidado. Falta a ponte entre as duas ideias. Não é problema de norma culta: é de interpretação, que é C3.'
    },
    {
      ano: 'Diagnóstico · desenvolvimento',
      enunciado: '<p>Tese: <b>"o acesso ao cinema no Brasil é desigual porque as salas se concentram nas regiões centrais das grandes cidades"</b>. Qual caminho de desenvolvimento é mais adequado para provar o tamanho desse problema a um leitor que duvida dele?</p>',
      alternativas: {
        A: 'Definição do que é cinema.',
        B: 'Dado ou estatística sobre a quantidade de municípios sem sala de cinema.',
        C: 'Analogia entre o cinema e um livro.',
        D: 'Narração da primeira ida do autor ao cinema.'
      },
      correta: 'B',
      comentario: 'Quando o leitor pode duvidar do tamanho do problema, o caminho mais forte é o dado. Definir cinema não prova desigualdade, e a narração pessoal não mostra a escala do problema.'
    },
    {
      ano: 'Diagnóstico · projeto de texto',
      enunciado: '<p>Um aluno escreveu um parágrafo de desenvolvimento que começa falando da falta de saneamento, passa para a violência urbana e termina com a crise do transporte público. Cada frase, isolada, está correta.</p><p>Como a C3 enxerga esse parágrafo?</p>',
      alternativas: {
        A: 'Muito bem, porque traz muitas informações.',
        B: 'Como informação desorganizada: são três ideias abertas e nenhuma desenvolvida.',
        C: 'Como tangenciamento, que zera a C3.',
        D: 'Como problema só de coesão (C4).'
      },
      correta: 'B',
      comentario: 'Um parágrafo com três ideias desenvolve mal as três. A escada da C3 cobra informações "organizadas"; aqui elas estão empilhadas. Mais informação não é mais nota.'
    },
    {
      ano: 'Diagnóstico · escada da C3',
      enunciado: '<p>Uma redação tem tese clara, dois argumentos bem desenvolvidos, mas todo o conteúdo vem de paráfrases dos textos motivadores da prova. Em que degrau ela tende a ficar na C3?</p>',
      alternativas: { A: '200', B: '160', C: '120', D: '0' },
      correta: 'C',
      comentario: 'A escada diz: informações "limitadas aos argumentos dos textos motivadores" travam em 120. Sem repertório próprio, não há indícios de autoria para subir a 160.'
    },
    {
      ano: 'Diagnóstico · consistência argumentativa',
      enunciado: '<p>Tema: <b>"Caminhos para combater a intolerância religiosa no Brasil"</b>. Leia o trecho de um parágrafo de desenvolvimento:</p><blockquote>O Estado brasileiro é laico, o que garante a liberdade de crença a todos os cidadãos, independentemente da religião. Por isso, para evitar conflitos nas escolas públicas, o ideal seria proibir qualquer menção a matrizes religiosas minoritárias em sala de aula e ensinar apenas os valores da religião majoritária no país.</blockquote><p>Qual é a principal falha desse trecho na avaliação da C3?</p>',
      alternativas: {
        A: 'Ausência de conectivo conclusivo entre o primeiro e o segundo períodos.',
        B: 'Excesso de exemplos concretos que tornam o parágrafo longo demais.',
        C: 'Repetição literal da mesma frase sem acréscimo de informações.',
        D: 'Contradição interna: a segunda frase nega o princípio da laicidade e da liberdade de crença defendido na primeira.'
      },
      correta: 'D',
      comentario: 'A primeira frase invoca o Estado laico e a liberdade de crença igualitária, mas a segunda usa "Por isso" para defender o oposto (proibir matrizes minoritárias e privilegiar a majoritária). A contradição quebra a coerência argumentativa e derruba a C3 para o nível de informações contraditórias (além de ferir direitos humanos se levada à proposta).'
    }
  ]
};
