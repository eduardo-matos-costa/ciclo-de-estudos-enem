/* Missão · Sociologia 04 · Mundo do trabalho
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['soc-04'] = {
  id: 'soc-04',
  materia: 'soc',
  titulo: 'Mundo do trabalho',
  gancho: 'Da esteira rolante ao algoritmo do aplicativo: como a organização do trabalho redefine direitos, tempo e desigualdade.',
  minutos: 35,

  abertura: {
    incidencia: '6,7% das questões de Sociologia no ENEM (Nota 6/10 · Núcleo)',
    porque: 'Trabalho no ENEM é tema-ponte com Geografia, História e Redação. A prova raramente pede decoreba de datas industriais: ela compara modelos de organização produtiva (Taylorismo, Fordismo e Toyotismo), analisa o impacto da flexibilização e dos aplicativos sobre direitos trabalhistas e cobra a desigualdade de gênero e raça na informalidade e no trabalho de cuidado.',
    estudar: [
      'Divisão social, técnica, sexual e racial do trabalho (Durkheim, Marx e sociologia contemporânea)',
      'Comparação direta entre Taylorismo, Fordismo e Toyotismo',
      'Reestruturação produtiva: flexibilização, terceirização e desemprego estrutural',
      'Uberização, plataformização, trabalho digital e gerenciamento algorítmico',
      'Economia informal e trabalho de cuidado (trabalho reprodutivo invisibilizado)'
    ],
    formulas: [
      ['Taylorismo', 'Administração científica: cronometragem e separação entre concepção e execução'],
      ['Fordismo', 'Esteira rolante, produção e consumo em massa, grandes estoques (just in case)'],
      ['Toyotismo', 'Produção enxuta sob demanda (just in time), kanban, polivalência e terceirização'],
      ['Uberização', 'Trabalho por aplicativo: gestão algorítmica + transferência de riscos ao trabalhador'],
      ['Trabalho de cuidado', 'Trabalho reprodutivo (doméstico/cuidado), majoritariamente feminino e invisibilizado']
    ],
    napratica: 'Em qualquer questão sobre indústria ou trabalho digital, pergunte primeiro quem controla o ritmo e quem assume o risco: na esteira fordista, o ritmo é mecânico; no aplicativo, é algorítmico, e o risco recai sobre o trabalhador.'
  },

  teoria: [
    {
      titulo: 'Divisão social do trabalho: integração, alienação e desigualdade',
      html: '<p>Para a Sociologia, o trabalho não é apenas meio de ganhar salário: ele transforma a natureza, organiza o tempo coletivo e constrói identidades sociais. A forma como as tarefas são repartidas — a <b>divisão do trabalho</b> — recebeu leituras clássicas distintas:</p>' +
        '<ul><li><b>Émile Durkheim:</b> vê a divisão social do trabalho como fator de coesão. Ao especializar funções, ela cria interdependência e sustenta a <b>solidariedade orgânica</b> nas sociedades modernas (exceto em situações de desregulação/anomia).</li>' +
        '<li><b>Karl Marx:</b> analisa a <b>divisão técnica/manufatureira</b> dentro da fábrica capitalista. Ao fragmentar o ofício em gestos repetitivos e separar o <b>trabalho intelectual</b> (quem planeja) do <b>trabalho manual</b> (quem executa), ela retira a autonomia do artesão, barateia a força de trabalho e aprofunda a <b>alienação</b>.</li>' +
        '<li><b>Divisão sexual e racial do trabalho:</b> a sociologia contemporânea mostra que o mercado também distribui funções segundo gênero e raça. Historicamente, o <b>trabalho produtivo</b> (remunerado, na esfera pública) foi associado aos homens, enquanto o <b>trabalho reprodutivo</b> (doméstico e de cuidado, não remunerado ou sub-remunerado) recaiu sobre as mulheres — em especial mulheres negras no Brasil, herdeiras de uma estrutura pós-escravista.</li></ul>',
      guarde: 'Divisão do trabalho nunca é apenas escolha técnica eficiente: ela produz interdependência (Durkheim), mas também hierarquia de classe, gênero e raça.'
    },
    {
      titulo: 'Taylorismo, Fordismo e Toyotismo: tabela comparativa',
      html: '<p>Ao longo do século XX, o capitalismo reorganizou o chão de fábrica para elevar a produtividade e responder às crises. O quadro abaixo resume o que o ENEM mais compara:</p>' +
        '<table class="tab"><tr><th>Critério</th><th>Taylorismo (início séc. XX)</th><th>Fordismo (1914–1970)</th><th>Toyotismo (pós-1970)</th></tr>' +
        '<tr><td><b>Organização</b></td><td>Cronometragem, estudo de tempos e movimentos</td><td>Linha de montagem com esteira rolante; fábrica verticalizada</td><td>Acumulação flexível, produção enxuta e terceirização</td></tr>' +
        '<tr><td><b>Estoque e oferta</b></td><td>Produção em série padronizada</td><td>Grandes estoques (<i>just in case</i>); produtos homogêneos</td><td>Estoque mínimo sob demanda (<i>just in time</i> e sistema <i>kanban</i>); produtos variados</td></tr>' +
        '<tr><td><b>Perfil operário</b></td><td>Superespecializado; não planeja, só executa</td><td>Superespecializado e repetitivo; ritmo ditado pela esteira</td><td><b>Polivalente</b> / multifuncional; opera várias máquinas e faz controle de qualidade</td></tr>' +
        '<tr><td><b>Regulação / consumo</b></td><td>Salário por produtividade e disciplina rígida</td><td>Consumo de massa + pacto fordista-keynesiano (emprego estável, sindicatos fortes nos países centrais)</td><td>Contratos flexíveis, metas, enxugamento de pessoal e enfraquecimento sindical</td></tr></table>' +
        '<div class="exemplo"><b>Por que o Fordismo entrou em crise nos anos 1970?</b> Choques do petróleo, saturação dos mercados padronizados e rigidez dos estoques gigantes abriram espaço para o <b>Toyotismo</b> (nascido na Toyota, Japão), integrado à revolução microeletrônica e às políticas neoliberais de desregulamentação.</div>',
      guarde: 'Fordismo = esteira, massa, estoque gigante e operário especialista. Toyotismo = demanda (just in time), estoque mínimo, terceirização e trabalhador polivalente.'
    },
    {
      titulo: 'Flexibilização, uberização, informalidade e trabalho de cuidado',
      html: '<p>A reestruturação produtiva pós-1970 transformou profundamente o emprego contemporâneo:</p>' +
        '<ul><li><b>Flexibilização, terceirização e pejotização:</b> empresas contratam prestadoras externas para reduzir encargos trabalhistas e substituem vínculos celetistas (CLT) por contratos temporários ou como pessoa jurídica ("pejotização"). Some-se a isso o <b>desemprego estrutural</b> — causado pela substituição permanente de postos por automação, robótica e inteligência artificial (diferente do <i>desemprego conjuntural</i>, ligado a crises econômicas passageiras).</li>' +
        '<li><b>Uberização (plataformização) e trabalho digital:</b> motoristas, entregadores e trabalhadores de microtarefas digitais operam sob <b>gerenciamento algorítmico</b> (o aplicativo define preços, rotas, bloqueios e avaliações). Embora sejam chamados de "parceiros" ou "empreendedores de si mesmos", assumem sozinhos custos de veículo, combustível e manutenção, sem férias remuneradas, descanso semanal ou previdência garantida — fenômeno analisado no Brasil por sociólogos como Ricardo Antunes e Ludmila Abílio.</li>' +
        '<li><b>Economia informal:</b> reúne trabalhadores sem carteira assinada nem proteção previdenciária (ambulantes, diaristas sem registro, bicos). No Brasil, não é um desvio temporário, mas uma característica histórica ligada à urbanização desigual e à concentração de renda.</li>' +
        '<li><b>Trabalho de cuidado (<i>care work</i>):</b> engloba o cuidado cotidiano de crianças, idosos, pessoas doentes ou com deficiência e os afazeres domésticos. É indispensável para que toda a sociedade e a economia funcionem, mas segue majoritariamente realizado por mulheres, frequentemente de modo não remunerado ou mal pago e sem reconhecimento social.</li></ul>',
      guarde: 'No trabalho plataformizado, a autonomia é muitas vezes aparente: o algoritmo substitui o capataz tradicional e transfere os custos do negócio para o trabalhador.'
    }
  ],

  dica: {
    itens: [
      ['Não confunda Taylorismo com Fordismo', 'Taylor criou a gerência científica (cronômetro, separação pensar/fazer). Ford aplicou Taylor à esteira rolante e adicionou produção em massa com consumo em massa.'],
      ['Just in time = Toyotismo', 'Viu "produção sob demanda", "estoque zero/mínimo", "kanban", "qualidade total" ou "trabalhador multifuncional/polivalente"? É Toyotismo (acumulação flexível).'],
      ['Desconfie de "autonomia total" nos aplicativos', 'No ENEM, a análise sociológica da uberização destaca a subordinação algorítmica, a extensão das jornadas e a perda de proteção trabalhista sob o discurso do empreendedorismo.'],
      ['Trabalho doméstico também é trabalho', 'O trabalho de cuidado e reprodutivo sustenta a reprodução da força de trabalho. Sua invisibilidade reforça a desigualdade de gênero no mercado formal.']
    ],
    mnemonico: 'T-F-T: Tempo (Taylor) · Fluxo na esteira (Ford) · Tudo flexível sob demanda (Toyotismo).',
    mnemonicoNota: 'Três letras para nunca trocar os modelos produtivos na hora da prova.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>A partir da década de 1970, grandes montadoras abandonaram progressivamente os imensos galpões de peças estocadas e as linhas rígidas voltadas a um único modelo padronizado. Em seu lugar, passaram a produzir lotes menores conforme os pedidos efetivos do mercado, recorrendo a fornecedores terceirizados, células de trabalho em equipe e operários capazes de operar múltiplos equipamentos e detectar falhas durante o próprio processo.</p><p>A transformação descrita no texto corresponde à consolidação do modelo produtivo conhecido como</p>',
        alternativas: {
          A: 'taylorismo, centrado na especialização extrema de um único movimento repetitivo.',
          B: 'fordismo clássico, baseado na verticalização fabril e na estocagem preventiva em massa.',
          C: 'artesanato corporativo, estruturado no domínio integral do ofício sem divisão técnica.',
          D: 'toyotismo, pautado na produção enxuta sob demanda e na polivalência do trabalhador.',
          E: 'mercantilismo manufatureiro, apoiado na proibição estatal de contratos terceirizados.'
        },
        correta: 'D'
      },
      passos: [
        'Sublinhe as palavras-chave da transição: "abandonaram galpões de peças estocadas" (estoque mínimo), "conforme os pedidos efetivos" (<i>just in time</i>), "terceirizados" e "múltiplos equipamentos" (<b>polivalência</b>).',
        'Cada uma dessas marcas define o <b>toyotismo</b> (ou acumulação flexível), que se consolidou justamente a partir dos anos 1970.',
        'Elimine: A e B descrevem exatamente o modelo anterior que está sendo abandonado; C e E pertencem a períodos pré-industriais.'
      ],
      atalho: 'Estoque mínimo + produção sob demanda + terceirização + operário polivalente = Toyotismo.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Trabalhadores conectados a aplicativos de entrega e transporte urbano são frequentemente descritos pelas plataformas como "parceiros independentes" livres para escolher seus horários. Na prática cotidiana, porém, o sistema define unilateralmente o valor das corridas, penaliza recusas frequentes com menor oferta de chamados e exige jornadas prolongadas para cobrir combustível, manutenção do veículo e eventuais períodos de adoecimento sem cobertura salarial.</p><p>Do ponto de vista da Sociologia do Trabalho, o cenário retratado evidencia o processo de</p>',
        alternativas: {
          A: 'ampliação da seguridade social mediante a formalização automática dos vínculos digitais.',
          B: 'subordinação mediada por algoritmos e transferência dos riscos produtivos ao trabalhador.',
          C: 'eliminação da exploração econômica pela conversão de assalariados em proprietários de plataformas.',
          D: 'retorno ao pacto fordista de estabilidade empregatícia e redução negociada da jornada.',
          E: 'desaparecimento da divisão do trabalho em razão da autonomia plena nas cidades conectadas.'
        },
        correta: 'B'
      },
      passos: [
        'Observe o contraste central do texto: o discurso de "parceiro independente" versus a prática concreta (tarifa unilateral, punição por recusa, custos de manutenção e risco de adoecimento nas costas do trabalhador).',
        'Essa é a definição sociológica da <b>uberização / plataformização</b>: controle via <b>gerenciamento algorítmico</b> combinado à <b>transferência de riscos e custos</b> para quem trabalha.',
        'Elimine: A, C, D e E afirmam benefícios (formalização, propriedade, estabilidade fordista, autonomia plena) que o próprio texto desmente.'
      ],
      atalho: 'Aplicativo que define preço e pune recusa sem pagar custos nem previdência = subordinação algorítmica + transferência de riscos.'
    }
  ],

  pegadinhas: [
    ['Achar que o Toyotismo "libertou" o trabalhador da pressão', 'Apesar de exigir um trabalhador mais qualificado e polivalente, o Toyotismo intensificou o ritmo por metas, reduziu quadros, ampliou a terceirização e enfraqueceu sindicatos.'],
    ['Confundir desemprego estrutural com desemprego conjuntural', 'Conjuntural vem de uma crise econômica temporária (cai o consumo, empresas demitem e depois recontratam). Estrutural vem da substituição definitiva de funções por máquinas, automação e novas tecnologias.'],
    ['Tratar o trabalho informal como sinônimo de preguiça ou ilegalidade criminal', 'Na Sociologia, informalidade significa ausência de registro trabalhista e proteção previdenciária — um traço estrutural da desigualdade brasileira, não crime.'],
    ['Ignorar o trabalho não remunerado como parte da economia', 'O trabalho doméstico e de cuidado não aparece diretamente no salário, mas é condição material para que trabalhadores formais existam e produzam diariamente.']
  ],

  checagem: [
    'O texto descreve produção rígida com grandes estoques (Fordismo) ou produção enxuta sob demanda (Toyotismo)?',
    'Na questão sobre trabalho por aplicativo, a alternativa desmascara a falsa autonomia ou reproduz a propaganda da plataforma?',
    'A causa do desemprego no enunciado é crise passageira (conjuntural) ou substituição tecnológica permanente (estrutural)?',
    'Se há dados sobre trabalho doméstico e cuidado, considerei a divisão sexual do trabalho e a dupla jornada feminina?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>No início do século XX, a racionalização industrial promovida por Frederick Taylor e ampliada nas fábricas de Henry Ford baseava-se no cronômetro e na esteira mecânica. Os engenheiros estudavam cada gesto produtivo para eliminar movimentos considerados inúteis, enquanto o operário na linha de montagem repetia uma única operação simples ao longo de todo o turno, sem necessidade de conhecer o funcionamento completo do automóvel fabricado.</p><p>Uma consequência central desse modelo de organização do trabalho foi a</p>',
      alternativas: {
        A: 'separação rígida entre concepção intelectual e execução manual das tarefas.',
        B: 'exigência de trabalhadores polivalentes responsáveis pelo projeto e pela venda final.',
        C: 'eliminação da produção padronizada em favor de lotes artesanais personalizados.',
        D: 'descentralização das fábricas por meio de trabalho remoto em plataformas digitais.',
        E: 'redução drástica da produtividade industrial devido ao excesso de autonomia operária.'
      },
      correta: 'A',
      comentario: 'O núcleo do taylorismo-fordismo é a separação entre quem planeja/concebe (engenheiros e gerência) e quem apenas executa movimentos fragmentados na esteira, reduzindo a autonomia operária e elevando a padronização e a produtividade. B descreve o toyotismo (polivalência); C e D remetem ao artesanato e ao trabalho digital; E inverte os efeitos (a produtividade aumentou e a autonomia diminuiu).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Pesquisas domiciliares nacionais no Brasil monitoram o tempo médio semanal dedicado a afazeres domésticos e cuidados de pessoas (crianças, idosos ou enfermos), comparando homens e mulheres conforme sua inserção no mercado de trabalho:</p><table class="q-tab"><tr><th>Condição no mercado de trabalho</th><th>Homens (horas/semana)</th><th>Mulheres (horas/semana)</th></tr><tr><td>Ocupados (com trabalho remunerado)</td><td>11,0 h</td><td>18,5 h</td></tr><tr><td>Não ocupados (fora do trabalho remunerado)</td><td>12,6 h</td><td>24,0 h</td></tr><tr><td><b>Média geral</b></td><td><b>11,7 h</b></td><td><b>21,3 h</b></td></tr></table><p class="q-fonte">Dados representativos da série histórica PNAD Contínua / IBGE (Outras Formas de Trabalho).</p><p>A leitura sociológica dos dados apresentados evidencia a persistência da</p>',
      alternativas: {
        A: 'equidade plena na distribuição das tarefas reprodutivas entre casais ocupados.',
        B: 'substituição do trabalho doméstico feminino pela atuação exclusiva dos homens ocupados.',
        C: 'divisão sexual do trabalho que impõe sobrecarga e dupla jornada às mulheres.',
        D: 'incompatibilidade natural entre qualificação feminina e cargos no mercado formal.',
        E: 'extinção do trabalho de cuidado não remunerado com o avanço da urbanização.'
      },
      correta: 'C',
      comentario: 'A tabela mostra que, mesmo quando inseridas no mercado de trabalho remunerado (ocupadas), as mulheres dedicam 18,5 h semanais ao trabalho doméstico e de cuidado contra 11,0 h dos homens ocupados — quase o dobro na média geral. Isso evidencia a divisão sexual do trabalho e a dupla jornada feminina. A, B e E contradizem diretamente os números; D recorre a um determinismo biológico falso ("incompatibilidade natural").'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para reduzir custos fixos e ganhar velocidade diante das oscilações do mercado global, uma indústria de eletrodomésticos transferiu limpeza, segurança, logística e montagem de componentes eletrônicos para pequenas empresas prestadoras de serviços, mantendo em seu quadro próprio apenas o núcleo de gestão e marca. Embora os terceirizados trabalhem lado a lado no mesmo complexo industrial, recebem salários menores, têm maior rotatividade e pertencem a sindicatos fragmentados.</p><p>No contexto da reestruturação produtiva contemporânea, essa estratégia empresarial tende a provocar o(a)</p>',
      alternativas: {
        A: 'fortalecimento da negociação coletiva unificada de toda a categoria profissional.',
        B: 'retorno à fábrica verticalizada fordista com garantia de emprego vitalício.',
        C: 'equiparação imediata de benefícios trabalhistas entre contratantes e subcontratados.',
        D: 'supressão das metas de produtividade em benefício do ritmo artesanal.',
        E: 'precarização das relações laborais e diluição da capacidade de organização sindical.'
      },
      correta: 'E',
      comentario: 'A terceirização ampla, típica da acumulação flexível (toyotismo e reformas neoliberais), busca cortar custos fixos externalizando etapas produtivas, o que frequentemente resulta em menores salários, maior rotatividade (precarização) e fragmentação da representação sindical. A, B, C e D afirmam o contrário do processo descrito.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Nos últimos anos, caixas de supermercado, atendentes bancários e operadores de pedágio viram seus postos reduzidos de forma duradoura após a instalação de terminais de autoatendimento, aplicativos financeiros e cobrança eletrônica. Sem absorção equivalente em novos empregos formais com carteira assinada, parcela expressiva dessa força de trabalho migrou para vendas ambulantes, serviços esporádicos e atividades sem contribuição previdenciária.</p><p>O encadeamento descrito no texto articula, respectivamente, os fenômenos do(a)</p>',
      alternativas: {
        A: 'desemprego conjuntural e expansão do Estado de bem-estar social.',
        B: 'desemprego estrutural e ampliação da economia informal.',
        C: 'pleno emprego keynesiano e formalização da mão de obra urbana.',
        D: 'solidariedade mecânica e fortalecimento das corporações de ofício.',
        E: 'mais-valia absoluta e retração do setor de serviços contemporâneo.'
      },
      correta: 'B',
      comentario: 'A eliminação permanente de postos por automação e novas tecnologias caracteriza o desemprego estrutural (diferente do conjuntural, que é passageiro em recessões). A migração para vendas ambulantes e serviços sem carteira assinada nem previdência caracteriza a ampliação da economia informal. A troca estrutural por conjuntural e cita expansão do bem-estar social; C, D e E são incompatíveis com o cenário.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Estudos recentes da Sociologia do Trabalho sobre o capitalismo de plataforma observam que o controle sobre trabalhadores digitais já não depende de um supervisor presencial vigiando a linha de montagem. Em seu lugar, combinam-se dois mecanismos: de um lado, a "gamificação" — bônus por metas, rankings e notificações que estimulam o indivíduo a competir consigo mesmo —; de outro, a internalização do discurso de que cada trabalhador é uma "empresa de si mesmo", responsável exclusivo por seu sucesso ou fracasso.</p><p>Na análise crítica mencionada, a combinação desses dois mecanismos opera para</p>',
      alternativas: {
        A: 'assegurar ao trabalhador controle coletivo sobre os algoritmos que definem sua remuneração.',
        B: 'reduzir a intensidade das jornadas ao substituir a busca por lucro pelo lazer digital.',
        C: 'eliminar a subordinação capitalista ao transformar o prestador de serviço em acionista.',
        D: 'capturar a subjetividade do trabalhador e naturalizar a autoexploração sob aparência de autonomia.',
        E: 'restabelecer os direitos trabalhistas clássicos por meio da concorrência individual por metas.'
      },
      correta: 'D',
      comentario: 'O conceito sociológico (trabalhado por autores como Ricardo Antunes, Giovanni Alves e Byung-Chul Han / Ludmila Abílio) mostra que a gestão por metas gamificadas somada à ideologia do "empreendedor de si mesmo" captura a subjetividade do trabalhador: ele se submete a jornadas exaustivas e se culpa pelo cansaço ou baixa renda (autoexploração), ocultando a relação de subordinação sob a aparência de liberdade. A, B, C e E descrevem ilusões desmentidas pela análise crítica.'
    }
  ]
};
