/* Missão · Sociologia 05 · Movimentos sociais, Estado e cidadania
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-05'] = {
  id: 'soc-05',
  materia: 'soc',
  titulo: 'Movimentos sociais, Estado e cidadania',
  gancho: 'Cidadania não é só votar a cada dois anos: é a conquista histórica de direitos diante do Estado — e o que acontece quando a população se organiza para cobrá-los.',
  minutos: 40,

  abertura: {
    incidencia: '15,2% das questões de Sociologia (Nota 9/10 · Base TRI) — terceiro bloco mais recorrente da disciplina',
    porque: 'O ENEM testa se você entende a democracia além da urna eletrônica. A prova cruza a teoria clássica da cidadania (T. H. Marshall), a história política brasileira (José Murilo de Carvalho), mecanismos de participação popular da Constituição de 1988 (conselhos e orçamento participativo) e a atuação de movimentos sociais urbanos, agrários, identitários e ambientais.',
    estudar: [
      'As três dimensões da cidadania em T. H. Marshall (civil, política e social) e a inversão no Brasil',
      'Estado de direito, separação de poderes e o conceito weberiano de Estado',
      'Democracia direta, representativa e participativa (conselhos, audiências e orçamento participativo)',
      'Movimentos sociais clássicos (operário/sindical) e contemporâneos (urbanos, agrários, identitários e ambientais)',
      'Diferença entre movimento social, partido político e organização da sociedade civil'
    ],
    formulas: [
      ['T. H. Marshall', '1º direitos civis (séc. XVIII) → 2º políticos (séc. XIX) → 3º sociais (séc. XX)'],
      ['Caso brasileiro (J. M. Carvalho)', 'ordem invertida: direitos sociais (Era Vargas) vieram sob ditadura, antes de civis e políticos plenos'],
      ['Estado de direito', 'o próprio Estado e seus governantes estão submetidos à Constituição e às leis'],
      ['Democracia participativa', 'complementa a representativa com conselhos gestores, conferências e orçamento participativo'],
      ['Função social (Art. 186 CF/88)', 'a propriedade privada (urbana ou rural) deve cumprir papel social e ambiental']
    ],
    napratica: 'Em questões sobre orçamento participativo, conselhos de saúde ou movimentos por moradia, descarte qualquer alternativa que os chame de "ameaça à ordem democrática": no ENEM, participação da sociedade civil amplia e fortalece a democracia.'
  },

  teoria: [
    {
      titulo: 'Estado de direito e as dimensões da cidadania (Marshall e o Brasil)',
      html: '<p>Para o sociólogo alemão <b>Max Weber</b>, o Estado moderno define-se por deter o <b>monopólio do uso legítimo da força física</b> em um território determinado. Contudo, para que essa força não vire tirania, surge o <b>Estado de direito</b>: um arranjo institucional no qual a lei vale para todos — inclusive para os governantes —, com <b>separação dos poderes</b> (Executivo, Legislativo e Judiciário), Constituição escrita e garantia de direitos fundamentais. Quando o Estado de direito se combina com soberania popular e busca de justiça social, fala-se em <b>Estado Democrático de Direito</b> (Art. 1º da CF/88).</p>' +
        '<p>Dentro desse Estado, o sociólogo inglês <b>T. H. Marshall</b> (1950) analisou a construção histórica da <b>cidadania</b> na Inglaterra em três gerações acumuladas:</p>' +
        '<table class="tab"><tr><th>Dimensão</th><th>Período (Inglaterra)</th><th>O que garante</th><th>Instituições-chave</th></tr>' +
        '<tr><td><b>Direitos civis</b></td><td>Século XVIII</td><td>Liberdades individuais: ir e vir, expressão, pensamento, propriedade, igualdade perante a lei.</td><td>Tribunais de justiça.</td></tr>' +
        '<tr><td><b>Direitos políticos</b></td><td>Século XIX</td><td>Participar do exercício do poder: votar, ser votado, filiar-se a partidos, protestar.</td><td>Parlamento e conselhos locais.</td></tr>' +
        '<tr><td><b>Direitos sociais</b></td><td>Século XX</td><td>Mínimo de bem-estar e dignidade: educação, saúde, trabalho, moradia, previdência.</td><td>Sistema educacional e serviços públicos.</td></tr></table>' +
        '<div class="exemplo"><b>A inversão brasileira (José Murilo de Carvalho):</b> no Brasil, a pirâmide de Marshall foi invertida. Direitos sociais trabalhistas (CLT, salário mínimo) foram implantados na Era Vargas sob um regime autoritário (Estado Novo), com restrição de direitos civis e políticos. Além disso, <b>Wanderley Guilherme dos Santos</b> chamou esse modelo de <b>cidadania regulada</b>, pois os direitos eram vinculados à profissão formal com carteira assinada — excluindo trabalhadores rurais e informais.</div>',
      guarde: 'Cidadania plena exige os três pilares juntos: civis (liberdade), políticos (participação) e sociais (bem-estar). Ter só um deles é cidadania incompleta.'
    },
    {
      titulo: 'Democracia direta, representativa e participativa',
      html: '<p>A democracia — governo em que o poder emana do povo — assume diferentes formatos conforme o grau e o modo de envolvimento dos cidadãos nas decisões públicas:</p>' +
        '<ul><li><b>Democracia direta:</b> os próprios cidadãos deliberam e votam as leis sem intermediários. Modelo clássico da Atenas antiga (embora excluísse mulheres, escravizados e estrangeiros). Hoje sobrevive em instrumentos específicos previstos na Constituição de 1988 (Art. 14): <b>plebiscito</b> (consulta prévia à lei), <b>referendo</b> (consulta posterior para aprovar ou rejeitar lei já elaborada) e <b>iniciativa popular</b> (projeto de lei proposto por assinaturas de cidadãos, como a Lei da Ficha Limpa).</li>' +
        '<li><b>Democracia representativa:</b> devido ao tamanho e à complexidade das sociedades modernas, os cidadãos elegem representantes periódicos (vereadores, deputados, senadores, prefeitos, governadores, presidente) para governar e legislar em seu nome.</li>' +
        '<li><b>Democracia participativa (semidireta):</b> não substitui a representação eleitoral, mas a <b>aprofunda</b> criando canais permanentes de diálogo e controle social entre eleições.</li></ul>' +
        '<table class="tab"><tr><th>Mecanismo participativo</th><th>Como funciona na prática</th></tr>' +
        '<tr><td><b>Conselhos gestores</b></td><td>Órgãos colegiados (saúde, educação, meio ambiente, criança e adolescente) com representantes do governo e da sociedade civil.</td></tr>' +
        '<tr><td><b>Orçamento participativo</b></td><td>Assembleias em que moradores decidem diretamente prioridades de investimento de parte do orçamento municipal.</td></tr>' +
        '<tr><td><b>Audiências e conferências públicas</b></td><td>Espaços abertos de debate para elaborar planos diretores urbanos e diretrizes de políticas nacionais.</td></tr></table>',
      guarde: 'Democracia participativa não anula eleições nem o Parlamento: ela corrige o distanciamento entre eleitos e eleitores via controle social.'
    },
    {
      titulo: 'Movimentos sociais clássicos e contemporâneos',
      html: '<p><b>Movimentos sociais</b> são ações coletivas organizadas, com continuidade no tempo e identidade compartilhada, que reivindicam direitos, reconhecimento ou transformações sociais diante do Estado e da sociedade. Eles se diferenciam de <b>partidos políticos</b> (que disputam eleições para ocupar o governo) e de <b>ONGs</b> (instituições formalizadas voltadas à prestação de serviços ou assessoria técnica), embora possam dialogar com ambos.</p>' +
        '<p>Na Sociologia, costuma-se distinguir duas grandes ondas:</p>' +
        '<ul><li><b>Movimentos sociais clássicos (séculos XIX e XX):</b> centrados no mundo do trabalho e nas disputas econômicas redistributivas — sobretudo o <b>movimento operário e sindical</b>, lutando por redução da jornada, salários, direitos trabalhistas e proteção social.</li>' +
        '<li><b>Novos movimentos sociais / contemporâneos (a partir da segunda metade do século XX):</b> ampliam a agenda política para além da fábrica, incluindo pautas de <b>reconhecimento identitário, qualidade de vida e território</b>.</li></ul>' +
        '<table class="tab"><tr><th>Eixo contemporâneo</th><th>Principais demandas no Brasil</th></tr>' +
        '<tr><td><b>Urbanos</b></td><td>Moradia digna, regularização fundiária, mobilidade e <b>direito à cidade</b> (conceito de Henri Lefebvre: cidade como espaço de uso coletivo, não mera mercadoria).</td></tr>' +
        '<tr><td><b>Agrários</b></td><td>Reforma agrária, cumprimento da <b>função social da terra</b> (Art. 186 CF/88), agroecologia e defesa de terras indígenas e quilombolas.</td></tr>' +
        '<tr><td><b>Identitários</b></td><td>Movimentos negro, feminista, indígena, LGBTQIA+ e de pessoas com deficiência: combate a opressões simbólicas e materiais, representatividade e reconhecimento.</td></tr>' +
        '<tr><td><b>Socioambientais</b></td><td>Justiça climática, proteção de biomas, defesa de povos da floresta e críticas a modelos predatórios de mineração e desmatamento.</td></tr></table>',
      guarde: 'Movimentos sociais não são "desordem": historicamente, a maioria dos direitos civis, políticos e sociais nasceu da pressão organizada de movimentos coletivos.'
    }
  ],

  dica: {
    itens: [
      ['Plebiscito × Referendo', 'Plebiscito é Prévio (antes de a lei existir); Referendo é Ratificação (depois de a lei aprovada pelo Congresso). Guarde o "P" de Prévio!'],
      ['Direito civil × político × social', 'Ir e vir / liberdade de imprensa = civil. Votar / candidatar-se = político. SUS / escola pública / aposentadoria = social.'],
      ['Direito à cidade (Lefebvre)', 'Se o enunciado falar de ocupação de imóveis vazios, especulação imobiliária ou acesso a transporte e lazer na periferia, procure "direito à cidade" ou "função social da propriedade".'],
      ['Movimento social ≠ partido', 'Movimento social pressiona a agenda pública e constrói cidadania a partir da sociedade civil, sem ter como finalidade central disputar cargos eletivos.']
    ],
    mnemonico: 'Ci-Po-So (Marshall) · Plebiscito = Prévio.',
    mnemonicoNota: 'Na Inglaterra: Civis (XVIII), Políticos (XIX), Sociais (XX). No Brasil, essa ordem foi invertida na Era Vargas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Ao estudar a formação histórica da cidadania na Inglaterra, T. H. Marshall mostrou que os direitos civis (liberdades individuais e justiça) consolidaram-se primeiro, abrindo caminho para os direitos políticos (sufrágio) e, posteriormente, para os direitos sociais (saúde, educação e previdência). No Brasil, contudo, o historiador José Murilo de Carvalho observou que os primeiros grandes direitos trabalhistas e previdenciários foram introduzidos na década de 1930, durante um período de supressão das liberdades políticas e fechamento do Congresso.</p><p>A comparação entre os dois percursos históricos permite concluir que, no Brasil, a construção da cidadania foi marcada pela</p>',
        alternativas: {
          A: 'inversão da sequência clássica de direitos, com concessão estatal de benefícios sociais antes da consolidação das liberdades democráticas.',
          B: 'implantação simultânea e imediata de todos os direitos civis, políticos e sociais logo após a Independência.',
          C: 'eliminação da participação do Estado na regulamentação das relações de trabalho urbano durante o século XX.',
          D: 'conquista autônoma do voto universal feminino e analfabeto antes do fim da escravidão no país.',
          E: 'superioridade do modelo inglês por ter garantido direitos sociais já no século XVIII.'
        },
        correta: 'A'
      },
      passos: [
        'Compare as duas sequências descritas no texto: na Inglaterra (Marshall), <b>civis → políticos → sociais</b>; no Brasil (José Murilo de Carvalho), direitos <b>sociais trabalhistas</b> chegaram nos anos 1930 sob regime autoritário (sem direitos políticos plenos).',
        'Isso caracteriza exatamente a <b>inversão da sequência clássica</b> e a tradição de "estadania" (direitos apresentados como dádiva do Estado, e não conquista democrática plena).',
        'Elimine os absurdos históricos: direitos não vieram todos na Independência (B); o Estado regulou fortemente o trabalho via CLT (C); analfabetos só obtiveram voto em 1985/1988 (D); e direitos sociais na Inglaterra são do século XX, não XVIII (E). Resposta: <b>A</b>.'
      ],
      atalho: 'José Murilo de Carvalho + Marshall = inversão da pirâmide da cidadania no Brasil (sociais primeiro, sob autoritarismo).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Desde o final da década de 1980, diversas prefeituras brasileiras adotaram o orçamento participativo, processo no qual moradores de bairros e distritos se reúnem em assembleias abertas para diagnosticar carências locais — como pavimentação, creches e postos de saúde — e eleger as prioridades de aplicação de uma parcela dos recursos públicos municipais.</p><p>Do ponto de vista da teoria política, essa prática institucional contribui para a consolidação da democracia ao</p>',
        alternativas: {
          A: 'extinguir o papel das câmaras municipais e dos vereadores eleitos pelo voto popular.',
          B: 'transferir integralmente a arrecadação de impostos para associações privadas de bairro.',
          C: 'restringir o debate sobre gastos públicos exclusivamente a técnicos especializados em finanças.',
          D: 'articular mecanismos de democracia participativa com a gestão representativa, ampliando o controle social.',
          E: 'substituir o Estado de direito por decisões informais desvinculadas da legislação orçamentária.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o instrumento: o <b>orçamento participativo</b> é um clássico exemplo de <b>democracia participativa</b>.',
        'Lembre-se da regra de ouro: a democracia participativa <b>não extingue</b> a representativa (o que elimina A) nem rompe com a lei orçamentária (elimina E).',
        'Pelo contrário, ela aproxima a população das decisões sobre recursos públicos e fortalece o <b>controle social</b> e a transparência (o que elimina B e C). Gabarito: <b>D</b>.'
      ],
      atalho: 'Orçamento participativo e conselhos gestores = democracia participativa + controle social + fortalecimento da cidadania.'
    }
  ],

  pegadinhas: [
    ['Achar que democracia participativa elimina a representativa', 'Plebiscitos, conselhos e orçamento participativo convivem com eleições e parlamentos. Eles complementam a representação, não a abolem.'],
    ['Confundir direitos civis com direitos sociais', 'Direitos civis protegem liberdades (expressão, locomoção, defesa na Justiça). Direitos sociais exigem oferta de serviços públicos para reduzir desigualdades (saúde, educação, moradia, previdência).'],
    ['Reduzir Estado de direito a "Estado com muitas leis"', 'Ditaduras também editam leis e decretos. No Estado de direito, o próprio governante está limitado pela Constituição, há independência entre poderes e garantia de direitos fundamentais.'],
    ['Tratar movimentos sociais como sinônimo de partidos políticos', 'Movimentos sociais atuam na sociedade civil pressionando por direitos, reconhecimento e políticas públicas; partidos políticos disputam eleições para ocupar o poder institucional.']
  ],

  checagem: [
    'O direito citado na questão protege liberdade individual (civil), voto/participação (político) ou bem-estar coletivo (social)?',
    'O mecanismo político descrito é democracia direta, representativa ou participativa?',
    'A alternativa trata os movimentos sociais como agentes de ampliação de direitos ou como "desordem"?',
    'Se a questão compara Brasil e Europa na cidadania, identifiquei a inversão histórica apontada por José Murilo de Carvalho?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Observe o quadro com exemplos de garantias previstas na Constituição Federal brasileira de 1988:</p><table class="q-tab"><tr><th>Grupo I</th><th>Grupo II</th><th>Grupo III</th></tr><tr><td>Liberdade de expressão e de locomoção</td><td>Direito de votar e ser votado</td><td>Acesso universal à saúde e à educação pública</td></tr><tr><td>Igualdade perante a lei e direito à defesa</td><td>Criação de partidos políticos</td><td>Previdência social e moradia digna</td></tr></table><p>De acordo com a classificação sociológica de T. H. Marshall, os Grupos I, II e III correspondem, respectivamente, aos direitos</p>',
      alternativas: {
        A: 'sociais, civis e políticos.',
        B: 'políticos, sociais e civis.',
        C: 'civis, sociais e políticos.',
        D: 'políticos, civis e sociais.',
        E: 'civis, políticos e sociais.'
      },
      correta: 'E',
      comentario: 'Na classificação de T. H. Marshall: Grupo I (liberdade de expressão, locomoção, igualdade jurídica) = direitos civis; Grupo II (votar, ser votado, partidos) = direitos políticos; Grupo III (saúde, educação, previdência, moradia) = direitos sociais.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma república constitucional, um chefe do Poder Executivo expediu decreto restringindo a circulação de jornais críticos ao seu governo e determinando prisões sem ordem judicial. Acionado por entidades civis, o Poder Judiciário suspendeu imediatamente o decreto por violar garantias fundamentais previstas na Constituição.</p><p>A atuação institucional narrada no texto evidencia o funcionamento de um princípio essencial do Estado de direito, caracterizado pela</p>',
      alternativas: {
        A: 'concentração absoluta das funções legislativas e judiciais nas mãos do governante eleito.',
        B: 'limitação do poder estatal pelas normas constitucionais e pelo equilíbrio entre os poderes.',
        C: 'revogação das liberdades individuais sempre que houver divergência política na imprensa.',
        D: 'subordinação dos tribunais superiores às decisões administrativas do Poder Executivo.',
        E: 'substituição das leis escritas pela vontade soberana e irrestrita da maioria eventual.'
      },
      correta: 'B',
      comentario: 'No Estado de direito, o poder dos governantes não é ilimitado: ele se submete à Constituição, às garantias fundamentais e ao sistema de freios e contrapesos entre os poderes (Montesquieu). As alternativas A, C, D e E descrevem práticas autoritárias incompatíveis com o Estado de direito.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em 2010, após uma campanha nacional liderada por organizações da sociedade civil que reuniu mais de 1,6 milhão de assinaturas de eleitores brasileiros, o Congresso Nacional aprovou a Lei Complementar nº 135 — conhecida como Lei da Ficha Limpa —, que tornou inelegíveis candidatos condenados por órgãos judiciais colegiados.</p><p>O processo de criação dessa legislação exemplifica um instrumento constitucional de democracia semidireta denominado</p>',
      alternativas: {
        A: 'voto censitário, que restringe a participação política aos cidadãos de maior renda.',
        B: 'mandato imperativo, que transfere o poder de julgar crimes eleitorais às assembleias de bairro.',
        C: 'iniciativa popular, que permite aos cidadãos apresentar diretamente projetos de lei ao Legislativo.',
        D: 'plebiscito revogatório, que anula automaticamente as decisões judiciais por maioria simples.',
        E: 'corporativismo estatal, que subordina os sindicatos urbanos ao controle do Poder Executivo.'
      },
      correta: 'C',
      comentario: 'A Lei da Ficha Limpa é o exemplo brasileiro mais célebre de projeto de lei de iniciativa popular (Art. 14 e Art. 61 §2º da CF/88), pelo qual cidadãos reúnem assinaturas para propor diretamente uma norma ao Legislativo. Não se trata de voto censitário (A), plebiscito (D) nem corporativismo (E).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p><b>Texto I</b></p><p>Na Europa do século XIX, os primeiros sindicatos operários concentravam suas greves e manifestações na redução da jornada de trabalho nas fábricas, na proibição do trabalho infantil e no aumento de salários.</p><p><b>Texto II</b></p><p>Nas últimas décadas, ganharam visibilidade coletivos feministas, movimentos negros, organizações indígenas, grupos LGBTQIA+ e redes socioambientais que reivindicam reconhecimento identitário, demarcação de territórios, justiça climática e direito à cidade.</p><p>A comparação entre os dois textos revela que a transição dos movimentos sociais clássicos para os contemporâneos envolve a</p>',
      alternativas: {
        A: 'ampliação das pautas coletivas, incorporando demandas culturais, territoriais e identitárias além da esfera produtiva.',
        B: 'extinção completa dos sindicatos e das reivindicações trabalhistas nas sociedades capitalistas atuais.',
        C: 'substituição da mobilização coletiva pelo isolamento individual diante das questões ambientais.',
        D: 'despolitização das minorias sociais, que passaram a atuar exclusivamente em atividades recreativas.',
        E: 'submissão obrigatória de todos os movimentos identitários à estrutura de um único partido político.'
      },
      correta: 'A',
      comentario: 'Os novos movimentos sociais (a partir da segunda metade do séc. XX) não extinguiram as lutas trabalhistas (elimina B), mas ampliaram o campo político ao incorporar questões de identidade, gênero, raça, território e meio ambiente, articulando redistribuição econômica e reconhecimento simbólico.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Ao analisar as políticas sociais brasileiras inauguradas a partir da década de 1930, o cientista político Wanderley Guilherme dos Santos cunhou o conceito de "cidadania regulada". Segundo o autor, não eram considerados cidadãos todos os membros da comunidade política pelo simples fato de pertencerem à nação, mas apenas aqueles que exerciam profissões reconhecidas e regulamentadas pelo Estado, comprovadas pela posse da carteira de trabalho.</p><p>À luz do conceito apresentado no texto, uma consequência estrutural desse modelo de cidadania na história brasileira foi a</p>',
      alternativas: {
        A: 'universalização imediata da previdência e da saúde pública para todos os moradores do campo e das cidades.',
        B: 'consolidação plena dos direitos civis e da igualdade jurídica antes da criação da legislação trabalhista.',
        C: 'extinção da informalidade laboral graças à incorporação automática de trabalhadores rurais e domésticos em 1930.',
        D: 'exclusão de amplos contingentes de trabalhadores informais, rurais e domésticos do acesso aos direitos sociais básicos.',
        E: 'independência total dos sindicatos brasileiros em relação à tutela e ao enquadramento do Ministério do Trabalho.'
      },
      correta: 'D',
      comentario: 'Na "cidadania regulada" (Wanderley Guilherme dos Santos), a condição de cidadão com acesso a direitos sociais dependia de ocupar uma profissão regulamentada e ter carteira assinada. Consequentemente, trabalhadores rurais, empregadas domésticas e toda a massa de trabalhadores informais ficaram por décadas excluídos desses direitos — cenário que só começou a ser revertido em termos universalistas com a Constituição de 1988 (como a criação do SUS). Isso derruba A, B, C e E.'
    }
  ]
};
