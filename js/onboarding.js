/* Questionário de entrada e teste diagnóstico */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;
  var ob = null, passo = 0, refazendo = false;
  var PASSOS = ['boas', 'nome', 'meta', 'lingua', 'dias', 'tempo', 'auto', 'enem', 'teste'];

  function iniciar(refazer) {
    refazendo = !!refazer;
    var p = A.S && A.S.perfil;
    ob = p ? JSON.parse(JSON.stringify(p)) : { nome: '', metaNota: 780, lingua: null, dias: null, tempo: null, auto: {}, enem: null };
    if (!ob.metaNota) ob.metaNota = 780;
    ob.jaFez = !!(ob.enem);
    passo = refazendo ? 1 : 0;
  }
  function materiasOb() { return M.materias.filter(function (m) { return !m.lingua || m.lingua === (ob.lingua || 'ing'); }); }
  function pronto() {
    var k = PASSOS[passo];
    if (k === 'nome') return ob.nome.trim().split(/\s+/).length >= 2;
    if (k === 'meta') return !!ob.metaNota;
    if (k === 'lingua') return !!ob.lingua;
    if (k === 'dias') return !!ob.dias;
    if (k === 'tempo') return !!ob.tempo;
    if (k === 'auto') return materiasOb().every(function (m) { return ob.auto[m.id]; });
    return true;
  }

  function render() {
    var k = PASSOS[passo], h = '';
    var prog = '<div class="ob-prog">' + PASSOS.slice(1).map(function (_, i) { return '<i class="' + (i < passo ? 'on' : '') + '"></i>'; }).join('') + '</div>';
    if (k === 'boas') {
      h = A.avisoInApp() + A.ICON.inicio + '<div class="olho" style="text-align:center">Mentoria Educacional Promover</div><h1 style="text-align:center">Oi! Vamos montar o <span class="marca-texto">seu</span> ciclo de estudos para o ENEM.</h1>' +
        '<p class="mute" style="text-align:center">São 8 perguntas rápidas. Com elas o site decide o que você estuda primeiro, calibra os pesos pela TRI e organiza suas revisões.</p>' +
        '<div class="acoes" style="justify-content:center"><button class="btn" data-a="prox">Começar →</button></div>' +
        (!A.ambiente().standalone ? '<p style="text-align:center;margin-top:14px"><button type="button" class="linkbtn" data-a="instalar">📲 Está no celular? Veja como instalar como app (evita perder o progresso)</button></p>' : '');
    } else if (k === 'nome') {
      h = prog + '<div class="olho">Pergunta 1 de 8</div><h2>Qual é o seu nome completo?</h2><p class="mute">Ele aparece no relatório que você manda para o professor.</p>' +
        '<input type="text" id="nome" autocomplete="name" placeholder="Ex.: Ana Beatriz Souza" value="' + A.esc(ob.nome) + '">' +
        '<p class="mute" id="avisoNome" style="font-size:.85rem;min-height:1.2em"></p>';
    } else if (k === 'meta') {
      h = prog + '<div class="olho">Pergunta 2 de 8</div><h2>Qual é a sua meta de nota no ENEM?</h2><p class="mute">A partir de 720+, o ciclo ativa pesos TRI que dão mais espaço a Matemática, Redação e Natureza.</p><div class="opcoes">' +
        [[650, '🎯', '650+', 'Base sólida · pesos equilibrados'], [720, '🚀', '720+', 'Competitivo · estratégia TRI'], [780, '🏆', '780+', 'Alta performance · Base → 780+']].map(function (x) {
          return '<button class="opcao' + (+ob.metaNota === x[0] ? ' sel' : '') + '" data-a="meta" data-v="' + x[0] + '"><span class="emo">' + x[1] + '</span>' + x[2] + '<small>' + x[3] + '</small></button>';
        }).join('') + '</div>';
    } else if (k === 'lingua') {
      h = prog + '<div class="olho">Pergunta 3 de 8</div><h2>Qual língua estrangeira você vai fazer?</h2><p class="mute">Você só vai ver os assuntos da língua escolhida.</p><div class="opcoes">' +
        [['ing', '🇺🇸', 'Inglês'], ['esp', '🇪🇸', 'Espanhol']].map(function (x) { return '<button class="opcao' + (ob.lingua === x[0] ? ' sel' : '') + '" data-a="lingua" data-v="' + x[0] + '"><span class="emo">' + x[1] + '</span>' + x[2] + '</button>'; }).join('') + '</div>';
    } else if (k === 'dias') {
      h = prog + '<div class="olho">Pergunta 4 de 8</div><h2>Quantos dias por semana você consegue estudar?</h2><p class="mute">Seja realista: é melhor cumprir 4 dias do que prometer 7.</p><div class="dias">' +
        [3, 4, 5, 6, 7].map(function (d) { return '<button class="' + (+ob.dias === d ? 'sel' : '') + '" data-a="dias" data-v="' + d + '">' + d + '</button>'; }).join('') + '</div>';
    } else if (k === 'tempo') {
      h = prog + '<div class="olho">Pergunta 5 de 8</div><h2>Quanto tempo por dia?</h2><p class="mute">Cada bloco de estudo (uma missão) leva de 30 a 40 minutos.</p><div class="opcoes">' +
        [['40', '⏱', '30 a 40 min', '1 bloco por dia'], ['60', '⏰', 'Cerca de 1 hora', '2 blocos por dia'], ['90', '🔥', '1h30 ou mais', '3 blocos por dia']].map(function (x) {
          return '<button class="opcao' + (ob.tempo === x[0] ? ' sel' : '') + '" data-a="tempo" data-v="' + x[0] + '"><span class="emo">' + x[1] + '</span>' + x[2] + '<small>' + x[3] + '</small></button>';
        }).join('') + '</div>';
    } else if (k === 'auto') {
      h = prog + '<div class="olho">Pergunta 6 de 8</div><h2>Como você se sente em cada matéria?</h2><p class="mute">Quanto mais dificuldade, mais vezes a matéria aparece no seu ciclo.</p>' +
        materiasOb().map(function (m) {
          var c = E.area(m.area).cor;
          return '<div class="auto-linha"><b><i style="--c:' + c + '"></i>' + m.nome + '</b><div class="seg3">' +
            [[1, 'Domino'], [2, 'Mais ou menos'], [3, 'Tenho dificuldade']].map(function (x) { return '<button class="' + (+ob.auto[m.id] === x[0] ? 'sel' : '') + '" data-a="auto" data-m="' + m.id + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>';
        }).join('');
    } else if (k === 'enem') {
      h = prog + '<div class="olho">Pergunta 7 de 8 · opcional</div><h2>Você já fez o ENEM?</h2><p class="mute">Se já fez, as notas ajudam a calibrar o ciclo. Pode deixar em branco o que não lembrar.</p><div class="opcoes">' +
        '<button class="opcao' + (!ob.jaFez ? ' sel' : '') + '" data-a="jafez" data-v="0"><span class="emo">🆕</span>Ainda não</button><button class="opcao' + (ob.jaFez ? ' sel' : '') + '" data-a="jafez" data-v="1"><span class="emo">📄</span>Já fiz</button></div>' +
        (ob.jaFez ? '<div class="notas">' + M.areas.map(function (a) { return '<label>' + a.curto + '<input class="campo" type="number" min="0" max="1000" data-nota="' + a.id + '" value="' + A.esc(ob.enem && ob.enem[a.id] || '') + '" placeholder="0 a 1000"></label>'; }).join('') + '</div>' : '');
    } else if (k === 'teste') {
      var n = M.diagnostico.filter(function (q) { var m = E.materia(q.materia); return !m.lingua || m.lingua === (ob.lingua || 'ing'); }).length;
      h = prog + '<div class="olho">Pergunta 8 de 8 · opcional</div><h2>Quer fazer um teste rápido?</h2>' +
        '<p>São <b>' + n + ' questões estilo ENEM</b> (cerca de 15–20 minutos) cobrindo todas as suas matérias, incluindo Sociologia e ' + (ob.lingua === 'esp' ? 'Espanhol' : 'Inglês') + '. O resultado pesa mais que a autoavaliação na hora de montar o ciclo.</p>' +
        '<div class="opcoes"><button class="opcao" data-a="fim" data-v="teste"><span class="emo">🎯</span>Fazer o teste agora<small>recomendado</small></button><button class="opcao" data-a="fim" data-v="pular"><span class="emo">⏭</span>Pular por enquanto<small>dá para fazer depois</small></button></div>';
    }
    var nav = (k !== 'boas' && k !== 'teste') ? '<div class="acoes" style="justify-content:space-between"><button class="btn sec2" data-a="volta">← Voltar</button><button class="btn" data-a="prox" ' + (pronto() ? '' : 'disabled') + '>Continuar →</button></div>' :
      (k === 'teste' ? '<div class="acoes"><button class="btn sec2" data-a="volta">← Voltar</button></div>' : '');
    A.app().innerHTML = '<div class="wrap ob"><div class="card ob-card">' + h + nav + '</div></div>';
    ligar();
  }

  function atualizarBotao() { var b = A.app().querySelector('[data-a=prox]'); if (b) b.disabled = !pronto(); }
  function ligar() {
    var root = A.app();
    var nome = root.querySelector('#nome');
    if (nome) {
      nome.focus();
      nome.addEventListener('input', function () {
        ob.nome = nome.value;
        root.querySelector('#avisoNome').textContent = ob.nome.trim() && ob.nome.trim().split(/\s+/).length < 2 ? 'Escreva o nome completo (nome e sobrenome).' : '';
        atualizarBotao();
      });
      nome.addEventListener('keydown', function (e) { if (e.key === 'Enter' && pronto()) { passo++; render(); } });
    }
    Array.prototype.forEach.call(root.querySelectorAll('[data-nota]'), function (inp) {
      inp.addEventListener('input', function () { ob.enem = ob.enem || {}; ob.enem[inp.getAttribute('data-nota')] = inp.value ? Math.min(1000, Math.max(0, +inp.value)) : ''; });
    });
    root.onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a'), v = b.getAttribute('data-v');
      if (a === 'prox') { if (pronto()) { passo++; render(); } }
      else if (a === 'instalar') { A.guiaInstalar(); }
      else if (a === 'volta') { if (passo > (refazendo ? 1 : 0)) { passo--; render(); } else if (refazendo) A.go('/ciclo'); }
      else if (a === 'meta') { ob.metaNota = +v; render(); }
      else if (a === 'lingua') { ob.lingua = v; render(); }
      else if (a === 'dias') { ob.dias = +v; render(); }
      else if (a === 'tempo') { ob.tempo = v; render(); }
      else if (a === 'auto') { ob.auto[b.getAttribute('data-m')] = +v; Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle('sel', x === b); }); atualizarBotao(); }
      else if (a === 'jafez') { ob.jaFez = v === '1'; if (!ob.jaFez) ob.enem = null; render(); }
      else if (a === 'fim') concluir(v === 'teste');
    };
  }

  function concluir(fazerTeste) {
    if (!A.S) A.S = E.novo();
    var enem = null;
    if (ob.jaFez && ob.enem) { enem = {}; Object.keys(ob.enem).forEach(function (k) { if (ob.enem[k]) enem[k] = +ob.enem[k]; }); if (!Object.keys(enem).length) enem = null; }
    var velho = A.S.perfil || {};
    A.S.perfil = { nome: ob.nome.trim().replace(/\s+/g, ' '), lingua: ob.lingua, dias: +ob.dias, tempo: ob.tempo, auto: ob.auto, enem: enem, metaNota: +ob.metaNota || velho.metaNota || 780, criado: velho.criado || E.hoje() };
    if (A.S.ciclo.volta) E.recalcularVolta(A.S); else E.garantirVolta(A.S);
    A.salvar();
    montando(function () { A.go(fazerTeste ? '/teste' : '/'); if (!fazerTeste) setTimeout(ofertaPlano, 700); });
  }
  function montando(cb) {
    A.app().innerHTML = '<div class="wrap ob"><div class="card ob-card montando">' + A.ICON.inicio + '<h2>Montando o seu ciclo…</h2><p class="mute" id="msgMont">Pesando as matérias pela sua meta de nota</p><div class="pontos">' +
      M.areas.map(function (a) { return '<i style="background:' + a.cor + '"></i>'; }).join('') + '</div></div></div>';
    var msgs = ['Pesando as matérias pela sua meta de nota', 'Colocando primeiro o que você mais precisa', 'Encaixando Redação e revisão na semana'];
    var i = 0, t = setInterval(function () { i++; var el = document.getElementById('msgMont'); if (el && msgs[i]) el.textContent = msgs[i]; }, 650);
    setTimeout(function () { clearInterval(t); cb(); }, 2000);
  }
  function ofertaPlano() {
    if (!A.S || !A.S.perfil || A.S.envios.plano) return;
    var m = A.modal('<div class="olho">Ciclo pronto</div><h2>Mande o seu plano para o professor</h2><p>Assim ele acompanha o seu ciclo desde o começo. O WhatsApp abre com a mensagem pronta e você só toca em enviar.</p><div class="acoes"><a class="btn zap" href="#/enviar/plano" data-x>💬 Ver e enviar o plano</a><button class="btn sec2" data-x>Agora não</button></div>');
    Array.prototype.forEach.call(m.querySelectorAll('[data-x]'), function (b) { b.addEventListener('click', A.fecharModal); });
  }
  A.ofertaPlano = ofertaPlano;

  A.views.onboarding = function (refazer) { iniciar(refazer); render(); };

  /* ---------- teste diagnóstico ---------- */
  A.views.teste = function () {
    var qs = M.diagnostico.filter(function (q) { var m = E.materia(q.materia); return !m.lingua || m.lingua === E.lingua(A.S); });
    var i = 0, res = {};
    function tela() {
      if (i >= qs.length) return fim();
      var q = qs[i], m = E.materia(q.materia), cor = E.area(m.area).cor;
      A.shell('<div class="sec" style="--c:' + cor + '"><div class="olho">Teste diagnóstico · ' + (i + 1) + ' de ' + qs.length + '</div><div class="barra" style="margin:8px 0 18px;--c:' + cor + '"><i style="width:' + Math.round(100 * i / qs.length) + '%"></i></div>' +
        '<div class="card"><span class="chip" style="color:' + cor + '">' + m.nome + '</span><div id="qbox" style="margin-top:10px"></div><div id="qnext"></div></div>' +
        '<div class="acoes"><button class="linkbtn" id="sair">Parar o teste e usar o que já respondi</button></div></div>', '');
      A.questao(document.getElementById('qbox'), q, {}, function (ok) {
        res[q.materia] = res[q.materia] || [0, 0]; res[q.materia][1]++; if (ok) res[q.materia][0]++;
        document.getElementById('qnext').innerHTML = '<div class="acoes"><button class="btn" id="nx">' + (i + 1 < qs.length ? 'Próxima →' : 'Ver resultado →') + '</button></div>';
        document.getElementById('nx').onclick = function () { i++; tela(); };
      });
      document.getElementById('sair').onclick = fim;
    }
    function fim() {
      Object.keys(res).forEach(function (k) { A.S.teste[k] = res[k]; });
      E.recalcularVolta(A.S); A.salvar();
      var linhas = Object.keys(res).map(function (k) { var m = E.materia(k), r = res[k]; return '<div class="area-linha"><b>' + m.nome + '</b><div class="barra" style="--c:' + E.area(m.area).cor + '"><i style="width:' + Math.round(100 * r[0] / r[1]) + '%"></i></div><span>' + r[0] + '/' + r[1] + '</span></div>'; }).join('');
      A.shell('<div class="sec"><div class="card resultado"><div class="olho">Teste concluído</div><h1>Seu ciclo foi ajustado 🎯</h1><p class="mute">As matérias em que você errou mais ganharam mais espaço no ciclo.</p></div><div class="card">' + (linhas || '<p>Nenhuma questão respondida.</p>') + '</div><div class="acoes"><a class="btn" href="#/">Ver meu ciclo →</a></div></div>', '');
      if (Object.keys(res).length) A.confete();
      setTimeout(ofertaPlano, 900);
    }
    tela();
  };
})();
