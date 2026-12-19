/* Missão · Sociologia 06 · Direitos humanos, comunicação e migrações
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-06'] = {
  id: 'soc-06',
  materia: 'soc',
  titulo: 'Direitos humanos, comunicação e migrações',
  gancho: 'Da carta da ONU de 1948 às bolhas algorítmicas e às crises de refúgio: como garantir dignidade humana em um mundo hiperconectado e cheio de muros.',
  minutos: 35,

  abertura: {
    incidencia: '5,7% das questões de Sociologia (Nota 5/10 · Base TRI) — presença recorrente também em Atualidades, Linguagens e na proposta de Redação',
    porque: 'Mesmo com peso percentual menor na divisão interna de Sociologia, esse trio de temas é o mais conectado ao presente e à Redação do ENEM. A prova cobra os fundamentos da Declaração Universal de 1948 e da Constituição de 1988, o impacto dos algoritmos e das fake news sobre a esfera pública (Castells e Byung-Chul Han) e os dilemas humanitários das migrações forçadas e da xenofobia.',
    estudar: [
      'Declaração Universal dos Direitos Humanos (1948): contexto pós-guerra e características essenciais',
      'Constituição Federal de 1988 ("Constituição Cidadã"): dignidade humana e proteção a grupos vulneráveis',
      'Sociedade em rede (Manuel Castells), exclusão digital e ciberativismo',
      'Algoritmos, bolhas informacionais, fake news e o olhar crítico de Byung-Chul Han',
      'Migrações contemporâneas, estatuto do refugiado, Lei de Migração (2017) e combate à xenofobia'
    ],
    formulas: [
      ['DUDH (ONU, 1948)', 'universalidade · inalienabilidade · indivisibilidade · interdependência'],
      ['Constituição de 1988', 'dignidade da pessoa humana (Art. 1º) e direitos fundamentais como cláusulas pétreas'],
      ['Manuel Castells', 'sociedade em rede: comunicação descentralizada ("autocomunicação de massa") e mobilização'],
      ['Byung-Chul Han', 'enxame digital, psicopolítica e sociedade do cansaço (autoexploração e hiperexposição)'],
      ['Refugiado × Migrante', 'refugiado foge de perseguição, guerra ou grave violação de direitos (Convenção de 1951)']
    ],
    napratica: 'Questões sobre redes sociais no ENEM raramente são "a favor" ou "contra" a internet: elas cobram entender como algoritmos movidos a engajamento criam bolhas, amplificam desinformação e desafiam a deliberação democrática.'
  },

  teoria: [
    {
      titulo: 'Direitos Humanos: da Declaração de 1948 à Constituição de 1988',
      html: '<p>A <b>Declaração Universal dos Direitos Humanos (DUDH)</b> foi proclamada pela Assembleia Geral da ONU em <b>10 de dezembro de 1948</b>, como resposta ética e jurídica às atrocidades da Segunda Guerra Mundial e do Holocausto. Seu núcleo filosófico é simples e radical: toda pessoa nasce livre e igual em <b>dignidade e direitos</b>, independentemente de nacionalidade, raça, sexo, religião, opinião política ou condição econômica.</p>' +
        '<p>Quatro princípios estruturam os Direitos Humanos na prova:</p>' +
        '<ul><li><b>Universalidade:</b> valem para todos os seres humanos em qualquer lugar.</li>' +
        '<li><b>Inalienabilidade:</b> não podem ser retirados, vendidos ou renunciados.</li>' +
        '<li><b>Indivisibilidade e interdependência:</b> direitos civis/políticos (liberdade, voto) e direitos econômicos/sociais/culturais (saúde, educação, moradia) dependem uns dos outros — ninguém é plenamente livre passando fome.</li>' +
        '<li><b>Historicidade:</b> são conquistas construídas em lutas sociais ao longo da história, sempre em expansão.</li></ul>' +
        '<p>No Brasil, esses princípios ganharam força máxima na <b>Constituição Federal de 1988</b> ("Constituição Cidadã"), promulgada após 21 anos de ditadura militar. Ela consagrou a <b>dignidade da pessoa humana</b> como fundamento da República (Art. 1º), protegeu os direitos individuais como <b>cláusulas pétreas</b> (não podem ser abolidos nem por emenda) e abriu caminho para marcos específicos de proteção a grupos vulneráveis, como o <b>ECA</b> (crianças e adolescentes, 1990), o <b>Estatuto do Idoso</b> (2003), a <b>Lei Maria da Penha</b> (2006) e a <b>Lei Brasileira de Inclusão</b> (2015).</p>',
      guarde: 'Direitos humanos não são privilégio de nenhum grupo: são o piso mínimo de dignidade garantido a toda pessoa simplesmente por existir.'
    },
    {
      titulo: 'Sociedade em rede, algoritmos, fake news e Byung-Chul Han',
      html: '<p>O sociólogo espanhol <b>Manuel Castells</b> definiu a era contemporânea como a <b>sociedade em rede</b>: uma estrutura social organizada em torno de redes digitais de informação e comunicação que conectam economia, cultura e política em tempo real. Nesse ambiente surge a <b>autocomunicação de massa</b> — qualquer cidadão pode produzir e distribuir conteúdo para milhares de pessoas sem depender apenas dos grandes jornais ou emissoras, impulsionando o <b>ciberativismo</b> e mobilizações descentralizadas. Ao mesmo tempo, persiste a <b>exclusão digital</b> (fosso digital), que reproduz desigualdades de classe, renda e território no acesso à conectividade de qualidade.</p>' +
        '<p>Contudo, as plataformas digitais não são praças públicas neutras: seu modelo de negócio baseia-se na <b>economia da atenção</b> e na coleta massiva de dados (<b>capitalismo de vigilância</b>, no termo de Shoshana Zuboff). Os <b>algoritmos de recomendação</b> priorizam conteúdos que geram forte reação emocional — sobretudo indignação e medo — para manter o usuário conectado por mais tempo. O resultado é a formação de <b>bolhas informacionais</b> (filtros-bolha) e <b>câmaras de eco</b>, ambientes que reforçam crenças prévias, favorecem a disseminação de <b>fake news</b> (desinformação deliberada) e consolidam a <b>pós-verdade</b> (quando emoções e crenças pessoais pesam mais que fatos verificáveis no debate público).</p>' +
        '<div class="exemplo"><b>Byung-Chul Han no ENEM:</b> o filósofo sul-coreano analisa os efeitos subjetivos e políticos do mundo hiperdigital em três conceitos muito cobrados: na <b>sociedade do cansaço</b>, o sujeito troca a disciplina externa pela <b>autoexploração</b> ("empresário de si mesmo"), levando ao esgotamento (burnout); na <b>psicopolítica</b>, o poder não reprime pela força, mas seduz e prevê comportamentos via dados digitais; e no <b>enxame digital</b>, usuários conectados reagem em ondas rápidas de indignação sem formar uma ação política duradoura nem diálogo coletivo real.</div>',
      guarde: 'Na comunicação digital, o problema não é apenas "mentira na internet": é a arquitetura algorítmica que monetiza engajamento emocional, fragmenta a esfera pública e dificulta o consenso democrático.'
    },
    {
      titulo: 'Migrações contemporâneas, refúgio e xenofobia',
      html: '<p>Os fluxos migratórios internacionais cresceram drasticamente no século XXI em razão de guerras civis, perseguições políticas e étnicas, colapsos econômicos e eventos climáticos extremos. Para o ENEM, é fundamental distinguir as categorias jurídicas e humanitárias:</p>' +
        '<table class="tab"><tr><th>Categoria</th><th>Definição principal</th></tr>' +
        '<tr><td><b>Migrante econômico / voluntário</b></td><td>Desloca-se entre países em busca de trabalho, estudo ou melhores condições de vida; mantém a proteção de seu Estado de origem.</td></tr>' +
        '<tr><td><b>Refugiado</b></td><td>Cruza fronteira internacional por fundado temor de perseguição (raça, religião, nacionalidade, opinião política ou grupo social — Convenção de 1951 da ONU) ou, na lei brasileira (Lei nº 9.474/1997), por <b>grave e generalizada violação de direitos humanos</b>.</td></tr>' +
        '<tr><td><b>Deslocado interno</b></td><td>Forçado a deixar sua casa por conflito ou desastre, mas <b>sem cruzar fronteira internacional</b>.</td></tr>' +
        '<tr><td><b>Apátrida</b></td><td>Pessoa não reconhecida como cidadã por nenhum Estado sob sua legislação.</td></tr></table>' +
        '<p>No Brasil, a <b>Lei de Migração (Lei nº 13.445/2017)</b> substituiu o antigo Estatuto do Estrangeiro da ditadura (1980), trocando a lógica de "segurança nacional" (que via o estrangeiro como ameaça) pelo <b>enfoque de direitos humanos</b>, acolhida humanitária, acesso a serviços públicos e repúdio explícito à <b>xenofobia</b> (aversão, discriminação ou hostilidade contra estrangeiros ou migrantes de outras regiões).</p>' +
        '<p>Globalmente, porém, observa-se uma contradição típica da globalização: enquanto capitais e mercadorias circulam livremente, seres humanos empobrecidos enfrentam <b>securitização das fronteiras</b> (muros, militarização, detenções) e discursos xenofóbicos que os culpam pelo desemprego local — ignorando que migrantes frequentemente suprem carências demográficas e contribuem para a economia e a diversidade cultural.</p>',
      guarde: 'Globalização seletiva: fronteiras abertas para o capital e fechadas para migrantes pobres e refugiados.'
    }
  ],

  dica: {
    itens: [
      ['Não confunda refugiado com deslocado interno', 'Ambos fogem de guerras, perseguições ou desastres, mas o refugiado cruza fronteira internacional; o deslocado interno permanece dentro do próprio país.'],
      ['Câmara de eco × liberdade de expressão', 'No ENEM, combater desinformação e exigir transparência de algoritmos são medidas de proteção à democracia, não "censura ao pensamento".'],
      ['Castells × Byung-Chul Han', 'Castells destaca a estrutura em rede e o potencial de mobilização descentralizada; Byung-Chul Han foca o esgotamento psíquico, a psicopolítica dos dados e a fragilidade do "enxame digital".'],
      ['Lei de Migração de 2017', 'Trocou a visão de estrangeiro como "ameaça à segurança nacional" pela visão de "sujeito de direitos".']
    ],
    mnemonico: 'Refugiado cruza fronteira; Deslocado fica dentro; DUDH = Universal e Indivisível.',
    mnemonicoNota: 'Três distinções certeiras que resolvem quase toda questão de Direitos Humanos e migrações.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Proclamada pela Organização das Nações Unidas em 1948, logo após o fim da Segunda Guerra Mundial, a Declaração Universal dos Direitos Humanos afirmou que todas as pessoas nascem livres e iguais em dignidade, reunindo em um mesmo documento liberdades individuais (como expressão e julgamento justo) e garantias sociais (como trabalho, educação e saúde).</p><p>A reunião dessas diferentes dimensões de garantias na Declaração de 1948 expressa o princípio da</p>',
        alternativas: {
          A: 'seletividade jurídica, restringindo os direitos sociais apenas aos países industrializados.',
          B: 'hierarquização cultural, subordinando as garantias civis aos costumes de cada governo local.',
          C: 'renunciabilidade contratual, permitindo que o cidadão negocie a perda de sua dignidade.',
          D: 'exclusividade estatal, condicionando a condição humana à posse de passaporte nacional.',
          E: 'indivisibilidade e interdependência, reconhecendo que liberdades civis e direitos sociais são inseparáveis para uma vida digna.'
        },
        correta: 'E'
      },
      passos: [
        'Observe o foco do comando: a DUDH juntou no mesmo documento <b>liberdades individuais</b> (civis/políticas) e <b>garantias sociais</b> (trabalho, saúde, educação).',
        'Na teoria dos Direitos Humanos, essa integração chama-se <b>indivisibilidade e interdependência</b>: não se pode fracionar a dignidade humana garantindo só liberdade formal sem condições materiais, nem o inverso.',
        'Os distratores violam os princípios básicos da DUDH: direitos humanos são universais (derruba A e D), inalienáveis (derruba C) e não podem ser anulados por arbítrio local (derruba B). Resposta: <b>E</b>.'
      ],
      atalho: 'Juntou direitos civis + direitos sociais na DUDH/1948 = indivisibilidade e interdependência.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Relatórios sobre o consumo de notícias em redes sociais digitais apontam que sistemas automatizados de recomendação tendem a entregar aos usuários publicações alinhadas às suas opiniões prévias e carregadas de forte apelo emocional, pois esses conteúdos aumentam o tempo de permanência na tela e a receita publicitária das plataformas.</p><p>Um efeito sociopolítico recorrente dessa lógica algorítmica sobre a esfera pública contemporânea é o(a)</p>',
        alternativas: {
          A: 'estímulo automático ao contraditório e à checagem rigorosa de dados científicos.',
          B: 'formação de bolhas informacionais e câmaras de eco que favorecem a polarização e a desinformação.',
          C: 'eliminação de interesses comerciais na circulação de conteúdos jornalísticos na internet.',
          D: 'universalização imediata da alfabetização midiática em todas as faixas de renda.',
          E: 'neutralização das emoções no debate eleitoral graças à mediação imparcial dos algoritmos.'
        },
        correta: 'B'
      },
      passos: [
        'Identifique o mecanismo descrito: algoritmos priorizam afinidade prévia + apelo emocional para maximizar tempo de tela e lucro (<b>economia da atenção</b>).',
        'Quando cada pessoa só recebe o que confirma suas crenças prévias, formam-se <b>bolhas informacionais</b> e <b>câmaras de eco</b>, terreno fértil para polarização radical e propagação de <b>fake news</b>.',
        'Os algoritmos não são neutros nem imparciais (elimina C e E), tampouco estimulam automaticamente o contraditório (A) ou a alfabetização midiática (D). Gabarito: <b>B</b>.'
      ],
      atalho: 'Algoritmo + tempo de tela + apelo emocional = bolha informacional + câmara de eco + pós-verdade.'
    }
  ],

  pegadinhas: [
    ['Achar que Direitos Humanos protegem apenas um grupo específico', 'O princípio da universalidade garante que os direitos humanos pertencem a toda e qualquer pessoa — vítimas, trabalhadores, migrantes, crianças, idosos e também pessoas submetidas ao sistema de justiça, garantindo o devido processo legal.'],
    ['Confundir pós-verdade com simples erro de informação', 'Pós-verdade não é apenas um engano acidental: é um cenário cultural e político em que apelos emocionais e crenças ideológicas moldam a opinião pública mais fortemente do que fatos objetivos comprovados.'],
    ['Tratar algoritmos como ferramentas "matematicamente neutras"', 'Algoritmos são programados com objetivos econômicos (como maximizar cliques e tempo de tela) e treinados com dados históricos da sociedade — podendo reproduzir vieses discriminatórios e amplificar polarização.'],
    ['Chamar todo imigrante de refugiado', 'Todo refugiado é um migrante internacional, mas nem todo migrante é refugiado. O refúgio exige fuga de perseguição, conflito armado ou grave violação de direitos humanos, garantindo o princípio jurídico da não devolução (non-refoulement).']
  ],

  checagem: [
    'A questão sobre Direitos Humanos destaca qual princípio (universalidade, inalienabilidade, indivisibilidade ou historicidade)?',
    'Na análise da internet, a alternativa critica a economia da atenção/algoritmos sem cair no erro de dizer que a tecnologia é "neutra"?',
    'Na questão sobre migrações, o deslocamento é voluntário (econômico) ou forçado (refugiado/deslocado interno)?',
    'Se aparece Byung-Chul Han, liguei o texto a autoexploração, psicopolítica ou enxame digital?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Promulgada em outubro de 1988, a atual Constituição brasileira ficou conhecida como "Constituição Cidadã" por romper com o autoritarismo do regime militar e incorporar amplamente os princípios da Declaração Universal dos Direitos Humanos. Além de assegurar liberdades individuais e o voto universal, o texto constitucional reconheceu a saúde como direito de todos e dever do Estado e previu legislação específica de proteção integral à infância, aos idosos e aos povos indígenas.</p><p>O marco constitucional descrito no texto consolidou no Brasil uma concepção de cidadania fundamentada na</p>',
      alternativas: {
        A: 'vinculação exclusiva dos direitos sociais aos trabalhadores formais da indústria urbana.',
        B: 'supressão das garantias individuais sempre que necessário para acelerar o crescimento econômico.',
        C: 'revogação do dever estatal na oferta de políticas públicas de saúde e assistência.',
        D: 'dignidade da pessoa humana e na proteção universal de direitos civis, políticos e sociais.',
        E: 'homogeneização cultural obrigatória das populações indígenas à sociedade nacional.'
      },
      correta: 'D',
      comentario: 'A Constituição de 1988 colocou a dignidade da pessoa humana no centro do ordenamento jurídico (Art. 1º), superando a "cidadania regulada" (o que elimina A) e assegurando universalização de direitos (como o SUS) e proteção a grupos vulneráveis e povos originários (o que elimina B, C e E).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em 2017, entrou em vigor no Brasil a Lei de Migração (Lei nº 13.445), substituindo o antigo Estatuto do Estrangeiro editado em 1980. Enquanto a norma anterior enquadrava o imigrante sob a ótica da segurança nacional e restringia sua atuação política, a nova legislação passou a assegurar igualdade de acesso a serviços públicos de saúde e educação, acolhida humanitária e repúdio à discriminação contra migrantes.</p><p>A mudança legislativa apresentada no texto representa uma transição paradigmática voltada para o(a)</p>',
      alternativas: {
        A: 'reconhecimento do migrante como sujeito de direitos humanos e o combate à xenofobia.',
        B: 'militarização permanente das fronteiras como política prioritária de acolhimento.',
        C: 'proibição do ingresso de pessoas oriundas de países em situação de crise humanitária.',
        D: 'impedimento de que estrangeiros residentes tenham acesso ao sistema público de saúde.',
        E: 'extinção do estatuto jurídico do refúgio nas relações diplomáticas brasileiras.'
      },
      correta: 'A',
      comentario: 'A Lei de Migração de 2017 abandonou a doutrina de segurança nacional da ditadura (que tratava o estrangeiro com desconfiança) e adotou o paradigma dos direitos humanos, prevendo visto de acolhida humanitária, acesso a serviços públicos e combate explícito à xenofobia. As demais alternativas afirmam exatamente o oposto.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para o sociólogo Manuel Castells, a expansão da internet e dos dispositivos móveis inaugurou uma forma inédita de comunicação chamada "autocomunicação de massa": a produção de mensagens é autogerada, a emissão é autodirecionada e a recepção é autosselecionada em redes horizontais. Esse fenômeno permitiu que movimentos sociais contemporâneos convocassem protestos e campanhas globais sem depender exclusivamente de emissoras de televisão ou jornais tradicionais.</p><p>Contudo, estudos sobre a sociedade em rede no Brasil também alertam que o potencial democrático descrito por Castells permanece limitado por um fator estrutural, relacionado à</p>',
      alternativas: {
        A: 'ausência total de regulamentação estatal sobre a telefonia fixa no país.',
        B: 'incapacidade técnica das redes digitais de transmitir vídeos e textos em tempo real.',
        C: 'persistência da exclusão digital e da desigualdade socioeconômica no acesso qualificado à internet.',
        D: 'proibição legal de manifestações políticas organizadas por meio de aplicativos de mensagens.',
        E: 'substituição completa das desigualdades de classe pela igualdade de acesso à banda larga.'
      },
      correta: 'C',
      comentario: 'Embora a sociedade em rede amplie a capacidade de mobilização (autocomunicação de massa), o acesso à internet de qualidade (banda larga fixa, dispositivos adequados, letramento digital) ainda é profundamente desigual no Brasil, reproduzindo desigualdades de renda, escolaridade e região — fenômeno chamado de exclusão digital ou fosso digital.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O gráfico abaixo apresenta a evolução aproximada do número de pessoas deslocadas à força no mundo em razão de guerras, conflitos armados, perseguições e graves violações de direitos humanos (incluindo refugiados, solicitantes de refúgio e deslocados internos), segundo levantamentos do Alto Comissariado das Nações Unidas para Refugiados (ACNUR):</p><p>Diante do cenário retratado no gráfico, a resposta adotada por diversos países ricos baseada na construção de muros, no fechamento de portos e em discursos que culpabilizam estrangeiros por crises econômicas expressa o fenômeno da</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Pessoas deslocadas à força no mundo (em milhões · referência ACNUR)',
        xLabel: 'Ano',
        yLabel: 'Milhões de pessoas',
        zero: true,
        x: ['2014', '2016', '2018', '2020', '2022', '2023'],
        y: [59.5, 65.6, 70.8, 82.4, 108.4, 117.3]
      },
      alternativas: {
        A: 'integração cosmopolita, que garante livre circulação irrestrita de trabalhadores no planeta.',
        B: 'aplicação plena da Convenção de 1951, que prioriza a acolhida humanitária nas fronteiras.',
        C: 'redução das tensões geopolíticas internacionais na última década.',
        D: 'assimilação multicultural espontânea sem conflitos identitários nos países receptores.',
        E: 'securitização das fronteiras associada à xenofobia, revelando o caráter seletivo da globalização.'
      },
      correta: 'E',
      comentario: 'O gráfico mostra o quase dobrar do número de pessoas deslocadas à força em menos de uma década (de 59,5 para 117,3 milhões). Diante dessa crise humanitária, muros, fechamento de portos e discursos culpabilizadores evidenciam a securitização das fronteiras e a xenofobia — escancarando uma globalização seletiva, aberta para fluxos financeiros e fechada para populações vulneráveis.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>No ensaio <i>No enxame: perspectivas do digital</i>, o filósofo Byung-Chul Han argumenta que a massa tradicional das praças e assembleias possuía voz coletiva e capacidade de construir projetos políticos compartilhados. O "enxame digital", por sua vez, compõe-se de indivíduos isolados diante de suas telas que produzem ondas instantâneas de indignação (<i>shitstorms</i>), mas se dispersam tão rapidamente quanto se formam, sem consolidar laços comunitários nem ação política transformadora.</p><p>De acordo com a crítica filosófico-sociológica de Byung-Chul Han apresentada no texto, a comunicação nas redes digitais tende a fragilizar a política democrática porque</p>',
      alternativas: {
        A: 'impede a circulação rápida de mensagens individuais entre usuários geograficamente distantes.',
        B: 'substitui a deliberação coletiva duradoura por reações efêmeras e fragmentadas de indivíduos isolados.',
        C: 'fortalece os sindicatos e as assembleias presenciais como únicos espaços de expressão pública.',
        D: 'suprime a exposição pessoal dos usuários, obrigando-os ao anonimato absoluto na rede.',
        E: 'elimina os conflitos simbólicos ao transformar a internet em um ambiente de consenso racional.'
      },
      correta: 'B',
      comentario: 'Para Byung-Chul Han, o enxame digital não forma um "nós" político estável: trata-se de indivíduos isolados e hiperconectados que disparam ondas fugazes de indignação sem compromisso duradouro nem deliberação coletiva. A internet acelera a circulação (elimina A) e estimula a hiperexposição (elimina D), mas fragmenta o espaço comum em vez de gerar consenso racional (elimina E).'
    }
  ]
};
