/* Redação, envio pelo WhatsApp e roteador */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;

  var CHECK = [
    ['Tema', ['Resumi a proposta numa frase só, com sujeito, verbo e recorte.', 'Todas as peças do tema aparecem no texto (não só o assunto amplo).']],
    ['Introdução', ['Contextualizei, apresentei o recorte e uma tese clara.', 'Anunciei os dois argumentos que vou desenvolver.']],
    ['Desenvolvimento', ['Cada parágrafo tem uma ideia só.', 'Trouxe repertório que eu entendo e expliquei como ele se liga ao tema.', 'Interpretei os dados em vez de só citar.', 'Cada parágrafo fecha retomando a tese.']],
    ['Proposta de intervenção', ['Ação: o que deve ser feito, com verbo de comando.', 'Agente: quem faz, com nome preciso (ex.: Ministério da Educação).', 'Meio: como fazer.', 'Efeito: o que muda, na última frase.', 'Detalhamento de algum dos elementos.', 'A proposta resolve o problema que eu discuti, e respeita os direitos humanos.']],
    ['O que zera a redação', ['Não fugi do tema nem do tipo dissertativo-argumentativo.', 'Escrevi mais de 7 linhas (trechos copiados da prova não contam).', 'Não coloquei nome, assinatura ou desenho fora do lugar.']]
  ];

  var REPERT = [
    ['Constituição de 1988 · art. 5º e art. 6º', 'Igualdade e direitos sociais (educação, saúde, moradia). Mostre a distância entre o que a lei garante e a realidade.'],
    ['Declaração Universal dos Direitos Humanos (1948)', 'Dignidade e não discriminação. Aponte o princípio específico que o problema viola.'],
    ['Lei 10.639/2003', 'Obriga o ensino de história e cultura afro-brasileira. Existe há mais de 20 anos: discuta por que a aplicação ainda falha.'],
    ['Estatuto da Criança e do Adolescente (1990)', 'Infância, educação básica, trabalho infantil. Dever compartilhado entre família, Estado e sociedade.'],
    ['Lei Brasileira de Inclusão (2015)', 'Acessibilidade e inclusão da pessoa com deficiência. Diferença entre acesso garantido em lei e permanência real.'],
    ['Lei Maria da Penha (2006)', 'Violência de gênero. Funciona melhor discutindo a aplicação e a rede de proteção.'],
    ['Lei Geral de Proteção de Dados (2018)', 'Tecnologia, privacidade, manipulação de comportamento. O que a lei exige e onde o controle não chega.'],
    ['Carolina Maria de Jesus · "Quarto de despejo" (1960)', 'Diário de uma catadora na favela do Canindé. Invisibilidade social, pobreza, moradia, herança africana.'],
    ['Milton Santos · geógrafo', 'Território e desigualdade. Temas urbanos, periferia e acesso desigual a serviços. Explique o conceito antes de aplicar.']
  ];

  A.views.redacao = function () {
    var s = A.S, m = E.materia('red');
    var comps = m.assuntos.map(function (a, i) {
      var feita = E.feita(s, a.id);
      return '<div class="assunto"><span class="n">0' + (i + 1) + '</span><span class="t">' + A.esc(a.nome) + '<br>' + (a.pub ? (feita ? '<span class="tag ok">✓ ' + E.marcaFeita(s.missoes[a.id]) + '</span>' : '') : '<span class="tag breve">em breve · etapa ' + (a.etapa || m.etapa) + '</span>') + '</span><span class="bts">' + (a.pub ? '<a class="btn peq" href="#/missao/' + a.id + '">Abrir</a>' : '') + '</span></div>';
    }).join('');
    var chk = CHECK.map(function (g, gi) { return '<h3 style="margin-top:16px">' + g[0] + '</h3>' + g[1].map(function (t, ti) { return '<label><input type="checkbox" data-c="' + gi + '-' + ti + '"> <span>' + t + '</span></label>'; }).join(''); }).join('');
    A.shell('<div class="sec"><div class="olho">Redação</div><h1>Cinco notas que somam <span class="marca-texto">1.000 pontos</span></h1><p class="mute">Cada competência vale até 200 pontos e é corrigida em degraus de 40. A ordem de estudo começa pela C2 (tema), porque fugir do tema zera a prova inteira.</p></div>' +
      '<div class="grid g2"><div class="card"><h3>Competências</h3>' + comps + '<p class="mute" style="font-size:.84rem;margin-top:12px">Distribuição possível em 30 linhas: introdução 5 · desenvolvimento 1: 9 · desenvolvimento 2: 9 · conclusão 7.</p></div>' +
      '<div class="card" style="--c:' + E.area('red').cor + '"><h3>Enviar uma redação completa</h3><p>Escreva no papel, como na prova. Depois tire uma foto bem iluminada e mande para o professor corrigir.</p>' +
      '<label class="olho" for="tema">Tema da redação</label><input class="campo" id="tema" placeholder="Ex.: Desafios para a valorização da herança africana no Brasil" style="margin:6px 0 12px">' +
      '<button class="btn zap full" id="envRed">💬 Abrir o WhatsApp do professor</button><p class="mute" style="font-size:.82rem;margin-top:8px">O WhatsApp abre com a mensagem pronta. Anexe a foto da redação antes de enviar.</p>' +
      (s.redacao.enviadas ? '<p><span class="tag ok">' + s.redacao.enviadas + ' redação(ões) enviada(s)</span></p>' : '') + '</div></div>' +
      '<div class="card sec checklist"><div class="olho">Antes de enviar</div><h2>Checklist de autocorreção</h2><p class="mute">Marque o que o seu texto já cumpre. O que ficar em branco é onde você pode perder pontos.</p>' + chk + '<p id="contChk" class="mute" style="margin-top:12px"></p></div>' +
      '<div class="grid g2 sec"><div class="card"><div class="olho">No dia da prova</div><h2>60 minutos para a redação</h2>' +
      '<div class="formulas"><div><b>10 min</b><span>ler a proposta, separar o tema em peças e montar a tese</span></div><div><b>40 min</b><span>escrever direto na folha definitiva</span></div><div><b>10 min</b><span>revisar com o checklist</span></div></div>' +
      '<p style="margin-top:14px"><b>No rascunho, só quatro coisas:</b> o tema separado em peças, a tese em uma linha, os dois argumentos com o repertório de cada um, e o agente da proposta.</p>' +
      '<p><b>Travou na introdução?</b> Escreva a proposta primeiro. <b>Faltou tempo?</b> Garanta a conclusão com proposta, mesmo curta: sem ela você perde até 200 pontos.</p></div>' +
      '<div class="card"><div class="olho">Banco de repertório</div><h2>Referências que servem a vários temas</h2><p class="mute" style="font-size:.86rem">Use só o que você entende: explique a referência e ligue ao tema. Não invente dado nem citação.</p>' +
      REPERT.map(function (r) { return '<div class="assunto"><span class="t">' + r[0] + '<br><span class="mute" style="font-weight:600;font-size:.84rem">' + r[1] + '</span></span></div>'; }).join('') + '</div></div>', 'redacao');
    var cont = function () { var t = A.app().querySelectorAll('.checklist input'), c = A.app().querySelectorAll('.checklist input:checked'); document.getElementById('contChk').textContent = c.length + ' de ' + t.length + ' itens cumpridos.'; };
    Array.prototype.forEach.call(A.app().querySelectorAll('.checklist input'), function (i) { i.addEventListener('change', cont); }); cont();
    document.getElementById('envRed').onclick = function () {
      var tema = document.getElementById('tema').value.trim();
      var marcados = A.app().querySelectorAll('.checklist input:checked').length, total = A.app().querySelectorAll('.checklist input').length;
      var txt = '📝 *Mentoria Promover ENEM — Redação para correção*\n👤 ' + s.perfil.nome + '\n📌 Tema: ' + (tema || '(não informado)') + '\n✅ Checklist: ' + marcados + ' de ' + total + ' itens\n\nSegue a foto da minha redação 👇\nEnviado em ' + E.agoraBR();
      s.redacao.enviadas = (s.redacao.enviadas || 0) + 1;
      E.marcarFeito(s, 'red-livre'); E.garantirVolta(s); A.salvar();
      window.open(E.whatsapp(txt), '_blank');
      A.toast('Não esqueça de anexar a foto!');
    };
  };

  A.views.enviar = function (tipo) {
    var s = A.S; tipo = tipo === 'plano' ? 'plano' : 'progresso';
    function texto() { return tipo === 'plano' ? E.textoPlano(s) : E.textoProgresso(s); }
    A.shell('<div class="sec"><div class="olho">WhatsApp do professor · (85) 99262-1003</div><h1>Envie para o professor</h1><p class="mute">Confira o nome, escolha o que mandar e toque no botão verde. O WhatsApp abre com a mensagem pronta: é só enviar.</p></div>' +
      '<div class="grid g2"><div class="card"><label class="olho" for="nm">Seu nome completo</label><input class="campo" id="nm" value="' + A.esc(s.perfil.nome) + '" style="margin:6px 0 4px"><p class="mute" id="avn" style="font-size:.82rem;min-height:1.2em"></p>' +
      '<div class="opcoes" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="opcao' + (tipo === 'progresso' ? ' sel' : '') + '" data-t="progresso"><span class="emo">📈</span>Meu progresso<small>missões, acertos e erros</small></button><button class="opcao' + (tipo === 'plano' ? ' sel' : '') + '" data-t="plano"><span class="emo">🗺️</span>Meu plano<small>prioridades e ciclo</small></button></div>' +
      '<button class="btn zap full" id="env">💬 Enviar para o WhatsApp do professor</button><p class="mute" style="font-size:.82rem;margin-top:10px">Seus dados ficam só neste aparelho e vão apenas para o professor da Mentoria. A mensagem traz um link com o seu plano completo.</p></div>' +
      '<div class="card"><h3>Mensagem que será enviada</h3><pre class="msg" id="prev"></pre></div></div>', '');
    var prev = document.getElementById('prev'), nm = document.getElementById('nm');
    prev.textContent = texto();
    nm.addEventListener('input', function () {
      var ok = nm.value.trim().split(/\s+/).length >= 2;
      document.getElementById('avn').textContent = ok ? '' : 'Escreva o nome completo.';
      if (ok) { s.perfil.nome = nm.value.trim().replace(/\s+/g, ' '); A.salvar(); prev.textContent = texto(); }
    });
    A.app().onclick = function (e) {
      var b = e.target.closest('[data-t]'); if (b) { tipo = b.getAttribute('data-t'); Array.prototype.forEach.call(A.app().querySelectorAll('[data-t]'), function (x) { x.classList.toggle('sel', x === b); }); prev.textContent = texto(); }
    };
    document.getElementById('env').onclick = function () {
      if (nm.value.trim().split(/\s+/).length < 2) { nm.focus(); return A.toast('Escreva o seu nome completo primeiro.'); }
      s.envios[tipo] = E.hoje(); A.salvar();
      window.open(E.whatsapp(texto()), '_blank');
    };
  };

  /* ---------- roteador ---------- */
  A.router = function () {
    A.fecharModal();
    A.app().onclick = null;
    var h = location.hash.replace(/^#\/?/, ''), partes = h.split('/'), v = partes[0], arg = partes[1];
    if (!A.S || !A.S.perfil) return A.views.onboarding(false);
    switch (v) {
      case 'perfil': return A.views.onboarding(true);
      case 'teste': return A.views.teste();
      case 'ciclo': return A.views.ciclo();
      case 'biblioteca': return A.views.biblioteca();
      case 'missao': return A.views.missao(arg);
      case 'erros': return A.views.erros();
      case 'redacao': return A.views.redacao();
      case 'enviar': return A.views.enviar(arg);
      default: return A.views.painel();
    }
  };
  window.addEventListener('hashchange', A.router);
  A.router();
  window.APP_OK = true;
})();
