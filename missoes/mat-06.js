/* Missão · Matemática 06 · Estatística e leitura de gráficos e tabelas
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas).
   Os gráficos das questões foram redesenhados para o site, com os valores do original. */
(function () {
  /* gráfico de linhas simples em SVG: eixos, grade e séries */
  function grafico(o) {
    var W = 340, H = 220, L = 40, R = 12, T = 14, B = 34;
    var sx = function (x) { return L + (x - o.x0) / (o.x1 - o.x0) * (W - L - R); };
    var sy = function (y) { return H - B - (y - o.y0) / (o.y1 - o.y0) * (H - T - B); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:420px;display:block;margin:10px auto;font-family:sans-serif" role="img" aria-label="' + o.titulo + '">';
    o.yt.forEach(function (y) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(y) + '" y2="' + sy(y) + '" stroke="#1D2A44" stroke-opacity=".12"/><text x="' + (L - 6) + '" y="' + (sy(y) + 4) + '" font-size="10" text-anchor="end" fill="#4A5672">' + y + '</text>'; });
    o.xt.forEach(function (x) { s += '<line y1="' + T + '" y2="' + (H - B) + '" x1="' + sx(x) + '" x2="' + sx(x) + '" stroke="#1D2A44" stroke-opacity=".08"/><text y="' + (H - B + 14) + '" x="' + sx(x) + '" font-size="10" text-anchor="middle" fill="#4A5672">' + x + '</text>'; });
    s += '<line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#1D2A44" stroke-width="1.5"/><line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="#1D2A44" stroke-width="1.5"/>';
    (o.barras || []).forEach(function (b) { var w = 22; s += '<rect x="' + (sx(b[0]) - w / 2) + '" y="' + sy(b[1]) + '" width="' + w + '" height="' + (sy(o.y0) - sy(b[1])) + '" fill="#3D5A98" stroke="#1D2A44" stroke-width="1.2"/>'; });
    (o.series || []).forEach(function (se) {
      s += '<polyline fill="none" stroke="' + se.cor + '" stroke-width="' + (se.w != null ? se.w : 2.5) + '"' + (se.tracejada ? ' stroke-dasharray="5 4"' : '') + ' points="' + se.p.map(function (p) { return sx(p[0]) + ',' + sy(p[1]); }).join(' ') + '"/>';
      if (se.pontos) se.p.forEach(function (p) { s += '<circle cx="' + sx(p[0]) + '" cy="' + sy(p[1]) + '" r="3.5" fill="' + se.cor + '" stroke="#1D2A44"/>'; });
      if (se.nome) { var u = se.p[se.p.length - 1]; s += '<text x="' + (sx(u[0]) - 4) + '" y="' + (sy(u[1]) - 7) + '" font-size="10" text-anchor="end" fill="' + se.cor + '" font-weight="700">' + se.nome + '</text>'; }
    });
    s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 4) + '" font-size="10" text-anchor="middle" fill="#1D2A44">' + o.ex + '</text>';
    s += '<text x="10" y="' + ((T + H - B) / 2) + '" font-size="10" text-anchor="middle" fill="#1D2A44" transform="rotate(-90 10 ' + ((T + H - B) / 2) + ')">' + o.ey + '</text></svg>';
    return s;
  }

  var gViagens = grafico({ titulo: 'Motoristas por quantidade de viagens', x0: 0.3, x1: 7.7, y0: 0, y1: 60, xt: [1, 2, 3, 4, 5, 6, 7], yt: [0, 10, 20, 30, 40, 50, 60],
    barras: [[1, 10], [2, 10], [3, 55], [4, 25], [5, 0], [6, 50], [7, 10]], ex: 'Quantidade de viagens realizadas', ey: 'Motoristas' });
  var gReceita = grafico({ titulo: 'Receita anual e reta de tendência', x0: 2013.5, x1: 2021.5, y0: 0, y1: 7, xt: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021], yt: [0, 1, 2, 3, 4, 5, 6, 7],
    series: [{ cor: '#E4572E', tracejada: true, w: 2, p: [[2014, 3.5], [2021, 6.3]], nome: 'tendência' }, { cor: '#3D5A98', w: 0, pontos: true, p: [[2014, 3.3], [2015, 4.1], [2016, 4.2], [2017, 4.5], [2018, 5.4], [2019, 5.5], [2020, 5.7], [2021, 6.4]] }],
    ex: 'Ano', ey: 'Receita (milhão de R$)' });
  var eixoV = { x0: 0, x1: 140, y0: 0, y1: 14, xt: [0, 20, 40, 60, 80, 100, 120, 140], yt: [0, 2, 4, 6, 8, 10, 12, 14], ex: 'Velocidade (km/h)' };
  var gGNV = grafico(Object.assign({}, eixoV, { titulo: 'Rendimento com GNV', ey: 'km/m³', series: [{ cor: '#2A9D8F', nome: 'GNV', p: [[20, 6], [40, 9], [60, 10], [80, 9.5], [100, 8], [120, 6], [140, 4]] }] }));
  var gGas = grafico(Object.assign({}, eixoV, { titulo: 'Rendimento com gasolina', ey: 'km/L', series: [{ cor: '#E4572E', nome: 'Gasolina', p: [[20, 5], [40, 7], [60, 8], [80, 7.5], [100, 6.5], [120, 5], [140, 3.5]] }] }));

  window.MISSOES = window.MISSOES || {};
  window.MISSOES['mat-06'] = {
    id: 'mat-06',
    materia: 'mat',
    titulo: 'Estatística e leitura de gráficos e tabelas',
    gancho: 'Ler e resumir um conjunto de dados antes de calcular qualquer coisa.',
    minutos: 35,

    abertura: {
      incidencia: '≈ 15% das questões de Matemática, somando estatística e gráficos',
      porque: 'Este assunto usa todos os outros: gráfico de setores pede porcentagem, tabela de preços pede razão, curva de crescimento pede função. O contexto é pesquisa de opinião, saúde pública e indicador econômico. A armadilha raramente está na conta: está em <b>ler o eixo errado</b>, comparar barras pelo tamanho aparente ou escolher a medida que não responde à pergunta. A leitura de gráficos é o que mais cresceu nas provas recentes.',
      estudar: [
        'Média simples e média ponderada, e quando usar cada uma',
        'Mediana, e por que ela resiste a valor extremo',
        'Moda, inclusive em tabela de frequência',
        'Gráficos de barras, linhas e setores, sempre pelos valores do eixo',
        'Tendência no tempo, e o que uma reta de ajuste permite estimar'
      ],
      formulas: [
        ['média = soma ÷ quantidade', 'média simples'],
        ['Σ(valor × freq) ÷ Σfreq', 'média ponderada'],
        ['taxa = Δvalor ÷ Δtempo', 'inclinação da tendência']
      ],
      napratica: 'Mediana e moda não têm fórmula: têm procedimento. Ordenar antes de procurar o meio e contar antes de apontar o mais frequente resolvem a maior parte do bloco.'
    },

    teoria: [
      {
        titulo: 'Média, mediana e moda: cada uma responde uma pergunta',
        html: '<table class="tab"><tr><th>Medida</th><th>O que ela diz</th><th>Sensível a valor extremo?</th></tr>' +
          '<tr><td>média</td><td>o valor de cada um se o total fosse repartido igualmente</td><td>sim</td></tr>' +
          '<tr><td>mediana</td><td>o valor que divide o conjunto ao meio</td><td>não</td></tr>' +
          '<tr><td>moda</td><td>o valor que mais aparece</td><td>não</td></tr></table>' +
          '<div class="alerta"><b>A mediana exige ordenar.</b> Pegar o valor do meio da lista como ela veio é erro garantido. Quantidade ímpar: é o do meio. Quantidade par: é a média dos dois centrais.</div>' +
          '<div class="exemplo"><b>Exemplo.</b> Temperaturas de seis dias: 31, 28, 35, 27, 33, 28. Ordenando: 27, 28, 28, 31, 33, 35. Mediana = (28 + 31)/2 = 29,5 °C. Moda = 28 °C. Média ≈ 30,3 °C. Três respostas diferentes; a pergunta decide qual interessa.</div>' +
          '<p><b>Quando a média engana:</b> um valor muito distante puxa a média para ele, e a mediana nem se mexe. Por isso se fala em renda <i>mediana</i> para descrever quem está no meio.</p>',
        guarde: 'Ordene antes de procurar a mediana. Com um valor muito fora do padrão, desconfie da média.'
      },
      {
        titulo: 'Média ponderada e tabela de frequência',
        html: '<p>Quando cada valor aparece um número diferente de vezes, a média simples dos valores está errada. Cada valor pesa pela quantidade de vezes que ocorre.</p>' +
          '<div class="exemplo"><b>Exemplo.</b> Livros lidos por 80 alunos no semestre:<table class="tab"><tr><th>Livros</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>Alunos</th><td>8</td><td>12</td><td>30</td><td>18</td><td>12</td></tr></table>' +
          '<b>Moda:</b> 2 livros (o valor com mais alunos, e não "30"). <b>Mediana:</b> são 80 valores, então interessam as posições 40 e 41. Acumulando: 8, 20, 50… as duas caem em 2 livros. <b>Média:</b> (0·8 + 1·12 + 2·30 + 3·18 + 4·12) ÷ 80 = 174 ÷ 80 ≈ 2,18.</div>' +
          '<p><b>Mediana em tabela de frequência:</b> some as frequências (N); localize as posições centrais; acumule as frequências até passar delas; o valor dessa linha é a mediana.</p>',
        guarde: 'Em tabela de frequência, o que se ordena são as ocorrências, não as linhas. Acumule as frequências para achar a posição central.'
      },
      {
        titulo: 'Ler gráfico sem cair na aparência',
        html: '<table class="tab"><tr><th>Tipo</th><th>Serve para</th><th>Cuidado</th></tr>' +
          '<tr><td>barras</td><td>comparar categorias</td><td>eixo que não começa em zero exagera diferenças</td></tr>' +
          '<tr><td>linhas</td><td>evolução no tempo</td><td>intervalos desiguais distorcem a inclinação</td></tr>' +
          '<tr><td>setores</td><td>composição de um total</td><td>fatias parecidas são difíceis de ordenar no olho</td></tr>' +
          '<tr><td>dispersão</td><td>relacionar duas variáveis</td><td>ponto isolado chama mais atenção do que merece</td></tr></table>' +
          '<div class="alerta"><b>Escala que não começa em zero.</b> Se o eixo começa em 40, uma diferença de 5 parece enorme. A barra que aparenta o dobro pode ser só 10% maior.</div>' +
          '<p><b>Tendência e estimativa.</b> Leia dois pontos <i>da reta</i> (não dos dados), calcule a variação por ano e prolongue. Uma reta que passa por 2,0 milhões em 2015 e 5,0 milhões em 2020 sobe 0,6 milhão por ano; em 2024, 4 anos depois de 2020, estima-se 5,0 + 2,4 = 7,4 milhões.</p>',
        guarde: 'Leia o eixo antes de comparar. O desenho distorce; o valor escrito no eixo, não.'
      }
    ],

    dica: {
      itens: [
        ['Comece pelo eixo', 'Antes de olhar a forma das barras ou da curva, leia os dois eixos e onde a escala começa. Trinta segundos evitam a maioria dos erros.'],
        ['Ordene antes de procurar o meio', 'Reescreva em ordem crescente, mesmo que pareça perda de tempo. É o passo que mais gente pula.'],
        ['Peso aparece disfarçado', '"Quantos alunos", "quantas vezes" ou "número de pessoas" ao lado de cada valor: a média é ponderada.'],
        ['Em "qual gráfico", teste dois pontos', 'Calcule o primeiro e o último valor e compare com as alternativas. Costuma sobrar uma.']
      ],
      mnemonico: 'Ordene para a mediana, pese para a média, conte para a moda.',
      mnemonicoNota: 'Cada medida exige uma preparação diferente dos dados, e pular a preparação é o erro.'
    },

    resolvidos: [
      {
        questao: {
          ano: 'ENEM 2024',
          enunciado: '<p>Ao calcular a média de suas notas em 4 provas, um estudante dividiu, por engano, a soma das notas por 5. Com isso, a média obtida foi 1 unidade menor do que deveria ser.</p><p>O valor correto da média das notas desse estudante é</p>',
          alternativas: { A: '4.', B: '5.', C: '6.', D: '19.', E: '21.' },
          correta: 'B'
        },
        passos: [
          'Chame de <b>S</b> a soma das notas. Ela é a mesma nos dois cálculos.',
          'Média correta: S/4. Média errada: S/5.',
          'A errada ficou 1 menor: <b>S/5 = S/4 − 1</b>.',
          'Multiplicando tudo por 20: 4S = 5S − 20, logo <b>S = 20</b>.',
          'A pergunta pede a média, não a soma: 20 ÷ 4 = <b>5</b>.'
        ],
        atalho: 'S/4 − S/5 = S/20 = 1, então S = 20 direto. As alternativas D (19) e E (21) são a soma menos 1 e mais 1: existem para quem responde com S em vez da média.'
      },
      {
        questao: {
          ano: 'ENEM 2023',
          enunciado: '<p>Uma empresa de transporte levantou o número de viagens feitas durante o dia pelos seus 160 motoristas cadastrados. O relatório foi apresentado em um gráfico de barras (redesenhado abaixo).</p>' + gViagens + '<p>Comparando os valores da média, da mediana e da moda da distribuição das quantidades de viagens, obtém-se</p>',
          alternativas: { A: 'mediana = média &lt; moda.', B: 'mediana = moda &lt; média.', C: 'mediana &lt; média &lt; moda.', D: 'moda &lt; média &lt; mediana.', E: 'moda &lt; mediana &lt; média.' },
          correta: 'E'
        },
        passos: [
          'Confira o total: 10 + 10 + 55 + 25 + 0 + 50 + 10 = <b>160</b>. Bate com o enunciado, então a leitura está certa.',
          'Moda: a maior barra é a de 3 viagens (55 motoristas). <b>Moda = 3</b>, e não 55.',
          'Mediana: posições 80 e 81. Acumulando: 10, 20, 75, 100… as duas caem em 4 viagens. <b>Mediana = 4</b>.',
          'Média ponderada: (10 + 20 + 165 + 100 + 0 + 300 + 70) ÷ 160 = 665 ÷ 160 ≈ <b>4,16</b>.',
          'Ordenando: 3 &lt; 4 &lt; 4,16, ou seja, moda &lt; mediana &lt; média.'
        ],
        atalho: 'Nem precisa da média exata: o grupo grande em 6 viagens puxa a média para cima sem mexer na mediana, e a maior barra está em 3, o menor dos três valores. A ordem se fecha sozinha.'
      }
    ],

    pegadinhas: [
      ['Procurar a mediana sem ordenar', 'Pegar o valor central da lista na ordem em que veio. O enunciado quase nunca entrega os dados ordenados, e o valor errado costuma estar nas alternativas.'],
      ['Média simples quando ela é ponderada', 'Somar os valores distintos e dividir pelo número de linhas, ignorando as frequências. Isso dá a um valor que ocorre 55 vezes o mesmo peso de um que ocorre 10.'],
      ['Comparar barras pelo tamanho aparente', 'Achar que uma barra é o dobro da outra porque parece. Se a escala não começa em zero, a diferença visual mente.'],
      ['Confundir valor com frequência', 'A moda é o valor que mais se repete, não o número de repetições. Na tabela de viagens, a moda é 3 viagens, não 55 motoristas.']
    ],
    checagem: [
      'Ordenei os dados antes de procurar a mediana?',
      'A tabela tem frequência? Usei média ponderada?',
      'Li o valor inicial do eixo antes de comparar?',
      'Respondi com o valor ou com a frequência dele?'
    ],

    praticar: [
      {
        ano: 'ENEM 2024',
        enunciado: '<p>A umidade relativa do ar é um dos indicadores usados na meteorologia. O quadro apresenta as médias mensais, em porcentagem, da umidade relativa do ar em seis meses consecutivos em uma cidade.</p><table class="q-tab"><tr><th>Mês</th><td>Maio</td><td>Jun.</td><td>Jul.</td><td>Ago.</td><td>Set.</td><td>Out.</td></tr><tr><th>Umidade (%)</th><td>66</td><td>64</td><td>54</td><td>46</td><td>60</td><td>64</td></tr></table><p>A mediana desses dados, em porcentagem, foi</p>',
        alternativas: { A: '56.', B: '58.', C: '59.', D: '60.', E: '62.' },
        correta: 'E',
        comentario: 'Ordenando: 46, 54, 60, 64, 64, 66. São seis valores, então a mediana é a média dos dois centrais: (60 + 64)/2 = 62. Quem pega o meio sem ordenar encontra 54 ou 59.'
      },
      {
        ano: 'ENEM 2023',
        enunciado: '<p>O gerente de uma fábrica compara as vendas mensais de dois produtos similares, I e II:</p><table class="q-tab"><tr><th>Produto</th><td>Abril</td><td>Maio</td><td>Junho</td></tr><tr><th>I</th><td>80</td><td>90</td><td>100</td></tr><tr><th>II</th><td>190</td><td>170</td><td>150</td></tr></table><p>Ele decidiu cessar a produção do produto II no mês <b>seguinte</b> àquele em que as vendas do produto I superassem as do produto II. Suponha que a variação mês a mês se manteve como no período apresentado.</p><p>Em qual mês o produto II parou de ser produzido?</p>',
        alternativas: { A: 'Junho.', B: 'Julho.', C: 'Agosto.', D: 'Setembro.', E: 'Outubro.' },
        correta: 'D',
        comentario: 'O I sobe 10 por mês e o II cai 20. Julho: 110 × 130. Agosto: 120 × 110, quando o I passa o II pela primeira vez. A produção para no mês seguinte: setembro. A alternativa C é de quem para no mês da ultrapassagem.'
      },
      {
        ano: 'ENEM 2024',
        enunciado: '<p>As receitas anuais de uma indústria de 2014 a 2021, em milhão de reais, foram registradas por pontos em um gráfico, junto com a reta que descreve a tendência de evolução e que pode ser usada para estimar as receitas dos anos seguintes (gráfico redesenhado).</p>' + gReceita + '<p>A estimativa da receita, em milhão de reais, para o ano de 2026, obtida a partir dessa reta de tendência, é</p>',
        alternativas: { A: '7.', B: '8.', C: '9.', D: '10.', E: '11.' },
        correta: 'B',
        comentario: 'Leia dois pontos da reta, não dos dados: ela vai de cerca de 3,5 em 2014 a 6,3 em 2021, ou seja, sobe 2,8 em 7 anos (0,4 por ano). De 2021 a 2026 são 5 anos: 6,3 + 5 × 0,4 ≈ 8,3, ou cerca de 8.'
      },
      {
        ano: 'ENEM 2025',
        enunciado: '<p>Uma pessoa tem um carro bicombustível, que funciona a gás natural veicular (GNV) e a gasolina. O rendimento (em km/m³ no gás e em km/L na gasolina) depende da velocidade, conforme os gráficos (redesenhados).</p>' + gGNV + gGas + '<p>Em um feriado, ela fez uma viagem de 240 km a 60 km/h constantes. Metade do caminho foi feita só com GNV e a outra metade só com gasolina. O metro cúbico de GNV custou R$ 2,00 e o litro de gasolina, R$ 3,00.</p><p>Qual foi a diferença, em real, entre os gastos totais com gasolina e com GNV?</p>',
        alternativas: { A: '4', B: '8', C: '14', D: '21', E: '30' },
        correta: 'D',
        comentario: 'A 60 km/h, os gráficos dão 10 km/m³ (GNV) e 8 km/L (gasolina). Cada metade tem 120 km: 12 m³ × R$ 2 = R$ 24 de GNV e 15 L × R$ 3 = R$ 45 de gasolina. Diferença: R$ 21.'
      },
      {
        ano: 'ENEM · 780+',
        enunciado: '<p>Uma biblioteca registrou a quantidade de livros emprestados no mês por seus 120 leitores ativos, conforme o gráfico de barras abaixo. Para atingir a meta institucional de média exatamente igual a 3,0 livros por leitor, a coordenação vai promover uma campanha de incentivo com um novo grupo de leitores cadastrados, em que cada novo leitor retirará exatamente 5 livros, mantendo-se os registros dos 120 leitores atuais.</p><p>Quantos novos leitores precisam participar dessa campanha para atingir a meta, e qual será a nova mediana de livros emprestados por leitor após a inclusão desse grupo?</p>',
        grafico: {
          tipo: 'bar',
          titulo: 'Distribuição dos 120 leitores por livros emprestados',
          xLabel: 'Livros emprestados',
          yLabel: 'Número de leitores',
          x: ['1', '2', '3', '4', '5'],
          y: [30, 40, 20, 20, 10]
        },
        alternativas: {
          A: '12 leitores, e a nova mediana será 2.',
          B: '20 leitores, e a nova mediana será 2.',
          C: '30 leitores, e a nova mediana será 3.',
          D: '30 leitores, e a nova mediana será 2.',
          E: '60 leitores, e a nova mediana será 3.'
        },
        correta: 'C',
        comentario: 'Total inicial de livros: 1·30 + 2·40 + 3·20 + 4·20 + 5·10 = 300 livros para 120 leitores. Com n novos leitores retirando 5 livros cada: (300 + 5n)/(120 + n) = 3 → 300 + 5n = 360 + 3n → 2n = 60 → n = 30 leitores. O novo total passa a 150 leitores (posições centrais 75 e 76). Acumulando: 30 (1 livro), 70 (até 2 livros) e 90 (até 3 livros); logo as posições 75 e 76 caem em 3 livros. A alternativa A divide o déficit de 60 livros por 5 sem incluir os novos leitores no denominador, e a D esquece de atualizar a mediana.'
      }
    ]
  };
})();
