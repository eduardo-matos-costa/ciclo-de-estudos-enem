/* Missão · Biologia 01 · Citologia, bioquímica celular e histologia
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-01'] = {
  id: 'bio-01',
  materia: 'bio',
  titulo: 'Citologia, bioquímica celular e histologia',
  gancho: 'Antes de entender um órgão ou uma doença, olhe para a célula: membrana decide quem entra, organela executa e tecido divide o trabalho.',
  minutos: 40,

  abertura: {
    incidencia: '14,2% de Biologia (Nota 5/10 · Base TRI): 2 a 3 questões diretas por edição e base para Bioenergética, Fisiologia e Genética',
    porque: 'A prova quase nunca pede para você decorar o desenho isolado de uma célula. O ENEM usa contextos do cotidiano e da saúde — carne-seca conservada no sal, febre alta desnaturando enzimas, hepatócitos metabolizando álcool, antibióticos ou cicatrização de tecidos — para cobrar a lógica funcional de moléculas, membranas, organelas e tecidos.',
    estudar: [
      'Água, sais minerais essenciais e funções de carboidratos, lipídios, proteínas e vitaminas',
      'Enzimas: especificidade, temperatura/pH ótimos e desnaturação proteica',
      'Membrana plasmática e transportes: difusão, osmose (animal × vegetal) e bomba de Na⁺/K⁺',
      'Organelas citoplasmáticas (rota secretora, lisossomos, peroxissomos, mitocôndrias e endossimbiose)',
      'Os quatro tecidos animais básicos: epitelial, conjuntivo, muscular e nervoso'
    ],
    formulas: [
      ['Osmose: Hipo → Hiper', 'a água sempre atravessa a membrana para o lado mais concentrado em solutos'],
      ['Bomba Na⁺/K⁺', 'transporte ativo (gasta ATP): joga 3 Na⁺ para fora e traz 2 K⁺ para dentro'],
      ['Rota secretora', 'RER (sintetiza) → Complexo de Golgi (empacota) → Vesículas → Exocitose'],
      ['Desnaturação', 'calor ou pH extremo altera a forma 3D da proteína sem quebrar ligações peptídicas'],
      ['Epitélio × Conjuntivo', 'epitélio tem células coladas e é avascular; conjuntivo tem muita matriz e nutre o epitélio']
    ],
    napratica: 'Questões de osmose (sal na salada, charque, hemácia em soro) e de organelas (qual estrutura predomina em cada célula especializada) são pontos seguros de Base TRI.'
  },

  teoria: [
    {
      titulo: 'Bioquímica celular: água, sais e moléculas orgânicas',
      html: '<p>A <b>água</b> é o componente mais abundante das células. Por ser polar e formar ligações de hidrogênio, atua como solvente universal das reações metabólicas, possui <b>alto calor específico</b> (evita variações bruscas de temperatura corporal) e apresenta coesão e adesão (capilaridade no transporte de seiva nas plantas).</p>' +
        '<p><b>Sais minerais que caem em contexto:</b> <b>Ferro (Fe)</b> compõe a hemoglobina (falta causa anemia ferropriva); <b>Cálcio (Ca)</b> atua em ossos, contração muscular e coagulação; <b>Magnésio (Mg)</b> está no centro da clorofila; <b>Iodo (I)</b> integra os hormônios da tireoide (T3/T4); <b>Fosfato (PO₄³⁻)</b> forma ATP, DNA e fosfolipídios; <b>Sódio e Potássio (Na⁺/K⁺)</b> sustentam o impulso nervoso.</p>' +
        '<table class="tab"><tr><th>Composto orgânico</th><th>Monômero / Unidade</th><th>Funções principais</th></tr>' +
        '<tr><td><b>Carboidratos</b></td><td>Monossacarídeos (glicose)</td><td>Energia rápida; reserva (amido em plantas, glicogênio em animais); estrutural (celulose, quitina)</td></tr>' +
        '<tr><td><b>Lipídios</b></td><td>Ácidos graxos + álcool (ex.: glicerol)</td><td>Reserva energética densa, isolante térmico, bicamada das membranas (fosfolipídios), hormônios esteroides</td></tr>' +
        '<tr><td><b>Proteínas</b></td><td>Aminoácidos (ligação peptídica)</td><td>Enzimas (catalisadores), anticorpos, transporte (hemoglobina), contração (actina/miosina), estrutura (colágeno)</td></tr>' +
        '<tr><td><b>Ácidos nucleicos</b></td><td>Nucleotídeos</td><td>Armazenamento (DNA) e expressão (RNA) da informação genética</td></tr></table>' +
        '<div class="exemplo"><b>Enzimas e desnaturação:</b> enzimas são catalisadores proteicos que diminuem a energia de ativação sem serem consumidas. Cada enzima tem temperatura e pH ótimos (pepsina no estômago ≈ pH 2; tripsina no intestino ≈ pH 8). Calor excessivo ou pH extremo rompe interações fracas e desfaz a estrutura tridimensional (<b>desnaturação</b>), inutilizando o sítio ativo sem quebrar a sequência primária de aminoácidos.</div>',
      guarde: 'Vitaminas não fornecem energia nem formam massa estrutural: atuam como coenzimas reguladoras. Hidrossolúveis (B e C) saem fácil na urina; lipossolúveis (A, D, E, K) acumulam-se no tecido adiposo e fígado.'
    },
    {
      titulo: 'Membrana plasmática, transporte e organelas',
      html: '<p>A membrana segue o <b>modelo mosaico fluido</b>: uma bicamada de fosfolipídios (anfipáticos: cabeças polares voltadas para a água e caudas apolares voltadas para o interior) atravessada por proteínas de transporte e reconhecimento (glicocálix).</p>' +
        '<ul><li><b>Transporte passivo (sem gasto de ATP, a favor do gradiente):</b> <i>difusão simples</i> (gases O₂ e CO₂, moléculas apolares), <i>difusão facilitada</i> (via proteínas canais/carreadoras, como a glicose) e <b>osmose</b> (passagem de <b>água</b> do meio hipotônico para o hipertônico).</li>' +
        '<li><b>Osmose na prática:</b> em meio hipotônico, a célula animal (hemácia) incha e pode romper (<b>hemólise</b>); a célula vegetal apenas fica <b>túrgida</b>, protegida pela parede celular de celulose. Em meio hipertônico, ambas perdem água (hemácia murcha/crena; vegetal sofre <b>plasmólise</b>).</li>' +
        '<li><b>Transporte ativo (com gasto de ATP, contra o gradiente):</b> a <b>bomba de Na⁺/K⁺</b> expulsa 3 Na⁺ e internaliza 2 K⁺, mantendo o potencial elétrico de repouso e o equilíbrio osmótico celular.</li></ul>' +
        '<table class="tab"><tr><th>Organela</th><th>Função-chave para o ENEM</th><th>Célula onde é abundante</th></tr>' +
        '<tr><td><b>Ribossomo</b></td><td>Síntese de proteínas (única organela presente também em procariontes)</td><td>Todas as células ativas</td></tr>' +
        '<tr><td><b>Retículo Rugoso (RER)</b></td><td>Síntese de proteínas de exportação e de membrana</td><td>Células do pâncreas, plasmócitos</td></tr>' +
        '<tr><td><b>Retículo Liso (REL)</b></td><td>Síntese de lipídios, <b>desintoxicação</b> (álcool/fármacos) e estoque de Ca²⁺</td><td>Hepatócitos (fígado), gônadas</td></tr>' +
        '<tr><td><b>Complexo de Golgi</b></td><td>Modificação, empacotamento, secreção; forma lisossomos e acrossomo</td><td>Células glandulares secretoras</td></tr>' +
        '<tr><td><b>Lisossomo</b></td><td>Digestão intracelular (heterofagia e autofagia) em pH ácido (~5)</td><td>Macrófagos e neutrófilos</td></tr>' +
        '<tr><td><b>Peroxissomo</b></td><td>Oxidação de ácidos graxos e degradação de H₂O₂ pela enzima <b>catalase</b></td><td>Hepatócitos e células renais</td></tr>' +
        '<tr><td><b>Mitocôndria / Cloroplasto</b></td><td>Respiração celular (ATP) / Fotossíntese; dupla membrana e DNA circular próprio</td><td>Musculares, espermatozoides / folhas</td></tr></table>',
      guarde: 'Teoria endossimbiótica: mitocôndrias e cloroplastos têm dupla membrana, DNA circular próprio, ribossomos 70S e se autoduplicam — indícios de origem bacteriana ancestral.'
    },
    {
      titulo: 'Histologia animal: os 4 tecidos básicos',
      html: '<p>Em organismos multicelulares, células semelhantes diferenciam-se para cumprir funções específicas — embora carreguem o <b>mesmo DNA</b>, expressam genes diferentes. Os tecidos animais dividem-se em quatro grandes grupos:</p>' +
        '<table class="tab"><tr><th>Tecido</th><th>Características estruturais</th><th>Exemplos e funções</th></tr>' +
        '<tr><td><b>Epitelial</b></td><td>Células muito unidas (justapostas), pouquíssima matriz extracelular, <b>avascular</b> (nutrido por difusão pelo conjuntivo)</td><td>Revestimento (epiderme, mucosas com microvilosidades) e secreção (glândulas exócrinas com ducto; endócrinas lançam hormônios no sangue)</td></tr>' +
        '<tr><td><b>Conjuntivo</b></td><td>Células afastadas e <b>abundante matriz extracelular</b> (fibras colágenas/elásticas); em geral vascularizado (<b>exceção: cartilagem é avascular</b>)</td><td>Frouxo, denso (tendões), adiposo (reserva/isolamento), cartilaginoso, ósseo e sanguíneo</td></tr>' +
        '<tr><td><b>Muscular</b></td><td>Células alongadas (miócitos) ricas em actina, miosina e mitocôndrias</td><td>Estriado esquelético (voluntário, rápido), estriado cardíaco (involuntário, discos intercalares) e liso (involuntário, lento, vísceras e vasos)</td></tr>' +
        '<tr><td><b>Nervoso</b></td><td><b>Neurônios</b> (impulso unidirecional: dendrito → corpo celular → axônio) + células da glia</td><td>Recepção, integração e condução elétrica; bainha de mielina acelera a condução (saltatória)</td></tr></table>' +
        '<div class="exemplo"><b>Detalhe de prova sobre cartilagem e pele:</b> a cartilagem articular (joelho, orelha) não possui vasos sanguíneos nem nervos — por isso lesões cartilaginosas regeneram-se muito mal. Na pele, a <b>epiderme</b> é epitelial e avascular (com queratina impermeabilizante), enquanto a <b>derme</b> é conjuntiva, vascularizada e inervada.</div>',
      guarde: 'Avascular + células coladas = epitélio. Avascular + muita matriz rígida flexível = cartilagem (tipo de conjuntivo). Contração involuntária sem estrias = músculo liso.'
    }
  ],

  dica: {
    itens: [
      ['Osmose: olhe onde está o soluto', 'O sal ou o açúcar "puxa" a água. Colocou sal na salada ou na carne? O meio externo ficou hipertônico, a água sai das células e elas murcham (plasmolisam).'],
      ['Procarionte × Eucarionte sem erro', 'Bactéria (procarionte) não tem núcleo nem organelas membranosas, mas TEM membrana plasmática, citoplasma, DNA circular e <b>ribossomos</b>.'],
      ['Catalase = peroxissomo, não lisossomo', 'Água oxigenada (H₂O₂) borbulhando num ferimento é ação da enzima catalase dos peroxissomos decompondo H₂O₂ em água e O₂.'],
      ['Diferenciação celular não muda o DNA', 'Um neurônio e uma célula muscular da mesma pessoa têm o mesmo genoma; o que muda é o conjunto de genes ativados (expressão gênica diferencial).']
    ],
    mnemonico: 'Água corre para o sal; proteína nasce no RER, veste-se no Golgi.',
    mnemonicoNota: 'Duas regras que resolvem metade das questões de Citologia: sentido da osmose (hipo → hiper) e rota de secreção celular.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>O preparo tradicional da carne-seca (charque) consiste em cobrir mantas de carne bovina com grandes quantidades de cloreto de sódio (sal de cozinha) e expô-las à secagem. Esse método milenar permite armazenar o alimento em temperatura ambiente por meses sem que ocorra deterioração rápida por bactérias e fungos decompositores.</p><p>O principal mecanismo celular responsável pela ação conservante do sal nesse processo é a</p>',
        alternativas: {
          A: 'difusão facilitada de proteínas bacterianas para fora das células do alimento.',
          B: 'inativação exclusiva das mitocôndrias presentes nas células das bactérias.',
          C: 'desidratação dos microrganismos por osmose diante do meio externo hipertônico.',
          D: 'absorção excessiva de água pelas bactérias até a ruptura de sua parede celular.',
          E: 'conversão do cloreto de sódio em antibiótico natural pelas células musculares.'
        },
        correta: 'C'
      },
      passos: [
        'Identifique a tonicidade do meio: sal em excesso na superfície da carne cria um meio altamente <b>hipertônico</b>.',
        'Lembre o sentido da osmose: a água atravessa a membrana sempre do meio menos concentrado (interior dos microrganismos) para o mais concentrado (sal externo).',
        'Sem água livre suficiente no citoplasma, as enzimas bacterianas param de funcionar e os decompositores não conseguem se multiplicar (C).',
        'Pegadinha clássica na B: bactérias são procariontes e nem possuem mitocôndrias!'
      ],
      atalho: 'Salga de carnes e compotas com muito açúcar funcionam pelo mesmo princípio físico-biológico: meio hipertônico → perda de água por osmose.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Células acinosas do pâncreas exócrino produzem e liberam grandes quantidades de enzimas digestivas (como amilase e tripsina) no ducto pancreático após uma refeição. Para rastrear o percurso intracelular dessas enzimas, pesquisadores forneceram aminoácidos marcados radioativamente a essas células e acompanharam o sinal ao longo do tempo.</p><p>A sequência cronológica correta de organelas em que o sinal radioativo será detectado até a liberação das enzimas é:</p>',
        alternativas: {
          A: 'Retículo endoplasmático rugoso → Complexo de Golgi → Vesículas de secreção.',
          B: 'Retículo endoplasmático liso → Peroxissomos → Lisossomos.',
          C: 'Mitocôndrias → Retículo endoplasmático liso → Núcleo celular.',
          D: 'Complexo de Golgi → Ribossomos livres → Retículo endoplasmático rugoso.',
          E: 'Lisossomos → Complexo de Golgi → Retículo endoplasmático rugoso.'
        },
        correta: 'A'
      },
      passos: [
        'Qual é a natureza química das enzimas digestivas? <b>Proteínas</b> (feitas a partir dos aminoácidos marcados).',
        'Qual é o destino delas? <b>Exportação</b> (secreção para fora da célula, no ducto pancreático).',
        'Proteínas de exportação são sintetizadas nos ribossomos aderidos ao <b>Retículo Endoplasmático Rugoso (RER)</b>, enviadas ao <b>Complexo de Golgi</b> (modificação e empacotamento) e transportadas em <b>vesículas de secreção</b> até a membrana (exocitose).'
      ],
      atalho: 'Aminoácido marcado + proteína secretada = sempre RER → Golgi → Vesículas secretoras.'
    }
  ],

  pegadinhas: [
    ['Achar que célula vegetal estoura em água destilada', 'A hemácia (animal) sofre hemólise em meio hipotônico porque só tem membrana plasmática. A célula vegetal possui parede celular rígida de celulose que resiste à pressão de turgor: ela fica túrgida, mas não rompe.'],
    ['Confundir desnaturação com hidrólise proteica', 'Desnaturação (por febre alta ou pH extremo) desfaz a conformação 3D (estruturas secundária/terciária), mas preserva as ligações peptídicas (estrutura primária). Quem rompe ligações peptídicas é a hidrólise enzimática na digestão.'],
    ['Dizer que a bomba de Na⁺/K⁺ é transporte passivo por envolver íons pequenos', 'O critério entre passivo e ativo não é o tamanho da partícula, mas sim o sentido do gradiente e o gasto de ATP. A bomba movimenta Na⁺ e K⁺ contra seus gradientes usando energia da hidrólise de ATP: é transporte ativo.'],
    ['Acreditar que o tecido epitelial sangra sozinho num arranhão superficial', 'Epitélio é avascular. Se um corte sangra, significa que a lesão ultrapassou a epiderme (epitelial) e atingiu a derme (tecido conjuntivo vascularizado).']
  ],
  checagem: [
    'A substância atravessa a membrana a favor do gradiente (passivo) ou contra o gradiente com ATP (ativo)?',
    'Na osmose, qual meio é hipertônico (mais soluto) e para que lado a água se move?',
    'A célula do enunciado sintetiza proteína (RER), lipídio/desintoxica (REL), secreta (Golgi) ou digere (lisossomo)?',
    'O tecido citado tem células coladas e sem vasos (epitelial) ou matriz abundante (conjuntivo)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em situações clínicas graves, uma febre persistente acima de 41 °C representa risco imediato de danos neurológicos e falência metabólica, exigindo intervenção rápida para reduzir a temperatura corporal. Esse risco está diretamente relacionado ao comportamento das enzimas que controlam as reações bioquímicas celulares.</p><p>O comprometimento metabólico provocado pelo superaquecimento corporal ocorre porque a elevação extrema da temperatura promove a</p>',
      alternativas: {
        A: 'quebra das ligações peptídicas, transformando todas as enzimas em glicose.',
        B: 'alteração da estrutura tridimensional das enzimas, inutilizando seu sítio ativo.',
        C: 'conversão permanente das proteínas celulares em lipídios de reserva.',
        D: 'aceleração ilimitada das reações enzimáticas sem perda de especificidade.',
        E: 'substituição dos aminoácidos essenciais no DNA durante a respiração celular.'
      },
      correta: 'B',
      comentario: 'A atividade enzimática cresce com a temperatura apenas até um valor ótimo (cerca de 37 °C em humanos). Acima desse limite, a agitação térmica rompe ligações de hidrogênio e interações fracas que mantêm a estrutura tridimensional da proteína (desnaturação), deformando o sítio ativo e impedindo o encaixe do substrato. A desnaturação não quebra ligações peptídicas nem transforma proteína em carboidrato ou lipídio (refutando A e C).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma aula prática de microscopia, um estudante colocou amostras separadas de hemácias humanas e de células da folha de elódea (planta aquática) em lâminas contendo água destilada. Após alguns minutos de observação, constatou que as hemácias haviam se rompido, enquanto as células vegetais estavam aumentadas de volume, porém intactas.</p><p>A diferença no comportamento final dos dois tipos celulares em água destilada deve-se, respectivamente, à entrada de água por osmose e à presença, nas células vegetais, de</p>',
      alternativas: {
        A: 'membrana plasmática impermeável à passagem de água.',
        B: 'cloroplastos capazes de consumir toda a água absorvida.',
        C: 'bombas de sódio e potássio que expulsam o excesso de solutos.',
        D: 'parede celular de celulose resistente à pressão de turgor.',
        E: 'lisossomos especializados em degradar o excesso de solvente.'
      },
      correta: 'D',
      comentario: 'Água destilada é um meio fortemente hipotônico em relação ao citoplasma de ambas as células; portanto, a água entra por osmose nas duas. Sem envoltório rígido, a hemácia incha até estourar (hemólise). Já a célula vegetal possui parede celular de celulose externa à membrana plasmática, cuja resistência mecânica equilibra a entrada de água (estado túrgido) e impede a ruptura celular.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>A estrutura interna de cada tipo celular especializado reflete diretamente sua principal função metabólica. O quadro a seguir compara a abundância relativa de quatro organelas em diferentes células humanas adultas:</p>' +
        '<table class="q-tab"><tr><th>Célula</th><th>RER</th><th>REL</th><th>Lisossomos</th><th>Mitocôndrias</th></tr>' +
        '<tr><td>I</td><td>+++</td><td>+</td><td>+</td><td>++</td></tr>' +
        '<tr><td>II</td><td>+</td><td>+</td><td>+++</td><td>++</td></tr>' +
        '<tr><td>III</td><td>+</td><td>+</td><td>+</td><td>+++</td></tr>' +
        '<tr><td>IV</td><td>++</td><td>+++</td><td>+</td><td>++</td></tr>' +
        '<tr><td>V</td><td>+++</td><td>+</td><td>++</td><td>+</td></tr></table>' +
        '<p class="q-fonte">Legenda: (+) baixa abundância; (++) média abundância; (+++) abundância muito elevada.</p>' +
        '<p>Um paciente faz uso contínuo de medicamentos metabolizados no fígado, o que induz adaptações morfológicas nos hepatócitos para aumentar a capacidade de inativação química desses compostos. No quadro, o perfil que melhor representa esse hepatócito adaptado é o da célula</p>',
      alternativas: {
        A: 'I, pois a desintoxicação de fármacos ocorre exclusivamente nos ribossomos do RER.',
        B: 'II, pois a neutralização de medicamentos depende da fagocitose lisossomal.',
        C: 'III, pois a metabolização de substâncias tóxicas é feita somente nas cristas mitocondriais.',
        D: 'V, pois o RER e os lisossomos degradam diretamente o álcool e os lipídios hepáticos.',
        E: 'IV, pois o retículo endoplasmático liso concentra enzimas ligadas à desintoxicação celular.'
      },
      correta: 'E',
      comentario: 'O retículo endoplasmático liso (REL) dos hepatócitos contém enzimas (como as da família citocromo P450) que modificam substâncias lipossolúveis tóxicas — álcool, barbitúricos e diversos medicamentos — tornando-as mais hidrossolúveis para excreção renal. Por isso, o uso crônico de fármacos estimula a proliferação do REL (perfil IV, único com +++ em REL). Para revisão: I corresponde a célula secretora de proteínas (plasmócito/pâncreas), II a fagócito (macrófago) e III a célula muscular cardíaca.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>A ouabaína é uma substância de origem vegetal historicamente utilizada em pontas de flechas e estudada na farmacologia por atuar como inibidor específico da bomba de sódio e potássio (Na⁺/K⁺-ATPase) presente na membrana plasmática de células animais, como neurônios e fibras cardíacas.</p><p>Ao bloquear o funcionamento dessa proteína de membrana, a ouabaína compromete diretamente o</p>',
      alternativas: {
        A: 'transporte ativo de íons contra seus gradientes de concentração, dependente de ATP.',
        B: 'processo passivo de difusão simples dos gases respiratórios pela bicamada lipídica.',
        C: 'movimento espontâneo de água por osmose a favor do gradiente osmótico.',
        D: 'empacotamento de neurotransmissores realizado no interior do complexo de Golgi.',
        E: 'englobamento de partículas sólidas por fagocitose sem gasto energético.'
      },
      correta: 'A',
      comentario: 'A bomba de Na⁺/K⁺-ATPase é o exemplo clássico de transporte ativo primário: utiliza a energia liberada pela hidrólise de ATP para bombear 3 íons Na⁺ para fora da célula e 2 íons K⁺ para dentro, ambos contra seus respectivos gradientes eletroquímicos. Sem essa bomba, neurônios e células cardíacas perdem o gradiente iônico necessário à geração e propagação de potenciais de ação. Difusão simples (B) e osmose (C) são processos passivos e não dependem da Na⁺/K⁺-ATPase.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Lesões traumáticas na cartilagem articular do joelho são um desafio recorrente na medicina esportiva: diferentemente de fraturas ósseas ou cortes na derme, fissuras na cartilagem hialina raramente cicatrizam de forma espontânea, podendo evoluir para desgaste crônico da articulação.</p><p>Do ponto de vista histológico, a baixíssima capacidade de regeneração desse tipo específico de tecido conjuntivo está associada principalmente ao fato de ele ser</p>',
      alternativas: {
        A: 'constituído por células justapostas sem matriz extracelular, o que impede a mitose.',
        B: 'formado por fibras musculares estriadas incapazes de sintetizar colágeno.',
        C: 'desprovido de vasos sanguíneos, apresentando nutrição por difusão e baixa atividade metabólica.',
        D: 'revestido por camada espessa de queratina impermeável a nutrientes e oxigênio.',
        E: 'composto por neurônios mielinizados que perdem a capacidade de divisão após o nascimento.'
      },
      correta: 'C',
      comentario: 'O tecido cartilaginoso é uma variedade especializada de tecido conjuntivo rica em matriz extracelular (colágeno e proteoglicanos), porém excepcionalmente <b>avascular</b> e não inervada. Seus condrócitos recebem oxigênio e nutrientes lentamente por difusão (via pericôndrio ou líquido sinovial) e mantêm taxa metabólica e proliferativa muito baixa, dificultando o reparo de lesões. A alternativa A descreve o tecido epitelial; a B confunde com tecido muscular; a D descreve a epiderme; a E descreve o tecido nervoso.'
    }
  ]
};
