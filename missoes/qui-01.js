/* Missão · Química 01 · Atomística, tabela periódica e terras raras
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-01'] = {
  id: 'qui-01',
  materia: 'qui',
  titulo: 'Atomística, tabela periódica e terras raras',
  gancho: 'Como o átomo se organiza por dentro, por que elementos se comportam igual e como prever isso sem decorar os 118.',
  minutos: 40,

  abertura: {
    incidencia: 'O ENEM não entrega a tabela periódica desde 2015: modelos atômicos, distribuição eletrônica e geografia da tabela precisam estar na cabeça',
    porque: 'A prova não pede para decorar massa atômica, porque todo número necessário vem no enunciado. O que ela cobra é a lógica interna do átomo e da tabela: qual modelo explica a cor dos fogos de artifício (Bohr), como montar a configuração de átomos e íons, onde fica cada família e para que lado cresce cada propriedade. Os contextos se repetem: salto quântico e espectro, gás nobre quebrando o octeto, eletronegatividade decidindo o caráter iônico, e elementos estratégicos como nióbio e terras raras.',
    estudar: [
      'Evolução dos modelos atômicos: Dalton, Thomson, Rutherford e Bohr (salto quântico)',
      'Partículas subatômicas (Z, A, nêutrons), íons e relações (isótopos, isóbaros, isótonos e isoeletrônicos)',
      'Distribuição eletrônica pelo diagrama de Pauling (incluindo cátions de transição) e localização na tabela',
      'Propriedades periódicas com as duas âncoras de canto: flúor e frâncio',
      'Aplicação estratégica: o que são terras raras, contração lantanídica e por que é difícil separá-las'
    ],
    formulas: [
      ['A = Z + N', 'número de massa = prótons + nêutrons'],
      ['período', 'maior nível ocupado (e não o último subnível)'],
      ['bloco s / p / d', 'grupo: ns; 12 + np; ns + (n−1)d'],
      ['cátion de transição', 'retira elétrons primeiro da camada mais externa (ns)'],
      ['caráter iônico', 'cresce com a diferença de eletronegatividade']
    ],
    napratica: 'Fogos de artifício cobram Bohr; íon metálico cobra retirar elétrons do maior nível; nióbio e tântalo se resolvem com uma frase: mesmo grupo, mesma química.'
  },

  teoria: [
    {
      titulo: 'Modelos atômicos e estrutura do átomo',
      html: '<p>Cada modelo atômico nasceu para explicar um experimento que o anterior não dava conta:</p>' +
        '<table class="tab"><tr><th>Modelo</th><th>Ideia central</th><th>Fenômeno que explica</th></tr>' +
        '<tr><td>Dalton (1808)</td><td>esfera maciça, indivisível e sem carga</td><td>conservação de massa e proporções fixas</td></tr>' +
        '<tr><td>Thomson (1897)</td><td>esfera positiva com elétrons incrustados</td><td>tubos de raios catódicos e natureza elétrica da matéria</td></tr>' +
        '<tr><td>Rutherford (1911)</td><td>núcleo minúsculo e positivo; grande espaço vazio</td><td>espalhamento de partículas alfa na folha de ouro</td></tr>' +
        '<tr><td>Bohr (1913)</td><td>elétrons em níveis de energia quantizados</td><td>espectros atômicos, teste de chama e fogos de artifício</td></tr></table>' +
        '<p>No modelo de <b>Bohr</b>, o elétron não irradia energia enquanto permanece em sua órbita estacionária. Ao absorver energia (calor ou eletricidade), salta para um nível mais externo (estado excitado); ao <b>retornar</b> ao nível de menor energia, emite um fóton de cor bem definida — é isso que dá cor ao sódio (amarelo), ao estrôncio (vermelho) e ao cobre (verde).</p>' +
        '<ul><li><b>Número atômico (Z):</b> prótons (identidade do elemento). <b>Número de massa (A):</b> prótons + nêutrons (A = Z + N).</li><li><b>Íons:</b> cátion perdeu elétrons (carga +); ânion ganhou elétrons (carga −). Os prótons nunca mudam em reações químicas.</li><li><b>Semelhanças:</b> <b>isótopos</b> (mesmo Z), <b>isóbaros</b> (mesmo A), <b>isótonos</b> (mesmo N) e <b>isoeletrônicos</b> (mesmo número de elétrons).</li></ul>',
      guarde: 'No salto quântico de Bohr, a luz é emitida no RETORNO do elétron ao nível de menor energia, nunca na ida.'
    },
    {
      titulo: 'Distribuição eletrônica e geografia da tabela',
      html: '<p>Os 118 elementos estão em ordem crescente de <b>número atômico (Z)</b>, critério estabelecido por Moseley em 1913.</p>' +
        '<ul><li><b>Período</b> (linha): maior nível (camada) ocupado.</li><li><b>Grupo</b> (coluna): elementos com a mesma configuração de valência, razão pela qual têm propriedades químicas semelhantes.</li><li><b>Bloco</b>: subnível do elétron mais energético — s (grupos 1 e 2), p (13 a 18), d (transição externa, 3 a 12) e f (lantanídeos e actinídeos).</li></ul>' +
        '<p class="q-eq">1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p</p>' +
        '<p class="mute">Diagrama de Pauling (ordem crescente de energia). Capacidade: s = 2, p = 6, d = 10, f = 14.</p>' +
        '<div class="exemplo"><b>Ferro (Z = 26) e seu cátion Fe²⁺:</b> átomo neutro = 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶. Maior nível = 4 (4º período); bloco d; grupo = 2 (do 4s) + 6 (do 3d) = <b>grupo 8</b>. Para formar <b>Fe²⁺</b>, os 2 elétrons saem da camada mais externa (<b>4s</b>), e não do 3d: fica <b>1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶</b>.</div>',
      guarde: 'Período é o maior nível ocupado, e na formação de cátions os elétrons saem primeiro desse maior nível.'
    },
    {
      titulo: 'Propriedades periódicas e aplicação: terras raras',
      html: '<p>As propriedades periódicas nascem de uma causa só: a força com que o núcleo segura o elétron de valência. Descendo no grupo, entra camada nova e o raio aumenta (atração cai). Indo para a direita no período, entram prótons na mesma camada e o átomo encolhe (atração sobe).</p>' +
        '<table class="tab"><tr><th>Propriedade</th><th>Cresce para</th><th>Campeão</th></tr>' +
        '<tr><td>Raio atômico</td><td>baixo e esquerda</td><td>frâncio</td></tr>' +
        '<tr><td>Caráter metálico</td><td>baixo e esquerda</td><td>frâncio</td></tr>' +
        '<tr><td>Energia de ionização</td><td>cima e direita</td><td>hélio</td></tr>' +
        '<tr><td>Eletronegatividade</td><td>cima e direita</td><td>flúor (3,98)</td></tr>' +
        '<tr><td>Afinidade eletrônica</td><td>cima e direita</td><td>cloro</td></tr>' +
        '<tr><td>Densidade</td><td>bordas para o centro</td><td>ósmio</td></tr></table>' +
        '<p><b>As duas âncoras:</b> o <b>flúor</b> (topo direito) simboliza <i>puxar</i> elétron; o <b>frâncio</b> (base esquerda) simboliza <i>soltar</i> elétron e ter raio grande. Na ligação química, quanto maior a <b>diferença de eletronegatividade</b>, maior o caráter iônico. Um salto brusco entre energias de ionização sucessivas (E₁, E₂, E₃...) revela quantos elétrons havia na camada de valência.</p>' +
        '<div class="exemplo"><b>Aplicação · Terras raras:</b> pela IUPAC são <b>17 elementos</b> — os 15 lantanídeos (La a Lu, bloco f) mais escândio e ítrio. Não são raras (o cério é mais abundante que o cobre), mas são caras de <b>separar</b> porque formam íons 3+ de raios quase idênticos devido à <b>contração lantanídica</b> (os elétrons 4f blindam mal a carga nuclear). Esse efeito também iguala os raios de pares vizinhos do bloco d, como nióbio e tântalo. Segundo o USGS (2026), o Brasil detém a 2ª maior reserva mundial (~11 milhões de toneladas), atrás da China. Lítio, nióbio e cobalto são minerais críticos, não terras raras.</div>',
      guarde: 'Flúor puxa, frâncio solta; salto na energia de ionização entrega o grupo; nas terras raras, a contração lantanídica torna a separação difícil.'
    }
  ],

  dica: {
    itens: [
      ['Cor na chama = Bohr', 'Se o enunciado citar fogos de artifício, lâmpada de sódio, néon ou espectro de emissão, pense em elétrons saltando entre níveis quantizados e emitindo luz no retorno.'],
      ['Cátion de transição', 'Ao ionizar Fe, Cu, Zn ou Ti, tire os elétrons primeiro do subnível ns (camada externa), nunca do (n−1)d.'],
      ['As duas âncoras de canto', 'Flúor puxa, frâncio solta. Raio grande significa energia de ionização baixa e eletronegatividade baixa.'],
      ['Salto na energia de ionização', 'Se E₃ é cinco vezes maior que E₂, remover o 3º elétron invadiu a camada interna: o átomo tinha 2 elétrons de valência (grupo 2).']
    ],
    mnemonico: 'Bela Magra Casou com Estrangeiro Barrigudo e Rabugento.',
    mnemonicoNota: 'Berílio, magnésio, cálcio, estrôncio, bário e rádio: a coluna 2 (alcalinoterrosos) na ordem.'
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
    ['Usar a seta do raio para comparar íons', 'Sódio é maior que cloro como átomo. Mas o cátion Na⁺ é muito menor que o ânion Cl⁻: o sódio perdeu uma camada inteira e o cloreto ganhou elétron e inchou. Entre espécies isoeletrônicas, vence o menor raio quem tem mais prótons.'],
    ['Tirar elétron do subnível d ao formar cátion de transição', 'O último subnível preenchido (3d) é mais energético, mas o mais externo é o 4s. Ao formar Fe²⁺ ou Zn²⁺, os elétrons saem primeiro do 4s.'],
    ['Achar que a luz em Bohr sai quando o elétron absorve energia', 'Na absorção, o elétron sobe para um nível mais externo sem emitir luz. A emissão do fóton colorido acontece apenas no retorno ao nível de menor energia.'],
    ['Confundir mineral crítico com terra rara', 'Terras raras são 17: os 15 lantanídeos mais escândio e ítrio. Actinídeos não entram, e lítio, cobalto ou nióbio são minerais críticos, não terras raras.']
  ],
  checagem: [
    'O fenômeno envolve cor na chama ou espectro? Então é retorno de elétrons no modelo de Bohr.',
    'Na distribuição de cátions, retirei elétrons da camada de maior número quântico principal?',
    'A propriedade é de puxar elétron (flúor) ou de soltar (frâncio)?',
    'Estou comparando átomos neutros ou espécies iônicas?'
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
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em espetáculos pirotécnicos, sais de diferentes metais são misturados à pólvora para produzir luzes de cores características: sais de estrôncio geram luz vermelha, sais de bário produzem luz verde e sais de sódio emitem luz amarela intensa. Esse mesmo princípio é usado no teste de chama em laboratórios de análise química.</p><p>O modelo atômico que explica corretamente a emissão dessas cores específicas e o mecanismo microscópico envolvido são, respectivamente,</p>',
      alternativas: {
        A: 'modelo de Bohr; retorno de elétrons excitados para níveis de menor energia com liberação de fótons de energia quantizada.',
        B: 'modelo de Dalton; reorganização de esferas maciças indivisíveis de massas distintas sob aquecimento.',
        C: 'modelo de Thomson; vibração de elétrons incrustados em uma esfera contínua de carga positiva.',
        D: 'modelo de Rutherford; colisão direta de partículas alfa com os elétrons da camada de valência.',
        E: 'modelo de Bohr; absorção de energia térmica acompanhada de emissão de prótons do núcleo atômico.'
      },
      correta: 'A',
      comentario: 'No modelo de Bohr, os níveis de energia são quantizados. Ao aquecer o sal, os elétrons absorvem energia e passam a níveis mais externos (estado excitado); ao retornarem a níveis mais internos, emitem fótons cuja energia (e cor) corresponde exatamente à diferença entre os níveis de cada elemento. Prótons não saem do núcleo no teste de chama (E).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O ferro (Z = 26) é um elemento de transição essencial para o transporte de oxigênio no organismo humano, atuando no grupo heme da hemoglobina principalmente na forma do cátion divalente Fe²⁺. Em solos e minerais, esse elemento também pode aparecer como ferro metálico ou como cátion Fe³⁺.</p><p>Considerando o diagrama de Pauling, a distribuição eletrônica correta do cátion Fe²⁺ e a localização do elemento ferro na tabela periódica são, respectivamente,</p>',
      alternativas: {
        A: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁴; 3º período e grupo 8.',
        B: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁴; 4º período e grupo 8.',
        C: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶; 3º período e grupo 6.',
        D: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶; 4º período e grupo 8.',
        E: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵; 4º período e grupo 6.'
      },
      correta: 'D',
      comentario: 'O átomo neutro de ferro (Z = 26) tem distribuição 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶: maior nível = 4 (4º período) e bloco d com 2 + 6 = 8 (grupo 8). Ao formar Fe²⁺, os 2 elétrons são retirados da camada mais externa (4s²), resultando em 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ (24 elétrons). O distrator B comete o erro clássico de retirar elétrons do subnível 3d.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>As energias de ionização sucessivas (E₁, E₂, E₃ e E₄) correspondem à energia mínima necessária para remover, um a um, elétrons de um átomo isolado no estado gasoso. O gráfico apresenta os valores experimentais das quatro primeiras energias de ionização de um elemento representativo X pertencente ao 3º período da tabela periódica.</p><p>Com base no salto energético evidenciado no gráfico, o elemento X pertence ao grupo</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Energias de ionização sucessivas do elemento X (kJ/mol)',
        xLabel: 'Ordem de remoção do elétron',
        yLabel: 'Energia de ionização (kJ/mol)',
        x: ['E₁', 'E₂', 'E₃', 'E₄'],
        y: [738, 1451, 7733, 10543]
      },
      alternativas: {
        A: '1 e forma com o cloro (grupo 17) o composto iônico XCl.',
        B: '2 e forma com o cloro (grupo 17) o composto iônico XCl₂.',
        C: '13 e forma com o cloro (grupo 17) o composto iônico XCl₃.',
        D: '14 e forma com o cloro (grupo 17) o composto molecular XCl₄.',
        E: '16 e forma com o sódio (grupo 1) o composto iônico Na₂X.'
      },
      correta: 'B',
      comentario: 'Há um salto brusco (mais de 5 vezes) entre E₂ (1 451 kJ/mol) e E₃ (7 733 kJ/mol). Isso indica que os dois primeiros elétrons pertenciam à camada de valência, enquanto o terceiro já precisou ser arrancado de uma camada interna mais próxima do núcleo (configuração de gás nobre). Logo, X possui 2 elétrons de valência (grupo 2 — no 3º período, trata-se do magnésio), formando o cátion X²⁺ e, com o íon Cl⁻ (grupo 17), o sal XCl₂. O distrator C engana quem associa o salto em E₃ a 3 elétrons de valência.'
    }
  ]
};
