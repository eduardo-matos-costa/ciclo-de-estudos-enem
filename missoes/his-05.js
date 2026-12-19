/* Missão · História 05 · Brasil Império
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['his-05'] = {
  id: 'his-05',
  materia: 'his',
  titulo: 'Brasil Império',
  gancho: 'Como o Brasil virou país independente mantendo a monarquia, a grande propriedade e a escravidão.',
  minutos: 35,

  abertura: {
    incidencia: '9 de 82 questões de História em sete edições',
    porque: 'Aqui o ENEM cobra a diferença entre mudar de governo e mudar de sociedade. A prova traz uma constituição, um decreto ou uma cena do Segundo Reinado e pergunta quem tinha acesso a poder, terra e leitura. Gênero e produção cultural aparecem cada vez mais.',
    estudar: [
      'A Constituição de 1824 e o voto indireto e censitário',
      'A sequência de leis abolicionistas, e o que cada uma deixava de fora',
      'A pressão britânica pelo fim do tráfico',
      'A sociedade do Segundo Reinado: imprensa, leitura e presença feminina',
      'A reforma eleitoral de 1881 e a queda do Império'
    ],
    formulas: [
      ['1822 · 1824', 'Independência · Constituição outorgada com Poder Moderador'],
      ['1850', 'Lei Eusébio de Queirós encerra o tráfico na prática'],
      ['1871 · 1885', 'Ventre Livre · Sexagenários (ambas em 28 de setembro)'],
      ['1881', 'Lei Saraiva exige alfabetização e derruba o eleitorado'],
      ['1888 · 1889', 'Lei Áurea · Proclamação da República']
    ],
    napratica: 'A questão da reforma de 1881 traz um dado que surpreende: o eleitorado encolheu quase 90% no fim do Império, e a República não reverteu isso.'
  },

  teoria: [
    {
      titulo: 'Uma independência que preserva o que existia',
      html: '<p>O processo começa em 1808, com a corte no Rio. Quando D. João VI volta a Portugal em 1821, as Cortes portuguesas tentam recolonizar o território. A elite agrária daqui tinha muito a perder e apoiou a separação para manter portos abertos, autonomia e o comércio de escravizados. Em 7 de setembro de 1822, fica no trono um príncipe da mesma dinastia.</p>' +
        '<p><b>Separação externa, continuidade interna:</b> monarquia, latifúndio, monocultura de exportação e escravidão continuam intactos.</p>' +
        '<p>A <b>Constituição de 1824</b> foi outorgada (imposta) por D. Pedro I depois de dissolver a Constituinte. Ela cria o <b>Poder Moderador</b>, exclusivo do imperador, que podia dissolver a Câmara e nomear senadores vitalícios. O voto tinha duas travas:</p>' +
        '<ul><li><b>Indireto:</b> o cidadão votava em eleitores de província, e só estes elegiam deputados e senadores.</li><li><b>Censitário:</b> exigia renda mínima (cem mil réis anuais na primeira etapa).</li></ul>' +
        '<p>Ficavam de fora mulheres, escravizados, menores de 25 anos (com exceções), criados e religiosos de clausura. Depois de 1831 (abdicação) vêm as regências, cheias de revoltas, e em 1840 D. Pedro II assume aos 14 anos.</p>',
      guarde: 'Alternativa que fala em ruptura social ou ampliação de direitos em 1822 descreve um país que não aconteceu.'
    },
    {
      titulo: 'O Segundo Reinado, o café e a sociedade que sabe ler',
      html: '<p>O <b>café</b> organiza a economia: expande-se pelo Vale do Paraíba e pelo oeste paulista, vira a maior exportação, financia ferrovias e concentra poder nos grandes proprietários. Fechado o tráfico em 1850, escravizados são deslocados do Nordeste para o Sudeste, e a partir dos anos 1870 cresce a imigração europeia, sobretudo italiana.</p>' +
        '<p>No Rio, com corte, comércio e imprensa, surgem tipografias, livrarias e uma literatura nacional. O <b>folhetim</b> (romance publicado em capítulos no jornal) cria um público fiel, com forte presença feminina. Alencar e Machado publicaram assim.</p>' +
        '<p>Aparece uma <b>imprensa feminina</b>, escrita e dirigida por mulheres, como O Jornal das Senhoras (1852). Atenção: isso descreve uma minoria urbana e instruída, num país rural, analfabeto e escravista. Não é emancipação geral das mulheres.</p>' +
        '<p>A cultura também vira arma política: Castro Alves (Navio negreiro, Vozes d\'África) e Chiquinha Gonzaga, neta de uma alforriada, levaram o abolicionismo ao público urbano.</p>',
      guarde: 'Questão sobre cultura do Segundo Reinado descreve a minoria letrada e urbana, e a certa costuma reconhecer isso.'
    },
    {
      titulo: 'A abolição em fatias, e a queda do Império',
      html: '<p>A pressão contra o tráfico veio primeiro de fora: a Inglaterra, por campanha humanitária e interesse em mercados consumidores livres.</p>' +
        '<table class="tab"><tr><th>Lei</th><th>O que fazia</th><th>O que deixava de fora</th></tr>' +
        '<tr><td>1831 Feijó</td><td>declarava livres os africanos que chegassem</td><td>não foi aplicada ("para inglês ver")</td></tr>' +
        '<tr><td>1845 Aberdeen</td><td>lei inglesa: a Marinha britânica apreende navios negreiros</td><td>feria a soberania brasileira</td></tr>' +
        '<tr><td>1850 Eusébio de Queirós</td><td>encerra de fato o tráfico</td><td>não liberta quem já era escravizado</td></tr>' +
        '<tr><td>1871 Ventre Livre</td><td>filhos de escravizadas nascem livres</td><td>ficavam sob tutela do senhor até 21 anos</td></tr>' +
        '<tr><td>1885 Sexagenários</td><td>liberta maiores de 60</td><td>exigia mais 3 anos de trabalho</td></tr>' +
        '<tr><td>1888 Áurea</td><td>abole a escravidão</td><td>sem terra nem integração dos libertos</td></tr></table>' +
        '<p>Ventre Livre e Sexagenários libertam justamente quem produzia menos: concessões para adiar a abolição. Depois de 1850, curiosamente, era o Brasil que pedia o fim da Aberdeen, e a Inglaterra resistia, com medo de o tráfico voltar.</p>' +
        '<p>Nos anos 1880, o abolicionismo vira movimento social (Luiz Gama, Joaquim Nabuco, André Rebouças), e no centro estão os próprios escravizados, com fugas em massa e recusa ao trabalho. Quando a Lei Áurea saiu, a escravidão já estava desmoronando.</p>' +
        '<p>A <b>Lei Saraiva (1881)</b> criou eleição direta, mas exigiu renda e alfabetização: o eleitorado caiu de mais de 1 milhão (1872) para pouco mais de 100 mil (1886). A República (1889) manteve o corte.</p>',
      guarde: 'No Império, a lei costuma vir depois do fato e entregar menos do que promete. Pergunte quem pressionava antes e o que ficou de fora.'
    }
  ],

  dica: {
    itens: [
      ['A conta da alforria', 'Cada lei liberta quem custa menos ao senhor: em 1871 a criança que ainda não trabalha, em 1885 o idoso. As duas em 28 de setembro.'],
      ['A data da lei não é a data da mudança', '1831 proíbe o tráfico e ele continua por quase 20 anos; 1888 abole o que já ruía. A certa reconhece o processo.'],
      ['As travas do voto imperial', 'Indireto (votar em quem vota) e censitário (renda). Em 1881 entra a terceira: alfabetização.'],
      ['Procure quem forçou', 'Prefira a alternativa com pressão britânica, ação dos escravizados ou mobilização social. O "Estado bondoso" é o distrator.']
    ],
    mnemonico: 'A conta da alforria: toda lei liberta quem custa menos libertar.',
    mnemonicoNota: 'Com isso você prevê o conteúdo de qualquer lei abolicionista sem decorar artigo.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>Art. 90. As nomeações dos deputados e senadores para a Assembleia Geral, e dos membros dos Conselhos Gerais das províncias, serão feitas por eleições, elegendo a massa dos cidadãos ativos em assembleias paroquiais, os eleitores de província, e estes, os representantes da nação e província.</p><p>Art. 92. São excluídos de votar nas assembleias paroquiais:</p><p>I. Os menores de vinte e cinco anos, nos quais se não compreendem os casados, os oficiais militares, que forem maiores de vinte e um anos, os bacharéis formados e os clérigos de ordens sacras. II. Os filhos de famílias, que estiverem na companhia de seus pais, salvo se servirem a ofícios públicos. III. Os criados de servir, em cuja classe não entram os guarda-livros, e primeiros caixeiros das casas de comércio, os criados da Casa Imperial, que não forem de galão branco, e os administradores das fazendas rurais e fábricas. IV. Os religiosos e quaisquer que vivam em comunidade claustral. V. Os que não tiverem de renda líquida anual cem mil réis por bens de raiz, indústria, comércio, ou emprego.</p><p class="q-fonte">BRASIL. Constituição de 1824. Disponível em: www.planalto.gov.br (adaptado).</p><p>De acordo com os artigos do dispositivo legal apresentado, o sistema eleitoral instituído no início do Império é marcado pelo(a)</p>',
        alternativas: { A: 'representação popular e sigilo individual.', B: 'voto indireto e perfil censitário.', C: 'liberdade pública e abertura política.', D: 'ética partidária e supervisão estatal.', E: 'caráter liberal e sistema parlamentar.' },
        correta: 'B'
      },
      passos: [
        'Art. 90: os cidadãos elegem os eleitores de província, e <b>estes</b> elegem os representantes. Duas etapas: voto <b>indireto</b>.',
        'Art. 92, inciso V: exclui quem não tem renda de cem mil réis. Renda mínima para votar é critério <b>censitário</b>.',
        'Juntando as duas leituras, sai a alternativa B.',
        'Elimine: o texto é uma lista de exclusões, e não de abertura (A, C). Com Poder Moderador, não há sistema parlamentar pleno (E).'
      ],
      atalho: 'Procure no documento quantas etapas tem a eleição e se há exigência de renda. As duas respostas formam a alternativa.'
    },
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p>Durante os anos de 1854-55, o governo brasileiro (por meio de sua representação diplomática em Londres) e os livre-cambistas ingleses (nas colunas do Daily News e na Câmara dos Comuns) aumentaram a pressão pela revogação da Lei Aberdeen. O governo britânico, entretanto, ainda receava que, sem um tratado anglo-brasileiro satisfatório para substituí-la, não haveria nada que impedisse os brasileiros de um dia voltarem aos seus velhos hábitos.</p><p class="q-fonte">BETHELL, L. A abolição do comércio brasileiro de escravos. Brasília: Senado Federal, 2002 (adaptado).</p><p>As tensões diplomáticas expressas no texto indicam o interesse britânico em</p>',
        alternativas: { A: 'estabelecer jurisdição conciliadora.', B: 'compartilhar negócios marítimos.', C: 'fomentar políticas higienistas.', D: 'manter a proibição comercial.', E: 'promover o negócio familiar.' },
        correta: 'D'
      },
      passos: [
        'Situe a data: 1854–55 é <b>depois</b> da Lei Eusébio de Queirós (1850). O tráfico já estava encerrado por lei brasileira.',
        'A Aberdeen (1845) deixava a Marinha inglesa apreender navios negreiros. O Brasil via isso como ofensa à soberania e pedia a revogação.',
        'A fonte diz o motivo da recusa inglesa: medo de os brasileiros "voltarem aos velhos hábitos".',
        'Manter a lei que impede a volta do tráfico é <b>manter a proibição comercial</b>. A Aberdeen era unilateral, e não conciliadora (A).'
      ],
      atalho: '"Velhos hábitos" = tráfico de escravizados. A Inglaterra queria manter a trava contra ele.'
    }
  ],

  pegadinhas: [
    ['Ler a Independência como ruptura social', 'Em 1822 o Brasil troca o comando político e mantém monarquia, escravidão, latifúndio e monocultura. A certa costuma apontar permanência ou rigidez.'],
    ['Confundir fim do tráfico com fim da escravidão', 'São 38 anos de distância. A lei de 1850 para a chegada de africanos e não liberta ninguém; só a de 1888 abole a escravidão.'],
    ['Tratar a abolição como presente da Coroa', 'Em 1888 a escravidão já desmoronava por fugas em massa, quilombos e campanha abolicionista. Prefira a alternativa que reconhece a pressão.'],
    ['Supor que a República ampliou o voto', 'A Lei Saraiva cortou quase 90% do eleitorado com a alfabetização, e a República manteve isso. O analfabeto só votaria em 1985.']
  ],
  checagem: [
    'O que mudou e o que permaneceu igual?',
    'Quem já pressionava antes dessa lei?',
    'Qual trava do voto está em jogo: indireto, renda ou alfabetização?',
    'A cena cultural descreve a minoria letrada ou a maioria?'
  ],

  praticar: [
    {
      ano: 'ENEM 2024',
      enunciado: '<p><b>Texto I</b></p><p>Neta de Tomásia, uma escravizada alforriada, Chiquinha Gonzaga foi uma das primeiras mulheres a se destacar na música popular brasileira. Entre suas obras mais famosas estão a marcha Ó abre alas, sucesso nos blocos de Carnaval até hoje, e o tango Gaúcho, além de inúmeras peças musicais para teatro e óperas. Chiquinha também teve uma atuação em defesa dos direitos das mulheres e pelo fim da escravatura.</p><p><b>Texto II</b></p><p>Depois da estreia de sua peça Gonzaga, em 1867, que tem como um de seus núcleos dramáticos dois escravizados, pai e filha, separados há muitos anos, Castro Alves escreve talvez o maior conjunto de poemas antiescravistas do Romantismo brasileiro, publicados em 1883 no livro Os escravos, doze anos após a sua morte. Os textos Vozes d\'África e Navio negreiro, por exemplo, publicados em folhetos, já em 1878, tiveram enorme repercussão desde a sua circulação, a ponto de Afrânio Coutinho (um importante crítico brasileiro) afirmar ter sido Castro Alves, no que diz respeito à poesia antiescravista, um dos primeiros que o Brasil ouviu.</p><p class="q-fonte">Disponível em: www.uol.com.br. Acesso em: out. 2023 (adaptado).</p><p>Os textos indicam a participação de artistas e intelectuais brasileiros em defesa do(a)</p>',
      alternativas: { A: 'ação integralista.', B: 'literatura realista.', C: 'movimento abolicionista.', D: 'política indigenista.', E: 'nacionalismo desenvolvimentista.' },
      correta: 'C',
      comentario: 'Os dois textos falam de luta "pelo fim da escravatura" e de poesia antiescravista. Integralismo e desenvolvimentismo são do século XX; Castro Alves é romântico, e não realista.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>O número cada vez maior de mulheres letradas e interessadas pela literatura e pelas novelas, muitas divulgadas em capítulos, seções, classificadas comumente como folhetim, alçou a um gênero de ficção corrente já em 1840, fazendo parte do florescimento da literatura nacional brasileira, instigando a formação e a ampliação de um público leitor feminino, ávido por novidades, pelo apelo dos folhetins e "narrativas modernas" que encenavam "os dramas e os conflitos de uma mulher em processo de transformação patriarcal e provinciana que, progressivamente, começava a se abrir para modernizar seus costumes". No Segundo Reinado, as mulheres foram se tornando público determinante na construção da literatura e da imprensa nacional. E não apenas público, porquanto crescerá o número de escritoras que colaboram para isso e emergirá uma imprensa feminina, editada, escrita e dirigida por e para mulheres.</p><p class="q-fonte">ABRANTES, A. Revista Temas em Educação, n. 24, 2015 (adaptado).</p><p>O registro das atividades descritas associa a inserção da figura feminina nos espaços de leitura e escrita do Segundo Reinado ao(à)</p>',
      alternativas: { A: 'surgimento de novas práticas culturais.', B: 'contestação de antigos hábitos masculinos.', C: 'valorização de recentes publicações juvenis.', D: 'circulação de variados manuais pedagógicos.', E: 'aparecimento de diversas editoras comerciais.' },
      correta: 'A',
      comentario: 'Folhetim, público leitor feminino, escritoras e imprensa feita por mulheres: tudo isso são práticas culturais novas. O texto não fala em contestar homens (B) nem em editoras (E).'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>Entre os combatentes estava a mais famosa heroína da Independência. Nascida em Feira de Santana, filha de lavradores pobres, Maria Quitéria de Jesus tinha trinta anos quando a Bahia começou a pegar em armas contra os portugueses. Apesar da proibição de mulheres nos batalhões de voluntários, decidiu se alistar às escondidas. Cortou os cabelos, amarrou os seios, vestiu-se de homem e incorporou-se às fileiras brasileiras com o nome de Soldado Medeiros.</p><p class="q-fonte">GOMES, L. 1822. Rio de Janeiro: Nova Fronteira, 2010.</p><p>No processo de Independência do Brasil, o caso mencionado é emblemático porque evidencia a</p>',
      alternativas: { A: 'rigidez hierárquica da estrutura social.', B: 'inserção feminina nos ofícios militares.', C: 'adesão pública dos imigrantes portugueses.', D: 'flexibilidade administrativa do governo imperial.', E: 'receptividade metropolitana aos ideais emancipatórios.' },
      correta: 'A',
      comentario: 'Ela só conseguiu lutar disfarçada de homem, porque mulheres eram proibidas nos batalhões. O caso mostra a rigidez da sociedade. A alternativa B é a armadilha: o caso é exceção escondida, e não inserção.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Em 1872, havia mais de 1 milhão de votantes, correspondentes a 13% da população livre. Em 1886, votaram nas eleições parlamentares pouco mais de 100 mil eleitores, ou 0,8% da população total. Houve um corte de quase 90% do eleitorado. O dado é chocante, sobretudo se lembrarmos que a tendência de todos os países europeus da época era na direção de ampliar os direitos políticos. O mais grave é que esse retrocesso foi duradouro. A Proclamação da República não alterou o quadro.</p><p class="q-fonte">CARVALHO, J. M. Cidadania no Brasil. Rio de Janeiro: Civilização Brasileira, 2002 (adaptado).</p><p>De acordo com o texto, a participação no processo eleitoral brasileiro após a Reforma de 1881 sofreu uma variação que se explica pela</p>',
      alternativas: { A: 'restrição de gênero.', B: 'exclusão de imigrantes.', C: 'comprovação de domicílio.', D: 'exigência da alfabetização.', E: 'obrigatoriedade do sufrágio.' },
      correta: 'D',
      comentario: 'A Lei Saraiva passou a exigir que o eleitor soubesse ler e escrever, num país de maioria analfabeta. As mulheres (A) já estavam excluídas antes, então isso não explica a queda.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Legislação imperial sobre o trabalho escravizado no Brasil (1850–1888)</b></p><table class="q-tab"><tr><th>Ano e Lei</th><th>Medida principal</th><th>Limite ou compensação prevista</th></tr><tr><td>1850 · Eusébio de Queirós</td><td>Proibiu efetivamente o tráfico atlântico de africanos</td><td>Manteve intacta a escravidão interna e incentivou o tráfico interprovincial</td></tr><tr><td>1871 · Ventre Livre</td><td>Declarou livres os filhos nascidos de mulheres escravizadas</td><td>Permitiu ao senhor explorar o trabalho do menor até os 21 anos ou receber indenização</td></tr><tr><td>1885 · Sexagenários</td><td>Concedeu liberdade aos escravizados com mais de 60 anos</td><td>Exigiu mais três anos de serviço a título de indenização ao proprietário</td></tr><tr><td>1888 · Lei Áurea</td><td>Extinguiu formalmente a escravidão em todo o Império</td><td>Não previu distribuição de terras, indenização aos libertos nem políticas de inserção</td></tr></table><p>A análise do percurso legislativo apresentado no quadro revela que o Estado imperial conduziu o fim da escravidão buscando</p>',
      alternativas: { A: 'antecipar a abolição imediata antes do surgimento de pressões sociais.', B: 'assegurar a redistribuição de terras agrícolas aos trabalhadores libertos.', C: 'revogar a propriedade escrava por iniciativa unilateral da Coroa em 1850.', D: 'eliminar as desigualdades raciais mediante políticas públicas de escolarização.', E: 'postergar a emancipação plena de modo a resguardar os interesses senhoriais.' },
      correta: 'E',
      comentario: 'A sequência mostra um processo gradualista que prolongou o cativeiro por 38 anos após o fim do tráfico, libertando primeiro parcelas menos rentáveis e prevendo compensações aos senhores. Quando a Lei Áurea veio em 1888, sob pressão abolicionista e fugas em massa, não incluiu reforma agrária nem integração social (eliminando B e D).'
    }
  ]
};
