/* Missão · Espanhol 02 · Interpretação de textos literários, ironia e referência
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['esp-02'] = {
  id: 'esp-02',
  materia: 'esp',
  titulo: 'Interpretação de textos literários, ironia e referência',
  gancho: 'Na literatura hispânica do ENEM, o que decide a questão é ler nas entrelinhas — e saber exatamente o que "lo", "les", "cuyo" e "sino" estão fazendo na frase.',
  minutos: 35,

  abertura: {
    incidencia: '35,0% das questões de Espanhol no ENEM (Nota 9/10 · Base TRI): presente em praticamente toda edição por meio de poemas, crônicas, microcontos e canções.',
    porque: 'A prova adora textos literários hispano-americanos e espanhóis porque eles exigem leitura além da superfície: captar ironia, metáfora, crítica social e memória cultural. Além disso, o ENEM cobra com frequência coesão referencial (a quem um pronome se refere) e a relação lógica estabelecida por conectivos essenciais.',
    estudar: [
      'Como ler crônicas, poemas, microcontos e letras de música hispânicas sem ficar preso ao sentido literal',
      'Ironia e humor crítico: o choque entre o que o texto afirma e o que o contexto denuncia',
      'Referenciação pronominal: o papel de "lo", "les", "cuyo", "aquello" e "se" na retomada de ideias',
      'Conectivos de virada e soma: "sin embargo", "aunque", "mientras", "además", "sino", "a pesar de" e "todavía"',
      'Diferença prática entre "pero" e "sino" em frases negativas'
    ],
    formulas: [
      ['lo + adjetivo / que', 'artigo neutro que substantiva ideias ("lo imposible", "lo que callan")'],
      ['les / se (antes de lo/la)', 'pronome de objeto indireto ("a eles/elas"); retoma pessoas'],
      ['cuyo / cuya', 'pronome relativo possessivo ("cujo/cuja"): concorda com o que vem DEPOIS'],
      ['aquello / eso', 'demonstrativos neutros: retomam uma frase ou situação inteira'],
      ['no A, sino B', '"sino" corrige ou substitui o termo negado antes ("mas sim")']
    ],
    napratica: 'Em um microconto de cinco linhas, o narrador elogia um funcionário "eficiente" que nunca resolve nada. Quem lê ao pé da letra erra; quem percebe a ironia e o contraste do "sin embargo" acerta em segundos.'
  },

  teoria: [
    {
      titulo: 'Crônicas, poemas, microcontos, canções e o efeito da ironia',
      html: '<p>A literatura de língua espanhola no ENEM costuma trazer vozes latino-americanas e espanholas falando de memória, migração, cotidiano urbano, identidade, infância e desigualdade. Quase sempre o sentido central está no <b>plano figurado</b>, e não na tradução literal.</p>' +
        '<ul><li><b>Poemas e letras de música:</b> pergunte quem fala (o eu lírico), para quem fala e qual sentimento ou crítica domina a estrofe. Metáforas simples (<i>raíces</i>, <i>fronteras</i>, <i>silencio</i>, <i>huellas</i>) costumam condensar o tema.</li>' +
        '<li><b>Microcontos e crônicas:</b> são curtos e guardam a virada (<i>giro final</i>) nas duas últimas linhas. Leia o final com atenção redobrada: é ali que a expectativa do leitor é quebrada.</li>' +
        '<li><b>Ironia:</b> ocorre quando o narrador ou eu lírico diz o oposto do que realmente critica, muitas vezes usando elogio exagerado, tom solene para algo banal ou contraste brusco com a realidade.</li></ul>' +
        '<div class="exemplo"><b>Sinal clássico de ironia:</b> se uma crônica chama de <i>"progreso admirable"</i> o fato de uma praça arborizada virar estacionamento de concreto, o adjetivo positivo está em choque aberto com a cena descrita. O ENEM cobra exatamente essa crítica disfarçada de elogio.</div>',
      guarde: 'Em textos literários curtos, o título e a última frase costumam segurar a chave de leitura e a ironia.'
    },
    {
      titulo: 'Pronomes e referenciação: lo, les, cuyo e aquello',
      html: '<p>Questões de referência perguntam a qual termo ou ideia anterior uma palavra em espanhol remete. Para não confundir os referentes, domine os quatro campeões de prova:</p>' +
        '<table class="tab"><tr><th>Forma</th><th>Função gramatical</th><th>Como identificar o referente</th></tr>' +
        '<tr><td><b>lo</b> (pronome)</td><td>Objeto direto masculino singular ("o")</td><td>Retoma um substantivo masculino singular citado antes: <i>"Escribió un poema y <b>lo</b> guardó."</i> (<i>lo</i> = <i>un poema</i>)</td></tr>' +
        '<tr><td><b>lo</b> (neutro)</td><td>Artigo/pronome neutro (sem gênero)</td><td>Retoma uma <b>ideia abstrata ou frase inteira</b>: <i>"<b>Lo</b> más difícil fue partir"</i> / <i>"Me dijo la verdad, pero no <b>lo</b> creí."</i></td></tr>' +
        '<tr><td><b>les</b> (e <i>le</i>)</td><td>Objeto indireto ("lhes / a eles")</td><td>Retoma quem recebe a ação (geralmente pessoas): <i>"A los vecinos nunca <b>les</b> avisaron."</i> (<i>les</i> = <i>los vecinos</i>)</td></tr>' +
        '<tr><td><b>cuyo / cuya</b></td><td>Relativo de posse ("cujo / cuja")</td><td>Liga um possuidor anterior ao bem que vem logo depois: <i>"La casa <b>cuyas</b> ventanas daban al río."</i> (as janelas são da casa)</td></tr>' +
        '<tr><td><b>aquello</b></td><td>Demonstrativo neutro ("aquilo")</td><td>Retoma um fato, episódio ou situação distante no tempo/texto — nunca um substantivo isolado com gênero.</td></tr></table>' +
        '<div class="alerta"><b>Pegadinha do "se" disfarçado:</b> em espanhol, nunca se escreve <i>"le lo"</i> ou <i>"les lo"</i>. Quando os dois pronomes se encontram, <i>le/les</i> vira <b>se</b> (ex.: <i>"A los niños, <b>se</b> lo conté ayer"</i> → <i>se</i> = aos meninos; <i>lo</i> = o fato contado).</div>',
      guarde: 'Antes de responder uma questão de referência, substitua o pronome pelo candidato da alternativa e releia a frase em espanhol: o sentido tem que encaixar sem sobra.'
    },
    {
      titulo: 'Conectivos essenciais na virada de sentido',
      html: '<p>Os conectivos são os sinais de trânsito do texto literário e ensaístico. Uma única conjunção decide se duas ideias se somam, se contradizem ou ocorrem ao mesmo tempo.</p>' +
        '<table class="tab"><tr><th>Conectivo</th><th>Sentido</th><th>Equivalente em português</th><th>Cuidado na prova</th></tr>' +
        '<tr><td><b>sin embargo</b></td><td>Oposição / contraste</td><td>no entanto, contudo</td><td>A virada de sentido ou crítica costuma vir logo após ele</td></tr>' +
        '<tr><td><b>aunque</b></td><td>Concessão / ressalva</td><td>embora, ainda que, mesmo que</td><td>Reconhece um obstáculo que não impede a ação principal</td></tr>' +
        '<tr><td><b>mientras</b></td><td>Simultaneidade ou contraste</td><td>enquanto</td><td>Pode marcar ações ao mesmo tempo ou opor duas realidades (<i>mientras que</i>)</td></tr>' +
        '<tr><td><b>además</b></td><td>Adição</td><td>além disso</td><td>Acrescenta um novo argumento ou detalhe na mesma linha</td></tr>' +
        '<tr><td><b>sino</b></td><td>Retificação / substituição</td><td>mas sim (após frase negativa)</td><td><i>"No busca fama, <b>sino</b> justicia"</i>: exclui o primeiro e afirma o segundo</td></tr>' +
        '<tr><td><b>a pesar de</b></td><td>Concessão</td><td>apesar de</td><td>Indica que algo ocorre contrariando uma condição esperada</td></tr>' +
        '<tr><td><b>todavía</b></td><td>Tempo (persistência)</td><td>ainda</td><td><b>Falso cognato!</b> Nunca traduza como "todavia/porém"</td></tr></table>' +
        '<div class="exemplo"><b>"Pero" x "Sino":</b> use <i>pero</i> para somar uma restrição sem anular o anterior (<i>"Es lento, <b>pero</b> seguro"</i>). Use <i>sino</i> depois de negação para substituir completamente o termo negado (<i>"No es un error, <b>sino</b> una elección"</i>).</div>',
      guarde: 'Memorize especialmente "sino" (= mas sim) e "todavía" (= ainda): são os dois conectivos que mais derrubam candidatos brasileiros.'
    }
  ],

  dica: {
    itens: [
      ['Cheque a última frase do microconto', 'Nos textos literários curtos, o autor constrói um cenário comum no começo e solta a ironia ou a crítica social no desfecho.'],
      ['Teste da substituição nos pronomes', 'Em questões com "lo", "les", "cuyo" ou "aquello", volte uma ou duas orações e substitua o pronome mentalmente: se for neutro ("lo"/"aquello"), procure uma ideia ou fato inteiro, não um objeto isolado.'],
      ['Viu "no..., sino..."? Pare e leia duas vezes', 'O que vem depois de "sino" é exatamente o que o autor afirma como verdadeiro; o que veio depois do "no" foi descartado.'],
      ['Poesia não é biografia literal', 'Se um poema fala de "maletas vacías" ou "puentes rotos", busque o valor simbólico (migração, saudade, distância afetiva) em vez de uma descrição prática de viagem.']
    ],
    mnemonico: 'SA-MA-SAT: Sin embargo, Aunque, Mientras, Además, Sino, A pesar de, Todavía.',
    mnemonicoNota: 'Os sete conectivos que sustentam a lógica da imensa maioria dos textos de Espanhol no ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"En la ventanilla número cuatro trabajaba el empleado más puntual del ministerio. Llegaba siempre a las ocho en punto, ordenaba sus sellos por tamaño y sonreía con ejemplar cortesía a cada ciudadano. Sin embargo, nadie recordaba haber salido de su escritorio con un trámite resuelto: su verdadero oficio no era atender al público, sino coleccionar formularios incompletos."</blockquote><p class="q-fonte">Microconto contemporâneo de ficção urbana.</p><p>A construção irônica do microconto evidencia uma crítica direcionada à</p>',
        alternativas: {
          A: 'falta de pontualidade dos servidores em repartições públicas.',
          B: 'grosseria no atendimento presencial aos cidadãos.',
          C: 'burocracia excessiva que prioriza formalidades em vez de resolver demandas.',
          D: 'escassez de formulários impressos nos ministérios.',
          E: 'substituição do trabalho humano por sistemas digitais de protocolo.'
        },
        correta: 'C'
      },
      passos: [
        'Observe a montagem da ironia: o início elogia o funcionário (<i>más puntual</i>, <i>ejemplar cortesía</i>), criando a expectativa de um serviço excelente.',
        'Localize o conectivo de virada <b>"Sin embargo"</b> ("no entanto"): ninguém lembrava de ter saído dali com um requerimento (<i>trámite</i>) resolvido.',
        'Veja o golpe final com <b>"no..., sino..."</b> ("não era..., mas sim..."): seu verdadeiro ofício não era atender o público, mas sim colecionar formulários incompletos.',
        'Elimine os distratores: o texto diz que ele era pontual (elimina A) e cortês (elimina B); não há falta de formulários (D) nem menção a sistemas digitais (E). A crítica recai sobre a burocracia estéril (C).'
      ],
      atalho: 'Elogio na primeira metade + "sin embargo" + "no..., sino..." na segunda metade = receita clássica de ironia crítica.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"Cuando mi abuela cruzó el océano con una sola maleta, trajo semillas de albahaca envueltas en un pañuelo. A mis hermanos y a mí siempre nos hablaba de aquel pueblo blanco cuyo nombre sonaba a verano. Hoy, aunque las calles han cambiado, les cuento a mis hijos la misma historia para que no olviden lo que nos trajo hasta aquí."</blockquote><p class="q-fonte">Fragmento de crônica hispano-americana sobre memória familiar.</p><p>No último período do texto, o pronome <i>"les"</i> e a expressão <i>"lo que"</i> retomam ou indicam, respectivamente,</p>',
        alternativas: {
          A: 'as sementes de manjericão / o oceano atravessado.',
          B: 'os irmãos do narrador / o lenço guardado na mala.',
          C: 'as ruas modificadas / o nome do povoado antigo.',
          D: 'a avó do narrador / a viagem de volta ao povoado.',
          E: 'os filhos do narrador / a origem e a trajetória familiar.'
        },
        correta: 'E'
      },
      passos: [
        'Analise <b>"les cuento a mis hijos"</b>: em espanhol, é muito comum duplicar o objeto indireto (<i>les</i> = <i>a mis hijos</i>). Portanto, <i>les</i> refere-se aos filhos do narrador.',
        'Analise <b>"lo que nos trajo hasta aquí"</b>: o <i>lo</i> é neutro e não retoma um objeto físico isolado (como mala ou lenço), mas o conjunto da história familiar de migração e origens que trouxe a família até o presente.',
        'Confira também o <i>cuyo</i> na segunda frase como reforço: <i>"aquel pueblo blanco cuyo nombre..."</i> = o nome daquele povoado.',
        'Apenas a alternativa E acerta simultaneamente os dois referentes.'
      ],
      atalho: 'No espanhol, o pronome "les" frequentemente antecipa o objeto indireto explícito logo em seguida ("les cuento a mis hijos"). Olhe para a frente e para trás!'
    }
  ],

  pegadinhas: [
    ['Ler a ironia ao pé da letra', 'Quando um texto literário elogia demais uma situação absurda ou injusta, o elogio é irônico. Desconfie de alternativas que levam o adjetivo positivo a sério.'],
    ['Achar que "cuyo" significa "qual" ou concorda com o possuidor', '"Cuyo/cuya" indica posse ("cujo/cuja") e concorda em gênero e número com a coisa possuída que vem DEPOIS, nunca com o possuidor que veio antes.'],
    ['Confundir "lo" neutro com "el" (artigo masculino)', '"Lo" nunca acompanha substantivo masculino sozinho; ele transforma adjetivos ou orações em ideias abstratas ("lo importante", "lo que ocurrió").'],
    ['Trocar "mientras" por "mentiras" ou "sino" por "sino de igreja"', 'Falsas associações sonoras com o português: "mientras" é "enquanto" e "sino" é "mas sim" (conjunção) ou, raramente em poesia, "destino".']
  ],

  checagem: [
    'Em poemas e microcontos, busquei o sentido figurado e a virada do desfecho em vez da tradução literal?',
    'Identifiquei se o tom do texto é sério, nostálgico ou irônico comparando o que é dito com o contexto?',
    'Ao resolver uma questão de pronome ("lo", "les", "cuyo", "aquello"), testei a substituição na frase original?',
    'Reconheci corretamente o valor lógico de "sin embargo", "aunque", "sino", "mientras", "a pesar de" e "todavía"?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"En el patio de mi infancia<br>el tiempo no tenía reloj,<br>sino la sombra larga de un naranjo<br>que medía la tarde en silencio.<br>Todavía guardo en las manos<br>el olor de aquella tierra húmeda."</blockquote><p class="q-fonte">Poema lírico contemporâneo em língua espanhola.</p><p>No poema, a evocação da infância constrói-se principalmente por meio da</p>',
      alternativas: {
        A: 'reclamação contra a lentidão das tardes no campo.',
        B: 'memória afetiva marcada por sensações e por uma vivência livre do tempo.',
        C: 'descrição técnica das técnicas de cultivo de laranjeiras.',
        D: 'recusa do eu lírico em lembrar acontecimentos do passado.',
        E: 'pressa do cotidiano moderno medida por relógios digitais.'
      },
      correta: 'B',
      comentario: 'O eu lírico opõe o relógio ("no tenía reloj, sino la sombra larga de un naranjo") a uma percepção natural e tranquila do tempo, e usa "Todavía guardo" ("ainda guardo") com o cheiro da terra úmida para expressar memória afetiva e sensorial.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"Aunque levanten muros de cemento<br>y cambien el nombre de nuestras plazas,<br>la música cruza cualquier frontera<br>porque no pide permiso ni pasaporte.<br>Todavía cantan los barrios del sur<br>mientras la ciudad finge no escuchar."</blockquote><p class="q-fonte">Letra de canção latino-americana contemporânea.</p><p>Nos versos da canção, a música é retratada como um elemento que</p>',
      alternativas: {
        A: 'depende de autorizações oficiais para circular entre países vizinhos.',
        B: 'desapareceu dos bairros periféricos após a mudança nos nomes das praças.',
        C: 'serve para reforçar o isolamento construído pelos muros urbanos.',
        D: 'resiste às barreiras físicas e à indiferença urbana, mantendo viva a expressão cultural.',
        E: 'passou a ser ouvida com entusiasmo por toda a cidade após a reforma das praças.'
      },
      correta: 'D',
      comentario: '"Aunque" ("embora") mostra que muros e mudanças de nome não impedem a música de cruzar fronteiras; "Todavía cantan" ("ainda cantam") e "mientras la ciudad finge no escuchar" ("enquanto a cidade finge não ouvir") reforçam resistência cultural diante da indiferença.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"Durante años, la librería del pasaje sobrevivió gracias a un grupo fiel de lectores cuya curiosidad parecía inagotable. Cuando el propietario anunció el cierre por falta de recursos, muchos clientes se organizaron para comprar libros cada semana. A pesar de ese gesto solidario, aquello no bastó para cubrir el alquiler del local, pero logró algo inesperado: transformó la antigua librería en una cooperativa cultural del barrio."</blockquote><p class="q-fonte">Adaptado de crônica cultural publicada em Buenos Aires.</p><p>No texto, a palavra <i>"cuya"</i> e o pronome <i>"aquello"</i> estabelecem coesão ao remeterem, respectivamente, a</p>',
      alternativas: {
        A: 'um grupo fiel de leitores / a mobilização dos clientes para comprar livros.',
        B: 'a livraria da passagem / o fechamento definitivo do comércio.',
        C: 'a curiosidade inesgotável / o valor elevado do aluguel do imóvel.',
        D: 'o proprietário da livraria / a criação de uma cooperativa cultural.',
        E: 'a falta de recursos / o interesse dos moradores antigos do bairro.'
      },
      correta: 'A',
      comentario: 'Em "un grupo fiel de lectores cuya curiosidad parecía inagotable", "cuya" indica que a curiosidade pertence ao grupo fiel de leitores (concordando com "curiosidad", feminino singular). Já o demonstrativo neutro "aquello" ("aquilo") retoma a ação inteira anterior: a mobilização dos clientes comprando livros toda semana ("ese gesto solidario"), que não bastou para pagar o aluguel.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"La nueva aplicación promete devolvernos el tiempo perdido: envía cuarenta alertas diarias para recordarnos que debemos respirar despacio, desconectarnos de las pantallas y disfrutar del momento presente. Además, cobra una suscripción mensual por enseñarnos a vivir sin apuro. A pesar de tantas facilidades, confieso que ayer no pude relajarme porque estuve toda la tarde configurando las notificaciones de calma."</blockquote><p class="q-fonte">Crônica satírica sobre tecnologia e cotidiano.</p><p>O humor irônico da crônica decorre principalmente da contradição entre</p>',
      alternativas: {
        A: 'o preço baixo da assinatura e a baixa qualidade técnica do aplicativo.',
        B: 'a recusa do narrador em usar celular e a obrigação de trabalhar online.',
        C: 'a gratuidade das ferramentas digitais e o desinteresse dos usuários por saúde.',
        D: 'a facilidade de configurar alertas e a falta de tempo para dormir bem.',
        E: 'a promessa de desconexão e calma e o excesso de notificações gerado pelo próprio aplicativo.'
      },
      correta: 'E',
      comentario: 'A ironia nasce do paradoxo: o aplicativo promete desconexão das telas e tranquilidade, mas envia 40 alertas por dia e faz o narrador passar a tarde inteira configurando "notificações de calma". Os conectivos "Además" (soma o absurdo da mensalidade) e "A pesar de" (reforça o tom irônico de "tantas facilidades") sustentam a crítica.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<blockquote>"En el viejo cuaderno de actas del pueblo figuran con minuciosa caligrafía las visitas de gobernadores, los discursos inaugurales y las placas de bronce. Sin embargo, no aparece una sola línea sobre las mujeres que sostuvieron la escuela durante la sequía, ni sobre el carpintero que reparó el puente tras la inundación. Aquello que la historia oficial decidió callar no desapareció del todo, sino que sigue vivo en las sobremesas, mientras los mayores les transmiten a los más jóvenes los nombres verdaderos de la memoria."</blockquote><p class="q-fonte">Fragmento de crônica literária hispano-americana.</p><p>Ao articular recursos de coesão e contraste, o narrador sustenta que a memória coletiva do povoado</p>',
      alternativas: {
        A: 'coincide inteiramente com os registros formais preservados no caderno de atas.',
        B: 'perdeu-se de forma irreversível porque os moradores deixaram de frequentar a escola.',
        C: 'mantém-se viva pela transmissão oral familiar, preservando sujeitos silenciados pelos registros oficiais.',
        D: 'limita-se a homenagear governadores e obras inauguradas com placas de bronze.',
        E: 'foi apagada pelos mais velhos para evitar conflitos com as autoridades locais.'
      },
      correta: 'C',
      comentario: 'O narrador opõe os registros oficiais ("caderno de atas") ao silêncio sobre pessoas comuns (mulheres da escola, carpinteiro) via "Sin embargo". Em seguida, "Aquello que la historia oficial decidió callar" (retomando esses apagamentos) liga-se a "no desapareció..., sino que sigue vivo en las sobremesas" ("mas sim continua vivo nas conversas à mesa"), enquanto os mais velhos transmitem ("les transmiten") esses nomes aos jovens.'
    }
  ]
};
