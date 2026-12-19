/* Missão · Biologia 03 · Evolução e especiação
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-03'] = {
  id: 'bio-03',
  materia: 'bio',
  titulo: 'Evolução e especiação',
  gancho: 'O ambiente não cria a característica para salvar o indivíduo; ele apenas filtra quem já nasceu diferente.',
  minutos: 35,

  abertura: {
    incidencia: '6,5% das questões de Biologia no ENEM (Nota 6/10 · Núcleo) — 1 a 2 questões diretas por prova, além de embasar questões de microbiologia, ecologia e genética',
    porque: 'O grande alvo do ENEM em evolução é testar se o estudante superou o senso comum lamarckista ("o ser vivo mudou porque precisava"). A banca repete três contextos de ouro: resistência de bactérias a antibióticos (ou de insetos a pesticidas), distinção entre homologia e analogia em animais/plantas e a sequência de eventos que origina novas espécies (especiação) ou define parentesco em árvores filogenéticas.',
    estudar: [
      'Lamarck vs. Darwin vs. Neodarwinismo (Teoria Sintética da Evolução)',
      'Seleção natural na prática: resistência bacteriana a antibióticos e melanismo industrial',
      'Deriva genética: efeito gargalo e efeito fundador em populações pequenas',
      'Irradiação adaptativa (órgãos homólogos) vs. convergência adaptativa (órgãos análogos)',
      'Especiação alopátrica, isolamento reprodutivo e leitura de parentesco evolutivo (cladogramas)'
    ],
    formulas: [
      ['Lamarck (refutado)', 'necessidade ambiental → uso e desuso → herança dos caracteres adquiridos'],
      ['Darwin', 'variação preexistente na população + seleção natural (reprodução diferencial)'],
      ['Neodarwinismo', 'mutação e recombinação criam variação; seleção natural e deriva mudam frequências'],
      ['Homólogos vs. Análogos', 'mesmo ancestral (irradiação adaptativa) vs. origens distintas e mesma função (convergência)'],
      ['Especiação alopátrica', 'barreira geográfica → fim do fluxo gênico → divergência → isolamento reprodutivo']
    ],
    napratica: 'Sempre que uma alternativa disser que a bactéria "se acostumou", "desenvolveu resistência para sobreviver" ou "sofreu mutação induzida pelo antibiótico", desconfie imediatamente: é a pegadinha lamarckista clássica.'
  },

  teoria: [
    {
      titulo: 'Lamarck, Darwin e o Neodarwinismo: quem muda o quê?',
      html: '<p>Para o ENEM, a diferença entre as teorias evolutivas está em <b>onde nasce a variação</b> e <b>qual é o papel do ambiente</b>.</p>' +
        '<table class="tab"><tr><th>Teoria</th><th>Origem da variação</th><th>Papel do ambiente</th><th>Status científico</th></tr>' +
        '<tr><td><b>Lamarckismo</b></td><td>Uso e desuso de órgãos diante de uma necessidade do indivíduo</td><td><b>Induz</b> a mudança no indivíduo, que passaria o traço adquirido aos filhos</td><td>Refutado (mudanças somáticas não alteram o DNA dos gametas)</td></tr>' +
        '<tr><td><b>Darwinismo</b></td><td>Já existe na população (Darwin ainda não conhecia a genética)</td><td><b>Seleciona</b> os indivíduos com características mais vantajosas (mais descendentes)</td><td>Base da biologia moderna</td></tr>' +
        '<tr><td><b>Neodarwinismo (Síntese Moderna)</b></td><td><b>Mutação gênica/cromossômica</b> (ao acaso) e <b>recombinação gênica</b> (meiose/fecundação)</td><td>Atua via seleção natural sobre as frequências alélicas da população (além de deriva e migração)</td><td>Modelo atual vigente</td></tr></table>' +
        '<div class="exemplo"><b>Clássico absoluto do ENEM — Resistência a antibióticos:</b> numa população de milhões de bactérias, algumas já possuem, <b>antes</b> do contato com o remédio, mutações aleatórias (ou plasmídeos) que conferem resistência. O antibiótico <b>não cria</b> a resistência: ele elimina as bactérias sensíveis e <b>seleciona</b> as resistentes, que se multiplicam sem competição e passam a dominar a população.</div>',
      guarde: 'Mutação ocorre ao acaso, antes da pressão ambiental. O ambiente não ensina nem induz adaptação; ele seleciona quem já tinha vantagem.'
    },
    {
      titulo: 'Seleção natural, deriva genética, homologia e convergência',
      html: '<p>Além da <b>seleção natural</b> (processo não aleatório que aumenta a frequência de alelos vantajosos naquele ambiente), existe a <b>deriva genética</b>: mudança <b>aleatória</b> nas frequências alélicas causada pelo acaso (acidentes, desastres ou migração de poucos indivíduos). Ela é muito intensa em <b>populações pequenas</b> e aparece em dois casos famosos:</p>' +
        '<ul><li><b>Efeito gargalo:</b> um evento drástico (incêndio, caça, epidemia) reduz drasticamente a população; os sobreviventes carregam apenas uma amostra aleatória da variabilidade original.</li>' +
        '<li><b>Efeito fundador:</b> poucos indivíduos colonizam uma nova ilha ou território, levando apenas uma fração dos alelos da população de origem.</li></ul>' +
        '<p>Ao comparar estruturas de espécies diferentes, o ENEM testa se você distingue <b>parentesco evolutivo</b> de <b>semelhança funcional</b>:</p>' +
        '<table class="tab"><tr><th>Critério</th><th>Órgãos homólogos</th><th>Órgãos análogos</th></tr>' +
        '<tr><td><b>Origem evolutiva / embrionária</b></td><td><b>Mesma</b> (ancestral comum)</td><td><b>Diferente</b> (ancestrais distantes)</td></tr>' +
        '<tr><td><b>Função atual</b></td><td>Pode ser igual ou diferente</td><td><b>Semelhante</b></td></tr>' +
        '<tr><td><b>Processo evolutivo</b></td><td><b>Irradiação (divergência) adaptativa</b></td><td><b>Convergência adaptativa</b></td></tr>' +
        '<tr><td><b>Exemplos clássicos</b></td><td>Braço humano, asa de morcego e nadadeira de baleia</td><td>Asa de inseto e asa de ave; corpo fusiforme de tubarão e golfinho; espinhos de cactos e eufórbias</td></tr></table>',
      guarde: 'Homologia = mesma origem (ancestral comum, irradiação). Analogia = mesma função com origens diferentes (pressão ambiental parecida, convergência).'
    },
    {
      titulo: 'Especiação e leitura de parentesco evolutivo',
      html: '<p>Pelo conceito biológico, duas populações pertencem a <b>espécies diferentes</b> quando estão em <b>isolamento reprodutivo</b> — não cruzam na natureza ou não geram descendentes férteis (barreiras pré-zigóticas, como rituais de corte e épocas diferentes, ou pós-zigóticas, como híbridos estéreis).</p>' +
        '<p>O mecanismo mais cobrado no ENEM é a <b>especiação alopátrica</b> (com barreira geográfica):</p>' +
        '<ol><li>Uma população ancestral é dividida por uma <b>barreira geográfica</b> (soerguimento de montanha, abertura de rio, elevação do nível do mar), interrompendo o <b>fluxo gênico</b>.</li>' +
        '<li>Separadas, as duas subpopulações acumulam <b>mutações independentes</b> e sofrem pressões distintas de seleção natural e deriva genética.</li>' +
        '<li>Após muitas gerações, as diferenças genéticas tornam-se tão grandes que surge o <b>isolamento reprodutivo</b>: mesmo se a barreira desaparecer depois, elas não voltam a se misturar.</li></ol>' +
        '<div class="alerta"><b>Como ler parentesco evolutivo (cladística):</b> o grau de parentesco entre duas espécies é medido por quão <b>recente é o ancestral comum exclusivo</b> (evidenciado por <b>novidades evolutivas compartilhadas — sinapomorfias</b>), e nunca por "aparência externa" ou por estarem faltando a mesma característica. Exemplo: jacarés são mais aparentados às aves (e aos mamíferos, como amniotas) do que aos sapos, embora jacarés e sapos não tenham penas nem pelos.</div>',
      guarde: 'Isolamento geográfico inicia a especiação alopátrica, mas é o isolamento reprodutivo que confirma duas espécies distintas. Parentesco = ancestral comum mais recente.'
    }
  ],

  dica: {
    itens: [
      ['Radar antilamarckista', 'Cortou alternativa com "para se adaptar", "a fim de sobreviver", "porque precisou" ou "o remédio causou a mutação"? Você acabou de eliminar a pegadinha principal de 80% das questões de evolução.'],
      ['Evolução não tem meta nem "mais evoluído"', 'Todas as espécies vivas hoje tiveram o mesmo tempo de evolução desde o ancestral comum. Uma bactéria não é "menos evoluída" que um humano; cada uma está adaptada ao seu nicho.'],
      ['Teste rápido de homologia vs. analogia', 'Pergunte: "o esqueleto/origem embrionária é o mesmo?" Asa de morcego e braço humano têm úmero, rádio e ulna → homólogos. Asa de borboleta (quitina) e asa de ave (ossos) → análogos.'],
      ['Cladograma sem ilusão de ótica', 'Nunca leia parentesco pela distância entre as pontas; procure o caráter derivado (novidade evolutiva) compartilhado exclusivamente por dois grupos.']
    ],
    mnemonico: 'Mutação cria ao acaso; seleção filtra no ambiente; deriva sorteia no pequeno.',
    mnemonicoNota: 'Três verbos que impedem qualquer confusão entre origem da variabilidade, adaptação e acaso populacional.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em uma campanha de combate à dengue, um município aplicou o mesmo inseticida químico durante cinco anos consecutivos para controlar o mosquito <i>Aedes aegypti</i>. No primeiro ano, a mortalidade dos mosquitos foi superior a 95%, mas no quinto ano o produto passou a eliminar menos de 20% dos insetos tratados.</p><p>À luz da Teoria Sintética da Evolução, a perda de eficácia do inseticida deve-se ao fato de que o produto</p>',
        alternativas: {
          A: 'induziu mutações direcionadas no DNA dos mosquitos para que desenvolvessem enzimas capazes de degradar o veneno.',
          B: 'estimulou os mosquitos sobreviventes a se acostumarem fisiologicamente ao composto e transmitirem esse hábito às larvas.',
          C: 'eliminou os alelos favoráveis à reprodução, impedindo a variabilidade genética da população de mosquitos.',
          D: 'atuou como agente seletivo, eliminando os insetos sensíveis e favorecendo a reprodução daqueles que já portavam mutações de resistência.',
          E: 'promoveu deriva genética ao transformar aleatoriamente mosquitos sensíveis em mosquitos resistentes durante a exposição.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o padrão clássico: aplicação repetida de agente químico (antibiótico, inseticida ou herbicida) seguida de queda de eficácia.',
        'Aplique o Neodarwinismo: a variação (alelos de resistência originados por mutações aleatórias) <b>já existia</b> em baixa frequência na população antes do inseticida.',
        'Ao matar os sensíveis, o inseticida <b>seleciona</b> os resistentes, que sobrevivem, reproduzem-se e passam seus alelos de resistência às gerações seguintes.',
        'Descarte A (mutação não é direcionada pelo veneno) e B (lamarckismo: hábito/acostumamento não é herdado).'
      ],
      atalho: 'Veneno ou antibiótico nunca "ensina" nem "induz mutação específica": sempre <b>seleciona resistentes pré-existentes</b>.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Cactáceas nativas das regiões áridas das Américas e eufórbias suculentas dos desertos africanos pertencem a famílias botânicas evolutivamente distantes, cujos ancestrais não apresentavam espinhos nem caules carnosos. Apesar disso, ambos os grupos exibem hoje caules verdes armazenadores de água, folhas transformadas em espinhos e cutícula espessa.</p><p>A semelhança morfofisiológica entre esses dois grupos vegetais constitui um exemplo clássico de</p>',
        alternativas: {
          A: 'irradiação adaptativa, uma vez que ambos herdaram essas estruturas diretamente de um ancestral comum recente.',
          B: 'convergência adaptativa, resultado de pressões seletivas semelhantes em ambientes áridos atuando sobre linhagens distintas.',
          C: 'deriva genética, pois a escassez hídrica fixou aleatoriamente as mesmas mutações nos dois continentes.',
          D: 'especiação simpátrica, já que cactos e eufórbias compartilham o mesmo habitat desértico sem barreira geográfica.',
          E: 'órgãos vestigiais, pois os espinhos perderam totalmente qualquer função biológica nas plantas atuais.'
        },
        correta: 'B'
      },
      passos: [
        'Observe a pista decisiva no enunciado: "famílias botânicas evolutivamente distantes, cujos ancestrais não apresentavam espinhos nem caules carnosos".',
        'Linhagens distantes que evoluem de forma independente para soluções parecidas diante do mesmo desafio ambiental (clima árido) caracterizam <b>convergência adaptativa</b> (estruturas análogas).',
        'A alternativa A descreve exatamente o oposto (irradiação adaptativa exige ancestral comum com a estrutura base).'
      ],
      atalho: 'Origens distantes + ambiente parecido + formato parecido = <b>convergência adaptativa</b>.'
    }
  ],

  pegadinhas: [
    ['Achar que o antibiótico causa mutação de resistência', 'Mutações ocorrem ao acaso na replicação do DNA, independentemente da presença do remédio. O antibiótico apenas elimina as bactérias sensíveis e seleciona as já resistentes.'],
    ['Confundir isolamento geográfico com especiação concluída', 'Separar duas populações por um rio é o início (interrupção do fluxo gênico), mas só há duas espécies distintas quando se estabelece o isolamento reprodutivo.'],
    ['Chamar qualquer alteração populacional de seleção natural', 'Quando um desastre reduz drasticamente uma população (efeito gargalo) ou poucos fundadores colonizam uma ilha, a mudança nas frequências alélicas ocorre por acaso — isso é deriva genética, não seleção natural.'],
    ['Avaliar parentesco por ausência de característica', 'Duas espécies não são mais aparentadas só porque "nenhuma tem pelos". Parentesco em cladística é definido por novidades evolutivas derivadas compartilhadas (sinapomorfias), nunca por ausências ancestrais.']
  ],

  checagem: [
    'Por que interromper um antibiótico antes do prazo favorece bactérias resistentes?',
    'Qual é a diferença entre irradiação adaptativa (homologia) e convergência adaptativa (analogia)?',
    'Quando a deriva genética tem impacto maior: em populações grandes ou pequenas?',
    'O que precisa acontecer depois da barreira geográfica para confirmar uma especiação alopátrica?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>A Organização Mundial da Saúde alerta que o uso indiscriminado de antibióticos na pecuária e na automedicação humana — inclusive para tratar gripes causadas por vírus ou interrompendo o tratamento antes do prazo prescrito — acelera o surgimento de infecções hospitalares por "superbactérias" multirresistentes.</p><p>Do ponto de vista evolutivo, essa prática agrava o problema porque</p>',
      alternativas: {
        A: 'faz com que os vírus causadores da gripe transfiram genes de resistência diretamente para o núcleo das bactérias.',
        B: 'provoca mutações direcionadas nas bactérias sensíveis, adaptando-as intencionalmente ao medicamento.',
        C: 'exerce pressão seletiva que elimina as linhagens sensíveis e favorece a sobrevivência e proliferação das linhagens previamente resistentes.',
        D: 'reduz a taxa de reprodução das bactérias resistentes, obrigando-as a desenvolver resistência mais forte por uso e desuso.',
        E: 'enfraquece a resposta imunológica humana de forma hereditária, transmitindo suscetibilidade às gerações futuras.'
      },
      correta: 'C',
      comentario: 'O uso inadequado de antibióticos atua como filtro seletivo: elimina as bactérias sensíveis e deixa espaço livre para a proliferação de linhagens que já apresentavam mutações ou plasmídeos de resistência. A alternativa B cai no erro da mutação direcionada e D usa o conceito refutado de uso e desuso (Lamarck).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Tubarões (peixes cartilaginosos), ictiossauros (répteis marinhos extintos) e golfinhos (mamíferos aquáticos) pertencem a linhagens evolutivas bastante distintas de vertebrados, mas todos desenvolveram corpo hidrodinâmico fusiforme e nadadeiras que reduzem o atrito durante a natação em mar aberto.</p><p>As nadadeiras e o formato hidrodinâmico compartilhados por tubarões e golfinhos exemplificam</p>',
      alternativas: {
        A: 'estruturas análogas resultantes de convergência adaptativa moldada pelas pressões seletivas do ambiente aquático.',
        B: 'estruturas homólogas herdadas de um ancestral aquático comum exclusivo entre tubarões e mamíferos.',
        C: 'caracteres adquiridos pelo esforço contínuo da natação e transmitidos aos descendentes segundo a lei do uso e desuso.',
        D: 'estruturas vestigiais mantidas sem função adaptativa após o retorno dos mamíferos ao ambiente marinho.',
        E: 'isolamento reprodutivo pós-zigótico resultante de deriva genética em populações oceânicas.'
      },
      correta: 'A',
      comentario: 'Tubarões e golfinhos têm origens evolutivas muito distantes (o ancestral imediato dos golfinhos era um mamífero terrestre quadrúpede). A semelhança de forma corporal e função das nadadeiras surgiu independentemente pela mesma pressão física do meio aquático: convergência adaptativa (estruturas análogas).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Na Inglaterra industrial do século XIX, naturalistas acompanharam a proporção de duas variedades da mariposa <i>Biston betularia</i> — uma de asas claras e outra escura (melânica) — que repousavam durante o dia sobre troncos de bétulas, onde são predadas por aves. A queima intensa de carvão escureceu os troncos com fuligem e matou os liquens claros até meados do século XX; a partir de 1960, leis de controle da poluição atmosférica permitiram o retorno dos liquens e o clareamento dos troncos. O gráfico resume a frequência aproximada dos dois fenótipos ao longo das décadas.</p><p>A inversão das frequências fenotípicas observada após 1970 é explicada corretamente por</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Frequência dos fenótipos de Biston betularia (%)',
        xLabel: 'Ano',
        yLabel: 'Frequência na população (%)',
        suave: true,
        x: ['1850', '1880', '1910', '1940', '1970', '2000'],
        series: [
          { label: 'Fenótipo claro', data: [95, 45, 12, 8, 35, 88] },
          { label: 'Fenótipo escuro (melânico)', data: [5, 55, 88, 92, 65, 12] }
        ]
      },
      alternativas: {
        A: 'aumento espontâneo de mutações que converteram os genes das mariposas escuras em genes de asas claras pela redução da fuligem.',
        B: 'extinção total do alelo responsável pelo fenótipo claro em 1940 e posterior surgimento dele por uso e desuso.',
        C: 'deriva genética pura, já que a coloração das asas não influencia a probabilidade de predação pelas aves.',
        D: 'especiação alopátrica, uma vez que a poluição impediu fisicamente o cruzamento entre mariposas claras e escuras.',
        E: 'mudança na direção da seleção natural, pois os troncos mais claros passaram a camuflar melhor as mariposas claras, aumentando seu sucesso reprodutivo.'
      },
      correta: 'E',
      comentario: 'O melanismo industrial é o exemplo clássico de seleção natural direcional dependente do ambiente. Com os troncos escuros, as escuras eram menos predadas; quando a poluição diminuiu e os troncos voltaram a ficar claros, a vantagem de camuflagem inverteu-se para o fenótipo claro, que passou a sobreviver e reproduzir mais. O fenótipo claro nunca foi extinto (era 8% em 1940).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Há cerca de 3 milhões de anos, o fechamento geológico do Istmo do Panamá separou definitivamente as águas do Oceano Atlântico das do Oceano Pacífico, dividindo populações ancestrais contínuas de camarões-estalo marinhos. Atualmente, biólogos observam pares de populações muito parecidas em lados opostos do istmo; porém, quando machos do Atlântico e fêmeas do Pacífico são colocados juntos em aquários, demonstram agressividade e não geram descendentes férteis.</p><p>O processo evolutivo descrito e o evento que confirma a formação de espécies distintas são, respectivamente,</p>',
      alternativas: {
        A: 'especiação simpátrica e aumento do fluxo gênico entre os dois oceanos.',
        B: 'especiação alopátrica e estabelecimento de isolamento reprodutivo após a divergência em isolamento geográfico.',
        C: 'convergência adaptativa e aquisição hereditária de agressividade causada pela temperatura da água.',
        D: 'efeito fundador instantâneo e eliminação completa de mutações nas populações marinhas.',
        E: 'irradiação adaptativa sem barreira física e manutenção da compatibilidade genética original.'
      },
      correta: 'B',
      comentario: 'O fechamento do Istmo do Panamá criou uma barreira geográfica que interrompeu o fluxo gênico entre as populações (especiação alopátrica). Ao longo de milhões de anos, mutações, seleção natural e deriva acumularam diferenças até consolidar o isolamento reprodutivo (incapacidade de gerar descendentes férteis mesmo em contato), confirmando espécies distintas.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Para reconstruir as relações de parentesco evolutivo entre quatro grupos de vertebrados, um biólogo organizou uma tabela indicando a presença (<b>+</b>) ou ausência (<b>−</b>) de quatro características derivadas (novidades evolutivas surgidas ao longo da história do grupo).</p><table class="q-tab"><tr><th>Vertebrado</th><th>Coluna vertebral</th><th>Quatro membros (tetrapodia)</th><th>Ovo amniótico</th><th>Glândulas mamárias</th></tr><tr><td>Tubarão</td><td>+</td><td>−</td><td>−</td><td>−</td></tr><tr><td>Sapo</td><td>+</td><td>+</td><td>−</td><td>−</td></tr><tr><td>Lagarto</td><td>+</td><td>+</td><td>+</td><td>−</td></tr><tr><td>Onça</td><td>+</td><td>+</td><td>+</td><td>+</td></tr></table><p>Com base nos princípios da sistemática filogenética (cladística) e nos dados da tabela, conclui-se corretamente que</p>',
      alternativas: {
        A: 'o lagarto é mais aparentado evolutivamente ao sapo do que à onça, pois ambos compartilham a ausência de glândulas mamárias.',
        B: 'o tubarão é o ancestral direto do sapo, que por sua vez originou diretamente o lagarto em uma linha reta evolutiva.',
        C: 'a coluna vertebral é a novidade evolutiva exclusiva que demonstra o parentesco mais próximo entre o lagarto e a onça.',
        D: 'o lagarto e a onça compartilham um ancestral comum mais recente entre si do que com o sapo, evidenciado pela presença do ovo amniótico.',
        E: 'o sapo e a onça formam um grupo monofilético exclusivo, pois ambos possuem coluna vertebral e quatro membros locomotores.'
      },
      correta: 'D',
      comentario: 'Na cladística, o parentesco próximo é definido por novidades evolutivas derivadas compartilhadas (sinapomorfias). Apenas o lagarto e a onça compartilham o ovo amniótico (clados dos amniotas), o que prova que eles compartilham um ancestral comum mais recente entre si do que com o sapo. A alternativa A cai na armadilha de agrupar por ausência ancestral (simplesiomorfia); B confunde grupos irmãos atuais com ancestrais diretos; C cita um caráter compartilhado por todos os quatro; e E exclui o lagarto, que também tem coluna e quatro membros.'
    }
  ]
};
