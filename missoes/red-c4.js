/* Missão · Redação C4 · Coesão
   Roteiro baseado na apostila de referência, com texto e exercícios próprios. */
window.MISSOES = window.MISSOES || {};
window.MISSOES['red-c4'] = {
  id: 'red-c4',
  materia: 'red',
  titulo: 'C4 · Coesão',
  gancho: 'Costurar o texto para que o leitor passe de uma ideia à outra sem tropeçar.',
  minutos: 30,

  abertura: {
    incidencia: 'Vale até 200 pontos, e dá para perder aqui mesmo com ideias ótimas',
    porque: 'A C3 avalia a estrutura profunda: o que você diz e em que ordem. A C4 avalia a <b>superfície</b>: as marcas visíveis que ligam uma parte à outra. Ideias boas encostadas umas nas outras, sem ligação, perdem ponto aqui. A boa notícia: os erros são poucos, sempre os mesmos, e fáceis de achar na revisão.',
    estudar: [
      'Os quatro jeitos de não repetir palavra',
      'Os três níveis da coesão: parágrafo, período e referenciação',
      'Conectivos e a relação lógica que cada um anuncia',
      'Começar cada parágrafo amarrado ao anterior',
      'Por que conectivo em excesso não é coesão'
    ],
    formulas: [
      ['pronome · sinônimo · resumitiva · elipse', 'os 4 recursos de retomada'],
      ['parágrafo → período → referenciação', 'os 3 níveis avaliados'],
      ['4 parágrafos', 'introdução, 2 desenvolvimentos e conclusão']
    ],
    napratica: 'Nas redações nota 1000 publicadas pelo Inep, a mesma ideia é retomada de jeitos diferentes: "esses indivíduos", "esses sujeitos", "tal discriminação", "essa realidade". É esse repertório variado que separa 160 de 200.'
  },

  teoria: [
    {
      titulo: 'Quatro jeitos de não repetir a mesma palavra',
      html: '<table class="tab"><tr><th>Estratégia</th><th>Como funciona</th><th>Exemplo</th></tr>' +
        '<tr><td>Pronome</td><td>troca o termo por ele, esse, seu, lá…</td><td>"Os surdos… <b>eles</b>…"</td></tr>' +
        '<tr><td>Sinônimo ou hiperônimo</td><td>palavra de sentido próximo ou mais geral</td><td>"povos indígenas" → "<b>essas comunidades</b>"</td></tr>' +
        '<tr><td>Expressão resumitiva</td><td>retoma uma frase inteira</td><td>"<b>Esse cenário</b>", "<b>tal medida</b>"</td></tr>' +
        '<tr><td>Elipse</td><td>omite o que já foi dito</td><td>"As mulheres cuidam da casa e (as mulheres) cuidam dos filhos."</td></tr></table>' +
        '<div class="exemplo"><b>Antes:</b> "O cinema é caro. O cinema fica longe da periferia. O cinema precisa ser democratizado."<br><b>Depois:</b> "O cinema é caro e fica longe da periferia. <b>Essa realidade</b> mostra que <b>a sétima arte</b> precisa ser democratizada."</div>',
      guarde: 'Releia cada parágrafo caçando a mesma palavra duas vezes. Achou, troque por uma das quatro estratégias.'
    },
    {
      titulo: 'Os três níveis da coesão e a escada',
      html: '<table class="tab"><tr><th>Nível</th><th>O que se avalia</th></tr>' +
        '<tr><td>Parágrafo</td><td>cada parágrafo tem uma ideia principal, e há articulação explícita entre um parágrafo e o seguinte</td></tr>' +
        '<tr><td>Período</td><td>períodos compostos, que expressam causa, consequência, oposição, tempo ou conclusão</td></tr>' +
        '<tr><td>Referenciação</td><td>o que já foi citado é retomado com os quatro recursos, sem repetição</td></tr></table>' +
        '<table class="tab"><tr><th>Nota</th><th>O texto…</th></tr>' +
        '<tr><td>200</td><td>articula bem as partes e tem repertório <b>diversificado</b> de recursos coesivos</td></tr>' +
        '<tr><td>160</td><td>articula com poucas inadequações, repertório diversificado</td></tr>' +
        '<tr><td>120</td><td>articula de forma mediana, repertório pouco diversificado</td></tr>' +
        '<tr><td>80</td><td>articula de forma insuficiente, muitas inadequações</td></tr>' +
        '<tr><td>40</td><td>articula de forma precária</td></tr><tr><td>0</td><td>não articula as informações</td></tr></table>' +
        '<p>Perder ponto em um nível não significa perder nos outros: dá para ligar bem os parágrafos e ainda repetir palavra dentro deles.</p>',
      guarde: 'Diversificado é a palavra-chave da escada: usar sempre o mesmo conectivo ou o mesmo pronome também limita a nota.'
    },
    {
      titulo: 'Conectivos: cada um promete uma relação',
      html: '<table class="tab"><tr><th>Relação</th><th>Conectivos</th></tr>' +
        '<tr><td>adição</td><td>além disso, ademais, também, não só… mas também</td></tr>' +
        '<tr><td>oposição</td><td>entretanto, no entanto, contudo, embora, apesar de</td></tr>' +
        '<tr><td>causa</td><td>porque, visto que, uma vez que, já que</td></tr>' +
        '<tr><td>consequência</td><td>por isso, de modo que, consequentemente</td></tr>' +
        '<tr><td>conclusão</td><td>portanto, logo, dessa forma, assim</td></tr>' +
        '<tr><td>exemplificação</td><td>por exemplo, a exemplo de, como</td></tr></table>' +
        '<div class="alerta"><b>O teste do conectivo:</b> antes de usar, diga para si mesmo que relação ele anuncia. Se for oposição, a frase seguinte precisa se opor. Se for conclusão, precisa concluir. Conectivo que não passa no teste sai, e a frase quase sempre melhora.</div>' +
        '<p><b>Abertura dos parágrafos:</b> 1º desenvolvimento: "Em primeiro lugar", "Primordialmente". 2º desenvolvimento: "Além disso", "Somado a isso". Conclusão: "Portanto", "Diante do exposto".</p>',
      guarde: 'Conectivo em excesso não é coesão. Empilhar "além disso" e "portanto" sem relação lógica atrapalha.'
    }
  ],

  dica: {
    itens: [
      ['O teste da palavra repetida', 'É o erro mais fácil de achar sozinho, e o que mais aparece em redação de quem escreve bem.'],
      ['Todo parágrafo novo começa amarrado', 'Retome algo do anterior com um conectivo ou uma expressão resumitiva. Parágrafo que abre solto lê como texto remontado.'],
      ['Dois conectivos bem escolhidos bastam', 'Melhor dois corretos do que cinco empilhados. Cada um precisa entregar a relação que promete.'],
      ['Separe os quatro parágrafos', 'Texto em bloco único trava a C4 em 40, mesmo com as ideias na ordem certa.']
    ],
    mnemonico: 'Parágrafo, período e referenciação.',
    mnemonicoNota: 'A coesão é medida do maior para o menor, e perder em um nível não significa perder nos outros.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'Coesão · trecho escrito para o exercício',
        enunciado: '<p>Leia o parágrafo e identifique o principal problema de coesão:</p><blockquote>A desinformação é um desafio histórico. A desinformação cresce quando as redes sociais espalham notícias falsas, e a desinformação se agrava quando a escola não ensina a checar fontes. Combater a desinformação exige educação midiática.</blockquote>',
        alternativas: {
          A: 'Falta de paragrafação.',
          B: 'Conectivo com relação lógica incorreta.',
          C: 'Falta de ligação com o parágrafo anterior.',
          D: 'Excesso de conectivos sem função.',
          E: 'Repetição de palavra, sem uso dos recursos de retomada.'
        },
        correta: 'E'
      },
      passos: [
        'Conte as repetições: "desinformação" aparece <b>quatro vezes</b> em três frases.',
        'Veja se havia recurso disponível: pronome ("ela"), resumitiva ("esse fenômeno"), sinônimo ("a circulação de notícias falsas") e elipse.',
        'O texto está paragrafado e os conectivos ("e", "quando") estão corretos: A, B e D caem.',
        'É <b>repetição sem referenciação</b>: o repertório de recursos coesivos fica limitado.'
      ],
      atalho: 'Reescrita possível: "A desinformação é um desafio histórico. <b>Esse fenômeno</b> cresce quando as redes sociais espalham notícias falsas e <b>se agrava</b> quando a escola não ensina a checar fontes. <b>Combatê-lo</b>, portanto, exige educação midiática." Três recursos diferentes: resumitiva, elipse e pronome.'
    },
    {
      questao: {
        ano: 'Coesão · trecho escrito para o exercício',
        enunciado: '<p>O que está errado na costura deste trecho?</p><blockquote>O Brasil tem uma das maiores redes de saúde pública do mundo. Portanto, milhões de pessoas ainda esperam meses por uma consulta com especialista.</blockquote>',
        alternativas: {
          A: 'Repetição de palavra.',
          B: 'Ausência de retomada do que foi dito antes.',
          C: 'Conectivo que anuncia conclusão onde há oposição.',
          D: 'Texto em parágrafo único.'
        },
        correta: 'C'
      },
      passos: [
        'Qual a relação entre as duas frases? A primeira diz algo positivo (rede enorme); a segunda, algo negativo (espera longa).',
        'Positivo seguido de negativo é <b>oposição</b>.',
        '"Portanto" anuncia <b>conclusão</b>: a segunda frase não é consequência da primeira.',
        'Troque por um conectivo de oposição: "<b>No entanto</b>, milhões de pessoas…"'
      ],
      atalho: 'Esse é o erro mais traiçoeiro: o conectivo está lá, então o texto parece coeso de longe. A leitura só trava porque a relação anunciada não existe.'
    }
  ],

  pegadinhas: [
    ['Texto em bloco único', 'Sem paragrafação, o texto não mostra onde uma parte termina e a outra começa. A articulação passa a ser precária. Trava em 40.'],
    ['Conectivo que promete uma relação e entrega outra', '"Portanto" onde não há conclusão, "entretanto" onde não há oposição. O texto parece coeso e a leitura trava.'],
    ['Parágrafo que começa do zero', 'Abrir com uma ideia nova, sem retomar nada do anterior, faz o texto parecer três textos curtos emendados.'],
    ['Sempre o mesmo recurso', 'Usar "isso" para retomar tudo, ou "além disso" em todo parágrafo. Funciona, mas o repertório fica pouco diversificado e a nota não sobe.']
  ],
  checagem: [
    'Alguma palavra se repete no mesmo parágrafo?',
    'Todo parágrafo começa amarrado ao anterior?',
    'Cada conectivo entrega a relação que promete?',
    'O texto tem quatro parágrafos separados?'
  ],

  praticar: [
    {
      ano: 'Diagnóstico · conectivo',
      enunciado: '<p>Qual conectivo completa corretamente a lacuna?</p><blockquote>A Lei Brasileira de Inclusão garante acessibilidade em espaços públicos. ______, muitas calçadas e prédios continuam inacessíveis para cadeirantes.</blockquote>',
      alternativas: { A: 'Portanto', B: 'Além disso', C: 'Contudo', D: 'Por exemplo' },
      correta: 'C',
      comentario: 'A lei garante, mas a realidade não cumpre: é oposição. Só "Contudo" anuncia oposição. "Portanto" seria conclusão, "Além disso", adição, e "Por exemplo", exemplificação.'
    },
    {
      ano: 'Diagnóstico · referenciação',
      enunciado: '<p>Leia: "Muitas mulheres abandonam o emprego para cuidar dos filhos e dos pais idosos. <b>Essa sobrecarga</b> raramente é reconhecida."</p><p>Que recurso coesivo a expressão destacada usa?</p>',
      alternativas: { A: 'Elipse.', B: 'Expressão resumitiva.', C: 'Pronome pessoal.', D: 'Repetição.' },
      correta: 'B',
      comentario: '"Essa sobrecarga" retoma a frase anterior inteira (abandonar o emprego para cuidar de filhos e pais) e a resume numa expressão. É o recurso mais elegante para ligar períodos.'
    },
    {
      ano: 'Diagnóstico · articulação entre parágrafos',
      enunciado: '<p>O primeiro desenvolvimento de uma redação tratou da falta de salas de cinema nas periferias. Qual é a melhor abertura para o segundo desenvolvimento, que vai tratar do preço dos ingressos?</p>',
      alternativas: {
        A: '"O preço dos ingressos é alto."',
        B: '"Além da distância geográfica, o alto custo dos ingressos também afasta a população mais pobre das salas."',
        C: '"Portanto, o preço dos ingressos é alto."',
        D: '"Entretanto, o cinema é uma arte importante."'
      },
      correta: 'B',
      comentario: 'A B retoma o parágrafo anterior ("Além da distância geográfica") e apresenta a nova ideia ligada a ele. A A começa do zero, a C usa conclusão onde não há, e a D usa oposição sem nada a que se opor.'
    },
    {
      ano: 'Diagnóstico · escada da C4',
      enunciado: '<p>Uma redação está bem dividida em parágrafos e não tem nenhum conectivo errado, mas usa "além disso" para abrir todos os parágrafos e "isso" para retomar todas as ideias. Por que ela dificilmente chega a 200 na C4?</p>',
      alternativas: {
        A: 'Porque tem erro de relação lógica.',
        B: 'Porque o repertório de recursos coesivos é pouco diversificado.',
        C: 'Porque não tem paragrafação.',
        D: 'Porque foge do tema.'
      },
      correta: 'B',
      comentario: 'A escada pede, para 200, "repertório diversificado de recursos coesivos". Correto, mas sempre igual, é repertório pouco diversificado, típico de 120 ou 160.'
    },
    {
      ano: 'Diagnóstico · ambiguidade na referenciação',
      enunciado: '<p>Leia o trecho abaixo e identifique o problema de coesão:</p><blockquote>O prefeito se reuniu com o secretário de educação após a denúncia dos professores sobre a falta de merenda. Em seguida, ele afirmou à imprensa que sua gestão revisaria todos os contratos.</blockquote>',
      alternativas: {
        A: 'Referenciação ambígua: o pronome "ele" pode retomar tanto "o prefeito" quanto "o secretário de educação".',
        B: 'Conectivo temporal inadequado em "Em seguida", que deveria ser substituído por "Portanto".',
        C: 'Excesso de paragrafação, que fragmenta a continuidade entre as frases.',
        D: 'Repetição excessiva da mesma palavra ao longo dos dois períodos.'
      },
      correta: 'A',
      comentario: 'Quando há dois referentes masculinos singulares antes do pronome ("o prefeito" e "o secretário"), o uso de "ele" gera ambiguidade e obriga o leitor a reler a frase. Para manter a coesão clara, o ideal é retomar o referente com uma expressão precisa, como "o chefe do Executivo municipal" ou "o titular da pasta".'
    }
  ]
};
