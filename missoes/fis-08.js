/* Missão · Física 08 · Impulso, quantidade de movimento e colisões
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-08'] = {
  id: 'fis-08',
  materia: 'fis',
  titulo: 'Impulso, quantidade de movimento e colisões',
  gancho: 'O airbag não diminui o impulso da batida — ele estica o tempo do impacto para derrubar a força média sobre o seu corpo.',
  minutos: 40,

  abertura: {
    incidencia: '3,5% da prova de Física (Nota 4/10 · Alavancador 780+): assunto clássico em questões de segurança no trânsito, esportes e colisões',
    porque: 'O ENEM usa impulso e quantidade de movimento para explicar tecnologias de proteção (airbag, cinto, capacete, para-choque deformável, tênis esportivo) e para cobrar conservação vetorial em colisões, recuos e gráficos Força × Tempo. Quem respeita os sinais de sentido oposto e lembra que a área sob o gráfico F × t vale o impulso gabarita essas questões com segurança.',
    estudar: [
      'Quantidade de movimento Q = m·v como grandeza VETORIAL (sentido oposto exige sinal negativo!)',
      'Impulso I = F_m·Δt e Teorema do Impulso I = ΔQ = Q_f − Q_i',
      'Aplicação em amortecimento: mesmo ΔQ com maior Δt significa menor força média F_m',
      'Gráfico Força × Tempo: a área sob a curva é numericamente igual ao impulso I',
      'Conservação de Q em sistemas isolados (Q_antes = Q_depois) e diferença entre colisões elásticas e inelásticas'
    ],
    formulas: [
      ['Q = m · v', 'quantidade de movimento (kg·m/s) — mesma direção e sentido da velocidade'],
      ['I = F_m · Δt = ΔQ', 'Teorema do Impulso (1 N·s = 1 kg·m/s)'],
      ['I = Área(F × t)', 'para força variável, calcule a área sob o gráfico Força × Tempo'],
      ['Q_antes = Q_depois', 'vale em TODA colisão ou recuo de sistema isolado (elástica ou inelástica!)'],
      ['e = v_afast / v_aprox', 'e = 1: elástica (conserva Ec) · e = 0: inelástica (seguem juntos)']
    ],
    napratica: 'Em colisões frontais ou rebotes contra paredes, desenhe uma seta definindo o sentido positivo antes de escrever a conta — um único sinal trocado leva direto ao distrator.'
  },

  teoria: [
    {
      titulo: 'Quantidade de movimento e Teorema do Impulso (airbag e amortecimento)',
      html: '<p>A <b>quantidade de movimento</b> (ou momento linear) combina massa e velocidade em uma grandeza <b>vetorial</b>: <b>Q = m · v</b> (unidade: kg·m/s). Dois carros de mesma massa andando a 20 m/s em sentidos contrários têm quantidades de movimento opostas (+Q e −Q).</p>' +
        '<p>O <b>impulso</b> de uma força constante durante um intervalo Δt é <b>I = F · Δt</b> (em N·s). O <b>Teorema do Impulso</b> conecta diretamente impulso e variação da quantidade de movimento:</p>' +
        '<p class="q-eq">I = F_m · Δt = ΔQ = Q_f − Q_i = m · (v_f − v_i)</p>' +
        '<p>Quando a força varia com o tempo, o impulso é numericamente igual à <b>área sob a curva no gráfico Força × Tempo</b> (triângulos, retângulos ou trapézios).</p>' +
        '<div class="exemplo"><b>Por que o airbag, o para-choque deformável e dobrar os joelhos protegem?</b> Ao frear um corpo de v₀ até parar (v_f = 0), a variação ΔQ = −m·v₀ e o impulso I são <b>exatamente os mesmos</b>. O amortecedor <b>aumenta o tempo Δt</b> de desaceleração, reduzindo drasticamente a força média F_m = I / Δt sobre o corpo.</div>',
      guarde: 'Airbag e amortecedores NÃO diminuem o impulso nem ΔQ: eles aumentam o tempo de colisão Δt para diminuir a força média F_m.'
    },
    {
      titulo: 'Conservação da quantidade de movimento em sistemas isolados',
      html: '<p>Se a resultante das forças <b>externas</b> sobre um sistema de corpos for nula (sistema mecanicamente isolado — ou durante o brevíssimo instante de uma colisão ou explosão, quando as forças internas dominam), o impulso externo é zero e a <b>quantidade de movimento total se conserva</b>:</p>' +
        '<p class="q-eq">Q_total(antes) = Q_total(depois)  ⇒  m₁·v₁ + m₂·v₂ = m₁·v\'₁ + m₂·v\'₂</p>' +
        '<ul><li><b>Recuo e explosões</b>: se o sistema começa em repouso (Q_antes = 0), os corpos após o empurrão ou disparo têm quantidades de movimento de <b>mesmo módulo e sentidos opostos</b> (m₁·v₁ = −m₂·v₂). Quem tem menor massa sai com maior velocidade!</li>' +
        '<li><b>Propulsão de foguetes</b>: os gases são ejetados para trás com grande quantidade de movimento; por conservação de Q, o foguete ganha igual quantidade de movimento para a frente — mesmo no vácuo, sem precisar “empurrar o ar”.</li></ul>',
      guarde: 'A conservação de Q é vetorial: em movimentos em linha reta, atribua (+) para um sentido e (−) para o sentido oposto.'
    },
    {
      titulo: 'Tipos de colisões: o que se conserva em cada uma?',
      html: '<p>Em <b>qualquer colisão</b> de um sistema isolado, a quantidade de movimento total <b>sempre se conserva</b>. O que diferencia os tipos de colisão é o comportamento da <b>energia cinética</b> e do coeficiente de restituição <b>e = v_afastamento / v_aproximação</b>:</p>' +
        '<table class="tab"><tr><th>Tipo de colisão</th><th>Coef. e</th><th>Conserva Q?</th><th>Conserva Energia Cinética?</th><th>Característica</th></tr>' +
        '<tr><td>Perfeitamente elástica</td><td>e = 1</td><td>Sim</td><td>Sim (perda = 0)</td><td>v_afast = v_aprox (ex.: bolas de bilhar ideais)</td></tr>' +
        '<tr><td>Parcialmente inelástica</td><td>0 &lt; e &lt; 1</td><td>Sim</td><td>Não (parte vira calor/som)</td><td>Os corpos se separam com menos energia</td></tr>' +
        '<tr><td>Perfeitamente inelástica</td><td>e = 0</td><td>Sim</td><td>Não (dissipação máxima)</td><td>Os corpos grudam e seguem juntos com a mesma velocidade v</td></tr></table>' +
        '<div class="exemplo"><b>Fórmula rápida na colisão perfeitamente inelástica:</b> como os dois corpos saem juntos com velocidade única v, basta escrever m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v. Depois, se a questão pedir a energia dissipada, subtraia E_c(antes) − E_c(depois).</div>',
      guarde: 'Quantidade de movimento se conserva em TODA colisão isolada; energia cinética só se conserva na colisão perfeitamente elástica.'
    }
  ],

  dica: {
    itens: [
      ['Rebote soma os módulos!', 'Se uma bola bate na parede a +25 m/s e volta a −15 m/s, a variação de velocidade é (−15) − (+25) = −40 m/s (e não 10 m/s!).'],
      ['Gráfico F × t = área', 'Viu gráfico de Força por Tempo? Divida em triângulos, retângulos ou trapézios, calcule a área para achar o impulso I e iguale a m·Δv.'],
      ['Unidades em colisões', 'Na equação m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v, se todas as massas estiverem em toneladas (ou gramas), nem precisa converter para kg: a unidade cancela dos dois lados!'],
      ['Colisão elástica sem sistema quadrático', 'Em vez de montar a equação quadrática da energia cinética, combine Q_antes = Q_depois com v_afastamento = v_aproximação (e = 1): vira um sistema linear de duas linhas.']
    ],
    mnemonico: 'Airbag estica o TEMPO, derruba a FORÇA e mantém o IMPULSO.',
    mnemonicoNota: 'Frase salvadora para não cair nos distratores clássicos de segurança veicular do ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Durante um treino, uma bola de tênis de massa m = 0,060 kg atinge perpendicularmente um paredão rígido com velocidade horizontal de 25 m/s e retorna na mesma direção, em sentido oposto, com velocidade de 15 m/s. Sabendo que o contato entre a bola e o paredão durou Δt = 0,020 s, qual foi o módulo da força média exercida pelo paredão sobre a bola?</p>',
        alternativas: { A: '30 N.', B: '60 N.', C: '90 N.', D: '120 N.', E: '240 N.' },
        correta: 'D'
      },
      passos: [
        'Defina o sentido de ida como positivo: v_i = +25 m/s e v_f = −15 m/s.',
        'Calcule a variação da quantidade de movimento: ΔQ = m·(v_f − v_i) = 0,060 × (−15 − 25) = 0,060 × (−40) = −2,4 kg·m/s.',
        'Pelo Teorema do Impulso, |I| = |ΔQ| = 2,4 N·s.',
        'Ache a força média: F_m = |I| / Δt = 2,4 / 0,020 = <b>120 N</b>.'
      ],
      atalho: 'Atenção ao rebote: inverter o sentido faz os módulos das velocidades se somarem (25 + 15 = 40 m/s). Quem subtrai (25 − 15 = 10) cai direto no distrator A (30 N).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em um teste de colisão, um automóvel A de massa 1 000 kg trafega em linha reta a 20 m/s e atinge a traseira de um automóvel B de massa 1 500 kg que se encontrava parado. Após o choque, os veículos ficam engatados e se deslocam juntos imediatamente após o impacto (despreze forças externas durante a colisão).</p><p>A velocidade do conjunto logo após a colisão e a quantidade de energia cinética dissipada no impacto são, respectivamente,</p>',
        alternativas: {
          A: '8,0 m/s e 120 kJ.',
          B: '8,0 m/s e 80 kJ.',
          C: '10,0 m/s e 100 kJ.',
          D: '12,0 m/s e 20 kJ.',
          E: '8,0 m/s e 0 kJ.'
        },
        correta: 'A'
      },
      passos: [
        'Aplique conservação de Q na colisão perfeitamente inelástica: 1 000 × 20 + 1 500 × 0 = (1 000 + 1 500) · v.',
        'Resolva para v: 20 000 = 2 500 · v ⇒ v = <b>8,0 m/s</b>.',
        'Calcule a energia cinética antes: E_antes = (1/2) · 1 000 · 20² = 200 000 J = 200 kJ.',
        'Calcule a energia cinética depois: E_depois = (1/2) · 2 500 · 8² = 1 250 × 64 = 80 000 J = 80 kJ. Energia dissipada: 200 − 80 = <b>120 kJ</b>.'
      ],
      atalho: 'Não confunda energia restante (80 kJ, alternativa B) com energia dissipada (120 kJ, alternativa A). Em colisão perfeitamente inelástica, parte da energia sempre vira deformação e calor.'
    }
  ],

  pegadinhas: [
    ['Achar que o airbag diminui o impulso ou a variação de Q', 'Se o carro vem a 72 km/h e para, ΔQ é o mesmo com ou sem airbag. O airbag reduz a FORÇA MÉDIA ao aumentar o tempo de parada Δt.'],
    ['Esquecer o sinal negativo quando o sentido inverte', 'Quantidade de movimento é vetor! Em colisões frontais ou rebotes na parede, velocidades em sentidos contrários obrigatoriamente têm sinais opostos.'],
    ['Achar que a energia cinética se conserva em toda colisão', 'Só a quantidade de movimento se conserva em qualquer colisão isolada. Se os corpos grudam (inelástica), há grande perda de energia cinética.'],
    ['Usar F · Δt diretamente quando a força é variável no gráfico', 'Se a força sobe e desce num gráfico F × t, não multiplique o pico de força pelo tempo total: calcule a ÁREA da figura (triângulo/trapézio).']
  ],

  checagem: [
    'Defini claramente qual sentido é positivo (+) e qual é negativo (−) antes de substituir as velocidades?',
    'No gráfico F × t, calculei a área da figura em vez de multiplicar F_máx × Δt?',
    'Verifiquei se a questão pede a energia cinética FINAL ou a energia DISSIPADA (inicial − final)?',
    'No recuo de corpos inicialmente em repouso, conferi se o corpo de menor massa ficou com a maior velocidade?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma colisão frontal de um automóvel a 60 km/h até a parada completa, o acionamento do airbag reduz drasticamente a gravidade dos ferimentos no motorista em comparação ao impacto direto contra o volante rígido.</p><p>Considerando o intervalo desde o instante inicial da batida até o repouso do motorista, a eficácia física do airbag explica-se porque ele</p>',
      alternativas: {
        A: 'reduz o módulo do impulso total recebido pelo motorista durante a desaceleração.',
        B: 'diminui a variação da quantidade de movimento do motorista até o repouso.',
        C: 'aumenta o tempo de interação do impacto, reduzindo a força média para o mesmo impulso.',
        D: 'elimina a inércia do motorista antes de o veículo perder velocidade.',
        E: 'anula a energia cinética do motorista sem a atuação de qualquer força resultante.'
      },
      correta: 'C',
      comentario: 'Como o motorista parte da mesma velocidade inicial e chega ao repouso nos dois casos, ΔQ e o impulso I = ΔQ são idênticos (o que elimina A e B). Como I = F_m · Δt, ao inflar e se comprimir gradualmente, o airbag aumenta Δt e, consequentemente, reduz a força média F_m aplicada sobre o motorista.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Dois patinadores, Ana (massa de 50 kg) e Bruno (massa de 75 kg), encontram-se inicialmente em repouso, frente a frente, sobre uma pista de gelo horizontal com atrito desprezível. Em um dado instante, eles se empurram mutuamente. Logo após o empurrão, Ana passa a deslizar para a direita com velocidade de módulo 3,0 m/s.</p><p>Imediatamente após o empurrão, qual é a velocidade de Bruno?</p>',
      alternativas: {
        A: '2,0 m/s para a direita.',
        B: '2,0 m/s para a esquerda.',
        C: '3,0 m/s para a esquerda.',
        D: '4,5 m/s para a esquerda.',
        E: '0 m/s, pois Bruno possui massa maior que a de Ana.'
      },
      correta: 'B',
      comentario: 'Sem atrito, o sistema é isolado na horizontal e Q_antes = 0. Pela conservação de Q: m_A · v_A + m_B · v_B = 0 ⇒ 50 × (+3,0) + 75 · v_B = 0 ⇒ 75 · v_B = −150 ⇒ v_B = −2,0 m/s. O sinal negativo indica sentido oposto ao de Ana, isto é, 2,0 m/s para a esquerda.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um bloco de massa m = 5,0 kg, inicialmente em repouso sobre uma superfície horizontal sem atrito, passa a sofrer a ação de uma força horizontal variável F(t) de sentido constante, representada no gráfico a seguir por segmentos de reta.</p><p>Qual é a velocidade do bloco exatamente no instante t = 5 s?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Força horizontal aplicada ao bloco em função do tempo',
        xLabel: 'Tempo (s)',
        yLabel: 'Força (N)',
        suave: false,
        x: ['0', '1', '2', '3', '4', '5'],
        y: [0, 20, 20, 20, 10, 0]
      },
      alternativas: { A: '7,0 m/s.', B: '10 m/s.', C: '12 m/s.', D: '14 m/s.', E: '20 m/s.' },
      correta: 'D',
      comentario: 'O impulso é numericamente igual à área sob o gráfico F × t, que forma um trapézio de base maior B = 5 s (de 0 a 5 s), base menor b = 2 s (de 1 a 3 s) e altura h = 20 N: I = (B + b) · h / 2 = (5 + 2) × 20 / 2 = 70 N·s. (Ou somando as partes: triângulo 10 + retângulo 40 + triângulo 20 = 70 N·s.) Pelo Teorema do Impulso com v_i = 0: I = m · v_f ⇒ 70 = 5,0 · v_f ⇒ v_f = 14 m/s. Quem multiplica 20 × 5 = 100 e divide por 5 cai no distrator E (20 m/s).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Durante uma manobra em um trilho retilíneo e horizontal sem atrito, um vagão A de massa 20 toneladas desloca-se para a direita a 6,0 m/s e colide frontalmente com um vagão B de massa 10 toneladas que vinha para a esquerda a 3,0 m/s. No impacto, os engates travam-se automaticamente e os dois vagões passam a mover-se juntos.</p><p>Imediatamente após o engate, o conjunto dos dois vagões move-se a</p>',
      alternativas: {
        A: '3,0 m/s para a direita.',
        B: '3,0 m/s para a esquerda.',
        C: '5,0 m/s para a direita.',
        D: '4,5 m/s para a direita.',
        E: '1,5 m/s para a esquerda.'
      },
      correta: 'A',
      comentario: 'Adotando a direita como sentido positivo: Q_antes = 20 × (+6,0) + 10 × (−3,0) = 120 − 30 = +90 t·m/s. Após o engate, a massa total é 20 + 10 = 30 t: 30 · v = +90 ⇒ v = +3,0 m/s, isto é, 3,0 m/s para a direita. O distrator C (5,0 m/s) ocorre quando se soma 120 + 30 sem inverter o sinal do vagão B.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em um trilho de ar sem atrito, uma esfera A de massa m desloca-se para a direita com velocidade v₀ = 8,0 m/s e colide frontalmente, de forma <b>perfeitamente elástica</b>, com uma esfera B de massa 3m inicialmente em repouso.</p><p>Adotando a direita como sentido positivo e lembrando que na colisão elástica conservam-se a quantidade de movimento e a energia cinética (velocidade relativa de afastamento igual à de aproximação), quais são as velocidades v\'_A e v\'_B imediatamente após a colisão?</p>',
      alternativas: {
        A: 'v\'_A = 0 m/s e v\'_B = +8,0 m/s.',
        B: 'v\'_A = +2,0 m/s e v\'_B = +2,0 m/s.',
        C: 'v\'_A = −2,0 m/s e v\'_B = +3,3 m/s.',
        D: 'v\'_A = −8,0 m/s e v\'_B = +4,0 m/s.',
        E: 'v\'_A = −4,0 m/s e v\'_B = +4,0 m/s.'
      },
      correta: 'E',
      comentario: 'Conservação de Q: m·8 + 3m·0 = m·v\'_A + 3m·v\'_B ⇒ v\'_A + 3·v\'_B = 8. Como a colisão é perfeitamente elástica (e = 1): v\'_B − v\'_A = v_A − v_B = 8. Somando as duas equações: 4·v\'_B = 16 ⇒ v\'_B = +4,0 m/s. Substituindo na segunda: 4,0 − v\'_A = 8 ⇒ v\'_A = −4,0 m/s (a esfera mais leve ricocheteia para trás). Conferindo a energia cinética: antes = (1/2)m·64 = 32m; depois = (1/2)m·16 + (1/2)(3m)·16 = 8m + 24m = 32m (conservada!).'
    }
  ]
};
