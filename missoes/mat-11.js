/* Missão · Matemática 11 · Projeções ortogonais e geometria analítica básica
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-11'] = {
  id: 'mat-11',
  materia: 'mat',
  titulo: 'Projeções ortogonais e geometria analítica básica',
  gancho: 'Projetar é enxergar a sombra exata vista de cima; geometria analítica é traduzir essa geometria em coordenadas e equações.',
  minutos: 40,

  abertura: {
    incidencia: '2,1% da prova de Matemática (Nota 4/10 · Alavancador 780+): quase sempre aparece 1 questão de projeção ortogonal e 1 de circunferência ou distância/reta',
    porque: 'No ENEM, projeção ortogonal testa visão espacial pura — imaginar o rastro de um objeto visto diretamente de cima (ou de frente) sobre um plano. Já a geometria analítica aparece sem algebrismo pesado: o foco é calcular distâncias em mapas cartesianos, achar a equação de trajetórias retilíneas e delimitar áreas de cobertura de antenas e radares usando a equação da circunferência.',
    estudar: [
      'Projeção ortogonal no plano do chão (z = 0): todo movimento vertical vira um único ponto',
      'Distância entre dois pontos (Pitágoras em coordenadas) e ponto médio de um segmento',
      'Equação da reta: coeficiente angular m = Δy/Δx, retas paralelas e perpendiculares',
      'Equação reduzida da circunferência (x − a)² + (y − b)² = R²: ler centro e raio sem errar os sinais',
      'Posição de um ponto em relação à circunferência: dentro (< R²), na borda (= R²) ou fora (> R²)'
    ],
    formulas: [
      ['d = √[(x₂ − x₁)² + (y₂ − y₁)²]', 'distância entre dois pontos (Teorema de Pitágoras)'],
      ['M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)', 'ponto médio: média aritmética das coordenadas'],
      ['m = (y₂ − y₁) / (x₂ − x₁)', 'coeficiente angular; paralelas: m₁ = m₂ · perpendiculares: m₁·m₂ = −1'],
      ['(x − a)² + (y − b)² = R²', 'circunferência de centro C(a, b) e raio R (atenção aos sinais invertidos!)'],
      ['Projeção em z = 0', '(x, y, z) ↦ (x, y, 0): basta “apagar” a altura z']
    ],
    napratica: 'Em questões de antena, radar ou Wi-Fi, o ENEM dá o centro e o raio de alcance e pede a equação da circunferência ou qual ponto fica fora da cobertura.'
  },

  teoria: [
    {
      titulo: 'Projeções ortogonais no espaço: a “sombra do meio-dia”',
      html: '<p>A <b>projeção ortogonal</b> de um ponto P sobre um plano α é o pé da perpendicular traçada de P até α. Imagine o Sol exatamente a pino sobre um chão horizontal (plano xy, onde z = 0): a projeção é a sombra exata que o percurso deixa no chão.</p>' +
        '<ul><li><b>Ponto (x, y, z)</b> projeta-se em <b>(x, y, 0)</b>: só interessam as coordenadas horizontais.</li>' +
        '<li><b>Segmento vertical</b> (mesmos x e y, só muda z) projeta-se em um <b>único ponto</b> — comprimento projetado igual a zero!</li>' +
        '<li><b>Segmento paralelo ao plano</b> projeta-se em um segmento de <b>mesmo comprimento</b>.</li>' +
        '<li><b>Segmento inclinado</b> projeta-se em um segmento de comprimento <b>menor</b> (d · cos θ).</li>' +
        '<li><b>Hélice/espiral na parede de um cilindro vertical</b> projeta-se sobre o <b>arco da circunferência</b> da base (meia volta vira semicircunferência; volta completa vira circunferência inteira).</li></ul>' +
        '<div class="exemplo"><b>Teste rápido de projeção.</b> Se um drone sobe 40 m na vertical, anda 50 m na horizontal e desce 40 m na vertical, ele voou 130 m no ar, mas a sombra dele no chão mede apenas 50 m.</div>',
      guarde: 'Na projeção sobre o plano horizontal, subidas e descidas verticais viram pontos. Acompanhe apenas para onde o objeto anda em x e y.'
    },
    {
      titulo: 'Distância, ponto médio e equação da reta',
      html: '<p>A fórmula da distância entre A(x₁, y₁) e B(x₂, y₂) é apenas o <b>Teorema de Pitágoras</b> aplicado aos catetos Δx = x₂ − x₁ e Δy = y₂ − y₁:</p>' +
        '<p class="q-eq">d(A, B) = √[(x₂ − x₁)² + (y₂ − y₁)²] &nbsp;&nbsp;e&nbsp;&nbsp; M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)</p>' +
        '<p>Uma reta não vertical tem <b>equação reduzida y = m·x + n</b>, em que <b>m</b> é o coeficiente angular (inclinação) e <b>n</b> é o coeficiente linear (onde a reta corta o eixo y). Se você tem um ponto (x₀, y₀) e a inclinação m, monte direto por:</p>' +
        '<p class="q-eq">y − y₀ = m · (x − x₀)</p>' +
        '<table class="tab"><tr><th>Posição entre duas retas</th><th>Relação entre m₁ e m₂</th><th>Uso típico no ENEM</th></tr>' +
        '<tr><td>Paralelas</td><td>m₁ = m₂</td><td>Ruas ou tubulações paralelas em plantas</td></tr>' +
        '<tr><td>Perpendiculares</td><td>m₁ · m₂ = −1 (ou m₂ = −1/m₁)</td><td>Menor distância (acesso perpendicular) de um ponto até uma rodovia</td></tr></table>',
      guarde: 'Para achar a reta perpendicular, inverta a fração de m e troque o sinal: se m₁ = 2, então m₂ = −1/2.'
    },
    {
      titulo: 'Equação reduzida da circunferência e alcance de antenas',
      html: '<p>Uma circunferência de centro <b>C(a, b)</b> e raio <b>R</b> reúne todos os pontos P(x, y) cuja distância até C é igual a R. Elevando a fórmula da distância ao quadrado, nasce a <b>equação reduzida</b>:</p>' +
        '<p class="q-eq">(x − a)² + (y − b)² = R²</p>' +
        '<table class="tab"><tr><th>Relação com R²</th><th>Posição do ponto P(x, y)</th><th>Interpretação (antena / radar)</th></tr>' +
        '<tr><td>(x − a)² + (y − b)² &lt; R²</td><td>Interior à circunferência</td><td>Recebe sinal normalmente</td></tr>' +
        '<tr><td>(x − a)² + (y − b)² = R²</td><td>Sobre a circunferência</td><td>No limite exato da cobertura</td></tr>' +
        '<tr><td>(x − a)² + (y − b)² &gt; R²</td><td>Exterior à circunferência</td><td>Fora da área de alcance</td></tr></table>' +
        '<div class="exemplo"><b>Cuidado com os sinais!</b> Na equação (x + 1)² + (y − 3)² = 100, reescreva (x + 1) como (x − (−1)): o centro é <b>C(−1, 3)</b> e o raio é <b>R = √100 = 10</b> (e não 100!).</div>',
      guarde: 'Sinal dentro dos parênteses é sempre o OPOSTO da coordenada do centro; e o número à direita da igualdade já está elevado ao quadrado (R²).'
    }
  ],

  dica: {
    itens: [
      ['Coordenadas resolvem projeção', 'Sempre que puder, atribua coordenadas (x, y, z) aos vértices do trajeto e zere o z. A projeção no chão aparece sem precisar “forçar” a imaginação.'],
      ['Ternos pitagóricos aceleram', 'Em distância entre pontos no ENEM, Δx e Δy quase sempre formam triângulos 3-4-5, 6-8-10 ou 5-12-13. Reconhecer na hora poupa raiz quadrada.'],
      ['Teste de pontos sem tirar raiz', 'Para saber se um ponto está dentro do alcance de um radar, calcule (x − a)² + (y − b)² e compare direto com R². Não precisa tirar raiz quadrada.'],
      ['Menor distância = perpendicular', 'Sempre que o enunciado pedir o caminho mais curto de uma fazenda/casa até uma estrada reta, use m₂ = −1/m₁ e ache a interseção das retas.']
    ],
    mnemonico: 'Troca o sinal pra ler o centro; tira a raiz pra ler o raio.',
    mnemonicoNota: 'Em (x − a)² + (y − b)² = R², a e b entram com sinal trocado e o lado direito é R², nunca R.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em uma demonstração tecnológica, um drone parte do ponto A(0, 0, 0), situado no solo plano horizontal (plano z = 0), e executa três trechos retilíneos consecutivos:</p><p>I. sobe verticalmente até o ponto B(0, 0, 40);<br>II. desloca-se em altitude constante até o ponto C(30, 40, 40);<br>III. desce verticalmente até pousar no ponto D(30, 40, 0).</p><p>Com todas as coordenadas em metros, qual é o comprimento total da projeção ortogonal da trajetória completa A → B → C → D sobre o plano do solo (z = 0)?</p>',
        alternativas: { A: '40 m.', B: '50 m.', C: '70 m.', D: '90 m.', E: '130 m.' },
        correta: 'B'
      },
      passos: [
        'Projete cada vértice no solo zerando a coordenada z: A\'(0, 0), B\'(0, 0), C\'(30, 40) e D\'(30, 40).',
        'Os trechos verticais A → B e C → D projetam-se em pontos isolados, portanto contribuem com 0 m para a projeção.',
        'Apenas o trecho B → C projeta-se num segmento, ligando (0, 0) a (30, 40).',
        'Calcule seu comprimento: d = √[(30 − 0)² + (40 − 0)²] = √(900 + 1 600) = √2 500 = <b>50 m</b>.'
      ],
      atalho: 'O triângulo de catetos 30 e 40 é o clássico 3-4-5 multiplicado por 10: hipotenusa = 50 m. Quem soma os trechos verticais cai no distrator 130 m (E).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma antena de transmissão foi instalada no ponto C(3, −2) de um sistema cartesiano que representa uma região plana, com coordenadas em quilômetros. Seu sinal alcança exatamente até 5 km de distância da torre em todas as direções.</p><p>A equação da circunferência que delimita a área de cobertura dessa antena e um ponto P localizado exatamente sobre essa fronteira são, respectivamente,</p>',
        alternativas: {
          A: '(x + 3)² + (y − 2)² = 25 e P(6, 2).',
          B: '(x − 3)² + (y + 2)² = 5 e P(6, 2).',
          C: '(x − 3)² + (y + 2)² = 25 e P(6, 2).',
          D: '(x − 3)² + (y + 2)² = 25 e P(7, 2).',
          E: '(x − 3)² + (y − 2)² = 25 e P(6, 2).'
        },
        correta: 'C'
      },
      passos: [
        'Identifique o centro C(a, b) = (3, −2) e o raio R = 5.',
        'Substitua na equação reduzida (x − a)² + (y − b)² = R²: (x − 3)² + (y − (−2))² = 5² ⇒ <b>(x − 3)² + (y + 2)² = 25</b>.',
        'Teste P(6, 2): (6 − 3)² + (2 + 2)² = 3² + 4² = 9 + 16 = 25 (exatamente na fronteira!).',
        'Confira que P(7, 2) dá 4² + 4² = 32 ≠ 25, descartando D.'
      ],
      atalho: 'A alternativa B esquece de elevar o raio ao quadrado (põe 5 em vez de 25); A e E erram o sinal das coordenadas do centro.'
    }
  ],

  pegadinhas: [
    ['Incluir trechos verticais na projeção sobre o solo', 'Se um objeto sobe ou desce na vertical, sua sombra no chão não anda nenhum centímetro. Projeção ortogonal em z = 0 ignora variações puras de z.'],
    ['Esquecer de elevar o raio ao quadrado na circunferência', 'A equação termina em R², não em R. Para raio 5, o lado direito é 25; se a equação mostra = 100, o raio é 10.'],
    ['Errar o sinal do centro C(a, b)', 'Como a fórmula tem sinais de menos — (x − a)² + (y − b)² — uma coordenada negativa vira soma: centro (−1, 3) produz (x + 1)² + (y − 3)².'],
    ['Inverter Δx com Δy no coeficiente angular', 'Inclinação é sempre variação vertical sobre horizontal: m = Δy / Δx. Trocar por Δx / Δy erra toda a equação da reta.']
  ],

  checagem: [
    'Na projeção ortogonal, verifiquei qual plano recebe a sombra (chão, parede frontal ou lateral)?',
    'Na equação da circunferência, inverti os sinais ao extrair o centro e tirei a raiz do lado direito para achar R?',
    'No coeficiente angular da reta, dividi (y₂ − y₁) por (x₂ − x₁) respeitando a mesma ordem dos pontos?',
    'Para retas perpendiculares, inverti a fração E troquei o sinal de m?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>No mapa cartesiano de um plano diretor, em que cada unidade equivale a 100 m, duas estações de metrô estão localizadas nos pontos A(2, 1) e B(10, 7). A prefeitura construirá um terminal de integração exatamente no ponto médio entre A e B.</p><p>As coordenadas do terminal de integração e a distância real, em linha reta, entre as duas estações de metrô são, respectivamente,</p>',
      alternativas: {
        A: 'M(6, 4) e 1 000 m.',
        B: 'M(6, 4) e 1 400 m.',
        C: 'M(4, 3) e 1 000 m.',
        D: 'M(8, 6) e 1 000 m.',
        E: 'M(6, 4) e 500 m.'
      },
      correta: 'A',
      comentario: 'Ponto médio: M = ((2 + 10)/2 , (1 + 7)/2) = (6, 4). Distância entre A e B no plano: d = √[(10 − 2)² + (7 − 1)²] = √(8² + 6²) = √(64 + 36) = √100 = 10 unidades. Como cada unidade vale 100 m, a distância real é 10 × 100 = 1 000 m. O distrator E (500 m) é a distância de uma estação até o terminal médio, e B (1 400 m) soma 8 + 6 em vez de aplicar Pitágoras.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um cilindro circular reto de raio R repousa com sua base circular apoiada sobre um plano horizontal α. Uma formiga parte de um ponto P na borda da base inferior, sobe em movimento helicoidal (em espiral) pela superfície lateral do cilindro dando exatamente meia volta até alcançar o ponto Q na borda da base superior, e em seguida caminha em linha reta por um diâmetro da base superior até o ponto S, situado exatamente na vertical acima do ponto P.</p><p>A projeção ortogonal de todo o percurso P → Q → S sobre o plano horizontal α é formada por</p>',
      alternativas: {
        A: 'uma circunferência completa de raio R.',
        B: 'um segmento de reta de comprimento 2R.',
        C: 'uma semicircunferência de raio R acompanhada do diâmetro que une suas extremidades.',
        D: 'dois segmentos de reta perpendiculares de comprimento R.',
        E: 'uma curva em espiral que se aproxima do centro da base.'
      },
      correta: 'C',
      comentario: 'Todo ponto sobre a superfície lateral do cilindro projeta-se sobre a circunferência da base inferior; como a formiga deu exatamente meia volta de P até Q, a projeção do trecho helicoidal é uma semicircunferência ligando P ao ponto diametralmente oposto Q\'. Em seguida, o diâmetro Q → S na tampa superior projeta-se exatamente no diâmetro Q\' → P da base inferior, fechando as extremidades da semicircunferência.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma planta cartesiana de uma zona portuária, uma tubulação retilínea principal passa pelos pontos P(1, 2) e Q(5, 10). A engenharia decidiu instalar uma tubulação secundária, rigorosamente paralela à principal, passando pelo ponto R(3, 1).</p><p>A equação reduzida da reta que representa essa tubulação secundária é</p>',
      alternativas: {
        A: 'y = 2x + 5.',
        B: 'y = 2x − 5.',
        C: 'y = 2x − 1.',
        D: 'y = −0,5x + 2,5.',
        E: 'y = 0,5x − 0,5.'
      },
      correta: 'B',
      comentario: 'O coeficiente angular da tubulação principal é m = (10 − 2) / (5 − 1) = 8 / 4 = 2. Como a segunda reta é paralela, possui o mesmo coeficiente angular m = 2. Passando por R(3, 1): y − 1 = 2(x − 3) ⇒ y − 1 = 2x − 6 ⇒ y = 2x − 5. Conferindo: para x = 3, y = 2(3) − 5 = 1.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um radar meteorológico posicionado no ponto C(−1, 3) de um mapa cartesiano (unidades em km) monitora tempestades na região circular definida pela inequação:</p><p class="q-eq">(x + 1)² + (y − 3)² ≤ 100</p><p>A tabela informa as coordenadas de cinco estações meteorológicas distribuídas na região.</p><table class="q-tab"><tr><th>Estação</th><th>Coordenadas (km)</th></tr><tr><td>I</td><td>(5, 10)</td></tr><tr><td>II</td><td>(−7, −5)</td></tr><tr><td>III</td><td>(6, −4)</td></tr><tr><td>IV</td><td>(8, 8)</td></tr><tr><td>V</td><td>(−1, 13)</td></tr></table><p>Qual dessas estações encontra-se <b>fora</b> da área de cobertura do radar?</p>',
      alternativas: { A: 'I.', B: 'II.', C: 'III.', D: 'IV.', E: 'V.' },
      correta: 'D',
      comentario: 'Substituindo cada ponto em (x + 1)² + (y − 3)² e comparando com 100: Estação I: 6² + 7² = 36 + 49 = 85 ≤ 100 (dentro); Estação II: (−6)² + (−8)² = 36 + 64 = 100 ≤ 100 (na fronteira, dentro); Estação III: 7² + (−7)² = 49 + 49 = 98 ≤ 100 (dentro); Estação IV: 9² + 5² = 81 + 25 = 106 > 100 (fora!); Estação V: 0² + 10² = 100 ≤ 100 (na fronteira, dentro).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em um mapa cartesiano com unidades em quilômetros, uma rodovia retilínea passa pelos pontos A(0, 2) e B(4, 10). Deseja-se construir uma estrada vicinal retilínea ligando uma fazenda localizada no ponto F(6, 4) até essa rodovia, de modo que o comprimento da estrada seja o <b>menor possível</b>.</p><p>As coordenadas do ponto P de encontro da estrada com a rodovia e o comprimento mínimo da estrada vicinal são, respectivamente,</p>',
      alternativas: {
        A: 'P(1, 4) e 5 km.',
        B: 'P(2, 6) e 4 km.',
        C: 'P(3, 8) e 5 km.',
        D: 'P(4, 10) e 2√10 km.',
        E: 'P(2, 6) e 2√5 km.'
      },
      correta: 'E',
      comentario: 'A rodovia AB tem coeficiente angular m₁ = (10 − 2)/(4 − 0) = 2 e corta o eixo y em (0, 2), logo sua equação é y = 2x + 2. O menor trajeto é perpendicular à rodovia, logo tem m₂ = −1/2. Passando por F(6, 4): y − 4 = −(1/2)(x − 6) ⇒ y = −0,5x + 7. Igualando as retas: 2x + 2 = −0,5x + 7 ⇒ 2,5x = 5 ⇒ x = 2 e y = 2(2) + 2 = 6, dando P(2, 6). A distância de F(6, 4) a P(2, 6) é d = √[(6 − 2)² + (4 − 6)²] = √(16 + 4) = √20 = 2√5 km.'
    }
  ]
};
