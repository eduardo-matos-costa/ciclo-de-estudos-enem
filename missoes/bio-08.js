/* Missão · Biologia 08 · Zoologia (artrópodes, vetores) e parasitoses
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-08'] = {
  id: 'bio-08',
  materia: 'bio',
  titulo: 'Zoologia (artrópodes, vetores) e parasitoses',
  gancho: 'No ENEM, zoologia quase nunca pede decoreba de filos: ela aparece quando um artrópode ou verme encontra o ser humano e vira questão de saúde pública.',
  minutos: 35,

  abertura: {
    incidencia: '8,3% das questões de Biologia (Nota 6/10 · Núcleo) — 1 a 2 questões por prova ligando vetores, ciclos parasitários e profilaxia',
    porque: 'A prova conecta biologia básica a problemas reais do Brasil: saneamento, água parada, habitação, alimentos contaminados e controle biológico de vetores. O foco raramente é o nome latino isolado, mas sim identificar a porta de entrada do parasita, o papel do hospedeiro e a medida profilática que quebra o ciclo de forma mais eficiente.',
    estudar: [
      'Artrópodes vetores: por que insetos hematófagos são tão eficientes na transmissão',
      'Os quatro vetores campeões: Aedes, Anopheles, barbeiro e flebotomíneo',
      'Helmintoses clássicas: esquistossomose, ancilostomose e a diferença entre teníase e cisticercose',
      'Protozooses e arboviroses: malária, doença de Chagas (vetorial e oral) e dengue',
      'Profilaxia direcionada: relacionar cada doença à etapa exata do ciclo que deve ser bloqueada'
    ],
    formulas: [
      ['Teníase × Cisticercose', 'carne com cisticerco dá teníase; água/alimento com ovos dá cisticercose'],
      ['Esquistossomose', 'miracídio entra no caramujo Biomphalaria; cercária entra pela pele humana'],
      ['Chagas (barbeiro)', 'transmissão pelas fezes do vetor ou via oral (açaí/caldo de cana), não pela picada'],
      ['Malária (Anopheles)', 'mosquito = hospedeiro definitivo (reprodução sexuada); humano = intermediário'],
      ['Ancilostomose', 'penetração ativa da larva pela pele (pés descalços) → anemia ferropriva']
    ],
    napratica: 'Muitas questões entregam o ciclo ou o quadro epidemiológico e pedem qual intervenção (saneamento, telas, calçados, pasteurização ou remoção de água parada) interrompe a transmissão.'
  },

  teoria: [
    {
      titulo: 'Artrópodes e vetores: por que os insetos dominam a transmissão',
      html: '<p>Os <b>artrópodes</b> formam o filo mais diverso da Terra graças a três vantagens evolutivas: <b>exoesqueleto de quitina</b> (proteção contra perda de água e predadores), <b>apêndices articulados</b> (locomoção eficiente) e <b>crescimento por mudas (ecdises)</b>. Dentro deles, os <b>insetos</b> (3 pares de patas, 1 par de antenas, corpo em cabeça, tórax e abdome, além de asas na maioria) destacam-se como os principais vetores biológicos de doenças humanas.</p>' +
        '<p>Nos mosquitos vetores (<i>Aedes</i>, <i>Anopheles</i>, flebotomíneos), apenas as <b>fêmeas são hematófagas</b>: elas precisam das proteínas do sangue para maturar seus ovos. Já no barbeiro (percevejo hemíptero), machos e fêmeas sugam sangue. Em todos os casos, fatores ambientais como desmatamento, urbanização sem saneamento e aquecimento ampliam a proliferação dos vetores.</p>' +
        '<table class="tab"><tr><th>Vetor (Inseto)</th><th>Doença(s)</th><th>Agente etiológico</th><th>Detalhe que cai na prova</th></tr>' +
        '<tr><td><i>Aedes aegypti</i></td><td>Dengue, zika, chikungunya, febre amarela urbana</td><td>Vírus (arbovírus)</td><td>Hábito diurno; ovos resistem meses à dessecação e eclodem com água parada.</td></tr>' +
        '<tr><td><i>Anopheles</i> (mosquito-prego)</td><td>Malária</td><td>Protozoário (<i>Plasmodium</i>)</td><td>Fêmea inocula esporozoítos pela saliva; é o <b>hospedeiro definitivo</b>.</td></tr>' +
        '<tr><td>Barbeiro (<i>Triatoma</i>)</td><td>Doença de Chagas</td><td>Protozoário (<i>Trypanosoma cruzi</i>)</td><td>Defeca ao sugar sangue; protozoário entra ao coçar o local da picada.</td></tr>' +
        '<tr><td>Flebotomíneo (mosquito-palha)</td><td>Leishmaniose (tegumentar e visceral)</td><td>Protozoário (<i>Leishmania</i>)</td><td>Reproduz-se em matéria orgânica úmida (folhas, lixo, fezes de animais), não em água parada.</td></tr></table>',
      guarde: 'Aedes cria em água parada; flebotomíneo cria em matéria orgânica úmida. Conhecer o criadouro define a profilaxia certa.'
    },
    {
      titulo: 'Helmintoses: esquistossomose, teníase/cisticercose e ancilostomose',
      html: '<p>As verminoses mais cobradas no ENEM pertencem a dois filos: <b>platelmintos</b> (vermes achatados: <i>Schistosoma</i> e <i>Taenia</i>) e <b>nematelmintos</b> (vermes cilíndricos: <i>Ancylostoma</i> e <i>Necator</i>). O segredo é dominar a forma infectante e a porta de entrada.</p>' +
        '<ul><li><b>Esquistossomose (barriga-d’água):</b> causada pelo platelminto <i>Schistosoma mansoni</i>. Sem saneamento, ovos nas fezes humanas chegam à água doce, liberam larvas ciliadas (<b>miracídios</b>) que infectam o caramujo <i>Biomphalaria</i> (hospedeiro intermediário). Do caramujo saem larvas móveis (<b>cercárias</b>) que penetram ativamente pela pele humana em rios e lagoas.</li>' +
        '<li><b>Ancilostomose (amarelão):</b> causada pelos nematelmintos <i>Ancylostoma duodenale</i> ou <i>Necator americanus</i>. Ciclo <b>monoxênico</b> (só um hospedeiro). Ovos nas fezes eclodem no solo úmido e originam larvas que penetram ativamente pela pele (pés descalços), passam pelo sangue e pulmões e chegam ao intestino delgado, onde sugam sangue e causam <b>anemia ferropriva</b>.</li>' +
        '<li><b>Teníase × Cisticercose:</b> ambas envolvem <i>Taenia solium</i> (porco) — a <i>T. saginata</i> (boi) causa teníase, mas raramente cisticercose humana. A diferença está no que a pessoa ingere:</li></ul>' +
        '<div class="exemplo"><b>Regra de ouro da <i>Taenia solium</i>:</b> ingeriu <b>carne crua ou malpassada</b> contendo larvas (<b>cisticercos</b>) → desenvolve <b>teníase</b> (verme adulto no intestino). Ingeriu <b>água ou verduras contaminadas com ovos</b> liberados em fezes humanas → desenvolve <b>cisticercose</b> (larvas encistam em músculos, olhos ou cérebro, podendo causar neurocisticercose).</div>',
      guarde: 'Teníase vem da carne com cisticerco; cisticercose vem dos ovos em água ou alimento mal lavado.'
    },
    {
      titulo: 'Protozooses, dengue e a tabela-mestre de profilaxia',
      html: '<p>Nas <b>protozooses</b> e na <b>dengue</b>, o ENEM cobra tanto o mecanismo fisiológico dos sintomas quanto as estratégias modernas de controle:</p>' +
        '<ul><li><b>Malária:</b> o <i>Plasmodium</i> multiplica-se assexuadamente no fígado e depois dentro das <b>hemácias</b>. O rompimento sincronizado das hemácias libera toxinas e parasitas no sangue, provocando <b>acessos febris periódicos</b> (a cada 48 h na febre terçã; 72 h na quartã) e anemia.</li>' +
        '<li><b>Doença de Chagas:</b> além da via vetorial (fezes do barbeiro em casas de pau a pique), o Brasil registra hoje maioria de casos agudos por <b>transmissão oral</b> (consumo de açaí ou caldo de cana triturados com barbeiros infectados). Na fase crônica, o parasita lesiona fibras musculares cardíacas (cardiomegalia) e plexos nervosos do esôfago/cólon.</li>' +
        '<li><b>Dengue:</b> causada por 4 sorotipos virais (DENV-1 a 4). O controle moderno inclui remoção de criadouros, vacinação e <b>controle biológico</b>, como larvicidas bacterianos (<i>Bacillus thuringiensis</i>) e liberação de mosquitos com a bactéria <i>Wolbachia</i> (que bloqueia a replicação viral no inseto) ou machos geneticamente estéreis.</li></ul>' +
        '<table class="tab"><tr><th>Doença</th><th>Via de entrada no humano</th><th>Profilaxia mais eficaz</th></tr>' +
        '<tr><td>Esquistossomose</td><td>Cercária pela pele (água doce)</td><td>Saneamento básico, tratamento dos doentes e evitar águas contaminadas</td></tr>' +
        '<tr><td>Ancilostomose</td><td>Larva pela pele (solo úmido)</td><td>Saneamento básico e uso de calçados</td></tr>' +
        '<tr><td>Teníase</td><td>Ingestão de cisticerco (carne)</td><td>Cozimento adequado da carne e inspeção sanitária</td></tr>' +
        '<tr><td>Cisticercose</td><td>Ingestão de ovos (água/verduras)</td><td>Saneamento básico, água tratada e higiene de mãos/alimentos</td></tr>' +
        '<tr><td>Malária</td><td>Picada da fêmea de <i>Anopheles</i></td><td>Telas, mosquiteiros com inseticida, repelentes e drenagem de criadouros</td></tr>' +
        '<tr><td>Chagas</td><td>Fezes do barbeiro ou via oral</td><td>Casas de alvenaria, telas, higiene/pasteurização de açaí e caldo de cana</td></tr>' +
        '<tr><td>Dengue</td><td>Picada da fêmea de <i>Aedes</i></td><td>Eliminar água parada, controle biológico e vacinação</td></tr></table>',
      guarde: 'Saneamento básico corta esquistossomose, ancilostomose e cisticercose de uma vez só; contra arboviroses, o alvo é o criadouro do vetor.'
    }
  ],

  dica: {
    itens: [
      ['Definitivo × Intermediário', 'Hospedeiro definitivo é onde o parasita faz reprodução SEXUADA. Na esquistossomose e na teníase, é o humano; na malária, é o mosquito Anopheles!'],
      ['Qual carne evitar na cisticercose?', 'Pegadinha clássica: parar de comer carne de porco evita TENÍASE, mas NÃO impede cisticercose humana se a água ou salada estiver contaminada com ovos de fezes humanas.'],
      ['Febre periódica = Malária', 'Se o enunciado mencionar ciclos regulares de febre alta, calafrios e destruição sincronizada de glóbulos vermelhos, aponte imediatamente para o Plasmodium.'],
      ['Controle biológico do Aedes', 'Machos não picam! Por isso liberar machos estéreis ou mosquitos com Wolbachia reduz casos sem aumentar a transmissão de dengue.']
    ],
    mnemonico: 'Carne dá Tênia; Ovo dá Cisto; Caramujo dá Cercária.',
    mnemonicoNota: 'Três associações diretas que desmontam as maiores armadilhas de helmintoses da prova.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em uma investigação epidemiológica de um município com rede de esgoto precária, médicos identificaram aumento simultâneo de casos de neurocisticercose em moradores — inclusive em pessoas que declararam nunca consumir carne suína. Os pacientes apresentavam crises convulsivas associadas a lesões císticas no encéfalo causadas por larvas de <i>Taenia solium</i>.</p><p>A ocorrência dessa enfermidade em pessoas que não consomem carne de porco explica-se porque a cisticercose humana é adquirida pela</p>',
        alternativas: {
          A: 'penetração ativa de larvas ciliadas pela pele durante o banho em lagoas.',
          B: 'picada de insetos vetores contaminados com formas larvais do platelminto.',
          C: 'ingestão de água ou alimentos contaminados com ovos eliminados em fezes humanas.',
          D: 'ingestão de carne bovina malpassada contendo cisticercos encistados nos músculos.',
          E: 'inalação de esporos resistentes liberados no solo pelo rompimento de proglotes.'
        },
        correta: 'C'
      },
      passos: [
        'Diferencie os dois quadros de <i>Taenia solium</i>: <b>teníase</b> (verme adulto no intestino) ocorre ao comer carne suína crua ou malpassada com cisticercos.',
        'Já a <b>cisticercose</b> acontece quando o ser humano ocupa o papel do porco (hospedeiro intermediário acidental) ao ingerir <b>ovos</b> do parasita presentes em água ou verduras contaminadas por fezes humanas com teníase.',
        'Por isso, até vegetarianos podem desenvolver cisticercose em locais sem saneamento e higiene alimentar — o que confirma a alternativa <b>C</b>.'
      ],
      atalho: 'Viu "cisticercose" + "não come carne de porco"? A resposta sempre aponta para ingestão de OVOS (contaminação fecal-oral).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Nos últimos anos, boletins epidemiológicos da Região Norte do Brasil apontaram uma mudança no perfil de transmissão da doença de Chagas aguda: a maioria dos novos surtos deixou de ocorrer em residências de pau a pique e passou a estar associada ao consumo de suco de açaí e caldo de cana artesanais produzidos sem controle higiênico-sanitário.</p><p>A medida profilática mais diretamente voltada para interromper essa forma de transmissão é</p>',
        alternativas: {
          A: 'eliminar recipientes com água limpa parada nas áreas urbanas.',
          B: 'higienizar rigorosamente e realizar o branqueamento térmico (pasteurização) dos frutos antes do consumo.',
          C: 'aplicar vacinas anuais contra o protozoário em toda a população rural.',
          D: 'evitar andar descalço em solos úmidos próximos a plantações de cana-de-açúcar.',
          E: 'combater caramujos de água doce em igarapés usados para irrigação.'
        },
        correta: 'B'
      },
      passos: [
        'Identifique a via descrita no texto: trata-se da <b>transmissão oral</b> da doença de Chagas, causada pela trituração acidental de barbeiros (ou de suas fezes) com <i>Trypanosoma cruzi</i> junto ao açaí ou à cana.',
        'Como o protozoário sobrevive no suco fresco, a medida direta para inativá-lo é a boa prática de higiene e o <b>branqueamento térmico/pasteurização</b> (o calor mata o parasita).',
        'A alternativa A refere-se ao <i>Aedes</i> (dengue), D à ancilostomose e E à esquistossomose; além disso, não existe vacina contra Chagas (elimina C). Resposta: <b>B</b>.'
      ],
      atalho: 'Chagas no ENEM tem duas portas: casa de pau a pique (fezes do barbeiro) e açaí/caldo de cana (via oral → higiene e tratamento térmico).'
    }
  ],

  pegadinhas: [
    ['Achar que a picada do barbeiro injeta o Trypanosoma cruzi', 'O barbeiro não transmite pela saliva. Ele defeca próximo ao local da picada, e o protozoário presente nas fezes entra na corrente sanguínea quando a pessoa coça a pele ou encosta nas mucosas.'],
    ['Dizer que o humano é hospedeiro definitivo da malária', 'Na malária, a reprodução sexuada do Plasmodium ocorre no intestino da fêmea do Anopheles. Logo, o mosquito é o hospedeiro definitivo e o ser humano é o hospedeiro intermediário.'],
    ['Trocar miracídio por cercária na esquistossomose', 'O miracídio sai do ovo na água e penetra no caramujo. A cercária sai do caramujo e penetra na pele humana. Lembre da ordem alfabética inversa: primeiro Miracídio (no molusco), depois Cercária (na pele).'],
    ['Confundir criadouro de Aedes com o do flebotomíneo', 'O Aedes aegypti deposita ovos em água parada (limpa ou pouco poluída). Já o flebotomíneo (leishmaniose) se reproduz em solo úmido rico em matéria orgânica (folhas em decomposição, lixo, fezes).']
  ],

  checagem: [
    'O parasita é vírus, protozoário ou verme (platelminto/nematelminto)?',
    'Qual é a porta de entrada exata: pele ativa, picada, fezes do vetor ou via oral?',
    'Na questão de teníase/cisticercose, a pessoa ingeriu cisticerco ou ovo?',
    'A medida profilática escolhida quebra de fato o ciclo descrito no enunciado?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em comunidades rurais sem coleta de esgoto, é comum a ocorrência do "amarelão" (ancilostomose), verminose caracterizada por palidez intensa, cansaço e queda nos níveis de hemoglobina. O ciclo do parasita dispensa hospedeiro intermediário e envolve o desenvolvimento de larvas em solos úmidos e sombreados.</p><p>Além do saneamento básico, uma medida individual eficaz para impedir a penetração do parasita no organismo humano é</p>',
      alternativas: {
        A: 'ferver o leite antes do consumo diário.',
        B: 'usar calçados ao caminhar sobre o solo.',
        C: 'dormir sob mosquiteiros impregnados com inseticida.',
        D: 'cozinhar bem carnes bovinas e suínas.',
        E: 'evitar o contato com caramujos em lagoas.'
      },
      correta: 'B',
      comentario: 'Na ancilostomose (Ancylostoma duodenale e Necator americanus), a larva filarioide presente no solo contaminado penetra ativamente pela pele, geralmente pelos pés descalços. Usar calçados bloqueia diretamente essa entrada. Carne malpassada (D) liga-se à teníase e caramujos (E) à esquistossomose.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Durante campanhas de prevenção contra a dengue após períodos de estiagem, agentes de saúde orientam os moradores não apenas a esvaziar baldes, pratos de plantas e pneus, mas também a escovar vigorosamente as paredes internas desses recipientes com água e sabão.</p><p>A recomendação de escovar os recipientes justifica-se biologicamente porque os ovos do mosquito <i>Aedes aegypti</i></p>',
      alternativas: {
        A: 'são depositados exclusivamente em águas poluídas de esgoto a céu aberto.',
        B: 'dependem da picada de machos adultos para completar a fecundação.',
        C: 'originam imediatamente insetos adultos sem passar por fases larvais aquáticas.',
        D: 'ficam aderidos às paredes acima da linha d’água e resistem meses à dessecação.',
        E: 'contêm o protozoário causador da doença desde a fase embrionária.'
      },
      correta: 'D',
      comentario: 'As fêmeas de Aedes aegypti colam os ovos nas paredes úmidas logo acima da superfície da água. Mesmo que o recipiente seque, esses ovos permanecem viáveis por meses (resistência à dessecação) e eclodem assim que voltam a ter contato com a água. Apenas despejar a água não remove os ovos; é preciso escovar. Além disso, dengue é viral (elimina E) e o mosquito tem metamorfose completa (elimina C).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um município cortado por córregos de águas calmas registrou alta incidência de esquistossomose. A prefeitura avaliou cinco propostas para reduzir a transmissão local, resumidas no quadro:</p><table class="q-tab"><tr><th>Proposta</th><th>Ação principal</th></tr><tr><td>I</td><td>Implantar rede de esgoto e tratamento de dejetos humanos</td></tr><tr><td>II</td><td>Distribuir calçados fechados à população rural</td></tr><tr><td>III</td><td>Incentivar a fiscalização de frigoríficos de carne suína</td></tr><tr><td>IV</td><td>Aplicar fumacê noturno contra mosquitos adultos</td></tr><tr><td>V</td><td>Distribuir vacinas orais contra o platelminto</td></tr></table><p>Qual proposta interrompe o ciclo do <i>Schistosoma mansoni</i> impedindo que os ovos cheguem aos caramujos hospedeiros?</p>',
      alternativas: {
        A: 'I',
        B: 'II',
        C: 'III',
        D: 'IV',
        E: 'V'
      },
      correta: 'A',
      comentario: 'Na esquistossomose, os ovos eliminados nas fezes humanas chegam à água doce, liberam miracídios e infectam caramujos Biomphalaria, que depois liberam cercárias. Implantar esgoto tratado (Proposta I) impede que as fezes contaminem a água, cortando o ciclo na origem. II previne ancilostomose, III previne teníase, IV combate mosquitos e não há vacina comercial oral contra esquistossomose (V).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O controle biológico tem sido incorporado ao combate às arboviroses transmitidas pelo <i>Aedes aegypti</i>. Em uma das estratégias aplicadas em cidades brasileiras, pesquisadores liberam no ambiente mosquitos portadores da bactéria intracelular <i>Wolbachia</i>, que é transmitida da fêmea para sua prole e reduz drasticamente a capacidade de replicação dos vírus da dengue, zika e chikungunya no inseto.</p><p>Uma vantagem ecológica e sanitária dessa técnica, em comparação ao uso intensivo de inseticidas químicos, é</p>',
      alternativas: {
        A: 'erradicar imediatamente todos os insetos polinizadores da região tratada.',
        B: 'induzir a imunização ativa direta nos seres humanos picados pelo mosquito.',
        C: 'eliminar a necessidade de saneamento e de remoção de lixo orgânico em áreas rurais.',
        D: 'aumentar a resistência genética do vírus aos antivirais hospitalares.',
        E: 'reduzir a transmissão viral de forma autossustentável sem selecionar linhagens resistentes a venenos.'
      },
      correta: 'E',
      comentario: 'Como a Wolbachia passa de geração em geração pelas fêmeas, a população modificada se estabelece de modo autossustentável, diminuindo a competência vetorial do Aedes sem contaminar o ambiente nem selecionar mosquitos resistentes a inseticidas químicos. Não confere imunidade ativa ao humano (B) nem afeta polinizadores (A).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Um viajante que retornou da Região Amazônica apresentou crises recorrentes de febre alta seguidas de calafrios e sudorese intensa. O médico registrou a temperatura corporal do paciente ao longo de seis dias, antes do início do tratamento, obtendo o perfil mostrado no gráfico. O exame de gota espessa confirmou infecção por <i>Plasmodium vivax</i>.</p><p>Os picos febris periódicos observados nos dias 1, 3 e 5 resultam diretamente do(a)</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Temperatura corporal do paciente ao longo de 6 dias',
        xLabel: 'Tempo (dias)',
        yLabel: 'Temperatura (°C)',
        zero: false,
        x: ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 4', 'Dia 5', 'Dia 6'],
        y: [40.2, 36.8, 40.4, 36.7, 40.3, 36.9]
      },
      alternativas: {
        A: 'reprodução sexuada do protozoário no interior das células hepáticas do paciente.',
        B: 'penetração contínua de esporozoítos pela pele a cada 48 horas.',
        C: 'rompimento sincronizado de hemácias infectadas com liberação de merozoítos e toxinas no plasma.',
        D: 'migração de larvas do parasita pelos alvéolos pulmonares durante a noite.',
        E: 'obstrução dos vasos linfáticos causada por vermes adultos acumulados na circulação.'
      },
      correta: 'C',
      comentario: 'Na malária causada por Plasmodium vivax (febre terçã benigna), os parasitas se multiplicam assexuadamente dentro das hemácias (esquizogonia eritrocitária) e promovem a lise sincronizada dessas células a cada 48 horas (dias 1, 3 e 5), liberando merozoítos e metabólitos tóxicos (hemozoína) que disparam a resposta febril. A reprodução sexuada ocorre no mosquito Anopheles (elimina A); obstrução linfática (E) é característica da filariose (elefantíase).'
    }
  ]
};
