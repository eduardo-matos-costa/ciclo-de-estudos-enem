/* Missão · História 03 · Antiguidade e Idade Média
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['his-03'] = {
  id: 'his-03',
  materia: 'his',
  titulo: 'Antiguidade e Idade Média',
  gancho: 'Como as primeiras sociedades organizadas inventaram a lei escrita, a cidadania e a cidade.',
  minutos: 35,

  abertura: {
    incidencia: '13 de 82 questões de História em sete edições',
    porque: 'Este assunto entrega o vocabulário que os outros usam: lei escrita, cidadania, Estado, Igreja como poder político. A prova quase nunca pede data ou nome de faraó. Ela traz um trecho de fonte antiga ou de historiador e pergunta que forma de organização social aquilo revela. Já caíram Mesopotâmia, Grécia, Roma, África antiga e a cidade medieval.',
    estudar: [
      'A passagem da lei oral para a lei escrita',
      'Cidadania na Grécia e em Roma, e quem ficava de fora',
      'A África antes da colonização e o saber transmitido sem escrita',
      'O renascimento urbano e comercial dos séculos XI a XIII',
      'A universidade medieval e o que ela deixou'
    ],
    formulas: [
      ['séc. XVIII a.C.', 'Código de Hamurabi, na Babilônia'],
      ['509 a.C.', 'fim da realeza em Roma, início da república'],
      ['451 a.C.', 'Lei das XII Tábuas, a primeira lei romana escrita'],
      ['476', 'queda do último imperador romano do Ocidente'],
      ['séc. XI–XIII', 'renascimento comercial e urbano'],
      ['1088', 'Universidade de Bolonha, a mais antiga da Europa']
    ],
    napratica: 'A questão da arte rupestre africana parece exigir arqueologia e se resolve com uma ideia: onde não há escrita, a imagem faz o papel de arquivo.'
  },

  teoria: [
    {
      titulo: 'Antes da escrita, e o que muda quando ela chega',
      html: '<p>Sociedade organizada existe muito antes do documento escrito. "Pré-história" quer dizer apenas antes da escrita, e não "sem história". Por muito tempo, "povos sem escrita" foi lido como "povos sem história", e isso sustentou preconceito acadêmico sobre a África e os povos originários. A coleção <b>História geral da África</b> (Unesco, organizada por Joseph Ki-Zerbo) marca a virada: a fonte muda, mas o passado continua acessível.</p>' +
        '<p>Sem escrita, a memória passa pela <b>imagem e pelo som</b>: pintura rupestre, narrativa oral, canto e ritual. Os San, no sul da África, ainda reconhecem nas pinturas a visão de mundo que os antepassados explicaram.</p>' +
        '<p>A escrita surge por volta de 3500 a.C. na Mesopotâmia, ligada à administração (controle de grãos e tributos). O <b>Código de Hamurabi</b> (século XVIII a.C., cerca de 282 artigos) unificou costumes que variavam de cidade em cidade.</p>' +
        '<div class="exemplo"><b>O que a lei escrita muda.</b> Ela não cria igualdade: o código previa penas diferentes conforme a posição social. O que muda é que a regra fica fora da memória de quem julga, pode ser consultada, e cada delito ganha uma pena prevista.</div>',
      guarde: 'Lei escrita é regra previsível e consultável, e não justiça igual para todos.'
    },
    {
      titulo: 'Cidadania na Grécia e em Roma, e quem ficava de fora',
      html: '<p>A <b>pólis</b> grega era uma cidade-estado autônoma. Atenas criou, a partir do século VI a.C., a participação <b>direta</b> dos cidadãos na assembleia. Mas o grupo era estreito: mulheres, estrangeiros e escravizados ficavam de fora, e os cidadãos plenos eram algo como 10% a 15% dos habitantes.</p>' +
        '<p>O critério para ser cidadão costumava ser a <b>terra</b>: quem tinha terra tinha renda para se armar e servir à cidade sem pagamento. Aristocracias e oligarquias apertavam esse corte; democracias o afrouxavam, sem nunca incluir todos.</p>' +
        '<p>Roma derrubou a realeza em 509 a.C. e virou república, dominada pelos <b>patrícios</b> (elite proprietária). Os <b>plebeus</b>, maioria livre, ficavam fora dos cargos. Pressionando, conseguiram o tribuno da plebe (cerca de 494 a.C.) e a <b>Lei das XII Tábuas</b> (451 a.C.).</p>' +
        '<div class="exemplo"><b>Mesma lógica de Hamurabi.</b> Enquanto a lei era oral e guardada pelos patrícios, eles a interpretavam a seu favor. Escrever a lei em local público tirou esse monopólio.</div>' +
        '<p>Em 27 a.C., Otávio Augusto inaugura o Império. Em 212, a cidadania romana é estendida a quase todos os homens livres.</p>',
      guarde: 'Em cidadania antiga, pergunte primeiro quem estava excluído. A resposta mora na fronteira do grupo.'
    },
    {
      titulo: 'Idade Média: do feudo à cidade e à universidade',
      html: '<p>A Idade Média vai de 476 ao século XV. Mil anos não têm uma característica única, e tratá-los como bloco é o erro mais comum.</p>' +
        '<p>Na Alta Idade Média, o <b>feudalismo</b> se organiza em torno da terra e de laços pessoais: o suserano dá o feudo ao vassalo em troca de fidelidade e serviço militar, e o senhor vive do trabalho camponês. Pouca moeda, poder fragmentado. A <b>Igreja</b> unifica esse mundo pelo latim, pelo calendário, pelo direito canônico e pelos mosteiros, que copiaram muitos textos antigos.</p>' +
        '<p>"Idade das trevas" é um rótulo inventado por renascentistas e iluministas para se mostrar como ruptura. A historiografia do século XX, com Jacques Le Goff, desmontou essa imagem.</p>' +
        '<p>Entre os séculos XI e XIII acontece o <b>renascimento comercial e urbano</b>. A cidade medieval junta muita gente e riqueza num espaço pequeno, articula artesanato e comércio com moeda e corporações de ofício, valoriza o trabalho e o negócio, e continua cercada de <b>muralhas, portas e torres</b>, porque a insegurança não acabou.</p>' +
        '<p>A <b>universidade</b> nasce nesse ambiente: Bolonha (1088), depois Paris e Oxford. Era uma corporação de mestres e alunos, com autonomia, diploma reconhecido fora da cidade e o debate (disputatio) como método.</p>',
      guarde: 'A Idade Média deixou instituições de pé até hoje: universidade, júri, parlamento. Alternativa que trata o período só como atraso merece desconfiança.'
    }
  ],

  dica: {
    itens: [
      ['A pergunta da fronteira', 'Quem ficava de fora? Mulheres, estrangeiros e escravizados em Atenas; plebeus em Roma. A errada descreve uma inclusão que nunca existiu.'],
      ['Lei escrita resolve previsibilidade', 'Hamurabi e XII Tábuas existem pelo mesmo motivo: tirar a regra da memória de quem julga. Igualdade e garantia individual são coisas de dois mil anos depois.'],
      ['Idade Média não é bloco', 'Cidade, comércio e moeda na fonte indicam Baixa Idade Média. "Trevas" e "estagnação" costumam ser armadilha.'],
      ['Sem escrita também há arquivo', 'Para povos sem escrita, a certa reconhece transmissão por imagem, oralidade ou ritual.']
    ],
    mnemonico: 'Quem ficava de fora?',
    mnemonicoNota: 'Uma pergunta que resolve Grécia, Roma e boa parte da Idade Média sem precisar de data.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>Sexto rei sumério (governante entre os séculos XVIII e XVII a.C.) e nascido em Babel, "Khammu-rabi" (pronúncia em babilônio) foi fundador do I Império Babilônico (correspondente ao atual Iraque), unificando amplamente o mundo mesopotâmico, unindo os semitas e os sumérios e levando a Babilônia ao máximo esplendor. O nome de Hamurabi permanece indissociavelmente ligado ao código jurídico tido como o mais remoto já descoberto: o Código de Hamurabi. O legislador babilônico consolidou a tradição jurídica, harmonizou os costumes e estendeu o direito e a lei a todos os súditos.</p><p class="q-fonte">Disponível em: www.direitoshumanos.usp.br (adaptado).</p><p>Nesse contexto de organização da vida social, as leis contidas no Código citado tinham o sentido de</p>',
        alternativas: { A: 'assegurar garantias individuais aos cidadãos livres.', B: 'tipificar regras referentes aos atos dignos de punição.', C: 'conceder benefícios de indulto aos prisioneiros de guerra.', D: 'promover distribuição de terras aos desempregados urbanos.', E: 'conferir prerrogativas políticas aos descendentes de estrangeiros.' },
        correta: 'B'
      },
      passos: [
        'Leia os três verbos do fim: consolidou, <b>harmonizou os costumes</b>, estendeu a lei a todos. Nenhum cria direito novo para o indivíduo.',
        'Harmonizar costumes é fixar uma relação estável entre ato e pena, válida em todo o império.',
        'A alternativa A soa moderna: "garantias individuais" é vocabulário de hoje, e o código punia diferente conforme a posição social.',
        'C, D e E tratam de políticas específicas que não aparecem no texto.'
      ],
      atalho: 'Código antigo = tabela de crime e castigo. Se a alternativa fala em garantia ou igualdade, é anacronismo.'
    },
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>A soberania dos cidadãos dotados de plenos direitos era imprescindível para a existência da cidade-estado. Segundo os regimes políticos, a proporção desses cidadãos em relação à população total dos homens livres podia variar muito, sendo bastante pequena nas aristocracias e oligarquias e maior nas democracias.</p><p class="q-fonte">CARDOSO, C. F. A cidade-estado clássica. São Paulo: Ática, 1985.</p><p>Nas cidades-estado da Antiguidade Clássica, a proporção de cidadãos descrita no texto é explicada pela adoção do seguinte critério para a participação política:</p>',
        alternativas: { A: 'Controle da terra.', B: 'Liberdade de culto.', C: 'Igualdade de gênero.', D: 'Exclusão dos militares.', E: 'Exigência da alfabetização.' },
        correta: 'A'
      },
      passos: [
        'A fonte compara cidadãos com o total de <b>homens livres</b>: então havia um critério que separava livres cidadãos de livres sem cidadania.',
        'O critério precisa variar conforme o regime, como um corte que aperta ou afrouxa.',
        'Posse de terra é esse corte: dava renda para se armar e servir à cidade sem salário.',
        'Elimine: igualdade de gênero (C) nunca existiu ali; alfabetização (E) é critério do Brasil do século XIX; o cidadão-soldado era a regra (D).'
      ],
      atalho: 'Na Antiguidade, quem tem terra tem voz. Quanto mais aristocrático o regime, maior a exigência de terra.'
    }
  ],

  pegadinhas: [
    ['Ler a democracia ateniense com olhos de hoje', 'Era direta e restrita a homens adultos de família ateniense. Mulheres, estrangeiros e escravizados ficavam fora. O corte de quem participa é o conteúdo da questão.'],
    ['Confundir lei escrita com justiça igual', 'Hamurabi e XII Tábuas tratavam diferente cada grupo social. O ganho foi a previsibilidade da regra.'],
    ['Tratar a Idade Média como parada de mil anos', 'Estagnação, trevas, ausência de comércio ou de conhecimento costumam ser distratores.'],
    ['Achar que povo sem escrita é povo sem história', 'Oralidade, imagem e ritual cumprem a função de arquivo. A alternativa que sugere ausência de cultura está errada por princípio.']
  ],
  checagem: [
    'Quem ficava de fora do grupo descrito?',
    'A alternativa usa vocabulário moderno (garantias, igualdade)?',
    'A fonte tem cidade, comércio ou moeda? Então é Baixa Idade Média.',
    'Se não há escrita, a alternativa reconhece outra forma de memória?'
  ],

  praticar: [
    {
      ano: 'ENEM 2020',
      enunciado: '<p>A arte pré-histórica africana foi incontestavelmente um veículo de mensagens pedagógicas e sociais. Os San, que constituem hoje o povo mais próximo da realidade das representações rupestres, afirmam que seus antepassados lhes explicaram sua visão do mundo a partir desse gigantesco livro de imagens que são as galerias. A educação dos povos que desconhecem a escrita está baseada sobretudo na imagem e no som, no audiovisual.</p><p class="q-fonte">KI-ZERBO, J. (Org.) História geral da África, I. Brasília: Unesco, 2010.</p><p>De acordo com o texto, a arte mencionada é importante para os povos que a cultivam por colaborar para o(a)</p>',
      alternativas: { A: 'transmissão dos saberes acumulados.', B: 'expansão da propriedade individual.', C: 'ruptura da disciplina hierárquica.', D: 'surgimento dos laços familiares.', E: 'rejeição de práticas exógenas.' },
      correta: 'A',
      comentario: 'O texto chama as galerias de "livro de imagens" usado para educar: os antepassados explicavam ali a visão de mundo. É transmissão de saber entre gerações.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Durante a realeza, e nos primeiros anos republicanos, as leis eram transmitidas oralmente de uma geração para outra. A ausência de uma legislação escrita permitia aos patrícios manipular a justiça conforme seus interesses.</p><p class="q-fonte">COULANGES, F. A cidade antiga. São Paulo: Martins Fontes, 2000.</p><p>A conjuntura sociopolítica da Roma Antiga, conforme apresentada no texto, foi contestada pelos</p>',
      alternativas: { A: 'monarcas, que queriam expandir o código jurídico.', B: 'plebeus, que almejavam participar da vida política.', C: 'nobres, que desejavam superar a relação de dependência.', D: 'camponeses, que aspiravam diminuir a jornada de trabalho.', E: 'estrangeiros, que ambicionavam acessar os espaços públicos.' },
      correta: 'B',
      comentario: 'Quem perdia com a justiça manipulada pelos patrícios eram os plebeus, que pressionaram e conseguiram a Lei das XII Tábuas, além de lutar por acesso aos cargos.'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>A cidade medieval é, antes de mais nada, uma sociedade da abundância, concentrada num pequeno espaço em meio a vastas regiões pouco povoadas. Em seguida, é um lugar de produção e de trocas, onde se articulam o artesanato e o comércio, sustentados por uma economia monetária. É também o centro de um sistema de valores particular, do qual emerge a prática laboriosa e criativa do trabalho, o gosto pelo negócio e pelo dinheiro, a inclinação para o luxo, o senso da beleza. É ainda um sistema de organização de um espaço fechado com muralhas, onde se penetra por portas e se caminha por ruas e praças e que é guarnecido por torres.</p><p class="q-fonte">LE GOFF, J.; SCHMITT, J.-C. Dicionário temático do Ocidente Medieval. Bauru: Edusc, 2006.</p><p>No texto, o espaço descrito se caracteriza pela associação entre a ampliação das atividades urbanas e a</p>',
      alternativas: { A: 'emancipação do poder hegemônico da realeza.', B: 'aceitação das práticas usurárias dos religiosos.', C: 'independência da produção alimentar dos campos.', D: 'superação do ordenamento corporativo dos ofícios.', E: 'permanência dos elementos arquitetônicos de proteção.' },
      correta: 'E',
      comentario: 'A última frase do texto fala de muralhas, portas e torres. A cidade cresce em comércio e cultura sem largar a defesa. As outras alternativas não estão no texto.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>As instituições que a Idade Média nos legou são de um valor maior e mais imperecível do que suas catedrais. E a universidade é nitidamente uma instituição medieval, tanto quanto a monarquia constitucional, ou os parlamentos, ou o julgamento por meio do júri. As universidades e os produtos imediatos das suas atividades constituem a grande realização da Idade Média na esfera intelectual.</p><p class="q-fonte">RASHDALL, H. apud OLIVEIRA, T. Varia História, n. 37, 2007.</p><p>De acordo com o texto, o legado das universidades medievais torna-se um relevante patrimônio histórico-cultural por</p>',
      alternativas: { A: 'adotar currículo e método padronizado.', B: 'rejeitar ideologias e costumes orientais.', C: 'possuir organização e função mercantil.', D: 'transmitir técnicas e valores ecumênicos.', E: 'agregar tradição e conhecimento científico.' },
      correta: 'E',
      comentario: 'O texto trata a universidade como instituição que atravessou os séculos (tradição) e como a grande realização intelectual do período (conhecimento). Nada fala em padronização, comércio ou rejeição do Oriente.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Estrutura social aproximada da pólis de Atenas (século V a.C.)</b></p><table class="q-tab"><tr><th>Grupo social</th><th>Condição jurídica</th><th>Participação na Eclésia (Assembleia)</th></tr><tr><td>Cidadãos (homens adultos, filhos de pais atenienses)</td><td>Livres, com direito à posse de terra</td><td>Plena (cerca de 10% a 15% dos habitantes)</td></tr><tr><td>Mulheres e crianças de famílias cidadãs</td><td>Livres, sob tutela masculina</td><td>Excluídas das decisões políticas</td></tr><tr><td>Metecos (estrangeiros residentes)</td><td>Livres, sujeitos a tributos e serviço militar</td><td>Excluídos; proibidos de possuir terras</td></tr><tr><td>Escravizados</td><td>Propriedade privada ou pública; base produtiva</td><td>Sem direitos civis nem políticos</td></tr></table><p>A análise da estrutura social ateniense apresentada no quadro evidencia que o funcionamento da democracia direta na pólis clássica apoiava-se no(a)</p>',
      alternativas: { A: 'universalização do sufrágio entre todos os habitantes livres do território.', B: 'separação entre cidadania política e critérios de origem familiar.', C: 'coexistência entre participação direta restrita e trabalho compulsório.', D: 'substituição da assembleia popular por representantes eleitos por renda.', E: 'equiparação jurídica entre estrangeiros residentes e proprietários locais.' },
      correta: 'C',
      comentario: 'O quadro mostra que apenas uma minoria (homens adultos filhos de atenienses) exercia a democracia direta, enquanto mulheres, metecos e escravizados ficavam fora das decisões e o trabalho escravo sustentava a produção. A e E erram porque mulheres e metecos eram livres mas excluídos; D confunde democracia direta com representativa.'
    }
  ]
};
