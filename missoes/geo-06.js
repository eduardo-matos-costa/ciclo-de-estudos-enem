/* Missão · Geografia 06 · Geografia da população
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['geo-06'] = {
  id: 'geo-06',
  materia: 'geo',
  titulo: 'Geografia da população',
  gancho: 'Por que a população brasileira parou de crescer rápido, e o que isso muda para a sua geração.',
  minutos: 35,

  abertura: {
    incidencia: '11 de 103 questões de Geografia em sete edições: o menor assunto da matéria e o mais variado',
    porque: 'Vai do gráfico de fecundidade ao saber tradicional sobre o território, porque trata de quantos somos e de como cada grupo vive o espaço. A prova cobra leitura de dado demográfico e leitura de território cultural com a mesma frequência.',
    estudar: [
      'Transição demográfica e suas fases',
      'Bônus demográfico e o prazo que ele tem',
      'Pirâmide etária e envelhecimento',
      'Migrações internas e frentes pioneiras',
      'Populações tradicionais e o território',
      'Fome como questão de distribuição'
    ],
    formulas: [
      ['6,3 → 1,5', 'filhos por mulher no Brasil, de 1960 a 2020 (IBGE)'],
      ['1,57', 'fecundidade em 2023, abaixo da reposição (2,1)'],
      ['8,7% → 15,6%', 'pessoas com 60 anos ou mais, de 2000 a 2023'],
      ['76,4 anos', 'esperança de vida ao nascer em 2023'],
      ['2041', 'ano em que a população deve parar de crescer (projeção IBGE)']
    ],
    napratica: 'O gráfico de fecundidade de 2023 mostra a queda de 6,3 para 1,5 filho por mulher. O comando pergunta o que mudou na sociedade para produzir isso.'
  },

  teoria: [
    {
      titulo: 'A transição demográfica, e onde o Brasil está nela',
      html: '<table class="tab"><tr><th>Fase</th><th>Natalidade</th><th>Mortalidade</th><th>Crescimento</th></tr>' +
        '<tr><td>1</td><td>alta</td><td>alta</td><td>baixo</td></tr>' +
        '<tr><td>2</td><td>alta</td><td>em queda</td><td><b>acelerado</b></td></tr>' +
        '<tr><td>3</td><td>em queda</td><td>baixa</td><td>desacelerando</td></tr>' +
        '<tr><td>4</td><td>baixa</td><td>baixa</td><td>perto de zero, população envelhecida</td></tr></table>' +
        '<p>A <b>fase 2</b> é a da explosão populacional, e é um descompasso temporário. A mortalidade cai rápido (vacina, saneamento e antibiótico agem em poucos anos); a natalidade demora (depende de mudança cultural, cidade e escola). No intervalo, a população dispara.</p>' +
        '<p>O Brasil fez esse caminho em pouco mais de meio século, algo que outros países levaram mais de um século para fazer. Os fatores da queda da fecundidade:</p>' +
        '<ul><li><b>Mulheres no mercado de trabalho:</b> o fator mais apontado, porque muda o projeto de vida.</li><li><b>Urbanização:</b> na cidade o filho deixa de ser mão de obra e vira custo.</li><li><b>Escolaridade feminina</b> e <b>acesso a contraceptivos</b>.</li></ul>' +
        '<div class="exemplo"><b>Envelhecimento é consequência, e não causa.</b> A população envelhece porque nascem menos crianças e as pessoas vivem mais. A pirâmide se lê pela base: base larga é população jovem; base estreitando é transição; base estreita com topo largo é população envelhecida.</div>',
      guarde: 'Natalidade e mortalidade caem em momentos diferentes. O intervalo entre as duas quedas faz a população explodir e depois envelhecer.'
    },
    {
      titulo: 'Bônus demográfico, e o relógio que corre junto',
      html: '<p><b>Bônus demográfico</b> é o período em que a população em idade de trabalhar (15 a 64 anos) é proporcionalmente maior que a dependente (crianças e idosos). A fecundidade já caiu, então nascem menos crianças; o envelhecimento ainda não avançou; e no meio está a geração numerosa da fase de alta natalidade.</p>' +
        '<p>A <b>razão de dependência</b> mede isso: dependentes divididos pela população em idade ativa. Quando ela cai, há mais gente produzindo e menos gente a sustentar.</p>' +
        '<div class="exemplo"><b>O bônus não gera crescimento sozinho.</b> Mais gente em idade de trabalhar só vira riqueza se estiver qualificada e empregada. Sem educação, formação técnica e emprego, a janela fecha com uma população que envelheceu sem enriquecer.</div>' +
        '<p>O Brasil está no fim do seu bônus. O envelhecimento pressiona a previdência (mais aposentados, menos contribuintes), a saúde (mais doenças crônicas) e o cuidado de longa duração, que hoje recai sobre as famílias, sobretudo sobre as mulheres.</p>' +
        '<p><b>Política demográfica</b> pode ser natalista (incentivar filhos) ou antinatalista (limitar), e também territorial. A China subsidia a migração da etnia Han para Xinjiang, província de maioria muçulmana, de fronteira com oito países e com grandes reservas de carvão e gás: mudar a composição étnica da região é uma forma de garantir controle sobre o território.</p>',
      guarde: 'O bônus é uma janela com prazo. Vira crescimento quando encontra educação e emprego.'
    },
    {
      titulo: 'Quem se move, e como cada grupo habita o território',
      html: '<p>O grande fluxo do século XX foi o <b>êxodo rural</b>, junto com a migração de nordestinos para o Sudeste industrial e, depois, para as áreas agrícolas do Centro-Oeste e do Norte.</p>' +
        '<ul><li><b>Pendular:</b> ida e volta diária entre cidades, sem mudar de casa.</li><li><b>De retorno:</b> volta à região de origem, que cresceu com a redução das diferenças regionais.</li><li><b>Sazonal:</b> temporária, conforme o calendário da colheita.</li><li><b>Refugiado ambiental:</b> deslocado por desastre ou degradação.</li></ul>' +
        '<p><b>Frente de expansão</b> avança pela subsistência e pela posse, com pouco mercado e pouco Estado. <b>Frente pioneira</b> avança com lógica de mercado desde o início: terra como mercadoria, produção para vender.</p>' +
        '<p>A população se concentra no litoral (herança da colonização), e a <b>densidade demográfica</b> (habitantes ÷ área) esconde diferenças internas: um estado vazio pode ter uma capital muito densa.</p>' +
        '<p><b>Populações tradicionais</b> (indígenas, quilombolas, ribeirinhos, extrativistas, sertanejos) acumulam conhecimento de gerações sobre clima, solo, água e vegetação. A prova trata isso como <b>conhecimento</b>, e não como superstição.</p>' +
        '<p>A <b>fome</b> no Brasil convive com produção de sobra: o país está entre os maiores exportadores agrícolas do mundo. O que explica isso é a distribuição de renda, o que faz da fome uma questão política (Porto-Gonçalves).</p>',
      guarde: 'Todo deslocamento combina expulsão e atração. E saber tradicional é conhecimento acumulado sobre o território.'
    }
  ],

  dica: {
    itens: [
      ['Causa e consequência não se invertem', 'Primeiro cai a mortalidade, depois vem a explosão. Primeiro cai a fecundidade, depois vem o envelhecimento. Desenhe a ordem antes de ler as alternativas.'],
      ['Bônus só vira ganho com qualificação', 'Atrair imigrantes, subir impostos ou ampliar aposentadorias não aproveitam a janela.'],
      ['Saber tradicional é conhecimento', 'Prática sertaneja, indígena ou ribeirinha: procure interpretar, conhecer, manejar. Crença, resignação e superstição são distratores.'],
      ['Fome é distribuição', 'Desconfie de falta de produção, armazenamento ou transporte. A resposta passa por renda e desigualdade.']
    ],
    mnemonico: 'Primeiro cai a fecundidade, depois vem o envelhecimento.',
    mnemonicoNota: 'Acertar a ordem derruba metade dos distratores do assunto.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2019',
        enunciado: '<p>O bônus demográfico é caracterizado pelo período em que, por causa da redução do número de filhos por mulher, a estrutura populacional fica favorável ao crescimento econômico. Isso acontece porque há proporcionalmente menos crianças na população, e o percentual de idosos ainda não é alto.</p><p class="q-fonte">GOIS, A. O Globo, 5 abr. 2015 (adaptado).</p><p>A ação estatal que contribui para o aproveitamento do bônus demográfico é o estímulo à</p>',
        alternativas: { A: 'atração de imigrantes.', B: 'elevação da carga tributária.', C: 'qualificação da mão de obra.', D: 'admissão de exilados políticos.', E: 'concessão de aposentadorias.' },
        correta: 'C'
      },
      passos: [
        'O enunciado já define: menos crianças, ainda poucos idosos, então sobra gente em idade de trabalhar.',
        'O comando pede o que <b>aproveita</b> essa condição, ou seja, o que a transforma em resultado econômico.',
        'População em idade ativa só produz crescimento se estiver apta: <b>qualificação da mão de obra</b>.',
        'A e D mudam o tamanho da população; B é medida fiscal; E aumenta a parcela dependente.'
      ],
      atalho: 'Guarde o par bônus e qualificação: a demografia abre a oportunidade e a educação a realiza.'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p><b>Taxa de fecundidade no Brasil, 1960 a 2050 (filhos por mulher)</b></p><table class="q-tab"><tr><th>1960</th><th>1970</th><th>1980</th><th>1990</th><th>2000</th><th>2010</th><th>2020</th><th>2030*</th><th>2040*</th><th>2050*</th></tr><tr><td>6,3</td><td>5,8</td><td>4,1</td><td>2,8</td><td>2,4</td><td>1,8</td><td>1,5</td><td>1,5</td><td>1,5</td><td>1,5</td></tr></table><p class="q-fonte">* projeção. Fonte: IBGE. Disponível em: www.insper.edu.br. Acesso em: 27 set. 2021 (adaptado). Na prova, os dados aparecem em gráfico.</p><p>Qual fator foi determinante para a mudança do indicador apresentado no gráfico?</p>',
        alternativas: { A: 'Flexibilização legal da prática de aborto.', B: 'Envelhecimento da população brasileira.', C: 'Crescimento dos casos de gravidez precoce.', D: 'Participação feminina no mercado de trabalho.', E: 'Diminuição dos benefícios na licença-maternidade.' },
        correta: 'D'
      },
      passos: [
        'O indicador é a fecundidade, que caiu mais de dois terços em seis décadas.',
        'No período, o Brasil se urbanizou, as mulheres estudaram mais e entraram em massa no mercado de trabalho.',
        'A demografia aponta a <b>participação feminina no mercado de trabalho</b> como o fator principal.',
        'B inverte causa e consequência; C empurraria a taxa para cima; A descreve mudança legal que não ocorreu; E não é o fator estrutural.'
      ],
      atalho: 'A B é a armadilha feita com uma verdade: a população envelheceu, mas como resultado da queda, e não como causa.'
    }
  ],

  pegadinhas: [
    ['Inverter causa e consequência', 'Envelhecimento aparece como causa da queda da fecundidade; explosão populacional aparece como causa da queda da mortalidade. Ponha os dois numa linha do tempo.'],
    ['Achar que o bônus gera crescimento sozinho', 'Sem emprego e qualificação, o período passa e a população envelhece sem ter melhorado de vida.'],
    ['Reduzir saber tradicional a crença', 'A prova trata essas práticas como leitura do ambiente. Escolha interpretar, conhecer ou manejar.'],
    ['Explicar a fome pela produção', 'O Brasil é grande exportador agrícola e tem insegurança alimentar. O que falta é acesso.']
  ],
  checagem: [
    'Coloquei os dois fenômenos na ordem certa no tempo?',
    'A alternativa investe em quem está em idade de trabalhar?',
    'A prática tradicional está sendo tratada como conhecimento?',
    'A explicação da fome passa por renda e desigualdade?'
  ],

  praticar: [
    {
      ano: 'ENEM 2019',
      enunciado: '<p>A fome não é um problema técnico, pois ela não se deve à falta de alimentos, isso porque a fome convive hoje com as condições materiais para resolvê-la.</p><p class="q-fonte">PORTO-GONÇALVES, C. W. Geografia da riqueza, fome e meio ambiente. In: OLIVEIRA, A. U.; MARQUES, M. I. M. (Org.). O campo no século XXI. São Paulo: Casa Amarela; Paz e Terra, 2004 (adaptado).</p><p>O texto demonstra que o problema alimentar apresentado tem uma dimensão política por estar associado ao(à)</p>',
      alternativas: { A: 'escala de produtividade regional.', B: 'padrão de distribuição de renda.', C: 'dificuldade de armazenamento de grãos.', D: 'crescimento da população mundial.', E: 'custo de escoamento dos produtos.' },
      correta: 'B',
      comentario: 'Se há comida e ainda assim há fome, o problema é de acesso: quem tem renda para comprar. As alternativas técnicas (produção, armazenamento, transporte) contradizem o próprio texto.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Espera, resignado, o dia 13 daquele mês porque, em tal data, usança avoenga lhe faculta sondar o futuro, interrogando a providência. É a experiência tradicional de Santa Luzia. No dia 12 ao anoitecer expõe ao relento, em linha, seis pedrinhas de sal, que representam, em ordem sucessiva da esquerda para a direita, os seis meses vindouros, de janeiro a junho. Ao alvorecer de 13 observa-as: se estão intactas, pressagiam a seca; se a primeira apenas se deliu, transmudada em aljôfar límpido, é certa a chuva em janeiro; se a segunda, em fevereiro; se a maioria ou todas, é inevitável o inverno benfazejo. Esta experiência é belíssima.</p><p class="q-fonte">CUNHA, E. Os sertões. São Paulo: Editora Três, 1984.</p><p>No experimento descrito, a relação com a paisagem e com a religiosidade permite que o sertanejo seja</p>',
      alternativas: { A: 'afeito à devoção ao aceitar destinos sacralizados.', B: 'acostumado à pobreza ao admitir acasos naturais.', C: 'habituado ao solo ao conhecer terrenos cultiváveis.', D: 'íntimo à Caatinga ao interpretar condições ambientais.', E: 'próximo à vegetação ao identificar espécies arbustivas.' },
      correta: 'D',
      comentario: 'O sal derrete com a umidade do ar: o sertanejo está lendo a umidade para prever a chuva. É interpretação do ambiente. A alternativa A, de devoção e destino, é o distrator que reduz o saber a crença.'
    },
    {
      ano: 'ENEM 2019',
      enunciado: '<p>Localizado a 160 km da cidade de Porto Velho (capital do estado de Rondônia), nos limites da Reserva Extrativista Jaci-Paraná e Terra Indígena Karipunas, o povoado de União Bandeirantes surgiu em 2000 a partir de movimentos de camponeses, madeireiros, pecuaristas e grileiros que, à revelia do ordenamento territorial e diante da passividade governamental, demarcaram e invadiram terras na área rural fundando a vila. Atualmente, constitui-se na região de maior produção agrícola e leiteira do município de Porto Velho, fornecendo, inclusive, alimentos para a Hidrelétrica de Jirau.</p><p class="q-fonte">SILVA, R. G. C. Amazônia globalizada — o exemplo de Rondônia. Confins, n. 23, 2015 (adaptado).</p><p>A dinâmica de ocupação territorial descrita foi decorrente da</p>',
      alternativas: { A: 'mecanização do processo produtivo.', B: 'adoção da colonização dirigida.', C: 'realização de reforma agrária.', D: 'ampliação de franjas urbanas.', E: 'expansão de frentes pioneiras.' },
      correta: 'E',
      comentario: 'A ocupação veio por conta própria ("à revelia do ordenamento", sem o governo), o que derruba B e C, e virou a maior área produtiva do município, com terra tratada como mercadoria: frente pioneira.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p><b>Texto I</b></p><p>Com uma população de 25 milhões de habitantes (cerca de 60% de minorias muçulmanas, principalmente da etnia Uigur), Xinjiang é uma região estratégica para a China. Faz fronteira com oito países, é uma artéria crucial do megaprojeto de infraestrutura chinês Cinturão e Rota e tem as maiores reservas nacionais de carvão e gás natural.</p><p class="q-fonte">NINIO, M. Disponível em: https://oglobo.globo.com. Acesso em: 5 out. 2021 (adaptado).</p><p><b>Texto II</b></p><p>Dentre as províncias da Região Oeste, Xinjiang se destaca ao receber mais de 1,7 milhão de migrantes entre 2000 e 2010. O principal motivo desse fluxo migratório é que o governo fornece subsídios à população visando aumentar a proporção de chineses da etnia Han em relação à população local de etnias turca e muçulmana.</p><p class="q-fonte">ALVES, F.; TOYOSHIMA, S. Revista de Economia Contemporânea, n. 1, 2017 (adaptado).</p><p>A política demográfica para a província mencionada nos textos é parte da seguinte ação estratégica do governo chinês:</p>',
      alternativas: { A: 'Promover a ocupação rural.', B: 'Favorecer a liberdade religiosa.', C: 'Descentralizar a gestão pública.', D: 'Incentivar a pluralidade cultural.', E: 'Assegurar a integridade territorial.' },
      correta: 'E',
      comentario: 'Região de fronteira, com recursos estratégicos e maioria de outra etnia: aumentar a presença Han reforça o controle de Pequim sobre o território. A política reduz a diversidade local, o que derruba B e D.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Evolução de indicadores demográficos selecionados no Brasil (IBGE)</b></p><table class="q-tab"><tr><th>Indicador</th><th>2000</th><th>2023</th><th>Projeção para 2050</th></tr><tr><td>Taxa de fecundidade (filhos por mulher)</td><td>2,4</td><td>1,57</td><td>1,5</td></tr><tr><td>Esperança de vida ao nascer (anos)</td><td>70,4</td><td>76,4</td><td>81,1</td></tr><tr><td>Participação de pessoas com 60 anos ou mais</td><td>8,7%</td><td>15,6%</td><td>30,0%</td></tr></table><p>A dinâmica demográfica expressa pelos indicadores do IBGE aponta o encerramento gradual do bônus demográfico brasileiro e impõe ao Estado o desafio de</p>',
      alternativas: { A: 'conter uma explosão de nascimentos mediante políticas antinatalistas obrigatórias.', B: 'reduzir os investimentos em saúde crônica devido ao rejuvenescimento da base etária.', C: 'reestruturar a previdência social e as políticas públicas de cuidados de longa duração.', D: 'reverter o envelhecimento populacional impedindo o acesso feminino ao ensino superior.', E: 'ampliar a razão de dependência infantil como estratégia para equilibrar as contas públicas.' },
      correta: 'C',
      comentario: 'A fecundidade abaixo da taxa de reposição (2,1) combinada à maior esperança de vida faz o percentual de idosos quase dobrar até 2050, elevando a razão de dependência idosa. Isso exige adaptar a previdência (menos contribuintes por aposentado), a atenção a doenças crônicas e o cuidado de longa duração. A e B contradizem frontalmente os números da tabela.'
    }
  ]
};
