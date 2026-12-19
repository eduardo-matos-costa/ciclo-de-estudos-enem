/* Missão · Química 11 · Termoquímica
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-11'] = {
  id: 'qui-11',
  materia: 'qui',
  titulo: 'Termoquímica',
  gancho: 'Toda reação cobra ou devolve energia. Quem acerta o sinal do ΔH e compara por grama ou por litro já resolve quase toda questão.',
  minutos: 35,

  abertura: {
    incidencia: '3,3% de Química (Nota 3/10 · Núcleo) — cai com frequência ligada a combustíveis, meio ambiente e processos térmicos do cotidiano',
    porque: 'A prova quase nunca pede termoquímica abstrata. O ENEM usa entalpia para comparar combustíveis (etanol, gasolina, metano, hidrogênio), discutir aquecimento e resfriamento instantâneo, ler diagramas de caminho da reação e somar etapas pela Lei de Hess ou pelas energias de ligação.',
    estudar: [
      'Processos endotérmicos (ΔH > 0) e exotérmicos (ΔH < 0) no sistema e na vizinhança',
      'Leitura de diagramas de entalpia: reagentes, produtos, ΔH e energia de ativação (Ea)',
      'Poder calorífico de combustíveis: converter kJ/mol em kJ/g e kJ/L',
      'Lei de Hess e entalpia-padrão de formação (ΔH°f)',
      'Energia de ligação: ΔH = ΣE_quebradas − ΣE_formadas (atenção ao sinal!)'
    ],
    formulas: [
      ['ΔH = H_produtos − H_reagentes', 'ΔH < 0 libera calor (exo); ΔH > 0 absorve calor (endo)'],
      ['Poder calorífico = |ΔH_comb| / M', 'em kJ/g; multiplique pela densidade (g/L) para obter kJ/L'],
      ['Lei de Hess', 'inverta a equação → troque o sinal de ΔH; multiplique a equação → multiplique ΔH'],
      ['ΔH = ΣΔH°f(prod) − ΣΔH°f(reag)', 'substância simples no estado padrão tem ΔH°f = 0'],
      ['ΔH = ΣE_quebradas − ΣE_formadas', 'quebrar ligação absorve (+); formar ligação libera (−)']
    ],
    napratica: 'Na hora de escolher o melhor combustível, olhar só para kJ/mol engana: uma molécula grande libera mais calor por mol, mas pode liberar menos calor por grama ou por litro.'
  },

  teoria: [
    {
      titulo: 'Entalpia, sinais (exo vs. endo) e diagrama de reação',
      html: '<p><b>Entalpia (H)</b> mede o conteúdo de energia térmica de um sistema a pressão constante. Não medimos o valor absoluto de H, mas a variação <b>ΔH = H_produtos − H_reagentes</b>.</p>' +
        '<table class="tab"><tr><th>Processo</th><th>Sinal de ΔH</th><th>Fluxo de calor</th><th>Temperatura da vizinhança</th></tr>' +
        '<tr><td><b>Exotérmico</b></td><td>ΔH &lt; 0 (negativo)</td><td>Sistema libera calor</td><td>Aumenta (aquece o meio)</td></tr>' +
        '<tr><td><b>Endotérmico</b></td><td>ΔH &gt; 0 (positivo)</td><td>Sistema absorve calor</td><td>Diminui (esfria o meio)</td></tr></table>' +
        '<p>Fique atento a como o calor aparece escrito na equação:</p>' +
        '<ul><li><b>A + B → C + 120 kJ</b>: o calor sai junto com os produtos → <b>exotérmica</b> (ΔH = −120 kJ).</li>' +
        '<li><b>A + B + 120 kJ → C</b>: o calor entra com os reagentes → <b>endotérmica</b> (ΔH = +120 kJ).</li></ul>' +
        '<p>No <b>diagrama de caminho da reação</b>, há duas diferenças verticais que você não pode misturar:</p>' +
        '<ul><li><b>ΔH</b> = distância vertical entre o patamar dos <b>produtos</b> e o patamar dos <b>reagentes</b> (H_p − H_r).</li>' +
        '<li><b>Energia de ativação (Ea)</b> = distância vertical do patamar dos <b>reagentes</b> até o <b>pico</b> (complexo ativado): Ea = H_pico − H_r. É sempre positiva.</li></ul>' +
        '<div class="exemplo"><b>Mudanças de estado físico:</b> fusão, vaporização e sublimação rompem interações entre moléculas → absorvem calor (<b>endotérmicas</b>). Solidificação e condensação liberam calor (<b>exotérmicas</b>). Por isso o suor esfria a pele ao evaporar.</div>',
      guarde: 'Exotérmico tem ΔH < 0 e aquece o ambiente; endotérmico tem ΔH > 0 e esfria o ambiente. No gráfico, Ea sai dos reagentes até o pico, nunca do zero.'
    },
    {
      titulo: 'Combustíveis e poder calorífico: kJ/mol, kJ/g e kJ/L',
      html: '<p>Toda <b>combustão completa</b> de composto orgânico com C, H (e eventualmente O) consome O₂, produz CO₂ e H₂O e é fortemente <b>exotérmica</b> (ΔH &lt; 0).</p>' +
        '<p>As tabelas costumam informar a <b>entalpia molar de combustão (kJ/mol)</b>, mas no tanque de um carro ou foguete o que importa é a energia por <b>massa (kJ/g)</b> ou por <b>volume (kJ/L)</b>:</p>' +
        '<table class="tab"><tr><th>Unidade</th><th>Como calcular</th><th>Quando o ENEM pede</th></tr>' +
        '<tr><td><b>kJ/mol</b></td><td>Direto da equação balanceada para 1 mol</td><td>Estequiometria termoquímica e Lei de Hess</td></tr>' +
        '<tr><td><b>kJ/g</b></td><td>|ΔH_comb| ÷ Massa molar (g/mol)</td><td>Foguetes, alimentos (kcal/g) e eficiência por massa</td></tr>' +
        '<tr><td><b>kJ/L</b></td><td>(kJ/g) × densidade (em g/L)</td><td>Comparação no posto (etanol vs. gasolina)</td></tr></table>' +
        '<div class="exemplo"><b>Conversão de densidade sem tropeço:</b> se a densidade do etanol é 0,80 g/mL, em 1 L (1 000 mL) há <b>800 g</b>. Se o etanol libera 30 kJ/g, então 1 L libera 30 × 800 = <b>24 000 kJ/L</b>.</div>' +
        '<p>Outro recorte frequente é o <b>impacto climático</b>: comparar quanto CO₂ é emitido para gerar a mesma quantidade de energia (g de CO₂ por kJ). Quanto maior a proporção de hidrogênio em relação ao carbono no combustível (como no CH₄ frente ao carvão), mais energia sai por mol de CO₂ emitido — e no H₂ a emissão de CO₂ é zero.</p>',
      guarde: 'Para comparar combustíveis justamente, passe tudo para a mesma base: kJ/g (divida pela massa molar) ou kJ/L (multiplique pela massa de 1 L).'
    },
    {
      titulo: 'Lei de Hess, entalpia de formação e energia de ligação',
      html: '<p>A entalpia é uma <b>função de estado</b>: o ΔH depende apenas do estado inicial e do final, nunca do número de etapas do caminho. É daí que nasce a <b>Lei de Hess</b>: você pode manipular equações intermediárias como se fossem equações algébricas e somar seus valores de ΔH.</p>' +
        '<table class="tab"><tr><th>Ferramenta</th><th>Fórmula / Regra</th><th>Cuidado obrigatório</th></tr>' +
        '<tr><td><b>Lei de Hess</b></td><td>Inverter equação troca sinal de ΔH; multiplicar por k multiplica ΔH por k; somar equações soma os ΔH</td><td>Alinhe reagentes e produtos à equação-alvo e cancele os intermediários</td></tr>' +
        '<tr><td><b>Entalpia de formação (ΔH°f)</b></td><td>ΔH = ΣΔH°f(produtos) − ΣΔH°f(reagentes)</td><td>Substância simples na forma mais estável (O₂, N₂, C_graf, Fe_s) tem ΔH°f = 0</td></tr>' +
        '<tr><td><b>Energia de ligação</b></td><td>ΔH = ΣE_quebradas(reag) − ΣE_formadas(prod)</td><td>Ordem invertida! Quebrar exige energia (+); formar libera energia (−)</td></tr></table>' +
        '<div class="alerta"><b>Não troque as duas fórmulas!</b> Com <b>ΔH°f</b>, faz-se <b>Produtos − Reagentes</b>. Com <b>energia de ligação</b>, faz-se <b>Reagentes (quebradas) − Produtos (formadas)</b>.</div>',
      guarde: 'ΔH°f é Produtos − Reagentes. Energia de ligação é Quebradas − Formadas (Reagentes − Produtos). Na Lei de Hess, toda operação feita na equação se repete no ΔH.'
    }
  ],

  dica: {
    itens: [
      ['Calor dentro da equação', 'Se o valor em kJ está somado aos produtos, a reação libera calor (ΔH < 0). Se está somado aos reagentes, absorve calor (ΔH > 0).'],
      ['Atalho na energia de ligação', 'Desenhe as ligações e cancele as que não mudaram dos reagentes para os produtos antes de somar. Menos contas, menos chance de errar multiplicação.'],
      ['Lei de Hess em 3 segundos', 'Escolha em cada etapa uma substância que só apareça naquela equação e na equação-alvo. Ela já diz se você deve inverter ou multiplicar a etapa.'],
      ['Combustível no tanque', 'Densidade em g/mL multiplicada por 1 000 dá a massa de 1 litro em gramas. Divida pela massa molar e multiplique por |ΔH_comb|.']
    ],
    mnemonico: 'Quebrar Custa (+), Formar Devolve (−)',
    mnemonicoNota: 'Lembre disso e você nunca mais inverte o sinal na conta de energia de ligação: ΔH = ΣE_quebradas − ΣE_formadas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um queimador industrial utiliza etanol (C₂H₅OH, massa molar = 46 g/mol) cuja entalpia de combustão completa é ΔH = −1 380 kJ/mol. Para aquecer um lote de matéria-prima, o processo exige o fornecimento exato de 1 650 kJ de energia térmica, supondo aproveitamento integral do calor da combustão.</p><p>A massa de etanol que deve ser queimada para atender a essa demanda é igual a</p>',
        alternativas: { A: '30 g', B: '46 g', C: '55 g', D: '69 g', E: '110 g' },
        correta: 'C'
      },
      passos: [
        'Calcule primeiro o poder calorífico do etanol em kJ/g: 1 380 kJ ÷ 46 g = <b>30 kJ/g</b>.',
        'Como cada grama de etanol libera 30 kJ, divida a energia necessária por 30 kJ/g: m = 1 650 ÷ 30 = <b>55 g</b>.',
        'Conferência por mols: n = 1 650 ÷ 1 380 = 55/46 mol; multiplicando pela massa molar (46 g/mol), obtém-se <b>55 g</b>.'
      ],
      atalho: 'Sempre teste se |ΔH_comb| divide certinho pela massa molar: 1 380 ÷ 46 = 30 cravado. A partir daí a regra de três sai de cabeça.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>A queima incompleta de combustíveis em ambientes pouco ventilados gera monóxido de carbono (CO), gás incolor e tóxico. Como é difícil medir diretamente o calor dessa etapa isolada em calorímetro, utilizam-se duas equações termoquímicas conhecidas:</p><p class="q-eq">(I) C(graf) + O₂(g) → CO₂(g) &nbsp;&nbsp;&nbsp; ΔH₁ = −394 kJ/mol</p><p class="q-eq">(II) CO(g) + ½ O₂(g) → CO₂(g) &nbsp;&nbsp;&nbsp; ΔH₂ = −283 kJ/mol</p><p>Com base na Lei de Hess, a variação de entalpia da reação C(graf) + ½ O₂(g) → CO(g) é</p>',
        alternativas: { A: '−677 kJ/mol', B: '−111 kJ/mol', C: '+111 kJ/mol', D: '−222 kJ/mol', E: '+677 kJ/mol' },
        correta: 'B'
      },
      passos: [
        'A equação-alvo tem 1 mol de C(graf) nos reagentes → mantenha a equação (I) como está: ΔH = −394 kJ.',
        'A equação-alvo tem 1 mol de CO(g) nos produtos → inverta a equação (II), trocando o sinal: CO₂(g) → CO(g) + ½ O₂(g), ΔH = +283 kJ.',
        'Some as duas equações: CO₂(g) cancela, O₂(g) − ½ O₂(g) = ½ O₂(g), e ΔH = −394 + 283 = <b>−111 kJ/mol</b>.'
      ],
      atalho: 'Se você somar direto (−394 − 283 = −677) cai na alternativa A. Olhe sempre de que lado o CO precisa ficar na equação-alvo.'
    }
  ],

  pegadinhas: [
    ['Ler o pico do diagrama como energia de ativação', 'O valor no topo da curva é a entalpia do complexo ativado. A energia de ativação é a diferença do pico até o patamar dos reagentes (H_pico − H_reag).'],
    ['Achar que reação exotérmica esfria o frasco', 'Exotérmica perde energia do sistema para a vizinhança. O termômetro mede a vizinhança, então a temperatura sobe!'],
    ['Usar Produtos − Reagentes com tabela de energia de ligação', 'Essa ordem vale para entalpia de formação (ΔH°f). Para energia de ligação, é sempre Quebradas (reagentes) − Formadas (produtos).'],
    ['Comparar combustíveis olhando apenas kJ/mol', 'O octano libera quase 4 vezes mais kJ/mol que o etanol, mas tem massa molar bem maior. No posto, a comparação justa é em kJ/L.']
  ],

  checagem: [
    'O processo libera calor (ΔH < 0, aquece o meio) ou absorve calor (ΔH > 0, esfria o meio)?',
    'A pergunta pede kJ/mol, kJ/g ou kJ/L?',
    'A tabela deu entalpia de formação (Prod − Reag) ou energia de ligação (Quebradas − Formadas)?',
    'Na Lei de Hess, inverti o sinal de toda equação que virei e escalei o ΔH quando multipliquei coeficientes?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Bolsas térmicas instantâneas usadas em atendimentos esportivos possuem água e um sal sólido em compartimentos separados. Quando a divisória interna é rompida, o sal se dissolve conforme as equações termoquímicas abaixo:</p><p class="q-eq">NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq) &nbsp;&nbsp;&nbsp; ΔH = +26 kJ/mol</p><p class="q-eq">CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq) &nbsp;&nbsp;&nbsp; ΔH = −81 kJ/mol</p><p>Para aplicar uma compressa fria em uma lesão muscular aguda, deve-se utilizar uma bolsa contendo o sal cuja dissolução é</p>',
      alternativas: {
        A: 'endotérmica, como a do nitrato de amônio, que absorve calor da água e da pele, reduzindo a temperatura local.',
        B: 'exotérmica, como a do nitrato de amônio, que transfere calor para o ambiente e resfria a solução.',
        C: 'exotérmica, como a do cloreto de cálcio, que libera calor e reduz a temperatura da bolsa.',
        D: 'endotérmica, como a do cloreto de cálcio, pois seu ΔH negativo indica perda de calor da pele.',
        E: 'atérmica, uma vez que a dissolução de sais iônicos não altera a temperatura da água.'
      },
      correta: 'A',
      comentario: 'Para resfriar a bolsa, a dissolução precisa retirar calor da água e da pele, ou seja, ser endotérmica (ΔH > 0). Esse é o caso do nitrato de amônio (ΔH = +26 kJ/mol). Já o CaCl₂ tem ΔH < 0 (exotérmico), portanto aquece a bolsa e serve para compressas quentes.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>O gráfico a seguir apresenta o perfil de entalpia ao longo do caminho de uma reação química realizada em duas condições: sem catalisador e na presença de um catalisador adequado.</p><p>Com base nos dados do gráfico, a reação química representada é</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Diagrama de entalpia × caminho da reação',
        xLabel: 'Caminho da reação',
        yLabel: 'Entalpia (kJ/mol)',
        suave: true,
        zero: true,
        x: ['Reagentes', 'Início', 'Complexo ativado', 'Descida', 'Produtos'],
        series: [
          { label: 'Sem catalisador', data: [120, 145, 220, 130, 40], cor: '#3D5A98' },
          { label: 'Com catalisador', data: [120, 140, 175, 105, 40], cor: '#E4572E' }
        ]
      },
      alternativas: {
        A: 'endotérmica, com ΔH = +80 kJ/mol e energia de ativação de 220 kJ/mol sem catalisador.',
        B: 'exotérmica, com ΔH = −80 kJ/mol e energia de ativação de 100 kJ/mol sem catalisador.',
        C: 'exotérmica, com ΔH = −80 kJ/mol e energia de ativação de 220 kJ/mol sem catalisador.',
        D: 'endotérmica, com ΔH = +100 kJ/mol sem catalisador, reduzido para +55 kJ/mol com catalisador.',
        E: 'exotérmica, com ΔH = −180 kJ/mol sem catalisador e −135 kJ/mol com catalisador.'
      },
      correta: 'B',
      comentario: 'Os reagentes partem de 120 kJ/mol e os produtos terminam em 40 kJ/mol: ΔH = 40 − 120 = −80 kJ/mol (reação exotérmica, igual com ou sem catalisador). Sem catalisador, o pico é 220 kJ/mol, logo Ea = 220 − 120 = 100 kJ/mol (com catalisador cai para 175 − 120 = 55 kJ/mol). A alternativa C comete o erro clássico de ler o pico (220) sem descontar a entalpia inicial dos reagentes.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Proprietários de veículos flex costumam comparar o preço do etanol com o da gasolina para decidir qual combustível oferece mais energia por real gasto. O quadro traz propriedades aproximadas do etanol e do octano (adotado como referência para a gasolina):</p><table class="q-tab"><tr><th>Combustível</th><th>Fórmula</th><th>Massa molar (g/mol)</th><th>ΔH de combustão (kJ/mol)</th><th>Densidade (g/mL)</th></tr><tr><td>Etanol</td><td>C₂H₅OH</td><td>46</td><td>−1 380</td><td>0,80</td></tr><tr><td>Octano</td><td>C₈H₁₈</td><td>114</td><td>−5 472</td><td>0,70</td></tr></table><p>Considerando exclusivamente a energia térmica liberada na combustão completa por <b>litro</b> de combustível, a energia fornecida por 1 L de etanol corresponde, aproximadamente, a que percentual da energia fornecida por 1 L de octano?</p>',
      alternativas: { A: '25%', B: '63%', C: '71%', D: '80%', E: '114%' },
      correta: 'C',
      comentario: 'Etanol: poder calorífico = 1 380 ÷ 46 = 30 kJ/g; como 1 L tem 800 g (0,80 g/mL), libera 30 × 800 = 24 000 kJ/L. Octano: 5 472 ÷ 114 = 48 kJ/g; como 1 L tem 700 g (0,70 g/mL), libera 48 × 700 = 33 600 kJ/L. A razão é 24 000 ÷ 33 600 = 5/7 ≈ 71,4% (base da regra prática dos 70% nos postos). Quem divide em kJ/mol cai em 25% (A); quem esquece a densidade e divide em kJ/g (30/48) cai em 63% (B).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>A hidrogenação catalítica de hidrocarbonetos insaturados é amplamente empregada na indústria petroquímica e de alimentos. Um modelo simples desse processo é a conversão de eteno em etano em fase gasosa:</p><p class="q-eq">H₂C=CH₂(g) + H—H(g) → H₃C—CH₃(g)</p><p>A tabela apresenta as energias médias de ligação envolvidas:</p><table class="q-tab"><tr><th>Ligação</th><th>Energia média (kJ/mol)</th></tr><tr><td>C=C</td><td>614</td></tr><tr><td>C—C</td><td>348</td></tr><tr><td>C—H</td><td>413</td></tr><tr><td>H—H</td><td>436</td></tr></table><p>A variação de entalpia (ΔH) estimada para essa reação, em kJ/mol de etano formado, é</p>',
      alternativas: { A: '−266 kJ/mol', B: '+124 kJ/mol', C: '+266 kJ/mol', D: '−124 kJ/mol', E: '−538 kJ/mol' },
      correta: 'D',
      comentario: 'Cancelando as 4 ligações C—H que permanecem intactas: quebram-se 1 ligação C=C (614) e 1 ligação H—H (436), totalizando 1 050 kJ/mol; formam-se 1 ligação C—C (348) e 2 novas ligações C—H (2 × 413 = 826), totalizando 1 174 kJ/mol. Logo, ΔH = ΣE_quebradas − ΣE_formadas = 1 050 − 1 174 = −124 kJ/mol. A alternativa B resulta da inversão da fórmula.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Na siderurgia, o ferro metálico é obtido em altos-fornos pela redução da hematita (Fe₂O₃) com monóxido de carbono (CO), conforme a equação global:</p><p class="q-eq">Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g)</p><p>Considere as duas equações termoquímicas abaixo, medidas nas mesmas condições:</p><p class="q-eq">(I) 2 Fe(s) + ³⁄₂ O₂(g) → Fe₂O₃(s) &nbsp;&nbsp;&nbsp; ΔH₁ = −824 kJ</p><p class="q-eq">(II) CO(g) + ½ O₂(g) → CO₂(g) &nbsp;&nbsp;&nbsp; ΔH₂ = −283 kJ</p><p>Ao produzir 560 g de ferro metálico (massa molar = 56 g/mol) nesse processo, ocorre</p>',
      alternativas: {
        A: 'absorção de 125 kJ.',
        B: 'liberação de 25 kJ.',
        C: 'absorção de 250 kJ.',
        D: 'liberação de 250 kJ.',
        E: 'liberação de 125 kJ.'
      },
      correta: 'E',
      comentario: 'Invertendo (I): Fe₂O₃ → 2 Fe + 3/2 O₂ (ΔH = +824 kJ). Multiplicando (II) por 3: 3 CO + 3/2 O₂ → 3 CO₂ (ΔH = 3 × (−283) = −849 kJ). Somando as etapas, cancela-se 3/2 O₂ e obtém-se ΔH_global = +824 − 849 = −25 kJ para a formação de 2 mol de Fe. Como 560 g correspondem a 560 ÷ 56 = 10 mol de Fe (5 vezes mais que na equação), o calor trocado é 5 × (−25) = −125 kJ, isto é, liberação de 125 kJ. Quem esquece o coeficiente 2 do Fe marca D (250 kJ).'
    }
  ]
};
