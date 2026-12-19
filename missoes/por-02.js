/* Missão · Português 02 · Gêneros textuais e multimodalidade
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-02'] = {
  id: 'por-02',
  materia: 'por',
  titulo: 'Gêneros textuais e multimodalidade',
  gancho: 'Reconhecer para que serve o texto que está na sua frente, e o que os recursos visuais e gráficos acrescentam à palavra.',
  minutos: 35,

  abertura: {
    incidencia: '28,0% das questões de Linguagens (Nota 10/10 · Base TRI): o assunto de maior incidência da prova',
    porque: 'A prova gosta de gêneros que circulam na vida real: cartaz de campanha, anúncio, notícia, crônica de jornal, prefácio, bilhete e infográfico. A pergunta raramente é "qual é o gênero", porque isso costuma estar evidente. Ela pede a <b>função social</b> do texto naquele contexto, a diferença entre gênero e tipo textual, ou o <b>efeito de sentido</b> produzido pela combinação de recursos verbais e gráficos/visuais.',
    estudar: [
      'Gênero e tipo textual: a diferença que a prova cobra sem avisar',
      'A relação entre o verbal e o não verbal (recursos visuais, tipográficos e espaciais)',
      'As marcas dos gêneros mais cobrados, com a crônica e as campanhas na frente',
      'Função social e suporte: para que o texto existe e onde circula',
      'Ironia construída pelo contraste entre o dito e o recurso gráfico ou contextual'
    ],
    formulas: [
      ['gênero = para que serve', 'crônica, cartaz, prefácio, bula, notícia, bilhete'],
      ['tipo = como se organiza', 'narrar, descrever, argumentar, expor, instruir (injuntivo)'],
      ['reforço · complemento · contraste', 'as 3 relações entre elementos verbais e visuais/gráficos'],
      ['suporte e assinatura', 'rodapé institucional e veículo revelam quem fala e com que propósito']
    ],
    napratica: 'Em campanhas de utilidade pública, recursos gráficos simples — como uma palavra riscada e corrigida por cima, contrastes de fonte e a assinatura de um órgão público no rodapé — constroem metade do sentido antes mesmo da última frase.'
  },

  teoria: [
    {
      titulo: 'Gênero não é tipo',
      html: '<p><b>Gênero textual</b> é uma forma de texto que a sociedade reconhece e usa para cumprir uma finalidade concreta: receita, bula, cartaz, crônica, prefácio, edital, notícia. <b>Tipo textual</b> é o modo de organização interna do discurso, e são apenas cinco:</p>' +
        '<table class="tab"><tr><th>Tipo</th><th>O que faz</th><th>Marca</th></tr>' +
        '<tr><td>Narrativo</td><td>conta fatos em sequência</td><td>verbo de ação no passado, personagem, tempo e espaço</td></tr>' +
        '<tr><td>Descritivo</td><td>apresenta características</td><td>adjetivo, verbo de estado, detalhamento</td></tr>' +
        '<tr><td>Argumentativo</td><td>defende uma posição</td><td>tese, conectivo de causa, oposição e conclusão</td></tr>' +
        '<tr><td>Expositivo</td><td>apresenta informação ou conceito</td><td>definição, dado, explicação impessoal</td></tr>' +
        '<tr><td>Injuntivo</td><td>orienta alguém a agir</td><td>verbos no imperativo ou infinitivo (manual, bula, campanha)</td></tr></table>' +
        '<p>Um gênero mistura tipos: uma crônica pode narrar no 1º parágrafo, descrever no 2º e argumentar no 3º, e continua crônica o tempo todo.</p>' +
        '<div class="alerta"><b>O tema não define o gênero.</b> Um texto sobre água ou futebol pode ser notícia, crônica, anúncio, manual ou verbete. Quem responde pelo assunto cai no distrator.</div>' +
        '<p><b>O suporte ajuda:</b> muro, rede social, jornal, porta de geladeira, primeiras páginas de um livro. Quando o enunciado informa onde o texto circula, essa pista nunca está lá por acaso.</p>',
      guarde: 'Gênero responde "para que serve e onde circula". Tipo responde "como está organizado por dentro".'
    },
    {
      titulo: 'Multimodalidade: o que o visual e o gráfico fazem junto à palavra',
      html: '<p>Texto <b>multimodal</b> combina mais de uma linguagem: cartaz, anúncio, tirinha, capa de revista, infográfico, tabela, meme. A prova quase nunca pede uma descrição neutra dos elementos visuais; ela pede o efeito que a <b>combinação</b> produz.</p>' +
        '<table class="tab"><tr><th>Relação</th><th>Como funciona</th></tr>' +
        '<tr><td>Reforço</td><td>o elemento visual/gráfico repete e amplifica o texto verbal</td></tr>' +
        '<tr><td>Complemento</td><td>cada linguagem traz parte da informação; nenhuma parte sozinha entrega o sentido completo</td></tr>' +
        '<tr><td>Contraste</td><td>o recurso visual, tipográfico ou a nota final contradiz o texto principal, gerando ironia, humor ou crítica</td></tr></table>' +
        '<p><b>O contraste é onde mora quase toda a ironia da prova.</b> Quando a manchete ou o slogan afirma uma coisa e o detalhe gráfico ou a letra miúda revela outra, a crítica nasce exatamente nesse choque.</p>' +
        '<p><b>Elemento não verbal vai muito além de ilustração:</b> cor, tamanho da fonte, caixa alta, itálico, disposição em colunas, logotipo institucional e até uma palavra <b>riscada e corrigida</b> carregam sentido próprio.</p>' +
        '<div class="exemplo"><b>Ordem de leitura:</b> primeiro o comando; depois a peça inteira — incluindo título, destaques gráficos, cantos e rodapé; só então compare as alternativas. O rodapé identifica quem fala: órgão público, ONG, marca comercial ou veículo jornalístico.</div>',
      guarde: 'Pergunte o que o recurso visual/gráfico acrescenta. Nada de novo: reforço. Informação faltante: complemento. O oposto do texto: procure ironia ou crítica.'
    },
    {
      titulo: 'Os gêneros que mais caem',
      html: '<p><b>A crônica é a campeã</b>: apareceu em todas as provas recentes. É um texto curto, nascido no jornal ou na revista, que parte de um episódio banal do cotidiano para chegar a uma reflexão maior. Tem tom de conversa, admite primeira pessoa, mistura narração e opinião e costuma terminar sem moral fechada.</p>' +
        '<table class="tab"><tr><th>Gênero</th><th>Para que existe</th><th>Marcas</th></tr>' +
        '<tr><td>Crônica</td><td>refletir sobre o cotidiano em pouco espaço</td><td>tom conversado, episódio banal, jornal/revista</td></tr>' +
        '<tr><td>Cartaz de campanha</td><td>sensibilizar ou orientar sobre uma causa social</td><td>frase curta, apelo direto, destaque gráfico, assinatura institucional</td></tr>' +
        '<tr><td>Anúncio publicitário</td><td>convencer a consumir produto ou aderir a serviço</td><td>marca comercial, persuasão, imperativo</td></tr>' +
        '<tr><td>Notícia</td><td>informar fato recente com objetividade</td><td>lide (o quê, quem, quando, onde), 3ª pessoa</td></tr>' +
        '<tr><td>Prefácio</td><td>apresentar o livro antes da leitura</td><td>fala <i>sobre</i> a obra e abre o volume</td></tr>' +
        '<tr><td>Bilhete</td><td>comunicar algo breve a alguém próximo</td><td>informalidade, concisão, suporte cotidiano</td></tr></table>' +
        '<p><b>O prefácio confunde</b> porque fala do livro estando dentro dele — e pode assumir formatos criativos (carta, diálogo, poema ou quadrinhos): o que o define é sempre a <b>função de apresentar a obra</b>.</p>',
      guarde: 'Pergunte o que aconteceria se aquele texto não existisse. A resposta é a função social, que é exatamente o que o ENEM cobra.'
    }
  ],

  dica: {
    itens: [
      ['Para que, e não sobre o que', 'O tema é armadilha, porque o mesmo assunto cabe em dez gêneros. A finalidade separa cartaz institucional de anúncio comercial e prefácio de resenha.'],
      ['Comando, estrutura inteira, detalhes', 'Leia o comando primeiro e observe a peça completa — inclusive destaques tipográficos, palavras riscadas e rodapé — antes de julgar as alternativas.'],
      ['Choque entre promessa e detalhe = ironia', 'Quando uma frase principal afirma algo grandioso e uma observação ou correção gráfica desmente aquilo, ninguém errou: a crítica mora nesse contraste.'],
      ['Assinatura no rodapé decide a autoria', 'Saber se quem assina é um ministério, uma ONG ou uma empresa comercial elimina sozinho alternativas que atribuem à peça a finalidade errada.']
    ],
    mnemonico: 'Para que, e não sobre o quê.',
    mnemonicoNota: 'A finalidade social identifica o gênero. O tema não identifica nada.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Leia o texto de uma peça de campanha educativa afixada em terminais de transporte público:</p><div class="exemplo" style="text-align:center"><p style="font-size:1.15em;margin-bottom:6px"><b>NÃO DEIXE PARA <del>AMANHÃ</del> <span style="text-decoration:underline">DEPOIS DO ACIDENTE</span> O QUE VOCÊ PODE REVISAR HOJE.</b></p><p>Freios, pneus e faróis em dia salvam quem viaja com você e quem cruza o seu caminho. Faça a manutenção preventiva antes de pegar a estrada.</p><p class="q-fonte" style="margin-top:8px">Campanha Nacional de Educação no Trânsito · Ministério dos Transportes / SENATRAN.</p></div><p>Nessa peça de campanha, a combinação da rasura gráfica na palavra "amanhã" com o texto verbal e a assinatura institucional tem a finalidade de</p>',
        alternativas: {
          A: 'divulgar promoções comerciais de oficinas mecânicas em período de férias.',
          B: 'narrar uma experiência pessoal de acidente rodoviário em tom confessional.',
          C: 'explicar o funcionamento técnico dos sistemas hidráulicos de frenagem.',
          D: 'questionar a validade dos provérbios populares na comunicação cotidiana.',
          E: 'conscientizar motoristas sobre a urgência da revisão preventiva, reforçando que adiar cuidados pode ter consequências graves.'
        },
        correta: 'E'
      },
      passos: [
        'Observe o recurso gráfico-verbal: a campanha retoma um ditado conhecido ("não deixe para amanhã...") e <b>risca</b> "amanhã" para substituí-lo por "depois do acidente".',
        'A substituição gera impacto imediato: mostra que, no trânsito, adiar a manutenção não é simples preguiça — pode ser irreversível.',
        'Confira o rodapé: assinatura do Ministério dos Transportes / SENATRAN confirma gênero de <b>campanha educativa de utilidade pública</b>, eliminando finalidade comercial (A).',
        'Elimine também B (não há narração pessoal), C (não é texto técnico expositivo) e D (o provérbio é usado para sensibilizar, não criticado).'
      ],
      atalho: 'Palavra riscada e substituída + verbo no imperativo ("Faça") + assinatura de órgão público = campanha educativa voltada à mudança de comportamento.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Leia o anúncio fictício publicado em uma coluna de humor crítico de jornal:</p><div class="exemplo"><p><b>SUPERPLANO "LIBERDADE TOTAL"*</b></p><p>Viaje quando quiser, trabalhe de qualquer lugar do planeta e aproveite 100% do seu tempo livre!**</p><p style="font-size:0.82em;margin-top:10px">*Válido apenas fora do expediente estendido de 12 horas diárias.<br>**Exceto quando houver mensagens urgentes do chefe no aplicativo durante fins de semana e feriados.</p></div><p>Nesse texto, o efeito de humor e crítica social é construído principalmente pelo(a)</p>',
        alternativas: {
          A: 'uso de vocabulário técnico inacessível ao leitor comum de jornal.',
          B: 'elogio irrestrito às vantagens do trabalho remoto contemporâneo.',
          C: 'contraste irônico entre a promessa grandiosa em destaque e as restrições escondidas nas notas de rodapé.',
          D: 'estruturação em formato de receita culinária com passos numerados.',
          E: 'ausência de relação entre o título do anúncio e as informações com asterisco.'
        },
        correta: 'C'
      },
      passos: [
        'Compare os dois níveis tipográficos da peça: o título em caixa alta e negrito promete "liberdade total" e "100% do tempo livre".',
        'As notas em fonte menor, puxadas pelos asteriscos (* e **), anulam completamente a promessa ao impor expediente de 12 horas e plantão no fim de semana.',
        'Esse choque entre o destaque publicitário e a "letra miúda" configura <b>contraste irônico</b> — parodiando anúncios reais para criticar a sobrecarga do trabalho hiperconectado.'
      ],
      atalho: 'Promessa em destaque grande + desmentido na letra miúda = contraste multimodal que gera ironia e crítica.'
    }
  ],

  pegadinhas: [
    ['Responder pelo tema do texto', 'Trânsito, bilhetes, água, leitura: o assunto puxa alternativas plausíveis por associação. A pergunta é sobre função social, efeito do recurso ou gênero.'],
    ['Tomar o texto irônico ao pé da letra', 'Quando a frase em destaque afirma o oposto do que a nota, a rasura ou o contexto mostram, ler só uma parte entrega a resposta errada.'],
    ['Confundir gênero com tipo textual', 'Narrativo, descritivo, expositivo, argumentativo e injuntivo são tipos. Crônica, cartaz, notícia e prefácio são gêneros. Se o comando pede um e a alternativa responde o outro, ela está fora.'],
    ['Ignorar o rodapé e o suporte da peça', 'Assinatura institucional, veículo de publicação e formatação dizem quem fala e com que intenção. É o primeiro detalhe que o candidato apressado pula.']
  ],
  checagem: [
    'Respondi pela finalidade social do texto, e não apenas pelo tema?',
    'Li a peça inteira, inclusive destaques gráficos, notas e rodapé?',
    'Os recursos verbais e gráficos se reforçam, se completam ou se contradizem?',
    'O comando pede gênero textual ou tipo textual?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p><b>De próprio punho</b></p><p>Estranhei muito na primeira vez que escutei a expressão "de próprio punho". Parecia que eu ia bater em alguém. Não era bem o caso. Foi numa situação bancária, dessas bem burocráticas, e eu devia escrever algo bem breve, mas com minhas mãos. Na verdade, o que importava era a autenticidade da minha caligrafia, que à época ainda era mais fluente e firme. Depois dos teclados de computador, ela rateia bastante.</p><p>[…] A despeito desse rol de chances e ferramentas para escrever, o manuscrito nunca deixou de pintar aqui e ali, muitas vezes como obrigação. Na escola, por exemplo, até hoje ele é soberano. No Enem também. Curioso, não? Fico pensando em que espaços e ocasiões ainda uso minha letra. Olhando ao redor, na minha casa, minha letra está em espaços muito delimitados e específicos: bilhetes. Eles estão principalmente na cozinha, em especial na porta da geladeira, a fim de manter a comunicação com meus coabitantes, sempre muito esquecidos ou relapsos. Mas também há bilhetes em post its na minha mesa do escritório, textinhos em garranchos por meio dos quais me comunico comigo mesma, a evitar um comportamento esquecido e relapso.</p><p>No escritório, costumo ser mais suave comigo mesma, mas também muito mais lacônica, a ponto de nem eu me entender, se passar o tempo. Em todos os casos vai minha letra, menos e mais redonda, a lápis e a tinta azul, em post its rosa-choque, colados precariamente, e todos com destino à lixeira, em breve.</p><p class="q-fonte">RIBEIRO, A. E. Disponível em: https://rascunho.com.br. Acesso em: 16 jan. 2024 (adaptado).</p><p>No que diz respeito ao gênero bilhete, a autora dessa crônica</p>',
      alternativas: {
        A: 'ressalta a formalidade na comunicação com as pessoas de sua convivência.',
        B: 'critica a ansiedade causada pela velocidade da comunicação.',
        C: 'expressa a obrigatoriedade de concisão nas anotações.',
        D: 'questiona a prática da escrita de próprio punho.',
        E: 'apresenta a diversidade de usos no cotidiano.'
      },
      correta: 'E',
      comentario: 'Bilhetes na porta da geladeira para os coabitantes e post-its no escritório para se comunicar consigo mesma: dois usos cotidianos bem distintos do mesmo gênero. A alternativa A contradiz o texto, que destaca informalidade e espontaneidade.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p><b>Ser cronista</b></p><p>Sei que não sou, mas tenho meditado ligeiramente no assunto.</p><p>Crônica é um relato? É uma conversa? É um resumo de um estado de espírito? Não sei, pois antes de começar a escrever para o Jornal do Brasil, eu só tinha escrito romances e contos.</p><p>E também sem perceber, à medida que escrevia para aqui, ia me tornando pessoal demais, correndo o risco de em breve publicar minha vida passada e presente, o que não pretendo. Outra coisa notei: basta eu saber que estou escrevendo para o jornal, isto é, para algo aberto facilmente por todo o mundo, e não para um livro, que só é aberto por quem realmente quer, para que, sem mesmo sentir, o modo de escrever se transforme. Não é que me desagrade mudar, pelo contrário. Mas queria que fossem mudanças mais profundas e interiores que não viessem a se refletir no escrever. Mas mudar só porque isso é uma coluna ou uma crônica? Ser mais leve só porque o leitor assim o quer? Divertir? Fazer passar uns minutos de leitura? E outra coisa: nos meus livros quero profundamente a comunicação profunda comigo e com o leitor. Aqui no jornal apenas falo com o leitor e agrada-me que ele fique agradado. Vou dizer a verdade: não estou contente.</p><p class="q-fonte">LISPECTOR, C. In: A descoberta do mundo. Rio de Janeiro: Rocco, 1999.</p><p>No texto, ao refletir sobre a atividade de cronista, a autora questiona características do gênero crônica, como</p>',
      alternativas: {
        A: 'relação distanciada entre os interlocutores.',
        B: 'articulação de vários núcleos narrativos.',
        C: 'brevidade no tratamento da temática.',
        D: 'descrição minuciosa dos personagens.',
        E: 'público leitor exclusivo.'
      },
      correta: 'C',
      comentario: 'Ao indagar se precisa "ser mais leve", "divertir" e "fazer passar uns minutos de leitura", Clarice questiona a brevidade e a leveza típicas da crônica jornalística. A alternativa A inverte o texto (a crônica aproxima o escritor do leitor) e a E contradiz a ideia de que o jornal é "aberto facilmente por todo o mundo".'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Leia o texto que abre a primeira página do livro <i>Cidades que falam</i>, antes do primeiro capítulo:</p><blockquote>"Quando reuni as reportagens e entrevistas que compõem este volume, minha intenção foi montar um guia para quem caminha apressado pelas calçadas sem reparar nas histórias inscritas nos muros, nas placas e nos nomes das ruas. Entre capítulos curtos, mapas comentados e depoimentos de moradores, o leitor encontrará aqui um convite para olhar o bairro com calma. Agora que o percurso está pronto, só falta você virar a página e começar a caminhada."</blockquote><p class="q-fonte">Texto produzido para fins didáticos.</p><p>Considerando sua posição no volume e seu propósito comunicativo, o que assegura o reconhecimento desse texto como prefácio é o(a)</p>',
      alternativas: {
        A: 'função social de apresentar a obra e introduzir o leitor ao conteúdo que será lido em seguida.',
        B: 'presença de vocabulário ligado à arquitetura urbana e à memória de bairros.',
        C: 'emprego exclusivo da terceira pessoa para narrar acontecimentos fictícios.',
        D: 'intenção de vender exemplares por meio de preços promocionais e descontos.',
        E: 'exigência de resumir todos os argumentos técnicos como uma conclusão final.'
      },
      correta: 'A',
      comentario: 'O gênero prefácio define-se pela função social de apresentar o livro, situar sua proposta e abrir a leitura antes dos capítulos — independentemente do tema (cidades) ou do estilo escolhido. A alternativa B cai na pegadinha de classificar o gênero pelo tema.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Leia a peça de campanha de saúde pública divulgada em redes sociais e postos de atendimento:</p><div class="exemplo" style="text-align:center"><p style="font-size:1.1em;margin-bottom:6px"><b>DOAR SANGUE LEVA <span style="text-decoration:underline">40 MINUTOS</span>.<br>PARA QUEM RECEBE, VALE <del>UM DIA</del> UMA VIDA INTEIRA.</b></p><p>Uma única doação pode salvar até quatro pessoas. Procure o hemocentro da sua cidade e agende hoje mesmo.</p><p class="q-fonte" style="margin-top:8px">Rede Pública de Hemocentros · Sistema Único de Saúde (SUS).</p></div><p>Nessa campanha multimodal, os recursos gráfico-verbais utilizados — sublinhado, palavra riscada e imperativo — articulam-se com o objetivo de</p>',
      alternativas: {
        A: 'comprovar estatisticamente a redução de filas hospitalares em todo o país.',
        B: 'sensibilizar o leitor e mobilizá-lo à ação, contrapondo o pequeno tempo investido ao impacto duradouro da doação.',
        C: 'criticar o tempo excessivo de espera nos atendimentos oferecidos pelos hemocentros públicos.',
        D: 'informar o leitor de forma neutra, sem buscar adesão ou mudança de atitude.',
        E: 'promover planos privados de assistência médica por meio de testemunho pessoal.'
      },
      correta: 'B',
      comentario: 'O destaque em "40 minutos" contrastado com a correção gráfica "<del>um dia</del> uma vida inteira" amplifica o valor do gesto diante do esforço mínimo, enquanto os verbos no imperativo ("Procure", "agende") e a assinatura do SUS convocam o cidadão a doar. A opção D erra ao chamar a peça de neutra.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Analise o quadro que reúne três textos distintos produzidos a partir do mesmo tema — a escassez de água nas grandes cidades:</p><table class="q-tab"><tr><th>Texto</th><th>Trecho</th><th>Veículo / Suporte</th></tr><tr><td><b>I</b></td><td>"O reservatório principal da região metropolitana atingiu 28% da capacidade ontem (12), segundo boletim da companhia de saneamento."</td><td>Portal de jornalismo diário</td></tr><tr><td><b>II</b></td><td>"Feche a torneira ao escovar os dentes. Reaproveite a água da máquina de lavar para limpar calçadas. Verifique vazamentos internos mensalmente."</td><td>Folheto distribuído na conta de água</td></tr><tr><td><b>III</b></td><td>"Bastou faltar água na torneira da pia para o prédio inteiro descobrir o nome dos vizinhos no elevador — a sede, afinal, tem o hábito irônico de consertar o que a pressa desconecta."</td><td>Coluna semanal de jornal</td></tr></table><p>A comparação entre os três textos do quadro evidencia que, apesar de compartilharem o mesmo tema, eles pertencem a gêneros diferentes porque variam em função social e mobilizam, respectivamente, sequências predominantes dos tipos</p>',
      alternativas: {
        A: 'injuntivo (I), narrativo (II) e expositivo (III).',
        B: 'descritivo (I), argumentativo (II) e injuntivo (III).',
        C: 'narrativo (I), expositivo (II) e descritivo (III).',
        D: 'expositivo/informativo (I), injuntivo (II) e narrativo-reflexivo típico da crônica (III).',
        E: 'argumentativo (I), descritivo (II) e injuntivo (III).'
      },
      correta: 'D',
      comentario: 'O mesmo tema gera três gêneros distintos conforme a finalidade e o suporte: o Texto I é uma notícia (expositivo/informativo objetivo com dado e fonte); o Texto II é um folheto de orientação com verbos no imperativo ("Feche", "Reaproveite", "Verifique" = tipo injuntivo); o Texto III é uma crônica que parte de um episódio banal do cotidiano (falta d\'água no prédio) para construir uma reflexão irônica.'
    }
  ]
};
