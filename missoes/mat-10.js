/* Missão · Matemática 10 · Trigonometria (triângulo e funções periódicas)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-10'] = {
  id: 'mat-10',
  materia: 'mat',
  titulo: 'Trigonometria (triângulo e funções periódicas)',
  gancho: 'No triângulo, descubra lados inacessíveis; na onda, traduza marés, rodas-gigantes e estações em fórmula.',
  minutos: 40,

  abertura: {
    incidencia: '≈ 3,7% das questões de Matemática (Nota 7/10 · Alavancador 780+)',
    porque: 'Trigonometria é um clássico diferencial de nota acima de 780 no ENEM. Ela aparece em duas frentes bem definidas: (1) <b>geometria aplicada</b> — calcular alturas de prédios, distâncias entre navios ou lados de terrenos usando SOHCAHTOA, Lei dos Senos e Lei dos Cossenos; e (2) <b>funções periódicas</b> — ler um gráfico ou modelar um fenômeno cíclico (maré, temperatura ao longo do ano, altura de cabine de roda-gigante, batimento cardíaco) com seno e cosseno.',
    estudar: [
      'Razões trigonométricas no triângulo retângulo (SOHCAHTOA) e tabela dos notáveis (30°, 45°, 60°)',
      'Ciclo trigonométrico: radianos (π ↔ 180°), arcos, sinais por quadrante e sen²x + cos²x = 1',
      'Lei dos Senos (pares lado/ângulo oposto) e Lei dos Cossenos (dois lados e o ângulo entre eles)',
      'Função periódica f(x) = A + B · sen(Cx + D): valor médio A, amplitude |B| e imagem [A − |B|, A + |B|]',
      'Cálculo do período T = 2π ÷ |C| e identificação de seno vs. cosseno em gráficos de fenômenos cíclicos'
    ],
    formulas: [
      ['sen = O/H · cos = A/H · tg = O/A', 'SOHCAHTOA — vale apenas em triângulo retângulo'],
      ['a / sen A = b / sen B = c / sen C', 'Lei dos Senos (use com 2 ângulos e 1 lado)'],
      ['a² = b² + c² − 2bc · cos A', 'Lei dos Cossenos (use com 2 lados e ângulo entre eles)'],
      ['s = θ · R  (com θ em radianos)', 'comprimento de arco; 180° = π rad'],
      ['f(x) = A + B · sen(Cx + D)', 'médio = A · amplitude = |B| · período T = 2π ÷ |C|']
    ],
    napratica: 'Em funções trigonométricas no ENEM, você quase nunca precisa resolver equações longas: ler o máximo, o mínimo, o ponto inicial em x = 0 e o período T já elimina 4 das 5 alternativas.'
  },

  teoria: [
    {
      titulo: 'Triângulo retângulo (SOHCAHTOA) e ângulos notáveis',
      html: '<p>Em qualquer <b>triângulo retângulo</b>, a hipotenusa (H) é o lado oposto ao ângulo de 90°. Para um ângulo agudo θ, o cateto oposto (O) fica de frente para θ e o cateto adjacente (A) encosta em θ:</p>' +
        '<p class="q-eq">sen θ = O / H &nbsp;&nbsp;|&nbsp;&nbsp; cos θ = A / H &nbsp;&nbsp;|&nbsp;&nbsp; tg θ = O / A = sen θ / cos θ</p>' +
        '<table class="tab"><tr><th>Razão</th><th>30° (π/6)</th><th>45° (π/4)</th><th>60° (π/3)</th></tr>' +
        '<tr><td><b>sen</b></td><td>1/2</td><td>√2 / 2</td><td>√3 / 2</td></tr>' +
        '<tr><td><b>cos</b></td><td>√3 / 2</td><td>√2 / 2</td><td>1/2</td></tr>' +
        '<tr><td><b>tg</b></td><td>√3 / 3</td><td>1</td><td>√3</td></tr></table>' +
        '<div class="exemplo"><b>Como escolher sem errar.</b> Marque os dois lados envolvidos (o que você sabe e o que você quer descobrir): envolve oposto e hipotenusa → <b>seno</b>; adjacente e hipotenusa → <b>cosseno</b>; os dois catetos (sem hipotenusa) → <b>tangente</b>.</div>' +
        '<p>Dica de ouro: lembre que <b>tg 45° = 1</b> (catetos iguais!) e que em 30° o cateto oposto vale exatamente <b>metade da hipotenusa</b>.</p>',
      guarde: 'SOHCAHTOA só vale com ângulo de 90°. Identifique os dois lados envolvidos e escolha direto entre seno, cosseno e tangente.'
    },
    {
      titulo: 'Triângulos quaisquer e ciclo trigonométrico',
      html: '<p>Quando o triângulo <b>não</b> tem ângulo reto, abandone o SOHCAHTOA e escolha entre as duas leis gerais:</p>' +
        '<table class="tab"><tr><th>Ferramenta</th><th>Fórmula</th><th>Quando usar</th></tr>' +
        '<tr><td><b>Lei dos Senos</b></td><td>a / sen A = b / sen B = c / sen C = 2R</td><td>Você conhece 2 ângulos e 1 lado (lembre que A + B + C = 180°)</td></tr>' +
        '<tr><td><b>Lei dos Cossenos</b></td><td>a² = b² + c² − 2bc · cos A</td><td>Você conhece 2 lados e o ângulo entre eles (ou os 3 lados)</td></tr></table>' +
        '<p><b>Ciclo trigonométrico e radianos:</b> a circunferência de raio 1 tem comprimento 2π, logo <b>360° = 2π rad</b> e <b>180° = π rad</b>. Para um círculo de raio R, o arco de ângulo central θ (em radianos) mede <b>s = θ · R</b>.</p>' +
        '<div class="alerta"><b>Ângulo obtuso (entre 90° e 180°, 2º quadrante):</b> o <b>seno continua positivo</b> — sen(180° − α) = sen α — mas o <b>cosseno fica negativo</b> — cos(180° − α) = −cos α. Exemplo crucial: <b>cos 120° = −cos 60° = −1/2</b>. Na Lei dos Cossenos, o sinal negativo vira soma!</div>' +
        '<p>Vale sempre a <b>relação fundamental</b>: <b>sen²x + cos²x = 1</b>. Se o enunciado der sen x e o quadrante, você acha cos x na hora.</p>',
      guarde: 'Dois ângulos → Lei dos Senos. Dois lados + ângulo entre eles → Lei dos Cossenos. No 2º quadrante (90° a 180°), seno é positivo e cosseno é negativo.'
    },
    {
      titulo: 'Funções periódicas: f(x) = A + B · sen(Cx + D)',
      html: '<p>Todo fenômeno que oscila de forma regular (marés, rodas-gigantes, horas de luz solar, tensão alternada) pode ser descrito por <b>f(x) = A + B · sen(Cx + D)</b> ou por <b>f(x) = A + B · cos(Cx + D)</b>. Cada parâmetro tem um significado visual imediato no gráfico:</p>' +
        '<table class="tab"><tr><th>Parâmetro</th><th>Nome</th><th>Como ler direto do gráfico</th></tr>' +
        '<tr><td><b>A</b></td><td>Valor médio (eixo central)</td><td>A = (Máx + Mín) ÷ 2</td></tr>' +
        '<tr><td><b>|B|</b></td><td>Amplitude (meia altura)</td><td>|B| = (Máx − Mín) ÷ 2 &nbsp;→&nbsp; Imagem = [A − |B|, A + |B|]</td></tr>' +
        '<tr><td><b>C</b></td><td>Frequência angular</td><td>Período <b>T = 2π ÷ |C|</b> (tempo de 1 ciclo completo, de pico a pico)</td></tr>' +
        '<tr><td><b>sen vs. cos</b></td><td>Fase inicial (em x = 0)</td><td>Sem deslocamento (D = 0): <b>seno</b> parte do valor médio A; <b>cosseno</b> parte do máximo (se B &gt; 0) ou do mínimo (se B &lt; 0)</td></tr></table>' +
        '<div class="exemplo"><b>Leitura relâmpago.</b> Um gráfico oscila entre 10 °C (mínimo) e 30 °C (máximo), repetindo-se a cada 24 horas e partindo de 10 °C em t = 0.<br>' +
        '• A = (30 + 10)/2 = <b>20</b> · |B| = (30 − 10)/2 = <b>10</b>.<br>' +
        '• Como parte do mínimo em t = 0, usamos <b>−cos</b> (pois cos 0 = 1 → 20 − 10·1 = 10).<br>' +
        '• Período T = 24 → C = 2π/24 = <b>π/12</b>. Fórmula: <b>T(t) = 20 − 10 · cos(πt/12)</b>.</div>',
      guarde: 'Leia o gráfico nesta ordem: (1) médio A e amplitude |B|; (2) período T para achar C = 2π/T; (3) teste x = 0 para decidir entre +sen, −sen, +cos e −cos.'
    }
  ],

  dica: {
    itens: [
      ['Teste x = 0 e x = T/4 nas alternativas', 'Em questões que dão um gráfico e pedem a fórmula, substitua t = 0 e o instante do primeiro pico nas alternativas. Em menos de 30 segundos sobra apenas a correta.'],
      ['Amplitude é METADE da distância entre pico e vale', 'Se a maré vai de 1 m a 4 m, a variação total é 3 m, mas a amplitude B é 1,5 m (metade!). O distrator com o dobro da amplitude aparece em quase toda prova.'],
      ['Cuidado com a altura do observador', 'Em problemas de teodolito, pessoa olhando um prédio ou rampa sobre plataforma, o triângulo retângulo dá apenas a altura acima dos olhos. Some a altura do aparelho no final.'],
      ['Período divide 2π, não π', 'Para sen(Cx) e cos(Cx), o período é sempre T = 2π ÷ |C|. Dividir apenas π por |C| (esquecendo o 2) gera exatamente o distrator de metade do período.']
    ],
    mnemonico: 'Médio é a soma sobre 2; amplitude é a diferença sobre 2; período é 2π sobre C.',
    mnemonicoNota: 'Três contas de uma linha que desmontam qualquer gráfico trigonométrico.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um cabo de aço esticado de 24 m liga o topo de uma torre vertical de telecomunicação a um pino fixado no solo horizontal plano, formando um ângulo de 60° com o solo.</p><p>Adotando √3 ≈ 1,7, a altura aproximada dessa torre, em metro, é</p>',
        alternativas: { A: '12,0', B: '14,1', C: '16,8', D: '20,4', E: '40,8' },
        correta: 'D'
      },
      passos: [
        'Desenhe o triângulo retângulo: o cabo de 24 m é a <b>hipotenusa</b> e a altura <i>h</i> da torre é o <b>cateto oposto</b> ao ângulo de 60°.',
        'Cateto oposto e hipotenusa → use <b>seno</b>: sen 60° = h / 24.',
        'Substitua sen 60° = √3 / 2: √3 / 2 = h / 24 → h = 12√3.',
        'Use a aproximação fornecida: h ≈ 12 × 1,7 = <b>20,4 m</b>.'
      ],
      atalho: 'A alternativa A (12,0) usa cos 60° = 1/2 (calcula a distância horizontal no chão, não a altura). A alternativa E (40,8 = 24 × 1,7) aplica tg 60° usando a hipotenusa como se fosse cateto.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>A altura <i>h</i>, em metro, de uma cabine de roda-gigante em relação ao solo, decorridos <i>t</i> segundos do início do giro, é modelada pela função:</p><p class="q-eq">h(t) = 17 − 15 · cos((π / 30) · t)</p><p>A altura máxima atingida pela cabine e o tempo necessário para que ela complete uma volta inteira são, respectivamente,</p>',
        alternativas: { A: '15 m e 30 s', B: '17 m e 60 s', C: '30 m e 30 s', D: '32 m e 30 s', E: '32 m e 60 s' },
        correta: 'E'
      },
      passos: [
        'O cosseno varia entre <b>−1</b> e <b>+1</b>. Como há um sinal negativo na frente de 15, o máximo de <i>h(t)</i> ocorre quando <b>cos = −1</b>.',
        'Altura máxima: h<sub>máx</sub> = 17 − 15 · (−1) = 17 + 15 = <b>32 m</b> (e a mínima de embarque em t = 0 é 17 − 15 = 2 m).',
        'Calcule o período com C = π/30: T = 2π ÷ (π/30) = 2π × (30/π) = <b>60 s</b>.'
      ],
      atalho: 'A alternativa D (32 m e 30 s) pega quem acha o máximo certo, mas divide π por π/30 em vez de 2π. E repare: o diâmetro da roda-gigante é 2 × 15 = 30 m, elevado a 2 m do chão.'
    }
  ],

  pegadinhas: [
    ['Usar SOHCAHTOA em triângulo que não é retângulo', 'Antes de escrever sen = O/H, confira se existe mesmo um ângulo de 90°. Sem ângulo reto, você precisa da Lei dos Senos ou da Lei dos Cossenos (ou traçar uma altura para criar dois triângulos retângulos).'],
    ['Esquecer o sinal negativo do cosseno de ângulo obtuso', 'Na Lei dos Cossenos com ângulo de 120°, 135° ou 150°, cos A é negativo. O termo −2bc · cos A vira uma SOMA. Esquecer esse sinal encolhe drasticamente o lado oposto ao maior ângulo.'],
    ['Confundir amplitude com variação total (Máx − Mín)', 'Se uma onda vai de 1 m a 4 m, a amplitude é (4 − 1)/2 = 1,5 m, e o valor médio é (4 + 1)/2 = 2,5 m. Usar 3 m como amplitude gera uma onda que iria de −0,5 m a 5,5 m.'],
    ['Esquecer de converter graus em radianos no comprimento de arco', 'A fórmula s = θ · R exige θ em radianos. Se o ângulo está em graus (ex.: 120°), converta primeiro (120° = 2π/3 rad) ou use regra de três com 360° ↔ 2πR.']
  ],

  checagem: [
    'O triângulo tem mesmo ângulo de 90°, ou preciso da Lei dos Senos / Cossenos?',
    'Se há ângulo obtuso na Lei dos Cossenos, coloquei o sinal negativo no cosseno?',
    'Na função periódica, conferi A = (Máx + Mín)/2, |B| = (Máx − Mín)/2 e T = 2π/|C|?',
    'Testei t = 0 na alternativa escolhida para confirmar se bate com o gráfico?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um topógrafo posiciona um teodolito a 1,6 m de altura em relação ao solo horizontal plano e a 40 m de distância horizontal da base de um edifício vertical. Ao mirar o ponto mais alto do edifício, o aparelho registra um ângulo de elevação de 45° em relação à linha horizontal.</p><p>Qual é a altura total desse edifício, em metro?</p>',
      alternativas: { A: '21,6', B: '28,3', C: '38,4', D: '40,0', E: '41,6' },
      correta: 'E',
      comentario: 'No triângulo retângulo formado acima da linha do teodolito, o cateto adjacente a 45° vale 40 m e o cateto oposto é a altura Δh acima do aparelho: tg 45° = Δh / 40 → 1 = Δh / 40 → Δh = 40 m. Somando a altura do teodolito em relação ao solo: H = 40 + 1,6 = 41,6 m. A letra D (40,0) esquece de somar a altura do aparelho e a C (38,4) subtrai 1,6 em vez de somar.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Uma praça possui uma pista de caminhada perfeitamente circular com 90 m de raio. Durante um treino, um corredor percorre um arco dessa pista correspondente a um ângulo central de 2π/3 radianos.</p><p>Adotando π = 3,14, a distância percorrida pelo corredor, em metro, foi igual a</p>',
      alternativas: { A: '94,2', B: '188,4', C: '282,6', D: '376,8', E: '565,2' },
      correta: 'B',
      comentario: 'Com o ângulo central em radianos, o comprimento do arco é s = θ · R = (2π/3) × 90 = 60π m. Usando π = 3,14: s = 60 × 3,14 = 188,4 m. Também é possível notar que 2π/3 rad = 120° = 1/3 de volta, logo s = (1/3) × 2π(90) = 60π = 188,4 m. A letra A (94,2 = 30π) esquece o fator 2 e a E (565,2 = 180π) calcula a circunferência completa.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Dois navios partem simultaneamente de um mesmo porto P em trajetórias retilíneas que formam entre si um ângulo de 120°. Após um intervalo de tempo, o primeiro navio percorreu 3 km e o segundo percorreu 5 km.</p><p>Nesse instante, a distância em linha reta entre os dois navios, em quilômetro, é igual a</p>',
      alternativas: { A: '√19', B: '√34', C: '7', D: '8', E: '10' },
      correta: 'C',
      comentario: 'Conhecemos dois lados (3 e 5) e o ângulo entre eles (120°): aplique a Lei dos Cossenos. Como 120° está no 2º quadrante, cos 120° = −cos 60° = −1/2. Logo: d² = 3² + 5² − 2 · 3 · 5 · (−1/2) = 9 + 25 + 15 = 49 → d = √49 = 7 km. A letra A (√19) erra o sinal do cosseno (subtrai 15 em vez de somar), a B (√34) aplica Pitágoras sem ângulo reto e a D (8) soma diretamente 3 + 5.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para determinar a distância entre um ponto B, em uma margem de um rio, e uma árvore C localizada na margem oposta, uma equipe marcou um ponto A na mesma margem de B, a 60 m de distância dele. No triângulo ABC, os ângulos internos medidos nos vértices A e B foram, respectivamente, 45° e 105°.</p><p>A distância, em metro, entre o ponto B e a árvore C é igual a</p>',
      alternativas: { A: '30', B: '30√2', C: '30√3', D: '60√2', E: '120√2' },
      correta: 'D',
      comentario: 'Primeiro encontre o terceiro ângulo: C = 180° − (45° + 105°) = 30°. O lado AB = 60 m opõe-se ao ângulo C = 30°, e o lado procurado BC = x opõe-se ao ângulo A = 45°. Pela Lei dos Senos: x / sen 45° = 60 / sen 30° → x / (√2/2) = 60 / (1/2) → x / (√2/2) = 120 → x = 60√2 m. A letra B (30√2) aplica SOHCAHTOA indevidamente como se o triângulo fosse retângulo e a E (120√2) esquece o denominador 2 de √2/2.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma estação oceanográfica monitorou a altura <i>h</i> da maré (em metro) em um porto durante 24 horas, obtendo o comportamento periódico representado no gráfico abaixo.</p><p>Qual função trigonométrica modela corretamente a altura <i>h(t)</i> da maré em função do tempo <i>t</i> (em hora) nesse intervalo?</p>',
      grafico: {
        tipo: 'line',
        suave: true,
        titulo: 'Altura da maré no porto ao longo de 24 horas',
        xLabel: 'Tempo t (horas)',
        yLabel: 'Altura h (metros)',
        zero: true,
        x: ['0h', '3h', '6h', '9h', '12h', '15h', '18h', '21h', '24h'],
        y: [2.5, 4.0, 2.5, 1.0, 2.5, 4.0, 2.5, 1.0, 2.5]
      },
      alternativas: {
        A: 'h(t) = 2,5 + 1,5 · sen((π / 6) · t)',
        B: 'h(t) = 2,5 + 1,5 · sen((π / 12) · t)',
        C: 'h(t) = 2,5 + 3,0 · sen((π / 6) · t)',
        D: 'h(t) = 2,5 + 1,5 · cos((π / 6) · t)',
        E: 'h(t) = 1,5 + 2,5 · sen((π / 6) · t)'
      },
      correta: 'A',
      comentario: 'Pelo gráfico, o valor máximo é 4,0 m e o mínimo é 1,0 m. Logo: valor médio A = (4,0 + 1,0)/2 = 2,5 e amplitude B = (4,0 − 1,0)/2 = 1,5. Em t = 0, a altura parte do valor médio (2,5 m) e sobe até 4,0 m em t = 3 h, padrão exato de +sen (elimina D, cujo cosseno começaria em 4,0 m). O ciclo completa uma volta inteira em T = 12 h (de 0 h a 12 h, ou de pico em 3 h a pico em 15 h), então C = 2π / 12 = π/6 (elimina B, que erra o período para 24 h). A letra C confunde amplitude com variação total (3,0 m) e a E troca A por B.'
    }
  ]
};
