/* Missão · Espanhol 01 · Interpretação de textos da internet e jornalísticos
   Roteiro baseado na apostila de referência, com texto próprio. Questões estilo ENEM (100% texto, tabela ou gráfico por dados). */
window.MISSOES = window.MISSOES || {};
window.MISSOES['esp-01'] = {
  id: 'esp-01',
  materia: 'esp',
  titulo: 'Interpretação de textos da internet e jornalísticos',
  gancho: 'Quase metade da prova de Espanhol é leitura de notícia, reportagem e texto digital — onde o "portunhol" engana quem lê correndo.',
  minutos: 35,

  abertura: {
    incidencia: '45,0% das questões de Espanhol no ENEM (Nota 10/10 · Base TRI): o eixo que decide a maioria dos seus acertos na língua estrangeira.',
    porque: 'A prova não pede tradução palavra por palavra nem classificação gramatical isolada. Ela entrega uma reportagem, coluna de opinião, post ou matéria de portal hispânico e pergunta qual é o fato central, o argumento do autor ou o contraste entre dados e opiniões — tudo com comando e alternativas em português.',
    estudar: [
      'Leitura estratégica em três etapas: comando em português, título/fonte e varredura do texto',
      'Estrutura da notícia (manchete e lide) versus artigo de opinião e texto digital',
      'Marcadores discursivos que viram o sentido de uma frase em reportagens e colunas',
      'Palavras de negação e restrição que invertem o sentido no "portunhol"',
      'Separação entre a voz do jornalista e a voz de entrevistados ou pesquisas citadas'
    ],
    formulas: [
      ['Comando → Título → Texto', 'leia a pergunta em português antes de ler o texto em espanhol'],
      ['sin embargo / no obstante', 'introduzem oposição ("no entanto") e costumam carregar a tese'],
      ['apenas / ya no / todavía no', 'restrição e negação: "quase não / mal", "não mais", "ainda não"'],
      ['según + fonte', 'atribui a informação a um estudo ou entrevistado ("segundo...")'],
      ['tampoco / ni siquiera', 'negação reforçada: "também não" e "nem sequer"']
    ],
    napratica: 'Em uma matéria de 12 linhas sobre mobilidade urbana, uma única palavra — como "todavía no" ou "sin embargo" — separa o que o projeto já conquistou do problema que ainda persiste. Quem lê no piloto automático marca exatamente o oposto.'
  },

  teoria: [
    {
      titulo: 'Leitura estratégica de notícias, reportagens e textos digitais',
      html: '<p>No ENEM, a prova de Espanhol testa <b>compreensão leitora</b>. Você não precisa conhecer 100% do vocabulário para acertar 100% das questões: precisa ler com método, do geral para o específico.</p>' +
        '<ol><li><b>Comece pelo comando em português:</b> ele já entrega o recorte (pede o tema central, o objetivo da matéria, uma causa, uma crítica ou o sentido de uma expressão?).</li>' +
        '<li><b>Observe a manchete, o lide e a fonte:</b> em textos jornalísticos (<i>El País</i>, <i>BBC Mundo</i>, <i>Clarín</i>, <i>El Universal</i>), o título e o primeiro parágrafo (lide) concentram o fato principal; o domínio e a seção indicam se o texto é informativo ou opinativo.</li>' +
        '<li><b>Faça <i>skimming</i> e <i>scanning</i>:</b> primeiro capte a ideia global (<i>skimming</i>); depois volte ao parágrafo onde está a informação cobrada pelo comando (<i>scanning</i>).</li></ol>' +
        '<table class="tab"><tr><th>Gênero na prova</th><th>Foco principal</th><th>O que o ENEM costuma perguntar</th></tr>' +
        '<tr><td>Notícia / Reportagem</td><td>Fatos, dados, políticas públicas, ciência e cotidiano</td><td>Causa, consequência, objetivo da iniciativa ou dado contrastado</td></tr>' +
        '<tr><td>Artigo de opinião / Coluna</td><td>Posicionamento crítico sobre um tema atual</td><td>Tese defendida pelo autor ou crítica implícita</td></tr>' +
        '<tr><td>Texto digital (blog, rede, portal)</td><td>Linguagem direta, listas, relatos e divulgação</td><td>Propósito comunicativo, público-alvo ou recomendação prática</td></tr></table>' +
        '<div class="exemplo"><b>Dica de ouro na leitura de fontes:</b> se a referência traz um jornal seguido de <i>Opinión</i> ou um colunista assinado, procure a avaliação do autor (adjetivos de valor e verbos como <i>urge</i>, <i>conviene</i>, <i>resulta preocupante</i>). Se for notícia pura, atenha-se ao que os dados comprovam.</div>',
      guarde: 'Leia sempre o comando em português antes do texto em espanhol: ele transforma uma leitura genérica em busca direcionada.'
    },
    {
      titulo: 'Marcadores discursivos no jornalismo e na opinião',
      html: '<p>Articulistas e jornalistas hispânicos estruturam argumentos com <b>marcadores discursivos</b>. Reconhecê-los impede que você confunda uma concessão (o que o autor admite) com a tese real (o que o autor defende).</p>' +
        '<table class="tab"><tr><th>Marcador em espanhol</th><th>Equivalente em português</th><th>Função no texto</th></tr>' +
        '<tr><td><b>sin embargo / no obstante</b></td><td>no entanto / contudo</td><td>Vira a direção do parágrafo; a ideia principal costuma vir logo depois</td></tr>' +
        '<tr><td><b>si bien / aunque / a pesar de</b></td><td>embora / apesar de</td><td>Introduz concessão (admite um ponto antes de relativizá-lo)</td></tr>' +
        '<tr><td><b>mientras que / en cambio</b></td><td>enquanto / por outro lado</td><td>Marca contraste direto entre dois grupos, períodos ou dados</td></tr>' +
        '<tr><td><b>además / asimismo</b></td><td>além disso / igualmente</td><td>Soma argumento ou dado na mesma direção</td></tr>' +
        '<tr><td><b>por lo tanto / así que</b></td><td>portanto / logo</td><td>Anuncia conclusão ou consequência</td></tr>' +
        '<tr><td><b>es decir / o sea</b></td><td>ou seja / isto é</td><td>Reformula ou explica em termos mais simples o que veio antes</td></tr>' +
        '<tr><td><b>según / de acuerdo con</b></td><td>segundo / de acordo com</td><td>Atribui o dado ou opinião a terceiros (pesquisa, órgão, entrevistado)</td></tr></table>' +
        '<div class="alerta"><b>Atenção à virada de parágrafo:</b> quando um artigo começa dizendo <i>"Si bien la inteligencia artificial agiliza tareas..."</i> e segue com <i>"sin embargo, su uso sin criterio..."</i>, a posição central do autor está <b>depois</b> do <i>sin embargo</i>.</div>',
      guarde: 'Quem domina os marcadores de contraste e concessão entende o esqueleto argumentativo do texto mesmo sem saber todas as palavras.'
    },
    {
      titulo: 'As armadilhas do "portunhol" na leitura jornalística',
      html: '<p>A semelhança entre português e espanhol ajuda a captar o tema rápido, mas cria excesso de confiança. Nas questões de jornalismo e internet, o erro quase sempre nasce de três pontos específicos:</p>' +
        '<ul><li><b>Restrições e negações sutis:</b> em espanhol, <i>apenas</i> costuma significar "mal / quase não" (<i>"apenas duerme"</i> = quase não dorme), e não só "somente"; <i>todavía</i> é "ainda" (<i>"todavía no"</i> = ainda não); <i>tampoco</i> é "também não"; <i>ni siquiera</i> é "nem sequer"; <i>ya no</i> é "não mais".</li>' +
        '<li><b>Verbos e tempos enganosos:</b> <i>lograr</i> é "conseguir / alcançar" (não "enganar"); <i>alcanzar</i> é "atingir"; <i>impulsar</i> é "promover / estimular"; <i>frenar</i> é "frear / conter"; <i>suponer</i> frequentemente equivale a "implicar / representar" (<i>"supone un reto"</i> = representa um desafio).</li>' +
        '<li><b>Confusão de vozes na reportagem:</b> uma notícia pode abrir com a promessa de uma empresa ou governo e, no parágrafo seguinte, trazer especialistas questionando essa promessa. Verifique sempre <b>quem afirma o quê</b>.</li></ul>' +
        '<table class="tab"><tr><th>Expressão no texto</th><th>Leitura errada ("portunhol")</th><th>Sentido real no espanhol</th></tr>' +
        '<tr><td><i>logró reducir el déficit</i></td><td>enganou / fraudou o déficit</td><td>conseguiu reduzir o déficit</td></tr>' +
        '<tr><td><i>todavía carece de fondos</i></td><td>contudo precisa de fundos</td><td>ainda carece de recursos</td></tr>' +
        '<tr><td><i>apenas el 12% recicla</i></td><td>justamente / exatamente 12%</td><td>somente / mal chega a 12% (ênfase na escassez)</td></tr>' +
        '<tr><td><i>ya no depende del carbón</i></td><td>já depende do carvão</td><td>não depende mais do carvão</td></tr></table>',
      guarde: 'No espanhol jornalístico, cheque sempre os "pequenos gigantes": todavía, ya no, tampoco, apenas, lograr e según.'
    }
  ],

  dica: {
    itens: [
      ['Três segundos no comando', 'Antes de ler uma única linha em espanhol, sublinhe o que o comando em português pede: objetivo, causa, crítica, contraste ou consequência.'],
      ['Marque os pivôs do texto', 'Circule mentalmente "sin embargo", "aunque", "mientras que" e "todavía". Quase toda questão de opinião ou reportagem gira em torno deles.'],
      ['Desconfie da alternativa "parecida demais"', 'Distratores de Espanhol adoram copiar uma palavra parecida com o português, mas inverter o sinal da frase (trocar "todavía no" por "já", ou "tampoco" por "também").'],
      ['Atenção aos números e escalas', 'Em reportagens com porcentagens, confira a quem o número pertence (jovens, idosos, total da amostra) e se o verbo indica aumento (aumentar, crecer) ou queda (caer, descender, reducirse).']
    ],
    mnemonico: 'CLAVE: Comando, Lide, Articuladores, Vozes, Excesso de confiança fora.',
    mnemonicoNota: 'Cinco passos rápidos para desmontar qualquer notícia ou artigo em espanhol sem cair no portunhol.'
  },

  resolvidos: [
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"En los últimos cinco años, varias ciudades latinoamericanas lograron ampliar sus redes de ciclovías y carriles exclusivos para autobuses. Sin embargo, un informe regional advierte que todavía persiste una brecha importante: los barrios periféricos apenas cuentan con conexiones seguras hacia los centros de empleo, lo que obliga a miles de trabajadores a realizar trayectos superiores a dos horas diarias."</blockquote><p class="q-fonte">Adaptado de portal de notícias hispano-americano de mobilidade urbana.</p><p>De acordo com a reportagem, o principal desafio apontado pelo relatório regional sobre a mobilidade urbana é que</p>',
        alternativas: {
          A: 'as ciclovias construídas nos últimos cinco anos foram desativadas por falta de uso.',
          B: 'os bairros periféricos ainda têm pouca conexão segura com as áreas de trabalho.',
          C: 'os ônibus exclusivos substituíram completamente o transporte individual nas capitais.',
          D: 'o tempo médio de deslocamento nas regiões centrais ultrapassa duas horas por dia.',
          E: 'as prefeituras latino-americanas ainda não iniciaram obras de transporte coletivo.'
        },
        correta: 'B'
      },
      passos: [
        'Leia o comando: ele pede o <b>principal desafio</b> apontado pelo relatório regional (<i>informe regional</i>).',
        'Localize o pivô de contraste no texto: <b>"Sin embargo"</b> ("no entanto"). Antes dele vem o avanço (<i>lograron ampliar</i> = conseguiram ampliar); depois dele vem o problema.',
        'Decodifique as palavras-chave do desafio: <i>"todavía persiste una brecha"</i> (ainda persiste uma lacuna/desigualdade) e <i>"los barrios periféricos apenas cuentan con conexiones seguras hacia los centros de empleo"</i> (os bairros periféricos mal contam com conexões seguras até os centros de emprego).',
        'Confronte com as alternativas: B traduz exatamente esse trecho; A e E contradizem o avanço inicial (<i>lograron ampliar</i>); C inventa uma substituição total; D troca "bairros periféricos" por "regiões centrais".'
      ],
      atalho: 'Quando o comando pede "desafio" ou "problema", vá direto ao trecho introduzido por "sin embargo", "no obstante" ou "aunque".'
    },
    {
      questao: {
        ano: 'ENEM · Treino TRI',
        enunciado: '<blockquote>"Si bien las plataformas de videos cortos facilitan la divulgación de temas científicos entre adolescentes, muchos docentes observan un efecto colateral preocupante. En cambio, cuando la escuela propone proyectos de lectura pausada y verificación de fuentes, los estudiantes desarrollan criterios propios y ya no aceptan cualquier titular viral como una verdad incuestionable."</blockquote><p class="q-fonte">Adaptado de coluna digital sobre educação midiática.</p><p>No texto, a autora defende que a escola tem papel relevante frente aos conteúdos virais porque</p>',
        alternativas: {
          A: 'proíbe o acesso dos adolescentes a vídeos curtos de divulgação científica.',
          B: 'comprova que as plataformas digitais não conseguem transmitir conhecimento.',
          C: 'substitui totalmente os materiais impressos por vídeos de curta duração.',
          D: 'estimula o senso crítico dos alunos por meio da leitura atenta e da checagem de fontes.',
          E: 'faz com que os estudantes aceitem manchetes virais como ponto de partida confiável.'
        },
        correta: 'D'
      },
      passos: [
        'Identifique a concessão inicial: <i>"Si bien..."</i> ("embora...") reconhece que os vídeos curtos facilitam a divulgação científica — isso descarta B.',
        'Observe o marcador de contraste <b>"En cambio"</b> ("por outro lado"), que apresenta a ação positiva da escola: <i>"proyectos de lectura pausada y verificación de fuentes"</i>.',
        'Cheque o resultado usando o marcador de negação <b>"ya no"</b> ("não mais"): os alunos desenvolvem critérios próprios e <i>"ya no aceptan cualquier titular viral"</i> (não aceitam mais qualquer manchete viral). Isso elimina E de imediato.',
        'A alternativa D sintetiza fielmente causa (leitura pausada e verificação de fontes) e efeito (senso crítico).'
      ],
      atalho: 'Cuidado com "ya no": ele significa "não mais". Quem lê como "já" inverte o texto e cai na pegadinha E.'
    }
  ],

  pegadinhas: [
    ['Traduzir "todavía" como "todavia / porém"', 'Em espanhol, "todavía" significa "ainda" (tempo). A adversativa "todavia/porém" em espanhol é "sin embargo", "no obstante" ou "pero".'],
    ['Ler "lograr" como "enganar"', 'No jornalismo em espanhol, "lograr" aparece o tempo todo com sentido positivo de "conseguir, atingir, conquistar" (ex.: "logró un acuerdo").'],
    ['Confundir "apenas" e "ya no"', '"Apenas" reforça ideia de pouco/escasso ("quase não, mal") e "ya no" significa "não mais". Ignorar esses dois termos muda totalmente a resposta.'],
    ['Misturar a voz da fonte com a opinião do autor', 'Se o texto diz "Según la empresa..." e no período seguinte "No obstante, los vecinos denuncian...", não atribua a versão da empresa como conclusão geral da reportagem.']
  ],

  checagem: [
    'Li primeiro o comando em português para saber exatamente que informação procurar no texto?',
    'Identifiquei os marcadores de contraste e concessão ("sin embargo", "aunque", "si bien", "mientras que")?',
    'Verifiquei se há negações sutis ("ya no", "todavía no", "tampoco", "ni siquiera", "apenas") alterando o sentido da frase?',
    'A alternativa que marquei está sustentada pelo texto, sem extrapolar para o que eu acho sobre o assunto?'
  ],

  praticar: [
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"Más de cuarenta escuelas públicas de Medellín transformaron sus azoteas y patios en huertos comunitarios. Además de abastecer parte del comedor escolar con verduras frescas, la iniciativa funciona como laboratorio práctico de biología y fortalece el vínculo entre las familias del barrio y la comunidad educativa."</blockquote><p class="q-fonte">Adaptado de reportagem de portal educativo colombiano.</p><p>Segundo a notícia, o projeto de hortas comunitárias nas escolas de Medellín destaca-se por</p>',
      alternativas: {
        A: 'substituir as aulas teóricas de biologia por cursos técnicos agrícolas obrigatórios.',
        B: 'destinar toda a produção de hortaliças à venda em feiras municipais.',
        C: 'aliar alimentação escolar, aprendizagem prática e integração com as famílias.',
        D: 'transferir a administração das escolas públicas para associações de moradores.',
        E: 'restringir o cultivo de verduras apenas às escolas da zona rural.'
      },
      correta: 'C',
      comentario: 'O texto enumera três ganhos articulados por "Además de" (além de): abastecer parte do refeitório (comedor escolar), servir de laboratório prático de biologia e fortalecer o vínculo entre famílias e escola. A, B, D e E extrapolam ou contradizem a notícia.'
    },
    {
      ano: 'ENEM · Base TRI',
      enunciado: '<blockquote>"Dormir con el teléfono sobre la mesilla de noche parece un hábito inofensivo; sin embargo, estudios recientes en salud del sueño indican que revisar notificaciones antes de acostarse retrasa la producción de melatonina. Por ello, los especialistas recomiendan dejar el dispositivo fuera del dormitorio al menos treinta minutos antes de dormir."</blockquote><p class="q-fonte">Adaptado de seção de saúde de portal digital espanhol.</p><p>A recomendação final dos especialistas mencionados no texto baseia-se no fato de que o uso do celular antes de dormir</p>',
      alternativas: {
        A: 'atrasa a produção do hormônio relacionado à regulação do sono.',
        B: 'impede completamente o funcionamento do alarme matinal do aparelho.',
        C: 'reduz o consumo de bateria durante a madrugada.',
        D: 'melhora a qualidade do descanso quando as notificações são silenciosas.',
        E: 'não provoca efeitos mensuráveis na rotina de descanso das pessoas.'
      },
      correta: 'A',
      comentario: '"Retrasa la producción de melatonina" significa "atrasa a produção de melatonina". O marcador "Por ello" ("por isso") liga diretamente essa causa à recomendação de deixar o aparelho fora do quarto.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"Un estudio publicado en Ciudad de México reveló que el 68% de los usuarios de internet consulta noticias a través de redes sociales, mientras que solo el 19% ingresa directamente a la portada de un periódico digital. No obstante, cuando se trata de confirmar una información dudosa, la mayoría reconoce que acude a medios periodísticos tradicionales o a agencias de verificación."</blockquote><p class="q-fonte">Adaptado de relatório sobre consumo de notícias na América Latina.</p><p>O contraste apresentado no texto mostra que, em relação ao consumo de notícias na internet, os usuários pesquisados</p>',
      alternativas: {
        A: 'deixaram de confiar inteiramente nos veículos jornalísticos tradicionais.',
        B: 'acessam as capas dos jornais digitais com mais frequência do que as redes sociais.',
        C: 'rejeitam agências de checagem por considerá-las lentas demais.',
        D: 'utilizam as redes sociais exclusivamente para confirmar informações duvidosas.',
        E: 'informam-se mais pelas redes sociais, mas recorrem à imprensa tradicional para checar dúvidas.'
      },
      correta: 'E',
      comentario: 'O texto contrapõe dois hábitos com "mientras que" (68% pelas redes vs. 19% na capa de jornais) e "No obstante" ("no entanto"): para confirmar uma informação duvidosa ("dudosa"), a maioria recorre ("acude") aos meios tradicionais ou agências de verificação. A e D invertem o argumento.'
    },
    {
      ano: 'ENEM · Núcleo',
      enunciado: '<blockquote>"Muchos informes celebran el crecimiento del trabajo remoto como la solución definitiva para conciliar la vida laboral y la familiar. Aunque esta modalidad ahorra horas de desplazamiento, tampoco está exenta de riesgos: sin horarios claros, la jornada se extiende hasta la noche y el hogar pierde su condición de espacio de descanso."</blockquote><p class="q-fonte">Adaptado de artigo de opinião publicado em jornal argentino.</p><p>No artigo de opinião, a autora adota uma postura crítica diante da visão otimista sobre o trabalho remoto porque</p>',
      alternativas: {
        A: 'nega que essa modalidade traga qualquer economia de tempo no deslocamento.',
        B: 'aponta que a falta de limites de horário pode prolongar a jornada e invadir o descanso doméstico.',
        C: 'defende o retorno imediato e obrigatório ao trabalho presencial em todas as profissões.',
        D: 'afirma que o trabalho remoto eliminou completamente os conflitos familiares.',
        E: 'considera que os relatórios sobre o tema exageram os riscos dessa modalidade.'
      },
      correta: 'B',
      comentario: 'A autora concede um benefício com "Aunque" ("embora economize horas de deslocamento" — o que derruba A), mas usa "tampoco está exenta de riesgos" ("também não está isenta de riscos") para apresentar sua crítica: sem horários claros, a jornada se estende até a noite e a casa deixa de ser espaço de descanso.'
    },
    {
      ano: 'ENEM · 780+',
      enunciado: '<blockquote>"El auge del turismo masivo en cascos históricos de varias ciudades hispanohablantes suele presentarse como un motor incuestionable de prosperidad. Sin embargo, detrás de las cifras récord de visitantes se esconde una transformación silenciosa: los comercios de toda la vida cierran ante el aumento de los alquileres y los vecinos se ven desplazados hacia las afueras. Así, el barrio conserva su fachada fotogénica, pero ya no alberga a quienes le daban vida cotidiana, ni siquiera el lenguaje propio de sus plazas."</blockquote><p class="q-fonte">Adaptado de ensaio jornalístico sobre cidades e patrimônio.</p><p>Ao contrastar os números do turismo com a realidade dos centros históricos, o texto critica o fato de que o crescimento turístico</p>',
      alternativas: {
        A: 'impede a preservação arquitetônica das fachadas dos edifícios históricos.',
        B: 'fracassa em atrair visitantes em quantidade expressiva para as capitais.',
        C: 'fortalece os pequenos comércios tradicionais ao reduzir o valor dos aluguéis.',
        D: 'gera lucros às custas do esvaziamento comunitário e da perda da identidade local.',
        E: 'incentiva o retorno dos antigos moradores das periferias para o centro urbano.'
      },
      correta: 'D',
      comentario: 'O texto afirma que a fachada fotogênica é mantida ("conserva su fachada" — o que elimina A), mas o aumento dos aluguéis ("alquileres") fecha comércios antigos e expulsa moradores para a periferia ("hacia las afueras"), fazendo o bairro perder sua vida cotidiana e sua linguagem própria ("ya no alberga... ni siquiera"). Logo, há preservação estética com esvaziamento comunitário e cultural.'
    }
  ]
};
