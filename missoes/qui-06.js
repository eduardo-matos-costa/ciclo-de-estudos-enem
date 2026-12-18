/* Missão · Química 06 · Química ambiental
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-06'] = {
  id: 'qui-06',
  materia: 'qui',
  titulo: 'Química ambiental',
  gancho: 'O texto fala de poluição, mas a pergunta é de estequiometria, de ácido e base ou de pilha.',
  minutos: 35,

  abertura: {
    incidencia: '5 a 8 questões por edição carregam contexto ambiental: de um terço à metade da Química da prova',
    porque: 'No ENEM, química ambiental funciona como embrulho, e não como conteúdo próprio. A prova quase nunca pergunta o que é chuva ácida: ela dá um texto sobre despejo de mercúrio e cobra reagente limitante. Em oito edições verificadas (2015 a 2025), a expressão "efeito estufa" não apareceu nenhuma vez, e "chuva ácida" apareceu quase sempre em alternativa errada. Estude para decodificar o enunciado rápido.',
    estudar: [
      'Óxido de ametal com água dá ácido; de metal, dá base',
      'O que faz um gás ser gás estufa',
      'Poluente primário (emitido) e secundário (formado no ar)',
      'Oxigênio dissolvido e DBO, que andam em sentidos opostos',
      'Combustão completa e incompleta'
    ],
    formulas: [
      ['chuva não poluída', 'pH perto de 5,6, por causa do CO₂ dissolvido'],
      ['combustão completa', 'CO₂ + H₂O'],
      ['combustão incompleta', 'CO e fuligem, com menos energia'],
      ['água quente', 'dissolve menos gás'],
      ['P · V = n · R · T', 'com T em kelvin e V em litros']
    ],
    napratica: 'Em 2020 o ENEM escreveu "emissão zero" sobre o carro elétrico no enunciado e usou a própria questão para desmontar a frase com números.'
  },

  teoria: [
    {
      titulo: 'Atmosfera: chuva ácida, efeito estufa e ozônio',
      html: '<p>A chuva não poluída <b>já é ácida</b>: pH perto de 5,6, porque o CO₂ do ar se dissolve e forma ácido carbônico. Chuva ácida é a que fica <b>abaixo de 5,6</b>, e não qualquer uma abaixo de 7.</p>' +
        '<table class="tab"><tr><th>Eixo</th><th>De onde vem</th><th>Caminho</th></tr>' +
        '<tr><td>Enxofre</td><td>impureza do combustível</td><td>S → SO₂ → SO₃ → H₂SO₄</td></tr>' +
        '<tr><td>Nitrogênio</td><td>do próprio ar (N₂), no calor do motor</td><td>N₂ → NO → NO₂ → HNO₃</td></tr></table>' +
        '<p>Por isso combustível sem enxofre não elimina os óxidos de nitrogênio: eles vêm do ar que entra no motor.</p>' +
        '<p><b>Efeito estufa</b> é natural e necessário; o problema é a intensificação. Um gás só absorve infravermelho se a distribuição de carga dele variar ao vibrar. Por isso N₂ e O₂ não são gases estufa, mesmo somando 99% do ar.</p>' +
        '<p><b>Camada de ozônio</b>: fica na estratosfera (20 a 35 km). Os CFC sobem intactos, e lá a radiação ultravioleta libera cloro, que destrói milhares de moléculas de ozônio num ciclo catalítico.</p>',
      guarde: 'Efeito estufa e buraco na camada de ozônio são fenômenos independentes: gases, altitudes e acordos internacionais diferentes.'
    },
    {
      titulo: 'Água e qualidade do ar',
      html: '<p>O <b>oxigênio dissolvido (OD)</b> cai quando a água esquenta, porque gás dissolve menos em água quente. A <b>DBO</b> (demanda bioquímica de oxigênio) mede quanto oxigênio os microrganismos gastam para degradar a matéria orgânica. As duas andam em sentidos opostos: onde a DBO é máxima, está o ponto de despejo de esgoto.</p>' +
        '<ul><li><b>Eutrofização:</b> excesso de nitrogênio e fósforo (nutrientes, não venenos) faz as algas crescerem sem controle e consumirem o oxigênio do resto da vida aquática.</li><li><b>Bioacumulação:</b> o organismo absorve mais rápido do que elimina. <b>Biomagnificação:</b> a concentração sobe a cada degrau da cadeia alimentar. Por isso o mercúrio pesa mais nos peixes predadores.</li><li><b>Poluente primário</b> é emitido direto pela fonte; <b>secundário</b> se forma no ar. O ozônio perto do chão é sempre secundário: nasce de óxidos de nitrogênio e compostos orgânicos voláteis sob luz solar.</li></ul>' +
        '<p>Na saúde: o <b>CO</b> se liga à hemoglobina com afinidade 200 a 250 vezes maior que o oxigênio, e por isso mata em concentração baixa. O material particulado fino (abaixo de 2,5 micrômetros) chega aos alvéolos.</p>',
      guarde: 'Água quente segura menos gás. Isso explica poluição térmica de rio, lago sem peixe no verão e refrigerante que perde gás quando esquenta.'
    },
    {
      titulo: 'Resíduos, combustão e tratamento de água',
      html: '<table class="tab"><tr><th>Destino do lixo</th><th>O que caracteriza</th></tr>' +
        '<tr><td>Lixão</td><td>a céu aberto, sem controle</td></tr>' +
        '<tr><td>Aterro controlado</td><td>tem cobertura, mas não impermeabiliza o solo</td></tr>' +
        '<tr><td>Aterro sanitário</td><td>impermeabiliza, trata o chorume e drena o biogás</td></tr></table>' +
        '<p>Biodegradável não significa reciclável: a vantagem está no tempo de degradação, e não na ausência de impacto.</p>' +
        '<p><b>Combustão completa</b> (oxigênio suficiente) dá CO₂ e água, com o máximo de energia. <b>Incompleta</b> (falta oxigênio) dá CO e fuligem, com menos energia. O <b>catalisador do carro</b> oxida CO e hidrocarbonetos e reduz óxidos de nitrogênio. Ele não reduz o CO₂.</p>' +
        '<div class="exemplo"><b>Tratamento de água em cinco etapas:</b> coagulação (sulfato de alumínio) → decantação → filtração (areia, cascalho, carvão) → desinfecção com cloro (o agente ativo é o ácido hipocloroso) → fluoretação.</div>' +
        '<p>A água tratada fica <b>potável</b>, não pura: continua sendo solução de sais, e a fluoretação adiciona soluto de propósito.</p>',
      guarde: 'Alternativa que diz que o tratamento produz água pura está errada por definição.'
    }
  ],

  dica: {
    itens: [
      ['Óxido de ametal dá ácido, de metal dá base', 'Uma regra resolve chuva ácida, calagem do solo e dessulfurização industrial.'],
      ['O comando cabe numa linha, o texto não', 'O texto de duas colunas é ambientação. Leia o comando primeiro e descubra qual conteúdo está sendo cobrado.'],
      ['Três eliminações rápidas', 'N₂ ou O₂ como gás estufa: elimine. Ozônio troposférico "emitido": elimine. Inversão térmica que "emite" poluente: elimine (ela só impede a dispersão).'],
      ['Desconfie do absoluto', '"Emissão zero", "elimina completamente", "nenhum impacto" quase sempre marcam a alternativa errada.']
    ],
    mnemonico: 'Achou a DBO máxima, achou o ponto de despejo.',
    mnemonicoNota: 'Oxigênio dissolvido e DBO andam sempre em sentidos opostos.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>O crescimento da frota de veículos em circulação no mundo tem levado à busca e desenvolvimento de tecnologias que permitam minimizar emissões de poluentes atmosféricos. O uso de veículos elétricos é uma das propostas mais propagandeadas por serem de emissão zero. Podemos comparar a emissão de carbono na forma de CO₂ (massa molar igual a 44 g mol⁻¹) para os dois tipos de carros (a combustão e elétrico). Considere que os carros a combustão, movidos a etanol (massa molar igual a 46 g mol⁻¹), emitem uma média de 2,6 mol de CO₂ por quilômetro rodado, e os elétricos emitem o equivalente a 0,45 mol de CO₂ por quilômetro rodado (considerando as emissões na geração e transmissão da eletricidade). A reação de combustão do etanol pode ser representada pela equação química:</p><p class="q-eq">C₂H₅OH(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(g)</p><p>Foram analisadas as emissões de CO₂ envolvidas em dois veículos, um movido a etanol e outro elétrico, em um mesmo trajeto de 1 000 km.</p><p>A quantidade equivalente de etanol economizada, em quilograma, com o uso do veículo elétrico nesse trajeto, é mais próxima de</p>',
        alternativas: { A: '50.', B: '60.', C: '95.', D: '99.', E: '120.' },
        correta: 'A'
      },
      passos: [
        'CO₂ evitado por km: 2,6 − 0,45 = 2,15 mol. O elétrico também emite, então não use os 2,6 sozinhos.',
        'No trajeto: 2,15 × 1 000 = <b>2 150 mol de CO₂</b>.',
        'Pela equação, 1 etanol dá 2 CO₂: 2 150 ÷ 2 = 1 075 mol de etanol.',
        'Massa: 1 075 × 46 ≈ 49 450 g ≈ <b>50 kg</b>.'
      ],
      atalho: 'Esquecer de subtrair o elétrico dá cerca de 60 kg (B). Ignorar a proporção 1 para 2 dá cerca de 99 kg (D).'
    },
    {
      questao: {
        ano: 'ENEM 2023',
        enunciado: '<p>Parte do lixo urbano acaba sendo incinerado, liberando substâncias tóxicas para o ambiente e causando acidentes por explosões, principalmente quando ocorre a incineração de frascos de aerossóis, como desodorantes, inseticidas e repelentes. A temperatura elevada provoca a vaporização de todo o conteúdo dentro do frasco, aumentando a pressão em seu interior até culminar na explosão da embalagem.</p><p class="q-fonte">ZVEIBIL, V. Z. et al. Cartilha de limpeza urbana. Disponível em: www.ibam.org.br (adaptado).</p><p>Suponha um frasco metálico de aerossol com capacidade de 100 mL, contendo 0,1 mol de produtos gasosos a 650 °C no momento da explosão. Considere R = 0,082 atm·L·mol⁻¹·K⁻¹.</p><p>A pressão, em atm, dentro do frasco, no momento da explosão, é mais próxima de</p>',
        alternativas: { A: '756.', B: '533.', C: '76.', D: '53.', E: '13.' },
        correta: 'C'
      },
      passos: [
        'O texto ambiental é só cenário. A pergunta é de <b>gás ideal</b>: P = nRT/V.',
        'Converta: 100 mL = <b>0,1 L</b>; 650 °C = 650 + 273 = <b>923 K</b>.',
        'P = 0,1 × 0,082 × 923 ÷ 0,1 ≈ <b>76 atm</b>.'
      ],
      atalho: 'Usar 650 em vez de 923 dá cerca de 53 (D). Deixar o volume em mL dá um número mil vezes menor.'
    }
  ],

  pegadinhas: [
    ['Misturar efeito estufa com camada de ozônio', 'Os CFC são gases estufa potentes, mas foram banidos pelo Protocolo de Montreal por destruírem o ozônio. Alternativa que explica Montreal pelo efeito estufa está errada.'],
    ['Trocar CO por CO₂', 'CO é o veneno agudo, sinal de combustão incompleta. CO₂ é o problema do clima, produto da combustão completa. Em 2024, quatro de cinco alternativas trocavam os dois.'],
    ['Chamar ozônio troposférico de primário', 'Ninguém emite ozônio pelo escapamento. Ele se forma no ar. A mesma molécula protege lá em cima e polui aqui embaixo.'],
    ['Tratar o etanol como emissão zero', 'O etanol emite CO₂ ao queimar. O balanço é melhor porque a cana absorveu carbono antes, mas a emissão líquida não é zero.']
  ],
  checagem: [
    'Qual conteúdo o comando realmente pede (conta, ácido-base, pilha)?',
    'A alternativa usa palavra absoluta como "zero" ou "completamente"?',
    'O poluente é emitido ou formado no ar?',
    'Converti a temperatura para kelvin?'
  ],

  praticar: [
    {
      ano: 'ENEM 2024',
      enunciado: '<p>A bauxita contém alumina (Al₂O₃), matéria-prima do alumínio (Al). São necessários 50 kg de bauxita para produzir 10 kg de alumínio. Em 2020 o Brasil reciclou 97,4% de um total de 4,0 × 10⁵ toneladas de latas vendidas. Considere a lata como alumínio puro.</p><p class="q-fonte">Disponível em: https://agenciabrasil.ebc.com.br (adaptado).</p><p>Levando em conta apenas a reciclagem de latas, qual é o valor mais próximo da massa de bauxita, em tonelada, que deixou de ser extraída da natureza em 2020 no Brasil?</p>',
      alternativas: { A: '1,0 × 10⁴ ton', B: '3,9 × 10⁵ ton', C: '5,0 × 10⁵ ton', D: '1,9 × 10⁶ ton', E: '2,0 × 10⁷ ton' },
      correta: 'D',
      comentario: 'Alumínio reciclado: 0,974 × 4,0 × 10⁵ ≈ 3,9 × 10⁵ t. Cada 10 kg de alumínio pedem 50 kg de bauxita (5 vezes): 3,9 × 10⁵ × 5 ≈ 1,9 × 10⁶ t. A alternativa B é de quem parou no alumínio.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>As condições de operação de um motor a combustão, como a razão da mistura ar/combustível no cilindro, influenciam na composição dos gases lançados pelo escapamento. Na prova, um gráfico mostra como variam as quantidades de CO, CO₂, hidrocarbonetos (HC), NO e O₂ conforme a razão ar/combustível de um motor a gasolina. Aqui o gráfico foi omitido: use o raciocínio sobre excesso de ar, sabendo que a proporção ideal para a gasolina pura fica perto de 14,7.</p><p class="q-fonte">RANGEL, M. C.; CARVALHO, M. F. A. Química Nova, v. 26, 2003 (adaptado).</p><p>Na condição de razão ar/combustível igual a 18, haverá uma emissão</p>',
      alternativas: { A: 'baixa de O₂ e alta de NO.', B: 'baixa de NO e alta de HC.', C: 'baixa de CO e alta de CO₂.', D: 'baixa de HC e alta de CO.', E: 'baixa de CO₂ e alta de HC.' },
      correta: 'C',
      comentario: 'Razão 18 é mistura pobre: sobra ar. Com oxigênio de sobra a combustão fica completa, então o CO cai a quase zero e o CO₂ fica alto. A alternativa A erra porque, com ar em excesso, o O₂ no escapamento é alto.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>O ciclo do nitrogênio passa por várias etapas: bactérias fixadoras transformam o N₂ do ar em amônia e amônio (NH₃ / NH₄⁺); bactérias nitrificantes transformam esses compostos em nitritos (NO₂⁻) e nitratos (NO₃⁻), que as plantas assimilam; decompositores devolvem amônia ao solo; e bactérias desnitrificantes devolvem N₂ à atmosfera.</p><p>A chuva ácida interfere no ciclo do nitrogênio, principalmente, por diminuir o pH do solo e da atmosfera, alterando a concentração dos compostos presentes nesse ciclo.</p><p class="q-fonte">Disponível em: http://scienceprojectideasforkids.com (adaptado).</p><p>Em um solo de menor pH, será favorecida a formação de</p>',
      alternativas: { A: 'N₂', B: 'NH₃', C: 'NH₄⁺', D: 'NO₂⁻', E: 'NO₃⁻' },
      correta: 'C',
      comentario: 'pH menor significa mais H⁺. A amônia é base e captura esse H⁺: NH₃ + H⁺ → NH₄⁺. É uma questão de ácido-base disfarçada de ciclo do nitrogênio, o padrão do assunto.'
    }
  ]
};
