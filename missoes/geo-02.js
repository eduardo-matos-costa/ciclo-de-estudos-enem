/* Missão · Geografia 02 · Meio ambiente e mudanças climáticas
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-02'] = {
  id: 'geo-02',
  materia: 'geo',
  titulo: 'Meio ambiente e mudanças climáticas',
  gancho: 'Por que quase todo problema ambiental da prova esconde uma disputa por território.',
  minutos: 40,

  abertura: {
    incidencia: '19 de 103 questões de Geografia em sete edições, 13 delas de 2023 para cá. Em 2025, foi o tema mais cobrado da matéria',
    porque: 'É o assunto que mais cresce. Ele quase nunca vem como pergunta de ciência ("qual gás causa o quê"). O enunciado traz um conflito, uma contradição ou uma decisão política e pede que você identifique quem ganha e quem perde. Gráfico, mapa e charge aparecem muito, e saber lê-los vale tanto quanto o conteúdo.',
    estudar: [
      'Efeito estufa e aquecimento global, que não são a mesma coisa',
      'Os acordos do clima e o que cada um tentou fazer',
      'A cadeia econômica do desmatamento na Amazônia e no Cerrado',
      'Escassez de água física e econômica',
      'Mineração, conflito e justiça ambiental',
      'Desenvolvimento sustentável e suas contradições'
    ],
    formulas: [
      ['1992 · Rio-92', 'Convenção do Clima e Agenda 21'],
      ['1997 · Quioto', 'metas obrigatórias, só para países ricos'],
      ['2015 · Paris', 'todos com metas próprias; bem abaixo de 2 °C'],
      ['COP-26 (2021)', 'Brasil: −50% de emissões até 2030, sobre 2005'],
      ['PRODES 2025', 'Amazônia: 5 731 km², menor taxa em 11 anos']
    ],
    napratica: 'A charge do carro elétrico (2025) parece elogiar a tecnologia limpa e faz o contrário: o fio de energia atravessa a imagem até uma paisagem de fumaça.'
  },

  teoria: [
    {
      titulo: 'Clima em mudança e a negociação entre países',
      html: '<p>O <b>efeito estufa é natural e necessário</b>: gases como vapor d\'água, CO₂ e metano seguram parte do calor que a Terra devolve, e mantêm a média do planeta perto de 15 °C. O problema é a <b>intensificação</b>, com combustível fóssil, desmatamento e pecuária engrossando esse cobertor.</p>' +
        '<p><b>Aquecimento global</b> é a subida da temperatura média. <b>Mudança climática</b> é tudo o que isso provoca: chuvas fora do padrão, mais eventos extremos, correntes marinhas alteradas. Uma região pode ficar mais seca e outra mais chuvosa pelo mesmo processo.</p>' +
        '<p>O <b>IPCC</b> (painel da ONU, criado em 1988) não faz pesquisa própria: reúne a ciência do mundo inteiro e trabalha com <b>cenários</b> ("o que acontece se aquecer 1,5 °C, 2 °C, 4 °C").</p>' +
        '<div class="exemplo"><b>Quioto contra Paris.</b> Quioto cobrava metas obrigatórias só dos países ricos, que emitiram mais no passado. Paris estendeu o compromisso a todos, com cada país definindo a própria meta: ganhou adesão e perdeu força de cobrança. O princípio por trás é o das <b>responsabilidades comuns, porém diferenciadas</b>.</div>',
      guarde: 'Alternativa que quer "eliminar o efeito estufa" está errada. O que está em excesso é a emissão que o intensifica.'
    },
    {
      titulo: 'Desmatamento: uma cadeia com etapas',
      html: '<p>A <b>Amazônia</b> produz parte da própria chuva: as árvores devolvem água ao ar, e essa umidade viaja pelo continente (os <b>rios voadores</b>), alimentando chuva em outras regiões. Derrubar floresta lá mexe com a chuva longe dali. O <b>Cerrado</b> é a savana mais rica em espécies do mundo e berço de grandes bacias; vem virando lavoura há décadas, com menos atenção pública.</p>' +
        '<p>O desmatamento quase nunca começa na lavoura:</p>' +
        '<ul><li><b>1. Grilagem:</b> alguém ocupa terra pública sem dono definido (<b>terra devoluta</b>) e falsifica o título.</li><li><b>2. Madeira:</b> a extração das espécies valiosas paga a operação e abre estradas.</li><li><b>3. Gado:</b> o pasto é o jeito mais barato de ocupar e mostrar posse.</li><li><b>4. Lavoura:</b> a soja costuma chegar depois, em terra já aberta e valorizada.</li></ul>' +
        '<p>O geógrafo Ariovaldo Umbelino de Oliveira resume isso como o <b>tripé grileiros, madeireiros e pecuaristas</b>. Culpar só a soja muda a política pública errada: o foco deveria ser regularização fundiária e fiscalização.</p>' +
        '<p>E não são os moradores da floresta que a derrubam: indígenas, ribeirinhos e extrativistas costumam ter os melhores índices de conservação nas áreas onde vivem.</p>' +
        '<p class="mute">Números com data (PRODES/INPE): Amazônia Legal com 5 731 km² desmatados em 2025, queda de 12,07% sobre 2024 e a menor taxa em onze anos. São fotografias de um momento: a medição é anual.</p>',
      guarde: 'A primeira etapa do desmatamento é a apropriação de terra pública. Quem mora na floresta há gerações costuma ser quem melhor a conserva.'
    },
    {
      titulo: 'Água, mineração e o preço escondido da tecnologia limpa',
      html: '<p>A água doce acessível é uma fração mínima do total do planeta, e está mal distribuída. A escassez tem dois tipos:</p>' +
        '<ul><li><b>Física:</b> não há água suficiente, como em regiões áridas.</li><li><b>Econômica:</b> há água, mas falta infraestrutura para captar, tratar e distribuir. É a mais comum, e revela desigualdade, e não limite natural.</li></ul>' +
        '<p>A <b>mineração</b> ocupa grandes áreas e costuma se instalar onde já vivem comunidades. O dano vai além da poluição: a comunidade perde terra, rio e área de coleta; as relações que dependiam daquele espaço se desfazem, e dinheiro não recompõe o que era coletivo; e quem vive abaixo da barragem de rejeito carrega o risco (Mariana em 2015, Brumadinho em 2019).</p>' +
        '<p><b>Justiça ambiental</b> é o conceito que organiza isso: o dano não se distribui ao acaso. Populações pobres, negras, indígenas e tradicionais vivem mais perto do aterro, da barragem e da enchente.</p>' +
        '<div class="exemplo"><b>Desenvolvimento sustentável</b> (Relatório Brundtland, 1987) é atender o presente sem comprometer as gerações futuras, em três dimensões juntas: ambiental, econômica e social. O carro elétrico não polui onde circula, mas depende de metais raros extraídos com forte impacto, muitas vezes em países pobres. A tecnologia muda o problema de lugar em vez de eliminá-lo.</div>',
      guarde: 'Toda tecnologia limpa tem um lugar, geralmente distante, para onde o dano dela foi.'
    }
  ],

  dica: {
    itens: [
      ['Quem ganha e quem perde', 'Responda antes de ler as alternativas. Na mineração ganham empresa e Estado, perdem quilombolas e ribeirinhos. A certa costuma nomear esse desequilíbrio.'],
      ['Natural contra intensificado', 'Efeito estufa, erosão, queimada e enchente existem sem o ser humano. A ação humana acelera. As palavras da certa: intensificação, aceleração, agravamento.'],
      ['A conta ambiental viaja', 'Produto limpo num lugar? Procure a sujeira em outro: a mina do carro elétrico, o desmatamento por trás da ração exportada.'],
      ['Quem mora lá não é o vilão', 'Alternativa que culpa povos tradicionais pelo desmatamento está quase sempre errada.']
    ],
    mnemonico: 'Quem ganha e quem perde?',
    mnemonicoNota: 'Duas perguntas antes das alternativas, e metade das questões do assunto se resolve.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p class="q-fonte">Na prova, dois blocos de mapas-múndi simulam três cenários de aquecimento global (1,5 °C, 2 °C e 4 °C). O primeiro bloco mostra a mudança na temperatura média anual: quanto maior o aquecimento, mais regiões ficam muito mais quentes. O segundo mostra a mudança na chuva média anual: algumas regiões ficam até 40% mais úmidas e outras até 40% mais secas, e o contraste cresce a cada cenário.</p><p class="q-fonte">PIVETTA, M. O clima no Antropoceno. Revista Pesquisa Fapesp, n. 307, set. 2021. Fonte: IPCC.</p><p>Qual medida é capaz de minimizar as mudanças apresentadas nas simulações?</p>',
        alternativas: { A: 'Expandir o transporte marítimo.', B: 'Incentivar os fluxos migratórios.', C: 'Monitorar as atividades vulcânicas.', D: 'Controlar as emissões de carbono.', E: 'Priorizar a utilização de termoelétricas.' },
        correta: 'D'
      },
      passos: [
        'Os mapas não são previsões alternativas: são três cenários de aquecimento, e quanto maior ele, mais extremo o resultado.',
        'O que separa um cenário do outro é a quantidade de gás de efeito estufa emitida.',
        'Então a medida que minimiza é a que age na causa: <b>controlar as emissões</b>.',
        'Elimine: A e E queimam combustível e agravam; C trata de fenômeno natural sem relação; B é consequência da mudança climática, e não causa.'
      ],
      atalho: 'Duas alternativas agravam, uma não tem relação e uma troca consequência por causa. Esse é o desenho típico do assunto.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Alternativas logísticas estão servindo de instrumentos que ativam os mercados especuladores de terras nas diferentes regiões da Amazônia e constituem em indicadores utilizados por diferentes atores para defender ou denunciar o avanço da cultura da soja na região e, com ela, a retomada do desmatamento. É evidente que o crescimento do desmatamento tem a ver também com a expansão da soja, porém atribuir a ela o fator principal parece não totalmente correto. Parto da compreensão central de que a lógica que gera o desmatamento está articulada pelo tripé grileiros, madeireiros e pecuaristas.</p><p class="q-fonte">OLIVEIRA, A. U. A Amazônia e a nova geografia da produção da soja. Terra Livre, n. 26, jan.-jun. 2006 (adaptado).</p><p>Na visão do autor, o problema central da situação descrita é desencadeado pela</p>',
        alternativas: { A: 'apropriação de áreas devolutas.', B: 'sonegação de impostos federais.', C: 'incorporação de exportação ilegal.', D: 'desoneração de setores produtivos.', E: 'flexibilização de legislação ambiental.' },
        correta: 'A'
      },
      passos: [
        'O comando pede a <b>visão do autor</b>, e não o que você sabe sobre desmatamento.',
        'Ache a frase em que ele se posiciona: "parto da compreensão central de que..." e vem o tripé.',
        'O primeiro elemento do tripé é o <b>grileiro</b>, que se apropria de terra pública sem título, a <b>terra devoluta</b>.',
        'A E é a mais tentadora: flexibilizar a lei acelera o desmatamento, mas o autor não fala disso.'
      ],
      atalho: 'Grilagem se faz sobre terra devoluta. Guarde o par: ele volta em questão de estrutura fundiária.'
    }
  ],

  pegadinhas: [
    ['Tratar o efeito estufa como o problema', '"Combater o efeito estufa" soa certo e está errado: sem ele o planeta seria inabitável. Procure a palavra que indica excesso.'],
    ['Confundir consequência com causa', 'Migração forçada, insegurança alimentar e conflito por água são consequências da mudança climática. Aparecem como causa porque todos pertencem ao tema.'],
    ['Culpar quem mora no território', 'Indígenas, ribeirinhos, quilombolas e extrativistas aparecem na prova como quem sofre o impacto, e não como quem o causa.'],
    ['Aceitar a solução que só troca a tecnologia', 'Trocar um equipamento por outro sem mexer em consumo, regulação ou desigualdade costuma ser distrator. A certa envolve as três dimensões do desenvolvimento sustentável.']
  ],
  checagem: [
    'Quem ganha e quem perde com a situação?',
    'A alternativa fala do fenômeno natural ou da intensificação dele?',
    'Isso causa o aquecimento ou resulta dele?',
    'Se há um autor, estou respondendo pela tese dele?'
  ],

  praticar: [
    {
      ano: 'ENEM 2021',
      enunciado: '<p>Preços justos e autorizações de uso da água devem garantir de forma adequada que a retirada de água, bem como o retorno de efluentes, mantenham operações eficientes e ambientalmente sustentáveis, de maneira que sejam adaptáveis às peculiaridades e necessidades da indústria e da irrigação em larga escala, bem como às atividades da agricultura em pequena escala e de subsistência.</p><p class="q-fonte">UNESCO. Relatório Mundial das Nações Unidas sobre Desenvolvimento dos Recursos Hídricos. Água para um mundo sustentável. Unesco, 2015.</p><p>Considerando o debate sobre segurança hídrica, a proposta apresentada no texto está pautada no(a)</p>',
      alternativas: { A: 'distribuição equitativa do abastecimento.', B: 'monitoramento do fornecimento urbano.', C: 'racionamento da capacidade fluvial.', D: 'revitalização gradativa de solos.', E: 'geração de produtos recicláveis.' },
      correta: 'A',
      comentario: 'O relatório pede regras que sirvam tanto à indústria e à irrigação grande quanto à agricultura pequena e de subsistência: é distribuição justa entre usos diferentes. Não fala de cidade (B) nem de racionar (C).'
    },
    {
      ano: 'ENEM 2021',
      enunciado: '<p>As atividades mineradoras têm criado conflitos com extrativistas, quilombolas, pequenos agricultores, ribeirinhos, pescadores artesanais e povos indígenas. Em geral, estes sujeitos têm encontrado grande dificuldade de reproduzir suas dinâmicas territoriais depois da instalação da atividade mineradora, nem sempre com reconhecimento do impacto ao seu território pelo Estado e pela empresa, ficando sem qualquer tipo de compensação econômica. Em outros casos, nem a compensação econômica tem sido capaz de evitar o esgarçamento das relações sociais destes grupos que sofrem com a reconstrução abrupta das suas identidades e de suas dinâmicas territoriais.</p><p class="q-fonte">PALHETA, J. M. et al. Conflitos pelo uso do território na Amazônia mineral. Mercator, n. 16, 2017.</p><p>O texto apresenta uma relação entre atividade econômica e organização social marcada pelo(a)</p>',
      alternativas: { A: 'escassez de incentivo cultural.', B: 'rompimento de vínculos locais.', C: 'carência de investimento financeiro.', D: 'estabelecimento de práticas agroecológicas.', E: 'enriquecimento das comunidades autóctones.' },
      correta: 'B',
      comentario: '"Esgarçamento das relações sociais" e reconstrução abrupta das identidades: os laços com o lugar e entre as pessoas se rompem. O texto diz que nem o dinheiro resolve, o que derruba C e E.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p class="q-fonte">Na prova, uma charge mostra um carro elétrico rodando sobre um cenário verde e limpo; o fio que o abastece atravessa a imagem até uma paisagem de chaminés e fumaça.</p><p><b>Carro elétrico, uma miragem ecológica</b></p><p>A mudança para a eletromobilidade de fato promove uma alteração no consumo de recursos naturais. Hoje, amplamente dependentes do petróleo, nossos modais de transporte poderiam se tornar cada vez mais dependentes de trinta metais raros. Gálio, tântalo, cobalto, platinoides, tungstênio, metais de terras-raras: uma mina contém apenas ínfimas quantidades desses metais dotados de fabulosas propriedades eletrônicas, ópticas e magnéticas.</p><p class="q-fonte">PITRON, G. Revolução tecnológica, transformação geopolítica. Disponível em: https://diplomatique.org.br. Acesso em: 10 dez. 2018.</p><p>No que se refere ao desenvolvimento sustentável, a charge e o texto indicam uma contradição no uso da tecnologia alternativa derivada do seguinte aspecto:</p>',
      alternativas: { A: 'Necessidade de fontes não renováveis.', B: 'Padronização dos modelos produtivos.', C: 'Demanda de mão de obra qualificada.', D: 'Precariedade da legislação industrial.', E: 'Utilização de materiais recicláveis.' },
      correta: 'A',
      comentario: 'A tecnologia "limpa" depende de metais raros, que são recursos não renováveis extraídos de minas, e de energia que pode vir de fonte suja, como mostra a charge. O dano mudou de lugar.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p><b>Texto I</b></p><p>O aumento de casos suspeitos de febre amarela em Minas pode estar relacionado à tragédia de Mariana, em 2015, segundo a bióloga da Fiocruz Márcia Chame. A hipótese tem como ponto de partida a localização das cidades mineiras que identificaram até o momento casos de pacientes com sintomas da doença. Grande parte está na região próxima do Rio Doce, afetado pelo rompimento da Barragem de Fundão, em novembro de 2015.</p><p class="q-fonte">FORMENTI, L. O Estado de São Paulo, 14 jan. 2017.</p><p><b>Texto II</b></p><p>Por outro lado, Servio Ribeiro considera remota a possibilidade de influência da tragédia de Mariana (MG) neste surto de febre amarela em Minas Gerais. "A febre amarela é uma doença de interior de floresta. O mosquito que a transmite põe ovos em cavidades de árvores e em bromélias. É um mosquito da estrutura da floresta. Ele não se relaciona muito com grandes corpos-d\'água e com rios. As cidades afetadas pela doença estão em uma região onde os rejeitos não chegaram com força para derrubar a floresta", diz o biólogo.</p><p class="q-fonte">RODRIGUES, L. Agência Brasil, 25 jan. 2017.</p><p>Sobre a tragédia de Mariana, os textos apresentam divergência quanto ao(à)</p>',
      alternativas: { A: 'poluição dos rios locais.', B: 'identificação da área afetada.', C: 'destruição da vegetação nativa.', D: 'aparecimento de enfermidade endêmica.', E: 'surgimento de comunidades desabrigadas.' },
      correta: 'D',
      comentario: 'Os dois especialistas aceitam o desastre e a área atingida. Divergem só sobre uma coisa: se a tragédia explica o surto de febre amarela.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Comparação entre dois marcos da governança climática internacional</b></p><table class="q-tab"><tr><th>Acordo</th><th>Países com metas de redução</th><th>Formato dos compromissos</th><th>Limite observado na prática</th></tr><tr><td>Protocolo de Quioto (1997)</td><td>Apenas países industrializados (Anexo I)</td><td>Metas juridicamente obrigatórias de corte de emissões</td><td>Não ratificação pelos EUA e ausência de metas para grandes emissores emergentes</td></tr><tr><td>Acordo de Paris (2015)</td><td>Todos os países signatários</td><td>Contribuições Nacionalmente Determinadas (NDCs), definidas por cada país</td><td>Ampla adesão global, mas sem sanções rígidas em caso de descumprimento</td></tr></table><p>A transição do arranjo estabelecido em Quioto para o modelo adotado em Paris expressou a tentativa diplomática de</p>',
      alternativas: { A: 'extinguir a atuação de países em desenvolvimento nas negociações climáticas.', B: 'substituir compromissos de descarbonização pela expansão de combustíveis fósseis.', C: 'ampliar a adesão internacional flexibilizando o desenho das metas nacionais.', D: 'isentar as economias industrializadas do financiamento à transição energética.', E: 'centralizar na ONU o poder de aplicar sanções militares contra grandes emissores.' },
      correta: 'C',
      comentario: 'Diante da baixa cobertura de Quioto, Paris estendeu o compromisso a todos os países (o que derruba A), mas permitiu que cada Estado definisse voluntariamente sua própria meta (NDC), ganhando adesão global em troca de menor poder de coerção. A ONU não possui sanções militares climáticas (eliminando E).'
    }
  ]
};
