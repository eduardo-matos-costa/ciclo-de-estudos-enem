/* Missão · Química 09 · Ligações, geometria, polaridade e forças intermoleculares
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-09'] = {
  id: 'qui-09',
  materia: 'qui',
  titulo: 'Ligações, geometria, polaridade e forças intermoleculares',
  gancho: 'A forma da molécula decide se ela é polar; a polaridade decide com quem ela se mistura e a que temperatura ferve.',
  minutos: 40,

  abertura: {
    incidencia: '8,6% da prova de Química (Nota 7/10 · Base TRI): um dos temas mais rentáveis de toda a prova de Natureza e pré-requisito direto para Química Orgânica',
    porque: 'O ENEM ama explicar fenômenos do cotidiano pelas forças entre moléculas: por que sabão tira gordura, por que a água ferve a 100 °C sendo tão leve, por que o etanol mistura na água e na gasolina, ou por que certas vitaminas se acumulam na gordura corporal.',
    estudar: [
      'Ligações iônica, covalente e metálica: diagnóstico pelas propriedades macroscópicas',
      'Geometria molecular pela teoria VSEPR (pares ligantes e pares livres)',
      'Polaridade de ligações vs. polaridade resultante da molécula (simetria)',
      'Forças intermoleculares: London (dipolo induzido), dipolo-dipolo e ligação de hidrogênio',
      'Aplicações clássicas: ponto de ebulição, solubilidade e ação de sabões/tensoativos'
    ],
    formulas: [
      ['Eletronegatividade (FONClBrISCPH)', 'F > O > N > Cl > Br > I > S > C > P > H'],
      ['VSEPR (geometria)', 'pares de elétrons livres no átomo central entortam a molécula (H₂O angular, NH₃ piramidal)'],
      ['Polaridade da molécula', 'μR = 0 → apolar (simétrica) · μR ≠ 0 → polar (assimétrica)'],
      ['Ordem das forças (mesma massa)', 'Ligação de H (H–F, H–O, H–N) > Dipolo-dipolo > London (dipolo induzido)']
    ],
    napratica: 'Na prova, quase nunca pedem só o nome da geometria: usam geometria e polaridade para justificar ponto de ebulição, miscibilidade ou escolha de solvente.'
  },

  teoria: [
    {
      titulo: 'Ligações químicas: iônica, covalente e metálica na prática',
      html: '<p>Os átomos se ligam para atingir maior estabilidade energética (em geral completando a camada de valência). O ENEM cobra menos a estrutura de Lewis e muito mais <b>identificar o tipo de ligação pela tabela de propriedades</b>:</p>' +
        '<table class="tab"><tr><th>Propriedade</th><th>Iônica</th><th>Covalente (molecular)</th><th>Metálica</th></tr>' +
        '<tr><td>Quem se liga</td><td>Metal + Ametal (ou H)</td><td>Ametal + Ametal (ou H)</td><td>Metal + Metal (ligas)</td></tr>' +
        '<tr><td>Mecanismo</td><td>Transferência de e⁻ (cátion + ânion)</td><td>Compartilhamento de pares de e⁻</td><td>Cátions imersos em mar de e⁻ livres</td></tr>' +
        '<tr><td>Estado a 25 °C</td><td>Sólidos cristalinos</td><td>Gases, líquidos ou sólidos</td><td>Sólidos (exceto Hg, líquido)</td></tr>' +
        '<tr><td>PF e PE</td><td>Altos</td><td>Baixos a moderados*</td><td>Em geral altos</td></tr>' +
        '<tr><td>Conduz eletricidade</td><td><b>Não</b> sólido; <b>Sim</b> fundido ou aquoso</td><td><b>Não</b> (exceto ácidos ionizados em água)</td><td><b>Sim</b> no estado sólido e fundido</td></tr></table>' +
        '<div class="exemplo"><b>*Exceção famosa (sólidos covalentes de rede):</b> diamante (C), grafite (C) e quartzo (SiO₂) formam redes gigantes de ligações covalentes e por isso têm pontos de fusão altíssimos. O grafite ainda conduz corrente elétrica por ter elétrons livres entre suas camadas.</div>',
      guarde: 'Conduz sólido? Metálica. Não conduz sólido, mas conduz fundido ou em água? Iônica. Não conduz nem sólido nem fundido? Covalente molecular.'
    },
    {
      titulo: 'Geometria molecular (VSEPR) e polaridade',
      html: '<p>Pela teoria da <b>repulsão dos pares eletrônicos (VSEPR)</b>, nuvens eletrônicas ao redor do átomo central (ligações e pares de elétrons livres) ficam o mais distantes possível entre si. O truque de ouro é contar quantos <b>pares livres</b> sobram no átomo central:</p>' +
        '<table class="tab"><tr><th>Geometria</th><th>Nuvens / pares livres no central</th><th>Exemplos clássicos</th><th>Polaridade (ligantes iguais)</th></tr>' +
        '<tr><td><b>Linear</b></td><td>2 ligantes, 0 livre (ou diatômica)</td><td>CO₂, HCN, HCl, O₂</td><td>Apolar (CO₂, O₂) · Polar (HCl, HCN)</td></tr>' +
        '<tr><td><b>Angular</b></td><td>2 ligantes, 1 ou 2 livres</td><td>H₂O, H₂S, SO₂</td><td><b>Polar</b></td></tr>' +
        '<tr><td><b>Trigonal plana</b></td><td>3 ligantes, 0 livre</td><td>BF₃, SO₃, CH₂O</td><td>Apolar (BF₃, SO₃) · Polar (CH₂O)</td></tr>' +
        '<tr><td><b>Piramidal</b></td><td>3 ligantes, 1 livre</td><td>NH₃, PH₃, PCl₃</td><td><b>Polar</b></td></tr>' +
        '<tr><td><b>Tetraédrica</b></td><td>4 ligantes, 0 livre</td><td>CH₄, CCl₄, CHCl₃</td><td>Apolar (CH₄, CCl₄) · Polar (CHCl₃)</td></tr></table>' +
        '<p><b>Ligação polar ≠ molécula polar:</b> uma ligação covalente é polar quando há diferença de eletronegatividade entre os átomos (ex.: C=O ou C–Cl). Porém, se a molécula for perfeitamente simétrica (sem pares livres no centro e todos os ligantes iguais), os vetores dipolo se cancelam (μ<sub>R</sub> = 0) e a <b>molécula é apolar</b> — como ocorre em CO₂, BF₃ e CCl₄.</p>',
      guarde: 'Par de elétrons livre no átomo central entorta a molécula e quase sempre gera assimetria (molécula polar): H₂O é angular, NH₃ é piramidal.'
    },
    {
      titulo: 'Forças intermoleculares, ponto de ebulição, solubilidade e sabões',
      html: '<p>Ao ferver água, você <b>não rompe ligações covalentes O–H</b>; você vence as <b>forças intermoleculares</b> entre uma molécula e outra. Quanto mais intensa a força intermolecular, maior o ponto de ebulição (PE):</p>' +
        '<ul><li><b>Forças de London (dipolo induzido):</b> existem em <b>todas</b> as moléculas e são as únicas em moléculas apolares (CH₄, CO₂, I₂, hidrocarbonetos). Crescem com a massa molar e a superfície de contato (cadeia linear tem PE maior que cadeia ramificada isômera).</li>' +
        '<li><b>Dipolo-dipolo (dipolo permanente):</b> ocorrem entre moléculas polares que não têm H ligado a F, O ou N (ex.: HCl, H₂S, acetona, éteres).</li>' +
        '<li><b>Ligação de hidrogênio:</b> interação dipolo-dipolo especialmente intensa que exige <b>H ligado diretamente a F, O ou N</b> (ex.: H₂O, NH₃, HF, álcoois, ácidos carboxílicos). Explica o PE anomalamente alto da água (100 °C).</li></ul>' +
        '<p><b>Solubilidade (“semelhante dissolve semelhante”):</b> solventes polares (água) dissolvem bem solutos polares e muitos sais iônicos (interação íon-dipolo); solventes apolares (hexano, gasolina, óleos) dissolvem bem solutos apolares (gorduras, I₂, hidrocarbonetos).</p>' +
        '<div class="exemplo"><b>Sabões e detergentes (tensoativos):</b> possuem estrutura <b>anfifílica</b> — uma longa cauda carbônica <b>apolar</b> (hidrofóbica, interage com a gordura por forças de London) e uma cabeça <b>polar/iônica</b> (hidrofílica, interage com a água por íon-dipolo). Em água, formam <b>micelas</b> que aprisionam a gordura no interior e permitem que a água a carregue no enxágue.</div>',
      guarde: 'Na fervura, rompem-se forças intermoleculares (nunca a ligação covalente). H ligado a F, O ou N = ligação de hidrogênio.'
    }
  ],

  dica: {
    itens: [
      ['Regra rápida da polaridade', 'Átomo central SEM par livre + todos os ligantes IGUAIS → molécula APOLAR (CO₂, SO₃, CH₄, CCl₄). Falhou qualquer um desses dois critérios → POLAR.'],
      ['Ligação de H exige conexão direta', 'Ter oxigênio e hidrogênio na fórmula não basta! No éter dimetílico (CH₃—O—CH₃), nenhum H está ligado ao O, então ele NÃO faz ligação de hidrogênio consigo mesmo — faz apenas dipolo-dipolo.'],
      ['Massa molar também conta', 'Só compare tipos de força diretamente quando as massas molares forem próximas. Uma molécula apolar gigante (como a parafina) tem forças de London tão somadas que é sólida a 25 °C, enquanto a água é líquida.'],
      ['Etanol na gasolina e na água', 'O etanol (CH₃CH₂OH) tem parte polar (–OH) e parte apolar (CH₃CH₂–), por isso mistura-se bem tanto com água quanto com gasolina. À medida que a cadeia carbônica do álcool cresce, a solubilidade em água despenca.']
    ],
    mnemonico: 'Hidrogênio no FON faz ligação de hidrogênio.',
    mnemonicoNota: 'F, O ou N ligado diretamente ao H: eis a condição exata para a força intermolecular mais intensa entre moléculas neutras.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um químico recebeu três sólidos puros desconhecidos (I, II e III) e determinou seus pontos de fusão e sua capacidade de conduzir corrente elétrica em diferentes situações, obtendo os dados da tabela.</p><table class="q-tab"><tr><th>Sólido</th><th>Ponto de fusão (°C)</th><th>Conduz sólido?</th><th>Conduz fundido?</th><th>Comportamento em água</th></tr><tr><td>I</td><td>801</td><td>Não</td><td>Sim</td><td>Solúvel; solução conduz</td></tr><tr><td>II</td><td>1085</td><td>Sim</td><td>Sim</td><td>Insolúvel</td></tr><tr><td>III</td><td>114</td><td>Não</td><td>Não</td><td>Insolúvel (solúvel em hexano)</td></tr></table><p>As ligações químicas predominantes nos sólidos I, II e III são, respectivamente,</p>',
        alternativas: {
          A: 'iônica, metálica e covalente.',
          B: 'metálica, iônica e covalente.',
          C: 'covalente, metálica e iônica.',
          D: 'iônica, covalente e metálica.',
          E: 'metálica, covalente e iônica.'
        },
        correta: 'A'
      },
      passos: [
        '<b>Sólido I:</b> PF alto (801 °C), não conduz sólido (íons presos no retículo cristalino), mas conduz fundido e em solução aquosa (íons livres) → típico composto <b>iônico</b> (como NaCl).',
        '<b>Sólido II:</b> PF alto (1085 °C), conduz eletricidade tanto sólido quanto fundido (mar de elétrons livres) e é insolúvel em água → substância <b>metálica</b> (como cobre).',
        '<b>Sólido III:</b> PF baixo (114 °C), não conduz nem sólido nem fundido e dissolve-se em solvente apolar (hexano) → sólido molecular de ligação <b>covalente</b> (como iodo, I₂).'
      ],
      atalho: 'Conduz no estado sólido = metal (II). Só conduz quando funde ou dissolve = iônico (I). Não conduz nunca = molecular/covalente (III).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>A remoção de gordura de pratos e mãos utilizando sabão — como o estearato de sódio, CH₃(CH₂)₁₆COO⁻Na⁺ — ocorre porque suas moléculas se organizam em estruturas esféricas chamadas micelas em meio aquoso.</p><p>A atuação simultânea do sabão sobre a gordura (predominantemente apolar) e sobre a água (polar) deve-se ao fato de sua molécula apresentar</p>',
        alternativas: {
          A: 'cadeia carbônica polar que dissolve a gordura por ligações de hidrogênio e extremidade apolar que repele a água.',
          B: 'caráter exclusivamente apolar, dissolvendo a gordura e evaporando juntamente com a água no enxágue.',
          C: 'longa cadeia carbônica apolar, que interage com a gordura por forças de London, e extremidade iônica polar, que interage com a água por íon-dipolo.',
          D: 'reação imediata de neutralização com a gordura, convertendo os óleos em sais minerais solúveis em água.',
          E: 'apenas interações dipolo-dipolo fracas com a água, impedindo que as gotículas de gordura se dispersem no meio aquoso.'
        },
        correta: 'C'
      },
      passos: [
        'Observe a fórmula do sabão: CH₃(CH₂)₁₆— é uma longa cadeia de carbonos e hidrogênios (<b>apolar</b> / hidrofóbica), enquanto —COO⁻Na⁺ é um grupo carboxilato iônico (<b>polar</b> / hidrofílico).',
        'Pelo princípio “semelhante dissolve semelhante”, a cauda apolar volta-se para o interior da micela interagindo com a gordura por <b>forças de London</b>.',
        'A cabeça iônica polar fica voltada para fora, em contato com a água, interagindo fortemente por forças <b>íon-dipolo</b>, o que mantém a gotícula de gordura emulsionada e removível no enxágue.'
      ],
      atalho: 'Sabão/detergente = molécula anfifílica (duas caras): cauda apolar abraça a gordura; cabeça polar abraça a água.'
    }
  ],

  pegadinhas: [
    ['Achar que toda molécula com ligação polar é polar', 'CO₂, BF₃ e CCl₄ têm ligações fortemente polares, mas suas geometrias simétricas anulam os vetores dipolo, tornando as moléculas apolares.'],
    ['Confundir ligação covalente com força intermolecular na ebulição', 'Quando a água ferve a 100 °C, as moléculas de H₂O permanecem intactas (não vira H₂ e O₂!). Rompem-se apenas as ligações de hidrogênio entre moléculas vizinhas.'],
    ['Achar que todo composto com O e H faz ligação de hidrogênio', 'O hidrogênio precisa estar ligado DIRETAMENTE ao F, O ou N. Éteres (R—O—R) e acetona (CH₃COCH₃) têm O e H na fórmula, mas não fazem ligação de H entre si.'],
    ['Dizer que composto iônico conduz eletricidade no estado sólido', 'Sal de cozinha seco não conduz corrente porque seus íons estão fixos no retículo cristalino. Só conduz fundido (líquido) ou dissolvido em água.']
  ],

  checagem: [
    'O sólido conduz corrente elétrica seco (metálico), só fundido/aquoso (iônico) ou nunca (covalente)?',
    'O átomo central tem par de elétrons livre ou ligantes diferentes entre si?',
    'O hidrogênio está ligado diretamente a F, O ou N (ligação de hidrogênio)?',
    'Estou comparando solubilidade pela regra “semelhante dissolve semelhante”?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Embora tanto a água (H₂O) quanto o dióxido de carbono (CO₂) sejam substâncias formadas por moléculas triatômicas com ligações covalentes polares, a água é líquida e polar a 25 °C, enquanto o CO₂ é gasoso e apolar nas mesmas condições.</p><p>A diferença na polaridade dessas duas moléculas explica-se corretamente porque</p>',
      alternativas: {
        A: 'o carbono e o oxigênio têm a mesma eletronegatividade, tornando as ligações do CO₂ apolares.',
        B: 'a molécula de H₂O tem geometria angular (devido aos pares de elétrons livres no oxigênio), resultando em dipolo não nulo, enquanto a de CO₂ é linear e simétrica, anulando os vetores dipolo.',
        C: 'a molécula de CO₂ tem geometria angular com pares livres no carbono, enquanto a de H₂O é linear.',
        D: 'a água possui ligações iônicas entre hidrogênio e oxigênio, ao passo que o CO₂ apresenta ligações metálicas.',
        E: 'o CO₂ apresenta maior massa molar que a água, o que obrigatoriamente anula a polaridade molecular.'
      },
      correta: 'B',
      comentario: 'No H₂O, o oxigênio possui dois pares de elétrons livres que repelem as ligações O–H, originando geometria angular e momento dipolar resultante diferente de zero (polar). No CO₂, o carbono não tem pares livres e faz duas duplas ligações simétricas (O=C=O) em geometria linear (180°), fazendo os vetores das ligações polares C=O se anularem (molécula apolar). A alternativa A erra ao dizer que a ligação C=O é apolar.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em nutrição, as vitaminas são classificadas em hidrossolúveis (eliminadas facilmente pela urina) e lipossolúveis (acumuladas no tecido adiposo). A vitamina C (ácido ascórbico) apresenta quatro grupos hidroxila (—OH) distribuídos em uma pequena cadeia de 6 carbonos, enquanto a vitamina A (retinol) possui apenas um grupo —OH ligado a uma longa cadeia carbônica de 20 carbonos.</p><p>Considerando as interações intermoleculares predominantes com a água e com lipídios, conclui-se corretamente que a</p>',
      alternativas: {
        A: 'vitamina C é lipossolúvel porque os grupos —OH impedem sua interação com a água.',
        B: 'vitamina A é altamente hidrossolúvel porque sua longa cadeia carbônica realiza ligações de hidrogênio com a água.',
        C: 'vitamina C e a vitamina A apresentam solubilidades idênticas em água, pois ambas contêm oxigênio.',
        D: 'vitamina C é hidrossolúvel por formar intensas ligações de hidrogênio com a água, enquanto a vitamina A é lipossolúvel pelo predomínio da extensa cadeia carbônica apolar.',
        E: 'vitamina A dissolve-se em gordura por ligações iônicas estabelecidas entre os átomos de carbono.'
      },
      correta: 'D',
      comentario: 'Na vitamina C, os vários grupos —OH em uma molécula pequena garantem forte caráter polar e múltiplas ligações de hidrogênio com a água (hidrossolúvel). Na vitamina A, a extensa cadeia de 20 carbonos faz predominar o caráter apolar, favorecendo interações de London com gorduras (lipossolúvel). Ter oxigênio na fórmula (C) não garante alta solubilidade em água quando a cadeia carbônica é muito longa.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O gráfico apresenta os pontos de ebulição (a 1 atm) dos hidretos formados pelos elementos do Grupo 16 (calcogênios) em ordem crescente de massa molar.</p><p>Dois comportamentos destacam-se na curva: o valor anomalamente elevado da água (H₂O) e o aumento gradual do ponto de ebulição de H₂S até H₂Te. Esses dois fenômenos são explicados, respectivamente, por</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Ponto de ebulição dos hidretos do Grupo 16 (1 atm)',
        xLabel: 'Hidreto (massa molar crescente →)',
        yLabel: 'Ponto de ebulição (°C)',
        suave: false,
        zero: false,
        x: ['H₂O (18 g/mol)', 'H₂S (34 g/mol)', 'H₂Se (81 g/mol)', 'H₂Te (130 g/mol)'],
        y: [100, -60, -41, -2]
      },
      alternativas: {
        A: 'ligações de hidrogênio intensas entre moléculas de H₂O, e aumento das forças de London com o crescimento da massa molar/nuvem eletrônica de H₂S para H₂Te.',
        B: 'ligações iônicas na H₂O, e fortalecimento das ligações de hidrogênio de H₂S para H₂Te.',
        C: 'maior massa molar da H₂O, e diminuição da polaridade das ligações de H₂S para H₂Te.',
        D: 'geometria linear da H₂O, e aumento da eletronegatividade do calcogênio ao descer no grupo.',
        E: 'forças de London exclusivas na H₂O, e presença de ligação metálica no H₂Te.'
      },
      correta: 'A',
      comentario: 'Apenas o oxigênio (muito eletronegativo e pequeno, do trio F, O, N) forma ligações de hidrogênio entre as moléculas de H₂O, elevando drasticamente seu PE para 100 °C. De H₂S a H₂Te, não há ligação de hidrogênio (apenas dipolo-dipolo e forças de London); como a nuvem eletrônica e a massa molar crescem bastante (34 → 81 → 130 g/mol), as forças de London tornam-se progressivamente mais fortes, elevando o PE.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Três substâncias orgânicas apresentam massas molares muito próximas, porém pontos de ebulição drasticamente distintos a 1 atm, conforme os dados da tabela.</p><table class="q-tab"><tr><th>Substância</th><th>Fórmula estrutural</th><th>Massa molar (g/mol)</th><th>Ponto de ebulição (°C)</th></tr><tr><td>Propano</td><td>CH₃—CH₂—CH₃</td><td>44</td><td>−42</td></tr><tr><td>Metoximetano</td><td>CH₃—O—CH₃</td><td>46</td><td>−24</td></tr><tr><td>Etanol</td><td>CH₃—CH₂—OH</td><td>46</td><td>+78</td></tr></table><p>Apesar de o metoximetano e o etanol possuírem a mesma fórmula molecular (C₂H₆O) e a mesma massa molar, o etanol entra em ebulição a uma temperatura 102 °C superior porque</p>',
      alternativas: {
        A: 'o etanol possui ligações covalentes mais fracas entre carbono e oxigênio, facilitando a passagem ao estado gasoso.',
        B: 'o metoximetano é uma molécula completamente apolar, interagindo apenas por forças de London.',
        C: 'o etanol apresenta hidrogênio ligado diretamente ao oxigênio (—OH), formando ligações de hidrogênio entre suas moléculas, enquanto o metoximetano realiza apenas interações dipolo-dipolo.',
        D: 'o oxigênio do metoximetano forma ligações de hidrogênio mais fortes que as do etanol, o que reduz seu ponto de ebulição.',
        E: 'o propano e o etanol apresentam a mesma força intermolecular, diferenciando-se apenas pela massa molar.'
      },
      correta: 'C',
      comentario: 'Como as massas molares são iguais (46 g/mol), a diferença de 102 °C no ponto de ebulição vem exclusivamente da força intermolecular: o etanol tem o grupo —OH (H ligado diretamente ao O) e faz ligações de hidrogênio; o metoximetano tem o O entre dois carbonos (nenhum H ligado ao O), sendo uma molécula polar que faz apenas dipolo-dipolo (mais fraca que ligação de H, mas mais forte que as forças de London do propano apolar).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Para extrair iodo sólido (I₂, apolar) de uma solução aquosa, um técnico precisa selecionar um solvente líquido que seja <b>apolar</b> e imiscível em água. Entre os quatro compostos analisados — tetracloreto de carbono (CCl₄), clorofórmio (CHCl₃), amônia líquida (NH₃, sob pressão) e etanol (CH₃CH₂OH) —, sabe-se que CCl₄ e CHCl₃ possuem geometria tetraédrica, enquanto NH₃ tem geometria piramidal.</p><p>Qual desses compostos é o único apolar e qual a justificativa geométrica correta para essa propriedade?</p>',
      alternativas: {
        A: 'CHCl₃, porque toda molécula de geometria tetraédrica apresenta momento dipolar resultante nulo, independentemente dos ligantes.',
        B: 'NH₃, porque os três átomos de hidrogênio distribuem-se de modo perfeitamente plano e simétrico ao redor do nitrogênio.',
        C: 'CH₃CH₂OH, porque a cadeia de dois carbonos anula completamente a polaridade do grupo hidroxila.',
        D: 'CCl₄, porque as ligações covalentes entre carbono e cloro são apolares por não existir diferença de eletronegatividade entre esses átomos.',
        E: 'CCl₄, porque seus quatro ligantes idênticos distribuídos simetricamente na geometria tetraédrica fazem a soma vetorial dos dipolos de ligação ser igual a zero.'
      },
      correta: 'E',
      comentario: 'No CCl₄, cada ligação C–Cl é polar (o cloro é mais eletronegativo que o carbono), o que derruba a pegadinha D. Contudo, como o carbono não tem pares livres e os quatro ligantes são idênticos nos vértices de um tetraedro regular, a soma vetorial dos quatro dipolos se anula (μR = 0), tornando a molécula apolar e excelente para extrair I₂ da água. CHCl₃ tem ligantes diferentes (1 H e 3 Cl), NH₃ é piramidal (par livre no N) e etanol tem grupo —OH: todos são polares.'
    }
  ]
};
