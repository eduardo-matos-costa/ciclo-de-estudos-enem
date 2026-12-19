/* Missão · Física 07 · Eletromagnetismo e indução
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-07'] = {
  id: 'fis-07',
  materia: 'fis',
  titulo: 'Eletromagnetismo e indução',
  gancho: 'Corrente elétrica cria campo magnético — e campo magnético variando cria corrente elétrica. Essa mão dupla move motores, usinas e transformadores.',
  minutos: 40,

  abertura: {
    incidencia: '5,1% da prova de Física (Nota 5/10 · Alavancador 780+): quase todo ano aparece pelo menos 1 questão sobre indução, transformadores ou força magnética',
    porque: 'O ENEM ama tecnologia do cotidiano explicada por eletromagnetismo: usinas hidrelétricas e eólicas, dínamos, fogões por indução, alto-falantes, cartões magnéticos, linhas de transmissão em alta tensão e espectrômetros. A parte conceitual (o que gera corrente induzida e por que transformadores usam corrente alternada) rende pontos diretos; as contas de força magnética, Faraday e transformadores alavancam a nota acima de 780.',
    estudar: [
      'Ímãs, inseparabilidade dos polos e campo magnético terrestre (Sul Magnético perto do Norte Geográfico)',
      'Experiência de Oersted e eletroímãs: corrente elétrica gera campo magnético (regra da mão direita)',
      'Força magnética em cargas (F = |q|·v·B·senθ) e em fios com corrente (F = B·i·L·senθ)',
      'Indução eletromagnética (Lei de Faraday-Lenz): só existe corrente induzida quando há VARIAÇÃO de fluxo magnético',
      'Transformadores ideais (V₁/V₂ = N₁/N₂ e V₁·i₁ = V₂·i₂) e transmissão de energia elétrica com baixa perda'
    ],
    formulas: [
      ['F = |q|·v·B·senθ', 'força magnética sobre carga em movimento (sempre ⊥ a v → trabalho = 0)'],
      ['F = B·i·L·senθ', 'força magnética sobre fio retilíneo (base do motor elétrico)'],
      ['Φ = B·A·cosθ', 'fluxo magnético (em weber, Wb); θ é o ângulo entre B e a normal da espira'],
      ['|ε| = N · |ΔΦ / Δt|', 'Lei de Faraday: a fem induzida depende da rapidez com que o fluxo varia'],
      ['V₁ / V₂ = N₁ / N₂ = i₂ / i₁', 'transformador ideal (só funciona com corrente alternada!)']
    ],
    napratica: 'Antes de sair fazendo conta, identifique o sentido da conversão: eletricidade virando movimento é força magnética (motor); movimento ou campo variando virando eletricidade é indução (gerador/transformador).'
  },

  teoria: [
    {
      titulo: 'Ímãs, campo terrestre e campo gerado por corrente (Oersted)',
      html: '<p>Todo ímã possui dois polos — <b>Norte (N)</b> e <b>Sul (S)</b> — e obedece à <b>inseparabilidade dos polos</b>: se você quebrar um ímã ao meio, cada metade vira um novo ímã completo, com N e S. Polos iguais se repelem; polos opostos se atraem. Por fora do ímã, as linhas de campo saem do Norte e entram no Sul.</p>' +
        '<p>A Terra comporta-se como um grande ímã cujos polos magnéticos ficam invertidos em relação aos geográficos: o <b>Polo Sul Magnético</b> localiza-se próximo ao <b>Polo Norte Geográfico</b>. É por isso que o polo Norte da agulha de uma bússola aponta para o Norte Geográfico.</p>' +
        '<p>Em 1820, <b>Oersted</b> descobriu que uma corrente elétrica desvia a agulha de uma bússola, provando que <b>cargas elétricas em movimento geram campo magnético</b>:</p>' +
        '<ul><li><b>Regra da mão direita</b> (fio reto): polegar no sentido da corrente convencional i; os demais dedos envolvem o fio indicando o sentido das linhas circulares do campo B.</li>' +
        '<li><b>Solenoide / eletroímã</b>: enrolando um fio em várias espiras (e colocando um núcleo de ferro no centro), o campo magnético no interior fica intenso e uniforme — e pode ser ligado ou desligado pela corrente.</li></ul>',
      guarde: 'Não existe monopolo magnético em ímãs partidos, e o Norte da bússola aponta para o Norte Geográfico porque lá está o Sul Magnético da Terra.'
    },
    {
      titulo: 'Força magnética em fios e em cargas (motores e trajetórias)',
      html: '<p>Um campo magnético B só exerce força sobre uma carga elétrica q se ela estiver <b>em movimento</b> (v ≠ 0) e não paralela às linhas de campo (senθ ≠ 0):</p>' +
        '<p class="q-eq">F = |q| · v · B · senθ &nbsp;&nbsp; (em carga) &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp; F = B · i · L · senθ &nbsp;&nbsp; (em fio condutor)</p>' +
        '<p>A direção da força magnética é sempre <b>perpendicular</b> simultaneamente à velocidade (ou corrente) e ao campo magnético. Daí saem duas consequências que o ENEM cobra direto:</p>' +
        '<table class="tab"><tr><th>Situação</th><th>Comportamento físico</th><th>Equação-chave</th></tr>' +
        '<tr><td>Carga entrando ⊥ a B uniforme</td><td>A força age como centrípeta, não muda o módulo da velocidade (<b>trabalho nulo</b>) e gera MCU</td><td>R = (m · v) / (|q| · B)</td></tr>' +
        '<tr><td>Fio com corrente em B</td><td>Sofre força lateral que faz bobinas girarem ou cones vibrarem (<b>motor elétrico</b> e <b>alto-falante</b>)</td><td>F = B · i · L · senθ</td></tr></table>' +
        '<div class="exemplo"><b>Por que a força magnética nunca acelera o módulo da velocidade?</b> Porque F é sempre perpendicular a v (ângulo de 90°). Logo, W = F·d·cos 90° = 0: a energia cinética da carga não muda, apenas a direção do movimento.</div>',
      guarde: 'Carga parada ou paralela a B não sofre força magnética. Em movimento perpendicular, faz MCU com raio proporcional à massa e trabalho nulo.'
    },
    {
      titulo: 'Lei de Faraday-Lenz, geradores e transformadores',
      html: '<p>A <b>indução eletromagnética</b> ocorre quando varia o <b>fluxo magnético Φ = B·A·cosθ</b> através de uma espira ou bobina. Pela <b>Lei de Faraday</b>, a força eletromotriz (tensão) induzida é proporcional à taxa de variação desse fluxo no tempo:</p>' +
        '<p class="q-eq">ε = − N · (ΔΦ / Δt)</p>' +
        '<p>O sinal negativo expressa a <b>Lei de Lenz</b>: a corrente induzida cria um campo magnético próprio que <b>se opõe à variação</b> do fluxo que a originou (conservação de energia!). Você pode variar o fluxo mudando B (fogão por indução, transformador), mudando a área A ou girando a bobina/ímã para mudar θ (usinas hidrelétricas, eólicas e dínamos).</p>' +
        '<p>O <b>transformador</b> consiste em duas bobinas (primário com N₁ espiras e secundário com N₂ espiras) ligadas por um núcleo de ferro. Como precisa de variação contínua de fluxo, <b>só funciona em corrente alternada (CA)</b>:</p>' +
        '<table class="tab"><tr><th>Relação no transformador ideal</th><th>Significado prático</th></tr>' +
        '<tr><td>V₁ / V₂ = N₁ / N₂</td><td>Mais espiras no secundário (N₂ &gt; N₁) eleva a tensão; menos espiras reduz a tensão</td></tr>' +
        '<tr><td>P₁ = P₂ ⇒ V₁ · i₁ = V₂ · i₂</td><td>Ao elevar a tensão nas linhas de transmissão, a corrente i cai na mesma proporção</td></tr>' +
        '<tr><td>Perda Joule: P_dissip = R · i²</td><td>Corrente menor reduz drasticamente o aquecimento desperdiçado nos cabos longos</td></tr></table>',
      guarde: 'Sem variação de fluxo (ΔΦ/Δt = 0), não existe corrente induzida. Por isso transformadores não funcionam em corrente contínua estável.'
    }
  ],

  dica: {
    itens: [
      ['Motor vs. Gerador', 'Motor recebe eletricidade e gera movimento (força magnética F = B·i·L). Gerador recebe movimento e gera eletricidade (indução de Faraday).'],
      ['Palavra-chave da indução', 'Se o enunciado mencionar dínamo, turbina, fogão por indução, transformador ou freio magnético, procure na alternativa a ideia de VARIAÇÃO de campo ou de fluxo magnético.'],
      ['Transformador conserva potência', 'Subiu a tensão 10 vezes? A corrente caiu 10 vezes (em transformador ideal). Nunca ache que o transformador “cria” energia.'],
      ['Alta tensão = baixa perda', 'Na transmissão entre a usina e a cidade, a tensão é elevada para reduzir a corrente elétrica nos fios e diminuir a perda térmica P = R·i².']
    ],
    mnemonico: 'Fluxo PARADO não induz NADA; só a VARIAÇÃO gera tensão.',
    mnemonicoNota: 'Resolve de cara questões de dínamo parado, transformador em bateria (CC) e fogão por indução.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um transformador ideal de uma rede elétrica reduz a tensão de 13 200 V no enrolamento primário para 220 V no enrolamento secundário, alimentando um conjunto de residências. Sabendo que o secundário possui 100 espiras e fornece uma corrente alternada eficaz de 60 A ao circuito residencial, o número de espiras e a corrente elétrica no enrolamento primário são, respectivamente,</p>',
        alternativas: {
          A: '600 espiras e 1,0 A.',
          B: '6 000 espiras e 1,0 A.',
          C: '6 000 espiras e 60 A.',
          D: '6 000 espiras e 3 600 A.',
          E: '60 000 espiras e 0,1 A.'
        },
        correta: 'B'
      },
      passos: [
        'Calcule a razão de transformação: V₁ / V₂ = 13 200 / 220 = 60.',
        'Como V₁ / V₂ = N₁ / N₂, temos N₁ / 100 = 60 ⇒ N₁ = <b>6 000 espiras</b>.',
        'Em um transformador ideal, a potência se conserva: V₁ · i₁ = V₂ · i₂.',
        'Logo, 13 200 · i₁ = 220 · 60 ⇒ i₁ = 13 200 / 13 200 = <b>1,0 A</b>.'
      ],
      atalho: 'A tensão no primário é 60 vezes maior que no secundário; portanto o primário tem 60 vezes mais espiras (6 000) e 60 vezes menos corrente (60 ÷ 60 = 1,0 A).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um fio condutor retilíneo e horizontal, de comprimento L = 0,50 m e massa m = 0,040 kg, encontra-se totalmente imerso em uma região de campo magnético uniforme horizontal de intensidade B = 0,40 T, orientado perpendicularmente ao fio. Deseja-se fazer passar pelo condutor uma corrente elétrica i em sentido tal que a força magnética aponte verticalmente para cima e equilibre exatamente o peso do fio.</p><p>Adotando g = 10 m/s², qual deve ser a intensidade da corrente elétrica i?</p>',
        alternativas: { A: '0,20 A.', B: '0,50 A.', C: '1,0 A.', D: '2,0 A.', E: '4,0 A.' },
        correta: 'D'
      },
      passos: [
        'Calcule o peso do condutor: P = m · g = 0,040 × 10 = 0,40 N.',
        'Escreva o módulo da força magnética (com θ = 90°, sen 90° = 1): F = B · i · L = 0,40 · i · 0,50 = 0,20 · i.',
        'Para haver equilíbrio, iguale F = P: 0,20 · i = 0,40 ⇒ i = 0,40 / 0,20 = <b>2,0 A</b>.'
      ],
      atalho: 'Sempre confira se o ângulo é 90° (sen 90° = 1) e se massa e comprimento estão no SI (kg e m) antes de igualar F_mag = P.'
    }
  ],

  pegadinhas: [
    ['Achar que basta existir campo magnético forte para induzir corrente', 'Um ímã fortíssimo parado dentro de uma bobina gera tensão ZERO. Indução exige variação de fluxo no tempo (ΔΦ/Δt ≠ 0).'],
    ['Aplicar a fórmula do transformador com pilha ou bateria (CC)', 'Em corrente contínua estável não há variação de fluxo magnético no núcleo; em regime permanente, a tensão no secundário é 0 V.'],
    ['Achar que a força magnética aumenta a velocidade escalar de uma carga', 'Como F_mag é perpendicular à velocidade v, seu trabalho é nulo: ela curva a trajetória, mas nunca altera a energia cinética da partícula.'],
    ['Confundir o Polo Norte Geográfico com o Polo Norte Magnético', 'O polo Norte da bússola aponta para o Norte Geográfico justamente porque naquela região está o Polo SUL Magnético da Terra.']
  ],

  checagem: [
    'O fenômeno é eletricidade virando força/movimento (motor) ou fluxo variando virando eletricidade (indução)?',
    'No transformador, verifiquei se a fonte é corrente alternada (CA) e se a corrente varia no sentido inverso da tensão?',
    'Na força magnética sobre carga, lembrei que o trabalho realizado é sempre nulo?',
    'Na Lei de Faraday, multipliquei o resultado de uma espira pelo número total N de espiras da bobina?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma aula experimental de magnetismo, um estudante parte ao meio uma barra imantada permanente com polos Norte e Sul nas extremidades e, em seguida, observa a orientação natural de uma bússola livre para girar na horizontal, afastada de qualquer fonte magnética artificial.</p><p>Sobre os dois fragmentos obtidos do ímã e sobre o alinhamento da bússola sob ação exclusiva do campo magnético terrestre, é correto afirmar que</p>',
      alternativas: {
        A: 'um fragmento ficará apenas com o polo Norte e o outro apenas com o polo Sul, e a agulha aponta seu polo Norte para o Norte Magnético da Terra.',
        B: 'ambos os fragmentos perdem completamente a imantação ao serem quebrados, e a agulha alinha-se na direção Leste-Oeste.',
        C: 'cada fragmento torna-se um novo ímã completo com polos Norte e Sul, e o polo Norte da agulha aponta para o Norte Geográfico porque próximo a ele situa-se o Polo Sul Magnético da Terra.',
        D: 'cada fragmento torna-se um novo ímã completo com polos Norte e Sul, e o polo Norte da agulha aponta para o Norte Geográfico porque próximo a ele situa-se o Polo Norte Magnético da Terra.',
        E: 'os fragmentos trocam de carga elétrica entre si, e o polo Sul da agulha aponta para o Norte Geográfico por atração eletrostática.'
      },
      correta: 'C',
      comentario: 'Pelo princípio da inseparabilidade dos polos, partir um ímã sempre gera novos ímãs completos (com Norte e Sul). Além disso, como polos magnéticos opostos se atraem, o polo Norte da bússola aponta aproximadamente para o Norte Geográfico porque ali se localiza o Polo Sul Magnético da Terra.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>No dínamo de uma bicicleta, o contato de uma pequena roldana com o pneu faz um ímã girar continuamente no interior de uma bobina fixa de fios de cobre, mantendo o farol aceso sem uso de pilhas. Quando o ciclista freia e para completamente a bicicleta, o farol apaga-se de imediato, mesmo o ímã continuando posicionado dentro da bobina.</p><p>O princípio físico que explica o funcionamento do dínamo em movimento e o apagamento do farol em repouso é que a corrente elétrica induzida na bobina depende da</p>',
      alternativas: {
        A: 'variação do fluxo magnético através da bobina ao longo do tempo.',
        B: 'presença de um campo magnético estático de intensidade constante.',
        C: 'transferência direta de elétrons do ímã para os fios da bobina.',
        D: 'formação de monopolos magnéticos pelo atrito da roldana com o pneu.',
        E: 'existência de corrente contínua armazenada no quadro metálico da bicicleta.'
      },
      correta: 'A',
      comentario: 'Pela Lei de Faraday, a força eletromotriz induzida só surge quando há variação do fluxo magnético no tempo (ε = −N·ΔΦ/Δt). Com a bicicleta parada, o campo magnético continua presente dentro da bobina, mas o fluxo fica constante (ΔΦ/Δt = 0) e nenhuma corrente é induzida.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um técnico em eletrônica ligou o enrolamento primário de um transformador ideal redutor (com relação de espiras N₁/N₂ = 10) diretamente aos polos de uma bateria automotiva de 12 V, que fornece corrente contínua estável, esperando obter 1,2 V no enrolamento secundário. Ao medir a tensão no secundário alguns segundos após a ligação, o voltímetro indicou 0 V.</p><p>A leitura nula ocorreu porque</p>',
      alternativas: {
        A: 'o transformador ideal só pode operar como elevador de tensão, nunca como redutor.',
        B: 'a bateria de 12 V não consegue produzir corrente elétrica no enrolamento primário.',
        C: 'a resistência elétrica do núcleo de ferro bloqueia completamente a propagação de campos magnéticos.',
        D: 'a relação N₁/N₂ = 10 exige tensão mínima de 110 V para iniciar a indução eletromagnética.',
        E: 'a corrente contínua estável gera fluxo magnético constante no núcleo, não induzindo força eletromotriz no secundário.'
      },
      correta: 'E',
      comentario: 'Transformadores baseiam-se na indução eletromagnética entre o primário e o secundário. Uma corrente contínua estável até gera campo magnético no núcleo de ferro, mas esse campo não varia no tempo; sem variação de fluxo (ΔΦ/Δt = 0), não há tensão induzida no secundário.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Uma bobina plana formada por N = 200 espiras circulares, cada uma com área A = 0,05 m², está disposta com seu plano perpendicular às linhas de um campo magnético uniforme (cos 0° = 1). Durante um intervalo de tempo Δt = 0,25 s, a intensidade do campo magnético aumenta uniformemente de 0,20 T para 0,70 T.</p><p>Estando os terminais dessa bobina ligados a um circuito fechado de resistência elétrica total R = 10 Ω, qual é a intensidade da corrente elétrica induzida durante esse intervalo?</p>',
      alternativas: { A: '0,01 A.', B: '0,20 A.', C: '1,0 A.', D: '2,0 A.', E: '20 A.' },
      correta: 'D',
      comentario: 'A variação do campo é ΔB = 0,70 − 0,20 = 0,50 T. Em cada espira, a variação de fluxo é ΔΦ = ΔB · A · cos 0° = 0,50 × 0,05 = 0,025 Wb. Pela Lei de Faraday para N = 200 espiras: |ε| = N · |ΔΦ / Δt| = 200 × (0,025 / 0,25) = 200 × 0,10 = 20 V. Pela Lei de Ohm: i = |ε| / R = 20 / 10 = 2,0 A. O distrator A (0,01 A) esquece de multiplicar por N = 200; o distrator E (20 A) confunde a tensão em volts com a corrente.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>No interior de um espectrômetro de massa, duas partículas ionizadas X e Y, portadoras da mesma carga elétrica positiva q e lançadas com a mesma velocidade escalar v, penetram perpendicularmente em uma região de campo magnético uniforme de intensidade B. Sob ação exclusiva da força magnética, ambas descrevem trajetórias circulares uniformes de raios R_X e R_Y. Sabe-se que a massa da partícula Y é o dobro da massa da partícula X (m_Y = 2·m_X).</p><p>A respeito do trabalho realizado pela força magnética sobre as partículas e da relação entre os raios de suas trajetórias, conclui-se que a força magnética realiza trabalho</p>',
      alternativas: {
        A: 'positivo, aumentando a energia cinética das partículas, e R_Y = 2·R_X.',
        B: 'nulo, mantendo constante a energia cinética das partículas, e R_Y = 2·R_X.',
        C: 'nulo, mantendo constante a energia cinética das partículas, e R_Y = R_X / 2.',
        D: 'nulo, mantendo constante a energia cinética das partículas, e R_Y = 4·R_X.',
        E: 'negativo, desacelerando as partículas, e R_Y = R_X.'
      },
      correta: 'B',
      comentario: 'Como a força magnética é sempre perpendicular à velocidade (força centrípeta), seu trabalho é nulo e a energia cinética das partículas permanece constante. Igualando F_mag = F_cp: |q|·v·B = m·v²/R ⇒ R = (m·v)/(|q|·B). Como v, q e B são idênticos para ambas, o raio é diretamente proporcional à massa: m_Y = 2·m_X implica R_Y = 2·R_X.'
    }
  ]
};
