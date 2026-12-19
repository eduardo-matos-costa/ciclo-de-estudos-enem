/* Missão · Química 08 · Substâncias e separação de misturas
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-08'] = {
  id: 'qui-08',
  materia: 'qui',
  titulo: 'Substâncias e separação de misturas',
  gancho: 'Toda separação de mistura explora uma única pergunta: qual propriedade física separa um componente do outro?',
  minutos: 35,

  abertura: {
    incidencia: '6,6% da prova de Química (Nota 6/10 · Base TRI): aparece em quase todo ENEM como questão fácil ou média que garante pontuação sólida na TRI',
    porque: 'O ENEM quase nunca cobra definições decoradas de laboratório; ele coloca você diante de um problema real — tratar água de rio, reciclar plásticos, conferir teor de etanol na gasolina ou refinar petróleo — e pede o método que explora diferença de densidade, solubilidade ou ponto de ebulição.',
    estudar: [
      'Substância pura (simples e composta) vs. mistura (homogênea e heterogênea)',
      'Leitura de curvas de aquecimento: pura, comum, eutética e azeotrópica',
      'Densidade na prática: flotação, decantação e reciclagem de materiais',
      'Separação de misturas heterogêneas e homogêneas (filtração, destilação, extração)',
      'Etapas da Estação de Tratamento de Água (ETA) na ordem certa'
    ],
    formulas: [
      ['d = m / V', 'densidade (g/cm³ ou g/mL): menor densidade flutua, maior afunda'],
      ['Substância pura', 'PF constante e PE constante (dois patamares horizontais)'],
      ['Eutética vs. Azeotrópica', 'eutética: PF constante · azeotrópica: PE constante'],
      ['ETA em sequência', 'coagulação → floculação → decantação → filtração → cloração/fluoretação']
    ],
    napratica: 'Antes de escolher o método de separação, identifique se a mistura é homogênea ou heterogênea e qual propriedade física (tamanho, densidade, solubilidade ou PE) distingue os componentes.'
  },

  teoria: [
    {
      titulo: 'Substâncias, misturas e curvas de aquecimento',
      html: '<p><b>Substância pura</b> tem composição química fixa e propriedades físicas constantes (ponto de fusão, ponto de ebulição e densidade a uma dada pressão). Divide-se em <b>simples</b> (um único elemento, como O₂, O₃, Fe) e <b>composta</b> (dois ou mais elementos, como H₂O, NaCl, C₂H₅OH). Quando o mesmo elemento forma substâncias simples diferentes (O₂ e O₃; grafite e diamante), temos <b>alotropia</b>.</p>' +
        '<p><b>Mistura</b> reúne duas ou mais substâncias. Se apresenta aspecto uniforme (uma única <b>fase</b>), é <b>homogênea</b> (ou solução, como água + sal dissolvido, ar filtrado, ligas metálicas). Se apresenta duas ou mais fases visíveis (a olho nu ou microscópio), é <b>heterogênea</b> (água + óleo, água + gelo, granito, sangue).</p>' +
        '<table class="tab"><tr><th>Sistema</th><th>Fusão (PF)</th><th>Ebulição (PE)</th><th>Exemplo clássico</th></tr>' +
        '<tr><td>Substância pura</td><td>Constante (patamar)</td><td>Constante (patamar)</td><td>Água destilada, etanol puro</td></tr>' +
        '<tr><td>Mistura comum</td><td>Variável (faixa)</td><td>Variável (faixa)</td><td>Água + sal de cozinha</td></tr>' +
        '<tr><td>Mistura eutética</td><td>Constante (patamar)</td><td>Variável (faixa)</td><td>Solda (63% Sn + 37% Pb)</td></tr>' +
        '<tr><td>Mistura azeotrópica</td><td>Variável (faixa)</td><td>Constante (patamar)</td><td>Álcool 96% + água 4%</td></tr></table>' +
        '<div class="exemplo"><b>Atenção ao gelo na água:</b> água líquida + cubos de gelo tem <b>2 fases</b> (heterogêneo), mas apenas <b>1 componente</b> (substância pura em dois estados físicos). Não chame isso de mistura!</div>',
      guarde: 'Dois patamares horizontais = substância pura. Só PF constante = eutética. Só PE constante = azeotrópica.'
    },
    {
      titulo: 'Separação de misturas: qual propriedade física manda?',
      html: '<p>Para acertar qualquer questão de separação, pare de decorar nomes isolados e associe cada método à <b>propriedade física explorada</b>:</p>' +
        '<table class="tab"><tr><th>Tipo de mistura</th><th>Método</th><th>Propriedade explorada</th><th>Aplicação típica</th></tr>' +
        '<tr><td>Sólido + líquido (heterog.)</td><td>Filtração (simples ou a vácuo)</td><td>Tamanho de partícula</td><td>Coar café, reter areia/lodo</td></tr>' +
        '<tr><td>Sólido + líquido / líq. imiscíveis</td><td>Decantação (ou funil de bromo)</td><td>Densidade</td><td>Água + areia; água + óleo</td></tr>' +
        '<tr><td>Sólido fino + líquido</td><td>Centrifugação</td><td>Densidade (acelerada)</td><td>Separar plasma e células do sangue</td></tr>' +
        '<tr><td>Sólido + sólido (heterog.)</td><td>Flotação (ou dissolução fracionada)</td><td>Densidade intermediária / solubilidade</td><td>Separar plásticos em tanques; areia + sal</td></tr>' +
        '<tr><td>Sólido + líquido (homog.)</td><td>Evaporação ou destilação simples</td><td>Ponto de ebulição (volatilidade)</td><td>Salinas; recuperar água de água + sal</td></tr>' +
        '<tr><td>Líquido + líquido (homog.)</td><td>Destilação fracionada</td><td>Diferença de ponto de ebulição</td><td>Refino do petróleo; ar liquefeito</td></tr>' +
        '<tr><td>Mistura com soluto afinidade</td><td>Extração por solvente</td><td>Solubilidade seletiva</td><td>Teste de etanol na gasolina; café/chás</td></tr></table>' +
        '<div class="exemplo"><b>Destilação simples × fracionada:</b> na simples, um componente não é volátil (sólido + líquido) ou os PE são muito distantes. Na fracionada, a coluna de fracionamento separa líquidos miscíveis com PE relativamente próximos — mas falha em <b>misturas azeotrópicas</b>, pois ambos evaporam juntos na mesma proporção.</div>',
      guarde: 'Heterogênea = métodos mecânicos (filtrar, decantar, centrifugar, flotar). Homogênea = mudança de fase ou solubilidade (destilar, evaporar, extrair).'
    },
    {
      titulo: 'Densidade e Estação de Tratamento de Água (ETA)',
      html: '<p>A <b>densidade</b> (<b>d = m / V</b>) decide quem sobe e quem desce em líquidos imiscíveis ou na <b>flotação</b> de sólidos (como plásticos recicláveis ou serragem + areia): se d<sub>objeto</sub> &lt; d<sub>líquido</sub>, ele flutua; se d<sub>objeto</sub> &gt; d<sub>líquido</sub>, ele afunda. A água pura a 25 °C tem d ≈ 1,0 g/cm³.</p>' +
        '<p>Na <b>ETA</b>, a água bruta de rio ou represa passa por uma sequência lógica para remover primeiro partículas grandes, depois coloides finíssimos e, por fim, microrganismos:</p>' +
        '<ol><li><b>Gradeamento/peneiramento:</b> retém galhos, folhas e lixo grosso.</li>' +
        '<li><b>Coagulação e floculação:</b> adicionam-se <b>sulfato de alumínio</b> (Al₂(SO₄)₃) e <b>cal</b> (Ca(OH)₂), formando flocos gelatinosos de <b>Al(OH)₃</b> que agregam argila e coloides finos.</li>' +
        '<li><b>Decantação:</b> em tanques amplos e lentos, os flocos mais densos depositam-se no fundo como lodo.</li>' +
        '<li><b>Filtração:</b> a água atravessa camadas de cascalho, areia e <b>carvão ativado</b> (que adsorve odor, sabor e cor).</li>' +
        '<li><b>Desinfecção (cloração) e fluoretação:</b> cloro elimina bactérias e vírus; fluoreto previne cáries; ajusta-se o pH final.</li></ol>' +
        '<div class="alerta"><b>Cuidado:</b> a ETA <b>não usa destilação</b> (seria cara demais em larga escala) e <b>não dessaliniza</b> água do mar (para água salgada usa-se osmose reversa ou destilação).</div>',
      guarde: 'Na ETA: coagular/flocular (Al(OH)₃ junta sujeira fina) → decantar (gravidade) → filtrar (areia + carvão ativado) → clorar (desinfetar).'
    }
  ],

  dica: {
    itens: [
      ['Lei do gráfico de aquecimento', 'Olhe apenas para os trechos de mudança de estado (inclinação menor ou reta horizontal). Reta horizontal = temperatura constante; rampa inclinada = faixa variável.'],
      ['Funil de decantação (bromo)', 'Só funciona para líquidos imiscíveis (mistura heterogênea). Se os líquidos se misturam (água + álcool), o funil não separa nada — vá de destilação fracionada.'],
      ['Carvão ativado na filtração', 'Não confunda filtração comum (tamanho) com adsorção: o carvão ativado retém moléculas que causam cheiro e gosto ruim na superfície porosa.'],
      ['Dissolução fracionada', 'Clássico para areia + sal: adicione água (só o sal dissolve), filtre (retém areia) e evapore/destile o filtrado (recupera o sal).']
    ],
    mnemonico: 'EU-tética funde constante; A-zeo-trópica ferve constante.',
    mnemonicoNota: 'Lembre da ordem alfabética: A (Azeotrópica) segura a Ebulição no alto; EU (Eutética) segura a Fusão embaixo.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um laboratório recebeu uma amostra líquida transparente composta por dois líquidos miscíveis e a resfriou até −30 °C. Em seguida, aqueceu-a sob taxa constante de calor a 1 atm, registrando a temperatura ao longo do tempo. Sabe-se que a fusão ocorreu entre 2 min e 8 min e a ebulição entre 12 min e 16 min.</p><p>Com base na curva de aquecimento apresentada, a amostra analisada corresponde a uma</p>',
        grafico: {
          tipo: 'line',
          titulo: 'Curva de aquecimento da amostra a 1 atm',
          xLabel: 'Tempo de aquecimento (min)',
          yLabel: 'Temperatura (°C)',
          suave: false,
          zero: false,
          x: ['0', '2', '4', '6', '8', '10', '12', '14', '16', '18'],
          y: [-30, -10, -8, -5, -2, 38, 78, 78, 78, 98]
        },
        alternativas: {
          A: 'substância pura simples, pois apresenta ponto de ebulição constante a 78 °C.',
          B: 'substância pura composta, pois é formada por dois líquidos completamente miscíveis.',
          C: 'mistura comum, podendo ser totalmente separada em seus componentes por destilação simples.',
          D: 'mistura eutética, caracterizada por temperatura de fusão constante e ebulição variável.',
          E: 'mistura azeotrópica, cuja separação completa não ocorre por destilação fracionada convencional a 1 atm.'
        },
        correta: 'E'
      },
      passos: [
        'Observe o intervalo da <b>fusão</b> (2 a 8 min): a temperatura sobe de −10 °C até −2 °C. Não há patamar horizontal, portanto a fusão é <b>variável</b> (isso já elimina substância pura e eutética).',
        'Observe o intervalo da <b>ebulição</b> (12 a 16 min): a temperatura permanece rigorosamente constante em <b>78 °C</b> (patamar horizontal).',
        'Fusão variável + ebulição constante define uma <b>mistura azeotrópica</b> (como etanol 96% + água 4%). Como ela ferve a temperatura fixa mantendo a mesma composição no vapor, a destilação fracionada comum a 1 atm não consegue separá-la completamente.'
      ],
      atalho: 'Patamar só na ebulição = azeótropo (e o etanol 96% ferve justamente perto de 78 °C). Dois patamares = pura; só na fusão = eutética.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma cooperativa de reciclagem recebeu uma mistura triturada de quatro plásticos insolúveis em água: polipropileno (PP), polietileno de alta densidade (PEAD), poliestireno (PS) e poli(tereftalato de etileno) (PET). Para separá-los por densidade, a mistura é colocada primeiro no Tanque 1, contendo água pura (d = 1,00 g/cm³). A fração que afunda no Tanque 1 é recolhida e transferida para o Tanque 2, contendo solução aquosa saturada de NaCl (d = 1,20 g/cm³).</p><table class="q-tab"><tr><th>Plástico</th><th>Densidade (g/cm³)</th></tr><tr><td>PP</td><td>0,90</td></tr><tr><td>PEAD</td><td>0,96</td></tr><tr><td>PS</td><td>1,05</td></tr><tr><td>PET</td><td>1,38</td></tr></table><p>Os plásticos que permanecerão, respectivamente, <b>flutuando</b> e <b>afundados</b> no Tanque 2 são</p>',
        alternativas: {
          A: 'PP e PEAD.',
          B: 'PEAD e PS.',
          C: 'PS e PET.',
          D: 'PET e PS.',
          E: 'PP e PET.'
        },
        correta: 'C'
      },
      passos: [
        'No Tanque 1 (d = 1,00 g/cm³): flutuam os menos densos que a água — PP (0,90) e PEAD (0,96). Afundam os mais densos — <b>PS (1,05)</b> e <b>PET (1,38)</b>.',
        'Apenas a fração que afundou (PS e PET) segue para o Tanque 2 (d = 1,20 g/cm³).',
        'No Tanque 2: o <b>PS (1,05 < 1,20) flutua</b> e o <b>PET (1,38 > 1,20) afunda</b>.'
      ],
      atalho: 'Faça um corte na tabela em 1,00 (ficam os de baixo: PS e PET) e outro corte em 1,20 (acima flutua, abaixo afunda).'
    }
  ],

  pegadinhas: [
    ['Chamar água líquida + gelo de mistura heterogênea', 'É um sistema heterogêneo (2 fases), mas NÃO é mistura: há apenas uma substância (H₂O) em dois estados físicos.'],
    ['Confundir destilação simples com destilação fracionada', 'Água + álcool são dois líquidos miscíveis: exige destilação fracionada (com coluna de fracionamento). Água + sal (sólido dissolvido) resolve-se com destilação simples.'],
    ['Trocar eutética por azeotrópica no gráfico', 'Eutética tem patamar plano na fusão (parte de baixo do gráfico); azeotrópica tem patamar plano na ebulição (parte de cima).'],
    ['Achar que a ETA remove sal dissolvido na filtração', 'Filtro de areia e decantação só removem sólidos insolúveis em suspensão. Sais dissolvidos atravessam o filtro intactos.']
  ],

  checagem: [
    'Quantas fases (aspectos visuais) e quantos componentes (substâncias distintas) há no sistema?',
    'No gráfico de aquecimento, o patamar horizontal está na fusão, na ebulição, em ambos ou em nenhum?',
    'Os líquidos da questão são miscíveis (destilação) ou imiscíveis (decantação/funil)?',
    'Na ordem da ETA, a coagulação/floculação vem antes da decantação e da filtração?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma Estação de Tratamento de Água (ETA), a água bruta captada de um rio apresenta partículas muito finas de argila em suspensão coloidal que demorariam dias para sedimentar espontaneamente. Para acelerar a clarificação, adicionam-se sulfato de alumínio e hidróxido de cálcio, formando um precipitado gelatinoso de hidróxido de alumínio, Al(OH)₃, que aglomera a sujeira em flocos maiores e mais densos.</p><p>As duas etapas físicas sequenciais que ocorrem logo após a formação desses flocos, permitindo sua remoção antes da desinfecção com cloro, são</p>',
      alternativas: {
        A: 'destilação simples e centrifugação.',
        B: 'decantação e filtração.',
        C: 'flotação e sublimação.',
        D: 'extração por solvente e evaporação.',
        E: 'destilação fracionada e peneiração.'
      },
      correta: 'B',
      comentario: 'Após a coagulação/floculação, os flocos densos de Al(OH)₃ com impurezas sedimentam no fundo do tanque por decantação; em seguida, a água sobrenadante passa por filtros de cascalho, areia e carvão ativado (filtração) para reter flocos residuais antes da cloração. Destilação (A e E) não é usada em ETAs urbanas pelo altíssimo custo energético.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma aula experimental a 25 °C e 1 atm, um estudante adicionou em um béquer água líquida, cloreto de sódio (NaCl) em quantidade totalmente dissolvida, hexano líquido (imiscível em água e menos denso que ela) e dois cubos de gelo.</p><p>Desprezando o ar acima da superfície, o sistema formado no interior do béquer é classificado corretamente como uma mistura</p>',
      alternativas: {
        A: 'homogênea, com 3 fases e 4 componentes.',
        B: 'heterogênea, com 4 fases e 4 componentes.',
        C: 'heterogênea, com 3 fases e 4 componentes.',
        D: 'heterogênea, com 3 fases e 3 componentes.',
        E: 'homogênea, com 2 fases e 3 componentes.'
      },
      correta: 'D',
      comentario: 'Há 3 fases distintas: (1) solução aquosa líquida (água + NaCl dissolvido), (2) fase líquida superior de hexano e (3) fase sólida dos cubos de gelo. Porém há apenas 3 componentes químicos (substâncias): H₂O (água líquida e gelo são a mesma substância!), NaCl e hexano. Quem contou 4 componentes (B e C) tratou gelo e água como substâncias diferentes.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>No refino do petróleo bruto, a mistura complexa de hidrocarbonetos é aquecida em uma fornalha e enviada a uma torre de fracionamento com gradiente de temperatura — mais quente na base e mais fria no topo — onde cada fração condensa em bandejas específicas. A tabela resume as faixas aproximadas de temperatura de ebulição de quatro frações.</p><table class="q-tab"><tr><th>Fração do petróleo</th><th>Faixa de ebulição (°C)</th></tr><tr><td>Gás liquefeito de petróleo (GLP)</td><td>abaixo de 40</td></tr><tr><td>Gasolina</td><td>40 a 175</td></tr><tr><td>Querosene</td><td>175 a 250</td></tr><tr><td>Óleo diesel</td><td>250 a 350</td></tr></table><p>O método de separação empregado na torre e a fração recolhida mais próxima ao <b>topo</b> da coluna são, respectivamente,</p>',
      alternativas: {
        A: 'destilação fracionada e GLP.',
        B: 'destilação simples e óleo diesel.',
        C: 'extração por solvente e gasolina.',
        D: 'decantação fracionada e óleo diesel.',
        E: 'destilação fracionada e querosene.'
      },
      correta: 'A',
      comentario: 'O petróleo é uma mistura homogênea de hidrocarbonetos com pontos de ebulição próximos, exigindo destilação fracionada. Quanto menor o ponto de ebulição (cadeia carbônica menor e mais volátil), mais alto o vapor sobe na torre até condensar ou sair como gás no topo: é o caso do GLP (abaixo de 40 °C). O óleo diesel (B e D), menos volátil, sai mais próximo à base.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Para fiscalizar o teor de etanol anidro adicionado à gasolina vendida em um posto, realiza-se o teste da proveta: em uma proveta graduada de 100 mL, misturam-se 50 mL de gasolina com 50 mL de solução aquosa saturada de NaCl. Após agitação e repouso, formam-se duas fases líquidas imiscíveis: o volume da fase inferior (aquosa) aumentou de 50 mL para 65 mL, e o volume da fase superior (gasolina sem etanol) diminuiu para 35 mL.</p><p>O método físico-químico que transfere o etanol da gasolina para a fase aquosa e o teor percentual (v/v) de etanol encontrado nessa amostra de gasolina são, respectivamente,</p>',
      alternativas: {
        A: 'destilação simples e 15%.',
        B: 'filtração a vácuo e 35%.',
        C: 'extração por solvente e 30%.',
        D: 'centrifugação e 65%.',
        E: 'extração por solvente e 15%.'
      },
      correta: 'C',
      comentario: 'Como o etanol é muito mais solúvel na água (interação por ligações de hidrogênio) do que nos hidrocarbonetos apolares da gasolina, ele migra para a fase aquosa por extração por solvente (seguida de decantação). O volume de etanol extraído foi 65 − 50 = 15 mL em uma amostra inicial de 50 mL de gasolina: (15 / 50) × 100% = 30%. A pegadinha E (15%) esquece de dividir pelo volume inicial da gasolina (50 mL).'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Duas amostras sólidas distintas, X e Y, foram aquecidas separadamente sob fornecimento constante de calor a 1 atm. Em ambos os ensaios, a fusão ocorreu entre 4 min e 8 min e a ebulição entre 12 min e 16 min, produzindo as curvas registradas no gráfico.</p><p>Analisando o comportamento térmico das duas amostras, conclui-se corretamente que</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Curvas de aquecimento das amostras X e Y (1 atm)',
        xLabel: 'Tempo de aquecimento (min)',
        yLabel: 'Temperatura (°C)',
        suave: false,
        zero: false,
        x: ['0', '2', '4', '6', '8', '10', '12', '14', '16', '18'],
        series: [
          { label: 'Amostra X', data: [20, 50, 80, 80, 80, 120, 160, 160, 160, 200] },
          { label: 'Amostra Y', data: [20, 40, 60, 60, 60, 95, 130, 145, 160, 195] }
        ]
      },
      alternativas: {
        A: 'X é uma mistura azeotrópica e Y é uma mistura comum, pois ambas têm ebulição variável.',
        B: 'X é uma substância pura e Y é uma mistura azeotrópica, encontrando-se ambas sólidas a 70 °C.',
        C: 'X e Y são substâncias puras diferentes, pois apresentam temperaturas de fusão distintas.',
        D: 'X é uma mistura eutética e Y é uma substância pura, sendo X líquida e Y sólida a 70 °C.',
        E: 'X é uma substância pura e Y é uma mistura eutética, sendo X sólida e Y líquida a 70 °C.'
      },
      correta: 'E',
      comentario: 'A amostra X possui dois patamares horizontais: fusão constante a 80 °C e ebulição constante a 160 °C — trata-se de uma substância pura; a 70 °C (abaixo de seu PF de 80 °C), X ainda está sólida. A amostra Y possui fusão constante a 60 °C, mas sua ebulição ocorre em uma faixa crescente de 130 °C a 160 °C — característica de mistura eutética; a 70 °C (entre 60 °C e 130 °C), Y já está líquida.'
    }
  ]
};
