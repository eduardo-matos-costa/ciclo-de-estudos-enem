/* Missão · Geografia 08 · Indústria, energia, transportes, comércio e serviços
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-08'] = {
  id: 'geo-08',
  materia: 'geo',
  titulo: 'Indústria, energia, transportes, comércio e serviços',
  gancho: 'De onde sai a eletricidade, por onde viaja a soja e por que fábricas fogem das metrópoles — a engrenagem do espaço produtivo brasileiro.',
  minutos: 40,

  abertura: {
    incidencia: '10,6% das questões de Geografia (Nota 4/10 · Núcleo): cai com gráficos, tabelas comparativas e mapas de fluxos',
    porque: 'O ENEM testa se você entende relações espaciais concretas: por que a indústria sai da Grande São Paulo rumo ao interior e a outros estados (deseconomias de aglomeração e guerra fiscal), qual a diferença entre matriz energética e matriz elétrica, por que o Brasil gasta tanto com frete rodoviário e como o setor terciário e as commodities moldam nossa inserção na economia global.',
    estudar: [
      'Revoluções Industriais (da 1ª à Indústria 4.0), modelos produtivos (fordismo × toyotismo) e desconcentração industrial',
      'Guerra fiscal e fatores locacionais contemporâneos no território brasileiro',
      'Matriz energética vs. matriz elétrica (Brasil × Mundo) e impactos socioambientais de cada fonte',
      'Modais de transporte (rodoviário, ferroviário, hidroviário e cabotagem) e o Custo Brasil',
      'Terciarização da economia, comércio exterior brasileiro e pauta exportadora de commodities'
    ],
    formulas: [
      ['Matriz energética ≠ elétrica', 'energética = toda energia (inclui combustíveis); elétrica = só geração de eletricidade'],
      ['Elétrica BR (~85%+ renovável)', 'hidrelétrica lidera (~60%), com forte avanço de eólica e solar'],
      ['Desconcentração industrial', 'fuga das deseconomias de aglomeração + guerra fiscal (isenção de ICMS)'],
      ['Rodoviarismo (>60% cargas)', 'flexível em curtas distâncias, mas caro e poluente para commodities em longas rotas'],
      ['Terciarização ≠ Terceirização', 'terciarização = peso do setor terciário no PIB; terceirização = subcontratação de serviços']
    ],
    napratica: 'Em gráficos comparando Brasil e mundo, o erro nº 1 é confundir matriz energética (onde o petróleo ainda é a maior fatia individual no Brasil) com matriz elétrica (amplamente renovável).'
  },

  teoria: [
    {
      titulo: 'Revoluções Industriais, desconcentração espacial e guerra fiscal',
      html: '<p>A indústria transformou sucessivamente a organização do espaço geográfico: a <b>1ª Revolução</b> (séc. XVIII, Inglaterra) baseou-se em carvão, vapor e têxteis; a <b>2ª Revolução</b> (séc. XIX–XX) trouxe eletricidade, petróleo, aço e o modelo <b>fordista-taylorista</b> (produção em massa, estoques grandes, linha de montagem rígida); a <b>3ª Revolução</b> (meio técnico-científico-informacional) consagrou informática, robótica e <b>toyotismo</b> (produção flexível, <i>just-in-time</i>, qualificação polivalente); e a <b>4ª Revolução (Indústria 4.0)</b> integra inteligência artificial, internet das coisas e automação em rede.</p>' +
        '<p>No Brasil, a industrialização concentrou-se historicamente no <b>Sudeste</b> (especialmente São Paulo e Rio de Janeiro), herdando capital cafeeiro, ferrovias, energia e mercado consumidor. A partir da década de 1970, iniciou-se uma <b>desconcentração industrial relativa</b> em direção ao interior paulista, Sul, Nordeste, Centro-Oeste e Zona Franca de Manaus.</p>' +
        '<div class="exemplo"><b>Por que fábricas saem das metrópoles?</b> Dois motores agem juntos: <b>deseconomias de aglomeração</b> nas grandes capitais (terrenos caros, congestionamentos, poluição, salários maiores e sindicatos fortes) e a <b>guerra fiscal</b> — disputa entre estados e municípios que oferecem isenção de impostos (sobretudo ICMS), terrenos gratuitos e infraestrutura para atrair plantas industriais. Ainda assim, sedes financeiras, centros de P&amp;D e decisões continuam concentrados em São Paulo.</div>',
      guarde: 'Desconcentração industrial não significa desaparecimento do Sudeste: fábricas se espalham buscando custos menores, enquanto o comando financeiro e tecnológico segue concentrado.'
    },
    {
      titulo: 'Matriz energética e matriz elétrica: Brasil × Mundo',
      html: '<p>Não confunda os dois conceitos: a <b>matriz energética</b> soma toda a energia consumida em um país (transportes, indústria, residências e geração elétrica); já a <b>matriz elétrica</b> considera apenas as fontes usadas para produzir eletricidade.</p>' +
        '<table class="tab"><tr><th>Recorte</th><th>Brasil (perfil recente)</th><th>Mundo (perfil recente)</th></tr>' +
        '<tr><td><b>Matriz energética</b></td><td>~48% renovável (derivados de cana/biomassa, hidráulica, eólica/solar) e ~52% não renovável (<b>petróleo e derivados lideram</b>, ~35%, por causa dos transportes).</td><td>~85% não renovável (petróleo, carvão mineral e gás natural dominam amplamente).</td></tr>' +
        '<tr><td><b>Matriz elétrica</b></td><td>~88% renovável: <b>hidrelétrica (~60%)</b>, eólica (~15%), biomassa (~8%), solar (~7%); fósseis/nuclear (~10%).</td><td>~60–70% não renovável (<b>carvão e gás natural</b> lideram); renováveis em torno de 30%.</td></tr></table>' +
        '<p>Embora renovável, toda fonte tem trade-offs: <b>hidrelétricas</b> em planícies (como na Amazônia) alagam florestas, deslocam populações ribeirinhas e indígenas e sofrem com crises hídricas; <b>eólica e solar</b> (em franca expansão no Nordeste) emitem baixíssimo carbono na operação, mas são <b>intermitentes</b> (dependem de vento e sol) e exigem linhas de transmissão e respaldo do Sistema Interligado Nacional (SIN); a <b>biomassa</b> (etanol e bagaço de cana) reduz emissões líquidas, mas pode pressionar uso do solo.</p>',
      guarde: 'No Brasil, a matriz elétrica é majoritariamente renovável (hidráulica + eólica + solar + biomassa), mas na matriz energética total o petróleo ainda tem peso decisivo por causa do transporte rodoviário.'
    },
    {
      titulo: 'Modais de transporte, terciarização e comércio exterior',
      html: '<p>Desde o governo JK e a opção pela indústria automobilística nos anos 1950, o Brasil consolidou o <b>rodoviarismo</b>: mais de <b>60% das cargas</b> circulam por estradas. O modal rodoviário tem baixo custo inicial de implantação e alta flexibilidade ("porta a porta") em curtas e médias distâncias, mas apresenta alto custo por tonelada/km, elevado consumo de diesel e manutenção cara em um país de dimensões continentais.</p>' +
        '<table class="tab"><tr><th>Modal</th><th>Custo de implantação</th><th>Custo operacional / frete</th><th>Uso ideal</th></tr>' +
        '<tr><td><b>Rodoviário</b></td><td>Baixo a médio</td><td>Alto em longas rotas</td><td>Curtas distâncias e cargas fracionadas de maior valor</td></tr>' +
        '<tr><td><b>Ferroviário</b></td><td>Alto</td><td>Baixo</td><td>Grandes volumes de commodities (minérios, grãos) em longas distâncias</td></tr>' +
        '<tr><td><b>Hidroviário / Cabotagem</b></td><td>Baixo a médio (aproveita rios e costa)</td><td>Muito baixo</td><td>Cargas pesadas e volumosas; pouco poluente, mas mais lento</td></tr></table>' +
        '<p>Esse desequilíbrio compõe o <b>Custo Brasil</b> (encarecimento estrutural da produção por gargalos logísticos, tributários e burocráticos). A solução apontada pela geografia econômica é a <b>intermodalidade</b>: integrar ferrovias, hidrovias, cabotagem e rodovias.</p>' +
        '<p>Nos setores econômicos, o Brasil acompanha a <b>terciarização</b>: o setor de comércio e serviços responde por mais de 70% do PIB e da ocupação, combinando serviços modernos (tecnologia, finanças) com uma <b>hipertrofia do terciário</b> marcada por informalidade e trabalho plataformizado. No <b>comércio exterior</b>, o país mantém superávits apoiados em <b>commodities</b> (soja, minério de ferro, petróleo bruto, carnes), com a <b>China</b> como principal parceiro, enquanto importa bens industrializados de alta tecnologia — o que evidencia o processo de <b>reprimarização</b> da pauta exportadora.</p>',
      guarde: 'Longa distância + grande volume de grãos ou minérios = ferrovia e hidrovia. Rodovia para commodities encarece o frete e agrava o Custo Brasil.'
    }
  ],

  dica: {
    itens: [
      ['Cheque o título do gráfico', 'Antes de responder qualquer questão de energia, confirme se o gráfico é de <b>matriz elétrica</b> (só eletricidade) ou <b>matriz energética</b> (toda energia, incluindo gasolina e diesel).'],
      ['Terciarização ≠ Terceirização', 'Terciarização é o crescimento do setor terciário (comércio e serviços) na economia. Terceirização é uma empresa contratar outra para executar atividades como limpeza, TI ou segurança.'],
      ['Intermitência de eólica e solar', 'São fontes limpas e crescentes no Nordeste, mas não geram em ritmo constante 24h por dia — exigem integração na rede nacional (SIN) com hidrelétricas e outras fontes.'],
      ['Pauta exportadora brasileira', 'Exportamos commodities (baixo valor agregado, sujeitas a preços internacionais) e importamos máquinas, chips e fármacos (alto valor agregado).']
    ],
    mnemonico: 'Curta distância = Rodovia; Longa e pesada = Ferrovia e Hidrovia.',
    mnemonicoNota: 'A escolha racional do modal depende da distância, do volume e do valor agregado da carga.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>A partir da década de 1970, diversas indústrias originalmente instaladas na Região Metropolitana de São Paulo transferiram suas unidades fabris para cidades médias do interior paulista, para o Sul de Minas Gerais ou para estados do Nordeste, mantendo, contudo, seus escritórios centrais e departamentos financeiros na capital paulista.</p><p>Esse movimento espacial da atividade industrial explica-se principalmente pela busca de</p>',
        alternativas: {
          A: 'proximidade imediata das reservas de carvão mineral do Norte do país.',
          B: 'redução de custos produtivos diante das deseconomias de aglomeração metropolitanas e dos incentivos fiscais oferecidos por outros governos.',
          C: 'eliminação total da dependência das redes rodoviárias e de telecomunicações do Sudeste.',
          D: 'substituição do modelo toyotista pela produção artesanal familiar em áreas rurais.',
          E: 'concentração obrigatória da mão de obra sindicalizada em polos exclusivos de exportação.'
        },
        correta: 'B'
      },
      passos: [
        'Identifique o fenômeno descrito: saída de fábricas da Grande São Paulo para o interior e outros estados, mantendo a gestão na metrópole = <b>desconcentração industrial relativa</b>.',
        'Ligue aos dois fatores clássicos: <b>deseconomias de aglomeração</b> (custos altos, trânsito, terreno caro na metrópole) e <b>guerra fiscal</b> (isenções de ICMS e terrenos em outros estados).',
        'Elimine: carvão mineral fica no Sul, não no Norte (A); a integração continua dependendo de redes de transporte e informação (C); o movimento não é volta ao artesanato (D) nem busca por sindicatos mais fortes (E).'
      ],
      atalho: 'Fábrica sai da metrópole + sede fica na capital = desconcentração industrial impulsionada por custos menores e guerra fiscal.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>O agronegócio do Centro-Oeste brasileiro registrou forte expansão na produção de grãos nas últimas décadas, mas enfrenta perda de competitividade internacional porque grande parte da safra percorre mais de 1.500 km por estradas de rodagem até os portos do Sudeste e do Sul, encarecendo o produto final e elevando as emissões de gases de efeito estufa.</p><p>Uma medida estrutural capaz de reduzir esse gargalo logístico e o impacto ambiental associado é</p>',
        alternativas: {
          A: 'substituir todos os portos marítimos por transporte aéreo cargueiro de alta velocidade.',
          B: 'ampliar a pavimentação de vias urbanas dentro das metrópoles costeiras do Sudeste.',
          C: 'concentrar toda a produção de soja nas faixas litorâneas para dispensar o transporte interno.',
          D: 'investir na intermodalidade, expandindo ferrovias e hidrovias conectadas aos portos do Arco Norte e do litoral.',
          E: 'restringir a navegação de cabotagem para preservar o monopólio das frotas de caminhões.'
        },
        correta: 'D'
      },
      passos: [
        'Diagnostique o problema: cargas pesadas e volumosas (grãos) percorrendo longas distâncias (>1.500 km) pelo modal rodoviário.',
        'O modal mais eficiente para longas distâncias e grande volume é o <b>ferroviário</b> e o <b>hidroviário</b>, integrados a rodovias de curta distância (intermodalidade) e aos portos do Arco Norte.',
        'Elimine: transporte aéreo (A) é caríssimo para commodities; mudar toda a produção de soja para o litoral (C) é geograficamente inviável; restringir cabotagem (E) pioraria o problema.'
      ],
      atalho: 'Commodities em longa distância + redução de frete e CO₂ = ferrovias, hidrovias e intermodalidade.'
    }
  ],

  pegadinhas: [
    ['Dizer que o Brasil não usa petróleo porque sua matriz é renovável', 'A matriz <b>elétrica</b> brasileira é majoritariamente renovável (~88%), mas a matriz <b>energética</b> total ainda tem mais de 50% de fontes não renováveis, com o petróleo liderando nos transportes.'],
    ['Achar que hidrelétrica não causa impacto ambiental', 'Ela emite muito menos gases de efeito estufa na operação que termelétricas a carvão, mas provoca alagamento de ecossistemas, emissão de metano pela matéria orgânica submersa e deslocamento de comunidades.'],
    ['Confundir desconcentração industrial com perda de importância de São Paulo', 'São Paulo reduziu sua fatia relativa no valor da transformação industrial, mas continua sendo o maior parque industrial e o principal centro financeiro, tecnológico e de decisão do país.'],
    ['Chamar todo crescimento do setor terciário de modernização avançada', 'O setor terciário abriga tanto serviços sofisticados (bancos, TI) quanto trabalho informal, subemprego e atividades precárias (hipertrofia do terciário).']
  ],

  checagem: [
    'Por que a matriz elétrica brasileira é muito mais renovável que a matriz elétrica mundial?',
    'O que é guerra fiscal e quais vantagens e problemas ela traz para o território brasileiro?',
    'Por que o rodoviarismo eleva o Custo Brasil no escoamento de grãos e minérios?',
    'Qual a diferença entre terciarização da economia e terceirização do trabalho?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>O gráfico compara a participação aproximada das principais fontes na geração de eletricidade (matriz elétrica) do Brasil e do mundo em anos recentes.</p><p>A leitura dos dados evidencia uma característica estrutural da matriz elétrica brasileira em comparação à média mundial, expressa pelo(a)</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Matriz elétrica: Brasil × Mundo (% da geração)',
        xLabel: 'Fonte de geração elétrica',
        yLabel: 'Participação (%)',
        x: ['Hidrelétrica', 'Eólica', 'Biomassa', 'Solar', 'Fósseis e Nuclear'],
        series: [
          { label: 'Brasil (%)', data: [60, 15, 8, 7, 10] },
          { label: 'Mundo (%)', data: [15, 8, 2, 5, 70] }
        ]
      },
      alternativas: {
        A: 'amplo predomínio de fontes renováveis, com destaque para a geração hidrelétrica complementada por eólica, biomassa e solar.',
        B: 'dependência superior a 60% de usinas termelétricas movidas a carvão mineral e gás natural.',
        C: 'ausência de diversificação energética devido à inexistência de geração eólica e solar no território.',
        D: 'equivalência percentual entre o peso das fontes fósseis na geração elétrica brasileira e na mundial.',
        E: 'predomínio absoluto da energia nuclear como estratégia para compensar a falta de bacias hidrográficas.'
      },
      correta: 'A',
      comentario: 'Somando as fontes renováveis no gráfico, o Brasil atinge 90% (60% hidrelétrica + 15% eólica + 8% biomassa + 7% solar), enquanto no mundo fósseis e nuclear representam 70%. As demais alternativas contradizem diretamente as barras exibidas.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Na transição do fordismo para o toyotismo, intensificada na Terceira Revolução Industrial, grandes fábricas deixaram de manter estoques gigantescos de peças e passaram a produzir sob demanda, integrando fornecedores em rede e exigindo trabalhadores capazes de operar diferentes etapas do processo produtivo.</p><p>Esse modelo de organização industrial é conhecido pela adoção do princípio</p>',
      alternativas: {
        A: 'da produção rígida em massa voltada exclusivamente para mercados locais isolados.',
        B: 'do trabalho artesanal não mecanizado com controle integral do tempo pelo operário.',
        C: 'da acumulação flexível e do sistema <i>just-in-time</i>, reduzindo estoques e acelerando a adaptação ao consumo.',
        D: 'da estatização obrigatória das cadeias produtivas para eliminar a concorrência global.',
        E: 'da concentração fixa de todas as etapas de montagem no mesmo galpão sem uso de informática.'
      },
      correta: 'C',
      comentario: 'O toyotismo (acumulação flexível) caracteriza-se pela produção enxuta (<i>just-in-time</i>), estoques mínimos, terceirização de componentes e mão de obra polivalente apoiada em microeletrônica e informática. As opções A e E descrevem traços do fordismo clássico.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Nas duas últimas décadas, o Nordeste brasileiro consolidou-se como o principal polo de geração de energia eólica do país, concentrando mais de 80% da potência instalada dessa fonte, beneficiado pela constância dos ventos alísios e pela complementaridade com o regime de chuvas das bacias do Centro-Sul.</p><p>Do ponto de vista estratégico do Sistema Interligado Nacional (SIN), uma vantagem relevante dessa complementaridade é que</p>',
      alternativas: {
        A: 'elimina totalmente a necessidade de linhas de transmissão entre as regiões brasileiras.',
        B: 'substitui o petróleo como combustível direto de caminhões e aeronaves comerciais.',
        C: 'impede a ocorrência de variações sazonais de vento na faixa litorânea nordestina.',
        D: 'torna desnecessária qualquer regulação ambiental para a instalação de aerogeradores no semiárido.',
        E: 'permite poupar água nos reservatórios hidrelétricos nos meses mais secos, quando a intensidade dos ventos no Nordeste costuma aumentar.'
      },
      correta: 'E',
      comentario: 'No Nordeste, o período de ventos mais intensos (segundo semestre) coincide justamente com a estação seca das principais bacias hidrelétricas do Sudeste e Centro-Oeste. Integrados pelo SIN, os parques eólicos ajudam a poupar água dos reservatórios e dão maior segurança energética ao país.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Nos últimos decênios, governos estaduais brasileiros intensificaram a concessão de créditos presumidos de ICMS, doação de terrenos e obras de acesso para atrair montadoras, indústrias calçadistas e centros de distribuição que antes se concentravam no eixo Rio–São Paulo.</p><p>Embora acelere a geração inicial de empregos nos locais receptores, essa prática — conhecida como guerra fiscal — é criticada por especialistas porque</p>',
      alternativas: {
        A: 'proíbe constitucionalmente a instalação de indústrias de capital nacional fora do Sudeste.',
        B: 'reduz a arrecadação tributária conjunta dos entes federativos e pode estimular migração de fábricas assim que os benefícios expiram.',
        C: 'impede que estados do Nordeste e do Centro-Oeste participem do comércio exterior brasileiro.',
        D: 'elimina as diferenças regionais de infraestrutura educacional e tecnológica em curto prazo.',
        E: 'obriga as empresas beneficiadas a manter seus salários acima da média das capitais industriais.'
      },
      correta: 'B',
      comentario: 'A guerra fiscal gera disputa predatória entre estados: ao abrir mão de impostos para vencer o vizinho, o setor público reduz sua capacidade de arrecadação e investimento social, além de atrair empresas "nômades" que podem migrar quando o incentivo acaba.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Analise os dados estilizados da pauta de comércio exterior de um país emergente com perfil semelhante ao do Brasil atual:</p><table class="q-tab"><tr><th>Fluxo comercial</th><th>Principais produtos</th><th>Participação aproximada</th></tr><tr><td>Exportações</td><td>Soja, minério de ferro, petróleo bruto, carnes, celulose</td><td>~70% produtos básicos e semimanufaturados</td></tr><tr><td>Importações</td><td>Semicondutores, máquinas industriais, fertilizantes, fármacos</td><td>~75% bens manufaturados de média e alta tecnologia</td></tr></table><p>A assimetria revelada pela tabela evidencia uma vulnerabilidade econômica estrutural associada à</p>',
      alternativas: {
        A: 'autossuficiência tecnológica plena na produção de insumos industriais de ponta.',
        B: 'ausência de demanda internacional pelos produtos primários produzidos pelo país.',
        C: 'estabilidade permanente dos preços das commodities frente aos produtos industrializados.',
        D: 'reprimarização da pauta exportadora, que amplia a exposição às oscilações dos preços internacionais de commodities e à deterioração dos termos de troca.',
        E: 'eliminação do superávit comercial em razão do fechamento total do mercado agrícola externo.'
      },
      correta: 'D',
      comentario: 'Exportar majoritariamente bens primários (commodities) e importar tecnologia de alto valor agregado caracteriza a reprimarização da pauta exportadora. Essa estrutura torna a economia mais sensível a quedas nos preços internacionais das commodities e reforça a dependência tecnológica (deterioração dos termos de troca).'
    }
  ]
};
