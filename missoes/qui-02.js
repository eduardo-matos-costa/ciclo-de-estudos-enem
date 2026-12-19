/* Missão · Química 02 · Funções inorgânicas
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-02'] = {
  id: 'qui-02',
  materia: 'qui',
  titulo: 'Funções inorgânicas',
  gancho: 'Em contato com a água, a substância solta H⁺, solta OH⁻ ou nenhum dos dois. O resto é consequência.',
  minutos: 35,

  abertura: {
    incidencia: '2 a 3 questões por prova têm função inorgânica como eixo, e o vocabulário circula em mais cinco ou seis',
    porque: 'Os contextos se repetem: solo e agricultura, chuva ácida, alimentos e bebidas, amônia, indústria e saúde bucal. O que quase não aparece é a classificação formal: de 2016 a 2025, palavras como "anfótero" e "grau de ionização" não foram escritas nenhuma vez na prova. O ENEM cobra como a substância se comporta, e não o nome da categoria.',
    estudar: [
      'Arrhenius na prática: ácido libera H⁺, base libera OH⁻',
      'A diferença entre força, concentração e solubilidade',
      'Hidrólise de sais: quem hidrolisa e quem manda no pH',
      'Caráter do óxido pela posição do elemento na tabela',
      'pH como leitura: escala, indicadores e comparação'
    ],
    formulas: [
      ['pH = −log[H⁺]', 'se [H⁺] = 1 × 10⁻ⁿ, então pH = n'],
      ['pH + pOH = 14', 'só vale a 25 °C'],
      ['x = nº de O − nº de H ionizáveis', 'força de oxiácido: 3 muito forte, 2 forte, 1 moderado, 0 fraco'],
      ['ácido + carbonato', 'sal + água + CO₂'],
      ['chuva não poluída', 'pH perto de 5,6']
    ],
    napratica: 'A questão do creme dental não pede conta: pede saber que pH menor significa mais H⁺ e ler uma tabela.'
  },

  teoria: [
    {
      titulo: 'Ácidos e bases, e o que significa ser forte',
      html: '<p><b>Arrhenius</b> é o conceito que o ENEM pressupõe: <b>ácido</b> ioniza em água liberando H⁺; <b>base</b> dissocia liberando OH⁻. Brønsted-Lowry (ácido doa próton, base recebe) aparece só como leitura, e o enunciado costuma explicar a definição.</p>' +
        '<p>Ácidos se classificam pela presença de oxigênio (oxiácidos e hidrácidos) e pelo número de H ionizáveis: monoprótico, diprótico, triprótico. Esse número decide a proporção de qualquer titulação.</p>' +
        '<table class="tab"><tr><th>Como medir a força</th><th>Critério</th></tr>' +
        '<tr><td>Grau de ionização</td><td>forte acima de 50%, moderado de 5% a 50%, fraco abaixo de 5%</td></tr>' +
        '<tr><td>Regra de Pauling (oxiácidos)</td><td>x = O − H ionizáveis: 3 muito forte, 2 forte, 1 moderado, 0 fraco</td></tr>' +
        '<tr><td>Hidrácidos</td><td>fortes: HCl, HBr, HI · moderado: só o HF · o resto é fraco</td></tr></table>' +
        '<div class="exemplo"><b>Força não é concentração.</b> Força é quanto a substância ioniza (propriedade da substância). Concentração é quanto há por litro (propriedade da solução). O vinagre puro de laboratório, ácido acético glacial, é fraco e concentrado ao mesmo tempo.</div>',
      guarde: 'Força é grau de ionização. Concentração é quantidade por volume. As quatro combinações existem.'
    },
    {
      titulo: 'Bases e sais: força, solubilidade e hidrólise',
      html: '<p>Em bases, dois critérios de nome parecido vivem sendo trocados. <b>Solubilidade</b>: quanto se dissolve. <b>Força</b>: quanto do que dissolveu se dissocia.</p>' +
        '<ul><li>NaOH e KOH (grupo 1): fortes e muito solúveis.</li><li><b>Ca(OH)₂</b>, a cal apagada: <b>forte e pouco solúvel</b>.</li><li><b>NH₄OH</b>, na verdade solução de amônia: <b>solúvel e fraca</b>.</li><li>Fe(OH)₃, Al(OH)₃ e demais metais: fracas e praticamente insolúveis.</li></ul>' +
        '<p>Regra rápida: grupos 1 e 2 formam bases fortes (menos berílio e magnésio); grupo 1 e amônio são solúveis, grupo 2 é pouco solúvel, o resto é insolúvel.</p>' +
        '<p>Um <b>sal</b> nasce de ácido + base, e o pH da solução depende de quem eram os pais:</p>' +
        '<table class="tab"><tr><th>Origem</th><th>Solução</th><th>Exemplo</th></tr>' +
        '<tr><td>ácido forte + base forte</td><td>neutra</td><td>NaCl</td></tr>' +
        '<tr><td>ácido forte + base fraca</td><td>ácida</td><td>NH₄Cl</td></tr>' +
        '<tr><td>ácido fraco + base forte</td><td>básica</td><td>NaHCO₃, CaCO₃</td></tr>' +
        '<tr><td>ácido fraco + base fraca</td><td>depende dos dois</td><td>CH₃COONH₄</td></tr></table>',
      guarde: 'Quem hidrolisa é o componente fraco do sal. Quem decide o pH é o forte.'
    },
    {
      titulo: 'Óxidos e leitura de pH',
      html: '<p><b>Óxido</b> é composto de dois elementos em que o oxigênio é o mais eletronegativo. Por isso nenhum composto com flúor é óxido.</p>' +
        '<ul><li><b>Óxido básico</b>: de metal (Na₂O, CaO). Com água, forma base.</li><li><b>Óxido ácido</b>: de ametal (SO₃, CO₂). Com água, forma ácido.</li><li><b>Anfótero</b>: os dois comportamentos. Os que caem: Zn, Al, Pb, Sn, As.</li><li><b>Neutros</b>: só três, CO, NO e N₂O.</li></ul>' +
        '<p>A escala de pH vai de 0 a 14 a 25 °C e é <b>logarítmica</b>: cada unidade vale um fator 10. Um pH 4 tem dez vezes mais H⁺ que um pH 5.</p>' +
        '<table class="tab"><tr><th>Indicador</th><th>Faixa de viragem</th><th>Cor</th></tr>' +
        '<tr><td>Alaranjado de metila</td><td>3,1 a 4,4</td><td>vermelho → amarelo</td></tr>' +
        '<tr><td>Azul de bromotimol</td><td>6,2 a 7,6</td><td>amarelo → azul</td></tr>' +
        '<tr><td>Fenolftaleína</td><td>8,3 a 10,0</td><td>incolor → rosa</td></tr></table>' +
        '<p>Quando a prova usa pKa, ela entrega o valor. Quanto menor o pKa, mais forte o ácido. Você nunca precisa calcular Ka.</p>',
      guarde: 'Óxido de ametal com água dá ácido; óxido de metal com água dá base. Isso resolve chuva ácida e correção de solo.'
    }
  ],

  dica: {
    itens: [
      ['Base forte, base solúvel', 'Cal apagada é forte e pouco solúvel; amônia é solúvel e fraca. A prova gosta de cruzar as duas na mesma alternativa.'],
      ['O melô da solubilidade dos sais', 'Nitratos, acetatos, sais de alcalinos e de amônio: sempre solúveis. Nos haletos, estragam prata, mercúrio e chumbo. Nos sulfatos, cálcio, estrôncio, bário e chumbo.'],
      ['Anfóteros: lista curta', 'Zinco, alumínio, chumbo, estanho e arsênio. Mnemônico que inclui o ferro custa questão.'],
      ['pH sem conta', 'Potência exata de 10: o pH é o expoente. Para a × 10⁻ⁿ, o pH fica entre n − 1 e n.']
    ],
    mnemonico: 'Quem hidrolisa é o fraco. Quem manda no pH é o forte.',
    mnemonicoNota: 'Desmonte o sal, ache o componente fraco, e o pH vai para o lado do outro.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p>O ácido tartárico é o principal ácido do vinho e está diretamente relacionado com sua qualidade. Na avaliação de um vinho branco em produção, uma analista neutralizou uma alíquota de 25,0 mL do vinho com NaOH a 0,10 mol L⁻¹, consumindo um volume igual a 8,0 mL dessa base. A reação para esse processo de titulação é representada pela equação química:</p><p class="q-eq">C₄H₆O₆ + 2 NaOH → Na₂C₄H₄O₆ + 2 H₂O</p><p class="q-fonte">Dado: massa molar do ácido tartárico = 150 g/mol.</p><p>A concentração de ácido tartárico no vinho analisado é mais próxima de</p>',
        alternativas: { A: '1,8 g L⁻¹', B: '2,4 g L⁻¹', C: '3,6 g L⁻¹', D: '4,8 g L⁻¹', E: '9,6 g L⁻¹' },
        correta: 'B'
      },
      passos: [
        'Veja o coeficiente 2 do NaOH: o ácido tartárico é <b>diprótico</b>.',
        'Base gasta: n = 0,10 × 0,0080 = 8,0 × 10⁻⁴ mol.',
        'Ácido: metade disso, 4,0 × 10⁻⁴ mol. Em massa: 4,0 × 10⁻⁴ × 150 = 0,060 g.',
        'Concentração: 0,060 g ÷ 0,025 L = <b>2,4 g/L</b>.'
      ],
      atalho: 'Quem esquece o fator 2 chega a 4,8 g/L, a alternativa D. O único conceito de funções aqui é contar os H ionizáveis.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>A hidroxiapatita, Ca₅(PO₄)₃OH, é um mineral constituinte do esmalte dos dentes. Entre as diversas reações que ocorrem no meio bucal, encontram-se em equilíbrio as reações de desmineralização e mineralização da hidroxiapatita em meio aquoso. A desmineralização está associada à fragilização do esmalte do dente e à formação de cáries.</p><p class="q-eq">Ca₅(PO₄)₃OH(s) + H⁺(aq) ⇌ 5 Ca²⁺(aq) + 3 PO₄³⁻(aq) + H₂O(l)</p><p>Da esquerda para a direita ocorre a desmineralização; no sentido inverso, a mineralização. O uso de creme dental pode minimizar a perda da hidroxiapatita. O quadro apresenta o agente de polimento e o pH de alguns cremes dentais comerciais.</p><table class="q-tab"><tr><th>Creme</th><th>Agente de polimento</th><th>pH</th></tr><tr><td>I</td><td>Bicarbonato de sódio</td><td>9,5</td></tr><tr><td>II</td><td>Carbonato de cálcio</td><td>11,0</td></tr><tr><td>III</td><td>Citrato de potássio</td><td>7,7</td></tr><tr><td>IV</td><td>Dióxido de silício</td><td>6,9</td></tr><tr><td>V</td><td>Fosfato de cálcio</td><td>7,3</td></tr></table><p>Considerando o equilíbrio químico envolvido, qual creme dental promove a maior desmineralização do esmalte do dente?</p>',
        alternativas: { A: 'I', B: 'II', C: 'III', D: 'IV', E: 'V' },
        correta: 'D'
      },
      passos: [
        'Olhe de que lado está o H⁺: ele é <b>reagente</b> da desmineralização.',
        'Mais H⁺ empurra o equilíbrio para a direita, ou seja, desmineraliza mais.',
        'Mais H⁺ significa <b>pH menor</b>. O menor da tabela é 6,9, do creme IV.'
      ],
      atalho: 'Nem é preciso ácido forte: um pH só um pouco abaixo de 7 já desloca o equilíbrio. Por isso bebida ácida frequente estraga o dente.'
    }
  ],

  pegadinhas: [
    ['Trocar ácido forte por ácido concentrado', 'Forte é ionização (substância); concentrado é quantidade por volume (solução). Existe fraco e concentrado, como o ácido acético glacial.'],
    ['Trocar base forte por base solúvel', 'Ca(OH)₂ é pouco solúvel e forte; NH₄OH é muito solúvel e fraca. Ler um critério no lugar do outro entrega a questão.'],
    ['Confundir sal neutro com solução neutra', 'Sal neutro é classificação pela fórmula. Solução neutra é pH 7. NaCN e NaHCO₃ dão solução básica.'],
    ['Achar que toda neutralização termina em pH 7', 'Se um dos reagentes era fraco, o sal formado hidrolisa. HCl + NH₄OH em quantidades equivalentes dá solução ácida.']
  ],
  checagem: [
    'A substância libera H⁺, OH⁻ ou nenhum dos dois?',
    'Estou falando de força, de concentração ou de solubilidade?',
    'Desmontei o sal: quem era o fraco?',
    'O óxido é de metal ou de ametal?'
  ],

  praticar: [
    {
      ano: 'ENEM 2018',
      enunciado: '<p>O manejo adequado do solo possibilita a manutenção de sua fertilidade à medida que as trocas de nutrientes entre matéria orgânica, água, solo e o ar são mantidas para garantir a produção. Algumas espécies iônicas de alumínio são tóxicas, não só para a planta, mas para muitos organismos como as bactérias responsáveis pelas transformações no ciclo do nitrogênio. O alumínio danifica as membranas das células das raízes e restringe a expansão de suas paredes, com isso, a planta não cresce adequadamente. Para promover benefícios para a produção agrícola, é recomendada a remediação do solo utilizando calcário (CaCO₃).</p><p class="q-fonte">BRADY, N. C.; WEIL, R. R. Elementos da natureza e propriedades dos solos. Porto Alegre: Bookman, 2013 (adaptado).</p><p>Essa remediação promove no solo o(a)</p>',
      alternativas: { A: 'diminuição do pH, deixando-o fértil.', B: 'solubilização do alumínio, ocorrendo sua lixiviação pela chuva.', C: 'interação do íon cálcio com o íon alumínio, produzindo uma liga metálica.', D: 'reação do carbonato de cálcio com os íons alumínio, formando alumínio metálico.', E: 'aumento da sua alcalinidade, tornando os íons alumínio menos disponíveis.' },
      correta: 'E',
      comentario: 'O calcário é sal de ácido fraco com base forte: hidrolisa e deixa o meio básico. O pH sobe e o alumínio precipita, ficando menos disponível para a planta. A alternativa A inverte o sentido do pH.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Um grupo de alunos realizou um experimento para observar algumas propriedades dos ácidos, adicionando um pedaço de mármore (CaCO₃) a uma solução aquosa de ácido clorídrico (HCl), observando a liberação de um gás e o aumento da temperatura.</p><p>O gás obtido no experimento é o</p>',
      alternativas: { A: 'H₂', B: 'O₂', C: 'CO₂', D: 'CO', E: 'Cl₂' },
      correta: 'C',
      comentario: 'Ácido com carbonato forma sal, água e gás carbônico: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Gás hidrogênio (A) sai de ácido com metal, que é outra reação.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>A dimetilamina é uma substância de elevada toxidez que entra em ebulição a 7 °C. Na madrugada de um dia frio, essa substância se espalhou por uma rodovia após um acidente de trânsito envolvendo um caminhão que transportava esse produto.</p><p>Para minimizar a agressão ao meio ambiente, bem como evitar a evaporação da dimetilamina com a elevação da temperatura ao longo do dia, um químico considerou o uso de algumas substâncias ou misturas como água, vinagre, óleo de soja, sal de cozinha e bicarbonato de sódio.</p><p>Dentre as opções apresentadas, o tratamento correto para minimizar esse problema é usar</p>',
      alternativas: { A: 'água.', B: 'vinagre.', C: 'óleo de soja.', D: 'sal de cozinha.', E: 'bicarbonato de sódio.' },
      correta: 'B',
      comentario: 'Amina é base. Para neutralizá-la e formar um sal, que não evapora, é preciso um ácido, e o único da lista é o vinagre (ácido acético). O bicarbonato daria meio básico e não resolveria.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p>Nos dias atuais, o amplo uso de objetos de plástico gera bastante lixo, que muitas vezes é eliminado pela população por meio da queima. Esse procedimento é prejudicial ao meio ambiente por lançar substâncias poluentes. Para constatar esse problema, um estudante analisou a decomposição térmica do policloreto de vinila (PVC), um tipo de plástico, cuja unidade que se repete na cadeia é —CH₂—CHCl—.</p><p>Para realizar esse experimento, o estudante colocou uma amostra de filme de PVC em um tubo de ensaio e o aqueceu, promovendo a decomposição térmica. Houve a liberação majoritária de um gás diatômico heteronuclear que foi recolhido em um recipiente acoplado ao tubo de ensaio. Esse gás, quando borbulhado em solução alcalina diluída contendo indicador ácido-base, alterou a cor da solução. Além disso, em contato com uma solução aquosa de carbonato de sódio (Na₂CO₃), liberou gás carbônico.</p><p>Qual foi o gás liberado majoritariamente na decomposição térmica desse tipo de plástico?</p>',
      alternativas: { A: 'H₂', B: 'Cl₂', C: 'CO', D: 'CO₂', E: 'HCl' },
      correta: 'E',
      comentario: 'Três pistas: diatômico de dois elementos diferentes (derruba H₂, Cl₂ e CO₂), ácido (mudou o indicador em meio básico e liberou CO₂ com carbonato, o que derruba o CO, que é neutro) e o PVC tem cloro. Só o HCl cumpre tudo.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Uma equipe de monitoramento ambiental coletou três amostras aquosas a 25 °C: a amostra I corresponde à água de chuva não poluída de uma reserva florestal (pH = 5,6); a amostra II foi recolhida próximo a uma termelétrica que queima carvão rico em enxofre (pH = 3,6); e a amostra III foi obtida após a adição controlada de óxido de cálcio (CaO) a um tanque de contenção, atingindo pH = 10,5. Em seguida, a amostra III foi testada com indicadores ácido-base cujas faixas de viragem constam na tabela.</p><table class="q-tab"><tr><th>Indicador</th><th>Faixa de viragem (pH)</th><th>Cor ácida → básica</th></tr><tr><td>Alaranjado de metila</td><td>3,1 a 4,4</td><td>vermelho → amarelo</td></tr><tr><td>Azul de bromotimol</td><td>6,2 a 7,6</td><td>amarelo → azul</td></tr><tr><td>Fenolftaleína</td><td>8,3 a 10,0</td><td>incolor → rosa</td></tr></table><p>Comparando as amostras, a concentração de íons H⁺ na amostra II em relação à amostra I e a cor assumida pela amostra III na presença de fenolftaleína são, respectivamente,</p>',
      alternativas: {
        A: '100 vezes maior e rosa.',
        B: '2 vezes maior e rosa.',
        C: '20 vezes maior e incolor.',
        D: '100 vezes menor e rosa.',
        E: '100 vezes maior e incolor.'
      },
      correta: 'A',
      comentario: 'Como pH = −log₁₀[H⁺], cada unidade a menos no pH multiplica [H⁺] por 10. De pH 5,6 para 3,6 há uma queda de 2 unidades, logo [H⁺]II / [H⁺]I = 10² = 100 vezes maior (descartando B, que trata a escala como linear, e D, que inverte o sentido). Na amostra III, o CaO é um óxido básico (CaO + H₂O → Ca(OH)₂), elevando o pH a 10,5 — acima do limite superior da fenolftaleína (10,0), que exibe coloração rosa.'
    }
  ]
};
