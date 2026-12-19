/* Missão · Matemática 09 · Exponencial e logaritmos
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-09'] = {
  id: 'mat-09',
  materia: 'mat',
  titulo: 'Exponencial e logaritmos',
  gancho: 'Quando um fenômeno multiplica por um fator fixo a cada intervalo, a exponencial prevê o futuro e o logaritmo descobre o tempo.',
  minutos: 40,

  abertura: {
    incidencia: '2,7% da prova de Matemática (Nota 6/10 · Alavancador 780+): costuma aparecer em 1 a 2 questões que separam a faixa 720 da faixa 800+',
    porque: 'O ENEM raramente cobra equações logarítmicas puras e abstratas. Em vez disso, entrega a fórmula pronta dentro de um contexto real — meia-vida de medicamentos ou isótopos, crescimento de bactérias, juros compostos, escala Richter, decibéis ou pH — e fornece os valores de log 2 e log 3. Quem domina as três propriedades operatórias resolve em quatro linhas e ganha pontos muito valorizados pela TRI.',
    estudar: [
      'Modelo exponencial f(t) = A · bᵗ: identificar valor inicial, fator de crescimento/decaimento e meia-vida',
      'Definição de logaritmo: logₐ b = x ⇔ aˣ = b (e quando a base é 10, omitida na escrita)',
      'Três propriedades que resolvem 95% da prova: produto, quociente e potência (tombo do expoente)',
      'O truque clássico do ENEM: calcular log 5 usando log 5 = log(10/2) = 1 − log 2',
      'Leitura de escalas logarítmicas (Richter, decibéis e pH): somar na escala significa multiplicar a grandeza por potência de 10'
    ],
    formulas: [
      ['f(t) = A · bᵗ', 'A = valor inicial (t = 0); b > 1 cresce, 0 < b < 1 decai'],
      ['logₐ b = x ⇔ aˣ = b', 'condições: a > 0, a ≠ 1 e b > 0'],
      ['log(a·b) = log a + log b', 'e log(a/b) = log a − log b'],
      ['log(aⁿ) = n · log a', 'o expoente “tomba” multiplicando o logaritmo'],
      ['log 5 = 1 − log 2', 'pois 5 = 10/2 e log 10 = 1 (muito usado no ENEM)']
    ],
    napratica: 'Na hora de isolar uma incógnita no expoente, isole primeiro a potência sozinha de um lado da igualdade e só depois aplique log nos dois lados.'
  },

  teoria: [
    {
      titulo: 'Crescimento e decaimento exponencial (meia-vida, bactérias e juros)',
      html: '<p>Enquanto a função do 1º grau <b>soma</b> uma parcela fixa a cada passo, a função exponencial <b>multiplica</b> por um fator fixo <b>b</b> a cada intervalo igual de tempo: <b>f(t) = A · bᵗ</b>.</p>' +
        '<ul><li><b>A</b> é o valor inicial, obtido quando t = 0 (pois b⁰ = 1).</li>' +
        '<li>Se <b>b &gt; 1</b>, há <b>crescimento exponencial</b> (ex.: juros compostos de 10% ao ano têm b = 1 + 0,10 = 1,10; população que dobra a cada período tem b = 2).</li>' +
        '<li>Se <b>0 &lt; b &lt; 1</b>, há <b>decaimento exponencial</b> (ex.: depreciação de 15% ao ano tem b = 1 − 0,15 = 0,85; meia-vida tem b = 1/2).</li></ul>' +
        '<table class="tab"><tr><th>Contexto ENEM</th><th>Fórmula típica</th><th>Significado dos termos</th></tr>' +
        '<tr><td>Meia-vida</td><td>M(t) = M₀ · (1/2)^(t/T)</td><td>T é o tempo para a massa cair à metade</td></tr>' +
        '<tr><td>Colônia de bactérias</td><td>N(t) = N₀ · 2^(t/k)</td><td>k é o tempo de duplicação da colônia</td></tr>' +
        '<tr><td>Juros compostos</td><td>M(t) = C · (1 + i)ᵗ</td><td>C é o capital e i é a taxa em forma decimal</td></tr></table>' +
        '<div class="exemplo"><b>Leitura de gráfico exponencial.</b> A curva nunca cruza o eixo t (assíntota em y = 0 para f(t) = A·bᵗ) e corta o eixo vertical exatamente no valor inicial A. Para achar a meia-vida no gráfico, procure o instante em que o valor inicial cai exatamente pela metade.</div>',
      guarde: 'Intervalos iguais de tempo sempre multiplicam a quantidade pelo mesmo fator. Se caiu à metade em 4 h, cairá à metade de novo a cada novas 4 h.'
    },
    {
      titulo: 'Definição e propriedades operatórias dos logaritmos',
      html: '<p>O logaritmo é a operação inversa da exponenciação: perguntar quanto vale <b>logₐ b</b> é perguntar <i>“a que expoente devo elevar a base a para obter b?”</i>.</p>' +
        '<p class="q-eq">logₐ b = x  ⇔  aˣ = b &nbsp;&nbsp;(a &gt; 0, a ≠ 1 e b &gt; 0)</p>' +
        '<p>Quando a base não aparece escrita, ela é sempre <b>10</b> (logaritmo decimal): log 10 = 1, log 100 = 2, log 1 000 = 3 e log 0,01 = −2. Para resolver problemas do ENEM, basta dominar três regras:</p>' +
        '<table class="tab"><tr><th>Propriedade</th><th>Regra</th><th>Exemplo prático (com log 2 = 0,30)</th></tr>' +
        '<tr><td>Produto vira soma</td><td>log(a · b) = log a + log b</td><td>log 20 = log(2·10) = 0,30 + 1 = 1,30</td></tr>' +
        '<tr><td>Quociente vira subtração</td><td>log(a / b) = log a − log b</td><td>log 5 = log(10/2) = 1 − 0,30 = 0,70</td></tr>' +
        '<tr><td>Potência “tomba”</td><td>log(aⁿ) = n · log a</td><td>log 8 = log(2³) = 3 · 0,30 = 0,90</td></tr>' +
        '<tr><td>Mudança de base</td><td>logₐ b = log b / log a</td><td>log₂ 10 = log 10 / log 2 ≈ 1 / 0,30 ≈ 3,33</td></tr></table>' +
        '<div class="exemplo"><b>Erro que zera a conta:</b> log(a + b) <b>não</b> é log a + log b. O logaritmo transforma multiplicação em soma, nunca soma em soma.</div>',
      guarde: 'Fatore o número em potências de 2, 3 e 10. Se aparecer 5, reescreva como 10/2 e use log 5 = 1 − log 2.'
    },
    {
      titulo: 'Escalas logarítmicas: Richter, decibéis e pH',
      html: '<p>Quando uma grandeza física varia em milhões ou bilhões de vezes, escalas lineares ficam ilegíveis. A ciência usa <b>escalas logarítmicas</b> para comprimir esses saltos gigantes em números pequenos.</p>' +
        '<table class="tab"><tr><th>Escala</th><th>Fórmula usual no ENEM</th><th>O que acontece ao variar a escala</th></tr>' +
        '<tr><td>pH (acidez)</td><td>pH = −log[H⁺]</td><td>Cair 1 unidade no pH multiplica [H⁺] por 10 (sinal negativo inverte a ordem!)</td></tr>' +
        '<tr><td>Decibéis (som)</td><td>β = 10 · log(I / I₀)</td><td>Subir 10 dB multiplica a intensidade sonora I por 10; subir 20 dB multiplica por 100</td></tr>' +
        '<tr><td>Richter (terremotos)</td><td>M = (2/3) · log(E / E₀)</td><td>Subir 2 unidades na magnitude multiplica a energia liberada E por 10³ = 1 000</td></tr></table>' +
        '<p>Para comparar dois eventos (1 e 2) na mesma escala, <b>subtraia as duas equações</b>: o valor de referência (I₀ ou E₀) desaparece automaticamente pela propriedade log(A/E₀) − log(B/E₀) = log(A/B).</p>',
      guarde: 'Em toda escala logarítmica, subtrair dois valores da escala equivale a dividir as grandezas físicas reais dentro de um único log.'
    }
  ],

  dica: {
    itens: [
      ['Isole a potência antes do log', 'Em 500 · 2ᵗ = 50 000, divida primeiro por 500 para chegar a 2ᵗ = 100. Só então aplique log dos dois lados.'],
      ['Truque do log 5', 'O ENEM adora dar apenas log 2 = 0,30 e exigir log 5 ou log 25. Lembre na hora: 5 = 10/2, então log 5 = 1 − 0,30 = 0,70.'],
      ['Subtraia equações em escalas', 'Se o problema compara dois sons (dB) ou dois terremotos (Richter), subtraia M₂ − M₁ ou β₂ − β₁. A constante I₀ ou E₀ some sem trabalho.'],
      ['Meia-vida por contagem', 'Quando o tempo pedido é múltiplo inteiro da meia-vida, divida por 2 passo a passo em vez de montar potência com fração. É mais rápido e evita erro de conta.']
    ],
    mnemonico: 'Produto SOMA, quociente SUBTRAI, expoente TOMBA.',
    mnemonicoNota: 'Três verbos que substituem qualquer decoreba de logaritmo na hora da prova.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em um laboratório de microbiologia, uma colônia inicia-se com 500 bactérias e dobra de população a cada 3 horas, sendo modelada pela função:</p><p class="q-eq">N(t) = 500 · 2^(t/3)</p><p>em que N(t) representa o número de bactérias após t horas. Adotando log 2 = 0,30, em quantas horas essa colônia atingirá exatamente 50 000 bactérias?</p>',
        alternativas: { A: '10 horas.', B: '15 horas.', C: '20 horas.', D: '25 horas.', E: '30 horas.' },
        correta: 'C'
      },
      passos: [
        'Substitua N(t) = 50 000 na equação: 500 · 2^(t/3) = 50 000.',
        'Isole a potência dividindo os dois lados por 500: 2^(t/3) = 50 000 / 500 = 100.',
        'Aplique logaritmo decimal nos dois lados: log(2^(t/3)) = log 100 ⇒ (t/3) · log 2 = 2.',
        'Substitua log 2 = 0,30: (t/3) · 0,30 = 2 ⇒ 0,10 · t = 2 ⇒ t = <b>20 horas</b>.'
      ],
      atalho: 'Dividir por 500 antes de aplicar o log deixa o número 100 limpo (log 100 = 2). Além disso, 0,30 ÷ 3 = 0,10 simplifica a conta de cabeça.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>O nível sonoro β, medido em decibéis (dB), relaciona-se com a intensidade física do som I (em W/m²) pela expressão:</p><p class="q-eq">β = 10 · log(I / I₀)</p><p>em que I₀ = 10⁻¹² W/m² é o limiar de audibilidade humana. Após a instalação de placas de isolamento acústico, o nível sonoro no interior de uma oficina caiu de 90 dB para 70 dB.</p><p>Em relação ao valor inicial, a intensidade sonora I no interior da oficina tornou-se</p>',
        alternativas: { A: '2 vezes menor.', B: '10 vezes menor.', C: '20 vezes menor.', D: '100 vezes menor.', E: '1 000 vezes menor.' },
        correta: 'D'
      },
      passos: [
        'Escreva as duas equações: 90 = 10 · log(I₁ / I₀) e 70 = 10 · log(I₂ / I₀).',
        'Subtraia a segunda da primeira: 90 − 70 = 10 · [log(I₁ / I₀) − log(I₂ / I₀)].',
        'Pela propriedade do quociente, I₀ cancela: 20 = 10 · log(I₁ / I₂) ⇒ log(I₁ / I₂) = 2.',
        'Pela definição de log na base 10: I₁ / I₂ = 10² = <b>100</b>. Logo, a intensidade ficou 100 vezes menor.'
      ],
      atalho: 'Em decibéis, cada variação de 10 dB corresponde a um fator 10 na intensidade. Caiu 20 dB (dois degraus de 10) ⇒ fator 10² = 100.'
    }
  ],

  pegadinhas: [
    ['Achar que log(a + b) = log a + log b', 'A soma de logaritmos corresponde ao logaritmo do PRODUTO (log(a·b)), nunca da soma. Se houver soma dentro do log, calcule o valor numérico primeiro.'],
    ['Confundir queda na escala logarítmica com queda linear', 'Se o som cai de 90 dB para 70 dB, a intensidade não caiu 20 vezes nem 22%: caiu 10² = 100 vezes. Escalas logarítmicas trabalham com potências de 10.'],
    ['Esquecer o sinal negativo na fórmula do pH', 'pH = −log[H⁺]. Por causa do sinal negativo, quanto MENOR o pH, MAIOR a concentração de H⁺. Um pH 4 tem 10 vezes mais H⁺ que um pH 5.'],
    ['Aplicar a potência sobre o valor inicial A', 'Em f(t) = 500 · 2ᵗ, apenas o 2 está elevado a t. Não multiplique 500 × 2 para escrever 1000ᵗ — isso altera totalmente a função.']
  ],

  checagem: [
    'Isolei a base elevada à incógnita antes de aplicar o logaritmo?',
    'Usei log 5 = 1 − log 2 quando o 5 apareceu sem estar no enunciado?',
    'Na escala logarítmica (dB, pH, Richter), comparei por potência de 10 e não por regra de três simples?',
    'Conferi se o resultado faz sentido na estimativa (ex.: 2⁶ = 64 e 2⁷ = 128, logo 2ˣ = 100 tem x entre 6 e 7)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um fármaco administrado por via intravenosa é eliminado do organismo segundo um modelo de decaimento exponencial. O gráfico a seguir registra a massa restante desse medicamento no sangue de um paciente nas primeiras 16 horas após a aplicação.</p><p>Mantendo-se essa mesma taxa de eliminação exponencial, qual será a massa do medicamento restante no organismo 24 horas após a aplicação?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Eliminação do fármaco no organismo',
        xLabel: 'Tempo após a aplicação (h)',
        yLabel: 'Massa restante (mg)',
        suave: true,
        x: ['0', '4', '8', '12', '16'],
        y: [400, 200, 100, 50, 25]
      },
      alternativas: { A: '3,125 mg.', B: '6,25 mg.', C: '12,50 mg.', D: '15,00 mg.', E: '18,75 mg.' },
      correta: 'B',
      comentario: 'Pelo gráfico, a massa cai pela metade a cada 4 horas (400 → 200 → 100 → 50 → 25 mg), ou seja, a meia-vida é de 4 h. Continuando o padrão: em t = 20 h restam 25 ÷ 2 = 12,5 mg; em t = 24 h restam 12,5 ÷ 2 = 6,25 mg. Pela fórmula: M(24) = 400 · (1/2)^(24/4) = 400 / 64 = 6,25 mg. O distrator C (12,50 mg) corresponde a apenas 20 horas.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um investidor aplicou um capital inicial de R$ 10 000,00 em um fundo de renda fixa que rende juros compostos à taxa fixa de 10% ao ano, sem aportes nem resgates intermediários.</p><p>A função que expressa o montante M(t), em reais, após t anos de aplicação e o valor acumulado exatamente ao final do 3º ano são, respectivamente,</p>',
      alternativas: {
        A: 'M(t) = 10 000 · (1 + 0,1t) e R$ 13 000,00.',
        B: 'M(t) = 10 000 · (0,1)ᵗ e R$ 11 000,00.',
        C: 'M(t) = 10 000 · (1,1)ᵗ e R$ 13 310,00.',
        D: 'M(t) = 10 000 · (1,3)ᵗ e R$ 13 300,00.',
        E: 'M(t) = 10 000 · (1,1)ᵗ e R$ 13 000,00.'
      },
      correta: 'C',
      comentario: 'Em juros compostos de 10% ao ano, o fator multiplicativo anual é (1 + 0,10) = 1,1, logo M(t) = 10 000 · (1,1)ᵗ. Para t = 3 anos: 1,1³ = 1,1 × 1,1 × 1,1 = 1,331, resultando em M(3) = 10 000 × 1,331 = R$ 13 310,00. As alternativas A e E usam o valor de juros simples (R$ 13 000,00).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>A magnitude M de um terremoto na escala Richter relaciona-se com a energia E liberada no abalo (em joules) pela equação:</p><p class="q-eq">M = (2/3) · log(E / E₀)</p><p>em que E₀ é uma constante positiva de referência. Em uma mesma falha geológica, foram registrados dois terremotos: o primeiro de magnitude 5,0 e o segundo de magnitude 7,0.</p><p>A energia liberada pelo segundo terremoto foi quantas vezes maior do que a energia liberada pelo primeiro?</p>',
      alternativas: { A: '1,4 vez.', B: '2 vezes.', C: '100 vezes.', D: '1 000 vezes.', E: '10 000 vezes.' },
      correta: 'D',
      comentario: 'Subtraindo as magnitudes: M₂ − M₁ = (2/3) · [log(E₂/E₀) − log(E₁/E₀)] ⇒ 7,0 − 5,0 = (2/3) · log(E₂/E₁) ⇒ 2 = (2/3) · log(E₂/E₁). Multiplicando por 3/2, obtém-se log(E₂/E₁) = 3 ⇒ E₂/E₁ = 10³ = 1 000 vezes. Quem esquece o fator 2/3 marca 10² = 100 (alternativa C).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O pH de uma solução aquosa é definido por pH = −log[H⁺], sendo [H⁺] a concentração molar de íons hidrogênio, em mol/L. Na análise ambiental de uma amostra de água de chuva coletada em região industrial, mediu-se [H⁺] = 2,5 × 10⁻⁵ mol/L.</p><p>Considerando log 2 = 0,30, o pH aproximado dessa amostra de água de chuva é</p>',
      alternativas: { A: '4,60.', B: '4,70.', C: '5,30.', D: '5,40.', E: '5,60.' },
      correta: 'A',
      comentario: 'Escrevendo 2,5 como 10/4 = 10/2², temos: log(2,5) = log 10 − 2·log 2 = 1 − 2·(0,30) = 0,40. Assim, log(2,5 × 10⁻⁵) = log(2,5) + log(10⁻⁵) = 0,40 − 5 = −4,60. Logo, pH = −(−4,60) = 4,60. Um bom teste rápido: como 2,5 × 10⁻⁵ está entre 10⁻⁵ e 10⁻⁴, o pH obrigatoriamente fica entre 4 e 5, eliminando C, D e E na hora.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Duas plataformas digitais de estudo disputam o mesmo mercado. Hoje, a plataforma A conta com 80 000 assinantes ativos e cresce a uma taxa composta de 20% ao ano, enquanto a plataforma B conta com 20 000 assinantes ativos e cresce a uma taxa composta de 50% ao ano.</p><p>Mantidas essas taxas anuais de crescimento e adotando log 2 = 0,30, em quantos anos o número de assinantes da plataforma B igualará o da plataforma A?</p>',
      alternativas: { A: '3 anos.', B: '4 anos.', C: '5 anos.', D: '5,5 anos.', E: '6 anos.' },
      correta: 'E',
      comentario: 'Igualando os modelos exponenciais: 80 000 · (1,2)ᵗ = 20 000 · (1,5)ᵗ. Dividindo por 20 000 e passando (1,2)ᵗ para o outro lado: 4 = (1,5 / 1,2)ᵗ ⇒ (5/4)ᵗ = 4. Aplicando log decimal: t · log(5/4) = log 4. Como log(5/4) = log(10/8) = log 10 − 3·log 2 = 1 − 0,90 = 0,10 e log 4 = 2·log 2 = 0,60, temos 0,10·t = 0,60 ⇒ t = 6 anos.'
    }
  ]
};
