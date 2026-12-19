/* Missão · Matemática 03 · Porcentagem, probabilidade e combinatória
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-03'] = {
  id: 'mat-03',
  materia: 'mat',
  titulo: 'Porcentagem, probabilidade e combinatória',
  gancho: 'Quanto disso existe, sobre quanto existe no total. Três assuntos, um só raciocínio.',
  minutos: 40,

  abertura: {
    incidencia: '≈ 17,4% das questões de Matemática, somando os três subtemas',
    porque: 'Porcentagem é uma razão sobre 100. Probabilidade é a razão entre os casos que interessam e todos os casos possíveis. Combinatória é a técnica de <b>contar</b> esses casos quando são muitos para listar. O bloco cabe em notícia, pesquisa, jogo e sorteio, então a prova adora: enunciado longo, conta curta. E está entre os que mais cresceram nas provas recentes.',
    estudar: [
      'Porcentagem como fator multiplicativo, principalmente em variações sucessivas',
      'Princípio multiplicativo de contagem',
      'Arranjo ou combinação: a ordem importa?',
      'Probabilidade simples: favoráveis sobre possíveis',
      'Eventos sucessivos, com e sem reposição'
    ],
    formulas: [
      ['aumento de i% → × (1 + i/100)', 'porcentagem vira fator'],
      ['A(n,p) = n! / (n − p)!', 'arranjo: a ordem importa'],
      ['C(n,p) = n! / [p!(n − p)!]', 'combinação: a ordem não importa']
    ],
    napratica: 'Numa questão de 2025, a concentração de uma solução muda só cinco centésimos de ponto percentual, e mesmo assim metade do recipiente é esvaziada. Esse estranhamento é a questão inteira, e só aparece para quem olha a parte que não muda.'
  },

  teoria: [
    {
      titulo: 'Porcentagem é fator, não soma',
      html: '<p>30% é 30/100 = 0,30. Calcular 30% de um valor é multiplicar por 0,30. O que muda o jogo é pensar em <b>fator multiplicativo</b>.</p>' +
        '<table class="tab"><tr><th>Situação</th><th>Fator</th><th>Situação</th><th>Fator</th></tr>' +
        '<tr><td>aumento de 20%</td><td>1,20</td><td>desconto de 20%</td><td>0,80</td></tr>' +
        '<tr><td>aumento de 5%</td><td>1,05</td><td>desconto de 3%</td><td>0,97</td></tr></table>' +
        '<div class="alerta"><b>+10% e depois −10% não volta ao preço original.</b> O fator é 1,10 × 0,90 = 0,99: o preço cai 1%, porque o desconto incide sobre um valor já aumentado.</div>' +
        '<div class="exemplo"><b>Exemplo.</b> Um produto de R$ 200,00 sobe 25%, cai 20% e sobe 10%. Fator acumulado: 1,25 × 0,80 × 1,10 = 1,10, ou seja, alta de 10% (R$ 220,00). Somar os percentuais daria +15%, errado.</div>' +
        '<p><b>Porcentagem de porcentagem.</b> Se um insumo reciclado custa R$ 80,00 e isso é 4% do custo do insumo novo, o novo custa 80 ÷ 0,04 = R$ 2 000,00.</p>',
      guarde: 'Variação sucessiva multiplica fatores, nunca soma percentuais. Escreva cada etapa como fator e a questão vira uma multiplicação.'
    },
    {
      titulo: 'Contar sem listar',
      html: '<p><b>Princípio multiplicativo:</b> se uma escolha tem etapas independentes, o total é o produto das opções de cada etapa. Uma senha de 3 letras distintas (alfabeto de 26) tem 26 × 25 × 24 possibilidades: cada letra usada sai da lista.</p>' +
        '<div class="alerta"><b>A pergunta que separa arranjo de combinação:</b> trocar a ordem dos escolhidos gera um resultado diferente? Se sim, é <b>arranjo</b> (senha, pódio, presidente e vice). Se não, é <b>combinação</b> (comissão sem cargo, grupo, sabores).</div>' +
        '<table class="tab"><tr><th>Situação</th><th>Ordem importa?</th><th>Ferramenta</th></tr>' +
        '<tr><td>senha de 4 caracteres distintos</td><td>sim</td><td>arranjo</td></tr>' +
        '<tr><td>pódio ouro, prata, bronze</td><td>sim</td><td>arranjo</td></tr>' +
        '<tr><td>comissão de 3 pessoas</td><td>não</td><td>combinação</td></tr>' +
        '<tr><td>2 sabores de sorvete</td><td>não</td><td>combinação</td></tr></table>' +
        '<div class="exemplo"><b>"Pelo menos" vira casos.</b> De 5 professores e 4 monitores, formar uma equipe de 4 com pelo menos 2 professores. Casos: 2+2, 3+1 ou 4+0. Fica C(5,2)·C(4,2) + C(5,3)·C(4,1) + C(5,4)·C(4,0).</div>',
      guarde: 'Dentro de um caso, multiplique. Entre casos alternativos, some. Confundir as duas operações é o erro estrutural da combinatória.'
    },
    {
      titulo: 'Probabilidade, do simples ao sucessivo',
      html: '<p>Probabilidade = <b>casos favoráveis ÷ casos possíveis</b>, quando todos os casos são igualmente prováveis. Ela vive entre 0 e 1.</p>' +
        '<table class="tab"><tr><th>Situação</th><th>O que muda</th></tr>' +
        '<tr><td>com reposição</td><td>o total de casos continua igual</td></tr>' +
        '<tr><td>sem reposição</td><td>o total diminui a cada retirada</td></tr></table>' +
        '<p><b>"E" multiplica, "ou" soma.</b> Se os dois eventos precisam acontecer juntos, multiplique. Se basta um ou outro (e eles não acontecem ao mesmo tempo), some.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Uma cancela fica fechada 20 s a cada 50 s: P = 0,4. Duas cancelas independentes fechadas: 0,4 × 0,4 = 0,16. Para esse valor cair para 0,09, cada uma precisa de p² = 0,09, ou p = 0,3, ou seja, 15 s fechada.</div>' +
        '<p><b>O complementar economiza conta.</b> "Pelo menos um" = 1 − P(nenhum).</p>',
      guarde: 'Em evento sucessivo, reescreva o total de casos a cada etapa antes de multiplicar. Esquecer que o total mudou é o erro que a prova mais espera.'
    }
  ],

  dica: {
    itens: [
      ['Tudo vira fator', 'Aumento, desconto, sucessão de variações: escreva 1,20, depois 0,85, depois 1,05, e multiplique. Três etapas viram uma linha.'],
      ['A pergunta da ordem', 'Antes de escolher a fórmula, pergunte se trocar a ordem muda o resultado. Dois segundos economizam a questão.'],
      ['Probabilidade nunca sai de 0 a 1', 'Alternativa com probabilidade negativa ou maior que 1 está errada sem conta. Costuma eliminar uma ou duas de graça.'],
      ['Vá pelo complementar', 'Se a pergunta pede "pelo menos um", calcule a chance de nenhum e faça 1 menos isso.']
    ],
    mnemonico: 'A ordem importa? Arranjo. Não importa? Combinação.',
    mnemonicoNota: 'É a única pergunta que separa as duas fórmulas, e ela vem antes de qualquer fatorial.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Em um laboratório, um recipiente contém 10 litros de uma solução composta apenas pelas substâncias S₁ e S₂. Dessa solução, 99,95% é de S₁. Uma quantidade de S₁ será retirada dessa solução, mantendo a quantidade inicial de S₂, de modo que 99,90% da nova solução seja de S₁.</p><p>Qual é a quantidade de S₁, em litro, que será retirada?</p>',
        alternativas: { A: '0,0050', B: '0,0100', C: '0,5000', D: '4,9775', E: '5,0000' },
        correta: 'E'
      },
      passos: [
        'Encontre o que <b>não muda</b>: a quantidade de S₂. Trabalhe com ela, não com S₁.',
        'No início, S₂ é 0,05% de 10 L: 0,0005 × 10 = <b>0,005 L</b>.',
        'No fim, S₁ é 99,90%, então S₂ é 0,10% do novo volume V: 0,001 × V = 0,005.',
        'Novo volume: V = 0,005 ÷ 0,001 = <b>5 litros</b>.',
        'Tinha 10 L e ficou com 5 L: foram retirados <b>5 litros</b> de S₁.'
      ],
      atalho: 'A fatia de S₂ passou de 0,05% para 0,10%: dobrou. Como a quantidade de S₂ não mudou, o volume total caiu pela metade. As alternativas A e B são de quem trabalha com a diferença de percentuais.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Ao se cadastrar em um aplicativo de investimentos, o usuário deve criar uma senha usando somente: algarismos de 0 a 9, 26 letras minúsculas, 26 letras maiúsculas e 6 caracteres especiais. Há três estruturas possíveis:</p><p><b>Tipo I:</b> quaisquer quatro caracteres distintos, dentre os permitidos.<br><b>Tipo II:</b> cinco caracteres distintos: três letras, seguidas por um algarismo e, ao final, um caractere especial.<br><b>Tipo III:</b> seis caracteres distintos: duas letras, seguidas por dois algarismos e, ao final, dois caracteres especiais.</p><p>Sejam p₁, p₂ e p₃ as probabilidades de se descobrir ao acaso, na primeira tentativa, as senhas dos tipos I, II e III. O tipo de senha com a menor probabilidade de ser descoberta é o</p>',
        alternativas: { A: 'tipo I, pois p₁ &lt; p₂ &lt; p₃.', B: 'tipo I, pois tem menor quantidade de caracteres.', C: 'tipo II, pois tem maior quantidade de letras.', D: 'tipo III, pois p₃ &lt; p₂ &lt; p₁.', E: 'tipo III, pois tem maior quantidade de caracteres.' },
        correta: 'A'
      },
      passos: [
        'Acertar ao acaso = 1 ÷ (número de senhas possíveis). <b>Mais senhas, menor probabilidade.</b>',
        'Caracteres permitidos: 10 + 26 + 26 + 6 = <b>68</b>, dos quais 52 são letras.',
        'Tipo I: 68 × 67 × 66 × 65 = <b>19 545 240</b>.',
        'Tipo II: 52 × 51 × 50 × 10 × 6 = <b>7 956 000</b>.',
        'Tipo III: 52 × 51 × 10 × 9 × 6 × 5 = <b>7 160 400</b>.',
        'O tipo I tem mais senhas, então a menor probabilidade: p₁ &lt; p₂ &lt; p₃.'
      ],
      atalho: 'Nem precisa terminar as contas: o tipo I usa os 68 caracteres em todas as posições, enquanto os outros prendem cada posição a um grupo pequeno (só 6 especiais!). B e E dão a resposta certa ou errada pelo motivo errado.'
    }
  ],

  pegadinhas: [
    ['Somar percentuais sucessivos', 'Achar que aumento e desconto de mesmo percentual se anulam. Sintoma: sua resposta bate exatamente com o valor inicial, e essa alternativa sempre está lá.'],
    ['Confundir arranjo com combinação', 'Usar combinação quando a ordem importa, ou o contrário. Sintoma: o resultado sai dividido ou multiplicado por um fatorial em relação ao esperado.'],
    ['Manter o total sem reposição', 'Calcular a segunda retirada com o mesmo denominador da primeira. Se o objeto saiu e não voltou, o total diminuiu.'],
    ['Trocar "e" por "ou"', 'Somar quando os dois eventos precisam ocorrer juntos, ou multiplicar quando basta um. É erro de leitura, não de conta, por isso passa na revisão.']
  ],
  checagem: [
    'Escrevi cada variação percentual como fator?',
    'Perguntei se trocar a ordem muda o resultado?',
    'Tem reposição? Se não, recalculei o total a cada etapa?',
    'O enunciado pede os dois juntos ou um ou outro?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Uma empresa produziu, em um mês, 110 toneladas de plástico a partir de derivados de petróleo e 80 toneladas a partir de plásticos reciclados. O custo para reciclar uma tonelada é de R$ 500,00, o que equivale a 5% do custo para produzir a mesma quantidade a partir de derivados de petróleo. Para o mês seguinte, a meta é produzir a mesma quantidade total, mas com redução de, pelo menos, 50% no custo de produção.</p><p>Para atingir a meta, a quantidade mínima de toneladas que devem ser produzidas a partir de reciclagem deverá ser</p>',
      alternativas: { A: '135.', B: '140.', C: '155.', D: '160.', E: '175.' },
      correta: 'B',
      comentario: 'Pelo petróleo, a tonelada custa 500 ÷ 0,05 = R$ 10 000. Custo atual: 110 × 10 000 + 80 × 500 = R$ 1 140 000; a meta é no máximo R$ 570 000. Com r toneladas recicladas: 10 000(190 − r) + 500r ≤ 570 000 → 1 900 000 − 9 500r ≤ 570 000 → r ≥ 140.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Para melhorar o fluxo de ônibus em uma avenida com dois semáforos, a prefeitura reduzirá o tempo em que cada sinal fica vermelho, que atualmente é de 15 segundos a cada 60 segundos. O instante de chegada de um ônibus a cada semáforo é aleatório, e a probabilidade de encontrar cada um vermelho é 15/60. O engenheiro estabeleceu uma mesma redução no tempo de vermelho de cada sinal, de modo que a probabilidade de um ônibus encontrar <b>ambos</b> vermelhos numa mesma viagem seja 4/100, com eventos independentes.</p><p>A redução do tempo em que o sinal ficará vermelho, em segundo, foi de</p>',
      alternativas: { A: '1,35.', B: '3,00.', C: '9,00.', D: '12,60.', E: '13,80.' },
      correta: 'B',
      comentario: '"Ambos" é "e": multiplica. Cada sinal precisa de p com p² = 0,04, logo p = 0,2. Isso dá 0,2 × 60 = 12 s de vermelho. A redução é 15 − 12 = 3 s. A alternativa D (12,60) é de quem confunde o novo tempo com a redução.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Três dados cúbicos, com faces numeradas de 1 a 6, foram usados em um jogo. Artur escolheu dois dados, e João ficou com o terceiro. Ambos lançam seus dados e comparam o <b>maior</b> número obtido por Artur com o número obtido por João. Vence quem obtiver o maior número. Em caso de empate, a vitória é de João.</p><p>O jogador que tem a maior probabilidade de vitória é</p>',
      alternativas: { A: 'Artur, com probabilidade de 2/3.', B: 'João, com probabilidade de 4/9.', C: 'Artur, com probabilidade de 91/216.', D: 'João, com probabilidade de 91/216.', E: 'Artur, com probabilidade de 125/216.' },
      correta: 'E',
      comentario: 'Vá pelo complementar: João vence quando os dois dados de Artur saem menores ou iguais ao dele. Se João tira k, isso tem k² casos. Total: (1 + 4 + 9 + 16 + 25 + 36)/216 = 91/216. Artur vence com 1 − 91/216 = 125/216.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Um hospital tem 7 médicos cardiologistas e 6 médicos neurologistas. A direção formará uma equipe com 5 médicos, sendo, <b>pelo menos</b>, 3 cardiologistas.</p><p>A expressão numérica que representa o número máximo de maneiras distintas de formar essa equipe é</p>',
      alternativas: {
        A: '(7!/4!) × (6!/4!)',
        B: '[7!/(3!·4!)] × [6!/(2!·4!)]',
        C: '7!/(3!·4!) + 6!/(2!·4!) + 5!/(1!·4!)',
        D: '[7!/(3!·4!) + 6!/(2!·4!)] × [7!/(4!·3!) + 6!/(1!·5!)] × [7!/(5!·2!) + 6!/(0!·6!)]',
        E: '[7!/(3!·4!) × 6!/(2!·4!)] + [7!/(4!·3!) × 6!/(1!·5!)] + [7!/(5!·2!) × 6!/(0!·6!)]'
      },
      correta: 'E',
      comentario: 'Equipe sem cargo é combinação. Casos: 3 cardio + 2 neuro, 4 + 1, 5 + 0. Dentro de cada caso multiplica, entre os casos soma. A alternativa D troca as somas pelas multiplicações; a B considera só o primeiro caso.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma fábrica produz sensores eletrônicos em três linhas de montagem (A, B e C). O quadro resume a participação de cada linha na produção diária total e o percentual de sensores defeituosos registrados em cada uma:</p><table class="q-tab"><tr><th>Linha</th><th>Participação na produção</th><th>Taxa de defeito</th></tr><tr><td>A</td><td>50%</td><td>2%</td></tr><tr><td>B</td><td>30%</td><td>5%</td></tr><tr><td>C</td><td>20%</td><td>10%</td></tr></table><p>Ao final do dia, um sensor escolhido ao acaso dentre toda a produção foi reprovado no teste por apresentar defeito.</p><p>A probabilidade de esse sensor ter sido produzido na linha C é</p>',
      alternativas: { A: '1/50.', B: '1/10.', C: '1/5.', D: '4/9.', E: '10/17.' },
      correta: 'D',
      comentario: 'Suponha 1 000 sensores produzidos: a linha A faz 500 (com 2% = 10 defeituosos), a B faz 300 (com 5% = 15 defeituosos) e a C faz 200 (com 10% = 20 defeituosos). Ao todo são 10 + 15 + 20 = 45 defeituosos, dos quais 20 vieram da linha C: 20/45 = 4/9. A alternativa A (1/50 = 20/1 000) esquece de restringir o total aos defeituosos, e a E (10/17) soma as taxas ignorando o tamanho de cada linha.'
    }
  ]
};
