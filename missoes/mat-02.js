/* Missão · Matemática 02 · Razão, proporção e regra de três
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-02'] = {
  id: 'mat-02',
  materia: 'mat',
  titulo: 'Razão, proporção e regra de três',
  gancho: 'Comparar duas grandezas e, com essa comparação, descobrir uma terceira que o enunciado não deu.',
  minutos: 35,

  abertura: {
    incidencia: '≈ 17,6% das questões de Matemática do ENEM: o assunto que mais cai',
    porque: 'É o primeiro lugar isolado em Matemática, e também o que mais aparece <b>disfarçado</b> dentro dos outros. Maquete em questão de geometria é escala. Duas amostras de tamanhos diferentes em estatística é proporção. Velocidade, vazão e densidade são razões entre duas grandezas.',
    estudar: [
      'Decidir se a relação é direta ou inversa, antes de qualquer conta',
      'Regra de três simples',
      'Regra de três composta, pela razão unitária',
      'Escala, e o que muda quando a pergunta é sobre área ou volume',
      'Grandezas que já são razões: velocidade, vazão, densidade'
    ],
    formulas: [
      ['a/b = c/d → a·d = b·c', 'direta: multiplique em cruz'],
      ['a·b = c·d', 'inversa: multiplique na mesma linha'],
      ['k · k² · k³', 'escala de comprimento, área e volume']
    ],
    napratica: 'Aprender a reconhecer proporção rende na prova inteira. Metade do que parece geometria ou estatística é proporção com outro vocabulário.'
  },

  teoria: [
    {
      titulo: 'A pergunta da seta: direta ou inversa?',
      html: '<p><b>Razão</b> é comparar duas grandezas dividindo uma pela outra. Um carro que roda 210 km com 15 litros faz 210/15 = 14 km por litro. Repare que a razão tem unidade, e a unidade diz o que ela significa.</p>' +
        '<p><b>Proporção</b> é quando duas razões são iguais: a/b = c/d.</p>' +
        '<div class="alerta"><b>Antes de qualquer número, pergunte:</b> se a primeira grandeza aumentar, a segunda aumenta ou diminui? Se aumenta junto, é <b>direta</b> (mais horas, mais peças). Se uma sobe e a outra desce, é <b>inversa</b> (mais operários, menos dias).</div>' +
        '<div class="exemplo"><b>Parecem iguais, mas não são.</b> Uma torneira enche um tanque em 6 horas; duas torneiras iguais enchem em 3 horas (inversa). Uma torneira despeja 40 litros por minuto; em 2 minutos despeja 80 litros (direta). As duas falam de torneira e tempo. O que muda é <i>o que</i> se compara com <i>o quê</i>.</div>',
      guarde: 'Escreva "sobe" ou "desce" ao lado de cada coluna antes de multiplicar. A resposta invertida quase sempre está entre as alternativas.'
    },
    {
      titulo: 'Regra de três simples e composta',
      html: '<p>Monte as grandezas em colunas, uma linha para cada situação.</p>' +
        '<table class="tab"><tr><th>Tipo</th><th>Exemplo</th><th>Conta</th></tr>' +
        '<tr><td>Direta</td><td>3 L de tinta pintam 24 m². E 5 L?</td><td>3x = 5 · 24 → x = 40 m²</td></tr>' +
        '<tr><td>Inversa</td><td>4 impressoras levam 9 h. E 6?</td><td>4 · 9 = 6x → x = 6 h</td></tr></table>' +
        '<p>Na direta os produtos cruzam; na inversa ficam na mesma linha.</p>' +
        '<p><b>Composta (três ou mais grandezas): use a razão unitária.</b> Em vez de decidir a direção de cada coluna, descubra quanto rende <i>uma</i> unidade e reconstrua a resposta.</p>' +
        '<div class="exemplo"><b>Exemplo.</b> 4 costureiras, 5 horas por dia, produzem 200 peças. Quantas peças fazem 6 costureiras em 8 horas? São 4 × 5 = 20 horas de costureira para 200 peças, ou 10 peças por hora. Na nova situação são 6 × 8 = 48 horas, logo 480 peças.</div>' +
        '<table class="tab"><tr><th>Contexto</th><th>Relação</th><th>Por quê</th></tr>' +
        '<tr><td>mais operários, menos dias</td><td>inversa</td><td>o trabalho total é fixo</td></tr>' +
        '<tr><td>mais material, mais área</td><td>direta</td><td>o rendimento é fixo</td></tr>' +
        '<tr><td>mais velocidade, menos tempo</td><td>inversa</td><td>a distância é fixa</td></tr></table>',
      guarde: 'Na composta, a razão unitária não tem direção para errar: quanto rende uma unidade × quantas unidades há agora.'
    },
    {
      titulo: 'Escala: conte as dimensões',
      html: '<p>Escala 1 : 200 quer dizer que 1 unidade no papel vale 200 unidades reais, <b>na mesma unidade dos dois lados</b>. Para comprimento é proporção direta. A armadilha aparece quando a pergunta é sobre área ou volume.</p>' +
        '<table class="tab"><tr><th>O que se compara</th><th>Razão</th><th>Por quê</th></tr>' +
        '<tr><td>comprimento, altura, raio</td><td>k</td><td>1 dimensão</td></tr>' +
        '<tr><td>área, superfície</td><td>k²</td><td>2 dimensões</td></tr>' +
        '<tr><td>volume, capacidade</td><td>k³</td><td>3 dimensões</td></tr></table>' +
        '<div class="exemplo"><b>Exemplo.</b> Uma planta em escala 1 : 50 mostra um cômodo de 8 cm². A razão de área é 50² = 2 500, então a área real é 8 × 2 500 = 20 000 cm² = 2 m². Quem multiplica só por 50 acha um valor 50 vezes menor.</div>' +
        '<p><b>Grandezas que já são razões:</b> velocidade (km/h), vazão (L/min), densidade demográfica (hab/km²). "Vazão constante" significa que volume e tempo são diretamente proporcionais.</p>',
      guarde: 'Antes da conta, escreva a unidade da grandeza pedida. "Litro por minuto" já diz que é volume dividido por tempo.'
    }
  ],

  dica: {
    itens: [
      ['A pergunta da seta', 'Olhe as duas grandezas e responda: aumentando uma, a outra sobe ou desce? Esse rabisco de dois segundos separa a proporção certa da invertida.'],
      ['Uma unidade de cada vez', 'Em regra de três composta, esqueça as setas. Troque três decisões de direção por duas contas simples.'],
      ['Conte as dimensões', 'Comprimento usa k, área usa k², volume usa k³. Pergunte quantas dimensões tem o que a questão pediu.'],
      ['Estime antes', 'Arredonde e faça de cabeça. Se a estimativa dá perto de 400, alternativas na casa de 4 ou de 40 saem sem conta.']
    ],
    mnemonico: 'Conte as dimensões e você tem o expoente do k.',
    mnemonicoNota: 'Uma dimensão, k. Duas, k². Três, k³. O gesto de contar vem antes de escolher a conta.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Uma fábrica de tijolos ecológicos com 3 funcionários, cada um trabalhando 6 horas diárias, produz 720 unidades por dia. Para atender ao crescimento da demanda, essa fábrica passou a ter 5 funcionários, cada um trabalhando 9 horas por dia. Todos os funcionários produzem igual quantidade de tijolos a cada hora.</p><p>O número de tijolos fabricados diariamente após o aumento da capacidade de produção é</p>',
        alternativas: { A: '800.', B: '1 080.', C: '1 200.', D: '1 800.', E: '2 520.' },
        correta: 'D'
      },
      passos: [
        'São três grandezas (funcionários, horas, tijolos): é regra de três composta. Vá pela razão unitária.',
        'Situação original: 3 × 6 = <b>18 horas de funcionário</b>.',
        'Quanto rende uma hora de funcionário: 720 ÷ 18 = <b>40 tijolos</b>.',
        'Situação nova: 5 × 9 = <b>45 horas de funcionário</b>.',
        'Produção nova: 45 × 40 = <b>1 800 tijolos</b> por dia.'
      ],
      atalho: 'Funcionários × 5/3 e horas × 9/6, ambos diretos: 720 × 5/3 × 3/2 = 720 × 2,5 = 1 800. A alternativa B aplica só o aumento de horas, e a C só o de funcionários.'
    },
    {
      questao: {
        ano: 'ENEM 2024',
        enunciado: '<p>O arquiteto Renzo Piano exibiu a maquete da nova sede do Museu Whitney de Arte Americana, um prédio assimétrico que tem um vão aberto para a galeria principal, cuja medida da área é 1 672 m². Considere que a escala da maquete exibida é 1 : 200.</p><p class="q-fonte">Época, n. 682, jun. 2011 (adaptado).</p><p>A medida da área do vão aberto nessa maquete, em centímetro quadrado, é</p>',
        alternativas: { A: '4,18.', B: '8,36.', C: '41,80.', D: '83,60.', E: '418,00.' },
        correta: 'E'
      },
      passos: [
        'Veja o que a questão pede: <b>área</b>, não comprimento. Isso decide tudo.',
        'Escala de comprimento 1 : 200, então a de área é 1 : 200² = <b>1 : 40 000</b>.',
        'Área na maquete: 1 672 ÷ 40 000 = <b>0,0418 m²</b>.',
        'Converta: 1 m² = 100 × 100 = 10 000 cm², então 0,0418 × 10 000 = <b>418 cm²</b>.'
      ],
      atalho: 'Converta primeiro: 1 672 m² = 16 720 000 cm², e ÷ 40 000 = 418. Quem divide só por 200 encontra 83 600, e o "83,60" da alternativa D está lá com a vírgula deslocada para pegar esse erro.'
    }
  ],

  pegadinhas: [
    ['Inverter a seta', 'Montar como direta uma relação inversa, ou o contrário. A conta funciona nos dois sentidos, só devolve o número errado. Escreva "sobe" ou "desce" ao lado da coluna e o erro some.'],
    ['Tratar toda coluna da composta como direta', 'Com três ou mais grandezas, basta uma ser inversa para tudo sair errado, e nada no formato da conta avisa. A razão unitária resolve.'],
    ['Escalar área com o k do comprimento', 'Esquecer o quadrado. Numa escala 1 : 200 o erro é de fator 200, e esse resultado errado costuma estar nas alternativas. Em volume é pior: o fator esquecido é ao cubo.'],
    ['Arredondar para baixo quando a pergunta pede que baste', 'Se a conta dá 16,15 m³ e a pergunta é qual cilindro garante a semana, o de 14 não serve. O mesmo vale para embalagem fechada: ninguém compra 57,5 pacotes.']
  ],
  checagem: [
    'Escrevi "sobe" ou "desce" ao lado de cada coluna?',
    'Na composta, usei a razão unitária?',
    'A pergunta é sobre área ou volume? Usei k² ou k³?',
    'Planta e objeto real estão na mesma unidade antes de aplicar a escala?'
  ],

  praticar: [
    {
      ano: 'ENEM 2025',
      enunciado: '<p>Uma pessoa pretende instalar um kit de gás natural veicular (GNV) em seu carro. Na loja havia cinco modelos de cilindro, com capacidades, em metro cúbico, de 10, 14, 17, 21 e 25. O preço do cilindro é proporcional à sua capacidade. Esse carro rodará 30 km diariamente, 7 dias por semana, e o consumo do GNV é de 1 m³ a cada 13 km rodados. A pessoa escolherá o modelo de menor preço que garanta apenas um abastecimento semanal.</p><p>Qual será a capacidade, em metro cúbico, do cilindro escolhido?</p>',
      alternativas: { A: '10', B: '14', C: '17', D: '21', E: '25' },
      correta: 'C',
      comentario: 'Na semana são 30 × 7 = 210 km, e 210 ÷ 13 ≈ 16,15 m³. O mais barato que cobre isso é o de 17 m³. O de 14 não basta, mesmo estando "mais perto".'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>Uma piscina tem capacidade de 2 500 000 litros. Seu sistema de abastecimento foi regulado para ter uma vazão constante de 6 000 litros de água por minuto. O mesmo sistema foi instalado em uma segunda piscina, com capacidade de 2 750 000 litros, e regulado para ter uma vazão, também constante, capaz de enchê-la em um tempo 20% maior que o gasto para encher a primeira piscina.</p><p>A vazão do sistema de abastecimento da segunda piscina, em litro por minuto, é</p>',
      alternativas: { A: '8 250.', B: '7 920.', C: '6 545.', D: '5 500.', E: '5 280.' },
      correta: 'D',
      comentario: 'A primeira leva 2 500 000 ÷ 6 000 ≈ 416,7 min. Com 20% a mais: 416,7 × 1,2 = 500 min. Vazão: 2 750 000 ÷ 500 = 5 500 L/min. Repare que a vazão caiu, mesmo com a piscina maior.'
    },
    {
      ano: 'ENEM 2022',
      enunciado: '<p>Um borrifador de atuação automática libera, a cada acionamento, uma mesma quantidade de inseticida. O recipiente desse produto, quando cheio, contém 360 mL de inseticida, que duram 60 dias se o borrifador permanecer ligado ininterruptamente e for acionado a cada 48 minutos.</p><p>A quantidade de inseticida que é liberada a cada acionamento do borrifador, em mililitro, é</p>',
      alternativas: { A: '0,125.', B: '0,200.', C: '4,800.', D: '6,000.', E: '12,000.' },
      correta: 'B',
      comentario: 'Converta antes: 60 dias = 60 × 1 440 = 86 400 minutos. Acionando a cada 48 min, são 86 400 ÷ 48 = 1 800 acionamentos. Cada um libera 360 ÷ 1 800 = 0,2 mL.'
    },
    {
      ano: 'ENEM 2023',
      enunciado: '<p>A cada bimestre, a diretora de uma escola compra uma quantidade de folhas de papel ofício proporcional ao número de alunos matriculados. No bimestre passado, ela comprou 6 000 folhas para 1 200 alunos. Neste bimestre, a escola tem 1 150 alunos. A diretora só pode gastar R$ 220,00 nessa compra, e o fornecedor vende as folhas em embalagens de 100 unidades a R$ 4,00 a embalagem. Será preciso convencer o fornecedor a dar um desconto para comprar a quantidade total necessária.</p><p>O desconto necessário no preço final da compra, em porcentagem, pertence ao intervalo</p>',
      alternativas: { A: '(5,0 ; 5,5).', B: '(8,0 ; 8,5).', C: '(11,5 ; 12,5).', D: '(19,5 ; 20,5).', E: '(3,5 ; 4,0).' },
      correta: 'A',
      comentario: 'São 5 folhas por aluno: 1 150 × 5 = 5 750 folhas, o que exige 58 embalagens (não existe meia). Custo: 58 × 4 = R$ 232,00. Desconto: (232 − 220) ÷ 232 ≈ 5,17%.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma construtora construiu a maquete de uma cisterna na escala 1 : 50. Em uma demonstração, a cisterna da maquete foi completamente preenchida em 1 minuto e 40 segundos por uma torneira com vazão constante de 24 mL/s. Na obra real, a cisterna será abastecida por uma bomba com vazão constante de 500 L/min (considere 1 L = 1 000 mL).</p><p>O tempo necessário, em hora, para encher completamente a cisterna real com essa bomba é</p>',
      alternativas: { A: '0,2.', B: '4,0.', C: '6,0.', D: '8,4.', E: '10,0.' },
      correta: 'E',
      comentario: 'Na maquete, 1 min 40 s = 100 s, logo o volume é 24 × 100 = 2 400 mL = 2,4 L. Como volume tem três dimensões, a escala volumétrica é 50³ = 125 000: o volume real vale 2,4 × 125 000 = 300 000 L. Com vazão de 500 L/min, leva 300 000 ÷ 500 = 600 min = 10,0 horas. A alternativa A usa k² (2 500) em vez de k³, e a D lê 1 min 40 s como 1,4 min (84 s).'
    }
  ]
};
