/* Missão · Matemática 04 · Geometria plana e espacial
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-04'] = {
  id: 'mat-04',
  materia: 'mat',
  titulo: 'Geometria plana e espacial',
  gancho: 'Medir e comparar forma, área e volume quando o enunciado dá alguns valores e esconde o resto.',
  minutos: 40,

  abertura: {
    incidencia: '≈ 24,4% das questões de Matemática: o maior bloco da prova',
    porque: 'Somando plana, espacial e analítica, é o maior bloco, e a parte espacial vem crescendo. A prova prefere contexto de construção, embalagem, terreno e jardim, e adora <b>otimização</b>: a maior área com o mesmo perímetro, o maior volume com a mesma folha. Muitas questões trazem figura, e a figura nem sempre está em escala.',
    estudar: [
      'Área de figuras planas, compondo e decompondo',
      'Volume de prisma e cilindro',
      'Perímetro fixo e área máxima, o padrão de otimização mais cobrado',
      'Faces, arestas e vértices em poliedros (relação de Euler)',
      'Distância entre pontos no plano cartesiano'
    ],
    formulas: [
      ['A = πr² · C = 2πr', 'círculo e circunferência'],
      ['V = A<sub>base</sub> · h', 'prisma e cilindro'],
      ['V + F = A + 2', 'relação de Euler']
    ],
    napratica: 'A maior parte dos erros deste bloco vem de calcular certo a grandeza errada, porque a pergunta só aparece na última linha de um enunciado longo.'
  },

  teoria: [
    {
      titulo: 'Área plana, composição e perímetro fixo',
      html: '<p>Quase nenhuma questão entrega uma figura de fórmula direta. Ela entrega uma figura <b>composta</b>, para cortar em partes conhecidas, ou com um pedaço <b>vazado</b>, para subtrair.</p>' +
        '<table class="tab"><tr><th>Se o enunciado fala em</th><th>Ele pede</th></tr>' +
        '<tr><td>cercar, contornar, rodapé, moldura</td><td>perímetro</td></tr>' +
        '<tr><td>pintar, revestir, azulejar, gramar</td><td>área</td></tr>' +
        '<tr><td>encher, caber, capacidade, despejar</td><td>volume</td></tr></table>' +
        '<div class="exemplo"><b>Exemplo.</b> Uma piscina quadrada de 400 m² ganha uma calçada de 5 m em todo o contorno. Lado da piscina: √400 = 20 m. Quadrado externo: 20 + 5 + 5 = 30 m, área 900 m². Calçada: 900 − 400 = 500 m². Somar quatro retângulos também funciona, mas é onde os cantos são esquecidos.</div>' +
        '<p><b>Perímetro fixo, área máxima.</b> Entre polígonos regulares de mesmo perímetro, <b>mais lados = mais área</b>: o triângulo é o pior, o hexágono vence o quadrado, e o círculo vence todos. Entre retângulos de mesmo perímetro, o de maior área é o quadrado.</p>',
      guarde: 'Com perímetro fixo, se a questão oferece triângulo, quadrado e hexágono regulares, o hexágono ganha antes de qualquer conta.'
    },
    {
      titulo: 'Volume, capacidade e a mesma folha',
      html: '<table class="tab"><tr><th>Sólido</th><th>Base</th><th>Volume</th></tr>' +
        '<tr><td>prisma reto</td><td>polígono</td><td>A<sub>base</sub> · h</td></tr>' +
        '<tr><td>cilindro</td><td>círculo de raio r</td><td>πr²h</td></tr>' +
        '<tr><td>pirâmide</td><td>polígono</td><td>A<sub>base</sub> · h / 3</td></tr>' +
        '<tr><td>cone</td><td>círculo de raio r</td><td>πr²h / 3</td></tr></table>' +
        '<div class="alerta"><b>Conversões que derrubam:</b> 1 L = 1 000 mL = 1 000 cm³ e 1 m³ = 1 000 L.</div>' +
        '<p><b>Mesma folha, volumes diferentes.</b> Uma folha retangular vira cilindro de duas maneiras. A área lateral é a mesma, mas o volume não.</p>' +
        '<table class="tab"><tr><th>Folha 6 × 12 cm</th><th>Raio</th><th>Altura</th><th>Volume</th></tr>' +
        '<tr><td>enrolada pelo lado de 6</td><td>3/π</td><td>12</td><td>108/π</td></tr>' +
        '<tr><td>enrolada pelo lado de 12</td><td>6/π</td><td>6</td><td><b>216/π</b></td></tr></table>' +
        '<p>O raio entra ao quadrado no volume e a altura entra uma vez só. Dobrar o raio quadruplica o volume; dobrar a altura só dobra.</p>',
      guarde: 'Com a mesma folha, o cilindro mais largo e mais baixo tem mais volume.'
    },
    {
      titulo: 'Poliedros, colagens e o plano cartesiano',
      html: '<p>Todo poliedro convexo obedece a <b>V + F = A + 2</b> (vértices, faces, arestas).</p>' +
        '<table class="tab"><tr><th>Poliedro</th><th>V</th><th>F</th><th>A</th></tr>' +
        '<tr><td>cubo</td><td>8</td><td>6</td><td>12</td></tr>' +
        '<tr><td>prisma hexagonal</td><td>12</td><td>8</td><td>18</td></tr>' +
        '<tr><td>pirâmide de base quadrada</td><td>5</td><td>5</td><td>8</td></tr></table>' +
        '<p><b>Justaposição.</b> Quando dois sólidos são colados por uma face, essa face <b>desaparece</b> da superfície. Um cubo (6 faces) colado a uma pirâmide de base quadrada (5 faces) não tem 11 faces: tem 9 (5 quadrados e 4 triângulos).</p>' +
        '<p><b>Distância entre pontos:</b> d = √[(x₂ − x₁)² + (y₂ − y₁)²]. É Pitágoras disfarçado. Entre A(1, 2) e B(4, 6): diferenças 3 e 4, distância √25 = 5. A prova gosta de 3-4-5 e 6-8-10 porque dispensam calculadora.</p>',
      guarde: 'Ao juntar dois sólidos, conte as faces depois da colagem, nunca antes.'
    }
  ],

  dica: {
    itens: [
      ['Nomeie o que a pergunta quer', 'Cercar é perímetro, pintar é área, encher é volume. Escreva a palavra antes de abrir qualquer fórmula.'],
      ['Mais lados, mais área', 'Com perímetro fixo, entre triângulo, quadrado e hexágono regulares, o hexágono sempre vence. Duas alternativas saem sem conta.'],
      ['O raio manda mais que a altura', 'Em cilindro, o raio entra ao quadrado. Entre duas formas de montar o mesmo material, a mais larga tem mais volume.'],
      ['Redesenhe com os números por cima', 'Refaça a figura anotando os valores. É no redesenho que aparece a parte para subtrair, ou o triângulo retângulo escondido.']
    ],
    mnemonico: 'A figura da prova não está em escala.',
    mnemonicoNota: 'Nunca meça no desenho nem compare comprimentos a olho. Use só os valores escritos.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>Um jardineiro dispõe de k metros lineares de cerca baixa para fazer um jardim ornamental. O jardim, delimitado por essa cerca, deve ter a forma de um triângulo equilátero, um quadrado ou um hexágono regular. A escolha será pela forma que resulte na maior área.</p><p>O jardineiro escolherá a forma de</p>',
        alternativas: {
          A: 'hexágono regular, pois a área do jardim, em metro quadrado, será k²√3/24.',
          B: 'hexágono regular, pois a área do jardim, em metro quadrado, será 3k²√3/2.',
          C: 'quadrado, pois a área do jardim, em metro quadrado, será k²/16.',
          D: 'triângulo equilátero, pois a área do jardim, em metro quadrado, será k²√3/36.',
          E: 'triângulo equilátero, pois a área do jardim, em metro quadrado, será k²√3/4.'
        },
        correta: 'A'
      },
      passos: [
        'Decida a forma antes: com perímetro fixo, mais lados dá mais área. O <b>hexágono</b> vence, e C, D e E saem.',
        'O perímetro é k e o hexágono tem 6 lados iguais: cada lado mede <b>L = k/6</b>.',
        'O hexágono regular é formado por 6 triângulos equiláteros de lado L: área = 6 · L²√3/4 = <b>3L²√3/2</b>.',
        'Substitua L = k/6: 3 · (k²/36) · √3/2 = <b>k²√3/24</b>.'
      ],
      atalho: 'Teste a ordem de grandeza: com k = 12, o lado é 2 e a área dá ≈ 10,4 m². A alternativa B daria ≈ 374 m², impossível com 12 m de cerca. A B é a fórmula sem trocar L por k/6.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>Uma empresa comercializa um produto em embalagens em formato de cilindro circular reto, com raio de 3 cm e altura de 15 cm. Ela planeja vender o mesmo produto em embalagens em formato de cubo, com capacidade igual a 80% da capacidade da embalagem cilíndrica atual.</p><p>Use 3 como valor aproximado para π.</p><p>A medida da aresta da nova embalagem, em centímetro, deve ser</p>',
        alternativas: { A: '6', B: '18', C: '6√6', D: '6∛6', E: '3∛12' },
        correta: 'E'
      },
      passos: [
        'Volume do cilindro: πr²h = 3 · 9 · 15 = <b>405 cm³</b>.',
        'O cubo terá 80%: 0,80 × 405 = <b>324 cm³</b>.',
        'Se a aresta é a, então a³ = 324, logo a = ∛324.',
        'Procure um cubo perfeito dentro de 324: 324 = 27 × 12, e 27 = 3³. Sobra <b>3∛12</b>.'
      ],
      atalho: '∛324 fica entre ∛216 = 6 e ∛343 = 7. A alternativa A (exatamente 6) daria 216 cm³; a B (18) daria 5 832 cm³. Só a E cai na faixa certa: 3∛12 ≈ 6,87.'
    }
  ],

  pegadinhas: [
    ['Responder área quando a pergunta é perímetro', 'Calcular certo a grandeza errada. Leia a pergunta antes do texto, se precisar, e nomeie a grandeza antes de abrir a fórmula.'],
    ['Medir na figura', 'Achar que um lado é maior porque parece, ou que um ângulo é reto porque parece reto. Figura fora de escala é recurso para separar quem calcula de quem estima a olho.'],
    ['Esquecer de descontar', 'Calcular o volume de um sólido com cavidade, ou a área com recorte, sem subtrair o que não conta. Na calçada da piscina, o erro espelhado é esquecer os cantos.'],
    ['Contar faces antes da colagem', 'Somar as faces de dois sólidos colados sem tirar a face de contato. Vale também para arestas e vértices, que se fundem na junção.']
  ],
  checagem: [
    'A pergunta é sobre cercar, pintar ou encher?',
    'Usei só os valores escritos, sem medir no desenho?',
    'Tem parte oca ou recorte para subtrair?',
    'O resultado é plausível para o tamanho descrito?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>No entorno de uma lagoa circular, cujo raio mede 1 km, há uma ciclovia. Devido aos roubos de bicicleta, a prefeitura vai alocar policiais em posições estratégicas para patrulhar a ciclovia, deixando-a totalmente protegida. Um ponto da ciclovia é considerado protegido se houver pelo menos um policial a, no máximo, 200 m de distância daquele ponto, posicionado sobre a ciclovia (ou seja, cada policial protege 200 m para cada lado dele). Desconsidere a largura da pista e use 3 como aproximação para π.</p><p>A quantidade mínima de policiais necessária para tornar a ciclovia protegida é</p>',
      alternativas: { A: '4.', B: '8.', C: '15.', D: '30.', E: '60.' },
      correta: 'C',
      comentario: 'Comprimento da ciclovia: 2πr = 2 · 3 · 1 000 = 6 000 m. Cada policial cobre 200 m para cada lado, ou 400 m. 6 000 ÷ 400 = 15 policiais. Quem usa só 200 m por policial encontra 30.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Um fazendeiro vai construir um galinheiro retangular, com lados de L metros e C metros. Nos dois lados de comprimento L será usada uma tela cujo metro linear custa R$ 20,00; nos outros dois lados, uma que custa R$ 15,00. Ele quer gastar, no máximo, R$ 6 000,00 em tela e deseja que o galinheiro tenha a maior área possível.</p><p>Qual será a medida, em metro, do maior lado do galinheiro?</p>',
      alternativas: { A: '85', B: '100', C: '175', D: '200', E: '350' },
      correta: 'B',
      comentario: 'Custo: 2 · 20L + 2 · 15C = 6 000, ou 4L + 3C = 600. Com soma fixa, o produto (a área) é máximo quando as parcelas são iguais: 4L = 3C = 300. Logo L = 75 e C = 100. O maior lado mede 100 m.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Uma fábrica usou uma impressora 3D para produzir o protótipo de uma peça. O protótipo é um poliedro convexo obtido pela justaposição de dois sólidos: um prisma hexagonal regular reto e um tronco de pirâmide hexagonal reta. A base maior do tronco coincide com uma das bases do prisma. Na pintura, faces congruentes entre si devem ter a mesma cor, e faces não congruentes, cores distintas.</p><p>Qual é a quantidade de cores utilizadas para pintar o protótipo?</p>',
      alternativas: { A: '9', B: '8', C: '6', D: '4', E: '3' },
      correta: 'D',
      comentario: 'A face de contato some. Sobram: o hexágono livre do prisma, os 6 retângulos laterais, os 6 trapézios do tronco e o hexágono menor do topo. São 4 grupos de faces congruentes, logo 4 cores.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Uma indústria vai lançar dois tipos de embalagem de suco. Ela usa folhas de alumínio retangulares de 10 cm por 20 cm, e cada folha forma a superfície lateral de uma embalagem em formato de cilindro circular reto, que depois recebe fundo e tampa circulares.</p><table class="q-tab"><tr><th></th><th>Circunferência da base</th><th>Altura</th></tr><tr><td>Embalagem 1</td><td>10 cm</td><td>20 cm</td></tr><tr><td>Embalagem 2</td><td>20 cm</td><td>10 cm</td></tr></table><p>Dentre essas duas embalagens, a de maior capacidade apresentará volume, em centímetro cúbico, igual a</p>',
      alternativas: { A: '4 000π', B: '2 000π', C: '4 000/π', D: '1 000/π', E: '500/π' },
      correta: 'D',
      comentario: 'Embalagem 1: r = 10/(2π) = 5/π e V = π · (25/π²) · 20 = 500/π. Embalagem 2: r = 20/(2π) = 10/π e V = π · (100/π²) · 10 = 1 000/π. A mais larga ganha, porque o raio entra ao quadrado.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em um evento, um suco será servido a partir de uma jarra com formato interno de cilindro circular reto, de raio 4 cm e altura 18 cm, inicialmente cheia até a borda. O suco será despejado em taças cujo interior tem formato de cone circular reto (com o vértice voltado para baixo), de raio da abertura 4 cm e altura 12 cm. Por padrão do serviço, cada taça é preenchida apenas até a <b>metade de sua altura</b>, medida a partir do vértice inferior.</p><p>A quantidade máxima de taças que podem ser servidas dessa forma com uma única jarra cheia é</p>',
      alternativas: { A: '4.', B: '9.', C: '12.', D: '18.', E: '36.' },
      correta: 'E',
      comentario: 'Volume da jarra: V = π · 4² · 18 = 288π cm³. Na taça cheia até metade da altura (h′ = 6 cm), por semelhança de cones o raio da superfície do líquido cai pela metade (r′ = 2 cm), logo o volume servido em cada taça é V′ = (1/3)π · 2² · 6 = 8π cm³ (exatamente (1/2)³ = 1/8 dos 64π cm³ da taça inteira). Assim, 288π ÷ 8π = 36 taças. A alternativa B supõe que metade da altura equivale a metade do volume; a C esquece o fator 1/3 do cone; a D usa razão de área (1/4) em vez de volume (1/8).'
    }
  ]
};
