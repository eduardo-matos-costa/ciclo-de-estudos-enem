/* Missão · Geografia 05 · Geografia agrária
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-05'] = {
  id: 'geo-05',
  materia: 'geo',
  titulo: 'Geografia agrária',
  gancho: 'Como um país que alimenta o mundo mantém uma das estruturas de terra mais concentradas dele.',
  minutos: 35,

  abertura: {
    incidencia: '15 de 103 questões de Geografia em sete edições (2019 a 2025)',
    porque: 'A prova raramente pergunta qual estado produz mais do quê. Ela apresenta um modo de produzir e pede a lógica por trás: a do agronegócio voltado à exportação ou a da agricultura familiar voltada ao abastecimento. O contraste entre os dois modelos aparece, de forma direta ou indireta, na maioria das questões.',
    estudar: [
      'Estrutura fundiária e função social da propriedade',
      'Agronegócio, modernização conservadora e territorialização',
      'Agricultura familiar e o abastecimento interno',
      'O custo ambiental do modelo dominante',
      'Agroecologia e sistema agroflorestal',
      'Conflitos por terra e movimentos do campo'
    ],
    formulas: [
      ['77% · 23%', 'agricultura familiar: estabelecimentos · área (Censo Agro 2017)'],
      ['18,4 ha · 309,2 ha', 'área média: familiar · não familiar'],
      ['1850', 'Lei de Terras: acesso à terra só pela compra'],
      ['1988', 'Constituição condiciona a propriedade à função social'],
      ['1º lugar', 'exportação de açúcar, café, suco de laranja, soja, frango e carne bovina (2019)']
    ],
    napratica: 'O quadro de rankings de 2025 mostra o Brasil liderando a exportação de seis produtos. O comando ignora os números e pergunta o que tornou isso possível.'
  },

  teoria: [
    {
      titulo: 'A terra, quem é dono dela e o que a lei exige em troca',
      html: '<p>A concentração de terra no Brasil tem origem colonial (as <b>sesmarias</b>, grandes extensões dadas a poucos) e foi consolidada pela <b>Lei de Terras de 1850</b>, que só permitia acesso pela compra, quando a maioria não podia comprar. As reformas agrárias de outros países não aconteceram aqui.</p>' +
        '<p>Resultado no Censo Agropecuário 2017: a agricultura familiar está em 77% dos estabelecimentos e ocupa só 23% da área. O estabelecimento não familiar médio é cerca de 17 vezes maior.</p>' +
        '<p>A <b>Constituição de 1988</b> diz que o imóvel rural cumpre sua <b>função social</b> quando atende, ao mesmo tempo: aproveitamento racional, uso adequado dos recursos naturais e preservação ambiental, respeito às leis trabalhistas e bem-estar de proprietários e trabalhadores.</p>' +
        '<div class="exemplo"><b>Função social não ataca a propriedade privada.</b> Ela permite <b>desapropriar, com indenização</b>, o imóvel que não cumpre os requisitos. Por isso a bandeira dos movimentos de reforma agrária é a desapropriação da terra improdutiva, e não o fim da propriedade. O critério é o uso, nunca o tamanho: latifúndio produtivo e dentro da lei cumpre a função social.</div>' +
        '<p><b>Terra devoluta</b> é terra pública sem destino definido, alvo da <b>grilagem</b> (apropriação com documento falso; o nome vem do truque de envelhecer papéis numa gaveta com grilos). Onde se encontra trabalho análogo à escravidão, a Constituição prevê expropriação <b>sem</b> indenização.</p>',
      guarde: 'Quem não cumpre a função social perde o direito de manter a terra ociosa. É daí que a reforma agrária tira sua base legal.'
    },
    {
      titulo: 'Dois modelos no mesmo país',
      html: '<p>O <b>agronegócio</b> produz em escala para o mercado externo e liga a lavoura a indústria de insumos, processamento, logística, crédito e comércio internacional.</p>' +
        '<p>A <b>modernização conservadora</b> (anos 1960 e 1970, Revolução Verde) trouxe máquinas, fertilizantes, defensivos e sementes melhoradas. A produtividade disparou e a <b>estrutura de propriedade continuou concentrada</b>: modernizou a técnica, conservou o dono da terra.</p>' +
        '<p><b>Territorialização do agronegócio</b> é o modelo reorganizando um território inteiro: estrada, armazém, cidade de apoio, uso da água e relações de trabalho. No Cerrado, bens antes comuns, como água, semente e terra, viram propriedade privada.</p>' +
        '<table class="tab"><tr><th></th><th>Agronegócio</th><th>Agricultura familiar</th></tr>' +
        '<tr><td>Destino</td><td>mercado externo, commodity</td><td>abastecimento interno e autoconsumo</td></tr>' +
        '<tr><td>Escala</td><td>grande área, muita máquina</td><td>área menor, mais trabalho por hectare</td></tr>' +
        '<tr><td>Diversidade</td><td>tende à monocultura</td><td>tende à policultura</td></tr>' +
        '<tr><td>Censo 2017</td><td>23% dos estabelecimentos, 77% da área</td><td>77% dos estabelecimentos, 23% da área</td></tr></table>' +
        '<p>A tabela mostra tendências, e não regras: existe agricultura familiar com tecnologia e integrada à indústria. A agricultura familiar não é sinônimo de atraso. O <b>PAA</b> e o <b>PNAE</b> compram dela para abastecer escolas e equipamentos públicos.</p>',
      guarde: 'A diferença entre os modelos está no destino da produção e na relação com o trabalho, e não no tamanho isolado da propriedade.'
    },
    {
      titulo: 'O custo ambiental e as alternativas',
      html: '<p>A monocultura em larga escala cobra caro: perda de biodiversidade, solo empobrecido e compactado pelo maquinário, agrotóxico atingindo rios e polinizadores, e irrigação disputando água com o abastecimento humano.</p>' +
        '<p>O caso das <b>abelhas</b> mostra que isso não é só questão ambiental: grande parte das lavouras depende de polinização, então matar o polinizador derruba a própria produção que o inseticida queria proteger. O <b>controle biológico</b> (usar predadores e parasitas naturais da praga) protege a lavoura sem matar a abelha.</p>' +
        '<p>A <b>salinização</b> é a degradação típica da irrigação no semiárido: sem drenagem, o sal fica na camada de cima a cada safra. A correção é técnica, pela drenagem.</p>' +
        '<p>A <b>agroecologia</b> trata a área cultivada como ecossistema: policultura, controle biológico, manejo que preserva o solo. O <b>sistema agroflorestal</b> planta espécies agrícolas junto com espécies florestais. A <b>cabruca</b>, no sul da Bahia, cultiva cacau à sombra da Mata Atlântica nativa e conserva muito mais biodiversidade que outras plantações tropicais.</p>' +
        '<div class="exemplo"><b>Alternativa produtiva também vende.</b> A cabruca produz cacau para o mercado. Alternativa que reduz essas práticas a subsistência ou atraso técnico está errada.</div>',
      guarde: 'O modelo dominante entrega produtividade e cobra em solo, água e biodiversidade. As alternativas existem e produzem para o mercado.'
    }
  ],

  dica: {
    itens: [
      ['Para onde vai a produção?', 'Porto, commodity e mercado externo: agronegócio. Feira, merenda escolar e mesa da família: agricultura familiar.'],
      ['Função social é condição, não ataque', 'A certa fala em desapropriar terra improdutiva. Estatizar, proibir exportação ou acabar com a propriedade privada é distrator.'],
      ['Modernização conservadora: guarde as duas palavras', 'Explica alta produtividade convivendo com terra concentrada e conflito no campo.'],
      ['Calendário agrícola segue a chuva', 'Em ciclo produtivo do Nordeste, plantio e colheita caem nos meses úmidos. A resposta é adequação ao tempo da natureza.']
    ],
    mnemonico: 'Para onde vai a produção?',
    mnemonicoNota: 'A resposta separa os dois modelos antes de qualquer outra análise.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>A propriedade compreende, em seu conteúdo e alcance, além do tradicional direito de uso, gozo e disposição por parte de seu titular, a obrigatoriedade do atendimento de sua função social, cuja definição é inseparável do requisito obrigatório do uso racional da propriedade e dos recursos ambientais que lhe são integrantes. O proprietário, como membro integrante da comunidade, se sujeita a obrigações crescentes que, ultrapassando os limites do direito de vizinhança, no âmbito do direito privado, abrangem o campo dos direitos da coletividade, visando o bem-estar geral, no âmbito do direito público.</p><p class="q-fonte">JELINEK, R. Disponível em: www.mp.rs.gov.br. Acesso em: 20 fev. 2013.</p><p>Os movimentos em prol da reforma agrária, que atuam com base no conceito de direito à propriedade apresentado no texto, propõem-se a</p>',
        alternativas: { A: 'reverter o processo de privatização fundiária.', B: 'ressaltar a inviabilidade da produção latifundiária.', C: 'defender a desapropriação dos espaços improdutivos.', D: 'impedir a produção exportadora nas terras agricultáveis.', E: 'coibir o funcionamento de empresas agroindustriais no campo.' },
        correta: 'C'
      },
      passos: [
        'O texto não nega a propriedade: acrescenta a ela uma obrigação, a função social.',
        'Se a propriedade só se justifica cumprindo a função, quem não cumpre perde o amparo. Terra improdutiva é o caso mais claro.',
        'A pauta que sai daí é a <b>desapropriação da terra improdutiva</b>.',
        'A vai longe demais (acabar com a propriedade privada); D e E atacam quem produz; a B é a sedutora, mas o texto não discute se o latifúndio é viável.'
      ],
      atalho: 'O critério é o uso da terra, nunca o tamanho. Grande propriedade produtiva cumpre a função social.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>No Cerrado, o conhecimento local está sendo cada vez mais subordinado à lógica do agronegócio. De um lado, o capital impõe os conhecimentos biotecnológicos, como mecanismo de universalização de práticas agrícolas e de novas tecnologias, e de outro, o modelo capitalista subordina homens e mulheres à lógica do mercado. Assim, as águas, as sementes, os minerais, as terras (bens comuns) tornam-se propriedade privada. Além do mais, há outros fatores negativos, como a mecanização pesada, a "pragatização" dos seres humanos e não humanos, a violência simbólica, a superexploração, as chuvas de veneno e a violência contra a pessoa.</p><p class="q-fonte">CALAÇA, M.; SILVA, E. B.; JESUS, J. N. Territorialização do agronegócio e subordinação do campesinato no Cerrado. Élisée, n. 1, 2021 (adaptado).</p><p>Os elementos descritos no texto, a respeito da territorialização da produção, demonstram que há um</p>',
        alternativas: { A: 'cerco aos camponeses, inviabilizando a manutenção das condições para a vida.', B: 'descaso aos latifundiários, impactando a plantação de alimentos para a exportação.', C: 'desprezo ao assalariado, afetando o engajamento dos sindicatos para o trabalhador.', D: 'desrespeito aos governantes, comprometendo a criação de empregos para o lavrador.', E: 'assédio ao empresariado, dificultando o investimento de maquinários para a produção.' },
        correta: 'A'
      },
      passos: [
        'Quem sofre a ação? O título da fonte entrega: a <b>subordinação do campesinato</b>.',
        'O que ele perde: água, semente e terra viram propriedade privada, e vêm junto veneno e violência.',
        'Perder o que sustenta a vida, sob pressão e violência, é ser cercado até não dar mais para ficar: alternativa A.',
        'As outras trocam quem sofre: latifundiários e empresários são os beneficiados do processo.'
      ],
      atalho: 'Com texto cheio de efeitos negativos, não case um por um: ache quem sofre e o que ele perde.'
    }
  ],

  pegadinhas: [
    ['Confundir função social com fim da propriedade privada', 'A Constituição condiciona o direito, sem negá-lo. A certa fala em desapropriar o que não cumpre a função.'],
    ['Achar que agricultura familiar é atraso', 'Ela abastece boa parte do consumo interno, e a cabruca produz para o mercado. A diferença está no destino e no trabalho.'],
    ['Ler modernização como transformação social', 'A modernização brasileira foi conservadora justamente por não mexer na distribuição da terra.'],
    ['Culpar só a lavoura pelo desmatamento', 'A cadeia começa na grilagem e passa por madeira e gado antes de a lavoura chegar.']
  ],
  checagem: [
    'Para onde vai a produção descrita?',
    'A alternativa usa o critério do uso ou do tamanho da terra?',
    'Quem sofre a ação no texto, e o que perde?',
    'A alternativa reduz prática sustentável a subsistência?'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>No sul da Bahia, desde o século XVIII, tem-se registros de um tipo de sistema agroflorestal. Até hoje, esse sistema é característica marcante da paisagem da região, conhecido como cabruca, que consiste no cultivo do cacau à sombra do dossel da floresta nativa. Esse sistema de cultivo do cacau (graças à tolerância da espécie à sombra) é considerado amigável para a vida silvestre, pois apresenta superioridade em termos de conservação da biodiversidade quando comparado com outras plantações tropicais (monoculturas de dendê, seringa ou café), agricultura ou pastagens.</p><p class="q-fonte">SOLLBERG, I.; SCHIAVETTI, A.; MORAES, M. E. B. Revista Árvore, n. 2, 2014 (adaptado).</p><p>A prática produtiva apresentada é um exemplo de</p>',
      alternativas: { A: 'difusão comercial de lavouras temporárias.', B: 'utilização sustentável dos recursos naturais.', C: 'ampliação tecnológica da pecuária intensiva.', D: 'padronização alimentar dos povos tradicionais.', E: 'modernização logística de plantios convencionais.' },
      correta: 'B',
      comentario: 'Produz cacau e mantém a floresta de pé, com mais biodiversidade que outras plantações: é uso sustentável. Cacau é cultura permanente, o que derruba A.'
    },
    {
      ano: 'ENEM 2025',
      enunciado: '<p><b>Produção e exportações brasileiras no ranking mundial em 2019</b></p><table class="q-tab"><tr><th>Produto</th><th>Produz (posição)</th><th>Exporta (posição)</th><th>Fatia na produção mundial</th></tr><tr><td>Açúcar</td><td>29,5 Mi t (2º)</td><td>19,6 Mi t (1º)</td><td>36%</td></tr><tr><td>Café</td><td>3,8 Mi t (1º)</td><td>1,9 Mi t (1º)</td><td>27%</td></tr><tr><td>Suco de laranja</td><td>1,3 Mi t (1º)</td><td>1,2 Mi t (1º)</td><td>76%</td></tr><tr><td>Soja</td><td>117 Mi t (2º)</td><td>75,4 Mi t (1º)</td><td>51%</td></tr><tr><td>Carne de frango</td><td>13,3 Mi t (2º)</td><td>3,6 Mi t (1º)</td><td>38%</td></tr><tr><td>Carne bovina</td><td>9,9 Mi t (2º)</td><td>2,0 Mi t (1º)</td><td>22%</td></tr><tr><td>Milho</td><td>101 Mi t (3º)</td><td>39,0 Mi t (3º)</td><td>20%</td></tr><tr><td>Carne suína</td><td>3,7 Mi t (4º)</td><td>0,7 Mi t (4º)</td><td>10%</td></tr></table><p class="q-fonte">Fonte: USDA, 2020. Elaboração CNA. Disponível em: www.cnabrasil.org.br. Acesso em: 15 out. 2021.</p><p>Qual condição favoreceu o cenário produtivo exposto na figura?</p>',
      alternativas: { A: 'Redução do poder de compra da população brasileira.', B: 'Ampliação da entrada do capital agroindustrial no campo.', C: 'Diminuição do uso de trabalho especializado na agropecuária.', D: 'Valorização da moeda nacional em relação ao dólar americano.', E: 'Inclusão de pequenas propriedades em cultivos de subsistência.' },
      correta: 'B',
      comentario: 'Liderar a exportação de seis produtos exige escala, tecnologia e logística, financiadas pela chegada de capital industrial e financeiro ao campo. Real valorizado (D) atrapalharia a exportação.'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>O Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (Ibama) está investigando o extermínio de abelhas por intoxicação por agrotóxicos em colmeias de São Paulo e Minas Gerais. Os estudos com inseticidas do tipo neonicotinoides devem estar concluídos no primeiro semestre de 2015. Trata-se de um problema de escala mundial, presente, inclusive, em países do chamado primeiro mundo, e que traz, como consequência, grave ameaça aos seres vivos do planeta, inclusive ao homem.</p><p class="q-fonte">IBAMA. Disponível em: www.mma.gov.br. Acesso em: 10 mar. 2014.</p><p>Qual solução para o problema apresentado garante a produtividade da agricultura moderna?</p>',
      alternativas: { A: 'Preservação da área de mata ciliar.', B: 'Adoção da prática de adubação química.', C: 'Utilização da técnica de controle biológico.', D: 'Ampliação do modelo de monocultura tropical.', E: 'Intensificação da drenagem do solo de várzea.' },
      correta: 'C',
      comentario: 'O controle biológico combate a praga com inimigos naturais, sem o inseticida que mata as abelhas, e mantém a produtividade. Mata ciliar (A) é boa prática, mas não resolve a intoxicação.'
    },
    {
      ano: 'ENEM 2020',
      enunciado: '<p class="q-fonte">Na prova, um calendário circular do agreste nordestino (1963), com doze meses e três anéis (feijão, milho e algodão), mostra em cada mês a fase da produção: pastoreio, plantio e limpa, crescimento e colheita. O plantio, o crescimento e as colheitas se concentram nos meses de chuva; o pastoreio ocupa os meses secos, quando a terra fica livre.</p><p class="q-fonte">Adaptado de ANDRADE, M. C. A terra e o homem no Nordeste. São Paulo: Brasiliense, 1963.</p><p>A dinâmica produtiva apresentada na imagem tem como estratégia central a</p>',
      alternativas: { A: 'separação pelo tipo de solo.', B: 'exportação da colheita sazonal.', C: 'priorização da tecnologia moderna.', D: 'adequação pelo tempo da natureza.', E: 'intensificação da atividade pecuária.' },
      correta: 'D',
      comentario: 'O ciclo inteiro acompanha a chuva: plantar e colher nos meses úmidos, pastorear nos secos. A produção se adapta ao tempo da natureza. Não há tecnologia (C) nem exportação (B) em jogo.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Estrutura dos estabelecimentos agropecuários no Brasil (Censo Agropecuário IBGE, 2017)</b></p><table class="q-tab"><tr><th>Segmento</th><th>Fatia dos estabelecimentos</th><th>Fatia da área total</th><th>Fatia do pessoal ocupado no campo</th></tr><tr><td>Agricultura familiar</td><td>77%</td><td>23%</td><td>67%</td></tr><tr><td>Agricultura não familiar</td><td>23%</td><td>77%</td><td>33%</td></tr></table><p>O cruzamento dos indicadores do Censo Agropecuário de 2017 evidencia que o espaço agrário brasileiro caracteriza-se pela</p>',
      alternativas: { A: 'concentração fundiária associada à elevada capacidade de absorção de trabalho pela agricultura familiar.', B: 'predominância de pequenas propriedades na ocupação da maior parte da extensão territorial rural.', C: 'equiparação entre o tamanho médio dos imóveis familiares e dos empreendimentos patronais.', D: 'incapacidade da agricultura familiar de gerar ocupação produtiva em comparação ao setor patronal.', E: 'superação histórica do latifúndio em decorrência da mecanização promovida pela Revolução Verde.' },
      correta: 'A',
      comentario: 'Os dados revelam duas faces simultâneas: 23% dos estabelecimentos (não familiares) concentram 77% da área agrícola, expressando forte concentração fundiária; já os 77% de estabelecimentos familiares, mesmo em apenas 23% da área, respondem por 67% das pessoas ocupadas no campo. B e D invertem diretamente as colunas da tabela.'
    }
  ]
};
