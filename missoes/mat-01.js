/* Missão modelo · Matemática 01 · Números, operações e raciocínio
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-01'] = {
  id: 'mat-01',
  materia: 'mat',
  titulo: 'Números, operações e raciocínio',
  gancho: 'Ler número em situação do dia a dia, quando o enunciado não diz qual conta fazer.',
  minutos: 35,

  abertura: {
    incidencia: '≈ 12% das questões de Matemática do ENEM entre 2015 e 2025',
    porque: 'Aqui a prova quase nunca entrega fórmula. Ela testa se você sabe <b>ler número</b>: ordem de grandeza, conversão de unidade, a mesma fração escrita de jeitos diferentes e raciocínio com condições. A conta costuma ser curta. O que trava é decidir <b>qual</b> conta fazer.',
    estudar: [
      'Potências de 10 e ordem de grandeza, para comparar sem calculadora',
      'Conversão de unidades, antes de montar a conta',
      'O mesmo número escrito como fração, decimal, número misto ou porcentagem',
      'Raciocínio com condições: listar, testar e descartar',
      'Escolher o menor (ou maior) valor que ainda cumpre a condição'
    ],
    formulas: [
      ['a × 10<sup>n</sup>, com 1 ≤ a &lt; 10', 'notação científica'],
      ['10<sup>m</sup> × 10<sup>n</sup> = 10<sup>m+n</sup>', 'na multiplicação, some os expoentes'],
      ['10<sup>m</sup> ÷ 10<sup>n</sup> = 10<sup>m−n</sup>', 'na divisão, subtraia os expoentes']
    ],
    napratica: 'Uma questão de 2024 sobre microscópio parece de Biologia, mas se resolve com uma conversão de unidade e uma divisão. Esse disfarce é a regra deste assunto, e é por isso que ele passa despercebido.'
  },

  teoria: [
    {
      titulo: 'Potências de 10: quem manda é o expoente',
      html: '<p>Em notação científica, todo número vira <b>a × 10<sup>n</sup></b>, com <i>a</i> entre 1 e 10. Uma hemácia mede 0,007 mm, ou seja, <b>7 × 10<sup>−3</sup> mm</b>. A distância da Terra ao Sol, 150 000 000 km, vira <b>1,5 × 10<sup>8</sup> km</b>.</p>' +
        '<p>Para comparar, olhe primeiro o expoente: 3 × 10<sup>8</sup> é maior que 9 × 10<sup>6</sup>, mesmo com o 3 menor que o 9. Só quando os expoentes empatam você compara os números da frente.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Quantas vezes 6 × 10<sup>8</sup> é maior que 2 × 10<sup>5</sup>? Divida em duas partes: 6 ÷ 2 = 3 e 10<sup>8</sup> ÷ 10<sup>5</sup> = 10<sup>3</sup>. Resposta: 3 × 10<sup>3</sup>, ou 3 000 vezes.</div>' +
        '<table class="tab"><tr><th>Prefixo</th><th>Vale</th><th>Exemplo</th></tr>' +
        '<tr><td>mili (m)</td><td>10<sup>−3</sup></td><td>1 mm = 10<sup>−3</sup> m</td></tr>' +
        '<tr><td>micro (µ)</td><td>10<sup>−6</sup></td><td>1 µm = 10<sup>−3</sup> mm</td></tr>' +
        '<tr><td>nano (n)</td><td>10<sup>−9</sup></td><td>1 nm = 10<sup>−9</sup> m</td></tr>' +
        '<tr><td>quilo (k)</td><td>10<sup>3</sup></td><td>1 km = 10<sup>3</sup> m</td></tr>' +
        '<tr><td>mega (M)</td><td>10<sup>6</sup></td><td>1 MB = 10<sup>6</sup> bytes</td></tr></table>',
      guarde: 'Antes de fazer qualquer conta, olhe os expoentes. Eles dizem em que "casa" a resposta vai cair.'
    },
    {
      titulo: 'Um número, várias roupas',
      html: '<p>O mesmo valor pode aparecer como fração, número misto, decimal ou porcentagem. A prova adora colocar duas formas iguais lado a lado para ver se você percebe.</p>' +
        '<table class="tab"><tr><th>Forma</th><th>Exemplo</th><th>Vale</th></tr>' +
        '<tr><td>fração</td><td><span class="fr"><i>9</i><i>2</i></span></td><td>4,5</td></tr>' +
        '<tr><td>número misto</td><td>4½</td><td>4,5</td></tr>' +
        '<tr><td>decimal</td><td>4,5</td><td>4,5</td></tr>' +
        '<tr><td>porcentagem</td><td>450%</td><td>4,5</td></tr>' +
        '<tr><td>potência</td><td>4<sup>½</sup></td><td><b>2</b></td></tr></table>' +
        '<div class="alerta"><b>Cuidado com a altura do ½.</b> <b>4½</b> (meio do mesmo tamanho) é quatro inteiros e meio = 4,5. <b>4<sup>½</sup></b> (meio lá em cima) é quatro elevado a meio, ou seja, √4 = 2. A prova já montou uma questão inteira em cima dessa diferença.</div>' +
        '<p><b>Para converter:</b> fração vira decimal dividindo. Número misto vira fração multiplicando o inteiro pelo denominador e somando o numerador: 4½ = (4 × 2 + 1)/2 = 9/2.</p>',
      guarde: 'Quando aparecerem formas diferentes na mesma questão, passe tudo para decimal antes de comparar.'
    },
    {
      titulo: 'Unidades e raciocínio com condições',
      html: '<p>Converter errado é o erro mais barato de evitar. A regra: <b>converta tudo antes</b> de montar a conta, nunca no meio dela.</p>' +
        '<table class="tab"><tr><th>De</th><th>Para</th><th>Multiplique por</th></tr>' +
        '<tr><td>hora</td><td>minuto</td><td>60</td></tr><tr><td>dia</td><td>minuto</td><td>1 440</td></tr>' +
        '<tr><td>m</td><td>cm</td><td>100</td></tr><tr><td>m²</td><td>cm²</td><td>10 000</td></tr><tr><td>m³</td><td>cm³</td><td>1 000 000</td></tr></table>' +
        '<p>Repare: em área o fator vai ao quadrado e em volume, ao cubo, porque são duas e três dimensões.</p>' +
        '<p><b>Raciocínio com condições.</b> Muitas questões não têm fórmula: dão regras e pedem uma conclusão. Escreva as condições em lista, teste cada alternativa contra a lista inteira e descarte na primeira que falhar.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Cinco cabines de atendimento. O tempo de espera é <i>tempo por pessoa × pessoas na fila</i>.' +
        '<table class="tab"><tr><th>Cabine</th><th>min/pessoa</th><th>fila</th><th>espera</th></tr>' +
        '<tr><td>A</td><td>10</td><td>3</td><td>30</td></tr><tr><td>B</td><td>2</td><td>16</td><td>32</td></tr><tr><td>C</td><td>5</td><td>5</td><td><b>25</b></td></tr><tr><td>D</td><td>4</td><td>8</td><td>32</td></tr><tr><td>E</td><td>7</td><td>4</td><td>28</td></tr></table>' +
        'A menor fila (A) e o atendimento mais rápido (B) perdem. Quem decide é o produto: a cabine C.</div>' +
        '<div class="alerta"><b>O mínimo que serve.</b> Quando a pergunta diz <i>garantir, bastar, permitir</i> ou <i>no mínimo</i>, calcule a exigência exata, arredonde para cima e escolha o primeiro item da lista que cobre esse valor. Se a conta deu 16,2 e as opções são 14 e 17, a resposta é 17, mesmo com o 14 mais perto.</div>',
      guarde: 'Em questão de raciocínio, escreva a lista de condições antes de testar. De cabeça, uma condição sempre escapa.'
    }
  ],

  dica: {
    itens: [
      ['Expoente primeiro, número da frente depois', 'Em comparação com potência de 10, olhe só os expoentes. Se um é maior, acabou: você resolve sem escrever conta.'],
      ['Converta tudo antes, nunca durante', 'Escolha uma unidade, passe todos os valores para ela e só então monte a conta. Converter no meio é onde nasce o erro.'],
      ['Decimal é a língua comum', 'Fração, número misto, porcentagem e decimal na mesma questão? Passe todos para decimal.'],
      ['Monte a coluna que falta', 'Tabela com "qual é a melhor opção"? Quase sempre falta a coluna do critério. Calcule para todas as linhas antes de escolher.']
    ],
    mnemonico: 'Estime a casa antes de calcular.',
    mnemonicoNota: 'Arredonde para uma potência de 10 e veja onde a resposta deve cair. Alternativa fora dessa casa sai da disputa sem conta.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>O tamanho mínimo que a visão humana consegue enxergar sem equipamento é de 100 micrômetros (1 micrômetro = 10<sup>−3</sup> milímetro). Uma estudante quer observar hemácias, que medem 0,007 mm de diâmetro. Ela tem um microscópio com uma lente ocular que amplia 10 vezes e lentes objetivas que ampliam: I, 2 vezes; II, 10 vezes; III, 15 vezes; IV, 1,1 vez; V, 1,4 vez.</p><p>A ampliação final é o produto da ocular pela objetiva. Ela quer a objetiva de <b>menor</b> ampliação que permita ver as hemácias.</p><p>A lente objetiva escolhida deve ser a</p>',
        alternativas: { A: 'I.', B: 'II.', C: 'III.', D: 'IV.', E: 'V.' },
        correta: 'A'
      },
      passos: [
        'Coloque tudo na mesma unidade. O limite da visão é 100 µm = 100 × 10<sup>−3</sup> mm = <b>0,1 mm</b>.',
        'Escreva a condição: a hemácia ampliada precisa chegar a pelo menos 0,1 mm. Então 0,007 × ampliação ≥ 0,1.',
        'Isole a ampliação total: 0,1 ÷ 0,007 ≈ <b>14,3 vezes</b>.',
        'Separe a ocular, que vale 10: 10 × objetiva ≥ 14,3, logo objetiva ≥ <b>1,43</b>.',
        'Escolha a menor que serve. A lente V (1,4) fica abaixo de 1,43 por pouco e não serve. A menor que serve é a I, de 2 vezes.'
      ],
      atalho: 'Faça direto em micrômetro: a hemácia mede 7 µm e o limite é 100 µm. 100/7 ≈ 14,3; dividindo pelos 10 da ocular, sobra 1,43. A alternativa E existe para quem arredonda 14,3 para 14 e acha que 1,4 basta.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>Uma professora usa uma "máquina caça-números": o aluno puxa uma alavanca, os seis compartimentos do visor param de girar e ele precisa dizer em quais posições estão os números que representam a <b>mesma quantidade</b>. O visor parou assim:</p>' +
          '<div class="visor"><div><span>4<sup>½</sup></span><small>I</small></div><div><span>4½</span><small>II</small></div><div><span class="fr"><i>10</i><i>45</i></span><small>III</small></div><div><span class="fr"><i>18</i><i>4</i></span><small>IV</small></div><div><span>4,5</span><small>V</small></div><div><span class="fr"><i>4</i><i>5</i></span><small>VI</small></div></div>' +
          '<p>O aluno respondeu corretamente. As posições indicadas foram</p>',
        alternativas: { A: 'I, II e IV.', B: 'II, IV e V.', C: 'II, III e V.', D: 'III, V e VI.', E: 'III, IV e VI.' },
        correta: 'B'
      },
      passos: [
        'Converta tudo para decimal: é a única forma segura de comparar.',
        'Posição I: 4<sup>½</sup> tem o meio no alto, é expoente. Vale √4 = <b>2</b>.',
        'Posição II: 4½ é número misto. Vale <b>4,5</b>.',
        'Posições III e VI: 10/45 ≈ 0,22 e 4/5 = 0,8.',
        'Posições IV e V: 18/4 = <b>4,5</b> e 4,5 = <b>4,5</b>.',
        'O valor 4,5 aparece em II, IV e V.'
      ],
      atalho: 'Quem lê I e II como 4,5 encontra quatro valores iguais e trava, porque a pergunta pede três. Esse travamento é o aviso: um deles não é 4,5, e é o expoente.'
    }
  ],

  pegadinhas: [
    ['Multiplicar os expoentes em vez de somar', 'Fazer 10<sup>3</sup> × 10<sup>5</sup> = 10<sup>15</sup>. O certo é somar (10<sup>8</sup>) na multiplicação e subtrair na divisão. A banca costuma colocar o expoente errado logo ao lado do certo.'],
    ['Converter só metade das grandezas', 'Passar a hora para minuto e esquecer o quilômetro. A conta parece coerente e sai errada por um fator de mil. Sintoma: sua resposta bate com uma alternativa 1 000 vezes maior ou menor, que está lá de propósito.'],
    ['Ler expoente como número misto', '4<sup>½</sup> vale 2, e 4½ vale 4,5. Se você achou mais valores iguais do que a pergunta pede, provavelmente caiu aqui.'],
    ['Arredondar antes da comparação final', 'Transformar 14,3 em 14 e concluir que 1,4 basta, quando a exigência era 1,43. Arredonde só no fim, e para cima quando a pergunta usa "permitir", "bastar" ou "no mínimo".']
  ],
  checagem: [
    'Passei todos os valores para a mesma unidade antes da conta?',
    'Comparei os expoentes antes dos números da frente?',
    'A pergunta diz garantir, bastar ou no mínimo? Arredondei para cima?',
    'Converti fração, decimal e número misto para a mesma forma?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>No atletismo, um grande desafio da prova de 100 metros rasos é terminá-la abaixo da marca de referência de 10,00 segundos. Em 2009, o jamaicano Usain Bolt estabeleceu o recorde mundial masculino, com 9,58 segundos.</p><p>Qual é a diferença, em segundo, entre a marca de referência e a marca de Usain Bolt?</p>',
      alternativas: { A: '0,02', B: '0,42', C: '0,52', D: '1,02', E: '1,42' },
      correta: 'B',
      comentario: 'Basta subtrair com atenção às casas decimais: 10,00 − 9,58 = 0,42 segundo.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Um supermercado tem cinco caixas. Telas mostram o tempo médio de atendimento de cada cliente e quantas pessoas há na fila. Um cliente quer esperar o menor tempo possível, sabendo que cada caixa vai começar um novo atendimento agora.</p><table class="tab"><tr><th>Caixa</th><th>Atendimento (min)</th><th>Pessoas na fila</th></tr><tr><td>I</td><td>12</td><td>5</td></tr><tr><td>II</td><td>6</td><td>9</td></tr><tr><td>III</td><td>5</td><td>6</td></tr><tr><td>IV</td><td>15</td><td>2</td></tr><tr><td>V</td><td>9</td><td>3</td></tr></table><p>Para alcançar seu objetivo, o cliente deverá escolher o caixa</p>',
      alternativas: { A: 'I.', B: 'II.', C: 'III.', D: 'IV.', E: 'V.' },
      correta: 'E',
      comentario: 'Monte a coluna que falta: espera = atendimento × fila. Dá 60, 54, 30, 30 e 27 minutos. O menor é o caixa V, que não tem nem a menor fila nem o atendimento mais rápido.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Para tirar a carteira de motorista, uma pessoa precisa contratar três produtos na mesma autoescola: um pacote de 20 aulas teóricas, um pacote de 10 aulas práticas e o aluguel do veículo para as aulas práticas.</p><table class="tab"><tr><th>Autoescola</th><th>Aula teórica (R$)</th><th>Aula prática (R$)</th><th>Aluguel (R$)</th></tr><tr><td>I</td><td>10</td><td>80</td><td>400</td></tr><tr><td>II</td><td>30</td><td>50</td><td>200</td></tr><tr><td>III</td><td>20</td><td>40</td><td>400</td></tr></table><p>Ela vai escolher a de menor custo total. A autoescola contratada será a</p>',
      alternativas: { A: 'I, com custo total de R$ 1 400,00.', B: 'II, com custo total de R$ 280,00.', C: 'II, com custo total de R$ 1 300,00.', D: 'III, com custo total de R$ 460,00.', E: 'III, com custo total de R$ 1 200,00.' },
      correta: 'E',
      comentario: 'I: 20 × 10 + 10 × 80 + 400 = 1 400. II: 600 + 500 + 200 = 1 300. III: 400 + 400 + 400 = 1 200. As alternativas B e D são de quem esqueceu de multiplicar pelo número de aulas.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>O metrô de uma cidade vende tíquetes azuis e vermelhos em cartelas de nove tíquetes da mesma cor e mesmo valor. Duas cartelas azuis e uma vermelha custam R$ 32,40. O preço de um tíquete azul menos o de um vermelho é igual ao preço de um vermelho mais cinco centavos.</p><p>Qual o preço, em real, de uma cartela de tíquetes vermelhos?</p>',
      alternativas: { A: '4,68', B: '6,30', C: '9,30', D: '10,50', E: '10,65' },
      correta: 'B',
      comentario: 'Com a = azul e v = vermelho: a − v = v + 0,05, então a = 2v + 0,05. As cartelas dão 18a + 9v = 32,40. Substituindo: 45v + 0,90 = 32,40, logo v = 0,70. A cartela tem 9 tíquetes: 9 × 0,70 = R$ 6,30.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma estação de tratamento precisa filtrar completamente a água de um reservatório de 2,4 × 10<sup>3</sup> m³ para remover microplásticos. Análises indicaram uma concentração média de 2,5 × 10<sup>4</sup> partículas por litro de água, com massa média de 6 × 10<sup>−2</sup> µg por partícula (1 m³ = 10<sup>3</sup> L e 1 µg = 10<sup>−6</sup> g). Cada cartucho filtrante suporta reter, no máximo, 0,5 kg de microplásticos antes da troca.</p><p>A quantidade mínima de cartuchos filtrantes necessária para filtrar todo o reservatório é</p>',
      alternativas: { A: '1.', B: '7.', C: '8.', D: '72.', E: '80.' },
      correta: 'C',
      comentario: 'Converta tudo antes: V = 2,4 × 10³ × 10³ = 2,4 × 10⁶ L. Total de partículas: (2,4 × 10⁶) × (2,5 × 10⁴) = 6,0 × 10¹⁰. Massa por partícula: 6 × 10⁻² × 10⁻⁶ = 6 × 10⁻⁸ g. Massa total: (6,0 × 10¹⁰) × (6 × 10⁻⁸) = 36 × 10² g = 3 600 g = 3,6 kg. Cartuchos: 3,6 ÷ 0,5 = 7,2; como 7 cartuchos retêm só 3,5 kg, são necessários no mínimo 8. A alternativa B arredonda 7,2 para baixo e a A esquece de converter m³ para litros.'
    }
  ]
};
