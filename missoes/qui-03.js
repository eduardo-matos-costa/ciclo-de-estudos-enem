/* Missão · Química 03 · Estequiometria
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-03'] = {
  id: 'qui-03',
  materia: 'qui',
  titulo: 'Estequiometria',
  gancho: 'Dado um número no começo da reação, qual número sai no fim. O procedimento é sempre o mesmo.',
  minutos: 40,

  abertura: {
    incidencia: 'Presença praticamente garantida em Ciências da Natureza, quase sempre com contexto brasileiro',
    porque: 'Nas 7 questões de estequiometria levantadas pela apostila, a prova entregou a equação balanceada e as massas molares em todas. Então decorar massa atômica é desperdício. O aluno costuma entender o conceito e errar a conta: o erro típico aqui é de procedimento, como aplicar rendimento ao contrário ou esquecer de converter a temperatura.',
    estudar: [
      'Mol e massa molar: n = m/M de cabeça',
      'Montar a proporção só com coeficientes, e sempre em mol',
      'Pureza age na entrada, rendimento age na saída',
      'Reagente limitante e excesso declarado em porcentagem',
      'Conversões: Celsius para Kelvin, mL para L, mg para kg'
    ],
    formulas: [
      ['n = m / M', 'mol = massa ÷ massa molar'],
      ['N = n × 6,02 × 10²³', 'número de partículas'],
      ['P · V = n · R · T', 'gás ideal, com T em kelvin'],
      ['T(K) = T(°C) + 273', 'a conversão que o ENEM não faz por você'],
      ['n = C × V', 'mol em solução']
    ],
    napratica: 'A questão do nióbio de 2025, uma das mais trabalhosas daquele ano, se apoia num conceito só: o excesso de reagente declarado em porcentagem.'
  },

  teoria: [
    {
      titulo: 'Mol: a régua entre a balança e as partículas',
      html: '<p>Antes de qualquer conta, separe <b>coeficiente</b> de <b>índice</b>. Em 2 H₂SO₄, o 2 da frente é coeficiente (quantidade, e você ajusta ao balancear). Os números pequenos são índices (identidade da substância): mexer neles troca a substância.</p>' +
        '<p><b>Mol</b> é uma unidade de contagem, como a dúzia, só que de 6,02 × 10²³ entidades. Diga sempre de quê: um mol de átomos de oxigênio é diferente de um mol de O₂.</p>' +
        '<p><b>Massa molar</b> é a massa de um mol, em g/mol. A química reage por número de partículas, mas a balança mede massa. O mol traduz um no outro, e por isso quase toda questão passa por ele no meio do caminho.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> 90 g de água (M = 18 g/mol) são 90 ÷ 18 = 5 mol, ou seja, 5 × 6,02 × 10²³ ≈ 3,0 × 10²⁴ moléculas.</div>',
      guarde: 'Toda conta de estequiometria tem o mol no meio. Converta para mol, faça a proporção, converta de volta.'
    },
    {
      titulo: 'Balanceamento e proporção',
      html: '<ul><li><b>Lavoisier:</b> a massa se conserva, por isso a equação precisa estar balanceada.</li><li><b>Proust:</b> as proporções são fixas, por isso vale regra de três.</li><li><b>Gay-Lussac:</b> gases se combinam em proporções simples de volume, nas mesmas condições.</li></ul>' +
        '<p>A regra que mais economiza tempo: <b>os coeficientes são proporção em mol</b>. Também valem em volume, mas só entre gases e nas mesmas condições. Nunca use coeficiente como proporção direta entre massas.</p>' +
        '<p>Sobre volume molar: os livros trazem 22,4 L/mol nas condições normais, mas o ENEM já usou 22 L/mol (2024). Use sempre o valor do enunciado.</p>' +
        '<div class="exemplo"><b>O procedimento nunca muda:</b> 1) escreva a equação; 2) confira o balanceamento; 3) converta para mol; 4) monte a proporção com os coeficientes; 5) converta para a unidade pedida.</div>',
      guarde: 'Muda só o cenário do enunciado. Reconhecer isso transforma estequiometria em assunto mecânico.'
    },
    {
      titulo: 'Limitante, pureza e rendimento',
      html: '<p><b>Reagente limitante:</b> calcule o mol de cada reagente e divida pelo seu coeficiente. O menor quociente acaba primeiro e decide quanto produto se forma.</p>' +
        '<p>O ENEM prefere a versão em que o <b>excesso já vem declarado</b> ("10% de excesso de alumínio"). Seu trabalho é aplicar essa correção no fim, multiplicando por 1,1.</p>' +
        '<table class="tab"><tr><th></th><th>Pureza</th><th>Rendimento</th></tr>' +
        '<tr><td>Onde age</td><td>na ENTRADA</td><td>na SAÍDA</td></tr>' +
        '<tr><td>Como usar</td><td>converta a amostra em massa pura antes da proporção</td><td>calcule como se fosse 100% e corrija depois</td></tr></table>' +
        '<p>Quanto de <b>produto sai</b>: multiplique pelo rendimento. Quanto de <b>reagente preciso</b>: divida por ele.</p>' +
        '<p>Em reações em sequência, cancele o intermediário e monte a proporção direto entre a primeira espécie dada e a última pedida.</p>',
      guarde: 'Se a pergunta é sobre matéria-prima, o resultado precisa ser MAIOR que o valor estequiométrico puro. Se deu menor, você inverteu a conta.'
    }
  ],

  dica: {
    itens: [
      ['Leia a última linha primeiro', 'Saiba o que se pede antes do contexto. Depois resuma em "de quem para quem" e ignore o resto da equação.'],
      ['A coluna de unidade', 'Na regra de três, escreva a unidade em cima do número e mantenha a mesma grandeza na mesma coluna.'],
      ['Limitante em dez segundos', 'Mol de cada reagente ÷ coeficiente. O menor é o limitante.'],
      ['O teste do dado não usado', 'Sobrou dado do enunciado sem usar? Falta um passo. O ENEM raramente dá número de enfeite.']
    ],
    mnemonico: 'Pureza é porta de entrada. Rendimento é porta de saída.',
    mnemonicoNota: 'Produto que sai: multiplique. Reagente que preciso: divida.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2017',
        enunciado: '<p>O ácido acetilsalicílico, AAS (massa molar igual a 180 g/mol), é sintetizado a partir da reação do ácido salicílico (massa molar igual a 138 g/mol) com anidrido acético, usando-se ácido sulfúrico como catalisador, conforme a equação química:</p><p class="q-eq">C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + C₂H₄O₂</p><p class="q-fonte">Ácido salicílico (C₇H₆O₃) + anidrido acético (C₄H₆O₃) → AAS (C₉H₈O₄) + ácido acético (C₂H₄O₂).</p><p>Após a síntese, o AAS é purificado e o rendimento final é de aproximadamente 50%. Devido às suas propriedades farmacológicas (antitérmico, analgésico, anti-inflamatório e antitrombótico), o AAS é utilizado como medicamento na forma de comprimidos, nos quais se emprega tipicamente uma massa de 500 mg dessa substância.</p><p>Uma indústria farmacêutica pretende fabricar um lote de 900 mil comprimidos, de acordo com as especificações do texto. Qual é a massa de ácido salicílico, em kg, que deve ser empregada para esse fim?</p>',
        alternativas: { A: '293', B: '345', C: '414', D: '690', E: '828' },
        correta: 'D'
      },
      passos: [
        'AAS do lote: 900 000 × 500 mg = 450 000 g = <b>450 kg</b>.',
        'Proporção 1 para 1 entre ácido salicílico e AAS, convertida pelas massas molares: 450 × (138 ÷ 180) = <b>345 kg</b>.',
        'A pergunta é quanto de matéria-prima a fábrica precisa: <b>divida</b> pelo rendimento. 345 ÷ 0,50 = <b>690 kg</b>.'
      ],
      atalho: 'A alternativa B (345) é a massa sem rendimento. Se a fábrica aproveita só metade, ela precisa comprar MAIS matéria-prima.'
    },
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Apaixonada por culinária e química, uma chefe de cozinha calculou que, para promover o crescimento adequado da massa durante o cozimento de um bolo a 180 °C (453 K) e 1,00 atm, ela precisaria utilizar uma quantidade de fermento químico suficiente para produzir um volume de gás igual a 4,00 L. Com esse objetivo, ela escolheu utilizar o bicarbonato de amônio, um composto que, sob aquecimento, degrada-se em três gases distintos, que são os responsáveis pelo crescimento da massa. A decomposição do bicarbonato de amônio ocorre conforme a equação química apresentada e, nas condições do cozimento, seu rendimento é de 80%.</p><p class="q-eq">NH₄HCO₃(s) → NH₃(g) + CO₂(g) + H₂O(g)</p><p>Considere que a mistura dos gases se comporta como gás ideal nas condições de cozimento utilizadas pela chefe. Dados: massa molar do NH₄HCO₃ = 79 g/mol; R = 0,082 atm·L·mol⁻¹·K⁻¹.</p><p>A massa, em grama, de bicarbonato de amônio que ela deve utilizar é mais próxima de</p>',
        alternativas: { A: '2,3 g.', B: '3,5 g.', C: '5,9 g.', D: '6,8 g.', E: '8,9 g.' },
        correta: 'B'
      },
      passos: [
        'Gás total por Clapeyron, com T em kelvin: n = PV/RT = (1,00 × 4,00) ÷ (0,082 × 453) ≈ <b>0,108 mol</b>.',
        'Cada mol de fermento dá <b>3 mol de gás</b> (a 180 °C a água também é gás): 0,108 ÷ 3 = 0,036 mol.',
        'É reagente que ela precisa, então divida pelo rendimento: 0,036 ÷ 0,80 = 0,045 mol.',
        'Massa: 0,045 × 79 ≈ <b>3,5 g</b>.'
      ],
      atalho: 'Multiplicar por 0,80 dá 2,3 g (A). Usar 180 no lugar de 453 dá 8,9 g (E). Cada alternativa errada é um passo pulado.'
    }
  ],

  pegadinhas: [
    ['Aplicar o rendimento no sentido errado', 'No AAS, 345 kg é a massa sem correção. No fermento, 2,3 g vem de multiplicar quando era para dividir. Os dois erros confundem a porta de entrada com a de saída.'],
    ['Esquecer o excesso declarado, ou aplicá-lo ao contrário', 'Na questão do nióbio, uma alternativa é a massa sem os 10%, outra divide por 1,1, e outra usa proporção 1 para 1 ignorando os coeficientes.'],
    ['Deixar a temperatura em Celsius na equação dos gases', 'Mesmo com o enunciado entregando 453 K entre parênteses, muita gente copia o primeiro número que vê.'],
    ['Errar a base do percentual', 'Ganho ou perda percentual se calcula sobre a situação inicial. Dividir pela massa final dá a alternativa errada.']
  ],
  checagem: [
    'Li a última linha: o que exatamente se pede, e em que unidade?',
    'Converti tudo para mol antes da proporção?',
    'Rendimento ou excesso: multiplico ou divido?',
    'A temperatura está em kelvin?'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Existe no comércio um produto antimofo constituído por uma embalagem com tampa perfurada contendo cloreto de cálcio anidro, CaCl₂. Uma vez aberto o lacre, essa substância absorve a umidade ambiente, transformando-se em cloreto de cálcio di-hidratado, CaCl₂·2H₂O.</p><p>Considere a massa molar da água igual a 18 g mol⁻¹, e a massa molar do cloreto de cálcio anidro igual a 111 g mol⁻¹.</p><p>Na hidratação da substância presente no antimofo, o ganho percentual, em massa, é mais próximo de</p>',
      alternativas: { A: '14%', B: '16%', C: '24%', D: '32%', E: '75%' },
      correta: 'D',
      comentario: 'Cada mol de CaCl₂ (111 g) ganha 2 águas, 36 g. O ganho é 36 ÷ 111 ≈ 32%. A base é a massa inicial: dividir pela final (147 g) dá 24%, a alternativa C.'
    },
    {
      ano: 'ENEM 2024 · PPL',
      enunciado: '<p>O titânio é encontrado na natureza em minerais, dos quais o rutilo (TiO₂) está presente na principal mina do Brasil, localizada no Rio Grande do Norte. Para obtenção do titânio metálico, o TiO₂ é submetido a duas operações industriais. A primeira consiste na cloração, produzindo tetracloreto de titânio, conforme a equação:</p><p class="q-eq">TiO₂ + 2 Cl₂ + 2 CO ⇌ TiCl₄ + 2 CO₂</p><p>A segunda operação consiste na redução do tetracloreto de titânio, utilizando magnésio metálico:</p><p class="q-eq">2 Mg + TiCl₄ ⇌ 2 MgCl₂ + Ti</p><p>Considere as massas molares: Cl = 35,5 g/mol e Ti = 48 g/mol.</p><p>Qual a massa de gás cloro necessária para produzir 480 kg de titânio metálico?</p>',
      alternativas: { A: '179 kg', B: '359 kg', C: '480 kg', D: '710 kg', E: '1 420 kg' },
      correta: 'E',
      comentario: '480 kg de Ti são 10 kmol. O TiCl₄ tem coeficiente 1 nas duas etapas, então a proporção global é 2 Cl₂ para 1 Ti: 20 kmol de Cl₂. Com M(Cl₂) = 71 g/mol, são 1 420 kg. Usar 35,5 em vez de 71 leva a 710.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>O biogás é uma alternativa energética muito importante, pois, além de reduzir a dependência por combustíveis fósseis, sua obtenção pode ser realizada a partir de resíduos da produção agroindustrial. Considere que o biogás produzido em um empreendimento de suinocultura contém 70% em volume de metano (massa molar 16 g/mol; volume molar 22 L/mol). Ele será utilizado para geração de energia em substituição ao etanol (massa molar 46 g/mol) em um gerador no qual 1 m³ de biogás de origem suína substitui 0,59 L de etanol anidro (densidade 0,78 g/mL).</p><p>Nessas condições, a massa de metano necessária para substituir 10 mol de etanol na produção de energia é mais próxima de</p>',
      alternativas: { A: '300 g.', B: '400 g.', C: '510 g.', D: '590 g.', E: '720 g.' },
      correta: 'C',
      comentario: '10 mol de etanol = 460 g, que a 0,78 g/mL ocupam cerca de 0,59 L, ou seja, equivalem a 1 m³ de biogás. Só 70% é metano: 700 L ÷ 22 ≈ 31,8 mol × 16 ≈ 510 g. Quem usa os 1 000 L inteiros chega a 720 g.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>O Brasil é o maior produtor mundial de nióbio (massa molar igual a 93 g mol⁻¹), metal utilizado na fabricação de vários tipos de aço, entre eles automotivos, estruturais e inoxidáveis. O processo utilizado na produção do nióbio é a redução aluminotérmica de Nb₂O₅ com excesso de 10% de Al (massa molar igual a 27 g mol⁻¹), em relação à quantidade estequiométrica da reação, representada pela equação química:</p><p class="q-eq">3 Nb₂O₅(s) + 10 Al(s) → 6 Nb(s) + 5 Al₂O₃(s)</p><p>Uma engenheira metalúrgica estimou a massa de alumínio necessária para produzir 9,3 kg de nióbio, nas condições descritas, para a produção de um lote de peças de aço encomendado por uma indústria, considerando um rendimento de 100%.</p><p class="q-fonte">Disponível em: www.cbmm.com.br (adaptado).</p><p>A massa de alumínio, em quilograma, estimada pela engenheira é mais próxima de</p>',
      alternativas: { A: '2,7 kg.', B: '3,0 kg.', C: '4,1 kg.', D: '4,5 kg.', E: '5,0 kg.' },
      correta: 'E',
      comentario: '9,3 kg de Nb = 100 mol. A proporção 10 Al para 6 Nb dá 166,7 mol de Al = 4,5 kg. Com o excesso de 10%: 4,5 × 1,1 ≈ 5,0 kg. A alternativa D é de quem esqueceu o excesso; a A é de quem usou proporção 1 para 1.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>A cal virgem (CaO), amplamente utilizada na construção civil e na correção da acidez de solos agrícolas, é produzida industrialmente pela calcinação de rocha calcária, conforme a equação balanceada:</p><p class="q-eq">CaCO₃(s) → CaO(s) + CO₂(g)</p><p>Em um lote de produção, um forno industrial recebe 500 kg de rocha calcária com 80% de pureza em CaCO₃, operando com rendimento de 75%. Considere as massas molares: CaCO₃ = 100 g/mol; CaO = 56 g/mol; CO₂ = 44 g/mol.</p><p>A massa de cal virgem (CaO) efetivamente produzida nesse lote é igual a</p>',
      alternativas: { A: '132 kg.', B: '168 kg.', C: '210 kg.', D: '224 kg.', E: '299 kg.' },
      correta: 'B',
      comentario: 'Pureza age na entrada: 80% de 500 kg = 400 kg de CaCO₃ puro, o que equivale a 4,0 kmol (400 ÷ 100). Pela proporção 1 : 1, o rendimento teórico seria 4,0 kmol de CaO = 4,0 × 56 = 224 kg. Como a pergunta é quanto de produto sai, multiplica-se pelo rendimento na saída: 224 × 0,75 = 168 kg. Os distratores correspondem a calcular CO₂ (A), ignorar a pureza (C), ignorar o rendimento (D) ou dividir pelo rendimento em vez de multiplicar (E).'
    }
  ]
};
