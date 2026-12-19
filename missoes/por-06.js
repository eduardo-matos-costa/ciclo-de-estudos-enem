/* Missão · Português 06 · Coesão, coerência e gramática
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['por-06'] = {
  id: 'por-06',
  materia: 'por',
  titulo: 'Coesão, coerência e gramática',
  gancho: 'A prova quase nunca pergunta a regra: pergunta o efeito que ela produz dentro do texto.',
  minutos: 30,

  abertura: {
    incidencia: 'O que menos cai dos seis assuntos, mas tem as questões mais previsíveis',
    porque: 'De cada dez questões de Português nas provas recentes, só uma cobrou regra gramatical de forma explícita, e sempre dentro de um texto real, perguntando o <b>sentido</b> que a escolha produz. A pergunta costuma ser sobre coesão (um termo retomando outro) ou sobre o efeito de um recurso (a repetição de uma palavra, o uso de uma conjunção). Decorar nomenclatura rende pouco; entender a função rende quase tudo.',
    estudar: [
      'Coesão e coerência: a prova trata como coisas distintas',
      'Os mecanismos de retomada, o item mais cobrado',
      'Conjunções e a relação que cada grupo sinaliza',
      'Repetição como recurso, e não como falha',
      'Quando a norma-padrão é a escolha inadequada'
    ],
    formulas: [
      ['coesão = ligação visível', 'pronome, conjunção, sinônimo'],
      ['coerência = sentido do todo', 'não tem marca própria'],
      ['mas abre ressalva · portanto fecha conta', 'oposição × conclusão']
    ],
    napratica: 'Na questão de 2021 sobre um hino atribuído a Machado de Assis, a resposta depende de perceber que "O Pedro mencionado" retoma um verso citado parágrafos antes. A questão inteira é isso.'
  },

  teoria: [
    {
      titulo: 'Coesão não é coerência',
      html: '<table class="tab"><tr><th></th><th>Coesão</th><th>Coerência</th></tr>' +
        '<tr><td>O que é</td><td>ligação entre as partes</td><td>sentido do todo</td></tr>' +
        '<tr><td>Onde está</td><td>nas palavras, visível</td><td>na interpretação</td></tr>' +
        '<tr><td>Falha típica</td><td>pronome sem referente claro</td><td>contradição entre parágrafos</td></tr>' +
        '<tr><td>Existe sem a outra?</td><td>sim: texto coeso e sem sentido</td><td>sim: texto sem conectivos e compreensível</td></tr></table>' +
        '<p><b>A prova cobra coesão bem mais que coerência</b>, porque coesão se aponta no texto. Comando com "retomada", "referência", "progressão" ou "articulação" está perguntando de coesão.</p>' +
        '<p><b>Dois tipos de coesão:</b> a <b>referencial</b> retoma o que já foi dito (ou anuncia o que vem); a <b>sequencial</b> encadeia as partes por relação lógica (causa, oposição, conclusão, adição).</p>' +
        '<p><b>Progressão textual</b> é o avanço sem perder o fio: cada parágrafo acrescenta informação nova e se prende ao anterior.</p>',
      guarde: 'Trocar um elemento coesivo muda o sentido: substituir "mas" por "portanto" transforma oposição em conclusão.'
    },
    {
      titulo: 'Mecanismos de retomada',
      html: '<table class="tab"><tr><th>Mecanismo</th><th>Exemplo</th></tr>' +
        '<tr><td>Pronome</td><td>"Comprei o livro. <b>Ele</b> estava caro."</td></tr>' +
        '<tr><td>Expressão equivalente</td><td>"Machado de Assis… <b>o autor carioca</b>"</td></tr>' +
        '<tr><td>Epíteto (característica conhecida)</td><td>"Machado de Assis… <b>o bruxo do Cosme Velho</b>"</td></tr>' +
        '<tr><td>Elipse (omissão)</td><td>"Chegou cedo e [ ] saiu tarde."</td></tr>' +
        '<tr><td>Repetição intencional</td><td>"De todos os amores. De todos os desamores."</td></tr>' +
        '<tr><td>Nome genérico</td><td>"Brigaram, gritaram. <b>A cena</b> durou minutos."</td></tr></table>' +
        '<p><b>A retomada por expressão equivalente é a mais cobrada</b>, porque exige conhecimento de mundo: saber que "o bruxo do Cosme Velho" é Machado de Assis.</p>' +
        '<div class="alerta"><b>A armadilha das duas expressões bonitas.</b> A alternativa pode juntar duas expressões elegantes que aparecem perto uma da outra e nomeiam pessoas diferentes. Confirme que as duas apontam para o mesmo referente.</div>' +
        '<p><b>Repetição intencional é recurso:</b> repetir a mesma estrutura no início de frases seguidas cria ritmo e acumula sentido.</p>',
      guarde: 'Pergunte de quem a expressão em dúvida está falando, e procure onde essa mesma coisa apareceu antes com outro nome.'
    },
    {
      titulo: 'Conectivos, gerúndio e adequação',
      html: '<table class="tab"><tr><th>Relação</th><th>Conectivos</th></tr>' +
        '<tr><td>Oposição</td><td>mas, porém, contudo, entretanto, no entanto</td></tr>' +
        '<tr><td>Conclusão</td><td>portanto, logo, assim, por isso</td></tr>' +
        '<tr><td>Causa</td><td>porque, pois, já que, uma vez que</td></tr>' +
        '<tr><td>Adição</td><td>e, além disso, também</td></tr>' +
        '<tr><td>Concessão</td><td>embora, ainda que, apesar de</td></tr>' +
        '<tr><td>Condição</td><td>se, caso, desde que</td></tr></table>' +
        '<p><b>As adversativas são as mais cobradas.</b> Em texto opinativo, quem elogia e emenda com "mas" introduz a crítica sem abandonar o elogio.</p>' +
        '<p><b>Concessão × oposição:</b> em "embora chovesse, saímos", a chuva é real e não impediu a saída.</p>' +
        '<p><b>Gerúndio × gerundismo:</b> o gerúndio indica ação em curso ("estou lendo"). O gerundismo ("vou estar verificando") empurra a ação para um futuro indefinido.</p>' +
        '<p><b>A norma-padrão nem sempre é adequada:</b> insistir em colocação pronominal de gramática numa conversa informal soa pedante. O problema é o descompasso com a situação.</p>',
      guarde: 'Antes de responder sobre conectivo, decida se o que vem depois contraria, conclui, explica, acrescenta ou concede.'
    }
  ],

  dica: {
    itens: [
      ['Aponte com o dedo', 'Coesão sempre liga dois pontos do texto. Se você consegue marcar os dois com o dedo, achou o par.'],
      ['Mas abre ressalva, portanto fecha conta', 'Se a questão pergunta como o autor apontou defeitos sem abandonar o elogio, procure as adversativas.'],
      ['Repetição em série é recurso', 'A alternativa que trata isso como falha está errada; a certa fala de progressão, ênfase ou reforço.'],
      ['A norma cabe naquela situação?', 'Quando alguém corrige o português do outro numa conversa informal, a questão é sobre adequação.']
    ],
    mnemonico: 'Aponte com o dedo.',
    mnemonicoNota: 'Coesão sempre liga dois pontos do texto, e os dois estão impressos na página.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p>Os velhos papéis, quando não são consumidos pelo fogo, às vezes acordam de seu sono para contar notícias do passado.</p><p>É assim que se descobre algo novo de um nome antigo, sobre o qual já se julgava saber tudo, como Machado de Assis.</p><p>Por exemplo, você provavelmente não sabe que o autor carioca, morto em 1908, escreveu uma letra do hino nacional em 1867 — e não poderia saber mesmo, porque os versos seguiam inéditos. Até hoje.</p><p>Essa letra acaba de ser descoberta, em um jornal antigo de Florianópolis, pelo pesquisador independente Felipe Rissato.</p><p>"Das florestas em que habito/ Solto um canto varonil:/ Em honra e glória de Pedro/ O gigante do Brasil", diz o começo do hino, composto de sete estrofes em redondilhas maiores, ou seja, versos de sete sílabas poéticas. O trecho também é o refrão da música.</p><p>O Pedro mencionado é o imperador Dom Pedro II. O bruxo do Cosme Velho compôs a letra para o aniversário de 42 anos do monarca, em 2 de dezembro daquele ano — o hino seria apresentado naquele dia no teatro da cidade de Desterro, antigo nome de Florianópolis.</p><p class="q-fonte">Disponível em: www.revistaprosaversoearte.com. Acesso em: 4 dez. 2018 (adaptado).</p><p>Considerando-se as operações de retomada de informações na estruturação do texto, há interdependência entre as expressões</p>',
        alternativas: {
          A: '"Os velhos papéis" e "É assim".',
          B: '"algo novo" e "sobre o qual".',
          C: '"um nome antigo" e "Por exemplo".',
          D: '"O gigante do Brasil" e "O Pedro mencionado".',
          E: '"o imperador Dom Pedro II" e "O bruxo do Cosme Velho".'
        },
        correta: 'D'
      },
      passos: [
        '"Interdependência": uma expressão só se entende por causa da outra.',
        'Mapeie as duas figuras: Machado de Assis (um nome antigo, o autor carioca, o bruxo do Cosme Velho) e Dom Pedro II (Pedro, o gigante do Brasil, o imperador, o monarca).',
        'Teste a D: o verso diz "Pedro / O gigante do Brasil", e logo depois "<b>O Pedro mencionado</b> é o imperador". A palavra "mencionado" avisa que é o Pedro do verso.',
        'Descarte: "É assim" retoma o parágrafo inteiro; "sobre o qual" retoma "um nome antigo"; "Por exemplo" introduz ilustração.'
      ],
      atalho: 'A alternativa E é o distrator principal: as duas expressões são elegantes e aparecem lado a lado, mas falam de pessoas diferentes. O bruxo do Cosme Velho é Machado, que escreveu a letra; o imperador é o homenageado.'
    },
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p><b>Papos</b></p><p>— Me disseram...<br>— Disseram-me.<br>— Hein?<br>— O correto é "disseram-me". Não "me disseram".<br>— Eu falo como quero. E te digo mais... Ou é "digo-te"?<br>— O quê?<br>— Digo-te que você...<br>— O "te" e o "você" não combinam.<br>— Lhe digo?<br>— Também não. O que você ia me dizer?<br>— Que você está sendo grosseiro, pedante e chato. [...]<br>— Dispenso as suas correções. Vê se esquece-me. Falo como bem entender. Mais uma correção e eu...<br>— O quê?<br>— O mato.<br>— Que mato?<br>— Mato-o. Mato-lhe. Mato você. Matar-lhe-ei-te. Ouviu bem? Pois esqueça-o e para-te. Pronome no lugar certo é elitismo!<br>— Se você prefere falar errado...<br>— Falo como todo mundo fala. O importante é me entenderem. Ou entenderem-me?</p><p class="q-fonte">VERISSIMO, L. F. Comédias para se ler na escola. Rio de Janeiro: Objetiva, 2001 (adaptado).</p><p>Nesse texto, o uso da norma-padrão defendido por um dos personagens torna-se inadequado em razão do(a)</p>',
        alternativas: {
          A: 'falta de compreensão causada pelo choque entre gerações.',
          B: 'contexto de comunicação em que a conversa se dá.',
          C: 'grau de polidez distinto entre os interlocutores.',
          D: 'diferença de escolaridade entre os falantes.',
          E: 'nível social dos participantes da situação.'
        },
        correta: 'B'
      },
      passos: [
        'A situação: duas pessoas conversam informalmente, e uma interrompe a outra a cada frase para corrigir o pronome.',
        'O comando diz "<b>inadequado</b>", e não "errado": as regras citadas existem mesmo na gramática normativa.',
        'A inadequação nasce da situação: uma conversa informal não pede colocação pronominal de documento oficial.',
        'O exagero ("Matar-lhe-ei-te") confirma: a regra fora do contexto produz o oposto da boa comunicação.'
      ],
      atalho: 'Gerações, polidez, escolaridade e classe social não aparecem no diálogo. A única informação disponível é a situação em que eles falam, e é ela a resposta.'
    }
  ],

  pegadinhas: [
    ['Juntar duas expressões bonitas que nomeiam pessoas diferentes', 'Dois epítetos elegantes, perto um do outro, apontando para gente distinta. Confirme o referente antes de marcar.'],
    ['Tratar repetição intencional como falha', 'A mesma estrutura abrindo frases seguidas é recurso de estilo, e não pobreza vocabular.'],
    ['Confundir gerúndio com gerundismo', 'O gerúndio é uso normal da língua. A crítica da prova recai sobre o gerundismo, que empurra a ação para um futuro vago.'],
    ['Achar que a norma-padrão é sempre a escolha certa', 'Insistir na regra formal numa conversa informal produz pedantismo. O problema é o descompasso com o contexto.']
  ],
  checagem: [
    'O comando pede coesão (retomada, progressão) ou coerência (sentido do todo)?',
    'As duas expressões apontam para o mesmo referente?',
    'O conectivo indica oposição, conclusão, causa, adição ou concessão?',
    'A norma-padrão cabe naquela situação?'
  ],

  praticar: [
    {
      ano: 'ENEM 2020',
      enunciado: '<p><b>DECRETO N. 28 314, DE 28 DE SETEMBRO DE 2007</b></p><p>Demite o Gerúndio do Distrito Federal e dá outras providências.</p><p>O GOVERNADOR DO DISTRITO FEDERAL, no uso das atribuições que lhe confere o artigo 100, incisos VII e XXVI, da Lei Orgânica do Distrito Federal, DECRETA:</p><p>Art. 1º Fica demitido o Gerúndio de todos os órgãos do Governo do Distrito Federal.<br>Art. 2º Fica proibido, a partir desta data, o uso do gerúndio para desculpa de INEFICIÊNCIA.<br>Art. 3º Este Decreto entra em vigor na data de sua publicação.<br>Art. 4º Revogam-se as disposições em contrário.</p><p>Brasília, 28 de setembro de 2007.</p><p class="q-fonte">Disponível em: www.dodf.gov.br. Acesso em: 11 dez. 2017.</p><p>Esse decreto pauta-se na ideia de que o uso do gerúndio, como "desculpa de ineficiência", indica</p>',
      alternativas: {
        A: 'conclusão de uma ação.',
        B: 'realização de um evento.',
        C: 'repetição de uma prática.',
        D: 'continuidade de um processo.',
        E: 'transferência de responsabilidade.'
      },
      correta: 'D',
      comentario: 'O gerúndio indica ação em curso. O decreto brinca com a ideia de que dizer que algo "está sendo feito" serve para adiar a entrega indefinidamente: o processo continua e nunca termina. A A é o oposto do que a forma verbal expressa.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>As reações à sétima temporada foram o ápice do último estágio em Game of Thrones. De forma alguma, este que vos fala seria capaz de argumentar que a série é perfeita, mas os defeitos que existem aqui sempre existiram, de uma forma ou de outra, durante os sete anos em que ela esteve no ar. Os dois roteiristas foram brilhantes em traduzir os personagens intrincados e conflituosos da obra de George R. R. Martin, mas nunca souberam exatamente como fazer jus a eles (e especialmente a elas, as mulheres da trama).</p><p>A verdade é que, com tudo isso e mais Ramin Djawadi evocando sentimentos e ambientes improváveis com sua trilha sonora magistral, a série não conseguiria ser ruim nem se tentasse, mas continua sendo uma pena que, ao buscar o seu final com tanta sede e tanta celeridade, Benioff e Weiss tenham tirado sua qualidade mais preciosa: o fôlego, a paciência e o detalhismo que faziam suas palavras se levantarem do papel e ganharem vida.</p><p class="q-fonte">Disponível em: https://observatoriodocinema.uol.com.br. Acesso em: 29 nov. 2017 (adaptado).</p><p>Ainda que faça uma avaliação positiva da série, nessa resenha, o autor aponta aspectos negativos da obra ao utilizar</p>',
      alternativas: {
        A: 'marcas de impessoalidade que disfarçam a opinião do especialista.',
        B: 'expressões adversativas para fazer ressalvas às afirmações elogiosas.',
        C: 'interlocução com o leitor para corroborar opiniões contrárias à adaptação.',
        D: 'eufemismos que minimizam as críticas feitas à construção das personagens.',
        E: 'antíteses que opõem a fragilidade do roteiro à beleza da trilha sonora da série.'
      },
      correta: 'B',
      comentario: 'O autor elogia e emenda a crítica com "mas" três vezes: os defeitos que sempre existiram, os roteiristas que nunca souberam fazer jus e a pena de terem tirado a qualidade mais preciosa. A E erra porque a trilha sonora soma ao elogio, sem se opor a nada.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>E assim as coisas continuaram acontecendo entre os dois, em quase sustos, um grande por acaso com cacoetes de gestos definitivos. Com o Nunca Mais se oferecendo o tempo todo, bastaria dizer foi um prazer ter te conhecido, bastaria não trocar telefones nem e-mails e enterrar a casualidade com a cal da sabedoria — nada poderia ser definitivo, os encontros duravam duas horas ou duas décadas ou duas vezes isso, mas em algum momento necessariamente seria o fim. De todos os grandes amores. De todos os pequenos. De todas as juras, das promessas, de todos os na-alegria-e-na-tristeza. De todos os não amores, os desamores, os casamentos para sempre, os rancores para sempre, de todas as paralelas que só se viabilizam na abstração da geometria, de todas as pequenas paixões e de todas as grandes paixões, de tudo que para na antessala da paixão, de todos os vínculos não experimentados, de todos.</p><p class="q-fonte">LISBOA, A. Rakushisha. Rio de Janeiro: Objetiva, 2014.</p><p>O recurso que promove a progressão textual, contribuindo para a construção da ideia de que as relações amorosas têm um enredo comum, é a</p>',
      alternativas: {
        A: 'repetição do pronome indefinido "todos".',
        B: 'utilização do travessão na marcação do aposto.',
        C: 'retomada do antecedente pelo pronome "isso".',
        D: 'contraposição de ideias marcada pela conjunção "mas".',
        E: 'substantivação de expressões pela anteposição do artigo.'
      },
      correta: 'A',
      comentario: '"De todos os grandes amores. De todos os pequenos. De todas as juras…": a repetição de "todos" acumula os casos e constrói a ideia de que todas as relações chegam ao mesmo fim. É repetição como recurso de progressão, e não como falha.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em 1919, a pequena cidade cearense de Sobral tornou-se o palco de uma expedição científica internacional para observar um eclipse solar total. As fotografias registradas naquela manhã comprovaram o desvio da luz das estrelas ao passar perto do Sol, confirmando a teoria da relatividade geral formulada por Albert Einstein quatro anos antes. <b>O feito</b> projetou o município nordestino na história da física moderna e transformou o físico alemão em celebridade mundial.</p><p>Mais de um século depois, o Museu do Eclipse, instalado na praça onde os telescópios foram montados, preserva instrumentos e relatos daquele episódio. Ao visitar <b>o espaço</b>, estudantes descobrem que a ciência brasileira participou diretamente de uma das maiores viradas conceituais do século XX.</p><p class="q-fonte">Texto elaborado para treino de coesão referencial no padrão ENEM.</p><p>Na organização coesiva do texto, as expressões em destaque contribuem para a progressão sem repetições excessivas porque</p>',
      alternativas: {
        A: '"O feito" retoma exclusivamente o nome de Albert Einstein, enquanto "o espaço" refere-se ao Sol.',
        B: '"O feito" anuncia o Museu do Eclipse, enquanto "o espaço" retoma a teoria da relatividade geral.',
        C: '"O feito" sintetiza a comprovação do desvio da luz no eclipse, enquanto "o espaço" retoma o Museu do Eclipse.',
        D: '"O feito" substitui o termo "expedição" por sinonímia direta, enquanto "o espaço" equivale ao século XX.',
        E: '"O feito" e "o espaço" retomam ambos o mesmo referente: a cidade cearense de Sobral.'
      },
      correta: 'C',
      comentario: '"O feito" é um nome genérico resumitivo que encapsula toda a façanha narrada antes (as fotografias no eclipse comprovarem o desvio da luz e confirmarem a relatividade). Já "o espaço" retoma diretamente "o Museu do Eclipse", mencionado na frase anterior ("Ao visitar o espaço..."). A, B, D e E apontam referentes trocados.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Os programas de incentivo à leitura nas bibliotecas comunitárias enfrentam restrições orçamentárias severas desde a última década. <b>Ainda que</b> o acervo físico nem sempre seja renovado com a frequência desejada, as rodas de conversa e oficinas de escrita mantêm o público jovem mobilizado durante todo o ano. Os mediadores sabem que, sem verba estável, a expansão das unidades fica limitada; <b>por conseguinte</b>, articulam parcerias com escolas e editoras independentes para garantir novos títulos às estantes.</p><p class="q-fonte">Texto elaborado para treino de coesão sequencial no padrão ENEM.</p><p>Considerando as relações lógico-semânticas estabelecidas no parágrafo, as expressões destacadas introduzem, respectivamente, ideias de</p>',
      alternativas: {
        A: 'condição e oposição.',
        B: 'causa e explicação.',
        C: 'finalidade e adição.',
        D: 'proporção e ressalva.',
        E: 'concessão e conclusão.'
      },
      correta: 'E',
      comentario: '"Ainda que" introduz uma concessão: admite um obstáculo real (acervo nem sempre renovado) que não impede a realização do fato principal (o público jovem segue mobilizado). Já "por conseguinte" equivale a "portanto/logo" e introduz uma conclusão/consequência lógica (diante da falta de verba estável, articulam parcerias). Trocar essas relações mudaria completamente o sentido do trecho.'
    }
  ]
};
