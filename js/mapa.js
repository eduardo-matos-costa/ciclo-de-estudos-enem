/* Mentoria Educacional Promover · ENEM
   Mapa de conteúdo: áreas, matérias, assuntos (Dossiê ENEM 2025) e teste diagnóstico.
   - "parte": quanto a matéria pesa dentro da área (aproximação pelo nº típico de questões no ENEM).
   - "inc": incidência percentual real do assunto na disciplina (Dossiê ENEM 2025).
   - "notaInc": escala de 1 a 10 da incidência no ENEM.
   - "nivel": 1 = Base TRI, 2 = Núcleo, 3 = Alavancador 780+.
   - "pub": true quando a missão já foi publicada (arquivo em missoes/ID.js).
   - "etapa": em qual etapa de produção a matéria/assunto entra.
   - "prereqs": assuntos que devem vir antes no ciclo.
   - Na área: "peso" vale para meta abaixo de 720; "pesoTRI" para meta 720+.
     "faixasEnem" são os cortes de nota usados para dar mais ou menos prioridade à área. */
window.MAPA = {
  versao: '2026-12-18i',
  whatsapp: '5585992621003',
  enem: { ano: 2027, data: '2027-11-07', estimada: true },
  trilhas: { 1: 'Base TRI', 2: 'Núcleo', 3: 'Alavancador 780+' },
  niveis: { 1: 'Base TRI', 2: 'Núcleo', 3: 'Alavancador 780+' },
  areas: [
    { id: 'ling', nome: 'Linguagens',           curto: 'Linguagens', cor: '#E4572E', peso: 1, pesoTRI: 0.85, faixasEnem: [520, 620, 680] },
    { id: 'hum',  nome: 'Ciências Humanas',     curto: 'Humanas',    cor: '#E8A33D', peso: 1, pesoTRI: 0.95, faixasEnem: [550, 650, 720] },
    { id: 'nat',  nome: 'Ciências da Natureza', curto: 'Natureza',   cor: '#2A9D8F', peso: 1, pesoTRI: 1.15, faixasEnem: [520, 640, 730] },
    { id: 'mat',  nome: 'Matemática',           curto: 'Matemática', cor: '#3D5A98', peso: 1, pesoTRI: 1.35, faixasEnem: [580, 720, 820] },
    { id: 'red',  nome: 'Redação',              curto: 'Redação',    cor: '#8E5BB5', peso: 1, pesoTRI: 1.30, faixasEnem: [640, 800, 920] }
  ],
  materias: [
    { id: 'mat', nome: 'Matemática', sigla: 'Mat', area: 'mat', parte: 1, etapa: 1, assuntos: [
      { id: 'mat-01', nome: 'Números, operações e raciocínio', inc: 12.0, notaInc: 8, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'mat-02', nome: 'Razão, proporção, regra de três e escalas', inc: 17.6, notaInc: 10, nivel: 1, trilha: 1, prereqs: ['mat-01'], pub: true },
      { id: 'mat-03', nome: 'Porcentagem e matemática financeira', inc: 12.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: ['mat-02'], pub: true },
      { id: 'mat-06', nome: 'Estatística e leitura de gráficos e tabelas', inc: 11.2, notaInc: 10, nivel: 1, trilha: 1, prereqs: ['mat-01'], pub: true },
      { id: 'mat-04', nome: 'Geometria plana e espacial (prismas, cilindros, áreas)', inc: 18.9, notaInc: 9, nivel: 2, trilha: 2, prereqs: ['mat-02'], pub: true },
      { id: 'mat-05', nome: 'Funções (1º/2º grau, gráficos) e sequências (PA/PG)', inc: 12.7, notaInc: 9, nivel: 2, trilha: 2, prereqs: ['mat-01'], pub: true },
      { id: 'mat-08', nome: 'Probabilidade (geral e condicional)', inc: 5.2, notaInc: 10, nivel: 2, trilha: 2, prereqs: ['mat-03'], etapa: 12, pub: true },
      { id: 'mat-07', nome: 'Análise combinatória (PFC, combinação, permutação)', inc: 4.1, notaInc: 8, nivel: 2, trilha: 2, prereqs: ['mat-01'], etapa: 12, pub: true },
      { id: 'mat-10', nome: 'Trigonometria (triângulo e funções periódicas)', inc: 3.7, notaInc: 7, nivel: 3, trilha: 3, prereqs: ['mat-04', 'mat-05'], etapa: 12, pub: true },
      { id: 'mat-09', nome: 'Exponencial e logaritmos', inc: 2.7, notaInc: 6, nivel: 3, trilha: 3, prereqs: ['mat-05'], etapa: 12, pub: true },
      { id: 'mat-11', nome: 'Projeções ortogonais e geometria analítica básica', inc: 2.1, notaInc: 4, nivel: 3, trilha: 3, prereqs: ['mat-04'], etapa: 12, pub: true }
    ]},
    { id: 'red', nome: 'Redação', sigla: 'Red', area: 'red', parte: 1, etapa: 2, assuntos: [
      { id: 'red-c2', nome: 'C2 · Tema e tipo textual', inc: 20.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'red-c5', nome: 'C5 · Proposta de intervenção', inc: 20.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'red-c3', nome: 'C3 · Argumentação', inc: 20.0, notaInc: 10, nivel: 2, trilha: 2, prereqs: ['red-c2'], pub: true },
      { id: 'red-c4', nome: 'C4 · Coesão', inc: 20.0, notaInc: 10, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'red-c1', nome: 'C1 · Norma culta', inc: 20.0, notaInc: 10, nivel: 2, trilha: 2, prereqs: [], pub: true }
    ]},
    { id: 'por', nome: 'Português', sigla: 'Port', area: 'ling', parte: 40 / 45, etapa: 3, assuntos: [
      { id: 'por-02', nome: 'Gêneros textuais e multimodalidade (notícia, publicidade, charges)', inc: 28.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'por-03', nome: 'Texto informativo, divulgação e interpretação textual', inc: 18.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'por-01', nome: 'Texto argumentativo e de opinião', inc: 16.0, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'por-04', nome: 'Variação linguística e registro', inc: 10.7, notaInc: 7, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'por-05', nome: 'Funções da linguagem', inc: 5.9, notaInc: 5, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'por-06', nome: 'Coesão, coerência e gramática aplicada ao texto', inc: 7.0, notaInc: 6, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'por-08', nome: 'Literatura contemporânea, poesia e intertextualidade', inc: 16.0, notaInc: 10, nivel: 2, trilha: 2, prereqs: [], etapa: 12, pub: true },
      { id: 'por-07', nome: 'Escolas literárias: Realismo ao Modernismo', inc: 13.0, notaInc: 9, nivel: 2, trilha: 2, prereqs: [], etapa: 12, pub: true },
      { id: 'por-09', nome: 'Artes: arte contemporânea, vanguardas e patrimônio', inc: 10.0, notaInc: 10, nivel: 2, trilha: 2, prereqs: [], etapa: 13, pub: true },
      { id: 'por-10', nome: 'Educação Física: cultura corporal, mídia e TICs', inc: 6.0, notaInc: 6, nivel: 1, trilha: 1, prereqs: [], etapa: 13, pub: true }
    ]},
    { id: 'fis', nome: 'Física', sigla: 'Fís', area: 'nat', parte: 1 / 3, etapa: 4, assuntos: [
      { id: 'fis-02', nome: 'Termologia (transmissão, calorimetria, potência, gases)', inc: 16.0, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'fis-03', nome: 'Ondulatória e óptica (fenômenos, Doppler, visão)', inc: 22.8, notaInc: 8, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'fis-04', nome: 'Cinemática e dinâmica (MU/MUV, MCU, Newton, atrito)', inc: 17.7, notaInc: 8, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'fis-06', nome: 'Energia, trabalho e potência', inc: 4.6, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['fis-04'], pub: true },
      { id: 'fis-01', nome: 'Eletricidade (circuitos, Ohm, potência, geradores)', inc: 21.1, notaInc: 10, nivel: 3, trilha: 3, prereqs: [], pub: true },
      { id: 'fis-05', nome: 'Estática, hidrostática e gravitação', inc: 7.9, notaInc: 4, nivel: 3, trilha: 3, prereqs: ['fis-04'], pub: true },
      { id: 'fis-07', nome: 'Eletromagnetismo e indução', inc: 5.1, notaInc: 5, nivel: 3, trilha: 3, prereqs: ['fis-01'], etapa: 12, pub: true },
      { id: 'fis-08', nome: 'Impulso, quantidade de movimento e colisões', inc: 3.5, notaInc: 4, nivel: 3, trilha: 3, prereqs: ['fis-04'], etapa: 12, pub: true }
    ]},
    { id: 'his', nome: 'História', sigla: 'Hist', area: 'hum', parte: 0.35, etapa: 5, assuntos: [
      { id: 'his-01', nome: 'Expansão marítima e Brasil Colônia', inc: 11.8, notaInc: 8, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'his-08', nome: 'Nova República, Patrimônio e Memória', inc: 13.3, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], etapa: 12, pub: true },
      { id: 'his-02', nome: 'República Velha, Era Vargas e Estado Novo', inc: 14.0, notaInc: 8, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'his-03', nome: 'Antiguidade e Idade Média', inc: 16.2, notaInc: 7, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'his-06', nome: 'Idade Moderna europeia', inc: 9.6, notaInc: 7, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'his-04', nome: 'Mundo contemporâneo (Guerras, Guerra Fria, séc. XX)', inc: 15.4, notaInc: 6, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'his-05', nome: 'Brasil Império', inc: 6.6, notaInc: 6, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'his-07', nome: 'República Populista e Ditadura Militar (1945–1985)', inc: 7.4, notaInc: 5, nivel: 2, trilha: 2, prereqs: ['his-02'], etapa: 12, pub: true }
    ]},
    { id: 'qui', nome: 'Química', sigla: 'Quím', area: 'nat', parte: 1 / 3, etapa: 6, assuntos: [
      { id: 'qui-08', nome: 'Substâncias e separação de misturas', inc: 6.6, notaInc: 6, nivel: 1, trilha: 1, prereqs: [], etapa: 12, pub: true },
      { id: 'qui-09', nome: 'Ligações, geometria, polaridade e forças intermoleculares', inc: 8.6, notaInc: 7, nivel: 1, trilha: 1, prereqs: [], etapa: 12, pub: true },
      { id: 'qui-02', nome: 'Funções inorgânicas, pH e reações', inc: 6.6, notaInc: 6, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'qui-06', nome: 'Química ambiental', inc: 3.9, notaInc: 3, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'qui-01', nome: 'Atomística, tabela periódica e terras raras', inc: 5.9, notaInc: 5, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'qui-05', nome: 'Química orgânica: cadeias, funções e propriedades', inc: 12.5, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['qui-09'], pub: true },
      { id: 'qui-10', nome: 'Soluções e concentração', inc: 5.3, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['qui-08'], etapa: 12, pub: true },
      { id: 'qui-11', nome: 'Termoquímica', inc: 3.3, notaInc: 3, nivel: 2, trilha: 2, prereqs: [], etapa: 12, pub: true },
      { id: 'qui-07', nome: 'Radioatividade', inc: 2.5, notaInc: 3, nivel: 2, trilha: 2, prereqs: ['qui-01'], pub: true },
      { id: 'qui-03', nome: 'Estequiometria, pureza e rendimento', inc: 7.9, notaInc: 6, nivel: 3, trilha: 3, prereqs: ['qui-02'], pub: true },
      { id: 'qui-04', nome: 'Eletroquímica (pilhas, ddp, eletrólise)', inc: 6.6, notaInc: 6, nivel: 3, trilha: 3, prereqs: ['qui-02'], pub: true },
      { id: 'qui-12', nome: 'Cinética e equilíbrio químico (Le Chatelier, pH)', inc: 9.9, notaInc: 5, nivel: 3, trilha: 3, prereqs: ['qui-10'], etapa: 12, pub: true },
      { id: 'qui-13', nome: 'Reações orgânicas, isomeria e polímeros', inc: 8.6, notaInc: 5, nivel: 3, trilha: 3, prereqs: ['qui-05'], etapa: 12, pub: true }
    ]},
    { id: 'geo', nome: 'Geografia', sigla: 'Geo', area: 'hum', parte: 0.35, etapa: 7, assuntos: [
      { id: 'geo-05', nome: 'Geografia agrária', inc: 12.4, notaInc: 8, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'geo-03', nome: 'Geografia urbana', inc: 11.8, notaInc: 8, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'geo-04', nome: 'Geopolítica e globalização', inc: 13.0, notaInc: 8, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'geo-01', nome: 'Geografia física (geologia, relevo, clima, solos, hidrosfera)', inc: 21.2, notaInc: 6, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'geo-02', nome: 'Meio ambiente e mudanças climáticas', inc: 5.3, notaInc: 4, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'geo-06', nome: 'Geografia da população e migrações', inc: 7.6, notaInc: 4, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'geo-08', nome: 'Indústria, energia, transportes, comércio e serviços', inc: 10.6, notaInc: 4, nivel: 2, trilha: 2, prereqs: [], etapa: 12, pub: true },
      { id: 'geo-07', nome: 'Cartografia, escalas, projeções e fusos horários', inc: 4.7, notaInc: 5, nivel: 2, trilha: 2, prereqs: [], etapa: 13, pub: true }
    ]},
    { id: 'bio', nome: 'Biologia', sigla: 'Bio', area: 'nat', parte: 1 / 3, etapa: 8, assuntos: [
      { id: 'bio-06', nome: 'Ecologia (impactos ambientais, ciclos, relações, biomas)', inc: 26.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'bio-01', nome: 'Citologia, bioquímica celular e histologia', inc: 14.2, notaInc: 5, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'bio-04', nome: 'Microbiologia, doenças e imunologia', inc: 6.5, notaInc: 6, nivel: 1, trilha: 1, prereqs: ['bio-01'], pub: true },
      { id: 'bio-08', nome: 'Zoologia (artrópodes, vetores) e parasitoses', inc: 8.3, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['bio-04'], pub: true },
      { id: 'bio-05', nome: 'Fisiologia humana', inc: 7.7, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['bio-01'], pub: true },
      { id: 'bio-07', nome: 'Bioenergética (respiração, fotossíntese, fermentação)', inc: 7.1, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['bio-01'], pub: true },
      { id: 'bio-09', nome: 'Botânica (fisiologia, anatomia e adaptações)', inc: 7.1, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['bio-07'], pub: true },
      { id: 'bio-03', nome: 'Evolução e especiação', inc: 6.5, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['bio-02'], pub: true },
      { id: 'bio-02', nome: 'Genética, citogenética e biotecnologia', inc: 11.9, notaInc: 4, nivel: 3, trilha: 3, prereqs: ['bio-01'], pub: true }
    ]},
    { id: 'fil', nome: 'Filosofia', sigla: 'Filo', area: 'hum', parte: 0.15, etapa: 9, assuntos: [
      { id: 'fil-03', nome: 'Antiguidade e Idade Média', inc: 32.8, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'fil-04', nome: 'Razão e conhecimento na modernidade', inc: 18.8, notaInc: 9, nivel: 2, trilha: 2, prereqs: ['fil-03'], pub: true },
      { id: 'fil-01', nome: 'Ética, poder e política contemporâneas (Foucault, Arendt, Rawls, Frankfurt)', inc: 18.8, notaInc: 8, nivel: 2, trilha: 2, prereqs: ['fil-05'], pub: true },
      { id: 'fil-05', nome: 'Ética e política na modernidade (Maquiavel, contratualistas)', inc: 6.3, notaInc: 5, nivel: 2, trilha: 2, prereqs: ['fil-03'], pub: true },
      { id: 'fil-02', nome: 'Fenomenologia, existencialismo e bioética', inc: 17.2, notaInc: 4, nivel: 3, trilha: 3, prereqs: ['fil-04'], pub: true }
    ]},
    { id: 'soc', nome: 'Sociologia', sigla: 'Soc', area: 'hum', parte: 0.15, etapa: 10, assuntos: [
      { id: 'soc-02', nome: 'Cultura, identidade, indústria cultural e patrimônio', inc: 19.0, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'soc-01', nome: 'Desigualdade, classe, raça e gênero (movimentos sociais)', inc: 18.1, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'soc-05', nome: 'Movimentos sociais, Estado e cidadania', inc: 15.2, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'soc-07', nome: 'Sociologia brasileira e manifestações culturais', inc: 13.3, notaInc: 8, nivel: 2, trilha: 2, prereqs: ['soc-03'], pub: true },
      { id: 'soc-03', nome: 'Teoria social clássica e contemporânea', inc: 16.2, notaInc: 7, nivel: 2, trilha: 2, prereqs: [], pub: true },
      { id: 'soc-04', nome: 'Mundo do trabalho', inc: 6.7, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['soc-03'], pub: true },
      { id: 'soc-06', nome: 'Direitos humanos, comunicação e migrações', inc: 5.7, notaInc: 5, nivel: 1, trilha: 1, prereqs: [], pub: true }
    ]},
    { id: 'ing', nome: 'Inglês', sigla: 'Ing', area: 'ling', parte: 5 / 45, lingua: 'ing', etapa: 11, assuntos: [
      { id: 'ing-01', nome: 'Interpretação de textos da internet e jornalísticos', inc: 45.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'ing-02', nome: 'Interpretação de textos literários, ironia e referência', inc: 35.0, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'ing-03', nome: 'Vocabulário contextual, sinônimos e textos publicitários', inc: 20.0, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['ing-01'], pub: true }
    ]},
    { id: 'esp', nome: 'Espanhol', sigla: 'Esp', area: 'ling', parte: 5 / 45, lingua: 'esp', etapa: 11, assuntos: [
      { id: 'esp-01', nome: 'Interpretação de textos da internet e jornalísticos', inc: 45.0, notaInc: 10, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'esp-02', nome: 'Interpretação de textos literários, ironia e referência', inc: 35.0, notaInc: 9, nivel: 1, trilha: 1, prereqs: [], pub: true },
      { id: 'esp-03', nome: 'Vocabulário contextual, sinônimos e textos publicitários', inc: 20.0, notaInc: 6, nivel: 2, trilha: 2, prereqs: ['esp-01'], pub: true }
    ]}
  ],

  /* Teste diagnóstico opcional: cobre todas as áreas e matérias ativas do aluno. */
  diagnostico: [
    { id: 'd-mat-1', materia: 'mat', ano: 'ENEM 2025',
      enunciado: '<p>Uma fábrica de tijolos ecológicos com 3 funcionários, cada um trabalhando 6 horas por dia, produz 720 unidades por dia. Para atender à demanda, passou a ter 5 funcionários, cada um trabalhando 9 horas por dia. Todos produzem a mesma quantidade de tijolos por hora.</p><p>O número de tijolos fabricados por dia após a mudança é</p>',
      alternativas: { A: '800.', B: '1 080.', C: '1 200.', D: '1 800.', E: '2 520.' }, correta: 'D',
      comentario: 'Antes eram 3 × 6 = 18 horas de trabalho para 720 tijolos, ou seja, 40 tijolos por hora. Depois são 5 × 9 = 45 horas, e 45 × 40 = 1 800.' },
    { id: 'd-mat-2', materia: 'mat', ano: 'ENEM 2023',
      enunciado: '<p>Um comerciante aplicou um desconto de 20% sobre o preço de uma camiseta que custava R$ 150,00. Na semana seguinte, com o estoque baixo, aumentou o novo preço em 20%.</p><p>Em relação ao preço original de R$ 150,00, o preço final da camiseta passou a ser</p>',
      alternativas: { A: 'R$ 144,00.', B: 'R$ 148,00.', C: 'R$ 150,00.', D: 'R$ 154,00.', E: 'R$ 156,00.' }, correta: 'A',
      comentario: 'Desconto de 20% sobre 150 dá 150 × 0,8 = 120. Aumento de 20% sobre 120 dá 120 × 1,2 = 144. Desconto e aumento de mesma porcentagem nunca se anulam (0,8 × 1,2 = 0,96, queda líquida de 4%).' },

    { id: 'd-fis-1', materia: 'fis', ano: 'ENEM 2023',
      enunciado: '<p>O fogão por indução funciona a partir do surgimento de uma corrente elétrica induzida no fundo da panela, com consequente transformação de energia elétrica em calor por efeito Joule. A principal vantagem desses fogões é a eficiência energética, que é substancialmente maior que a dos fogões convencionais.</p><p>A corrente elétrica mencionada é induzida por</p>',
      alternativas: { A: 'radiação.', B: 'condução.', C: 'campo elétrico variável.', D: 'campo magnético variável.', E: 'ressonância eletromagnética.' }, correta: 'D',
      comentario: 'Indução exige variação de campo magnético. A bobina do fogão gera um campo que varia muito rápido, e essa variação induz corrente no fundo metálico da panela.' },
    { id: 'd-fis-2', materia: 'fis', ano: 'ENEM 2022',
      enunciado: '<p>Um Buraco Negro é um corpo celeste que possui uma grande quantidade de matéria concentrada em uma pequena região do espaço, de modo que sua força gravitacional é tão grande que qualquer partícula fica aprisionada em sua superfície, inclusive a luz. O raio dessa região caracteriza uma superfície-limite, chamada de horizonte de eventos, da qual nada consegue escapar. Considere que o Sol foi instantaneamente substituído por um Buraco Negro com a mesma massa solar, de modo que o seu horizonte de eventos seja de aproximadamente 3,0 km.</p><p>Após a substituição descrita, o que aconteceria aos planetas do Sistema Solar?</p>',
      alternativas: { A: 'Eles se moveriam em órbitas espirais, aproximando-se sucessivamente do Buraco Negro.', B: 'Eles oscilariam aleatoriamente em torno de suas órbitas elípticas originais.', C: 'Eles se moveriam em direção ao centro do Buraco Negro.', D: 'Eles passariam a precessionar mais rapidamente.', E: 'Eles manteriam suas órbitas inalteradas.' }, correta: 'E',
      comentario: 'A força gravitacional depende só da massa e da distância. A massa é a mesma do Sol e as distâncias não mudaram: as órbitas continuam iguais.' },

    { id: 'd-qui-1', materia: 'qui', ano: 'ENEM 2022',
      enunciado: '<p>O ácido tartárico (C₄H₆O₆, massa molar 150 g/mol) é o principal ácido do vinho. Uma analista neutralizou 25,0 mL de um vinho branco com NaOH 0,10 mol/L e gastou 8,0 mL da base. A reação é:</p><p class="q-eq">C₄H₆O₆ + 2 NaOH → Na₂C₄H₄O₆ + 2 H₂O</p><p>A concentração de ácido tartárico no vinho é mais próxima de</p>',
      alternativas: { A: '1,8 g/L', B: '2,4 g/L', C: '3,6 g/L', D: '4,8 g/L', E: '9,6 g/L' }, correta: 'B',
      comentario: 'Base gasta: 0,10 × 0,0080 = 8,0 × 10⁻⁴ mol. Cada mol de ácido consome 2 de base, então há 4,0 × 10⁻⁴ mol de ácido, que dá 0,060 g. Em 0,025 L, são 2,4 g/L. Quem esquece o fator 2 marca 4,8.' },
    { id: 'd-qui-2', materia: 'qui', ano: 'ENEM 2024',
      enunciado: '<p>A hidroxiapatita, mineral do esmalte dos dentes, participa do equilíbrio:</p><p class="q-eq">Ca₅(PO₄)₃OH(s) + H⁺(aq) ⇌ 5 Ca²⁺(aq) + 3 PO₄³⁻(aq) + H₂O(l)</p><p>Da esquerda para a direita ocorre a desmineralização, que fragiliza o esmalte. O quadro mostra o pH de alguns cremes dentais.</p><table class="q-tab"><tr><th>Creme</th><th>Agente de polimento</th><th>pH</th></tr><tr><td>I</td><td>Bicarbonato de sódio</td><td>9,5</td></tr><tr><td>II</td><td>Carbonato de cálcio</td><td>11,0</td></tr><tr><td>III</td><td>Citrato de potássio</td><td>7,7</td></tr><tr><td>IV</td><td>Dióxido de silício</td><td>6,9</td></tr><tr><td>V</td><td>Fosfato de cálcio</td><td>7,3</td></tr></table><p>Qual creme promove a maior desmineralização do esmalte?</p>',
      alternativas: { A: 'I', B: 'II', C: 'III', D: 'IV', E: 'V' }, correta: 'D',
      comentario: 'O H⁺ é reagente da desmineralização: mais H⁺ empurra o equilíbrio para a direita. Mais H⁺ significa pH menor, e o menor pH do quadro é 6,9, do creme IV.' },

    { id: 'd-bio-1', materia: 'bio', ano: 'ENEM 2023',
      enunciado: '<p>A síndrome de Down está associada à trissomia do cromossomo 21: a pessoa tem três cromossomos 21 em vez de um par. Isso ocorre pela união de um gameta com um cromossomo 21 e outro com dois. Um jovem casal, ambos com a síndrome, procura aconselhamento genético.</p><p>O médico informa que, com relação ao cromossomo 21, os zigotos formados serão</p>',
      alternativas: { A: 'todos normais.', B: 'todos tetrassômicos.', C: 'apenas normais ou tetrassômicos.', D: 'apenas trissômicos ou tetrassômicos.', E: 'normais, trissômicos ou tetrassômicos.' }, correta: 'E',
      comentario: 'Cada pai pode formar gametas com 1 ou 2 cromossomos 21. Combinando: 1+1 = 2 (normal), 1+2 = 3 (trissômico) e 2+2 = 4 (tetrassômico). As três situações são possíveis.' },
    { id: 'd-bio-2', materia: 'bio', ano: 'ENEM 2020',
      enunciado: '<p>Uma população está em equilíbrio genético quanto ao sistema ABO: 25% dos indivíduos são do grupo O e 16% são do grupo A homozigotos. Considere p = frequência de Iᴬ, q = frequência de Iᴮ e r = frequência de i.</p><table class="q-tab"><tr><th>Grupo</th><th>Genótipos</th><th>Frequências</th></tr><tr><td>A</td><td>IᴬIᴬ e Iᴬi</td><td>p² + 2pr</td></tr><tr><td>B</td><td>IᴮIᴮ e Iᴮi</td><td>q² + 2qr</td></tr><tr><td>AB</td><td>IᴬIᴮ</td><td>2pq</td></tr><tr><td>O</td><td>ii</td><td>r²</td></tr></table><p>A porcentagem de doadores compatíveis para alguém do grupo B nessa população deve ser de</p>',
      alternativas: { A: '11%.', B: '19%.', C: '26%.', D: '36%.', E: '60%.' }, correta: 'D',
      comentario: 'r² = 0,25, então r = 0,5. p² = 0,16, então p = 0,4. Logo q = 1 − 0,4 − 0,5 = 0,1. Quem é B recebe de B e de O: q² + 2qr + r² = 0,01 + 0,10 + 0,25 = 0,36.' },

    { id: 'd-his-1', materia: 'his', ano: 'ENEM 2025',
      enunciado: '<p>A Roda dos Expostos de Salvador (Bahia) data de 1726 e foi uma das instituições criadas para acolher e encaminhar a criança recém-nascida abandonada. Essa assistência se apoiava em práticas caritativas, paternalistas e imediatistas, que buscavam o cuidado básico da criança e, especialmente, a salvação da sua alma, via batismo, devido à alta mortalidade.</p><p class="q-fonte">BORRIONE, R.; CHAVES, A. M. Disponível em: www.scielo.br (adaptado).</p><p>A instituição apresentada no texto justificava-se pelo(a)</p>',
      alternativas: { A: 'defesa de direitos humanos.', B: 'preceito de natureza sociorreligiosa.', C: 'reconhecimento de vínculos familiares.', D: 'discurso de cunho técnico-científico.', E: 'ideologia de caráter abolicionista.' }, correta: 'B',
      comentario: 'O próprio texto junta as duas dimensões: caridade e cuidado (social) com batismo e salvação da alma (religiosa). "Direitos humanos" é anacronismo para o século XVIII.' },
    { id: 'd-his-2', materia: 'his', ano: 'ENEM 2025',
      enunciado: '<p>A Impressão Régia do Rio de Janeiro foi criada pelo decreto de 13 de maio de 1808 para dar continuidade à nova sede do império português. Ela surge quando o projeto de reforma do império se transforma num projeto de construção de um novo império português na América. Diante das tensões políticas dessa nova situação, a tipografia atuou na legitimação e sustentação daquele projeto político.</p><p class="q-fonte">BARRA, S. H. S. Topoi, n. 31, 2015 (adaptado).</p><p>A função política da tecnologia mencionada favoreceu a nova sede do Império português por</p>',
      alternativas: { A: 'estabelecer as normativas ideológicas aos periódicos.', B: 'propagar as diretrizes administrativas às capitanias.', C: 'divulgar as conquistas às metrópoles europeias.', D: 'integrar as regiões territoriais ao poder central.', E: 'difundir as publicações às elites lusitanas.' }, correta: 'D',
      comentario: 'Com a corte no Rio, era preciso sustentar um império a partir da América. Imprimir e fazer circular atos e notícias ligava as regiões ao novo centro de poder.' },

    { id: 'd-geo-1', materia: 'geo', ano: 'ENEM 2020',
      enunciado: '<p>A propriedade compreende, além do tradicional direito de uso, gozo e disposição por parte de seu titular, a obrigatoriedade do atendimento de sua função social, cuja definição é inseparável do requisito obrigatório do uso racional da propriedade e dos recursos ambientais que lhe são integrantes.</p><p class="q-fonte">JELINEK, R. Disponível em: www.mp.rs.gov.br (adaptado).</p><p>Os movimentos em prol da reforma agrária, que atuam com base no conceito de direito à propriedade apresentado no texto, propõem-se a</p>',
      alternativas: { A: 'reverter o processo de privatização fundiária.', B: 'ressaltar a inviabilidade da produção latifundiária.', C: 'defender a desapropriação dos espaços improdutivos.', D: 'impedir a produção exportadora nas terras agricultáveis.', E: 'coibir o funcionamento de empresas agroindustriais no campo.' }, correta: 'C',
      comentario: 'O texto não nega a propriedade: ele a condiciona à função social. Quem não cumpre essa função, como a terra improdutiva, pode ser desapropriado. O critério é o uso da terra, e não o tamanho.' },
    { id: 'd-geo-2', materia: 'geo', ano: 'ENEM 2019',
      enunciado: '<p>A fome não é um problema técnico, pois ela não se deve à falta de alimentos, isso porque a fome convive hoje com as condições materiais para resolvê-la.</p><p class="q-fonte">PORTO-GONÇALVES, C. W. (adaptado).</p><p>O texto demonstra que o problema alimentar apresentado tem uma dimensão política por estar associado ao(à)</p>',
      alternativas: { A: 'escala de produtividade regional.', B: 'padrão de distribuição de renda.', C: 'dificuldade de armazenamento de grãos.', D: 'crescimento da população mundial.', E: 'custo de escoamento dos produtos.' }, correta: 'B',
      comentario: 'Se há comida suficiente e ainda assim há fome, o problema é de acesso: quem tem renda para comprar. As alternativas técnicas (produção, armazenamento, transporte) contradizem o texto.' },

    { id: 'd-fil-1', materia: 'fil', ano: 'ENEM 2022',
      enunciado: '<p>O princípio básico do Estado de direito é o da eliminação do arbítrio no exercício dos poderes públicos, com a consequente garantia de direitos dos indivíduos perante esses poderes. Estado de direito significa que nenhum indivíduo, presidente ou cidadão comum está acima da lei.</p><p class="q-fonte">CANOTILHO, J. J. G. Estado de direito (adaptado).</p><p>Nas sociedades contemporâneas, consiste em violação do princípio básico enunciado no texto:</p>',
      alternativas: { A: 'Supressão de eleições de representantes políticos.', B: 'Intervenção em áreas de vulnerabilidade pela Igreja.', C: 'Disseminação de projetos sociais em universidades.', D: 'Ampliação dos processos de concentração de renda.', E: 'Regulamentação das relações de trabalho pelo Legislativo.' }, correta: 'A',
      comentario: 'Suprimir eleições coloca o governante acima das regras e abre caminho ao arbítrio, exatamente o que o Estado de direito quer impedir. Concentração de renda é problema social, mas não viola esse princípio jurídico.' },
    { id: 'd-fil-2', materia: 'fil', ano: 'ENEM 2019',
      enunciado: '<p><b>Texto I</b> — Os segredos da natureza se revelam mais sob a tortura dos experimentos do que no seu curso natural. (BACON, F. Novum Organum, 1620)</p><p><b>Texto II</b> — O ser humano, totalmente desintegrado do todo, não percebe mais as relações de equilíbrio da natureza. Age de forma desarmônica sobre o ambiente, causando grandes desequilíbrios ambientais. (GUIMARÃES, M., 1995)</p><p>Os textos indicam uma relação da sociedade diante da natureza caracterizada pela</p>',
      alternativas: { A: 'objetificação do espaço físico.', B: 'retomada do modelo criacionista.', C: 'recuperação do legado ancestral.', D: 'infalibilidade do método científico.', E: 'formação da cosmovisão holística.' }, correta: 'A',
      comentario: 'Bacon trata a natureza como algo a ser "torturado" para entregar informação, ou seja, um objeto. O Texto II mostra a consequência dessa postura. A alternativa E é o contrário do que o Texto II lamenta.' },

    { id: 'd-soc-1', materia: 'soc', ano: 'ENEM 2021',
      enunciado: '<p>A cultura de massa não é produzida pelas próprias massas, mas elaborada por uma indústria voltada para o lucro, que padroniza gostos, simplifica conflitos e transforma manifestações artísticas em mercadorias de consumo rápido.</p><p class="q-fonte">Inspirado na teoria crítica da Escola de Frankfurt (Adorno e Horkheimer).</p><p>De acordo com o conceito de indústria cultural descrito, a produção artística contemporânea tende a</p>',
      alternativas: { A: 'fortalecer a autonomia estética das culturas locais.', B: 'substituir o valor comercial pela fruição contemplativa.', C: 'padronizar bens simbólicos conforme a lógica do mercado.', D: 'eliminar a influência da mídia na formação da opinião pública.', E: 'promover o acesso igualitário aos meios de produção cultural.' }, correta: 'C',
      comentario: 'Para Adorno e Horkheimer, a indústria cultural transforma a arte em produto padronizado voltado para o lucro e o consumo rápido, reduzindo a criticidade.' },
    { id: 'd-soc-2', materia: 'soc', ano: 'ENEM 2022',
      enunciado: '<p>O reconhecimento do samba de roda, do frevo, do ofício das baianas de acarajé e dos saberes indígenas como patrimônio cultural imaterial brasileiro ampliou uma visão antes restrita a monumentos de pedra e cal, valorizando práticas vivas e memórias de grupos historicamente invisibilizados.</p><p>A ampliação do conceito de patrimônio cultural mencionada expressa uma política voltada à</p>',
      alternativas: { A: 'homogeneização das identidades regionais brasileiras.', B: 'valorização da diversidade e da memória coletiva de grupos sociais.', C: 'substituição da preservação arquitetônica por eventos turísticos.', D: 'restrição do reconhecimento cultural a manifestações eruditas.', E: 'padronização dos rituais populares segundo normas comerciais.' }, correta: 'B',
      comentario: 'O patrimônio imaterial protege saberes, festas e modos de fazer vivos, reconhecendo a diversidade cultural e a memória coletiva de grupos antes marginalizados.' },

    { id: 'd-por-1', materia: 'por', ano: 'ENEM 2022',
      enunciado: '<p><b>Papos</b></p><p>— Me disseram...<br>— Disseram-me.<br>— Hein?<br>— O correto é "disseram-me". Não "me disseram".<br>— Eu falo como quero. E te digo mais... Ou é "digo-te"?<br>— O quê?<br>— Digo-te que você...<br>— O "te" e o "você" não combinam.<br>— Lhe digo?<br>— Também não. O que você ia me dizer?<br>— Que você está sendo grosseiro, pedante e chato. [...] Falo como todo mundo fala. O importante é me entenderem. Ou entenderem-me?</p><p class="q-fonte">VERISSIMO, L. F. Comédias para se ler na escola (adaptado).</p><p>Nesse texto, o uso da norma-padrão defendido por um dos personagens torna-se inadequado em razão do(a)</p>',
      alternativas: { A: 'falta de compreensão causada pelo choque entre gerações.', B: 'contexto de comunicação em que a conversa se dá.', C: 'grau de polidez distinto entre os interlocutores.', D: 'diferença de escolaridade entre os falantes.', E: 'nível social dos participantes da situação.' }, correta: 'B',
      comentario: 'As regras citadas existem, mas a conversa é informal. O problema é aplicar a norma onde ela não cabe: é uma questão de adequação ao contexto. Idade, escolaridade e classe não aparecem no texto.' },
    { id: 'd-por-2', materia: 'por', ano: 'ENEM 2021',
      enunciado: '<p>Os velhos papéis, quando não são consumidos pelo fogo, às vezes acordam de seu sono para contar notícias do passado.</p><p>É assim que se descobre algo novo de um nome antigo, sobre o qual já se julgava saber tudo, como Machado de Assis.</p><p>Por exemplo, você provavelmente não sabe que o autor carioca, morto em 1908, escreveu uma letra do hino nacional em 1867 — e não poderia saber mesmo, porque os versos seguiam inéditos. Essa letra acaba de ser descoberta em um jornal antigo de Florianópolis.</p><p>"Das florestas em que habito/ Solto um canto varonil:/ Em honra e glória de Pedro/ O gigante do Brasil", diz o começo do hino.</p><p>O Pedro mencionado é o imperador Dom Pedro II. O bruxo do Cosme Velho compôs a letra para o aniversário de 42 anos do monarca.</p><p class="q-fonte">Disponível em: www.revistaprosaversoearte.com (adaptado).</p><p>Considerando as operações de retomada de informações, há interdependência entre as expressões</p>',
      alternativas: { A: '"Os velhos papéis" e "É assim".', B: '"algo novo" e "sobre o qual".', C: '"um nome antigo" e "Por exemplo".', D: '"O gigante do Brasil" e "O Pedro mencionado".', E: '"o imperador Dom Pedro II" e "O bruxo do Cosme Velho".' }, correta: 'D',
      comentario: '"O Pedro mencionado" só se entende por apontar para o Pedro do verso, "o gigante do Brasil". A alternativa E é a armadilha: as duas expressões são elegantes, mas falam de pessoas diferentes (Dom Pedro II e Machado de Assis).' },

    { id: 'd-ing-1', materia: 'ing', ano: 'ENEM · Diagnóstico',
      enunciado: '<blockquote>"When we repair instead of replacing, we do not just save money — we cut electronic waste and challenge the idea that everything has a short shelf life."</blockquote><p>O trecho defende a prática de consertar objetos em vez de substituí-los como forma de</p>',
      alternativas: { A: 'estimular a compra de aparelhos com garantia estendida.', B: 'reduzir o descarte eletrônico e questionar a obsolescência.', C: 'aumentar o preço de produtos fabricados com peças recicladas.', D: 'substituir oficinas locais por assistência técnica autorizada.', E: 'comprovar que aparelhos antigos consomem menos energia.' }, correta: 'B',
      comentario: '"Cut electronic waste" = reduzir o lixo eletrônico; "challenge the idea that everything has a short shelf life" = questionar a ideia de vida útil curta (obsolescência).' },
    { id: 'd-ing-2', materia: 'ing', ano: 'ENEM · Diagnóstico',
      enunciado: '<blockquote>"Although the new subway line promised to cut commuting times in half, residents of the outer districts still spend over two hours a day getting to work."</blockquote><p>A palavra <i>"Although"</i> no início da frase introduz uma relação de</p>',
      alternativas: { A: 'causa entre a promessa e o trajeto diário.', B: 'consequência direta da construção do metrô.', C: 'contraste entre o que foi prometido e a realidade vivida.', D: 'condição necessária para a redução do tempo de viagem.', E: 'comparação entre diferentes meios de transporte público.' }, correta: 'C',
      comentario: '"Although" significa "embora": estabelece concessão/contraste entre a promessa de reduzir o trajeto pela metade e a realidade de quem ainda gasta mais de duas horas.' },

    { id: 'd-esp-1', materia: 'esp', ano: 'ENEM · Diagnóstico',
      enunciado: '<blockquote>"Aunque las bibliotecas públicas ofrecen libros gratuitos y acceso a internet, muchos jóvenes todavía desconocen que pueden usar estos espacios para estudiar en grupo y participar en talleres culturales."</blockquote><p>De acordo com o texto, um desafio enfrentado pelas bibliotecas públicas é que</p>',
      alternativas: { A: 'o empréstimo de livros passou a cobrar taxas mensais.', B: 'o acesso à internet foi restrito a pesquisas acadêmicas.', C: 'muitos jovens ainda não conhecem todos os serviços oferecidos.', D: 'os espaços físicos foram fechados para oficinas culturais.', E: 'o estudo em grupo deixou de ser permitido nesses locais.' }, correta: 'C',
      comentario: '"Todavía desconocen" significa "ainda desconhecem" ("todavía" em espanhol é "ainda", falso cognato clássico do ENEM).' },
    { id: 'd-esp-2', materia: 'esp', ano: 'ENEM · Diagnóstico',
      enunciado: '<blockquote>"En la carta, el autor recuerda la oficina donde su abuelo arreglaba relojes antiguos y explica que, sin embargo, hoy el barrio solo conserva edificios acristalados."</blockquote><p>Na frase, a expressão <i>"sin embargo"</i> e o substantivo <i>"oficina"</i> significam, respectivamente,</p>',
      alternativas: { A: 'sem dúvida / fábrica.', B: 'por isso / garagem.', C: 'além disso / loja.', D: 'no entanto / escritório.', E: 'portanto / museu.' }, correta: 'D',
      comentario: 'Dois clássicos de Espanhol no ENEM: "sin embargo" = "no entanto / contudo" (adversativa), e "oficina" = "escritório" (heterossemântico).' },

    { id: 'd-red-1', materia: 'red', ano: 'Diagnóstico de Redação',
      enunciado: '<p>Tema (ENEM 2022): <b>"Desafios para a valorização de comunidades e povos tradicionais no Brasil"</b>. Leia a introdução de um aluno:</p><blockquote>Os povos indígenas vivem no território brasileiro há milhares de anos e acumularam um conhecimento profundo sobre rios, plantas e animais. Muitas aldeias mantêm até hoje rituais, línguas e formas de plantio passadas de geração em geração.</blockquote><p>Qual é o problema dessa introdução?</p>',
      alternativas: { A: 'Nenhum: cumpre o tema, porque fala dos povos tradicionais no Brasil.', B: 'Tangencia o tema: fica no assunto amplo e não trata dos desafios nem da valorização.', C: 'Foge do tema: não relaciona esses povos ao território nacional.', D: 'Tangencia o tema: não cita repertório sociocultural.', E: 'Foge do tema: descreve em vez de defender um ponto de vista.' }, correta: 'B',
      comentario: 'Separe o tema em peças: desafios, valorização, povos tradicionais, Brasil. O trecho tem "povos tradicionais" e "Brasil", mas não tem "desafios" nem "valorização". Faltou peça e sobrou assunto amplo: é tangenciamento, que trava a nota.' }
  ]
};
