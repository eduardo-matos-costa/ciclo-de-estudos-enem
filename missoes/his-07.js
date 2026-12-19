/* Missão · História 07 · República Populista e Ditadura Militar (1945–1985)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['his-07'] = {
  id: 'his-07',
  materia: 'his',
  titulo: 'República Populista e Ditadura Militar (1945–1985)',
  gancho: 'Entre o voto de massas de 1945 e o AI-5 de 1968, o Brasil disputou que projeto de desenvolvimento e cidadania cabia no país.',
  minutos: 40,

  abertura: {
    incidencia: '7,4% das questões de História (Nota 5/10 · Núcleo): cai quase todo ano em conexões com economia, cultura e direitos',
    porque: 'O ENEM não pede lista de generais-presidentes nem datas isoladas de batalhas. Ele cobra projetos econômicos em conflito (nacionalismo vs. capital estrangeiro), mecanismos jurídicos do autoritarismo (Atos Institucionais e censura), a cultura como espaço de resistência e as contradições entre crescimento do PIB e concentração de renda no Milagre Econômico.',
    estudar: [
      'A experiência democrática de 1945–1964: Dutra, 2º governo Vargas e o projeto nacional-desenvolvimentista',
      'O desenvolvimentismo de JK (Plano de Metas e Brasília) e a polarização em Jânio e Jango (Reformas de Base)',
      'O Golpe civil-militar de 1964, a Doutrina de Segurança Nacional e a escalada dos Atos Institucionais (AI-1, AI-2, AI-5)',
      'Censura, repressão política e resistência cultural na MPB, na Tropicália e no teatro',
      'Milagre Econômico, crise dos anos 1970, distensão, Lei da Anistia e campanha das Diretas Já'
    ],
    formulas: [
      ['1946–1964', 'Constituição democrática, Petrobras (1953), Brasília (1960) e Reformas de Base'],
      ['AI-1 e AI-2', 'cassações, eleições indiretas e bipartidarismo (ARENA × MDB)'],
      ['AI-5 (1968)', 'fechamento do Congresso, censura prévia e fim do habeas corpus político'],
      ['Milagre (1969–73)', 'PIB alto + arrocho salarial + endividamento externo + concentração de renda'],
      ['1979–1984', 'Lei da Anistia, pluripartidarismo, greves do ABC e Diretas Já']
    ],
    napratica: 'Quando a questão traz uma letra de MPB dos anos 1970 ou um decreto do regime, a chave está em identificar o uso da metáfora contra a censura ou o instrumento institucional que restringiu direitos civis.'
  },

  teoria: [
    {
      titulo: 'A República Populista (1945–1964): projetos de desenvolvimento em disputa',
      html: '<p>Com o fim do Estado Novo em 1945, o Brasil inaugurou sua primeira experiência democrática de massas, marcada pela <b>Constituição de 1946</b>, pelo voto direto (ainda vedado aos analfabetos) e pelo crescimento urbano-industrial. O período é chamado de <b>República Populista</b> (ou Experiência Democrática) pela relação direta entre lideranças políticas e trabalhadores urbanos, mediada pelo Estado e pela CLT.</p>' +
        '<table class="tab"><tr><th>Governo</th><th>Marca política e econômica</th><th>Tensão central</th></tr>' +
        '<tr><td><b>Eurico Gaspar Dutra</b> (1946–1951)</td><td>Constituição de 1946, alinhamento aos EUA na Guerra Fria, Plano SALTE e abertura às importações.</td><td>Cassação do registro do PCB (1947) e queima das reservas cambiais.</td></tr>' +
        '<tr><td><b>Getúlio Vargas</b> (1951–1954)</td><td>Nacional-desenvolvimentismo: campanha "O petróleo é nosso", criação da <b>Petrobras</b> (1953) e do BNDE.</td><td>Pressão da UDN, setores empresariais e militares; atentado da Rua Tonelero e suicídio com a Carta-Testamento.</td></tr>' +
        '<tr><td><b>Juscelino Kubitschek</b> (1956–1961)</td><td><b>Plano de Metas</b> ("50 anos em 5"), construção de <b>Brasília</b>, indústria automobilística e rodoviarismo (tripé: Estado + capital nacional + capital estrangeiro).</td><td>Forte industrialização com alta da inflação, dívida externa e concentração de renda.</td></tr>' +
        '<tr><td><b>Jânio Quadros</b> (1961)</td><td>Austeridade moralista, cortes de subsídios e <b>Política Externa Independente</b> (reaproximação com bloco socialista).</td><td>Isolamento no Congresso e renúncia após sete meses, abrindo crise sucessória.</td></tr>' +
        '<tr><td><b>João Goulart</b> (1961–1964)</td><td>Campanha da Legalidade, fase parlamentarista e retorno ao presidencialismo (1963); proposta das <b>Reformas de Base</b> (agrária, urbana, bancária, educacional e voto do analfabeto).</td><td>Polarização no contexto da Guerra Fria, inflação elevada, Comício da Central do Brasil e Marcha da Família com Deus pela Liberdade.</td></tr></table>' +
        '<div class="exemplo"><b>Vargas × JK na economia:</b> ambos industrializaram o país, mas por caminhos distintos. Vargas priorizou o <b>capital estatal</b> em indústrias de base (Petrobras, CSN, Vale); JK acelerou o crescimento associando o Estado ao <b>capital multinacional</b> nos bens de consumo duráveis (automóveis e eletrodomésticos).</div>',
      guarde: 'De 1945 a 1964, o eixo das crises políticas sempre cruzou desenvolvimento econômico, redistribuição social e alinhamento na Guerra Fria.'
    },
    {
      titulo: 'O Golpe de 1964, os Atos Institucionais e a resistência cultural',
      html: '<p>Em <b>31 de março / 1º de abril de 1964</b>, uma articulação <b>civil-militar</b> — reunindo Forças Armadas, grandes empresários, setores da imprensa, camadas médias conservadoras e apoio estratégico dos Estados Unidos — depôs João Goulart. Sob a <b>Doutrina de Segurança Nacional</b>, o regime tratou opositores políticos internos como "inimigos internos" na Guerra Fria.</p>' +
        '<p>Para dar aparência legal ao autoritarismo sem depender do voto popular, a ditadura governou por meio de <b>Atos Institucionais (AIs)</b>, decretos que se sobrepunham à Constituição:</p>' +
        '<ul><li><b>AI-1 (1964):</b> transferiu ao Executivo o poder de cassar mandatos, suspender direitos políticos por 10 anos e instituiu eleição indireta para presidente (Castello Branco).</li><li><b>AI-2 (1965):</b> extinguiu os partidos existentes e impôs o <b>bipartidarismo</b>: <b>ARENA</b> (situação) e <b>MDB</b> (oposição consentida).</li><li><b>AI-5 (dezembro de 1968):</b> auge do fechamento político ("anos de chumbo", governos Costa e Silva e Médici). Fechou o Congresso por tempo indeterminado, institucionalizou a <b>censura prévia</b> e suspendeu o <b>habeas corpus</b> para crimes políticos, abrindo caminho para prisões arbitrárias, tortura e desaparecimentos nos órgãos repressivos (DOI-CODI, DOPS).</li></ul>' +
        '<p>Diante da repressão — que também enfrentou oposição armada urbana e rural (como a Guerrilha do Araguaia) —, a <b>cultura tornou-se trincheira política</b>. Festivais da canção e a <b>MPB</b> recorreram a metáforas, duplo sentido e ironia para driblar censores; a <b>Tropicália</b> (Caetano Veloso, Gilberto Gil, Torquato Neto) misturou guitarra elétrica, tradição popular e vanguarda antropofágica para criticar tanto o conservadorismo quanto o autoritarismo; o <b>teatro</b> (Arena, Oficina, Grupo Opinião) e a imprensa alternativa (<i>O Pasquim</i>) mantiveram vivo o debate público.</p>',
      guarde: 'O AI-5 não criou a ditadura, mas eliminou as últimas garantias individuais — sobretudo o habeas corpus — e institucionalizou a censura prévia.'
    },
    {
      titulo: 'Milagre Econômico, distensão e a volta à democracia',
      html: '<p>Entre <b>1969 e 1973</b> (governo Médici), o Brasil viveu o chamado <b>Milagre Econômico</b>, com crescimento médio do PIB em torno de 10% ao ano e grandes obras de infraestrutura e integração (Ponte Rio-Niterói, Transamazônica, início de Itaipu). A propaganda oficial ("Brasil: ame-o ou deixe-o") usou a Copa de 1970 e o ufanismo para legitimar o regime.</p>' +
        '<div class="alerta"><b>O outro lado do Milagre:</b> o crescimento foi sustentado por <b>endividamento externo</b> em larga escala e por forte <b>arrocho salarial</b> (reajustes abaixo da inflação real), elevando a desigualdade sob a justificativa oficial de "fazer o bolo crescer para depois dividir". Quando veio o choque do petróleo em 1973, o modelo entrou em crise, elevando inflação e juros externos.</div>' +
        '<p>A partir de 1974, pressionado pela perda de legitimidade econômica e pelo crescimento eleitoral do MDB, o general <b>Ernesto Geisel</b> iniciou a <b>distensão "lenta, gradual e segura"</b> — um processo controlado pelos militares que alternou gestos de abertura (revogação do AI-5 no fim de 1978) com casuísmos autoritários (Lei Falcão, Pacote de Abril de 1977, senadores biônicos).</p>' +
        '<p>No governo <b>João Figueiredo</b> (1979–1985), a pressão social acelerou o fim do regime: as <b>greves metalúrgicas do ABC paulista</b> (novo sindicalismo), a <b>Lei da Anistia</b> (1979, que permitiu a volta de exilados mas também anistiou agentes estatais envolvidos em tortura), o retorno do <b>pluripartidarismo</b> (1979) e a campanha popular das <b>Diretas Já</b> (1983–1984). Embora a Emenda Dante de Oliveira não tenha obtido votos suficientes na Câmara, a oposição venceu no Colégio Eleitoral em 1985 com <b>Tancredo Neves</b>, encerrando 21 anos de regime militar.</p>',
      guarde: 'A transição brasileira foi negociada "por cima" mas empurrada "por baixo": sindicatos, sociedade civil e Diretas Já tornaram inviável a continuidade militar.'
    }
  ],

  dica: {
    itens: [
      ['Nacionalismo vs. Associado', 'Vargas (2º governo) = estatal e nacionalista (Petrobras); JK = desenvolvimentismo associado ao capital estrangeiro (indústria automobilística e Brasília).'],
      ['Escada dos AIs', 'AI-1 cassa e faz eleição indireta; AI-2 cria ARENA e MDB; AI-5 suspende habeas corpus e fecha o Congresso. Nunca troque AI-2 por AI-5.'],
      ['Canção sob censura', 'Letra dos anos 1968–1978 falando de "amanhã", "muro", "calice/cale-se" ou "pesadelo" quase sempre aponta para linguagem metafórica driblando a censura.'],
      ['Paradoxo do Milagre', 'Crescer o PIB não significou distribuir renda: o ENEM cobra justamente o contraste entre modernização econômica e exclusão social/arrocho.']
    ],
    mnemonico: 'AI-1 cassa, AI-2 parte em dois, AI-5 cala.',
    mnemonicoNota: 'Três degraus da institucionalização autoritária: punição seletiva (1964), bipartidarismo (1965) e suspensão total das garantias civis (1968).'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Durante o governo de Juscelino Kubitschek (1956–1961), o Plano de Metas concentrou investimentos públicos em energia, transportes e indústrias de base, ao mesmo tempo em que concedeu incentivos fiscais e cambiais para a instalação de montadoras estrangeiras no Sudeste e promoveu a construção de Brasília no Planalto Central.</p><p>Esse modelo econômico, conhecido como nacional-desenvolvimentismo associado, caracterizou-se historicamente pela</p>',
        alternativas: {
          A: 'estatização integral das empresas multinacionais instaladas no território brasileiro.',
          B: 'priorização exclusiva da malha ferroviária para reduzir a dependência do petróleo importado.',
          C: 'articulação entre investimentos estatais em infraestrutura e atração de capital externo para bens de consumo duráveis.',
          D: 'adoção de reforma agrária ampla no Centro-Oeste como pré-requisito para a interiorização da capital.',
          E: 'contenção rigorosa dos gastos públicos para zerar a inflação e quitar a dívida externa.'
        },
        correta: 'C'
      },
      passos: [
        'Identifique o sujeito histórico: governo JK (1956–1961) e o Plano de Metas.',
        'Recupere o chamado <b>tripé econômico</b> de JK: Estado investindo em infraestrutura e energia, capital estrangeiro entrando em bens duráveis (automóveis) e capital nacional complementar.',
        'Elimine os extremos falsos: JK não estatizou multinacionais (A), apostou no rodoviarismo e não em ferrovias (B), não fez reforma agrária (D) e ampliou gastos/inflação em vez de contê-los (E).'
      ],
      atalho: 'Viu "JK + Plano de Metas + montadoras", procure a combinação entre Estado na infraestrutura e capital estrangeiro nos bens duráveis.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Decretado em 13 de dezembro de 1968, o Ato Institucional nº 5 conferiu ao presidente da República a prerrogativa de decretar o recesso do Congresso Nacional, intervir nos estados e municípios, cassar mandatos eletivos e suspender a garantia do <i>habeas corpus</i> nos casos de crimes políticos e contra a segurança nacional.</p><p>No contexto da ditadura civil-militar brasileira, a principal implicação política desse decreto foi</p>',
        alternativas: {
          A: 'restabelecer o pluripartidarismo para conter a radicalização do movimento estudantil.',
          B: 'inaugurar a fase de distensão gradual que preparou a Lei da Anistia.',
          C: 'submeter os decretos do Poder Executivo à aprovação prévia do Supremo Tribunal Federal.',
          D: 'limitar a censura prévia exclusivamente aos jornais ligados a partidos clandestinos.',
          E: 'suprimir garantias individuais e concentrar poderes excepcionais no Executivo, aprofundando o autoritarismo.'
        },
        correta: 'E'
      },
      passos: [
        'Observe os mecanismos citados no enunciado: recesso do Congresso, cassações e suspensão do <i>habeas corpus</i>.',
        'Sem <i>habeas corpus</i>, um cidadão preso por motivo político perde o recurso judicial imediato contra prisão arbitrária.',
        'Elimine por cronologia e conteúdo: pluripartidarismo é de 1979 (A), distensão começa em 1974 com Geisel (B), o STF foi enfraquecido e não fortalecido (C) e a censura atingiu imprensa, música, teatro e cinema em geral (D).'
      ],
      atalho: 'AI-5 = fechamento máximo: sem Congresso livre, sem habeas corpus e com poder concentrado no Executivo.'
    }
  ],

  pegadinhas: [
    ['Achar que o golpe de 1964 foi "só dos militares"', 'A historiografia atual e o ENEM falam em golpe civil-militar: houve participação ativa de empresários (IPES/IBAD), setores da imprensa, governadores e grupos civis conservadores, além do apoio dos EUA.'],
    ['Confundir o nacionalismo de Vargas com o desenvolvimentismo de JK', 'Ambos queriam industrializar o Brasil, mas Vargas focou no monopólio estatal de setores estratégicos (Petrobras), enquanto JK abriu espaço decisivo ao capital estrangeiro nas montadoras.'],
    ['Associar o Milagre Econômico à melhoria salarial dos trabalhadores', 'O PIB disparou entre 1969 e 1973, mas o salário mínimo real caiu com o arrocho salarial e a repressão sindical. Crescimento econômico não equivaleu à distribuição de renda.'],
    ['Achar que as Diretas Já elegeram Tancredo Neves pelo voto popular', 'A Emenda Dante de Oliveira foi derrotada na Câmara em 1984. Tancredo Neves foi eleito indiretamente pelo Colégio Eleitoral em 1985; a primeira eleição presidencial direta ocorreu só em 1989.']
  ],

  checagem: [
    'Qual a diferença entre o projeto industrial do 2º governo Vargas e o Plano de Metas de JK?',
    'Por que as Reformas de Base de João Goulart provocaram forte reação conservadora em 1964?',
    'O que mudou concretamente na repressão após o AI-5 de dezembro de 1968?',
    'Como o Milagre Econômico conseguiu crescer quase 10% ao ano enquanto ampliava a desigualdade social?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>No início dos anos 1950, a campanha popular "O petróleo é nosso" mobilizou estudantes, sindicatos, intelectuais e militares nacionalistas em comícios e debates parlamentares, culminando na promulgação da Lei nº 2.004, em 1953, durante o segundo governo de Getúlio Vargas.</p><p>O resultado histórico imediato dessa mobilização foi a</p>',
      alternativas: {
        A: 'concessão das refinarias brasileiras a consórcios privados norte-americanos.',
        B: 'criação da Petrobras com monopólio estatal sobre a pesquisa e o refino do petróleo.',
        C: 'substituição da matriz rodoviária por trens elétricos em todo o território nacional.',
        D: 'extinção do sindicalismo urbano vinculado ao Ministério do Trabalho.',
        E: 'abolição do imposto sindical para estimular a livre concorrência energética.'
      },
      correta: 'B',
      comentario: 'A campanha "O petróleo é nosso" consolidou o projeto nacional-desenvolvimentista do segundo governo Vargas e resultou na criação da Petrobras (1953), estabelecendo o monopólio estatal na exploração e no refino. A alternativa A inverte exatamente o sentido nacionalista da campanha.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Na segunda metade dos anos 1960 e durante a década de 1970, compositores da Música Popular Brasileira passaram a explorar jogos sonoros, alegorias cotidianas e duplos sentidos em suas canções. Um exemplo célebre recorreu à semelhança fonética entre um objeto litúrgico ("cálice") e a forma verbal imperativa ("cale-se") para denunciar o silenciamento imposto à sociedade.</p><p>O recurso expressivo descrito evidencia que a produção musical do período atuou como</p>',
      alternativas: {
        A: 'instrumento oficial de propaganda do ufanismo promovido pelo governo federal.',
        B: 'tentativa de romper com a língua portuguesa em favor de letras exclusivamente instrumentais.',
        C: 'estratégia de adesão estética ao modelo bipartidário instituído pelo AI-2.',
        D: 'forma de resistência cultural que utilizava a linguagem metafórica para contornar a censura prévia.',
        E: 'movimento despolitizado voltado apenas ao entretenimento das classes médias urbanas.'
      },
      correta: 'D',
      comentario: 'Sob censura prévia intensificada após o AI-5, artistas da MPB (como Chico Buarque e Gilberto Gil em "Cálice") usaram metáforas, ambiguidades e trocadilhos para manter a crítica política e driblar os censores. Não era propaganda oficial (A) nem alienação (E).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em 1963, após o plebiscito que restabeleceu o presidencialismo, o governo de João Goulart passou a defender um conjunto de medidas conhecidas como Reformas de Base, que incluíam a reforma agrária em terras improdutivas às margens de rodovias e ferrovias, a reforma tributária, a reforma educacional e a extensão do direito de voto aos analfabetos.</p><p>A reação de setores empresariais, latifundiários e militares contrários a esse programa apoiava-se, sobretudo, no argumento de que tais propostas</p>',
      alternativas: {
        A: 'ameaçavam a propriedade privada e alinhariam o país ao campo socialista no contexto da Guerra Fria.',
        B: 'restringiriam o mercado interno ao impedir o acesso dos trabalhadores rurais à terra.',
        C: 'fortaleceriam o monopólio do capital financeiro estrangeiro sobre a agricultura brasileira.',
        D: 'restaurariam o voto censitário e o domínio das oligarquias cafeeiras da Primeira República.',
        E: 'eliminariam a participação do Estado na regulação dos salários e dos serviços públicos.'
      },
      correta: 'A',
      comentario: 'Embora as Reformas de Base buscassem modernizar o capitalismo brasileiro e ampliar a cidadania, grupos conservadores — em plena Guerra Fria pós-Revolução Cubana — enquadraram o projeto de Jango como ameaça comunista à propriedade privada e à ordem social, mobilizando apoio para o golpe de 1964.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Observe os indicadores macroeconômicos e sociais referentes ao período do chamado "Milagre Econômico" brasileiro (1969–1973):</p><table class="q-tab"><tr><th>Indicador</th><th>Comportamento entre 1969 e 1973</th></tr><tr><td>Crescimento médio anual do PIB</td><td>Cerca de 10% ao ano</td></tr><tr><td>Produção industrial (bens duráveis)</td><td>Forte expansão com crédito ao consumo</td></tr><tr><td>Dívida externa bruta</td><td>Mais que dobrou no período</td></tr><tr><td>Poder de compra do salário mínimo</td><td>Queda real contínua (arrocho salarial)</td></tr><tr><td>Participação dos 10% mais ricos na renda</td><td>Aumento acentuado da concentração</td></tr></table><p>A análise conjunta dos dados da tabela permite concluir que o modelo econômico do período</p>',
      alternativas: {
        A: 'promoveu desenvolvimento autossustentável financiado exclusivamente pela poupança interna.',
        B: 'combinou retração industrial com rápida redistribuição de renda para a base operária.',
        C: 'reduziu a vulnerabilidade externa ao eliminar a necessidade de empréstimos internacionais.',
        D: 'garantiu pleno exercício da autonomia sindical como motor da valorização salarial.',
        E: 'alcançou elevado crescimento produtivo às custas de endividamento externo e aprofundamento da desigualdade.'
      },
      correta: 'E',
      comentario: 'A tabela explicita a contradição clássica do Milagre Econômico: PIB e bens duráveis dispararam, mas apoiados em empréstimos internacionais (dívida externa dobrou) e compressão salarial (arrocho), concentrando ainda mais a renda nos estratos superiores.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Texto I</b></p><p>Em agosto de 1979, foi sancionada a Lei da Anistia, permitindo o retorno ao Brasil de lideranças políticas exiladas e a libertação de presos condenados por crimes políticos, mas estendendo o perdão jurídico também aos "crimes conexos" praticados durante o regime militar.</p><p><b>Texto II</b></p><p>Entre 1983 e 1984, milhões de cidadãos tomaram praças e avenidas na campanha das Diretas Já, exigindo a aprovação da emenda constitucional que restabeleceria o voto popular para presidente. Mesmo derrotada no Congresso, a mobilização esvaziou a base civil do regime e abriu caminho para a vitória oposicionista no Colégio Eleitoral em 1985.</p><p>A leitura articulada dos dois textos revela que o processo brasileiro de transição para a democracia caracterizou-se pela</p>',
      alternativas: {
        A: 'ruptura revolucionária imediata, que levou ao julgamento penal de toda a cúpula militar ainda em 1979.',
        B: 'concessão unilateral dos governantes, sem participação relevante de movimentos sociais ou da sociedade civil.',
        C: 'tensão entre mecanismos de controle institucional negociados pelo regime e intensa pressão popular pela ampliação de direitos políticos.',
        D: 'manutenção definitiva do bipartidarismo entre ARENA e MDB até a promulgação da Constituição de 1988.',
        E: 'aprovação imediata de eleições diretas presidenciais em 1985 como resultado direto da Emenda Dante de Oliveira.'
      },
      correta: 'C',
      comentario: 'Os dois textos mostram a dupla face da redemocratização brasileira: de um lado, a abertura controlada e pactuada pelo regime (anistia recíproca cobrindo agentes estatais e eleição indireta em 1985); de outro, a forte pressão social (campanha pela anistia, sindicatos e Diretas Já) que acelerou o esgotamento da ditadura. A alternativa E é a pegadinha clássica: a Emenda Dante de Oliveira foi derrotada e a eleição de 1985 foi indireta.'
    }
  ]
};
