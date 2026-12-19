/* Missão · Biologia 02 · Genética, citogenética e biotecnologia
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['bio-02'] = {
  id: 'bio-02',
  materia: 'bio',
  titulo: 'Genética, citogenética e biotecnologia',
  gancho: 'É o bloco que separa quem faz 680 de quem passa de 780: regras lógicas curtas resolvem heredogramas, códons e engenharia genética.',
  minutos: 40,

  abertura: {
    incidencia: '11,9% das questões de Biologia no ENEM (Nota 4/10 · Alavancador 780+) — 2º tema mais frequente da prova, com 2 a 3 questões por edição e enorme peso discriminativo na TRI',
    porque: 'Enquanto a maioria dos candidatos pontua bem em Ecologia, Genética e Biotecnologia derrubam muita gente por exigirem precisão: saber ler um heredograma sem chutar, multiplicar probabilidades condicionais, transcrever DNA em RNAm sem trocar T por U, distinguir mitose de meiose e diferenciar transgenia, PCR, eletroforese, CRISPR e terapia gênica. Dominar esse bloco entrega pontos que poucos garantem.',
    estudar: [
      '1ª e 2ª leis de Mendel, leitura de heredogramas e regras de probabilidade (E / OU / condicional)',
      'Sistema ABO (codominância e alelos múltiplos), fator Rh e herança ligada ao sexo (cromossomo X)',
      'Citogenética: mitose vs. meiose (crossing-over, segregação independente e aneuploidias)',
      'Fluxo gênico: transcrição, tradução, tabela de códons e tipos de mutações pontuais',
      'Biotecnologia: enzimas de restrição, transgênicos, PCR, eletroforese (DNA), CRISPR e terapia gênica'
    ],
    formulas: [
      ['Pais iguais → filho diferente', 'pais heterozigotos (Aa × Aa) e o filho diferente é recessivo (aa)'],
      ['Regra do E / Regra do OU', 'eventos independentes (E): multiplica · eventos excludentes (OU): soma'],
      ['Transcrição (DNA → RNAm)', 'A → U · T → A · C → G · G → C (cada trinca = 1 códon = 1 aminoácido)'],
      ['Mitose vs. Meiose', 'Mitose: 2n → 2×(2n) idênticas · Meiose: 2n → 4×(n) com crossing-over na prófase I'],
      ['ABO (codominância)', 'Iᴬ e Iᴮ são codominantes entre si e dominantes sobre i (O = ii)']
    ],
    napratica: 'O ENEM quase sempre fornece a tabela de códons, os dados do heredograma ou o padrão de bandas da eletroforese. A prova testa se você aplica as regras sem se perder nos detalhes.'
  },

  teoria: [
    {
      titulo: 'Leis de Mendel, sistema ABO/Rh e herança ligada ao sexo',
      html: '<p>Na <b>1ª Lei de Mendel</b> (segregação dos fatores), cada característica controlada por um par de alelos tem seus alelos separados na formação dos gametas: o cruzamento <b>Aa × Aa</b> produz <b>1 AA : 2 Aa : 1 aa</b> (proporção fenotípica 3:1). Na <b>2ª Lei de Mendel</b> (segregação independente), genes em cromossomos diferentes segregam de modo independente: em vez de desenhar um quadro 4×4 gigante, calcule cada gene separado e <b>multiplique</b> as probabilidades (regra do E).</p>' +
        '<p><b>Regra de ouro dos heredogramas:</b> quando <b>dois pais fenotipicamente iguais</b> têm um <b>filho diferente</b>, os pais são obrigatoriamente heterozigotos (Aa × Aa) e o fenótipo diferente do filho é <b>recessivo (aa)</b>.</p>' +
        '<table class="tab"><tr><th>Fenótipo (ABO)</th><th>Genótipos</th><th>Aglutinogênio (hemácia)</th><th>Aglutinina (plasma)</th><th>Pode receber de</th></tr>' +
        '<tr><td><b>A</b></td><td>IᴬIᴬ ou Iᴬi</td><td>A</td><td>anti-B</td><td>A, O</td></tr>' +
        '<tr><td><b>B</b></td><td>IᴮIᴮ ou Iᴮi</td><td>B</td><td>anti-A</td><td>B, O</td></tr>' +
        '<tr><td><b>AB</b></td><td>IᴬIᴮ (codominância)</td><td>A e B</td><td>nenhuma</td><td>A, B, AB, O</td></tr>' +
        '<tr><td><b>O</b></td><td>ii (recessivo)</td><td>nenhum</td><td>anti-A e anti-B</td><td>O</td></tr></table>' +
        '<ul><li><b>Fator Rh (RR/Rr = Rh⁺; rr = Rh⁻):</b> na <b>eritroblastose fetal</b> (doença hemolítica do recém-nascido), uma mãe <b>Rh⁻</b> gera um 1º filho <b>Rh⁺</b> e se sensibiliza (produz anticorpos anti-Rh); numa 2ª gestação de feto Rh⁺, esses anticorpos atravessam a placenta e destroem as hemácias fetais. A prevenção é aplicar soro anti-Rh na mãe logo após o primeiro parto.</li>' +
        '<li><b>Herança recessiva ligada ao X (daltonismo, hemofilia):</b> o homem é hemizigoto (XᵃY ou XᴬY). Ele recebe o cromossomo X sempre da <b>mãe</b> e transmite seu único X <b>apenas para as filhas</b> — nunca de pai para filho homem.</li></ul>',
      guarde: 'Pais iguais com filho diferente: filho é recessivo (aa). Na herança ligada ao X, pai afetado passa o alelo para 100% das filhas e 0% dos filhos homens.'
    },
    {
      titulo: 'Citogenética (mitose vs. meiose) e síntese proteica',
      html: '<p>A divisão celular organiza a transmissão do material genético e explica tanto o crescimento dos tecidos quanto a variabilidade das espécies:</p>' +
        '<table class="tab"><tr><th>Característica</th><th>Mitose</th><th>Meiose</th></tr>' +
        '<tr><td><b>Função biológica</b></td><td>Crescimento, regeneração, reprodução assexuada</td><td>Formação de gametas (animais) ou esporos (plantas)</td></tr>' +
        '<tr><td><b>Resultado</b></td><td>1 célula 2n → <b>2 células 2n</b> idênticas (equacional)</td><td>1 célula 2n → <b>4 células n</b> diferentes (reducional + equacional)</td></tr>' +
        '<tr><td><b>Variabilidade genética</b></td><td>Não gera (clones celulares)</td><td>Gera via <b>crossing-over (prófase I)</b> e <b>segregação independente</b></td></tr>' +
        '<tr><td><b>Separação na anáfase</b></td><td>Separa cromátides-irmãs</td><td>Anáfase I: separa <b>homólogos</b> · Anáfase II: separa <b>cromátides-irmãs</b></td></tr></table>' +
        '<p>Erros na separação cromossômica (<b>não-disjunção</b>) originam aneuploidias (como a trissomia do 21 — Síndrome de Down).</p>' +
        '<p><b>Expressão gênica (DNA → RNA → Proteína):</b> na <b>transcrição</b>, a RNA polimerase sintetiza o RNAm complementar à fita molde do DNA (trocando T por U: A→U, T→A, C→G, G→C). Em eucariotos, o pré-RNAm passa por <b>splicing</b> (remove <b>íntrons</b> não codificantes e une <b>éxons</b>). Na <b>tradução</b>, o ribossomo lê o RNAm de 3 em 3 bases (<b>códons</b>) e os RNAt trazem os aminoácidos correspondentes pelo anticódon.</p>' +
        '<div class="exemplo"><b>Duas propriedades campeãs de prova do código genético:</b> ele é <b>degenerado (redundante)</b> — vários códons podem codificar o mesmo aminoácido, o que permite <b>mutações silenciosas</b> — e é <b>praticamente universal</b> — o mesmo códon vale para bactérias, plantas e humanos, o que viabiliza os organismos transgênicos.</div>',
      guarde: 'Meiose I separa homólogos e faz crossing-over na prófase I. Código genético degenerado explica mutação silenciosa; universalidade explica transgênicos.'
    },
    {
      titulo: 'Biotecnologia aplicada: o arsenal que cai no ENEM',
      html: '<p>Em biotecnologia, o ENEM raramente pede nomes difíceis de protocolos: cobra saber <b>o que cada técnica faz</b> e <b>em qual problema ela se aplica</b>.</p>' +
        '<table class="tab"><tr><th>Técnica / Ferramenta</th><th>Como funciona</th><th>Aplicação clássica na prova</th></tr>' +
        '<tr><td><b>Enzimas de restrição + DNA ligase</b></td><td>Endonucleases cortam o DNA em sequências específicas; a ligase une os fragmentos</td><td>Construção de DNA recombinante (inserir um gene em um plasmídeo bacteriano)</td></tr>' +
        '<tr><td><b>Transgênicos (OGM)</b></td><td>Organismo recebe gene funcional de outra espécie</td><td>Bactérias produzindo insulina humana; milho Bt resistente a insetos</td></tr>' +
        '<tr><td><b>PCR</b></td><td>Amplifica milhões de cópias de um trecho específico de DNA <i>in vitro</i> (Taq polimerase + primers)</td><td>Diagnóstico molecular de vírus (RT-PCR), perícia criminal com amostras mínimas</td></tr>' +
        '<tr><td><b>Eletroforese em gel</b></td><td>Separa fragmentos de DNA por tamanho sob campo elétrico (menores correm mais rápido)</td><td>Teste de paternidade e identificação forense (DNA fingerprint)</td></tr>' +
        '<tr><td><b>CRISPR-Cas9</b></td><td>RNA-guia conduz a enzima Cas9 para cortar/editar um ponto exato do genoma</td><td>Edição gênica precisa, melhoramento agrícola e correção de mutações</td></tr>' +
        '<tr><td><b>Terapia gênica</b></td><td>Introdução de cópia funcional de um gene em células de um paciente (via vetores virais modificados)</td><td>Tratamento de doenças genéticas monogênicas (ex.: imunodeficiências)</td></tr></table>' +
        '<div class="alerta"><b>No teste de paternidade por eletroforese:</b> 100% das bandas presentes no perfil da criança precisam estar ou na mãe ou no pai biológico. Descarte primeiro as bandas que já existem na mãe; o pai biológico é o único candidato que possui <b>todas as bandas restantes</b> da criança.</div>',
      guarde: 'Enzima de restrição corta; ligase cola; PCR multiplica; eletroforese separa por tamanho; CRISPR edita no ponto exato; transgênico expressa gene de outra espécie.'
    }
  ],

  dica: {
    itens: [
      ['Atalho da probabilidade condicional (2/3)', 'Quando pais heterozigotos (Aa × Aa) têm um filho clinicamente normal (não é aa), a chance de esse filho ser heterozigoto (Aa) não é 1/2 — é 2/3, porque o caso "aa" já foi descartado!'],
      ['DNA molde → RNAm sem tropeçar', 'Antes de consultar a tabela de códons, verifique se o enunciado deu a fita molde do DNA (precisa transcrever para RNAm, trocando A→U, T→A, C→G, G→C) ou se já deu o RNAm pronto.'],
      ['Eletroforese sem contar bandas erradas', 'Não escolha o candidato que "tem mais bandas iguais no total". Risque primeiro as bandas maternas na criança e confira qual suspeito tem TODAS as bandas paternas obrigatórias.'],
      ['Clonagem ≠ Transgenia ≠ Terapia gênica', 'Clonagem copia o genoma nuclear inteiro de um doador; transgenia transfere um gene entre espécies; terapia gênica corrige ou repõe um gene defeituoso em células de um paciente.']
    ],
    mnemonico: 'Pais iguais, filho diferente: o diferente é recessivo (aa). Na meiose, a I separa homólogos; a II separa irmãs.',
    mnemonicoNota: 'Duas frases curtas que matam na hora a maioria das questões de heredograma e citogenética.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma mulher com sangue tipo A, cujo pai tem sangue tipo O, casa-se com um homem com sangue tipo B, cuja mãe tem sangue tipo O. O casal planeja ter seu primeiro filho.</p><p>Qual é a probabilidade de esse casal ter uma criança do sexo feminino e com sangue tipo O?</p>',
        alternativas: { A: '1/16 (6,25%)', B: '1/8 (12,5%)', C: '1/4 (25%)', D: '1/2 (50%)', E: '3/4 (75%)' },
        correta: 'B'
      },
      passos: [
        'Determine o genótipo da mulher: ela é tipo A, mas seu pai é tipo O (<b>ii</b>), logo ela recebeu obrigatoriamente um alelo <b>i</b> do pai → mulher é <b>Iᴬi</b>.',
        'Determine o genótipo do homem: ele é tipo B, mas sua mãe é tipo O (<b>ii</b>), logo ele recebeu um alelo <b>i</b> da mãe → homem é <b>Iᴮi</b>.',
        'Faça o cruzamento <b>Iᴬi × Iᴮi</b>: os genótipos equiprováveis são <b>IᴬIᴮ</b> (AB), <b>Iᴬi</b> (A), <b>Iᴮi</b> (B) e <b>ii</b> (O). Logo, P(tipo O) = <b>1/4</b>.',
        'Como o sexo da criança é evento independente (P(feminino) = <b>1/2</b>), aplique a regra do E (multiplicação): 1/4 × 1/2 = <b>1/8 (12,5%)</b>.'
      ],
      atalho: 'Sempre que a questão pedir duas coisas independentes ao mesmo tempo ("menina <b>e</b> tipo O"), calcule separado e multiplique: 1/2 × 1/4 = 1/8.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um segmento da fita molde de DNA de um gene apresenta a sequência de bases <b>3\'-TAC-TTC-AAA-CCG-ATT-5\'</b>. Durante a replicação celular, ocorreu uma mutação pontual que substituiu a 9ª base dessa fita molde (adenina por guanina), gerando a sequência <b>3\'-TAC-TTC-AAG-CCG-ATT-5\'</b>. A tabela apresenta parte do código genético (códons de RNAm no sentido 5\'→3\').</p><table class="q-tab"><tr><th>Códon (RNAm)</th><th>Aminoácido / Função</th><th>Códon (RNAm)</th><th>Aminoácido / Função</th></tr><tr><td>AUG</td><td>Metionina (Início)</td><td>GGC</td><td>Glicina</td></tr><tr><td>AAG</td><td>Lisina</td><td>GGU</td><td>Glicina</td></tr><tr><td>UUU</td><td>Fenilalanina</td><td>UAA</td><td>Parada (Stop)</td></tr><tr><td>UUC</td><td>Fenilalanina</td><td>UAG</td><td>Parada (Stop)</td></tr></table><p>Comparando o peptídeo sintetizado antes e depois da mutação, verifica-se que a sequência de aminoácidos</p>',
        alternativas: {
          A: 'sofre interrupção precoce, pois a mutação gera um códon de parada na terceira posição.',
          B: 'tem a fenilalanina substituída por lisina, alterando a estrutura tridimensional da proteína.',
          C: 'perde dois aminoácidos a partir da terceira trinca devido ao deslocamento da matriz de leitura.',
          D: 'permanece inalterada, pois o novo códon formado no RNAm codifica o mesmo aminoácido graças à degeneração do código genético.',
          E: 'passa a incorporar glicina no lugar de lisina, uma vez que a guanina pareia diretamente com adenina no RNAm.'
        },
        correta: 'D'
      },
      passos: [
        'Transcreva a fita molde original (3\'→5\') para o RNAm (5\'→3\'), usando A→U, T→A, C→G, G→C:<br><b>DNA original:</b> TAC - TTC - AAA - CCG - ATT<br><b>RNAm original:</b> AUG - AAG - UUU - GGC - UAA → Met - Lis - <b>Fen</b> - Gli - Parada.',
        'Transcreva a fita molde mutada (9ª base A → G, mudando AAA para AAG):<br><b>DNA mutado:</b> TAC - TTC - AAG - CCG - ATT<br><b>RNAm mutado:</b> AUG - AAG - <b>UUC</b> - GGC - UAA.',
        'Consulte a tabela: tanto <b>UUU</b> quanto <b>UUC</b> codificam <b>Fenilalanina</b>. Logo, a sequência de aminoácidos não muda (<b>mutação silenciosa</b>), consequência direta da <b>degeneração (redundância) do código genético</b>.'
      ],
      atalho: 'A alternativa B é a armadilha de quem lê "AAG" direto na tabela de códons sem transcrever o DNA para RNAm! Sempre transcreva primeiro.'
    }
  ],

  pegadinhas: [
    ['Traduzir a fita de DNA direto na tabela de códons', 'A tabela do código genético traz códons de RNAm (com U). Se o enunciado der a fita molde do DNA, transcreva primeiro (A→U, T→A, C→G, G→C) antes de olhar a tabela.'],
    ['Confundir "código genético degenerado" com defeituoso', 'Degenerado significa redundante: existem 64 códons para apenas 20 aminoácidos, então vários códons diferentes podem especificar o mesmo aminoácido.'],
    ['Esquecer a probabilidade condicional 2/3 em irmãos normais', 'Se pais normais (Aa × Aa) têm um filho normal, o genótipo aa está excluído: restam AA, Aa e Aa, logo a chance de o filho normal ser portador (Aa) é 2/3, não 1/2.'],
    ['Achar que enzima de restrição copia DNA', 'Quem copia/amplifica DNA é a DNA polimerase (usada na PCR). Enzimas de restrição atuam como tesouras moleculares, cortando o DNA em sequências específicas.']
  ],

  checagem: [
    'Como identificar em 5 segundos se uma característica num heredograma é autossômica recessiva?',
    'Por que um homem daltônico nunca transmite o daltonismo para seu filho homem?',
    'Qual evento da meiose garante a recombinação entre cromossomos homólogos e em qual fase ele ocorre?',
    'No teste de paternidade por eletroforese, qual é a regra para eliminar candidatos incompatíveis?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Desde a década de 1980, a maior parte da insulina utilizada no tratamento do diabetes tipo 1 deixou de ser extraída do pâncreas de suínos e passou a ser produzida por bactérias <i>Escherichia coli</i> geneticamente modificadas. Nesse processo, o gene humano responsável pela síntese da insulina é inserido em um plasmídeo bacteriano, e a bactéria passa a sintetizar a proteína humana com exatidão.</p><p>A propriedade biológica fundamental que permite que uma bactéria traduza corretamente um gene humano é o fato de o código genético ser</p>',
      alternativas: {
        A: 'praticamente universal, pois os mesmos códons especificam os mesmos aminoácidos na quase totalidade dos seres vivos.',
        B: 'exclusivo de organismos procariontes, que possuem ribossomos capazes de converter qualquer lipídio em proteína.',
        C: 'específico de cada espécie, exigindo que a bactéria reescreva o DNA humano por meio de mutações direcionadas.',
        D: 'formado apenas por íntrons não codificantes, dispensando a participação de RNA transportador na tradução.',
        E: 'transmitido exclusivamente por meiose, o que permite a troca de cromossomos homólogos entre bactérias e humanos.'
      },
      correta: 'A',
      comentario: 'A tecnologia do DNA recombinante (transgênicos) só funciona porque o código genético é praticamente universal: a maquinaria de tradução de uma bactéria lê os mesmos códons de RNAm e encaixa os mesmos aminoácidos que uma célula humana. (Detalhe extra: usa-se o cDNA humano, já sem íntrons, para que a bactéria o expresse diretamente.)'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Um citogeneticista analisou células em divisão de dois tecidos de um mesmo mamífero com número diploide 2n = 46. No Tecido I (medula óssea), cada célula-mãe originou duas células-filhas 2n = 46 geneticamente idênticas. No Tecido II (epitélio germinativo dos testículos), cada célula-mãe originou quatro células-filhas n = 23 geneticamente distintas entre si.</p><p>Os eventos exclusivos da divisão observada no Tecido II que explicam, respectivamente, o aumento da variabilidade genética e a redução do número cromossômico pela metade são:</p>',
      alternativas: {
        A: 'duplicação do DNA na interfase e separação das cromátides-irmãs na anáfase mitótica.',
        B: 'desaparecimento da carioteca na prófase e alinhamento dos cromossomos no plano equatorial.',
        C: 'citocinese centrípeta ao final da divisão e duplicação dos centríolos na fase S.',
        D: 'ausência de duplicação do DNA antes da divisão e fragmentação aleatória dos cromossomos na metáfase.',
        E: 'permutação (crossing-over) entre cromossomos homólogos na prófase I e separação dos pares de homólogos na anáfase I.'
      },
      correta: 'E',
      comentario: 'O Tecido I realiza mitose (2n → 2×2n) e o Tecido II realiza meiose (2n → 4×n). Na meiose, a troca de segmentos entre cromátides não irmãs de homólogos (crossing-over na prófase I, somada à segregação independente) gera variabilidade genética, e a separação dos cromossomos homólogos na anáfase I reduz a ploidia de 2n para n.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em uma investigação de paternidade, amostras de DNA da mãe, da criança e de cinco possíveis pais (Candidatos I a V) foram fragmentadas por enzimas de restrição e separadas por eletroforese em gel. A tabela resume a presença (<b>■</b>) ou ausência (<b>—</b>) de fragmentos em seis posições distintas de tamanho molecular (em pares de bases — pb).</p><table class="q-tab"><tr><th>Fragmento (pb)</th><th>Mãe</th><th>Criança</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>V</th></tr><tr><td>950</td><td>■</td><td>■</td><td>—</td><td>■</td><td>—</td><td>■</td><td>■</td></tr><tr><td>720</td><td>—</td><td>■</td><td>■</td><td>—</td><td>■</td><td>■</td><td>—</td></tr><tr><td>540</td><td>■</td><td>—</td><td>■</td><td>■</td><td>■</td><td>—</td><td>—</td></tr><tr><td>380</td><td>—</td><td>■</td><td>—</td><td>■</td><td>■</td><td>—</td><td>■</td></tr><tr><td>210</td><td>■</td><td>■</td><td>■</td><td>—</td><td>—</td><td>■</td><td>■</td></tr><tr><td>120</td><td>—</td><td>■</td><td>■</td><td>■</td><td>■</td><td>—</td><td>■</td></tr></table><p>Considerando a herança mendeliana dos marcadores de DNA, o único candidato compatível com a paternidade biológica da criança é o</p>',
      alternativas: { A: 'Candidato I.', B: 'Candidato II.', C: 'Candidato III.', D: 'Candidato IV.', E: 'Candidato V.' },
      correta: 'C',
      comentario: 'A criança apresenta cinco bandas: 950, 720, 380, 210 e 120 pb. Dessas, 950 e 210 pb estão presentes na mãe (herdadas da mãe). As três bandas restantes — 720, 380 e 120 pb — não existem na mãe e precisam obrigatoriamente estar presentes no pai biológico. Conferindo os candidatos: I não tem 380; II não tem 720; III possui 720, 380 e 120 (além de 540, que simplesmente não transmitiu); IV não tem 380 nem 120; V não tem 720. Portanto, o pai biológico é o Candidato III.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>O daltonismo mais comum (incapacidade de distinguir corretamente tons de vermelho e verde) é condicionado por um alelo recessivo localizado no cromossomo X (herança ligada ao sexo). Um homem com visão normal para cores casa-se com uma mulher que também possui visão normal, mas cujo pai é daltônico.</p><p>Qual é a probabilidade de o primeiro filho desse casal ser um menino daltônico?</p>',
      alternativas: { A: '0%', B: '25%', C: '50%', D: '75%', E: '100%' },
      correta: 'B',
      comentario: 'O homem tem visão normal, logo seu genótipo é XᴰY. A mulher tem visão normal, mas herdou obrigatoriamente o cromossomo Xᵈ do seu pai daltônico (XᵈY), sendo portanto heterozigota portadora (XᴰXᵈ). Do cruzamento XᴰY × XᴰXᵈ resultam quatro possibilidades equiprováveis: XᴰXᴰ (menina normal), XᴰXᵈ (menina normal portadora), XᴰY (menino normal) e XᵈY (menino daltônico). Logo, a probabilidade de o primeiro filho ser menino e daltônico é 1/4 = 25%. (Atenção: 50% só seria a resposta se o enunciado já informasse de antemão que a criança é do sexo masculino.)'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>A fibrose cística é uma doença genética de herança autossômica recessiva, caracterizada pelo acúmulo de muco espesso nos pulmões e no pâncreas. Pedro é clinicamente normal, mas tem uma irmã afetada pela fibrose cística, sendo os pais de ambos clinicamente normais. Pedro casa-se com Marina, que também é clinicamente normal e tem pais normais, mas possui um irmão afetado pela mesma doença.</p><p>Com base nos dados familiares, a probabilidade de o primeiro filho de Pedro e Marina apresentar fibrose cística é de</p>',
      alternativas: { A: '1/16', B: '1/36', C: '1/4', D: '1/9', E: '4/9' },
      correta: 'D',
      comentario: 'Como os pais de Pedro são normais e tiveram uma filha afetada (aa), ambos os pais são heterozigotos (Aa × Aa). Esse cruzamento gera 1 AA : 2 Aa : 1 aa. Como Pedro é clinicamente normal, exclui-se aa: restam 3 casos possíveis (AA, Aa, Aa), logo P(Pedro ser Aa) = 2/3. Pelo mesmo raciocínio para a família de Marina, P(Marina ser Aa) = 2/3. Para o filho do casal ser afetado (aa), Pedro deve ser Aa (2/3), Marina deve ser Aa (2/3) e ambos devem transmitir o alelo a (1/4 no cruzamento Aa × Aa). Pela regra do produto: (2/3) × (2/3) × (1/4) = 4/36 = 1/9. Quem esquece de excluir aa usa 1/2 e cai no distrator A (1/16).'
    }
  ]
};
