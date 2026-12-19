/* Missão · Matemática 05 · Funções, sequências e matemática financeira
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-05'] = {
  id: 'mat-05',
  materia: 'mat',
  titulo: 'Funções, sequências e matemática financeira',
  gancho: 'Como uma grandeza muda com o tempo, e o que isso permite prever.',
  minutos: 40,

  abertura: {
    incidencia: '≈ 13,5% das questões de Matemática, somando os três subtemas',
    porque: 'Aqui a prova deixa de pedir um valor e passa a pedir um <b>comportamento</b>. Progressão aritmética cresce <i>somando</i> sempre a mesma parcela. Progressão geométrica e juros compostos crescem <i>multiplicando</i> sempre pelo mesmo fator. A função afim é a versão contínua da PA. O contexto costuma ser conta de consumo, financiamento, população ou fenômeno físico. É um bloco estável e previsível.',
    estudar: [
      'Função afim: separar a parte fixa da parte variável',
      'Função quadrática: o vértice como máximo ou mínimo',
      'Crescimento aditivo (PA) e multiplicativo (PG)',
      'Juros compostos: fator elevado ao número de períodos',
      'Escala logarítmica, quando o enunciado entrega a fórmula'
    ],
    formulas: [
      ['f(x) = ax + b', 'a: por unidade · b: fixo'],
      ['aₙ = a₁ · qⁿ⁻¹', 'termo geral da PG'],
      ['M = C · (1 + i)ⁿ', 'juros compostos']
    ],
    napratica: 'Em algumas questões você nem precisa calcular a razão da progressão. Basta saber que ela cresce. Reconhecer isso economiza a questão inteira.'
  },

  teoria: [
    {
      titulo: 'Função afim e função quadrática',
      html: '<p>Na função afim <b>f(x) = ax + b</b>, o <b>a</b> diz quanto o resultado muda a cada unidade de x, e o <b>b</b> é o valor quando x é zero.</p>' +
        '<table class="tab"><tr><th>No texto</th><th>Na fórmula</th></tr>' +
        '<tr><td>taxa fixa, custo fixo, tarifa base</td><td>b</td></tr>' +
        '<tr><td>por minuto, por km, por unidade, por m³</td><td>a</td></tr></table>' +
        '<div class="exemplo"><b>Exemplo.</b> Um aplicativo cobra R$ 2,00 fixos, R$ 0,26 por minuto e R$ 1,40 por km. Uma corrida de T minutos e D km custa V = 2,00 + 0,26T + 1,40D. O fixo entra sozinho, sem multiplicar nada.</div>' +
        '<p><b>Função a partir de uma tabela.</b> 20 unidades custam R$ 700 e 40 custam R$ 1 100: a variação é 400 para 20 unidades, então a = 20. Substituindo, 700 = b + 400, logo b = 300. C(q) = 300 + 20q.</p>' +
        '<p><b>Função quadrática</b> f(x) = ax² + bx + c tem gráfico em parábola. Com a &gt; 0 ela tem <b>mínimo</b>; com a &lt; 0, <b>máximo</b>. O vértice fica em x<sub>v</sub> = −b/(2a).</p>' +
        '<div class="alerta"><b>Produto máximo com soma fixa.</b> Se 2x + 5y = 100, o produto x · y é máximo quando 2x = 5y = 50, ou seja, x = 25 e y = 10. É o vértice da parábola sem precisar montá-la.</div>',
      guarde: 'Na afim, a taxa é a diferença dos valores dividida pela diferença das quantidades. Na quadrática, o sinal de a diz se o vértice é máximo ou mínimo.'
    },
    {
      titulo: 'Somar sempre o mesmo, ou multiplicar sempre pelo mesmo',
      html: '<table class="tab"><tr><th></th><th>PA</th><th>PG</th></tr>' +
        '<tr><td>operação repetida</td><td>soma de r</td><td>multiplicação por q</td></tr>' +
        '<tr><td>termo geral</td><td>aₙ = a₁ + (n − 1)r</td><td>aₙ = a₁ · qⁿ⁻¹</td></tr>' +
        '<tr><td>contexto típico</td><td>acréscimo fixo em reais</td><td>acréscimo fixo em porcentagem</td></tr></table>' +
        '<div class="alerta"><b>Como descobrir qual é qual:</b> calcule a diferença e a razão entre os primeiros termos. Se a diferença se repete, é PA; se a razão se repete, é PG. A palavra "acréscimo" aparece nos dois casos, então não decida pelo texto.</div>' +
        '<p><b>Juros compostos são uma PG:</b> a taxa incide sobre o que já cresceu. Em juros simples, incide sempre sobre o capital inicial (é uma PA).</p>' +
        '<table class="tab"><tr><th>Regime</th><th>Conta (R$ 1 000, 10% a.m., 3 meses)</th><th>Montante</th></tr>' +
        '<tr><td>simples</td><td>1 000 + 3 · 100</td><td>R$ 1 300</td></tr>' +
        '<tr><td>compostos</td><td>1 000 · 1,1³</td><td>R$ 1 331</td></tr></table>' +
        '<p><b>Parcela futura vale menos que a de hoje.</b> Para comparar pagamentos em datas diferentes, traga cada um para hoje dividindo por (1 + i)ⁿ.</p>',
      guarde: 'Diferença constante é PA, razão constante é PG. Teste as duas nos primeiros termos antes de escolher a fórmula.'
    },
    {
      titulo: 'Crescimento exponencial e logaritmo',
      html: '<p>Uma população que se multiplica por 10 a cada 3 dias, partindo de P₀, vale depois de d dias <b>P = P₀ · 10<sup>d/3</sup></b>. O expoente d/3 conta <b>intervalos de 3 dias</b>, não dias.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Bactérias dobram a cada 4 horas, partindo de 500. Quando chegam a 8 000? 500 · 2<sup>t/4</sup> = 8 000 → 2<sup>t/4</sup> = 16 = 2⁴ → t/4 = 4 → t = 16 horas.</div>' +
        '<p><b>Logaritmo, quando a prova entrega a fórmula.</b> O ENEM quase nunca pede para montar a expressão: ele dá a fórmula e cobra substituição correta.</p>' +
        '<table class="tab"><tr><th>Propriedade</th><th>Uso típico</th></tr>' +
        '<tr><td>log X = y ⟺ X = 10<sup>y</sup></td><td>tirar o log de dentro da conta</td></tr>' +
        '<tr><td>log 10 = 1 · log 100 = 2</td><td>razões que são potências de 10</td></tr>' +
        '<tr><td>log(a · b) = log a + log b</td><td>separar um produto</td></tr>' +
        '<tr><td>log(aⁿ) = n · log a</td><td>tirar o expoente para fora</td></tr></table>',
      guarde: 'Em crescimento exponencial, divida o tempo total pelo tamanho do intervalo antes de igualar as potências.'
    }
  ],

  dica: {
    itens: [
      ['Separe o fixo do variável na primeira leitura', 'Sublinhe o que é cobrado uma vez só e o que é cobrado por unidade. A função sai montada dessa separação.'],
      ['Teste diferença e razão, nessa ordem', 'Antes de decidir entre PA e PG, faça as duas contas nos primeiros termos. É mais rápido que deduzir pelo texto.'],
      ['Composto sempre supera simples', 'Calcule o simples de cabeça e descarte toda alternativa abaixo dele antes de montar a potência.'],
      ['Iguale as bases', 'Em equação exponencial, escreva os dois lados como potência da mesma base e compare os expoentes. Dispensa logaritmo na maioria das questões.']
    ],
    mnemonico: 'Somou sempre igual, é PA. Multiplicou sempre igual, é PG.',
    mnemonicoNota: 'E juros compostos são sempre PG, porque a taxa incide sobre o que já cresceu.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Um pescador tem um custo fixo diário de R$ 900,00. Ele vende cada quilograma de peixe por R$ 5,00, e sua meta é um lucro mínimo de R$ 800,00 por dia. Sozinho, pesca 180 kg, o que só cobre o custo fixo. Por isso, precisa contratar ajudantes, pagando a cada um R$ 250,00 por dia. Além disso, 4% da receita da venda é repartida igualmente entre os ajudantes. O barco comporta até 5 ajudantes. Com um ajudante a pesca diária é de 300 kg e, a partir do segundo ajudante, a pesca aumenta 100 kg por ajudante contratado.</p><p>A quantidade mínima de ajudantes para conseguir o lucro diário pretendido é</p>',
        alternativas: { A: '1.', B: '2.', C: '3.', D: '4.', E: '5.' },
        correta: 'D'
      },
      passos: [
        'A pesca forma uma PA: 300, 400, 500, 600… kg (razão 100).',
        'Receita R = 5 × kg. Custo = 900 + 250n + 0,04R. Lucro: <b>L = 0,96R − 900 − 250n</b>.',
        '1 ajudante: R = 1 500, L = 1 440 − 900 − 250 = <b>290</b>.',
        '2 ajudantes: R = 2 000, L = 1 920 − 900 − 500 = <b>520</b>. 3 ajudantes: R = 2 500, L = 2 400 − 900 − 750 = <b>750</b>.',
        '4 ajudantes: R = 3 000, L = 2 880 − 900 − 1 000 = <b>980</b> ≥ 800. A resposta é 4.'
      ],
      atalho: 'Os 4% da receita são divididos entre os ajudantes: não multiplicam pelo número deles. Quem faz 4% × n acha lucros menores e marca 5. Com 3 ajudantes faltam só R$ 50,00: arredondar no meio troca a resposta.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>Uma imobiliária vende apartamentos em 100 parcelas mensais. O valor da primeira é fixado no ato da compra, quando ela é paga. A partir da segunda, cada parcela recebe um acréscimo percentual fixo sobre a anterior. Como atrativo, a imobiliária pagará todas as parcelas que caírem no mês de aniversário do comprador.</p><p>Um cliente que faz aniversário em maio quer escolher o mês da compra de modo que o valor total que ele paga seja o menor possível.</p><p>Qual é o mês que esse cliente deverá escolher para realizar a compra?</p>',
        alternativas: { A: 'Fevereiro.', B: 'Abril.', C: 'Maio.', D: 'Junho.', E: 'Agosto.' },
        correta: 'A'
      },
      passos: [
        'O cliente paga menos quando as parcelas de maio (pagas pela imobiliária) forem as <b>maiores</b> possíveis.',
        'O acréscimo é percentual e positivo: as parcelas só crescem, e a <b>parcela 100</b> é a maior. Não precisa saber a taxa.',
        'Comprando no mês M, a parcela n cai no mês M + (n − 1).',
        'Queremos a parcela 100 em maio: M + 99 meses = maio.',
        '99 = 8 × 12 + 3: são 8 anos e 3 meses. Voltando 3 meses a partir de maio, chega-se a <b>fevereiro</b>.'
      ],
      atalho: 'A questão vira um alvo só: colocar a parcela 100 em maio. A alternativa C (maio) é a armadilha: comprando em maio, a parcela isenta é a primeira, justamente a menor de todas.'
    }
  ],

  pegadinhas: [
    ['Multiplicar o valor fixo por uma variável', 'Escrever 2,00T + 0,26T quando o certo é 2,00 + 0,26T. O fixo é cobrado uma vez só e entra sozinho na expressão.'],
    ['Calcular juros compostos como simples', 'Aplicar a taxa sempre sobre o capital inicial. Em poucos períodos a diferença é pequena e o resultado parece plausível, e é isso que torna o erro perigoso.'],
    ['Assumir PA quando é PG', 'Ver "acréscimo fixo" e somar sempre o mesmo valor, quando o texto diz acréscimo <i>percentual</i> fixo. Percentual sobre o anterior é multiplicação: PG.'],
    ['Esquecer de dividir o tempo pelo intervalo', 'Em algo que dobra a cada 5 anos, usar o número de anos no expoente. O expoente conta quantas vezes a multiplicação aconteceu.']
  ],
  checagem: [
    'O valor fixo está sozinho, sem multiplicar variável?',
    'Testei diferença e razão antes de escolher entre PA e PG?',
    'Em juros, elevei o fator ao número de períodos?',
    'No expoente, contei intervalos e não unidades de tempo?'
  ],

  praticar: [
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Uma empresa produz mochilas escolares sob encomenda. O custo total é composto por um custo fixo mais um custo variável proporcional ao número de mochilas produzidas. O custo cresce de forma linear:</p><table class="q-tab"><tr><th>Mochilas</th><td>30</td><td>50</td><td>100</td></tr><tr><th>Custo total (R$)</th><td>1 050,00</td><td>1 650,00</td><td>3 150,00</td></tr></table><p>O custo total, em real, para a produção de 80 mochilas será</p>',
      alternativas: { A: '2 400,00.', B: '2 520,00.', C: '2 550,00.', D: '2 700,00.', E: '2 800,00.' },
      correta: 'C',
      comentario: 'De 30 para 50 mochilas o custo sobe 600 para 20 unidades: R$ 30 por mochila. Fixo: 1 050 − 30 × 30 = R$ 150. C(80) = 150 + 30 × 80 = R$ 2 550. A alternativa A é de quem esquece o custo fixo.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Um agricultor vai proteger a lavoura inserindo larvas específicas, cuja população se multiplica por 10 a cada 3 dias. Para cessar a reprodução, aplica-se um produto X. Ele começa com 100 larvas e dispõe de 5 litros do produto X, cuja aplicação recomendada é de exatamente 1 litro para cada população de 200 000 larvas. Todo o produto deve ser aplicado de uma única vez.</p><p>Quantos dias após o início do método o agricultor deverá aplicar o produto X?</p>',
      alternativas: { A: '2', B: '4', C: '6', D: '12', E: '18' },
      correta: 'D',
      comentario: '5 litros servem para 5 × 200 000 = 1 000 000 de larvas. 100 · 10<sup>d/3</sup> = 10⁶ → 10<sup>d/3</sup> = 10⁴ → d/3 = 4 → d = 12 dias. A alternativa B é de quem esquece de multiplicar pelos 3 dias do intervalo.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Uma loja vende à vista ou em três parcelas mensais iguais. Para definir as parcelas, a loja aumenta em 20% o valor à vista e divide por 3. A primeira parcela é paga no ato da compra, e as outras duas, 30 e 60 dias depois. Um cliente comprou de forma financiada um produto cujo valor à vista é R$ 1 500,00.</p><p>Utilize 5,29 como aproximação para √28.</p><p>A taxa mensal de juros compostos praticada nesse financiamento é de</p>',
      alternativas: { A: '6,7%', B: '10%', C: '20%', D: '21,5%', E: '23,3%' },
      correta: 'D',
      comentario: 'Parcelas: 1 800 ÷ 3 = R$ 600, e a primeira é paga na hora. Trazendo tudo para hoje, com x = 1/(1 + i): 1 500 = 600 + 600x + 600x², ou 2x² + 2x − 3 = 0. Raiz positiva: x = (−2 + √28)/4 ≈ 0,8225, então 1 + i ≈ 1,216, taxa ≈ 21,6%. A alternativa C (20%) é o acréscimo da loja, que não é a taxa, porque parte do pagamento é à vista.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Um empresário usa máquinas cuja pressão interna P, em atmosfera, depende do tempo contínuo de uso t, em hora, e de um parâmetro positivo K, que define o modelo da máquina:</p><p class="q-eq">P = 4 · log[−K · (t + 1) · (t − 19)]</p><p>O fabricante recomenda que a pressão não ultrapasse 10 atmosferas durante o funcionamento. As novas máquinas funcionarão por um período contínuo de 10 horas por dia, e o empresário quer o maior valor possível de K que atenda à recomendação.</p><p>O maior valor a ser escolhido para K é</p>',
      alternativas: { A: '10<sup>0,5</sup>', B: '10<sup>8</sup>', C: '10<sup>2,5</sup>/84', D: '10<sup>2,5</sup>/99', E: '25 × 10<sup>−2</sup>' },
      correta: 'A',
      comentario: 'P ≤ 10 → log[…] ≤ 2,5 → K · (t + 1)(19 − t) ≤ 10<sup>2,5</sup> para todo t de 0 a 10. A expressão (t + 1)(19 − t) é uma parábola com máximo em t = 9, onde vale 10 · 10 = 100. Então 100K ≤ 10<sup>2,5</sup> e K ≤ 10<sup>0,5</sup>. C e D vêm de testar só as pontas do intervalo.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Um produtor artesanal levantou a quantidade semanal de potes de mel que consegue vender em função do preço unitário p (em real). A relação é exatamente linear, como indica o gráfico abaixo. Para produzir os potes, ele tem um custo fixo semanal de R$ 500,00 e um custo variável de R$ 10,00 por pote fabricado.</p><p>Escolhendo o preço unitário que maximiza o resultado, qual é o lucro semanal máximo, em real, que esse produtor pode obter?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Demanda semanal em função do preço',
        xLabel: 'Preço unitário (R$)',
        yLabel: 'Quantidade vendida (potes)',
        x: [10, 20, 30, 40, 50],
        y: [250, 200, 150, 100, 50]
      },
      alternativas: { A: '2 500,00.', B: '2 625,00.', C: '3 125,00.', D: '3 875,00.', E: '4 500,00.' },
      correta: 'B',
      comentario: 'Pelo gráfico, a cada R$ 10 de aumento no preço a venda cai 50 potes (taxa −5 potes/real), dando Q(p) = 300 − 5p. O lucro é L(p) = (p − 10)(300 − 5p) − 500 = −5p² + 350p − 3 500. O vértice ocorre em p = −350/(−10) = R$ 35,00 (justamente no meio entre R$ 30 e R$ 40), com Q(35) = 125 potes e lucro 125 × 25 − 500 = R$ 2 625,00. A alternativa A testa apenas os pontos marcados (R$ 30 e R$ 40 dão R$ 2 500,00); a C esquece o custo fixo de R$ 500,00.'
    }
  ]
};
