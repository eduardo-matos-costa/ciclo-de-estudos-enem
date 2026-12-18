/* Missão · Química 01 · Tabela periódica e terras raras
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-01'] = {
  id: 'qui-01',
  materia: 'qui',
  titulo: 'Tabela periódica e terras raras',
  gancho: 'Por que dois elementos se comportam igual, e como prever isso sem decorar os 118.',
  minutos: 35,

  abertura: {
    incidencia: 'O ENEM não entrega a tabela periódica desde 2015: a geografia dela precisa estar na cabeça',
    porque: 'A prova não pede para decorar massa atômica, porque todo número que a conta precisa vem no enunciado. O que ela cobra é a posição: onde fica cada família e para que lado cresce cada propriedade. Os contextos se repetem: gás nobre quebrando a regra do octeto, eletronegatividade decidindo se a ligação é iônica, elemento estratégico (nióbio, terras raras) servindo de cenário e metal pesado em contexto ambiental.',
    estudar: [
      'As duas âncoras de canto: flúor e frâncio',
      'Achar período, bloco e grupo pela configuração eletrônica',
      'Eletronegatividade e o caráter iônico de uma ligação',
      'O que são as terras raras e por que é difícil separá-las',
      'As famílias e a coluna de cada uma'
    ],
    formulas: [
      ['período', 'maior nível ocupado (e não o último subnível)'],
      ['bloco s', 'grupo = elétrons no ns'],
      ['bloco p', 'grupo = 12 + elétrons no np'],
      ['bloco d', 'grupo = elétrons no ns + elétrons no (n−1)d'],
      ['caráter iônico', 'cresce com a diferença de eletronegatividade']
    ],
    napratica: 'A questão do nióbio e do tântalo parece mitologia grega e se resolve com uma frase: mesmo grupo, mesma química.'
  },

  teoria: [
    {
      titulo: 'Como a tabela está organizada',
      html: '<p>Os 118 elementos estão em ordem de <b>número atômico</b> (quantidade de prótons), e não de massa. Foi Moseley, em 1913, quem trocou o critério e acabou com as inversões que Mendeleev precisava forçar.</p>' +
        '<ul><li><b>Período</b> (linha): o número de camadas ocupadas.</li><li><b>Grupo</b> (coluna): elementos com a mesma configuração de valência. É isso que dá química parecida, e é essa a resposta quando a prova pergunta por que dois elementos se comportam igual.</li><li><b>Bloco</b>: o subnível onde entra o último elétron. Bloco s nos grupos 1 e 2, p nos grupos 13 a 18, d nos de transição, f nos lantanídeos e actinídeos.</li></ul>' +
        '<p class="q-eq">1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p</p>' +
        '<p class="mute">Ordem de preenchimento (diagrama de Pauling). Cabem 2 elétrons no s, 6 no p, 10 no d e 14 no f.</p>' +
        '<div class="exemplo"><b>Ferro, Z = 26:</b> 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶. Maior nível = 4, então 4º período. Último subnível = d, então bloco d. Grupo = 2 (do 4s) + 6 (do 3d) = <b>grupo 8</b>.</div>',
      guarde: 'Período é o número de camadas, não o número do último subnível. O ferro termina em 3d e é do 4º período.'
    },
    {
      titulo: 'Propriedades periódicas: decore dois elementos, não seis setas',
      html: '<p>Todas as propriedades vêm de uma causa só: a força com que o núcleo segura o elétron mais externo. Descendo no grupo, entra uma camada nova e o elétron fica mais longe, então a atração cai. Indo para a direita no período, entram prótons, mas o elétron novo fica na mesma camada, então a atração sobe e o átomo encolhe.</p>' +
        '<table class="tab"><tr><th>Propriedade</th><th>Cresce para</th><th>Campeão</th></tr>' +
        '<tr><td>Raio atômico</td><td>baixo e esquerda</td><td>frâncio</td></tr>' +
        '<tr><td>Caráter metálico</td><td>baixo e esquerda</td><td>frâncio</td></tr>' +
        '<tr><td>Energia de ionização</td><td>cima e direita</td><td>hélio</td></tr>' +
        '<tr><td>Eletronegatividade</td><td>cima e direita</td><td>flúor (3,98)</td></tr>' +
        '<tr><td>Afinidade eletrônica</td><td>cima e direita</td><td>cloro</td></tr>' +
        '<tr><td>Densidade</td><td>bordas para o centro</td><td>ósmio</td></tr></table>' +
        '<p><b>As duas âncoras:</b> o <b>flúor</b>, no canto superior direito, é campeão de tudo que significa <i>puxar</i> elétron. O <b>frâncio</b>, no canto inferior esquerdo, é campeão de tudo que significa <i>soltar</i> elétron e ser grande. Gases nobres ficam fora da comparação de eletronegatividade.</p>' +
        '<p>Na ligação, o que decide é a <b>diferença</b> de eletronegatividade: quanto maior, mais iônica. Metal alcalino com oxigênio ou halogênio é o caso mais iônico.</p>',
      guarde: 'Diante de qualquer propriedade, pergunte se ela é de puxar ou de soltar elétron. A direção aparece sozinha.'
    },
    {
      titulo: 'Terras raras: nem terras, nem raras',
      html: '<p>Pela IUPAC são <b>17 elementos</b>: os 15 lantanídeos (do lantânio ao lutécio) mais o escândio e o ítrio, que formam íons 3+ de tamanho parecido e aparecem nos mesmos minérios.</p>' +
        '<p>O nome erra duas vezes. "Terra" era como se chamava óxido na nomenclatura antiga. E elas não são raras: o cério é mais abundante na crosta que o cobre. O difícil é <b>separar</b> uma da outra, porque todas formam íons 3+ quase do mesmo tamanho.</p>' +
        '<p>A causa é a <b>contração lantanídica</b>: ao longo da série, o elétron novo entra no subnível 4f, que é interno e protege mal. O núcleo ganha prótons sem compensação e o raio encolhe aos poucos do lantânio ao lutécio. O efeito chega aos vizinhos: zircônio e háfnio, e nióbio e tântalo, ficaram com raios quase iguais e foram confundidos por décadas.</p>' +
        '<div class="exemplo"><b>Contexto que cai.</b> Segundo o Serviço Geológico dos EUA (fevereiro de 2026), o Brasil tem cerca de 11 milhões de toneladas de reservas de terras raras, o 2º maior volume do mundo, atrás da China, e produz perto de 0,5% do total global. Muita reportagem ainda repete o número antigo, 21 milhões.</div>' +
        '<p>Não confunda <b>mineral crítico</b> com terra rara: lítio, nióbio, grafite e cobalto são críticos, mas nenhum é terra rara. Os actinídeos também não entram na lista.</p>',
      guarde: 'Terra rara é fácil de achar. O caro é separar uma da outra.'
    }
  ],

  dica: {
    itens: [
      ['As duas âncoras de canto', 'Flúor puxa, frâncio solta. Densidade e ponto de fusão não seguem os cantos: apontam para o miolo da tabela.'],
      ['O raio manda em tudo', 'Elétron longe do núcleo sai fácil e é mal segurado. Raio grande significa energia de ionização baixa e eletronegatividade baixa.'],
      ['Posição em dez segundos', 'Distribua pelo diagrama de Pauling: o maior nível dá o período, o último subnível dá o bloco, e os elétrons de valência dão o grupo.'],
      ['Desconfie do mais famoso', 'Maior energia de ionização é do hélio, maior afinidade é do cloro, mais denso é o ósmio. Quando a alternativa traz o nome mais conhecido, confira.']
    ],
    mnemonico: 'Bela Magra Casou com Estrangeiro Barrigudo e Rabugento.',
    mnemonicoNota: 'Berílio, magnésio, cálcio, estrôncio, bário e rádio: a coluna 2 na ordem.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2018',
        enunciado: '<p>Na mitologia grega, Nióbia era a filha de Tântalo, dois personagens conhecidos pelo sofrimento. O elemento químico de número atômico (Z) igual a 41 tem propriedades químicas e físicas tão parecidas com as do elemento de número atômico 73 que chegaram a ser confundidos. Por isso, em homenagem a esses dois personagens da mitologia grega, foi conferido a esses elementos os nomes de nióbio (Z = 41) e tântalo (Z = 73). Esses dois elementos químicos adquiriram grande importância econômica na metalurgia, na produção de supercondutores e em outras aplicações na indústria de ponta, exatamente pelas propriedades químicas e físicas comuns aos dois.</p><p>A importância econômica e tecnológica desses elementos, pela similaridade de suas propriedades químicas e físicas, deve-se a</p>',
        alternativas: { A: 'terem elétrons no subnível f.', B: 'serem elementos de transição interna.', C: 'pertencerem ao mesmo grupo na tabela periódica.', D: 'terem seus elétrons mais externos nos níveis 4 e 5, respectivamente.', E: 'estarem localizados na família dos alcalinos terrosos e alcalinos, respectivamente.' },
        correta: 'C'
      },
      passos: [
        'Química parecida sempre vem da <b>mesma configuração de valência</b>, ou seja, do mesmo grupo.',
        'Confirme: nióbio no 5º período e tântalo no 6º, os dois no <b>grupo 5</b>, bloco d.',
        'Descarte B: nenhum dos dois é de transição interna (bloco f). Descarte A: o nióbio nem tem elétron em f.',
        'Descarte D, que confunde período com grupo, e E, que os coloca em famílias do bloco s.'
      ],
      atalho: 'Pergunta de "por que se parecem" = mesmo grupo. Aqui a semelhança é reforçada pela contração lantanídica.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Os solos amazônicos, ricos em silicato, não são apropriados para o cultivo por serem incapazes de reter nutrientes. Contudo, descobertas arqueológicas têm demonstrado que os antigos habitantes da Amazônia dominavam a técnica de preparo de um insumo agrícola natural, denominado terra preta.</p><p>Admite-se que o efeito do biocarvão na fertilização do solo estava, em parte, relacionado à presença de grupos orgânicos do tipo carboxilato em sua superfície, carregados negativamente. Esses grupos atraem íons positivos necessários como nutrientes, tais quais os provenientes do potássio, do cálcio e do magnésio, além de micronutrientes, como zinco e ferro. Essa ligação no solo fertilizado é predominantemente iônica. De acordo com a escala de Pauling, a eletronegatividade do elemento oxigênio é igual a 3,44.</p><table class="q-tab"><tr><th>Elemento</th><th>K</th><th>Ca</th><th>Mg</th><th>Zn</th><th>Fe</th></tr><tr><td>Eletronegatividade</td><td>0,82</td><td>1,00</td><td>1,31</td><td>1,65</td><td>1,83</td></tr></table><p>O cátion que resultará em uma interação de maior caráter iônico com o ânion carboxilato será aquele proveniente do elemento</p>',
        alternativas: { A: 'potássio.', B: 'cálcio.', C: 'magnésio.', D: 'zinco.', E: 'ferro.' },
        correta: 'A'
      },
      passos: [
        'Caráter iônico cresce com a <b>diferença de eletronegatividade</b> entre os átomos ligados.',
        'O carboxilato prende o metal pelo <b>oxigênio</b> (3,44, dado no enunciado).',
        'Diferenças: K 2,62 · Ca 2,44 · Mg 2,13 · Zn 1,79 · Fe 1,61.',
        'A maior é a do potássio.'
      ],
      atalho: 'Sem conta: o potássio é o alcalino da lista, o mais perto do frâncio, portanto o mais eletropositivo.'
    }
  ],

  pegadinhas: [
    ['Usar a seta do raio para comparar íons', 'Sódio é maior que cloro como átomo. Mas o cátion Na⁺ é muito menor que o ânion Cl⁻: o sódio perdeu uma camada inteira e o cloreto ganhou elétron e inchou.'],
    ['Tratar energia de ionização, eletronegatividade e afinidade como sinônimos', 'Crescem na mesma direção, mas energia de ionização e afinidade são medidas no átomo isolado (kJ/mol). Eletronegatividade é comparativa e só existe dentro de uma ligação.'],
    ['Apostar no elemento mais famoso como campeão', 'A maior energia de ionização é do hélio, não do flúor; a maior afinidade é do cloro; o mais denso é o ósmio, não o ouro.'],
    ['Achar que terras raras são só os lantanídeos', 'São 17: os 15 lantanídeos mais escândio e ítrio. Actinídeos não entram, e lítio ou nióbio são minerais críticos, não terras raras.']
  ],
  checagem: [
    'A pergunta é sobre semelhança química? Então é mesmo grupo.',
    'A propriedade é de puxar elétron (flúor) ou de soltar (frâncio)?',
    'Estou comparando átomos ou íons?',
    'A alternativa usou o elemento mais famoso como campeão?'
  ],

  praticar: [
    {
      ano: 'ENEM 2019',
      enunciado: '<p>Por terem camada de valência completa, alta energia de ionização e afinidade eletrônica praticamente nula, considerou-se por muito tempo que os gases nobres não formariam compostos químicos. Porém, em 1962, foi realizada com sucesso a reação entre o xenônio (camada de valência 5s²5p⁶) e o hexafluoreto de platina, e desde então mais compostos novos de gases nobres vêm sendo sintetizados. Tais compostos demonstram que não se pode aceitar acriticamente a regra do octeto, na qual se considera que, numa ligação química, os átomos tendem a adquirir estabilidade assumindo a configuração eletrônica de gás nobre. Dentre os compostos conhecidos, um dos mais estáveis é o difluoreto de xenônio, no qual dois átomos do halogênio flúor (camada de valência 2s²2p⁵) se ligam covalentemente ao átomo de gás nobre para ficarem com oito elétrons de valência.</p><p>Ao se escrever a fórmula de Lewis do composto de xenônio citado, quantos elétrons na camada de valência haverá no átomo do gás nobre?</p>',
      alternativas: { A: '6', B: '8', C: '10', D: '12', E: '14' },
      correta: 'C',
      comentario: 'O xenônio já tinha 8 elétrons de valência e faz duas ligações simples com flúor, recebendo mais um elétron de cada. Fica com 10: dois pares ligantes e três pares isolados. É expansão do octeto, possível a partir do 3º período.'
    },
    {
      ano: 'ENEM 2017',
      enunciado: '<p>No ar que respiramos existem os chamados "gases inertes". Trazem curiosos nomes gregos, que significam "o Novo", "o Oculto", "o Inativo". E de fato são de tal modo inertes, tão satisfeitos em sua condição, que não interferem em nenhuma reação química, não se combinam com nenhum outro elemento e justamente por esse motivo ficaram sem ser observados durante séculos: só em 1962 um químico, depois de longos e engenhosos esforços, conseguiu forçar "o Estrangeiro" (o xenônio) a combinar-se fugazmente com o flúor ávido e vivaz, e a façanha pareceu tão extraordinária que lhe foi conferido o Prêmio Nobel.</p><p class="q-fonte">LEVI, P. A tabela periódica. Rio de Janeiro: Relume-Dumará, 1994 (adaptado).</p><p>Qual propriedade do flúor justifica sua escolha como reagente para o processo mencionado?</p>',
      alternativas: { A: 'Densidade.', B: 'Condutância.', C: 'Eletronegatividade.', D: 'Estabilidade nuclear.', E: 'Temperatura de ebulição.' },
      correta: 'C',
      comentario: 'Para arrancar elétrons de um gás nobre é preciso o elemento que mais puxa elétron: o flúor, campeão de eletronegatividade. O próprio texto o chama de "ávido".'
    }
  ]
};
