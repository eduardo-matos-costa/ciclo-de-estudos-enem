/* Missão · Redação C1 · Norma culta
   Roteiro baseado na apostila de referência, com texto e exercícios próprios. */
window.MISSOES = window.MISSOES || {};
window.MISSOES['red-c1'] = {
  id: 'red-c1',
  materia: 'red',
  titulo: 'C1 · Norma culta',
  gancho: 'A camada de acabamento: escrever no registro formal, sem desvios que se repetem.',
  minutos: 30,

  abertura: {
    incidencia: 'Vale até 200 pontos, e o que derruba a nota é a reincidência',
    porque: 'Vem por último na ordem de estudo de propósito: é a de aprendizado mais lento e a que menos muda a nota por hora de estudo. Mas é a mais fácil de melhorar <b>em bloco</b>, porque os desvios que mais aparecem são poucos e sempre os mesmos. A escada de 200 aceita um desvio isolado como exceção; o que derruba é o mesmo erro várias vezes.',
    estudar: [
      'As cinco frentes onde o desvio mora',
      'Crase pelo teste do masculino',
      'Vírgula em trecho intercalado',
      'Registro formal: sem marcas de oralidade',
      'Estrutura sintática: truncamento e justaposição'
    ],
    formulas: [
      ['feminino → masculino', 'apareceu "ao", tem crase'],
      [', trecho intercalado ,', 'vírgula dos dois lados'],
      ['sem "tipo", "a gente", "só que"', 'registro formal']
    ],
    napratica: 'Uma redação de boa nota de 2024, publicada pelo Inep, teve dois desvios apontados na C1: "conforme exibido" no lugar de "conforme representado" e uma comparação incompleta. Tema cumprido e proposta completa pesam mais do que a caça ao erro.'
  },

  teoria: [
    {
      titulo: 'Onde o desvio mora',
      html: '<table class="tab"><tr><th>Frente</th><th>O que entra</th></tr>' +
        '<tr><td>Convenções da escrita</td><td>acentuação, ortografia, hífen, maiúsculas, separação silábica</td></tr>' +
        '<tr><td>Gramática</td><td>regência, concordância, tempos e modos verbais, pontuação, paralelismo, pronomes, crase</td></tr>' +
        '<tr><td>Escolha de registro</td><td>ausência de informalidade e de marcas de oralidade</td></tr>' +
        '<tr><td>Escolha vocabular</td><td>palavra no sentido correto e adequada ao contexto</td></tr>' +
        '<tr><td>Estrutura sintática</td><td>períodos completos. <b>Truncamento</b>: ponto final separando o que seria um período só. <b>Justaposição</b>: vírgula onde deveria haver ponto.</td></tr></table>' +
        '<table class="tab"><tr><th>Nota</th><th>Domínio da escrita formal</th></tr>' +
        '<tr><td>200</td><td>excelente; desvios só como exceção, sem reincidência</td></tr>' +
        '<tr><td>160</td><td>bom, com poucos desvios</td></tr><tr><td>120</td><td>mediano, com alguns desvios</td></tr>' +
        '<tr><td>80</td><td>insuficiente, com muitos desvios</td></tr><tr><td>40</td><td>precário, desvios diversificados e frequentes</td></tr>' +
        '<tr><td>0</td><td>desconhecimento da modalidade escrita formal</td></tr></table>',
      guarde: 'O que derruba a nota é a reincidência: o mesmo tipo de erro aparecendo várias vezes.'
    },
    {
      titulo: 'Crase, vírgula e concordância',
      html: '<p><b>Crase é a + a.</b> Acontece quando um verbo ou nome pede a preposição "a" e a palavra seguinte, feminina, aceita o artigo "a".</p>' +
        '<div class="exemplo"><b>Teste do masculino:</b> troque a palavra feminina por uma masculina. Se aparecer "ao", tem crase.<br>"Cabe <b>às</b> instituições" → "cabe <b>aos</b> institutos": tem crase.<br>"Garantir <b>a</b> educação" → "garantir <b>o</b> ensino": sem crase.</div>' +
        '<p><b>Vírgula em trecho intercalado.</b> Expressões que interrompem a frase ficam entre vírgulas, dos dois lados:</p>' +
        '<div class="exemplo">"É perceptível<b>,</b> na educação brasileira<b>,</b> a negligência…"<br>"O Ministério da Educação<b>,</b> órgão responsável pelo ensino<b>,</b> deve…"</div>' +
        '<div class="alerta"><b>Nunca separe sujeito e verbo com vírgula:</b> "Os jovens brasileiros<s>,</s> enfrentam…" está errado.</div>' +
        '<p><b>Concordância com sujeito posposto:</b> "Faltam políticas públicas" (o sujeito é "políticas", plural). "Existem desafios" e "Há desafios" (o "haver" no sentido de existir fica no singular).</p>',
      guarde: 'Na dúvida da crase, troque por masculino. Na dúvida da vírgula, leia em voz baixa: se você respira num lugar estranho, sobra vírgula ali.'
    },
    {
      titulo: 'Registro formal e escolha vocabular',
      html: '<p>Marca de oralidade custa ponto mesmo quando a frase está gramaticalmente certa, porque a escolha de registro é um dos eixos avaliados.</p>' +
        '<table class="tab"><tr><th>Informal</th><th>Formal</th></tr>' +
        '<tr><td>a gente precisa</td><td>é preciso · a sociedade precisa</td></tr>' +
        '<tr><td>tipo, a escola…</td><td>por exemplo · a escola…</td></tr>' +
        '<tr><td>só que</td><td>no entanto · contudo</td></tr>' +
        '<tr><td>tem muitos problemas</td><td>há muitos problemas · existem muitos problemas</td></tr>' +
        '<tr><td>pra · tá · né</td><td>para · está · (eliminar)</td></tr>' +
        '<tr><td>a nível de</td><td>em relação a · no âmbito de</td></tr></table>' +
        '<p><b>Escolha vocabular:</b> o desvio é discreto. Trocar "impasse" por "empasse", "mal" por "mau", ou usar "exibido" quando se fala de uma obra literária (o certo é "representado", "retratado") conta como desvio, mesmo que a frase se entenda.</p>' +
        '<p><b>Regência que pega:</b> "influenciar <s>na</s> cultura" → "influenciar a cultura" (verbo transitivo direto). "Assistir <b>ao</b> filme" (no sentido de ver). "Visar <b>ao</b> bem-estar" (no sentido de ter como objetivo).</p>',
      guarde: 'Desconfie da última frase de cada parágrafo: é onde o cansaço deixa escapar informalidade e vírgula solta.'
    }
  ],

  dica: {
    itens: [
      ['Leia em voz baixa e ouça a vírgula', 'Se a frase fica sem fôlego, falta pontuação. Se você respira num lugar estranho, sobra vírgula.'],
      ['Crase: troque por masculino', 'Apareceu "ao", tem crase. É o teste mais rápido e dispensa decorar exceções.'],
      ['Reveja as últimas frases', 'Reler só a última frase de cada parágrafo custa um minuto e pega boa parte dos desvios.'],
      ['Na dúvida, reescreva', 'Não sabe se a palavra existe ou se a regência está certa? Troque por uma construção que você domina.']
    ],
    mnemonico: 'Concordância, regência, vírgula e precisão da palavra.',
    mnemonicoNota: 'São os quatro primeiros suspeitos quando sobrar tempo para reler.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'Norma culta · trecho escrito para o exercício',
        enunciado: '<p>O trecho abaixo tem um desvio de norma culta. Identifique qual.</p><blockquote>Por isso, essa responsabilidade cabe as secretarias de saúde, que devem oferecer atendimento psicológico gratuito para reduzir o estigma contra quem tem doenças mentais.</blockquote>',
        alternativas: {
          A: 'Concordância incorreta entre "cabe" e o sujeito.',
          B: 'Regência incorreta do verbo "oferecer".',
          C: 'Uso indevido de "contra".',
          D: 'Falta do acento indicativo de crase em "as secretarias".',
          E: 'Falta de vírgula antes de "para".'
        },
        correta: 'D'
      },
      passos: [
        'Identifique o verbo e a regência: quem cabe, cabe <b>a</b> alguém. Há preposição.',
        'O sujeito é "essa responsabilidade" (singular), por isso "cabe" está correto. A cai.',
        'Some a preposição ao artigo feminino plural: a + as = <b>às</b>.',
        'Confirme com o masculino: "cabe <b>aos</b> órgãos de saúde". Tem crase: "cabe <b>às</b> secretarias".'
      ],
      atalho: 'A E é a armadilha para quem acha que toda oração com "para" precisa de vírgula. Oração de finalidade no fim da frase dispensa a vírgula.'
    },
    {
      questao: {
        ano: 'Norma culta · trecho escrito para o exercício',
        enunciado: '<p>Qual reescrita corrige o registro do trecho, mantendo o sentido?</p><blockquote>Tipo, a escola não dá conta sozinha. A gente tem que cobrar o poder público, só que ninguém faz nada.</blockquote>',
        alternativas: {
          A: 'Tipo, a escola não consegue sozinha. A gente deve cobrar o poder público, só que ninguém faz nada.',
          B: 'A escola não resolve a questão sozinha. É preciso cobrar o poder público, ainda que a mobilização social permaneça baixa.',
          C: 'A escola não dá conta sozinha, a gente tem que cobrar o poder público.',
          D: 'A escola, não resolve sozinha. É preciso, cobrar o poder público.'
        },
        correta: 'B'
      },
      passos: [
        'Marque as marcas de oralidade: "tipo", "não dá conta", "a gente", "tem que", "só que", "ninguém faz nada".',
        'A mantém "tipo", "a gente" e "só que". C mantém "dá conta" e "a gente" e ainda junta os períodos com vírgula (justaposição).',
        'D separa sujeito e verbo com vírgula ("A escola, não resolve") e verbo e complemento ("É preciso, cobrar").',
        'Só a B troca tudo por registro formal e mantém o sentido.'
      ],
      atalho: '"Ninguém faz nada" é generalização informal: na B, ela vira "a mobilização social permaneça baixa", que é formal e mais precisa.'
    }
  ],

  pegadinhas: [
    ['Crase ausente em regência que pede preposição', '"Cabe as instituições" no lugar de "cabe às instituições". Aparece em redação boa o tempo todo, porque o olho não registra a falta do acento.'],
    ['Vírgula faltando em trecho intercalado', '"É perceptível na educação brasileira a negligência" pede vírgulas isolando o trecho. Sem elas o leitor relê a frase para achar o sujeito.'],
    ['Palavra fora do sentido', '"Empasse" por "impasse", "exibido" por "representado". Conta como desvio mesmo que a frase se entenda.'],
    ['Vírgula entre sujeito e verbo', '"Os estudantes brasileiros, enfrentam…" O sujeito longo dá vontade de respirar, mas a vírgula ali é desvio.']
  ],
  checagem: [
    'Testei as crases com o masculino?',
    'Os trechos intercalados estão entre vírgulas?',
    'Tem algum "tipo", "a gente", "só que" ou "tem que"?',
    'Separei sujeito e verbo com vírgula em algum lugar?'
  ],

  praticar: [
    {
      ano: 'Diagnóstico · regência',
      enunciado: '<p>Qual o desvio deste trecho?</p><blockquote>Os povos que mais influenciaram na formação da culinária brasileira foram os africanos e os indígenas.</blockquote>',
      alternativas: {
        A: 'Concordância verbal: o verbo não acompanha o sujeito.',
        B: 'Acentuação: falta acento em uma palavra.',
        C: 'Regência verbal: "influenciar" não pede a preposição "em".',
        D: 'Registro: há marca de oralidade.'
      },
      correta: 'C',
      comentario: 'Quem influencia, influencia algo: "influenciaram a formação". O "na" (em + a) é desvio de regência. A concordância ("povos… influenciaram", "foram os africanos") está correta.'
    },
    {
      ano: 'Diagnóstico · crase',
      enunciado: '<p>Em qual frase o acento grave (crase) está <b>correto</b>?</p>',
      alternativas: {
        A: 'O governo deve garantir à educação de qualidade.',
        B: 'As campanhas devem ser direcionadas à população idosa.',
        C: 'Os alunos começaram à estudar Libras.',
        D: 'A lei se refere à todos os cidadãos.'
      },
      correta: 'B',
      comentario: 'Teste do masculino: "direcionadas ao público idoso" → tem crase. Em A, "garantir o ensino" (sem preposição). Em C, não há crase antes de verbo. Em D, não há crase antes de pronome indefinido ("todos").'
    },
    {
      ano: 'Diagnóstico · pontuação',
      enunciado: '<p>Qual frase está pontuada de acordo com a norma culta?</p>',
      alternativas: {
        A: 'O Ministério da Saúde órgão responsável pela vacinação, deve ampliar as campanhas.',
        B: 'O Ministério da Saúde, órgão responsável pela vacinação deve ampliar as campanhas.',
        C: 'O Ministério da Saúde, órgão responsável pela vacinação, deve ampliar as campanhas.',
        D: 'O Ministério da Saúde, deve ampliar as campanhas.'
      },
      correta: 'C',
      comentario: 'O aposto "órgão responsável pela vacinação" interrompe a frase e fica entre vírgulas, dos dois lados (C). A e B esquecem uma das vírgulas; D separa o sujeito do verbo.'
    },
    {
      ano: 'Diagnóstico · estrutura sintática',
      enunciado: '<p>Leia: <b>"Muitas cidades não têm salas de cinema. Porque o investimento se concentra nas capitais."</b></p><p>Que desvio o trecho apresenta?</p>',
      alternativas: {
        A: 'Truncamento: o ponto final separa uma oração de causa da oração principal.',
        B: 'Justaposição: vírgula no lugar do ponto.',
        C: 'Erro de concordância em "têm".',
        D: 'Nenhum desvio.'
      },
      correta: 'A',
      comentario: '"Porque o investimento se concentra nas capitais" não se sustenta sozinha: é a causa da frase anterior. O ponto final corta o período ao meio (truncamento). Corrigindo: "…salas de cinema, porque o investimento se concentra nas capitais." O "têm" com acento está correto (plural de "ter").'
    },
    {
      ano: 'Diagnóstico · concordância verbal',
      enunciado: '<p>Identifique o desvio de norma culta no trecho abaixo:</p><blockquote>Ainda que hajam campanhas educativas nos meios de comunicação, falta investimentos contínuos para ampliar o atendimento nas unidades básicas de saúde.</blockquote>',
      alternativas: {
        A: 'Uso inadequado da locução "Ainda que" no início do período.',
        B: 'Falta de crase em "nos meios de comunicação".',
        C: 'Desvio de concordância apenas em "falta investimentos", pois "hajam" está correto.',
        D: 'Dois desvios de concordância: "haja" (verbo impessoal) e "faltam investimentos" (sujeito plural posposto).'
      },
      correta: 'D',
      comentario: 'O verbo "haver" no sentido de "existir" é impessoal e permanece no singular ("Ainda que haja campanhas"). Já em "faltam investimentos contínuos", o sujeito posposto ("investimentos contínuos") está no plural e exige o verbo no plural. "Ainda que" está correto (concessão) e "nos" (em + os) não admite crase.'
    }
  ]
};
