/* Missão · Espanhol 03 · Vocabulário contextual, sinônimos e textos publicitários
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['esp-03'] = {
  id: 'esp-03',
  materia: 'esp',
  titulo: 'Vocabulário contextual, sinônimos e textos publicitários',
  gancho: 'Um único falso cognato pode virar a frase de cabeça para baixo — e um trocadilho de campanha pode valer a questão inteira.',
  minutos: 35,

  abertura: {
    incidencia: '20,0% das questões de Espanhol no ENEM (Nota 6/10 · Núcleo): foco direto em vocabulário contextual, diversidade do espanhol e campanhas educativas ou publicitárias.',
    porque: 'Mesmo quando a prova traz um texto curtíssimo — como um slogan, um anúncio social ou um diálogo regional —, ela testa se você lê pelo contexto sem cair em falsos cognatos (heterossemânticos), se reconhece expressões idiomáticas e se respeita a pluralidade dialetal do mundo hispânico.',
    estudar: [
      'Heterossemânticos campeões do ENEM e como confirmar o sentido pelo contexto',
      'Expressões idiomáticas frequentes em crônicas, diálogos e anúncios',
      'Variação dialetal do espanhol: voseo rioplatense e léxico latino-americano versus peninsular',
      'Anatomia de campanhas educativas e anúncios em texto: slogan, imperativo e público-alvo',
      'Jogos de palavras e polissemia como estratégia de persuasão publicitária'
    ],
    formulas: [
      ['Heterossemânticos', 'mesma cara do português, sentido diferente ("embarazada" = grávida; "oficina" = escritório)'],
      ['Voseo (vos tenés / vení)', 'marca dialetal legítima (Argentina, Uruguai, América Central), não é erro'],
      ['Imperativo em campanhas', '"cuida", "súmate", "no dejes", "comparte" → apelo direto ao leitor'],
      ['echar de menos / tomar el pelo', 'expressões idiomáticas: "sentir falta" / "zombar, caçoar"'],
      ['Contexto > dicionário', 'em polissemia e trocadilhos, vale o sentido ativado pela frase inteira']
    ],
    napratica: 'Numa campanha de saúde materna com o texto "Si estás embarazada, acude a nuestro taller gratuito", quem traduz no automático acha que é "uma oficina para gente envergonhada". Quem domina o léxico lê na hora: "Se você está grávida, participe do nosso curso/oficina prática gratuita".'
  },

  teoria: [
    {
      titulo: 'Os 12 heterossemânticos campeões do ENEM',
      html: '<p><b>Heterossemânticos</b> (falsos cognatos) são palavras quase idênticas às do português, mas com significado diferente. O ENEM raramente cobra uma lista solta: ele coloca essas palavras no meio de uma frase em que errar o sentido altera a resposta inteira.</p>' +
        '<table class="tab"><tr><th>Em espanhol</th><th>Parece em português</th><th>Significado real em espanhol</th></tr>' +
        '<tr><td><b>todavía</b></td><td>todavia (porém)</td><td><b>ainda</b> (<i>todavía no llegó</i> = ainda não chegou)</td></tr>' +
        '<tr><td><b>oficina</b></td><td>oficina mecânica</td><td><b>escritório</b> (local de trabalho administrativo)</td></tr>' +
        '<tr><td><b>exquisito</b></td><td>esquisito (estranho)</td><td><b>delicioso / refinado / excelente</b> (muito usado para comida)</td></tr>' +
        '<tr><td><b>embarazada</b></td><td>embaraçada (sem jeito)</td><td><b>grávida</b> (gestante)</td></tr>' +
        '<tr><td><b>largo</b></td><td>largo (amplo)</td><td><b>comprido / longo</b> (o nosso "largo" é <i>ancho</i>)</td></tr>' +
        '<tr><td><b>apellido</b></td><td>apelido (alcunha)</td><td><b>sobrenome</b> (o nosso "apelido" é <i>apodo</i>)</td></tr>' +
        '<tr><td><b>ratón / rato</b></td><td>rato / ratão</td><td><b>ratón</b> = camundongo ou mouse; <b>rato</b> = momento, tempinho (<i>un rato</i>)</td></tr>' +
        '<tr><td><b>taller</b></td><td>talher</td><td><b>oficina</b> (mecânica, artesanal ou curso prático/workshop)</td></tr>' +
        '<tr><td><b>borrar</b></td><td>borrar (sujar, manchar)</td><td><b>apagar / deletar / eliminar</b> (<i>borrar un archivo</i>)</td></tr>' +
        '<tr><td><b>acordarse</b></td><td>acordar (despertar)</td><td><b>lembrar-se</b> (despertar é <i>despertarse</i>)</td></tr>' +
        '<tr><td><b>salada</b></td><td>salada (de folhas)</td><td><b>salgada</b> (salada de verduras é <i>ensalada</i>)</td></tr>' +
        '<tr><td><b>polvo</b></td><td>polvo (animal marinho)</td><td><b>poeira / pó</b> (o animal marinho é <i>pulpo</i>)</td></tr></table>' +
        '<div class="alerta"><b>Regra de sobrevivência:</b> se a tradução "parecida com o português" produzir uma frase sem lógica ("uma sopa esquisita premiada", "apagou o polvo da estante"), pare imediatamente: você encontrou um heterossemântico!</div>',
      guarde: 'Antes de marcar uma alternativa baseada numa palavra parecida com o português, cheque se o sentido faz coerência com o resto do período.'
    },
    {
      titulo: 'Expressões idiomáticas e variação dialetal do espanhol',
      html: '<p>O espanhol é língua oficial em mais de 20 países, e o ENEM valoriza essa <b>diversidade linguística</b> — jamais tratando um dialeto como "mais correto" que outro.</p>' +
        '<ul><li><b>Voseo:</b> muito comum na Argentina, no Uruguai e em partes da América Central. Substitui <i>tú</i> por <b>vos</b>, com conjugação própria no presente e no imperativo: <i>vos sos</i> (tú eres), <i>vos tenés</i> (tú tienes), <i>vos sabés</i> (tú sabes), <i>vení</i> (ven), <i>decime</i> (dime).</li>' +
        '<li><b>Variação lexical regional:</b> o mesmo objeto muda de nome conforme o país. Exemplos recorrentes em textos hispânicos: <b>carro</b> (<i>coche</i> na Espanha; <i>auto</i> na Argentina/Chile; <i>carro</i> no México/Colômbia); <b>computador</b> (<i>ordenador</i> na Espanha; <i>computadora</i> na América Latina); <b>ônibus</b> (<i>autobús</i> na Espanha; <i>colectivo</i> na Argentina; <i>guagua</i> no Caribe/Canárias; <i>camión</i> no México); <b>suco</b> (<i>zumo</i> na Espanha; <i>jugo</i> na América Latina); <b>criança/garoto</b> (<i>niño</i>, <i>chavo</i> no México, <i>pibe</i> na Argentina).</li></ul>' +
        '<table class="tab"><tr><th>Expressão idiomática</th><th>Sentido contextual em português</th></tr>' +
        '<tr><td><b>echar de menos</b></td><td>sentir falta / sentir saudade</td></tr>' +
        '<tr><td><b>tomar el pelo</b></td><td>zombar, caçoar, tirar sarro de alguém</td></tr>' +
        '<tr><td><b>ponerse las pilas</b></td><td>esforçar-se, ficar esperto, dedicar-se</td></tr>' +
        '<tr><td><b>hacer la vista gorda</b></td><td>fazer vista grossa, fingir que não vê</td></tr>' +
        '<tr><td><b>dar en el clavo</b></td><td>acertar em cheio, descobrir o ponto exato</td></tr>' +
        '<tr><td><b>costar un ojo de la cara</b></td><td>custar muito caro ("os olhos da cara")</td></tr></table>' +
        '<div class="exemplo"><b>Como o ENEM cobra variação:</b> textos sobre o espanhol latino-americano costumam criticar o preconceito linguístico e afirmar que a variedade lexical enriquece a identidade cultural hispânica.</div>',
      guarde: 'Expressão idiomática nunca se traduz palavra por palavra, e variação dialetal no ENEM é sempre sinal de riqueza cultural, nunca de erro.'
    },
    {
      titulo: 'Campanhas educativas e textos publicitários em espanhol',
      html: '<p>Anúncios e campanhas sociais (saúde pública, trânsito, meio ambiente, leitura, combate ao preconceito) aparecem com alta frequência na prova. Mesmo em textos curtos de duas ou três frases, há elementos fixos que entregam a resposta:</p>' +
        '<ul><li><b>Finalidade comunicativa:</b> diferencie <b>campanha educativa/institucional</b> (conscientizar, prevenir, mobilizar cidadãos — geralmente assinada por ministérios, ONGs, prefeituras) de <b>publicidade comercial</b> (vender um produto ou serviço).</li>' +
        '<li><b>Verbos no imperativo e apelo direto:</b> verbos como <i>cuida</i> (cuide), <i>elige</i> (escolha), <i>súmate</i> (junte-se), <i>comparte</i> (compartilhe), <i>no mires hacia otro lado</i> (não desvie o olhar) instauram interlocução direta para convencer o leitor a agir.</li>' +
        '<li><b>Jogos de palavras e polissemia:</b> slogans costumam explorar dois sentidos da mesma palavra (ex.: <i>borrar</i> como apagar na tela e eliminar um estigma; <i>dar vida</i> como doar sangue/órgãos e alegrar; <i>desconectar</i> do celular para <i>conectar</i> com as pessoas).</li></ul>' +
        '<div class="exemplo"><b>Exemplo de leitura publicitária:</b> no slogan <i>"No borres tu historia: dona tus libros usados"</i>, o verbo <i>borrar</i> ("apagar") aproxima o descarte de livros ao esquecimento da memória, persuadindo o leitor a doar em vez de jogar fora.</div>',
      guarde: 'Em textos publicitários e campanhas, pergunte sempre: quem assina, a quem se dirige, qual verbo chama à ação e qual jogo de sentido gera persuasão?'
    }
  ],

  dica: {
    itens: [
      ['Teste do absurdo nos falsos cognatos', 'Se uma palavra parecida com o português deixar a frase sem sentido ("um prato esquisito elogiado pelo chef"), suspeite imediatamente de um heterossemântico.'],
      ['Olhe a assinatura da campanha', 'Ministério, prefeitura, biblioteca ou ONG indicam campanha de conscientização (função social), e não venda comercial.'],
      ['Imperativo + pronome = convocação', 'Formas como "súmate", "anímate", "protégete" ou no voseo ("sumate", "cuidate") marcam engajamento direto do público-alvo.'],
      ['Fuja de alternativas preconceituosas sobre língua', 'Se a questão trata de dialetos (voseo, mexicanismos, termos caribenhos), descarte qualquer opção que fale em "empobrecimento", "erro gramatical" ou "superioridade de um país".']
    ],
    mnemonico: 'TO-E-LA-BO-PO: Todavía (ainda), Oficina (escritório), Embarazada (grávida), Largo (comprido), Borrar (apagar), Polvo (poeira).',
    mnemonicoNota: 'Seis heterossemânticos que mais viram o sentido de frases em questões de Espanhol no ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"¿Estás embarazada o acabas de tener un bebé?<br>Súmate a nuestros talleres gratuitos de nutrición y cuidados en los primeros meses.<br>Todavía quedan plazas disponibles en los centros de salud del municipio.<br>Inscríbete hoy: cuidar el comienzo es cuidar toda una vida."</blockquote><p class="q-fonte">Texto de campanha de saúde pública municipal em língua espanhola.</p><p>O texto tem como finalidade principal</p>',
        alternativas: {
          A: 'convidar gestantes e mães recentes para oficinas gratuitas de cuidado infantil e nutrição.',
          B: 'alertar mulheres constrangidas sobre a falta de vagas nos postos de saúde municipais.',
          C: 'vender suplementos nutricionais produzidos por oficinas privadas do município.',
          D: 'informar que as inscrições para os cursos municipais já foram encerradas.',
          E: 'recrutar profissionais de saúde para trabalhar em escritórios públicos.'
        },
        correta: 'A'
      },
      passos: [
        'Decodifique os três heterossemânticos presentes no anúncio: <b>embarazada</b> = grávida (não "constrangida"); <b>talleres</b> = oficinas/cursos práticos (não "talheres"); <b>todavía</b> = ainda (<i>todavía quedan plazas</i> = ainda restam vagas).',
        'Observe os verbos no imperativo (<i>Súmate</i> = junte-se; <i>Inscríbete</i> = inscreva-se) e a assinatura (campanha de saúde pública municipal): trata-se de um convite gratuito de caráter social.',
        'Elimine os distratores: B cai na armadilha de "embarazada = constrangida" e inverte "ainda restam vagas"; C transforma ação gratuita em venda; D contraria "todavía quedan"; E inventa recrutamento de profissionais.',
        'A alternativa A traduz com precisão o público-alvo e o propósito da campanha.'
      ],
      atalho: 'Dois falsos cognatos ("embarazada" e "todavía") derrubam sozinhos os distratores B e D.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"—Che, ¿vos sabés si el colectivo pasa por la avenida después de las diez?<br>—Sí, claro, pero ponete las pilas porque los domingos tarda un buen rato.<br>—¡Uf! Cómo echo de menos el horario de la semana."</blockquote><p class="q-fonte">Diálogo cotidiano ambientado em Montevidéu (espanhol rioplatense).</p><p>No diálogo, as expressões <i>"ponete las pilas"</i> e <i>"echo de menos"</i> equivalem, respectivamente, a</p>',
        alternativas: {
          A: 'compre pilhas novas / jogo fora.',
          B: 'relaxe bastante / esqueço completamente.',
          C: 'fique esperto e se apresse / sinto falta.',
          D: 'espere sem pressa / prefiro evitar.',
          E: 'procure outro caminho / reclamo menos.'
        },
        correta: 'C'
      },
      passos: [
        'Situe o contexto dialetal: <i>"che"</i>, <i>"vos sabés"</i>, <i>"ponete"</i> (voseo rioplatense) e <i>"colectivo"</i> (ônibus). O primeiro falante pergunta se o ônibus passa depois das dez.',
        'Analise a resposta: o interlocutor avisa que aos domingos o ônibus demora um bom tempo (<i>un buen rato</i>) e diz <b>"ponete las pilas"</b> — expressão idiomática que significa "fique esperto, se mexa, se apresse" (nada a ver com pilhas literais, o que elimina A).',
        'Analise o fechamento: diante da demora do domingo, o falante exclama <b>"Cómo echo de menos el horario de la semana"</b> — "echar de menos" significa "sentir falta / saudade".',
        'Apenas a alternativa C traz as duas equivalências idiomáticas corretas.'
      ],
      atalho: 'Nunca aceite a tradução literal de uma expressão idiomática ("pilhas", "jogar fora"): leia a situação prática do diálogo e o sentido aparece.'
    }
  ],

  pegadinhas: [
    ['Traduzir "exquisito" como "esquisito/estranho"', 'Em espanhol, "exquisito" é um elogio forte ("delicioso", "requintado"). Para "estranho", o espanhol usa "raro" ou "extraño".'],
    ['Confundir "apellido" com "apelido" e "acordarse" com "acordar"', '"Apellido" é sobrenome (ex.: García, López); "acordarse" é lembrar-se (ex.: "no me acuerdo" = não me lembro).'],
    ['Achar que "rato" é o animal e "salada" é prato de alface', '"Rato" significa "momento/tempinho" (o animal é "ratón"), e "salada" é o adjetivo "salgada" (a salada de verduras é "ensalada").'],
    ['Interpretar o voseo como erro gramatical', 'Formas como "vos tenés", "vos sos", "vení" e "cuidate" fazem parte da norma culta e cotidiana de milhões de falantes na América do Sul e Central.']
  ],

  checagem: [
    'Chequei se alguma palavra parecida com o português ("oficina", "largo", "polvo", "borrar", "exquisito") é heterossemântico?',
    'Identifiquei expressões idiomáticas pelo contexto global da frase, evitando traduções literais absurdas?',
    'Reconheci marcas regionais (como voseo ou vocabulário latino-americano) como variação legítima da língua?',
    'No texto publicitário ou campanha, identifiquei o público-alvo, o verbo de convocação e eventual jogo de palavras?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"CUIDA CADA GOTA: EL AGUA QUE DEJAS CORRER HOY ES LA QUE FALTARÁ MAÑANA.<br>Cierra el grifo mientras te cepillas los dientes y revisa las fugas en casa.<br>Pequeños gestos diarios garantizan un futuro sostenible para toda la comunidad.<br>Campaña Municipal de Uso Responsable del Agua."</blockquote><p class="q-fonte">Anúncio institucional de campanha ambiental em língua espanhola.</p><p>Para convencer o público a aderir à campanha, o texto recorre principalmente a</p>',
      alternativas: {
        A: 'ameaças de multas elevadas para moradores que não trocarem os encanamentos.',
        B: 'dados estatísticos complexos sobre o volume dos reservatórios municipais.',
        C: 'argumentos comerciais voltados à venda de torneiras econômicas.',
        D: 'verbos no imperativo e orientações cotidianas ligadas à responsabilidade coletiva.',
        E: 'relatos históricos sobre secas ocorridas em séculos passados.'
      },
      correta: 'D',
      comentario: 'O texto usa imperativos diretos ("Cuida", "Cierra", "revisa"), orientações simples do dia a dia (fechar a torneira ao escovar os dentes, checar vazamentos — "fugas") e conecta esses gestos ao futuro sustentável da comunidade. Não há multas (A), estatísticas (B), venda (C) nem relatos históricos (E).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"Después de una larga jornada en la oficina, Lucía pasó un rato en el pequeño restaurante de la esquina. Pidió la sopa tradicional de la casa y comentó al camarero que el plato estaba exquisito, aunque la salsa del acompañamiento le resultó un poco salada."</blockquote><p class="q-fonte">Trecho de relato urbano contemporâneo em língua espanhola.</p><p>De acordo com o relato, é correto afirmar que Lucía</p>',
      alternativas: {
        A: 'passou o dia consertando carros e achou o sabor da sopa muito estranho.',
        B: 'teve um dia comprido no escritório, achou a sopa deliciosa e considerou o molho um pouco salgado.',
        C: 'encontrou um rato no restaurante após pedir uma salada como acompanhamento.',
        D: 'trabalhou num espaço amplo e reclamou que a sopa tradicional estava sem sal.',
        E: 'jantou rapidamente no escritório porque o restaurante da esquina estava fechado.'
      },
      correta: 'B',
      comentario: 'Cinco heterossemânticos decisivos: "larga" = comprida/longa; "oficina" = escritório; "un rato" = um tempo/momento; "exquisito" = delicioso; "salada" = salgada ("salsa" = molho). A e C são armadilhas literais clássicas de falso cognato.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"UNA PANTALLA NO DEBERÍA BORRAR TU DIGNIDAD.<br>Cuando reenvías un rumor o una foto sin permiso, el daño se multiplica en segundos.<br>Piensa antes de compartir. Apaga el acoso digital y enciende el respeto.<br>Red Iberoamericana de Convivencia Escolar."</blockquote><p class="q-fonte">Campanha educativa de prevenção ao ciberbullying.</p><p>Na construção persuasiva da campanha, o emprego do verbo <i>"borrar"</i> e o contraste entre <i>"apaga"</i> e <i>"enciende"</i> contribuem para</p>',
      alternativas: {
        A: 'ensinar procedimentos técnicos para recuperar arquivos apagados em celulares.',
        B: 'estimular os estudantes a compartilharem mais fotos e comentários nas redes.',
        C: 'criticar o uso de computadores nas escolas por causarem falhas de memória.',
        D: 'sugerir que o assédio virtual se resolve apenas desligando a internet da escola.',
        E: 'associar ações do universo digital à responsabilidade ética de eliminar o assédio e promover respeito.'
      },
      correta: 'E',
      comentario: '"Borrar" significa "apagar/eliminar" (usado aqui metaforicamente para não destruir a dignidade de alguém), enquanto "apaga" (desliga/apaga) e "enciende" (liga/acende) jogam com comandos de aparelhos eletrônicos para convocar uma atitude ética: eliminar o assédio digital ("acoso digital") e ativar o respeito.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"En el mundo hispanohablante, un mismo objeto cotidiano puede recibir múltiples nombres: lo que en Madrid es un ordenador y un bolígrafo, en Bogotá o Lima suele ser una computadora y un esfero o lapicero; y mientras en España se utiliza el pronombre tú, en amplias regiones de Argentina y Uruguay el voseo forma parte natural de la lengua diaria y de la literatura. Lejos de dividir a los hablantes, esta pluralidad demuestra la vitalidad histórica de un idioma compartido por más de veinte países."</blockquote><p class="q-fonte">Adaptado de artigo de divulgação linguística sobre o espanhol no mundo.</p><p>De acordo com o texto, a existência de diferentes vocábulos e formas pronominais nos países de língua espanhola evidencia que o idioma</p>',
      alternativas: {
        A: 'possui uma diversidade legítima que reflete sua vitalidade cultural e histórica.',
        B: 'tende a se fragmentar em línguas incompreensíveis devido ao uso do voseo.',
        C: 'mantém a variedade falada na Espanha como modelo exclusivo para a literatura.',
        D: 'perdeu a unidade comunicativa porque o léxico cotidiano varia entre capitais.',
        E: 'restringe o uso do voseo apenas a conversas informais sem valor literário.'
      },
      correta: 'A',
      comentario: 'O texto afirma explicitamente que, "lejos de dividir a los hablantes" ("longe de dividir os falantes" — o que elimina B e D), a pluralidade lexical e o voseo (presente tanto no cotidiano quanto na literatura — o que elimina C e E) demonstram a vitalidade histórica do espanhol.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<blockquote>"Al limpiar el desván, encontré una caja cubierta de polvo con cartas amarillentas que llevaban el apellido materno de mi bisabuela. Nadie en casa parecía acordarse de aquella rama de la familia: durante décadas, los parientes habían hecho la vista gorda ante el pasado humilde de aquellos migrantes. Al leer sus palabras, comprendí que guardar silencio había sido una forma elegante de borrarlos de nuestra historia."</blockquote><p class="q-fonte">Fragmento de crônica memorialística em língua espanhola.</p><p>Considerando o vocabulário e a expressão idiomática empregados no texto, o narrador percebe que sua família, ao longo das décadas,</p>',
      alternativas: {
        A: 'celebrou publicamente os apelidos carinhosos criados pela bisavó na juventude.',
        B: 'acordou cedo para restaurar os móveis antigos que estavam manchados no sótão.',
        C: 'fingiu ignorar a origem humilde daqueles antepassados, silenciando parte da memória familiar.',
        D: 'desconhecia a existência das cartas apenas porque elas foram escritas em outro idioma.',
        E: 'preservou cuidadosamente todos os relatos sobre os parentes migrantes desde a chegada.'
      },
      correta: 'C',
      comentario: 'A questão reúne quatro chaves de vocabulário: "polvo" = poeira; "apellido" = sobrenome (não "apelido", eliminando A); "acordarse" = lembrar-se (não "acordar", eliminando B); "borrarlos" = apagá-los; e a expressão idiomática "hacer la vista gorda" = fazer vista grossa / fingir que não vê. Assim, a família fingiu ignorar o passado humilde dos migrantes, apagando-os pelo silêncio.'
    }
  ]
};
