/* Missão · Física 04 · Cinemática e dinâmica
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-04'] = {
  id: 'fis-04',
  materia: 'fis',
  titulo: 'Cinemática e dinâmica',
  gancho: 'Como as coisas se movem, e o que faz elas mudarem de ideia.',
  minutos: 40,

  abertura: {
    incidencia: 'O ENEM cobra mais comparação do que fórmula isolada; dinâmica e colisão caem mais que cinemática pura',
    porque: 'A pergunta costuma ser se a força foi maior ou menor, se o tempo foi mais longo ou mais curto, qual figura representa a trajetória. O cenário é quase sempre trânsito, esporte, obra ou acidente.',
    estudar: [
      'Impulso e colisão, o recorte que a prova mais gosta',
      'As três leis de Newton, principalmente a inércia em acidente',
      'Atrito estático e cinético, com o diagrama de forças',
      'Lançamento vertical e o que acontece no ponto mais alto',
      'MRU e MRUV combinados na mesma questão'
    ],
    formulas: [
      ['v² = v₀² + 2 · a · Δs', 'Torricelli, quando o tempo não aparece'],
      ['F = m · a', 'segunda lei de Newton'],
      ['I = F · Δt = Δ(m · v)', 'impulso']
    ],
    napratica: 'Uma ideia resolve air bag, capacete, zona de deformação de carro e colchão de salto em altura: para a mesma variação de velocidade, alongar o tempo de contato reduz a força média.'
  },

  teoria: [
    {
      titulo: 'Movimento uniforme, acelerado e a queda',
      html: '<p><b>Movimento uniforme:</b> velocidade constante, s = s₀ + v · t.</p>' +
        '<p><b>Uniformemente variado:</b> aceleração constante. v = v₀ + a · t; s = s₀ + v₀ · t + a · t²/2; e <b>Torricelli</b>, v² = v₀² + 2 · a · Δs, que liga velocidade e distância sem passar pelo tempo.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Um trem parte do repouso a 0,5 m/s² até 15 m/s: leva 30 s e percorre 15² ÷ (2 × 0,5) = 225 m. Depois segue em movimento uniforme. Questão de trânsito costuma somar os dois trechos.</div>' +
        '<p><b>Conversão:</b> km/h ÷ 3,6 = m/s.</p>' +
        '<p><b>Queda e lançamento vertical:</b> todo corpo cai com cerca de 10 m/s², sem depender da massa (desprezando o ar). No lançamento para cima, a aceleração continua 10 m/s² para baixo <b>inclusive no ponto mais alto</b>. Uma pedra lançada a 20 m/s leva 2 s para chegar ao topo, sobe 20 m e volta 4 s depois.</p>',
      guarde: 'Velocidade zero não é aceleração zero. No ponto mais alto a velocidade é nula e a aceleração continua sendo a da gravidade, para baixo.'
    },
    {
      titulo: 'Leis de Newton, atrito e diagrama de forças',
      html: '<p><b>1ª lei (inércia):</b> sem força resultante, o corpo mantém o estado. O passageiro vai para a frente na freada porque o carro parou e ele continuou: é para isso que existe o cinto.</p>' +
        '<p><b>2ª lei:</b> F = m · a. Um carrinho de 4 kg com 12 N acelera a 3 m/s².</p>' +
        '<p><b>3ª lei:</b> ação e reação têm mesma intensidade e sentidos opostos, mas agem em <b>corpos diferentes</b>, e por isso nunca se cancelam.</p>' +
        '<p><b>Atrito:</b> F<sub>at</sub> = μ · N, sempre contra o escorregamento. O estático se ajusta até um máximo; o cinético age quando já escorrega. Uma caixa de 20 kg com μ<sub>e</sub> = 0,4 precisa de 80 N para começar a se mover; com 60 N, o atrito responde com 60 N e nada se move.</p>' +
        '<table class="tab"><tr><th>Força</th><th>De onde sai</th></tr>' +
        '<tr><td>Peso</td><td>centro de massa, para baixo</td></tr>' +
        '<tr><td>Normal</td><td>ponto de contato, perpendicular à superfície</td></tr>' +
        '<tr><td>Atrito</td><td>ponto de contato, paralelo à superfície</td></tr></table>',
      guarde: 'Peso no centro de massa; normal e atrito no ponto de contato. A prova erra justamente nas origens das setas.'
    },
    {
      titulo: 'Impulso, colisão e dois movimentos juntos',
      html: '<p><b>Quantidade de movimento:</b> p = m · v. <b>Impulso:</b> I = F · Δt = Δ(m · v). Fixada a variação de velocidade, <b>força e tempo são inversamente proporcionais</b>.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Uma bola de 0,6 kg a 8 m/s para nas mãos: Δp = 4,8 kg·m/s. Em 0,05 s, a força média é 96 N; recuando as mãos e estendendo para 0,2 s, cai para 24 N.</div>' +
        '<p><b>Conservação na colisão:</b> sem força externa relevante, Σp<sub>antes</sub> = Σp<sub>depois</sub>. Um carrinho de 3 kg a 4 m/s bate num de 1 kg parado e seguem juntos: 12 ÷ 4 = 3 m/s. A quantidade de movimento se conservou; a energia cinética não (virou deformação e calor).</p>' +
        '<p><b>Lançamento horizontal:</b> na horizontal a velocidade não muda; na vertical o corpo cai como se tivesse sido solto. A trajetória é uma curva que começa horizontal e vai ficando cada vez mais inclinada.</p>',
      guarde: 'Mesmo impulso, mais tempo, menos força. Na colisão em que os corpos grudam, a quantidade de movimento se conserva e a energia mecânica se perde.'
    }
  ],

  dica: {
    itens: [
      ['Mais tempo de colisão, menos força', 'Air bag, capacete, barreira e colchão saem dessa frase. Alternativa que diz que a colisão mais demorada gera força maior está invertida.'],
      ['No topo, a velocidade zera e a aceleração não', 'Alternativa que zera a aceleração ali está errada.'],
      ['Sem tempo no enunciado, comece por Torricelli', 'Velocidade e distância sem tempo: v² = v₀² + 2 · a · Δs resolve em uma linha.'],
      ['Divida por 3,6 antes de qualquer conta', 'Converta km/h para m/s na primeira linha do rascunho.']
    ],
    mnemonico: 'Mesmo impulso, mais tempo, menos força.',
    mnemonicoNota: 'Todo equipamento de proteção do mundo é uma aplicação dessa frase.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>Você foi contratado para sincronizar os quatro semáforos de uma avenida, indicados pelas letras O, A, B e C, nessa ordem e separados por uma distância de 500 m entre um e outro. Segundo os dados estatísticos da companhia controladora de trânsito, um veículo, que está inicialmente parado no semáforo O, tipicamente parte com aceleração constante de 1 m s⁻² até atingir a velocidade de 72 km h⁻¹ e, a partir daí, prossegue com velocidade constante. Você deve ajustar os semáforos A, B e C de modo que eles mudem para a cor verde quando o veículo estiver a 100 m de cruzá-los, para que ele não tenha que reduzir a velocidade em nenhum momento.</p><p>Considerando essas condições, aproximadamente quanto tempo depois da abertura do semáforo O os semáforos A, B e C devem abrir, respectivamente?</p>',
        alternativas: { A: '20 s, 45 s e 70 s.', B: '25 s, 50 s e 75 s.', C: '28 s, 42 s e 53 s.', D: '30 s, 55 s e 80 s.', E: '35 s, 60 s e 85 s.' },
        correta: 'D'
      },
      passos: [
        'Converta: 72 km/h ÷ 3,6 = <b>20 m/s</b>.',
        'Fase acelerada: t = 20 ÷ 1 = <b>20 s</b>, e Δs = 20² ÷ (2 × 1) = <b>200 m</b>.',
        'A fica a 500 m, e deve abrir quando o carro estiver a 100 m: no ponto <b>400 m</b>. Os últimos 200 m custam 200 ÷ 20 = 10 s. t<sub>A</sub> = <b>30 s</b>.',
        'B abre no ponto 900 m: 20 + 700/20 = <b>55 s</b>. C abre no ponto 1 400 m: 20 + 1 200/20 = <b>80 s</b>.'
      ],
      atalho: 'Depois do primeiro semáforo o carro está em movimento uniforme, e cada 500 m custa 500 ÷ 20 = 25 s. Só a alternativa D tem intervalos de 25 s entre os três valores.'
    },
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>Em qualquer obra de construção civil é fundamental a utilização de equipamentos de proteção individual, tal como capacetes. Por exemplo, a queda livre de um tijolo de massa 2,5 kg de uma altura de 5 m, cujo impacto contra um capacete pode durar até 0,5 s, resulta em uma força impulsiva média maior do que o peso do tijolo. Suponha que a aceleração gravitacional seja 10 m s⁻² e que o efeito de resistência do ar seja desprezível.</p><p>A força impulsiva média gerada por esse impacto equivale ao peso de quantos tijolos iguais?</p>',
        alternativas: { A: '2', B: '5', C: '10', D: '20', E: '50' },
        correta: 'A'
      },
      passos: [
        'Velocidade na chegada, por Torricelli: v² = 2 × 10 × 5 = 100, logo <b>v = 10 m/s</b>.',
        'Quantidade de movimento: 2,5 × 10 = <b>25 kg·m/s</b>.',
        'O tijolo para em 0,5 s: F = 25 ÷ 0,5 = <b>50 N</b>.',
        'Peso de um tijolo: 2,5 × 10 = 25 N. 50 ÷ 25 = <b>2 tijolos</b>.'
      ],
      atalho: 'A massa aparece nos dois lados e se cancela: a resposta é v ÷ (g · Δt) = 10 ÷ (10 × 0,5) = 2. Um capacete rígido encurtaria o contato e multiplicaria a força, e é por isso que ele tem amortecimento interno.'
    }
  ],

  pegadinhas: [
    ['Achar que velocidade zero é aceleração zero', 'No ponto mais alto a aceleração da gravidade continua inteira. Parado por um instante é diferente de livre de forças.'],
    ['Inverter tempo e força na colisão', 'Colisão mais demorada produz força média menor. A versão invertida soa plausível e é o oposto da Física.'],
    ['Desenhar o peso no ponto de contato', 'Várias alternativas trazem as setas certas com origens trocadas. Confira a origem, e não só a direção.'],
    ['Lançamento horizontal com reta ou com canto vivo', 'A trajetória é uma curva que vai ficando mais íngreme. Reta inclinada ignora a aceleração; ângulo reto é coisa de desenho animado.']
  ],
  checagem: [
    'Converti km/h para m/s antes da conta?',
    'O enunciado tem tempo? Se não, comecei por Torricelli?',
    'Na colisão: mesma variação de velocidade? Então mais tempo, menos força.',
    'No diagrama: cada seta sai do lugar certo?'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Um professor lança uma esfera verticalmente para cima, a qual retorna, depois de alguns segundos, ao ponto de lançamento. Em seguida, lista em um quadro todas as possibilidades para as grandezas cinemáticas.</p><table class="q-tab"><tr><th>Grandeza</th><th>Módulo</th><th>Sentido</th></tr><tr><td rowspan="2">Velocidade</td><td>v ≠ 0</td><td>para cima ou para baixo</td></tr><tr><td>v = 0</td><td>indefinido*</td></tr><tr><td rowspan="2">Aceleração</td><td>a ≠ 0</td><td>para cima ou para baixo</td></tr><tr><td>a = 0</td><td>indefinido*</td></tr></table><p class="q-fonte">*Grandezas com módulo nulo não têm sentido definido.</p><p>Ele solicita aos alunos que analisem as grandezas cinemáticas no instante em que a esfera atinge a altura máxima, escolhendo uma combinação para os módulos e sentidos da velocidade e da aceleração.</p><p>A escolha que corresponde à combinação correta é</p>',
      alternativas: { A: 'v = 0 e a ≠ 0 para cima.', B: 'v ≠ 0 para cima e a = 0.', C: 'v = 0 e a ≠ 0 para baixo.', D: 'v ≠ 0 para cima e a ≠ 0 para cima.', E: 'v ≠ 0 para baixo e a ≠ 0 para baixo.' },
      correta: 'C',
      comentario: 'Na altura máxima a esfera parou de subir e ainda não começou a descer: v = 0. A gravidade age o tempo todo: a = 10 m/s² para baixo. É ela que faz a esfera voltar.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Em um autódromo, os carros podem derrapar em uma curva e bater na parede de proteção. Para diminuir o impacto de uma batida, pode-se colocar na parede uma barreira de pneus, isso faz com que a colisão seja mais demorada e o carro retorne com velocidade reduzida. Outra opção é colocar uma barreira de blocos de um material que se deforma, tornando-a tão demorada quanto a colisão com os pneus, mas que não permite a volta do carro após a colisão.</p><p>Comparando as duas situações, como ficam a força média exercida sobre o carro e a energia mecânica dissipada?</p>',
      alternativas: {
        A: 'A força é maior na colisão com a barreira de pneus, e a energia dissipada é maior na colisão com a barreira de blocos.',
        B: 'A força é maior na colisão com a barreira de blocos, e a energia dissipada é maior na colisão com a barreira de pneus.',
        C: 'A força é maior na colisão com a barreira de blocos, e a energia dissipada é a mesma nas duas situações.',
        D: 'A força é maior na colisão com a barreira de pneus, e a energia dissipada é maior na colisão com a barreira de pneus.',
        E: 'A força é maior na colisão com a barreira de blocos, e a energia dissipada é maior na colisão com a barreira de blocos.'
      },
      correta: 'A',
      comentario: 'As colisões duram o mesmo tempo, então tem força maior a que produz maior variação de quantidade de movimento. Com os pneus o carro inverte o sentido da velocidade (variação maior); nos blocos, só para. Já a energia dissipada é maior nos blocos, onde toda a energia cinética se perde.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em um depósito, um funcionário tenta empurrar um caixote de massa 50 kg em repouso sobre um piso horizontal plano, cujo coeficiente de atrito estático é 0,40 e o coeficiente de atrito cinético é 0,30. Inicialmente, ele aplica sozinho uma força horizontal de 150 N. Em seguida, com a ajuda de um colega, aplicam juntos uma força horizontal de 250 N no mesmo sentido.</p><p>Considerando g = 10 m/s², quais são, respectivamente, a intensidade da força de atrito no primeiro momento e a aceleração adquirida pelo caixote no segundo momento?</p>',
      alternativas: {
        A: '200 N e 1,0 m/s².',
        B: '150 N e 2,0 m/s².',
        C: '200 N e 2,0 m/s².',
        D: '150 N e 1,0 m/s².',
        E: '150 N e 5,0 m/s².'
      },
      correta: 'B',
      comentario: 'A normal vale N = m · g = 50 × 10 = 500 N, logo o atrito estático máximo é F_e,máx = 0,40 × 500 = 200 N. Como 150 N é menor que 200 N, o caixote não se move e o atrito estático responde com exatamente 150 N (A e C caem na pegadinha de usar o valor máximo). Com 250 N, o caixote entra em movimento e passa a atuar o atrito cinético: F_c = 0,30 × 500 = 150 N. A resultante é 250 − 150 = 100 N e a aceleração vale a = 100 ÷ 50 = 2,0 m/s².'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em um teste operacional de transporte ferroviário urbano, um metrô parte do repouso de uma estação, acelera uniformemente até atingir sua velocidade de cruzeiro, mantém essa velocidade constante por um trecho e, em seguida, freia uniformemente até parar na estação seguinte. O gráfico apresenta a velocidade escalar do metrô em função do tempo durante todo o trajeto entre as duas estações.</p><p>A distância percorrida entre as estações e a velocidade escalar média do metrô nesse trajeto são, respectivamente,</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Velocidade escalar do metrô entre duas estações',
        xLabel: 'Tempo t (s)',
        yLabel: 'Velocidade v (m/s)',
        x: [0, 10, 20, 30, 40, 50, 60, 70, 80],
        y: [0, 10, 20, 20, 20, 20, 20, 10, 0]
      },
      alternativas: {
        A: '800 m e 10 m/s.',
        B: '1 000 m e 12,5 m/s.',
        C: '1 200 m e 20 m/s.',
        D: '1 200 m e 15 m/s.',
        E: '1 600 m e 20 m/s.'
      },
      correta: 'D',
      comentario: 'No gráfico v × t, a distância percorrida corresponde à área sob a curva (um trapézio de base maior 80 s, base menor 40 s e altura 20 m/s): Δs = (80 + 40) × 20 ÷ 2 = 1 200 m (ou 200 m na aceleração + 800 m no trecho constante + 200 m na frenagem). A velocidade média é v_m = 1 200 ÷ 80 = 15 m/s. A alternativa E calcula o retângulo inteiro 80 × 20, e C confunde velocidade média com a velocidade máxima.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em uma rodovia plana e seca, um automóvel de massa 1 200 kg trafegava a 72 km/h quando colidiu na traseira de um utilitário de massa 1 800 kg que estava parado em um congestionamento. Com o impacto, os dois veículos ficaram engatados e deslizaram juntos sobre o asfalto até pararem completamente, sob ação de uma desaceleração constante de módulo 4,0 m/s².</p><p>Desprezando forças externas durante o curtíssimo intervalo da colisão, qual foi a velocidade do conjunto imediatamente após o impacto e qual a distância percorrida pelos veículos engatados até pararem?</p>',
      alternativas: {
        A: '20 m/s e 50 m.',
        B: '12 m/s e 18 m.',
        C: '10 m/s e 12,5 m.',
        D: '8,0 m/s e 16 m.',
        E: '8,0 m/s e 8,0 m.'
      },
      correta: 'E',
      comentario: 'Primeiro converta a velocidade: 72 km/h ÷ 3,6 = 20 m/s. Pela conservação da quantidade de movimento na colisão inelástica: 1 200 × 20 = (1 200 + 1 800) · v ⇒ 24 000 = 3 000 · v ⇒ v = 8,0 m/s. Na frenagem até parar (v_f = 0), por Torricelli: 0² = 8,0² + 2 · (−4,0) · Δs ⇒ 8 · Δs = 64 ⇒ Δs = 8,0 m. A alternativa D esquece o fator 2 na equação de Torricelli, e C faz a média simples das velocidades.'
    }
  ]
};
