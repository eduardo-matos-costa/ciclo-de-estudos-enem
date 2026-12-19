/* Missão · Matemática 08 · Probabilidade (geral e condicional)
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['mat-08'] = {
  id: 'mat-08',
  materia: 'mat',
  titulo: 'Probabilidade (geral e condicional)',
  gancho: 'Antes de calcular, defina o denominador certo: metade das questões do ENEM se resolve encolhendo o espaço amostral.',
  minutos: 35,

  abertura: {
    incidencia: '≈ 5,2% das questões de Matemática (Nota 10/10 · Núcleo)',
    porque: 'Probabilidade aparece todo ano no ENEM — geralmente em 2 ou 3 questões por prova — dentro de contextos de sorteios, exames médicos, pesquisas de opinião, controle de qualidade e jogos. A banca raramente cobra teoremas avançados: o que derruba o candidato é errar o <b>denominador</b> na probabilidade condicional, esquecer de usar o <b>complementar</b> quando lê "pelo menos um", ou somar eventos que deveriam ser multiplicados.',
    estudar: [
      'Definição clássica: casos favoráveis sobre casos possíveis (espaço amostral equiprovável)',
      'Evento complementar: usar 1 − P(A) para destravar "pelo menos um"',
      'União de eventos P(A ∪ B) e o desconto da interseção P(A ∩ B)',
      'Regra do "E" (multiplicação) com eventos independentes e sem reposição',
      'Probabilidade condicional em tabela de contingência e binomial simples'
    ],
    formulas: [
      ['P(A) = n(A) ÷ n(Ω)', 'favoráveis ÷ possíveis (sempre entre 0 e 1)'],
      ['P(Ā) = 1 − P(A)', 'complementar: atalho para "pelo menos um"'],
      ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'regra do "OU": desconte quem foi contado duas vezes'],
      ['P(A | B) = n(A ∩ B) ÷ n(B)', 'condicional: o denominador vira apenas o grupo B'],
      ['P(X = k) = C(n,k) · pᵏ · (1−p)ⁿ⁻ᵏ', 'binomial: k sucessos em n tentativas independentes']
    ],
    napratica: 'Quando o enunciado trouxer uma tabela cruzada e disser "sabendo que..." ou "dentre os que...", risque mentalmente todas as outras linhas ou colunas. A questão vira uma divisão de dois números que já estão na tabela.'
  },

  teoria: [
    {
      titulo: 'Espaço amostral, complementar e regra do "OU"',
      html: '<p>Em um experimento cujos resultados têm a mesma chance (equiprovável), a probabilidade de um evento A é a razão entre o número de casos favoráveis e o total de casos possíveis do espaço amostral Ω: <b>P(A) = n(A) / n(Ω)</b>. O resultado está sempre entre 0 (impossível) e 1 (certo), ou entre 0% e 100%.</p>' +
        '<p><b>Evento complementar (Ā):</b> é tudo o que impede A de acontecer. Como P(A) + P(Ā) = 1, vale <b>P(A) = 1 − P(Ā)</b>. Esse é o recurso mais valioso quando o enunciado pede <b>"pelo menos um"</b>: em vez de somar 1, 2, 3 ou mais casos, basta calcular a chance de <b>nenhum</b> ocorrer e subtrair de 1.</p>' +
        '<p><b>União de eventos (regra do "OU"):</b> para calcular a chance de ocorrer A <i>ou</i> B, some as duas probabilidades e subtraia a interseção (para não contar duas vezes quem pertence aos dois grupos):</p>' +
        '<p class="q-eq">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</p>' +
        '<div class="exemplo"><b>Exemplo.</b> Numa sala de 40 alunos, 25 gostam de futebol, 18 gostam de vôlei e 8 gostam dos dois. A chance de um aluno sorteado gostar de pelo menos um dos esportes é (25 + 18 − 8) ÷ 40 = 35/40 = 87,5%. Se os eventos forem <b>mutuamente exclusivos</b> (não podem ocorrer juntos, como tirar 2 ou 5 num dado), P(A ∩ B) = 0 e basta somar.</div>',
      guarde: 'Leu "pelo menos um"? Calcule 1 − P(nenhum). Leu "A ou B"? Some e desconte a interseção.'
    },
    {
      titulo: 'Regra do "E": independentes e sem reposição',
      html: '<p>Quando dois ou mais eventos precisam acontecer em sequência ou simultaneamente ("A <b>e</b> B"), multiplicamos as probabilidades:</p>' +
        '<table class="tab"><tr><th>Situação</th><th>Fórmula</th><th>Exemplo típico</th></tr>' +
        '<tr><td>Eventos independentes (com reposição)</td><td>P(A ∩ B) = P(A) × P(B)</td><td>Lançar dois dados, testar dois sensores separados, sortear devolvendo o papel</td></tr>' +
        '<tr><td>Eventos dependentes (sem reposição)</td><td>P(A ∩ B) = P(A) × P(B | A)</td><td>Retirar duas peças de uma caixa sem devolver a primeira</td></tr></table>' +
        '<div class="alerta"><b>Atenção à ordem nas retiradas!</b> Se uma urna tem 3 bolas vermelhas e 7 azuis e você tira 2 sem reposição, a chance de sair "uma vermelha e uma azul" (sem fixar qual vem primeiro) soma as duas ordens possíveis: (V, A) ou (A, V) → (3/10 × 7/9) + (7/10 × 3/9) = 42/90 = 7/15.</div>' +
        '<p>Na retirada <b>sem reposição</b>, tanto o denominador quanto (se o evento se repetir) o numerador diminuem em 1 a cada etapa. Nunca multiplique a mesma fração duas vezes quando o objeto não volta para a urna.</p>',
      guarde: 'Na regra do "E", multiplique. Sem reposição, atualize o denominador (e o numerador) a cada retirada e verifique se a ordem foi fixada.'
    },
    {
      titulo: 'Probabilidade condicional e binomial simples',
      html: '<p>A <b>probabilidade condicional</b> P(A | B) — lê-se "probabilidade de A dado B" — calcula a chance de A ocorrer <b>sabendo que B já ocorreu</b>. Na prática, o universo encolhe: seu novo espaço amostral é apenas B.</p>' +
        '<p class="q-eq">P(A | B) = P(A ∩ B) ÷ P(B) = n(A ∩ B) ÷ n(B)</p>' +
        '<div class="exemplo"><b>Tabela de contingência na prática.</b> Suponha uma tabela com 100 motoristas: 60 usam cinto (dos quais 6 sofreram lesão grave) e 40 não usam (dos quais 20 sofreram lesão grave).<br>' +
        '• P(lesão grave <b>dado que</b> usa cinto) = 6 ÷ 60 = 10% (o denominador é só quem usa cinto).<br>' +
        '• P(usa cinto <b>dado que</b> sofreu lesão grave) = 6 ÷ 26 ≈ 23,1% (o denominador é só quem sofreu lesão grave: 6 + 20 = 26).</div>' +
        '<p><b>Distribuição binomial simples:</b> aparece quando o mesmo teste independente se repete <b>n</b> vezes, sempre com apenas dois resultados (sucesso de probabilidade <b>p</b> ou fracasso de probabilidade <b>1 − p</b>), e a questão pede exatamente <b>k</b> sucessos em qualquer ordem:</p>' +
        '<p class="q-eq">P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ</p>' +
        '<p>O fator <b>C(n, k)</b> conta de quantas ordens diferentes esses k sucessos podem aparecer nas n tentativas (por exemplo, acertar 2 de 3 lances livres pode ocorrer em C(3,2) = 3 ordens: AAE, AEA ou EAA).</p>',
      guarde: 'Condicional = corte a tabela e use como denominador apenas a condição imposta. Binomial = (nº de ordens) × (chance dos sucessos) × (chance dos fracassos).'
    }
  ],

  dica: {
    itens: [
      ['Ache a palavra-gatilho do denominador', 'Expressões como "sabendo que", "dentre os que", "escolhendo um dos aprovados" avisam que o denominador NÃO é o total geral da tabela, mas apenas o subtotal daquele grupo.'],
      ['Pelo menos um = 1 − nenhum', 'Sempre que vir "pelo menos um", "ao menos um" ou "no mínimo um", teste primeiro o caminho inverso. Em vez de 3 ou 4 contas, vira uma multiplicação só.'],
      ['Troque "E" por × e "OU" por +', 'A tradução direta resolve 80% das montagens. Só confira no "OU" se há sobreposição (interseção) para descontar, e no "E" se há mais de uma ordem possível.'],
      ['Teste se a resposta faz sentido', 'Probabilidade nunca é maior que 1 (100%) nem negativa. Se a chance de um evento "E" deu maior que a de cada parte isolada, você somou quando deveria multiplicar.']
    ],
    mnemonico: 'E multiplica, OU soma; "dado que" encolhe o total; "pelo menos um" vira 1 menos nada.',
    mnemonicoNota: 'As quatro chaves que destravam quase toda questão de probabilidade do ENEM.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Uma clínica realizou exames de sangue em 200 pacientes para investigar a relação entre hábito alimentar e anemia, organizando os resultados na tabela abaixo.</p><table class="q-tab"><tr><th>Perfil alimentar</th><th>Com anemia</th><th>Sem anemia</th><th>Total</th></tr><tr><td>Dieta equilibrada</td><td>12</td><td>108</td><td>120</td></tr><tr><td>Dieta pobre em ferro</td><td>28</td><td>52</td><td>80</td></tr><tr><td><b>Total</b></td><td><b>40</b></td><td><b>160</b></td><td><b>200</b></td></tr></table><p>Escolhendo-se ao acaso um paciente <b>dentre aqueles que apresentaram anemia</b>, qual é a probabilidade de ele seguir uma dieta pobre em ferro?</p>',
        alternativas: { A: '14%', B: '35%', C: '40%', D: '70%', E: '80%' },
        correta: 'D'
      },
      passos: [
        'Identifique a condição que restringe o espaço amostral: <b>"dentre aqueles que apresentaram anemia"</b>.',
        'Olhe apenas a coluna "Com anemia": o novo denominador é <b>40</b> (e não 200).',
        'Dentro dessa coluna, os casos favoráveis ("dieta pobre em ferro") são <b>28</b>.',
        'Divida: P = 28 ÷ 40 = 7 ÷ 10 = 0,70 = <b>70%</b>.'
      ],
      atalho: 'A alternativa A (14% = 28/200) é de quem divide pelo total geral; a B (35% = 28/80) é de quem inverte a condição e divide pela linha de dieta pobre. Sempre circule a expressão depois de "dentre" ou "sabendo que".'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<p>Um sistema de alarme residencial possui dois sensores que atuam de maneira independente: um instalado na porta principal e outro na janela da sala. Em caso de invasão, a probabilidade de o sensor da porta falhar é de 0,10 e a probabilidade de o sensor da janela falhar é de 0,20. O alarme dispara se <b>pelo menos um</b> dos sensores detectar a invasão.</p><p>Ocorrendo uma invasão, qual é a probabilidade de o alarme disparar?</p>',
        alternativas: { A: '70%', B: '72%', C: '85%', D: '92%', E: '98%' },
        correta: 'E'
      },
      passos: [
        'Use o evento complementar: o único jeito de o alarme <b>não</b> disparar é os dois sensores falharem ao mesmo tempo.',
        'Como são independentes, multiplique as probabilidades de falha: P(ambos falharem) = 0,10 × 0,20 = <b>0,02</b> (ou 2%).',
        'Subtraia de 1: P(disparar) = 1 − 0,02 = <b>0,98 = 98%</b>.'
      ],
      atalho: 'A alternativa B (72% = 0,90 × 0,80) calcula a chance de AMBOS detectarem, quando basta apenas um funcionar. Complementar corta o erro na raiz.'
    }
  ],

  pegadinhas: [
    ['Usar o total geral na probabilidade condicional', 'Em tabelas cruzadas, dividir pelo total da pesquisa (ex.: 200) quando o enunciado restringiu o sorteio a um subgrupo ("entre os vacinados", "sabendo que testou positivo"). Sempre leia qual grupo virou o novo 100%.'],
    ['Inverter P(A | B) com P(B | A)', 'A chance de um paciente com teste positivo estar doente NÃO é igual à chance de um doente ter teste positivo. O que vem depois de "dado que" ou "dentre os que" vai obrigatoriamente para o denominador.'],
    ['Esquecer de multiplicar pelas ordens na binomial', 'Calcular (0,8)³ × (0,2)¹ para "acertar exatamente 3 de 4 chutes" considera só a sequência AAAE e esquece AAEA, AEAA e EAAA. Multiplique sempre por C(n, k).'],
    ['Multiplicar sem atualizar o estoque na retirada sem reposição', 'Se saem duas peças de uma caixa de 10 sem devolução, o segundo denominador é 9, nunca 10. Conferir as palavras "com reposição" ou "sem reposição" leva 2 segundos e salva a questão.']
  ],

  checagem: [
    'O enunciado restringiu o grupo ("sabendo que", "dentre os que")? Troquei o denominador?',
    'Li "pelo menos um"? Testei 1 − P(nenhum)?',
    'Na regra do "OU", descontei a interseção? Na do "E", verifiquei se há reposição?',
    'Na binomial ou em retiradas distintas, contei todas as ordens possíveis?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Uma livraria registrou o gênero escolhido por cada cliente que comprou exatamente um livro em um sábado, obtendo a distribuição apresentada no quadro.</p><table class="q-tab"><tr><th>Gênero</th><th>Clientes</th></tr><tr><td>Romance</td><td>45</td></tr><tr><td>Ficção científica</td><td>30</td></tr><tr><td>Biografia</td><td>25</td></tr><tr><td>História</td><td>20</td></tr><tr><td>Poesia</td><td>30</td></tr></table><p>Para sortear um vale-compras, o gerente escolhe ao acaso um desses clientes. A probabilidade de o cliente sorteado ter comprado um livro de ficção científica ou de poesia é</p>',
      alternativas: { A: '20%', B: '30%', C: '40%', D: '50%', E: '60%' },
      correta: 'C',
      comentario: 'Primeiro some o espaço amostral total: 45 + 30 + 25 + 20 + 30 = 150 clientes. Como cada cliente comprou exatamente um livro, os eventos são mutuamente exclusivos (interseção zero): 30 (ficção científica) + 30 (poesia) = 60 favoráveis. Logo, P = 60 ÷ 150 = 2/5 = 0,40 = 40%. A letra A (20%) considera apenas um dos dois gêneros e a E (60%) confunde a quantidade absoluta 60 com porcentagem.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<p>Em uma turma de 50 estudantes que se preparam para vestibulares, 32 estudam Inglês, 24 estudam Espanhol e 10 estudam ambos os idiomas.</p><p>Escolhendo-se ao acaso um estudante dessa turma, qual é a probabilidade de ele <b>não</b> estudar nenhum desses dois idiomas?</p>',
      alternativas: { A: '8%', B: '12%', C: '20%', D: '28%', E: '92%' },
      correta: 'A',
      comentario: 'Pela fórmula da união, o número de estudantes que estudam pelo menos um dos dois idiomas é n(I ∪ E) = 32 + 24 − 10 = 46. Portanto, o número de estudantes que não estudam nenhum dos dois é 50 − 46 = 4. A probabilidade pedida é 4 ÷ 50 = 8/100 = 8%. A letra E (92%) é o complementar (quem estuda pelo menos um idioma) e a C (20% = 10/50) calcula quem estuda os dois.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Um posto de saúde testou 300 moradores para uma virose sazonal, cruzando a situação vacinal com o resultado do exame:</p><table class="q-tab"><tr><th>Situação vacinal</th><th>Teste positivo</th><th>Teste negativo</th><th>Total</th></tr><tr><td>Vacinado</td><td>18</td><td>162</td><td>180</td></tr><tr><td>Não vacinado</td><td>42</td><td>78</td><td>120</td></tr><tr><td><b>Total</b></td><td><b>60</b></td><td><b>240</b></td><td><b>300</b></td></tr></table><p>Selecionando-se aleatoriamente uma pessoa entre as que tiveram <b>teste positivo</b>, qual é a probabilidade de ela ser vacinada?</p>',
      alternativas: { A: '6%', B: '10%', C: '20%', D: '30%', E: '60%' },
      correta: 'D',
      comentario: 'A condição "entre as que tiveram teste positivo" reduz o espaço amostral à coluna "Teste positivo", cujo total é 60. Dentre essas 60 pessoas, 18 são vacinadas. Assim, P(vacinado | positivo) = 18 ÷ 60 = 3/10 = 30%. A letra A (6% = 18/300) usa o total geral e a B (10% = 18/180) inverte a condicional, calculando P(positivo | vacinado).'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<p>Uma caixa contém 10 lâmpadas de LED visualmente idênticas, das quais 3 estão queimadas e 7 funcionam perfeitamente. Um eletricista retira ao acaso, sucessivamente e <b>sem reposição</b>, 2 lâmpadas dessa caixa para instalar em um corredor.</p><p>Qual é a probabilidade de que <b>pelo menos uma</b> das lâmpadas retiradas esteja queimada?</p>',
      alternativas: { A: '7/15', B: '8/15', C: '3/5', D: '2/3', E: '7/10' },
      correta: 'B',
      comentario: 'Use o complementar: P(pelo menos 1 queimada) = 1 − P(ambas boas). Sem reposição, P(1ª boa e 2ª boa) = (7/10) × (6/9) = 42/90 = 7/15. Logo, P(pelo menos 1 queimada) = 1 − 7/15 = 8/15. Conferência direta: (3/10 × 7/9) + (7/10 × 3/9) + (3/10 × 2/9) = (21 + 21 + 6)/90 = 48/90 = 8/15. A letra A (7/15) é a chance de ambas funcionarem e a C (3/5) soma indevidamente 3/10 + 3/10.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<p>Uma atleta de tiro com arco acerta o centro do alvo em 80% de seus disparos, com resultados independentes entre si. Em uma etapa classificatória, ela efetua exatamente 4 disparos e garante vaga direta na final se acertar o centro do alvo em <b>pelo menos 3</b> desses 4 disparos.</p><p>A probabilidade de essa atleta garantir vaga direta na final é igual a</p>',
      alternativas: { A: '10,24%', B: '40,96%', C: '51,20%', D: '64,00%', E: '81,92%' },
      correta: 'E',
      comentario: 'Acertar "pelo menos 3" em 4 disparos significa acertar exatamente 3 OU acertar todos os 4. Com p = 0,8 e 1 − p = 0,2: para k = 3, temos P(X = 3) = C(4,3) × (0,8)³ × (0,2)¹ = 4 × 0,512 × 0,2 = 0,4096 (40,96%). Para k = 4, temos P(X = 4) = (0,8)⁴ = 0,4096 (40,96%). Somando os dois casos mutuamente exclusivos: 40,96% + 40,96% = 81,92%. A letra C (51,20% = 10,24% + 40,96%) é a pegadinha clássica de quem esquece o coeficiente binomial C(4,3) = 4.'
    }
  ]
};
