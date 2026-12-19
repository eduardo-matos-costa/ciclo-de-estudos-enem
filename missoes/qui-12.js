/* Missão · Química 12 · Cinética e equilíbrio químico (Le Chatelier, pH)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['qui-12'] = {
  id: 'qui-12',
  materia: 'qui',
  titulo: 'Cinética e equilíbrio químico (Le Chatelier, pH)',
  gancho: 'Cinética diz quão rápido a reação chega lá; equilíbrio diz onde ela estaciona. Misturar os dois é a pegadinha favorita do ENEM.',
  minutos: 40,

  abertura: {
    incidencia: '9,9% de Química (Nota 5/10 · Alavancador 780+) — um dos blocos mais rentáveis para passar de 750 em Ciências da Natureza',
    porque: 'Cinética e equilíbrio conectam a química à vida real: velocidade de cozimento e de corrosão, enzimas e catalisadores automotivos, síntese industrial de amônia (Haber-Bosch), acidificação dos oceanos e controle do pH sanguíneo pelo tampão bicarbonato. Quem domina Le Chatelier e sabe o que o catalisador faz (e não faz) ganha pontos preciosos na TRI.',
    estudar: [
      'Velocidade média, proporção estequiométrica das velocidades e teoria das colisões',
      'Fatores que aceleram reações: temperatura, superfície de contato, concentração e catalisador',
      'Equilíbrio químico dinâmico: gráficos [ ] × tempo e constantes Kc e Kp',
      'Princípio de Le Chatelier: concentração, pressão/volume e temperatura',
      'Equilíbrios ácido-base, tampão sanguíneo (CO₂/HCO₃⁻) e acidificação dos oceanos'
    ],
    formulas: [
      ['v_m = |Δ[X]| / Δt', 'e v_A / a = v_B / b = v_C / c (proporção estequiométrica)'],
      ['Kc = [C]ᶜ · [D]ᵈ / ([A]ᵃ · [B]ᵇ)', 'só entra gás (g) e aquoso (aq); sólido e líquido puro ficam fora'],
      ['Só temperatura muda Kc', 'concentração, pressão e catalisador NÃO alteram o valor de Kc'],
      ['Catalisador ↓ Ea', 'acelera direta e inversa por igual; não muda ΔH nem rendimento'],
      ['Tampão / Oceano', 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (mais CO₂ → mais H⁺ → pH cai)']
    ],
    napratica: 'No gráfico [ ] × tempo, o equilíbrio começa onde todas as curvas ficam horizontais — nunca no ponto em que elas se cruzam.'
  },

  teoria: [
    {
      titulo: 'Cinética química: colisões, fatores de velocidade e catalisador',
      html: '<p>Para reagir, as partículas precisam colidir com <b>orientação favorável</b> e energia igual ou superior à <b>energia de ativação (Ea)</b> — isso é uma <b>colisão efetiva</b>. Tudo o que aumenta a frequência ou a fração de colisões efetivas acelera a reação:</p>' +
        '<table class="tab"><tr><th>Fator</th><th>O que faz nas colisões</th><th>Exemplo do ENEM</th></tr>' +
        '<tr><td><b>Superfície de contato</b></td><td>Expõe mais partículas na interface sólido-líquido ou sólido-gás</td><td>Comprimido triturado efervesce mais rápido; serragem queima mais rápido que tora</td></tr>' +
        '<tr><td><b>Temperatura</b></td><td>Aumenta energia cinética média e a fração de moléculas com E ≥ Ea</td><td>Geladeira retarda decomposição; panela de pressão cozinha mais rápido</td></tr>' +
        '<tr><td><b>Concentração / Pressão</b></td><td>Aumenta o número de partículas por volume → mais choques/segundo</td><td>Solução mais concentrada de ácido corrói metal mais depressa</td></tr>' +
        '<tr><td><b>Catalisador</b></td><td>Cria rota alternativa com <b>menor Ea</b> e é regenerado no final</td><td>Enzimas no corpo, conversor catalítico de carros, ferro no Haber-Bosch</td></tr></table>' +
        '<p>Para uma reação genérica <b>aA + bB → cC</b>, as velocidades seguem a estequiometria: <b>v_A / a = v_B / b = v_C / c</b>. Se o coeficiente de C é o dobro do de A, C se forma com o dobro da velocidade com que A é consumido.</p>' +
        '<div class="alerta"><b>Regra de ferro do catalisador:</b> ele diminui Ea tanto da reação direta quanto da inversa na mesma medida. Por isso, <b>não altera ΔH</b>, <b>não desloca o equilíbrio</b> e <b>não aumenta a quantidade final de produto</b> — apenas faz o equilíbrio chegar mais rápido.</div>',
      guarde: 'Temperatura, concentração e superfície de contato mudam o número/energia das colisões; só o catalisador muda a barreira (Ea), sem alterar ΔH nem o rendimento final.'
    },
    {
      titulo: 'Equilíbrio químico dinâmico, gráficos e constantes Kc e Kp',
      html: '<p>Em sistema fechado, reações reversíveis atingem o <b>equilíbrio químico dinâmico</b> quando a velocidade da reação direta iguala a da reação inversa (<b>v_direta = v_inversa ≠ 0</b>). A reação não para: reagentes viram produtos na mesma taxa em que produtos viram reagentes.</p>' +
        '<ul><li>As concentrações ficam <b>constantes</b> (patamares horizontais no gráfico [ ] × tempo), mas <b>não precisam ser iguais</b> entre si.</li>' +
        '<li>Para <b>aA(g) + bB(g) ⇌ cC(g) + dD(g)</b>, define-se <b>Kc = ([C]ᶜ · [D]ᵈ) / ([A]ᵃ · [B]ᵇ)</b> (e <b>Kp</b> usando pressões parciais de gases).</li>' +
        '<li><b>Sólidos (s) e líquidos puros (l) não entram</b> na expressão de Kc nem de Kp, pois têm densidade/atividade constante.</li></ul>' +
        '<table class="tab"><tr><th>Valor de Kc</th><th>Interpretação no equilíbrio</th></tr>' +
        '<tr><td><b>Kc &gt;&gt; 1</b></td><td>Numerador domina → equilíbrio deslocado para os <b>produtos</b> (alto rendimento)</td></tr>' +
        '<tr><td><b>Kc &lt;&lt; 1</b></td><td>Denominador domina → predominam os <b>reagentes</b> (baixo rendimento)</td></tr></table>' +
        '<div class="exemplo"><b>Só a temperatura muda Kc!</b> Se você adiciona reagente ou muda a pressão a temperatura constante, o sistema se reajusta até que a razão produtos/reagentes volte exatamente ao mesmo valor de Kc.</div>',
      guarde: 'Equilíbrio = v_d = v_i e concentrações constantes (curvas horizontais). Sólidos e líquidos puros ficam fora de Kc, e apenas a temperatura altera o valor de Kc.'
    },
    {
      titulo: 'Princípio de Le Chatelier, tampão sanguíneo e oceanos',
      html: '<p><b>Le Chatelier:</b> quando um sistema em equilíbrio sofre uma perturbação externa, ele se desloca espontaneamente no sentido que <b>minimiza</b> essa perturbação:</p>' +
        '<table class="tab"><tr><th>Perturbação</th><th>Para onde o equilíbrio desloca</th><th>Muda Kc?</th></tr>' +
        '<tr><td><b>Adicionar espécie</b> (gás ou aquoso)</td><td>Para o <b>lado oposto</b> (consome o excesso)</td><td>Não</td></tr>' +
        '<tr><td><b>Retirar espécie</b> (gás ou aquoso)</td><td>Para o <b>mesmo lado</b> (repõe a falta)</td><td>Não</td></tr>' +
        '<tr><td><b>Aumentar pressão</b> (reduzir volume)</td><td>Para o lado de <b>menor nº de mols de gás</b></td><td>Não</td></tr>' +
        '<tr><td><b>Aumentar temperatura</b></td><td>Para o sentido <b>endotérmico</b> (absorve calor)</td><td><b>Sim</b></td></tr>' +
        '<tr><td><b>Diminuir temperatura</b></td><td>Para o sentido <b>exotérmico</b> (libera calor)</td><td><b>Sim</b></td></tr>' +
        '<tr><td><b>Adicionar catalisador ou sólido</b></td><td><b>Não desloca</b> o equilíbrio</td><td>Não</td></tr></table>' +
        '<p>Dois sistemas reais que o ENEM cobra ano após ano usam o mesmo equilíbrio do gás carbônico:</p>' +
        '<p class="q-eq">CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)</p>' +
        '<ul><li><b>Acidificação dos oceanos:</b> mais CO₂ na atmosfera empurra o equilíbrio para a direita → aumenta [H⁺] → <b>pH do mar cai</b> → H⁺ dissolve o CaCO₃ de corais e conchas (CaCO₃ + H⁺ ⇌ Ca²⁺ + HCO₃⁻).</li>' +
        '<li><b>Tampão sanguíneo (pH ≈ 7,4):</b> reter CO₂ (hipoventilação) desloca para a direita → mais H⁺ (acidose); eliminar excesso de CO₂ (hiperventilação) desloca para a esquerda → menos H⁺ → pH sobe (alcalose).</li></ul>',
      guarde: 'Adição empurra para o lado oposto; pressão alta escolhe menos mols de gás; calor favorece o lado endotérmico; catalisador e sólido nunca deslocam o equilíbrio.'
    }
  ],

  dica: {
    itens: [
      ['Calor como reagente ou produto', 'Em reação exotérmica (ΔH < 0), escreva "+ calor" nos produtos. Em endotérmica (ΔH > 0), escreva "+ calor" nos reagentes. Aí aquecer funciona igual a adicionar um reagente ou produto!'],
      ['Catalisador nunca desloca', 'Viu "catalisador desloca o equilíbrio" ou "aumenta a massa máxima de produto" na alternativa? Elimine imediatamente.'],
      ['Pressão só conta gases', 'Antes de aplicar aumento de pressão, some apenas os coeficientes estequiométricos das espécies com estado (g). Sólidos e líquidos não entram na conta de volume gasoso.'],
      ['CO₂ é ácido em água', 'Em sangue, oceano, refrigerante ou chuva, lembre do combo: mais CO₂ dissolvido = mais H⁺ = menor pH. Menos CO₂ = menos H⁺ = maior pH.']
    ],
    mnemonico: 'Quem aumenta Pressão aperta para Menos Gás; quem aumenta Calor corre pro Endo.',
    mnemonicoNota: 'Resumo em 1 linha das duas perturbações que mais derrubam candidatos em Le Chatelier.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Na síntese industrial da amônia (NH₃), hidrogênio e nitrogênio reagem segundo a equação balanceada:</p><p class="q-eq">N₂(g) + 3 H₂(g) → 2 NH₃(g)</p><p>Em um monitoramento cinético de 5 minutos, verificou-se que a concentração de H₂ caiu de 0,90 mol/L para 0,30 mol/L.</p><p>A velocidade média de formação de NH₃ nesse intervalo, em mol·L⁻¹·min⁻¹, foi igual a</p>',
        alternativas: { A: '0,04', B: '0,06', C: '0,08', D: '0,12', E: '0,18' },
        correta: 'C'
      },
      passos: [
        'Calcule a velocidade média de consumo do H₂: v(H₂) = |0,30 − 0,90| ÷ 5 = 0,60 ÷ 5 = <b>0,12 mol·L⁻¹·min⁻¹</b>.',
        'Use a proporção estequiométrica entre H₂ (coeficiente 3) e NH₃ (coeficiente 2): v(NH₃) / 2 = v(H₂) / 3.',
        'Logo, v(NH₃) = (2/3) × 0,12 = <b>0,08 mol·L⁻¹·min⁻¹</b>.'
      ],
      atalho: 'A alternativa D (0,12) é a velocidade do H₂, colocada justamente para quem esquece de converter pela estequiometria 3 : 2.'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>O processo Haber-Bosch, responsável pela produção mundial de fertilizantes nitrogenados, baseia-se no seguinte equilíbrio gasoso:</p><p class="q-eq">N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) &nbsp;&nbsp;&nbsp; ΔH = −92 kJ/mol</p><p>Considerando apenas o deslocamento de equilíbrio segundo o Princípio de Le Chatelier, qual combinação de alterações favorece a obtenção de maior rendimento de amônia (NH₃)?</p>',
        alternativas: {
          A: 'Diminuir a pressão e aumentar a temperatura.',
          B: 'Diminuir a pressão e diminuir a temperatura.',
          C: 'Aumentar a pressão e aumentar a temperatura.',
          D: 'Aumentar a pressão e diminuir a temperatura.',
          E: 'Adicionar catalisador de ferro e diminuir a pressão.'
        },
        correta: 'D'
      },
      passos: [
        'Conte os mols de gás de cada lado: reagentes = 1 + 3 = <b>4 mol</b>; produtos = <b>2 mol</b>. Aumentar a pressão desloca para o lado de menor volume gasoso → <b>direita</b> (mais NH₃).',
        'Veja o sinal do ΔH: ΔH = −92 kJ/mol indica reação direta <b>exotérmica</b> (libera calor). Diminuir a temperatura favorece o sentido exotérmico → <b>direita</b> (mais NH₃).',
        'Portanto, maior rendimento termodinâmico exige <b>aumentar a pressão e diminuir a temperatura</b>.'
      ],
      atalho: 'Na indústria real usa-se temperatura moderada (cerca de 450 °C) + catalisador de ferro para não perder velocidade, mas o enunciado pediu o deslocamento de equilíbrio segundo Le Chatelier.'
    }
  ],

  pegadinhas: [
    ['Marcar o cruzamento das curvas como início do equilíbrio', 'Quando [reagente] e [produto] se cruzam, as concentrações ainda estão mudando! O equilíbrio só começa quando as curvas ficam perfeitamente horizontais.'],
    ['Achar que catalisador aumenta o rendimento da reação', 'Catalisador não entra em Kc nem desloca Le Chatelier. Ele apenas reduz o tempo para atingir o mesmo rendimento final.'],
    ['Incluir sólidos ou líquidos puros na constante Kc', 'Em equilíbrios heterogêneos como CaCO₃(s) ⇌ CaO(s) + CO₂(g), Kc = [CO₂]. Adicionar mais CaCO₃ sólido não desloca o equilíbrio.'],
    ['Inverter o efeito da temperatura em reações exotérmicas', 'Aquecer sempre favorece o lado endotérmico. Se a reação direta é exotérmica (ΔH < 0), aquecer desloca para a esquerda (reagentes) e diminui Kc.']
  ],

  checagem: [
    'A questão pergunta sobre velocidade (cinética) ou sobre rendimento/posição final (equilíbrio)?',
    'Na expressão de Kc, excluí todos os sólidos (s) e líquidos puros (l) e elevei cada espécie ao seu coeficiente?',
    'Na perturbação por pressão, contei apenas os mols de substâncias gasosas (g)?',
    'Se houve menção a catalisador, lembrei que ele só reduz Ea e o tempo — sem mudar ΔH nem Kc?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma aula experimental, quatro comprimidos efervescentes idênticos (contendo bicarbonato de sódio e ácido cítrico) foram colocados separadamente em copos com o mesmo volume de água, variando-se o estado físico do comprimido e a temperatura da água, conforme a tabela:</p><table class="q-tab"><tr><th>Ensaio</th><th>Estado do comprimido</th><th>Temperatura da água</th></tr><tr><td>I</td><td>Inteiro</td><td>10 °C</td></tr><tr><td>II</td><td>Triturado em pó</td><td>10 °C</td></tr><tr><td>III</td><td>Inteiro</td><td>45 °C</td></tr><tr><td>IV</td><td>Triturado em pó</td><td>45 °C</td></tr></table><p>O ensaio em que toda a efervescência se completa no menor intervalo de tempo e a explicação cinética correta são, respectivamente:</p>',
      alternativas: {
        A: 'I, pois a baixa temperatura impede o escape prematuro do gás carbônico.',
        B: 'IV, pois a maior superfície de contato e a maior temperatura aumentam a frequência e a efetividade das colisões.',
        C: 'II, pois triturar o comprimido reduz a energia de ativação da reação química.',
        D: 'III, pois o comprimido inteiro concentra os reagentes em um único ponto da solução.',
        E: 'IV, pois o aquecimento reduz a energia de ativação e aumenta a massa de CO₂ produzida.'
      },
      correta: 'B',
      comentario: 'Triturar o sólido aumenta a superfície de contato (mais partículas expostas à água por segundo) e elevar a temperatura de 10 °C para 45 °C aumenta a energia cinética média, ampliando a fração de colisões com energia igual ou superior à energia de ativação. Cuidado com C e E: nem temperatura nem trituração reduzem a energia de ativação — quem reduz Ea é o catalisador.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Na produção industrial de ácido sulfúrico pelo processo de contato, uma etapa crítica é a oxidação reversível do dióxido de enxofre:</p><p class="q-eq">2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) &nbsp;&nbsp;&nbsp; ΔH = −198 kJ</p><p>Para tornar o processo economicamente viável, emprega-se pentóxido de vanádio (V₂O₅) como catalisador no reator.</p><p>A função do catalisador V₂O₅ nesse sistema em equilíbrio é</p>',
      alternativas: {
        A: 'deslocar o equilíbrio para a direita, aumentando a concentração máxima de SO₃ obtida.',
        B: 'aumentar o valor da constante de equilíbrio Kc à mesma temperatura.',
        C: 'tornar a variação de entalpia (ΔH) da reação ainda mais negativa.',
        D: 'acelerar exclusivamente a reação direta, bloqueando a decomposição do SO₃.',
        E: 'reduzir a energia de ativação das reações direta e inversa, diminuindo o tempo para atingir o equilíbrio sem alterar o rendimento final.'
      },
      correta: 'E',
      comentario: 'Todo catalisador fornece um mecanismo alternativo de menor energia de ativação, acelerando igualmente as reações direta e inversa. Com isso, o equilíbrio é alcançado mais rapidamente, mas sem alterar ΔH, Kc ou o rendimento máximo de SO₃. Todas as outras alternativas reproduzem mitos clássicos cobrados como distratores no ENEM.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Em um recipiente fechado de 1,0 L mantido a temperatura constante, o gás incolor tetróxido de dinitrogênio (N₂O₄) dissocia-se parcialmente no gás castanho dióxido de nitrogênio (NO₂):</p><p class="q-eq">N₂O₄(g) ⇌ 2 NO₂(g)</p><p>O gráfico registra a variação das concentrações molares das duas espécies ao longo do tempo.</p><p>De acordo com o gráfico, o instante em que o sistema atinge o equilíbrio químico e o valor da constante de equilíbrio Kc nessa temperatura são, respectivamente:</p>',
      grafico: {
        tipo: 'line',
        titulo: 'Concentração molar × tempo para N₂O₄(g) ⇌ 2 NO₂(g)',
        xLabel: 'Tempo (min)',
        yLabel: 'Concentração (mol/L)',
        suave: true,
        zero: true,
        x: ['0', '2', '4', '6', '8', '10'],
        series: [
          { label: '[N₂O₄]', data: [0.80, 0.55, 0.45, 0.40, 0.40, 0.40], cor: '#3D5A98' },
          { label: '[NO₂]', data: [0.00, 0.50, 0.70, 0.80, 0.80, 0.80], cor: '#E4572E' }
        ]
      },
      alternativas: {
        A: '6 min e 1,6.',
        B: '6 min e 2,0.',
        C: '2 min e 1,6.',
        D: '6 min e 0,625.',
        E: '2 min e 0,50.'
      },
      correta: 'A',
      comentario: 'As concentrações tornam-se constantes a partir de t = 6 min ([N₂O₄] = 0,40 mol/L e [NO₂] = 0,80 mol/L). Calculando a constante: Kc = [NO₂]² / [N₂O₄] = (0,80)² / 0,40 = 0,64 / 0,40 = 1,6. Atenção às pegadinhas: B esquece o expoente 2 do NO₂ (0,80/0,40 = 2,0); C confunde o equilíbrio com a região próxima ao cruzamento das curvas (t = 2 min); D inverte reagente sobre produto.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Os oceanos absorvem cerca de um quarto do CO₂ emitido pelas atividades humanas. Essa absorção altera um sistema de equilíbrios químicos interligados na água do mar, afetando organismos calcificadores como corais, moluscos e crustáceos:</p><p class="q-eq">(I) CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)</p><p class="q-eq">(II) CaCO₃(s) + H⁺(aq) ⇌ Ca²⁺(aq) + HCO₃⁻(aq)</p><p>De acordo com o Princípio de Le Chatelier, o aumento da concentração de CO₂ dissolvido nos oceanos provoca</p>',
      alternativas: {
        A: 'aumento do pH da água do mar e maior deposição de CaCO₃ nos recifes de coral.',
        B: 'diminuição da concentração de H⁺ e deslocamento do equilíbrio (II) para a esquerda.',
        C: 'redução do pH da água do mar e deslocamento do equilíbrio (II) para a direita, favorecendo a dissolução do CaCO₃.',
        D: 'aumento do valor da constante Kc de (I), mantendo o pH marinho inalterado.',
        E: 'consumo de HCO₃⁻ na reação (I) e formação acelerada de conchas calcárias.'
      },
      correta: 'C',
      comentario: 'O aumento de CO₂ desloca o equilíbrio (I) para a direita, elevando a concentração de íons H⁺ e, portanto, reduzindo o pH da água do mar (acidificação oceânica). O excesso de H⁺ empurra o equilíbrio (II) para a direita, consumindo o CaCO₃ sólido e fragilizando esqueletos de corais e conchas. A alternativa D erra porque adicionar reagente não altera Kc.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>O pH do sangue arterial humano é mantido próximo de 7,4 graças ao sistema tampão bicarbonato, regulado continuamente pela respiração pulmonar:</p><p class="q-eq">CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)</p><p>Durante uma crise aguda de ansiedade, um paciente passou a hiperventilar (respirar de forma muito rápida e profunda), eliminando excesso de CO₂ pelos pulmões e elevando temporariamente o pH sanguíneo de 7,4 para 7,7. (Dado: 10⁰,³ ≈ 2,0.)</p><p>Nesse episódio de hiperventilação, o equilíbrio deslocou-se para a</p>',
      alternativas: {
        A: 'direita, dobrando a concentração de H⁺ (acidose respiratória).',
        B: 'esquerda, dobrando a concentração de H⁺ (alcalose respiratória).',
        C: 'direita, reduzindo à metade a concentração de H⁺ (alcalose respiratória).',
        D: 'esquerda, reduzindo à metade a concentração de H⁺ (alcalose respiratória).',
        E: 'esquerda, mantendo inalterada a concentração de H⁺ devido à ação do tampão.'
      },
      correta: 'D',
      comentario: 'Ao eliminar CO₂ em excesso pela hiperventilação, diminui-se [CO₂] no sangue, o que desloca o equilíbrio para a esquerda para repor o gás perdido. Esse deslocamento consome H⁺, elevando o pH (alcalose respiratória). Como pH = −log[H⁺], passar de 7,4 para 7,7 (ΔpH = +0,3) significa [H⁺]_final / [H⁺]_inicial = 10⁻⁷,⁷ / 10⁻⁷,⁴ = 10⁻⁰,³ = 1 / 10⁰,³ ≈ 1/2: a concentração de H⁺ caiu aproximadamente pela metade.'
    }
  ]
};
