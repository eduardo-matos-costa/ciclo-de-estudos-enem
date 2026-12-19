/* Missão · Português 01 · Texto argumentativo e de opinião
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-01'] = {
  id: 'por-01',
  materia: 'por',
  titulo: 'Texto argumentativo e de opinião',
  gancho: 'Separar o que o autor defende do recurso que ele usa para convencer você.',
  minutos: 35,

  abertura: {
    incidencia: 'O assunto que mais cai em Linguagens, presente em todas as provas recentes',
    porque: 'A prova raramente pergunta <b>sobre o que</b> o texto fala. Ela parte do princípio de que você entende o assunto e vai atrás do mais difícil: <b>como</b> o texto foi montado para convencer. Por isso o comando costuma trazer palavras como recurso, estratégia, procedimento e "ao recorrer a".',
    estudar: [
      'Tema, tese e estratégia: as três camadas do texto',
      'Ler o comando antes do texto: ele pede o quê ou o como?',
      'O repertório de estratégias e a marca de cada uma',
      'Concessão: o trecho que o autor admite não é a posição dele',
      'Opinião explícita, opinião implícita e descrição'
    ],
    formulas: [
      ['tema → tese → estratégia', 'as três camadas'],
      ['"recurso", "estratégia", "ao recorrer a"', 'o comando pede o como'],
      ['"embora…, mas…"', 'a tese vem depois do "mas"']
    ],
    napratica: 'Numa resenha de filme cobrada em 2021, quatro alternativas descrevem o filme e uma julga o filme. A questão inteira vive nessa diferença.'
  },

  teoria: [
    {
      titulo: 'Tema, tese e estratégia',
      html: '<p>Todo texto argumentativo tem três camadas:</p>' +
        '<table class="tab"><tr><th>Camada</th><th>O que é</th><th>Exemplo</th></tr>' +
        '<tr><td>Tema</td><td>o assunto</td><td>leitura na infância</td></tr>' +
        '<tr><td>Tese</td><td>a posição do autor</td><td>ler para crianças pequenas importa</td></tr>' +
        '<tr><td>Estratégia</td><td>o recurso para convencer</td><td>uma lista numerada de motivos</td></tr></table>' +
        '<p><b>Leia o comando antes do texto.</b> Cada formulação pede uma camada:</p>' +
        '<table class="tab"><tr><th>O comando diz</th><th>Ele pede</th></tr>' +
        '<tr><td>"o objetivo do autor é"</td><td>a tese</td></tr>' +
        '<tr><td>"a estratégia argumentativa é" · "o autor recorre a"</td><td>o mecanismo de convencimento</td></tr>' +
        '<tr><td>"o texto revela que"</td><td>uma inferência que o texto sustenta</td></tr>' +
        '<tr><td>"esse recurso contribui para"</td><td>o efeito daquele trecho, e só dele</td></tr></table>' +
        '<div class="alerta"><b>Inferir não é inventar.</b> Inferir é concluir algo que o texto sustenta sem dizer com todas as letras. Inventar é trazer para a resposta o que você sabe do assunto por fora. Alternativa verdadeira no mundo, mas que o texto não sustenta, está errada na prova.</div>',
      guarde: 'Sublinhe o verbo do comando antes de comparar alternativas. A posição do autor e o mecanismo que ele usou quase nunca são a mesma resposta.'
    },
    {
      titulo: 'As estratégias e a marca de cada uma',
      html: '<table class="tab"><tr><th>Estratégia</th><th>O que faz</th><th>Marca no texto</th></tr>' +
        '<tr><td>Pergunta retórica</td><td>pergunta sem esperar resposta, para o leitor pensar junto</td><td>interrogação que o próprio texto responde em seguida</td></tr>' +
        '<tr><td>Dado numérico</td><td>apresenta número ou medida</td><td>algarismo, %, comparação de quantidade</td></tr>' +
        '<tr><td>Citação de autoridade</td><td>invoca quem tem crédito no assunto</td><td>nome com cargo, instituição ou obra</td></tr>' +
        '<tr><td>Comparação</td><td>aproxima duas coisas</td><td>como, assim como, enquanto</td></tr>' +
        '<tr><td>Enumeração</td><td>acumula razões para dar peso</td><td>lista numerada, série com vírgulas</td></tr>' +
        '<tr><td>Exemplificação</td><td>um caso concreto prova o geral</td><td>por exemplo, é o caso de</td></tr>' +
        '<tr><td>Intertextualidade</td><td>evoca um texto que o leitor reconhece</td><td>verso de canção, provérbio, título</td></tr>' +
        '<tr><td>Concessão</td><td>admite parte do argumento contrário</td><td>ainda que, embora, por mais que</td></tr>' +
        '<tr><td>Ironia</td><td>diz o contrário do que quer dizer</td><td>aspas, exagero, contraste</td></tr></table>' +
        '<div class="alerta"><b>A concessão é a armadilha número um.</b> Em "por mais que exista uma dose de verdade nessa afirmação…", o autor reconhece o outro lado antes de desmontá-lo. Quem lê com pressa atribui ao autor a opinião do adversário.</div>',
      guarde: 'Depois de "ainda que", "embora" ou "por mais que" vem o que o autor concede. A posição dele aparece na oração seguinte, puxada por "mas", "porém" ou "no entanto".'
    },
    {
      titulo: 'Descrição, opinião explícita e opinião implícita',
      html: '<table class="tab"><tr><th>Categoria</th><th>Exemplo</th></tr>' +
        '<tr><td><b>Descrição</b>: algo que se pode conferir</td><td>"O filme acompanha apenas um personagem."</td></tr>' +
        '<tr><td><b>Opinião explícita</b>: avalia com marca visível</td><td>"O filme é intenso."</td></tr>' +
        '<tr><td><b>Opinião implícita</b>: avalia com cara de constatação</td><td>"Premiar uma abordagem tão ousada seria um passo à frente."</td></tr></table>' +
        '<p><b>O teste:</b> o trecho, sozinho, revela se o autor aprova ou reprova aquilo? Se revela, é opinião, mesmo disfarçada. Se não revela, é descrição.</p>' +
        '<p><b>Adjetivo de valor é a digital da opinião:</b> ousado, brilhante, magistral, impecável, radical. Adjetivo descritivo (húngaro, primeiro, sétima) aponta fato conferível.</p>' +
        '<p><b>A pessoa do verbo não decide.</b> Um texto todo em terceira pessoa pode avaliar o tempo inteiro pela escolha dos adjetivos.</p>' +
        '<div class="alerta"><b>O erro mais caro:</b> escolher a alternativa que concorda com a <i>sua</i> opinião sobre o tema. A prova cobra o que o texto sustenta, mesmo quando ele defende algo de que você discorda.</div>',
      guarde: 'Pergunte a cada trecho se ele revela sozinho se o autor gostou ou não. Esse teste separa descrição de julgamento melhor que qualquer lista de palavras.'
    }
  ],

  dica: {
    itens: [
      ['O caça-como', 'Antes de ler o texto, veja se o comando pergunta "o que" (objetivo, propósito) ou "como" (estratégia, recurso, "ao recorrer a"). Quem responde o quê numa pergunta de como erra bonito.'],
      ['Adjetivo de valor denuncia opinião', 'Onde aparece ousado, brilhante ou impecável, o autor está avaliando.'],
      ['Pergunta que o texto mesmo responde é retórica', 'Achou interrogação fora de uma entrevista? Se o parágrafo seguinte responde, a função é simular diálogo com o leitor.'],
      ['A alternativa boa demais é distrator', 'Se você assinaria a alternativa sem ter lido o texto, desconfie. Ela vive de parecer sensata.']
    ],
    mnemonico: 'O comando pergunta o quê ou o como?',
    mnemonicoNota: 'Sublinhe o verbo do comando antes de ler o texto, e você já sabe se a prova quer a posição do autor ou o recurso que ele usou.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p><b>A ciência do Homem-Aranha</b></p><p>Muitos dos superpoderes do querido Homem-Aranha de fato se assemelham às habilidades biológicas das aranhas e são objeto de estudo para produção de novos materiais.</p><p>O "sentido-aranha" adquirido por Peter Parker funciona quase como um sexto sentido, uma espécie de habilidade premonitória e, por isso, soa como um mero elemento ficcional. No entanto, as aranhas realmente têm um sentido mais aguçado. Na verdade, elas têm um dos sistemas sensoriais mais impressionantes da natureza.</p><p>Os pelos sensoriais das aranhas, que estão espalhados por todo o corpo, funcionam como uma forma muito boa de perceber o mundo e captar informações do ambiente. Em muitas espécies, esse tato por meio dos pelos tem papel mais importante que a própria visão, uma vez que muitas aranhas conseguem prender e atacar suas presas na completa escuridão. E por que os pelos humanos não são tão eficientes como órgãos sensoriais como os das aranhas? Primeiro, porque um ser humano tem em média 60 fios de pelo em cada cm² do corpo, enquanto algumas espécies de aranha podem chegar a ter 40 mil pelos por cm²; segundo, porque cada pelo das aranhas possui até 3 nervos para fazer a comunicação entre a sensação percebida e o cérebro, enquanto nós, seres humanos, temos apenas 1 nervo por pelo.</p><p class="q-fonte">D\'ANGELO, H. Disponível em: https://super.abril.com.br. Acesso em: 5 dez. 2018.</p><p>Como estratégia de progressão do texto, o autor simula uma interlocução com o público leitor ao recorrer à</p>',
        alternativas: {
          A: 'revelação do "sentido-aranha" adquirido pelo super-herói como um sexto sentido.',
          B: 'caracterização do afeto do público pelo super-herói marcado pela palavra "querido".',
          C: 'comparação entre os poderes do super-herói e as habilidades biológicas das aranhas.',
          D: 'pergunta retórica na introdução das causas da eficiência do sistema sensorial das aranhas.',
          E: 'comprovação das diferenças entre a constituição física do homem e da aranha por meio de dados numéricos.'
        },
        correta: 'D'
      },
      passos: [
        'Leia o comando: "estratégia" e "ao recorrer à" pedem o <b>como</b>. Alternativa que só resume conteúdo já perde.',
        'O comando entrega o efeito ("simula uma interlocução com o leitor") e pede a causa: qual recurso cria essa sensação de conversa?',
        'Procure a marca de conversa: no terceiro parágrafo há uma interrogação, e o próprio texto responde logo depois ("Primeiro… segundo…"). É <b>pergunta retórica</b>.',
        'Elimine as outras: A resume conteúdo; B é palavra afetiva, que não simula diálogo; C e E existem no texto, mas servem para explicar e comprovar, não para conversar.'
      ],
      atalho: 'As alternativas C e E não são falsas: comparação e dados numéricos realmente estão no texto. Elas erram por responder outra pergunta. É o distrator mais comum em interpretação, e a defesa é sempre o comando.'
    },
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p><b>Intenso e original, Son of Saul retrata horror do holocausto</b></p><p>Centenas de filmes sobre o holocausto já foram produzidos em diversos países do mundo, mas nenhum é tão intenso como o húngaro Son of Saul, do estreante em longa-metragens László Nemes, vencedor do Grande Prêmio do Júri no último Festival de Cannes.</p><p>Ao contrário da grande maioria das produções do gênero, que costumam oferecer uma variedade de informações didáticas e não raro cruza diferentes pontos de vista sobre o horror do campo de concentração, o filme acompanha apenas um personagem.</p><p>Ele é Saul (Géza Röhrig), um dos encarregados de conduzir as execuções de judeus como ele que, por um dia e meio, luta obsessivamente para que um menino já morto — que pode ou não ser seu filho — tenha um enterro digno e não seja simplesmente incinerado.</p><p>O acompanhamento da jornada desse prisioneiro é no sentido mais literal que o cinema pode proporcionar: a câmera está o tempo todo com o personagem, seja por sobre seus ombros, seja com um close em primeiro plano ou em sua visão subjetiva. O que se passa ao seu redor é secundário, muitas vezes desfocado.</p><p>Saul percorre diferentes divisões de Auschwitz à procura de um rabino que possa conduzir o enterro da criança, e por isso pouco se envolve nos planos de fuga que os companheiros tramam e, quando o faz, geralmente atrapalha. "Você abandonou os vivos para cuidar de um morto", acusa um deles.</p><p>Ver toda essa via crucis é por vezes duro e exige certa entrega do espectador, mas certamente é daquelas experiências cinematográficas que permanecem na cabeça por muito tempo.</p><p>O longa já está sendo apontado como o grande favorito ao Oscar de filme estrangeiro. Se levar a estatueta, certamente não faltará quem diga que a Academia tem uma preferência por quem aborda a 2ª Guerra. Por mais que exista uma dose de verdade na afirmação, premiar uma abordagem tão ousada e radical como Son of Saul não deixaria de ser um passo à frente dos votantes.</p><p class="q-fonte">Carta Capital, n. 873, 22 out. 2015.</p><p>A resenha é, normalmente, um texto de base argumentativa. Na resenha do filme Son of Saul, o trecho da sequência argumentativa que se constitui como opinião implícita é</p>',
        alternativas: {
          A: '"[...] do estreante em longa-metragens László Nemes, vencedor do Grande Prêmio do Júri no último Festival de Cannes".',
          B: '"Ele é Saul (Géza Röhrig), um dos encarregados de conduzir as execuções de judeus [...]".',
          C: '"[...] a câmera está o tempo todo com o personagem, seja por sobre seus ombros, seja com um close [...]".',
          D: '"Saul percorre diferentes divisões de Auschwitz à procura de um rabino que possa conduzir o enterro da criança [...]".',
          E: '"[...] premiar uma abordagem tão ousada e radical como Son of Saul não deixaria de ser um passo à frente dos votantes".'
        },
        correta: 'E'
      },
      passos: [
        'O comando pede <b>opinião implícita</b>: juízo de valor com aparência de constatação.',
        'Aplique o teste da aprovação: A, B, C e D dizem quem dirigiu, quem é o protagonista, como a câmera se comporta e o que o personagem faz. Tudo conferível por quem assistir.',
        'A alternativa E chama a abordagem de "ousada e radical" e a premiação de "um passo à frente". Ninguém confere com cronômetro se uma abordagem é ousada: isso mede impressão.',
        'É implícita porque o autor não diz "eu acho o filme ousado": ele monta uma hipótese sobre o Oscar e, dentro dela, trata a ousadia como fato estabelecido.'
      ],
      atalho: 'Repare na concessão que abre o período ("Por mais que exista uma dose de verdade…"): ela é o que o autor admite ao crítico. O título "Intenso e original" também é opinião, mas explícita, e por isso não está entre as alternativas.'
    }
  ],

  pegadinhas: [
    ['Responder com o que você acha do tema', 'Textos sobre tecnologia, leitura ou educação puxam a sua opinião. A prova cobra o que o texto sustenta, mesmo quando ele defende algo de que você discorda.'],
    ['Confundir o trecho concedido com a tese', 'O que vem depois de "embora" ou "por mais que" é o que o autor admite do outro lado. A posição real aparece depois do "mas" ou do "no entanto".'],
    ['Escolher a alternativa verdadeira que responde outra pergunta', 'Duas ou três alternativas descrevem coisas que realmente estão no texto, e só uma responde ao comando. Verdadeiro não é sinônimo de correto.'],
    ['Tomar terceira pessoa por neutralidade', 'Um texto sem "eu" pode avaliar o tempo inteiro pela escolha dos adjetivos. Procure o juízo, não o pronome.']
  ],
  checagem: [
    'O comando pede o quê (tese) ou o como (estratégia)?',
    'A alternativa escolhida responde ao comando, e não só é verdadeira?',
    'Tem concessão no texto? Li a posição que vem depois do "mas"?',
    'Estou respondendo pelo texto ou pela minha opinião sobre o tema?'
  ],

  praticar: [
    {
      ano: 'ENEM 2021',
      enunciado: '<p><b>Reaprender a ler notícias</b></p><p>Não dá mais para ler um jornal, revista ou assistir a um telejornal da mesma forma que fazíamos até o surgimento da rede mundial de computadores. O Observatório da Imprensa antecipou isso lá nos idos de 1996 quando cunhou o slogan "Você nunca mais vai ler jornal do mesmo jeito". De fato, hoje já não basta mais ler o que está escrito ou falado para estar bem informado. É preciso conhecer as entrelinhas e saber que não há objetividade e nem isenção absolutas, porque cada ser humano vê o mundo de uma forma diferente. Ter um pé atrás passou a ser a regra básica número um de quem passa os olhos por uma primeira página, capa de revista ou chamadas de um noticiário na TV.</p><p>Há uma diferença importante entre desconfiar de tudo e procurar ver o maior número possível de lados de um mesmo fato, dado ou evento. Apenas desconfiar não resolve porque se trata de uma atitude passiva. É claro, tudo começa com a dúvida, mas a partir dela é necessário ser proativo, ou seja, investigar, estudar, procurar os elementos ocultos que sempre existem numa notícia. No começo é um esforço solitário que pode se tornar coletivo à medida que mais pessoas descobrem sua vulnerabilidade informativa.</p><p class="q-fonte">Disponível em: www.observatoriodaimprensa.com.br. Acesso em: 30 set. 2015 (adaptado).</p><p>No texto, os argumentos apresentados permitem inferir que o objetivo do autor é convencer os leitores a</p>',
      alternativas: {
        A: 'buscarem fontes de informação comprometidas com a verdade.',
        B: 'privilegiarem notícias veiculadas em jornais de grande circulação.',
        C: 'adotarem uma postura crítica em relação às informações recebidas.',
        D: 'questionarem a prática jornalística anterior ao surgimento da internet.',
        E: 'valorizarem reportagens redigidas com imparcialidade diante dos fatos.'
      },
      correta: 'C',
      comentario: 'O texto pede "ter um pé atrás", "investigar" e "procurar os elementos ocultos": postura crítica. A e E contradizem o texto, que diz não existir isenção absoluta. A A é a alternativa "boa demais": sensata, mas o texto não fala em fontes comprometidas com a verdade.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p><b>Porque ler para crianças é um ato de amor</b></p><p>Parece que, com o avanço da tecnologia, os livros têm enfrentado cada vez mais concorrência. Por isso, é nossa função lembrar a importância da leitura em todas as fases da vida, mas principalmente na primeira infância (entre 0 e 5 anos), quando o desenvolvimento das crianças acontece de forma mais intensa.</p><p>O ato de ler com uma criança ou ler para ela vai muito além de apenas aproveitar uma história em conjunto. É um laço de amorosidade, porque oferece a ela ferramentas que vão ajudá-la a crescer forte e independente.</p><p>Se você precisa de uma motivação extra para entrar nessa rede de incentivo, fique ligado nos motivos a seguir. Adotar esse hábito em casa:</p><p>1 – cria um laço emocional com a criança; 2 – ajuda no desenvolvimento das capacidades cognitivas; 3 – ensina sobre o mundo; 4 – incentiva o processamento de informações e a imaginação.</p><p class="q-fonte">Disponível em: www.huffpost.com.br. Acesso em: 22 maio 2018 (adaptado).</p><p>Para persuadir o interlocutor sobre a importância de ler para crianças, esse texto recorre à estratégia de</p>',
      alternativas: {
        A: 'propor uma condição aos pais, pelo emprego da conjunção "se".',
        B: 'relativizar a opinião apresentada pelo autor, com o uso de "Parece que".',
        C: 'empregar uma linguagem metafórica, com o uso da expressão "laço de amorosidade".',
        D: 'enumerar razões pertinentes a esse ato, como no exemplo "ensina sobre o mundo".',
        E: 'implicar o autor do texto como corresponsável pela campanha, pelo uso de "é nossa função".'
      },
      correta: 'D',
      comentario: 'A lista numerada de quatro motivos é a estratégia que sustenta a persuasão: acumula razões para dar peso. As outras alternativas apontam marcas que existem no texto, mas não são o recurso que convence.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p><b>Se você é feito de música, este texto é pra você</b></p><p>Às vezes, no silêncio da noite, eu fico imaginando: que graça teria a vida sem música? Sem ela não há paz, não há beleza. Nos dias de festa e nas madrugadas de pranto, nas trilhas dos filmes e nas corridas no parque, o que seria de nós sem as canções que enfeitam o cotidiano com ritmo e verso? Quem nunca curou uma dor de cotovelo dançando lambada ou terminou de se afundar ouvindo sertanejo sofrência? Quantos já criticaram funk e fecharam a noite descendo até o chão? Tudo bem... Raul nos ensinou que é preferível ser essa metamorfose ambulante do que ter aquela velha opinião formada sobre tudo.</p><p>Já somos castigados com o peso das tragédias, o barulho das buzinas, os ruídos dos conflitos. É pau, é pedra, é o fim do caminho. Há uma nuvem de lágrimas sobre os olhos, você está na lanterna dos afogados, o coração despedaçado. Mas, como um sopro, da janela do vizinho, entra o samba que reanima a mente. Floresce do fundo do nosso quintal a batida que ressuscita o ânimo, sintoniza a alegria e equaliza o fôlego. Levanta, sacode a poeira, dá a volta por cima.</p><p class="q-fonte">BITTAR, L. Disponível em: www.revistabula.com. Acesso em: 21 nov. 2021 (adaptado).</p><p>Defendendo a importância da música para o bem-estar e o equilíbrio emocional das pessoas, a autora usa, como recurso persuasivo, a</p>',
      alternativas: {
        A: 'contradição, ao associar o coração despedaçado à alegria.',
        B: 'metáfora, ao citar a imagem da metamorfose ambulante.',
        C: 'intertextualidade, ao resgatar versos de letras de canções.',
        D: 'enumeração, ao mencionar diferentes ritmos musicais.',
        E: 'hipérbole, ao falar em "sofrência", "tragédias" e "afogados".'
      },
      correta: 'C',
      comentario: '"Metamorfose ambulante" (Raul Seixas), "É pau, é pedra, é o fim do caminho" (Águas de março), "Lanterna dos afogados" (Paralamas) e "Levanta, sacode a poeira, dá a volta por cima" (Volta por cima): o texto é costurado com versos de canções, coerente com o tema. A B nomeia a metamorfose, mas ela é citação de canção, não metáfora da autora.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Ora, sempre que surge uma nova técnica, ela quer demonstrar que revogará as regras e coerções que presidiram o nascimento de todas as outras invenções do passado. Ela se pretende orgulhosa e única. Como se a nova técnica carreasse com ela, automaticamente, para seus novos usuários, uma propensão natural a fazer economia de qualquer aprendizagem. Como se ela se preparasse para varrer tudo que a precedeu, ao mesmo tempo transformando em analfabetos todos os que ousassem repeli-la.</p><p>Fui testemunha dessa mudança ao longo de toda a minha vida. Ao passo que, na realidade, é o contrário que acontece. Cada nova técnica exige uma longa iniciação numa nova linguagem, ainda mais longa na medida em que nosso espírito é formatado pela utilização das linguagens que precederam o nascimento da recém-chegada.</p><p class="q-fonte">ECO, U.; CARRIÈRE, J.-C. Não contem com o fim do livro. Rio de Janeiro: Record, 2010 (adaptado).</p><p>O texto revela que, quando a sociedade promove o desenvolvimento de uma nova técnica, o que mais impacta seus usuários é a</p>',
      alternativas: {
        A: 'dificuldade na apropriação da nova linguagem.',
        B: 'valorização da utilização da nova tecnologia.',
        C: 'recorrência das mudanças tecnológicas.',
        D: 'suplantação imediata dos conhecimentos prévios.',
        E: 'rapidez no aprendizado do manuseio das novas invenções.'
      },
      correta: 'A',
      comentario: 'O primeiro parágrafo traz o que a técnica "pretende" (dispensar aprendizagem, varrer o passado). O segundo vira a chave com "na realidade, é o contrário": cada técnica exige "uma longa iniciação numa nova linguagem". D e E repetem a pretensão da técnica, que o autor desmonta.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>O preço da pressa nas telas</b></p><p>Por mais que os defensores da leitura exclusivamente digital apontem com razão a praticidade de carregar centenas de obras no bolso e a facilidade de buscar termos em segundos, reduzir a experiência de leitura à velocidade de acesso é confundir consumo de informação com compreensão profunda. Estudos sobre leitura de textos longos mostram que, no papel, a fixação espacial das páginas ajuda o leitor a reconstruir a sequência dos argumentos; na tela, o hábito de rolar rapidamente o texto favorece a leitura fragmentada, marcada por saltos e interrupções constantes.</p><p>Não se trata, portanto, de declarar guerra aos dispositivos eletrônicos, que democratizaram o acesso a acervos antes restritos, mas de reconhecer que cada suporte molda o ritmo do pensamento. Se a escola abrir mão da leitura demorada em nome da agilidade digital, formará leitores velozes para encontrar dados e despreparados para acompanhar raciocínios complexos.</p><p class="q-fonte">Texto elaborado para treino de estratégia argumentativa no padrão ENEM.</p><p>Para fortalecer seu posicionamento sem parecer radical, o autor emprega como estratégia argumentativa a</p>',
      alternativas: {
        A: 'ironia, ao ridicularizar quem utiliza dispositivos eletrônicos para ler textos longos.',
        B: 'concessão, ao reconhecer vantagens da leitura digital antes de sustentar sua crítica.',
        C: 'enumeração, ao listar diferentes gêneros literários prejudicados pela tela.',
        D: 'pergunta retórica, ao convidar o leitor a escolher entre o livro impresso e o digital.',
        E: 'citação de autoridade, ao nomear pesquisadores que condenam o uso de telas na escola.'
      },
      correta: 'B',
      comentario: 'A abertura "Por mais que os defensores... apontem com razão a praticidade..." e a ressalva "que democratizaram o acesso" concedem méritos ao lado contrário antes de defender a tese principal (o risco da leitura fragmentada). Não há ironia (A), nem lista de gêneros literários (C), nem interrogação (D), nem nomeação de especialistas (E).'
    }
  ]
};
