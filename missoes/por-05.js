/* Missão · Português 05 · Funções da linguagem
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-05'] = {
  id: 'por-05',
  materia: 'por',
  titulo: 'Funções da linguagem',
  gancho: 'Descobrir para onde o texto aponta, o que nunca depende do assunto que ele trata.',
  minutos: 30,

  abertura: {
    incidencia: 'Vocabulário fechado: são sempre os mesmos seis nomes',
    porque: 'As seis funções foram descritas pelo linguista Roman Jakobson, e cada uma corresponde a um elemento da comunicação: emissor, receptor, mensagem, canal, código e referente. O que varia é o texto de partida: poema, crônica, reportagem, depoimento, capa de revista. O erro clássico é decidir pelo <b>tema</b> do texto, em vez de decidir pelo <b>foco</b> do ato de comunicação.',
    estudar: [
      'O pareamento entre cada função e o elemento que ela destaca',
      'A função depende do foco, e nunca do tema',
      'As marcas de cada função no texto',
      'Metalinguística e poética, as que mais rendem questão',
      'A alternativa que só repete a definição de manual'
    ],
    formulas: [
      ['referencial · emotiva', 'foco no assunto · foco em quem fala'],
      ['conativa · fática', 'foco em quem ouve · foco no contato'],
      ['metalinguística · poética', 'foco na língua · foco na forma']
    ],
    napratica: 'Um mesmo tema aceita todas as funções. Um texto sobre chuva pode informar o volume de precipitação, expressar a tristeza de quem olha a janela, mandar fechar a janela, perguntar "está me ouvindo com esse barulho?", explicar o que significa "temporal" ou brincar com o som das palavras num verso.'
  },

  teoria: [
    {
      titulo: 'Seis elementos, seis funções',
      html: '<table class="tab"><tr><th>Elemento</th><th>Função</th><th>O texto está focado em</th></tr>' +
        '<tr><td>Referente</td><td>Referencial</td><td>aquilo sobre o que se fala</td></tr>' +
        '<tr><td>Emissor</td><td>Emotiva</td><td>quem fala e o que sente</td></tr>' +
        '<tr><td>Receptor</td><td>Conativa</td><td>quem ouve, e no que ele deve fazer</td></tr>' +
        '<tr><td>Canal</td><td>Fática</td><td>o contato em si</td></tr>' +
        '<tr><td>Código</td><td>Metalinguística</td><td>a própria língua</td></tr>' +
        '<tr><td>Mensagem</td><td>Poética</td><td>como a mensagem foi construída</td></tr></table>' +
        '<p><b>Referencial</b> informa: notícia, verbete, texto didático. Terceira pessoa, dado verificável, sem avaliação.</p>' +
        '<p><b>Emotiva</b> põe quem fala no centro: primeira pessoa, adjetivo de valor, exclamação.</p>' +
        '<p><b>Conativa</b> quer que o receptor faça algo: imperativo, vocativo, segunda pessoa. Publicidade, campanha, manual.</p>' +
        '<p><b>Fática</b> cuida do contato, e não do conteúdo: "Alô? Está me ouvindo? Então, como eu ia dizendo, né?"</p>',
      guarde: 'Pergunte para onde o texto aponta: assunto, quem fala, quem ouve, contato, língua ou a própria forma.'
    },
    {
      titulo: 'Metalinguística e poética',
      html: '<p><b>Metalinguística</b>: a linguagem fala dela mesma. Dicionário, gramática, filme sobre cinema, poema sobre escrever poema.</p>' +
        '<div class="alerta"><b>Depoimento de autor sobre a própria obra é metalinguagem.</b> Quando um poeta conta como um poema nasceu, ele usa a linguagem para falar de um produto da linguagem. Isso não vira função emotiva só porque ele menciona o desânimo que sentia: o assunto continua sendo o poema.</div>' +
        '<p><b>Poética</b>: a construção chama atenção para si, com rima, ritmo, repetição, jogo de palavras, ambiguidade, escolha sonora. Não é exclusiva de poema: mora em slogan, manchete e capa de revista.</p>' +
        '<div class="alerta"><b>A armadilha mais cara do assunto.</b> Quando o comando pergunta o que <i>evidencia</i> a função poética naquele texto, a alternativa "a linguagem volta-se para si mesma" repete a definição de manual e costuma estar errada. A resposta é o <b>recurso concreto</b> usado ali.</div>' +
        '<p><b>Uma função predominar não faz as outras sumirem.</b> Um poema pode ser poético no conjunto e ter um verso claramente emotivo. Se a pergunta cita um verso, vale a função daquele verso.</p>',
      guarde: 'Definição não é evidência. Se o comando pede o que comprova a função num texto específico, procure o recurso empregado.'
    },
    {
      titulo: 'Como identificar na prática',
      html: '<table class="tab"><tr><th>Função</th><th>Marcas</th><th>Gêneros</th></tr>' +
        '<tr><td>Referencial</td><td>terceira pessoa, dado, linguagem objetiva</td><td>notícia, verbete, relatório</td></tr>' +
        '<tr><td>Emotiva</td><td>primeira pessoa, adjetivo de valor, exclamação</td><td>diário, crônica pessoal, carta</td></tr>' +
        '<tr><td>Conativa</td><td>imperativo, vocativo, segunda pessoa</td><td>anúncio, campanha, manual</td></tr>' +
        '<tr><td>Fática</td><td>saudação, checagem de contato</td><td>conversa, ligação</td></tr>' +
        '<tr><td>Metalinguística</td><td>definição, comentário sobre a língua ou a obra</td><td>dicionário, prefácio, entrevista com autor</td></tr>' +
        '<tr><td>Poética</td><td>rima, repetição, jogo sonoro, ambiguidade</td><td>poema, slogan, manchete</td></tr></table>' +
        '<p><b>Primeira pessoa é pista, nunca prova.</b> Um texto em primeira pessoa pode estar informando. Some as marcas antes de decidir.</p>' +
        '<p><b>O comando desempata:</b> "função predominante" pede a soma do texto inteiro; "função deste trecho" pede só o trecho.</p>' +
        '<p><b>Aspas em expressão figurada</b> são cobradas como recurso: chamar metais de "vitaminas da indústria" empresta a eles uma ideia de valor.</p>',
      guarde: 'Some as marcas. Se há primeira pessoa mas o resto aponta para informação, a função predominante continua referencial.'
    }
  ],

  dica: {
    itens: [
      ['Para onde aponta?', 'Seis destinos, seis funções. O tema do texto não entra na conta.'],
      ['Autor falando da própria obra é metalinguagem', 'Mesmo que ele mencione sentimentos no caminho, o assunto continua sendo um produto da linguagem.'],
      ['Desconfie da alternativa que só repete a definição', '"A linguagem volta-se para si mesma" é a definição de manual. Procure o recurso concreto: ambiguidade, repetição, jogo sonoro.'],
      ['Trecho citado manda mais que o texto inteiro', 'Se o comando cita um verso, o resto do poema vira contexto.']
    ],
    mnemonico: 'Para onde aponta?',
    mnemonicoNota: 'Seis destinos possíveis, e o assunto do texto nunca é um deles.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p><i>Vou-me embora p\'ra Pasárgada</i> foi o poema de mais longa gestação em toda a minha obra. Vi pela primeira vez esse nome Pasárgada quando tinha os meus dezesseis anos e foi num autor grego. [...] Esse nome de Pasárgada, que significa "campo dos persas" ou "tesouro dos persas", suscitou na minha imaginação uma paisagem fabulosa, um país de delícias, como o de <i>L\'invitation au Voyage</i>, de Baudelaire. Mais de vinte anos depois, quando eu morava só na minha casa da Rua do Curvelo, num momento de fundo desânimo, da mais aguda sensação de tudo o que eu não tinha feito em minha vida por motivo da doença, saltou-me de súbito do subconsciente este grito estapafúrdio: "Vou-me embora p\'ra Pasárgada!" Senti na redondilha a primeira célula de um poema, e tentei realizá-lo, mas fracassei. Alguns anos depois, em idênticas circunstâncias de desalento e tédio, me ocorreu o mesmo desabafo de evasão da "vida besta". Desta vez o poema saiu sem esforço como se já estivesse pronto dentro de mim. Gosto desse poema porque vejo nele, em escorço, toda a minha vida.</p><p class="q-fonte">BANDEIRA, M. Itinerário de Pasárgada. Rio de Janeiro: Nova Fronteira; Brasília: INL, 1984.</p><p>Os processos de interação comunicativa preveem a presença ativa de múltiplos elementos da comunicação, entre os quais se destacam as funções da linguagem. Nesse fragmento, a função da linguagem predominante é a</p>',
        alternativas: {
          A: 'emotiva, porque o poeta expõe os sentimentos de angústia que o levaram à criação poética.',
          B: 'referencial, porque o texto informa sobre a origem do nome empregado em um famoso poema de Bandeira.',
          C: 'metalinguística, porque o poeta tece comentários sobre a gênese e o processo de escrita de um de seus poemas.',
          D: 'poética, porque o texto aborda os elementos estéticos de um dos poemas mais conhecidos de Bandeira.',
          E: 'apelativa, porque o poeta tenta convencer os leitores sobre sua dificuldade de compor um poema.'
        },
        correta: 'C'
      },
      passos: [
        'Identifique o assunto: o fragmento inteiro trata de <b>um poema</b>: a origem do nome, as tentativas frustradas, o momento em que ele saiu.',
        'Um poema é produto da linguagem. Usar a linguagem para falar dele é o código falando de si: <b>metalinguística</b>.',
        'Cuidado com a primeira pessoa e com "desânimo", "desalento" e "tédio": eles são a circunstância em que o poema nasceu, e não o assunto.',
        'Elimine: A elege o sentimento, que é contexto; B reduz o texto à origem do nome; D confunde falar sobre poesia com fazer poesia; E supõe uma intenção de convencer que não existe.'
      ],
      atalho: 'O trecho vem de <i>Itinerário de Pasárgada</i>, livro em que Bandeira comenta a própria trajetória poética: metalinguagem do começo ao fim.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p><b>(DES)CONECTE-SE PARA SENTIR O PRESENTE</b></p><p>Em campanha de saúde mental divulgada em texto impresso nas estações de metrô, o slogan acima abre um folheto que convida passageiros a guardar o celular por alguns minutos durante o trajeto para perceber o entorno, respirar e conversar com quem está ao lado.</p><p class="q-fonte">Texto elaborado para treino de funções da linguagem no padrão ENEM.</p><p>No slogan que abre a campanha, a função poética da linguagem fica evidente porque</p>',
        alternativas: {
          A: 'a frase apresenta dados verificáveis sobre os riscos do uso excessivo de celulares.',
          B: 'o enunciado expressa exclusivamente o estado emocional de quem redigiu o folheto.',
          C: 'a grafia do prefixo entre parênteses cria dupla leitura simultânea na mensagem.',
          D: 'o texto explica a origem etimológica do verbo empregado no imperativo.',
          E: 'a linguagem utilizada volta-se para si mesma.'
        },
        correta: 'C'
      },
      passos: [
        'O comando já afirma que a função é poética. Ele pede <b>o que a evidencia</b> naquele slogan específico.',
        'Observe os parênteses em "(DES)CONECTE-SE": lendo sem o prefixo, "CONECTE-SE para sentir o presente" (ligue-se ao mundo ao redor); lendo com o prefixo, "DESCONECTE-SE para sentir o presente" (desligue-se das telas).',
        'A mesma estrutura gráfica concentra dois sentidos complementares ao mesmo tempo: é um <b>jogo formal com ambiguidade intencional</b>, marca concreta da função poética.',
        'Elimine: A (não há dados), B (não há confissão emocional do autor), D (não há explicação etimológica) e E (só repete a definição genérica de manual, sem apontar o mecanismo do slogan).'
      ],
      atalho: 'A alternativa E é a mais tentadora: é a definição de manual da função poética (correta em tese), mas não responde ao comando, que pede o mecanismo concreto deste slogan. Definição não é evidência.'
    }
  ],

  pegadinhas: [
    ['Classificar pelo tema do texto', 'Texto sobre sentimento não é automaticamente emotivo, e texto sobre língua não é automaticamente metalinguístico. O foco decide.'],
    ['Escolher a definição de manual em vez do mecanismo', 'Quando o comando pede o que evidencia a função, a alternativa que só enuncia a definição costuma ser distrator.'],
    ['Tomar primeira pessoa por função emotiva', 'Depoimento em primeira pessoa sobre a própria obra é metalinguagem. O "eu" aparece porque é quem conta.'],
    ['Ignorar o recorte do comando', 'Se a pergunta cita um verso específico, ela quer a função daquele verso, e não a do poema inteiro.']
  ],
  checagem: [
    'Para onde o texto aponta: assunto, emissor, receptor, contato, língua ou forma?',
    'O comando pede a função predominante ou a de um trecho?',
    'A primeira pessoa está ali para expressar sentimento ou só porque é quem conta?',
    'A alternativa nomeia o recurso concreto, ou só repete a definição?'
  ],

  praticar: [
    {
      ano: 'ENEM 2019',
      enunciado: '<p>O Instituto de Arte de Chicago disponibilizou para visualização on-line, compartilhamento ou download (sob licença Creative Commons), 44 mil imagens de obras de arte em altíssima resolução, além de livros, estudos e pesquisas sobre a história da arte.</p><p>Para o historiador da arte, Bendor Grosvenor, o sucesso das coleções on-line de acesso aberto, além de democratizar a arte, vem ajudando a formar um novo público museológico. Grosvenor acredita que quanto mais pessoas forem expostas à arte on-line, mais visitas pessoais acontecerão aos museus.</p><p>A coleção está disponível em seis categorias: paisagens urbanas, impressionismo, essenciais, arte africana, moda e animais. Também é possível pesquisar pelo nome da obra, estilo, autor ou período. Para navegar pela imagem em alta definição, basta clicar sobre ela e utilizar a ferramenta de zoom. Para fazer o download, disponível para obras de domínio público, é preciso utilizar a seta localizada do lado inferior direito da imagem.</p><p class="q-fonte">Disponível em: www.revistabula.com. Acesso em: 5 dez. 2018 (adaptado).</p><p>A função da linguagem que predomina nesse texto se caracteriza por</p>',
      alternativas: {
        A: 'evidenciar a subjetividade da reportagem com base na fala do historiador de arte.',
        B: 'convencer o leitor a fazer o acesso on-line, levando-o a conhecer as obras de arte.',
        C: 'informar sobre o acesso às imagens por meio da descrição do modo como acessá-las.',
        D: 'estabelecer interlocução com o leitor, orientando-o a fazer o download das obras de arte.',
        E: 'enaltecer a arte, buscando popularizá-la por meio da possibilidade de visualização on-line.'
      },
      correta: 'C',
      comentario: 'O texto descreve, em terceira pessoa, como navegar e baixar as imagens: informação verificável, função referencial. A D puxaria para a conativa, mas o texto descreve o procedimento sem dar ordem a ninguém.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p><b>O ouro do século 21</b></p><p>Cério, gadolínio, lutécio, promécio e érbio; sumário, térbio e disprósio; hólmio, túlio e itérbio. Essa lista de nomes esquisitos e pouco conhecidos pode parecer a escalação de um time de futebol, que ainda teria no banco de reservas lantânio, neodímio, praseodímio, európio, escândio e ítrio. Mas esses 17 metais, chamados de terras-raras, fazem parte da vida de quase todos os humanos do planeta. Chamados por muitos de "ouro do século 21", "elementos do futuro" ou "vitaminas da indústria", eles estão nos materiais usados na fabricação de lâmpadas, telas de computadores, tablets e celulares, motores de carros elétricos, baterias e até turbinas eólicas. Apesar de tantas aplicações, o Brasil, dono da segunda maior reserva do mundo desses metais, parou de extraí-los e usá-los em 2002. Agora, volta a pensar em retomar sua exploração.</p><p class="q-fonte">SILVEIRA, E. Disponível em: www.revistaplaneta.com.br. Acesso em: 6 dez. 2017 (adaptado).</p><p>As aspas sinalizam expressões metafóricas empregadas intencionalmente pelo autor do texto para</p>',
      alternativas: {
        A: 'imprimir um tom irônico à reportagem.',
        B: 'incorporar citações de especialistas à reportagem.',
        C: 'atribuir maior valor aos metais, objeto da reportagem.',
        D: 'esclarecer termos científicos empregados na reportagem.',
        E: 'marcar a apropriação de termos de outra ciência pela reportagem.'
      },
      correta: 'C',
      comentario: '"Ouro", "elementos do futuro" e "vitaminas da indústria" emprestam aos metais a ideia de riqueza e necessidade. A B afirma citação de especialista, mas o texto atribui as expressões a "muitos", sem nomear fonte.'
    },
    {
      ano: 'ENEM 2021',
      enunciado: '<p><b>Estojo escolar</b></p><p>Rio de Janeiro — Noite dessas, ciscando num desses canais a cabo, vi uns caras oferecendo maravilhas eletrônicas, bastava telefonar e eu receberia um notebook capaz de me ajudar a fabricar um navio, uma estação espacial. [...] Como pretendo viajar esses dias, habilitei-me a comprar aquilo que os caras anunciavam como o top do top em matéria de computador portátil.</p><p>No sábado, recebi um embrulho complicado que necessitava de um manual de instruções para ser aberto. [...] De repente, como vem acontecendo nos últimos tempos, houve um corte na memória e vi diante de mim o meu primeiro estojo escolar. Tinha 5 anos e ia para o jardim de infância.</p><p>Era uma caixinha comprida, envernizada, com uma tampa que corria nas bordas do corpo principal. Dentro, arrumados em divisões, havia lápis coloridos, um apontador, uma lapiseira cromada, uma régua de 20 cm e uma borracha para apagar meus erros.</p><p>[...] Da caixinha vinha um cheiro gostoso, cheiro que nunca esqueci e que me tonteava de prazer. [...]</p><p>O notebook que agora abro é negro e, em matéria de cheiro, é abominável. Cheira vilmente a telefone celular, a cabine de avião, a aparelho de ultrassonografia onde outro dia uma moça veio ver como sou por dentro. Acho que piorei de estojo e de vida.</p><p class="q-fonte">CONY, C. H. Crônicas para ler na escola. São Paulo: Objetiva, 2009 (adaptado).</p><p>No texto, há marcas da função da linguagem que nele predomina. Essas marcas são responsáveis por colocar em foco o(a)</p>',
      alternativas: {
        A: 'mensagem, elevando-a à categoria de objeto estético do mundo das artes.',
        B: 'código, transformando a linguagem utilizada no texto na própria temática abordada.',
        C: 'contexto, fazendo das informações presentes no texto seu aspecto essencial.',
        D: 'enunciador, buscando expressar sua atitude em relação ao conteúdo do enunciado.',
        E: 'interlocutor, considerando-o responsável pelo direcionamento dado à narrativa pelo enunciador.'
      },
      correta: 'D',
      comentario: 'Primeira pessoa, memória afetiva, "cheiro gostoso", "abominável", "piorei de estojo e de vida": a atitude de quem escreve ocupa o primeiro plano. É a função emotiva, focada no enunciador.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p><b>Assentamento</b></p><p>Zanza daqui<br>Zanza pra acolá<br>Fim de feira, periferia afora<br>A cidade não mora mais em mim<br>Francisco, Serafim<br>Vamos embora</p><p>Ver o capim<br>Ver o baobá<br>Vamos ver a campina quando flora<br>A piracema, rios contravim<br>Binho, Bel, Bia, Quim<br>Vamos embora</p><p>Quando eu morrer<br>Cansado de guerra<br>Morro de bem<br>Com a minha terra:<br>Cana, caqui<br>Inhame, abóbora<br>Onde só vento se semeava outrora<br>Amplidão, nação, sertão sem fim<br>Ó Manuel, Miguilim<br>Vamos embora</p><p class="q-fonte">BUARQUE, C. As cidades. Rio de Janeiro: RCA, 1998 (fragmento).</p><p>Nesse texto, predomina a função poética da linguagem. Entretanto, a função emotiva pode ser identificada no verso:</p>',
      alternativas: {
        A: '"Zanza pra acolá".',
        B: '"Fim de feira, periferia afora".',
        C: '"A cidade não mora mais em mim".',
        D: '"Onde só vento se semeava outrora".',
        E: '"Ó Manuel, Miguilim".'
      },
      correta: 'C',
      comentario: 'O verso afirma que a cidade não mora mais no eu lírico: expressa um estado interior de quem fala. Os outros descrevem paisagem ou movimento, e o E chama pessoas (vocativo, função conativa).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p><b>Doe sangue, doe tempo de vida</b></p><p>Você sabia que uma única doação pode salvar até quatro pessoas? Em períodos de férias e feriados prolongados, os estoques dos hemocentros caem drasticamente. Procure o posto de coleta mais próximo, leve um documento oficial com foto e convide um amigo para ir com você. Não espere que alguém próximo precise: faça parte dessa corrente hoje mesmo.</p><p class="q-fonte">Texto elaborado para treino de funções da linguagem no padrão ENEM.</p><p>Nesse texto de campanha comunitária, predomina a função conativa (apelativa) da linguagem, evidenciada sobretudo pelo(a)</p>',
      alternativas: {
        A: 'exposição de relatos íntimos que colocam em relevo os sentimentos do enunciador.',
        B: 'interpelação direta ao leitor por meio de verbos no imperativo e da forma "você".',
        C: 'definição de termos técnicos relacionados aos procedimentos médicos de transfusão.',
        D: 'verificação repetida do funcionamento do canal para manter o contato com o público.',
        E: 'emprego exclusivo de terceira pessoa para relatar dados estatísticos de forma neutra.'
      },
      correta: 'B',
      comentario: 'O texto dirige-se diretamente ao receptor ("Você sabia...", "com você") e utiliza verbos no imperativo ("Doe", "Procure", "leve", "convide", "Não espere", "faça") para induzir um comportamento: marcas clássicas da função conativa. A descreve a emotiva; C, a metalinguística; D, a fática; E, a referencial.'
    }
  ]
};
