/* Missão · Química 04 · Eletroquímica
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-04'] = {
  id: 'qui-04',
  materia: 'qui',
  titulo: 'Eletroquímica',
  gancho: 'Quem perde elétron, quem ganha, e para que lado a reação decide ir sozinha.',
  minutos: 40,

  abertura: {
    incidencia: 'Em 15 dos 16 anos verificados (2009 a 2025) caiu eletroquímica ou oxirredução, de uma a três questões',
    porque: 'Quatro formatos se repetem: tabela de potenciais com uma subtração (o formato rei), achar cátodo e ânodo num dispositivo, corrosão e proteção, e eletrólise industrial com conta de elétrons. Também vale saber o que nunca caiu: equação de Nernst, energia livre e a fórmula fechada de Faraday. A resolução oficial sempre monta por proporção.',
    estudar: [
      'Ânodo é oxidação e cátodo é redução, sempre',
      'Maior potencial de redução ganha elétron mais fácil',
      'A fila de descarga da eletrólise em água',
      'Corrosão: metal de sacrifício contra barreira',
      'Faraday por proporção, não por fórmula decorada'
    ],
    formulas: [
      ['ΔE° = E°(cátodo) − E°(ânodo)', 'maior menos menor; positivo = espontâneo'],
      ['pilhas em série', 'as tensões se somam'],
      ['Q = i × t', 'carga em C, corrente em A, tempo em segundos'],
      ['1 F = 96 500 C', 'carga de 1 mol de elétrons'],
      ['E° não se multiplica', 'balancear não muda o potencial; inverter muda o sinal']
    ],
    napratica: 'Na questão da prata que escurece (2025), três das cinco alternativas nasceram de um erro só: multiplicar o potencial ao balancear.'
  },

  teoria: [
    {
      titulo: 'Oxidação, redução e a pilha',
      html: '<p><b>Oxidação</b> é perder elétron (o nox sobe). <b>Redução</b> é ganhar elétron (o nox desce). Cuidado com o vocabulário: o <b>agente oxidante</b> é quem provoca a oxidação do outro, e para isso ele mesmo se reduz.</p>' +
        '<p>Na <b>pilha de Daniell</b>, zinco e cobre ficam em soluções separadas, ligadas por um fio e por uma ponte salina:</p>' +
        '<table class="tab"><tr><th></th><th>Ânodo (zinco)</th><th>Cátodo (cobre)</th></tr>' +
        '<tr><td>Processo</td><td>oxidação: Zn → Zn²⁺ + 2e⁻</td><td>redução: Cu²⁺ + 2e⁻ → Cu</td></tr>' +
        '<tr><td>Polo na pilha</td><td>negativo</td><td>positivo</td></tr>' +
        '<tr><td>Massa da placa</td><td>diminui (metal dissolve)</td><td>aumenta (metal deposita)</td></tr></table>' +
        '<p>A <b>ponte salina</b> fecha o circuito de íons e mantém as soluções neutras. Sem ela, a pilha para em segundos. Cátion vai para o cátodo, ânion vai para o ânodo.</p>',
      guarde: 'O elétron sempre sai do ânodo e vai pelo fio até o cátodo. Na dúvida, comece perguntando quem está perdendo elétron.'
    },
    {
      titulo: 'Potencial padrão e eletrólise',
      html: '<p>O <b>potencial padrão de redução (E°)</b> mede a tendência de ganhar elétrons, comparada ao hidrogênio (zero). Mais positivo: reduz mais fácil, é o cátodo. Mais negativo: oxida mais fácil, é o ânodo.</p>' +
        '<div class="exemplo"><b>A regra que a prova usa para derrubar.</b> E° é grandeza intensiva: multiplicar a semirreação por 2 ou 3 para igualar elétrons <b>não multiplica</b> o E°. Só inverter a semirreação inverte o sinal. E se o enunciado der um valor diferente do que você decorou, use o do enunciado.</div>' +
        '<p>Na <b>eletrólise</b>, uma fonte externa força uma reação que não aconteceria sozinha. O ânodo continua oxidando e o cátodo continua reduzindo, mas os sinais se invertem:</p>' +
        '<table class="tab"><tr><th></th><th>Pilha (espontânea)</th><th>Eletrólise (forçada)</th></tr>' +
        '<tr><td>Ânodo</td><td>oxidação, negativo</td><td>oxidação, positivo</td></tr>' +
        '<tr><td>Cátodo</td><td>redução, positivo</td><td>redução, negativo</td></tr></table>' +
        '<p><b>Em água, a água entra na fila.</b> No cátodo, alcalinos, alcalinoterrosos e Al³⁺ não se reduzem: sai H₂. No ânodo, ânions com oxigênio e o fluoreto não se oxidam: sai O₂. Já Cl⁻, Br⁻ e I⁻ oxidam antes da água. Exemplo: NaCl em água dá H₂ no cátodo, Cl₂ no ânodo e NaOH na solução (processo cloro-álcali).</p>',
      guarde: 'A reação em cada eletrodo nunca muda. O sinal segue quem manda: na pilha, a química; na eletrólise, a fonte.'
    },
    {
      titulo: 'Corrosão e proteção',
      html: '<p>A corrosão do ferro é uma pilha em curto-circuito dentro da própria peça. O ferro oxida na região menos arejada ou mais tensionada (fundo da fresta, dobra do prego), e a parte exposta ao oxigênio vira cátodo.</p>' +
        '<p class="q-eq">E°(Zn) = −0,76 V · E°(Fe) = −0,44 V · E°(Sn) = −0,14 V</p>' +
        '<table class="tab"><tr><th>Estratégia</th><th>Como funciona</th><th>Se a camada romper</th></tr>' +
        '<tr><td>Metal de sacrifício</td><td>liga-se um metal de E° menor, que vira ânodo</td><td>continua protegendo</td></tr>' +
        '<tr><td>Galvanização (zinco sobre aço)</td><td>barreira + sacrifício</td><td>continua protegendo</td></tr>' +
        '<tr><td>Folha de flandres (estanho sobre aço)</td><td>só barreira</td><td>a corrosão piora</td></tr>' +
        '<tr><td>Passivação</td><td>o próprio óxido forma camada aderente</td><td>a camada se refaz</td></tr>' +
        '<tr><td>Tinta ou verniz</td><td>isolamento</td><td>expõe o metal</td></tr></table>' +
        '<p>O zinco tem E° menor que o ferro, então se oxida primeiro e protege a peça mesmo riscada. O estanho tem E° maior: riscado, ele vira cátodo e acelera a corrosão do ferro. Por isso lata de conserva amassada estraga mais rápido.</p>',
      guarde: 'Só protege de verdade o metal menos nobre que a peça, porque é ele que se sacrifica no lugar dela.'
    }
  ],

  dica: {
    itens: [
      ['DONA PORCA, e o limite dele', 'Desgasta, Oxidação, Negativo, Ânodo; Positivo, Ocorre Redução, Recebe elétrons, Cátodo, Acúmulo. Vale só para pilha: na eletrólise o ânodo é positivo.'],
      ['Maior manda, menor apanha', 'O E° mais positivo é o cátodo. A subtração é maior menos menor e precisa dar positivo. Se deu negativo, você inverteu.'],
      ['A água fura a fila', 'Na eletrólise em água, ela passa na frente dos cátions fracos (Na⁺, K⁺, Ca²⁺, Al³⁺) e dos ânions com oxigênio.'],
      ['Reduzido ou oxidado?', 'Para doar elétron, a espécie precisa estar na forma de metal. Íon como Al³⁺ ou Zn²⁺ já está oxidado e não tem o que doar.']
    ],
    mnemonico: 'O elétron sempre sai do ânodo. Isso não muda nunca.',
    mnemonicoNota: 'Vale para pilha, eletrólise e corrosão.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Objetos de prata escurecem em contato com compostos contendo enxofre por causa da formação de uma fina camada de sulfeto de prata. Um método simples para clarear o objeto consiste em forrar um recipiente com papel alumínio, adicionar uma solução aquosa de cloreto de sódio e mergulhar o objeto enegrecido. Em cerca de três minutos, a prata volta à coloração original. As semirreações e os potenciais-padrão de redução ajudam a entender o processo.</p><table class="q-tab"><tr><th>Semirreação de redução</th><th>E°</th></tr><tr><td>Ag₂S(s) + 2 e⁻ → 2 Ag(s) + S²⁻(aq)</td><td>−0,69 V</td></tr><tr><td>O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)</td><td>+1,23 V</td></tr><tr><td>Al³⁺(aq) + 3 e⁻ → Al(s)</td><td>−1,68 V</td></tr></table><p class="q-fonte">SARTORI, E. R.; BATISTA, E. F.; FATIBELLO-FILHO, O. Química Nova na Escola, n. 30, 2008 (adaptado).</p><p>Os valores das diferenças de potencial-padrão das reações que representam o escurecimento e o clareamento do objeto de prata são, respectivamente:</p>',
        alternativas: { A: '+0,54 V e +2,37 V.', B: '+1,92 V e +0,99 V.', C: '−0,15 V e +5,43 V.', D: '+2,61 V e +1,29 V.', E: '+0,15 V e −1,29 V.' },
        correta: 'B'
      },
      passos: [
        '<b>Escurecimento:</b> a prata se oxida e o O₂ do ar se reduz. O₂ é o cátodo.',
        'ΔE° = 1,23 − (−0,69) = <b>+1,92 V</b>.',
        '<b>Clareamento:</b> o Ag₂S se reduz de volta a prata, e o alumínio do papel se oxida. ΔE° = −0,69 − (−1,68) = <b>+0,99 V</b>.',
        'Confira: os dois deram positivo, como deve ser para processos que acontecem sozinhos.'
      ],
      atalho: 'C e D saem de multiplicar o E° pelos coeficientes. O potencial não se multiplica nunca.'
    },
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p>O quadro lista alguns dispositivos eletrônicos que estão presentes no dia a dia, bem como a faixa de força eletromotriz necessária ao seu funcionamento.</p><table class="q-tab"><tr><th></th><th>Dispositivo</th><th>Faixa (V)</th></tr><tr><td>I</td><td>Relógio de parede</td><td>1,2 a 1,5</td></tr><tr><td>II</td><td>Celular</td><td>3,5 a 3,8</td></tr><tr><td>III</td><td>Câmera digital</td><td>7,5 a 7,8</td></tr><tr><td>IV</td><td>Carrinho de controle remoto</td><td>10,5 a 10,9</td></tr><tr><td>V</td><td>Notebook ou laptop</td><td>19,5 a 20,0</td></tr></table><p>Considere que uma bateria é construída pela associação em série de três pilhas de lítio-iodo, nas condições-padrão, conforme as semiequações de redução apresentadas.</p><p class="q-eq">I₂ + 2 e⁻ → 2 I⁻ &nbsp; E° = +0,54 V<br>Li⁺ + e⁻ → Li &nbsp; E° = −3,05 V</p><p>Essa bateria é adequada para o funcionamento de qual dispositivo eletrônico?</p>',
        alternativas: { A: 'I', B: 'II', C: 'III', D: 'IV', E: 'V' },
        correta: 'D'
      },
      passos: [
        'O iodo tem o maior potencial: é o cátodo. O lítio é o ânodo.',
        'Uma célula: ΔE° = 0,54 − (−3,05) = <b>3,59 V</b>.',
        'Três em série somam: 3,59 × 3 = <b>10,77 V</b>, dentro da faixa do carrinho (IV).'
      ],
      atalho: 'Parar em 3,59 V leva ao celular (II). Ignorar o sinal do lítio (3,05 − 0,54 = 2,51; × 3 = 7,53) leva à câmera (III).'
    }
  ],

  pegadinhas: [
    ['Inverter cátodo e ânodo entre pilha e eletrólise', 'Ânodo é oxidação nos dois. Quem decorou só o DONA PORCA diz que o ânodo é negativo na eletrólise e erra: lá ele é positivo.'],
    ['Inverter a semirreação e esquecer de inverter o sinal', 'Use ΔE° = E°(cátodo) − E°(ânodo) com os dois valores lidos como redução: a subtração já cuida da inversão.'],
    ['Multiplicar o potencial ao balancear', 'E° é intensivo. Em 2025, três alternativas da mesma questão nasceram desse erro.'],
    ['Oferecer o íon quando a questão precisa do metal', 'Al³⁺ e Zn²⁺ têm potencial baixo, mas já estão oxidados e não têm elétron para doar.']
  ],
  checagem: [
    'Quem perde elétron? Esse é o ânodo.',
    'É pilha (espontânea) ou eletrólise (forçada)?',
    'Fiz maior menos menor, sem multiplicar o E°?',
    'A espécie está na forma reduzida (metal) ou oxidada (íon)?'
  ],

  praticar: [
    {
      ano: 'ENEM 2014',
      enunciado: '<p>A revelação das chapas de raios X gera uma solução com íons prata na forma de Ag(S₂O₃)₂³⁻. Para evitar a descarga desse metal no ambiente, a prata metálica pode ser recuperada tratando eletroquimicamente a solução com uma espécie adequada.</p><table class="q-tab"><tr><th>Semirreação de redução</th><th>E° (V)</th></tr><tr><td>Ag(S₂O₃)₂³⁻(aq) + e⁻ → Ag(s) + 2 S₂O₃²⁻(aq)</td><td>+0,02</td></tr><tr><td>Cu²⁺(aq) + 2 e⁻ → Cu(s)</td><td>+0,34</td></tr><tr><td>Pt²⁺(aq) + 2 e⁻ → Pt(s)</td><td>+1,20</td></tr><tr><td>Al³⁺(aq) + 3 e⁻ → Al(s)</td><td>−1,66</td></tr><tr><td>Sn²⁺(aq) + 2 e⁻ → Sn(s)</td><td>−0,14</td></tr><tr><td>Zn²⁺(aq) + 2 e⁻ → Zn(s)</td><td>−0,76</td></tr></table><p class="q-fonte">BENDASSOLLI, J. A. et al. Química Nova, v. 26, n. 4, 2003 (adaptado).</p><p>Das espécies apresentadas, a adequada para essa recuperação é</p>',
      alternativas: { A: 'Cu(s).', B: 'Pt(s).', C: 'Al³⁺(aq).', D: 'Sn(s).', E: 'Zn²⁺(aq).' },
      correta: 'D',
      comentario: 'A espécie precisa doar elétron à prata: estar na forma de metal e ter E° menor que +0,02 V. Cobre e platina têm E° maior. Al³⁺ e Zn²⁺ já estão oxidados. Sobra o estanho metálico.'
    },
    {
      ano: 'ENEM 2018',
      enunciado: '<p>Em 1938 o arqueólogo alemão Wilhelm König encontrou no Museu Nacional do Iraque um objeto que poderia ter sido usado como uma pilha. Datado de cerca de 200 a.C., ele é constituído de um pequeno vaso de barro no qual foram instalados um tubo de cobre, uma barra de ferro (aparentemente corroída por ácido) e uma tampa de betume. No interior do vaso, a barra de ferro posiciona-se dentro do tubo de cobre, com vestígio de ácido no fundo do recipiente e a tampa de betume vedando a abertura superior. Considere os potenciais-padrão de redução: E°(Fe²⁺|Fe) = −0,44 V; E°(H⁺|H₂) = 0,00 V; e E°(Cu²⁺|Cu) = +0,34 V.</p><p>Nessa suposta pilha, qual dos componentes atuaria como cátodo?</p>',
      alternativas: { A: 'A tampa de betume.', B: 'O vestígio de ácido.', C: 'A barra de ferro.', D: 'O tubo de cobre.', E: 'O vaso de barro.' },
      correta: 'D',
      comentario: 'O ferro está corroído, ou seja, oxidou: é o ânodo. O cátodo é o outro eletrodo metálico, o cobre, que também tem o maior potencial. Betume e barro não conduzem.'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>Grupos de pesquisa em todo o mundo vêm buscando soluções inovadoras para a geração de energia elétrica. Entre elas, destacam-se as baterias de zinco-ar, que combinam o oxigênio atmosférico e o metal zinco em um eletrólito aquoso de caráter alcalino. Nesse dispositivo, um eletrodo metálico de zinco e um eletrodo poroso por onde entra gás O₂ são separados por uma membrana imersa no eletrólito alcalino contendo íons OH⁻. Junto ao eletrodo de zinco forma-se a espécie solúvel Zn(OH)₄²⁻, enquanto no eletrodo de ar o O₂ interage com a água do eletrólito.</p><p class="q-fonte">LI, Y.; DAI, H. Chemical Society Reviews, v. 43, n. 15, 2014 (adaptado).</p><p>No funcionamento da bateria, a espécie química formada no ânodo é</p>',
      alternativas: { A: 'H₂(g).', B: 'O₂(g).', C: 'H₂O(l).', D: 'OH⁻(aq).', E: 'Zn(OH)₄²⁻(aq).' },
      correta: 'E',
      comentario: 'No ânodo o zinco se oxida. Em meio básico, o Zn²⁺ formado não fica livre: junta-se a hidroxilas e forma Zn(OH)₄²⁻. O OH⁻ se forma no cátodo, onde o O₂ se reduz.'
    },
    {
      ano: 'ENEM 2010',
      enunciado: '<p>A eletrólise é muito empregada na indústria com o objetivo de reaproveitar parte dos metais sucateados. O cobre é um dos metais com maior rendimento no processo, com recuperação de aproximadamente 99,9%. Por ser um metal de alto valor comercial, sua recuperação torna-se viável economicamente.</p><p>Suponha que, em um processo de recuperação de cobre puro, tenha-se eletrolisado uma solução de sulfato de cobre (II) (CuSO₄) durante 3 h, empregando-se uma corrente elétrica de intensidade igual a 10 A.</p><p>Dados: Constante de Faraday F = 96 500 C/mol; Massa molar em g/mol: Cu = 63,5.</p><p>A massa de cobre puro recuperada é de aproximadamente</p>',
      alternativas: { A: '0,02 g.', B: '0,04 g.', C: '2,40 g.', D: '35,5 g.', E: '71,0 g.' },
      correta: 'D',
      comentario: '3 h = 10 800 s. Q = 10 × 10 800 = 108 000 C, que ÷ 96 500 ≈ 1,12 mol de elétrons. O Cu²⁺ precisa de 2 elétrons: 0,56 mol de Cu × 63,5 ≈ 35,5 g. Esquecer o 2 dá 71 g.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Cascos de navios e dutos metálicos de aço (liga à base de ferro) sofrem corrosão acelerada em contato com água salgada e oxigênio dissolvido. Para proteger essas estruturas, utilizam-se técnicas eletroquímicas baseadas nos potenciais-padrão de redução apresentados na tabela.</p><table class="q-tab"><tr><th>Semirreação de redução</th><th>E° (V)</th></tr><tr><td>Mg²⁺(aq) + 2 e⁻ → Mg(s)</td><td>−2,37</td></tr><tr><td>Zn²⁺(aq) + 2 e⁻ → Zn(s)</td><td>−0,76</td></tr><tr><td>Fe²⁺(aq) + 2 e⁻ → Fe(s)</td><td>−0,44</td></tr><tr><td>Sn²⁺(aq) + 2 e⁻ → Sn(s)</td><td>−0,14</td></tr><tr><td>Cu²⁺(aq) + 2 e⁻ → Cu(s)</td><td>+0,34</td></tr></table><p>Para garantir proteção catódica ao aço mesmo quando parte de sua superfície permanece exposta à água salgada, qual procedimento é eletroquimicamente correto?</p>',
      alternativas: {
        A: 'Fixar placas de cobre ao casco, pois o maior potencial de redução do cobre faz com que ele se oxide no lugar do ferro.',
        B: 'Fixar blocos metálicos de magnésio ou de zinco em contato elétrico com o aço, pois ambos têm menor potencial de redução que o ferro e atuam como ânodo de sacrifício.',
        C: 'Revestir o aço com estanho, pois, mesmo se o revestimento sofrer riscos profundos, o estanho continuará se oxidando preferencialmente no lugar do ferro.',
        D: 'Isolar eletricamente blocos de zinco do casco de aço com borracha, impedindo a transferência de elétrons entre os dois metais.',
        E: 'Adicionar íons Mg²⁺ à água ao redor do casco, pois esses íons doam elétrons diretamente ao ferro para impedir sua oxidação.'
      },
      correta: 'B',
      comentario: 'Na proteção catódica por metal de sacrifício, conecta-se eletricamente ao ferro um metal de potencial de redução menor (menos nobre), que se oxida preferencialmente (ânodo) e obriga o ferro a atuar como cátodo. Tanto o magnésio (−2,37 V) quanto o zinco (−0,76 V) têm E° menor que o ferro (−0,44 V). Cobre (+0,34 V) e estanho (−0,14 V) têm E° maior e, quando expostos junto ao ferro, aceleram a corrosão dele. Íons Mg²⁺ (E) já estão oxidados e não podem doar elétrons.'
    }
  ]
};
