/* Missão · Sociologia 01 · Desigualdade, classe, raça e gênero (movimentos sociais)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-01'] = {
  id: 'soc-01',
  materia: 'soc',
  titulo: 'Desigualdade, classe, raça e gênero (movimentos sociais)',
  gancho: 'Por que esforço individual sozinho não explica quem chega ao topo — e como classe, raça e gênero se cruzam nas estruturas da sociedade.',
  minutos: 40,

  abertura: {
    incidencia: '18,1% das questões de Sociologia (Nota 9/10 · Base TRI) — segundo assunto mais cobrado da disciplina',
    porque: 'A desigualdade social brasileira é o eixo central das Ciências Humanas no ENEM e aparece também como repertório direto para a Redação. A prova raramente pede decoreba de definições isoladas: ela cruza gráficos de renda, dados do IBGE, relatos sobre mercado de trabalho e trechos de sociólogos (Bourdieu, Florestan Fernandes, Lélia Gonzalez, Silvio Almeida) para testar se você compreende as causas históricas e estruturais das disparidades.',
    estudar: [
      'Estratificação social: castas, estamentos e classes sociais (Marx e Weber)',
      'Mobilidade social e medição da desigualdade de renda (Índice de Gini)',
      'Pierre Bourdieu: capital cultural, habitus, violência simbólica e crítica à meritocracia',
      'Racismo estrutural e a crítica ao mito da democracia racial no Brasil',
      'Gênero, divisão sexual do trabalho, interseccionalidade e políticas de ações afirmativas'
    ],
    formulas: [
      ['Castas × Estamentos × Classes', 'fechada/hereditária · privilégio legal de nascimento · econômica com mobilidade formal'],
      ['Índice de Gini (0 a 1)', '0 = igualdade absoluta de renda · 1 = concentração máxima em uma única pessoa'],
      ['Capital cultural (Bourdieu)', 'saberes, linguagem e diplomas herdados que a escola premia como se fossem "dom natural"'],
      ['Racismo estrutural', 'não é só preconceito individual; está entranhado nas instituições, leis e economia'],
      ['Interseccionalidade', 'classe, raça e gênero se sobrepõem e produzem desigualdades específicas e cumulativas']
    ],
    napratica: 'Quando a questão mostra gráficos de salário, escolaridade ou trabalho doméstico divididos por cor e sexo, desconfie de explicações biológicas ou de "falta de esforço": o gabarito quase sempre aponta para herança histórica, estrutura social ou equidade.'
  },

  teoria: [
    {
      titulo: 'Estratificação social, mobilidade e desigualdade de renda',
      html: '<p>Toda sociedade complexa organiza seus membros em camadas com acesso desigual a riqueza, prestígio e poder — processo chamado de <b>estratificação social</b>. A Sociologia distingue três grandes tipos históricos:</p>' +
        '<table class="tab"><tr><th>Sistema</th><th>Critério principal</th><th>Mobilidade social</th><th>Exemplo histórico</th></tr>' +
        '<tr><td><b>Castas</b></td><td>Nascimento, hereditariedade e justificativa religiosa (endogamia rígida).</td><td>Praticamente inexistente.</td><td>Sistema tradicional de castas na Índia.</td></tr>' +
        '<tr><td><b>Estamentos</b></td><td>Privilégios jurídicos e honra ligados ao nascimento (sangue, terra, títulos).</td><td>Muito baixa (raras exceções por casamento ou concessão real).</td><td>Sociedade feudal e Antigo Regime (clero, nobreza, terceiro estado).</td></tr>' +
        '<tr><td><b>Classes sociais</b></td><td>Posição econômica, propriedade e renda na sociedade capitalista.</td><td>Formalmente aberta, mas condicionada por barreiras econômicas e culturais.</td><td>Sociedades capitalistas modernas.</td></tr></table>' +
        '<p>Para explicar as classes modernas, dois autores clássicos são cobrados com frequência: <b>Karl Marx</b> define classe pela relação com os <b>meios de produção</b> (burguesia proprietária × proletariado que vende força de trabalho), gerando conflito estrutural. Já <b>Max Weber</b> propõe uma visão multidimensional em três esferas: <b>classe</b> (posição econômica no mercado), <b>status</b> (prestígio social e estilo de vida) e <b>partido</b> (capacidade de exercer poder político).</p>' +
        '<p>A <b>mobilidade social</b> pode ser <b>horizontal</b> (mudança de função ou lugar sem alterar o estrato) ou <b>vertical</b> (ascensão ou descenso social, medida dentro da mesma vida — intrageracional — ou entre pais e filhos — intergeracional). Já a concentração de renda é medida pelo <b>Índice de Gini</b> (de 0 a 1): quanto mais próximo de 1, maior a desigualdade. O Brasil mantém historicamente um dos Ginis mais altos do mundo (acima de 0,50).</p>',
      guarde: 'Na sociedade de classes não há proibição legal de subir na vida, mas a desigualdade de ponto de partida limita fortemente a mobilidade vertical.'
    },
    {
      titulo: 'Pierre Bourdieu: capital cultural, habitus e crítica à meritocracia',
      html: '<p>O senso comum costuma defender a <b>meritocracia</b> como a ideia de que a escola e o mercado recompensam apenas o talento e o esforço individual. O sociólogo francês <b>Pierre Bourdieu</b> desmontou essa visão ao mostrar que a desigualdade não depende só de dinheiro (<b>capital econômico</b>), mas também da rede de relações (<b>capital social</b>) e, sobretudo, do <b>capital cultural</b>.</p>' +
        '<ul><li><b>Capital cultural incorporado:</b> domínio da norma culta, vocabulário, hábito de leitura, postura corporal e familiaridade com museus e arte erudita, adquiridos desde cedo na família.</li>' +
        '<li><b>Capital cultural objetivado:</b> livros, obras de arte, instrumentos musicais e bens culturais possuídos.</li>' +
        '<li><b>Capital cultural institucionalizado:</b> diplomas, títulos escolares e certificações.</li></ul>' +
        '<p>Essas disposições formam o <b>habitus</b> — um conjunto de esquemas internalizados de percepção, gosto e comportamento que orientam nossas ações quase automaticamente. Quando a escola cobra e avalia justamente o repertório cultural das classes dominantes sem ensiná-lo explicitamente a todos, ela exerce <b>violência simbólica</b>: transforma privilégio herdado em "mérito" ou "inteligência natural", legitimando a reprodução das desigualdades sociais.</p>' +
        '<div class="exemplo"><b>Como isso cai no ENEM:</b> um estudante de família escolarizada já entra na escola falando a língua e conhecendo os códigos que a prova valoriza. Tratar desiguais como se partissem da mesma linha de largada reproduz a desigualdade sob aparência de neutralidade.</div>',
      guarde: 'Para Bourdieu, a escola não é neutra: sem políticas compensatórias, ela converte herança cultural familiar em nota e diploma.'
    },
    {
      titulo: 'Raça, gênero, interseccionalidade e ações afirmativas',
      html: '<p>No Brasil, a abolição tardia (1888) sem reforma agrária, indenização ou acesso à educação lançou a população negra à marginalidade socioeconômica. Durante décadas, difundiu-se o <b>mito da democracia racial</b> (frequentemente associado a leituras simplificadas de Gilberto Freyre), segundo o qual a miscigenação teria eliminado o racismo no país. Intelectuais como <b>Florestan Fernandes</b>, <b>Abdias do Nascimento</b> e <b>Lélia Gonzalez</b> demonstraram que esse mito apenas ocultava e naturalizava a exclusão racial.</p>' +
        '<p>O jurista e filósofo <b>Silvio Almeida</b> distingue três dimensões do racismo: <b>individual</b> (ato isolado de preconceito), <b>institucional</b> (regras e práticas de empresas, polícia e Estado que conferem desvantagens sistemáticas a grupos racializados) e <b>estrutural</b> (o racismo como elemento constitutivo da ordem política, econômica e histórica da sociedade, que produz e normaliza essas desigualdades).</p>' +
        '<p>Na dimensão de <b>gênero</b>, a Sociologia separa <b>sexo biológico</b> de <b>gênero</b> — construção social e histórica dos papéis atribuídos a homens e mulheres ("não se nasce mulher, torna-se mulher", na síntese de <b>Simone de Beauvoir</b>). Essa construção sustenta a <b>divisão sexual do trabalho</b>, que associa o homem ao trabalho produtivo remunerado e sobrecarrega a mulher com o trabalho reprodutivo e de cuidados não remunerado (dupla jornada), restringindo sua renda e ascensão profissional.</p>' +
        '<p>O conceito de <b>interseccionalidade</b> (sistematizado por <b>Kimberlé Crenshaw</b> e antecipado no Brasil por autoras como <b>Lélia Gonzalez</b>) mostra que opressões de <b>classe, raça e gênero</b> não agem separadas: elas se cruzam. Uma mulher negra trabalhadora enfrenta barreiras combinadas diferentes das vividas por uma mulher branca ou por um homem negro. Para corrigir essas desigualdades históricas, o Estado adota <b>ações afirmativas</b> (como cotas raciais e sociais em universidades e concursos), fundamentadas no princípio da <b>equidade</b>: tratar desiguais na medida de suas desigualdades para alcançar igualdade material.</p>',
      guarde: 'Igualdade formal é dizer que todos são iguais na lei; equidade (ações afirmativas) é criar condições reais para corrigir desigualdades históricas.'
    }
  ],

  dica: {
    itens: [
      ['Marx × Weber em estratificação', 'Falou em donos dos meios de produção vs. trabalhadores (burguesia/proletariado)? Marx. Separou classe (renda), status (prestígio) e partido (poder)? Weber.'],
      ['Bourdieu e a armadilha do "talento"', 'Se o texto critica a ideia de "dom natural" ou mostra que o diploma reproduz a origem familiar, procure "capital cultural", "habitus" ou "violência simbólica".'],
      ['Mito da democracia racial', 'Na prova, "mito" não significa lenda antiga: significa discurso ideológico que nega o racismo existente e bloqueia políticas de reparação.'],
      ['Ações afirmativas ≠ privilégio', 'O ENEM sempre trata cotas e políticas afirmativas à luz da Constituição de 1988 e do STF: medidas temporárias de justiça social e equidade, nunca de discriminação reversa.']
    ],
    mnemonico: 'Gini perto de 1 = concentração; Gini perto de 0 = distribuição.',
    mnemonicoNota: 'Lembre-se do "1" solitário concentrando tudo para nunca inverter a leitura do Índice de Gini em tabelas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Ao analisar o desempenho escolar de jovens franceses na década de 1960, o sociólogo Pierre Bourdieu constatou que estudantes oriundos de famílias com alta escolaridade obtinham notas sistematicamente superiores, mesmo em instituições públicas gratuitas. Segundo o autor, a escola costuma exigir dos alunos familiaridade com a linguagem culta, hábitos de leitura e referências artísticas que não são ensinadas do zero em sala de aula, tratando como "talento individual" aquilo que foi transmitido no ambiente familiar.</p><p>De acordo com a análise de Bourdieu apresentada no texto, o sistema escolar tende a</p>',
        alternativas: {
          A: 'eliminar automaticamente as barreiras de classe por meio da gratuidade do ensino.',
          B: 'comprovar que o rendimento acadêmico decorre exclusivamente de aptidões biológicas.',
          C: 'substituir os valores das elites pela cultura popular das camadas trabalhadoras.',
          D: 'reproduzir desigualdades sociais ao converter capital cultural herdado em mérito escolar.',
          E: 'impedir qualquer forma de mobilidade educacional pela proibição legal de ingresso.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o argumento central: a escola cobra códigos (norma culta, leitura, referências artísticas) que só parte dos alunos herdou em casa — isso é o <b>capital cultural</b>.',
        'Ao premiar esse repertório herdado como se fosse "talento individual", a escola legitima e <b>reproduz</b> as desigualdades de origem.',
        'Elimine os distratores: a gratuidade sozinha não eliminou a desigualdade (A); Bourdieu rejeita explicações biológicas (B); a escola valoriza códigos dominantes, não populares (C); e não há proibição legal de ingresso (E). Resposta: <b>D</b>.'
      ],
      atalho: 'Bourdieu + escola = reprodução social via capital cultural disfarçado de mérito.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Durante grande parte do século XX, consolidou-se no Brasil a imagem de uma nação harmoniosa, na qual a intensa miscigenação teria impedido a formação de conflitos raciais semelhantes aos de outros países. A partir dos anos 1950, porém, pesquisas sociológicas financiadas pela UNESCO e estudos de autores como Florestan Fernandes revelaram profundas disparidades de renda, moradia e escolaridade entre brancos e negros no país.</p><p>No debate sociológico brasileiro, a crítica direcionada a essa narrativa de harmonia racial demonstrou que ela funcionava historicamente para</p>',
        alternativas: {
          A: 'acelerar a reparação econômica aos descendentes de africanos escravizados.',
          B: 'mascarar o racismo estrutural e dificultar o reconhecimento de desigualdades raciais.',
          C: 'comprovar a inexistência de hierarquias sociais após a abolição da escravidão.',
          D: 'estimular a criação imediata de cotas raciais nas universidades públicas dos anos 1950.',
          E: 'atribuir as diferenças salariais exclusivamente às características climáticas regionais.'
        },
        correta: 'B'
      },
      passos: [
        'Reconheça o conceito descrito no primeiro período: a ideia de harmonia pela miscigenação é o <b>mito da democracia racial</b>.',
        'Florestan Fernandes e os estudos da UNESCO mostraram que, longe de viver em igualdade, a população negra continuava concentrada na base da pirâmide social.',
        'Assim, o mito operava ideologicamente para <b>invisibilizar/mascarar o racismo</b> e bloquear demandas por justiça racial — o que derruba A, C e D. Gabarito: <b>B</b>.'
      ],
      atalho: 'Mito da democracia racial no ENEM = discurso que nega o conflito racial e encobre a desigualdade real.'
    }
  ],

  pegadinhas: [
    ['Confundir estamento com classe social', 'No estamento (feudalismo/Antigo Regime), a desigualdade está escrita na lei (clero e nobreza têm privilégios jurídicos). Na sociedade de classes, todos são formalmente iguais perante a lei, mas desiguais na economia.'],
    ['Reduzir racismo estrutural a ofensas individuais', 'Mesmo quando ninguém profere um insulto explícito, estruturas históricas, instituições e indicadores econômicos continuam reproduzindo desvantagens sistemáticas contra a população negra.'],
    ['Trocar sexo biológico por gênero', 'Sexo refere-se a características biológicas; gênero refere-se aos papéis, expectativas e relações de poder construídos socialmente para homens e mulheres — e que mudam ao longo da história.'],
    ['Ler equidade como "desrespeito à igualdade"', 'Para a Sociologia e o Direito Constitucional, a igualdade material exige políticas de equidade (como ações afirmativas) quando há desigualdade estrutural prévia no ponto de partida.']
  ],

  checagem: [
    'O sistema de estratificação descrito tem barreiras legais/religiosas (castas/estamentos) ou barreiras econômicas (classes)?',
    'Na questão sobre educação e renda, o texto está defendendo a meritocracia ou criticando-a via Bourdieu?',
    'O racismo aparece apenas como ato individual ou como estrutura histórica e institucional?',
    'Os dados mostram um único eixo de desigualdade ou o cruzamento de classe, raça e gênero (interseccionalidade)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma sociedade do Antigo Regime europeu, nobres eram isentos de impostos diretos, possuíam tribunais próprios e ocupavam cargos militares de comando por direito de nascimento, enquanto camponeses e artesãos arcavam com a maior parte dos tributos. Já nas sociedades industriais modernas, a Constituição declara todos iguais perante a lei, mas o acesso a bens, moradia e educação varia profundamente conforme a renda e a propriedade.</p><p>A comparação apresentada no texto contrapõe, respectivamente, dois modelos de estratificação social conhecidos como</p>',
      alternativas: {
        A: 'sistema de castas e comunismo primitivo.',
        B: 'sociedade de classes e sistema escravista.',
        C: 'sociedade estamental e sociedade de classes.',
        D: 'meritocracia feudal e estratificação tribal.',
        E: 'mobilidade horizontal e sistema corporativo.'
      },
      correta: 'C',
      comentario: 'No Antigo Regime vigorava a sociedade estamental, marcada por privilégios jurídicos hereditários (nobreza, clero e terceiro estado). Já a sociedade industrial moderna organiza-se em classes sociais, com igualdade jurídica formal, mas estratificação baseada em renda, propriedade e posição econômica.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Levantamento de um instituto nacional de estatística sobre o uso do tempo no trabalho remunerado e nos afazeres domésticos/cuidados de pessoas apresentou os seguintes resultados médios semanais:</p><table class="q-tab"><tr><th>Grupo</th><th>Afazeres domésticos e cuidados (h/semana)</th><th>Taxa de realização de tarefas domésticas (%)</th></tr><tr><td>Mulheres</td><td>21,3</td><td>91,3%</td></tr><tr><td>Homens</td><td>11,7</td><td>79,2%</td></tr></table><p><i>Dados baseados em pesquisas da PNAD Contínua / IBGE.</i></p><p>A disparidade registrada na tabela está sociologicamente associada à</p>',
      alternativas: {
        A: 'divisão sexual do trabalho, que naturaliza o trabalho de cuidados não remunerado como obrigação feminina.',
        B: 'ausência de participação das mulheres no mercado de trabalho formal nas áreas urbanas.',
        C: 'predisposição genética feminina para atividades domésticas em relação às funções gerenciais.',
        D: 'proibição legal de que homens compartilhem responsabilidades no ambiente familiar.',
        E: 'eliminação da dupla jornada de trabalho graças à urbanização brasileira recente.'
      },
      correta: 'A',
      comentario: 'As mulheres dedicam quase o dobro de horas semanais aos afazeres domésticos e de cuidados, mesmo quando trabalham fora (dupla jornada). A Sociologia explica esse padrão pela divisão sexual do trabalho, construção histórica e cultural que associa a esfera reprodutiva às mulheres — descartando determinismos biológicos (C) ou explicações falsas como B, D e E.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Ao julgar constitucional a política de cotas raciais nas universidades públicas brasileiras (ADPF 186, em 2012), o Supremo Tribunal Federal destacou que a igualdade prevista na Constituição não se resume a proibir discriminações no papel, mas impõe ao Estado o dever de promover medidas concretas para superar desvantagens históricas acumuladas desde o período escravista.</p><p>O fundamento sociológico e jurídico que sustenta as ações afirmativas descritas no texto é a busca pela</p>',
      alternativas: {
        A: 'segregação definitiva dos grupos étnicos em instituições educacionais distintas.',
        B: 'substituição dos exames de ingresso por critérios baseados exclusivamente em sorteio.',
        C: 'manutenção da neutralidade estatal diante das disparidades herdadas do passado colonial.',
        D: 'comprovação científica da superioridade cultural de determinados grupos sobre outros.',
        E: 'equidade social, mediante políticas reparatórias voltadas à efetivação da igualdade material.'
      },
      correta: 'E',
      comentario: 'As ações afirmativas baseiam-se no princípio da equidade: reconhecer desigualdades históricas e estruturais para adotar medidas temporárias que promovam igualdade material (de oportunidades reais), e não apenas igualdade formal. Não se trata de segregação (A), sorteio (B) nem omissão estatal (C).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um processo seletivo para vagas de estágio em grandes escritórios de advocacia passou a exigir, além de notas acadêmicas, domínio de dois idiomas estrangeiros, experiências de intercâmbio internacional e "fluência em etiqueta corporativa" avaliada em entrevistas informais. Embora o edital não mencione origem socioeconômica, quase todos os aprovados provêm das mesmas escolas privadas de elite.</p><p>Sob a perspectiva teórica de Pierre Bourdieu, o mecanismo de seleção descrito evidencia o papel do</p>',
      alternativas: {
        A: 'determinismo econômico puro, já que o salário dos pais é o único critério formal do edital.',
        B: 'habitus e do capital cultural incorporado como filtros simbólicos que legitimam a exclusão social.',
        C: 'relativismo cultural, que valoriza igualmente todos os estilos de vida presentes na sociedade.',
        D: 'estamento jurídico, pois a legislação trabalhista proíbe jovens de baixa renda de cursar Direito.',
        E: 'enfraquecimento das desigualdades de classe graças à transparência dos critérios de entrevista.'
      },
      correta: 'B',
      comentario: 'Intercâmbio, dois idiomas e "etiqueta corporativa" são expressões clássicas de capital cultural incorporado e habitus de classe. Mesmo sem exigir comprovante de renda no edital (o que elimina A), esses critérios simbólicos filtram candidatos de origem popular sob aparência meritocrática, reproduzindo desigualdades (violência simbólica).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>O gráfico abaixo sintetiza o padrão histórico do rendimento médio mensal real de trabalhadores no Brasil, desagregado simultaneamente por sexo e cor/raça (valores de referência baseados em levantamentos recentes da PNAD Contínua / IBGE):</p><p>A leitura conjunta dos dados apresentados no gráfico ilustra de maneira direta o conceito sociológico de</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Rendimento médio mensal por sexo e cor/raça (valores de referência em R$)',
        xLabel: 'Grupo populacional',
        yLabel: 'Rendimento médio mensal (R$)',
        zero: true,
        x: ['Homens brancos', 'Mulheres brancas', 'Homens negros', 'Mulheres negras'],
        y: [4200, 3350, 2450, 1950]
      },
      alternativas: {
        A: 'democracia racial, pois a renda varia apenas conforme o gênero, sem impacto do fator racial.',
        B: 'mobilidade vertical plena, uma vez que todos os grupos convergem para o mesmo patamar salarial.',
        C: 'estratificação por castas, na qual a legislação brasileira fixa pisos salariais distintos por cor da pele.',
        D: 'interseccionalidade, pois desigualdades de gênero e raça se sobrepõem e posicionam mulheres negras na base da escala salarial.',
        E: 'isolamento de variáveis, já que preconceito racial e desigualdade de gênero operam em esferas totalmente independentes.'
      },
      correta: 'D',
      comentario: 'O gráfico evidencia o cruzamento de dois eixos de desigualdade: dentro do mesmo grupo racial, mulheres ganham menos que homens (R$ 3.350 vs. R$ 4.200 entre brancos; R$ 1.950 vs. R$ 2.450 entre negros); dentro do mesmo sexo, negros ganham menos que brancos. No ponto de interseção estão as mulheres negras (R$ 1.950), menos da metade da média dos homens brancos — retrato clássico da interseccionalidade (Kimberlé Crenshaw / Lélia Gonzalez).'
    }
  ]
};
