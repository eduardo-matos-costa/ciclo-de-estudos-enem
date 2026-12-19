/* Missão · Química 10 · Soluções e concentração
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-10'] = {
  id: 'qui-10',
  materia: 'qui',
  titulo: 'Soluções e concentração',
  gancho: 'Concentração é sempre a mesma razão: quanto de soluto existe dividido por quanto de solução (ou solvente) há ali.',
  minutos: 40,

  abertura: {
    incidencia: '5,3% da prova de Química (Nota 6/10 · Núcleo): tema certo em contas rápidas de rótulos, soros, água potável (ppm) e diluições do dia a dia',
    porque: 'No ENEM, soluções quase nunca vêm como lista seca de fórmulas: aparecem em bulas de medicamentos, preparo de água sanitária, fluoretação de reservatórios, limites de poluentes em ppm e leitura de gráficos de solubilidade. Dominar as unidades e a regra de três resolve 90% das questões sem decorar nada.',
    estudar: [
      'Coeficiente de solubilidade e leitura de curvas de solubilidade (corpo de fundo)',
      'Concentração comum (g/L), concentração molar (mol/L) e a ponte C = M · MM',
      'Título em massa (% m/m), % m/v e conversão usando densidade',
      'Partes por milhão (ppm): significado em água potável e poluentes ambientais',
      'Diluição (C₁ · V₁ = C₂ · V₂) e mistura de soluções de mesmo soluto'
    ],
    formulas: [
      ['C = m₁ / V', 'concentração comum (g/L): massa do soluto pelo volume da solução'],
      ['M = n₁ / V = m₁ / (MM · V)', 'molaridade (mol/L) · ponte útil: C = M · MM'],
      ['1 ppm = 1 mg/kg ≈ 1 mg/L', 'em água diluída (d ≈ 1 g/mL): 1 parte de soluto em 10⁶ partes de solução'],
      ['C₁ · V₁ = C₂ · V₂', 'diluição (massa de soluto não muda!) · lembre: V₂ = V₁ + Vágua'],
      ['Cf · Vf = C₁ · V₁ + C₂ · V₂', 'mistura de soluções de mesmo soluto (média ponderada pelos volumes)']
    ],
    napratica: 'Olhe sempre para a unidade pedida nas alternativas (g/L, mol/L, mg/L ou mL) antes de montar a conta — ela já entrega qual fórmula usar.'
  },

  teoria: [
    {
      titulo: 'Coeficiente de solubilidade e curvas de solubilidade',
      html: '<p><b>Solução</b> é toda mistura homogênea formada por <b>soluto</b> (em geral o componente dissolvido) e <b>solvente</b> (o meio dispersante, geralmente a água). O <b>coeficiente de solubilidade (CS)</b> indica a massa máxima de soluto que se dissolve em uma quantidade padrão de solvente (quase sempre <b>100 g de água</b>) a uma dada temperatura.</p>' +
        '<table class="tab"><tr><th>Posição no gráfico (CS × T)</th><th>Classificação da solução</th><th>Aspecto visual</th></tr>' +
        '<tr><td>Abaixo da curva</td><td><b>Insaturada</b> (cabe mais soluto)</td><td>Homogênea (1 fase)</td></tr>' +
        '<tr><td>Exatamente sobre a curva</td><td><b>Saturada</b> (no limite máximo)</td><td>Homogênea (1 fase)</td></tr>' +
        '<tr><td>Acima da curva (em equilíbrio)</td><td><b>Saturada com corpo de fundo</b> (excesso precipita)</td><td>Heterogênea (2 fases)</td></tr>' +
        '<tr><td>Acima da curva (sem precipitar)</td><td><b>Supersaturada</b> (instável; cristaliza ao agitar)</td><td>Homogênea (instável)</td></tr></table>' +
        '<p><b>Temperatura:</b> se a curva de um sólido <b>sobe</b> com a temperatura, a dissolução é <b>endotérmica</b> (maioria dos sais); se <b>desce</b>, é <b>exotérmica</b> (ex.: Ce₂(SO₄)₃). Já para <b>gases em líquidos</b> (como O₂ em rios ou CO₂ no refrigerante), a solubilidade <b>sempre diminui</b> quando a temperatura sobe — por isso o aquecimento térmico de rios reduz o oxigênio dissolvido e mata peixes.</p>' +
        '<div class="exemplo"><b>Armadilha clássica da curva:</b> o gráfico quase sempre é dado para <b>100 g de água</b>, mas o enunciado coloca 200 g, 250 g ou 500 g de água. Multiplique o CS pela proporção da massa de água antes de calcular o corpo de fundo!</div>',
      guarde: 'Acima da curva = excesso vira corpo de fundo. Gás em água dissolve melhor no frio e sob maior pressão.'
    },
    {
      titulo: 'Unidades de concentração: g/L, mol/L, % e ppm',
      html: '<p>Toda unidade de concentração compara a quantidade de <b>soluto (índice 1)</b> com a quantidade total de <b>solução</b> (não de solvente, exceto no CS). Veja as quatro que realmente caem no ENEM:</p>' +
        '<table class="tab"><tr><th>Grandeza</th><th>Expressão</th><th>Unidade e leitura prática</th></tr>' +
        '<tr><td>Concentração comum (C)</td><td>C = m₁ / V</td><td><b>g/L</b> (gramas de soluto em 1 L de solução)</td></tr>' +
        '<tr><td>Molaridade (M)</td><td>M = n₁ / V = m₁ / (MM · V)</td><td><b>mol/L</b> (mols de soluto em 1 L de solução)</td></tr>' +
        '<tr><td>Título em massa (τ ou % m/m)</td><td>τ = m₁ / m<sub>sol</sub></td><td>% m/m = τ × 100% (ex.: 10% = 10 g soluto em 100 g solução)</td></tr>' +
        '<tr><td>Partes por milhão (ppm)</td><td>1 ppm = 1 g / 10⁶ g</td><td><b>1 mg/kg</b> ou, em soluções aquosas diluídas, <b>1 mg/L</b></td></tr></table>' +
        '<p><b>Ponte poderosa para rótulos comerciais:</b> se um frasco traz densidade <b>d</b> (em g/mL) e título <b>τ</b> (em decimal, ex.: 36,5% = 0,365), a concentração comum em g/L e a molaridade saem direto de:</p>' +
        '<p class="q-eq">C = 1000 · d · τ &nbsp;&nbsp; e &nbsp;&nbsp; C = M · MM</p>' +
        '<div class="exemplo"><b>Por que 1 ppm ≈ 1 mg/L em água?</b> Porque 1 L de água diluída pesa cerca de 1000 g = 1 kg = 10⁶ mg. Logo, 1 mg de poluente em 1 L (10⁶ mg) de água equivale exatamente a 1 parte por milhão (1 ppm).</div>',
      guarde: '1 ppm em água = 1 mg/L. E para converter g/L em mol/L, basta dividir pela massa molar (C = M · MM).'
    },
    {
      titulo: 'Diluição e mistura de soluções de mesmo soluto',
      html: '<p><b>Diluição</b> é adicionar solvente puro (em geral água) a uma solução. O volume aumenta e a concentração diminui na mesma proporção, mas a <b>quantidade de soluto permanece idêntica</b>:</p>' +
        '<p class="q-eq">m<sub>inicial</sub> = m<sub>final</sub> &nbsp;⇒&nbsp; C₁ · V₁ = C₂ · V₂ &nbsp;&nbsp;(ou M₁ · V₁ = M₂ · V₂)</p>' +
        '<p><b>Atenção ao volume de água:</b> V₂ é sempre o <b>volume final total</b> da solução. Portanto, o volume de água adicionado é <b>V<sub>água</sub> = V₂ − V₁</b>. Se você dilui 200 mL até atingir 2000 mL (fator 10×), a concentração cai 10 vezes, e o volume de água acrescentado foi 1800 mL — não 2000 mL!</p>' +
        '<p><b>Mistura de soluções de mesmo soluto (sem reação):</b> a quantidade total de soluto é a soma das quantidades individuais, e o volume final é a soma dos volumes (V<sub>f</sub> = V₁ + V₂):</p>' +
        '<p class="q-eq">C<sub>f</sub> · V<sub>f</sub> = C₁ · V₁ + C₂ · V₂ &nbsp;&nbsp;⇒&nbsp;&nbsp; C<sub>f</sub> = (C₁ · V₁ + C₂ · V₂) / (V₁ + V₂)</p>' +
        '<div class="alerta"><b>Checagem rápida da mistura:</b> a concentração final C<sub>f</sub> fica sempre <b>entre</b> C₁ e C₂, puxando para o lado da solução que entrou com <b>maior volume</b>. Nunca pode ser maior que a mais concentrada nem menor que a mais diluída!</div>',
      guarde: 'Na diluição, o soluto é o mesmo (C₁·V₁ = C₂·V₂) e Vágua = V₂ − V₁. Na mistura de mesmo soluto, faça média ponderada pelos volumes.'
    }
  ],

  dica: {
    itens: [
      ['Unidades em C₁ · V₁ = C₂ · V₂', 'Você não precisa converter mL para L na diluição ou na mistura, desde que use a MESMA unidade de volume dos dois lados (tudo em mL ou tudo em L). Só converta para litros ao calcular g/L ou mol/L isolados!'],
      ['Fator de diluição de cabeça', 'Quer baixar a concentração de 25 g/L para 2,5 g/L? Isso é diluir 10 vezes. Então o volume inicial é 1/10 do volume final — sem nem escrever equação.'],
      ['Ordem de grandeza no ppm', '1 mg = 10⁻³ g e 1 kg = 10³ g. Em grandes reservatórios (em m³), lembre que 1 m³ = 1000 L: portanto 1 ppm = 1 mg/L = 1 g/m³! Esse atalho economiza 1 minuto na prova.'],
      ['Corpo de fundo: dois passos', 'Passo 1: leia o CS na temperatura final e ajuste para a massa de água do enunciado. Passo 2: subtraia esse limite da massa total de sal colocada no recipiente.']
    ],
    mnemonico: 'Na água, 1 ppm = 1 mg/L = 1 g/m³.',
    mnemonicoNota: 'Três escritas equivalentes para a mesma concentração: escolha a que combina com a unidade de volume do enunciado.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>O gráfico mostra a curva de solubilidade (em gramas de soluto por 100 g de água) de um sal X em função da temperatura. Em um laboratório, adicionaram-se 110 g do sal X a <b>200 g de água</b> a 60 °C, sob agitação até dissolução completa. Em seguida, a solução foi resfriada lentamente até 20 °C, permitindo a cristalização do excesso.</p><p>Ao final do resfriamento a 20 °C, a massa de sal X depositada no fundo do recipiente (corpo de fundo) é igual a</p>',
        grafico: {
          tipo: 'line',
          titulo: 'Curva de solubilidade do sal X (g / 100 g de H₂O)',
          xLabel: 'Temperatura (°C)',
          yLabel: 'Coeficiente de solubilidade (g / 100 g H₂O)',
          suave: true,
          x: ['0', '20', '40', '60', '80'],
          y: [15, 30, 50, 75, 110]
        },
        alternativas: {
          A: '45 g.',
          B: '50 g.',
          C: '60 g.',
          D: '80 g.',
          E: '90 g.'
        },
        correta: 'B'
      },
      passos: [
        'Confira primeiro a 60 °C: o gráfico indica CS = 75 g / 100 g de água. Em <b>200 g de água</b>, cabem até 2 × 75 = 150 g de sal. Como foram colocados 110 g (&lt; 150 g), todo o sal realmente dissolveu.',
        'Agora leia o gráfico na temperatura final (<b>20 °C</b>): CS = <b>30 g / 100 g de água</b>.',
        'Ajuste para os <b>200 g de água</b> do recipiente: a massa máxima que continua dissolvida a 20 °C é 30 × (200 / 100) = <b>60 g</b>.',
        'Subtraia da massa colocada: corpo de fundo = 110 g − 60 g = <b>50 g</b>.'
      ],
      atalho: 'A alternativa D (80 g) é a armadilha de quem faz 110 − 30 esquecendo que há 200 g de água, e não 100 g. Sempre ajuste o CS para a massa de água do enunciado!'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Para desinfetar bancadas de uma clínica, um técnico dispõe de uma solução estoque de hipoclorito de sódio (NaClO) de concentração 25 g/L e precisa preparar 2,0 L de uma solução diluída a 2,5 g/L.</p><p>O volume de solução estoque que deve ser retirado e o volume de água pura a ser adicionado para completar os 2,0 L são, respectivamente,</p>',
        alternativas: {
          A: '100 mL e 1900 mL.',
          B: '200 mL e 2000 mL.',
          C: '200 mL e 1800 mL.',
          D: '250 mL e 1750 mL.',
          E: '500 mL e 1500 mL.'
        },
        correta: 'C'
      },
      passos: [
        'Aplique a conservação da massa de soluto na diluição: <b>C₁ · V₁ = C₂ · V₂</b>.',
        'Substitua os valores: 25 · V₁ = 2,5 · 2,0 → 25 · V₁ = 5,0 → V₁ = 5,0 / 25 = <b>0,20 L = 200 mL</b> de solução estoque.',
        'Calcule o volume de água adicionado: V<sub>água</sub> = V₂ − V₁ = 2000 mL − 200 mL = <b>1800 mL</b>.'
      ],
      atalho: 'A concentração caiu 10 vezes (25 → 2,5), então V₁ é 1/10 de 2000 mL = 200 mL. Quem marca B esquece de descontar os 200 mL de estoque!'
    }
  ],

  pegadinhas: [
    ['Usar CS de 100 g de água sem ajustar para a massa do enunciado', 'Se o problema usa 200 g, 250 g ou 50 g de água, multiplique o CS lido no gráfico por (mágua / 100) antes de achar o corpo de fundo.'],
    ['Confundir volume final (V₂) com volume de água adicionado (Vágua)', 'Na fórmula C₁·V₁ = C₂·V₂, V₂ é o volume TOTAL após diluir. Para achar quanto de água foi jogado dentro, faça sempre Vágua = V₂ − V₁.'],
    ['Fazer média aritmética simples ao misturar duas soluções', 'Misturar 300 L a 20 g/L com 200 L a 45 g/L NÃO dá (20 + 45)/2 = 32,5 g/L! Só dá média simples se os volumes forem iguais; caso contrário, use média ponderada pelos volumes.'],
    ['Esquecer a densidade em rótulos com % em massa', '36,5% m/m significa 36,5 g de soluto em 100 g de solução — não em 100 mL! Multiplique pela densidade (C = 1000 · d · τ) para passar de massa de solução para volume.']
  ],

  checagem: [
    'O coeficiente de solubilidade do gráfico foi ajustado para a massa de água do enunciado?',
    'A pergunta pede o volume final (V₂) ou o volume de água acrescentado (V₂ − V₁)?',
    'Conferi se os volumes estão em litros (L) quando calculo g/L ou mol/L?',
    'Na mistura de soluções, meu resultado ficou entre C₁ e C₂ e mais perto da que tinha maior volume?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>O soro fisiológico utilizado em hospitais é uma solução aquosa de cloreto de sódio (NaCl) a 0,9% em massa por volume, o que corresponde a 0,9 g de NaCl em cada 100 mL de solução. Um técnico de farmácia precisa preparar um lote de 5,0 L desse soro.</p><p>A massa de NaCl necessária para preparar todo esse lote é igual a</p>',
      alternativas: {
        A: '4,5 g.',
        B: '9,0 g.',
        C: '45 g.',
        D: '90 g.',
        E: '450 g.'
      },
      correta: 'C',
      comentario: 'Se há 0,9 g de NaCl em 100 mL (0,1 L), então em 1,0 L (1000 mL) há 9,0 g de NaCl (C = 9,0 g/L). Para um lote de 5,0 L: m = 9,0 g/L × 5,0 L = 45 g. Alternativas A (4,5 g) e E (450 g) são erros de uma casa decimal na conversão de mL para L.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Para prevenção de cáries dentárias, recomenda-se que a água potável distribuída à população contenha cerca de 0,7 ppm de íons fluoreto (F⁻). Em uma estação de tratamento, um reservatório armazena 200 000 L de água potável (considere densidade da água = 1,0 g/mL e 1 ppm = 1 mg/L).</p><p>A massa de íons fluoreto necessária para atingir exatamente a concentração recomendada nesse reservatório é</p>',
      alternativas: {
        A: '14 g.',
        B: '140 g.',
        C: '1,4 kg.',
        D: '14 kg.',
        E: '140 kg.'
      },
      correta: 'B',
      comentario: 'Como 0,7 ppm = 0,7 mg/L, a massa total de fluoreto em 200 000 L é: 0,7 mg/L × 200 000 L = 140 000 mg. Dividindo por 1000 para converter miligramas em gramas, obtém-se 140 g. Pelo atalho do m³: 200 000 L = 200 m³, e 0,7 ppm = 0,7 g/m³ → 0,7 × 200 = 140 g.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Uma bolsa de soro glicosado de 500 mL contém 27 g de glicose (C₆H₁₂O₆, massa molar = 180 g/mol) completamente dissolvidos em água.</p><p>A concentração em quantidade de matéria (molaridade) de glicose nessa bolsa é igual a</p>',
      alternativas: {
        A: '0,075 mol/L.',
        B: '0,15 mol/L.',
        C: '0,60 mol/L.',
        D: '0,30 mol/L.',
        E: '3,0 mol/L.'
      },
      correta: 'D',
      comentario: 'Primeiro calcula-se a quantidade de matéria: n = m / MM = 27 g / (180 g/mol) = 0,15 mol. Como o volume da bolsa é 500 mL = 0,50 L, a molaridade vale M = n / V = 0,15 mol / 0,50 L = 0,30 mol/L. A pegadinha B (0,15 mol/L) é o número de mols na bolsa, esquecendo de dividir por 0,50 L; a A (0,075) multiplicou por 0,50 em vez de dividir.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para ajustar a salinidade de um tanque de cultivo de camarões, um biólogo misturou 300 L de uma solução aquosa de NaCl a 20 g/L com 200 L de outra solução de NaCl a 45 g/L, sem ocorrência de reação química nem variação de volume.</p><p>A concentração final de NaCl na mistura resultante é igual a</p>',
      alternativas: {
        A: '30,0 g/L.',
        B: '25,0 g/L.',
        C: '32,5 g/L.',
        D: '35,0 g/L.',
        E: '65,0 g/L.'
      },
      correta: 'A',
      comentario: 'Na mistura de soluções de mesmo soluto: Cf = (C₁·V₁ + C₂·V₂) / (V₁ + V₂) = (20 × 300 + 45 × 200) / (300 + 200) = (6000 + 9000) / 500 = 15 000 / 500 = 30,0 g/L. A alternativa C (32,5 g/L) é a média aritmética simples (20 + 45)/2, que erra por ignorar que o volume da solução mais diluída (300 L) é maior que o da mais concentrada (200 L).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Um frasco comercial de laboratório contém ácido clorídrico (HCl, massa molar = 36,5 g/mol) concentrado com título em massa igual a 36,5% e densidade d = 1,20 g/mL. A partir desse frasco, um químico precisa preparar 600 mL de solução aquosa de HCl a 0,50 mol/L.</p><p>O volume de ácido clorídrico concentrado que deve ser retirado do frasco comercial para esse preparo é igual a</p>',
      alternativas: {
        A: '12,5 mL.',
        B: '20,0 mL.',
        C: '30,0 mL.',
        D: '50,0 mL.',
        E: '25,0 mL.'
      },
      correta: 'E',
      comentario: 'Passo 1 — Molaridade do frasco comercial: em 1 L (1000 mL) há 1000 × 1,20 = 1200 g de solução; 36,5% disso é HCl puro → C₁ = 0,365 × 1200 = 438 g/L. Dividindo pela massa molar (36,5 g/mol): M₁ = 438 / 36,5 = 12,0 mol/L. Passo 2 — Diluição: M₁·V₁ = M₂·V₂ → 12,0 · V₁ = 0,50 × 600 mL → 12,0 · V₁ = 300 mL → V₁ = 25,0 mL. Quem marca C (30,0 mL) ignorou a densidade d = 1,20 g/mL.'
    }
  ]
};
