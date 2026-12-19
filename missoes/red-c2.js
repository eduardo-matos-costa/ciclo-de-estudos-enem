/* Missão · Redação C2 · Tema e tipo textual
   Roteiro baseado na apostila de referência, com texto e exercícios próprios.
   Os temas citados são temas oficiais do ENEM; os trechos foram escritos para o site. */
window.MISSOES = window.MISSOES || {};
window.MISSOES['red-c2'] = {
  id: 'red-c2',
  materia: 'red',
  titulo: 'C2 · Tema e tipo textual',
  gancho: 'Entender exatamente o que a proposta pede, antes de escrever a primeira linha.',
  minutos: 30,

  abertura: {
    incidencia: 'Vale até 200 pontos, e a fuga ao tema zera a redação inteira',
    porque: 'A ordem de estudo começa aqui porque é a única competência que pode <b>apagar todas as outras</b>. Fugir do tema zera a prova. Tangenciar não zera, mas trava esta competência em 40 pontos e arrasta junto a C3 e a C5. Um único erro de leitura da proposta pode custar até 480 pontos de teto, sem que nada na folha pareça errado.',
    estudar: [
      'Separar a frase temática em peças',
      'Diferenciar assunto (amplo) de tema (recorte)',
      'Reconhecer tangenciamento e fuga',
      'O que o tipo dissertativo-argumentativo exige',
      'Repertório produtivo e repertório de bolso'
    ],
    formulas: [
      ['0 · 40 · 80 · 120 · 160 · 200', 'os seis degraus de cada competência'],
      ['2 corretores', 'a nota final é a média dos dois totais'],
      ['mais de 7 linhas', 'até 7 linhas é texto insuficiente e zera']
    ],
    napratica: 'Quem escreveu em 2024 sobre herança africana, sem falar dos desafios para valorizá-la, escreveu um texto bonito e travou em 40. Quem escreveu sobre preconceito no Brasil sem falar de herança africana fugiu do tema e zerou.'
  },

  teoria: [
    {
      titulo: 'O tema é um recorte dentro do assunto',
      html: '<p>O <b>assunto</b> é a área ampla (educação, tecnologia, saúde). O <b>tema</b> é a frase exata da proposta, com todas as suas peças. O texto só cumpre o tema quando <b>todas</b> as peças aparecem.</p>' +
        '<div class="exemplo"><b>Tema ENEM 2023:</b> "Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil".<br>Peças: <b>desafios</b> · <b>enfrentamento da invisibilidade</b> · <b>trabalho de cuidado</b> · <b>realizado pela mulher</b> · <b>no Brasil</b>.</div>' +
        '<table class="tab"><tr><th>O texto fala de…</th><th>Resultado</th></tr>' +
        '<tr><td>todas as peças, defendendo um ponto de vista</td><td>tema cumprido</td></tr>' +
        '<tr><td>"a mulher no mercado de trabalho" (assunto vizinho, sem o cuidado nem a invisibilidade)</td><td><b>tangenciamento</b>: trava em 40</td></tr>' +
        '<tr><td>"a violência contra a mulher"</td><td><b>fuga</b>: zera</td></tr></table>' +
        '<p><b>Tangenciar</b> é ficar no assunto amplo com parte das peças. <b>Fugir</b> é escrever sobre outra coisa.</p>',
      guarde: 'Tangenciar não zera, e por isso é mais perigoso do que parece: trava três competências em 40 sem que nada na folha pareça errado.'
    },
    {
      titulo: 'Dissertativo-argumentativo: defender, e não só expor',
      html: '<p>O tipo textual exigido é o que se organiza em torno da <b>defesa de um ponto de vista</b>. Ele expõe e explica ideias para convencer quem lê. Um texto que só apresenta o assunto, por mais completo que seja, não cumpre o tipo.</p>' +
        '<table class="tab"><tr><th>Pode aparecer</th><th>Zera a prova</th></tr>' +
        '<tr><td>um trecho curto narrando um fato, se ele servir para justificar o ponto de vista</td><td>o texto inteiro virar narração, poema ou depoimento pessoal</td></tr></table>' +
        '<p><b>A escada da C2:</b></p>' +
        '<table class="tab"><tr><th>Nota</th><th>O que o texto faz</th></tr>' +
        '<tr><td>200</td><td>argumentação consistente, repertório produtivo, excelente domínio do tipo textual</td></tr>' +
        '<tr><td>160</td><td>argumentação consistente e bom domínio, com proposição, argumentação e conclusão</td></tr>' +
        '<tr><td>120</td><td>argumentação previsível e domínio mediano</td></tr>' +
        '<tr><td>80</td><td>cópia de trechos dos textos motivadores, ou estrutura incompleta</td></tr>' +
        '<tr><td>40</td><td>tangencia o tema, ou domínio precário do tipo</td></tr>' +
        '<tr><td>0</td><td>fuga ao tema ou outro tipo textual: a redação é anulada</td></tr></table>',
      guarde: 'Se o seu texto não tem uma frase que diga o que você defende, ele ainda não é dissertativo-argumentativo.'
    },
    {
      titulo: 'Repertório produtivo e o que zera tudo',
      html: '<p><b>Repertório produtivo</b> é a referência (lei, livro, autor, dado, fato histórico) apresentada, explicada e ligada ao seu argumento. <b>Repertório de bolso</b> é a citação pronta que serviria a qualquer tema.</p>' +
        '<div class="alerta"><b>O teste da troca:</b> se você trocar a referência por outra qualquer e o parágrafo continuar igual, ela é de bolso. Citar um filósofo famoso sem explicar o conceito também é enfeite.</div>' +
        '<p><b>Zera a redação inteira:</b></p><ul>' +
        '<li>fuga total ao tema, ou outro tipo textual;</li>' +
        '<li>até 7 linhas escritas (texto insuficiente). Linhas copiadas da prova não contam;</li>' +
        '<li>folha em branco, desenhos, palavrões ou formas propositais de anulação;</li>' +
        '<li>parte deliberadamente desconectada do tema;</li>' +
        '<li>nome, assinatura ou identificação fora do lugar;</li>' +
        '<li>texto predominantemente em língua estrangeira, ou ilegível.</li></ul>' +
        '<p><b>Não zera:</b> título (é opcional e conta como linha), citação de música bem amarrada ao argumento, e proposta que desrespeita direitos humanos (essa zera só a C5).</p>',
      guarde: 'Prefira um repertório que você entende de verdade a três que você só decorou.'
    }
  ],

  dica: {
    itens: [
      ['O resumo em uma frase', 'Antes de pegar na caneta, resuma a proposta numa frase com sujeito, verbo e recorte. Se não conseguir, ainda não entendeu o tema.'],
      ['Leia a proposta duas vezes', 'A primeira leitura entrega o assunto. A segunda entrega o recorte, que é o que decide entre tema cumprido, tangenciamento e fuga.'],
      ['Separe as peças e marque', 'Escreva cada peça do tema no rascunho e marque com um ✓ quando ela aparecer no seu texto.'],
      ['Não copie os textos motivadores', 'Linha copiada é descontada da contagem, e a cópia recorrente trava a C2 em 80.']
    ],
    mnemonico: 'Faltou uma peça, o texto cai.',
    mnemonicoNota: 'Separe a frase temática em peças e confira se todas aparecem no rascunho antes de passar a limpo.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'Tema ENEM 2024 · trecho escrito para o exercício',
        enunciado: '<p>Tema: <b>"Desafios para a valorização da herança africana no Brasil"</b>. Leia a introdução:</p><blockquote>A culinária brasileira deve muito aos povos africanos. Pratos como o acarajé, o vatapá e a feijoada mostram como ingredientes e técnicas trazidos da África se misturaram aos costumes locais e criaram uma das cozinhas mais ricas do mundo.</blockquote><p>Qual é o problema dessa introdução?</p>',
        alternativas: {
          A: 'Nenhum: cumpre o tema, porque trata da herança africana no Brasil.',
          B: 'Tangencia o tema: mostra a herança africana, mas não trata dos desafios para valorizá-la.',
          C: 'Foge do tema: fala de culinária, e não de cultura.',
          D: 'Zera a redação: usa exemplos em vez de argumentos.',
          E: 'Trava em 80: copia trechos dos textos motivadores.'
        },
        correta: 'B'
      },
      passos: [
        'Separe as peças do tema: <b>desafios</b> · <b>valorização</b> · <b>herança africana</b> · <b>Brasil</b>.',
        'Marque o que aparece: herança africana (a culinária) e Brasil aparecem.',
        'Desafios e valorização <b>não aparecem</b>: o trecho celebra a herança, mas não discute o que impede que ela seja valorizada.',
        'Faltou peça e sobrou assunto amplo: é <b>tangenciamento</b>. Se nenhuma peça aparecesse, seria fuga.'
      ],
      atalho: 'A alternativa A é a armadilha: o texto fala do assunto certo, e por isso parece cumprir o tema. Culinária é parte da cultura, então a C também cai. Exemplo bem usado não zera nada, o que elimina a D.'
    },
    {
      questao: {
        ano: 'Tema ENEM 2021 · trecho escrito para o exercício',
        enunciado: '<p>Tema: <b>"Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil"</b>. Leia o início de um desenvolvimento:</p><blockquote>Como afirmou o filósofo Aristóteles, "o homem é um animal político". Dessa forma, fica claro que a falta de registro civil é um problema grave no Brasil e precisa de solução urgente.</blockquote><p>O que impede esse trecho de chegar à nota máxima na C2?</p>',
        alternativas: {
          A: 'Fuga ao tema, porque Aristóteles não fala do Brasil.',
          B: 'Texto insuficiente, porque o parágrafo tem menos de 7 linhas.',
          C: 'Repertório de bolso: a citação não é explicada nem ligada ao registro civil.',
          D: 'Narração no lugar de argumentação.',
          E: 'Ausência de ponto de vista.'
        },
        correta: 'C'
      },
      passos: [
        'O tema está presente: o trecho fala de falta de registro civil no Brasil. A fuga (A) está descartada.',
        'Há ponto de vista ("é um problema grave"), então a E também cai.',
        'Teste da troca: substitua Aristóteles por qualquer outra frase famosa. O parágrafo continua igual.',
        'A citação não foi explicada (o que significa ser "animal político"?) nem ligada ao tema (sem registro, a pessoa não exerce direitos políticos). É <b>repertório de bolso</b>.'
      ],
      atalho: 'Uma versão produtiva explicaria: para Aristóteles, o ser humano se realiza na vida em comunidade; quem não tem certidão de nascimento fica fora dessa comunidade, porque não vota, não estuda nem acessa a saúde. A B é pegadinha: os 7 linhas valem para o texto inteiro, não para um trecho.'
    }
  ],

  pegadinhas: [
    ['Tangenciamento por peça faltando', 'Você pega metade do recorte e desenvolve bem essa metade. O texto fica coerente e bem escrito, e mesmo assim trava em 40, arrastando C3 e C5 junto. É o erro mais caro da prova.'],
    ['Repertório de bolso', 'Referência pronta e decorada, usada de forma genérica. Repertório sofisticado também pode ser de bolso, quando é citado sem explicação. Impede os 200.'],
    ['Cópia do texto motivador', 'Copiar trechos da prova para encher linha tem dois custos: as linhas são descontadas da contagem, e a cópia recorrente trava a C2 em 80.'],
    ['Expor em vez de defender', 'Um texto informativo, completo e bem escrito, sem uma tese clara, não cumpre o tipo dissertativo-argumentativo.']
  ],
  checagem: [
    'Separei a frase temática em peças, e todas aparecem no meu texto?',
    'Há uma frase que diz claramente o que eu defendo?',
    'Meu repertório está explicado e ligado ao tema, ou só citado?',
    'Escrevi mais de 7 linhas próprias, sem copiar a prova?'
  ],

  praticar: [
    {
      ano: 'Diagnóstico · Tema ENEM 2020',
      enunciado: '<p>Tema: <b>"O estigma associado às doenças mentais na sociedade brasileira"</b>. Um aluno escreveu a redação inteira sobre "a falta de psiquiatras no SUS e as longas filas de atendimento", sem mencionar o preconceito contra quem tem doença mental.</p><p>Como a C2 avalia esse texto?</p>',
      alternativas: {
        A: 'Tema cumprido, porque trata de doenças mentais no Brasil.',
        B: 'Tangenciamento: fica no assunto (saúde mental) sem a peça central, o estigma.',
        C: 'Fuga total: a redação é zerada.',
        D: 'Nota 80, por cópia dos textos motivadores.'
      },
      correta: 'B',
      comentario: 'O texto tem "doenças mentais" e "Brasil", mas a peça central do recorte é o estigma. Fala do assunto certo e perde o recorte: tangenciamento. Não é fuga, porque o assunto é o mesmo.'
    },
    {
      ano: 'Diagnóstico · Tema ENEM 2019',
      enunciado: '<p>Tema: <b>"Democratização do acesso ao cinema no Brasil"</b>. Leia o trecho:</p><blockquote>Lembro da primeira vez em que fui ao cinema, aos doze anos. A sala era enorme, a pipoca cheirava bem e eu fiquei encantado com a tela gigante. Naquele dia, saí de lá decidido a voltar todo fim de semana, mas a sessão era cara e o cinema ficava longe de casa.</blockquote><p>Se a redação inteira seguir dessa forma, do começo ao fim, o que acontece?</p>',
      alternativas: {
        A: 'Recebe nota máxima na C2, porque traz experiência pessoal.',
        B: 'Tangencia o tema, porque não cita dados.',
        C: 'É anulada, porque o texto todo é narrativo e não dissertativo-argumentativo.',
        D: 'Perde pontos só na C1, por marcas de oralidade.'
      },
      correta: 'C',
      comentario: 'Um trecho curto de narração pode servir de exemplo para um argumento. Mas um texto inteiro narrativo, mesmo tratando do tema (o preço e a distância aparecem!), não cumpre o tipo exigido, e a redação é zerada.'
    },
    {
      ano: 'Diagnóstico · Tema ENEM 2018',
      enunciado: '<p>Tema: <b>"Manipulação do comportamento do usuário pelo controle de dados na internet"</b>. Qual tese cumpre o tema por completo?</p>',
      alternativas: {
        A: 'A internet trouxe muitos benefícios e também muitos riscos para a sociedade brasileira.',
        B: 'As redes sociais causam vício em jovens, o que prejudica os estudos.',
        C: 'A coleta de dados pessoais permite que empresas direcionem conteúdos que moldam escolhas dos usuários, o que exige mais transparência e regulação.',
        D: 'Os golpes virtuais crescem no Brasil por causa da falta de segurança dos sites.'
      },
      correta: 'C',
      comentario: 'As peças são controle de dados, manipulação e comportamento do usuário. Só a C tem as três. A A é assunto amplo, a B fala de vício (outro recorte) e a D fala de golpes (outro problema).'
    },
    {
      ano: 'Diagnóstico · regras da prova',
      enunciado: '<p>Qual destas situações <b>não</b> zera a redação inteira?</p>',
      alternativas: {
        A: 'Assinar o nome no fim do texto.',
        B: 'Escrever 6 linhas.',
        C: 'Fazer uma proposta de intervenção que desrespeita os direitos humanos.',
        D: 'Escrever o texto em forma de poema.'
      },
      correta: 'C',
      comentario: 'Desrespeitar os direitos humanos zera só a Competência 5; as outras quatro continuam sendo avaliadas. Identificação fora do lugar, texto de até 7 linhas e outro tipo textual zeram a prova inteira.'
    },
    {
      ano: 'Diagnóstico · repertório produtivo',
      enunciado: '<p>Tema: <b>"Desafios para a valorização de comunidades e povos tradicionais no Brasil"</b>. Leia o trecho de um desenvolvimento:</p><blockquote>A Constituição Federal de 1988, em seu artigo 215, assegura a todos o pleno exercício dos direitos culturais e determina a proteção às manifestações indígenas, afro-brasileiras e de outros grupos participantes do processo civilizatório. Entretanto, quando terras quilombolas aguardam décadas por titulação e saberes tradicionais ficam fora das escolas, essa garantia legal deixa de se cumprir na prática, perpetuando a invisibilidade dessas comunidades.</blockquote><p>Como a C2 avalia o uso do repertório nesse trecho?</p>',
      alternativas: {
        A: 'Repertório de bolso, porque a Constituição Federal não pode ser citada na redação do ENEM.',
        B: 'Cópia dos textos motivadores, o que trava automaticamente a C2 em 80 pontos.',
        C: 'Tangenciamento, porque cita povos quilombolas em vez de falar apenas de indígenas.',
        D: 'Repertório legitimado, pertinente e produtivo, pois a norma constitucional é explicada e articulada ao recorte do tema.'
      },
      correta: 'D',
      comentario: 'A Constituição pode sim ser usada como repertório produtivo — o que a torna "de bolso" é citá-la de forma vaga e genérica. Aqui, o trecho especifica o artigo 215 (proteção às manifestações culturais) e o contrasta diretamente com a falta de titulação quilombola e a ausência desses saberes nas escolas, articulando o repertório ao tema.'
    }
  ]
};
