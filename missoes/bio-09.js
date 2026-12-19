/* Missão · Biologia 09 · Botânica (fisiologia, anatomia e adaptações)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-09'] = {
  id: 'bio-09',
  materia: 'bio',
  titulo: 'Botânica (fisiologia, anatomia e adaptações)',
  gancho: 'Toda estrutura de uma planta resolve um problema físico do ambiente: subir água, segurar umidade ou dispersar descendentes.',
  minutos: 35,

  abertura: {
    incidencia: '7,1% das questões de Biologia no ENEM (Nota 6/10 · Núcleo) — cerca de 1 a 2 questões por prova, frequentemente conectadas a ecologia e biomas brasileiros',
    porque: 'O ENEM não cobra decoreba de nomes científicos ou classificações estéreis. A prova cobra a lógica funcional: quais novidades evolutivas permitiram às plantas conquistar o ambiente terrestre, como a água sobe até o topo de uma árvore sem coração bombeando, como hormônios controlam o crescimento e o amadurecimento de frutos e como raízes, caules e folhas se adaptam à Caatinga, ao Cerrado e ao Manguezal.',
    estudar: [
      'Evolução dos quatro grupos vegetais: briófitas, pteridófitas, gimnospermas e angiospermas',
      'Transporte de seivas: xilema (coesão-tensão) vs. floema (anel de Malpighi)',
      'Estômatos, transpiração e controle osmótico da abertura estomática',
      'Fitormônios mais cobrados: auxina, etileno e ácido abscísico (ABA)',
      'Adaptações vegetais a biomas: xerófitas (Caatinga), Manguezal e Cerrado'
    ],
    formulas: [
      ['B → P → G → A', 'vasos (P), grão de pólen e semente (G), flor e fruto (A)'],
      ['Xilema (seiva bruta)', 'água + sais minerais · raiz → folhas · células mortas (coesão-tensão)'],
      ['Floema (seiva elaborada)', 'açúcares (sacarose) · folhas → consumo/reserva · células vivas'],
      ['Estômato aberto', 'K⁺ entra nas células-guarda → água entra por osmose → turgescência'],
      ['Auxina / Etileno / ABA', 'alongamento (fototropismo) / amadurecimento (gás) / fecha estômato na seca']
    ],
    napratica: 'Em vez de perguntar "qual o nome do tecido?", o ENEM mostra um gráfico de abertura estomática ao longo de 24 horas, uma prática agrícola com frutos ou uma árvore com raízes aéreas no mangue e pede a explicação fisiológica.'
  },

  teoria: [
    {
      titulo: 'Evolução dos grupos vegetais: a conquista da terra firme',
      html: '<p>A história evolutiva das plantas é a história de <b>reduzir a dependência da água</b> — primeiro para crescer em altura e depois para se reproduzir em ambientes secos. Cada grande grupo marca o surgimento de novidades evolutivas que se acumulam nos grupos seguintes.</p>' +
        '<table class="tab"><tr><th>Grupo</th><th>Novidade evolutiva</th><th>Vasos</th><th>Água p/ fecundação</th><th>Fase dominante</th><th>Exemplos</th></tr>' +
        '<tr><td><b>Briófitas</b></td><td>Embrião protegido (cutícula simples)</td><td>Não (avasculares)</td><td>Sim (anterozoides nadam)</td><td>Gametófito (n)</td><td>Musgos, hepáticas</td></tr>' +
        '<tr><td><b>Pteridófitas</b></td><td>Tecidos condutores (xilema e floema)</td><td>Sim</td><td>Sim</td><td>Esporófito (2n)</td><td>Samambaias, avencas</td></tr>' +
        '<tr><td><b>Gimnospermas</b></td><td>Grão de pólen (tubo polínico) e semente nua</td><td>Sim</td><td>Não (sifonogamia)</td><td>Esporófito (2n)</td><td>Pinheiros, araucárias</td></tr>' +
        '<tr><td><b>Angiospermas</b></td><td>Flor e fruto (dupla fecundação)</td><td>Sim</td><td>Não</td><td>Esporófito (2n)</td><td>Ipê, mangueira, milho</td></tr></table>' +
        '<div class="exemplo"><b>Salto decisivo:</b> as <b>briófitas</b> são pequenas porque transportam água célula a célula, por difusão e osmose. Já as <b>gimnospermas</b> dispensaram a água na fecundação graças ao <b>tubo polínico</b>; e as <b>angiospermas</b> dominaram o planeta porque a flor atrai polinizadores e o fruto protege a semente e facilita sua dispersão por animais.</div>',
      guarde: 'Vasos surgem nas pteridófitas; semente e independência de água na fecundação surgem nas gimnospermas; flor e fruto são exclusivos das angiospermas.'
    },
    {
      titulo: 'Condução de seivas, estômatos e fitormônios',
      html: '<p>Nas plantas vasculares, dois tecidos dividem o transporte interno:</p>' +
        '<ul><li><b>Xilema (lenho):</b> conduz a <b>seiva bruta</b> (água e sais minerais) das raízes às folhas por vasos de células mortas lignificadas. A subida contra a gravidade é explicada pela <b>teoria da coesão-tensão (Dixon)</b>: a transpiração nas folhas cria sucção (tensão), puxando uma coluna contínua de água mantida unida por ligações de hidrogênio (coesão) e aderida às paredes dos vasos (adesão).</li>' +
        '<li><b>Floema (líber):</b> conduz a <b>seiva elaborada</b> (açúcares produzidos na fotossíntese) das folhas para órgãos consumidores ou de reserva, por células vivas. Retirar um anel completo da casca do caule (<b>anelamento de Malpighi</b>) interrompe o floema: a seiva elaborada acumula acima do corte e a raiz morre de inanição, levando a planta inteira à morte depois.</li></ul>' +
        '<p>As trocas gasosas (entrada de CO₂ e perda de vapor d\'água) ocorrem pelos <b>estômatos</b>. Na presença de luz e boa hidratação, íons <b>K⁺</b> são bombeados para dentro das células-guarda; o meio interno fica hipertônico, a água entra por osmose, as células ficam <b>túrgidas</b> e o ostíolo se abre. Sob seca, o processo se inverte e o estômato fecha.</p>' +
        '<table class="tab"><tr><th>Fitormônio</th><th>Ação principal cobrada no ENEM</th></tr>' +
        '<tr><td><b>Auxina (AIA)</b></td><td>Promove alongamento celular. No <b>fototropismo</b>, migra para o lado sombreado do caule, que cresce mais e curva o ápice em direção à luz. Também mantém a dominância apical (poda estimula ramos laterais).</td></tr>' +
        '<tr><td><b>Etileno</b></td><td>Único fitormônio <b>gasoso</b>. Acelera o amadurecimento de frutos climatéricos (banana, manga, tomate) e promove a queda (abscisão) de folhas e frutos.</td></tr>' +
        '<tr><td><b>Ácido abscísico (ABA)</b></td><td>Hormônio do estresse hídrico: induz o <b>fechamento dos estômatos</b> na seca e mantém a dormência de sementes e gemas.</td></tr>' +
        '<tr><td><b>Giberelina / Citocinina</b></td><td>Giberelina quebra dormência de sementes e alonga caules; citocinina estimula divisão celular e retarda o envelhecimento foliar.</td></tr></table>',
      guarde: 'Transpiração puxa o xilema; o anel de Malpighi corta o floema. Etileno amadurece (gás), ABA fecha estômatos na seca e auxina comanda o fototropismo.'
    },
    {
      titulo: 'Adaptações morfofisiológicas aos biomas brasileiros',
      html: '<p>A forma de uma folha ou de uma raiz no ENEM quase sempre traduz a principal limitação física do bioma onde a planta vive.</p>' +
        '<table class="tab"><tr><th>Bioma / Ambiente</th><th>Desafio ambiental</th><th>Adaptações clássicas</th></tr>' +
        '<tr><td><b>Caatinga (xerófitas)</b></td><td>Escassez hídrica severa, calor e alta insolação</td><td>Folhas reduzidas a <b>espinhos</b> (reduz transpiração), caule fotossintetizante com parênquima aquífero (cladódio), cutícula espessa, queda de folhas na seca (caducifólias) e <b>metabolismo CAM</b> (estômatos abertos à noite).</td></tr>' +
        '<tr><td><b>Manguezal</b></td><td>Solo lodoso, instável, salino e pobre em O₂ (anóxico)</td><td><b>Pneumatóforos</b> (raízes respiratórias com geotropismo negativo e lenticelas para captar O₂ do ar), raízes-escora (sustentação), glândulas excretoras de sal e sementes que germinam ainda na planta-mãe (viviparidade).</td></tr>' +
        '<tr><td><b>Cerrado</b></td><td>Seca sazonal, fogo natural periódico e solo ácido (rico em Al³⁺)</td><td>Casca espessa (<b>súber desenvolvido</b>) como isolante térmico contra o fogo, caules retorcidos, raízes profundas e órgãos subterrâneos de reserva (<b>xilopódios</b>) para rebrota, folhas coriáceas com pelos (tricomas).</td></tr></table>' +
        '<div class="alerta"><b>Atenção ao cerrado:</b> os troncos tortuosos do Cerrado não são "culpa da falta de água" isolada, mas do conjunto de fatores edáficos (solo ácido com alumínio tóxico) e queimadas periódicas que danificam gemas apicais e estimulam brotamentos laterais.</div>',
      guarde: 'Caatinga economiza água (espinhos, cutícula, CAM); Mangue resolve falta de O₂ e excesso de sal (pneumatóforos); Cerrado resiste ao fogo e à seca (súber grosso e raízes profundas).'
    }
  ],

  dica: {
    itens: [
      ['Lei do anelamento', 'O floema fica na casca (mais externo) e o xilema no lenho (mais interno). Cortar a casca em anel não impede a água de subir de imediato, mas corta o açúcar que desce até a raiz.'],
      ['Caule vs. Raiz na auxina', 'A mesma concentração de auxina que estimula o alongamento no caule costuma inibir o alongamento na raiz. Por isso o caule faz fototropismo positivo e geotropismo negativo, enquanto a raiz faz o oposto.'],
      ['Fruto no jornal ou com banana madura', 'Viu fruta embrulhada amadurecendo mais rápido? A resposta é sempre acúmulo do gás etileno produzido pelo próprio fruto (ou pelo fruto vizinho já maduro).'],
      ['Clima seco na tabela de estômatos', 'Planta que fecha estômatos no pico do sol do meio-dia e abre à noite é xerófita CAM: fixa CO₂ no escuro para não desidratar sob o calor diurno.']
    ],
    mnemonico: 'Xilema sobe Bruta; Floema leva Elaborada — e o Anel de Malpighi mata a raiz de fome.',
    mnemonicoNota: 'Lembre-se de que a folha continua verde no início porque o xilema central ainda leva água; a planta só morre quando a raiz esgota suas reservas.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em uma prática de manejo para obter frutos maiores e mais doces em uma árvore frutífera, um agricultor removeu um anel completo da casca de um galho lateral, retirando a região mais externa do caule sem atingir o lenho central. Semanas depois, observou-se um inchaço acima do corte e frutos mais adocicados nesse galho; porém, quando o mesmo procedimento foi repetido no tronco principal, toda a árvore morreu meses mais tarde.</p><p>A morte da árvore após o anelamento do tronco principal ocorre primariamente porque</p>',
        alternativas: {
          A: 'o transporte de água e sais minerais até as folhas é interrompido imediatamente pelo corte do xilema.',
          B: 'a transpiração foliar aumenta de forma descontrolada devido à exposição direta das células do lenho.',
          C: 'o bloqueio do floema impede a chegada de nutrientes orgânicos às raízes, que morrem e deixam de absorver água.',
          D: 'o acúmulo de auxina acima do corte provoca a morte imediata dos tecidos fotossintetizantes da copa.',
          E: 'a entrada de gás carbônico pelos estômatos cessa pela ausência de circulação de seiva bruta no tronco.'
        },
        correta: 'C'
      },
      passos: [
        'Identifique o tecido retirado no anel da casca: o <b>floema</b> (vasos liberianos), localizado na periferia do caule.',
        'Como o xilema (lenho central) foi preservado, a água continua subindo inicialmente para as folhas.',
        'Sem o floema, a seiva elaborada (sacarose) produzida na copa acumula-se acima do corte (o que explica o inchaço e os frutos mais doces no galho lateral), mas <b>não chega às raízes</b>.',
        'Com o esgotamento das reservas, as raízes morrem por falta de nutrientes orgânicos e cessam a absorção de água, matando a árvore inteira.'
      ],
      atalho: 'Anel de Malpighi = corte do floema. Primeiro morre a raiz (sem açúcar), depois morre a copa (sem água).'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Em um experimento escolar, mudas de feijão foram mantidas em uma caixa fechada com apenas uma pequena abertura lateral por onde entrava luz solar. Após alguns dias, verificou-se que os caules de todas as mudas haviam se curvado em direção à abertura iluminada.</p><p>Esse movimento de crescimento orientado é explicado fisiologicamente porque a luz unilateral provoca</p>',
        alternativas: {
          A: 'maior concentração de auxina no lado sombreado do caule, estimulando maior alongamento celular nessa face.',
          B: 'degradação total da auxina no lado sombreado, fazendo as células da face iluminada se dividirem mais rápido.',
          C: 'migração de ácido abscísico para o lado iluminado, acelerando a fotossíntese e o crescimento dessa face.',
          D: 'acúmulo de etileno na face sombreada, promovendo o encurtamento das células voltadas para o escuro.',
          E: 'fechamento dos estômatos do lado sombreado, aumentando a pressão do xilema apenas na face voltada à luz.'
        },
        correta: 'A'
      },
      passos: [
        'O fenômeno descrito é o <b>fototropismo positivo</b> do caule (curvatura de crescimento em direção à luz).',
        'Sob iluminação unilateral, o fitormônio <b>auxina (AIA)</b> redistribui-se, acumulando-se em maior concentração no <b>lado sombreado</b> do ápice caulinar.',
        'No caule, a maior concentração de auxina estimula maior <b>alongamento celular</b>: como o lado sombreado estica mais que o lado iluminado, o caule se curva em direção à luz.'
      ],
      atalho: 'Para curvar para a direita (luz), o lado esquerdo (sombra) precisa ficar mais comprido. Auxina foge da luz e estica o lado escuro do caule.'
    }
  ],

  pegadinhas: [
    ['Achar que espinhos de cactos existem apenas para defesa', 'A defesa contra herbívoros é benefício secundário; a principal função fisiológica dos espinhos (folhas modificadas) é reduzir drasticamente a superfície de perda de água por transpiração.'],
    ['Trocar xilema por floema no anelamento de Malpighi', 'A casca contém o floema (seiva elaborada); o xilema fica mais interno, no lenho. O corte da casca não bloqueia a água imediatamente.'],
    ['Dizer que gimnospermas possuem frutos (como o pinhão)', 'O pinhão é uma semente nua, não um fruto. Fruto verdadeiro origina-se do desenvolvimento do ovário da flor e é exclusivo das angiospermas.'],
    ['Achar que briófitas são pequenas por "falta de sol"', 'Briófitas não têm tecidos condutores (xilema e floema) nem lignina para sustentação; o transporte célula a célula limita seu porte a poucos centímetros.']
  ],

  checagem: [
    'Qual novidade evolutiva libertou a fecundação vegetal da água líquida?',
    'No anel de Malpighi, qual tecido foi cortado e qual órgão da planta morre primeiro?',
    'O que acontece com os íons K⁺ e com a água quando o estômato fecha na seca?',
    'Qual é a função dos pneumatóforos no manguezal e do súber espesso no cerrado?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Ao longo da evolução das plantas terrestres, um grupo conseguiu expandir-se para ambientes mais secos e distantes de corpos d\'água porque deixou de depender da água líquida para o deslocamento do gameta masculino até a oosfera, passando a contar também com uma estrutura de proteção e nutrição para o embrião.</p><p>As duas novidades evolutivas descritas surgiram juntas, pela primeira vez, nas</p>',
      alternativas: {
        A: 'pteridófitas, representadas pelo surgimento dos vasos condutores e dos esporos.',
        B: 'gimnospermas, representadas pelo grão de pólen com tubo polínico e pela semente.',
        C: 'briófitas, representadas pela cutícula impermeável e pelos rizoides absorventes.',
        D: 'angiospermas, representadas exclusivamente pela presença de flores vistosas e frutos carnosos.',
        E: 'pteridófitas, representadas pela formação de sementes aladas dispersas pelo vento.'
      },
      correta: 'B',
      comentario: 'A independência da água para a fecundação veio com o grão de pólen e a formação do tubo polínico (sifonogamia), e a proteção/nutrição do embrião veio com a semente — novidades que estrearam nas gimnospermas. Pteridófitas ainda dependem de água para fecundação (A e E erradas), e flores/frutos das angiospermas (D) vieram depois.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Uma prática doméstica muito comum para acelerar o amadurecimento de abacates ou mamões ainda verdes consiste em embrulhá-los em folhas de jornal junto a uma banana já madura, mantendo o pacote fechado por dois dias.</p><p>Essa prática funciona porque o ambiente fechado retém um fitormônio gasoso liberado pela banana madura, denominado</p>',
      alternativas: {
        A: 'auxina, que estimula o alongamento rápido das células da polpa do fruto.',
        B: 'giberelina, que promove a quebra da dormência das sementes internas.',
        C: 'ácido abscísico, que impede a perda de água pela casca durante o armazenamento.',
        D: 'etileno, que desencadeia alterações bioquímicas associadas ao amadurecimento dos frutos.',
        E: 'citocinina, que acelera a divisão celular e impede o amolecimento das paredes celulares.'
      },
      correta: 'D',
      comentario: 'O etileno (C₂H₄) é o único fitormônio gasoso. Ao embrulhar frutos verdes com uma banana madura, concentra-se etileno no ar confinado, acelerando o amadurecimento dos frutos vizinhos (conversão de amido em açúcares, degradação de clorofila e amolecimento da polpa).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um ecofisiologista monitorou a abertura média dos estômatos ao longo de 24 horas em duas espécies vegetais (Espécie I e Espécie II) adaptadas a biomas brasileiros contrastantes, obtendo o perfil representado no gráfico.</p><p>Considerando a fisiologia estomática, a estratégia apresentada pela <b>Espécie II</b> é típica de plantas</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Abertura estomática ao longo do dia (%)',
        xLabel: 'Horário (h)',
        yLabel: 'Abertura estomática (%)',
        suave: true,
        x: ['0h', '4h', '8h', '12h', '16h', '20h', '24h'],
        series: [
          { label: 'Espécie I', data: [5, 10, 75, 95, 70, 15, 5] },
          { label: 'Espécie II', data: [85, 80, 10, 2, 5, 65, 85] }
        ]
      },
      alternativas: {
        A: 'de floresta tropical úmida, que realizam fotossíntese exclusivamente no período noturno sem necessidade de luz.',
        B: 'aquáticas submersas, que abrem os estômatos à noite para liberar oxigênio diretamente na coluna d\'água.',
        C: 'de manguezal, que fecham os estômatos ao meio-dia para impedir a entrada de sal marinho pelas folhas.',
        D: 'do cerrado, que mantêm estômatos abertos à noite apenas para absorver nitrogênio atmosférico do ar.',
        E: 'xerófitas de clima árido, que captam CO₂ durante a noite para reduzir a perda de água por transpiração sob o calor diurno.'
      },
      correta: 'E',
      comentario: 'A Espécie II abre os estômatos à noite (temperatura mais baixa e umidade relativa mais alta) e os mantém praticamente fechados durante o dia. Essa é a estratégia das plantas CAM (xerófitas, como cactáceas da Caatinga): fixam CO₂ à noite em ácidos orgânicos e realizam a etapa química da fotossíntese de dia com os estômatos fechados, economizando água. A alternativa A erra ao dizer que a fotossíntese dispensa luz.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Nos manguezais brasileiros, árvores como o mangue-preto (<i>Avicennia schaueriana</i>) desenvolvem-se em um solo lodoso, rico em matéria orgânica em decomposição, frequentemente alagado pela maré e com elevadas concentrações de sal. Uma característica marcante dessas árvores é a presença de numerosas raízes finas que crescem verticalmente para fora da lama, acima da superfície do solo, conhecidas como pneumatóforos.</p><p>A principal função fisiológica dos pneumatóforos nesse ambiente é</p>',
      alternativas: {
        A: 'captar gás oxigênio atmosférico por meio de lenticelas, suprindo a respiração celular das raízes submersas em solo pobre em O₂.',
        B: 'realizar fotossíntese subterrânea para compensar o sombreamento intenso do dossel do manguezal.',
        C: 'absorver água doce diretamente da atmosfera, substituindo completamente a absorção radicular de água do solo.',
        D: 'armazenar grandes volumes de amido para permitir a rebrota após incêndios frequentes na região costeira.',
        E: 'impedir a fixação de microrganismos decompositores na superfície da lama durante a maré baixa.'
      },
      correta: 'A',
      comentario: 'O solo alagado e lodoso do manguezal é hipóxico/anóxico (muito pobre em oxigênio dissolvido). Os pneumatóforos exibem geotropismo negativo, emergem acima da lama e possuem lenticelas (poros) e aerênquima que conduzem O₂ atmosférico para a respiração celular das porções radiculares submersas.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Durante uma estiagem prolongada no semiárido, mesmo sob intensa luminosidade ao meio-dia, diversas plantas reduzem drasticamente sua taxa de transpiração foliar antes que ocorra o colapso da coluna de água no xilema. Estudos fisiológicos demonstram que, ao detectar a queda do potencial hídrico no solo, as raízes enviam um sinal químico pela corrente transpiratória até a epiderme das folhas, disparando o fechamento rápido dos estômatos.</p><p>A sequência fisiológica que explica corretamente esse fechamento estomático sob déficit hídrico é:</p>',
      alternativas: {
        A: 'liberação de auxina pelas raízes → entrada ativa de K⁺ nas células-guarda → ganho de água por osmose → fechamento do ostíolo.',
        B: 'liberação de etileno pelas folhas → saída de glicose das células-guarda → aumento da turgescência → fechamento do ostíolo.',
        C: 'envio de ácido abscísico (ABA) → saída de íons K⁺ das células-guarda → saída de água por osmose e perda de turgor → fechamento do ostíolo.',
        D: 'envio de ácido abscísico (ABA) → entrada de íons K⁺ nas células-guarda → saída de água por transporte ativo → fechamento do ostíolo.',
        E: 'produção de giberelina nas raízes → bloqueio da fotossíntese nas células-guarda → aumento da pressão osmótica interna → fechamento do ostíolo.'
      },
      correta: 'C',
      comentario: 'Sob estresse hídrico, o ácido abscísico (ABA) sinaliza para as células-guarda promoverem a saída de íons K⁺ (e ânions). Com menor concentração de solutos no interior, a água sai das células-guarda por osmose; elas perdem turgescência (ficam flácidas) e o ostíolo se fecha, economizando água. Em D, o sentido do fluxo de K⁺ e o mecanismo de saída de água (osmose é passiva, não transporte ativo) estão invertidos.'
    }
  ]
};
