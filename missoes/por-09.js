/* Missão · Português 09 · Artes: arte contemporânea, vanguardas e patrimônio
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-09'] = {
  id: 'por-09',
  materia: 'por',
  titulo: 'Artes: arte contemporânea, vanguardas e patrimônio',
  gancho: 'Do urinol de Duchamp aos Parangolés de Oiticica e ao ofício das baianas de acarajé: por que a arte saiu da moldura e invadiu a rua e o corpo.',
  minutos: 40,

  abertura: {
    incidencia: '10,0% das questões de Linguagens (Nota 10/10 · Núcleo): presença garantida em toda edição do ENEM',
    porque: 'A prova não pede decoreba de datas de quadros nem biografia de pintores. Ela cobra a <b>virada de chave estética</b>: como as vanguardas do século XX romperam o realismo acadêmico, por que a arte contemporânea desloca o foco da técnica para o conceito e para a participação do público, e como música, teatro, dança e patrimônio cultural constroem memória e identidade no Brasil.',
    estudar: [
      'As cinco vanguardas europeias (Cubismo, Futurismo, Expressionismo, Dadaísmo e Surrealismo) e o que cada uma rompeu',
      'Arte contemporânea: ready-made, instalação, performance, intervenção urbana/grafite e participação do público',
      'Neoconcretismo brasileiro: Lygia Clark e Hélio Oiticica transformando o espectador em coautor',
      'Música, teatro (Teatro do Oprimido) e dança contemporânea como linguagens críticas e inclusivas',
      'Patrimônio cultural brasileiro (IPHAN): diferença entre patrimônio material e imaterial'
    ],
    formulas: [
      ['Ready-made (Duchamp)', 'objeto industrial comum deslocado para o contexto artístico por escolha conceitual'],
      ['Instalação × Performance', 'instalação = ambiente imersivo no espaço; performance = ação efêmera centrada no corpo'],
      ['Parangolés / Bichos', 'Oiticica e Lygia Clark: a obra só se completa quando o público veste, toca ou manipula'],
      ['Teatro do Oprimido', 'Augusto Boal: o "espect-ator" rompe a passividade e intervém na cena para ensaiar mudanças reais'],
      ['Patrimônio imaterial', 'saberes, ofícios, festas, danças e rituais vivos — não precisa ser prédio nem monumento']
    ],
    napratica: 'Quando o texto da prova descreve uma obra feita com objetos descartados, uma intervenção na praça ou um espetáculo sem palco tradicional, a resposta quase sempre aponta para a aproximação entre arte e cotidiano e para a quebra da contemplação passiva.'
  },

  teoria: [
    {
      titulo: 'Vanguardas europeias: a ruptura com o padrão acadêmico',
      html: '<p>No início do século XX, diante da fotografia, da industrialização acelerada, da psicanálise e da Primeira Guerra Mundial, a arte europeia abandonou o compromisso de imitar fielmente a realidade (mimetismo acadêmico). Cada vanguarda propôs um modo próprio de reinventar o olhar:</p>' +
        '<table class="tab"><tr><th>Vanguarda</th><th>Ideia central</th><th>Marcas estéticas</th><th>Nomes-chave</th></tr>' +
        '<tr><td><b>Cubismo</b></td><td>Desconstruir a perspectiva renascentista única</td><td>Geometrização, fragmentação de planos, vários pontos de vista ao mesmo tempo, colagem</td><td>Pablo Picasso, Georges Braque</td></tr>' +
        '<tr><td><b>Futurismo</b></td><td>Celebrar a velocidade, a máquina e a vida urbana</td><td>Linhas de força, dinamismo, ruptura radical com museus e tradições do passado</td><td>Filippo Marinetti, Umberto Boccioni</td></tr>' +
        '<tr><td><b>Expressionismo</b></td><td>Exteriorizar angústia, dor e subjetividade intensa</td><td>Distorção proposital de formas, cores fortes e contrastantes, crítica social e existencial</td><td>Edvard Munch, Ernst Kirchner (no Brasil: Anita Malfatti, Lasar Segall)</td></tr>' +
        '<tr><td><b>Dadaísmo</b></td><td>Antiarte: ironizar a razão burguesa e a guerra</td><td>Acaso, nonsense, colagens provocativas, <i>ready-made</i>, questionamento do que é arte</td><td>Tristan Tzara, Marcel Duchamp</td></tr>' +
        '<tr><td><b>Surrealismo</b></td><td>Libertar o inconsciente e o universo dos sonhos</td><td>Associações insólitas, automatismo psíquico, fusão entre real e onírico (influência de Freud)</td><td>André Breton, Salvador Dalí, René Magritte</td></tr></table>' +
        '<div class="exemplo"><b>No Brasil:</b> as vanguardas não foram copiadas mecanicamente. Na Semana de Arte Moderna de 1922 e no Movimento Antropofágico (Tarsila do Amaral, Oswald de Andrade), artistas "devoraram" técnicas modernas europeias para digeri-las com temas, cores e culturas brasileiras.</div>',
      guarde: 'Cubismo = geometria e múltiplos ângulos; Futurismo = máquina e velocidade; Expressionismo = deformação subjetiva/dor; Dadaísmo = provocação/antiarte; Surrealismo = sonho e inconsciente.'
    },
    {
      titulo: 'Arte contemporânea: do museu fechado à rua e à participação',
      html: '<p>A partir da segunda metade do século XX, a arte contemporânea levou adiante a provocação iniciada pelo <b>ready-made</b> de Marcel Duchamp — que em 1917 assinou um urinol industrial (<i>A Fonte</i>), mostrando que a <b>ideia (conceito)</b> e o deslocamento de contexto podem definir uma obra tanto quanto a habilidade manual.</p>' +
        '<ul><li><b>Instalação:</b> obra tridimensional que ocupa e transforma um ambiente inteiro; o visitante não olha "de fora", ele entra e percorre o espaço com vários sentidos.</li><li><b>Performance e happening:</b> linguagens efêmeras que usam o <b>corpo do artista</b> (e muitas vezes do público) em ações ao vivo, sem obrigação de gerar um objeto permanente para venda.</li><li><b>Intervenção urbana e grafite:</b> a cidade vira suporte. O grafite, o muralismo e as intervenções em praças e fachadas democratizam o acesso à arte, ressignificam espaços degradados e dialogam com questões sociais (como nos murais de Os Gêmeos e Eduardo Kobra).</li><li><b>Interação com o público:</b> no Brasil, o Neoconcretismo abriu caminho mundial ao propor obras participativas — os <i>Bichos</i> articuláveis de <b>Lygia Clark</b> e os <i>Parangolés</i> (capas coloridas feitas para serem vestidas e dançadas) de <b>Hélio Oiticica</b> transformaram o espectador passivo em cocriador.</li></ul>' +
        '<div class="alerta"><b>Atenção:</b> arte efêmera ou interativa não significa "falta de rigor" nem "desvalorização da arte". Significa deslocar a experiência estética do objeto comercializável para o encontro vivo entre obra, espaço e público.</div>',
      guarde: 'Na arte contemporânea, a obra deixa a parede e o pedestal: ela pode ser conceito, corpo, ambiente ou rua — e frequentemente só existe por inteiro com a participação do público.'
    },
    {
      titulo: 'Música, teatro, dança e patrimônio cultural brasileiro',
      html: '<p>O ENEM trata as artes cênicas, musicais e o patrimônio como expressões vivas de memória, resistência e diversidade cultural:</p>' +
        '<ul><li><b>Música brasileira:</b> marcada pelo hibridismo entre matrizes africanas, indígenas e europeias. Do samba e do choro à Bossa Nova, Tropicália (antropofagia sonora unindo guitarra elétrica e ritmos regionais), Manguebeat (Chico Science misturando maracatu, rock e hip-hop em Recife) e rap/funk das periferias, a canção atua como crônica social e afirmação identitária.</li><li><b>Teatro:</b> além do palco italiano tradicional, a prova valoriza o <b>Teatro do Oprimido</b> (criado por Augusto Boal), no qual o público deixa de ser plateia passiva e torna-se <b>"espect-ator"</b>, subindo à cena para propor saídas a conflitos sociais reais.</li><li><b>Dança:</b> a <b>dança contemporânea</b> rompe o virtuosismo rígido e o padrão corporal único do balé clássico, acolhendo corpos diversos, movimentos cotidianos, improvisação e crítica social; já as danças populares (frevo, maracatu, carimbó, samba de roda) preservam vínculos comunitários.</li></ul>' +
        '<table class="tab"><tr><th>Tipo de patrimônio (IPHAN)</th><th>O que protege</th><th>Exemplos no Brasil</th></tr>' +
        '<tr><td><b>Patrimônio material</b></td><td>Bens tangíveis (imóveis, conjuntos urbanos, monumentos, sítios arqueológicos, acervos)</td><td>Centro Histórico de Ouro Preto, Olinda, Brasília, Parque Nacional Serra da Capivara</td></tr>' +
        '<tr><td><b>Patrimônio imaterial</b></td><td>Práticas vivas, saberes, celebrações, formas de expressão e lugares de memória coletiva</td><td>Roda de capoeira, ofício das baianas de acarajé, frevo, Círio de Nazaré, modo artesanal de fazer queijo de Minas, arte Kusiwa (Wajãpi)</td></tr></table>',
      guarde: 'Reconhecer manifestações populares, indígenas e afro-brasileiras como patrimônio imaterial amplia a noção de cultura para além dos monumentos de "pedra e cal".'
    }
  ],

  dica: {
    itens: [
      ['Arte contemporânea = verbo de abertura', 'Desconfie de alternativas que falam em "reprodução fiel da realidade", "beleza clássica" ou "contemplação passiva". As corretas costumam usar "ressignificação", "interação", "hibridismo" e "aproximação com o cotidiano".'],
      ['Objeto comum no museu = ready-made', 'Roda de bicicleta, pá, garrafa ou cadeira retirados do uso prático para provocar reflexão sobre o conceito de arte remetem diretamente ao Dadaísmo e a Marcel Duchamp.'],
      ['Intervenção urbana é diálogo, não decoração', 'Grafite e instalações em praças não servem apenas para "embelezar" ou "esconder problemas": elas ocupam o espaço público de modo crítico e ampliam o acesso à arte fora dos museus.'],
      ['Patrimônio imaterial é dinâmico', 'Diferente de um prédio tombado que não pode ser alterado, o patrimônio imaterial é vivo e transmitido entre gerações: preservá-lo significa dar condições para que a comunidade continue praticando aquele saber.']
    ],
    mnemonico: 'CuFuExDaSu: Cubismo, Futurismo, Expressionismo, Dadaísmo, Surrealismo.',
    mnemonicoNota: 'Na ordem: geometria · máquina · dor · provocação · sonho.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em meados dos anos 1960, o artista brasileiro Hélio Oiticica criou os <i>Parangolés</i>: capas, estandartes e tendas confeccionados com tecidos, plásticos, redes e telas coloridas, inspirados nas cores, na arquitetura das favelas e no ritmo do samba da Estação Primeira de Mangueira. Diferentemente de um quadro pendurado na parede, o <i>Parangolé</i> permanece inerte em um cabide até que alguém o vista e se mova com ele.</p><p>A proposta estética dos <i>Parangolés</i> representa uma ruptura com a tradição artística convencional porque</p>',
        alternativas: {
          A: 'exige formação acadêmica prévia do visitante para decifrar a composição cromática.',
          B: 'transforma o espectador em participante ativo, integrando arte, corpo, movimento e cotidiano.',
          C: 'restringe a fruição estética ao espaço silencioso das galerias fechadas e dos museus.',
          D: 'substitui a experimentação sensorial pelo retorno rigoroso à escultura clássica grega.',
          E: 'valoriza a durabilidade comercial da obra acima da experiência coletiva de quem a manipula.'
        },
        correta: 'B'
      },
      passos: [
        'Observe a pista central do enunciado: o <i>Parangolé</i> "permanece inerte em um cabide até que alguém o vista e se mova com ele".',
        'Isso elimina a contemplação passiva tradicional: o público não fica distante olhando uma moldura — seu corpo e seu gesto completam a obra.',
        'Confira as outras: não exige formação acadêmica (A), rompe justamente o isolamento das galerias (C), afasta-se do modelo clássico (D) e prioriza a experiência viva em vez da mercadoria (E).'
      ],
      atalho: 'Lygia Clark (<i>Bichos</i>) e Hélio Oiticica (<i>Parangolés</i>) no ENEM apontam sempre para participação ativa do espectador e integração entre arte e vida.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Na década de 1970, o dramaturgo Augusto Boal desenvolveu o Teatro do Oprimido, cujo formato mais conhecido — o Teatro-Fórum — encena uma situação cotidiana de injustiça ou conflito social até o momento de crise. Em seguida, a cena recomeça e qualquer pessoa da plateia pode gritar "pare!", substituir o protagonista no palco e testar, na prática cênica, outras formas de enfrentar aquele problema.</p><p>No contexto das artes cênicas contemporâneas, o método criado por Augusto Boal caracteriza-se por</p>',
        alternativas: {
          A: 'preservar rigidamente a separação entre atores profissionais e público silencioso.',
          B: 'priorizar o entretenimento evasivo desconectado das tensões políticas e comunitárias.',
          C: 'padronizar um final único e imutável definido previamente pela censura institucional.',
          D: 'converter a plateia em sujeito ativo da cena, usando o teatro como espaço de reflexão e ensaio de transformação social.',
          E: 'restringir as encenações a textos clássicos europeus falados em registro exclusivamente erudito.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o gesto central descrito no texto: o público interrompe a cena, substitui o protagonista e testa alternativas para um conflito real.',
        'Esse conceito é o do <b>espect-ator</b>: a plateia abandona a passividade e passa a agir dramaticamente para refletir sobre a realidade social.',
        'Elimine: A diz o oposto (separa ator e plateia); B fala em evasão; C impõe final único; E restringe a clássicos eruditos.'
      ],
      atalho: 'Teatro do Oprimido = quebra da barreira palco/plateia + exercício democrático e crítico de cidadania.'
    }
  ],

  pegadinhas: [
    ['Confundir Expressionismo com Surrealismo', 'Os dois distorcem a realidade, mas por caminhos distintos: o Expressionismo exagera cores e traços para externar dor, angústia ou crítica social; o Surrealismo combina imagens insólitas ligadas ao sonho e ao inconsciente.'],
    ['Achar que arte contemporânea é "qualquer coisa sem intenção"', 'Deslocar um objeto cotidiano (<i>ready-made</i>) ou propor uma performance envolve pesquisa conceitual, escolha de contexto e provocação crítica sobre os limites da própria arte.'],
    ['Confundir grafite/intervenção urbana com ausência de linguagem artística', 'O ENEM reconhece o grafite e a arte de rua como linguagens estéticas legítimas de apropriação democrática do espaço urbano e de expressão identitária das periferias.'],
    ['Limitar patrimônio cultural a igrejas barrocas e prédios antigos', 'A Constituição de 1988 e o IPHAN consagram também o patrimônio imaterial: festas, danças, saberes culinários, línguas e ofícios tradicionais de matriz indígena, africana e popular.']
  ],

  checagem: [
    'Consigo diferenciar Cubismo, Futurismo, Expressionismo, Dadaísmo e Surrealismo por sua ideia central?',
    'Sei explicar o que é um ready-made e por que ele deslocou o foco da técnica para o conceito?',
    'Qual a diferença entre instalação, performance e intervenção urbana na arte contemporânea?',
    'Consigo distinguir patrimônio material e patrimônio imaterial com exemplos brasileiros?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em manifesto publicado em 1924, o escritor francês André Breton definiu um novo movimento artístico como um "automatismo psíquico puro", voltado a expressar o funcionamento real do pensamento sem o controle exercido pela razão e fora de qualquer preocupação estética ou moral tradicional, valorizando a lógica livre dos sonhos e do inconsciente.</p><p>As características descritas no trecho identificam a vanguarda europeia conhecida como</p>',
      alternativas: {
        A: 'Cubismo, por fragmentar volumes sólidos em formas geométricas racionais.',
        B: 'Futurismo, por exaltar a velocidade das máquinas e o progresso industrial.',
        C: 'Surrealismo, por explorar o inconsciente, o onírico e associações livres fora do controle racional.',
        D: 'Neoclassicismo, por retomar o equilíbrio simétrico e os temas da Antiguidade.',
        E: 'Realismo acadêmico, por defender a reprodução fotográfica e impessoal da natureza.'
      },
      correta: 'C',
      comentario: 'André Breton é o autor do Manifesto Surrealista (1924). As expressões "automatismo psíquico", "sonhos" e "inconsciente" apontam diretamente para o Surrealismo. Cubismo (A) foca geometrização e múltiplos planos; Futurismo (B) celebra máquinas e velocidade.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em 1917, Marcel Duchamp enviou a uma exposição em Nova York um urinol de porcelana comum comprado em uma loja de materiais hidráulicos, assinou-o com o pseudônimo "R. Mutt" e deu-lhe o título <i>A Fonte</i>. Ao deslocar um objeto industrializado de seu uso cotidiano para o espaço expositivo, o artista inaugurou a prática do <i>ready-made</i>.</p><p>O gesto de Duchamp marcou profundamente a arte do século XX e a arte contemporânea por</p>',
      alternativas: {
        A: 'deslocar o valor artístico da execução manual tradicional para a escolha conceitual e o questionamento institucional do que é arte.',
        B: 'comprovar que somente esculturas esculpidas em mármore ou bronze possuem legitimidade estética.',
        C: 'defender a submissão da criação artística às regras de utilidade prática do mercado industrial.',
        D: 'reafirmar a autoridade absoluta dos salões acadêmicos na definição do bom gosto.',
        E: 'eliminar a dimensão reflexiva do público diante das exposições de arte moderna.'
      },
      correta: 'A',
      comentario: 'Com o <i>ready-made</i>, Duchamp mostrou que a arte não depende necessariamente de virtuosismo manual: a escolha intelectual do artista e a mudança de contexto (da loja/banheiro para o museu) ressignificam o objeto e interrogam as instituições artísticas.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Na década de 1960, a artista mineira Lygia Clark criou a série <i>Bichos</i>: esculturas feitas com placas de alumínio unidas por dobradiças. Sem base fixa nem "frente" definitiva, cada peça oferece resistência própria, mas muda de configuração conforme o visitante dobra, abre e recompõe suas superfícies metálicas.</p><p>A proposta da série <i>Bichos</i> exemplifica um princípio central da arte contemporânea ao</p>',
      alternativas: {
        A: 'impedir o contato físico do público para preservar o caráter intocável do monumento.',
        B: 'reproduzir fielmente a anatomia animal segundo os manuais científicos do século XIX.',
        C: 'subordinar o formato da escultura a um único ângulo de observação frontal.',
        D: 'substituir a experiência estética pela produção padronizada de utensílios domésticos.',
        E: 'superar a contemplação passiva, convidando o espectador a manipular a obra e participar de sua criação.'
      },
      correta: 'E',
      comentario: 'Nos <i>Bichos</i> de Lygia Clark (marco do Neoconcretismo brasileiro), a obra deixa de ser intocável e estática: as dobradiças exigem o toque e a ação do espectador, que passa a cocriar as formas da escultura.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Ao longo das últimas décadas, coletivos de grafiteiros e muralistas passaram a ocupar viadutos, muros de escolas públicas e empenas cegas de edifícios em grandes cidades brasileiras, retratando personalidades negras e indígenas, memórias de bairro e críticas socioambientais em painéis acessíveis a qualquer transeunte.</p><p>Do ponto de vista cultural e estético, essa prática de intervenção urbana destaca-se por</p>',
      alternativas: {
        A: 'restringir o consumo de artes visuais aos colecionadores privados e leilões internacionais.',
        B: 'democratizar o acesso à arte e ressignificar o espaço público como suporte de identidade e diálogo crítico.',
        C: 'substituir a diversidade de estilos periféricos por um modelo decorativo único imposto pelo Estado.',
        D: 'afastar a produção artística contemporânea dos debates sobre memória e território urbano.',
        E: 'reproduzir o isolamento tradicional entre o espaço expositivo e a rotina dos moradores da cidade.'
      },
      correta: 'B',
      comentario: 'O grafite e o muralismo contemporâneos levam a arte para fora dos circuitos restritos de galerias, democratizam a fruição estética na rua e transformam a paisagem urbana em suporte de memória, pertencimento e crítica social.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Observe o quadro com quatro bens culturais reconhecidos pelo Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN) no Brasil:</p><table class="q-tab"><tr><th>Bem cultural</th><th>Categoria de registro</th><th>Característica principal</th></tr><tr><td>Centro Histórico de Olinda (PE)</td><td>Patrimônio material</td><td>Conjunto arquitetônico, urbanístico e paisagístico colonial</td></tr><tr><td>Ofício das Baianas de Acarajé (BA)</td><td>Patrimônio imaterial</td><td>Saber culinário, vestimenta e prática ligada às religiões de matriz africana</td></tr><tr><td>Roda de Capoeira</td><td>Patrimônio imaterial</td><td>Expressão que integra luta, dança, música, oralidade e resistência negra</td></tr><tr><td>Arte Kusiwa dos povos Wajãpi (AP)</td><td>Patrimônio imaterial</td><td>Sistema gráfico corporal e oral que expressa saberes e cosmologia indígena</td></tr></table><p>A análise conjunta dos registros apresentados na tabela evidencia que a política contemporânea de patrimônio cultural no Brasil busca</p>',
      alternativas: {
        A: 'substituir integralmente a preservação de conjuntos arquitetônicos pela promoção exclusiva de festas turísticas.',
        B: 'restringir o conceito de patrimônio nacional aos monumentos produzidos pelas elites coloniais europeias.',
        C: 'padronizar práticas religiosas e artísticas regionais para eliminar diferenças entre comunidades tradicionais.',
        D: 'ampliar a noção de memória nacional para além da arquitetura, reconhecendo saberes vivos, identidades e expressões afro-brasileiras e indígenas.',
        E: 'condicionar o reconhecimento cultural de um grupo ao valor comercial de seus produtos no mercado externo.'
      },
      correta: 'D',
      comentario: 'A tabela mostra a convivência entre o patrimônio material (Olinda) e o patrimônio imaterial (baianas de acarajé, capoeira, arte Kusiwa). Essa ampliação, respaldada pela Constituição de 1988, supera a visão restrita a monumentos de "pedra e cal" e valoriza saberes vivos e grupos historicamente marginalizados.'
    }
  ]
};
