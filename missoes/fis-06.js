/* Missão · Física 06 · Energia, trabalho e potência
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-06'] = {
  id: 'fis-06',
  materia: 'fis',
  titulo: 'Energia, trabalho e potência',
  gancho: 'A moeda única com que a Física paga todas as contas.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto que a prova usa para fazer todos os outros conversarem',
    porque: 'O enunciado fala de um painel solar, um motor, uma geladeira ou um voo, e a pergunta exige converter uma forma de energia em outra e acompanhar quanto se perde no caminho. Circuito, calor, onda, movimento e pressão reaparecem aqui sob uma ideia só.',
    estudar: [
      'Rendimento, o conceito mais cobrado do assunto',
      'Potência, e a diferença entre ela e energia',
      'Conservação, mesmo quando parece que a energia sumiu',
      'Conversão de unidades, onde mora a maioria dos erros',
      'Trabalho, a ponte entre força e energia'
    ],
    formulas: [
      ['E<sub>c</sub> = m · v²/2 · E<sub>p</sub> = m · g · h', 'energia cinética e potencial'],
      ['P = E / Δt', 'potência'],
      ['η = E<sub>útil</sub> / E<sub>total</sub>', 'rendimento, sempre menor que 1']
    ],
    napratica: 'Nenhum aparelho entrega tudo o que recebe. Quando o enunciado dá duas potências ou duas energias, quase sempre ele quer a razão entre elas, que é o rendimento.'
  },

  teoria: [
    {
      titulo: 'Trabalho, energia cinética e potencial',
      html: '<p><b>Trabalho:</b> W = F · d, quando a força tem a direção do deslocamento. Força <b>perpendicular</b> ao movimento não realiza trabalho; força contrária (como o atrito) realiza trabalho negativo.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Empurrar uma caixa com 25 N por 4 m: 100 J. Se o atrito também vale 25 N, ele realiza −100 J, e a caixa anda em velocidade constante.</div>' +
        '<p><b>Energia cinética:</b> E<sub>c</sub> = m · v²/2. A velocidade entra <b>ao quadrado</b>: 2 kg a 6 m/s têm 36 J; a 12 m/s, 144 J. É por isso que a distância de frenagem cresce tanto com a velocidade.</p>' +
        '<p><b>Energia potencial gravitacional:</b> E<sub>p</sub> = m · g · h, medida a partir de um nível que você escolhe. O que tem significado físico é a <b>diferença</b> entre duas posições.</p>',
      guarde: 'Força perpendicular não realiza trabalho. E a energia cinética cresce com o quadrado da velocidade.'
    },
    {
      titulo: 'Conservação e a energia que parece sumir',
      html: '<p>Sem atrito nem outra força dissipativa, <b>E<sub>c</sub> + E<sub>p</sub> = constante</b>: o corpo que desce troca altura por velocidade.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Um bloco solto de 1,8 m: m · g · h = m · v²/2. A massa cancela, e v² = 2 × 10 × 1,8 = 36, v = 6 m/s.</div>' +
        '<p>Quando a questão não pergunta o tempo e o movimento envolve subir ou descer, começar pela energia evita toda a cinemática.</p>' +
        '<table class="tab"><tr><th>Princípio</th><th>Quando vale</th></tr>' +
        '<tr><td>Conservação da energia mecânica</td><td>só sem forças dissipativas</td></tr>' +
        '<tr><td>Conservação da energia total</td><td>sempre</td></tr></table>' +
        '<p>Com atrito, resistência do ar ou deformação, parte da energia vira calor espalhado. Ela não desaparece: deixa de estar disponível como movimento ou altura. A quantidade se conserva; a <b>qualidade</b> cai (segunda lei da termodinâmica).</p>',
      guarde: 'Energia nunca some. Quando parece que sumiu, ela virou calor no ambiente, e a conta fecha somando essa parcela.'
    },
    {
      titulo: 'Potência, rendimento e a conta de luz',
      html: '<p><b>Potência:</b> P = E / Δt, em watt (joule por segundo). Um guincho eleva 200 kg a 3 m em 20 s: 6 000 J e 300 W. Em 10 s, o mesmo trabalho com 600 W.</p>' +
        '<p><b>Rendimento:</b> η = E<sub>útil</sub> / E<sub>total</sub>. Recebe 1 200 J, entrega 480 J: 40%, e os 720 J restantes viram calor.</p>' +
        '<div class="alerta"><b>Rendimentos em cadeia se multiplicam.</b> 50% seguido de 60% dá 0,50 × 0,60 = 30%, menos que o pior dos dois. Nunca some nem tire média.</div>' +
        '<p><b>Comparar tecnologias exige comparar a energia útil</b>, e não a armazenada: uma fonte que guarda muito mais energia pode entregar menos movimento se o rendimento dela for baixo.</p>' +
        '<p><b>Conta de luz:</b> E = P · Δt em kWh. 800 W, 3 horas por dia, 30 dias: 0,8 × 3 × 30 = 72 kWh.</p>',
      guarde: 'Duas etapas de 50% cada não dão 50% no conjunto: dão 25%.'
    }
  ],

  dica: {
    itens: [
      ['Duas energias no enunciado pedem uma razão', 'Energia que entra e energia que sai: escreva a divisão antes de qualquer outra coisa.'],
      ['Rendimentos em série se multiplicam', 'Se o resultado deu maior que o pior rendimento, a operação está errada.'],
      ['A massa se cancela em queda sem atrito', 'Se o enunciado deu a massa e ela não é pedida, desconfie que é dado supérfluo.'],
      ['Confira a ordem de grandeza', 'Chuveiro na casa dos milhares de watt, LED nas unidades, motor comum com rendimento entre 20% e 40%.']
    ],
    mnemonico: 'A energia não some: ela muda de forma e perde qualidade.',
    mnemonicoNota: 'Toda transformação real deixa uma parte como calor que não se reaproveita.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2023 · reaplicação',
        enunciado: '<p>As baterias de lítio para carros elétricos são capazes de armazenar cerca de 700 Wh de energia em um volume de 1 L, enquanto a combustão de 1 L de etanol hidratado em um motor a combustão disponibiliza 6 300 Wh de energia. Os motores a combustão têm uma eficiência baixa, com apenas 30% da energia do combustível sendo transformada em movimento. Já os motores elétricos apresentam eficiência três vezes maior. Para estudar a viabilidade de se utilizar a mesma plataforma de um carro movido a álcool, com tanque de 40 L de combustível, para a produção de modelos elétricos, uma equipe de engenharia precisa estimar o volume da bateria de lítio que corresponda, no carro elétrico, à mesma quantidade energética desse carro a álcool.</p><p>O volume aproximado, em litro, da bateria de lítio a ser utilizada é</p>',
        alternativas: { A: '36', B: '120', C: '360', D: '400', E: '1 080' },
        correta: 'B'
      },
      passos: [
        'O que precisa ser igual nos dois carros é a <b>energia útil</b>, a que vira movimento.',
        'Tanque de álcool: 40 × 6 300 = 252 000 Wh. Útil a 30%: <b>75 600 Wh</b>.',
        'Motor elétrico: 3 × 30% = <b>90%</b>. A bateria precisa guardar 75 600 ÷ 0,90 = <b>84 000 Wh</b>.',
        'Volume: 84 000 ÷ 700 = <b>120 L</b>.'
      ],
      atalho: 'O etanol guarda 9 vezes mais energia por litro, e o motor elétrico aproveita 3 vezes melhor: sobra um fator 3. A bateria precisa de 3 × 40 = 120 L. A alternativa E (1 080) esquece as eficiências; a C (360) aplica só uma delas.'
    },
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p>Em 2017, foi inaugurado, no estado da Bahia, o Parque Solar Lapa, composto por duas usinas (Bom Jesus da Lapa e Lapa) e capaz de gerar cerca de 300 GWh de energia por ano. Considere que cada usina apresente potência igual a 75 MW, com o parque totalizando uma potência instalada de 150 MW. Considere ainda que a irradiância solar média é de 1 500 W/m² e que a eficiência dos painéis é de 20%.</p><p>Nessas condições, a área total dos painéis solares que compõem o Parque Solar Lapa é mais próxima de:</p>',
        alternativas: { A: '1 000 000 m²', B: '500 000 m²', C: '250 000 m²', D: '100 000 m²', E: '20 000 m²' },
        correta: 'B'
      },
      passos: [
        'Irradiância é potência por área: chegam 1 500 W em cada m².',
        'Só 20% vira eletricidade: 0,20 × 1 500 = <b>300 W/m²</b>.',
        'Potência total: 150 MW = <b>1,5 × 10⁸ W</b>.',
        'Área: 1,5 × 10⁸ ÷ 300 = <b>5 × 10⁵ m²</b>.'
      ],
      atalho: 'Os 300 GWh por ano não entram: são energia, e a área é dimensionada pela potência. Misturar as duas grandezas é o erro que a questão espera.'
    }
  ],

  pegadinhas: [
    ['Comparar energia armazenada em vez de útil', 'Duas tecnologias só se comparam depois de aplicar o rendimento de cada uma. A alternativa sem eficiências é a mais fácil de calcular, e por isso atrai.'],
    ['Somar ou tirar média de rendimentos em série', 'Etapas de conversão multiplicam as frações. A média dá um número plausível e errado.'],
    ['Confundir energia com potência', 'Potência é watt; energia é joule ou kWh. O enunciado que dá as duas costuma oferecer o resultado da errada.'],
    ['Achar que a energia dissipada deixou de existir', 'Alternativa que fala em perda de energia total contraria a conservação. O que se perde é a disponibilidade.']
  ],
  checagem: [
    'Comparei energia útil, e não armazenada?',
    'Multipliquei os rendimentos em cadeia?',
    'A pergunta é sobre energia ou sobre potência?',
    'Converti minutos para segundos e caloria para joule?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Réguas elétricas são dispositivos que permitem a ligação segura e simultânea de dois ou mais aparelhos eletroeletrônicos à rede elétrica. Uma estudante comprou uma régua com seis tomadas. Essa régua suporta uma intensidade máxima de corrente elétrica igual a 20 A. Acima desse valor, o fusível de segurança da régua se rompe, inutilizando-a até que um novo fusível seja instalado. Considere as potências nominais de alguns aparelhos eletroeletrônicos apresentadas no quadro.</p><table class="q-tab"><tr><th>Aparelho</th><th>Potência (W)</th></tr><tr><td>Luminária de LED</td><td>5</td></tr><tr><td>Computador</td><td>250</td></tr><tr><td>Impressora a laser</td><td>660</td></tr><tr><td>Secador de cabelos</td><td>750</td></tr><tr><td>Cafeteira</td><td>900</td></tr><tr><td>Condicionador de ar portátil</td><td>1 100</td></tr></table><p>Em um dia quente, a estudante mantém o computador e o condicionador de ar portátil ligados à régua permanentemente. Nessa situação, ela tenta realizar algumas atividades, uma de cada vez, na seguinte ordem: 1º — imprimir um trabalho escolar; 2º — fazer um café com a cafeteira; 3º — ligar a luminária; 4º — secar os cabelos.</p><p>Sabe-se que a régua foi ligada à tensão elétrica de 110 V, adequada para o funcionamento desses aparelhos.</p><p>Considerando a ordem das tentativas, quantas atividades a estudante conseguiu realizar sem queimar o fusível?</p>',
      alternativas: { A: '4', B: '3', C: '2', D: '1', E: '0' },
      correta: 'D',
      comentario: 'O limite é 110 × 20 = 2 200 W. Computador e ar já somam 1 350 W. Com a impressora, 2 010 W: funciona. Com a cafeteira, 2 250 W: o fusível rompe, e a régua fica inutilizada. Só uma atividade.'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>Numa feira de ciências, um estudante utilizará o disco de Maxwell (ioiô) para demonstrar o princípio da conservação da energia. A apresentação consistirá em duas etapas:</p><p>Etapa 1 — a explicação de que, à medida que o disco desce, parte de sua energia potencial gravitacional é transformada em energia cinética de translação e energia cinética de rotação;</p><p>Etapa 2 — o cálculo da energia cinética de rotação do disco no ponto mais baixo de sua trajetória, supondo o sistema conservativo.</p><p>Ao preparar a segunda etapa, ele considera a aceleração da gravidade igual a 10 m s⁻² e a velocidade linear do centro de massa do disco desprezível em comparação com a velocidade angular. Em seguida, mede a altura do topo do disco em relação ao chão no ponto mais baixo de sua trajetória, obtendo 1/3 da altura da haste do brinquedo.</p><p>As especificações do brinquedo, encontradas no manual, são: tamanho (C × L × A) 300 mm × 100 mm × 410 mm; massa do disco de metal: 30 g.</p><p>O resultado do cálculo da etapa 2, em joule, é:</p>',
      alternativas: { A: '4,10 × 10⁻²', B: '8,20 × 10⁻²', C: '1,23 × 10⁻¹', D: '8,20 × 10⁴', E: '1,23 × 10⁵' },
      correta: 'B',
      comentario: 'O disco desce 2/3 da altura de 410 mm: 0,273 m. Como a translação é desprezível, toda a energia potencial perdida vira rotação: 0,030 × 10 × 0,273 ≈ 8,2 × 10⁻² J. D e E esquecem de converter mm e g.'
    },
    {
      ano: 'ENEM 2023 · reaplicação',
      enunciado: '<p>Um fabricante de eletrodomésticos desenvolveu um compartimento refrigerador inovador que consegue resfriar, em apenas 7 minutos, duas latas de refrigerante (350 mL cada), com densidade igual a 1,0 g/mL. A refrigeração do líquido consome 21% da potência do sistema quando o refrigerante tem sua temperatura diminuída em 15 °C. Considere o calor específico do refrigerante igual a 1,0 cal/(g °C) e 1 cal = 4,2 J.</p><p>A potência total, em watt, desse dispositivo refrigerador é, aproximadamente,</p>',
      alternativas: { A: '105', B: '120', C: '315', D: '500', E: '1 500' },
      correta: 'D',
      comentario: 'Calor retirado: 700 g × 1 × 15 = 10 500 cal = 44 100 J. Em 7 min (420 s), a potência útil é 105 W. Como isso é 21% do total: 105 ÷ 0,21 = 500 W. A alternativa A é a potência útil.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Os raios cósmicos são fontes de radiação ionizante potencialmente perigosas para o organismo humano. Para quantificar a dose de radiação recebida, utiliza-se o sievert (Sv), definido como a unidade de energia recebida por unidade de massa. A exposição à radiação proveniente de raios cósmicos aumenta com a altitude, o que pode representar um problema para as tripulações de aeronaves. Recentemente, foram realizadas medições acuradas das doses de radiação ionizante para voos entre Rio de Janeiro e Roma. Os resultados têm indicado que a dose média de radiação recebida na fase de cruzeiro (que geralmente representa 80% do tempo total de voo) desse trecho intercontinental é 2 μSv/h. As normas internacionais da aviação civil limitam em 1 000 horas por ano o tempo de trabalho para as tripulações que atuem em voos intercontinentais. Considere que a dose de radiação ionizante para uma radiografia torácica é estimada em 0,2 mSv.</p><p>A quantas radiografias torácicas corresponde a dose de radiação ionizante à qual um tripulante que atue no trecho Rio de Janeiro−Roma é exposto ao longo de um ano?</p>',
      alternativas: { A: '8', B: '10', C: '80', D: '100', E: '1 000' },
      correta: 'A',
      comentario: 'Horas de cruzeiro: 80% de 1 000 = 800 h. Dose: 800 × 2 μSv = 1 600 μSv = 1,6 mSv. Em radiografias: 1,6 ÷ 0,2 = 8. Quem esquece os 80% acha 10.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma linha de testes industriais, um carrinho de massa 8,0 kg, inicialmente em repouso sobre um trilho horizontal sem atrito, é impulsionado por um atuador pneumático que aplica uma força horizontal variável na mesma direção e sentido do deslocamento. O gráfico mostra a intensidade da força aplicada F (em N) em função do deslocamento d (em m).</p><p>Ao final dos 10 m de percurso, o trabalho total realizado pela força e a velocidade escalar atingida pelo carrinho valem, respectivamente,</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Força aplicada em função do deslocamento',
        xLabel: 'Deslocamento d (m)',
        yLabel: 'Força F (N)',
        x: [0, 2, 4, 6, 8, 10],
        y: [0, 12, 24, 24, 12, 0]
      },
      alternativas: {
        A: '48 J e 3,5 m/s.',
        B: '144 J e 12 m/s.',
        C: '144 J e 6,0 m/s.',
        D: '240 J e 7,7 m/s.',
        E: '144 J e 36 m/s.'
      },
      correta: 'C',
      comentario: 'Em um gráfico F × d, o trabalho é igual à área sob a curva: um trapézio de base maior 10 m, base menor 2 m (de 4 m a 6 m) e altura 24 N, resultando em W = (10 + 2) × 24 ÷ 2 = 144 J. Pelo teorema trabalho–energia cinética, como o carrinho partiu do repouso sem atrito: W = m · v² / 2 ⇒ 144 = 8,0 · v² / 2 ⇒ v² = 36 ⇒ v = 6,0 m/s. A alternativa D multiplica F_máx × d_total (24 × 10 = 240 J), e E esquece de extrair a raiz quadrada.'
    }
  ]
};
