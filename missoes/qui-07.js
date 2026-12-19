/* Missão · Química 07 · Radioatividade
   Roteiro baseado na apostila de referência, com texto próprio.
   A apostila não traz questões para este assunto: os exercícios aqui são da Mentoria, no formato do ENEM. */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-07'] = {
  id: 'qui-07',
  materia: 'qui',
  titulo: 'Radioatividade',
  gancho: 'O que um núcleo instável emite, e em que ele se transforma depois de emitir.',
  minutos: 30,
  rotuloPratica: ' exercícios de fixação',
  avisoPratica: 'Exercícios da Mentoria no formato do ENEM. A apostila de referência não traz questões oficiais deste assunto.',

  abertura: {
    incidencia: 'Dois números resolvem qualquer equação nuclear: o número de massa (A) e o número atômico (Z)',
    porque: 'Radioatividade quase nunca aparece pelo nome. Ela chega embrulhada em usina nuclear, rejeito radioativo, datação de fóssil, exame de medicina nuclear ou acidente com fonte radioativa. Por baixo do texto, a pergunta costuma ser uma de três: que núcleo se forma depois da emissão, quanto material resta depois de um tempo, ou qual radiação atravessa certa blindagem. As três se resolvem sem calculadora.',
    estudar: [
      'A conservação de A e de Z, que fecha qualquer equação nuclear',
      'O que cada emissão tira ou põe no núcleo',
      'Meia-vida contada em pulos',
      'Poder de penetração e de ionização, que crescem em sentidos opostos',
      'Fissão e fusão'
    ],
    formulas: [
      ['A antes = A depois', 'e Z antes = Z depois, em toda reação nuclear'],
      ['alfa (⁴₂He)', 'A − 4 e Z − 2'],
      ['beta negativa', 'A igual e Z + 1'],
      ['gama', 'A e Z iguais: só sai energia'],
      ['N = N₀ · (1/2)^(t/T)', 'T é a meia-vida: conte os pulos']
    ],
    napratica: 'Diante de uma alternativa de equação nuclear, some A e Z dos dois lados antes de pensar em conceito. Isso derruba duas ou três de uma vez.'
  },

  teoria: [
    {
      titulo: 'O núcleo, e o que o deixa instável',
      html: '<p>Toda a Química que você viu até aqui acontece na eletrosfera: é elétron mudando de lugar. A radioatividade acontece no <b>núcleo</b>, e por isso é o único assunto em que um elemento vira outro.</p>' +
        '<ul><li><b>Número atômico (Z):</b> quantidade de prótons. Ele define o elemento. Mudou Z, mudou o elemento.</li><li><b>Número de massa (A):</b> prótons + nêutrons. É contagem, sempre inteiro, e não massa em grama.</li><li><b>Isótopos:</b> mesmo Z e A diferente. Carbono-12 e carbono-14 têm a mesma química, mas o 14 é instável.</li></ul>' +
        '<p>O que decide a estabilidade é a proporção entre nêutrons e prótons. Núcleos leves são estáveis perto de 1 para 1; os pesados precisam de mais nêutrons para segurar a repulsão entre prótons. A partir do bismuto (Z = 83), não existe isótopo estável.</p>' +
        '<p class="q-eq">Nêutrons = A − Z &nbsp;·&nbsp; urânio-238 (Z = 92): 238 − 92 = 146 nêutrons</p>',
      guarde: 'Radioatividade é no núcleo, não na eletrosfera. A emissão existe para corrigir a proporção entre nêutrons e prótons.'
    },
    {
      titulo: 'Alfa, beta e gama',
      html: '<table class="tab"><tr><th>Emissão</th><th>O que sai</th><th>A</th><th>Z</th></tr>' +
        '<tr><td>Alfa (α)</td><td>2 prótons + 2 nêutrons (núcleo de hélio)</td><td>− 4</td><td>− 2</td></tr>' +
        '<tr><td>Beta negativa (β⁻)</td><td>elétron criado no núcleo</td><td>igual</td><td>+ 1</td></tr>' +
        '<tr><td>Beta positiva (β⁺)</td><td>pósitron</td><td>igual</td><td>− 1</td></tr>' +
        '<tr><td>Gama (γ)</td><td>onda eletromagnética</td><td>igual</td><td>igual</td></tr></table>' +
        '<p class="q-eq">²³⁸₉₂U → ⁴₂α + ²³⁴₉₀Th &nbsp;&nbsp; (238 = 4 + 234 · 92 = 2 + 90)</p>' +
        '<p>Na <b>beta negativa</b>, um nêutron do núcleo vira próton e lança um elétron para fora. Esse elétron nasce no núcleo, não sai da eletrosfera. A massa não muda e Z sobe 1: o elemento avança uma casa na tabela.</p>' +
        '<p>A <b>gama</b> sai depois de alfa ou beta, quando o núcleo sobra com energia de mais. Nada de matéria sai, então o elemento continua o mesmo.</p>' +
        '<div class="exemplo"><b>Penetração e ionização se invertem.</b> Alfa é grande e carregada: entrega energia rápido, ioniza muito e para numa folha de papel. Beta para no alumínio. Gama, sem massa e sem carga, atravessa muito e ioniza pouco: pede chumbo ou concreto.</div>',
      guarde: 'Alfa tira 4 de A e 2 de Z. Beta mantém A e mexe 1 em Z. Gama não muda nada no núcleo.'
    },
    {
      titulo: 'Meia-vida, datação, fissão e fusão',
      html: '<p><b>Meia-vida</b> é o tempo para a amostra ficar com metade dos núcleos radioativos. Ela não depende da quantidade inicial nem da temperatura, e por isso serve para datar.</p>' +
        '<table class="tab"><tr><th>Meias-vidas</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Resta</td><td>1/2</td><td>1/4</td><td>1/8</td><td>1/16</td></tr></table>' +
        '<p>Exemplo: meia-vida de 10 dias, depois de 30 dias passaram 3 meias-vidas, e resta 1/8 (12,5%).</p>' +
        '<p><b>Carbono-14:</b> forma-se na alta atmosfera quando nêutrons de raios cósmicos atingem o nitrogênio-14. Vira CO₂ e entra na cadeia alimentar, então todo ser vivo mantém a mesma proporção de C-14 do ambiente. Depois da morte a reposição para, e a meia-vida de <b>5 730 anos</b> transforma o que sobrou em idade.</p>' +
        '<ul><li><b>Fissão:</b> núcleo pesado absorve um nêutron e se parte em dois menores, soltando nêutrons que mantêm a reação em cadeia. É o que roda numa usina nuclear.<br><span class="mute">²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n</span></li><li><b>Fusão:</b> núcleos leves se juntam num mais pesado. Exige milhões de kelvin e é o que acontece no Sol.<br><span class="mute">²₁H + ³₁H → ⁴₂He + ¹₀n</span></li></ul>',
      guarde: 'Cada meia-vida corta a quantidade pela metade. Conte os pulos: a amostra nunca chega a zero por essa conta.'
    }
  ],

  dica: {
    itens: [
      ['Feche a conta antes do conceito', 'Some A e Z dos dois lados. Alternativa que não fecha nos dois está eliminada.'],
      ['Quatro e dois, para o alfa', 'Tire 4 de cima e 2 de baixo, e ande duas casas para a esquerda na tabela.'],
      ['Beta mexe embaixo, nunca em cima', 'Se a alternativa mudou o número de massa numa emissão beta, está errada.'],
      ['Conte pulos, não faça regra de três', 'Tempo ÷ meia-vida = número de pulos. Metade, um quarto, um oitavo.']
    ],
    mnemonico: 'Papel segura o alfa. O gama só para no chumbo.',
    mnemonicoNota: 'E o beta fica no meio, retido pela folha de alumínio. Quem atravessa mais, ioniza menos.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'Exercício da Mentoria',
        enunciado: '<p>Areias de algumas praias do litoral do Espírito Santo contêm monazita, mineral com tório-232 (Z = 90). A radioatividade dessas areias vem principalmente do tório-232, que é emissor de partículas alfa.</p><p>O núcleo formado após uma emissão alfa do tório-232 é</p>',
        alternativas: { A: 'rádio-228 (Z = 88).', B: 'urânio-236 (Z = 92).', C: 'actínio-232 (Z = 89).', D: 'tório-228 (Z = 90).', E: 'rádio-232 (Z = 88).' },
        correta: 'A'
      },
      passos: [
        'Alfa tira <b>4 do número de massa</b>: 232 − 4 = 228.',
        'E tira <b>2 do número atômico</b>: 90 − 2 = 88, que é o rádio.',
        'Confira os dois lados: ²³²₉₀Th → ⁴₂α + ²²⁸₈₈Ra (232 = 4 + 228; 90 = 2 + 88).',
        'Elimine: B soma em vez de subtrair; C é o que daria uma beta positiva; D não muda o elemento; E muda Z mas esquece de mudar A.'
      ],
      atalho: 'O núcleo formado tem 228 − 88 = 140 nêutrons. Alfa: quatro em cima, dois embaixo.'
    },
    {
      questao: {
        ano: 'Exercício da Mentoria',
        enunciado: '<p>O iodo-131 é usado em medicina nuclear no diagnóstico e no tratamento de doenças da tireoide. Sua meia-vida é de aproximadamente 8 dias.</p><p>Um hospital recebe uma amostra com 100 mg de iodo-131. Depois de 24 dias, a massa de iodo-131 que ainda resta na amostra é de aproximadamente</p>',
        alternativas: { A: '50 mg.', B: '33 mg.', C: '25 mg.', D: '12,5 mg.', E: '0 mg.' },
        correta: 'D'
      },
      passos: [
        'Conte os pulos: 24 ÷ 8 = <b>3 meias-vidas</b>.',
        '100 → 50 → 25 → <b>12,5 mg</b>.',
        'Elimine: B divide 100 por 3 como se o decaimento fosse proporcional; E acha que três meias-vidas zeram a amostra.'
      ],
      atalho: 'Três pulos = um oitavo. A meia-vida nunca leva a amostra a zero.'
    }
  ],

  pegadinhas: [
    ['Tirar o elétron do beta da eletrosfera', 'O elétron da beta nasce no núcleo, quando um nêutron vira próton. Quem pensa em perda de elétron da camada externa conclui que o átomo virou cátion do mesmo elemento. O certo: Z aumenta e o elemento muda.'],
    ['Trocar penetração por ionização', 'As ordens são inversas. A alternativa errada costuma dizer que a gama é a mais ionizante só porque é a mais penetrante.'],
    ['Achar que a gama transforma o elemento', 'Gama é energia, sem massa e sem carga. A e Z ficam iguais.'],
    ['Somar meias-vidas como se fosse proporcional', 'Duas meias-vidas deixam 1/4, três deixam 1/8. A amostra nunca chega a zero por essa conta.']
  ],
  checagem: [
    'Somei A e Z dos dois lados da equação?',
    'A emissão é alfa (−4, −2), beta (0, ±1) ou gama (0, 0)?',
    'Quantos pulos de meia-vida cabem no tempo dado?',
    'A pergunta é de blindagem (penetração) ou de dano ao tecido (ionização)?'
  ],

  praticar: [
    {
      ano: 'Exercício da Mentoria',
      enunciado: '<p>O carbono-14 (Z = 6) presente nos seres vivos decai e se transforma em nitrogênio-14 (Z = 7). Esse decaimento é a base da datação de fósseis.</p><p>A emissão que transforma o carbono-14 em nitrogênio-14 é a</p>',
      alternativas: { A: 'alfa.', B: 'beta negativa.', C: 'beta positiva.', D: 'gama.', E: 'emissão de um nêutron.' },
      correta: 'B',
      comentario: 'O número de massa ficou igual (14) e o número atômico subiu 1 (6 → 7). Isso é beta negativa: um nêutron virou próton. Alfa mudaria A em 4; beta positiva baixaria Z; gama não muda nada.'
    },
    {
      ano: 'Exercício da Mentoria',
      enunciado: '<p>Num laboratório, uma fonte emite radiações alfa, beta e gama. Entre a fonte e um detector são colocadas, em sequência, uma folha de papel e uma placa fina de alumínio. O detector, posicionado depois da placa de alumínio, continua registrando radiação.</p><p>A radiação registrada pelo detector é a</p>',
      alternativas: { A: 'alfa, porque é a mais ionizante.', B: 'beta, porque tem carga negativa.', C: 'gama, porque é a mais penetrante.', D: 'alfa e beta, porque têm massa.', E: 'alfa, beta e gama, porque nenhuma é barrada.' },
      correta: 'C',
      comentario: 'O papel segura a alfa e o alumínio segura a beta. Só a gama, sem massa e sem carga, atravessa os dois. Ser a mais ionizante (A) é justamente o que faz a alfa parar logo.'
    },
    {
      ano: 'Exercício da Mentoria',
      enunciado: '<p>Num sítio arqueológico foi encontrado um pedaço de carvão de uma fogueira antiga. A análise mostrou que ele tem 25% do carbono-14 que teria a madeira viva. A meia-vida do carbono-14 é de cerca de 5 730 anos.</p><p>A idade aproximada desse carvão é de</p>',
      alternativas: { A: '1 430 anos.', B: '2 865 anos.', C: '5 730 anos.', D: '11 460 anos.', E: '22 920 anos.' },
      correta: 'D',
      comentario: '100% → 50% → 25%: foram 2 meias-vidas. 2 × 5 730 = 11 460 anos. A alternativa C é de quem parou num pulo; a E, de quem contou quatro.'
    },
    {
      ano: 'Exercício da Mentoria',
      enunciado: '<p>Numa usina nuclear, a energia vem da fissão do urânio-235, representada pela equação:</p><p class="q-eq">²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + x ¹₀n</p><p>Os nêutrons liberados atingem outros núcleos de urânio e mantêm a reação em cadeia. O valor de x é</p>',
      alternativas: { A: '1', B: '2', C: '3', D: '4', E: '5' },
      correta: 'C',
      comentario: 'Some A dos dois lados: 235 + 1 = 236 à esquerda; 141 + 92 = 233 à direita, faltam 3, e cada nêutron tem A = 1. Confira Z: 92 + 0 = 56 + 36 + 0. Logo x = 3.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>O tecnécio-99m (⁹⁹ᵐTc) é o radioisótopo mais empregado em exames de cintilografia na medicina nuclear por emitir radiação gama de baixa energia e possuir meia-vida curta, reduzindo a exposição do paciente. Um hospital recebeu um lote desse radioisótopo e monitorou sua atividade radioativa (em MBq) ao longo das primeiras 24 horas, obtendo a curva de decaimento apresentada no gráfico.</p><p>Para que o rejeito desse lote possa ser descartado com segurança no sistema hospitalar comum, sua atividade deve cair para 10 MBq ou menos. A partir do instante t = 0 h, a meia-vida do tecnécio-99m e o tempo mínimo total necessário para atingir o limite seguro de descarte são, respectivamente,</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Decaimento radioativo de um lote de tecnécio-99m',
        xLabel: 'Tempo (h)',
        yLabel: 'Atividade radioativa (MBq)',
        suave: true,
        x: ['0', '6', '12', '18', '24'],
        y: [640, 320, 160, 80, 40]
      },
      alternativas: {
        A: '6 horas e 36 horas.',
        B: '6 horas e 30 horas.',
        C: '12 horas e 48 horas.',
        D: '6 horas e 48 horas.',
        E: '12 horas e 36 horas.'
      },
      correta: 'A',
      comentario: 'Pelo gráfico, a atividade cai à metade (de 640 MBq para 320 MBq) em 6 horas, logo a meia-vida T = 6 h. Contando os pulos até atingir 10 MBq: 640 → 320 (6 h) → 160 (12 h) → 80 (18 h) → 40 (24 h) → 20 (30 h) → 10 MBq (36 h). São 6 meias-vidas (640 ÷ 2⁶ = 10), totalizando 6 × 6 = 36 horas. Em 30 horas (B), a atividade ainda é 20 MBq, acima do limite permitido.'
    }
  ]
};
