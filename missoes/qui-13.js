/* Missão · Química 13 · Reações orgânicas, isomeria e polímeros
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-13'] = {
  id: 'qui-13',
  materia: 'qui',
  titulo: 'Reações orgânicas, isomeria e polímeros',
  gancho: 'A mesma fórmula pode ser remédio ou veneno, e o mesmo óleo vira sabão, biodiesel ou margarina dependendo de qual reagente entra.',
  minutos: 40,

  abertura: {
    incidencia: '8,6% de Química (Nota 5/10 · Alavancador 780+) — assunto queridinho do ENEM em fármacos, biocombustíveis, alimentos e plásticos',
    porque: 'Em Química Orgânica aplicada, o ENEM adora três pontes com o cotidiano: como um carbono quiral muda o efeito biológico de um medicamento ou aroma; como triglicerídeos geram sabão (saponificação) e biodiesel (transesterificação); e como a estrutura dos polímeros decide se o plástico pode ser reciclado ou biodegradado.',
    estudar: [
      'Isomeria plana: função, cadeia, posição, metameria e tautomeria',
      'Isomeria espacial: geométrica (cis-trans) e óptica (carbono quiral C* em fármacos)',
      'Esterificação, hidrólise, saponificação (sabão) e transesterificação (biodiesel)',
      'Adição, substituição, eliminação e oxidação de álcoois (1º, 2º e 3º)',
      'Polímeros de adição vs. condensação, biodegradáveis (PLA) e reciclagem'
    ],
    formulas: [
      ['Carbono quiral (C*)', 'carbono sp³ ligado a 4 grupos diferentes → 2ⁿ isômeros opticamente ativos'],
      ['Esterificação', 'ácido carboxílico + álcool ⇌ éster + H₂O'],
      ['Saponificação', 'triglicerídeo + 3 NaOH → glicerol + 3 sais de ácido graxo (sabão)'],
      ['Transesterificação', 'triglicerídeo + 3 álcool → glicerol + 3 ésteres (biodiesel)'],
      ['Oxidação de álcoois', '1º → aldeído → ácido carboxílico · 2º → cetona · 3º → não oxida']
    ],
    napratica: 'Para diferenciar polímero de adição e de condensação sem decorar nomes, olhe para a cadeia principal: só carbonos (—C—C—) indica adição; presença de éster (—COO—) ou amida (—CONH—) indica condensação.'
  },

  teoria: [
    {
      titulo: 'Isomeria plana e espacial (cis-trans e óptica)',
      html: '<p><b>Isômeros</b> são compostos diferentes com a <b>mesma fórmula molecular</b>. A primeira divisão separa isomeria <b>plana</b> (dá para diferenciar no papel pela conectividade) de <b>espacial</b> (mesma conectividade, arranjo 3D diferente):</p>' +
        '<table class="tab"><tr><th>Tipo de isomeria</th><th>O que muda entre os isômeros</th><th>Exemplo clássico</th></tr>' +
        '<tr><td><b>Plana · Função</b></td><td>Grupo funcional diferente</td><td>Etanol (álcool) e metoximetano (éter), C₂H₆O</td></tr>' +
        '<tr><td><b>Plana · Cadeia</b></td><td>Tipo de cadeia (normal/ramificada, aberta/fechada)</td><td>Butano e metilpropano, C₄H₁₀</td></tr>' +
        '<tr><td><b>Plana · Posição</b></td><td>Posição de dupla, ramificação ou grupo funcional</td><td>Propan-1-ol e propan-2-ol, C₃H₈O</td></tr>' +
        '<tr><td><b>Plana · Metameria</b></td><td>Posição de heteroátomo na cadeia</td><td>Etoxietano e metoxipropano, C₄H₁₀O</td></tr>' +
        '<tr><td><b>Plana · Tautomeria</b></td><td>Equilíbrio dinâmico entre enol e aldeído/cetona</td><td>Etenol ⇌ etanal</td></tr></table>' +
        '<p>Na <b>isomeria espacial</b>, dois mecanismos dominam a prova:</p>' +
        '<ul><li><b>Geométrica (cis-trans):</b> exige rigidez — dupla ligação <b>C=C</b> (ou anel) em que <b>cada carbono da dupla possui dois ligantes diferentes entre si</b> (R₁ ≠ R₂ e R₃ ≠ R₄). O isômero <b>cis</b> deixa ligantes iguais do mesmo lado (em ácidos graxos, entorta a cadeia e baixa o ponto de fusão); o <b>trans</b> deixa em lados opostos (cadeia mais linear, empacota melhor e eleva o ponto de fusão).</li>' +
        '<li><b>Óptica (enantiômeros):</b> exige assimetria — em geral, presença de <b>carbono quiral (C*)</b>, um carbono saturado (sp³) ligado a <b>quatro grupos diferentes</b>. Enantiômeros são imagens no espelho não superponíveis: têm mesmo ponto de fusão e ebulição, mas desviam a luz polarizada em sentidos opostos e interagem de forma diferente com receptores biológicos quirais (como enzimas e receptores olfativos). Para <b>n</b> carbonos quirais distintos, há <b>2ⁿ</b> isômeros opticamente ativos.</li></ul>' +
        '<div class="exemplo"><b>Clássicos de farmácia no ENEM:</b> na talidomida, um enantiômero tem efeito sedativo e o outro causa má-formação fetal; no limoneno, um cheira a laranja e o outro a limão.</div>',
      guarde: 'Função diferente = isomeria de função. Dupla com ligantes diferentes em cada C = cis-trans. Carbono sp³ com 4 ligantes distintos = carbono quiral (isomeria óptica).'
    },
    {
      titulo: 'Reações orgânicas campeãs: ésteres, sabão, biodiesel e oxidação',
      html: '<p>O ENEM cobra reações orgânicas pelo que entra, pelo que sai e pelo uso prático do produto — raramente por mecanismos longos:</p>' +
        '<table class="tab"><tr><th>Reação</th><th>O que acontece</th><th>Aplicação na prova</th></tr>' +
        '<tr><td><b>Esterificação</b></td><td>Ácido carboxílico + álcool ⇌ éster + H₂O (catalisador ácido)</td><td>Aromas e flavorizantes artificiais (banana, abacaxi, maçã)</td></tr>' +
        '<tr><td><b>Saponificação</b></td><td>Hidrólise alcalina de triglicerídeo com NaOH ou KOH → glicerol + sal de ácido graxo</td><td>Fabricação de <b>sabão</b> (molécula anfifílica: cabeça polar + cauda apolar)</td></tr>' +
        '<tr><td><b>Transesterificação</b></td><td>Triglicerídeo + álcool de cadeia curta (metanol/etanol) → glicerol + ésteres graxos</td><td>Produção de <b>biodiesel</b> renovável</td></tr>' +
        '<tr><td><b>Adição</b></td><td>Quebra ligação π (C=C ou C≡C) e adiciona átomos (H₂, Br₂, H₂O)</td><td>Hidrogenação de óleos vegetais (margarina); teste do bromo</td></tr>' +
        '<tr><td><b>Eliminação</b></td><td>Retira átomos vizinhos e forma ligação dupla C=C</td><td>Desidratação de etanol → eteno (plástico verde) + H₂O</td></tr>' +
        '<tr><td><b>Substituição</b></td><td>Troca átomo/grupo mantendo a saturação ou aromaticidade</td><td>Halogenação de alcanos e substituição eletrofílica no benzeno</td></tr></table>' +
        '<p><b>Oxidação de álcoois</b> (ex.: teste do bafômetro com dicromato e produção de vinagre):</p>' +
        '<ul><li><b>Álcool primário</b> (—CH₂OH) → oxida a <b>aldeído</b> (—CHO) → oxida a <b>ácido carboxílico</b> (—COOH).</li>' +
        '<li><b>Álcool secundário</b> (—CH(OH)—) → oxida a <b>cetona</b> (—CO—).</li>' +
        '<li><b>Álcool terciário</b> → não sofre oxidação em condições brandas (o carbono da hidroxila não tem H ligado a ele).</li></ul>',
      guarde: 'Óleo + NaOH = sabão (saponificação). Óleo + álcool = biodiesel (transesterificação). Quebrou dupla = adição; formou dupla = eliminação.'
    },
    {
      titulo: 'Polímeros: adição, condensação, biodegradáveis e reciclagem',
      html: '<p><b>Polímeros</b> são macromoléculas formadas pela repetição de milhares de unidades menores chamadas <b>monômeros</b>. Quanto à síntese, dividem-se em dois grandes grupos:</p>' +
        '<table class="tab"><tr><th>Polímero</th><th>Tipo de síntese</th><th>Unidade / característica</th><th>Uso típico</th></tr>' +
        '<tr><td><b>PE</b> (polietileno)</td><td>Adição (do eteno)</td><td>—(CH₂—CH₂)ₙ— · apolar, cadeia C—C</td><td>Sacolas, filmes, embalagens</td></tr>' +
        '<tr><td><b>PP</b> (polipropileno)</td><td>Adição (do propeno)</td><td>—(CH₂—CH(CH₃))ₙ— · resistente</td><td>Tampas, seringas, autopeças</td></tr>' +
        '<tr><td><b>PVC</b></td><td>Adição (cloroeteno)</td><td>—(CH₂—CHCl)ₙ— · contém cloro</td><td>Tubos, conexões, fios elétricos</td></tr>' +
        '<tr><td><b>PET</b> (poliéster)</td><td>Condensação (elimina H₂O)</td><td>Grupos <b>éster</b> na cadeia principal</td><td>Garrafas de bebidas, fibras têxteis</td></tr>' +
        '<tr><td><b>Náilon</b> (poliamida)</td><td>Condensação (elimina H₂O)</td><td>Grupos <b>amida</b> (—CONH—) na cadeia</td><td>Fios, cerdas, engrenagens, tecidos</td></tr>' +
        '<tr><td><b>PLA / PHB</b></td><td>Condensação (fonte renovável)</td><td>Poliésteres <b>biodegradáveis</b></td><td>Embalagens compostáveis, suturas</td></tr></table>' +
        '<p><b>Por que o PE demora séculos para degradar e o PLA degrada rápido?</b> O PE tem cadeia principal feita apenas de ligações C—C apolares e muito estáveis, resistentes a enzimas. Já poliésteres biodegradáveis como o PLA têm ligações <b>éster (—COO—)</b> na cadeia principal, que sofrem <b>hidrólise</b> enzimática por microrganismos.</p>' +
        '<div class="exemplo"><b>Reciclagem mecânica:</b> <b>termoplásticos</b> (PE, PP, PVC, PET) têm cadeias lineares/ramificadas sem ligações cruzadas → amolecem com calor e podem ser remoldados. <b>Termofixos</b> (baquelite, borracha vulcanizada) têm ligações cruzadas rígidas → não derretem, carbonizam ao aquecer.</div>',
      guarde: 'Adição abre dupla C=C sem subproduto; condensação junta grupos funcionais eliminando H₂O (poliésteres e poliamidas). Termoplástico derrete e recicla; termofixo tem ligações cruzadas e não remolda.'
    }
  ],

  dica: {
    itens: [
      ['Teste rápido de carbono quiral', 'Descarte de cara qualquer carbono com ligação dupla/tripla (C=C, C=O), qualquer —CH₃ e qualquer —CH₂— (têm hidrogênios repetidos). Só sobram carbonos —CH— ou quaternários com 4 ramos distintos para checar!'],
      ['Teste rápido de cis-trans', 'Olhe para os dois carbonos da dupla C=C. Se algum deles tiver dois grupos iguais (como =CH₂ na ponta da cadeia), NÃO existe isomeria cis-trans.'],
      ['Sabão × Biodiesel sem confusão', 'Os dois partem de triglicerídeo e geram glicerol como coproduto. Entrou base forte (NaOH/KOH)? É sabão (sal). Entrou álcool (metanol/etanol)? É biodiesel (éster).'],
      ['Polímero pela fórmula', 'Cadeia principal só com carbonos (—CH₂—CHR—)? Adição. Apareceu —COO— (éster) ou —CONH— (amida) dentro da cadeia? Condensação.']
    ],
    mnemonico: 'CH₂ e CH₃ nunca são quirais; =CH₂ nunca faz cis-trans.',
    mnemonicoNota: 'Esse filtro elimina 90% dos carbonos de uma molécula grande em cinco segundos de prova.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Muitos princípios ativos farmacêuticos apresentam isomeria óptica, de modo que apenas um dos enantiômeros produz o efeito terapêutico desejado ao encaixar-se nos receptores biológicos. Essa propriedade está associada à presença de carbono quiral (assimétrico) na estrutura molecular.</p><p>Dentre os compostos orgânicos abaixo, qual apresenta isomeria óptica?</p>',
        alternativas: {
          A: 'CH₃—CH₂—CH₂—OH (propan-1-ol)',
          B: 'CH₃—CH(OH)—CH₃ (propan-2-ol)',
          C: 'CH₃—CH(OH)—CH₂—CH₃ (butan-2-ol)',
          D: 'CH₂=CH—CH₂—CH₃ (but-1-eno)',
          E: '(CH₃)₃C—OH (2-metilpropan-2-ol)'
        },
        correta: 'C'
      },
      passos: [
        'Elimine todos os carbonos —CH₃, —CH₂— e os carbonos de dupla ligação C=C (nenhum pode ser quiral). Isso já descarta A e D.',
        'Em B (propan-2-ol), o carbono central liga-se a —H, —OH, —CH₃ e —CH₃: há dois grupos metila iguais → não é quiral. Em E, há três grupos —CH₃ iguais → não é quiral.',
        'Em C (butan-2-ol), o carbono 2 liga-se a quatro grupos diferentes: <b>—H</b>, <b>—OH</b>, <b>—CH₃</b> e <b>—CH₂CH₃</b> → é carbono quiral (C*) e apresenta isomeria óptica.'
      ],
      atalho: 'A alternativa B (propan-2-ol) é a pegadinha clássica: tem cara de carbono central com —OH, mas os dois lados são simétricos (dois —CH₃).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Óleos vegetais são constituídos majoritariamente por triglicerídeos (triésteres de glicerol com ácidos graxos) e podem ser aproveitados em duas rotas industriais distintas:</p><p>• <b>Rota 1:</b> aquecimento do óleo vegetal com solução aquosa de hidróxido de sódio (NaOH), produzindo glicerol e sais de sódio de ácidos graxos.<br>• <b>Rota 2:</b> reação do óleo vegetal com etanol (CH₃CH₂OH) na presença de catalisador, produzindo glicerol e ésteres etílicos de ácidos graxos.</p><p>As reações das Rotas 1 e 2 e os produtos principais obtidos (além do glicerol) correspondem, respectivamente, a</p>',
        alternativas: {
          A: 'esterificação (biodiesel) e saponificação (sabão).',
          B: 'saponificação (sabão) e transesterificação (biodiesel).',
          C: 'hidrogenação (margarina) e esterificação (sabão).',
          D: 'transesterificação (sabão) e hidrólise ácida (biodiesel).',
          E: 'eliminação (biodiesel) e saponificação (detergente sintético).'
        },
        correta: 'B'
      },
      passos: [
        'Na Rota 1, o triglicerídeo sofre hidrólise em meio alcalino (NaOH), gerando sal de ácido graxo (<b>sabão</b>) + glicerol → <b>saponificação</b>.',
        'Na Rota 2, o triglicerídeo (um éster) reage com um álcool (etanol) e troca o grupo alcoólico, formando novos ésteres (<b>biodiesel</b>) + glicerol → <b>transesterificação</b>.',
        'Portanto, Rota 1 = saponificação (sabão) e Rota 2 = transesterificação (biodiesel).'
      ],
      atalho: 'Guarde a pista do produto: sal de ácido graxo = sabão; éster metílico/etílico de ácido graxo = biodiesel.'
    }
  ],

  pegadinhas: [
    ['Achar que toda dupla C=C tem isomeria cis-trans', 'Só existe cis-trans se CADA carbono da dupla tiver dois ligantes diferentes entre si. Alcenos terminais (como CH₂=CH—R) nunca têm isomeria geométrica.'],
    ['Confundir esterificação com transesterificação', 'Esterificação parte de ácido carboxílico + álcool → éster + água. Transesterificação parte de um éster (óleo/triglicerídeo) + álcool → outro éster (biodiesel) + glicerol.'],
    ['Achar que plástico biodegradável e plástico reciclável são a mesma coisa', 'O PE (sacola comum) é reciclável (termoplástico), mas não é biodegradável. O PLA é biodegradável (poliéster hidrolisável), mas precisa de compostagem adequada para degradar rápido.'],
    ['Oxidar álcool terciário na prova', 'Álcool primário vira aldeído e depois ácido carboxílico; secundário vira cetona; terciário não tem hidrogênio ligado ao carbono carbinólico e não oxida em condições brandas.']
  ],

  checagem: [
    'Os dois compostos têm exatamente a mesma fórmula molecular antes de classificá-los como isômeros?',
    'Para carbono quiral, verifiquei se todos os 4 ligantes (inclusive as cadeias inteiras à esquerda e à direita) são diferentes?',
    'Na reação com óleo vegetal, entrou base (sabão), álcool (biodiesel) ou H₂ (hidrogenação/margarina)?',
    'Na cadeia do polímero, há apenas C—C (adição) ou grupos éster/amida (condensação)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>O etanol (CH₃—CH₂—OH) apresenta ponto de ebulição igual a 78 °C, sendo líquido à temperatura ambiente, enquanto o metoximetano (CH₃—O—CH₃) entra em ebulição a −24 °C, sendo gasoso nas mesmas condições. Apesar dessa enorme diferença de propriedades físicas — explicada pelas ligações de hidrogênio presentes apenas no etanol —, ambos possuem exatamente a mesma fórmula molecular (C₂H₆O).</p><p>O tipo de isomeria plana existente entre o etanol e o metoximetano é a isomeria de</p>',
      alternativas: {
        A: 'cadeia.',
        B: 'posição.',
        C: 'função.',
        D: 'metameria.',
        E: 'tautomeria.'
      },
      correta: 'C',
      comentario: 'Etanol pertence à função álcool (—OH ligado a carbono saturado) e metoximetano pertence à função éter (—O— entre carbonos). Compostos com a mesma fórmula molecular (C₂H₆O) e funções orgânicas diferentes apresentam isomeria plana de função.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Na produção artesanal de vinagre, microrganismos promovem a oxidação do etanol (CH₃—CH₂—OH) presente no vinho, passando pelo etanal até formar o ácido acético (CH₃—COOH). Esse mesmo tipo de transformação oxidativa ocorre com outros álcoois em condições moderadas.</p><p>Se, em vez de etanol, um álcool secundário como o propan-2-ol (CH₃—CH(OH)—CH₃) for submetido à oxidação moderada, o produto orgânico formado pertencerá à função</p>',
      alternativas: {
        A: 'cetona.',
        B: 'aldeído.',
        C: 'éster.',
        D: 'ácido carboxílico.',
        E: 'éter.'
      },
      correta: 'A',
      comentario: 'Na oxidação moderada, álcoois primários (como o etanol) geram aldeído e, em seguida, ácido carboxílico; já álcoois secundários (como o propan-2-ol) formam cetonas (neste caso, a propanona, CH₃—CO—CH₃), pois a carbonila se forma em um carbono secundário (entre dois carbonos).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O descarte inadequado de embalagens plásticas impulsionou pesquisas por polímeros biodegradáveis para substituir plásticos convencionais derivados do petróleo. O quadro resume a unidade repetitiva e a origem de quatro polímeros comerciais:</p><table class="q-tab"><tr><th>Polímero</th><th>Unidade repetitiva</th><th>Observação</th></tr><tr><td>Polietileno (PE)</td><td>—(CH₂—CH₂)ₙ—</td><td>Obtido do eteno (CH₂=CH₂)</td></tr><tr><td>PVC</td><td>—(CH₂—CHCl)ₙ—</td><td>Obtido do cloroeteno (CH₂=CHCl)</td></tr><tr><td>PET</td><td>—(O—CH₂—CH₂—O—CO—C₆H₄—CO)ₙ—</td><td>Contém grupos éster na cadeia principal</td></tr><tr><td>PLA (poliácido lático)</td><td>—(O—CH(CH₃)—CO)ₙ—</td><td>Poliéster biodegradável de fonte renovável</td></tr></table><p>Com base nas estruturas apresentadas, os polímeros sintetizados por <b>condensação</b> e a característica estrutural que torna o PLA muito mais facilmente biodegradável do que o PE são, respectivamente:</p>',
      alternativas: {
        A: 'PE e PVC; presença de ligações duplas C=C na cadeia do PLA.',
        B: 'PET e PLA; presença de ligações éster hidrolisáveis por microrganismos na cadeia do PLA.',
        C: 'PVC e PET; presença de átomos de cloro que facilitam a degradação do PLA.',
        D: 'PE e PLA; ausência de oxigênio na cadeia principal do PLA.',
        E: 'apenas o PET; maior massa molar das cadeias de PLA em comparação ao PE.'
      },
      correta: 'B',
      comentario: 'PE e PVC são polímeros de adição (monômeros com dupla C=C formando cadeia exclusivamente carbônica, sem eliminação de moléculas). PET e PLA contêm grupos éster (—COO—) na cadeia principal, típicos de polimerização por condensação (com eliminação de água). As ligações éster do PLA sofrem hidrólise enzimática por microrganismos, quebrando a macromolécula em ácido lático, ao contrário das ligações C—C apolares e muito inertes do PE.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O acetato de isoamila (C₇H₁₄O₂, massa molar = 130 g/mol) é o éster responsável pelo aroma característico de banana usado em balas e essências alimentícias. Em laboratório, ele é obtido por esterificação do ácido acético (CH₃COOH, massa molar = 60 g/mol) com álcool isoamílico (C₅H₁₁OH, massa molar = 88 g/mol):</p><p class="q-eq">CH₃COOH + C₅H₁₁OH ⇌ CH₃COOC₅H₁₁ + H₂O</p><p>Em uma síntese experimental, colocaram-se para reagir 30 g de ácido acético com excesso de álcool isoamílico, alcançando-se um rendimento real de 80%.</p><p>A massa de acetato de isoamila obtida ao final dessa reação foi igual a</p>',
      alternativas: {
        A: '24 g',
        B: '44 g',
        C: '65 g',
        D: '52 g',
        E: '104 g'
      },
      correta: 'D',
      comentario: 'Quantidade de ácido acético (reagente limitante): n = 30 g ÷ 60 g/mol = 0,50 mol. Como a estequiometria é 1 : 1, o rendimento teórico é de 0,50 mol de éster, o que equivale a 0,50 × 130 = 65 g. Aplicando o rendimento de 80%: m = 65 × 0,80 = 52 g. Quem esquece o rendimento marca C (65 g); quem faz 30 × 0,80 direto sem passar por mol marca A (24 g).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>O ácido oleico, principal ácido graxo do azeite de oliva, possui fórmula CH₃—(CH₂)₇—CH=CH—(CH₂)₇—COOH com configuração <b>cis</b> na dupla ligação. Na indústria de margarinas, a hidrogenação catalítica parcial de óleos vegetais converte parte das ligações C=C em ligações simples (formando o ácido esteárico, saturado) e isomeriza parte das ligações duplas remanescentes para a configuração <b>trans</b> (formando o ácido elaídico). O gráfico compara o ponto de fusão desses três ácidos graxos de 18 carbonos:</p><p>A classe da reação química que transforma o ácido oleico em ácido esteárico e a explicação estrutural para o ácido elaídico (trans) ter ponto de fusão bem maior que o do ácido oleico (cis) são, respectivamente:</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Ponto de fusão de ácidos graxos C18 (°C)',
        xLabel: 'Ácido graxo (18 carbonos)',
        yLabel: 'Ponto de fusão (°C)',
        zero: true,
        x: ['Ácido oleico (cis)', 'Ácido elaídico (trans)', 'Ácido esteárico (saturado)'],
        y: [13, 45, 69]
      },
      alternativas: {
        A: 'eliminação; o isômero trans forma mais ligações de hidrogênio ao longo da cadeia carbônica.',
        B: 'substituição; o isômero trans possui maior massa molar que o isômero cis.',
        C: 'oxidação; o isômero cis tem cadeia mais linear, reduzindo suas forças intermoleculares.',
        D: 'esterificação; o isômero trans apresenta carbono quiral que eleva o ponto de fusão.',
        E: 'adição; a geometria mais linear do isômero trans favorece o empacotamento das cadeias e intensifica as interações intermoleculares.'
      },
      correta: 'E',
      comentario: 'A hidrogenação catalítica quebra a ligação π de C=C e incorpora H₂, formando ligações C—C saturadas: trata-se de uma reação de adição. Quanto ao ponto de fusão, os isômeros oleico (cis) e elaídico (trans) têm exatamente a mesma massa molar (descartando B) e o mesmo único grupo —COOH (descartando A). A diferença está na geometria: a dupla cis cria uma dobra rígida na cadeia que atrapalha a aproximação das moléculas, enquanto a dupla trans mantém a cadeia mais linear, facilitando o empacotamento no estado sólido e intensificando as forças de dispersão de London — elevando o ponto de fusão de 13 °C para 45 °C.'
    }
  ]
};
