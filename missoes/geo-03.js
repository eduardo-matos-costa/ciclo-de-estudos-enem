/* Missão · Geografia 03 · Geografia urbana
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-03'] = {
  id: 'geo-03',
  materia: 'geo',
  titulo: 'Geografia urbana',
  gancho: 'Como a cidade se organiza, quem decide isso e por que ela nunca é igual para todo mundo.',
  minutos: 35,

  abertura: {
    incidencia: '17 de 103 questões de Geografia, presente em todas as sete edições de 2019 a 2025',
    porque: 'É o assunto mais estável da matéria. A prova traz uma intervenção concreta (uma obra, uma lei, uma foto de bairro) e pergunta quem ganha espaço e quem é empurrado para fora. O vocabulário técnico costuma vir no próprio enunciado: segregação socioespacial, gentrificação, movimento pendular.',
    estudar: [
      'A urbanização brasileira, rápida e tardia',
      'Rede urbana, metrópole e macrocefalia',
      'Segregação socioespacial e gentrificação',
      'Estatuto da Cidade e seus instrumentos',
      'Impermeabilização, enchente e ilha de calor',
      'Movimento pendular e mobilidade'
    ],
    formulas: [
      ['87,4%', 'população urbana do Brasil em 2022 (Censo IBGE)'],
      ['94,4% · 77,6%', 'urbanização no Sudeste e no Nordeste (2022)'],
      ['Lei 10.257/2001', 'Estatuto da Cidade'],
      ['> 20 mil habitantes', 'plano diretor obrigatório'],
      ['10% → 55%', 'escoamento superficial quando o solo é impermeabilizado']
    ],
    napratica: 'A foto aérea de Salvador (2025) não pede que você reconheça a cidade. Pede que você olhe a faixa de prédios altos na orla e dê nome ao processo.'
  },

  teoria: [
    {
      titulo: 'Uma urbanização que chegou tarde e correu demais',
      html: '<p>Em 1940, cerca de dois terços dos brasileiros viviam no campo. Em 2022, quase 9 em cada 10 viviam em cidades. A inversão levou pouco mais de meio século, e a infraestrutura não acompanhou.</p>' +
        '<p>O <b>êxodo rural</b> teve duas forças ao mesmo tempo: a <b>expulsão</b> do campo (máquinas cortando empregos, terra concentrada) e a <b>atração</b> da cidade (indústria, salário, serviços). Sem emprego e moradia para todos, parte dessa gente foi para encostas, margens de rio e periferias, os terrenos que o mercado descartava. A periferia nasceu disso, e não de uma escolha.</p>' +
        '<p><b>Macrocefalia urbana</b> é a concentração excessiva de população e economia em poucas metrópoles, com uma rede de cidades médias fraca. Milton Santos liga isso a problemas que crescem mais rápido do que a cidade consegue resolver.</p>' +
        '<table class="tab"><tr><th>Nível da rede urbana</th><th>Exemplo</th></tr><tr><td>Metrópole nacional</td><td>São Paulo, Rio de Janeiro, Brasília</td></tr><tr><td>Metrópole regional</td><td>Salvador, Recife, Porto Alegre</td></tr><tr><td>Capital regional</td><td>Londrina, Juiz de Fora</td></tr><tr><td>Centro sub-regional</td><td>muitas cidades médias</td></tr></table>' +
        '<p><b>Conurbação</b> é fato físico: as manchas urbanas de duas cidades se encostam. <b>Região metropolitana</b> é figura jurídica, criada por lei para gerir serviços juntos. Uma existe sem a outra. <b>Movimento pendular</b> é o vai e vem diário entre a cidade onde se mora e a cidade onde se trabalha ou estuda.</p>',
      guarde: 'Quase todo problema urbano da prova tem raiz na velocidade da urbanização e na desigualdade que ela consolidou.'
    },
    {
      titulo: 'Quem fica com qual pedaço da cidade',
      html: '<p><b>Segregação socioespacial</b> é a separação dos grupos sociais em áreas diferentes. Não precisa de lei: o <b>preço da terra</b> basta. E esse preço depende do que há em volta (transporte, escola, comércio, segurança), e não só do que está no lote.</p>' +
        '<p><b>Gentrificação</b>: uma área degradada recebe investimento, valoriza, atrai moradores e comércio de renda mais alta, e quem morava ali sai porque não consegue mais pagar aluguel e custo de vida. Sem ordem de despejo nenhuma. A obra é chamada de "revitalização", palavra que esconde que ali já havia vida.</p>' +
        '<p>O <b>Porto Maravilha</b>, no Rio, comparava seu objetivo com os waterfronts de Baltimore, Barcelona e Buenos Aires: disputar lugar na competição entre <b>cidades globais</b>, que concentram sedes de empresas e finanças e competem por investimento e megaeventos.</p>' +
        '<p><b>Verticalização</b> é trocar casas baixas por prédios altos. Tecnicamente adensa sem espalhar a cidade; economicamente é a resposta do mercado à terra cara, e se concentra onde o metro quadrado vale mais, como a orla.</p>' +
        '<div class="exemplo"><b>Estatuto da Cidade (Lei 10.257/2001):</b> plano diretor (obrigatório acima de 20 mil habitantes, feito com participação popular); IPTU progressivo no tempo (sobe a cada ano para terreno vazio à espera de valorização); usucapião especial urbano (regulariza quem mora há tempo sem oposição); estudo de impacto de vizinhança. A participação dos mais pobres continua sendo o ponto fraco.</div>',
      guarde: 'Toda intervenção urbana redistribui valor. A pergunta útil é sempre: para onde foi quem morava ali?'
    },
    {
      titulo: 'A cidade e o ambiente que ela transforma',
      html: '<p>Asfalto e concreto mudam o <b>ciclo da água</b>: menos chuva infiltra, mais escorre. Com cobertura natural, cerca de 10% da água escoa pela superfície. Com 75% a 100% do solo impermeável, o escoamento chega a 55%. A enchente urbana começa quando a água não tem por onde entrar no solo, e não só quando chove muito.</p>' +
        '<ul><li><b>Ilha de calor:</b> o centro fica mais quente que o entorno (concreto retém calor, falta vegetação).</li><li><b>Inversão térmica:</b> ar frio preso embaixo de ar quente impede a dispersão dos poluentes. É agravante, e não fonte de poluição.</li><li><b>Assoreamento:</b> sedimento entope o leito do rio e piora a cheia.</li></ul>' +
        '<p><b>Canalizar um rio</b> acelera a água no trecho de concreto e joga a enchente rio abaixo: quem mora a jusante paga a conta.</p>' +
        '<p><b>Cidade sustentável</b> exige três coisas juntas: prudência ecológica (natureza como parte da cidade), eficiência energética e <b>equidade socioespacial</b> (qualidade urbana em todos os bairros). As <b>soluções baseadas na natureza</b> vão na direção contrária da canalização: parque linear, jardim de chuva, pavimento permeável, telhado verde, mata ciliar.</p>' +
        '<p>Arborização, ciclovia e coleta seletiva só nos bairros ricos melhoram indicadores e aumentam a desigualdade. Isso não é sustentabilidade urbana.</p>',
      guarde: 'Onde a água não entra, ela corre. E melhoria que chega só a alguns bairros vira mais um fator de segregação.'
    }
  ],

  dica: {
    itens: [
      ['Para onde foi quem morava ali?', 'Revitalização, operação portuária, verticalização da orla: toda obra valoriza a área e empurra os mais pobres. A certa costuma descrever esse deslocamento.'],
      ['"Revitalização" é palavra de quem faz a obra', 'Se o enunciado põe o termo entre aspas, como no Porto Maravilha, a própria fonte está desconfiando dele. Vá na alternativa crítica.'],
      ['Impermeável é a palavra da enchente', 'Desconfie da alternativa que culpa só a chuva: ela transforma um problema de ocupação do solo em fatalidade.'],
      ['Foto se lê pelo padrão', 'Prédios altos enfileirados: verticalização. Casas irregulares em encosta: ocupação precária. Muros altos e quarteirões regulares: condomínio fechado. O nome da cidade quase nunca importa.']
    ],
    mnemonico: 'Para onde foi quem morava ali?',
    mnemonicoNota: 'Uma pergunta resolve quase toda questão de intervenção urbana.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p>Macrocefalia urbana pode ser entendida como a massiva concentração das atividades econômicas em algumas metrópoles que propicia o desencadeamento de processos descompassados: redirecionamento e convergência de fluxos migratórios, déficit no número de empregos, ocupação desordenada de determinadas regiões da cidade e estigmatização de estratos sociais, que comprometem substancialmente a segurança pública urbana.</p><p class="q-fonte">SANTOS, M. O espaço dividido: os dois circuitos da economia urbana dos países subdesenvolvidos. São Paulo: Edusp, 2004.</p><p>O processo de concentração espacial apresentado foi estimulado por qual fator geográfico?</p>',
        alternativas: { A: 'Limitação da área ocupada.', B: 'Êxodo da população do campo.', C: 'Ampliação do risco habitacional.', D: 'Deficiência do transporte alternativo.', E: 'Crescimento da taxa de fecundidade.' },
        correta: 'B'
      },
      passos: [
        'A lista do texto mistura causa e efeito. Déficit de emprego, ocupação desordenada e estigmatização são <b>efeitos</b> da concentração.',
        'Só um item descreve gente <b>chegando</b>: "convergência de fluxos migratórios". É a entrada, e não a saída.',
        'No Brasil do século XX, esse fluxo foi a saída do campo para a cidade: o <b>êxodo rural</b>.',
        'Elimine: C e D são consequências; A inverte a lógica; E contraria a queda contínua da fecundidade no período.'
      ],
      atalho: 'Pergunte à lista: qual destes é entrada e quais são saída? A resposta está escondida entre as consequências.'
    },
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p>A participação social no planejamento e na gestão urbanos ganhou impulso a partir do Estatuto da Cidade (Lei n. 10.257/2001), que estabeleceu condições para elaboração de planos diretores participativos, instrumentos esses indutores da expansão urbana e do ordenamento territorial que, a princípio, devem buscar representar os interesses dos diversos segmentos da sociedade. No entanto, é notório o limite à representação dos interesses das camadas sociais menos favorecidas nesse processo. Este rumo deve ser corrigido e deve-se continuar buscando mecanismos de inclusão dos interesses de toda a sociedade.</p><p class="q-fonte">Caderno Objetivos de Desenvolvimento Sustentável — ODS n. 11. Brasília: Ipea, 2019.</p><p>Qual medida promove a participação social descrita no texto?</p>',
        alternativas: { A: 'Redução dos impostos municipais.', B: 'Privatização dos espaços públicos.', C: 'Adensamento das áreas de comércio.', D: 'Valorização dos condomínios fechados.', E: 'Fortalecimento das associações de bairro.' },
        correta: 'E'
      },
      passos: [
        'O texto aponta uma falha específica: os mais pobres têm pouca voz no planejamento.',
        'A medida precisa ampliar essa voz, e não só ser uma boa política urbana.',
        'Associação de bairro é canal coletivo, aberto a qualquer renda, pelo qual a periferia chega à audiência pública e ao conselho.',
        'Elimine: A e C não tocam em participação; B e D vão no sentido contrário e reforçam a segregação.'
      ],
      atalho: 'A questão não pergunta o que a lei fez, e sim o que corrige o limite que ela não superou.'
    }
  ],

  pegadinhas: [
    ['Aceitar revitalização como melhoria para todos', 'A prova cobra o efeito sobre quem já morava ali. Procure competitividade, mercado imobiliário ou deslocamento.'],
    ['Explicar enchente só pela chuva', 'Chove parecido em bairros vizinhos, e alaga onde o solo foi impermeabilizado, o rio canalizado e a mata ciliar retirada.'],
    ['Confundir conurbação com região metropolitana', 'Uma é a mancha urbana se encostando; a outra é criada por lei. Usar um termo pelo outro é erro por definição.'],
    ['Aceitar sustentabilidade que esquece as pessoas', 'Lista de arborização, ciclovia e energia limpa sem falar em acesso parece completa e não é: falta equidade socioespacial.']
  ],
  checagem: [
    'Quem morava ali, e para onde foi?',
    'A alternativa fala da superfície (infiltração) ou só do céu (chuva)?',
    'É fato físico (conurbação) ou figura jurídica (região metropolitana)?',
    'A proposta inclui todos os bairros?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p class="q-fonte">Na prova, uma fotografia aérea mostra Salvador, capital do estado da Bahia: na orla, uma faixa contínua e densa de edifícios altos, lado a lado, de frente para o mar.</p><p class="q-fonte">Disponível em: https://mundoeducacao.uol.com.br. Acesso em: 20 out. 2023.</p><p>A análise dos elementos presentes na fotografia permite identificar qual característica socioespacial?</p>',
      alternativas: { A: 'Estagnação da especulação imobiliária.', B: 'Conservação da arquitetura colonial.', C: 'Implantação de moradias populares.', D: 'Predomínio da atividade comercial.', E: 'Processo de verticalização urbana.' },
      correta: 'E',
      comentario: 'Prédios altos enfileirados na orla, onde a terra é mais cara, são o retrato da verticalização. A alternativa A diz o contrário: verticalizar é sinal de especulação ativa.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p><b>Balanço hídrico em quatro cenários de ocupação urbana</b></p><table class="q-tab"><tr><th>Cobertura do solo</th><th>Evapotranspiração</th><th>Escoamento superficial</th><th>Infiltração rasa</th><th>Percolação profunda</th></tr><tr><td>Cobertura natural</td><td>40%</td><td>10%</td><td>25%</td><td>25%</td></tr><tr><td>10% a 20% impermeável</td><td>38%</td><td>20%</td><td>21%</td><td>21%</td></tr><tr><td>35% a 50% impermeável</td><td>35%</td><td>30%</td><td>20%</td><td>15%</td></tr><tr><td>75% a 100% impermeável</td><td>30%</td><td>55%</td><td>10%</td><td>5%</td></tr></table><p class="q-fonte">PAZ, A. D. Disponível em: www.ct.ufpb.br. Acesso em: 15 out. 2021 (adaptado). Na prova, os dados aparecem em gráfico de barras.</p><p>A intensificação da ocupação urbana demonstrada afeta de forma imediata o(a)</p>',
      alternativas: { A: 'nível altimétrico.', B: 'ciclo hidrológico.', C: 'padrão climático.', D: 'tectônica de placas.', E: 'estrutura das rochas.' },
      correta: 'B',
      comentario: 'Todas as colunas são etapas do caminho da água. Com mais solo impermeável, o escoamento sobe de 10% para 55% e a infiltração despenca: é o ciclo hidrológico mudando. Clima (C) não muda de forma imediata.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Cidade sustentável é o assentamento humano constituído por uma sociedade com consciência de seu papel de agente transformador dos espaços e cuja relação não se dá pela razão natureza-objeto, e sim por uma ação sinérgica entre prudência ecológica, eficiência energética e equidade socioespacial.</p><p class="q-fonte">ROMERO, M. Frentes do urbano para a construção de indicadores de sustentabilidade intraurbana. Paranoá, n. 4, nov. 2007.</p><p>Uma medida pública que contradiz o modelo de cidade exposto no texto é a</p>',
      alternativas: { A: 'coleta seletiva de lixo.', B: 'reutilização das águas pluviais.', C: 'canalização dos cursos hídricos.', D: 'arborização das avenidas centrais.', E: 'educação ambiental da comunidade.' },
      correta: 'C',
      comentario: 'A pergunta pede o que CONTRADIZ o modelo. Canalizar troca o rio vivo por concreto, tratando a natureza como objeto, e joga a enchente rio abaixo. As outras quatro vão a favor do modelo.'
    },
    {
      ano: 'ENEM 2021',
      enunciado: '<p>Desde 2009, a área portuária carioca vem sofrendo grandes transformações realizadas no escopo da operação urbana consorciada conhecida como Porto Maravilha. Parte importante na tentativa de tornar o Rio de Janeiro um polo de serviços internacional, a "revitalização" urbana deveria deixar para trás uma paisagem geográfica que ainda recordava a cidade do início do século passado para abrir espaço, em seu lugar, à instalação de modernas torres comerciais, espaços de consumo e lazer inéditos e cerca de cem mil novos moradores, uma nova configuração socioespacial capaz de alçar a área portuária do Rio de Janeiro ao patamar dos waterfronts de Baltimore, Barcelona e Buenos Aires.</p><p class="q-fonte">LACERDA, L.; WERNECK, M.; RIBEIRO, B. Cortiços de hoje na cidade do amanhã. E-metropolis, n. 30, set. 2017.</p><p>As intervenções urbanas descritas derivam de um processo socioespacial que busca a</p>',
      alternativas: { A: 'intensificação da participação na competitividade global.', B: 'contenção da especulação no mercado imobiliário.', C: 'democratização da habitação popular.', D: 'valorização das funções tradicionais.', E: 'priorização da gestão participativa.' },
      correta: 'A',
      comentario: '"Polo de serviços internacional" e comparação com waterfronts estrangeiros: o objetivo é competir entre cidades globais. As aspas em "revitalização" avisam que a fonte desconfia do termo, o que derruba C e E.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Após a implantação de uma nova linha de metrô e de obras de drenagem em um bairro pericentral de grande metrópole brasileira, o preço médio do metro quadrado dobrou em menos de cinco anos. Enquanto moradores antigos de baixa renda foram gradualmente substituídos pelo aumento dos aluguéis, diversos terrenos vazios e galpões abandonados passaram a ser mantidos ociosos por proprietários à espera de valorização ainda maior, gerando vazios urbanos cercados por infraestrutura pública já instalada.</p><p>Com base no Estatuto da Cidade (Lei nº 10.257/2001), qual instrumento de política urbana atua diretamente para coibir a retenção especulativa desses imóveis vazios?</p>',
      alternativas: { A: 'Concessão de isenção tributária permanente a terrenos ociosos no centro.', B: 'Transferência obrigatória da população de baixa renda para franjas rurais.', C: 'Canalização de córregos locais para abertura de novas vias expressas.', D: 'Aplicação do IPTU progressivo no tempo sobre propriedades subutilizadas.', E: 'Ampliação irrestrita do gabarito de altura para condomínios fechados de luxo.' },
      correta: 'D',
      comentario: 'O IPTU progressivo no tempo, previsto no Estatuto da Cidade, eleva ano a ano a alíquota sobre imóveis urbanos ociosos ou subutilizados que descumprem a função social definida no plano diretor, desestimulando a especulação imobiliária. As alternativas A e E fariam o oposto, premiando a retenção especulativa e a gentrificação.'
    }
  ]
};
