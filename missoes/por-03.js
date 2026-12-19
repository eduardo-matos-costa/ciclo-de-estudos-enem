/* Missão · Português 03 · Texto informativo e divulgação
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-03'] = {
  id: 'por-03',
  materia: 'por',
  titulo: 'Texto informativo e divulgação',
  gancho: 'Descobrir a posição de um texto que parece neutro.',
  minutos: 30,

  abertura: {
    incidencia: 'O terceiro assunto que mais cai em Linguagens, sempre com tema atual',
    porque: 'Texto informativo parece fácil porque não anuncia opinião. O problema é esse: a prova pergunta o que ele <b>sustenta, denuncia ou critica</b>, e nada disso vem escrito com todas as letras. Os textos recentes trataram de inteligência artificial, viés de algoritmo, boato na internet, saúde mental e estereótipo de gênero.',
    estudar: [
      'Por que informativo não quer dizer neutro',
      'A função de dado, exemplo e citação no texto',
      'A diferença entre o caso contado e a tese que ele prova',
      'A crítica que o texto faz sem usar a palavra crítica',
      'Divulgação científica: traduzir o técnico sem perder a precisão'
    ],
    formulas: [
      ['caso → tese', 'o exemplo prova uma afirmação geral'],
      ['"revela", "evidencia", "denuncia"', 'o comando pede o sentido do conjunto'],
      ['dois tempos no texto', 'o argumento é a permanência']
    ],
    napratica: 'Um texto de 2020 sobre programas de seleção de candidatos conta dois casos separados por 25 anos e não usa a palavra "preconceito" nenhuma vez. A resposta da questão é exatamente essa palavra.'
  },

  teoria: [
    {
      titulo: 'Informativo não quer dizer neutro',
      html: '<p>Todo texto informativo faz escolhas: o que contar, por onde começar, quem ouvir, qual número mostrar, onde parar. O conjunto dessas escolhas é o <b>recorte</b>, e ele produz um sentido que o texto sustenta sem declarar.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Uma reportagem sobre trabalho por aplicativo que ouve só as empresas conta uma história. A mesma reportagem ouvindo só os entregadores conta outra. As duas podem ser corretas nos fatos e sustentar posições diferentes.</div>' +
        '<p><b>Caso e tese são coisas diferentes.</b></p>' +
        '<table class="tab"><tr><th></th><th>Exemplo</th></tr>' +
        '<tr><td><b>Caso</b>: o episódio concreto</td><td>uma faculdade usou um programa que descartou candidatos por sobrenome e local de nascimento</td></tr>' +
        '<tr><td><b>Tese</b>: o que o caso prova</td><td>a tecnologia reproduz o preconceito de quem a programou</td></tr></table>' +
        '<p><b>Dois casos distantes no tempo provam permanência.</b> Se o problema aparecia em 1988 e continua décadas depois, o argumento está na distância entre os dois: o problema não foi resolvido.</p>' +
        '<div class="alerta"><b>A palavra da resposta costuma não estar no texto.</b> Preconceito, desigualdade, dependência e manipulação são conceitos que a prova cobra a partir de descrições que nunca usam esses termos.</div>',
      guarde: 'Depois de ler, pergunte que afirmação geral todos os exemplos do texto sustentam juntos. Essa afirmação costuma ser a resposta.'
    },
    {
      titulo: 'O que dado, exemplo e citação estão fazendo ali',
      html: '<table class="tab"><tr><th>Elemento</th><th>Função no texto</th><th>A prova pergunta</th></tr>' +
        '<tr><td>Dado numérico</td><td>dar escala e credibilidade ao problema</td><td>por que aquele número foi escolhido</td></tr>' +
        '<tr><td>Exemplo concreto</td><td>provar que o geral acontece na vida real</td><td>o que ele demonstra além de si mesmo</td></tr>' +
        '<tr><td>Citação de especialista</td><td>emprestar autoridade</td><td>de onde vem a legitimidade da fala</td></tr>' +
        '<tr><td>Comparação histórica</td><td>mostrar permanência ou mudança</td><td>o que a distância no tempo revela</td></tr>' +
        '<tr><td>Contraponto</td><td>apresentar uma objeção para respondê-la</td><td>se o texto acolhe ou rejeita</td></tr></table>' +
        '<p><b>O dado quase nunca é cobrado pelo valor.</b> A prova pergunta para que o percentual foi trazido, e não quantos por cento.</p>' +
        '<p><b>A comparação histórica é a preferida em textos de tecnologia.</b> Mostrar que boatos circulavam com eficácia na Idade Média desmonta a ideia de que a desinformação seja invenção recente.</p>' +
        '<p><b>Divulgação científica</b> precisa ser fiel ao técnico e compreensível para leigos. Ela resolve isso com comparação, analogia e linguagem do cotidiano.</p>',
      guarde: 'Para cada número, exemplo ou citação, pergunte o que o texto perderia sem aquilo. A resposta é a função do elemento.'
    },
    {
      titulo: 'A crítica que o texto faz sem dizer "crítica"',
      html: '<p>O texto informativo critica de modo indireto: ele descreve o funcionamento de algo de um jeito que deixa o problema evidente. Três marcas denunciam isso:</p>' +
        '<ul><li><b>A escolha do caso:</b> ninguém conta o episódio em que um programa eliminou candidatos para elogiar a tecnologia.</li>' +
        '<li><b>A sequência dos fatos:</b> pôr lado a lado 1988 e décadas depois constrói a ideia de permanência.</li>' +
        '<li><b>Palavras de avaliação discretas:</b> apenas, ainda, mesmo, já, só.</li></ul>' +
        '<p><b>Mencionar não é criticar.</b> Um texto sobre memes na educação menciona humor, política e a velocidade da internet, mas critica a circulação de conteúdo manipulado. A alternativa errada costuma nomear um assunto citado de passagem.</p>' +
        '<p><b>O padrão dos textos sobre tecnologia:</b> apresentam um avanço, mostram um efeito indesejado e terminam apontando o que falta resolver. Quando o comando pede o que o texto evidencia, a resposta costuma estar no efeito indesejado.</p>' +
        '<p><b>Reportagem sobre uma pessoa real</b> quase sempre cobra o que aquela trajetória representa: um fenômeno coletivo, e não a biografia.</p>',
      guarde: 'Pergunte de que lado o texto está, mesmo quando ele parece não tomar lado nenhum.'
    }
  ],

  dica: {
    itens: [
      ['Caso é exemplo, tese é o que ele prova', 'Pergunte de que afirmação geral o episódio é prova, e você terá a resposta antes de ler as alternativas.'],
      ['A palavra da resposta costuma não estar no texto', 'Se nenhuma alternativa repete o vocabulário do texto, a certa é a que nomeia o fenômeno descrito.'],
      ['Comando com dois termos pede as duas pontas', '"Êxito e limitações", "avanço e risco": a alternativa precisa explicar as duas metades.'],
      ['Mencionar não é criticar', 'Confirme se o tema da alternativa é o problema central ou só uma informação de passagem.']
    ],
    mnemonico: 'Caso é exemplo, tese é o que ele prova.',
    mnemonicoNota: 'Ache a afirmação geral que todos os exemplos sustentam juntos.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>Quando quis agilizar o processo de seleção de novos alunos, a tradicional faculdade britânica de medicina St. George usou um software para definir quem deveria ser entrevistado. Ao reproduzir a forma como os funcionários faziam essa escolha, o programa eliminou, de cara, 60 de 2 000 candidatos. Só por causa do sexo ou da origem racial, numa dedução baseada em sobrenome e local de nascimento. Um estudo sobre o caso foi publicado em 1988, mas, 25 anos depois, outra pesquisa apontou que esse tipo de discriminação segue firme. O exemplo recente envolve o buscador do Google: ao digitar nomes comuns entre negros dos EUA, a chance de os anúncios automáticos oferecerem checagem de antecedentes criminais pode aumentar 25%. E pode piorar com a pergunta "detido?" logo após a palavra procurada.</p><p class="q-fonte">Disponível em: https://tab.uol.com.br. Acesso em: 11 ago. 2017 (adaptado).</p><p>O texto permite o desnudamento da sociedade ao relacionar as tecnologias de informação e comunicação com o(a)</p>',
        alternativas: { A: 'agilidade dos softwares.', B: 'passar dos anos.', C: 'linguagem.', D: 'preconceito.', E: 'educação.' },
        correta: 'D'
      },
      passos: [
        'Separe os dois casos: o programa da faculdade (1988) e o buscador que associa nomes comuns entre pessoas negras a antecedentes criminais.',
        'O que eles têm em comum: nos dois, um sistema automático tratou pessoas de forma desigual por origem racial.',
        'A data acrescenta: 25 anos entre os casos, e "segue firme". Dois casos isolados viram prova de <b>permanência</b>.',
        'Nomeie o fenômeno, mesmo sem a palavra no texto: tratar alguém de forma desigual por sexo ou origem racial é <b>preconceito</b>.'
      ],
      atalho: '"Desnudar", "revelar" e "expor" no comando pedem o que o texto mostra sem dizer. A agilidade é o que a faculdade buscava, e o passar dos anos é só o intervalo entre os casos.'
    },
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>"O computador, dando prioridade à busca pela própria felicidade, parou de trabalhar para os humanos". É assim que termina o conto <i>O dia em que um computador escreveu um conto</i>, escrito por uma inteligência artificial com a ajuda de cientistas humanos.</p><p>Os cientistas selecionaram palavras e frases que seriam usadas na narrativa, e definiram um roteiro geral da história, que serviria como guia para a inteligência artificial. A partir daí, o computador criou o texto combinando as frases e seguindo as diretrizes que os cientistas impuseram. Os juízes não sabem quais textos são escritos por humanos e quais são feitos por computadores, o que mostra que o conto estava bem escrito. O dia só não passou para as próximas etapas porque, de acordo com os juízes, os personagens não foram muito bem descritos, embora o texto estivesse estruturalmente impecável.</p><p>A ideia dos cientistas é continuar desenvolvendo a criatividade da IA para que ela se pareça cada vez mais com a humana. Simular esse tipo de resposta é difícil, porque o computador precisa ter, primeiro, um banco de dados vasto vinculado a uma programação específica para cada tipo de projeto.</p><p class="q-fonte">D\'ANGELO, H. Disponível em: https://super.abril.com.br. Acesso em: 5 dez. 2018.</p><p>O êxito e as limitações da tecnologia utilizada na composição do conto evidenciam a</p>',
        alternativas: {
          A: 'indistinção entre personagens produzidos por máquinas e seres humanos.',
          B: 'necessidade de reformulação da base de dados elaborada por cientistas.',
          C: 'autonomia de programas computacionais no desenvolvimento ficcional.',
          D: 'diferença entre a estrutura e a criatividade da linguagem humana.',
          E: 'qualidade artística de textos produzidos por computadores.'
        },
        correta: 'D'
      },
      passos: [
        'O comando pede duas coisas: <b>êxito e limitações</b>. A resposta precisa dar conta das duas.',
        'O êxito: os juízes não distinguiram o texto da máquina, e ele estava "estruturalmente impecável".',
        'A limitação: foi eliminado porque os personagens não foram bem descritos, o que depende de invenção.',
        'Junte num princípio: a máquina domina a estrutura, mas não a criatividade. São dimensões diferentes da linguagem humana.'
      ],
      atalho: 'A e E pegam só o êxito (e a E chama de "qualidade artística" o que os juízes reprovaram). A C afirma autonomia, mas os cientistas escolheram palavras, frases e roteiro.'
    }
  ],

  pegadinhas: [
    ['Responder com o caso, e não com o que ele prova', 'O exemplo é a parte mais memorável do texto e por isso atrai. A pergunta quase sempre quer a afirmação geral.'],
    ['Procurar no texto a palavra da resposta', 'Textos de divulgação descrevem sem nomear. A questão pede a nomeação do que foi descrito, e não a localização de um trecho.'],
    ['Confundir assunto mencionado com assunto criticado', 'A alternativa que nomeia um tema citado de passagem parece correta porque o tema realmente está lá.'],
    ['Ignorar metade de um comando com dois termos', 'Alternativa verdadeira em apenas uma das pontas está incompleta, e incompleta na prova é errada.']
  ],
  checagem: [
    'Respondi com a tese ou com o caso?',
    'O que todos os exemplos do texto provam juntos?',
    'O tema da alternativa é o alvo do texto ou só aparece de passagem?',
    'O comando tem dois termos? A alternativa cobre os dois?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>No predomínio das mulheres pretas brasileiras nos Jogos Olímpicos de 2024, uma coisa chamou a atenção no pódio: elas valorizam a parte psicológica. As duas medalhistas de ouro, a judoca Beatriz Souza e a ginasta Rebeca Andrade, ressaltam, em várias entrevistas, a importância da saúde mental. Em uma dessas entrevistas, Rebeca sinaliza: "Acho que não é só sobre vencer a Simone, é sobre vencer a mim mesma. A minha briga está na minha cabeça, não está com outras pessoas. Para conseguir fazer as minhas apresentações, preciso controlar a minha cabeça, o meu corpo, e essa é a briga". Na mesma linha, a skatista Rayssa Leal exalta a necessidade da terapia, e a Seleção Brasileira de Futebol de Mulheres tem o suporte psicológico como reforço no treinamento.</p><p class="q-fonte">Disponível em: https://iclnoticias.com.br. Acesso em: 18 set. 2024 (adaptado).</p><p>Nesse texto, as atletas brasileiras defendem o(a)</p>',
      alternativas: {
        A: 'investimento na modernização de equipamentos.',
        B: 'subordinação do treinamento físico ao mental.',
        C: 'estímulo à competição entre adversárias.',
        D: 'aprimoramento da expressão corporal.',
        E: 'importância da saúde emocional.'
      },
      correta: 'E',
      comentario: 'As três atletas citadas falam de saúde mental, terapia e suporte psicológico como necessidade. A B exagera: o texto apresenta físico e mental como complementares, sem hierarquia.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p><b>Memes e fake news: o impacto na educação das crianças</b></p><p>Há quem diga que o Brasil nunca mais foi o mesmo depois dos memes. Na economia da velocidade, alguns apostam no humor, outros no engajamento político, e tem gente investindo alto na mentira também. Diante desse cenário, uma pergunta se torna essencial: será que todo mundo está conseguindo traduzir as mensagens postadas, curtidas e compartilhadas?</p><p>Essa dúvida incentivou uma professora de língua portuguesa a desenvolver uma proposta de leitura e análise crítica de memes com estudantes do ensino fundamental, na rede pública do Distrito Federal, na cidade de Samambaia. "Percebi que muitos alunos e pais estavam divulgando conteúdos sem saber o que havia por trás das palavras", relata a professora.</p><p>"O que antes era engraçado para os alunos passou a ser visto com outros olhos", afirma a professora. Para ela, que utilizou a representação da criança em memes de WhatsApp como material gerador das discussões em sala de aula, aguçar o olhar sobre essas mensagens impacta diretamente a atitude de postar, curtir e compartilhar conteúdos ao estimular o uso consciente da informação que circula nas plataformas de mídia social.</p><p>Letramento político e midiático é um desafio intergeracional. Em tempos de notícias falsas, de imagens manipuladas e de memes sendo usados como triunfo da verdade de cada um, checagem de informação e interpretação de texto acabam se tornando moedas valiosas.</p><p class="q-fonte">Disponível em: https://lunetas.com.br. Acesso em: 15 jan. 2024 (adaptado).</p><p>Ao abordar a relação dos memes com a educação, a reportagem sustenta uma crítica à</p>',
      alternativas: {
        A: 'falta de fiscalização no uso de aplicativos de mensagens por crianças.',
        B: 'divulgação de informação manipulada em postagens virtuais.',
        C: 'utilização de ferramentas digitais no trabalho educacional.',
        D: 'exploração de conteúdos humorísticos nas mídias sociais.',
        E: 'propagação de mensagens com objetivos políticos.'
      },
      correta: 'B',
      comentario: '"Gente investindo alto na mentira", "notícias falsas", "imagens manipuladas": o alvo é a informação manipulada, e a proposta da professora é a resposta a esse problema. Humor e política aparecem só como usos possíveis, de passagem.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Na Idade Média, as notícias se propagavam com surpreendente eficácia. Segundo uma emérita professora de Sorbonne, um cavalo era capaz de percorrer 30 quilômetros por dia, mas o tempo podia se acelerar dependendo do interesse da notícia. As ordens mendicantes tinham um papel importante na disseminação de informações, assim como os jograis, os peregrinos e os vagabundos, porque todos eles percorriam grandes distâncias. As cidades também tinham correios organizados e selos para lacrar mensagens e tentar certificar a veracidade das correspondências. Graças a tudo isso, a circulação de boatos era intensa e politicamente relevante. Um exemplo clássico de fake news da era medieval é a história do rei que desaparece na batalha e reaparece muito depois, idoso e transformado.</p><p class="q-fonte">Disponível em: www.elpais.com.br. Acesso em: 18 jun. 2018 (adaptado).</p><p>A propagação sistemática de informações é um fenômeno recorrente na história e no desenvolvimento das sociedades. No texto, a eficácia dessa propagação está diretamente relacionada ao(à)</p>',
      alternativas: {
        A: 'velocidade de circulação das notícias.',
        B: 'nível de letramento da população marginalizada.',
        C: 'poder de censura por parte dos serviços públicos.',
        D: 'legitimidade da voz dos representantes da nobreza.',
        E: 'diversidade dos meios disponíveis em uma época histórica.'
      },
      correta: 'E',
      comentario: 'Ordens mendicantes, jograis, peregrinos, vagabundos, correios com selos: "graças a tudo isso" a circulação era intensa. A A isola a velocidade, que o próprio texto relativiza (um cavalo fazia 30 km por dia).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p><b>Como o cérebro faz faxina durante o sono</b></p><p>Durante décadas, acreditou-se que dormir servia apenas para poupar energia e consolidar memórias. Na última década, porém, neurocientistas descobriram um sistema de limpeza cerebral batizado de sistema glinfático. Enquanto estamos acordados, o intenso trabalho dos neurônios produz resíduos metabólicos que se acumulam no espaço entre as células. Ao adormecermos profundamente, as células de sustentação do cérebro se contraem ligeiramente, abrindo canais por onde o líquido cefalorraquidiano circula com muito mais vazão.</p><p>Para explicar o processo a leigos, pesquisadores costumam compará-lo à lavagem das ruas de uma metrópole durante a madrugada: quando o trânsito diminui, os caminhões-pipa conseguem percorrer avenidas que ficam congestionadas de dia. Quando o sono é cronicamente reduzido, essa limpeza fica incompleta, o que ajuda a explicar por que noites maldormidas afetam a atenção, o humor e, em longo prazo, aumentam o risco de doenças neurodegenerativas.</p><p class="q-fonte">Texto elaborado para treino de divulgação científica no padrão ENEM.</p><p>Nesse texto de divulgação científica, o recurso da comparação com a lavagem das ruas de uma metrópole tem a função principal de</p>',
      alternativas: {
        A: 'comprovar estatisticamente a relação entre privação de sono e doenças neurodegenerativas.',
        B: 'criticar o ritmo acelerado das grandes cidades como a principal causa da insônia moderna.',
        C: 'tornar compreensível ao leitor não especialista um mecanismo fisiológico complexo.',
        D: 'substituir a terminologia científica por expressões informais para entreter o público.',
        E: 'demonstrar que o cérebro interrompe totalmente sua atividade elétrica durante a madrugada.'
      },
      correta: 'C',
      comentario: 'Na divulgação científica, a analogia traduz o funcionamento técnico (fluxo do líquido cefalorraquidiano no sistema glinfático) para uma cena cotidiana sem abrir mão da precisão. Não há dados estatísticos (A), nem crítica ao ritmo urbano (B); o texto mantém termos técnicos como "sistema glinfático" e "líquido cefalorraquidiano" (D) e não diz que a atividade elétrica cessa (E).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Até a década de 1980, era comum que eletrodomésticos viessem acompanhados de diagramas elétricos no manual para facilitar consertos em oficinas de bairro. Hoje, a situação se inverteu em grande parte da indústria de eletrônicos: baterias são coladas à carcaça, parafusos padronizados deram lugar a peças exclusivas e atualizações de sistema deixam aparelhos de três ou quatro anos lentos demais para tarefas básicas. Em muitos casos, o orçamento de um reparo oficial chega a 70% do preço de um modelo novo.</p><p>Diante desse cenário, parlamentos europeus e associações de consumidores passaram a discutir leis pelo "direito ao reparo", que obrigam fabricantes a disponibilizar peças de reposição por até dez anos e a informar na embalagem um índice de reparabilidade. Segundo relatório da ONU, o mundo gerou 62 milhões de toneladas de resíduos eletrônicos em 2022, volume que cresce cinco vezes mais rápido do que a reciclagem formal desses equipamentos.</p><p class="q-fonte">Texto elaborado para treino de interpretação de texto informativo no padrão ENEM.</p><p>Sem adotar tom explicitamente opinativo, o encadeamento dos dados e fatos apresentados no texto evidencia uma crítica ao(à)</p>',
      alternativas: {
        A: 'modelo produtivo que encurta a vida útil dos aparelhos e amplia o lixo eletrônico.',
        B: 'desinteresse das oficinas de bairro em se atualizar para consertar novas tecnologias.',
        C: 'ineficiência das leis europeias na regulação do comércio internacional de eletrônicos.',
        D: 'incapacidade dos consumidores de compreender diagramas elétricos presentes nos manuais.',
        E: 'custo elevado dos materiais reciclados empregados na fabricação de baterias modernas.'
      },
      correta: 'A',
      comentario: 'Ao contrastar o passado (manuais com diagramas) com o presente (baterias coladas, reparo caro, atualizações que deixam aparelhos lentos) e fechar com o dado da ONU sobre 62 milhões de toneladas de resíduos eletrônicos, o texto denuncia o modelo de encurtamento da vida útil dos produtos (obsolescência) e seu impacto ambiental. B, C, D e E atribuem causas ou julgamentos ausentes do texto.'
    }
  ]
};
