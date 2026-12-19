/* Missão · Física 05 · Estática, hidrostática e gravitação
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fis-05'] = {
  id: 'fis-05',
  materia: 'fis',
  titulo: 'Estática, hidrostática e gravitação',
  gancho: 'O que segura as coisas no lugar, e o que acontece quando elas ficam submersas.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto em que o ENEM mais cobra proporção em vez de conta bruta',
    porque: 'A pergunta costuma ser quantas vezes uma grandeza cresce quando outra muda, e não quanto vale cada uma. O cenário é obra, depósito, mergulho, laboratório ou espaço. Hidrostática é a parte mais numérica e mais frequente; gravitação aparece quase sempre em nível conceitual.',
    estudar: [
      'Pressão como força dividida por área',
      'Pressão que cresce com a profundidade, e só com ela',
      'Densidade e volume deslocado: quem flutua',
      'Equilíbrio e máquinas simples',
      'Gravitação: o que depende da massa'
    ],
    formulas: [
      ['p = F / A · p = ρ · g · h', 'pressão e coluna de fluido'],
      ['E = ρ<sub>fluido</sub> · g · V<sub>deslocado</sub>', 'empuxo'],
      ['M = F · d', 'torque, com d perpendicular']
    ],
    napratica: 'Alicate, chave de roda, polia e carrinho de mão resolvem o mesmo problema: multiplicam a força da sua mão, e todos cobram o mesmo preço, que é aumentar a distância percorrida.'
  },

  teoria: [
    {
      titulo: 'Peso, equilíbrio, torque e máquinas simples',
      html: '<p><b>Massa</b> não muda de lugar para lugar; <b>peso</b> (P = m · g) muda. Uma pessoa de 70 kg pesa cerca de 700 N na Terra e 115 N na Lua.</p>' +
        '<p><b>Equilíbrio de um ponto:</b> soma das forças igual a zero. Uma luminária de 40 N pendurada em dois fios verticais iguais: 20 N em cada.</p>' +
        '<p><b>Torque:</b> M = F · d, com d perpendicular à linha da força. Corpo rígido em equilíbrio: soma das forças e soma dos torques iguais a zero. Na gangorra, 30 kg a 2 m equilibram 60 kg a 1 m.</p>' +
        '<table class="tab"><tr><th>Máquina</th><th>O que faz</th><th>Preço</th></tr>' +
        '<tr><td>Alavanca</td><td>multiplica a força pela razão dos braços</td><td>o lado que você empurra anda mais</td></tr>' +
        '<tr><td>Polia fixa</td><td>só muda a direção</td><td>nenhum ganho de força</td></tr>' +
        '<tr><td>Polia móvel</td><td>divide a força por dois</td><td>puxa-se o dobro de corda</td></tr>' +
        '<tr><td>Plano inclinado</td><td>reduz a força de subida</td><td>percurso mais longo</td></tr></table>',
      guarde: 'Nenhuma máquina simples cria energia. Quando a força cai pela metade, a distância dobra, e o trabalho fica igual.'
    },
    {
      titulo: 'Pressão, profundidade e densidade',
      html: '<p><b>p = F / A</b>, em pascal. Faca afiada corta porque concentra a força numa área pequena. Uma caixa de 600 N exerce 1 200 Pa sobre 0,5 m² e 400 Pa sobre 1,5 m².</p>' +
        '<div class="alerta"><b>Escala:</b> reproduzindo um objeto em escala, a massa acompanha o <b>cubo</b> da razão (volume) e a área, o <b>quadrado</b>. Por isso a pressão na base muda mesmo com a forma idêntica.</div>' +
        '<p><b>Pressão num líquido:</b> p = ρ · g · h, e somando a atmosfera, p<sub>total</sub> = p<sub>atm</sub> + ρ · g · h. Só a <b>profundidade vertical</b> conta: formato do recipiente e distância horizontal não mudam nada. A 20 m de água: 2,0 × 10⁵ Pa da coluna + 1,0 × 10⁵ da atmosfera = 3,0 × 10⁵ Pa, o triplo da superfície.</p>' +
        '<p><b>Densidade:</b> ρ = m / V. Uma peça de 54 g que faz o nível da proveta subir 6 mL tem 9 g/cm³.</p>',
      guarde: 'Pressão hidrostática depende só da profundidade, da densidade do fluido e da gravidade. Cota horizontal em figura de prova existe para ser descartada.'
    },
    {
      titulo: 'Empuxo e gravitação',
      html: '<p><b>Arquimedes:</b> o corpo mergulhado recebe uma força para cima igual ao peso do fluido que ele desloca: E = ρ<sub>fluido</sub> · g · V<sub>deslocado</sub>. A fórmula <b>não</b> tem a densidade nem o peso do corpo.</p>' +
        '<table class="tab"><tr><th>Corpo em relação ao fluido</th><th>O que acontece</th></tr>' +
        '<tr><td>menos denso</td><td>flutua, com parte para fora</td></tr>' +
        '<tr><td>mesma densidade</td><td>fica em equilíbrio em qualquer profundidade</td></tr>' +
        '<tr><td>mais denso</td><td>afunda</td></tr></table>' +
        '<p>Um bloco de 400 kg/m³ em água flutua com 40% submerso. Um navio de aço flutua porque o casco é oco e a densidade média fica menor que a da água.</p>' +
        '<p><b>Gravitação:</b> F = G · m₁ · m₂ / d². Dobrar a distância divide a força por quatro. A força depende só das <b>massas e da distância</b>: não depende de tamanho, densidade nem composição. Astronauta em órbita flutua porque está em queda permanente junto com a nave, e não porque a gravidade sumiu.</p>',
      guarde: 'A gravitação enxerga a massa e a distância. Trocar um corpo por outro de mesma massa, ainda que muito menor, não altera nenhuma órbita ao redor.'
    }
  ],

  dica: {
    itens: [
      ['Na pressão de fluido, só a altura conta', 'Antes de usar um número em ρ · g · h, confirme que ele mede profundidade vertical.'],
      ['Em escala, massa ao cubo e área ao quadrado', 'A pressão, razão entre as duas, muda pelo fator simples. Resolve questão de maquete em uma linha.'],
      ['O empuxo não sabe de que o corpo é feito', 'Depende do fluido e do volume submerso. A densidade do corpo decide se ele flutua, e não quanto empuxo recebe.'],
      ['Polia fixa não ajuda, polia móvel divide por dois', 'Conte as polias móveis antes de qualquer conta.']
    ],
    mnemonico: 'Na pressão, só a altura. No empuxo, só o fluido. Na gravidade, só a massa.',
    mnemonicoNota: 'Três frases que eliminam os distratores mais comuns do assunto.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>A laje de um depósito de bebidas tem 50 m² de área útil de armazenamento e foi projetada para suportar pressões de até 10⁴ Pa. O gerente do estabelecimento pretende armazenar um produto cuja densidade é 1 250 kg/m³. Considere a aceleração da gravidade igual a 10 m/s².</p><p>A altura máxima, em metro, de empilhamento do produto que essa laje é capaz de suportar é</p>',
        alternativas: { A: '0,16 m', B: '0,50 m', C: '0,80 m', D: '1,60 m', E: '8,00 m' },
        correta: 'C'
      },
      passos: [
        'A pilha uniforme se comporta como uma coluna de material: <b>p = ρ · g · h</b>.',
        'A área não entra: espalhar o produto por mais chão aumenta o peso na mesma proporção da área. Os 50 m² são dado supérfluo.',
        'No limite: 10⁴ = 1 250 × 10 × h = 12 500 · h.',
        'h = 10⁴ ÷ 12 500 = <b>0,80 m</b>.'
      ],
      atalho: 'Cada metro empilhado gera 12 500 Pa. Como o limite é 10 000 Pa, a altura tem de ser menor que 1 m (D e E saem). Nem todo número do enunciado precisa ser usado.'
    },
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>A Torre Eiffel, com seus 324 metros de altura, feita com treliças de ferro, pesava 7 300 toneladas quando terminou de ser construída em 1889. Um arquiteto resolve construir um protótipo dessa torre em escala 1:100, usando os mesmos materiais (cada dimensão linear em escala de 1:100 do monumento real).</p><p>Considere que a torre real tenha uma massa M<sub>torre</sub> e exerça na fundação sobre a qual foi erguida uma pressão P<sub>torre</sub>. O modelo construído pelo arquiteto terá uma massa M<sub>modelo</sub> e exercerá uma pressão P<sub>modelo</sub>.</p><p>Como a pressão exercida pela torre se compara com a pressão exercida pelo protótipo? Ou seja, qual é a razão entre as pressões (P<sub>torre</sub>)/(P<sub>modelo</sub>)?</p>',
        alternativas: { A: '10⁰', B: '10¹', C: '10²', D: '10⁴', E: '10⁶' },
        correta: 'C'
      },
      passos: [
        'A torre apoia o próprio peso na fundação: p = m · g / A.',
        'Mesmo material, todas as dimensões divididas por 100: o volume e a massa ficam divididos por 100³ = <b>10⁶</b>.',
        'A área da base depende de duas dimensões: dividida por 100² = <b>10⁴</b>.',
        'P<sub>torre</sub>/P<sub>modelo</sub> = 10⁶ ÷ 10⁴ = <b>10²</b>.'
      ],
      atalho: 'Massa ao cubo, área ao quadrado: a pressão muda pela primeira potência da escala, ou seja, 100. Os 324 m e as 7 300 toneladas só ambientam a questão. A alternativa A é de quem acha que massa e área mudam juntas.'
    }
  ],

  pegadinhas: [
    ['Usar uma cota horizontal como profundidade', 'Figuras de mergulho trazem duas cotas desenhadas do mesmo jeito. Só a vertical entra em ρ · g · h.'],
    ['Supor que massa e área crescem na mesma proporção', 'Em maquete ou protótipo, a massa vai ao cubo e a área ao quadrado: a pressão muda.'],
    ['Fazer o empuxo depender do peso do objeto', 'Uma esfera de chumbo e uma de isopor, de mesmo volume e submersas, recebem o mesmo empuxo. O que difere é o peso delas.'],
    ['Achar que um corpo mais compacto atrai mais', 'Comprimir a massa não aumenta a força sobre corpos distantes. A lei enxerga massa e distância.']
  ],
  checagem: [
    'O número que usei em ρ · g · h é profundidade vertical?',
    'Tem dado sobrando no enunciado? Ele precisa mesmo entrar?',
    'Em escala: massa ao cubo, área ao quadrado?',
    'Quantas polias móveis há no sistema?'
  ],

  praticar: [
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Um Buraco Negro é um corpo celeste que possui uma grande quantidade de matéria concentrada em uma pequena região do espaço, de modo que sua força gravitacional é tão grande que qualquer partícula fica aprisionada em sua superfície, inclusive a luz. O raio dessa região caracteriza uma superfície-limite, chamada de horizonte de eventos, da qual nada consegue escapar. Considere que o Sol foi instantaneamente substituído por um Buraco Negro com a mesma massa solar, de modo que o seu horizonte de eventos seja de aproximadamente 3,0 km.</p><p>Após a substituição descrita, o que aconteceria aos planetas do Sistema Solar?</p>',
      alternativas: {
        A: 'Eles se moveriam em órbitas espirais, aproximando-se sucessivamente do Buraco Negro.',
        B: 'Eles oscilariam aleatoriamente em torno de suas órbitas elípticas originais.',
        C: 'Eles se moveriam em direção ao centro do Buraco Negro.',
        D: 'Eles passariam a precessionar mais rapidamente.',
        E: 'Eles manteriam suas órbitas inalteradas.'
      },
      correta: 'E',
      comentario: 'A força depende da massa e da distância. A massa é a mesma do Sol e os planetas continuam à mesma distância: a força sobre cada um não muda. O horizonte de 3 km não alcança nenhum planeta.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Uma academia decide trocar gradualmente seus aparelhos de musculação. Agora, os frequentadores que utilizam os aparelhos do tipo 1 podem também utilizar os aparelhos do tipo 2 para elevar cargas correspondentes às massas M₁ e M₂, com velocidade constante. No aparelho do tipo 1, a carga M₁ é erguida por uma corda que passa por uma polia fixa; no aparelho do tipo 2, a carga M₂ é presa a uma polia móvel. A fim de que o exercício seja realizado com a mesma força F, os usuários devem ser orientados a respeito da relação entre as cargas nos dois tipos de aparelhos, já que as polias fixas apenas mudam a direção das forças, enquanto a polia móvel divide as forças. Em ambos os aparelhos, considere as cordas inextensíveis, as massas das polias e das cordas desprezíveis e que não há dissipação de energia.</p><p>Para essa academia, qual deve ser a razão M₂/M₁ informada aos usuários?</p>',
      alternativas: { A: '1/4', B: '1/2', C: '1', D: '2', E: '4' },
      correta: 'D',
      comentario: 'Na polia fixa, F = M₁ · g. Na polia móvel, F = M₂ · g / 2. Igualando, M₂ = 2 · M₁: a carga do aparelho 2 pode ser o dobro para o mesmo esforço.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p>Um mergulhador fica preso ao explorar uma caverna no oceano. Dentro da caverna formou-se um bolsão de ar, onde o mergulhador se abrigou, localizado a <b>50 m de profundidade</b> em relação à superfície do mar e a <b>30 m de distância horizontal</b> da entrada da caverna. A pressão atmosférica na superfície é 1,0 × 10⁵ Pa.</p><p>Durante o resgate, para evitar danos a seu organismo, foi necessário que o mergulhador passasse por um processo de descompressão antes de retornar à superfície para que seu corpo ficasse novamente sob pressão atmosférica. O gráfico relaciona o tempo de descompressão recomendado em função da variação de pressão a que o mergulhador é submetido.</p><p>Considere que a aceleração da gravidade seja igual a 10 m s⁻² e que a densidade da água seja de ρ = 1 000 kg m⁻³.</p><p>Em minutos, qual é o tempo de descompressão a que o mergulhador deverá ser submetido?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Tempo de descompressão × variação de pressão',
        xLabel: 'Variação de pressão (kPa)',
        yLabel: 'Tempo de descompressão (min)',
        x: [100, 200, 300, 400, 500, 600, 700],
        y: [5, 10, 20, 40, 60, 80, 100]
      },
      alternativas: { A: '100', B: '80', C: '60', D: '40', E: '20' },
      correta: 'C',
      comentario: 'A profundidade é a cota vertical, 50 m; os 30 m horizontais não influenciam na pressão hidrostática. A coluna de água acima do bolsão vale Δp = ρ · g · h = 1 000 × 10 × 50 = 5,0 × 10⁵ Pa = 500 kPa. Ao retornar à superfície, essa é exatamente a variação de pressão, que no gráfico corresponde a 60 minutos. A alternativa B soma indevidamente a pressão atmosférica (600 kPa → 80 min), e E usa a distância horizontal de 30 m (300 kPa → 20 min).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um bloco maciço de madeira em formato de paralelepípedo, com densidade de 0,75 g/cm³ e altura total de 20 cm, é colocado para flutuar em repouso sobre a superfície de um tanque com água pura (densidade igual a 1,0 g/cm³). Em seguida, esse mesmo bloco é transferido para outro tanque contendo salmoura concentrada de densidade igual a 1,25 g/cm³.</p><p>Considerando que o bloco flutua sempre na vertical sem tombar, qual é a altura da porção submersa do bloco na água pura e na salmoura, respectivamente?</p>',
      alternativas: {
        A: '15 cm e 12 cm.',
        B: '15 cm e 18 cm.',
        C: '5 cm e 8 cm.',
        D: '12 cm e 15 cm.',
        E: '15 cm e 15 cm.'
      },
      correta: 'A',
      comentario: 'No equilíbrio de flutuação, o peso iguala o empuxo: ρ_bloco · A · h_total · g = ρ_fluido · A · h_sub · g ⇒ h_sub = h_total · (ρ_bloco / ρ_fluido). Na água pura: 20 × (0,75 / 1,0) = 15 cm. Na salmoura: 20 × (0,75 / 1,25) = 12 cm. Em fluido mais denso, o bloco precisa deslocar menos volume para equilibrar o próprio peso (B inverte isso, e C calcula a parte emersa).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em um canteiro de obras, um pequeno guindaste possui uma lança horizontal de massa desprezível apoiada em um pivô central. De um lado do pivô, a 2,0 m de distância, há um contrapeso fixo de massa 1 500 kg. Do outro lado, um carrinho móvel sustenta uma carga de 600 kg.</p><p>Considerando g = 10 m/s², qual é a distância máxima, a partir do pivô, que o carrinho pode levar essa carga mantendo o sistema em equilíbrio rotacional, e qual é a intensidade da força vertical exercida pelo pivô para sustentar o conjunto?</p>',
      alternativas: {
        A: '5,0 m e 9,0 kN.',
        B: '5,0 m e 21 kN.',
        C: '0,8 m e 21 kN.',
        D: '2,5 m e 15 kN.',
        E: '5,0 m e 15 kN.'
      },
      correta: 'B',
      comentario: 'Para equilíbrio de rotação, a soma dos torques é nula: m₁ · g · d₁ = m₂ · g · d₂ ⇒ 1 500 × 2,0 = 600 · d₂ ⇒ d₂ = 3 000 ÷ 600 = 5,0 m. Para equilíbrio de translação vertical, o pivô sustenta a soma dos dois pesos: N = (1 500 + 600) × 10 = 21 000 N = 21 kN. A alternativa A subtrai os pesos em vez de somá-los, e E desconsidera o peso da carga.'
    }
  ]
};
