/* Missão · Sociologia 02 · Cultura, identidade, indústria cultural e patrimônio
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-02'] = {
  id: 'soc-02',
  materia: 'soc',
  titulo: 'Cultura, identidade, indústria cultural e patrimônio',
  gancho: 'Não existe povo "sem cultura": o ENEM quer saber se você enxerga a diferença sem criar hierarquias e reconhece quando a arte vira mercadoria.',
  minutos: 40,

  abertura: {
    incidencia: '19,0% das questões de Sociologia (Nota 9/10 · Base TRI) — o tema campeão da disciplina no ENEM',
    porque: 'Cultura é a porta de entrada mais frequente das Ciências Humanas porque dialoga com Antropologia, História, Geografia e Linguagens ao mesmo tempo. A prova traz relatos de povos indígenas, festas populares, tombamentos do IPHAN, críticas da Escola de Frankfurt e debates sobre identidade na globalização para testar se você domina o olhar relativista e o senso crítico diante da cultura de massa.',
    estudar: [
      'Conceito antropológico de cultura: aprendida, simbólica, dinâmica e não biológica',
      'Etnocentrismo vs. relativismo cultural e crítica ao evolucionismo social',
      'Indústria cultural (Adorno e Horkheimer) e a diferença entre cultura erudita, popular e de massa',
      'Patrimônio material (tombamento) e imaterial (registro e salvaguarda) no IPHAN',
      'Identidade cultural na globalização: sujeito pós-moderno e hibridismo (Stuart Hall)'
    ],
    formulas: [
      ['Cultura (Antropologia)', 'tudo o que é aprendido e compartilhado em sociedade; nunca é herança genética'],
      ['Etnocentrismo × Relativismo', 'julgar o outro pela própria régua × compreender o outro a partir do seu contexto'],
      ['Indústria cultural', 'Adorno e Horkheimer: arte padronizada como mercadoria que desestimula a crítica'],
      ['IPHAN (Art. 216 CF/88)', 'material = tombamento (prédios, acervos) · imaterial = registro (saberes, festas, ofícios)'],
      ['Stuart Hall', 'identidade na globalização é móvel, fragmentada e híbrida — não fixa nem essencialista']
    ],
    napratica: 'Quando o enunciado descreve uma festa popular, um ofício tradicional ou um costume indígena, o comando quase sempre pede o valor cultural daquela prática — elimine na hora alternativas que falem em "atraso", "folclore estático" ou "superioridade".'
  },

  teoria: [
    {
      titulo: 'Conceito antropológico de cultura, etnocentrismo e relativismo',
      html: '<p>No senso comum, "ter cultura" costuma significar ler clássicos ou frequentar museus. Para a <b>Antropologia</b>, essa visão é equivocada e excludente. Desde <b>Edward Tylor</b> (1871), cultura é definida como o todo complexo que inclui conhecimentos, crenças, arte, moral, leis, costumes e hábitos adquiridos pelo ser humano como membro da sociedade. Em <b>Clifford Geertz</b>, cultura é uma <b>teia de significados</b> tecida pelos próprios grupos humanos.</p>' +
        '<p>Três características definem a cultura na prova: ela é <b>aprendida</b> (transmitida pela socialização, não pelo DNA), <b>simbólica</b> (atribui sentido ao mundo por meio de linguagens e rituais) e <b>dinâmica</b> (muda ao longo do tempo e no contato com outros grupos). Por isso, a Antropologia moderna — a partir de <b>Franz Boas</b> — rejeitou tanto o <b>determinismo biológico/geográfico</b> quanto o <b>evolucionismo cultural</b> do século XIX, que classificava sociedades em "selvagens", "bárbaras" e "civilizadas".</p>' +
        '<table class="tab"><tr><th>Postura</th><th>Como enxerga o outro</th><th>Efeito social</th></tr>' +
        '<tr><td><b>Etnocentrismo</b></td><td>Usa a própria cultura como padrão universal de normalidade e perfeição.</td><td>Gera preconceito, xenofobia, racismo e justificativas coloniais ("missão civilizadora").</td></tr>' +
        '<tr><td><b>Relativismo cultural</b></td><td>Compreende cada prática dentro do sistema de valores e da história do grupo que a produz.</td><td>Promove alteridade, diálogo e respeito à diversidade sem hierarquizar culturas.</td></tr></table>' +
        '<div class="exemplo"><b>Atenção ao limite do relativismo:</b> relativizar não significa concordar com violações de direitos humanos (como tortura ou escravidão), mas recusar a ideia de que existem culturas "superiores" e "inferiores" por natureza.</div>',
      guarde: 'Diferença cultural não é desigualdade de valor. A cultura explica o que o senso comum tenta atribuir à biologia ou ao clima.'
    },
    {
      titulo: 'Indústria cultural e as fronteiras entre erudito, popular e massa',
      html: '<p>Na década de 1940, os filósofos e sociólogos alemães <b>Theodor Adorno</b> e <b>Max Horkheimer</b> (Escola de Frankfurt) criaram o conceito de <b>indústria cultural</b> para analisar o cinema, o rádio e a imprensa de grande escala. Eles evitaram o termo "cultura de massa" porque ele sugeria erroneamente que essa cultura nasceria espontaneamente das massas — quando, na verdade, ela é fabricada de cima para baixo como mercadoria.</p>' +
        '<p>Na lógica da indústria cultural, os bens simbólicos obedecem à racionalidade do lucro: fórmulas repetitivas (<b>padronização/estandardização</b>), falsa sensação de escolha (<b>pseudoindividualidade</b>) e entretenimento que funciona como prolongamento do trabalho alienado, oferecendo fuga fácil sem provocar reflexão crítica. Já <b>Walter Benjamin</b>, outro pensador ligado a Frankfurt, enxergou um lado ambivalente na <b>reprodutibilidade técnica</b>: embora a obra perca sua "aura" (unicidade e autenticidade), sua circulação ampliada pode democratizar o acesso e politizar a arte.</p>' +
        '<table class="tab"><tr><th>Esfera cultural</th><th>Produção e circulação</th><th>Cuidado na prova</th></tr>' +
        '<tr><td><b>Cultura erudita</b></td><td>Associada a academias, conservatórios, museus e circuitos legitimados pelas elites.</td><td>Não é "superior" em sentido antropológico; tem apenas maior prestígio social.</td></tr>' +
        '<tr><td><b>Cultura popular</b></td><td>Produzida e ressignificada no cotidiano das classes populares (cordel, samba, maracatu, festas).</td><td>Não é "pura" nem congelada no passado; dialoga com a cidade e a mídia.</td></tr>' +
        '<tr><td><b>Cultura de massa</b></td><td>Produzida em escala industrial por conglomerados de mídia visando consumo amplo e lucro.</td><td>Tende à homogeneização, mas o público também reinterpreta os conteúdos que consome.</td></tr></table>',
      guarde: 'Adorno e Horkheimer criticam a transformação da arte em mercadoria padronizada que domestica o senso crítico.'
    },
    {
      titulo: 'Patrimônio (IPHAN) e identidade cultural na globalização',
      html: '<p>No Brasil, o artigo 216 da Constituição de 1988 ampliou a noção de patrimônio cultural — antes restrita a igrejas barrocas e palácios das elites ("pedra e cal") — para incluir as referências identitárias dos diferentes grupos formadores da sociedade brasileira, com destaque para indígenas, afrodescendentes e comunidades tradicionais. O órgão responsável é o <b>IPHAN</b> (Instituto do Patrimônio Histórico e Artístico Nacional).</p>' +
        '<ul><li><b>Patrimônio material:</b> bens tangíveis (centros históricos, monumentos, sítios arqueológicos, obras de arte). Instrumento principal: <b>tombamento</b>.</li>' +
        '<li><b>Patrimônio imaterial (intangível):</b> saberes, celebrações, formas de expressão e lugares (ofício das baianas de acarajé, roda de capoeira, frevo, modo artesanal de fazer queijo de Minas, arte Kusiwa dos Wajãpi). Instrumento principal: <b>registro</b> e <b>planos de salvaguarda</b>, porque bens vivos mudam e precisam de apoio aos seus detentores — não de congelamento.</li></ul>' +
        '<p>Na globalização contemporânea, o sociólogo jamaicano <b>Stuart Hall</b> propõe que as identidades passaram por três modelos históricos: o <b>sujeito do Iluminismo</b> (centrado, unificado e fixo), o <b>sujeito sociológico</b> (formado na interação entre o "eu" e a sociedade) e o <b>sujeito pós-moderno</b> (fragmentado, móvel e composto por múltiplas identidades, por vezes contraditórias).</p>' +
        '<div class="exemplo"><b>Globalização homogeneíza ou diversifica?</b> Os dois ao mesmo tempo! A circulação global de marcas e mídias produz tendências padronizadoras, mas também dispara reações locais, afirmações identitárias e <b>hibridismos culturais</b> (glocalização), nos quais o global é recriado com códigos locais.</div>',
      guarde: 'Patrimônio material se tomba; patrimônio imaterial se registra e salvaguarda como prática viva. E na globalização, identidade é processo em construção, não essência fixa.'
    }
  ],

  dica: {
    itens: [
      ['Etnocentrismo disfarçado', 'Palavras como "primitivo", "atrasado", "exótico" ou "evolução cultural" em tom de julgamento sinalizam etnocentrismo. Desconfie na hora.'],
      ['Adorno × Benjamin', 'Se o texto enfatiza padronização, lucro, alienação e passividade, é Adorno/Horkheimer (indústria cultural). Se destaca acesso popular e perda da aura com potencial crítico, é Walter Benjamin.'],
      ['Salvaguarda não é congelamento', 'No patrimônio imaterial, preservar significa apoiar os mestres e as condições sociais da prática, nunca proibir que ela se transforme.'],
      ['Stuart Hall = identidade em movimento', 'Em questões sobre globalização e identidade, rejeite alternativas que falem em "identidade pura", "imutável" ou "extinção total das culturas locais".']
    ],
    mnemonico: 'Material se TOMBA; Imaterial se REGISTRA e SALVAGUARDA.',
    mnemonicoNota: 'Prédios e objetos são tombados; saberes, festas e ofícios vivos entram em registro e recebem salvaguarda do IPHAN.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Ao analisar o funcionamento dos grandes estúdios de cinema e das redes de rádio no século XX, os filósofos Theodor Adorno e Max Horkheimer observaram que os filmes e as canções de sucesso passaram a seguir roteiros e estruturas harmônicas previsíveis, diferenciando-se apenas em detalhes superficiais para dar ao consumidor a impressão de escolha livre. Desse modo, o tempo livre deixava de ser espaço de reflexão e tornava-se uma continuação do ritmo mecanizado da fábrica.</p><p>Na perspectiva teórica da Escola de Frankfurt apresentada no texto, a indústria cultural atua principalmente no sentido de</p>',
        alternativas: {
          A: 'resgatar a autenticidade das tradições folclóricas regionais.',
          B: 'ampliar a autonomia estética e política do público consumidor.',
          C: 'submeter a produção simbólica à padronização e à lógica mercantil.',
          D: 'substituir a cultura erudita pela participação democrática das massas.',
          E: 'eliminar as diferenças econômicas por meio do acesso gratuito à arte.'
        },
        correta: 'C'
      },
      passos: [
        'Localize os termos-chave do enunciado: "roteiros e estruturas previsíveis" (<b>padronização</b>), "detalhes superficiais para dar a impressão de escolha" (<b>pseudoindividualidade</b>) e "continuação do ritmo da fábrica".',
        'Na teoria de Adorno e Horkheimer, a indústria cultural transforma a arte em mercadoria feita em série para gerar lucro e conformismo.',
        'Elimine os distratores: a indústria cultural não promove autonomia crítica (B), nem participação democrática espontânea das massas (D), nem igualdade econômica (E). A resposta correta é <b>C</b>.'
      ],
      atalho: 'Escola de Frankfurt + Adorno e Horkheimer = mercantilização + padronização + passividade crítica.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em 2005, o Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN) inscreveu o Ofício das Baianas de Acarajé no Livro de Registro dos Saberes. A política pública reconheceu não apenas a receita culinária ligada às religiões de matriz africana, mas também a indumentária, os modos de preparo, a transmissão geracional entre mulheres negras e a ocupação histórica das praças de Salvador.</p><p>A iniciativa institucional descrita no texto exemplifica uma concepção de patrimônio cultural voltada para o(a)</p>',
        alternativas: {
          A: 'tombamento arquitetônico de monumentos coloniais associados às elites.',
          B: 'congelamento definitivo de receitas tradicionais contra qualquer inovação.',
          C: 'restrição de práticas afro-brasileiras ao ambiente privado dos terreiros.',
          D: 'padronização industrial de alimentos típicos para exportação turística.',
          E: 'valorização de saberes vivos e da memória identitária de grupos historicamente marginalizados.'
        },
        correta: 'E'
      },
      passos: [
        'Observe que o IPHAN fez um <b>registro</b> (e não tombamento arquitetônico — o que elimina A) no Livro dos Saberes: estamos falando de <b>patrimônio imaterial</b>.',
        'O texto destaca transmissão geracional, religiosidade afro-brasileira e presença no espaço público das praças (o que elimina C).',
        'Políticas de salvaguarda não visam congelar tradições (B) nem industrializá-las (D), mas reconhecer e apoiar a continuidade de práticas vivas ligadas à memória coletiva. Gabarito: <b>E</b>.'
      ],
      atalho: 'Patrimônio imaterial no ENEM = memória viva + pluralidade cultural + reconhecimento de grupos antes invisibilizados.'
    }
  ],

  pegadinhas: [
    ['Confundir "sem escolaridade" com "sem cultura"', 'Na Antropologia, todo grupo humano possui cultura. Dizer que alguém "não tem cultura" por não dominar a norma culta ou a arte erudita é visão elitista, nunca antropológica.'],
    ['Achar que relativismo cultural significa "tudo vale"', 'Relativismo metodológico serve para compreender o outro sem preconceito etnocêntrico, mas não anula a defesa de direitos humanos fundamentais.'],
    ['Trocar tombamento por registro no IPHAN', 'Tombamento aplica-se a bens materiais (prédios, centros históricos, objetos). Registro e salvaguarda aplicam-se a bens imateriais (saberes, danças, festas, ofícios).'],
    ['Ler globalização apenas como destruição das culturas locais', 'Stuart Hall mostra que a globalização gera tensões: há fluxos padronizadores, mas também fortalecimento de identidades locais e hibridismos culturais.']
  ],

  checagem: [
    'O texto julga o outro pela própria régua (etnocentrismo) ou busca entendê-lo em seu contexto (relativismo)?',
    'O bem cultural descrito é tangível (material/tombamento) ou uma prática viva (imaterial/registro)?',
    'Na questão sobre mídia, o foco é a mercantilização padronizada (Adorno) ou a democratização técnica (Benjamin)?',
    'A alternativa trata a identidade como essência fixa ou como construção histórica e relacional?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Ao longo do século XIX, diversos pensadores europeus elaboraram escalas que classificavam as sociedades humanas em estágios obrigatórios — da "selvageria" à "civilização" — colocando a Europa industrial no topo desse percurso. No início do século XX, o antropólogo Franz Boas combateu esse modelo ao demonstrar que cada povo desenvolve respostas próprias a partir de sua história particular, não havendo critério científico que autorize hierarquizar culturas.</p><p>A crítica formulada por Franz Boas fundamenta o princípio antropológico do(a)</p>',
      alternativas: {
        A: 'determinismo geográfico, que associa o desenvolvimento intelectual às condições climáticas.',
        B: 'relativismo cultural, que compreende os costumes de cada grupo a partir de sua própria lógica.',
        C: 'darwinismo social, que aplica a seleção natural à competição entre diferentes civilizações.',
        D: 'etnocentrismo metodológico, que adota os valores ocidentais como referência universal.',
        E: 'essencialismo biológico, que atribui as diferenças de comportamento à herança genética.'
      },
      correta: 'B',
      comentario: 'Franz Boas é um dos principais formuladores do relativismo cultural (particularismo histórico), rejeitando o evolucionismo unilinear do século XIX. Determinismo geográfico (A), darwinismo social (C), etnocentrismo (D) e essencialismo biológico (E) representam justamente as teses hierarquizantes combatidas pela Antropologia moderna.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>O quadro a seguir apresenta ações realizadas pelo IPHAN para a preservação de diferentes bens culturais brasileiros:</p><table class="q-tab"><tr><th>Bem cultural</th><th>Natureza</th><th>Instrumento de proteção</th></tr><tr><td>Centro Histórico de Olinda (PE)</td><td>Conjunto arquitetônico e urbanístico</td><td>Tombamento</td></tr><tr><td>Roda de Capoeira</td><td>Forma de expressão e ofício dos mestres</td><td>Registro e plano de salvaguarda</td></tr><tr><td>Arte Kusiwa dos Wajãpi (AP)</td><td>Pintura corporal e sistema de representação gráfica</td><td>Registro e plano de salvaguarda</td></tr></table><p>A adoção de instrumentos distintos de proteção para os bens apresentados no quadro justifica-se porque o patrimônio imaterial</p>',
      alternativas: {
        A: 'possui menor relevância histórica do que os monumentos arquitetônicos coloniais.',
        B: 'depende exclusivamente da conservação física de objetos guardados em museus.',
        C: 'exige a proibição de qualquer mudança nas práticas transmitidas pelos mestres.',
        D: 'manifesta-se em saberes e expressões dinâmicas mantidas vivas pelas comunidades.',
        E: 'restringe-se às manifestações artísticas legitimadas pelas academias europeias.'
      },
      correta: 'D',
      comentario: 'Enquanto bens materiais como o Centro Histórico de Olinda são protegidos por tombamento físico, bens imateriais como a Roda de Capoeira e a Arte Kusiwa existem na prática cotidiana de seus detentores; por isso demandam registro e planos de salvaguarda que apoiem sua continuidade dinâmica, sem congelamento (o que elimina C).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Uma plataforma global de streaming utiliza algoritmos de recomendação baseados em dados de audiência para encomendar séries e trilhas sonoras que repitam ritmos, conflitos dramáticos e durações de episódios já testados com sucesso comercial. Executivos da empresa justificam o modelo afirmando que "entregam exatamente o que o espectador quer assistir sem exigir esforço após um dia exaustivo de trabalho".</p><p>À luz do conceito de indústria cultural desenvolvido por Theodor Adorno e Max Horkheimer, a estratégia descrita evidencia a</p>',
      alternativas: {
        A: 'padronização de bens culturais orientada pela previsibilidade do consumo e pela redução do senso crítico.',
        B: 'emancipação estética do público mediante a eliminação de interesses econômicos na produção audiovisual.',
        C: 'consolidação da cultura popular espontânea como resistência às grandes corporações midiáticas.',
        D: 'recuperação da unicidade artesanal da obra de arte por meio das tecnologias digitais.',
        E: 'neutralidade dos meios de comunicação diante dos hábitos de lazer nas sociedades industriais.'
      },
      correta: 'A',
      comentario: 'O enunciado descreve perfeitamente a lógica da indústria cultural de Adorno e Horkheimer: fórmulas repetitivas testadas para lucro garantido (padronização) e entretenimento passivo que não exige esforço reflexivo, prolongando a lógica do trabalho alienado. As alternativas B, C, D e E afirmam o oposto da teoria frankfurtiana.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p><b>Texto I</b></p><p>Durante décadas, certos críticos defenderam que a cultura popular autêntica só existiria em comunidades rurais isoladas, longe da televisão, da internet e do mercado urbano. Qualquer mistura com gêneros estrangeiros ou tecnologias digitais era vista como "descaracterização" ou morte da tradição.</p><p><b>Texto II</b></p><p>No Recife dos anos 1990, o movimento Manguebeat combinou o ritmo tradicional do maracatu pernambucano com guitarras de rock, batidas de hip-hop e programação eletrônica, projetando críticas sociais sobre a desigualdade urbana para públicos nacionais e internacionais.</p><p>O contraste entre os dois textos permite concluir que a cultura popular contemporânea caracteriza-se pela</p>',
      alternativas: {
        A: 'incapacidade de dialogar com expressões artísticas provenientes de outros países.',
        B: 'dependência exclusiva do isolamento geográfico para manter seu valor simbólico.',
        C: 'submissão passiva aos padrões estéticos impostos pela cultura erudita europeia.',
        D: 'substituição completa das memórias locais por mercadorias sem vínculo territorial.',
        E: 'plasticidade criativa capaz de promover hibridismos sem apagar referências locais.'
      },
      correta: 'E',
      comentario: 'O Texto I apresenta a visão essencialista/purista que trata a cultura popular como algo estático e isolado. O Texto II (Manguebeat) refuta essa visão ao mostrar que a cultura popular é viva e híbrida: incorpora rock, hip-hop e eletrônica sem abandonar o maracatu nem a crítica social local.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Na obra <i>A identidade cultural na pós-modernidade</i>, Stuart Hall argumenta que as grandes identidades estáveis do passado — ligadas a uma nação homogênea, a uma classe fixa ou a um único pertencimento territorial — vêm sendo descentradas pelos fluxos acelerados da globalização. Segundo o sociólogo, o sujeito contemporâneo não possui uma identidade fixa, essencial ou permanente, mas assume diferentes identidades em distintos momentos, negociadas continuamente diante dos sistemas culturais que o cercam.</p><p>De acordo com a análise de Stuart Hall, a reconfiguração das identidades na globalização implica a</p>',
      alternativas: {
        A: 'consolidação do sujeito iluminista como núcleo racional imutável diante das mudanças sociais.',
        B: 'homogeneização absoluta dos costumes, com desaparecimento definitivo das reivindicações locais.',
        C: 'construção histórica de pertencimentos múltiplos, híbridos e em constante negociação.',
        D: 'determinação biológica das identidades culturais como forma de proteção contra o estrangeiro.',
        E: 'anulação dos conflitos políticos e simbólicos em torno da memória e do reconhecimento social.'
      },
      correta: 'C',
      comentario: 'Para Stuart Hall, o sujeito pós-moderno é descentrado e relacional: suas identidades são históricas, múltiplas, híbridas e continuamente negociadas. A alternativa A descreve o modelo iluminista superado; B ignora que a globalização também reativa identidades locais e híbridas; D recai em biologismo; e E ignora que identidade é campo de disputa política.'
    }
  ]
};
