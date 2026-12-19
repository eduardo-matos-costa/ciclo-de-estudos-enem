/* Missão · Física 03 · Ondas e óptica
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-03'] = {
  id: 'fis-03',
  materia: 'fis',
  titulo: 'Ondas e óptica',
  gancho: 'Como som e luz atravessam o mundo sem levar matéria junto.',
  minutos: 40,

  abertura: {
    incidencia: 'O bloco mais autocontido da prova, e por isso o mais rentável para quem tem pouco tempo',
    porque: 'O enunciado descreve uma tecnologia comum (fone, disco óptico, antena, espelho) e pede o nome do fenômeno por trás dela. Boa parte das questões se resolve sabendo distinguir seis fenômenos, sem conta. Quando a conta aparece, ela é curta.',
    estudar: [
      'Os seis fenômenos ondulatórios e o que separa um do outro',
      'Intensidade e a queda com o quadrado da distância',
      'Efeito Doppler, de forma qualitativa',
      'Espectro eletromagnético e a ordem das cores',
      'Reflexão, refração e imagem real ou virtual'
    ],
    formulas: [
      ['v = λ · f', 'velocidade, comprimento de onda e frequência'],
      ['I = P / (4 · π · r²)', 'intensidade de fonte puntiforme'],
      ['n = c / v', 'índice de refração']
    ],
    napratica: 'Uma frase resolve mais questão deste assunto que qualquer fórmula: a frequência pertence à fonte e a velocidade pertence ao meio.'
  },

  teoria: [
    {
      titulo: 'O que é onda, e as três medidas',
      html: '<p>Onda é uma perturbação que transporta <b>energia sem transportar matéria</b>: a rolha no lago sobe e desce e continua no mesmo lugar.</p>' +
        '<p><b>Ondas mecânicas</b> precisam de meio (o som: explosão no espaço é silenciosa). <b>Ondas eletromagnéticas</b> propagam no vácuo (a luz, a 3 × 10⁸ m/s).</p>' +
        '<p><b>Amplitude</b> carrega a energia; <b>comprimento de onda λ</b> é a distância entre cristas; <b>frequência f</b> é oscilações por segundo (Hz). <b>v = λ · f</b>. Numa corda com λ = 40 cm e f = 25 Hz, v = 10 m/s. Dobrando f, v continua 10 m/s (é a corda que decide) e λ cai para 20 cm.</p>' +
        '<table class="tab"><tr><th>Qualidade do som</th><th>Depende de</th></tr>' +
        '<tr><td>Altura (agudo ou grave)</td><td>frequência</td></tr>' +
        '<tr><td>Intensidade (forte ou fraco)</td><td>amplitude</td></tr>' +
        '<tr><td>Timbre (violão × piano)</td><td>forma da onda</td></tr></table>' +
        '<div class="alerta">"Altura", em Física, é agudo ou grave, e não volume. A prova explora essa confusão do dia a dia.</div>',
      guarde: 'Trocando de meio, a frequência não muda. A velocidade muda, e o comprimento de onda se ajusta.'
    },
    {
      titulo: 'Intensidade, decibel, Doppler e os seis fenômenos',
      html: '<p><b>Intensidade</b> é potência por área. Numa fonte puntiforme a energia se espalha numa esfera de área 4πr²: <b>dobrar a distância divide a intensidade por quatro</b>.</p>' +
        '<p><b>Decibel:</b> β = 10 · log(I/I₀). Cada 10 dB a mais é dez vezes mais intensidade. Duas fontes iguais somam só cerca de 3 dB.</p>' +
        '<p><b>Doppler:</b> aproximando, a frequência percebida sobe (mais agudo); afastando, desce. A fonte não muda nada. Vale para som e para onda eletromagnética.</p>' +
        '<table class="tab"><tr><th>Fenômeno</th><th>O que acontece</th><th>Pista</th></tr>' +
        '<tr><td>Reflexão</td><td>volta ao mesmo meio</td><td>eco, espelho</td></tr>' +
        '<tr><td>Refração</td><td>muda de meio e de direção</td><td>água, lente</td></tr>' +
        '<tr><td>Difração</td><td>contorna obstáculo do tamanho de λ</td><td>fenda estreita</td></tr>' +
        '<tr><td>Interferência</td><td>duas ondas se somam ou se cancelam</td><td>duas fontes, cancelamento</td></tr>' +
        '<tr><td>Polarização</td><td>seleciona uma direção de vibração</td><td>filtro, óculos</td></tr>' +
        '<tr><td>Absorção</td><td>o meio retém a energia</td><td>aquecimento, atenuação</td></tr></table>',
      guarde: 'Abertura muito maior que o comprimento de onda praticamente não difrata. Quando o enunciado informa essa comparação, ele está descartando a difração.'
    },
    {
      titulo: 'Espectro, espelhos e as duas imagens',
      html: '<p><b>Espectro eletromagnético</b>, da menor para a maior frequência: rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X, raios gama. Na luz visível, do maior para o menor comprimento de onda: <b>vermelho, amarelo, verde, azul, violeta</b>.</p>' +
        '<p><b>Espelho côncavo:</b> raio paralelo ao eixo reflete passando pelo foco; raio que passa pelo foco reflete paralelo ao eixo. Equação de Gauss: 1/f = 1/p + 1/p\'. Com f = 12 cm e p = 30 cm, p\' = 20 cm (imagem real).</p>' +
        '<table class="tab"><tr><th></th><th>Imagem real</th><th>Imagem virtual</th></tr>' +
        '<tr><td>Como se forma</td><td>os raios se cruzam de fato</td><td>só os prolongamentos se cruzam</td></tr>' +
        '<tr><td>Projeta em anteparo?</td><td>sim</td><td>não</td></tr></table>' +
        '<p><b>Refração:</b> meio com índice maior deixa a luz mais lenta e desvia mais. Explica a colher "quebrada" no copo, o arco-íris e a lente do olho.</p>',
      guarde: 'Imagem real se projeta num anteparo; imagem virtual, jamais. Esse teste resolve qualquer alternativa sobre a natureza da imagem.'
    }
  ],

  dica: {
    itens: [
      ['A frequência é da fonte, a velocidade é do meio', 'Alternativa que diz que a frequência mudou na refração está errada.'],
      ['Aproximando é agudo, afastando é grave', 'Vale para sirene, buzina, motor e radar, e dispensa a fórmula.'],
      ['Dobrou a distância, a intensidade caiu para um quarto', 'Questão de comparação entre distâncias sai por razão.'],
      ['Procure a palavra-chave do enunciado', 'Mudou de meio: refração. Voltou: reflexão. Duas fontes se cancelando: interferência. Contornou: difração.']
    ],
    mnemonico: 'A frequência é da fonte, a velocidade é do meio.',
    mnemonicoNota: 'Risque a frequência da lista do que pode mudar quando a onda troca de meio.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>O bluetooth é uma tecnologia de comunicação sem fio, de curto alcance, presente em diferentes dispositivos eletrônicos de consumo. Ela permite que aparelhos eletrônicos diferentes se conectem e troquem dados entre si. No padrão bluetooth, denominado de Classe 2, as antenas transmitem sinais de potência igual a 2,4 mW e possibilitam conectar dois dispositivos distanciados até 10 m. Considere que essas antenas se comportam como fontes puntiformes que emitem ondas eletromagnéticas esféricas e que a intensidade do sinal é calculada pela potência por unidade de área. Considere 3 como valor aproximado para π.</p><p>Para que o sinal de bluetooth seja detectado pelas antenas, o valor mínimo de sua intensidade, em W/m², é mais próximo de</p>',
        alternativas: { A: '2,0 × 10⁻⁶', B: '2,0 × 10⁻⁵', C: '2,4 × 10⁻⁵', D: '2,4 × 10⁻³', E: '2,4 × 10⁻¹' },
        correta: 'A'
      },
      passos: [
        'A conexão funciona até 10 m. Quanto mais longe, menor a intensidade: a situação limite (10 m) dá a <b>intensidade mínima</b>.',
        'Potência no SI: 2,4 mW = <b>2,4 × 10⁻³ W</b>.',
        'Área da esfera de raio 10 m: 4 × 3 × 10² = <b>1 200 m²</b>.',
        'I = 2,4 × 10⁻³ ÷ 1 200 = <b>2,0 × 10⁻⁶ W/m²</b>.'
      ],
      atalho: '2,4 ÷ 1,2 dá exatamente 2,0, o que já elimina as três alternativas que começam com 2,4. Entre as duas restantes, 10⁻³ ÷ 10³ = 10⁻⁶.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>Uma ambulância em alta velocidade com a sirene ligada desloca-se em direção a um radar operado por uma pessoa. O radar emite ondas de rádio com frequência f₀ que são refletidas pela dianteira da ambulância, retornando para o detector com frequência f<sub>r</sub>. A percepção do operador do radar, em relação ao som emitido pela sirene, é de que este se altera à medida que a ambulância se aproxima ou se afasta.</p><p>Durante a aproximação, como o operador percebe o som da sirene e qual é a relação entre as frequências f<sub>r</sub> e f₀ medidas pelo radar?</p>',
        alternativas: {
          A: 'Mais grave do que o som emitido e f<sub>r</sub> &lt; f₀.',
          B: 'Mais agudo do que o som emitido e f<sub>r</sub> &lt; f₀.',
          C: 'Mais agudo do que o som emitido e f<sub>r</sub> = f₀.',
          D: 'Mais agudo do que o som emitido e f<sub>r</sub> &gt; f₀.',
          E: 'Mais grave do que o som emitido e f<sub>r</sub> &gt; f₀.'
        },
        correta: 'D'
      },
      passos: [
        'São duas perguntas independentes: o som da sirene e a onda de rádio do radar.',
        'Som: a ambulância se aproxima, as frentes chegam mais juntas, frequência maior: <b>mais agudo</b>. A e E saem.',
        'Radar: a ambulância se aproxima da fonte e recebe frequência maior; ao refletir, vira fonte se aproximando do detector, e a frequência sobe de novo. <b>f<sub>r</sub> &gt; f₀</b>.',
        'A alternativa C aposta que o Doppler só vale para som. Ele vale para qualquer onda.'
      ],
      atalho: 'Tudo que se aproxima chega com frequência maior, sem depender do tipo de onda. As duas metades sobem: só a D tem as duas subindo.'
    }
  ],

  pegadinhas: [
    ['Achar que a frequência muda ao trocar de meio', 'Na refração mudam a velocidade e o comprimento de onda. A frequência é imposta pela fonte e fica igual.'],
    ['Inverter o sentido do Doppler', 'Aproximação aumenta a frequência percebida. E tratar radar como exceção também é erro.'],
    ['Tratar decibel como escala linear', 'Somar ou multiplicar decibéis direto produz valores na casa das centenas, que estão nas alternativas para quem pulou o logaritmo.'],
    ['Confundir imagem real com "imagem que parece estar ali"', 'O critério é geométrico: os raios se cruzam de verdade ou só os prolongamentos. Impressão visual não decide.']
  ],
  checagem: [
    'Qual é a palavra-chave do fenômeno no enunciado?',
    'A onda trocou de meio? Então a frequência ficou igual.',
    'Aproximação ou afastamento?',
    'Os raios se cruzam de fato (real) ou só os prolongamentos (virtual)?'
  ],

  praticar: [
    {
      ano: 'ENEM 2020',
      enunciado: '<p>Os fones de ouvido tradicionais transmitem a música diretamente para os nossos ouvidos. Já os modelos dotados de tecnologia redutora de ruído — Cancelamento de Ruído (CR) — além de transmitirem música, também reduzem todo ruído inconsistente à nossa volta, como o barulho de turbinas de avião e aspiradores de pó. Os fones de ouvido CR não reduzem realmente barulhos irregulares como discursos e choros de bebês. Mesmo assim, a supressão do ronco das turbinas do avião contribui para reduzir a "fadiga de ruído", um cansaço persistente provocado pela exposição a um barulho alto por horas a fio. Esses aparelhos também permitem que nós ouçamos músicas ou assistamos a vídeos no trem ou no avião a um volume muito menor (e mais seguro).</p><p>A tecnologia redutora de ruído CR utilizada na produção de fones de ouvido baseia-se em qual fenômeno ondulatório?</p>',
      alternativas: { A: 'Absorção.', B: 'Interferência.', C: 'Polarização.', D: 'Reflexão.', E: 'Difração.' },
      correta: 'B',
      comentario: 'O fone capta o ruído e emite uma onda de mesma amplitude em oposição de fase: crista encontra vale e as duas se cancelam. É interferência destrutiva. Funciona com o ronco constante, que é previsível, e falha com ruído irregular.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Informações digitais — dados — são gravadas em discos ópticos, como CD e DVD, na forma de cavidades microscópicas. A gravação e a leitura óptica dessas informações são realizadas por um laser (fonte de luz monocromática). Quanto menores as dimensões dessas cavidades, mais dados são armazenados na mesma área do disco. O fator limitante para a leitura de dados é o espalhamento da luz pelo efeito de difração, fenômeno que ocorre quando a luz atravessa um obstáculo com dimensões da ordem de seu comprimento de onda. Essa limitação motivou o desenvolvimento de lasers com emissão em menores comprimentos de onda, possibilitando armazenar e ler dados em cavidades cada vez menores.</p><p>Em qual região espectral se situa o comprimento de onda do laser que otimiza o armazenamento e a leitura de dados em discos de uma mesma área?</p>',
      alternativas: { A: 'Violeta.', B: 'Azul.', C: 'Verde.', D: 'Vermelho.', E: 'Infravermelho.' },
      correta: 'A',
      comentario: 'Cavidades menores exigem comprimento de onda menor. Entre as opções, o violeta tem o menor comprimento de onda, o que permite gravar mais dados na mesma área.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Em 2002, um mecânico da cidade mineira de Uberaba (MG) teve uma ideia para economizar o consumo de energia elétrica e iluminar a própria casa num dia de sol. Para isso, ele utilizou garrafas plásticas PET com água e cloro. Cada garrafa foi fixada ao telhado de sua casa em um buraco com diâmetro igual ao da garrafa, muito maior que o comprimento de onda da luz, com a parte de cima exposta ao sol e a de baixo voltada para dentro do cômodo. Nos últimos dois anos, sua ideia já alcançou diversas partes do mundo e deve atingir a marca de 1 milhão de casas utilizando a "luz engarrafada".</p><p>Que fenômeno óptico explica o funcionamento da "luz engarrafada"?</p>',
      alternativas: { A: 'Difração.', B: 'Absorção.', C: 'Polarização.', D: 'Reflexão.', E: 'Refração.' },
      correta: 'E',
      comentario: 'A luz passa do ar para a água da garrafa e de volta ao ar, mudando de meio e de direção, e isso espalha a luz pelo cômodo. O enunciado descarta a difração ao dizer que o buraco é muito maior que o comprimento de onda.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p><b>Mirascópio 3D: produtor de ilusão instantânea</b></p><p>O equipamento é composto por dois espelhos côncavos E₁ e E₂, apoiados um sobre o outro por suas bordas, de tal forma que o vértice de E₁ coincide com o foco de E₂ e vice-versa. Na abertura circular de E₂, é formada uma imagem tridimensional de um objeto posicionado sobre o vértice de E₁. Essa imagem é formada a partir dos raios procedentes do objeto, refletidos por E₂ e E₁, respectivamente. Os observadores julgam visualizar o objeto quando estão, de fato, visualizando sua imagem. O efeito só é possível porque as superfícies de ambos os espelhos são de extrema qualidade.</p><p>Em suas especificações técnicas, cada espelho côncavo tem 3,8 cm de profundidade, a abertura circular de E₂ tem 5 cm de diâmetro e o equipamento possui 23 cm de largura.</p><p>A natureza da imagem formada e a distância vertical entre cada ponto objeto e seu correspondente ponto imagem são</p>',
      alternativas: { A: 'real e 5 cm.', B: 'real e 3,8 cm.', C: 'real e 7,6 cm.', D: 'virtual e 7,6 cm.', E: 'virtual e 3,8 cm.' },
      correta: 'C',
      comentario: 'O objeto está no foco de E₂: os raios refletem paralelos, chegam a E₁ e convergem no foco dele, que é o vértice de E₂ (a abertura). Os raios se cruzam de verdade: imagem real. A distância vertical é a soma das duas profundidades: 3,8 + 3,8 = 7,6 cm.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em uma demonstração de laboratório sobre propagação ondulatória, uma corda tensionada é posta a oscilar por uma fonte vibratória de frequência constante igual a 50 Hz. O gráfico registra o perfil transversal da corda (deslocamento vertical y em função da posição x) em determinado instante.</p><p>Em seguida, essa onda atravessa uma emenda e passa a se propagar em um segundo trecho de corda mais espesso, no qual a velocidade de propagação cai exatamente à metade da velocidade no primeiro trecho.</p><p>A frequência e o comprimento de onda no segundo trecho da corda valem, respectivamente,</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Perfil instantâneo da onda no primeiro trecho da corda',
        xLabel: 'Posição x (cm)',
        yLabel: 'Deslocamento y (cm)',
        suave: true,
        zero: false,
        x: [0, 5, 10, 15, 20, 25, 30, 35, 40],
        y: [0, 4, 0, -4, 0, 4, 0, -4, 0]
      },
      alternativas: {
        A: '25 Hz e 20 cm.',
        B: '25 Hz e 10 cm.',
        C: '50 Hz e 40 cm.',
        D: '50 Hz e 10 cm.',
        E: '100 Hz e 5 cm.'
      },
      correta: 'D',
      comentario: 'Pelo gráfico, a distância entre duas cristas consecutivas (x = 5 cm e x = 25 cm) é λ₁ = 20 cm = 0,20 m, logo v₁ = λ₁ · f = 0,20 × 50 = 10 m/s. Ao mudar de meio (refração), a frequência depende apenas da fonte e permanece 50 Hz — o que derruba A, B e E. Com v₂ = 5 m/s, temos λ₂ = v₂ / f = 5 / 50 = 0,10 m = 10 cm.'
    }
  ]
};
