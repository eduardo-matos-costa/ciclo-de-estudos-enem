/* Missão · Física 01 · Eletricidade
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-01'] = {
  id: 'fis-01',
  materia: 'fis',
  titulo: 'Eletricidade',
  gancho: 'O que acontece dentro do fio quando você aperta o interruptor.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto de Física que mais cai, e o que mais tem conta fechada',
    porque: 'O enunciado quase sempre traz um aparelho de verdade (lâmpada, LED, régua de tomadas, chuveiro, fusível) e pergunta se ele funciona, quanto consome ou onde deve ser ligado. A pergunta é técnica; o cenário é a sua casa.',
    estudar: [
      'Série contra paralelo, o que separa quem acerta de quem chuta',
      'Lei de Ohm e potência elétrica',
      'Leitura da etiqueta do aparelho',
      'Campo elétrico e blindagem, a parte conceitual',
      'Indução eletromagnética, que é como a eletricidade é gerada'
    ],
    formulas: [
      ['V = R · i', 'lei de Ohm'],
      ['P = V · i = R · i² = V²/R', 'potência elétrica'],
      ['E = P · t', 'consumo, em kWh com P em kW e t em h']
    ],
    napratica: 'Toda etiqueta traz dois números, e com eles você tira o terceiro. Um aparelho de 127 V e 1 100 W puxa cerca de 8,7 A, e é isso que decide se o disjuntor aguenta.'
  },

  teoria: [
    {
      titulo: 'Carga, campo e a jaula que protege',
      html: '<p>Eletrizar um corpo é desequilibrar a conta entre prótons e elétrons, e isso acontece sempre <b>movendo elétrons</b>: o núcleo não sai do lugar. Há três formas: <b>atrito</b> (um material arranca elétrons do outro), <b>contato</b> (o corpo eletrizado divide o excesso) e <b>indução</b> (o corpo se aproxima sem encostar e só empurra os elétrons do outro para um lado).</p>' +
        '<p><b>Campo elétrico</b> é a modificação que a carga faz no espaço ao redor. As linhas saem da carga positiva e chegam à negativa. A força entre cargas cai com o quadrado da distância: dobre a distância e ela vira um quarto.</p>' +
        '<div class="exemplo"><b>Blindagem eletrostática.</b> Dentro de um metal oco, os elétrons livres se redistribuem na superfície e cancelam o campo externo. O campo dentro da cavidade é <b>zero</b>, e as linhas de fora contornam o metal. É por isso que o rádio falha no elevador e que o carro protege numa tempestade de raios.</div>',
      guarde: 'Eletrização move elétron, nunca próton. Dentro de metal oco o campo elétrico é zero, por mais forte que seja o campo de fora.'
    },
    {
      titulo: 'Corrente, resistência e as duas formas de ligar',
      html: '<p>Corrente é carga atravessando o fio por segundo (ampère). Para ela existir é preciso uma diferença de potencial (volt), e o material oferece resistência (ohm): <b>V = R · i</b>. Um resistor de 20 Ω sob 60 V é percorrido por 3 A; com 120 V, por 6 A.</p>' +
        '<table class="tab"><tr><th></th><th>Série</th><th>Paralelo</th></tr>' +
        '<tr><td>Corrente</td><td>igual em todos</td><td>se reparte entre os ramos</td></tr>' +
        '<tr><td>Tensão</td><td>se reparte</td><td>igual em todos</td></tr>' +
        '<tr><td>Resistência total</td><td>soma direta</td><td>soma dos inversos: dá menos que a menor</td></tr>' +
        '<tr><td>Se um queima</td><td>todos apagam</td><td>os outros continuam</td></tr></table>' +
        '<div class="exemplo"><b>Exemplo.</b> 30 Ω e 60 Ω em série valem 90 Ω. Em paralelo: 1/30 + 1/60 = 3/60, ou seja, 20 Ω, menos que os 30 Ω da menor.</div>',
      guarde: 'Série divide a tensão e mantém a corrente. Paralelo divide a corrente e mantém a tensão.'
    },
    {
      titulo: 'Potência, consumo e indução',
      html: '<p><b>Potência</b> é quanta energia o aparelho converte por segundo: <b>P = V · i</b>. Substituindo a lei de Ohm saem P = R · i² e P = V²/R. Um chuveiro de 220 V e 4 400 W puxa 20 A e tem 11 Ω.</p>' +
        '<p><b>A conta de luz cobra energia</b>, em kWh: E = P · t, com P em kW e t em horas. Uma lâmpada de 100 W, 5 horas por dia, 30 dias: 0,1 × 5 × 30 = 15 kWh.</p>' +
        '<p><b>Efeito Joule:</b> corrente atravessando resistência gera calor. No chuveiro é o objetivo; no fio fino, é perda.</p>' +
        '<p><b>Indução eletromagnética:</b> quando o campo magnético que atravessa uma bobina <b>varia</b>, aparece tensão nela. Girar um ímã perto de uma bobina faz o campo variar, e é isso que acontece em toda usina, movida a água, vapor ou vento. Campo parado, por mais intenso, não induz nada.</p>',
      guarde: 'O que induz corrente é a variação do campo magnético, e não a presença dele.'
    }
  ],

  dica: {
    itens: [
      ['Série segura, paralelo partilha', 'Em série a corrente é a mesma; em paralelo a tensão é a mesma. Escreva isso no canto do rascunho antes de olhar o circuito.'],
      ['A etiqueta dá dois, você tira o terceiro', 'Com P = V · i e V = R · i você extrai qualquer grandeza. Antes de procurar dado faltando, olhe a etiqueta.'],
      ['Variou, induziu', 'Toda questão de indução se resolve procurando o que está variando. Se nada varia, não há corrente induzida.'],
      ['Confira a unidade antes da conta', 'Miliampère não é ampère e quilowatt não é watt. Erro por fator de mil quase sempre é conversão esquecida.']
    ],
    mnemonico: 'Série segura a corrente, paralelo partilha a tensão.',
    mnemonicoNota: 'Só com isso já se resolve a maior parte das questões de circuito.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p>Uma lanterna funciona com três pilhas de resistência interna igual a 0,5 Ω cada, ligadas em série. Quando posicionadas corretamente, devem acender a lâmpada incandescente de especificações 4,5 W e 4,5 V. Cada pilha na posição correta gera uma f.e.m. (força eletromotriz) de 1,5 V. Uma pessoa, ao trocar as pilhas da lanterna, comete o equívoco de inverter a posição de uma das pilhas. Considere que as pilhas mantêm contato independentemente da posição.</p><p>Com esse equívoco, qual é a intensidade de corrente que passa pela lâmpada ao se ligar a lanterna?</p>',
        alternativas: { A: '0,25 A', B: '0,33 A', C: '0,75 A', D: '1,00 A', E: '1,33 A' },
        correta: 'A'
      },
      passos: [
        'Resistência da lâmpada pela etiqueta: R = V²/P = 4,5² ÷ 4,5 = <b>4,5 Ω</b>.',
        'Some as f.e.m. com sinal: duas empurram para um lado e uma para o outro. 1,5 + 1,5 − 1,5 = <b>1,5 V</b>.',
        'Some <b>todas</b> as resistências internas, inclusive a da pilha invertida: 3 × 0,5 = <b>1,5 Ω</b>. Inverter a pilha muda para onde ela empurra, mas ela continua no circuito.',
        'Lei de Ohm no circuito inteiro: i = 1,5 ÷ (4,5 + 1,5) = 1,5 ÷ 6 = <b>0,25 A</b>.'
      ],
      atalho: 'A lâmpada recebe um terço da tensão prevista. Sem resistência interna, a corrente cairia para um terço de 1 A (0,33 A, a alternativa B). Com resistência interna ela tem de ser menor que isso: só sobra 0,25 A.'
    },
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Em sua maioria, os equipamentos eletrônicos domésticos demandam baixa potência elétrica em corrente contínua. Para alimentá-los, uma fonte externa ou embutida transforma a corrente alternada em corrente contínua de baixa tensão. Entretanto, cada equipamento tem suas especificidades, e muitas vezes não é possível simplesmente trocar essas fontes sem levar em conta a tensão, a corrente ou a potência elétrica de saída.</p><p>Considere um equipamento de resistência elétrica R<sub>C</sub> que funciona corretamente apenas em um dado valor de tensão. Porém, a única fonte de alimentação disponível fornece uma tensão 20% superior à tensão recomendada. Para adaptar essa fonte ao aparelho, a associação de um resistor de proteção R<sub>P</sub>, de potência adequada, se faz necessária.</p><p>A configuração adequada do circuito e o valor do resistor de proteção, em relação ao valor da resistência do equipamento, são:</p><p class="q-fonte">As alternativas originais são esquemas de circuito; aqui elas aparecem descritas em texto.</p>',
        alternativas: {
          A: 'R<sub>P</sub> em série com o equipamento, com R<sub>P</sub> = 1,2 · R<sub>C</sub>.',
          B: 'R<sub>P</sub> em série com o equipamento, com R<sub>P</sub> = 2,2 · R<sub>C</sub>.',
          C: 'R<sub>P</sub> em paralelo com o equipamento, com R<sub>P</sub> = 1,2 · R<sub>C</sub>.',
          D: 'R<sub>P</sub> em paralelo com o equipamento, com R<sub>P</sub> = 2,2 · R<sub>C</sub>.',
          E: 'R<sub>P</sub> em série com o equipamento, com R<sub>P</sub> = 0,2 · R<sub>C</sub>.'
        },
        correta: 'E'
      },
      passos: [
        'Decida a ligação antes da conta. O problema é <b>sobra de tensão</b>. Em paralelo, os dois recebem a mesma tensão, e nada se resolve. Só a ligação <b>em série</b> reparte a tensão. C e D saem.',
        'Chame de V a tensão que o equipamento precisa. A fonte entrega <b>1,2 · V</b>.',
        'Em série, a tensão se reparte na proporção das resistências: 1,2 · V · R<sub>C</sub> ÷ (R<sub>C</sub> + R<sub>P</sub>) = V.',
        'Cortando V: 1,2 · R<sub>C</sub> = R<sub>C</sub> + R<sub>P</sub>, logo <b>R<sub>P</sub> = 0,2 · R<sub>C</sub></b>.'
      ],
      atalho: 'O resistor de proteção só precisa "gastar" a sobra, que é 20% da tensão do equipamento. Em série, quem fica com 20% da tensão do outro precisa ter 20% da resistência dele. Sai sem álgebra.'
    }
  ],

  pegadinhas: [
    ['Esquecer a resistência da pilha invertida', 'O aluno subtrai a f.e.m. da pilha invertida e esquece que a resistência interna dela continua no circuito. A conta vira 1,5/4,5 = 0,33 A, que está lá esperando como alternativa.'],
    ['Trocar série por paralelo na hora de proteger', 'Quando sobra tensão, só a série resolve, porque o paralelo mantém a mesma tensão nos dois ramos.'],
    ['Confundir a corrente do divisor com a do aparelho', 'Num divisor de tensão há duas correntes: a que percorre os resistores e a que entra no equipamento. A prova oferece as duas como alternativa.'],
    ['Usar a tensão da fonte no lugar da tensão do trecho', 'O aparelho ligado entre dois pontos do divisor recebe só a tensão daquele trecho, e não a tensão total.']
  ],
  checagem: [
    'A ligação é em série ou em paralelo? O que é igual em cada componente?',
    'Tirei o dado que faltava da etiqueta do aparelho?',
    'Converti mA, kW e kΩ antes de fazer a conta?',
    'Em indução: o que está variando?'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>O fogão por indução funciona a partir do surgimento de uma corrente elétrica induzida no fundo da panela, com consequente transformação de energia elétrica em calor por efeito Joule. A principal vantagem desses fogões é a eficiência energética, que é substancialmente maior que a dos fogões convencionais.</p><p>A corrente elétrica mencionada é induzida por</p>',
      alternativas: { A: 'radiação.', B: 'condução.', C: 'campo elétrico variável.', D: 'campo magnético variável.', E: 'ressonância eletromagnética.' },
      correta: 'D',
      comentario: 'Indução exige variação de campo magnético. A bobina do fogão gera um campo que varia muito rápido, e essa variação induz corrente no fundo metálico da panela.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p>Um estudante tem uma fonte de tensão com corrente contínua que opera em tensão fixa de 12 V. Como precisa alimentar equipamentos que operam em tensões menores, ele emprega quatro resistores de 100 Ω para construir um divisor de tensão. Obtém-se este divisor associando os resistores em série, entre os pontos A, B, C, D e E, nessa ordem (um resistor entre A e B, outro entre B e C, outro entre C e D e outro entre D e E), com a fonte ligada entre A e E. Os aparelhos podem ser ligados entre os pontos A, B, C, D e E, dependendo da tensão especificada.</p><p>Ele tem um equipamento que opera em 9,0 V com uma resistência interna de 10 kΩ.</p><p>Entre quais pontos do divisor de tensão esse equipamento deve ser ligado para funcionar corretamente e qual será o valor da intensidade da corrente nele estabelecida?</p><p class="q-fonte">A figura original foi substituída pela descrição da montagem.</p>',
      alternativas: { A: 'Entre A e C; 30 mA.', B: 'Entre B e E; 30 mA.', C: 'Entre A e D; 1,2 mA.', D: 'Entre B e E; 0,9 mA.', E: 'Entre A e E; 0,9 mA.' },
      correta: 'D',
      comentario: 'Os quatro resistores em série somam 400 Ω, e cada um fica com 3 V. Os 9 V pedem um trecho de três resistores, como de B a E. A corrente no equipamento é 9 ÷ 10 000 = 0,9 mA. A alternativa B usa a corrente do divisor (12/400 = 30 mA), e não a do aparelho.'
    }
  ]
};
