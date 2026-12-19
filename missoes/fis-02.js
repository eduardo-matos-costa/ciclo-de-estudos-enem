/* Missão · Física 02 · Termologia
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-02'] = {
  id: 'fis-02',
  materia: 'fis',
  titulo: 'Termologia',
  gancho: 'Para onde o calor vai quando você não está olhando.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto de Física com mais questão conceitual pura, sem conta nenhuma',
    porque: 'Termologia cabe em qualquer cenário: geladeira, asfalto, caldeira, motor de carro. O enunciado descreve um processo comum e pede por qual caminho o calor viajou, quanta energia foi gasta ou por que aquele equipamento tem o formato que tem.',
    estudar: [
      'Calor sensível e calor latente, a divisão que organiza o assunto',
      'Condução, convecção e irradiação',
      'Gases, principalmente quando uma grandeza fica travada',
      'Máquinas térmicas e rendimento',
      'Dilatação, que cai sempre do mesmo jeito'
    ],
    formulas: [
      ['Q = m · c · ΔT', 'muda a temperatura, não o estado'],
      ['Q = m · L', 'muda o estado, não a temperatura'],
      ['P · V / T = constante', 'gases, com T em kelvin']
    ],
    napratica: 'O efeito Joule de Eletricidade é a porta de entrada deste assunto. Todo chuveiro, ferro e secador transforma energia elétrica em calor, e daí em diante quem manda são as regras desta missão.'
  },

  teoria: [
    {
      titulo: 'Calor, temperatura e as duas coisas que o calor faz',
      html: '<p><b>Temperatura</b> mede a agitação das partículas: é propriedade do corpo. <b>Calor</b> é energia em trânsito entre corpos de temperaturas diferentes. Um corpo tem temperatura; um corpo não "tem calor".</p>' +
        '<p><b>Calor sensível</b> muda a temperatura: <b>Q = m · c · ΔT</b>. A água tem calor específico alto (1 cal/g·°C), por isso demora a esquentar e a esfriar. Aquecer 500 g de água de 25 °C a 75 °C exige 500 × 1 × 50 = 25 000 cal.</p>' +
        '<p><b>Calor latente</b> muda o estado, com a temperatura parada: <b>Q = m · L</b>. Derreter 200 g de gelo a 0 °C exige 200 × 80 = 16 000 cal, e a água continua a 0 °C.</p>' +
        '<div class="exemplo"><b>Curva de aquecimento:</b> trechos inclinados são calor sensível; patamares horizontais são calor latente (fusão, vaporização).</div>',
      guarde: 'Termômetro subindo: calor sensível. Termômetro parado com a fonte ligada: calor latente. Muitos processos somam os dois.'
    },
    {
      titulo: 'Os três caminhos do calor e a dilatação',
      html: '<table class="tab"><tr><th>Modo</th><th>O que se move</th><th>Onde acontece</th></tr>' +
        '<tr><td>Condução</td><td>só a energia, de partícula em partícula</td><td>sólidos</td></tr>' +
        '<tr><td>Convecção</td><td>o próprio fluido circula: quente sobe, frio desce</td><td>líquidos e gases</td></tr>' +
        '<tr><td>Irradiação</td><td>onda eletromagnética (infravermelho)</td><td>até no vácuo</td></tr></table>' +
        '<p><b>Condução numa parede:</b> φ = k · A · ΔT / e. Mais condutividade, mais área ou mais diferença de temperatura: mais fluxo. Parede mais grossa: menos fluxo.</p>' +
        '<p>O metal parece mais frio que a toalha na mesma sala porque <b>conduz mais rápido</b> o calor da sua mão, e não porque está mais frio.</p>' +
        '<p><b>Convecção:</b> o congelador fica em cima, o ar-condicionado é instalado alto, o aquecedor vai no chão.</p>' +
        '<p><b>Dilatação:</b> ΔL = L₀ · α · ΔT. Um furo numa chapa <b>aumenta</b> quando a chapa é aquecida.</p>',
      guarde: 'Para nomear o caminho do calor, pergunte o que está se movendo: só energia, o fluido inteiro ou uma onda.'
    },
    {
      titulo: 'Gases, primeira lei e por que nenhum motor rende 100%',
      html: '<p>Para massa fixa de gás, <b>P · V / T</b> se conserva, com T obrigatoriamente em <b>kelvin</b> (T = °C + 273).</p>' +
        '<table class="tab"><tr><th>Transformação</th><th>O que trava</th><th>O que sobra</th></tr>' +
        '<tr><td>Isotérmica</td><td>temperatura</td><td>P · V constante</td></tr>' +
        '<tr><td>Isobárica</td><td>pressão</td><td>V / T constante</td></tr>' +
        '<tr><td>Isovolumétrica</td><td>volume</td><td>P / T constante</td></tr>' +
        '<tr><td>Adiabática</td><td>troca de calor</td><td>a temperatura muda pelo trabalho</td></tr></table>' +
        '<div class="exemplo"><b>Exemplo.</b> Recipiente rígido a 2 atm e 27 °C aquecido a 87 °C: 300 K → 360 K, logo P = 2 × 360/300 = 2,4 atm.</div>' +
        '<p><b>Primeira lei:</b> ΔU = Q − W. O calor que entra vira energia interna ou trabalho.</p>' +
        '<p><b>Máquina térmica:</b> η = W / Q<sub>quente</sub>. Recebe 800 J e rejeita 600 J: entrega 200 J, rendimento 25%. A <b>segunda lei</b> proíbe 100%: sempre há calor descartado na fonte fria.</p>',
      guarde: 'Toda máquina térmica joga calor fora. O trabalho útil é o calor recebido menos o rejeitado.'
    }
  ],

  dica: {
    itens: [
      ['Olhe o termômetro antes de escolher a fórmula', 'Temperatura varia: m · c · ΔT. Temperatura parada e estado mudando: m · L. Processo que faz os dois pede as duas contas.'],
      ['Pergunte o que está se movendo', 'Só a energia: condução. O fluido: convecção. Atravessa o vácuo: irradiação.'],
      ['Variação dispensa conversão', 'Uma variação de 30 °C vale 30 K. Mas quando a temperatura entra sozinha, em conta de gás, o kelvin é obrigatório.'],
      ['Corte o que é igual nos dois lados', 'Ao comparar duas situações, elimine espessura, massa ou tempo que se repetem. Sobra uma razão simples.']
    ],
    mnemonico: 'Sensível mexe no termômetro, latente mexe no estado.',
    mnemonicoNota: 'Duas temperaturas diferentes no enunciado avisam que há uma parcela sensível.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>O objetivo de recipientes isolantes térmicos é minimizar as trocas de calor com o ambiente externo. Essa troca de calor é proporcional à condutividade térmica k e à área interna das faces do recipiente, bem como à diferença de temperatura entre o ambiente externo e o interior do recipiente, além de ser inversamente proporcional à espessura das faces.</p><p>A fim de avaliar a qualidade de dois recipientes A (40 cm × 40 cm × 40 cm) e B (60 cm × 40 cm × 40 cm), de faces de mesma espessura, uma estudante compara suas condutividades térmicas k<sub>A</sub> e k<sub>B</sub>. Para isso suspende, dentro de cada recipiente, blocos idênticos de gelo a 0 °C, de modo que suas superfícies estejam em contato apenas com o ar. Após um intervalo de tempo, ela abre os recipientes enquanto ambos ainda contêm um pouco de gelo e verifica que a massa de gelo que se fundiu no recipiente B foi o dobro da que se fundiu no recipiente A.</p><p>A razão k<sub>A</sub>/k<sub>B</sub> é mais próxima de</p>',
        alternativas: { A: '0,50', B: '0,67', C: '0,75', D: '1,33', E: '2,00' },
        correta: 'B'
      },
      passos: [
        'Gelo a 0 °C que continua a 0 °C: é calor latente puro. <b>Dobro de massa fundida = dobro de calor recebido</b>.',
        'Mesma espessura, mesmo ambiente, mesmo tempo: corte tudo isso e sobra o produto k · A. Logo k<sub>B</sub> · A<sub>B</sub> = 2 · k<sub>A</sub> · A<sub>A</sub>.',
        'Áreas das seis faces: A<sub>A</sub> = 6 × 40 × 40 = <b>9 600 cm²</b>. A<sub>B</sub> = 2(60 × 40) + 2(40 × 40) + 2(60 × 40) = <b>12 800 cm²</b>.',
        'k<sub>A</sub>/k<sub>B</sub> = A<sub>B</sub> ÷ (2 · A<sub>A</sub>) = 12 800 ÷ 19 200 ≈ <b>0,67</b>.'
      ],
      atalho: 'B derreteu o dobro com só um terço a mais de área: o material de B conduz mais, e k<sub>A</sub>/k<sub>B</sub> é menor que 1 (D e E saem). A razão de áreas é 4/3, e metade disso é 2/3.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Em uma indústria alimentícia, para produção de doce de leite, utiliza-se um tacho de parede oca com uma entrada para vapor de água a 120 °C e uma saída para água líquida em equilíbrio com o vapor a 100 °C. Ao passar pela parte oca do tacho, o vapor de água transforma-se em líquido, liberando energia. A parede transfere essa energia para o interior do tacho, resultando na evaporação de água e consequente concentração do produto.</p><p>No processo de concentração do produto, é utilizada energia proveniente</p>',
        alternativas: {
          A: 'somente do calor latente de vaporização.',
          B: 'somente do calor latente de condensação.',
          C: 'do calor sensível e do calor latente de vaporização.',
          D: 'do calor sensível e do calor latente de condensação.',
          E: 'do calor latente de condensação e do calor latente de vaporização.'
        },
        correta: 'D'
      },
      passos: [
        'A pergunta é sobre a <b>procedência</b> da energia: o que acontece dentro da parede oca.',
        'O vapor entra a 120 °C e chega a 100 °C ainda gasoso: a temperatura cai sem mudar o estado. É <b>calor sensível</b>.',
        'A 100 °C, o vapor vira líquido com a temperatura parada: <b>calor latente de condensação</b>.',
        'A evaporação do doce é o destino da energia, e não a origem. Resposta: sensível + condensação.'
      ],
      atalho: 'Duas temperaturas diferentes no enunciado (120 °C e 100 °C) denunciam uma etapa de calor sensível. Isso derruba de cara as alternativas com "somente".'
    }
  ],

  pegadinhas: [
    ['Contar só o calor latente', 'A mudança de estado rouba a atenção e o trecho de aquecimento ou resfriamento passa em branco. A prova sempre oferece a alternativa com "somente".'],
    ['Comparar materiais sem comparar as áreas', 'O fluxo depende de k · A. Mudar o formato muda o resultado, mesmo com o material idêntico.'],
    ['Tratar sensação térmica como temperatura', 'Objetos na mesma sala estão na mesma temperatura. O metal parece frio porque conduz o calor da pele mais rápido.'],
    ['Usar grau Celsius em conta de gás', 'A lei dos gases exige kelvin. O erro é gritante quando as temperaturas estão perto de zero grau.']
  ],
  checagem: [
    'A temperatura variou, o estado mudou, ou os dois?',
    'O que está se movendo: energia, fluido ou onda?',
    'Converti para kelvin na conta de gás?',
    'Rendimento acima de 50% num motor comum? Refaça.'
  ],

  praticar: [
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Aquecedores solares são equipamentos utilizados para o aquecimento de água pelo calor do Sol. São compostos por coletores solares, nos quais ocorre o aquecimento da água, e por um reservatório térmico, em que é armazenada a água quente para ser utilizada posteriormente. Nesses sistemas por circulação natural, o coletor fica instalado abaixo do reservatório: a água fria desce do reservatório para o coletor, e a água aquecida sobe do coletor para o reservatório, que possui isolamento térmico.</p><p>O processo pelo qual ocorre transferência de calor dos coletores solares para o reservatório térmico é a</p>',
      alternativas: { A: 'difusão.', B: 'absorção.', C: 'condução.', D: 'irradiação.', E: 'convecção.' },
      correta: 'E',
      comentario: 'A água aquecida fica menos densa e sobe; a fria desce. O próprio fluido circula levando a energia: convecção. A irradiação age antes, do Sol até o coletor, e não é o trecho perguntado.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p>As panelas de pressão reduzem o tempo de cozimento dos alimentos por elevar a temperatura de ebulição da água. Os usuários conhecedores do utensílio normalmente abaixam a intensidade do fogo em panelas de pressão após estas iniciarem a saída dos vapores.</p><p>Ao abaixar o fogo, reduz-se a chama, pois assim evita-se o(a)</p>',
      alternativas: { A: 'aumento da pressão interna e os riscos de explosão.', B: 'dilatação da panela e a desconexão com sua tampa.', C: 'perda da qualidade nutritiva do alimento.', D: 'deformação da borracha de vedação.', E: 'consumo de gás desnecessário.' },
      correta: 'E',
      comentario: 'Depois que a água ferve, a temperatura fica travada no ponto de ebulição daquela pressão, e a válvula libera o excesso. Chama maior só evapora mais água e queima mais gás, sem cozinhar antes. O risco de explosão é controlado pela válvula.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>O diagrama P-V do ciclo de Otto representa um motor de combustão interna, como os motores a gasolina ou a etanol, utilizados nos automóveis. As etapas estão descritas no quadro.</p><table class="q-tab"><tr><th>Etapa</th><th>Processo</th><th>Descrição</th></tr><tr><td>I</td><td>0 a 1</td><td>Admissão isobárica da mistura ar-combustível no cilindro do motor.</td></tr><tr><td>II</td><td>1 a 2</td><td>Compressão adiabática da mistura.</td></tr><tr><td>III</td><td>2 a 3</td><td>Introdução de energia na forma de calor da combustão.</td></tr><tr><td>IV</td><td>3 a 4</td><td>Expansão adiabática.</td></tr><tr><td>V</td><td>4 a 1</td><td>Liberação de energia na forma de calor.</td></tr><tr><td>VI</td><td>1 a 0</td><td>Liberação dos gases resultantes da combustão.</td></tr></table><p>A transformação da energia térmica em energia útil ocorre na etapa</p>',
      alternativas: { A: 'II.', B: 'III.', C: 'IV.', D: 'V.', E: 'VI.' },
      correta: 'C',
      comentario: 'A energia útil sai como trabalho do gás empurrando o pistão, o que acontece na expansão (etapa IV). A etapa III só introduz calor, e a V descarta calor para a fonte fria.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em um laboratório de controle de qualidade, uma amostra de 200 g de uma substância pura, inicialmente sólida a −20 °C, foi aquecida continuamente por uma fonte térmica que fornece calor à taxa constante de 600 cal/min, sem perdas para o ambiente. A curva de aquecimento registrada está representada no gráfico.</p><p>Com base nos dados do gráfico, o calor latente de fusão e o calor específico na fase líquida dessa substância são, respectivamente,</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Curva de aquecimento da amostra (200 g)',
        xLabel: 'Tempo (min)',
        yLabel: 'Temperatura (°C)',
        zero: false,
        x: [0, 2, 4, 6, 8, 10, 12, 14, 16],
        y: [-20, 0, 0, 0, 0, 0, 15, 30, 45]
      },
      alternativas: {
        A: '24 cal/g e 0,40 cal/(g·°C).',
        B: '30 cal/g e 0,40 cal/(g·°C).',
        C: '24 cal/g e 0,30 cal/(g·°C).',
        D: '18 cal/g e 0,60 cal/(g·°C).',
        E: '48 cal/g e 0,20 cal/(g·°C).'
      },
      correta: 'A',
      comentario: 'O patamar horizontal a 0 °C representa a fusão e dura de t = 2 min até t = 10 min (Δt = 8 min). O calor absorvido na fusão é Q = 8 × 600 = 4 800 cal, logo L = 4 800 ÷ 200 = 24 cal/g (quem pega de 0 a 10 min acha 30 cal/g, letra B). Na fase líquida (10 min a 16 min, Δt = 6 min), o calor fornecido é Q = 6 × 600 = 3 600 cal para variar ΔT = 45 °C: c = 3 600 ÷ (200 × 45) = 0,40 cal/(g·°C). A alternativa C confunde com o calor específico da fase sólida (0,30 cal/g·°C).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Um cilindro de aço indeformável utilizado em mergulho autônomo contém ar comprimido à pressão de 180 atm quando armazenado em uma sala climatizada a 27 °C. Por descuido, o cilindro é deixado dentro de um veículo fechado ao sol, onde a temperatura do gás atinge 77 °C. Sabe-se que a válvula de segurança do cilindro é calibrada para abrir caso a pressão interna ultrapasse 200 atm.</p><p>Considerando o ar como um gás ideal e desprezando a dilatação térmica do cilindro, o que ocorre com a pressão interna e com a válvula de segurança nessa situação?</p>',
      alternativas: {
        A: 'A pressão cai para 154 atm e a válvula permanece fechada.',
        B: 'A pressão sobe para 210 atm e a válvula abre para aliviar o excesso.',
        C: 'A pressão sobe para 195 atm e a válvula permanece fechada.',
        D: 'A pressão sobe para 230 atm e a válvula abre para aliviar o excesso.',
        E: 'A pressão sobe para 513 atm e a válvula abre para aliviar o excesso.'
      },
      correta: 'B',
      comentario: 'Como o volume do cilindro é constante (transformação isovolumétrica), vale P₁/T₁ = P₂/T₂ com temperatura obrigatória em kelvin: T₁ = 27 + 273 = 300 K e T₂ = 77 + 273 = 350 K. Assim, P₂ = 180 × (350/300) = 210 atm. Como 210 atm supera o limite de 200 atm, a válvula abre. A alternativa E é a pegadinha clássica de calcular 180 × (77/27) ≈ 513 atm usando graus Celsius.'
    }
  ]
};
