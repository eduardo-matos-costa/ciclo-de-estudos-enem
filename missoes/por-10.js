/* Missão · Português 10 · Educação Física: cultura corporal, mídia e TICs
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-10'] = {
  id: 'por-10',
  materia: 'por',
  titulo: 'Educação Física: cultura corporal, mídia e TICs',
  gancho: 'O corpo não é só anatomia — é linguagem, cultura e saúde. Entenda como o ENEM liga esporte, padrão estético, inclusão e cultura digital.',
  minutos: 35,

  abertura: {
    incidencia: '6,0% das questões de Linguagens (Nota 6/10 · Base TRI): questões de alto índice de acerto que protegem sua nota na TRI',
    porque: 'Na prova de Linguagens, Educação Física e Tecnologias de Informação e Comunicação (TICs) nunca cobram regras arbitrárias de arbitragem nem nomes de músculos. O ENEM avalia a leitura crítica do corpo na sociedade: a diferença entre esporte de rendimento e lazer inclusivo, os efeitos dos padrões estéticos midiáticos (vigorexia, anabolizantes, doping), o combate ao sedentarismo e o impacto das redes digitais na comunicação e nas práticas corporais.',
    estudar: [
      'Cultura corporal de movimento: esporte, jogo, dança, lutas e ginástica — o que distingue cada prática',
      'Padrão estético, mídia, corpolatria, vigorexia e riscos do doping e dos esteroides anabolizantes',
      'Esporte de rendimento (espetáculo/mercado) vs. esporte educacional, lazer e inclusão (esporte adaptado/paralímpico e gênero)',
      'Sedentarismo, diferença entre atividade física e exercício físico, e saúde pública',
      'TICs, hipertexto, linguagem digital, algoritmos e impactos das telas no cotidiano'
    ],
    formulas: [
      ['Cultura corporal', 'corpo = natureza + história + cultura (esporte, jogo, dança, lutas, ginástica)'],
      ['Jogo ≠ Esporte', 'jogo tem regras flexíveis combinadas pelo grupo; esporte tem regras oficiais institucionalizadas'],
      ['Atividade × Exercício', 'atividade física = qualquer movimento com gasto energético; exercício = planejado e estruturado'],
      ['Vigorexia', 'dismorfia muscular: busca obsessiva por hipertrofia com distorção da própria imagem corporal'],
      ['Hipertexto (TICs)', 'leitura não linear em rede, conectando textos, links, vídeos e interação em tempo real']
    ],
    napratica: 'Em questões sobre esporte adaptado ou futebol feminino, o ENEM sempre rejeita discursos assistencialistas ou estereótipos biológicos e aponta para equidade, autonomia e direito ao lazer.'
  },

  teoria: [
    {
      titulo: 'Cultura corporal de movimento: as cinco manifestações',
      html: '<p>A Educação Física contemporânea enxerga o movimento humano como <b>cultura corporal</b>: modos de brincar, dançar, lutar, exercitar-se e competir construídos historicamente em cada sociedade. O ENEM cobra com frequência o contraste entre suas cinco grandes linguagens:</p>' +
        '<table class="tab"><tr><th>Manifestação</th><th>Característica principal</th><th>Exemplo e ponto de atenção no ENEM</th></tr>' +
        '<tr><td><b>Esporte</b></td><td>Prática institucionalizada, com regras universais fixadas por federações e foco competitivo</td><td>Futebol, vôlei, atletismo — diferencia-se em esporte de rendimento, educacional e de participação/lazer</td></tr>' +
        '<tr><td><b>Jogo / Brincadeira</b></td><td>Regras flexíveis, negociadas pelos próprios participantes, com foco lúdico e adaptável ao espaço</td><td>Queimada, pega-pega, pelada de rua — valoriza criatividade e inclusão sem depender de estrutura oficial</td></tr>' +
        '<tr><td><b>Lutas</b></td><td>Enfrentamento corporal regido por regras, técnicas, táticas e código ético de respeito ao oponente</td><td>Capoeira, judô, jiu-jítsu, huka-huka indígena — <b>luta não é briga nem violência</b></td></tr>' +
        '<tr><td><b>Dança</b></td><td>Expressão rítmica, simbólica e estética do corpo em diálogo com música e identidade cultural</td><td>Samba, frevo, hip-hop, dança contemporânea — rompe padrões rígidos de corpo e gênero</td></tr>' +
        '<tr><td><b>Ginástica</b></td><td>Práticas voltadas à consciência corporal, condicionamento físico, saúde ou acrobacia</td><td>Ginástica laboral, acrobática, de condicionamento — varia entre competição e bem-estar cotidiano</td></tr></table>',
      guarde: 'Se o grupo adapta a regra na hora para todo mundo brincar, é jogo. Se segue federação, regulamento fixo e placar oficial, é esporte. E luta com regras nunca é sinônimo de violência.'
    },
    {
      titulo: 'Mídia, padrão estético, inclusão no esporte e saúde',
      html: '<p>A indústria cultural e as redes sociais frequentemente reduzem o corpo saudável a um único molde estético (magreza extrema ou hipertrofia esculpida), alimentando a <b>corpolatria</b> — o culto obsessivo à aparência. Essa pressão gera distúrbios graves:</p>' +
        '<ul><li><b>Transtornos alimentares e vigorexia:</b> enquanto anorexia e bulimia se ligam ao medo extremo de engordar, a <b>vigorexia</b> (transtorno dismórfico muscular) faz o indivíduo, mesmo muito musculoso, enxergar-se fraco ou pequeno, levando a treinos exaustivos, dietas restritivas e uso de <b>esteroides anabolizantes</b>.</li><li><b>Doping no esporte:</b> uso de substâncias ou métodos proibidos para melhorar artificialmente o desempenho. Viola o <i>fair play</i> (jogo limpo), fere a isonomia da competição e provoca sérios riscos cardiovasculares, hepáticos e hormonais.</li></ul>' +
        '<p>No campo dos direitos sociais, o ENEM contrapõe o <b>esporte de alto rendimento</b> (espetacularizado, excludente, movido por recordes e patrocínios) ao <b>esporte educacional e de lazer</b> (inclusivo e voltado à cidadania). Dois temas aparecem com frequência:</p>' +
        '<ul><li><b>Esporte adaptado e paralímpico:</b> adapta regras, espaços ou equipamentos (como bola com guizo no futebol de 5, quadra menor no vôlei sentado ou próteses esportivas) para garantir protagonismo, autonomia e rendimento de pessoas com deficiência — sem paternalismo.</li><li><b>Gênero no esporte:</b> no Brasil, o futebol feminino chegou a ser proibido por lei entre 1941 e 1979. Hoje, o debate envolve equidade salarial, cobertura midiática justa e superação de preconceitos que rotulam modalidades como "masculinas" ou "femininas".</li></ul>' +
        '<div class="exemplo"><b>Atividade física × Exercício físico:</b> caminhar até a escola, subir escadas ou cuidar do jardim são <b>atividades físicas</b> (qualquer movimento que eleva o gasto energético). Corrida planejada ou musculação com volume e frequência definidos são <b>exercícios físicos</b>. Ambos combatem o <b>sedentarismo</b>, fator de risco para hipertensão, diabetes tipo 2 e doenças cardiovasculares — e dependem também de políticas públicas (praças seguras, ciclovias e tempo livre).</div>',
      guarde: 'Saúde não é sinônimo de corpo padronizado por filtros de rede social; e combater o sedentarismo envolve tanto hábitos individuais quanto acesso urbano a espaços de lazer.'
    },
    {
      titulo: 'TICs, linguagem digital e cultura contemporânea',
      html: '<p>As <b>Tecnologias de Informação e Comunicação (TICs)</b> transformaram radicalmente como lemos, nos comunicamos e nos movimentamos:</p>' +
        '<ul><li><b>Hipertexto e multimodalidade digital:</b> na internet, a leitura deixa de ser apenas linear (do início ao fim da página) e passa a ser em rede, integrando texto verbal, áudio, vídeo, links, emojis e comentários — exigindo do leitor <b>letramento digital</b> e checagem crítica de fontes.</li><li><b>Redes sociais e algoritmos:</b> ampliam a participação e permitem que grupos antes invisibilizados produzam conteúdo próprio, mas também criam <b>bolhas informacionais</b>, aceleram a desinformação (<i>fake news</i>) e reforçam comparações estéticas constantes.</li><li><b>Corpo e telas:</b> o tempo excessivo em dispositivos móveis pode ampliar o comportamento sedentário e distúrbios do sono; ao mesmo tempo, aplicativos de monitoramento, plataformas de treino e jogos ativos (<i>exergames</i>) mostram que a tecnologia pode mediar práticas corporais — desde que usada com senso crítico e sem substituir a vivência presencial.</li><li><b>Exclusão digital:</b> o acesso desigual à banda larga e a equipamentos reproduz desigualdades educacionais e de cidadania, tornando a inclusão digital um direito social contemporâneo.</li></ul>',
      guarde: 'O ENEM não demoniza nem idolatra as TICs: ele cobra o olhar equilibrado que reconhece novas formas de participação e leitura, mas identifica desigualdades de acesso, bolhas e excessos.'
    }
  ],

  dica: {
    itens: [
      ['Fugir de soluções individualistas no sedentarismo', 'Quando a questão trata de sedentarismo ou acesso ao lazer, desconfie de alternativas que culpam apenas a "falta de força de vontade". O ENEM valoriza políticas públicas, espaços urbanos seguros e democratização do lazer.'],
      ['Esporte paralímpico ≠ terapia ou caridade', 'Pessoas com deficiência praticam esporte adaptado com técnica, tática e protagonismo. Elimine alternativas com tom paternalista ("superação milagrosa" ou "mera distração assistencial").'],
      ['Atenção às palavras-chave de vigorexia e corpolatria', 'Obsessão por músculos, distorção da autoimagem, filtros digitais e busca por resultados rápidos com anabolizantes apontam para padrões estéticos midiáticos e riscos à saúde.'],
      ['TICs na prova = prática social de linguagem', 'O ENEM não cobra programação nem hardware: cobra como o hipertexto, as redes sociais e a linguagem digital remodelam a leitura, a escrita, a participação cidadã e a vida cotidiana.']
    ],
    mnemonico: 'JE-LuDaGi: Jogo, Esporte, Lutas, Dança e Ginástica.',
    mnemonicoNota: 'As cinco grandes práticas da cultura corporal de movimento cobradas em Linguagens.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em muitas escolas e projetos comunitários, professores propõem o <i>goalball</i> — modalidade paralímpica criada para atletas com deficiência visual, jogada com uma bola que possui guizos internos e com todos os participantes vendados — também em turmas com estudantes videntes, mantendo as vendas nos olhos para equalizar as condições de jogo.</p><p>A inserção dessa prática esportiva no ambiente escolar contribui principalmente para</p>',
        alternativas: {
          A: 'selecionar precocemente atletas de alto rendimento para competições internacionais.',
          B: 'substituir todas as modalidades coletivas tradicionais por atividades sem regras definidas.',
          C: 'promover a inclusão e a empatia, deslocando o foco da limitação corporal para a equidade e o protagonismo nas práticas esportivas.',
          D: 'comprovar que esportes adaptados dispensam estratégias táticas e preparação física.',
          E: 'reforçar a separação entre estudantes com e sem deficiência durante as aulas de Educação Física.'
        },
        correta: 'C'
      },
      passos: [
        'Leia o propósito da dinâmica: todos jogam vendados, em igualdade de condições, vivenciando uma modalidade concebida a partir das potencialidades auditivas e táteis.',
        'Na escola, o esporte educacional prioriza <b>inclusão, equidade e respeito à diversidade</b>, desconstruindo o olhar capacitista.',
        'Elimine: não visa seleção de elite (A), o <i>goalball</i> tem regras oficiais rígidas e alta exigência tática (B e D são falsas) e a proposta integra — não separa — os estudantes (E).'
      ],
      atalho: 'Esporte adaptado na escola = inclusão, equidade de participação e valorização de diferentes percepções corporais.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Diferentemente de um livro impresso tradicional, lido em sequência da primeira à última página, um portal informativo digital organiza seus conteúdos em blocos interconectados por <i>links</i>, infográficos interativos, áudios e caixas de comentários, permitindo que cada leitor construa seu próprio percurso de leitura.</p><p>Essa característica estrutural da leitura em ambiente digital define o conceito de</p>',
        alternativas: {
          A: 'hipertexto, que promove a leitura não linear e articula múltiplas linguagens em rede.',
          B: 'monolinguismo, que elimina recursos audiovisuais para preservar a escrita formal.',
          C: 'analfabetismo funcional, que impede o usuário de escolher caminhos de navegação.',
          D: 'oralidade primária, que dispensa qualquer suporte tecnológico ou registro escrito.',
          E: 'cânone literário, que fixa uma única ordem obrigatória de interpretação do texto.'
        },
        correta: 'A'
      },
      passos: [
        'Sublinhe as marcas-chave do enunciado: "blocos interconectados por links", "infográficos, áudios e comentários" e "próprio percurso de leitura" (não linearidade).',
        'Esse arranjo em rede é a definição exata de <b>hipertexto</b> nas TICs.',
        'As demais alternativas contradizem o enunciado: falam em eliminar recursos audiovisuais (B), impedir escolhas (C), dispensar escrita (D) ou fixar ordem única (E).'
      ],
      atalho: 'Links + leitura não linear + múltiplas mídias integradas = hipertexto.'
    }
  ],

  pegadinhas: [
    ['Confundir luta com violência', 'Lutas (capoeira, judô, boxe, huka-huka) têm regras, ética, proteção e respeito mútuo. Alternativas que tratam lutas na escola como estímulo à agressividade são distratores clássicos.'],
    ['Achar que atividade física só acontece dentro da academia', 'A OMS e o ENEM diferenciam atividade física (qualquer deslocamento ou movimento ativo no dia a dia) de exercício físico (treino planejado). Ambas trazem ganhos reais à saúde.'],
    ['Confundir vigorexia com estilo de vida saudável', 'Treinar de modo equilibrado promove saúde; já a vigorexia é um transtorno psíquico de distorção da autoimagem que leva ao excesso lesivo e frequentemente ao uso perigoso de anabolizantes.'],
    ['Reduzir as TICs à ideia de que a internet "destruiu a escrita"', 'A escrita em redes sociais usa abreviações e multimodalidade adequadas ao suporte digital — o que caracteriza variação e adaptação de linguagem, e não "morte da língua".']
  ],

  checagem: [
    'Qual a diferença entre esporte institucionalizado e jogo/brincadeira popular?',
    'Por que a vigorexia e o doping estão ligados à pressão por desempenho e padrões estéticos midiáticos?',
    'Como diferenciar atividade física de exercício físico ao analisar o sedentarismo?',
    'O que caracteriza o hipertexto e quais oportunidades e desafios as TICs trazem para a cidadania?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma praça de bairro, crianças e adolescentes organizam uma partida de "golzinho" usando chinelos como traves, reduzindo o número de jogadores para três de cada lado e combinando que "bola na árvore vale escanteio" para que os mais novos também consigam participar sem dificuldades.</p><p>Considerando as manifestações da cultura corporal de movimento, essa prática caracteriza-se como jogo, e não como esporte institucionalizado, porque</p>',
      alternativas: {
        A: 'exige arbitragem filiada a uma federação nacional para validar o placar.',
        B: 'impõe critérios rígidos de seleção física que excluem participantes iniciantes.',
        C: 'depende de patrocínio comercial e transmissão midiática para acontecer.',
        D: 'apresenta regras flexíveis, construídas e adaptadas pelos próprios participantes conforme o espaço e o grupo.',
        E: 'elimina qualquer dimensão cooperativa em favor da busca profissional por recordes.'
      },
      correta: 'D',
      comentario: 'No jogo (brincadeira/pelada), as regras são maleáveis e renegociadas pelo grupo para adaptar-se ao espaço e incluir os participantes. Já o esporte institucionalizado segue regulamentos fixos e universais definidos por federações (A, B, C e E).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Observe o quadro comparativo elaborado com base em orientações da Organização Mundial da Saúde (OMS) sobre comportamento ativo e saúde populacional:</p><table class="q-tab"><tr><th>Conceito</th><th>Definição</th><th>Exemplos cotidianos</th></tr><tr><td><b>Atividade física</b></td><td>Qualquer movimento produzido pelos músculos esqueléticos que eleve o gasto energético acima do repouso</td><td>Caminhar até o trabalho, pedalar como transporte, subir escadas, dançar em casa</td></tr><tr><td><b>Exercício físico</b></td><td>Subcategoria planejada, estruturada e repetitiva, com objetivo de manter ou melhorar a aptidão física</td><td>Treino de corrida com planilhas, musculação orientada, aulas regulares de natação</td></tr><tr><td><b>Comportamento sedentário</b></td><td>Atividades realizadas sentado ou deitado com baixíssimo gasto energético em vigília</td><td>Longos períodos contínuos diante de telas no trabalho, no estudo ou no lazer</td></tr></table><p>A partir das informações do quadro, uma estratégia eficaz de saúde pública para combater o sedentarismo na população urbana consiste em</p>',
      alternativas: {
        A: 'restringir o conceito de vida ativa apenas aos adultos matriculados em academias particulares.',
        B: 'integrar políticas urbanas que estimulem deslocamentos ativos e espaços públicos de lazer à oferta acessível de exercícios orientados.',
        C: 'substituir toda prática esportiva comunitária por programas televisivos de acompanhamento nutricional.',
        D: 'condicionar a prevenção de doenças crônicas exclusivamente ao treinamento de atletas de alto rendimento.',
        E: 'desconsiderar caminhadas e deslocamentos de bicicleta por não possuírem caráter competitivo.'
      },
      correta: 'B',
      comentario: 'Como o quadro mostra que toda atividade física cotidiana já combate o comportamento sedentário, políticas públicas eficazes ampliam tanto a cidade ativa (calçadas, ciclovias, praças) quanto o acesso democrático a exercícios orientados. A e E restringem erroneamente o movimento ativo a academias ou competições.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Impulsionado por perfis digitais que exibem corpos altamente musculosos e editados por filtros, cresce entre adolescentes e jovens adultos um quadro de insatisfação crônica com a própria aparência: mesmo apresentando elevada massa muscular, o praticante se enxerga "pequeno demais", treina até a exaustão, isola-se socialmente para cumprir dietas rígidas e recorre a esteroides anabolizantes sem prescrição médica.</p><p>O fenômeno descrito evidencia uma contradição contemporânea das práticas corporais associada à</p>',
      alternativas: {
        A: 'democratização da saúde preventiva por meio da automedicação orientada por influenciadores.',
        B: 'valorização da diversidade de biotipos humanos nas campanhas publicitárias de bem-estar.',
        C: 'eliminação da influência da mídia na construção da autoimagem dos jovens.',
        D: 'ausência de riscos físicos no consumo indiscriminado de substâncias hormonais sintéticas.',
        E: 'vigorexia, na qual a busca obsessiva por um padrão estético midiático compromete a saúde física e mental.'
      },
      correta: 'E',
      comentario: 'O quadro descreve com precisão a vigorexia (dismorfia muscular): o indivíduo distorce a própria imagem corporal sob pressão de padrões estéticos idealizados e coloca a saúde em risco com excesso de treino e anabolizantes. As demais opções invertem os efeitos descritos.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Entre 1941 e 1979, um decreto-lei vigente no Brasil proibiu formalmente as mulheres de praticar esportes considerados "incompatíveis com as condições de sua natureza", incluindo o futebol, o rúgbi e as lutas. Mesmo décadas após a revogação da norma, atletas brasileiras ainda enfrentam disparidades de financiamento, estrutura de treinamento e visibilidade midiática em comparação às ligas masculinas.</p><p>A análise desse processo histórico permite compreender que as desigualdades de gênero no esporte brasileiro decorrem sobretudo de</p>',
      alternativas: {
        A: 'construções socioculturais e barreiras institucionais históricas que limitaram o acesso e o reconhecimento das mulheres nas modalidades esportivas.',
        B: 'impedimentos biológicos definitivos que tornam o organismo feminino incapaz de praticar esportes coletivos.',
        C: 'falta de interesse espontâneo das mulheres pela prática esportiva ao longo do século XX.',
        D: 'igualdade plena de investimentos que já garantia visibilidade equivalente desde a década de 1940.',
        E: 'proibições restritas exclusivamente ao futebol amador praticado fora dos centros urbanos.'
      },
      correta: 'A',
      comentario: 'O texto mostra que a exclusão feminina foi imposta legal e culturalmente durante quase quatro décadas, deixando heranças estruturais de menor investimento e visibilidade — descartando explicações deterministas biológicas (B) ou de "falta de interesse" (C).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>As plataformas digitais de redes sociais utilizam algoritmos de recomendação projetados para maximizar o tempo de permanência dos usuários diante das telas. Ao priorizar postagens que confirmam opiniões prévias ou despertam emoções intensas, esses sistemas tendem a agrupar internautas em nichos fechados, ao mesmo tempo em que ampliam o alcance de criadores independentes que antes não tinham voz na mídia tradicional.</p><p>De acordo com o texto, o impacto das TICs na esfera pública contemporânea caracteriza-se por uma tensão entre</p>',
      alternativas: {
        A: 'o fim definitivo da produção de conteúdo independente e a neutralidade absoluta dos algoritmos.',
        B: 'a eliminação completa da exclusão digital e a volta obrigatória à leitura impressa linear.',
        C: 'a ampliação de vozes em circulação e o risco de polarização em bolhas informacionais moldadas pela lógica de engajamento.',
        D: 'o bloqueio técnico ao compartilhamento de opiniões e a redução do tempo médio de conexão dos jovens.',
        E: 'a substituição da linguagem verbal por códigos matemáticos inacessíveis ao público geral.'
      },
      correta: 'C',
      comentario: 'O texto apresenta os dois lados simultâneos das TICs: por um lado, democratizam a fala permitindo criadores independentes; por outro, os algoritmos de engajamento criam nichos fechados (bolhas informacionais) que reforçam vieses e polarização. A alternativa A cai na pegadinha da "neutralidade absoluta dos algoritmos".'
    }
  ]
};
