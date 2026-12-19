/* Missão · Biologia 06 · Ecologia (impactos ambientais, ciclos, relações, biomas)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-06'] = {
  id: 'bio-06',
  materia: 'bio',
  titulo: 'Ecologia (impactos ambientais, ciclos, relações, biomas)',
  gancho: 'A matéria gira em ciclo, a energia escapa em calor e qualquer mexida num elo da teia cobra a conta no resto.',
  minutos: 40,

  abertura: {
    incidencia: '26,0% de toda a prova de Biologia (Nota 10/10 · Base TRI): 4 a 5 questões garantidas por edição',
    porque: 'Ecologia é o pilar da pontuação em Ciências da Natureza. O ENEM raramente pede decoreba isolada de nomes: ele coloca um problema real — esgoto num rio, garimpo com mercúrio, queimada no Cerrado, controle biológico de pragas, monocultura ou emissão de gases — e exige que você conecte o mecanismo ecológico à consequência ambiental.',
    estudar: [
      'Fluxo unidirecional de energia, pirâmides ecológicas e magnificação trófica',
      'Ciclos do carbono e do nitrogênio (papel de bactérias e leguminosas)',
      'Relações ecológicas harmônicas e desarmônicas, e controle biológico',
      'Dinâmica populacional (capacidade de suporte K) e sucessão ecológica (PPL e clímax)',
      'Impactos ambientais (eutrofização, efeito estufa, ozônio, chuva ácida) e biomas brasileiros'
    ],
    formulas: [
      ['PPL = PPB − R', 'Produtividade Primária Líquida = Bruta menos Respiração dos produtores'],
      ['Regra dos ~10%', 'só cerca de 10% da energia passa de um nível trófico ao seguinte'],
      ['N₂ → NH₃ → NO₂⁻ → NO₃⁻', 'fixação (Rhizobium), nitrosação (Nitrosomonas) e nitratação (Nitrobacter)'],
      ['DBO alta → O₂ baixo', 'excesso de matéria orgânica dispara decomposição aeróbia e asfixia o rio'],
      ['Clímax: PPB ≈ R', 'muita biomassa acumulada, mas balanço líquido de CO₂ quase nulo']
    ],
    napratica: 'Questões de eutrofização e magnificação trófica parecem difíceis pelo gráfico ou pela tabela, mas seguem sempre a mesma cadeia causal: quem consome o O₂ são as bactérias aeróbias; quem acumula mais toxina é o predador de topo.'
  },

  teoria: [
    {
      titulo: 'Fluxo de energia, pirâmides e ciclos biogeoquímicos',
      html: '<p>Nos ecossistemas, a <b>energia flui em mão única</b> (sol → produtores → consumidores → decompositores) e diminui a cada nível trófico, dissipada principalmente como calor na respiração. Por isso, cadeias alimentares raramente passam de 4 ou 5 níveis. Já a <b>matéria é cíclica</b>: os decompositores (fungos e bactérias) mineralizam compostos orgânicos, devolvendo nutrientes ao solo e à água.</p>' +
        '<table class="tab"><tr><th>Pirâmide ecológica</th><th>Pode ser invertida?</th><th>Por quê?</th></tr>' +
        '<tr><td><b>Energia</b></td><td>Nunca</td><td>Parte da energia sempre se dissipa como calor a cada nível trófico</td></tr>' +
        '<tr><td><b>Biomassa</b></td><td>Sim (ambientes aquáticos)</td><td>O fitoplâncton tem pouca massa instantânea, mas altíssima taxa de reprodução</td></tr>' +
        '<tr><td><b>Números</b></td><td>Sim</td><td>Uma única árvore (produtor) sustenta milhares de insetos herbívoros</td></tr></table>' +
        '<p><b>Ciclo do Carbono:</b> a fotossíntese e a quimiossíntese retiram CO₂ da atmosfera; respiração celular, decomposição, queimadas e queima de combustíveis fósseis devolvem CO₂. A queima fóssil reintroduz carbono que estava aprisionado no subsolo há milhões de anos.</p>' +
        '<p><b>Ciclo do Nitrogênio:</b> o N₂ atmosférico (78% do ar) não é absorvido diretamente por plantas e animais. Depende de bactérias:</p>' +
        '<ul><li><b>Fixação:</b> bactérias como <i>Rhizobium</i> (em raízes de leguminosas) e cianobactérias convertem N₂ em amônia (NH₃).</li>' +
        '<li><b>Nitrificação:</b> oxidação da amônia em nitrito (NO₂⁻, por <i>Nitrosomonas</i>) e depois em nitrato (NO₃⁻, por <i>Nitrobacter</i>), forma mais absorvida pelas plantas.</li>' +
        '<li><b>Desnitrificação:</b> bactérias como <i>Pseudomonas</i> devolvem o nitrato ao ar como N₂.</li></ul>',
      guarde: 'Energia não recicla e sua pirâmide nunca inverte. No ciclo do nitrogênio, leguminosas enriquecem o solo graças às bactérias Rhizobium nas raízes.'
    },
    {
      titulo: 'Relações ecológicas, populações e sucessão',
      html: '<p>As interações entre seres vivos são classificadas pelo saldo de benefício (+) ou prejuízo (−) e se ocorrem dentro da mesma espécie (intraespecíficas) ou entre espécies diferentes (interespecíficas):</p>' +
        '<table class="tab"><tr><th>Tipo</th><th>Relação</th><th>Saldo</th><th>Exemplo clássico de prova</th></tr>' +
        '<tr><td>Harmônica inter</td><td><b>Mutualismo</b></td><td>(+ / +) obrigatório</td><td>Líquens (alga + fungo); leguminosas + <i>Rhizobium</i>; micorrizas</td></tr>' +
        '<tr><td>Harmônica inter</td><td><b>Protocooperação</b></td><td>(+ / +) facultativo</td><td>Anêmona-do-mar e paguro; pássaro-palito e crocodilo</td></tr>' +
        '<tr><td>Harmônica inter</td><td><b>Comensalismo / Inquilinismo</b></td><td>(+ / 0)</td><td>Rêmora e tubarão; bromélias e orquídeas epífitas em árvores</td></tr>' +
        '<tr><td>Desarmônica inter</td><td><b>Predatismo / Parasitismo</b></td><td>(+ / −)</td><td>Joaninha comendo pulgão (controle biológico); tênia no intestino</td></tr>' +
        '<tr><td>Desarmônica inter</td><td><b>Amensalismo (antibiose)</b></td><td>(0 / −)</td><td>Fungo <i>Penicillium</i> liberando penicilina; maré vermelha; alelopatia</td></tr>' +
        '<tr><td>Desarmônica</td><td><b>Competição</b></td><td>(− / −)</td><td>Sobreposição de nicho ecológico por luz, água ou alimento</td></tr></table>' +
        '<p><b>Dinâmica populacional:</b> na ausência de limites, uma população cresceria exponencialmente (<b>potencial biótico</b>). Na natureza, a <b>resistência do meio</b> (falta de espaço, alimento, predadores, doenças) freia o crescimento até estabilizar em torno da <b>capacidade de suporte (K)</b>, formando uma curva em S (logística).</p>' +
        '<p><b>Sucessão ecológica:</b> é a substituição ordenada de comunidades ao longo do tempo. Na <b>sucessão primária</b>, a colonização parte de ambiente estéril sem solo (rocha nua, duna, lava), iniciada por espécies pioneiras resistentes (líquens, musgos). Na <b>secundária</b>, ocorre em área já ocupada que sofreu distúrbio (queimada, pasto abandonado), conservando solo e banco de sementes — por isso é mais rápida.</p>' +
        '<div class="exemplo"><b>Do pioneiro ao clímax:</b> aumentam a biodiversidade, o número de nichos e a biomassa total. Em contrapartida, cai a <b>PPL (Produtividade Primária Líquida)</b>: numa floresta madura (clímax), quase toda a matéria orgânica produzida na fotossíntese (PPB) é consumida pela própria respiração da comunidade (R).</div>',
      guarde: 'Epífita (bromélia/orquídea) NÃO é parasita: usa a árvore só como suporte para alcançar luz (inquilinismo). Parasita vegetal é cipó-chumbo ou erva-de-passarinho.'
    },
    {
      titulo: 'Impactos ambientais e biomas brasileiros',
      html: '<p>Quatro impactos ambientais dominam as questões de Ecologia no ENEM. Memorize o mecanismo exato de cada um:</p>' +
        '<ul><li><b>Eutrofização:</b> excesso de nutrientes (N e P de esgoto doméstico ou fertilizantes) na água → explosão de algas e cianobactérias (floração) → bloqueio de luz no fundo + morte de organismos → multiplicação de <b>bactérias aeróbias decompositoras</b> → aumento da <b>DBO</b> e colapso do oxigênio dissolvido → mortandade de peixes.</li>' +
        '<li><b>Magnificação trófica (bioacumulação):</b> substâncias não biodegradáveis e lipossolúveis (mercúrio, DDT, dioxinas, metais pesados) não são eliminadas e se acumulam em concentrações crescentes a cada nível da cadeia, atingindo o pico nos <b>consumidores de topo</b>.</li>' +
        '<li><b>Efeito estufa × Camada de ozônio:</b> o efeito estufa é natural e essencial, agravado por CO₂, CH₄ e N₂O, que retêm <b>radiação infravermelha (calor)</b> emitida pela Terra. A destruição da camada de ozônio (O₃ estratosférico) é causada por gases <b>CFCs</b> e aumenta a entrada de <b>radiação UV</b>.</li>' +
        '<li><b>Chuva ácida:</b> óxidos ácidos (SO₂, SO₃ e NOₓ de combustíveis fósseis) reagem com água formando H₂SO₄ e HNO₃, acidificando solos e lagos e corroendo monumentos de calcário (CaCO₃).</li></ul>' +
        '<table class="tab"><tr><th>Bioma</th><th>Marca ecológica cobrada no ENEM</th></tr>' +
        '<tr><td><b>Amazônia</b></td><td>Floresta latifoliada densa, alta pluviosidade, rios voadores; solo pobre mantido pela ciclagem rápida da serapilheira</td></tr>' +
        '<tr><td><b>Cerrado</b></td><td>Savana mais biodiversa; solo ácido rico em alumínio; árvores tortuosas, casca grossa (súber), raízes profundas e adaptação ao fogo natural</td></tr>' +
        '<tr><td><b>Caatinga</b></td><td>Clima semiárido; xeromorfismo: folhas reduzidas a espinhos, cutícula espessa, caules armazenadores de água e caducifolia na seca</td></tr>' +
        '<tr><td><b>Mata Atlântica</b></td><td>Altíssimo endemismo e grande fragmentação urbana/agrícola (hotspot de biodiversidade)</td></tr>' +
        '<tr><td><b>Pantanal</b></td><td>Planície de inundação sazonal (pulso de cheia e seca) que regula a biodiversidade e a ciclagem de nutrientes</td></tr>' +
        '<tr><td><b>Pampa</b></td><td>Campos sulinos com gramíneas; ameaçado por arenização devido ao sobrepastoreio e monoculturas</td></tr></table>',
      guarde: 'Não misture efeito estufa (CO₂/CH₄ + infravermelho) com camada de ozônio (CFC + radiação UV). Na eutrofização, quem esgota o O₂ são as bactérias aeróbias, não as algas vivas.'
    }
  ],

  dica: {
    itens: [
      ['Eutrofização em 4 passos', 'Nutrientes (N/P) → floração de algas → decomposição por bactérias aeróbias → queda de O₂ dissolvido. Se a alternativa culpar as algas vivas por "consumirem todo o O₂ de dia", descarte.'],
      ['Controle biológico = sem veneno', 'Introduzir predador natural, parasitoide ou patógeno específico reduz a praga sem contaminar lençol freático nem provocar bioacumulação na cadeia.'],
      ['Solo amazônico engana', 'A floresta é exuberante, mas o solo é raso e pobre: a fertilidade está na reciclagem rápida da matéria orgânica (serapilheira). Desmatou, empobreceu rapidamente.'],
      ['Inversão térmica não é efeito estufa', 'Inversão térmica é fenômeno meteorológico local (ar frio preso abaixo do ar quente no inverno), concentrando poluentes junto ao solo nas grandes cidades.']
    ],
    mnemonico: 'Fito gera, bactéria consome, topo acumula.',
    mnemonicoNota: 'Fitoplâncton inicia a cadeia aquática; bactérias aeróbias derrubam o O₂ na eutrofização; consumidores de topo concentram metais pesados e pesticidas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em uma bacia hidrográfica impactada pelo garimpo ilegal de ouro, o mercúrio metálico liberado na água sofre metilação por microrganismos, transformando-se em metilmercúrio — substância altamente tóxica, lipossolúvel e de difícil eliminação pelos organismos. Pesquisadores mediram a concentração média desse composto em quatro organismos de uma mesma cadeia alimentar local:</p>' +
          '<table class="q-tab"><tr><th>Organismo</th><th>Hábito alimentar</th><th>Metilmercúrio (ppm)</th></tr>' +
          '<tr><td>Algas microscópicas</td><td>Autótrofo fotossintetizante</td><td>0,02</td></tr>' +
          '<tr><td>Zooplâncton</td><td>Alimenta-se de algas</td><td>0,18</td></tr>' +
          '<tr><td>Peixes herbívoros</td><td>Alimenta-se de algas e zooplâncton</td><td>1,40</td></tr>' +
          '<tr><td>Peixes piscívoros (tucunaré)</td><td>Alimenta-se de outros peixes</td><td>9,80</td></tr></table>' +
          '<p>Com base nos dados apresentados, o fenômeno ecológico responsável pelos maiores teores de metilmercúrio nos peixes piscívoros e em populações humanas ribeirinhas que deles se alimentam é a</p>',
        alternativas: {
          A: 'eutrofização artificial, causada pelo excesso de sais minerais na água.',
          B: 'sucessão ecológica secundária, decorrente da eliminação dos produtores.',
          C: 'amensalismo aquático, promovido pela liberação de toxinas pelas algas.',
          D: 'magnificação trófica, devido ao acúmulo progressivo ao longo da cadeia alimentar.',
          E: 'desnitrificação biológica, resultante da ação de bactérias anaeróbias no sedimento.'
        },
        correta: 'D'
      },
      passos: [
        'Observe a tabela: a concentração sobe quase 500 vezes das algas (0,02 ppm) até o peixe piscívoro (9,80 ppm).',
        'Repare nas propriedades químicas citadas: <b>lipossolúvel e de difícil eliminação</b> — marca registrada de poluentes cumulativos.',
        'Como cada consumidor ingere grande quantidade de biomassa do nível anterior sem excretar o poluente, a concentração aumenta a cada nível trófico: isso é <b>magnificação trófica</b> (ou biomagnificação).'
      ],
      atalho: 'Poluente lipossolúvel/não biodegradável (Hg, DDT, Pb) + concentração subindo na cadeia = magnificação trófica, sempre máxima no topo.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Para reduzir custos com fertilizantes químicos nitrogenados e minimizar a contaminação de lençóis freáticos por nitratos, uma cooperativa agrícola passou a adotar o sistema de adubação verde, intercalando o plantio de milho com o cultivo de feijão-de-porco e mucuna-preta (plantas da família das leguminosas). Após alguns ciclos, verificou-se aumento expressivo da fertilidade do solo e da produtividade do milho.</p><p>O benefício ecológico dessa prática agrícola fundamenta-se na</p>',
        alternativas: {
          A: 'absorção direta de gás nitrogênio atmosférico pelas folhas das leguminosas.',
          B: 'associação mutualística entre raízes de leguminosas e bactérias fixadoras de nitrogênio.',
          C: 'conversão de nitratos do solo em nitrogênio gasoso por fungos decompositores.',
          D: 'liberação de oxigênio pelas raízes das leguminosas, que elimina bactérias nitrificantes.',
          E: 'competição interespecífica que impede o milho de consumir os sais minerais do solo.'
        },
        correta: 'B'
      },
      passos: [
        'Identifique o grupo vegetal no texto: <b>leguminosas</b> (feijão, soja, ervilha, mucuna, feijão-de-porco).',
        'Plantas NÃO conseguem absorver N₂ diretamente do ar (elimina A).',
        'Nas raízes das leguminosas há nódulos com bactérias do gênero <b><i>Rhizobium</i></b> em relação de <b>mutualismo</b>: elas fixam N₂ em compostos nitrogenados assimiláveis, enriquecendo o solo naturalmente.',
        'Converter nitrato em N₂ gasoso (C) seria desnitrificação, que empobrece o solo.'
      ],
      atalho: 'Leguminosa + rotação de culturas / adubação verde no ENEM quase sempre aponta para fixação biológica de N₂ por bactérias mutualísticas (Rhizobium).'
    }
  ],

  pegadinhas: [
    ['Achar que a Floresta Amazônica é o "pulmão do mundo"', 'Uma floresta em clímax consome na própria respiração quase todo o O₂ que produz na fotossíntese (PPB ≈ R). Quem gera a maior fração do saldo líquido de O₂ atmosférico é o fitoplâncton marinho. A Amazônia é crucial como estoque de carbono, biodiversidade e regulação climática/chuvas.'],
    ['Culpar o CO₂ pelo buraco na camada de ozônio', 'São fenômenos distintos: CO₂, CH₄ e N₂O intensificam o efeito estufa (radiação infravermelha); CFCs e compostos halogenados destroem o ozônio estratosférico (radiação UV).'],
    ['Confundir epifitismo (inquilinismo) com parasitismo', 'Orquídeas e bromélias sobre galhos altos apenas buscam luminosidade e fazem sua própria fotossíntese (+ / 0). Já plantas holoparasitas (cipó-chumbo) introduzem haustórios no floema para roubar seiva (+ / −).'],
    ['Dizer que na eutrofização as algas sufocam os peixes consumindo todo o O₂ durante o dia', 'De dia, algas vivas fazem fotossíntese e liberam O₂. O colapso do oxigênio acontece principalmente quando o excesso de matéria orgânica (esgoto e algas mortas) alimenta uma explosão de bactérias aeróbias decompositoras.']
  ],
  checagem: [
    'A questão fala de energia (unidirecional, nunca inverte) ou de matéria/poluente (recicla ou bioacumula)?',
    'No impacto ambiental descrito, qual é o agente químico e qual é o processo biológico envolvido?',
    'Na relação ecológica, quem ganha (+), quem perde (−) e quem fica indiferente (0)?',
    'Se envolve bioma brasileiro, quais adaptações das plantas entregam o clima e o solo daquela região?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma área de cultivo orgânico de hortaliças, produtores enfrentavam perdas severas causadas por infestações de pulgões, insetos sugadores de seiva. Em vez de pulverizar inseticidas sintéticos de amplo espectro, a equipe técnica introduziu populações de joaninhas nativas (<i>Cycloneda sanguinea</i>), que se alimentam ativamente dos pulgões, reduzindo a praga a níveis toleráveis sem afetar abelhas polinizadoras nem contaminar os alimentos.</p><p>A estratégia adotada pelos produtores corresponde ao controle biológico fundamentado na relação ecológica de</p>',
      alternativas: {
        A: 'predatismo, reduzindo a população da praga sem promover bioacumulação de agrotóxicos.',
        B: 'mutualismo obrigatório, garantindo a sobrevivência exclusiva das joaninhas na lavoura.',
        C: 'comensalismo, uma vez que os pulgões não sofrem prejuízo com a presença das joaninhas.',
        D: 'amensalismo, caracterizado pela secreção de toxinas vegetais que impedem o crescimento dos insetos.',
        E: 'canibalismo, pois organismos de espécies distintas consomem-se mutuamente no mesmo nicho.'
      },
      correta: 'A',
      comentario: 'A joaninha captura e devora o pulgão (espécies distintas, relação desarmônica +/− com morte imediata da presa): trata-se de predatismo aplicado como controle biológico. A grande vantagem ambiental em relação aos inseticidas sintéticos é a especificidade e a ausência de contaminação/bioacumulação. Mutualismo (B) exigiria benefício mútuo; comensalismo (C) implicaria saldo neutro para o pulgão; amensalismo (D) envolve inibição por substância química sem consumo; canibalismo (E) ocorre apenas dentro da mesma espécie.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um levantamento botânico realizado no Brasil Central descreveu uma vegetação marcada por árvores de porte médio com troncos e galhos retorcidos, casca grossa e fissurada (súber bem desenvolvido), folhas coriáceas e raízes pivotantes que podem ultrapassar dez metros de profundidade. Observou-se ainda que, após passagens periódicas de fogo na estação seca, muitas espécies rebrotam rapidamente a partir de gemas subterrâneas protegidas.</p><p>O conjunto de adaptações morfofisiológicas descrito caracteriza a flora típica do bioma</p>',
      alternativas: {
        A: 'Amazônia, adaptada à elevada umidade constante e ao sombreamento intenso do sub-bosque.',
        B: 'Mata Atlântica, moldada pela influência direta dos ventos salinos provenientes do oceano.',
        C: 'Pampa, dominado por solos encharcados permanentemente e ausência de estação seca definida.',
        D: 'Pantanal, cujas espécies dependem exclusivamente de raízes aéreas para flutuação nas cheias.',
        E: 'Cerrado, adaptado à estação seca bem definida, a solos ácidos com alto alumínio e ao fogo natural.'
      },
      correta: 'E',
      comentario: 'Casca suberosa espessa (isolante térmico contra o fogo), raízes profundas para atingir o lençol freático na estação seca, caules tortuosos associados a solos ácidos/pobres em nutrientes com alta concentração de alumínio e gemas subterrâneas de rebrota são a assinatura clássica do Cerrado. A Amazônia (A) e a Mata Atlântica (B) são florestas úmidas latifoliadas; o Pampa (C) é formado predominantemente por campos de gramíneas; o Pantanal (D) é planície alagável.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um rio urbano recebe o despejo contínuo de esgoto doméstico sem tratamento no ponto correspondente ao quilômetro 2 de seu percurso. Para avaliar o grau de poluição e a capacidade de autodepuração do corpo d\'água, técnicos ambientais monitoraram a Demanda Bioquímica de Oxigênio (DBO) e a concentração de oxigênio dissolvido (O₂) ao longo de 20 km, obtendo as curvas a seguir.</p><p>A queda acentuada da concentração de oxigênio dissolvido entre o km 2 e o km 6, evidenciada no gráfico, explica-se diretamente pela</p>',
      grafico: {
        tipo: 'line',
        suave: true,
        titulo: 'Perfil de O₂ dissolvido e DBO ao longo do rio',
        xLabel: 'Distância no curso do rio',
        yLabel: 'Concentração (mg/L)',
        x: ['0 km', '2 km (esgoto)', '4 km', '6 km', '10 km', '15 km', '20 km'],
        series: [
          { label: 'O₂ dissolvido (mg/L)', data: [8.5, 8.0, 2.2, 1.4, 3.8, 6.9, 8.2], cor: '#2A9D8F' },
          { label: 'DBO (mg/L)', data: [2.0, 18.0, 14.5, 9.0, 5.0, 2.8, 2.1], cor: '#E4572E' }
        ]
      },
      alternativas: {
        A: 'evaporação acelerada do oxigênio causada pelo aquecimento exclusivo da água no km 2.',
        B: 'interrupção completa da fotossíntese das plantas terrestres situadas nas margens do rio.',
        C: 'intensa proliferação de bactérias aeróbias que consomem oxigênio ao decompor a matéria orgânica.',
        D: 'absorção imediata de todo o oxigênio dissolvido pelos peixes carnívoros atraídos pelo esgoto.',
        E: 'conversão química espontânea do oxigênio em gás carbônico sem participação de seres vivos.'
      },
      correta: 'C',
      comentario: 'No km 2, a entrada de esgoto eleva abruptamente a carga de matéria orgânica (DBO salta de 2,0 para 18,0 mg/L). Entre o km 2 e o km 6, bactérias aeróbias decompositoras multiplicam-se rapidamente para oxidar essa matéria orgânica, consumindo o oxigênio dissolvido (que cai de 8,0 para 1,4 mg/L). À medida que a matéria orgânica é degradada (DBO cai após o km 6), a reaeração e a fotossíntese aquática restabelecem o O₂ dissolvido até o km 20. Evaporação (A) e plantas terrestres (B) não explicam o perfil acoplado à DBO.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Relatórios climáticos internacionais destacam duas frentes prioritárias para frear o aquecimento global nas próximas décadas: a substituição de usinas termelétricas movidas a carvão mineral por fontes renováveis e a captura de gás metano (CH₄) gerado em aterros sanitários e na pecuária intensiva.</p><p>O impacto positivo dessas medidas sobre o equilíbrio térmico do planeta decorre diretamente da redução de gases atmosféricos capazes de</p>',
      alternativas: {
        A: 'destruir moléculas de ozônio na estratosfera e ampliar a incidência de radiação ultravioleta.',
        B: 'absorver e reemitir parte da radiação infravermelha irradiada pela superfície terrestre.',
        C: 'reagir com o vapor d\'água das nuvens formando ácido sulfúrico em precipitações ácidas.',
        D: 'impedir a chegada da luz solar visível às folhas e paralisar a fotossíntese global.',
        E: 'bloquear a circulação das correntes marinhas profundas nos oceanos polares.'
      },
      correta: 'B',
      comentario: 'Carvão mineral (combustível fóssil) libera CO₂; aterros e fermentação entérica de ruminantes liberam CH₄. Ambos são gases de efeito estufa: deixam passar a luz solar visível, mas absorvem e reemitem parte da radiação infravermelha (calor) devolvida pela superfície da Terra, intensificando o aquecimento global. A alternativa A descreve o mecanismo dos CFCs na camada de ozônio, e a C refere-se à chuva ácida (SO₂/NOₓ) — pegadinhas clássicas do ENEM.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma área de floresta tropical desmatada há décadas foi isolada para regeneração natural. Ecólogos acompanharam o processo de sucessão ecológica secundária e mediram, em três estágios distintos, a Produtividade Primária Bruta (PPB) e a Respiração total da comunidade (R), expressas em kcal · m⁻² · ano⁻¹:</p>' +
        '<table class="q-tab"><tr><th>Estágio sucessional</th><th>PPB (kcal · m⁻² · ano⁻¹)</th><th>Respiração R (kcal · m⁻² · ano⁻¹)</th></tr>' +
        '<tr><td>Estágio I (pioneiro)</td><td>2.500</td><td>1.000</td></tr>' +
        '<tr><td>Estágio II (intermediário)</td><td>6.200</td><td>3.800</td></tr>' +
        '<tr><td>Estágio III (clímax)</td><td>8.400</td><td>8.100</td></tr></table>' +
        '<p>Analisando os valores da tabela à luz do balanço energético dos ecossistemas, conclui-se corretamente que</p>',
      alternativas: {
        A: 'o estágio III apresenta a maior taxa anual de acúmulo de nova biomassa por possuir a maior PPB.',
        B: 'no estágio I, a comunidade libera mais gás carbônico pela respiração do que fixa pela fotossíntese.',
        C: 'a produtividade primária líquida cresce continuamente do estágio I até atingir seu valor máximo no clímax.',
        D: 'no estágio III, a elevada biomassa mantida eleva a respiração, reduzindo a produtividade líquida para próximo de zero.',
        E: 'a regeneração descrita é uma sucessão primária, pois não há atividade fotossintética inicial na área.'
      },
      correta: 'D',
      comentario: 'Calculando a Produtividade Primária Líquida (PPL = PPB − R): Estágio I = 2.500 − 1.000 = 1.500; Estágio II = 6.200 − 3.800 = 2.400; Estágio III (clímax) = 8.400 − 8.100 = 300 kcal·m⁻²·ano⁻¹. Apesar de o clímax ter a maior PPB (8.400), a enorme biomassa acumulada exige altíssimo gasto respiratório (R = 8.100), fazendo a PPL cair drasticamente (PPB ≈ R) e estabilizando o estoque de biomassa. Isso refuta A e C. No estágio I, PPB > R, logo fixa mais CO₂ do que libera (refuta B). Como a área era floresta desmatada (com solo prévio), trata-se de sucessão secundária (refuta E).'
    }
  ]
};
