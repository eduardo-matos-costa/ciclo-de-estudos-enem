/* Missão · Inglês 01 · Interpretação de textos da internet e jornalísticos
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['ing-01'] = {
  id: 'ing-01',
  materia: 'ing',
  titulo: 'Interpretação de textos da internet e jornalísticos',
  gancho: 'Você não precisa traduzir todas as palavras de uma reportagem em inglês — precisa saber onde a resposta se esconde.',
  minutos: 35,

  abertura: {
    incidencia: '45,0% das questões de Inglês (Nota 10/10 · Base TRI): quase metade da prova de Língua Estrangeira',
    porque: 'A prova de Inglês do ENEM tem apenas 5 questões, e o gênero jornalístico/digital é o mais frequente: notícias de portais internacionais, blogs, posts de redes sociais e artigos de divulgação científica. O exame não cobra regras isoladas de gramática nem tradução literal; cobra leitura estratégica para identificar objetivo, fato principal, público-alvo e ponto de vista a partir de pistas visíveis.',
    estudar: [
      'Ordem de ataque no ENEM: ler o comando em português antes do texto em inglês',
      'Leitura de paratextos: título, subtítulo, fonte, URL e data situam o gênero e o tema em segundos',
      'Skimming (ideia geral) e scanning (busca direcionada de datas, números, nomes e termos-chave)',
      'Cognatos verdadeiros, palavras repetidas e estrutura da notícia (lead e pirâmide invertida)',
      'Textos da internet, blogs e divulgação científica: separar dado de pesquisa de opinião do autor'
    ],
    formulas: [
      ['Comando → Paratexto → Texto', 'ordem obrigatória: o enunciado em português já diz o que procurar'],
      ['Skimming', 'leitura rápida de título, primeira e última frase para captar o tema e o objetivo'],
      ['Scanning', 'varredura cirúrgica atrás de um dado específico pedido no comando (data, causa, número)'],
      ['Lead (5W + 1H)', 'Who, What, Where, When, Why, How — concentrados no primeiro parágrafo da notícia'],
      ['According to / warns / claims', 'verbos e expressões que atribuem uma fala a uma fonte, não necessariamente ao jornal']
    ],
    napratica: 'Em um texto sobre mudanças climáticas ou hábitos digitais, ler primeiro o comando em português, depois o título e a fonte (por exemplo, bbc.com ou nature.com) já elimina metade das alternativas antes mesmo da segunda linha.'
  },

  teoria: [
    {
      titulo: 'O método de ataque do ENEM: comando primeiro, skimming e scanning',
      html: '<p>O erro mais caro na prova de Inglês é começar pela primeira palavra do texto tentando traduzir tudo mentalmente. Quando aparece um termo desconhecido, o candidato trava e perde tempo precioso. No ENEM, <b>o enunciado e as alternativas estão em português</b> — e eles entregam o mapa da questão.</p>' +
        '<p>Adote a sequência em três passos:</p>' +
        '<ol><li><b>Leia o comando em português:</b> descubra se a questão pede a ideia central, o objetivo do texto, uma causa, uma consequência ou uma informação pontual.</li>' +
        '<li><b>Inspecione os paratextos:</b> título, subtítulo, nome do veículo, endereço do site e data. Um texto de <i>The Guardian</i> ou <i>Reuters</i> tende a informar ou analisar; um post de blog ou fórum costuma relatar experiência pessoal ou opinar; um texto de <i>ScienceDaily</i> divulga descoberta científica.</li>' +
        '<li><b>Escolha a técnica de leitura:</b> use <b>skimming</b> quando o comando pedir tema geral, finalidade ou público-alvo; use <b>scanning</b> quando pedir um dado localizado (por exemplo, "segundo o estudo, o principal motivo é...").</li></ol>' +
        '<table class="tab"><tr><th>Técnica</th><th>Quando usar</th><th>Onde focar os olhos</th></tr>' +
        '<tr><td><b>Skimming</b> (ideia geral)</td><td>Objetivo do texto, tema central, tom do autor</td><td>Título, subtítulo, fonte, primeira e última frase de cada parágrafo</td></tr>' +
        '<tr><td><b>Scanning</b> (busca pontual)</td><td>Motivo específico, dado numérico, exemplo citado</td><td>Números, datas, nomes próprios, maiúsculas e palavras-chave do comando</td></tr>' +
        '<tr><td><b>Cognatos</b></td><td>Apoio de compreensão rápida</td><td>Palavras parecidas com o português e de mesmo sentido: <i>public, global, problem, digital, access, community</i></td></tr></table>' +
        '<div class="exemplo"><b>Teste rápido de skimming:</b> só pela manchete <i>"Cities turn empty offices into affordable housing"</i> + fonte <i>reuters.com</i>, você já sabe que a reportagem trata da conversão de escritórios vazios em moradia acessível nas cidades — mesmo sem ler o corpo inteiro.</div>',
      guarde: 'Nunca traduza palavra por palavra. Leia o comando em português, situe o texto pelo título e pela fonte e só depois busque a evidência exata.'
    },
    {
      titulo: 'Anatomia do texto jornalístico: manchetes, lead e vozes da notícia',
      html: '<p>Notícias em inglês seguem a <b>pirâmide invertida</b>: o mais importante vem no topo. O primeiro parágrafo (<b>lead</b>) costuma responder a quem (<i>Who</i>), o quê (<i>What</i>), onde (<i>Where</i>), quando (<i>When</i>) e por quê (<i>Why</i>). Os parágrafos seguintes trazem detalhes, dados e declarações.</p>' +
        '<p>As manchetes em inglês (<i>headlinese</i>) têm gramática própria para economizar espaço — e quem não conhece esse código se confunde:</p>' +
        '<ul><li><b>Presente simples para fato passado:</b> <i>"Mayor signs clean air bill"</i> significa que o prefeito <b>assinou</b> o projeto, não que faz isso todo dia.</li>' +
        '<li><b>Infinitivo (<i>to</i> + verbo) para futuro:</b> <i>"Museum to open free night tours"</i> significa que o museu <b>vai abrir</b> visitas noturnas gratuitas.</li>' +
        '<li><b>Omissão de artigos e do verbo <i>to be</i>:</b> <i>"New rail line delayed by storms"</i> equivale a <i>"A new rail line was delayed by storms"</i> (foi atrasada).</li></ul>' +
        '<p>Fique atento também às <b>marcas de atribuição</b>. O jornalismo separa o fato apurado da opinião de entrevistados usando verbos e expressões específicas:</p>' +
        '<table class="tab"><tr><th>Expressão no texto</th><th>O que sinaliza</th></tr>' +
        '<tr><td><i>According to... / Data show that...</i></td><td>Dado ou informação atribuída a pesquisa, órgão ou documento</td></tr>' +
        '<tr><td><i>Critics argue / Residents warn / Advocates claim</i></td><td>Ponto de vista de um grupo específico (não necessariamente consenso)</td></tr>' +
        '<tr><td><i>However / Yet / Critics point out</i></td><td>Contraponto que limita ou questiona a afirmação anterior</td></tr></table>',
      guarde: 'Na manchete em inglês, presente indica fato recente e "to + verbo" indica plano futuro. No corpo da notícia, confira sempre quem disse cada afirmação.'
    },
    {
      titulo: 'Posts, blogs e divulgação científica: propósito, público e evidência',
      html: '<p>Na internet, nem tudo é notícia neutra. O ENEM cobra frequentemente <b>posts de redes sociais, blogs pessoais, colunas de opinião e textos de divulgação científica</b>. Reconhecer o gênero impede você de confundir um desabafo pessoal com uma reportagem, ou um estudo preliminar com uma regra definitiva.</p>' +
        '<table class="tab"><tr><th>Gênero digital</th><th>Marcas linguísticas típicas</th><th>Função mais cobrada no ENEM</th></tr>' +
        '<tr><td><b>Post / Thread / Blog</b></td><td>1ª pessoa (<i>I, we</i>), linguagem informal, hashtags, perguntas ao leitor, relatos do cotidiano</td><td>Compartilhar experiência, engajar seguidores, criticar hábito social ou dar conselho prático</td></tr>' +
        '<tr><td><b>Divulgação científica</b></td><td><i>Researchers found, study suggests, participants, evidence, linked to</i></td><td>Explicar descoberta de pesquisa, apresentar relação entre variáveis ou desmistificar crença</td></tr>' +
        '<tr><td><b>Artigo de opinião / Editorial</b></td><td>Adjetivos avaliativos (<i>urgent, flawed, essential</i>), modais (<i>should, must</i>), tomada de posição</td><td>Defender uma tese sobre tema público e convencer o leitor</td></tr></table>' +
        '<div class="alerta"><b>Atenção ao verbo de cautela científica (hedging):</b> em divulgação científica, verbos como <i>suggests</i> (sugere), <i>may</i> (pode), <i>is associated with</i> (está associado a) e <i>tends to</i> (tende a) evitam afirmações absolutas. Alternativas em português com "comprova definitivamente", "sempre" ou "elimina totalmente" costumam extrapolar o texto.</div>',
      guarde: 'Separe o gênero pela marca linguística: 1ª pessoa e tom conversacional indicam relato/opinião; "study suggests" indica divulgação científica com cautela.'
    }
  ],

  dica: {
    itens: [
      ['Leia a fonte antes do primeiro parágrafo', 'O rodapé (bbc.com, nature.com, reddit.com, unesco.org) entrega em 2 segundos se o texto é notícia, ciência, opinião de usuário ou informe institucional.'],
      ['Sublinhe cognatos e palavras repetidas', 'Mesmo sem dominar todo o vocabulário, 5 ou 6 palavras repetidas e cognatos (education, climate, workers, smartphone, privacy) revelam o eixo temático.'],
      ['Desconfie de extremos na alternativa', 'Palavras como "sempre", "nunca", "exclusivamente", "todos" e "comprova de vez" costumam transformar um texto cuidadoso em distrator errado.'],
      ['Não escolha alternativa só porque parece verdadeira', 'O ENEM coloca frases sensatas sobre internet, saúde ou meio ambiente que o texto simplesmente não mencionou. Volte e confirme no trecho.']
    ],
    mnemonico: 'C-P-S-S: Comando, Paratexto, Skimming, Scanning.',
    mnemonicoNota: 'Essa sequência impede a trava da tradução literal e leva direto ao trecho que valida o gabarito.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote><p><b>Public libraries to lend more than books as living costs rise</b></p><p>Across several British towns, public libraries are expanding their catalogs far beyond novels and reference guides. In response to rising household expenses, local councils have launched "libraries of things," allowing residents to borrow power drills, sewing machines, thermal cameras, and even musical instruments free of charge. According to program coordinators, the initiative not only reduces financial pressure on families but also cuts down on electronic waste by encouraging shared use instead of individual purchases.</p></blockquote><p class="q-fonte">Disponível em: www.theguardian.com. Acesso em: 14 maio 2024 (adaptado).</p><p>De acordo com a notícia, a ampliação do acervo das bibliotecas públicas britânicas tem como propósito</p>',
        alternativas: {
          A: 'substituir gradualmente o empréstimo de livros impressos por equipamentos digitais.',
          B: 'aliviar gastos domésticos e reduzir o descarte de objetos por meio do uso compartilhado.',
          C: 'arrecadar recursos financeiros para os conselhos locais por meio do aluguel de ferramentas.',
          D: 'incentivar moradores a produzirem instrumentos musicais e roupas em oficinas pagas.',
          E: 'restringir o acesso aos livros de referência para famílias de baixa renda.'
        },
        correta: 'B'
      },
      passos: [
        'Leia o comando: pede o <b>propósito</b> da ampliação do acervo das bibliotecas.',
        'Faça <i>skimming</i> pelo título e pela frase final: <i>"lend more than books as living costs rise"</i> (emprestar mais que livros diante da alta do custo de vida) e <i>"reduces financial pressure on families"</i> + <i>"cuts down on electronic waste by encouraging shared use"</i>.',
        'Confirme os detalhes que derrubam distratores: o empréstimo é <b>free of charge</b> (gratuito), o que elimina C (aluguel) e D (oficinas pagas); o texto diz <i>"beyond novels"</i> (além de romances), e não substituir livros, o que elimina A e E.',
        'A alternativa B sintetiza exatamente os dois benefícios citados no fechamento do parágrafo.'
      ],
      atalho: 'A estrutura "not only X but also Y" quase sempre entrega os dois elementos que aparecem juntos na alternativa correta.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote><p><b>Why we feel drained after endless scrolling</b></p><p>Many people assume that sitting on the sofa scrolling through short videos counts as rest because the body is not moving. However, cognitive neuroscientists point out that rapid switches between unrelated clips — a comedy sketch, a breaking-news alert, a recipe, an argument — force the brain to constantly reset its attention. While a brief pause online can be harmless, researchers suggest that long sessions of passive scrolling leave users more mentally fatigued than taking a ten-minute walk without a phone.</p></blockquote><p class="q-fonte">Disponível em: www.sciencedaily.com. Acesso em: 3 ago. 2024 (adaptado).</p><p>Segundo os pesquisadores citados no texto de divulgação científica, longas sessões de rolagem em vídeos curtos provocam cansaço mental porque</p>',
        alternativas: {
          A: 'impedem totalmente a prática de atividades físicas ao ar livre.',
          B: 'comprovam que qualquer pausa breve na internet prejudica a memória de longo prazo.',
          C: 'substituem o sono noturno por alertas de notícias urgentes em tempo real.',
          D: 'obrigam o cérebro a redirecionar a atenção repetidamente entre conteúdos desconexos.',
          E: 'exigem esforço corporal semelhante ao de uma caminhada de dez minutos.'
        },
        correta: 'D'
      },
      passos: [
        'Leia o comando: pede a <b>causa</b> do cansaço mental segundo os pesquisadores (estratégia de <i>scanning</i>).',
        'Localize o ponto de virada após <i>"However, cognitive neuroscientists point out that..."</i>: <i>"rapid switches between unrelated clips... force the brain to constantly reset its attention"</i> (trocas rápidas entre clipes sem relação forçam o cérebro a reajustar a atenção constantemente).',
        'Elimine os extremos e invenções: o texto diz que uma pausa breve pode ser inofensiva (<i>"can be harmless"</i>), derrubando B; não menciona sono noturno (C), nem impedimento total de exercícios (A), e diz exatamente o oposto de E (o corpo fica parado no sofá).'
      ],
      atalho: 'Em divulgação científica, a explicação real costuma vir logo depois de "However, researchers point out that..." quebrando um senso comum da primeira frase.'
    }
  ],

  pegadinhas: [
    ['Ler "to + verbo" na manchete como finalidade em vez de futuro', 'Em manchetes jornalísticas, "City to ban plastic bags" significa "Cidade vai proibir sacolas plásticas". Não traduza como "para proibir".'],
    ['Confundir senso comum inicial com a tese do texto', 'Artigos de internet e ciência adoram abrir com "Many people think..." ou "It is widely believed..." para logo em seguida rebater essa crença com "However...". A tese está depois da virada.'],
    ['Atribuir ao jornal a opinião de um grupo citado', 'Se a matéria diz "Critics claim..." ou "Some users argue...", trata-se da visão dos críticos ou usuários, não de um fato comprovado pelo veículo.'],
    ['Traduzir só palavras soltas e montar uma história na cabeça', 'Ver as palavras "phone", "walk" e "rest" não autoriza concluir que o texto recomenda usar o celular durante a caminhada. Cheque sempre a relação entre os termos.']
  ],

  checagem: [
    'Li o comando em português antes de começar a ler o texto em inglês?',
    'Observei título, subtítulo e fonte para identificar se é notícia, post ou divulgação científica?',
    'A alternativa escolhida tem evidência explícita no texto ou só parece uma frase verdadeira?',
    'Verifiquei se há "However" ou "While" mudando a ideia apresentada na primeira frase?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote><p><b>School bans smartphones — and students rediscover the hallway</b></p><p>Six months after Oakridge High School required students to lock their phones in magnetic pouches during class hours, teachers reported fewer classroom disruptions and higher focus during group tasks. Surprisingly, the biggest shift happened outside the classroom: during lunch breaks, noise levels in the cafeteria rose sharply as teenagers began talking face to face and playing board games instead of staring silently at individual screens.</p></blockquote><p class="q-fonte">Disponível em: www.bbc.com. Acesso em: 19 set. 2024 (adaptado).</p><p>De acordo com a reportagem, o efeito mais surpreendente da restrição ao uso de celulares na escola foi o(a)</p>',
      alternativas: {
        A: 'aumento do silêncio absoluto no refeitório durante o horário de almoço.',
        B: 'retomada da interação presencial entre os estudantes nos intervalos.',
        C: 'recusa dos alunos em participar de atividades coletivas dentro de sala.',
        D: 'redução da carga horária das aulas para incluir jogos de tabuleiro.',
        E: 'substituição dos celulares por tablets fornecidos pelos professores.'
      },
      correta: 'B',
      comentario: 'Usando scanning pela palavra-chave "surpreendente", chegamos a "Surprisingly, the biggest shift happened outside the classroom": os jovens voltaram a conversar cara a cara ("talking face to face") e jogar jogos de tabuleiro. A inverte o dado (o barulho subiu, não o silêncio); C, D e E inventam fatos ausentes.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote><p><b>Post by @greencommuter_uk</b></p><p>Day 45 of biking to work instead of driving. Honest update: no, it did not magically turn me into an athlete, and yes, riding in the rain still tests my patience. Still, I saved nearly £160 on fuel and parking this month, arrived less stressed than when stuck in traffic, and finally noticed three bakeries on my own street that I had driven past for five years without ever seeing. If you live under 6 km from work, give it one week before deciding it is "impossible".</p></blockquote><p class="q-fonte">Disponível em: www.threads.net. Acesso em: 11 out. 2024 (adaptado).</p><p>Ao publicar esse relato em uma rede social, o autor tem como finalidade principal</p>',
      alternativas: {
        A: 'denunciar a falta de ciclovias seguras e o preço abusivo das padarias locais.',
        B: 'comprovar cientificamente que pedalar substitui treinos esportivos profissionais.',
        C: 'desencorajar moradores de cidades chuvosas a utilizarem a bicicleta no dia a dia.',
        D: 'encorajar o uso da bicicleta em trajetos curtos ao compartilhar vantagens reais de sua experiência.',
        E: 'divulgar uma promoção comercial de estacionamentos próximos ao local de trabalho.'
      },
      correta: 'D',
      comentario: 'O gênero é um post pessoal em 1ª pessoa. Embora admita dificuldades (chuva, não virar atleta), o autor destaca economia, menos estresse e descoberta do bairro, fechando com um convite direto: "If you live under 6 km from work, give it one week...". B contradiz "did not magically turn me into an athlete"; C vai contra o convite final.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote><p><b>Urban trees cool streets more unevenly than maps suggest</b></p><p>Satellite images often estimate urban tree cover as a single citywide percentage, which can hide sharp neighborhood inequalities. A new field study conducted in twelve metropolitan areas found that lower-income districts not only had fewer mature trees than wealthier suburbs, but also recorded afternoon pavement temperatures up to 6 °C higher during heatwaves. Urban planners involved in the study argue that tree-planting budgets should prioritize heat-vulnerable blocks rather than aiming merely for citywide totals.</p></blockquote><p class="q-fonte">Disponível em: www.reuters.com. Acesso em: 2 nov. 2024 (adaptado).</p><p>Com base no estudo mencionado na reportagem, os planejadores urbanos defendem que os investimentos em arborização devem</p>',
      alternativas: {
        A: 'concentrar-se nos bairros mais expostos ao calor extremo em vez de buscar apenas médias gerais da cidade.',
        B: 'substituir estudos de campo por imagens de satélite para reduzir custos de monitoramento.',
        C: 'priorizar subúrbios de maior renda, onde árvores maduras se adaptam com mais facilidade.',
        D: 'suspender o plantio de árvores em áreas pavimentadas durante ondas de calor.',
        E: 'distribuir exatamente a mesma quantidade de mudas por quilômetro quadrado em toda a metrópole.'
      },
      correta: 'A',
      comentario: 'A última frase traz o verbo de posicionamento ("argue that"): os orçamentos devem priorizar quadras vulneráveis ao calor ("prioritize heat-vulnerable blocks") em vez de mirar apenas totais globais da cidade ("citywide totals"). B inverte a crítica às imagens de satélite; E ignora a desigualdade apontada pelo estudo.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote><p><b>Why podcasts became the quiet giant of news consumption</b></p><p>Unlike traditional radio broadcasts tied to rigid schedules, news podcasts fit seamlessly into fragmented routines — commuting, cooking, or folding laundry. Yet audience surveys reveal a nuance that media executives often overlook: listeners rarely use podcasts as their sole source of breaking news. Instead, they turn to audio shows at the end of the day for deeper context on stories they first spotted in short headlines or social media feeds.</p></blockquote><p class="q-fonte">Disponível em: www.niemanlab.org. Acesso em: 8 dez. 2024 (adaptado).</p><p>De acordo com as pesquisas de audiência citadas no texto, os ouvintes recorrem aos podcasts de notícias principalmente para</p>',
      alternativas: {
        A: 'substituir integralmente as redes sociais e os portais de manchetes rápidas.',
        B: 'acompanhar transmissões ao vivo em horários fixos semelhantes aos do rádio tradicional.',
        C: 'evitar o contato com informações jornalísticas durante tarefas domésticas cotidianas.',
        D: 'criticar executivos de mídia pelo excesso de notícias urgentes na internet.',
        E: 'aprofundar a compreensão de assuntos que viram inicialmente de forma breve em outros canais.'
      },
      correta: 'E',
      comentario: 'Após "Yet" (contudo) e "Instead" (em vez disso), o texto explicita o hábito real: os ouvintes raramente usam podcasts como única fonte (o que elimina A) e recorrem a eles para obter contexto mais profundo ("deeper context") sobre temas vistos antes em manchetes curtas ou redes sociais.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<blockquote><p><b>AI translation apps bridge gaps, but medical interpreters remain vital</b></p><p>Hospitals serving multilingual communities increasingly rely on real-time translation apps to handle routine check-ins and appointment reminders. While these tools speed up administrative tasks, a clinical review published in <i>The Lancet Digital Health</i> warns that error rates climb steeply when conversations involve less widely spoken languages, regional idioms, or complex consent forms. Because a mistranslated dosage or symptom can put a patient at risk, the review concludes that digital apps should assist — never replace — trained human interpreters in high-stakes clinical encounters.</p></blockquote><p class="q-fonte">Disponível em: www.nature.com. Acesso em: 22 jan. 2025 (adaptado).</p><p>Ao analisar o uso de aplicativos de tradução por inteligência artificial em hospitais, a revisão clínica citada adota uma postura que</p>',
      alternativas: {
        A: 'rejeita qualquer emprego de ferramentas digitais no ambiente hospitalar devido à falha constante em cadastros simples.',
        B: 'defende a substituição gradual de intérpretes humanos à medida que os pacientes aprendam termos técnicos.',
        C: 'reconhece a utilidade desses recursos em rotinas administrativas, mas alerta para seus limites em decisões clínicas sensíveis.',
        D: 'afirma que os erros de tradução ocorrem apenas em idiomas amplamente falados por causa de gírias regionais.',
        E: 'garante que formulários de consentimento traduzidos por aplicativos eliminam riscos na prescrição de doses.'
      },
      correta: 'C',
      comentario: 'Questão clássica de concessão + conclusão em divulgação científica: "While these tools speed up administrative tasks" (reconhece utilidade em rotinas administrativas) + "warns that error rates climb steeply..." + "should assist — never replace — trained human interpreters in high-stakes clinical encounters" (alerta para limites em situações críticas). A erra pelo extremo ("qualquer emprego"); D inverte "less widely spoken" para "amplamente falados"; B e E contradizem a conclusão.'
    }
  ]
};
