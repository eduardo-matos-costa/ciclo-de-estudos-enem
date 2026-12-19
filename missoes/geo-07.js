/* Missão · Geografia 07 · Cartografia, escalas, projeções e fusos horários
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-07'] = {
  id: 'geo-07',
  materia: 'geo',
  titulo: 'Cartografia, escalas, projeções e fusos horários',
  gancho: 'Todo mapa mente um pouco ao achatar a Terra: domine escalas, projeções, curvas de nível e fusos horários para ler o espaço sem cair em pegadinhas.',
  minutos: 40,

  abertura: {
    incidencia: '4,7% das questões de Geografia (Nota 5/10 · Núcleo): aparece com mapas, gráficos topográficos, escalas e fusos',
    porque: 'Cartografia é uma das ferramentas mais interdisciplinares da prova — conversa diretamente com Matemática (razão e escala) e Geopolítica (projeções como visão de mundo). O ENEM cobra se você sabe escolher a escala certa para cada objetivo, reconhecer o que cada projeção preserva ou distorce, interpretar declividade em curvas de nível, entender sensoriamento remoto/SIG e calcular horários pelo mundo e no Brasil.',
    estudar: [
      'Coordenadas geográficas: latitude (paralelos, clima) e longitude (meridianos, fusos horários)',
      'Escala numérica e gráfica (E = d/D): conversão cm → km e diferença entre escala grande e escala pequena',
      'Projeções cartográficas: Mercator vs. Peters vs. Azimutal — o que cada uma preserva e distorce',
      'Curvas de nível (hipsometria), perfil topográfico, sensoriamento remoto, GPS e SIG',
      'Fusos horários: regra dos 15°/hora (Leste +, Oeste −), viagens aéreas e os 4 fusos do Brasil'
    ],
    formulas: [
      ['E = d / D', 'escala = distância no mapa (d) ÷ distância real (D); para cm → km, corte 5 zeros'],
      ['Escala grande × pequena', 'menor denominador = maior escala = mais detalhes e menor área (ex.: 1:10.000)'],
      ['Mercator × Peters', 'Mercator = conforme (preserva formas, exagera polos); Peters = equivalente (preserva áreas)'],
      ['Curvas de nível', 'curvas muito próximas = relevo íngreme; curvas afastadas = relevo suave/plano'],
      ['Fusos: 360° ÷ 24 h = 15°/h', 'Leste (+) adianta o relógio; Oeste (−) atrasa; Brasil tem UTC−2, UTC−3, UTC−4 e UTC−5']
    ],
    napratica: 'Na hora de converter a escala numérica de centímetros para quilômetros, basta cortar 5 zeros do denominador: 1 : 2.000.000 significa 1 cm no mapa = 20 km reais.'
  },

  teoria: [
    {
      titulo: 'Coordenadas geográficas e escalas cartográficas',
      html: '<p>Para localizar qualquer ponto na superfície terrestre com precisão, a cartografia usa a rede de <b>coordenadas geográficas</b>:</p>' +
        '<ul><li><b>Latitude (0° a 90° N ou S):</b> distância em graus a partir da <b>Linha do Equador</b>, medida sobre os <b>paralelos</b>. Define as grandes zonas térmicas (tropical, temperada e polar) e influencia fortemente o clima.</li><li><b>Longitude (0° a 180° L/E ou O/W):</b> distância em graus a partir do <b>Meridiano de Greenwich</b>, medida sobre os <b>meridianos</b>. É a base para o cálculo dos <b>fusos horários</b>.</li></ul>' +
        '<p>Já a <b>escala</b> indica quantas vezes a realidade foi reduzida para caber no papel: <b>E = d / D</b> (onde <b>d</b> é a medida no mapa e <b>D</b> é a distância real, sempre na mesma unidade). Como <b>1 km = 100.000 cm</b>, cortar cinco zeros do denominador transforma direto centímetros em quilômetros.</p>' +
        '<table class="tab"><tr><th>Tipo de escala</th><th>Exemplo</th><th>Área representada</th><th>Nível de detalhes</th></tr>' +
        '<tr><td><b>Escala grande</b> (denominador pequeno)</td><td>1 : 5.000 · 1 : 25.000</td><td>Pequena (bairro, planta urbana)</td><td><b>Alto detalhamento</b> (ruas, lotes, edificações)</td></tr>' +
        '<tr><td><b>Escala pequena</b> (denominador grande)</td><td>1 : 10.000.000 · 1 : 50.000.000</td><td>Grande (país, continente, mapa-múndi)</td><td><b>Baixo detalhamento</b> (visão geral)</td></tr></table>' +
        '<div class="exemplo"><b>Escala numérica × Escala gráfica:</b> a numérica aparece como razão (1 : 500.000); a gráfica é uma régua graduada desenhada no mapa. Se o mapa for ampliado ou reduzido em uma cópia ou tela de celular, a <b>escala gráfica continua válida</b> porque cresce ou encolhe junto com o desenho, enquanto a numérica perde a correspondência.</div>',
      guarde: 'Não caia no reflexo do número grande: 1 : 10.000 é uma escala MAIOR (e muito mais detalhada) do que 1 : 1.000.000, pois a fração 1/10.000 é cem vezes maior que 1/1.000.000.'
    },
    {
      titulo: 'Projeções cartográficas: técnica e visão geopolítica',
      html: '<p>A Terra tem forma aproximada de um geoide (quase esférica). Transferir uma superfície curva para um plano gera inevitavelmente <b>distorções</b> em pelo menos uma propriedade: forma, área ou distância. Por isso, a escolha da projeção depende do objetivo do mapa — e também carrega escolhas geopolíticas:</p>' +
        '<table class="tab"><tr><th>Projeção</th><th>Superfície / Propriedade</th><th>O que preserva</th><th>O que distorce / Uso clássico</th></tr>' +
        '<tr><td><b>Mercator</b> (1569)</td><td>Cilíndrica · <b>Conforme</b></td><td>Ângulos e <b>formas</b> dos continentes</td><td>Exagera muito as áreas de altas latitudes (Groenlândia parece quase do tamanho da África). Excelente para navegação marítima; criticada pela visão <b>eurocêntrica</b>.</td></tr>' +
        '<tr><td><b>Gall-Peters</b> (1973)</td><td>Cilíndrica · <b>Equivalente</b></td><td>Proporção real das <b>áreas</b></td><td>Alonga verticalmente os continentes tropicais, distorcendo formas. Valoriza o tamanho real da África e da América do Sul (leitura geopolítica voltada ao Sul global).</td></tr>' +
        '<tr><td><b>Azimutal (Plana)</b></td><td>Plana tangente a um ponto · <b>Equidistante</b> a partir do centro</td><td>Distâncias e direções a partir do ponto central</td><td>Distorce fortemente as bordas opostas. Muito usada para polos, rotas aéreas/mísseis e mapas geopolíticos (como o emblema da ONU, centrado no Polo Norte).</td></tr></table>' +
        '<p>Existe ainda a projeção de <b>Robinson</b> (pseudocilíndrica <b>afilática</b>): não preserva perfeitamente nem área nem forma, mas equilibra ambas as distorções para oferecer um mapa-múndi visualmente mais harmonioso em atlas escolares.</p>',
      guarde: 'Mercator = Conforme (formas intactas, polos inflados); Peters = Equivalente (áreas reais, continentes esticados); Azimutal = centrada num ponto estratégico ou polo.'
    },
    {
      titulo: 'Curvas de nível, geotecnologias e fusos horários',
      html: '<p>Para representar o relevo (terceira dimensão) em um mapa plano, usam-se <b>curvas de nível (isoípsas)</b> — linhas que conectam pontos de mesma altitude em intervalos regulares (equidistância). A regra de leitura é direta:</p>' +
        '<ul><li><b>Curvas de nível muito próximas:</b> grande variação de altitude em curta distância horizontal = <b>relevo íngreme / escarpado</b> (alta declividade).</li><li><b>Curvas de nível afastadas:</b> pequena variação de altitude em longa distância horizontal = <b>relevo suave / plano</b> (baixa declividade).</li></ul>' +
        '<p>Na cartografia digital moderna, três <b>geotecnologias</b> se complementam:</p>' +
        '<ul><li><b>Sensoriamento remoto:</b> obtenção de imagens e dados da superfície terrestre à distância por satélites, aviões ou drones (captando radiação eletromagnética refletida/emitida), essencial para monitorar desmatamento, queimadas, safras e expansão urbana.</li><li><b>GPS / GNSS:</b> sistema de posicionamento por satélites que determina com precisão latitude, longitude e altitude de um receptor na Terra.</li><li><b>SIG (Sistema de Informações Geográficas):</b> ambiente computacional que armazena, cruza e analisa múltiplas camadas de dados espaciais georreferenciados (relevo + hidrografia + uso do solo + renda) para planejamento territorial.</li></ul>' +
        '<p>Por fim, os <b>fusos horários</b> resultam da rotação da Terra de oeste para leste (360° ÷ 24 h = <b>15° de longitude por hora</b>). A partir de Greenwich (0° / UTC 0): deslocar-se para <b>Leste (+)</b> adianta o relógio; para <b>Oeste (−)</b> atrasa. O Brasil, inteiro a oeste de Greenwich, adota oficialmente <b>4 fusos horários</b>:</p>' +
        '<table class="tab"><tr><th>Fuso oficial</th><th>Meridiano base</th><th>Abrangência no Brasil</th></tr>' +
        '<tr><td><b>UTC−2</b></td><td>30° W</td><td>Ilhas oceânicas (Fernando de Noronha, Atol das Rocas, Trindade e Martim Vaz)</td></tr>' +
        '<tr><td><b>UTC−3</b> (Brasília)</td><td>45° W</td><td>Nordeste, Sudeste, Sul, DF, GO, TO, PA e AP</td></tr>' +
        '<tr><td><b>UTC−4</b></td><td>60° W</td><td>MT, MS, RO, RR e maior parte do AM</td></tr>' +
        '<tr><td><b>UTC−5</b></td><td>75° W</td><td>Acre e extremo oeste do Amazonas</td></tr></table>',
      guarde: 'Em viagens aéreas entre fusos, nunca esqueça os dois passos: ajuste a diferença de fuso (Leste soma, Oeste subtrai) E some o tempo de duração do voo.'
    }
  ],

  dica: {
    itens: [
      ['Regra dos 5 zeros na escala', 'Como 1 km = 100.000 cm, para descobrir quantos quilômetros cabem em 1 cm do mapa basta cortar 5 zeros do denominador. Ex.: 1 : 4.000.000 → 1 cm = 40 km.'],
      ['Fuso em hemisférios iguais vs. opostos', 'Mesmo hemisfério (ambos W ou ambos E): <b>subtraia</b> as longitudes e divida por 15°. Hemisférios opostos (um W e um E): <b>some</b> as longitudes e divida por 15°. Depois aplique o sinal (destino a leste +, destino a oeste −).'],
      ['Macete de Mercator e Peters', '<b>M</b>ercator mantém a <b>M</b>odelagem (forma) e infla os polos; <b>P</b>eters preserva a <b>P</b>roporção das áreas (equivalente).'],
      ['Curvas de nível e risco ambiental', 'Onde as curvas de nível estão coladas, o terreno é muito inclinado: maior velocidade de escoamento da água, maior risco de erosão e deslizamentos, e menor aptidão para mecanização agrícola pesada.']
    ],
    mnemonico: 'Leste Soma (+), Oeste Subtrai (−) · Corta 5 zeros: cm vira km.',
    mnemonicoNota: 'Duas regras mecânicas que eliminam 90% dos erros de conta em Cartografia no ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em um mapa rodoviário confeccionado na escala numérica de <b>1 : 2.500.000</b>, a distância em linha reta medida com uma régua entre dois municípios vizinhos corresponde exatamente a <b>6 cm</b>.</p><p>A distância real aproximada em linha reta entre esses dois municípios é de</p>',
        alternativas: {
          A: '15 km.',
          B: '25 km.',
          C: '150 km.',
          D: '1 500 km.',
          E: '15 000 km.'
        },
        correta: 'C'
      },
      passos: [
        'A escala 1 : 2.500.000 significa que cada 1 cm no mapa equivale a 2.500.000 cm na realidade.',
        'Converta 2.500.000 cm para quilômetros cortando 5 zeros (1 km = 100.000 cm): 2.500.000 ÷ 100.000 = <b>25 km por centímetro</b>.',
        'Multiplique pela distância medida no mapa (6 cm): D = 6 × 25 km = <b>150 km</b>.'
      ],
      atalho: 'Cortou 5 zeros de 2.500.000 → 25 km. Depois 6 × 25 = 150 km. As alternativas A, D e E são feitas exatamente para quem erra a contagem de zeros.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma pesquisadora embarca no aeroporto de Guarulhos, em São Paulo (fuso horário <b>UTC−3</b>), às <b>22h00 de sexta-feira</b>, em um voo direto com destino a Lisboa, em Portugal (fuso horário <b>UTC+0</b>, em horário padrão), cuja duração total é de <b>9 horas e 30 minutos</b>.</p><p>Considerando apenas os fusos horários informados, o dia e o horário local em que o avião pousará em Lisboa serão</p>',
        alternativas: {
          A: 'sexta-feira, às 19h00.',
          B: 'sábado, às 04h30.',
          C: 'sábado, às 07h30.',
          D: 'sábado, às 10h30.',
          E: 'domingo, às 01h30.'
        },
        correta: 'D'
      },
      passos: [
        'Ache a diferença de fuso entre São Paulo (UTC−3) e Lisboa (UTC+0): Lisboa está <b>3 horas a leste</b> (+3 h).',
        'No momento da decolagem (sexta, 22h00 em SP), já eram 22h00 + 3h = <b>01h00 de sábado</b> em Lisboa.',
        'Agora some a duração do voo (9h30): 01h00 + 9h30 = <b>sábado, às 10h30</b>.'
      ],
      atalho: 'Você pode somar o voo primeiro (22h + 9h30 = sábado 07h30 no relógio de SP) e depois somar +3h do fuso de Lisboa → sábado, 10h30. Quem esquece o fuso marca C; quem subtrai 3h marca B.'
    }
  ],

  pegadinhas: [
    ['Achar que 1 : 1.000.000 é escala maior que 1 : 50.000', 'Escala é uma fração (1/N). Quanto MAIOR o denominador, mais a realidade foi reduzida — portanto MENOR é a escala e menos detalhes o mapa mostra.'],
    ['Dizer que existe uma projeção cartográfica "100% fiel e sem distorções"', 'É matematicamente impossível planificar uma superfície esférica sem distorcer forma, área ou distância. Toda projeção escolhe o que preservar conforme sua finalidade.'],
    ['Esquecer de somar o tempo de voo nos problemas de fusos horários', 'O enunciado geralmente pergunta a hora de <b>chegada</b>, e não a hora simultânea no destino. Sempre verifique se há duração de deslocamento envolvida.'],
    ['Confundir curvas de nível próximas com terreno plano', 'É o contrário: curvas próximas indicam que a altitude muda rapidamente em pouca distância horizontal — ou seja, encosta íngreme. Terreno plano tem curvas bem espaçadas.']
  ],

  checagem: [
    'Para mapear ruas de um bairro com máximo detalhe, devo escolher o menor ou o maior denominador de escala?',
    'Qual a diferença entre a projeção conforme de Mercator e a projeção equivalente de Peters?',
    'Em um mapa de curvas de nível, como identificar a encosta mais íngreme?',
    'Na regra dos fusos horários, quando somo e quando subtraio as longitudes de duas cidades?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em 1973, o historiador alemão Arno Peters divulgou um mapa-múndi construído em projeção cilíndrica equivalente, criticando o uso exclusivo da tradicional projeção cilíndrica conforme de Mercator (1569) nas escolas e nos meios de comunicação.</p><p>A principal diferença técnica e geopolítica entre essas duas projeções reside no fato de que a projeção de Peters</p>',
      alternativas: {
        A: 'elimina totalmente qualquer distorção de formas e ângulos em toda a superfície terrestre.',
        B: 'preserva a proporção real das áreas dos continentes, destacando a dimensão territorial da África e da América do Sul em contraposição ao exagero das altas latitudes em Mercator.',
        C: 'centraliza o mapa sobre o Polo Norte para calcular trajetórias aéreas intercontinentais em linha reta.',
        D: 'amplia artificialmente o tamanho da Europa e da Groenlândia para facilitar a navegação marítima.',
        E: 'substitui os paralelos e meridianos por curvas de nível para destacar apenas o relevo submarino.'
      },
      correta: 'B',
      comentario: 'Peters é uma projeção cilíndrica equivalente: conserva a proporção real das áreas (evidenciando que África e América do Sul são muito maiores que a Europa), embora alongue as formas verticais. Mercator, ao contrário, é conforme (preserva formas e ângulos, mas infla áreas de altas latitudes como a Groenlândia e a Europa).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Uma equipe de planejamento urbano precisa escolher, entre cinco bases cartográficas disponíveis no acervo municipal, aquela que permitirá visualizar com o <b>maior nível de detalhamento</b> o traçado de ruas, calçadas, lotes e praças de um bairro que passará por obras de drenagem.</p><table class="q-tab"><tr><th>Base cartográfica</th><th>Escala numérica</th></tr><tr><td>Mapa I</td><td>1 : 10.000</td></tr><tr><td>Mapa II</td><td>1 : 50.000</td></tr><tr><td>Mapa III</td><td>1 : 250.000</td></tr><tr><td>Mapa IV</td><td>1 : 1.000.000</td></tr><tr><td>Mapa V</td><td>1 : 25.000.000</td></tr></table><p>Para atender ao objetivo técnico da equipe, a base cartográfica mais adequada é o</p>',
      alternativas: {
        A: 'Mapa I, pois possui a maior escala e, consequentemente, menor redução da realidade e maior riqueza de detalhes.',
        B: 'Mapa II, pois equilibra a representação simultânea de todo o continente sul-americano e dos lotes urbanos.',
        C: 'Mapa III, pois quanto maior o denominador, maior o detalhamento de elementos pontuais.',
        D: 'Mapa IV, pois escalas na casa dos milhões são indispensáveis para plantas de engenharia de bairros.',
        E: 'Mapa V, pois apresenta o maior número no denominador, garantindo a maior escala cartográfica da tabela.'
      },
      correta: 'A',
      comentario: 'Escala é uma razão 1/N: quanto menor o denominador, maior a escala e maior o detalhamento. No Mapa I (1 : 10.000), cada 1 cm representa apenas 100 metros — ideal para visualizar ruas e lotes de um bairro. A alternativa E cai na pegadinha clássica de confundir "denominador grande" com "escala grande".'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O gráfico a seguir apresenta o perfil topográfico de uma trilha de 6 km em uma área serrana, indicando a altitude (em metros) a cada quilômetro de distância horizontal percorrida.</p><p>Ao representar esse mesmo percurso em uma carta topográfica com curvas de nível equidistantes de 50 m, o trecho em que as curvas de nível aparecerão <b>mais próximas entre si</b> (indicando a maior declividade do relevo) corresponde ao intervalo entre</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Perfil topográfico de uma trilha serrana',
        xLabel: 'Distância horizontal (km)',
        yLabel: 'Altitude (m)',
        x: ['0 km', '1 km', '2 km', '3 km', '4 km', '5 km', '6 km'],
        y: [200, 250, 300, 700, 750, 780, 800]
      },
      alternativas: {
        A: '0 km e 1 km.',
        B: '1 km e 2 km.',
        C: '2 km e 3 km.',
        D: '4 km e 5 km.',
        E: '5 km e 6 km.'
      },
      correta: 'C',
      comentario: 'Curvas de nível mais próximas indicam maior declividade (maior desnível vertical em uma mesma distância horizontal). Entre 2 km e 3 km, a altitude salta de 300 m para 700 m — um desnível de 400 m em apenas 1 km (oito intervalos de 50 m concentrados nesse trecho), muito superior aos demais intervalos (20 m a 50 m por km).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para combater o desmatamento ilegal na Amazônia, órgãos públicos brasileiros combinam imagens ópticas e de radar captadas diariamente por satélites em órbita com bancos de dados georreferenciados que cruzam alertas de derrubada de floresta, limites de terras indígenas, unidades de conservação e focos de calor, orientando a fiscalização em campo.</p><p>O monitoramento descrito baseia-se na integração das seguintes geotecnologias:</p>',
      alternativas: {
        A: 'projeção de Mercator e bússola magnética manual, dispensando dados orbitais.',
        B: 'escalas gráficas analógicas e levantamento topográfico exclusivamente por trena.',
        C: 'fusos horários teóricos e cartas náuticas históricas do século XVI.',
        D: 'análise meteorológica local e mapas físicos impressos sem atualização temporal.',
        E: 'sensoriamento remoto (captação de imagens por satélites) e Sistema de Informações Geográficas (SIG), para cruzamento de camadas espaciais.'
      },
      correta: 'E',
      comentario: 'A captação de imagens à distância por satélites (sensores ópticos e de radar) corresponde ao <b>sensoriamento remoto</b>; o cruzamento computacional de várias camadas espaciais georreferenciadas (alertas, terras indígenas, unidades de conservação) define o <b>SIG</b>.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>A abertura ao vivo de uma conferência internacional sobre mudanças climáticas ocorre às <b>15h00</b> na cidade-sede, situada sobre o meridiano central de <b>45° Oeste</b> (horário oficial de Brasília). No mesmo instante, delegações acompanham a transmissão em duas outras localidades: a <b>Cidade X</b>, localizada sobre o meridiano <b>75° Oeste</b>, e a <b>Cidade Y</b>, localizada sobre o meridiano <b>30° Leste</b>.</p><p>Adotando os fusos horários teóricos de 15° e desconsiderando horário de verão, os horários locais na Cidade X e na Cidade Y no momento da abertura serão, respectivamente,</p>',
      alternativas: {
        A: '17h00 e 10h00.',
        B: '13h00 e 16h00.',
        C: '12h00 e 21h00.',
        D: '13h00 e 20h00.',
        E: '10h00 e 18h00.'
      },
      correta: 'D',
      comentario: 'A cidade-sede em 45° W está em UTC−3 (15h00). Para a Cidade X (75° W, mesmo hemisfério): subtraímos as longitudes → 75° − 45° = 30° ÷ 15° = 2 h mais a oeste → 15h00 − 2 h = <b>13h00</b>. Para a Cidade Y (30° E, hemisférios opostos): somamos as longitudes → 45° + 30° = 75° ÷ 15° = 5 h mais a leste → 15h00 + 5 h = <b>20h00</b>. A alternativa B erra ao subtrair 45° − 30° em hemisférios opostos.'
    }
  ]
};
