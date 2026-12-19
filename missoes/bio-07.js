/* Missão · Biologia 07 · Bioenergética (respiração, fotossíntese, fermentação)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-07'] = {
  id: 'bio-07',
  materia: 'bio',
  titulo: 'Bioenergética (respiração, fotossíntese, fermentação)',
  gancho: 'Toda célula viva paga suas contas em ATP. A diferença entre respirar, fermentar e fotossintetizar está em onde os elétrons entram, onde param e quanto rendimento sobra.',
  minutos: 40,

  abertura: {
    incidencia: '7,1% das questões de Biologia (Nota 6/10 · Núcleo) — 1 a 2 questões por prova conectando metabolismo energético a biotecnologia, fisiologia muscular e ecologia',
    porque: 'O ENEM não exige decorar os dez intermediários da glicólise nem as oito enzimas do Ciclo de Krebs. A prova cobra o raciocínio funcional: qual etapa ocorre em cada compartimento celular, qual é o papel do O₂ na mitocôndria, por que a fermentação rende tão pouco ATP, de onde vem o O₂ liberado pelas plantas e como ler curvas de ponto de compensação fótico.',
    estudar: [
      'Respiração celular aeróbica: glicólise, Ciclo de Krebs e cadeia respiratória (locais, produtos e saldo de ATP)',
      'Papel do O₂ como aceptor final de elétrons e efeito de bloqueadores ou desacopladores mitocondriais',
      'Fermentação alcoólica e lática: rendimento energético (2 ATP), regeneração de NAD⁺ e aplicações cotidianas',
      'Fotossíntese: fase fotoquímica (tilacoides, fotólise da água) vs. fase química / Ciclo de Calvin (estroma, fixação de CO₂)',
      'Fatores limitantes da fotossíntese: Ponto de Compensação Fótico (PCF) e Ponto de Saturação Luminosa'
    ],
    formulas: [
      ['Respiração aeróbica', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP'],
      ['Fermentação alcoólica', 'C₆H₁₂O₆ → 2 etanol + 2 CO₂ + 2 ATP (leveduras: pão, etanol, vinho)'],
      ['Fermentação lática', 'C₆H₁₂O₆ → 2 ácido lático + 2 ATP (sem CO₂; iogurte e músculo)'],
      ['Fotossíntese', '6 CO₂ + 12 H₂O + luz → C₆H₁₂O₆ + 6 O₂ + 6 H₂O (O₂ vem da H₂O!)'],
      ['PCF (Compensação)', 'Taxa de fotossíntese = Taxa de respiração (saldo líquido = 0)']
    ],
    napratica: 'É muito comum o ENEM testar o bloqueio de uma única etapa — como um veneno na cadeia respiratória, ausência de O₂ numa cuba de leveduras ou falta de luz num cultivo vegetal — e perguntar o que acontece com ATP, CO₂, calor ou crescimento.'
  },

  teoria: [
    {
      titulo: 'Respiração celular aeróbica: três etapas e o papel vital do O₂',
      html: '<p>A respiração aeróbica oxida completamente a glicose em etapas graduais para transferir energia às moléculas de <b>ATP</b>. Cada etapa acontece em um compartimento exato da célula:</p>' +
        '<table class="tab"><tr><th>Etapa</th><th>Local</th><th>O que entra</th><th>Principais saídas</th><th>Saldo de ATP</th></tr>' +
        '<tr><td><b>1. Glicólise</b></td><td>Citosol (anaeróbica)</td><td>1 glicose (6C)</td><td>2 piruvatos (3C) + 2 NADH</td><td>2 ATP (líquidos)</td></tr>' +
        '<tr><td><b>2. Ciclo de Krebs</b></td><td>Matriz mitocondrial</td><td>Acetil-CoA (do piruvato)</td><td>CO₂ + NADH + FADH₂</td><td>2 ATP (via GTP)</td></tr>' +
        '<tr><td><b>3. Cadeia respiratória</b></td><td>Cristas mitocondriais (membrana interna)</td><td>NADH, FADH₂ e <b>O₂</b></td><td>H₂O + gradiente de H⁺ → ATP sintase</td><td>~26–28 ATP</td></tr></table>' +
        '<div class="exemplo"><b>Por que precisamos respirar oxigênio?</b> Na cadeia respiratória, os elétrons retirados de NADH e FADH₂ passam pelos complexos proteicos, bombeando prótons (H⁺) para o espaço intermembranas. O <b>O₂ é o aceptor final desses elétrons</b> (combinando-se com H⁺ para formar <b>H₂O</b>). Sem O₂ — ou se um veneno como o cianeto bloquear o último complexo — o fluxo de elétrons trava, o gradiente de H⁺ desfaz-se, a ATP sintase para e até o Ciclo de Krebs é interrompido por falta de NAD⁺ e FAD livres.</div>',
      guarde: 'A maior parte do ATP nasce na cadeia respiratória (cristas mitocondriais), onde o O₂ recebe os elétrons finais e forma H₂O.'
    },
    {
      titulo: 'Fermentação alcoólica e lática: pouco ATP, muita biotecnologia',
      html: '<p>A <b>fermentação</b> é um processo totalmente <b>anaeróbico</b> que ocorre no <b>citosol</b>, sem participação das mitocôndrias. Como a glicose é quebrada apenas parcialmente, o saldo energético é mínimo: <b>apenas 2 ATP por glicose</b> (produzidos na glicólise).</p>' +
        '<p>Então para que serve a etapa final da fermentação? Para <b>reoxidar o NADH em NAD⁺</b>, garantindo que a glicólise continue rodando e a célula não pare de fabricar seus 2 ATP.</p>' +
        '<table class="tab"><tr><th>Característica</th><th>Respiração aeróbica</th><th>Fermentação alcoólica</th><th>Fermentação lática</th></tr>' +
        '<tr><td>Usa O₂?</td><td>Sim</td><td>Não</td><td>Não</td></tr>' +
        '<tr><td>Produtos finais</td><td>CO₂ + H₂O</td><td>Etanol + <b>CO₂</b></td><td>Ácido lático (<b>sem CO₂</b>)</td></tr>' +
        '<tr><td>Saldo de ATP/glicose</td><td>~30–32 ATP</td><td>2 ATP</td><td>2 ATP</td></tr>' +
        '<tr><td>Exemplos no ENEM</td><td>Maioria dos eucariontes</td><td>Leveduras (<i>Saccharomyces</i>): pão, cerveja, etanol</td><td>Lactobacilos (iogurte, queijo) e fibras musculares em esforço intenso</td></tr></table>' +
        '<p>Na panificação, o <b>CO₂</b> da fermentação alcoólica forma bolhas que fazem a massa crescer (e o etanol evapora no forno). Na produção de iogurte, o <b>ácido lático</b> reduz o pH do leite e faz as proteínas (caseína) coagularem, dando consistência cremosa.</p>',
      guarde: 'Fermentação rende só 2 ATP por glicose: por isso, para gerar a mesma energia sem O₂, a célula precisa consumir muito mais glicose.'
    },
    {
      titulo: 'Fotossíntese (fase clara × escura) e Ponto de Compensação Fótico',
      html: '<p>A fotossíntese converte energia luminosa em energia química armazenada em compostos orgânicos, dividindo-se em duas fases interdependentes nos cloroplastos:</p>' +
        '<table class="tab"><tr><th>Fase</th><th>Local no cloroplasto</th><th>O que entra</th><th>O que sai</th></tr>' +
        '<tr><td><b>Fotoquímica (clara)</b></td><td>Membrana dos <b>tilacoides</b></td><td>Luz + H₂O + ADP + NADP⁺</td><td><b>O₂</b> (fotólise da água) + <b>ATP</b> + <b>NADPH</b></td></tr>' +
        '<tr><td><b>Química (escura / Calvin)</b></td><td><b>Estroma</b></td><td><b>CO₂</b> + ATP + NADPH</td><td>Açúcares (glicose) + ADP + NADP⁺</td></tr></table>' +
        '<p><b>Atenção:</b> a fase química não precisa de escuro para ocorrer — ela acontece principalmente <b>de dia</b>, pois consome o ATP e o NADPH recém-produzidos pela fase clara. E lembre: todo o <b>O₂ liberado pela planta vem da quebra da H₂O</b>, nunca do CO₂.</p>' +
        '<p>Ao variar a intensidade luminosa (mantendo CO₂ e temperatura constantes), dois pontos definem o balanço energético da planta:</p>' +
        '<ul><li><b>Ponto de Compensação Fótico (PCF):</b> intensidade luminosa em que <b>Taxa de Fotossíntese = Taxa de Respiração</b>. A troca líquida de O₂ e CO₂ é zero. Abaixo do PCF, a planta respira mais do que fotossintetiza (consome reservas e morre se permanecer assim); acima do PCF, há saldo positivo e crescimento.</li>' +
        '<li><b>Ponto de Saturação Luminosa:</b> intensidade a partir da qual a taxa de fotossíntese atinge um <b>patamar máximo</b>. Aumentar ainda mais a luz não acelera a fotossíntese porque outro fator (CO₂ ou enzimas) passou a ser o limitante.</li></ul>',
      guarde: 'O₂ sai da água nos tilacoides; CO₂ entra no estroma para fazer açúcar. Para crescer, a planta precisa viver acima do seu PCF.'
    }
  ],

  dica: {
    itens: [
      ['Efeito Pasteur na prática', 'Leveduras são anaeróbicas facultativas: na falta de O₂, passam a fermentar (2 ATP/glicose em vez de ~32). Para manter o metabolismo, o consumo de açúcar dispara!'],
      ['Plantas de sol × plantas de sombra', 'Plantas de sombra (umbrófilas) têm PCF mais BAIXO que plantas de sol (heliófilas): conseguem atingir saldo positivo mesmo com pouca luz.'],
      ['Desacopladores mitocondriais', 'Substâncias como o DNP ou a proteína termogenina (tecido adiposo marrom) deixam o H⁺ voltar à matriz sem passar pela ATP sintase: cai o ATP e sobe a produção de CALOR.'],
      ['Cor da luz e clorofila', 'A clorofila absorve muito bem luz azul e vermelha, mas REFLETE a luz verde. Sob luz exclusivamente verde, a taxa de fotossíntese despenca.']
    ],
    mnemonico: 'Tilacoide quebra Água e solta O₂; Estroma pega CO₂ e monta Açúcar.',
    mnemonicoNota: 'Separe os dois compartimentos do cloroplasto e você nunca mais inverte a origem do oxigênio nem o destino do gás carbônico.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Na cozinha doméstica, dois processos microbianos muito comuns transformam ingredientes simples: o fermento biológico (leveduras <i>Saccharomyces cerevisiae</i>) faz a massa de pão dobrar de volume antes de ir ao forno, enquanto bactérias do gênero <i>Lactobacillus</i> transformam leite fluido em iogurte espesso e levemente ácido, sem formação de bolhas expressivas.</p><p>A diferença macroscópica observada entre a expansão da massa do pão e a coagulação do iogurte decorre do fato de que, respectivamente,</p>',
        alternativas: {
          A: 'as leveduras realizam respiração aeróbica com produção de ácido lático e os lactobacilos realizam fotossíntese.',
          B: 'ambos os microrganismos realizam fermentação lática, mas apenas as leveduras liberam oxigênio gasoso.',
          C: 'as leveduras produzem ácido lático que expande o glúten e os lactobacilos produzem etanol que coagula o leite.',
          D: 'as leveduras realizam fermentação alcoólica liberando CO₂ e os lactobacilos realizam fermentação lática acidificando o meio.',
          E: 'ambos realizam fermentação alcoólica, porém a temperatura do leite impede a formação de bolhas de CO₂.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o metabolismo das leveduras no pão: <b>fermentação alcoólica</b>, que transforma açúcares em etanol e <b>CO₂</b>. O gás carbônico fica retido na rede de glúten e faz a massa crescer.',
        'Identifique o metabolismo dos lactobacilos no iogurte: <b>fermentação lática</b>, que converte lactose em <b>ácido lático</b> sem liberar CO₂.',
        'A redução do pH pelo ácido lático desnatura e coagula as proteínas do leite (caseína), formando o iogurte. Isso corresponde exatamente à alternativa <b>D</b>.'
      ],
      atalho: 'Cresceu com bolha (pão) = CO₂ da fermentação alcoólica. Azedou e coalhou sem bolha (iogurte) = ácido lático da fermentação lática.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Na década de 1940, pesquisadores forneceram a dois cultivos idênticos de algas verdes (<i>Chlorella</i>) água e gás carbônico marcados com o isótopo pesado do oxigênio (¹⁸O), em condições de iluminação adequada:</p><table class="q-tab"><tr><th>Cultivo</th><th>Substratos fornecidos</th></tr><tr><td>Experimento 1</td><td>H₂¹⁸O + C¹⁶O₂</td></tr><tr><td>Experimento 2</td><td>H₂¹⁶O + C¹⁸O₂</td></tr></table><p>Ao analisar os gases liberados durante a fotossíntese, os cientistas constataram que o gás oxigênio marcado (¹⁸O₂) apareceu apenas no Experimento 1.</p><p>Esse resultado comprovou que o gás oxigênio liberado na fotossíntese provém diretamente da</p>',
        alternativas: {
          A: 'quebra enzimática do CO₂ durante o Ciclo de Calvin no estroma.',
          B: 'fotólise das moléculas de água na fase fotoquímica nos tilacoides.',
          C: 'oxidação completa da glicose nas mitocôndrias das algas.',
          D: 'redução direta do NADP⁺ pelo carbono atmosférico no citosol.',
          E: 'decomposição térmica da clorofila sob radiação infravermelha.'
        },
        correta: 'B'
      },
      passos: [
        'Compare os dois experimentos: o ¹⁸O₂ só saiu no <b>Experimento 1</b>, justamente onde o isótopo pesado ¹⁸O estava na molécula de <b>água (H₂¹⁸O)</b>.',
        'No Experimento 2, o ¹⁸O estava no CO₂ e foi incorporado à glicose (e à água formada ao final), mas não ao O₂ liberado.',
        'Logo, o O₂ da fotossíntese origina-se da <b>fotólise da água</b> (quebra da H₂O dependente de luz) na fase fotoquímica nos tilacoides. Resposta: <b>B</b>.'
      ],
      atalho: 'Isótopo ¹⁸O na fotossíntese é um clássico absoluto: ¹⁸O na água → sai no O₂; ¹⁸O no CO₂ → fica na glicose.'
    }
  ],

  pegadinhas: [
    ['Achar que o O₂ liberado na fotossíntese vem do CO₂', 'Erro campeão! O O₂ liberado pela planta vem exclusivamente da fotólise da H₂O na fase clara. O oxigênio do CO₂ passa a compor a glicose produzida no Ciclo de Calvin.'],
    ['Pensar que a fase escura só acontece à noite', 'O nome "fase escura" significa apenas que ela não usa fótons diretamente. Na prática, ela depende de ATP e NADPH fabricados na fase clara, por isso ocorre sobretudo durante o dia.'],
    ['Achar que toda fermentação libera CO₂', 'Apenas a fermentação alcoólica libera CO₂ (e etanol). A fermentação lática converte piruvato diretamente em ácido lático, sem liberar nenhum gás.'],
    ['Confundir Ponto de Compensação Fótico com Ponto de Saturação Luminosa', 'No PCF, fotossíntese = respiração (saldo zero). No ponto de saturação luminosa, a fotossíntese atingiu sua taxa máxima e estabiliza num patamar, pois outro fator (como CO₂) limita o processo.']
  ],

  checagem: [
    'Em qual compartimento ocorre a etapa da questão: citosol, matriz, crista mitocondrial, tilacoide ou estroma?',
    'Há O₂ disponível? Se não houver, o saldo cai para 2 ATP (fermentação) e o consumo de glicose tende a aumentar.',
    'O texto menciona bolhas/expansão (CO₂ da alcoólica) ou acidificação/fadiga (ácido lático da lática)?',
    'No gráfico de fotossíntese × luz, identifiquei primeiro onde Fotossíntese = Respiração (PCF) e onde a curva achata (saturação)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma biorrefinaria de etanol, técnicos monitoram tanques fechados contendo caldo de cana-de-açúcar e leveduras <i>Saccharomyces cerevisiae</i>. Quando o fornecimento de ar (O₂) é cortado para induzir a produção de etanol, observa-se que o consumo de açúcar pelas leveduras aumenta drasticamente para manter a mesma taxa de sobrevivência celular.</p><p>Esse aumento no consumo de glicose em ausência de O₂ ocorre porque, na fermentação alcoólica, a célula</p>',
      alternativas: {
        A: 'obtém um saldo muito menor de ATP por molécula de glicose degradada.',
        B: 'interrompe a glicólise no citosol e passa a sintetizar açúcar a partir de CO₂.',
        C: 'utiliza o etanol como aceptor final de elétrons nas cristas mitocondriais.',
        D: 'aumenta a produção de ATP no Ciclo de Krebs devido à falta de oxigênio.',
        E: 'armazena toda a energia da glicose sob a forma de ácido lático nas mitocôndrias.'
      },
      correta: 'A',
      comentario: 'Na respiração aeróbica, cada glicose gera cerca de 30–32 ATP; na fermentação alcoólica, a degradação é incompleta e rende apenas 2 ATP líquidos (da glicólise). Assim, para suprir a mesma demanda energética sem O₂, a levedura precisa quebrar muito mais moléculas de glicose (efeito Pasteur).'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Determinado herbicida agrícola atua bloqueando especificamente o transporte de elétrons na membrana dos tilacoides dos cloroplastos de plantas invasoras, sem afetar diretamente as enzimas presentes no estroma.</p><p>Mesmo sem agir diretamente sobre o estroma, esse herbicida interrompe rapidamente a fixação de CO₂ no Ciclo de Calvin porque impede a produção de</p>',
      alternativas: {
        A: 'água e gás carbônico liberados durante a respiração mitocondrial.',
        B: 'glicose e piruvato sintetizados durante a glicólise citosólica.',
        C: 'clorofila e celulose transportadas pelos vasos do xilema.',
        D: 'oxigênio gasoso indispensável como reagente químico da fase escura.',
        E: 'ATP e NADPH gerados na fase fotoquímica e consumidos na fase química.'
      },
      correta: 'E',
      comentario: 'As duas fases da fotossíntese são acopladas: a fase fotoquímica nos tilacoides fornece ATP e NADPH (além de liberar O₂), que são os insumos energéticos e redutores indispensáveis para o Ciclo de Calvin fixar CO₂ no estroma. Bloquear o transporte de elétrons nos tilacoides corta o suprimento de ATP e NADPH e paralisa a fase química.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma estufa experimental, agrônomos mediram a taxa de fotossíntese e a taxa de respiração de uma espécie vegetal sob diferentes intensidades luminosas, mantendo constantes a temperatura e a concentração de CO₂, conforme apresentado no gráfico.</p><p>Para que essa planta acumule matéria orgânica e cresça continuamente, ela deve ser cultivada em intensidades luminosas acima de qual valor, e o que explica o patamar observado a partir de 8 klux?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Taxas metabólicas da planta em função da intensidade luminosa',
        xLabel: 'Intensidade luminosa (klux)',
        yLabel: 'Taxa metabólica (u.a. de O₂)',
        x: ['0', '2', '4', '6', '8', '10', '12'],
        series: [
          { label: 'Taxa de fotossíntese', data: [0, 2, 4, 6, 8, 8, 8], cor: '#2A9D8F' },
          { label: 'Taxa de respiração', data: [4, 4, 4, 4, 4, 4, 4], cor: '#E4572E' }
        ]
      },
      alternativas: {
        A: 'Acima de 2 klux; morte das mitocôndrias por excesso de oxigênio.',
        B: 'Acima de 8 klux; interrupção completa da respiração celular sob luz intensa.',
        C: 'Acima de 4 klux; ponto de saturação luminosa, quando outro fator (como CO₂) passa a limitar a fotossíntese.',
        D: 'Acima de 4 klux; igualdade entre fotossíntese e respiração a partir de 8 klux.',
        E: 'Acima de 0 klux; esgotamento total da água nos tilacoides acima de 8 klux.'
      },
      correta: 'C',
      comentario: 'No gráfico, as curvas se cruzam em 4 klux (fotossíntese = respiração = 4 u.a.), que é o Ponto de Compensação Fótico (PCF). Somente acima de 4 klux a fotossíntese supera a respiração, gerando saldo positivo para crescimento. A partir de 8 klux, a fotossíntese estabiliza em 8 u.a.: atingiu o ponto de saturação luminosa, de modo que a luz deixa de ser o fator limitante e outros fatores (como CO₂ ou capacidade enzimática) limitam a taxa.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O cianeto de potássio (KCN) é um veneno de ação fulminante porque se liga com altíssima afinidade ao complexo IV (citocromo c oxidase) da membrana interna das mitocôndrias, impedindo que os elétrons sejam transferidos ao oxigênio molecular.</p><p>A consequência metabólica imediata dessa inibição nas células humanas é o(a)</p>',
      alternativas: {
        A: 'aumento acelerado da síntese de ATP pela ATP sintase na matriz mitocondrial.',
        B: 'colapso da cadeia respiratória e da fosforilação oxidativa, reduzindo drasticamente a produção de ATP.',
        C: 'conversão direta das mitocôndrias em cloroplastos capazes de fixar CO₂.',
        D: 'bloqueio da entrada de glicose na célula sem alteração na atividade mitocondrial.',
        E: 'intensificação do Ciclo de Krebs com liberação excessiva de moléculas de água.'
      },
      correta: 'B',
      comentario: 'O complexo IV entrega os elétrons finais ao O₂, formando H₂O. Quando o cianeto bloqueia esse complexo, toda a cadeia transportadora de elétrons trava, cessa o bombeamento de H⁺ para o espaço intermembranas e a fosforilação oxidativa entra em colapso, levando à queda abrupta de ATP e morte celular rápida.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Recém-nascidos humanos e mamíferos hibernantes possuem grande quantidade de tecido adiposo marrom, rico em mitocôndrias cuja membrana interna apresenta a proteína termogenina (UCP-1). Quando ativada pelo frio, a termogenina abre um canal que permite o retorno dos prótons (H⁺) acumulados no espaço intermembranas para a matriz mitocondrial sem passar pela enzima ATP sintase.</p><p>O funcionamento da termogenina protege esses organismos contra a hipotermia porque</p>',
      alternativas: {
        A: 'bloqueia o consumo de O₂ nas cristas mitocondriais, conservando reservas lipídicas.',
        B: 'duplica o rendimento de ATP por molécula de ácido graxo oxidada na matriz.',
        C: 'substitui a respiração aeróbica pela fermentação alcoólica no tecido adiposo.',
        D: 'dissipa a energia do gradiente de prótons na forma de calor, reduzindo a síntese de ATP e acelerando a oxidação de nutrientes.',
        E: 'impede a formação de NADH no Ciclo de Krebs, congelando o metabolismo basal.'
      },
      correta: 'D',
      comentario: 'A termogenina (UCP-1) é um desacoplador natural da fosforilação oxidativa: ao desviar o fluxo de H⁺ da ATP sintase, a energia potencial eletroquímica do gradiente de prótons não é convertida em ligações fosfato de ATP, mas dissipada diretamente como calor (termogênese sem tremor). Como menos ATP é gerado, a cadeia respiratória continua operando aceleradamente, aumentando o consumo de O₂ e a queima de lipídios.'
    }
  ]
};
