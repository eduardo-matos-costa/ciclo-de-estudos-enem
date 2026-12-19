/* Missão · História 01 · Expansão marítima e colônia
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['his-01'] = {
  id: 'his-01',
  materia: 'his',
  titulo: 'Expansão marítima e colônia',
  gancho: 'Como um território sem Estado europeu em 1500 virou o maior destino de africanos escravizados das Américas.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto de História que mais cai: 22 de 82 questões em sete edições',
    porque: 'A prova quase nunca pergunta data de capitania ou nome de governador. Ela entrega um documento de época, uma cena do cotidiano ou um texto de historiador e pergunta o que aquilo revela sobre a colônia. Já entrou por medicina, criança abandonada, tipografia, ritual religioso e comércio, sempre com a economia ao fundo.',
    estudar: [
      'O tráfico atlântico e os ciclos econômicos que decidem para onde ele vai',
      'A Igreja colonial e as funções de governo que ela acumulava',
      'O debate europeu sobre os povos originários, com Las Casas no centro',
      'A sociedade colonial vista de baixo, com a mistura de saberes',
      'A chegada da corte em 1808 e o fim do estatuto colonial'
    ],
    formulas: [
      ['1494', 'Tordesilhas divide o Atlântico entre Portugal e Castela'],
      ['1549', 'Governo-Geral em Salvador; chegam os jesuítas'],
      ['1695', 'ouro em Minas: o centro econômico desce para o Sudeste'],
      ['1763', 'a capital passa de Salvador para o Rio'],
      ['1808', 'a corte chega ao Rio; abertura dos portos e Impressão Régia']
    ],
    napratica: 'A questão da Roda dos Expostos parece assistência social e se resolve com uma frase: na colônia, onde havia Igreja, havia governo.'
  },

  teoria: [
    {
      titulo: 'Por que a Europa cruzou o Atlântico, e o sistema que montou aqui',
      html: '<p>As especiarias da Ásia chegavam à Europa passando por vários intermediários, e cada um encarecia o produto. Uma rota marítima direta cortava esse custo. Portugal saiu na frente porque centralizou a monarquia cedo (Revolução de Avis, 1385): só um Estado forte bancava viagens caras, longas e incertas.</p>' +
        '<p>A colônia passou a funcionar como peça de um sistema feito para enriquecer a metrópole, o <b>mercantilismo</b>:</p>' +
        '<ul><li><b>Metalismo:</b> riqueza é metal precioso acumulado.</li><li><b>Balança comercial favorável:</b> exportar mais do que importar.</li><li><b>Pacto colonial (exclusivo metropolitano):</b> a colônia só comercia com a própria metrópole. Vender para outro reino era contrabando.</li></ul>' +
        '<p>A ocupação teve três fases: <b>feitorias e escambo</b> de pau-brasil (1500–1530), <b>capitanias hereditárias</b> (1534, quase todas fracassam) e <b>Governo-Geral</b> (1549, Tomé de Sousa em Salvador).</p>' +
        '<table class="tab"><tr><th>Ciclo</th><th>Quando</th><th>Onde</th></tr><tr><td>Pau-brasil</td><td>século XVI</td><td>litoral, escambo com indígenas</td></tr><tr><td>Açúcar</td><td>séculos XVI e XVII</td><td>Nordeste: engenho e escravidão africana em escala</td></tr><tr><td>Ouro</td><td>século XVIII</td><td>Minas Gerais, com o Rio como porto</td></tr></table>',
      guarde: 'Quando a fonte falar de proibição, monopólio ou contrabando, ela está mostrando o pacto colonial funcionando ou sendo furado.'
    },
    {
      titulo: 'Povos originários e a Igreja como braço do governo',
      html: '<p>A população indígena despencou no primeiro século de contato, sobretudo por doenças, somadas à guerra e ao trabalho forçado. A escravização indígena foi restringida aos poucos e só proibida de forma ampla em 1755, com Pombal. Cada lei deixava a brecha da <b>guerra justa</b>, que permitia escravizar quem resistisse.</p>' +
        '<p>Na América espanhola, o frade <b>Bartolomeu de Las Casas</b> denunciou a violência da conquista e pressionou pelas Leis Novas (1542). Em Valladolid (1550–1551) ele enfrentou Sepúlveda, que defendia a guerra de conquista. Las Casas não é herói simples: no início chegou a propor trocar o trabalho indígena pelo africano, e depois se arrependeu.</p>' +
        '<p>Os <b>jesuítas</b> chegaram em 1549, criaram aldeamentos e brigaram com os colonos, que queriam os indígenas como escravos. Pombal os expulsou em 1759. A catequese também misturou culturas: os jesuítas aprenderam a farmacologia indígena e criaram uma medicina híbrida.</p>' +
        '<div class="exemplo"><b>A Igreja administrava a vida.</b> Registrava nascimento, casamento e morte (era o cartório), educava nos colégios, socorria nas Santas Casas e punia pelo Santo Ofício. A Inquisição não teve tribunal fixo aqui: mandava visitações. O auto de fé era um ritual público com gestos e percurso fixados, feito para educar a plateia.</div>',
      guarde: 'Quando a Igreja aparecer no período colonial, pergunte o que ela estava administrando: registro, ensino, socorro ou punição. Quase nunca é só devoção.'
    },
    {
      titulo: 'O tráfico atlântico e a sociedade que ele produziu',
      html: '<p>Cerca de 12,5 milhões de africanos foram embarcados para as Américas, e 4,86 milhões desembarcaram no território do atual Brasil, o maior destino de todos. As rotas seguiram o produto: no açúcar, Salvador e Recife; no ouro, o <b>Rio de Janeiro</b>, saída natural das minas. A capital acompanhou o dinheiro em 1763.</p>' +
        '<p>A resistência existiu desde o início: fugas, quilombos (Palmares resistiu quase um século, até 1694), revoltas e irmandades negras que compravam alforrias.</p>' +
        '<p>A <b>Roda dos Expostos</b> (Salvador, 1726) recebia bebês abandonados por um cilindro na parede, sem identificar quem os deixava. A justificativa era religiosa antes de humanitária: batizar a criança antes de uma morte provável.</p>' +
        '<p><b>1808 encerra a colônia na prática.</b> Fugindo de Napoleão, a corte veio para o Rio. A abertura dos portos acabou com o exclusivo metropolitano, e a Impressão Régia autorizou pela primeira vez imprimir no território. Em 1815 o território deixa formalmente de ser colônia e passa a integrar o Reino Unido de Portugal, Brasil e Algarves.</p>',
      guarde: 'O destino dos navios negreiros muda toda vez que o produto principal muda de região.'
    }
  ],

  dica: {
    itens: [
      ['O PÃO da colônia', 'Pau-brasil, Açúcar, Ouro: litoral no XVI, Nordeste no XVI–XVII, Minas e Rio no XVIII. Identifique o produto e você situa o século.'],
      ['Pergunte quem está falando', 'Cronista, jesuíta, decreto real ou historiador de hoje. A pegadinha põe a opinião da fonte na boca de quem só a cita.'],
      ['Vocabulário moderno derruba alternativa', 'Direitos humanos, cidadania, nacionalismo ou "Brasil" antes de 1822 são anacronismo: desconfie na hora.'],
      ['Igreja é governo', 'Padre, batismo ou ritual no período colonial: pergunte que função administrativa aquilo cumpria.']
    ],
    mnemonico: 'PÃO: Pau-brasil, Açúcar, Ouro.',
    mnemonicoNota: 'Três séculos, três regiões, e o mapa da colônia se redesenhando a cada produto.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>A partir da segunda metade do século XVIII, o número de escravos recém-chegados cresce no Rio e se estabiliza na Bahia. Nenhum lugar servia tão bem à recepção de escravos quanto o Rio de Janeiro.</p><p class="q-fonte">FRANÇA, R. O tamanho real da escravidão. O Globo, 5 abr. 2015 (adaptado).</p><p>Na matéria, o jornalista informa uma mudança na dinâmica do tráfico atlântico que está relacionada à seguinte atividade:</p>',
        alternativas: { A: 'Coleta de drogas do sertão.', B: 'Extração de metais preciosos.', C: 'Adoção da pecuária extensiva.', D: 'Retirada de madeira do litoral.', E: 'Exploração da lavoura de tabaco.' },
        correta: 'B'
      },
      passos: [
        'Situe a data: segunda metade do século XVIII é o auge da mineração em Minas Gerais.',
        'Veja o que mudou: o tráfico não cresceu no total, ele <b>mudou de destino</b>, do Nordeste para o Rio.',
        'Ligue porto e produção: o Rio era a saída da região mineradora, e por isso virou capital em 1763.',
        'Elimine: o tabaco (E) era baiano, e a Bahia justamente estabilizou. Madeira e drogas do sertão (A, D) não sustentavam tráfico em escala.'
      ],
      atalho: 'Tráfico crescendo no Rio no século XVIII é ouro, mesmo que a palavra ouro não apareça.'
    },
    {
      questao: {
        ano: 'ENEM 2021',
        enunciado: '<p>De um lado, ancorados pela prática médica europeia, por outro, pela terapêutica indígena, com seu amplo uso da flora nativa, os jesuítas foram os reais iniciadores do exercício de uma medicina híbrida que se tornou marca do Brasil colonial. Alguns religiosos vinham de Portugal já versados nas artes de curar, mas a maioria aprendeu na prática diária as funções que deveriam ser atribuídas a um físico, cirurgião, barbeiro ou boticário.</p><p class="q-fonte">GURGEL, C. Doenças e curas: o Brasil nos primeiros séculos. São Paulo: Contexto, 2010 (adaptado).</p><p>Conforme o texto, o que caracteriza a construção da prática medicinal descrita é a</p>',
        alternativas: { A: 'adoção de rituais místicos.', B: 'rejeição dos dogmas cristãos.', C: 'superação da tradição popular.', D: 'imposição da farmacologia nativa.', E: 'conjugação de saberes empíricos.' },
        correta: 'E'
      },
      passos: [
        'Ache a palavra-chave da fonte: <b>"medicina híbrida"</b>, ou seja, feita de duas origens.',
        'As duas origens aparecem lado a lado (europeia e indígena), sem uma anular a outra.',
        'O saber é <b>empírico</b>: a maioria "aprendeu na prática diária".',
        'Elimine pelo verbo: "superação" e "imposição" (C, D) indicam substituição; jesuítas não rejeitariam dogmas (B); misticismo (A) contraria o texto.'
      ],
      atalho: 'Quando a fonte descreve mistura, a resposta é soma. Fuja das alternativas com "imposição" ou "superação".'
    }
  ],

  pegadinhas: [
    ['Trocar a voz da fonte pela opinião de quem cita', 'Um texto que reproduz o que os colonizadores pensavam está documentando um ponto de vista, e não concordando com ele. Leia quem é o sujeito de cada frase.'],
    ['Ler catequese como imposição pura', 'A conquista foi violenta, mas também houve mistura cultural, como na medicina jesuítica. O ENEM cobra as duas coisas.'],
    ['Reduzir a Igreja colonial à fé', 'Inquisição, Roda dos Expostos, Santa Casa e registro paroquial cumpriam função administrativa e de controle social. A alternativa que fala só de devoção costuma ser o distrator.'],
    ['Chamar de Brasil o que ainda era colônia', 'Nação brasileira, soberania nacional ou identidade nacional antes de 1822 é anacronismo, e isso elimina alternativa sem precisar saber o conteúdo.']
  ],
  checagem: [
    'Qual produto domina na época da fonte (pau-brasil, açúcar ou ouro)?',
    'Quem escreveu a fonte e com que interesse?',
    'A alternativa usa vocabulário que só existe depois (direitos humanos, nação)?',
    'Se há Igreja na cena, que função de governo ela cumpre?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>A Roda dos Expostos de Salvador (Bahia) data de 1726 e foi uma das instituições implantadas com o objetivo de acolher e prover um encaminhamento para a criança recém-nascida abandonada. Essa assistência fundamentava-se em práticas caritativas, paternalistas e imediatistas que visavam ao cuidado básico da criança e, especialmente, à salvação da sua alma, via batismo, devido à alta mortalidade.</p><p class="q-fonte">BORRIONE, R.; CHAVES, A. M. Análise documental e contexto de desenvolvimento. Disponível em: www.scielo.br. Acesso em: 15 ago. 2013.</p><p>A instituição apresentada no texto justificava-se pelo(a)</p>',
      alternativas: { A: 'defesa de direitos humanos.', B: 'preceito de natureza sociorreligiosa.', C: 'reconhecimento de vínculos familiares.', D: 'discurso de cunho técnico-científico.', E: 'ideologia de caráter abolicionista.' },
      correta: 'B',
      comentario: 'O texto junta caridade e cuidado (social) com batismo e salvação da alma (religiosa). "Direitos humanos" é anacronismo para o século XVIII.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>O bispo Bartolomeu de Las Casas é o homem mais odiado da América, o anti-Cristo dos senhores, o açoite destas terras. Por sua culpa, o imperador promulgou novas leis que despojam de escravos índios os filhos dos conquistadores. O que será deles sem os braços que os sustentam nas minas e nas lavouras? As novas leis estão arrancando a comida de suas bocas. Las Casas é o homem mais amado da América. Voz dos mudos, teimoso defensor dos que recebem pior tratamento que o esterco das praças, denunciador de quem por cobiça converte Jesus Cristo no mais cruel dos deuses e o rei em lobo faminto de carne humana.</p><p class="q-fonte">GALEANO, E. Os nascimentos. Porto Alegre: L&amp;PM, 2011 (adaptado).</p><p>Os diferentes pontos de vista presentes no texto expressam que o bispo era, ao mesmo tempo,</p>',
      alternativas: { A: 'execrado pelos reis e reverenciado pelos religiosos do local.', B: 'detestado pelos colonizadores e respeitado pelos povos do lugar.', C: 'menosprezado pela colônia e idolatrado pelos governantes da região.', D: 'desrespeitado pela metrópole e adorado pelos invasores da Espanha.', E: 'desacatado pelos excluídos e valorizado pelos negociantes de negros.' },
      correta: 'B',
      comentario: 'O primeiro trecho fala pela boca dos conquistadores, que perderam escravos indígenas; o segundo, pela dos indígenas, de quem Las Casas era a "voz dos mudos". O rei, aliás, aparece apoiando as novas leis, o que derruba A e D.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p><b>Texto I</b></p><p>Manda o Santo Ofício da Inquisição que ninguém, seja qual for seu estado, idade ou condição, pare com carroça, caleça ou montaria nem atrapalhe com mesas ou cadeiras o centro das ruas, que vão da Inquisição a São Domingos, nem atravesse a procissão em ponto algum da ida ou da volta, amanhã, 19 do corrente, em que se celebrará auto de fé. E também que nem nesse dia nem nos dos açoites ouse alguém atirar nos réus maçãs, pedras, laranjas nem outra coisa qualquer.</p><p class="q-fonte">PALMA, R. Anais da Inquisição de Lima. São Paulo: Edusp; Giordano, 1992 (adaptado).</p><p><b>Texto II</b></p><p>Como acontece em todos os ritos, o sentido do auto da fé é conferido pela sequência dos atos que o compõem. Os lugares, as posturas, os gestos, as palavras são fixados previamente em toda a sua complexidade. Por isso, o auto da fé apresenta momentos fortes (durante a preparação, a encenação, o ato e a recepção) que convêm seguir em seus pormenores.</p><p class="q-fonte">BETHENCOURT, F. História das Inquisições. São Paulo: Cia. das Letras, 2000.</p><p>O rito mencionado nos textos demonstra a capacidade da Igreja em</p>',
      alternativas: { A: 'abrandar cerimônias de punição.', B: 'favorecer anseios de violência.', C: 'criticar políticas de disciplina.', D: 'produzir padrões de conduta.', E: 'ordenar cultos de heresia.' },
      correta: 'D',
      comentario: 'Os dois textos mostram tudo regulado: por onde andar, o que não atirar, que gestos e palavras usar. O ritual ensinava a plateia a se comportar. A Igreja aqui cumpre função de controle social.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p>A Impressão Régia do Rio de Janeiro foi criada pelo decreto de 13 de maio de 1808 para dar continuidade à nova sede do império português. A nova tipografia é criada em um momento no qual o projeto de reforma do império se transforma em um projeto de construção de um novo império português na América. Frente às tensões políticas que essa nova situação criava, a tipografia atuou na legitimação e sustentação daquele projeto político.</p><p class="q-fonte">BARRA, S. H. S. Topoi, n. 31, jul.-dez. 2015 (adaptado).</p><p>A função política da tecnologia mencionada no texto favoreceu a nova sede do Império português por</p>',
      alternativas: { A: 'estabelecer as normativas ideológicas aos periódicos.', B: 'propagar as diretrizes administrativas às capitanias.', C: 'divulgar as conquistas às metrópoles europeias.', D: 'integrar as regiões territoriais ao poder central.', E: 'difundir as publicações às elites lusitanas.' },
      correta: 'D',
      comentario: 'Com a corte no Rio, era preciso governar um império a partir da América. Imprimir e fazer circular atos e notícias ligava as regiões ao novo centro de poder.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Em 5 de janeiro de 1785, a rainha D. Maria I assinou um alvará determinando a extinção de todas as fábricas e manufaturas de ouro, prata, sedas, algodão, linho e lã existentes no Estado do Brasil, mantendo apenas a produção de panos grossos de algodão destinados ao vestuário de escravizados e ao enfardamento de mercadorias. O documento justificava a medida afirmando que a expansão das oficinas retirava braços da lavoura e da mineração e prejudicava o comércio do reino.</p><p>No contexto do Antigo Sistema Colonial, a medida adotada pela Coroa portuguesa visava</p>',
      alternativas: { A: 'incentivar a diversificação industrial nas regiões mineradoras.', B: 'eliminar o trabalho compulsório nas lavouras de exportação.', C: 'preservar o exclusivo comercial favorável aos interesses metropolitanos.', D: 'assegurar a autonomia fiscal das câmaras municipais coloniais.', E: 'ampliar a concorrência entre mercadores de diferentes impérios.' },
      correta: 'C',
      comentario: 'O Alvará de 1785 traduz a lógica do pacto colonial (exclusivo metropolitano): impedir que a colônia produzisse manufaturas concorrentes, mantendo-a como fornecedora de gêneros primários e mercado cativo da metrópole. As alternativas A e E vão no sentido oposto ao mercantilismo.'
    }
  ]
};
