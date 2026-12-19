/* Missão · Biologia 04 · Microbiologia, doenças e imunologia
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-04'] = {
  id: 'bio-04',
  materia: 'bio',
  titulo: 'Microbiologia, doenças e imunologia',
  gancho: 'Vacina ensina o corpo antes do perigo; soro traz a defesa pronta na emergência. Misturar os dois custa questão.',
  minutos: 35,

  abertura: {
    incidencia: '6,5% de Biologia (Nota 6/10 · Base TRI): 1 a 2 questões por prova, com forte foco em saúde pública, vacinação e agentes infecciosos',
    porque: 'Microbiologia e Imunologia são temas favoritos do ENEM porque unem ciência básica e cidadania. A prova testa se você sabe escolher a profilaxia certa para cada doença, por que antibiótico não trata virose, como a resistência bacteriana é selecionada e qual é a diferença exata entre vacina, soro e memória imunológica.',
    estudar: [
      'Diferenças estruturais e de tratamento entre vírus, bactérias, protozoários e fungos',
      'Ciclo de retrovírus (HIV) e seleção natural de bactérias resistentes a antibióticos',
      'Principais doenças brasileiras por via de transmissão e medidas profiláticas',
      'Imunidade ativa × passiva e natural × artificial (vacina, soro e aleitamento materno)',
      'Resposta imune primária × secundária (papel dos linfócitos B, T e células de memória)'
    ],
    formulas: [
      ['Vacina = Antígeno', 'imunidade ATIVA artificial · preventiva · gera células de memória (duradoura)'],
      ['Soro = Anticorpos prontos', 'imunidade PASSIVA artificial · curativa/emergencial · sem memória (temporária)'],
      ['Leite materno / Placenta', 'imunidade PASSIVA natural · anticorpos prontos da mãe (IgA / IgG)'],
      ['Retrovírus (HIV)', 'RNA viral → Transcriptase reversa → DNA viral → integra ao genoma do T CD4+'],
      ['Antibiótico × Bactéria', 'NÃO induz mutação; seleciona cepas que já tinham resistência prévia']
    ],
    napratica: 'Gráficos de anticorpos no tempo (resposta primária vs. secundária) e situações de emergência (picada de cobra, prego enferrujado) são clássicos absolutos: resolva identificando se o corpo está produzindo ou recebendo anticorpos.'
  },

  teoria: [
    {
      titulo: 'Vírus, bactérias, protozoários e fungos: quem é quem',
      html: '<p>Para acertar tratamento e profilaxia no ENEM, o primeiro passo é identificar o agente etiológico. Cada grupo tem organização celular e vulnerabilidades próprias:</p>' +
        '<table class="tab"><tr><th>Agente</th><th>Organização celular</th><th>Tratamento específico</th><th>Exemplos de doenças no ENEM</th></tr>' +
        '<tr><td><b>Vírus</b></td><td>Acelular (capsídeo proteico + DNA ou RNA; alguns com envelope lipídico)</td><td>Antivirais específicos / suporte (<b>antibiótico NÃO age</b>)</td><td>Dengue, Zika, Chikungunya, Febre Amarela, Gripe, COVID-19, HIV/AIDS, Sarampo, Raiva</td></tr>' +
        '<tr><td><b>Bactérias</b></td><td>Procarionte unicelular (parede de peptideoglicano, DNA circular, ribossomos)</td><td><b>Antibióticos</b> (inibem parede celular ou ribossomos bacterianos)</td><td>Tuberculose, Cólera, Leptospirose, Tétano, Sífilis, Meningite bacteriana</td></tr>' +
        '<tr><td><b>Protozoários</b></td><td>Eucarionte unicelular heterótrofo (sem parede celular)</td><td>Antiprotozoários específicos</td><td>Malária, Doença de Chagas, Leishmaniose, Amebíase, Giardíase</td></tr>' +
        '<tr><td><b>Fungos</b></td><td>Eucarionte uni ou pluricelular (parede de <b>quitina</b>)</td><td>Antifúngicos (antimicóticos)</td><td>Candidíase, micoses superficiais (frieira), histoplasmose</td></tr></table>' +
        '<p><b>Vírus como parasitas intracelulares obrigatórios:</b> não possuem metabolismo próprio nem ribossomos, sequestrando a maquinaria da célula hospedeira. Nos <b>retrovírus</b> (como o HIV), o material genético é RNA e a enzima <b>transcriptase reversa</b> sintetiza uma fita de DNA viral a partir desse RNA, integrando-o ao genoma dos linfócitos T CD4+.</p>' +
        '<div class="exemplo"><b>Resistência a antibióticos (evolução na prática):</b> mutações ocorrem ao acaso, antes mesmo do contato com o remédio. Quando um paciente toma antibiótico de forma irregular ou interrompe o tratamento antes do prazo, elimina as bactérias sensíveis e <b>seleciona</b> as cepas naturalmente resistentes, que se multiplicam (e ainda podem trocar genes de resistência via plasmídeos na conjugação).</div>',
      guarde: 'Antibiótico só combate bactérias porque ataca estruturas bacterianas (como parede de peptideoglicano ou ribossomos 70S) ausentes nos vírus.'
    },
    {
      titulo: 'Doenças infecciosas: ligar a via de transmissão à profilaxia',
      html: '<p>O ENEM cobra profilaxia pela lógica do ciclo do patógeno. Se você sabe <b>como entra</b> no corpo humano, deduz na hora como prevenir:</p>' +
        '<table class="tab"><tr><th>Via de transmissão</th><th>Doenças-chave</th><th>Agente</th><th>Profilaxia central</th></tr>' +
        '<tr><td><b>Picada do <i>Aedes aegypti</i></b></td><td>Dengue, Zika, Chikungunya, Febre Amarela urbana</td><td>Vírus</td><td>Eliminar criadouros de água parada, telas, repelente e vacinação (quando disponível)</td></tr>' +
        '<tr><td><b>Água/alimentos contaminados ou enchentes</b></td><td>Cólera, Leptospirose (urina de rato); Hepatite A; Amebíase</td><td>Bactéria / Vírus / Protozoário</td><td>Saneamento básico, tratamento de água, higiene dos alimentos e controle de roedores</td></tr>' +
        '<tr><td><b>Vetores específicos (protozooses)</b></td><td>Chagas (fezes do barbeiro), Malária (<i>Anopheles</i>), Leishmaniose (mosquito-palha)</td><td>Protozoários (<i>Trypanosoma</i>, <i>Plasmodium</i>, <i>Leishmania</i>)</td><td>Combate ao vetor, telas/mosquiteiros, melhoria habitacional (evitar casas de pau a pique)</td></tr>' +
        '<tr><td><b>Gotículas respiratórias</b></td><td>Tuberculose; Sarampo, Gripe, COVID-19</td><td>Bactéria / Vírus</td><td>Vacinação (BCG, tríplice viral, etc.), ventilação de ambientes, etiqueta respiratória</td></tr>' +
        '<tr><td><b>Contato sexual / sangue / ferimentos</b></td><td>HIV/AIDS, Sífilis; Tétano (esporos no solo)</td><td>Vírus / Bactéria</td><td>Preservativo, testagem sanguínea; vacina antitetânica (toxoide) e higiene de ferimentos</td></tr></table>' +
        '<p>Atenção à <b>Doença de Chagas</b>: além da via vetorial clássica (fezes do barbeiro na pele lesionada), o ENEM já cobrou a <b>transmissão oral</b> por alimentos contaminados com o inseto triturado (como caldo de cana e açaí sem pasteurização).</p>',
      guarde: 'Saneamento básico resolve doenças de veiculação hídrica (cólera, amebíase, hepatite A). Arboviroses exigem controle do vetor (Aedes) e vacinação quando existente.'
    },
    {
      titulo: 'Imunologia: vacina, soro e memória imunológica',
      html: '<p>O sistema imune atua em duas frentes: a <b>imunidade inata</b> (barreiras físicas como pele e muco, ácido estomacal e fagócitos como macrófagos e neutrófilos — rápida e inespecífica) e a <b>imunidade adaptativa</b> (específica e com memória). Na adaptativa, os <b>linfócitos B</b> diferenciam-se em plasmócitos que produzem <b>anticorpos</b> (imunidade humoral), enquanto os <b>linfócitos T</b> coordenam a defesa (T CD4+ auxiliares) e destroem células infectadas (T CD8+ citotóxicos — imunidade celular).</p>' +
        '<table class="tab"><tr><th>Critério</th><th>Vacina (Ativa artificial)</th><th>Soro (Passiva artificial)</th></tr>' +
        '<tr><td><b>O que contém?</b></td><td><b>Antígenos</b> (patógeno atenuado/inativado, subunidade proteica ou mRNA que codifica o antígeno)</td><td><b>Anticorpos prontos</b> (purificados, geralmente de cavalos hiperimunizados)</td></tr>' +
        '<tr><td><b>Quem produz o anticorpo?</b></td><td>O próprio organismo vacinado</td><td>Outro organismo (o paciente apenas recebe)</td></tr>' +
        '<tr><td><b>Finalidade</b></td><td><b>Preventiva</b> (antes de adoecer)</td><td><b>Curativa / Emergencial</b> (peçonha de cobra, toxina tetânica, raiva)</td></tr>' +
        '<tr><td><b>Memória e duração</b></td><td><b>Gera células de memória</b> → proteção duradoura</td><td><b>Não gera memória</b> → ação imediata, porém temporária</td></tr></table>' +
        '<div class="exemplo"><b>Resposta primária × secundária:</b> no primeiro contato com um antígeno (infecção ou 1ª dose de vacina), o corpo leva dias para reconhecer o invasor e produz um pico modesto de anticorpos (<b>resposta primária</b>), mas deixa guardadas <b>células B e T de memória</b>. Em um segundo contato (reforço vacinal ou invasão real do patógeno), essas células de memória disparam uma <b>resposta secundária</b> muito mais rápida, mais intensa e mais duradoura — neutralizando o invasor antes que cause doença grave.</div>',
      guarde: 'Vacina = antígeno → corpo trabalha → gera memória (prevenção). Soro = anticorpo pronto → ação imediata → sem memória (tratamento de emergência).'
    }
  ],

  dica: {
    itens: [
      ['Ativa × Passiva em 5 segundos', 'O próprio corpo fabricou os anticorpos? <b>Ativa</b> (doença = natural; vacina = artificial). Recebeu anticorpos prontos? <b>Passiva</b> (placenta/leite materno = natural; soro = artificial).'],
      ['Vacina de mRNA não altera DNA', 'O mRNA vacinal fica no citoplasma, é lido pelos ribossomos para fabricar uma proteína viral inofensiva (antígeno) e depois é degradado. Ele não entra no núcleo nem modifica o genoma humano.'],
      ['Vírus de RNA muta mais rápido', 'A enzima que copia RNA viral (como no Influenza e SARS-CoV-2) comete mais erros sem reparo. Por isso a vacina da gripe precisa ser atualizada anualmente.'],
      ['Cuidado com "soro fisiológico"', 'Soro fisiológico é apenas água com NaCl 0,9% para hidratação; não tem anticorpos! O soro imunológico é chamado de soro hiperimune (antiofídico, antitetânico, antirrábico).']
    ],
    mnemonico: 'VAcina = Antígeno (Ativa); Soro = Socorro (pronto, Passiva).',
    mnemonicoNota: 'Lembrou do A de Vacina/Antígeno/Ativa e do Socorro de Soro, você nunca mais troca os dois na prova.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um trabalhador rural foi picado no tornozelo por uma serpente do gênero <i>Bothrops</i> (jararaca) e levado imediatamente ao pronto-socorro apresentando edema intenso e alterações na coagulação sanguínea. A equipe médica administrou por via intravenosa ampolas de soro antibotrópico específico.</p><p>A escolha clínica pelo soro, em vez de uma vacina, justifica-se porque o soro fornece diretamente</p>',
        alternativas: {
          A: 'antígenos atenuados da peçonha para estimular a formação rápida de células de memória.',
          B: 'antibióticos de amplo espectro capazes de destruir as enzimas do veneno no sangue.',
          C: 'linfócitos T citotóxicos que fagocitam a toxina antes que ela atinja os rins.',
          D: 'anticorpos prontos capazes de neutralizar imediatamente as toxinas circulantes.',
          E: 'ácidos nucleicos virais que bloqueiam a síntese proteica no local da picada.'
        },
        correta: 'D'
      },
      passos: [
        'Avalie a urgência da situação: a peçonha já está circulando e causando dano agudo; o corpo não tem semanas para montar uma resposta primária.',
        'Vacina (A) traria antígeno e demoraria dias para gerar anticorpos — ineficaz numa picada já ocorrida.',
        'O <b>soro antiofídico</b> contém <b>anticorpos específicos prontos</b> (imunidade passiva artificial) que se ligam às toxinas da peçonha e as neutralizam de imediato (D).'
      ],
      atalho: 'Acidente já aconteceu (cobra, aranha, escorpião, toxina tetânica) = precisa de neutralização imediata = soro com anticorpos prontos.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Campanhas da Organização Mundial da Saúde alertam contra dois hábitos comuns: o uso de antibióticos para tratar gripes e resfriados e a interrupção precoce do tratamento com antibióticos assim que desaparecem os sintomas de uma infecção bacteriana.</p><p>Do ponto de vista biológico, esses dois hábitos são inadequados porque, respectivamente, os antibióticos</p>',
        alternativas: {
          A: 'estimulam a multiplicação dos vírus da gripe e induzem mutações benéficas nas bactérias.',
          B: 'não atuam sobre estruturas virais e favorecem a seleção de cepas bacterianas resistentes.',
          C: 'destroem exclusivamente células humanas saudáveis e reduzem a imunidade inata.',
          D: 'bloqueiam a transcriptase reversa dos vírus e eliminam todas as bactérias resistentes.',
          E: 'impedem a formação de anticorpos vacinais e aumentam a síntese de quitina bacteriana.'
        },
        correta: 'B'
      },
      passos: [
        'Parte 1 (gripe/resfriado): são doenças <b>virais</b>. Vírus são acelulares e não possuem parede de peptideoglicano nem ribossomos próprios — logo antibióticos não atuam sobre eles.',
        'Parte 2 (interrupção precoce): as bactérias mais sensíveis morrem nos primeiros dias; parar cedo deixa vivas as bactérias que <b>já apresentavam resistência</b>, permitindo que se multipliquem (seleção natural).',
        'Cuidado com a pegadinha lamarckista em A: o antibiótico <b>seleciona</b> mutantes pré-existentes, ele NÃO "induz mutações benéficas".'
      ],
      atalho: 'Viu "induz mutação" ou "bactéria se acostuma ao remédio" na alternativa? Elimine na hora: evolução por antibiótico é sempre seleção de resistência prévia.'
    }
  ],

  pegadinhas: [
    ['Dizer que o antibiótico "causa" ou "induz" a resistência nas bactérias', 'A resistência nasce de mutações aleatórias pré-existentes ou troca de plasmídeos. O antibiótico atua apenas como agente seletivo, eliminando as sensíveis e deixando as resistentes predominarem.'],
    ['Confundir imunidade passiva natural com ativa natural', 'Pegar a doença e se curar gera anticorpos próprios e memória (ativa natural). Receber anticorpos da mãe pela placenta ou pelo leite materno é defesa pronta sem memória (passiva natural).'],
    ['Achar que toda doença transmitida por mosquito é causada por vírus', 'Dengue, Zika, Chikungunya e Febre Amarela são viroses (<i>Aedes</i>). Porém, Malária (<i>Anopheles</i>) e Leishmaniose (mosquito-palha) são causadas por <b>protozoários</b>!'],
    ['Supor que o soro imuniza para o resto da vida', 'Como o soro entrega anticorpos prontos e não estimula os linfócitos do paciente a criar células de memória, os anticorpos são degradados após algumas semanas e a proteção desaparece.']
  ],
  checagem: [
    'O agente causador é vírus, bactéria, protozoário ou fungo?',
    'A medida proposta bloqueia a via de transmissão correta desse patógeno?',
    'O organismo está fabricando os próprios anticorpos (ativa) ou recebendo anticorpos prontos (passiva)?',
    'Na curva de anticorpos, a resposta rápida e intensa após a 2ª exposição deve-se às células de memória?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>A Organização Mundial da Saúde recomenda o aleitamento materno exclusivo nos primeiros seis meses de vida. Além de fornecer nutrientes balanceados e hidratação adequada, o colostro e o leite materno transferem grandes quantidades de imunoglobulinas (especialmente IgA) produzidas pela mãe, protegendo o lactente contra diversas infecções gastrointestinais e respiratórias.</p><p>A proteção imunológica conferida ao recém-nascido por meio do aleitamento materno é classificada como imunidade</p>',
      alternativas: {
        A: 'ativa natural, pois estimula o bebê a produzir células de memória permanentes contra vírus.',
        B: 'ativa artificial, por funcionar pelo mesmo mecanismo fisiológico das vacinas orais.',
        C: 'passiva natural, pois fornece anticorpos prontos produzidos pelo organismo materno.',
        D: 'passiva artificial, uma vez que envolve a administração de soro hiperimune purificado.',
        E: 'inata permanente, pois depende exclusivamente do aumento da acidez gástrica infantil.'
      },
      correta: 'C',
      comentario: 'O recém-nascido recebe anticorpos (imunoglobulinas) já prontos, fabricados pelo sistema imune da mãe, sem que seu próprio organismo precise ser exposto ao antígeno naquele momento — logo, é imunidade <b>passiva</b>. Como ocorre por uma via biológica fisiológica (leite materno, assim como a passagem de IgG pela placenta), trata-se de imunidade <b>passiva natural</b>. Vacina seria ativa artificial (B) e soro seria passiva artificial (D).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Após semanas de chuvas intensas e alagamentos em um município brasileiro, a secretaria de saúde registrou crescimento simultâneo nos casos de duas doenças: dengue e leptospirose. Para conter o surto de forma eficiente, os agentes sanitários precisam adotar ações compatíveis com a biologia de cada patógeno.</p><p>O conjunto de medidas profiláticas adequadas para combater, respectivamente, a dengue e a leptospirose consiste em</p>',
      alternativas: {
        A: 'eliminar recipientes com água parada e evitar contato com água de enchentes contaminada por urina de roedores.',
        B: 'prescrever antibióticos preventivos à população e aplicar inseticida em lagos profundos.',
        C: 'ferver toda a água potável contra o mosquito vetor e vacinar cães contra protozoários.',
        D: 'instalar telas contra o barbeiro nas residências e distribuir soro antiofídico nos postos de saúde.',
        E: 'evitar o consumo de carnes malpassadas e interromper a drenagem de áreas alagadas.'
      },
      correta: 'A',
      comentario: 'A dengue é uma virose transmitida pela picada da fêmea do mosquito <i>Aedes aegypti</i>, que deposita ovos em recipientes com água parada — combatê-la exige eliminar criadouros. A leptospirose é uma doença bacteriana (<i>Leptospira</i>) eliminada na urina de ratos e transmitida pelo contato da pele/mucosas com água ou lama de enchentes — combatê-la exige saneamento, controle de roedores e proteção contra águas de alagamento. Antibiótico (B) não previne dengue (vírus); barbeiro (D) transmite doença de Chagas.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para avaliar a eficácia de um esquema vacinal de duas doses contra determinado vírus respiratório, pesquisadores dosaram a concentração de anticorpos específicos no soro sanguíneo de voluntários ao longo de 56 dias. A 1ª dose foi aplicada no Dia 0 e a 2ª dose (reforço) foi aplicada no Dia 28, gerando o perfil imunológico abaixo.</p><p>A resposta significativamente mais rápida e intensa observada após o Dia 28, em comparação à resposta desencadeada após o Dia 0, explica-se diretamente pela</p>',
      grafico: {
        tipo: 'line',
        suave: true,
        titulo: 'Concentração de anticorpos específicos após 1ª e 2ª doses da vacina',
        xLabel: 'Tempo após a vacinação',
        yLabel: 'Anticorpos específicos (U/mL)',
        x: ['Dia 0 (1ª dose)', 'Dia 7', 'Dia 14', 'Dia 21', 'Dia 28 (2ª dose)', 'Dia 32', 'Dia 35', 'Dia 42', 'Dia 56'],
        y: [0, 10, 45, 30, 20, 160, 280, 240, 190]
      },
      alternativas: {
        A: 'destruição definitiva de todos os linfócitos B durante a primeira semana de vacinação.',
        B: 'injeção direta de anticorpos prontos na segunda dose, dispensando a resposta do paciente.',
        C: 'substituição da imunidade adaptativa por fagocitose inespecífica exclusiva de neutrófilos.',
        D: 'bloqueio total da produção de anticorpos após o Dia 35 por tolerância ao antígeno.',
        E: 'ativação rápida de células de memória formadas na resposta primária ao mesmo antígeno.'
      },
      correta: 'E',
      comentario: 'Observe o gráfico: após a 1ª dose (Dia 0), os anticorpos sobem lentamente e atingem pico modesto (45 U/mL no Dia 14) — resposta primária. Após a 2ª dose (Dia 28), o salto é muito mais rápido (160 U/mL em apenas 4 dias) e mais de seis vezes mais intenso (pico de 280 U/mL no Dia 35), mantendo-se elevado até o Dia 56 — resposta secundária. Isso ocorre porque a primeira dose gerou <b>linfócitos de memória</b> específicos que reconhecem imediatamente o antígeno no reforço e se diferenciam rapidamente em plasmócitos secretores de anticorpos.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O vírus da imunodeficiência humana (HIV) é um retrovírus envelopado que infecta preferencialmente linfócitos T CD4+, células centrais na coordenação da resposta imune adaptativa. Uma das classes mais importantes de medicamentos utilizados na terapia antirretroviral (como a zidovudina e o tenofovir) atua inibindo especificamente a enzima viral transcriptase reversa.</p><p>O bloqueio farmacológico dessa enzima impede a replicação do HIV porque interrompe a</p>',
      alternativas: {
        A: 'síntese da parede celular de peptideoglicano que protege o vírus no sangue.',
        B: 'formação de DNA viral a partir do RNA do vírus, impedindo sua integração ao genoma hospedeiro.',
        C: 'fagocitose de bactérias oportunistas realizada pelos linfócitos T CD4+.',
        D: 'produção de ATP nas mitocôndrias próprias localizadas no interior do capsídeo viral.',
        E: 'conversão direta de proteínas da membrana humana em anticorpos contra o HIV.'
      },
      correta: 'B',
      comentario: 'Nos retrovírus (como o HIV), o material genético é RNA e o ciclo depende da enzima <b>transcriptase reversa</b> para catalisar a transcrição reversa: sintetizar uma molécula de DNA complementar a partir do molde de RNA viral. Sem esse DNA viral, o patógeno não consegue se integrar ao genoma do linfócito T CD4+ para comandar a produção de novas partículas virais. Vírus não têm parede de peptideoglicano (A — isso é de bactérias) nem mitocôndrias próprias (D).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Vacinas de RNA mensageiro (mRNA), amplamente empregadas no controle de epidemias virais recentes, encapsulam uma sequência sintética de mRNA viral dentro de nanopartículas lipídicas. Ao entrar em células humanas no local da aplicação, esse mRNA não penetra no núcleo celular, sendo rapidamente degradado após cumprir sua função biológica.</p><p>O mecanismo pelo qual essa tecnologia promove imunização contra o vírus consiste em utilizar os ribossomos da própria célula humana para</p>',
      alternativas: {
        A: 'inserir permanentemente o gene viral no DNA nuclear, bloqueando futuras infecções.',
        B: 'traduzir diretamente anticorpos prontos a partir do mRNA viral, gerando imunidade passiva.',
        C: 'montar partículas virais completas e infecciosas que destroem os linfócitos T auxiliares.',
        D: 'traduzir uma proteína antigênica do vírus que estimula a produção de anticorpos e células de memória.',
        E: 'degradar o RNA mensageiro humano e impedir a síntese proteica durante a exposição ao patógeno.'
      },
      correta: 'D',
      comentario: 'Na vacina de mRNA, o RNA mensageiro carrega apenas a receita de uma proteína específica e inofensiva da superfície do vírus (o antígeno, como a proteína Spike). No citoplasma, os ribossomos da célula hospedeira fazem a <b>tradução</b> desse mRNA, produzindo a proteína antigênica, que é então apresentada ao sistema imune. O organismo monta uma <b>resposta imune ativa</b>, gerando anticorpos específicos e células de memória. O mRNA não entra no núcleo nem altera o DNA (refuta A), não codifica anticorpos prontos (refuta B) e não forma vírus completo (refuta C).'
    }
  ]
};
