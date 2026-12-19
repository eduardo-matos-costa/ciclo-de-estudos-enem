/* Missão · Filosofia 02 · Fenomenologia, existencialismo e bioética
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['fil-02'] = {
  id: 'fil-02',
  materia: 'fil',
  titulo: 'Fenomenologia, existencialismo e bioética',
  gancho: 'Se não existe uma essência pronta dizendo quem você deve ser, a liberdade vira responsabilidade — inclusive diante da técnica e da vida.',
  minutos: 40,

  abertura: {
    incidencia: '17,2% das questões de Filosofia (Nota 4/10 · Alavancador 780+): temas conceituais de alto poder de desempate na TRI',
    porque: 'Filosofia contemporânea e bioética costumam gerar questões médias e difíceis porque desmontam chavões do senso comum: Nietzsche não prega apatia, Sartre não defende "fazer o que dá vontade sem consequências" e bioética não significa proibir a ciência. Dominar as definições precisas protege sua nota na faixa 780+.',
    estudar: [
      'Friedrich Nietzsche: crítica à metafísica e à moral tradicional, apolíneo vs. dionisíaco e eterno retorno',
      'Fenomenologia: intencionalidade da consciência (Husserl) e corpo vivido/percepção (Merleau-Ponty)',
      'Existencialismo: existência precede a essência, liberdade, responsabilidade e má-fé (Sartre); construção de gênero (Simone de Beauvoir)',
      'Ética da Responsabilidade (Hans Jonas): poder tecnológico, princípio da precaução e gerações futuras',
      'Bioética (autonomia, beneficência, não maleficência e justiça) e ética ambiental'
    ],
    formulas: [
      ['Apolíneo × Dionisíaco (Nietzsche)', 'ordem, medida e forma × impulso vital, paixão e criação trágica'],
      ['Intencionalidade (Husserl)', 'toda consciência é sempre consciência DE algo — rompe a separação rígida sujeito/objeto'],
      ['Existência precede a essência (Sartre)', 'primeiro existimos; depois, pelas escolhas, nos definimos — sem desculpas (má-fé)'],
      ['Imperativo de Hans Jonas', 'aja de modo que os efeitos da ação sejam compatíveis com a permanência de vida humana autêntica na Terra'],
      ['4 princípios da Bioética', 'autonomia, beneficência, não maleficência e justiça (Beauchamp e Childress)']
    ],
    napratica: 'Crítica a valores "eternos" que negam o corpo e a vida terrena aponta para Nietzsche; corpo que percebe o mundo antes de conceitualizá-lo aponta para Merleau-Ponty; responsabilidade técnica pelas gerações futuras aponta para Hans Jonas.'
  },

  teoria: [
    {
      titulo: 'Nietzsche e a fenomenologia: corpo, percepção e crítica à metafísica',
      html: '<p><b>Friedrich Nietzsche</b> faz uma crítica radical à <b>metafísica ocidental</b> (de Sócrates e Platão à moral cristã tradicional). Segundo ele, essa tradição inventou um "mundo verdadeiro" imóvel e suprassensível e, com isso, desvalorizou o corpo, os instintos e o <b>devir</b> (a mudança constante da vida terrena).</p>' +
        '<ul><li><b>Apolíneo × Dionisíaco:</b> em <i>O nascimento da tragédia</i>, o apolíneo representa ordem, clareza e forma; o dionisíaco representa o impulso vital, o excesso e a música. Para Nietzsche, o racionalismo socrático sufocou o dionisíaco.</li>' +
        '<li><b>Crise dos valores e eterno retorno:</b> o anúncio da "morte de Deus" diagnostica a perda de fundamentos absolutos da moral (<b>niilismo</b>). Em vez de cair na apatia (niilismo passivo), Nietzsche propõe a <b>transvaloração dos valores</b> e o teste do <b>eterno retorno</b>: viver de tal modo que você desejaria que cada instante se repetisse eternamente — afirmação plena da vida (<i>amor fati</i>).</li></ul>' +
        '<p>No início do século XX, a <b>fenomenologia</b> inaugura outro giro filosófico. <b>Edmund Husserl</b> critica o positivismo cientificista que reduz a realidade a fatos frios e propõe "voltar às coisas mesmas", analisando os fenômenos tais como se dão à experiência. Seu conceito central é a <b>intencionalidade</b>: a consciência não é uma caixa fechada separada do mundo; toda consciência é sempre <i>consciência de alguma coisa</i>. Para captar o vivido sem preconceitos, pratica-se a <b>epoché</b> (suspensão dos juízos prévios).</p>' +
        '<p><b>Maurice Merleau-Ponty</b> leva a fenomenologia ao corpo: contra o dualismo cartesiano que separa mente pensante e corpo-máquina, afirma que somos um <b>corpo vivido</b> no mundo. A <b>percepção</b> sensível não é um erro a ser corrigido pela razão, mas o fundamento originário de todo conhecimento.</p>' +
        '<table class="tab"><tr><th>Filósofo</th><th>Alvo principal da crítica</th><th>Conceito-chave</th></tr>' +
        '<tr><td>Nietzsche</td><td>Metafísica platônica e moral que nega o corpo</td><td>Apolíneo/dionisíaco, eterno retorno, afirmação da vida</td></tr>' +
        '<tr><td>Husserl</td><td>Cientificismo positivista que ignora a experiência vivida</td><td>Intencionalidade da consciência, fenômeno, epoché</td></tr>' +
        '<tr><td>Merleau-Ponty</td><td>Dualismo mente/corpo (Descartes)</td><td>Corpo vivido (sujeito encarnado) e primado da percepção</td></tr></table>',
      guarde: 'Nietzsche recoloca a vida e o corpo no centro contra a metafísica; Husserl une consciência e mundo pela intencionalidade; Merleau-Ponty mostra que conhecemos primeiro pelo corpo perceptivo.'
    },
    {
      titulo: 'Existencialismo: Sartre, liberdade radical e Simone de Beauvoir',
      html: '<p><b>Jean-Paul Sartre</b> resume o existencialismo em uma frase decisiva: <b>"a existência precede a essência"</b>. Um objeto fabricado (como um abridor de cartas) tem sua essência — sua forma e utilidade — planejada antes de existir. Com o ser humano ocorre o inverso: não nascemos com uma natureza humana pronta nem com um destino predefinido. Primeiro existimos no mundo; depois, pelo conjunto de nossas escolhas concretas, construímos quem somos.</p>' +
        '<p>Daí decorre a tese de que <b>"o homem está condenado a ser livre"</b>: mesmo recusar-se a escolher já é uma escolha. Essa liberdade radical não traz leveza, mas <b>angústia</b> e <b>responsabilidade</b> — não há desculpas externas que respondam por nossos atos, e cada escolha projeta uma imagem de humanidade.</p>' +
        '<p>Quando alguém nega a própria liberdade e se esconde atrás de papéis fixos ou determinismos ("eu nasci assim", "só cumpri meu papel social"), pratica o autoengano que Sartre chama de <b>má-fé</b>.</p>' +
        '<p><b>Simone de Beauvoir</b>, em <i>O segundo sexo</i> (1949), aplica o olhar existencialista à condição feminina na célebre síntese: <b>"não se nasce mulher: torna-se mulher"</b>. Sem negar o dado biológico, Beauvoir mostra que os papéis subordinados atribuídos às mulheres — historicamente colocadas no lugar do <b>"Outro"</b> em relação ao sujeito universal masculino — são fruto de <b>construção histórica, cultural e educativa</b>, e não de uma essência natural imutável. Logo, podem ser transformados.</p>' +
        '<div class="exemplo"><b>Objeto × ser humano em Sartre.</b> Uma tesoura nasce pronta para cortar (essência antes da existência). Uma pessoa não nasce "covarde" ou "corajosa": torna-se tal pela soma de seus atos. Tratar a si mesmo como coisa pronta para fugir da responsabilidade é cair na <b>má-fé</b>.</div>',
      guarde: 'No existencialismo, liberdade não significa ausência de limites históricos: significa a impossibilidade de culpar uma "natureza pronta" pelas nossas escolhas.'
    },
    {
      titulo: 'Hans Jonas, bioética e ética ambiental: a responsabilidade na era técnica',
      html: '<p>Em <i>O princípio responsabilidade</i> (1979), <b>Hans Jonas</b> mostra que as éticas tradicionais (como as de Aristóteles e Kant) foram pensadas para ações de curto alcance entre pessoas contemporâneas, partindo da ideia de que a natureza se regeneraria sozinha. A <b>tecnociência moderna</b> (armas nucleares, poluição em larga escala, engenharia genética, crise climática) mudou essa escala: hoje nossas ações podem alterar irreversivelmente a biosfera e ameaçar a sobrevivência futura.</p>' +
        '<p>Por isso, Jonas formula uma ética voltada para o futuro, orientada pela <b>heurística do temor</b> (base do <b>princípio da precaução</b>: diante da incerteza sobre um dano grave e irreversível, o prognóstico negativo deve pesar mais que a promessa de ganho) e por um novo imperativo: <i>"Age de tal maneira que os efeitos da tua ação sejam compatíveis com a permanência de uma vida humana autêntica sobre a Terra"</i>. A responsabilidade moral alcança as <b>gerações futuras</b> e a própria integridade da natureza.</p>' +
        '<p>No mesmo horizonte nasce a <b>bioética</b> (termo difundido nos anos 1970 por Van Rensselaer Potter e sistematizado no modelo principialista de <b>Tom Beauchamp e James Childress</b>), dedicada aos dilemas morais da medicina, pesquisa científica, genética e saúde pública. Seus quatro princípios clássicos estruturam as questões do ENEM:</p>' +
        '<table class="tab"><tr><th>Princípio</th><th>O que exige na prática</th><th>Exemplo típico de prova</th></tr>' +
        '<tr><td><b>Autonomia</b></td><td>Respeitar a decisão livre e informada da pessoa</td><td>Termo de Consentimento Livre e Esclarecido em pesquisas</td></tr>' +
        '<tr><td><b>Beneficência</b></td><td>Agir positivamente visando ao bem do paciente</td><td>Escolher o tratamento mais eficaz para restaurar a saúde</td></tr>' +
        '<tr><td><b>Não maleficência</b></td><td>Não causar dano intencional ou evitável</td><td>Suspender ensaio clínico ao detectar efeito colateral grave</td></tr>' +
        '<tr><td><b>Justiça</b></td><td>Distribuir recursos, riscos e benefícios com equidade</td><td>Garantir acesso justo a vacinas e terapias caras</td></tr></table>' +
        '<p>Em diálogo direto com Jonas, a <b>ética ambiental</b> questiona o <b>antropocentrismo instrumental</b> (ver a natureza apenas como recurso econômico) e valoriza perspectivas <b>biocêntricas</b> e <b>ecocêntricas</b>, reconhecendo valor intrínseco aos seres vivos e aos ecossistemas.</p>',
      guarde: 'Hans Jonas estende a ética no tempo (gerações futuras) e no espaço (biosfera); a bioética equilibra avanço científico com consentimento, segurança e justiça.'
    }
  ],

  dica: {
    itens: [
      ['Nietzsche critica o "além", não a vida', 'Alternativa dizendo que Nietzsche prega "renúncia à vida" ou "submissão a valores eternos" diz o oposto exato do autor.'],
      ['Sartre: liberdade traz angústia, não irresponsabilidade', 'No existencialismo, ser livre é não ter desculpas. Fuja de alternativas que associem Sartre a "fazer tudo sem consequências".'],
      ['Beauvoir: cultura, não destino biológico', 'A tese "torna-se mulher" aponta construção histórica e cultural de papéis de gênero — nunca negação do corpo biológico.'],
      ['Dilema médico ou científico? Teste os 4 princípios', 'Consentimento informado = autonomia; evitar dano = não maleficência; promover melhora = beneficência; acesso justo = justiça.']
    ],
    mnemonico: 'A-B-N-J: Autonomia, Beneficência, Não maleficência, Justiça.',
    mnemonicoNota: 'Os quatro pilares da bioética: identifique qual princípio está sendo defendido ou violado no caso.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Ao explicar o princípio segundo o qual "a existência precede a essência", Jean-Paul Sartre compara o ser humano a um objeto produzido por um artesão. O objeto é concebido antes de existir, com função e finalidade definidas. O ser humano, ao contrário, surge primeiro no mundo e só posteriormente se define por aquilo que faz de si, sem poder atribuir a uma natureza fixa a autoria de suas escolhas.</p><p>Na filosofia existencialista de Sartre, a consequência direta dessa concepção é que o ser humano</p>',
        alternativas: {
          A: 'assume integral responsabilidade por construir o sentido de sua própria existência.',
          B: 'cumpre um destino previamente inscrito em sua natureza biológica imutável.',
          C: 'alcança plena liberdade apenas quando transfere suas decisões às normas coletivas.',
          D: 'comprova que suas ações são determinadas por essências universais e eternas.',
          E: 'elimina a angústia moral ao reconhecer que não possui margem de escolha.'
        },
        correta: 'A'
      },
      passos: [
        'Compare os dois polos do texto: objeto fabricado (essência pronta antes de existir) × ser humano (existe primeiro, define-se depois).',
        'Se não há natureza humana pronta nem destino fixo, ninguém pode culpar uma "essência" pelo que faz: daí a <b>responsabilidade integral</b> pelas próprias escolhas.',
        'Elimine B e D: ambos afirmam determinismo/essencialismo — o oposto de Sartre.',
        'Elimine C e E: transferir decisões ou negar margem de escolha é justamente a <b>má-fé</b> criticada pelo autor.'
      ],
      atalho: 'Existência antes da essência = sem manual pronto = liberdade inseparável de responsabilidade.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Para Hans Jonas, a ética tradicional regulava ações cujos efeitos permaneciam próximos no tempo e no espaço, pressupondo uma natureza capaz de absorver qualquer interferência humana. O salto de escala da tecnociência contemporânea, porém, tornou nossas decisões capazes de alterar o clima global e o patrimônio genético por séculos, exigindo precaução diante de riscos irreversíveis.</p><p>O princípio ético defendido por Hans Jonas diante desse cenário propõe</p>',
        alternativas: {
          A: 'interromper definitivamente toda pesquisa científica e inovação industrial.',
          B: 'limitar a avaliação moral às consequências imediatas sentidas pela geração atual.',
          C: 'subordinar a preservação dos ecossistemas ao ritmo de expansão do consumo.',
          D: 'estender o dever moral à proteção da biosfera e das gerações futuras.',
          E: 'garantir autonomia irrestrita aos laboratórios, sem controle ético externo.'
        },
        correta: 'D'
      },
      passos: [
        'Observe o que mudou no texto: os efeitos da técnica agora atravessam séculos e afetam toda a biosfera.',
        'Logo, a ética também precisa ampliar seu alcance: incluir a <b>natureza</b> e as <b>gerações futuras</b> no horizonte do dever moral.',
        'Cuidado com o distrator A: Jonas não prega o fim absoluto da ciência, mas limites éticos e precaução diante de danos irreversíveis.',
        'B repete a ética tradicional que Jonas considera insuficiente; C e E contradizem a proposta.'
      ],
      atalho: 'Hans Jonas = poder técnico cresceu → responsabilidade ética tem de alcançar a biosfera e quem ainda não nasceu.'
    }
  ],

  pegadinhas: [
    ['Confundir Nietzsche com pessimismo ou apatia', 'O niilismo passivo (desistir da vida) é algo que Nietzsche diagnostica e combate; o eterno retorno propõe a afirmação ativa da existência.'],
    ['Ler "existência precede a essência" como ausência de contexto', 'Sartre não ignora limites históricos ou sociais (facticidade); ele sustenta que o contexto não anula a responsabilidade pelo que fazemos diante dele.'],
    ['Confundir beneficência com não maleficência', 'Não maleficência é o dever de não causar dano evitável; beneficência é o dever ativo de agir para produzir bem ao paciente.'],
    ['Achar que Hans Jonas defende o fim da tecnologia', 'Jonas não rejeita a ciência nem propõe volta à pré-história; ele exige precaução e responsabilidade para que a técnica não destrua as condições futuras da vida.']
  ],

  checagem: [
    'No trecho de Nietzsche, a crítica mira a moral metafísica que nega o corpo e o devir?',
    'Na fenomenologia, o eixo está na intencionalidade da consciência (Husserl) ou no corpo vivido e na percepção (Merleau-Ponty)?',
    'A situação descrita mostra assunção da liberdade (Sartre) ou fuga da responsabilidade por determinismo (má-fé)?',
    'No caso bioético, o conflito central envolve consentimento (autonomia), dano (não maleficência), benefício (beneficência) ou acesso (justiça)?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um centro de pesquisa clínica recruta voluntários para testar um novo tratamento contra uma doença crônica. Antes de iniciar o estudo, o comitê de ética exige que todos os participantes recebam explicações claras, em linguagem acessível, sobre objetivos, riscos, alternativas disponíveis e direito de retirar-se da pesquisa a qualquer momento sem prejuízo ao atendimento médico.</p><p>Na bioética contemporânea, essa exigência expressa prioritariamente a aplicação do princípio da</p>',
      alternativas: {
        A: 'neutralidade científica, que dispensa o diálogo com os sujeitos pesquisados.',
        B: 'eficiência econômica, voltada à redução dos custos hospitalares da pesquisa.',
        C: 'autonomia, que assegura a decisão livre e esclarecida do participante.',
        D: 'hierarquia técnica, que concentra no pesquisador o poder exclusivo de escolha.',
        E: 'uniformidade terapêutica, que obriga todos os pacientes a aderir ao protocolo.'
      },
      correta: 'C',
      comentario: 'Informar claramente riscos, benefícios e o direito de desistência concretiza o Termo de Consentimento Livre e Esclarecido, expressão direta do princípio bioético da autonomia. As alternativas A, D e E violam esse princípio ao retirar do participante o poder de decidir.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em <i>O segundo sexo</i> (1949), Simone de Beauvoir sintetizou sua análise da condição feminina na afirmação "não se nasce mulher: torna-se mulher". Ao examinar educação, literatura, leis e costumes, a filósofa mostrou como expectativas sociais moldam desde a infância papéis desiguais atribuídos a homens e mulheres.</p><p>Em diálogo com o existencialismo, a tese formulada por Simone de Beauvoir indica que a desigualdade de gênero é resultado de</p>',
      alternativas: {
        A: 'construções históricas e culturais que naturalizam papéis sociais.',
        B: 'diferenças anatômicas imutáveis que determinam o destino moral de cada sexo.',
        C: 'escolhas estritamente individuais desvinculadas das instituições sociais.',
        D: 'essências metafísicas anteriores à convivência humana em sociedade.',
        E: 'leis biológicas universais imunes à transformação política e educacional.'
      },
      correta: 'A',
      comentario: 'Aplicando a chave existencialista ("a existência precede a essência"), Beauvoir mostra que o lugar subordinado historicamente atribuído às mulheres não decorre de destino biológico ou essência fixa (o que elimina B, D e E), mas de processos culturais e históricos — logo, passíveis de transformação. C falha ao ignorar o peso de leis, educação e costumes citado no texto.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Ao criticar a tradição cartesiana que separa uma mente pensante pura de um corpo tratado como mera máquina extensa, Maurice Merleau-Ponty afirma que o corpo não é um objeto qualquer entre outros objetos do mundo, mas o próprio meio pelo qual temos um mundo: percebemos espaços, gestos e sentidos antes mesmo de traduzi-los em conceitos abstratos.</p><p>Na fenomenologia de Merleau-Ponty, essa perspectiva valoriza o papel do corpo ao reconhecê-lo como</p>',
      alternativas: {
        A: 'obstáculo sensível que distorce o acesso racional às ideias verdadeiras.',
        B: 'mecanismo biológico autônomo desprovido de relação com a consciência.',
        C: 'instrumento passivo submetido integralmente ao cálculo matemático da mente.',
        D: 'reflexo secundário de leis físicas que dispensam a experiência vivida.',
        E: 'sujeito encarnado da percepção que fundamenta a experiência do mundo.'
      },
      correta: 'E',
      comentario: 'Merleau-Ponty supera o dualismo mente/corpo (Descartes) ao tratar o corpo próprio como sujeito encarnado da percepção, ponto de partida do sentido e do conhecimento. A alternativa A retoma o platonismo; B e C reproduzem justamente o dualismo cartesiano criticado; D retoma o cientificismo objetivista.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Na crítica que dirige à herança socrático-platônica e à moral tradicional ocidental, Friedrich Nietzsche sustenta que a valorização exclusiva de um "mundo verdadeiro" imóvel e suprassensível acabou por desqualificar os instintos, a corporalidade e a mudança constante da existência. Em contraposição, sua imagem do eterno retorno convida o indivíduo a perguntar se desejaria reviver integralmente cada instante de sua vida.</p><p>A proposta filosófica de Nietzsche expressa nesse contexto busca promover a</p>',
      alternativas: {
        A: 'submissão racional das paixões a verdades metafísicas eternas e universais.',
        B: 'afirmação trágica e criadora da vida terrena diante da crise dos valores absolutos.',
        C: 'busca de consolo em uma realidade espiritual superior às dores do mundo sensível.',
        D: 'indiferença passiva diante da existência, caracterizada pela renúncia à ação.',
        E: 'restauração do ideal apolíneo puro mediante a supressão do impulso dionisíaco.'
      },
      correta: 'B',
      comentario: 'O eterno retorno é um critério de afirmação radical da vida concreta (amor fati) diante da falência das verdades absolutas. As alternativas A, C e E defendem exatamente o modelo metafísico e antivital que Nietzsche ataca; D descreve o niilismo passivo, também combatido pelo filósofo.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p><b>Texto I</b></p><p>Enquanto o poder humano sobre a natureza foi modesto, bastava à ética regular as relações imediatas entre vizinhos contemporâneos. Hoje, porém, a intervenção tecnológica atinge a atmosfera, os oceanos e o código genético, tornando a própria vulnerabilidade da natureza objeto de responsabilidade moral.</p><p class="q-fonte">Inspirado em JONAS, H. O princípio responsabilidade, 1979.</p><p><b>Texto II</b></p><p>Na edição genética de embriões e na liberação comercial de organismos sintéticos em larga escala, defensores destacam ganhos produtivos e médicos imediatos, enquanto comitês de bioética alertam para efeitos ecológicos e hereditários ainda imprevisíveis e potencialmente irreversíveis.</p><p>A articulação entre a ética da responsabilidade (Texto I) e o dilema bioético apresentado (Texto II) fundamenta a adoção do princípio da precaução, que exige</p>',
      alternativas: {
        A: 'aguardar a comprovação empírica de danos irreversíveis antes de estabelecer limites regulatórios.',
        B: 'priorizar o retorno econômico imediato sempre que houver incerteza científica sobre riscos futuros.',
        C: 'substituir o debate público e ético por critérios estritamente mercadológicos de inovação.',
        D: 'impor cautela normativa diante de riscos graves e incertos que possam comprometer gerações futuras.',
        E: 'limitar a proteção moral exclusivamente aos interesses da geração presente que financia a tecnologia.'
      },
      correta: 'D',
      comentario: 'Pela heurística do temor e pelo princípio da precaução de Hans Jonas, a incerteza científica diante de riscos graves e irreversíveis não autoriza avançar sem freios — pelo contrário, exige cautela normativa para proteger a biosfera e as gerações futuras. A alternativa A inverte exatamente a lógica da precaução.'
    }
  ]
};
