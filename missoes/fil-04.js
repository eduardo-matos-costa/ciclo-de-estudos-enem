/* Missão · Filosofia 04 · Razão e conhecimento na modernidade
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto ou tabela). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fil-04'] = {
  id: 'fil-04',
  materia: 'fil',
  titulo: 'Razão e conhecimento na modernidade',
  gancho: 'Como a filosofia moderna colocou o sujeito no centro, enfrentou o duelo entre razão e experiência e redefiniu a ciência e a autonomia.',
  minutos: 40,

  abertura: {
    incidencia: '18,8% das questões de Filosofia no ENEM (Nota 9/10 · Núcleo): o segundo maior bloco temático da prova.',
    porque: 'A filosofia moderna muda a pergunta central: em vez de investigar apenas o que o mundo é, ela pergunta como o sujeito humano pode conhecer com segurança. O ENEM cobra com frequência o método científico (Bacon), o duelo entre racionalismo (Descartes) e empirismo (Locke e Hume) e a síntese de Kant — tanto na teoria do conhecimento quanto na ética do dever e no Esclarecimento.',
    estudar: [
      'Revolução Científica e Francis Bacon: teoria dos ídolos, método indutivo e "saber é poder"',
      'Racionalismo de René Descartes: dúvida metódica, cogito e ideias inatas',
      'Empirismo de John Locke (tábula rasa) e David Hume (hábito e crítica à causalidade)',
      'Criticismo de Immanuel Kant: síntese entre razão e experiência e juízos sintéticos a priori',
      'Kant ético e iluminista: saída da menoridade (Esclarecimento) e imperativo categórico'
    ],
    formulas: [
      ['Francis Bacon', 'eliminar os 4 ídolos (preconceitos) + indução experimental -> "saber é poder"'],
      ['René Descartes', 'dúvida metódica -> "penso, logo existo" (cogito) -> razão e ideias inatas'],
      ['John Locke', 'mente como tábula rasa (folha em branco): todo conhecimento vem da experiência'],
      ['David Hume', 'causalidade não é necessidade lógica, mas crença produzida pelo hábito (costume)'],
      ['Kant (conhecimento)', 'criticismo: experiência fornece o conteúdo, razão fornece as formas a priori (juízos sintéticos a priori)'],
      ['Kant (ética e luzes)', 'Esclarecimento = sair da menoridade; imperativo categórico = agir por dever universalizável']
    ],
    napratica: 'Questões desse tema quase sempre montam um contraste: se o texto desconfia dos sentidos e busca certeza indubitável na razão, é Descartes; se reduz ideias a impressões e hábito, é Hume; se une sensibilidade e entendimento ou fala em dever e autonomia, é Kant.'
  },

  teoria: [
    {
      titulo: 'Revolução Científica, Bacon e o racionalismo de Descartes',
      html: '<p>Entre os séculos XVI e XVII, a <b>Revolução Científica</b> (Copérnico, Galileu, Kepler, Newton) derrubou o geocentrismo e a física escolástica. A natureza passou a ser lida como um sistema regular, decifrável por matemática e experimentos. Dois filósofos propuseram novos métodos para essa virada:</p>' +
        '<p><b>Francis Bacon</b> (<i>Novum Organum</i>) criticou a filosofia escolástica por ficar presa a silogismos estéreis sem utilidade prática. Para ele, <b>"saber é poder"</b>: conhecer as leis da natureza permite dominá-la em benefício humano. O caminho é o <b>método indutivo</b> (observar casos particulares, testar e formular leis gerais), mas antes é preciso limpar a mente dos quatro <b>ídolos</b> (falsas noções que distorcem o juízo):</p>' +
        '<ul><li><b>Ídolos da tribo:</b> falhas próprias da espécie humana (ex.: ver ordem onde há acaso).</li><li><b>Ídolos da caverna:</b> preconceitos individuais moldados por educação, hábitos e temperamento.</li><li><b>Ídolos do foro (mercado):</b> confusões geradas pelo uso impreciso das palavras na linguagem comum.</li><li><b>Ídolos do teatro:</b> sistemas filosóficos e dogmas tradicionais aceitos como peças encenadas sem crítica.</li></ul>' +
        '<p><b>René Descartes</b> (<i>Discurso do Método</i> e <i>Meditações</i>) fundou o <b>racionalismo moderno</b>. Em busca de uma verdade absolutamente segura, aplicou a <b>dúvida metódica</b> (hiperbólica): pôs em xeque os sentidos (que enganam), os sonhos e até a matemática (hipótese do gênio maligno). Sobrou uma única certeza inabalável: se duvido, penso; se penso, existo — <b><i>cogito, ergo sum</i></b>. A partir dessa verdade clara e distinta, Descartes defende que a razão possui <b>ideias inatas</b> (como as verdades lógicas e a ideia de perfeição) independentes dos sentidos, além de separar mente pensante (<i>res cogitans</i>) e corpo extenso (<i>res extensa</i>).</p>',
      guarde: 'Bacon parte da observação empírica e da limpeza dos ídolos para dominar a natureza (indução); Descartes desconfia dos sentidos e parte da razão pura pelo cogito (dedução e inatismo).'
    },
    {
      titulo: 'O empirismo britânico: Locke e a radicalização de Hume',
      html: '<p>Contra o inatismo cartesiano, o <b>empirismo britânico</b> afirma que não nascemos com ideias prontas na mente: todo conhecimento tem origem na <b>experiência</b>.</p>' +
        '<p><b>John Locke</b> (<i>Ensaio acerca do entendimento humano</i>) compara a mente ao nascer a uma <b>tábula rasa</b> (uma folha em branco). Ela é preenchida por duas fontes experienciais: a <b>sensação</b> (contato dos sentidos com objetos externos: cor, calor, forma) e a <b>reflexão</b> (percepção das operações internas da própria mente: pensar, duvidar, querer). A partir de ideias simples, o intelecto combina e forma ideias complexas.</p>' +
        '<p><b>David Hume</b> (<i>Investigação sobre o entendimento humano</i>) leva o empirismo ao limite. Ele divide as percepções em <b>impressões</b> (vivazes e diretas, captadas agora pelos sentidos ou emoções) e <b>ideias</b> (cópias enfraquecidas das impressões na memória ou imaginação). Se uma ideia metafísica não corresponde a nenhuma impressão, deve ser descartada.</p>' +
        '<div class="exemplo"><b>O golpe de Hume na causalidade e na indução.</b> Quando uma bola de bilhar bate em outra e a segunda se move, nossos sentidos veem apenas <b>sucessão constante</b> (A seguido de B), jamais uma "força necessária" invisível ligando causa e efeito. Acreditamos que o Sol nascerá amanhã não por demonstração lógica, mas pelo <b>hábito (costume)</b> acumulado pela repetição. Hume mostrou que a indução científica gera probabilidade prática, não certeza lógica absoluta.</div>' +
        '<table class="tab"><tr><th>Corrente</th><th>Autor</th><th>Origem do conhecimento</th><th>Conceito central</th></tr>' +
        '<tr><td><b>Racionalismo</b></td><td>Descartes</td><td>Razão (sentidos enganam)</td><td>Dúvida metódica, cogito, ideias inatas</td></tr>' +
        '<tr><td><b>Empirismo</b></td><td>Locke</td><td>Experiência (sensação e reflexão)</td><td>Tábula rasa, recusa ao inatismo</td></tr>' +
        '<tr><td><b>Empirismo cético</b></td><td>Hume</td><td>Impressões sensíveis</td><td>Hábito/costume explica a causalidade</td></tr></table>',
      guarde: 'Hume acordou a filosofia moderna do "sono dogmático": sem o hábito, a experiência pura não prova que o futuro será igual ao passado.'
    },
    {
      titulo: 'Immanuel Kant: criticismo, Esclarecimento e imperativo categórico',
      html: '<p><b>Immanuel Kant</b> (<i>Crítica da Razão Pura</i>) superou o impasse entre racionalismo e empirismo com o <b>criticismo</b>. Sua famosa síntese afirma que "pensamentos sem conteúdo são vazios; intuições sem conceitos são cegas": todo conhecimento começa com a experiência, mas não deriva inteiramente dela. Na <b>Revolução Copernicana</b> do conhecimento, o sujeito não é um espelho passivo: nossa mente organiza os dados sensíveis por meio de estruturas <b>a priori</b> (anteriores à experiência), como o <b>espaço</b>, o <b>tempo</b> e as <b>categorias do entendimento</b> (como causalidade). Por isso conhecemos o <b>fenômeno</b> (como as coisas aparecem à nossa mente), mas não o <b>númeno</b> (a "coisa em si").</p>' +
        '<p>Essa estrutura torna possíveis os <b>juízos sintéticos a priori</b> — afirmações que ao mesmo tempo ampliam nosso conhecimento sobre o mundo (sintéticas) e possuem validade universal e necessária (a priori), fundamentando a matemática e a física.</p>' +
        '<p>Na esfera prática e cultural, Kant definiu o <b>Esclarecimento (<i>Aufklärung</i>)</b> como a saída do ser humano de sua <b>menoridade</b> — a incapacidade de usar o próprio entendimento sem a tutela de outro, mantida por preguiça ou covardia. Seu lema é <i>Sapere aude!</i> ("ouse saber!"), defendendo o <b>uso público da razão</b>.</p>' +
        '<div class="exemplo"><b>Ética do dever (deontologia).</b> Para Kant, uma ação só tem valor moral quando praticada <b>por dever</b>, com <b>autonomia</b> racional, e não por medo de punição ou busca de vantagem (<b>imperativo hipotético</b>). A lei moral suprema é o <b>imperativo categórico</b>, com duas formulações cobradas no ENEM: (1) <i>age apenas segundo uma máxima que possas querer que se torne lei universal</i>; (2) <i>trata a humanidade, em ti e nos outros, sempre como um fim em si mesmo, nunca apenas como meio</i>.</div>',
      guarde: 'Kant é o filósofo da autonomia: no conhecimento, o sujeito estrutura o fenômeno; no Esclarecimento, pensa por conta própria; na ética, dá a si mesmo a lei moral universal.'
    }
  ],

  dica: {
    itens: [
      ['Mapeie a palavra-gatilho do empirismo', 'Tábula rasa = Locke; impressões, hábito, costume, bola de bilhar = Hume; ídolos, indução, dominar a natureza = Bacon.'],
      ['Descartes não é um cético derrotista', 'A dúvida cartesiana é metódica (ferramenta provisória), não cética (fim em si). Ele duvida de tudo justamente para achar uma certeza indestrutível: o cogito.'],
      ['Menoridade em Kant não é idade biológica', 'Menoridade é dependência intelectual voluntária (deixar padres, livros ou autoridades pensarem por você). Maioridade é autonomia da razão.'],
      ['Dever vs. consequência na ética kantiana', 'Se alguém não mente só porque teme perder clientes, age conforme o dever (por interesse), mas sem valor moral pleno em Kant. O imperativo categórico não depende do resultado.']
    ],
    mnemonico: 'BACON limpa ídolos · DESCARTES duvida · LOCKE apaga a folha · HUME cria o hábito · KANT une tudo no sujeito.',
    mnemonicoNota: 'Cinco verbos em sequência cronológica cobrem toda a teoria do conhecimento moderna.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Considerando que os nossos sentidos às vezes nos enganam, quis supor que não havia coisa alguma que fosse tal como eles nos fazem imaginar. Mas logo notei que, enquanto eu queria pensar que tudo era falso, cumpria necessariamente que eu, que pensava, fosse alguma coisa. E, notando que esta verdade — eu penso, logo existo — era tão firme e tão certa que todas as mais extravagantes suposições dos céticos não seriam capazes de abalá-la, julguei que podia aceitá-la como o primeiro princípio da filosofia que procurava.</p><p class="q-fonte">DESCARTES, R. Discurso do Método. São Paulo: Martins Fontes, 2001 (adaptado).</p><p>No trecho, o recurso à dúvida desempenha no método cartesiano a função de</p>',
        alternativas: {
          A: 'confirmar que o conhecimento seguro nasce das percepções sensoriais.',
          B: 'demonstrar a impossibilidade definitiva de alcançar qualquer verdade.',
          C: 'eliminar juízos incertos até encontrar um fundamento racional indubitável.',
          D: 'validar as tradições escolásticas por meio da concordância coletiva.',
          E: 'substituir a dedução lógica pela repetição habitual de experimentos.'
        },
        correta: 'C'
      },
      passos: [
        'Observe o objetivo explícito do texto: Descartes supõe falso tudo o que admite dúvida para descobrir uma verdade "tão firme e tão certa" que sirva de <b>primeiro princípio</b>.',
        'Isso define a <b>dúvida metódica</b>: ela filtra opiniões incertas (como os dados dos sentidos) até atingir a certeza racional do <i>cogito</i> ("penso, logo existo").',
        'Elimine: A (empirismo) é exatamente o que Descartes suspende na primeira frase; B confunde dúvida metódica com ceticismo radical; D (tradição escolástica) e E (hábito/experimentos) pertencem a outras correntes.'
      ],
      atalho: 'Em Descartes, a dúvida é filtro temporário para chegar à certeza — nunca desistência da verdade.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Esclarecimento é a saída do homem de sua menoridade, da qual ele próprio é culpado. A menoridade é a incapacidade de fazer uso de seu entendimento sem a direção de outro indivíduo. Preguiça e covardia são as causas pelas quais uma tão grande parte dos homens permanece de bom grado menor durante toda a vida. É tão cômodo ser menor! Se tenho um livro que faz as vezes de meu entendimento, um diretor espiritual que por mim tem consciência, não preciso esforçar-me eu mesmo.</p><p class="q-fonte">KANT, I. Resposta à pergunta: o que é "Esclarecimento"? Petrópolis: Vozes, 2005 (adaptado).</p><p>Segundo a perspectiva iluminista defendida por Kant no texto, o Esclarecimento exige principalmente a</p>',
        alternativas: {
          A: 'conquista da autonomia intelectual pelo exercício crítico da própria razão.',
          B: 'obediência irrestrita aos tutores tradicionais para garantir a paz social.',
          C: 'rejeição de toda atividade racional em favor dos sentimentos espontâneos.',
          D: 'espera passiva pelo amadurecimento biológico das faculdades humanas.',
          E: 'eliminação de livros e instituições educacionais da esfera pública.'
        },
        correta: 'A'
      },
      passos: [
        'Identifique o diagnóstico de Kant: o ser humano permanece na menoridade por preguiça e covardia, terceirizando o próprio pensamento a livros ou diretores espirituais.',
        'Sair da menoridade significa assumir a <b>autonomia intelectual</b> — pensar por si mesmo com coragem crítica (<i>Sapere aude!</i>).',
        'Elimine: B defende justamente a tutela criticada por Kant; C nega a razão; D confunde menoridade intelectual com idade biológica; E exagera a crítica ao livro (Kant critica usar o livro como muleta, não a leitura crítica).'
      ],
      atalho: 'Esclarecimento em Kant = autonomia da razão contra a tutela alheia.'
    }
  ],

  pegadinhas: [
    ['Confundir dúvida metódica cartesiana com ceticismo radical', 'Os céticos suspendem o juízo por não crer em verdades absolutas; Descartes usa a dúvida apenas como método provisório para alcançar uma verdade absoluta (o cogito).'],
    ['Achar que Hume negou a existência prática da ciência', 'Hume não diz que devemos parar de confiar que o fogo queima; ele mostra que essa confiança se baseia no hábito psicológico, e não numa necessidade lógica demonstrável.'],
    ['Reduzir Kant a racionalista puro ou empirista puro', 'O criticismo kantiano é justamente a síntese crítica dos dois: sem experiência não há dados; sem estruturas a priori da razão não há organização científica.'],
    ['Confundir imperativo categórico com busca de felicidade ou utilidade', 'Agir para obter recompensa ou evitar punição é imperativo hipotético. Em Kant, o dever moral vale por si mesmo, independentemente das consequências agradáveis.']
  ],

  checagem: [
    'Consigo diferenciar os quatro tipos de ídolos de Francis Bacon (tribo, caverna, foro e teatro)?',
    'Sei explicar por que o "penso, logo existo" de Descartes resiste à dúvida metódica?',
    'Entendo a diferença entre a tábula rasa de Locke e a crítica à causalidade pelo hábito em Hume?',
    'Sei explicar tanto o papel das formas a priori no conhecimento quanto o imperativo categórico na ética de Kant?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>A ciência e o poder do homem coincidem, uma vez que, sendo a causa ignorada, frustra-se o efeito. Pois a natureza não se vence senão quando se lhe obedece. Antes, porém, de investigar as leis naturais por meio de observações e experimentos sistemáticos, cumpre purificar o intelecto dos ídolos — noções falsas arraigadas na espécie humana, nos hábitos individuais, nas imprecisões da linguagem e nos sistemas filosóficos aceitos sem exame.</p><p class="q-fonte">BACON, F. Novum Organum. São Paulo: Nova Cultural, 1999 (adaptado).</p><p>O projeto filosófico-científico formulado por Francis Bacon propõe uma ruptura com a tradição escolástica ao defender que o conhecimento verdadeiro deve</p>',
      alternativas: {
        A: 'limitar-se à contemplação abstrata das essências eternas sem aplicação técnica.',
        B: 'partir exclusivamente de princípios inatos deduzidos sem contato com a natureza.',
        C: 'preservar os dogmas das autoridades antigas como critério final de validação.',
        D: 'superar preconceitos mentais e empregar o método experimental em favor da prática.',
        E: 'renunciar à investigação das causas físicas por considerá-las inacessíveis ao intelecto.'
      },
      correta: 'D',
      comentario: 'Em Bacon, "saber é poder": conhecer as causas naturais por indução experimental permite transformar o mundo em benefício humano, mas exige antes eliminar os ídolos (preconceitos). A descreve o ideal contemplativo antigo; B descreve o racionalismo inatista de Descartes; C contraria a crítica aos ídolos do teatro; E é ceticismo.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Suponhamos que a mente seja, como se diz, um papel branco, desprovido de todos os caracteres, sem nenhuma ideia. Como ela será suprida? De onde provém esse vasto estoque que a ativa e ilimitada fantasia do homem pintou nela com uma variedade quase infinita? A isso respondo numa única palavra: da experiência. Todo o nosso conhecimento está nela fundado, e dela deriva fundamentalmente o próprio conhecimento.</p><p class="q-fonte">LOCKE, J. Ensaio acerca do entendimento humano. São Paulo: Nova Cultural, 1999 (adaptado).</p><p>Ao utilizar a metáfora do "papel branco", John Locke posiciona-se diretamente contra a tese moderna do</p>',
      alternativas: {
        A: 'método experimental voltado ao estudo dos fenômenos naturais.',
        B: 'inatismo que atribui à mente ideias presentes desde o nascimento.',
        C: 'papel da reflexão interna na organização das percepções humanas.',
        D: 'uso da observação sensível na formação de conceitos complexos.',
        E: 'valor da educação no desenvolvimento intelectual dos indivíduos.'
      },
      correta: 'B',
      comentario: 'A imagem da mente como papel branco (tábula rasa) ataca frontalmente a teoria racionalista das ideias inatas (defendida por Descartes). Para Locke, todo conteúdo mental vem da experiência (sensação e reflexão), o que torna A, C, D e E coerentes com Locke, e não alvos de sua crítica.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Quando olhamos para os objetos externos à nossa volta e consideramos a operação das causas, jamais somos capazes, num único caso, de descobrir qualquer poder ou conexão necessária que ligue o efeito à causa. Observamos apenas que um evento de fato se segue ao outro. Depois de repetidas ocorrências semelhantes, a mente é levada a esperar o segundo evento ao ver o primeiro — não por um raciocínio demonstrativo, mas por um princípio da natureza humana chamado costume.</p><p class="q-fonte">HUME, D. Investigação sobre o entendimento humano. São Paulo: Unesp, 2004 (adaptado).</p><p>De acordo com a análise empirista de David Hume, a noção de causalidade presente no pensamento humano deriva do(a)</p>',
      alternativas: {
        A: 'intuição direta de forças invisíveis captadas pelos órgãos sensoriais.',
        B: 'dedução matemática pura anterior a qualquer contato com o mundo.',
        C: 'estrutura racional a priori que impõe leis universais aos fenômenos.',
        D: 'iluminação divina que garante a regularidade eterna do universo.',
        E: 'hábito psicológico formado pela observação reiterada de sucessões.'
      },
      correta: 'E',
      comentario: 'Hume mostra que nunca percebemos uma "conexão necessária" entre causa e efeito: vemos apenas a repetição constante de um fato após outro, o que cria na mente o hábito (costume) de esperar o mesmo resultado. A contraria o texto ("jamais descobrimos poder"); B e D remetem a Descartes/Agostinho; C descreve a resposta posterior de Kant, não a de Hume.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um comerciante decide cobrar sempre o preço justo de todos os seus clientes, inclusive de crianças e pessoas inexperientes, porque teme que uma fraude manche sua reputação e afaste fregueses no futuro. Sob a ótica da filosofia moral de Immanuel Kant, embora essa conduta coincida exteriormente com a honestidade, ela não possui verdadeiro valor moral.</p><p>Na ética kantiana, o motivo pelo qual a ação descrita não alcança pleno valor moral é o fato de ela ser orientada por</p>',
      alternativas: {
        A: 'cálculo interesseiro de consequências em vez do respeito puro ao dever.',
        B: 'obediência rigorosa a uma norma passível de universalização racional.',
        C: 'recusa em considerar os clientes como meios para atingir fins próprios.',
        D: 'autonomia da vontade desvinculada de qualquer inclinação pragmática.',
        E: 'aplicação de um imperativo categórico voltado à dignidade humana.'
      },
      correta: 'A',
      comentario: 'Exemplo clássico da Fundamentação da Metafísica dos Costumes: o comerciante age "conforme o dever", mas não "por dever", pois sua motivação é pragmática (proteger lucros e reputação — imperativo hipotético). B, C, D e E descrevem justamente os critérios de uma ação com valor moral pleno em Kant.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Embora todo o nosso conhecimento comece com a experiência, nem por isso todo ele se origina justamente da experiência. Pois poderia bem acontecer que mesmo o nosso conhecimento de experiência seja um composto daquilo que recebemos por impressões e daquilo que a nossa própria faculdade de conhecimento fornece de si mesma. Até hoje se admitia que nosso conhecimento se devia regular pelos objetos; tentemos ver se não avançamos melhor supondo que os objetos devem regular-se pelo nosso conhecimento.</p><p class="q-fonte">KANT, I. Crítica da Razão Pura. Lisboa: Fundação Calouste Gulbenkian, 2001 (adaptado).</p><p>A chamada "Revolução Copernicana" promovida por Kant na teoria do conhecimento consiste em estabelecer que</p>',
      alternativas: {
        A: 'o sujeito cognoscente recebe passivamente as leis prontas da realidade exterior.',
        B: 'a experiência sensível deve ser descartada para que a razão conheça a coisa em si.',
        C: 'o sujeito participa ativamente da constituição do objeto conhecido por meio de formas a priori.',
        D: 'os juízos científicos limitam-se a verdades analíticas incapazes de ampliar o saber humano.',
        E: 'o conhecimento humano reduz-se a crenças habituais destituídas de validade universal.'
      },
      correta: 'C',
      comentario: 'No criticismo kantiano, a Revolução Copernicana inverte a relação tradicional: em vez de a mente girar passivamente em torno dos objetos (A), o sujeito estrutura ativamente os dados da experiência (fenômenos) por meio de formas a priori da sensibilidade (espaço e tempo) e categorias do entendimento, viabilizando juízos sintéticos a priori. B contraria Kant (não conhecemos a coisa em si sem experiência); D nega o caráter sintético da ciência; E descreve o ceticismo de Hume.'
    }
  ]
};
