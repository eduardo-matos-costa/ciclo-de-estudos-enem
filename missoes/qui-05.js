/* Missão · Química 05 · Química orgânica
   Roteiro baseado na apostila de referência, com texto próprio. Questões oficiais do ENEM (públicas). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-05'] = {
  id: 'qui-05',
  materia: 'qui',
  titulo: 'Química orgânica',
  gancho: 'Dado o desenho de uma molécula, que função ela tem e como ela se comporta.',
  minutos: 40,

  abertura: {
    incidencia: 'Caiu em todas as edições de 2019 a 2025. Nas 14 questões analisadas, o nome do composto sempre veio dado',
    porque: 'Quatro moldes se repetem: reconhecer a função numa estrutura desenhada, ligar uma propriedade física (ebulição, solubilidade) à estrutura, identificar uma reação e aplicar isomeria a remédios e materiais. O contexto é quase sempre aplicação: fármaco, agrotóxico, produto natural, polímero, detergente, petróleo. Montar nome IUPAC do zero não caiu nenhuma vez.',
    estudar: [
      'A árvore de decisão de função orgânica',
      'Ligação de hidrogênio e seu efeito em ebulição e solubilidade',
      'Isomeria geométrica e óptica, com o teste rápido de cada uma',
      'Oxidação de álcool, esterificação e saponificação',
      'Polímero de adição contra polímero de condensação'
    ],
    formulas: [
      ['ebulição', 'amida > ácido > álcool > cetona > aldeído ≈ amina > éster > éter ≈ alcano'],
      ['acidez', 'ácido carboxílico > fenol > água > álcool'],
      ['éster', 'ácido em "ato" + álcool em "ila" (etanoato de metila)'],
      ['hibridização', '0 ligação pi = sp³ · 1 pi = sp² · 2 pi = sp']
    ],
    napratica: 'Na questão do óleo de rosas (2020), nenhum composto é nomeado: você resolve só lendo onde está a hidroxila.'
  },

  teoria: [
    {
      titulo: 'Carbono e cadeias',
      html: '<p>O carbono faz 4 ligações, liga-se a outros carbonos e aceita ligações simples, duplas e triplas. Por isso existem cadeias longas e ramificadas.</p>' +
        '<p><b>Classificar o carbono:</b> conte só os carbonos vizinhos. Um vizinho = primário, dois = secundário, três = terciário, quatro = quaternário.</p>' +
        '<table class="tab"><tr><th>Pergunta</th><th>Classificação</th></tr>' +
        '<tr><td>Tem anel?</td><td>fechada ou aberta</td></tr>' +
        '<tr><td>Tem carbono terciário ou quaternário?</td><td>ramificada ou normal</td></tr>' +
        '<tr><td>Tem dupla ou tripla entre carbonos?</td><td>insaturada ou saturada</td></tr>' +
        '<tr><td>Tem heteroátomo ENTRE dois carbonos?</td><td>heterogênea ou homogênea</td></tr></table>' +
        '<p>O eixo que mais gera erro: o oxigênio do álcool fica na ponta, ligado a um carbono só, então o álcool tem cadeia homogênea. O oxigênio do éter fica no meio: heterogênea.</p>' +
        '<p><b>Hibridização sem contar orbital:</b> conte as ligações pi do carbono. Zero = sp³ (tetraédrico), uma = sp² (trigonal plano), duas = sp (linear).</p>',
      guarde: 'A ligação dupla não gira. Essa rigidez é o que permite a isomeria cis-trans.'
    },
    {
      titulo: 'Funções orgânicas: a árvore de decisão',
      html: '<p><b>Primeira pergunta: existe carbonila (C=O)?</b></p>' +
        '<table class="tab"><tr><th>Sem carbonila: olhe o heteroátomo</th><th>Com carbonila: olhe o vizinho do C=O</th></tr>' +
        '<tr><td>OH em carbono saturado → <b>álcool</b></td><td>OH no mesmo carbono → <b>ácido carboxílico</b></td></tr>' +
        '<tr><td>OH direto no anel aromático → <b>fenol</b></td><td>O ligado a outro carbono → <b>éster</b></td></tr>' +
        '<tr><td>OH em carbono de dupla → <b>enol</b></td><td>N → <b>amida</b></td></tr>' +
        '<tr><td>O entre dois carbonos → <b>éter</b></td><td>H (carbonila na ponta) → <b>aldeído</b></td></tr>' +
        '<tr><td>N ligado só a C e H → <b>amina</b></td><td>carbono dos dois lados → <b>cetona</b></td></tr>' +
        '<tr><td>halogênio → <b>haleto</b></td><td></td></tr></table>' +
        '<p><b>Ler um nome IUPAC</b> é encaixar três peças. Prefixo (quantos carbonos): met 1, et 2, prop 3, but 4, pent 5, hex 6. Infixo (ligações): an só simples, en uma dupla, in uma tripla. Sufixo (função): o hidrocarboneto, ol álcool, al aldeído, ona cetona, oico ácido.</p>' +
        '<p>O único nome que o ENEM já pediu para montar é o de <b>éster</b>: ácido etanoico + metanol → etanoato de metila.</p>',
      guarde: 'Achei o C=O? Então olho o vizinho. Não achei? Procuro o heteroátomo.'
    },
    {
      titulo: 'Propriedades físicas, reações e isomeria',
      html: '<p>Para fazer <b>ligação de hidrogênio</b> consigo mesma, a molécula precisa doar (H preso a O ou N) e aceitar (par livre em O ou N).</p>' +
        '<ul><li>Amida, ácido, álcool e amina doam e aceitam: ebulição alta.</li><li>Aldeído, cetona, éster e éter só aceitam: fervem cedo, mas dissolvem em água enquanto a cadeia for curta, porque a água doa para eles.</li><li>Hidrocarbonetos: não fazem nada disso, fervem baixo e não dissolvem em água.</li></ul>' +
        '<p>Para comparar ebulição: força intermolecular primeiro; empatou, cadeia maior ganha; empatou de novo, a menos ramificada ganha.</p>' +
        '<div class="exemplo"><b>Oxidação de álcool.</b> Primário vira aldeído e depois ácido (sobe dois degraus). Secundário vira cetona e para. Terciário não oxida. Na oxidação a cetona, a molécula perde 2 hidrogênios e mantém o oxigênio.</div>' +
        '<p><b>Isomeria geométrica (cis-trans):</b> só existe se cada carbono da dupla tiver dois ligantes diferentes entre si. <b>Isomeria óptica:</b> exige carbono quiral, com quatro ligantes diferentes. Cunha cheia e cunha tracejada no desenho avisam que o assunto é isomeria óptica.</p>' +
        '<p><b>Polímeros:</b> se saiu molécula pequena (água, metanol) na formação, é condensação, como o PET. Se não saiu nada, é adição, como polietileno e PVC.</p>',
      guarde: 'Massa molar só decide a ebulição quando a força intermolecular é do mesmo tipo.'
    }
  ],

  dica: {
    itens: [
      ['Os quatro pares que confundem', 'Álcool, fenol ou enol: onde está o pé do OH. Aldeído ou cetona: carbonila na ponta ou no meio. Éter ou éster: sem carbonila não é éster. Amina ou amida: amida tem C=O colado no N.'],
      ['Ebulição numa frase', 'Amida e ácido no topo, álcool no meio, éter e alcano no chão. Cadeia reta é bastão e gruda no vizinho; ramificada é bolinha e escorrega.'],
      ['Carbono quiral em três passos', 'Descarte carbonos com dupla ou tripla e os que têm dois H. Nos que sobraram, veja se os quatro ligantes são diferentes.'],
      ['A escada da oxidação', 'Primário sobe dois degraus, secundário sobe um, terciário não sobe.']
    ],
    mnemonico: 'Achei o C=O? Então olho o vizinho.',
    mnemonicoNota: 'Uma pergunta resolve qualquer estrutura desenhada.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM 2020',
        enunciado: '<p>Um microempresário do ramo de cosméticos utiliza óleos essenciais e quer produzir um creme com fragrância de rosas. O principal componente do óleo de rosas tem cadeia poli-insaturada e hidroxila em carbono terminal. O catálogo dos óleos essenciais apresenta, para escolha da essência, cinco opções com as seguintes características estruturais:</p><ul><li><b>1</b>: cadeia aberta com duas ligações duplas, terminando em CH₂OH.</li><li><b>2</b>: cadeia aberta com duas ligações duplas, terminando em CHO.</li><li><b>3</b>: anel com OH ligado a um carbono do meio do anel.</li><li><b>4</b>: anel aromático com OH ligado direto ao anel.</li><li><b>5</b>: estrutura com anel aromático e um grupo CHO.</li></ul><p>Qual substância o empresário deverá utilizar?</p>',
        alternativas: { A: '1', B: '2', C: '3', D: '4', E: '5' },
        correta: 'A'
      },
      passos: [
        '<b>Filtro da hidroxila:</b> 2 e 5 terminam em CHO, que é aldeído, não álcool. Saem.',
        '<b>Filtro do carbono terminal:</b> na 3 o OH está no meio do anel; na 4 está direto no anel aromático, o que é fenol. Saem.',
        '<b>Confirmação:</b> a 1 tem OH em carbono da ponta e duas duplas, ou seja, é poli-insaturada. É o geraniol.'
      ],
      atalho: 'Numa passada a questão cobra álcool × aldeído, álcool × fenol, carbono terminal e insaturação. Nenhum nome foi dado.'
    },
    {
      questao: {
        ano: 'ENEM 2025',
        enunciado: '<p>Em uma aula prática, um professor identificou os frascos de várias substâncias apenas por suas fórmulas moleculares. Apresentou então a representação tridimensional do borneol (C₁₀H₁₈O), um álcool secundário, e explicou que, quando oxidado, ele dá origem à cânfora, uma cetona usada como incenso e no preparo de medicamentos. Em seguida pediu que os alunos identificassem o frasco contendo a cânfora.</p><p class="q-fonte">SANTOS, A. P. B. et al. Química Nova, n. 6, 2009 (adaptado).</p><p>O frasco contendo cânfora apresenta a fórmula molecular</p>',
        alternativas: { A: 'C₉H₁₆O', B: 'C₉H₁₇O', C: 'C₁₀H₁₆O', D: 'C₁₀H₁₆O₂', E: 'C₁₀H₁₈O₂' },
        correta: 'C'
      },
      passos: [
        'Oxidar um álcool não mexe no esqueleto: continuam <b>10 carbonos</b>. A e B saem.',
        'Álcool secundário vira cetona trocando C(H)–OH por C=O: saem <b>2 hidrogênios</b> e o oxigênio continua um só.',
        'C₁₀H₁₈O − 2 H = <b>C₁₀H₁₆O</b>. D e E têm dois oxigênios, o que seria ácido ou éster.'
      ],
      atalho: 'Álcool secundário → cetona: tire 2 H e não mexa no resto.'
    }
  ],

  pegadinhas: [
    ['Ver hidroxila e escrever álcool por reflexo', 'Olhe o pé do OH. Em carbono saturado é álcool; direto no anel aromático é fenol; em carbono de dupla é enol. Fenol reage com NaOH, álcool não.'],
    ['Confundir éter com éster', 'Oxigênio ligando dois carbonos sem carbonila é éter. Com carbonila ao lado é éster, que sofre hidrólise e saponificação.'],
    ['Comparar ebulição só pela massa molar', 'Etanol e metoximetano têm a mesma massa (46 g/mol). O etanol ferve a 78 °C e o éter a cerca de −24 °C, porque só o etanol faz ligação de hidrogênio consigo mesmo.'],
    ['Classificar polímero por decoreba de exemplo', 'O PET tem anel aromático e é condensação (poliéster): saiu molécula pequena. Por isso dá para reciclá-lo quimicamente de volta aos monômeros.']
  ],
  checagem: [
    'Tem carbonila? Se sim, quem é o vizinho?',
    'Onde está o pé da hidroxila?',
    'A molécula doa e aceita ligação de hidrogênio, ou só aceita?',
    'O desenho tem cunha? Então o assunto é isomeria óptica.'
  ],

  praticar: [
    {
      ano: 'ENEM 2023',
      enunciado: '<p>O descarte de detergentes comuns nos esgotos domésticos forma uma camada de espuma que impede a entrada de oxigênio na água. Os microrganismos que vivem nessas águas não são capazes de quebrar moléculas ramificadas, o que gera desequilíbrio ambiental nos rios. Um tensoativo típico de detergente não biodegradável possui uma cadeia carbônica longa e altamente ramificada ligada a um anel aromático que carrega o grupo polar sulfonato (—SO₃⁻ Na⁺).</p><p>Qual modificação química na estrutura desse tensoativo o tornaria um detergente biodegradável?</p>',
      alternativas: { A: 'Retirar a parte polar da molécula.', B: 'Eliminar as insaturações do anel aromático.', C: 'Trocar o grupo aniônico por um grupo neutro.', D: 'Alterar o grupo aniônico por um grupo catiônico.', E: 'Modificar a cadeia carbônica para cadeia normal.' },
      correta: 'E',
      comentario: 'O próprio texto dá a causa: os microrganismos não quebram cadeias ramificadas. Basta torná-la normal. Mexer na parte polar (A, C, D) estraga justamente o que faz o detergente funcionar.'
    },
    {
      ano: 'ENEM 2024',
      enunciado: '<p>A nimesulida é um fármaco pouco solúvel em água, utilizado como anti-inflamatório, analgésico e antitérmico. Ela pode ser convertida em uma espécie eletricamente carregada, de maior solubilidade em água, pelo tratamento com uma base de Brönsted-Lowry, isto é, uma espécie capaz de capturar um próton (H⁺). Em sua estrutura molecular estão presentes cinco grupamentos principais: sulfonamida (—NH— ligado a um grupo —SO₂—), metila (—CH₃), éter (—O— ligando dois anéis aromáticos), fenila (anel aromático) e nitro (—NO₂).</p><p class="q-fonte">GONÇALVES, A. A. et al. Química Nova, n. 3, 2013 (adaptado).</p><p>Na estrutura desse fármaco, o grupamento capaz de reagir com a base de Brönsted-Lowry é o grupo</p>',
      alternativas: { A: 'sulfonamida.', B: 'metila.', C: 'fenila.', D: 'nitro.', E: 'éter.' },
      correta: 'A',
      comentario: 'A base captura H⁺, então o grupo precisa ter um hidrogênio ácido para ceder. Só o N–H da sulfonamida serve, tornado ácido pelos dois oxigênios vizinhos do grupo SO₂. Nitro e éter nem têm hidrogênio; os H de metila e fenila não são ácidos.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Quatro compostos orgânicos de massas molares muito próximas — pentano (C₅H₁₂, 72 g/mol), butanona (C₄H₈O, 72 g/mol), butan-1-ol (C₄H₁₀O, 74 g/mol) e ácido propanoico (C₃H₆O₂, 74 g/mol) — apresentam pontos de ebulição drasticamente distintos à pressão de 1 atm, conforme mostra o gráfico.</p><p>A diferença superior a 100 °C entre o ponto de ebulição do pentano e o do ácido propanoico, apesar das massas molares quase idênticas, é explicada principalmente</p>',
      grafico: {
        tipo: 'bar',
        titulo: 'Ponto de ebulição a 1 atm (°C) de compostos com M entre 72 e 74 g/mol',
        xLabel: 'Substância',
        yLabel: 'Ponto de ebulição (°C)',
        x: ['Pentano', 'Butanona', 'Butan-1-ol', 'Ác. propanoico'],
        y: [36, 80, 118, 141]
      },
      alternativas: {
        A: 'pelo maior número de átomos de carbono presentes na cadeia do ácido propanoico.',
        B: 'pela formação de ligações de hidrogênio intensas entre moléculas do ácido propanoico, enquanto o pentano interage apenas por forças de dipolo induzido.',
        C: 'pelo rompimento das ligações covalentes entre carbono e oxigênio durante a ebulição do ácido propanoico.',
        D: 'pelo caráter predominantemente iônico do ácido propanoico puro no estado líquido.',
        E: 'pela incapacidade da butanona e do butan-1-ol de estabelecerem interações intermoleculares polares.'
      },
      correta: 'B',
      comentario: 'Com massas molares praticamente iguais, quem decide o ponto de ebulição é a força intermolecular. O ácido propanoico possui grupo —COOH que forma ligações de hidrogênio muito intensas (inclusive dímeros), elevando seu ponto de ebulição a 141 °C; o pentano é apolar e interage só por dipolo induzido (36 °C). Na ebulição rompem-se interações intermoleculares, nunca ligações covalentes (C), e o pentano tem mais carbonos que o ácido propanoico (A).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Na indústria de alimentos, muitos aromatizantes artificiais são ésteres obtidos por reação de esterificação entre um ácido carboxílico e um álcool, sob catálise ácida. O flavorizante responsável pelo aroma característico de abacaxi é sintetizado a partir da reação entre o ácido butanoico (CH₃—CH₂—CH₂—COOH) e o etanol (CH₃—CH₂—OH), com eliminação de água.</p><p>A fórmula estrutural condensada e o nome IUPAC do éster formado nessa síntese são, respectivamente,</p>',
      alternativas: {
        A: 'CH₃—CH₂—COO—CH₂—CH₂—CH₃ e propanoato de propila.',
        B: 'CH₃—COO—CH₂—CH₂—CH₂—CH₃ e etanoato de butila.',
        C: 'CH₃—CH₂—CH₂—COO—CH₂—CH₃ e butanoato de etila.',
        D: 'CH₃—CH₂—CH₂—O—CH₂—CH₃ e etoxipropano.',
        E: 'CH₃—CH₂—CH₂—CO—CH₂—CH₃ e hexan-3-ona.'
      },
      correta: 'C',
      comentario: 'Na esterificação, o ácido carboxílico entra com a parte acila (que leva o sufixo "-oato"): ácido butanoico (4 carbonos) origina "butanoato" (CH₃—CH₂—CH₂—COO—). O álcool entra com o radical alquila ("de ...ila"): etanol (2 carbonos) origina "de etila" (—CH₂—CH₃). Resultado: CH₃—CH₂—CH₂—COO—CH₂—CH₃, butanoato de etila. A alternativa B inverte ácido e álcool; D e E trocam éster por éter e cetona.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>A atividade biológica de diversos fármacos e substâncias naturais depende da disposição tridimensional de seus átomos. A tabela reúne cinco compostos orgânicos representados por suas fórmulas estruturais condensadas.</p><table class="q-tab"><tr><th>Composto</th><th>Fórmula estrutural condensada</th></tr><tr><td>I</td><td>CH₂=CH—CH₂—CH₃</td></tr><tr><td>II</td><td>CH₃—CH=CH—CH₃</td></tr><tr><td>III</td><td>CH₃—CH(OH)—COOH</td></tr><tr><td>IV</td><td>CH₃—CH(Cl)—CH=CH—CH₃</td></tr><tr><td>V</td><td>(CH₃)₂C=CH—CH(OH)—CH₃</td></tr></table><p>Qual composto da tabela apresenta, simultaneamente, isomeria geométrica (cis-trans) e isomeria óptica?</p>',
      alternativas: { A: 'I', B: 'II', C: 'III', D: 'IV', E: 'V' },
      correta: 'D',
      comentario: 'Para ter isomeria geométrica (cis-trans), cada carbono da dupla C=C precisa ter dois ligantes diferentes entre si; para ter isomeria óptica, a molécula precisa de carbono quiral (sp³ ligado a quatro grupos diferentes). Em IV (CH₃—CH(Cl)—CH=CH—CH₃), cada carbono da dupla liga-se a H e a um grupo carbônico distinto (tem cis-trans) e o carbono do grupo —CH(Cl)— liga-se a —H, —Cl, —CH₃ e —CH=CH—CH₃ (é quiral). Em V há carbono quiral, mas um dos carbonos da dupla possui duas metilas iguais, eliminando a isomeria geométrica; II tem só geométrica; III tem só óptica; I não tem nenhuma.'
    }
  ]
};
