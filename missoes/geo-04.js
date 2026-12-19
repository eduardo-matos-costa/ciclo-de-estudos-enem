/* Missão · Geografia 04 · Geopolítica
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-04'] = {
  id: 'geo-04',
  materia: 'geo',
  titulo: 'Geopolítica',
  gancho: 'Território, comércio e poder são a mesma conversa. Como achar o interesse por trás do discurso.',
  minutos: 35,

  abertura: {
    incidencia: '17 de 103 questões de Geografia, presente em todas as sete edições de 2019 a 2025',
    porque: 'A prova não cobra sigla nem data de tratado. Ela traz um conflito, um acordo ou uma declaração e pede o interesse por trás. Os enunciados chegam por discurso presidencial, notícia, dado de balança comercial ou reportagem sobre lixo eletrônico. O que se repete é a estrutura: dois lados com interesses opostos.',
    estudar: [
      'Ordem mundial: da Guerra Fria à multipolaridade',
      'Divisão internacional do trabalho, e por que ela persiste',
      'Blocos econômicos e seus graus de integração',
      'Conflitos territoriais e os argumentos que os justificam',
      'ONU e Conselho de Segurança',
      'Geopolítica do clima'
    ],
    formulas: [
      ['5 com veto', 'EUA, Rússia, China, França e Reino Unido (desde 1945)'],
      ['BRICS', '11 membros após a Indonésia (jan. 2025)'],
      ['Mercosul', 'união aduaneira: 4 membros plenos, Venezuela suspensa'],
      ['Brasil → China', '75% a 80% produtos básicos (Ipea, 2015)'],
      ['China → Brasil', 'cerca de 95% industrializados']
    ],
    napratica: 'O discurso de Putin sobre a Crimeia (2022) não tem nenhuma palavra técnica. A questão cobra reconhecer um argumento de identidade usado para justificar anexação.'
  },

  teoria: [
    {
      titulo: 'A ordem mundial e a divisão internacional do trabalho',
      html: '<p>A <b>Guerra Fria</b> (1947–1991) dividiu o mundo entre EUA e URSS: ordem <b>bipolar</b>. Com o fim da URSS veio um breve período de hegemonia americana, chamado de <b>unipolar</b>. Hoje a leitura mais aceita é <b>multipolar</b>: China, União Europeia, Rússia e Índia disputam influência, e ninguém controla tudo. Outra leitura: militarmente unipolar e economicamente multipolar.</p>' +
        '<p>A <b>divisão internacional do trabalho</b> explica quem fica com a riqueza:</p>' +
        '<ul><li><b>Clássica:</b> países centrais fabricam, periféricos fornecem matéria-prima. Herança do colonialismo.</li><li><b>Nova:</b> a fábrica vai para a periferia atrás de mão de obra barata, e os centrais guardam pesquisa, tecnologia, marca e finanças. Muda o que se produz onde, sem mudar quem fica com a maior parte do valor.</li></ul>' +
        '<p>O mesmo padrão chega ao lixo: países ricos mandam resíduo eletrônico para países africanos, que recebem o passivo ambiental junto com o trabalho perigoso de desmontá-lo.</p>' +
        '<table class="tab"><tr><th>Grau do bloco</th><th>O que faz</th><th>Exemplo</th></tr>' +
        '<tr><td>Zona de livre-comércio</td><td>tira tarifas entre os membros</td><td>USMCA (ex-Nafta)</td></tr>' +
        '<tr><td>União aduaneira</td><td>+ Tarifa Externa Comum contra quem é de fora</td><td>Mercosul</td></tr>' +
        '<tr><td>Mercado comum</td><td>+ livre circulação de pessoas, capital e serviços</td><td>União Europeia</td></tr>' +
        '<tr><td>União monetária</td><td>+ moeda comum</td><td>Zona do Euro</td></tr></table>',
      guarde: 'Quando dois países trocam coisas de naturezas diferentes, pergunte quem fica com a etapa mais lucrativa.'
    },
    {
      titulo: 'Conflitos territoriais e organismos internacionais',
      html: '<p>Nenhum conflito vem com a justificativa "queremos o território". Os argumentos que aparecem:</p>' +
        '<ul><li><b>Étnico-identitário:</b> o território seria de quem divide língua, religião ou origem. Putin sobre a Crimeia: "sempre foi uma porção inseparável da Rússia na mente e no coração do povo".</li><li><b>Histórico:</b> a posse no passado legitimaria a reivindicação hoje.</li><li><b>Estratégico:</b> posição, saída para o mar, recurso. Raramente aparece no discurso.</li><li><b>Segurança:</b> a intervenção protegeria o país de uma ameaça.</li></ul>' +
        '<div class="exemplo"><b>Discurso e mapa.</b> A Crimeia abriga a base naval de Sebastopol, a saída russa para o Mar Negro. O discurso fala de identidade; o mapa explica o interesse. Se a questão pede o <b>argumento</b>, responda pelo discurso. Se pede o <b>interesse</b>, responda pelo mapa.</div>' +
        '<p>As <b>Coreias</b> foram divididas no paralelo 38 depois da Segunda Guerra (norte soviético, sul americano), e a Guerra da Coreia consolidou a separação nos anos 1950. A disputa de alto-falantes e mastros de hoje prolonga essa divisão ideológica entre dois Estados de um mesmo povo.</p>' +
        '<p>Na <b>ONU</b> (1945), a Assembleia Geral dá um voto a cada país, mas o Conselho de Segurança tem cinco membros permanentes com veto, o retrato de quem venceu a Segunda Guerra. Brasil, Alemanha, Índia e Japão (o <b>G4</b>) defendem ampliar os assentos. O <b>BRICS</b> nasceu como sigla de mercado em 2001 e virou foro político a partir de 2009.</p>',
      guarde: 'Separe o argumento declarado do interesse geográfico. O discurso fala de identidade; o mapa explica o resto.'
    },
    {
      titulo: 'Comércio, dependência e a geopolítica do clima',
      html: '<p>Acordo comercial nunca beneficia um país inteiro por igual: redistribui vantagem entre setores. No acordo <b>Mercosul–União Europeia</b>, o produtor rural europeu é contra (cumpre regras caras e teme a carne sul-americana) e quer manter as <b>barreiras fitossanitárias</b>; o industrial europeu é a favor (ganha mercado para carros e máquinas) e quer <b>livre circulação de mercadorias</b>.</p>' +
        '<p><b>Barreira tarifária</b> é o imposto de importação. <b>Barreira não tarifária</b> é a exigência técnica, sanitária ou ambiental, e costuma funcionar melhor porque parece cuidado, e não protecionismo.</p>' +
        '<p>Na relação <b>Brasil–China</b>, o comércio cresceu para os dois lados, mas o Brasil exporta soja, minério e petróleo e importa industrializados. Exportar <b>mais</b> do mesmo aprofunda a dependência. O que muda a estrutura é <b>pesquisa, tecnologia e maior valor agregado</b>.</p>' +
        '<p>O clima virou disputa de poder, com três tensões: países ricos (que emitiram no passado) contra países em desenvolvimento (que não querem congelar a desigualdade); quem produz contra quem consome; e Estados contra atores não estatais. Na COP-26, o Brasil subiu a meta de 43% para 50% de redução até 2030 sob pressão da conferência da ONU e de um movimento de empresários.</p>',
      guarde: 'Em acordo comercial, pergunte qual setor ganha e qual perde dentro de cada país.'
    }
  ],

  dica: {
    itens: [
      ['Todo discurso tem um mapa atrás', '"Argumento", "justificativa" e "apelo" pedem o que foi dito. "Interesse", "estratégia" e "objetivo" pedem o que está no mapa.'],
      ['Exportar mais não é subir de posição', 'Desconfie de ampliar extração ou lavoura como solução para a dependência. A certa fala em ciência, tecnologia e valor agregado.'],
      ['Bloco se reconhece pelo grau', 'Tarifa externa comum: união aduaneira (Mercosul). Circulação de pessoas: mercado comum (UE). Só tarifa zero entre membros: livre-comércio.'],
      ['"Respectivamente" exige a ordem do texto', 'Numere os grupos no enunciado antes de olhar as alternativas. O conteúdo certo na ordem trocada é erro.']
    ],
    mnemonico: 'A fala explica o argumento. A geografia explica o interesse.',
    mnemonicoNota: 'Leia o verbo do comando para saber qual dos dois a questão quer.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2022',
        enunciado: '<p>Colegas, na mente e no coração do povo, a Crimeia sempre foi uma porção inseparável da Rússia. Essa firme convicção se baseia na verdade e na justiça e foi passada de geração em geração, ao longo do tempo, sob quaisquer circunstâncias, apesar de todas as drásticas mudanças que nosso país atravessou durante todo o século XX.</p><p class="q-fonte">Disponível em: http://g1.globo.com. Acesso em: 28 jul. 2014.</p><p>Considerando a dinâmica geopolítica subjacente ao texto, a justificativa utilizada por Vladimir Putin, em 2014, para anexação dessa península apela para o argumento de que</p>',
        alternativas: { A: 'as populações com idioma comum devem estar submetidas à mesma autoridade estatal.', B: 'o imperialismo soviético havia se acomodado às pretensões das potências vizinhas.', C: 'os organismos transnacionais são incapazes de solucionar disputas territoriais.', D: 'a integração regional supõe a livre circulação de pessoas e mercadorias.', E: 'a expulsão das forças navais ocidentais garantiria a soberania nacional.' },
        correta: 'A'
      },
      passos: [
        'O comando pede a <b>justificativa</b> de Putin, ou seja, o argumento do discurso.',
        'O discurso fala de pertencimento "na mente e no coração do povo", passado de geração em geração: é vínculo de identidade.',
        'Identidade compartilhada justificando a mesma autoridade estatal é a alternativa A.',
        'A E é a armadilha: descreve um interesse real (a base de Sebastopol), mas o discurso não fala disso.'
      ],
      atalho: 'A alternativa com o interesse verdadeiro costuma estar lá, e costuma estar errada quando o comando pede o argumento.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Produtores rurais europeus são antigos opositores de um grande acordo com o Mercosul. Na visão deles, existe um nítido risco de concorrência desleal, pois, na Europa, é preciso seguir regras mais rígidas de produção, o que encarece o processo. Assim, eles não conseguiriam competir com os preços, por exemplo, da carne brasileira e teriam seus negócios ameaçados. Por outro lado, o setor industrial europeu se mobiliza a favor do acordo, uma vez que as reduções de tarifas no comércio internacional dariam maior acesso ao mercado sul-americano. Um exemplo é o setor automotivo europeu, que prevê maior participação e concorrência nos países do Mercosul caso o acordo siga em frente.</p><p class="q-fonte">ROUBICEK, M. Disponível em: www.nexojornal.com.br. Acesso em: 25 out. 2021.</p><p>No contexto do acordo citado, os dois grupos econômicos europeus defendem, respectivamente, a</p>',
        alternativas: { A: 'restrição dos fluxos migratórios e a maior atuação de sindicatos.', B: 'ampliação das leis trabalhistas e a plena importação de manufaturados.', C: 'proteção das florestas nacionais e a ampla transferência de tecnologias.', D: 'manutenção das barreiras fitossanitárias e a livre circulação de mercadorias.', E: 'remoção dos entraves alfandegários e a melhor remuneração de empregados.' },
        correta: 'D'
      },
      passos: [
        '"Respectivamente": primeiro o produtor rural, depois o industrial.',
        'O produtor rural quer proteção contra a carne importada: manter as exigências sanitárias, as <b>barreiras fitossanitárias</b>.',
        'O industrial quer vender mais com menos tarifa: <b>livre circulação de mercadorias</b>.',
        'A E inverte o par. A, B e C falam de temas que o texto não traz.'
      ],
      atalho: 'Barreira fitossanitária é proteção comercial que se apresenta como cuidado com a saúde.'
    }
  ],

  pegadinhas: [
    ['Responder o interesse quando o comando pede o argumento', 'Leia o verbo. Argumento é o que foi dito; interesse é o que o mapa mostra.'],
    ['Inverter o par do "respectivamente"', 'Conteúdo correto na ordem errada é alternativa errada. É o erro de desatenção mais comum em questão de acordo comercial.'],
    ['Achar que industrializar resolve a dependência sozinho', 'Se projeto, tecnologia e marca continuam lá fora, a posição do país na cadeia não muda.'],
    ['Tratar todos os blocos como iguais', 'Mercosul não tem livre circulação de pessoas; União Europeia não é só livre-comércio.']
  ],
  checagem: [
    'O comando pede argumento (discurso) ou interesse (mapa)?',
    'Numerei os grupos na ordem em que aparecem no texto?',
    'Quem fica com a etapa mais lucrativa da troca?',
    'Que grau de integração o vocabulário do enunciado indica?'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>Enormes alto-falantes sul-coreanos instalados na fronteira com o Norte costumavam transmitir desde canções em estilo K-pop (como é chamado o pop sul-coreano) até boletins climáticos e noticiário crítico ao vizinho comunista. O Norte costuma praticar atividade semelhante, transmitindo por seus alto-falantes discursos críticos a Seul e aliados. Durante os anos 1980, o governo sul-coreano construiu um mastro de 97 metros de altura para hastear sua bandeira no povoado de Daesong-dong, na fronteira com o Norte. O Norte respondeu com a construção de um mastro ainda mais alto (160 m) na cidade fronteiriça de Gijung-dong. "Essas demonstrações são uma válvula de escape competitiva e importante entre os dois lados, fora de um possível conflito militar", diz o analista Ankit Panda.</p><p class="q-fonte">TAN, Y. Disponível em: www.bbc.com. Acesso em: 7 nov. 2021 (adaptado).</p><p>Os atos de competição citados têm suas origens históricas vinculadas a um contexto de</p>',
      alternativas: { A: 'domínio cultural-identitário de atores sociais.', B: 'disputas étnico-raciais de povos tradicionais.', C: 'divergências político-ideológicas de agentes estatais.', D: 'imposição econômico-financeira de empresas privadas.', E: 'protestos ecológico-sustentáveis de entidades ambientais.' },
      correta: 'C',
      comentario: 'A divisão das Coreias vem da Guerra Fria: dois governos, um comunista e outro capitalista. Quem constrói os mastros são os Estados. Não há disputa étnica (B): é o mesmo povo dividido por política.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>A 26ª Conferência do Clima das Nações Unidas foi realizada com a perspectiva de que os países tornassem ainda mais ambiciosos os compromissos assumidos no enfrentamento das mudanças climáticas, de modo a evitar que a temperatura global se eleve acima de 1,5 °C, marca que já vinha sendo discutida desde o Acordo de Paris, de 2015.</p><p>A pressão do setor empresarial, que se posicionou de maneira contundente nesta COP-26, gerou impacto positivo. O Conselho Empresarial Brasileiro para o Desenvolvimento Sustentável (CEBDS) capitaneou, por meio do movimento Empresários pelo Clima, a adesão de 119 CEOs de importantes empresas e 14 instituições do setor privado, de setores tão diversos como agronegócio, alimentício, aviação, elétrico, farmacêutico, finanças, infraestrutura, logística, papel e celulose, petroquímico, saúde, tecnologia, telefonia e varejo.</p><p>O Brasil deixa a conferência com o compromisso de fazer valer sua meta e reduzir 50% dos gases de efeito estufa até 2030 em relação aos níveis de 2005 — anteriormente, a meta de redução era de 43%.</p><p class="q-fonte">GROSSI, M. Disponível em: www.nexojornal.com.br. Acesso em: 24 nov. 2021 (adaptado).</p><p>Conforme o texto, o compromisso assumido pelo Brasil foi resultado dos tensionamentos promovidos por</p>',
      alternativas: { A: 'povos ribeirinhos e segmentos culturais.', B: 'blocos econômicos e instituições militares.', C: 'grupos científicos e universidades públicas.', D: 'organismos supranacionais e sociedade civil.', E: 'agentes governamentais e demanda turística.' },
      correta: 'D',
      comentario: 'Duas pressões no texto: a conferência da ONU (organismo supranacional) e o movimento de empresários (sociedade civil organizada). Os outros grupos não aparecem.'
    },
    {
      ano: 'ENEM 2021',
      enunciado: '<p><b>Texto I</b></p><p>Em 2016, foram gerados 44,7 milhões de toneladas de resíduos eletrônicos, um aumento de 8% na comparação com 2014. Especialistas preveram um crescimento de mais 17%, para 52,2 milhões de toneladas, até 2021.</p><p class="q-fonte">Disponível em: https://nacoesunidas.org. Acesso em: 12 out. 2019 (adaptado).</p><p><b>Texto II</b></p><p>Há ainda quem exporte deliberadamente lixo eletrônico para o Gana. É mais caro reciclar devidamente os resíduos no mundo industrializado, onde até existem os recursos e a tecnologia. Um negócio muito mais lucrativo é vender o lixo eletrônico a negociantes locais, que o importam alegando tratar-se de material usado. Os negociantes depois vendem o lixo aos jovens no mercado, ou noutro lado, que o desmantelam e extraem os fios de cobre. Estes são derretidos em lareiras ao ar livre, poluindo o ar e, muitas vezes, intoxicando diretamente os próprios jovens.</p><p class="q-fonte">KALEDZI, I.; SOUZA, G. Disponível em: www.dw.com. Acesso em: 12 out. 2019 (adaptado).</p><p>No contexto das discussões ambientais, as práticas descritas nos textos refletem um padrão de relações derivado do(a):</p>',
      alternativas: { A: 'Exercício pleno da cidadania.', B: 'Divisão internacional do trabalho.', C: 'Gestão empresarial do toyotismo.', D: 'Concepção sustentável da economia.', E: 'Protecionismo alfandegário dos Estados.' },
      correta: 'B',
      comentario: 'O país rico consome e manda o rejeito; o país pobre recebe o lixo e o trabalho perigoso. É a mesma hierarquia da produção aplicada ao descarte.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p>Embora inegáveis os benefícios que ambas as economias têm auferido do intercâmbio comercial, o Brasil tem reiterado seu objetivo de desenvolver com a China uma relação comercial menos assimétrica. Os números revelam com clareza a assimetria. As exportações brasileiras de produtos básicos, especialmente soja, minério de ferro e petróleo, compõem, dependendo do ano, algo entre 75% e 80% da pauta, ao passo que as importações brasileiras consistem, aproximadamente, em 95% de produtos industrializados chineses, que vão desde os mais variados bens de consumo até máquinas e equipamentos de alto valor.</p><p class="q-fonte">LEÃO, V. C. Prefácio. In: CINTRA, M. A. M. et al. (Org.). China em transformação. Rio de Janeiro: Ipea, 2015.</p><p>Uma ação estatal de longo prazo capaz de reduzir a assimetria na balança comercial brasileira, conforme exposto no texto, é o(a)</p>',
      alternativas: { A: 'expansão do setor extrativista.', B: 'incremento da atividade agrícola.', C: 'diversificação da matriz energética.', D: 'fortalecimento da pesquisa científica.', E: 'monitoramento do fluxo alfandegário.' },
      correta: 'D',
      comentario: 'A assimetria está no tipo de produto: básico contra industrializado de alto valor. Mais extração (A) ou mais lavoura (B) aprofundam o problema. Pesquisa científica é o que permite produzir e exportar valor agregado.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Criado em 1945, o Conselho de Segurança das Nações Unidas é o único órgão da ONU com poder de aprovar resoluções vinculantes sobre paz e segurança internacionais. Sua estrutura mantém cinco membros permanentes com direito de veto — Estados Unidos, Rússia, China, França e Reino Unido —, deixando sem representação permanente regiões inteiras como a América Latina e a África. Desde a década de 2000, países reunidos no chamado G4 (Brasil, Alemanha, Índia e Japão) articulam propostas de ampliação desse núcleo decisório.</p><p>A principal crítica dirigida à estrutura atual do Conselho de Segurança da ONU, expressa por articulações como a do G4, refere-se à</p>',
      alternativas: { A: 'manutenção de uma hierarquia decisória herdada do pós-Segunda Guerra em um mundo multipolar.', B: 'ausência de mecanismos jurídicos que reconheçam o voto igualitário na Assembleia Geral.', C: 'subordinação das decisões militares da ONU às normas comerciais da União Europeia.', D: 'exclusão das potências nucleares europeias da condição de membros permanentes.', E: 'substituição do sistema multilateral por uma única moeda administrada pelo BRICS.' },
      correta: 'A',
      comentario: 'O núcleo permanente com poder de veto reflete os vencedores da Segunda Guerra Mundial (1945) e não acompanha o peso demográfico, econômico e geopolítico atual em uma ordem multipolar. A alternativa B erra porque na Assembleia Geral cada país já tem direito a um voto igual; D erra porque França e Reino Unido ocupam assentos permanentes.'
    }
  ]
};
