/* Missão · Biologia 05 · Fisiologia humana
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-05'] = {
  id: 'bio-05',
  materia: 'bio',
  titulo: 'Fisiologia humana',
  gancho: 'O corpo humano funciona por retroalimentação: cada enzima espera o pH certo, e cada hormônio corrige um desequilíbrio antes que vire falha.',
  minutos: 40,

  abertura: {
    incidencia: '7,7% das questões de Biologia (Nota 6/10 · Núcleo) — 1 a 2 questões por prova integrando digestão, circulação, excreção, hormônios e nervos',
    porque: 'O ENEM foge de anatomia puramente descritiva e cobra fisiologia aplicada ao cotidiano: exames de glicemia, ação do álcool nos rins, exercício físico e respiração, medicamentos que bloqueiam receptores ou canais iônicos e alterações no pH digestivo. Entender "o que muda quando um mecanismo falha" vale muito mais do que decorar nomes de ossos.',
    estudar: [
      'Digestão enzimática e pH ótimo por órgão (boca, estômago e duodeno) + papel emulsificante da bile',
      'Circulação dupla/completa, hematose, transporte de gases (O₂ e HCO₃⁻) e controle respiratório pelo bulbo',
      'Excreção no néfron: filtração, reabsorção tubular e controle hídrico pelo ADH',
      'Sistema endócrino: antagonismo insulina × glucagon (curva glicêmica) e resposta da adrenalina',
      'Sistema nervoso: potencial de ação (Na⁺/K⁺), condução saltatória, sinapses e divisão simpático × parassimpático'
    ],
    formulas: [
      ['Digestão e pH', 'boca ~7 (amilase) · estômago ~2 (pepsina) · duodeno ~8 (tripsina, lipase, amilase)'],
      ['Bile (fígado)', 'sem enzimas — emulsifica lipídios aumentando a superfície para a lipase'],
      ['Controle respiratório', '↑ CO₂ → ↑ H₂CO₃ → ↓ pH sanguíneo → bulbo acelera a ventilação'],
      ['ADH (vasopressina)', '↑ permeabilidade do túbulo coletor à água → urina concentrada; álcool inibe ADH'],
      ['Insulina × Glucagon', 'insulina baixa glicemia (entrada celular + glicogênese); glucagon sobe (glicogenólise)']
    ],
    napratica: 'Gráficos de glicemia após refeição, tabelas de tubos de ensaio com enzimas em pHs diferentes e cenários de desidratação ou exercício intenso são os formatos mais frequentes.'
  },

  teoria: [
    {
      titulo: 'Digestão química: enzimas, pH ótimo e o papel da bile',
      html: '<p>A digestão química quebra macromoléculas (amido, proteínas, lipídios) em monômeros absorvíveis (glicose, aminoácidos, ácidos graxos e glicerol) por hidrólise enzimática. Como <b>cada enzima depende de um pH ótimo específico</b>, a passagem do alimento de um órgão a outro desativa enzimas anteriores e ativa as seguintes.</p>' +
        '<table class="tab"><tr><th>Órgão</th><th>pH médio</th><th>Secreção / Enzima principal</th><th>Substrato → Produto</th></tr>' +
        '<tr><td>Boca</td><td>~7 (neutro)</td><td>Saliva · amilase salivar (ptialina)</td><td>Amido → maltose</td></tr>' +
        '<tr><td>Estômago</td><td>~2 (ácido, HCl)</td><td>Suco gástrico · pepsina</td><td>Proteínas → peptídeos menores</td></tr>' +
        '<tr><td>Duodeno (intestino delgado)</td><td>~8 (alcalino, NaHCO₃ pancreático)</td><td>Suco pancreático e entérico · amilase, tripsina, peptidases, lipases, dissacaridases</td><td>Amido → glicose; peptídeos → aminoácidos; lipídios → ácidos graxos + glicerol</td></tr></table>' +
        '<div class="exemplo"><b>Atenção à bile:</b> produzida pelo <b>fígado</b> e armazenada na <b>vesícula biliar</b>, a bile <b>não contém enzimas digestivas</b>. Seus sais biliares atuam como detergentes biológicos: <b>emulsificam</b> grandes gotas de gordura em gotículas menores, aumentando a área de contato para a ação da lipase pancreática.</div>' +
        '<p>A absorção da maioria dos nutrientes ocorre nas <b>vilosidades e microvilosidades</b> do intestino delgado (enorme área de superfície). Já o <b>intestino grosso</b> reabsorve água e sais minerais, formando as fezes.</p>',
      guarde: 'Pepsina age em pH ácido (~2); enzimas intestinais agem em pH alcalino (~8) graças ao bicarbonato pancreático; bile emulsifica sem digerir quimicamente.'
    },
    {
      titulo: 'Circulação, respiração e excreção renal (néfron e ADH)',
      html: '<p>A circulação humana é <b>fechada, dupla e completa</b> (sem mistura entre sangue arterial e venoso): o lado direito do coração bombeia sangue venoso pela <b>artéria pulmonar</b> até os pulmões (pequena circulação); o sangue oxigenado retorna pelas <b>veias pulmonares</b> ao lado esquerdo, que o impulsiona pela aorta ao corpo (grande circulação).</p>' +
        '<ul><li><b>Troca e transporte de gases:</b> nos alvéolos ocorre a <b>hematose</b> por difusão simples. O O₂ viaja ligado à hemoglobina (oxi-hemoglobina); já a maior parte do <b>CO₂</b> é transportada dissolvida no plasma sob a forma de <b>íon bicarbonato (HCO₃⁻)</b>.</li>' +
        '<li><b>Controle da respiração:</b> o ritmo ventilatório é comandado involuntariamente pelo <b>bulbo</b> (tronco encefálico), cujo principal gatilho é o <b>aumento de CO₂ e a consequente queda do pH sanguíneo</b> (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻).</li>' +
        '<li><b>Néfron e ADH:</b> cada rim contém cerca de 1 milhão de néfrons, que realizam <b>filtração</b> (glomérulo/cápsula de Bowman), <b>reabsorção tubular</b> (100% da glicose e aminoácidos em pessoas saudáveis, além de água e sais) e <b>secreção</b>. Em caso de desidratação, o hipotálamo produz e a neuro-hipófise libera <b>ADH (hormônio antidiurético)</b>, que aumenta a permeabilidade dos túbulos coletores à água (via aquaporinas), gerando urina mais concentrada e em menor volume.</li></ul>',
      guarde: 'O bulbo reage principalmente à acidificação do sangue pelo CO₂; o ADH economiza água nos túbulos coletores e é inibido pelo álcool.'
    },
    {
      titulo: 'Integração endócrina e sistema nervoso',
      html: '<p>Enquanto o <b>sistema endócrino</b> envia sinais químicos (hormônios) pelo sangue com resposta mais lenta e duradoura, o <b>sistema nervoso</b> transmite sinais eletroquímicos ultrarrápidos. Os dois atuam em conjunto para manter a <b>homeostase</b>:</p>' +
        '<table class="tab"><tr><th>Hormônio / Via</th><th>Origem</th><th>Ação fisiológica principal</th></tr>' +
        '<tr><td><b>Insulina</b></td><td>Pâncreas (células β)</td><td><b>Hipoglicemiante:</b> estimula captação de glicose pelas células e síntese de glicogênio no fígado/músculos.</td></tr>' +
        '<tr><td><b>Glucagon</b></td><td>Pâncreas (células α)</td><td><b>Hiperglicemiante:</b> estimula a quebra do glicogênio hepático (glicogenólise) em períodos de jejum.</td></tr>' +
        '<tr><td><b>Adrenalina</b></td><td>Suprarrenais (medula)</td><td>Resposta de "luta ou fuga": ↑ frequência cardíaca, broncodilatação, glicogenólise e redirecionamento de sangue aos músculos.</td></tr></table>' +
        '<p>No <b>sistema nervoso autônomo</b>, o ramo <b>simpático</b> prepara o organismo para alerta/estresse (efeitos alinhados à adrenalina: taquicardia, dilatação das pupilas, inibição da digestão), enquanto o <b>parassimpático</b> promove repouso, redução dos batimentos cardíacos e estímulo à digestão.</p>' +
        '<p>Nos neurônios, o <b>impulso nervoso</b> propaga-se como um <b>potencial de ação</b>: a abertura de canais de Na⁺ dependentes de voltagem causa entrada rápida de Na⁺ (<b>despolarização</b>), seguida pela saída de K⁺ (<b>repolarização</b>). A <b>bainha de mielina</b> atua como isolante elétrico, permitindo <b>condução saltatória</b> (de um nódulo de Ranvier ao outro), muito mais rápida. Entre neurônios, a comunicação ocorre nas <b>sinapses</b> pela liberação de neurotransmissores.</p>',
      guarde: 'Insulina guarda glicose (baixa no sangue); glucagon libera glicose (sobe no sangue). No axônio, entra Na⁺ para despolarizar e sai K⁺ para repolarizar.'
    }
  ],

  dica: {
    itens: [
      ['Artéria ≠ sangue arterial', 'Artéria é todo vaso que SAI do coração; veia é todo vaso que CHEGA ao coração. Por isso, a artéria pulmonar leva sangue VENOSO e as veias pulmonares trazem sangue ARTERIAL.'],
      ['Diabetes tipo 1 × tipo 2', 'Tipo 1: destruição autoimune das células beta (falta produção de insulina). Tipo 2: o pâncreas produz insulina, mas os receptores celulares ficam resistentes à sua ação.'],
      ['Álcool e ressaca', 'O etanol inibe a liberação de ADH pela neuro-hipófise. Sem ADH, os túbulos coletores reabsorvem pouca água → muita urina diluída → desidratação.'],
      ['Mielina e esclerose múltipla', 'Doenças desmielinizantes (como a esclerose múltipla) destroem a bainha de mielina, reduzindo drasticamente a velocidade de condução do impulso nervoso.']
    ],
    mnemonico: 'Insulina INternaliza a glicose; Glucagon Gasta o Glicogênio.',
    mnemonicoNota: 'Lembre das iniciais para nunca trocar qual hormônio reduz e qual eleva a glicemia.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um paciente submetido à cirurgia de retirada da vesícula biliar (colecistectomia) recebeu orientação nutricional para fracionar a ingestão de alimentos gordurosos ao longo do dia, evitando refeições muito ricas em lipídios de uma só vez.</p><p>A dificuldade inicial na digestão de grandes quantidades de gordura após essa cirurgia ocorre porque o organismo passa a ter menor disponibilidade imediata de uma secreção responsável por</p>',
        alternativas: {
          A: 'hidrolisar diretamente os triglicerídeos em ácidos graxos no estômago.',
          B: 'acidificar o quimo duodenal para ativar a lipase gástrica.',
          C: 'emulsificar os lipídios no duodeno, facilitando a ação das lipases pancreáticas.',
          D: 'sintetizar enzimas proteolíticas que quebram lipoproteínas plasmáticas.',
          E: 'absorver colesterol diretamente pelas paredes da vesícula biliar.'
        },
        correta: 'C'
      },
      passos: [
        'Lembre quem produz e quem armazena a bile: o <b>fígado</b> continua produzindo bile normalmente, mas a <b>vesícula biliar</b> era o reservatório que a concentrava e liberava em maior volume logo após refeições gordurosas.',
        'Recorde a função exata da bile: ela <b>não possui enzimas</b> (portanto não faz hidrólise direta — elimina A e D). Seus sais biliares <b>emulsificam</b> as gorduras no duodeno.',
        'Sem o estoque da vesícula, refeições muito gordurosas recebem menos bile de imediato, reduzindo a emulsificação e dificultando a ação da lipase pancreática. Resposta: <b>C</b>.'
      ],
      atalho: 'Viu "vesícula biliar" ou "bile"? Procure "emulsificação de lipídios" e fuja de qualquer alternativa que diga "enzimas da bile".'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Após consumir grande quantidade de bebida alcoólica em uma festa, um adulto passou a urinar com frequência muito maior que o habitual, produzindo urina clara e bastante diluída, e acordou no dia seguinte com sede intensa e dor de cabeça associadas à desidratação.</p><p>Esse efeito diurético do álcool decorre diretamente da</p>',
        alternativas: {
          A: 'inibição da secreção de ADH, reduzindo a reabsorção de água nos túbulos coletores renais.',
          B: 'estimulação da secreção de insulina, aumentando a perda de glicose na urina.',
          C: 'interrupção da filtração glomerular devido à vasoconstrição das arteríolas renais.',
          D: 'elevação da permeabilidade dos néfrons à ureia, retendo água no sangue.',
          E: 'ativação excessiva de aquaporinas na bexiga urinária pelo etanol.'
        },
        correta: 'A'
      },
      passos: [
        'Identifique o sintoma fisiológico: aumento do volume de urina diluída (diurese) levando à desidratação.',
        'Relacione com o hormônio regulador da reabsorção hídrica renal: o <b>ADH (hormônio antidiurético)</b>, liberado pela neuro-hipófise, torna os túbulos coletores permeáveis à água.',
        'O álcool <b>inibe a liberação de ADH</b>; com menos ADH, a água deixa de ser reabsorvida nos túbulos coletores e é eliminada na urina. Resposta: <b>A</b>.'
      ],
      atalho: 'Álcool → ↓ ADH → ↓ reabsorção de água no túbulo coletor → urina abundante e diluída.'
    }
  ],

  pegadinhas: [
    ['Achar que a bile digere quimicamente as gorduras', 'A bile NÃO contém enzimas digestivas. Ela faz emulsificação física (quebra gotões em gotículas), ampliando a superfície para a lipase pancreática realizar a digestão química.'],
    ['Confundir artéria com sangue rico em oxigênio', 'A classificação do vaso depende da direção do fluxo: artérias saem do coração e veias chegam a ele. Na circulação pulmonar, a artéria pulmonar carrega sangue venoso (pobre em O₂) e as veias pulmonares trazem sangue arterial.'],
    ['Pensar que o corpo acelera a respiração apenas pela falta de O₂', 'O principal estímulo químico para o bulbo aumentar a frequência respiratória é o acúmulo de CO₂ no sangue, que forma ácido carbônico (H₂CO₃) e reduz o pH sanguíneo.'],
    ['Dizer que a insulina "quebra" a glicose no sangue', 'A insulina não destrói nem digere glicose no plasma. Ela se liga a receptores celulares promovendo a entrada da glicose nas células (via transportadores GLUT-4) e estimulando seu armazenamento como glicogênio no fígado e nos músculos.']
  ],

  checagem: [
    'Em qual órgão e em qual faixa de pH (neutro, ácido ou alcalino) a enzima da questão atua?',
    'O vaso citado sai do coração (artéria) ou chega ao coração (veia)?',
    'O hormônio em cena economiza água (ADH), guarda glicose (insulina) ou mobiliza glicose (glucagon/adrenalina)?',
    'A resposta do organismo é de alerta/luta (simpático) ou de repouso/digestão (parassimpático)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma aula experimental sobre digestão, estudantes prepararam cinco tubos de ensaio contendo clara de ovo cozida (rica em proteínas) em banho-maria a 37 °C, variando a enzima adicionada e o pH da solução, conforme o quadro:</p><table class="q-tab"><tr><th>Tubo</th><th>Enzima adicionada</th><th>pH do meio</th></tr><tr><td>I</td><td>Amilase salivar</td><td>2,0</td></tr><tr><td>II</td><td>Amilase salivar</td><td>7,0</td></tr><tr><td>III</td><td>Pepsina</td><td>8,5</td></tr><tr><td>IV</td><td>Pepsina</td><td>2,0</td></tr><tr><td>V</td><td>Lipase pancreática</td><td>8,5</td></tr></table><p>Em qual tubo ocorrerá hidrólise eficiente das proteínas da clara de ovo?</p>',
      alternativas: {
        A: 'I',
        B: 'II',
        C: 'III',
        D: 'IV',
        E: 'V'
      },
      correta: 'D',
      comentario: 'Para digerir proteínas, é necessário uma protease (como a pepsina) no seu pH ótimo de atuação. A pepsina atua no estômago em meio fortemente ácido (pH ~2,0), exatamente a condição do tubo IV. No tubo III (pH 8,5), a pepsina perde sua conformação ativa; amilase (I e II) digere amido e lipase (V) digere lipídios.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Durante uma corrida de 800 metros em ritmo intenso, a respiração de um atleta torna-se rapidamente mais profunda e acelerada, mesmo antes de haver redução drástica na saturação de oxigênio arterial.</p><p>O mecanismo fisiológico que desencadeia esse aumento da frequência respiratória é a estimulação do</p>',
      alternativas: {
        A: 'cerebelo pelo acúmulo de oxigênio dissolvido no plasma sanguíneo.',
        B: 'bulbo pela queda do pH sanguíneo causada pelo aumento na concentração de CO₂.',
        C: 'hipotálamo pela diminuição da temperatura corporal nos músculos ativos.',
        D: 'pâncreas pela liberação de bicarbonato nos alvéolos pulmonares.',
        E: 'córtex visual pelo aumento da pressão osmótica do sangue arterial.'
      },
      correta: 'B',
      comentario: 'A respiração celular acelerada nos músculos produz muito CO₂, que reage com a água formando ácido carbônico (H₂CO₃) e liberando íons H⁺, o que reduz o pH sanguíneo. Quimiorreceptores detectam essa acidificação e sinalizam ao bulbo (centro respiratório), que eleva a frequência e a profundidade da ventilação para eliminar o excesso de CO₂.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para avaliar o controle glicêmico de dois voluntários (X e Y), um laboratório realizou o teste oral de tolerância à glicose: ambos ingeriram 75 g de glicose em jejum (tempo 0 min), e suas concentrações sanguíneas de glicose foram medidas durante três horas, gerando o gráfico a seguir.</p><p>Comparando as curvas, o padrão apresentado pelo voluntário Y é compatível com deficiência na produção ou na ação de qual hormônio, e qual processo fisiológico está diretamente comprometido?</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Glicemia (mg/dL) após ingestão de 75 g de glicose',
        xLabel: 'Tempo após ingestão (min)',
        yLabel: 'Glicemia (mg/dL)',
        suave: true,
        x: ['0', '30', '60', '90', '120', '180'],
        series: [
          { label: 'Voluntário X', data: [85, 130, 140, 115, 95, 88], cor: '#2A9D8F' },
          { label: 'Voluntário Y', data: [135, 210, 255, 248, 230, 205], cor: '#E4572E' }
        ]
      },
      alternativas: {
        A: 'Glucagon; aumento da excreção de cálcio pelos túbulos renais.',
        B: 'Adrenalina; bloqueio da absorção intestinal de monossacarídeos.',
        C: 'ADH; redução da filtração de aminoácidos nos glomérulos.',
        D: 'Glucagon; incapacidade de quebrar o glicogênio hepático em glicose.',
        E: 'Insulina; redução da captação celular de glicose e da síntese de glicogênio.'
      },
      correta: 'E',
      comentario: 'No voluntário X (saudável), a glicemia sobe após a ingestão de glicose e retorna rapidamente à faixa normal (~90 mg/dL) pela ação da insulina. No voluntário Y (perfil diabético), a glicemia já parte alta em jejum (135 mg/dL), ultrapassa 250 mg/dL e permanece elevada mesmo após 3 horas, indicando falta de insulina (tipo 1) ou resistência à insulina (tipo 2), o que compromete a entrada de glicose nas células e a glicogênese.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma travessia sob calor intenso no semiárido, um excursionista ficou horas sem ingerir água e perdeu grande quantidade de líquido pelo suor. Para preservar o volume plasmático e evitar colapso circulatório, seus rins ajustaram automaticamente a composição da urina produzida.</p><p>Nesse quadro de desidratação, espera-se observar no organismo do excursionista</p>',
      alternativas: {
        A: 'aumento da liberação de ADH, maior reabsorção de água nos túbulos coletores e urina mais concentrada.',
        B: 'diminuição da liberação de ADH, menor reabsorção de água nos túbulos coletores e urina mais diluída.',
        C: 'aumento da liberação de insulina, bloqueio da filtração glomerular e ausência de ureia na urina.',
        D: 'diminuição da pressão osmótica do sangue, inibição das aquaporinas e aumento do volume urinário.',
        E: 'aumento da excreção de glicose pelos néfrons para reduzir a concentração de sais no plasma.'
      },
      correta: 'A',
      comentario: 'A perda de água pelo suor eleva a osmolaridade do sangue. Osmorreceptores no hipotálamo detectam esse aumento e estimulam a neuro-hipófise a secretar mais ADH. O ADH promove a inserção de aquaporinas na membrana das células dos túbulos coletores, intensificando a reabsorção de água para o sangue e resultando em menor volume de urina, porém mais concentrada.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>A tetrodotoxina (TTX), presente nas vísceras e na pele do peixe baiacu, é uma das neurotoxinas naturais mais potentes conhecidas. Em nível molecular, a TTX liga-se seletivamente aos canais de sódio (Na⁺) dependentes de voltagem presentes na membrana dos axônios, obstruindo a passagem desse íon sem afetar diretamente os receptores pós-sinápticos ou as fibras musculares.</p><p>A paralisia muscular rápida provocada pela ingestão dessa toxina ocorre porque ela impede a</p>',
      alternativas: {
        A: 'síntese de ATP nas mitocôndrias musculares durante a fase aeróbica.',
        B: 'saída de íons potássio (K⁺) responsável pela manutenção do potencial de repouso.',
        C: 'despolarização da membrana axonal necessária para gerar e propagar o potencial de ação.',
        D: 'formação da bainha de mielina pelas células de Schwann no sistema nervoso periférico.',
        E: 'degradação enzimática da acetilcolina na fenda sináptica após a contração muscular.'
      },
      correta: 'C',
      comentario: 'Para que um neurônio dispare e conduza um potencial de ação até o músculo, é indispensável a abertura dos canais de Na⁺ dependentes de voltagem, permitindo a entrada maciça de Na⁺ na célula (despolarização). Ao bloquear esses canais, a tetrodotoxina impede o surgimento e a propagação do impulso nervoso nos neurônios motores, causando paralisia flácida (inclusive do diafragma).'
    }
  ]
};
