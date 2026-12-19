/* Missão · Geografia 01 · Geografia física
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-01'] = {
  id: 'geo-01',
  materia: 'geo',
  titulo: 'Geografia física',
  gancho: 'Placas, coordenadas, escala e estações: como ler a Terra num pedaço de papel.',
  minutos: 40,

  abertura: {
    incidencia: 'O assunto de Geografia que mais caiu: 24 de 103 questões em sete edições (2019 a 2025)',
    porque: 'A prova quase nunca pede definição. Ela mostra um mapa, um esquema ou um texto e pergunta o que aquilo permite concluir: ler vale mais que listar. Um aviso honesto: 19 dessas 24 questões caíram entre 2019 e 2022, e só 5 de 2023 para cá. O assunto continua sendo o maior no total, mas vem perdendo espaço para o meio ambiente.',
    estudar: [
      'Tectônica de placas e o relevo que cada encontro produz',
      'O que a latitude decide e o que a longitude decide',
      'Escala cartográfica, com a conta feita à mão uma vez',
      'Projeções e o que cada uma escolhe distorcer',
      'Estações do ano e a sombra no solstício',
      'Tempo e clima, solo e degradação'
    ],
    formulas: [
      ['15° = 1 hora', '360° ÷ 24 h; leste soma, oeste subtrai'],
      ['escala = mapa ÷ real', 'as duas na mesma unidade'],
      ['1 km = 100 000 cm', 'a conversão que derruba'],
      ['23°27′', 'inclinação do eixo: causa das estações'],
      ['Brasília = UTC−3', 'o Brasil tem 4 fusos (Lei 12.876/2013)']
    ],
    napratica: 'A questão da Pangeia (2019) não usa as palavras placa nem tectônica em lugar nenhum. Mesmo assim, tectônica é a resposta.'
  },

  teoria: [
    {
      titulo: 'Placas tectônicas e o relevo',
      html: '<p>A Terra tem <b>crosta</b> (casca fina), <b>manto</b> (rocha quente que flui muito devagar) e <b>núcleo</b> metálico. A crosta está partida em <b>placas</b>, arrastadas por correntes de calor do manto, a uma velocidade parecida com a das unhas crescendo.</p>' +
        '<p>Wegener propôs a deriva continental em 1912, pelo encaixe dos litorais e pelos fósseis iguais nos dois lados do Atlântico. A ideia só foi aceita nos anos 1960, quando o mapeamento do fundo do mar mostrou o mecanismo. A Pangeia começou a se partir há cerca de 200 milhões de anos.</p>' +
        '<table class="tab"><tr><th>Limite</th><th>O que as placas fazem</th><th>O que aparece</th></tr>' +
        '<tr><td>Divergente</td><td>se afastam, o magma sobe</td><td>dorsal oceânica, rifte</td></tr>' +
        '<tr><td>Convergente</td><td>colidem, a mais densa mergulha (subducção)</td><td>cordilheira, fossa, vulcão, terremoto forte</td></tr>' +
        '<tr><td>Transformante</td><td>deslizam de lado</td><td>falha, terremoto sem vulcão</td></tr></table>' +
        '<p>Os <b>Andes</b> nasceram da placa de Nazca mergulhando sob a Sul-Americana. O <b>Himalaia</b> nasceu de duas placas continentais se enrugando: tem terremoto, mas não tem vulcão. O Círculo de Fogo do Pacífico concentra cerca de 90% dos terremotos do planeta.</p>' +
        '<p>O <b>Brasil fica no meio de uma placa</b>, longe das bordas: não tem vulcão ativo nem terremoto forte, e seu relevo é antigo e desgastado. Ele tem escudos cristalinos (os mais antigos, ricos em minério metálico) e bacias sedimentares (onde se formam carvão e petróleo), mas nenhum dobramento moderno.</p>',
      guarde: 'Agente interno levanta o relevo; agente externo (água, vento, gelo) desgasta. Diante de qualquer forma, pergunte qual dos dois venceu ali.'
    },
    {
      titulo: 'Coordenadas, fusos, escala e projeção',
      html: '<p><b>Latitude</b> é a distância até o Equador (0° a 90°, norte ou sul). <b>Longitude</b> é a distância até Greenwich (0° a 180°, leste ou oeste). Elas decidem coisas diferentes: a latitude comanda a energia solar, e portanto o <b>clima</b>; a longitude comanda a <b>hora</b>.</p>' +
        '<p><b>Escala é fração.</b> 1:50 000 quer dizer que 1 cm no mapa vale 50 000 cm (500 m) no terreno. E 1/1 000 é maior que 1/1 000 000, do mesmo jeito que meio é maior que um milésimo.</p>' +
        '<table class="tab"><tr><th>Escala</th><th>Área mostrada</th><th>Detalhe</th></tr>' +
        '<tr><td>1:1 000 (grande)</td><td>uma quadra</td><td>alto</td></tr>' +
        '<tr><td>1:50 000</td><td>um município</td><td>médio</td></tr>' +
        '<tr><td>1:50 000 000 (pequena)</td><td>um continente</td><td>baixo</td></tr></table>' +
        '<p><b>Projeção é a escolha de qual erro cometer.</b> Nenhuma esfera vira plano sem deformar. A de <b>Mercator</b> preserva os ângulos (boa para navegar) e incha as áreas perto dos polos: a Groenlândia parece do tamanho da África, mas é cerca de 14 vezes menor. A de <b>Peters</b> preserva as áreas e mostra a África e a América do Sul bem maiores. Escolher o mapa também é escolher uma visão de mundo.</p>',
      guarde: 'Latitude decide clima, longitude decide hora, e escala é fração. Denominador maior é escala menor e menos detalhe.'
    },
    {
      titulo: 'Estações, clima e solo',
      html: '<p>As estações <b>não</b> vêm da distância ao Sol. Vêm da <b>inclinação do eixo</b> (cerca de 23°27\'): durante a translação, cada hemisfério passa parte do ano mais voltado para o Sol. Se fosse a distância, os dois hemisférios teriam verão ao mesmo tempo.</p>' +
        '<table class="tab"><tr><th>Data</th><th>Evento</th><th>Sol a pino sobre</th><th>No Brasil</th></tr>' +
        '<tr><td>21/mar</td><td>equinócio</td><td>Equador</td><td>outono</td></tr>' +
        '<tr><td>21/jun</td><td>solstício</td><td>Trópico de Câncer (norte)</td><td>inverno, noite mais longa</td></tr>' +
        '<tr><td>23/set</td><td>equinócio</td><td>Equador</td><td>primavera</td></tr>' +
        '<tr><td>21/dez</td><td>solstício</td><td>Trópico de Capricórnio (sul)</td><td>verão, dia mais longo</td></tr></table>' +
        '<p><b>Tempo</b> é a condição da atmosfera agora (a chuva de hoje). <b>Clima</b> é o padrão de décadas. O clima depende de latitude, altitude, distância do mar, correntes marinhas, relevo e vegetação. O meio físico <b>condiciona</b> a vida humana, mas não a determina: semiárido não produz pobreza por si. Essa leitura determinista foi abandonada e costuma ser a alternativa errada.</p>' +
        '<p>O <b>solo</b> leva séculos para se formar. Três degradações caem em prova: <b>erosão</b> (perda da camada de cima quando falta vegetação; pode virar voçoroca), <b>salinização</b> (acúmulo de sal no semiárido, agravado por irrigação sem drenagem) e <b>lixiviação</b> (a chuva forte lava os nutrientes para baixo).</p>',
      guarde: 'A inclinação do eixo explica as estações. Onde falta cobertura vegetal, o solo começa a ir embora.'
    }
  ],

  dica: {
    itens: [
      ['A sombra foge do Sol', 'Ache onde o Sol está a pino na data. Se o lugar fica ao sul desse ponto, o Sol aparece ao norte, e a sombra vai para o sul. Em 21 de junho o Sol está sobre Câncer, ao norte de todo o Brasil.'],
      ['Tempo é hoje, clima é sempre', 'Episódio com data (uma seca, uma enchente) é tempo. Alternativa que chama um evento isolado de mudança do clima costuma ser distrator.'],
      ['Leia a legenda antes do mapa', 'Título, legenda e escala, nessa ordem. Metade das questões de mapa se resolve só entendendo o que cada cor significa.'],
      ['Brasil no meio da placa', 'Alternativa que dá ao Brasil vulcão ativo ou terremoto forte está errada sem precisar de mais nada.']
    ],
    mnemonico: 'Escala é fração: 1/100 é maior que 1/1 000 000.',
    mnemonicoNota: 'Escala grande mostra pouca área com muito detalhe. Nunca mais troque as duas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p class="q-fonte">Na prova, a imagem mostra todos os continentes atuais reunidos numa única massa de terra, a Pangeia, com as fronteiras políticas dos países de hoje desenhadas por cima.</p><p class="q-fonte">Disponível em: https://hypescience.com. Acesso em: 1 dez. 2018 (adaptado).</p><p>A divisão política do mundo como apresentada na imagem seria possível caso o planeta fosse marcado pela estabilidade do(a)</p>',
        alternativas: { A: 'ciclo hidrológico.', B: 'processo erosivo.', C: 'estrutura geológica.', D: 'índice pluviométrico.', E: 'pressão atmosférica.' },
        correta: 'C'
      },
      passos: [
        'A imagem mistura duas épocas incompatíveis: as fronteiras de hoje e os continentes de 200 milhões de anos atrás.',
        'A pergunta vira: o que mudou desde a Pangeia e a imagem finge que não mudou? A <b>posição dos continentes</b>.',
        'Os continentes se afastaram porque as placas se movem, ou seja, a estrutura geológica não é estável.',
        'As outras alternativas tratam de atmosfera e superfície. Nenhuma delas move continente.'
      ],
      atalho: 'A questão cobra o conceito pela consequência, sem dizer o nome dele. Esse é o formato do assunto.'
    },
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>"Devo estar chegando perto do centro da Terra. Deixe ver: deve ter sido mais de seis mil quilômetros, por aí..." (como se vê, Alice tinha aprendido uma porção de coisas desse tipo na escola, e embora essa não fosse uma oportunidade lá muito boa de demonstrar conhecimentos, já que não havia ninguém por perto para escutá-la, em todo caso era bom praticar um pouco) "... sim, deve ser mais ou menos essa a distância... mas então qual seria a latitude ou longitude em que estou?" (Alice não tinha a menor ideia do que fosse latitude ou longitude, mas achou que eram palavras muito imponentes).</p><p class="q-fonte">CARROLL, L. Aventuras de Alice: no País das Maravilhas, Através do espelho e outros textos. São Paulo: Summus, 1980.</p><p>O texto descreve uma confusão da personagem em relação</p>',
        alternativas: { A: 'ao tipo de projeção cartográfica.', B: 'aos contornos dos fusos horários.', C: 'à localização do norte magnético.', D: 'aos referenciais de posição relativa.', E: 'às distorções das formas continentais.' },
        correta: 'D'
      },
      passos: [
        'Alice está caindo e quer saber onde está. Usa latitude e longitude, e o texto avisa que ela não sabe o que são.',
        'A confusão é sobre o sistema que diz onde alguém está: as <b>coordenadas</b>.',
        'Detalhe que reforça: ela tenta se localizar pela profundidade, mas latitude e longitude localizam na superfície.',
        'Elimine pelo que não aparece na cena: não há mapa (A, E), não se fala de hora (B) nem de bússola (C).'
      ],
      atalho: 'Questão com texto literário costuma cobrar compreensão. O termo técnico só nomeia o que a cena já mostra.'
    }
  ],

  pegadinhas: [
    ['Trocar escala grande por escala pequena', '1:5 000 000 parece "grande" pelo número, mas é escala pequena: área ampla e pouco detalhe. Volte à fração toda vez.'],
    ['Chamar um episódio de mudança climática', 'Uma seca de um ano específico, por mais forte que seja, é tempo atmosférico. Clima é padrão de longo prazo.'],
    ['Explicar a sociedade pelo meio físico', '"O clima quente explica o atraso" é determinismo geográfico, corrente superada. Mas cuidado: dizer que solo vulcânico fértil atrai lavoura é descrição correta. Vantagem do meio explica atração, não pobreza.'],
    ['Pôr vulcão e terremoto forte no Brasil', 'O país está no interior da Placa Sul-Americana. Tremores fracos acontecem e são outra coisa.']
  ],
  checagem: [
    'Li título, legenda e escala antes de olhar o mapa?',
    'Converti tudo para centímetros antes de dividir?',
    'A questão fala de um episódio (tempo) ou de um padrão (clima)?',
    'A alternativa transforma natureza em destino?'
  ],

  praticar: [
    {
      ano: 'ENEM 2020',
      enunciado: '<p>As cidades de Puebla, no México, e Legazpi, nas Filipinas, não têm quase nada em comum. Estão muito longe uma da outra e são habitadas por povos muito diferentes. O que as une é um trágico detalhe de sua geografia. Elas foram erguidas na vizinhança de alguns dos vulcões mais perigosos do mundo: o mexicano Popocatepétl e o filipino Mayon. Seus habitantes precisam estar prontos para correr a qualquer hora. Fazem parte dos 550 milhões de indivíduos que moram em zonas de risco vulcânico no mundo. Ao contrário do que seria sensato, continuam ali, indiferentes ao perigo que os espreita.</p><p class="q-fonte">ANGELO, C. Disponível em: http://super.abril.com.br. Acesso em: 24 out. 2015 (adaptado).</p><p>A característica física que justifica a fixação do homem nos locais apresentados no texto é a ocorrência de</p>',
      alternativas: { A: 'solo fértil.', B: 'encosta íngreme.', C: 'vegetação diversificada.', D: 'drenagem eficiente.', E: 'clima ameno.' },
      correta: 'A',
      comentario: 'A cinza vulcânica forma solos muito férteis, o que atrai e mantém a lavoura apesar do risco. Encosta íngreme (B) seria um obstáculo, e não um atrativo.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Solos salinos ou alomórficos apresentam como característica comum uma concentração muito alta de sais solúveis e/ou de sódio trocável. Eles ocorrem nos locais mais baixos do relevo, em regiões áridas e semiáridas e próximas do mar. Em regiões semiáridas, por exemplo, o polígono das secas do Nordeste brasileiro, os locais menos elevados recebem água que se escoa dos declives adjacentes, durante as chuvas que caem em alguns meses do ano. Essa água traz soluções de sais minerais e evapora-se rapidamente antes de infiltrar-se totalmente, havendo então, cada vez que esse processo é repetido, um pequeno acúmulo de sais no horizonte superficial que, com o passar dos anos, provoca a salinização do solo. Nas últimas décadas, a expansão das atividades agrícolas na região tem ampliado esse processo.</p><p class="q-fonte">LEPSCH, I. F. Solos: formação e conservação. São Paulo: Melhoramentos, 1993 (adaptado).</p><p>As atividades agrícolas, desenvolvidas na região mencionada, intensificam o problema ambiental exposto ao</p>',
      alternativas: { A: 'realizar florestamentos de pinus, desrespeitando a prática do pousio.', B: 'utilizar sistemas de irrigação, desprezando uma drenagem adequada.', C: 'instalar açudes nos grotões, retardando a velocidade da vazão fluvial.', D: 'desmatar áreas de preservação permanente, causando assoreamento.', E: 'aplicar fertilizantes de origem orgânica, modificando a química da terra.' },
      correta: 'B',
      comentario: 'É o mesmo mecanismo natural do texto, só que maior: a água da irrigação traz sal e evapora no calor. Sem drenagem, o sal fica na camada de cima a cada safra. Assoreamento (D) é outro problema.'
    },
    {
      ano: 'ENEM 2021',
      enunciado: '<p class="q-fonte">Na prova, um esquema (fora de escala) mostra a Terra em quatro posições ao redor do Sol: os equinócios de 21 de março e 23 de setembro e os solstícios de 21 de junho e 21 de dezembro, com o eixo de rotação inclinado e sempre apontando para a mesma direção. Em 21 de junho, o polo Norte está voltado para o Sol.</p><p class="q-fonte">Disponível em: www.cdcc.usp.br. Acesso em: 27 jul. 2010 (adaptado).</p><p>Considerando as informações apresentadas, o prédio do Congresso Nacional, em Brasília, no dia 21 de junho, às 12 horas, projetará sua sombra para a direção</p>',
      alternativas: { A: 'norte.', B: 'sul.', C: 'leste.', D: 'oeste.', E: 'nordeste.' },
      correta: 'B',
      comentario: 'Em 21 de junho o Sol está a pino sobre o Trópico de Câncer, bem ao norte de Brasília. Ao meio-dia, o Sol aparece inclinado para o norte, e a sombra vai para o lado oposto: o sul.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p class="q-fonte">Na prova, um mapa mostra o possível trajeto do voo MH370 da Malaysia Airlines antes da queda, em 2014, sobre o Oceano Índico, da Malásia até o local onde os destroços foram avistados. Entre esse local e a cidade de Perth, na Austrália, o mapa indica a distância real de 2 500 km.</p><p class="q-fonte">Disponível em: http://imguol.com. Acesso em: 30 mar. 2014 (adaptado).</p><p>Considerando-se que a distância entre o local onde os destroços do avião foram avistados e a cidade de Perth é de 2 cm, a escala aproximada dessa representação cartográfica é:</p>',
      alternativas: { A: '1 : 12 500.', B: '1 : 125 000.', C: '1 : 1 250 000.', D: '1 : 12 500 000.', E: '1 : 125 000 000.' },
      correta: 'E',
      comentario: '2 500 km = 250 000 000 cm. Escala = 2 ÷ 250 000 000 = 1 ÷ 125 000 000. Errar um zero na conversão de km para cm leva às outras alternativas.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Comparação entre duas projeções cartográficas cilíndricas</b></p><table class="q-tab"><tr><th>Projeção</th><th>Propriedade preservada</th><th>Principal distorção</th><th>Exemplo de efeito visual</th></tr><tr><td>Mercator (1569)</td><td>Ângulos e formas locais (conforme)</td><td>Exagera áreas em latitudes médias e altas</td><td>Groenlândia (2,16 milhões km²) parece do tamanho da África (30,3 milhões km²)</td></tr><tr><td>Gall-Peters (1973)</td><td>Proporção real das áreas (equivalente)</td><td>Alonga formas no sentido norte-sul perto do Equador</td><td>Destaca a real extensão da África, da América do Sul e do sul da Ásia</td></tr></table><p>A comparação entre as duas projeções evidenciada no quadro indica que a escolha de uma representação cartográfica envolve</p>',
      alternativas: { A: 'eliminação completa das deformações ao passar da esfera para o plano.', B: 'adoção de um critério estritamente neutro e livre de intenções políticas.', C: 'seleção de propriedades geométricas compatíveis com finalidades técnicas ou ideológicas.', D: 'substituição das coordenadas geográficas por medidas arbitrárias de altitude.', E: 'ampliação simultânea da fidelidade de áreas, distâncias e ângulos no planisfério.' },
      correta: 'C',
      comentario: 'Nenhuma projeção consegue representar uma superfície esférica em um plano sem distorcer alguma propriedade (o que elimina A e E). Mercator prioriza ângulos para a navegação, mas amplia visualmente o Hemisfério Norte; Peters prioriza áreas proporcionais para evidenciar o Sul Global — logo, escolher a projeção nunca é neutro (eliminando B).'
    }
  ]
};
