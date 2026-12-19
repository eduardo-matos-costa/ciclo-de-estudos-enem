/* Missão · Sociologia 03 · Teoria social clássica e contemporânea
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-03'] = {
  id: 'soc-03',
  materia: 'soc',
  titulo: 'Teoria social clássica e contemporânea',
  gancho: 'Como os clássicos e os contemporâneos explicam por que obedecemos a regras que não escrevemos.',
  minutos: 40,

  abertura: {
    incidencia: '16,2% das questões de Sociologia no ENEM (Nota 7/10 · Núcleo)',
    porque: 'A prova raramente pede a biografia de um sociólogo. Ela traz um recorte de texto teórico ou uma cena cotidiana — escola, consumo, política, família, redes sociais — e testa se você reconhece a lente usada para explicá-la: a força das normas coletivas (Durkheim), o sentido da ação e da autoridade (Weber), os conflitos materiais de classe (Marx) ou os mecanismos sutis de distinção e fluidez no mundo atual (Bourdieu, Bauman, Elias).',
    estudar: [
      'Durkheim: fato social (CEG), solidariedade mecânica vs. orgânica e anomia',
      'Weber: ação social, dominação legítima, ética protestante e desencantamento',
      'Marx: materialismo histórico, infraestrutura/superestrutura, mais-valia e alienação',
      'Bourdieu: habitus, capital cultural e violência simbólica na escola e na cultura',
      'Bauman (modernidade líquida) e Norbert Elias (processo civilizador e figuração)'
    ],
    formulas: [
      ['Durkheim · CEG', 'Fato social é Coercitivo, Exterior e Geral; precede o indivíduo'],
      ['Weber · Sentido', 'Ação social parte do sentido subjetivo orientado para o outro'],
      ['Marx · Materialismo', 'Infraestrutura econômica condiciona superestrutura política e ideológica'],
      ['Bourdieu · Habitus', 'Disposições incorporadas + capital cultural reproduzem desigualdades'],
      ['Bauman / Elias', 'Laços líquidos e consumo (Bauman) · interdependência e figuração (Elias)']
    ],
    napratica: 'Antes de procurar o nome do autor nas alternativas, identifique o ponto de partida do texto: começa na sociedade impondo regras (Durkheim), no sentido da ação individual (Weber), na exploração do trabalho (Marx) ou no gosto e na escola (Bourdieu).'
  },

  teoria: [
    {
      titulo: 'Os três clássicos frente a frente e o olhar de Durkheim',
      html: '<p>A Sociologia nasce no século XIX tentando explicar a desordem trazida pela Revolução Industrial e pela Revolução Francesa. Três autores fundaram matrizes diferentes — e o ENEM adora colocá-los em contraste:</p>' +
        '<table class="tab"><tr><th>Autor</th><th>Objeto central</th><th>Motor da análise</th><th>Conceitos-chave no ENEM</th></tr>' +
        '<tr><td><b>Émile Durkheim</b><br>(1858–1917)</td><td>Fato social</td><td>Coesão e integração social (da sociedade para o indivíduo)</td><td>Coercitividade, exterioridade, generalidade; solidariedade mecânica/orgânica; anomia</td></tr>' +
        '<tr><td><b>Max Weber</b><br>(1864–1920)</td><td>Ação social</td><td>Sentido subjetivo da ação e racionalização (do indivíduo para o coletivo)</td><td>Ação social; dominação legítima; ética protestante; desencantamento; tipo ideal</td></tr>' +
        '<tr><td><b>Karl Marx</b><br>(1818–1883)</td><td>Modo de produção e classes</td><td>Contradição material e luta de classes</td><td>Materialismo histórico; infra/superestrutura; mais-valia; alienação; ideologia</td></tr></table>' +
        '<p>Para <b>Durkheim</b>, a sociedade não é a soma de indivíduos: ela tem existência própria e molda quem somos. Seu objeto é o <b>fato social</b> — maneiras de agir, pensar e sentir que apresentam três marcas inseparáveis (<b>CEG</b>):</p>' +
        '<ul><li><b>Coercitividade:</b> impõe-se com sanções legais (multa, prisão) ou morais (vergonha, exclusão).</li><li><b>Exterioridade:</b> já existia antes de você nascer (idioma, moeda, leis, religião).</li><li><b>Generalidade:</b> repete-se na maioria do grupo, porque é coletivo.</li></ul>' +
        '<p>Durkheim também distingue dois laços de coesão. Nas sociedades tradicionais, com pouca divisão do trabalho, vigora a <b>solidariedade mecânica</b> (união por semelhança e forte consciência coletiva). Nas sociedades modernas e complexas, vigora a <b>solidariedade orgânica</b> (união por interdependência entre funções especializadas, como órgãos de um corpo). Quando as regras enfraquecem e perdem força reguladora em crises rápidas, surge a <b>anomia</b> — um estado de desregulação moral que ajuda a explicar até fenômenos tidos como íntimos, como o suicídio.</p>',
      guarde: 'Em Durkheim, o todo vem antes das partes: se o texto mostra normas externas punindo desvios ou a divisão do trabalho integrando pessoas diferentes, a lente é durkheimiana.'
    },
    {
      titulo: 'Weber e Marx: sentido da ação versus contradição material',
      html: '<p><b>Max Weber</b> inaugura a sociologia compreensiva: entender a sociedade exige captar o sentido que os sujeitos atribuem à sua <b>ação social</b> (conduta orientada pela ação de outros). Usando a ferramenta analítica do <b>tipo ideal</b> (um modelo puro para comparar com a realidade), ele classifica quatro tipos de ação social: <i>tradicional</i> (hábito), <i>afetiva</i> (emoção), <i>racional com relação a valores</i> (convicção ética/religiosa) e <i>racional com relação a fins</i> (cálculo de meios e resultados).</p>' +
        '<p>No campo político, Weber define o Estado como detentor do monopólio legítimo da força e distingue três tipos de <b>dominação legítima</b>:</p>' +
        '<ul><li><b>Tradicional:</b> obedece-se pelo costume e pela santidade do passado (monarquias hereditárias, patriarcado).</li><li><b>Carismática:</b> obedece-se pela devoção às qualidades extraordinárias de um líder (profetas, líderes populistas).</li><li><b>Racional-legal:</b> obedece-se a normas impessoais, leis e cargos burocráticos (Estado moderno).</li></ul>' +
        '<p>Em <i>A ética protestante e o espírito do capitalismo</i>, Weber mostra uma afinidade entre a ascese calvinista (trabalho disciplinado como vocação e contenção do luxo) e a acumulação capitalista. O avanço da técnica e da burocracia produz o <b>desencantamento do mundo</b>: explicações mágicas cedem lugar ao cálculo racional.</p>' +
        '<p><b>Karl Marx</b> parte de outro chão: o <b>materialismo histórico-dialético</b>. Antes de filosofar, seres humanos precisam produzir sua existência material. A <b>infraestrutura</b> (forças produtivas + relações sociais de produção) condiciona a <b>superestrutura</b> (Estado, leis, ideologia), que tende a legitimar os interesses da classe dominante.</p>' +
        '<div class="exemplo"><b>Mais-valia e alienação em Marx.</b> O trabalhador vende sua força de trabalho, mas produz valor maior do que o salário recebido; essa diferença apropriada pelo capitalista é a <b>mais-valia</b> (<i>absoluta</i>, quando se prolonga a jornada; <i>relativa</i>, quando máquinas e técnica aumentam a produtividade no mesmo tempo). Na produção capitalista, ocorre a <b>alienação</b>: o operário não controla o processo nem se reconhece no produto que criou, enquanto a mercadoria parece ganhar vida própria (<i>fetichismo da mercadoria</i>). A história se move pela <b>luta de classes</b>.</div>',
      guarde: 'Weber investiga sentido, legitimidade e cultura sem reduzir tudo à economia; Marx investiga propriedade dos meios de produção, exploração (mais-valia) e conflito de classes.'
    },
    {
      titulo: 'Sociologia contemporânea no ENEM: Bourdieu, Bauman e Elias',
      html: '<p>Os autores da segunda metade do século XX atualizam os clássicos para decifrar desigualdades sutis, consumo e subjetividade:</p>' +
        '<ul><li><b>Pierre Bourdieu (1930–2002):</b> mostra que a desigualdade não depende só de dinheiro (<i>capital econômico</i>), mas também de redes de relações (<i>capital social</i>), prestígio (<i>capital simbólico</i>) e saberes, gostos e diplomas valorizados pela elite (<b>capital cultural</b>). Tudo isso se internaliza como <b>habitus</b> — um sistema de disposições duráveis (jeito de falar, ler, escolher) que nos faz agir sem perceber que estamos reproduzindo nossa posição de classe. Quando instituições como a escola tratam a cultura da elite como "mérito natural", exercem <b>violência simbólica</b>: os dominados aceitam a própria exclusão como culpa individual.</li>' +
        '<li><b>Zygmunt Bauman (1925–2017):</b> cunhou o conceito de <b>modernidade líquida</b>. Diferente da modernidade sólida (empregos duradouros, instituições estáveis, projetos de longo prazo), o mundo contemporâneo dissolve vínculos rápidos demais. Empregos ficam precários, relacionamentos viram mercadorias descartáveis ("amor líquido") e cidadãos são reduzidos a consumidores ansiosos por pertencimento via compra, cercados pelo "medo líquido".</li>' +
        '<li><b>Norbert Elias (1897–1990):</b> recusa a falsa oposição entre "indivíduo" e "sociedade". Em <i>A sociedade dos indivíduos</i>, explica que ambos se formam juntos em redes de interdependência chamadas <b>figurações</b> (como jogadores em uma partida de futebol: ninguém joga sozinho e o jogo não existe sem os jogadores). Em <i>O processo civilizador</i>, mostra como a formação do Estado moderno exigiu maior autocontrole das emoções, dos impulsos violentos e das maneiras à mesa.</li></ul>' +
        '<div class="exemplo"><b>Bourdieu na escola.</b> Dois alunos fazem a mesma prova, mas um cresceu cercado de livros, viagens e norma culta (alto capital cultural) e o outro não. Quando a escola cobra esse repertório sem ensiná-lo e chama o resultado de "talento", reproduz a desigualdade sob aparência de neutralidade.</div>',
      guarde: 'Bourdieu = gosto, escola e violência simbólica; Bauman = fluidez, consumo e laços frágeis; Elias = interdependência (figuração) e autocontrole civilizador.'
    }
  ],

  dica: {
    itens: [
      ['Mapeie a seta de causalidade', 'Sociedade → indivíduo = Durkheim. Indivíduo/sentido → sociedade = Weber. Economia/trabalho → conflito = Marx. Indivíduo ↔ sociedade em rede = Elias.'],
      ['Desconfie de "mérito neutro" em Bourdieu', 'Sempre que o texto ligar sucesso escolar a origem familiar, linguagem ou gosto estético, a resposta gira em torno de capital cultural e reprodução social.'],
      ['Dominação em Weber pressupõe consentimento', 'Para Weber, dominação legítima não é força bruta pura: há crença dos dominados na validade da autoridade (tradição, carisma ou lei).'],
      ['Em Bauman, liquidez não é liberdade plena', 'A modernidade líquida traz mobilidade, mas cobra o preço da insegurança, da precariedade e da fragilidade dos laços comunitários.']
    ],
    mnemonico: 'CEG (Durkheim) · TCR (Weber) · MIAL (Marx).',
    mnemonicoNota: 'Coercitivo/Exterior/Geral · dominação Tradicional/Carismática/Racional-legal · Materialismo/Infraestrutura/Alienação/Luta de classes.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Quando desempenho meus deveres de irmão, de esposo ou de cidadão, cumpro compromissos que não fui eu quem criou, mas que recebi por meio da educação. Mesmo quando me conformo a eles de bom grado, seu caráter obrigatório não deixa de existir, pois se manifesta assim que tento resistir. Se desrespeito as convenções de vestimenta ou a língua corrente de meu país, o riso que provoco e o afastamento social produzem, de modo atenuado, efeitos equivalentes a uma penalidade.</p><p class="q-fonte">Texto de apoio inspirado em DURKHEIM, É. As regras do método sociológico.</p><p>O fenômeno descrito no texto ilustra o conceito durkheimiano de fato social, caracterizado principalmente pela</p>',
        alternativas: {
          A: 'espontaneidade das escolhas individuais frente às tradições.',
          B: 'exterioridade das normas e poder de coerção sobre os indivíduos.',
          C: 'subordinação das consciências à exploração da mais-valia.',
          D: 'dissolução dos vínculos coletivos na modernidade líquida.',
          E: 'autonomia absoluta da ação racional orientada por valores.'
        },
        correta: 'B'
      },
      passos: [
        'Localize as duas pistas centrais do texto: "recebi por meio da educação" (já existia fora do indivíduo = <b>exterioridade</b>) e "seu caráter obrigatório... efeitos equivalentes a uma penalidade" (<b>coercitividade</b>).',
        'Lembre-se de que, em Durkheim, coerção não é só lei escrita ou prisão: o riso e o afastamento social são sanções difusas igualmente coercitivas.',
        'Elimine os outros autores: C é Marx (mais-valia), D é Bauman (modernidade líquida), E mistura Weber (ação racional com relação a valores) com autonomia absoluta, e A inverte o sentido do texto.'
      ],
      atalho: 'Se "recebi pronto" e "sofro sanção moral ou legal ao resistir", marque exterioridade + coercitividade.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Ao avaliar todos os estudantes segundo critérios linguísticos e culturais apresentados como universais, a instituição escolar frequentemente exige competências que ela própria não ensina de maneira sistemática, mas que são transmitidas informalmente no ambiente familiar de grupos privilegiados. Dessa forma, diferenças de origem social acabam convertidas em classificações escolares vistas como resultado exclusivo do esforço ou da inteligência individual.</p><p class="q-fonte">Texto didático baseado na sociologia da educação de Pierre Bourdieu.</p><p>Na perspectiva sociológica apresentada, o mecanismo escolar descrito contribui para a</p>',
        alternativas: {
          A: 'eliminação das hierarquias de classe por meio da meritocracia.',
          B: 'substituição da solidariedade mecânica pela anomia institucional.',
          C: 'neutralização da herança familiar diante do currículo oficial.',
          D: 'reprodução das desigualdades via legitimação do capital cultural.',
          E: 'superação da violência simbólica pela padronização das avaliações.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o argumento central: a escola cobra repertórios herdados em famílias privilegiadas (<b>capital cultural</b>) como se fossem neutros.',
        'Note o efeito social: diferenças de classe são disfarçadas de "inteligência individual" — isso é a própria definição de <b>violência simbólica</b> e <b>reprodução social</b> em Bourdieu.',
        'Elimine: A, C e E afirmam exatamente o oposto da crítica do texto (dizem que a escola elimina ou neutraliza desigualdades); B mistura conceitos de Durkheim sem relação com o enunciado.'
      ],
      atalho: 'Escola cobrando cultura familiar da elite como se fosse mérito natural = capital cultural + reprodução de desigualdades (Bourdieu).'
    }
  ],

  pegadinhas: [
    ['Achar que fato social precisa de polícia para ser coercitivo', 'Em Durkheim, coerção inclui sanções morais informais: olhares de reprovação, ridicularização, exclusão de um grupo. Mesmo quem obedece "sem perceber" está sob coerção social.'],
    ['Dizer que Weber explica o capitalismo só pela religião', 'Weber nunca afirmou que o protestantismo "criou" sozinho o capitalismo. Ele rejeitava explicações monocausais e falou em afinidade eletiva entre ética protestante e espírito capitalista.'],
    ['Confundir solidariedade mecânica com sociedade industrial', 'O nome "mecânica" engana: ela pertence às sociedades tradicionais e simples (pessoas parecidas, baixa divisão do trabalho). A sociedade moderna e industrial é a da solidariedade orgânica (especialização e interdependência).'],
    ['Confundir violência simbólica com agressão física', 'Em Bourdieu, violência simbólica é suave e invisível: ocorre quando valores, sotaques ou gostos da classe dominante são impostos como legítimos e aceitos pelos próprios dominados.']
  ],

  checagem: [
    'O texto parte das normas coletivas (Durkheim), do sentido da ação (Weber) ou das relações de produção (Marx)?',
    'Na questão de Durkheim, a coesão vem por semelhança (mecânica) ou por interdependência de funções (orgânica)?',
    'Em Weber, a autoridade descrita se apoia no costume, no líder extraordinário ou na lei impessoal?',
    'A alternativa confunde crítica sociológica com defesa ingênua da meritocracia ou da liberdade de consumo?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma sociedade marcada por intensa especialização profissional, o médico depende do agricultor, o engenheiro depende do professor e o operário depende do transportador. Embora os indivíduos desenvolvam trajetórias e crenças cada vez mais distintas entre si, a coesão social não desaparece; ela passa a repousar sobre a necessidade recíproca das funções exercidas por cada membro no conjunto da vida coletiva.</p><p>De acordo com a teoria de Émile Durkheim, o tipo de vínculo social descrito no texto corresponde à</p>',
      alternativas: {
        A: 'solidariedade mecânica, fundada na semelhança moral e na ausência de especialização.',
        B: 'anomia estrutural, decorrente da eliminação completa da consciência coletiva.',
        C: 'solidariedade orgânica, sustentada pela divisão social do trabalho e pela interdependência.',
        D: 'dominação racional-legal, resultante da submissão direta ao carisma das lideranças.',
        E: 'alienação produtiva, provocada pela apropriação privada da mais-valia industrial.'
      },
      correta: 'C',
      comentario: 'Em Durkheim, a divisão social do trabalho nas sociedades complexas gera solidariedade orgânica: os indivíduos são mais diferenciados, mas permanecem unidos pela interdependência funcional. A inverte mecânica com orgânica; B trata anomia como sinônimo de especialização (anomia é falta de regulação); D mistura conceitos de Weber; E remete a Marx.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em aplicativos de relacionamento e vitrines digitais, a promessa recorrente é a de que qualquer escolha pode ser desfeita com um toque na tela caso surja uma opção aparentemente mais atraente. Relações afetivas, projetos profissionais e identidades passam a ser administrados com a mesma lógica de atualização constante aplicada aos bens de consumo, produzindo conexões rápidas, porém marcadas por forte insegurança emocional.</p><p>O cenário descrito dialoga diretamente com a análise do sociólogo Zygmunt Bauman acerca da</p>',
      alternativas: {
        A: 'modernidade líquida, na qual a transitoriedade e o consumo fragilizam os laços humanos.',
        B: 'sociedade disciplinar sólida, voltada à estabilidade vitalícia dos contratos de trabalho.',
        C: 'ética protestante ascética, baseada na renúncia ao consumo e no planejamento de longo prazo.',
        D: 'solidariedade mecânica, caracterizada pela rigidez das tradições comunitárias locais.',
        E: 'infraestrutura feudal, definida pela fixação territorial e pela hereditariedade das profissões.'
      },
      correta: 'A',
      comentario: 'Bauman descreve a modernidade líquida justamente pela fluidez das relações, pela descartabilidade inspirada no consumo ("amor líquido") e pela insegurança gerada pela ausência de vínculos duradouros. B e C descrevem lógicas opostas (estabilidade sólida e contenção do consumo); D e E remetem a sociedades tradicionais/feudais.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um relatório de ciência política compara três formas pelas quais governantes obtiveram obediência ao longo da história:</p><table class="q-tab"><tr><th>Caso</th><th>Base da obediência dos governados</th></tr><tr><td><b>I</b></td><td>Reverência a costumes imemoriais e à sucessão hereditária da dinastia governante.</td></tr><tr><td><b>II</b></td><td>Devoção pessoal à figura de um líder visto como portador de dons excepcionais e missão redentora.</td></tr><tr><td><b>III</b></td><td>Submissão a estatutos impessoais, concursos públicos e mandatos regidos por uma Constituição escrita.</td></tr></table><p>Segundo a tipologia elaborada por Max Weber, os casos I, II e III exemplificam, respectivamente, os tipos ideais de dominação legítima</p>',
      alternativas: {
        A: 'carismática, tradicional e racional-legal.',
        B: 'racional-legal, tradicional e carismática.',
        C: 'tradicional, racional-legal e carismática.',
        D: 'carismática, racional-legal e tradicional.',
        E: 'tradicional, carismática e racional-legal.'
      },
      correta: 'E',
      comentario: 'Na tipologia weberiana: I = tradicional (costume e hereditariedade); II = carismática (qualidades extraordinárias atribuídas ao líder); III = racional-legal (normas impessoais, lei e burocracia). A ordem exata está na alternativa E.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma fábrica de calçados de grande porte, o operário passa oito horas repetindo apenas a colagem de solados, sem participar da criação do modelo nem possuir acesso ao produto acabado, que será vendido no mercado por um valor muito superior ao custo da força de trabalho paga a ele. Ainda que o aumento da velocidade das máquinas eleve a quantidade de pares produzidos por hora, o salário combinado permanece estável, ampliando o excedente apropriado pelo proprietário dos meios de produção.</p><p>Sob a perspectiva teórica de Karl Marx, o processo retratado evidencia simultaneamente a</p>',
      alternativas: {
        A: 'anomia moral e o desencantamento do mundo burocrático.',
        B: 'alienação do trabalho e a extração de mais-valia relativa.',
        C: 'violência simbólica e a ampliação do capital cultural operário.',
        D: 'solidariedade orgânica e a equivalência justa entre salário e valor criado.',
        E: 'ação social afetiva e a abolição da divisão entre classes sociais.'
      },
      correta: 'B',
      comentario: 'O operário separado do controle do processo e do produto sofre alienação. Além disso, o ganho de excedente pela elevação da produtividade por meio de máquinas (sem prolongar a jornada de oito horas) caracteriza a mais-valia relativa. A mistura Durkheim e Weber; C é Bourdieu; D nega a tese marxista de exploração; E confunde conceitos de Weber e nega a luta de classes.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Ao criticar debates que tratam "indivíduo" e "sociedade" como duas substâncias separadas — ora reduzindo o sujeito a um boneco passivo de forças externas, ora imaginando-o como uma ilha autônoma anterior às relações humanas —, o sociólogo Norbert Elias recorre à metáfora de um jogo coletivo: os movimentos de cada jogador só fazem sentido dentro da teia de interdependências que ele forma com os demais, e essa teia se altera continuamente conforme os lances acontecem.</p><p>Ao propor o conceito de figuração expresso nessa metáfora, Norbert Elias busca</p>',
      alternativas: {
        A: 'reforçar o determinismo econômico da infraestrutura sobre a consciência individual.',
        B: 'afirmar que as estruturas sociais existem de forma estática e independente das pessoas.',
        C: 'reduzir a explicação sociológica às intenções psicológicas isoladas de cada agente.',
        D: 'superar a dicotomia entre indivíduo e sociedade por meio da noção de interdependência.',
        E: 'demonstrar que o processo civilizador eliminou o autocontrole emocional na vida pública.'
      },
      correta: 'D',
      comentario: 'A grande contribuição de Norbert Elias em A sociedade dos indivíduos é superar a dicotomia entre determinismo estrutural (que anula o sujeito, como em B) e individualismo isolado (como em C), mostrando que indivíduos e sociedade constituem-se mutuamente em redes dinâmicas de interdependência (figurações). A atribui a Elias um reducionismo econômico; E inverte O processo civilizador, que trata justamente do aumento do autocontrole das emoções e impulsos.'
    }
  ]
};
