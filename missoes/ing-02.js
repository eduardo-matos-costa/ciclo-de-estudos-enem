/* Missão · Inglês 02 · Interpretação de textos literários, ironia e referência
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['ing-02'] = {
  id: 'ing-02',
  materia: 'ing',
  titulo: 'Interpretação de textos literários, ironia e referência',
  gancho: 'Quando o texto não diz exatamente o que parece dizer: ler entrelinhas, pronomes e conectivos que viram o sentido da frase.',
  minutos: 35,

  abertura: {
    incidencia: '35,0% das questões de Inglês (Nota 9/10 · Base TRI): o segundo grande bloco da prova',
    porque: 'Todo ENEM traz pelo menos um poema, letra de música, conto curto ou crônica em inglês — frequentemente com humor ácido, ironia ou crítica social. Quem lê ao pé da letra cai nos distratores literais; quem domina a voz do eu lírico, a referenciação de pronomes e os conectivos de contraste desmonta a questão com segurança.',
    estudar: [
      'Poemas, letras de música e fragmentos literários: identificar eu lírico, conflito central e metáfora dominante',
      'Ironia e sarcasmo em inglês: como detectar elogio falso, exagero, anticlímax e crítica implícita',
      'Referenciação anafórica: descobrir exatamente o que "it", "they", "which", "those" e "this" retomam no texto',
      'Conectivos de contraste e concessão: "although", "yet", "however", "despite" e "whereas"',
      'Condição negativa e restrição: o papel decisivo de "unless" (a menos que) na mudança de sentido'
    ],
    formulas: [
      ['Although / Though / Despite', 'concessão: admitem um fato, mas a ideia principal vem na outra parte da frase'],
      ['Yet / However / Nevertheless', 'contraste: viram a direção do argumento ou revelam a quebra de expectativa'],
      ['Unless = if ... not', 'condição negativa ("a menos que / se não"): inverter o sinal derruba o candidato'],
      ['it / they / which / those', 'referenciação: olhe sempre para trás (número singular/plural e classe do referente)'],
      ['Ironia = choque de camadas', 'palavras positivas + situação absurda ou frustrante = crítica implícita']
    ],
    napratica: 'Em letras de música e poemas sobre rotina, identidade ou desigualdade, a última estrofe ou o conectivo "yet" costuma quebrar a expectativa construída no início — e é exatamente aí que nasce a pergunta do ENEM.'
  },

  teoria: [
    {
      titulo: 'Poemas, letras de música e prosa literária: ler o sentido, não o dicionário',
      html: '<p>Em textos literários e canções, a linguagem é <b>conotativa</b> (figurada). O ENEM quase nunca pergunta o significado isolado de uma palavra poética: ele pergunta qual é o <b>sentimento do eu lírico</b>, o <b>conflito vivido pela personagem</b>, a <b>crítica social</b> ou o <b>efeito de uma metáfora</b>.</p>' +
        '<p>Para não se perder em versos curtos ou imagens poéticas, aplique três filtros:</p>' +
        '<ul><li><b>Quem fala e para quem fala?</b> Observe os pronomes (<i>I, we, you, they</i>). Uma música em <i>"we"</i> contra <i>"they"</i> costuma marcar tensão social ou geracional; um poema em <i>"I"</i> dirigido a <i>"you"</i> expressa intimidade, despedida ou cobrança.</li>' +
        '<li><b>Qual é o contraste dominante?</b> Literatura e música vivem de pares opostos: passado × presente, aparência × realidade, liberdade × prisão, silêncio × ruído, sonho × rotina.</li>' +
        '<li><b>O refrão ou o verso final fecha ou subverte o texto?</b> Na poesia e nas crônicas, o fechamento costuma sintetizar o tema ou revelar uma virada inesperada.</li></ul>' +
        '<div class="exemplo"><b>Exemplo de leitura figurada:</b> se um verso diz <i>"We built walls of glass and called them safety"</i> ("Construímos muros de vidro e os chamamos de segurança"), a prova não está falando de arquitetura. A metáfora critica uma proteção frágil, ilusória ou que isola as pessoas mesmo mantendo a aparência de transparência.</div>',
      guarde: 'No texto literário, fuja da alternativa que traduz a metáfora ao pé da letra. Pergunte o que a imagem representa na experiência humana ou social.'
    },
    {
      titulo: 'Ironia, sarcasmo e quebra de expectativa',
      html: '<p>A <b>ironia</b> ocorre quando o texto afirma algo na superfície para comunicar o contrário — ou para expor uma contradição. No inglês de crônicas, ensaios satíricos, tirinhas em texto e diálogos literários, ela costuma deixar <b>pistas estruturais claras</b>:</p>' +
        '<table class="tab"><tr><th>Pista de ironia</th><th>Como aparece em inglês</th><th>Efeito produzido</th></tr>' +
        '<tr><td><b>Elogio em contexto ruim</b></td><td><i>"What a wonderful way to spend a Sunday: stuck in traffic for four hours."</i></td><td>Sarcasmo: o elogio ("wonderful") destaca o aborrecimento da situação</td></tr>' +
        '<tr><td><b>Aspas de distanciamento</b></td><td><i>"Our so-called \'time-saving\' app requires twelve passwords."</i></td><td>Coloca em dúvida a promessa ou o rótulo citado</td></tr>' +
        '<tr><td><b>Exagero (hipérbole)</b></td><td><i>"Apparently, replying to an email within three seconds is a basic human duty."</i></td><td>Ridiculariza uma exigência social excessiva</td></tr>' +
        '<tr><td><b>Anticlímax / virada final</b></td><td>Série solene ou otimista interrompida por um detalhe banal ou frustrante</td><td>Expõe a distância entre o discurso idealizado e a prática real</td></tr></table>' +
        '<div class="alerta"><b>Distrator clássico da ironia:</b> o ENEM sempre inclui uma alternativa que leva a frase irônica a sério (por exemplo, dizer que o narrador elogia o trânsito ou aprova o aplicativo). Antes de marcar, cheque se o tom geral do texto combina com a alternativa.</div>',
      guarde: 'Quando palavras elogiosas ("wonderful", "brilliant", "convenient", "progress") convivem com fatos absurdos ou penosos, desconfie imediatamente de ironia.'
    },
    {
      titulo: 'Referenciação anafórica e conectivos que mudam a direção do texto',
      html: '<p>Boa parte dos erros de interpretação em inglês não vem de vocabulário difícil, mas de <b>perder o fio da referência</b> (não saber a quem o pronome se refere) ou <b>ignorar um conectivo de virada</b>.</p>' +
        '<p><b>1. Pronomes e expressões referenciais (anáfora):</b> sempre verifique <i>número</i> (singular × plural) e <i>função</i> (pessoa × coisa/ideia inteira).</p>' +
        '<table class="tab"><tr><th>Termo</th><th>O que costuma retomar</th><th>Atenção na prova</th></tr>' +
        '<tr><td><b>it / its</b></td><td>Coisa, animal, instituição ou <b>uma ideia inteira</b> anterior (singular)</td><td>Nunca retoma substantivo plural</td></tr>' +
        '<tr><td><b>they / them / their</b></td><td>Pessoas ou coisas no <b>plural</b> (ou singular neutro de gênero)</td><td>Confira qual substantivo plural anterior faz sentido lógico com o verbo</td></tr>' +
        '<tr><td><b>which</b></td><td>Objeto/conceito anterior ou <b>toda a oração anterior</b> (quando vem após vírgula)</td><td><i>"..., which surprised everyone"</i> = o fato inteiro surpreendeu</td></tr>' +
        '<tr><td><b>those / these</b></td><td>Substantivos plurais já citados (<i>those who...</i> = "aqueles que...")</td><td>Muito usado em comparações: <i>"cities like those in the south"</i></td></tr>' +
        '<tr><td><b>the former / the latter</b></td><td>O primeiro citado / o segundo (último) citado</td><td>Clássico de questões 780+ para testar atenção fina</td></tr></table>' +
        '<p><b>2. Conectivos de contraste, concessão e condição negativa:</b></p>' +
        '<table class="tab"><tr><th>Conectivo</th><th>Sentido em português</th><th>Como age na frase</th></tr>' +
        '<tr><td><b>Although / Though / Even though</b></td><td>Embora / Ainda que</td><td>Introduz uma concessão (+ sujeito e verbo); o foco principal está na outra oração</td></tr>' +
        '<tr><td><b>Despite / In spite of</b></td><td>Apesar de</td><td>Mesmo valor concessivo, mas seguido de substantivo ou verbo com <i>-ing</i></td></tr>' +
        '<tr><td><b>Yet / However / Still / Nevertheless</b></td><td>Contudo / Porém / No entanto</td><td>Marca a virada: o que vem <b>depois</b> contraria ou limita o que veio antes</td></tr>' +
        '<tr><td><b>Whereas / While</b></td><td>Enquanto / Ao passo que</td><td>Coloca dois grupos ou ideias em contraste direto</td></tr>' +
        '<tr><td><b>Unless</b></td><td>A menos que / A não ser que</td><td>Equivale a <i>if ... not</i>: se a condição não ocorrer, a consequência acontece</td></tr></table>',
      guarde: 'Ao encontrar "although", "despite", "yet", "however" ou "unless", pare e marque com a caneta: a resposta da questão costuma depender exatamente dessa virada lógica.'
    }
  ],

  dica: {
    itens: [
      ['Teste do número no pronome', 'Viu "it" ou "this"? Procure um referente singular ou uma ideia inteira. Viu "they", "them" ou "those"? Só pode retomar um elemento plural.'],
      ['Substitua "unless" por "se não"', 'Em "Nothing will change unless we speak up", leia: "Nada mudará SE NÃO falarmos". Esse truque zera o erro de sinal.'],
      ['Na concessão, a tese está fora do "although"', 'Em "Although the town looked quiet, fear lived behind every door", a frase não diz que a cidade era pacífica: o núcleo dramático é o medo atrás das portas.'],
      ['Ironia combina mal com leitura literal', 'Se o narrador chama uma fila interminável de "the pinnacle of modern efficiency", qualquer alternativa que diga "celebra a eficiência moderna" é armadilha.']
    ],
    mnemonico: 'A-D-Y-H-U: Although, Despite, Yet, However, Unless.',
    mnemonicoNota: 'Os cinco conectivos que mais viram o sentido de uma questão de inglês no ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote><p><b>Spare Parts</b></p><p>They told us to travel light,<br>to leave the old names at the border,<br>to fold our mothers\' songs<br>until they fit inside a coat pocket.</p><p>We learned their alphabet by heart,<br>we answered to shorter syllables,<br>yet every time the rain hits tin roofs,<br>our accents wake up before we do.</p></blockquote><p class="q-fonte">MENDES, C. <i>Atlas of Borrowed Rooms</i>. Toronto: Northline Press, 2022 (adaptado).</p><p>No poema, a conjunção <i>"yet"</i>, na segunda estrofe, introduz uma virada de sentido que evidencia o(a)</p>',
        alternativas: {
          A: 'permanência da identidade cultural de origem apesar da tentativa de assimilação.',
          B: 'desejo dos imigrantes de abandonar definitivamente a língua materna.',
          C: 'dificuldade de compreender o alfabeto do país de acolhimento.',
          D: 'esquecimento completo das canções familiares após a travessia da fronteira.',
          E: 'rejeição dos moradores locais às condições climáticas da nova cidade.'
        },
        correta: 'A'
      },
      passos: [
        'Identifique o cenário construído antes do <i>"yet"</i>: deixar nomes antigos na fronteira, dobrar as canções das mães, aprender o alfabeto local de cor e atender por sílabas encurtadas — ou seja, um processo de <b>assimilação</b>.',
        'Veja o que vem depois de <i>"yet"</i> (contudo/porém): toda vez que a chuva bate nos telhados de zinco, "nossos sotaques acordam antes de nós".',
        'A metáfora mostra que, mesmo após a adaptação externa, as raízes e a identidade de origem permanecem vivas de forma espontânea.',
        'Elimine: aprenderam o alfabeto de cor (derruba C); não houve esquecimento completo (derruba D) nem desejo voluntário de apagar a língua (<i>"They told us..."</i>, derruba B).'
      ],
      atalho: 'Estrutura clássica de poema no ENEM: adaptação imposta na 1ª metade + "yet" + resistência silenciosa da memória/identidade na 2ª metade.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote><p>When the bookstore on Elm Street finally closed, the landlord posted a cheerful banner promising a "vibrant new lifestyle hub" in its place. Six months later, the neighborhood was rewarded with its fourth luxury coffee chain on the same block — a remarkable triumph of urban imagination, especially for anyone who had struggled to walk fifty meters without encountering an eight-dollar oat latte.</p></blockquote><p class="q-fonte">PARKER, E. <i>Notes from a Shrinking Block</i>. Chicago: Harbor Essays, 2023 (adaptado).</p><p>Ao empregar a expressão <i>"a remarkable triumph of urban imagination"</i>, a narradora recorre à ironia para</p>',
        alternativas: {
          A: 'celebrar a diversificação arquitetônica promovida pelo proprietário do imóvel.',
          B: 'elogiar a acessibilidade dos preços praticados pelas cafeterias da região.',
          C: 'comprovar que os moradores preferiam cafés artesanais a livrarias de bairro.',
          D: 'criticar a padronização comercial e o elitismo que substituíram um espaço cultural.',
          E: 'recomendar a abertura de novas franquias para impulsionar o turismo local.'
        },
        correta: 'D'
      },
      passos: [
        'Observe o choque entre as palavras elogiosas e os fatos: uma livraria fechou e, em seu lugar, abriu a <b>quarta</b> cafeteria de luxo da mesma quadra, com bebidas a oito dólares.',
        'Chamar a repetição de uma quarta franquia igual de "triunfo notável da imaginação urbana" é <b>sarcasmo puro</b>: o exagero expõe justamente a falta de criatividade, a homogeneização comercial e o encarecimento do bairro.',
        'As alternativas A, B, C e E leem o elogio ao pé da letra — exatamente o distrator padrão das questões de ironia.'
      ],
      atalho: 'Elogio grandioso ("remarkable triumph") aplicado a uma repetição banal ("fourth luxury coffee chain on the same block") = crítica sarcástica garantida.'
    }
  ],

  pegadinhas: [
    ['Levar elogio irônico ao pé da letra', 'Quando o texto usa adjetivos brilhantes ("wonderful", "brilliant", "triumph") para descrever algo obviamente repetitivo, injusto ou cansativo, a resposta correta traz um verbo crítico: criticar, ironizar, denunciar, expor contradição.'],
    ['Trocar o referente de um pronome pelo substantivo mais próximo', 'O referente nem sempre é a palavra imediatamente anterior. Cheque concordância (singular/plural) e coerência lógica: quem pratica ou sofre aquela ação?'],
    ['Confundir "unless" com "se" afirmativo', '"Unless" já carrega negação embutida ("a menos que / se não"). Ler como "se" inverte completamente a conclusão do texto.'],
    ['Achar que "although" e "despite" introduzem a conclusão do autor', 'Esses conectivos introduzem o obstáculo ou a concessão. A mensagem principal quase sempre está na outra metade do período.']
  ],

  checagem: [
    'Identifiquei se o texto está em sentido figurado (metáfora) ou irônico antes de olhar as alternativas?',
    'Quando apareceu "it", "they", "which" ou "those", confirmei o referente voltando uma ou duas frases?',
    'Destaquei os conectivos de virada ("although", "yet", "however", "despite", "unless") para não inverter a lógica?',
    'Eliminei as alternativas que interpretam o sarcasmo como um elogio literal?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote><p><b>Clockwork Song</b></p><p>You trade your mornings for a plastic badge,<br>you trade your evenings for a glowing feed,<br>and every Friday night you swear out loud<br>you\'ll buy back time — the only thing you need.</p><p>Yet Monday rings before the kettle cools,<br>the train doors swallow up the half-read page,<br>and all the dreams you stacked for "someday soon"<br>sit quietly inside a paper cage.</p></blockquote><p class="q-fonte">REID, T. <i>Subway Ballads</i>. London: Meridian Records, 2021 (adaptado).</p><p>Na letra da canção, o eu lírico expressa uma crítica voltada principalmente para o(a)</p>',
      alternativas: {
        A: 'abandono do transporte público ferroviário nas grandes metrópoles.',
        B: 'recusa dos trabalhadores em cumprir horários de entrada nas empresas.',
        C: 'ciclo de rotina desgastante que adia continuamente os projetos pessoais.',
        D: 'desinteresse das pessoas pela leitura de livros em formatos impressos.',
        E: 'valorização excessiva do descanso nos fins de semana prolongados.'
      },
      correta: 'C',
      comentario: 'O eu lírico descreve a troca das manhãs pelo crachá ("plastic badge") e das noites pelas telas ("glowing feed"), enquanto a promessa de recuperar o tempo ("buy back time") é engolida pela segunda-feira ("Yet Monday rings") e os sonhos ficam adiados para um "algum dia em breve" ("someday soon") numa jaula de papel. A e D isolam imagens metafóricas ao pé da letra.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote><p>My grandmother never wrote down her recipes. Whenever my cousins asked for exact measurements, she laughed and pointed to her hands, insisting that good cooks listen to the smell of onions and the hiss of oil. Years later, after her kitchen fell silent, we realized that <b>those</b> were the only notebooks she had ever needed — and the hardest ones for us to inherit.</p></blockquote><p class="q-fonte">ALVAREZ, M. <i>Salt and Memory</i>. New York: Riverstone Books, 2023 (adaptado).</p><p>No fragmento literário, o pronome destacado <i>"those"</i> retoma diretamente</p>',
      alternativas: {
        A: 'os sinais sensoriais usados pela avó ao cozinhar, como o cheiro e o som dos ingredientes.',
        B: 'os cadernos manuscritos que os primos guardaram após o silêncio da cozinha.',
        C: 'as medidas exatas que a avó recusava-se a ensinar aos netos mais jovens.',
        D: 'os primos que visitavam a cozinha para anotar receitas tradicionais.',
        E: 'os anos que se passaram desde o fechamento da casa da família.'
      },
      correta: 'A',
      comentario: 'Pelo número plural ("those" + "notebooks") e pela lógica da metáfora, "those" retoma "the smell of onions and the hiss of oil" (e a percepção sensorial ligada às mãos), que funcionavam como os únicos "cadernos" de que ela precisava — difíceis de herdar justamente porque não foram escritos em papel (o que derruba B e C).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote><p>Our office recently launched a "Wellness &amp; Balance" campaign to combat burnout. Every employee received an inspirational mug reminding us to "breathe deeply," followed immediately by an automated message announcing that weekly productivity targets had been raised by fifteen percent. Nothing restores inner peace quite like sipping chamomile tea while answering urgent emails at eleven p.m.</p></blockquote><p class="q-fonte">GRANT, H. <i>Quiet Quitting and Other Modern Myths</i>. Dublin: Liffey Press, 2024 (adaptado).</p><p>O recurso expressivo predominante na frase final do texto tem como efeito</p>',
      alternativas: {
        A: 'comprovar a eficácia terapêutica do chá de camomila no ambiente corporativo.',
        B: 'elogiar a iniciativa da empresa por equilibrar metas produtivas e saúde mental.',
        C: 'sugerir que o trabalho noturno aumenta a sensação de tranquilidade dos funcionários.',
        D: 'justificar o aumento de quinze por cento nas metas como medida de bem-estar.',
        E: 'expor, por meio da ironia, a hipocrisia de campanhas de bem-estar diante da sobrecarga de trabalho.'
      },
      correta: 'E',
      comentario: 'A última frase ("Nada restaura a paz interior como beber chá de camomila respondendo e-mails urgentes às 23h") usa sarcasmo evidente para denunciar a contradição entre o discurso corporativo de bem-estar (caneca inspiracional) e a prática real (aumento de 15% nas metas e cobrança tarde da noite). Todas as outras alternativas caem na leitura literal.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote><p>Although the island\'s ferry runs twice a day in winter, few outsiders ever step off onto the stone pier. The villagers speak warmly to visitors who arrive with patience; however, the old harbor keeper warns that the place never reveals its real stories <b>unless</b> a traveler stays long enough to miss at least one boat back to the mainland.</p></blockquote><p class="q-fonte">SINCLAIR, F. <i>Winter Crossings</i>. Edinburgh: Seafoam Press, 2022 (adaptado).</p><p>Considerando o emprego dos conectivos no trecho, infere-se que o visitante só conhece as histórias verdadeiras da ilha se</p>',
      alternativas: {
        A: 'embarcar nas duas travessias diárias oferecidas durante o verão.',
        B: 'aceitar permanecer no local sem pressa, abrindo mão de um retorno imediato.',
        C: 'evitar conversar com os moradores mais antigos do cais de pedra.',
        D: 'chegar à ilha em um período em que o serviço de balsas esteja suspenso.',
        E: 'demonstrar interesse pelas histórias antes mesmo de desembarcar no continente.'
      },
      correta: 'B',
      comentario: 'A chave está em "never reveals its real stories unless a traveler stays long enough to miss at least one boat back" ("nunca revela suas histórias reais A MENOS QUE o viajante fique tempo suficiente para perder pelo menos um barco de volta"). Ou seja, é condição necessária permanecer sem pressa e adiar o retorno. "Although" no início apenas concede que existe transporte regular, contrastando com os poucos visitantes.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<blockquote><p>Critics often praise the novelist for the elegance of her dialogue, yet they overlook the quiet rebellion built into her silences. Despite living in an era that expected women writers to limit themselves to domestic romances, she filled her drawing-room scenes with unspoken refusals — moments in <b>which</b> a character answers a wealthy suitor\'s proposal simply by turning toward an open window. To read those pauses as mere politeness is to miss the very door through which her heroines escape.</p></blockquote><p class="q-fonte">BENNETT, L. <i>Reading Between the Parlors</i>. Oxford: LitReview Quarterly, 2024 (adaptado).</p><p>No ensaio crítico, a articulação entre os conectivos <i>"yet"</i> e <i>"despite"</i> e a referência construída na frase final evidencia que os silêncios das personagens da romancista</p>',
      alternativas: {
        A: 'confirmam a submissão feminina às convenções sociais dos salões domésticos.',
        B: 'servem apenas para demonstrar boa educação diante de pretendentes ricos.',
        C: 'foram o aspecto mais elogiado pelos críticos que analisaram a elegância de seus diálogos.',
        D: 'funcionam como forma sutil de resistência e recusa às expectativas impostas às mulheres.',
        E: 'resultam da falta de domínio técnico da autora na escrita de romances tradicionais.'
      },
      correta: 'D',
      comentario: 'Questão 780+ integrando concessão, contraste e metáfora: "yet they overlook" mostra que os críticos ignoram (o que derruba C) a "rebelião silenciosa" ("quiet rebellion"); "Despite living in an era..." introduz a limitação histórica que a autora subverte; "in which" retoma "moments" (cenas de recusa não dita); e a frase final afirma que ler essas pausas como mera polidez (derruba B) é perder a porta pela qual as heroínas escapam — logo, os silêncios são resistência sutil (D), e não submissão (A).'
    }
  ]
};
