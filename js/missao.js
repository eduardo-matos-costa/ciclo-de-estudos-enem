/* Player da missão e caderno de erros */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;
  var ETAPAS = [['abertura', 'Abertura'], ['teoria', 'Teoria'], ['dica', 'Dica do Prof'], ['resolvidos', 'Resolvidos'], ['pegadinhas', 'Pegadinhas'], ['praticar', 'Praticar']];

  A.views.missao = function (id) {
    var x = E.assunto(id);
    if (!x) return A.go('/biblioteca');
    var cor = E.area(x.m.area).cor;
    if (!x.a.pub) {
      var regNP = A.S.missoes[id], pend = E.pendente(A.S, id);
      A.shell('<div class="sec"><div class="card" style="--c:' + cor + '"><div class="olho">' + x.m.nome + ' · assunto ' + (x.i + 1) + '</div><h1>' + A.esc(x.a.nome) + '</h1>' +
        (regNP && regNP.feita ? '<p><span class="tag ok">✓ estudado por fora' + (regNP.fonte ? ' · ' + A.esc(regNP.fonte) : '') + ' · ' + E.br(regNP.data) + '</span></p>' : '') +
        '<p>A missão deste assunto entra no site na <b>etapa ' + (x.a.etapa || x.m.etapa) + '</b>. Você não precisa esperar: estude pelo seu livro, apostila, videoaula ou cursinho e marque aqui. O ciclo segue em frente.</p>' +
        '<p class="mute">Quando a missão for publicada, ela vai ter: abertura com quanto o assunto cai, teoria em cartões, Dica do Prof, exercícios resolvidos, as pegadinhas e pelo menos 5 questões do ENEM com gabarito comentado. Aí você pode praticar quando quiser.</p>' +
        '<div class="acoes">' + (pend ? '<button class="btn" id="fora">✓ Estudei por fora · marcar como concluído</button>' : '') + '<a class="btn sec2" href="#/biblioteca">Voltar à Biblioteca</a></div></div></div>', 'biblioteca');
      var bf = document.getElementById('fora');
      if (bf) bf.onclick = function () { A.estudeiFora(id, function () { A.views.missao(id); }); };
      return;
    }
    A.shell('<div class="vazio">Carregando a missão…</div>', '');
    A.carregarMissao(id).then(function (mis) { player(mis, x, cor); }).catch(function () {
      A.shell('<div class="sec card"><h2>Não consegui abrir esta missão</h2><p class="mute">Verifique a conexão e tente de novo.</p><a class="btn" href="#/">Voltar</a></div>', '');
    });
  };

  function player(mis, x, cor) {
    var inicio = Date.now(), atual = 0, vistos = {}, pratica = { i: 0, res: [] };
    var reg = A.S.missoes[mis.id];
    // veio de "Estudei por fora → Ir direto para as questões"
    var viaFora = A.abrirEm && A.abrirEm.id === mis.id ? A.abrirEm : null;
    A.abrirEm = null;
    if (viaFora) atual = ETAPAS.length - 1;

    function cabeca() {
      return '<div class="m-topo" style="--c:' + cor + '"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px"><a href="#/" class="linkbtn">← Início</a><span class="olho">' + x.m.nome + ' · ' + (x.i + 1 < 10 ? '0' : '') + (x.i + 1) + '</span></div><div class="passos">' +
        ETAPAS.map(function (e, i) { return '<button data-p="' + i + '" class="' + (i === atual ? 'on' : vistos[i] ? 'ok' : '') + '">' + (vistos[i] && i !== atual ? '✓ ' : '') + e[1] + '</button>'; }).join('') + '</div></div></div>';
    }
    function rodapeNav() {
      var ult = atual === ETAPAS.length - 1;
      return ult ? '' : '<div class="acoes" style="justify-content:space-between">' + (atual ? '<button class="btn sec2" data-n="-1">← ' + ETAPAS[atual - 1][1] + '</button>' : '<span></span>') + '<button class="btn" data-n="1">' + ETAPAS[atual + 1][1] + ' →</button></div>';
    }
    function corpo() {
      var k = ETAPAS[atual][0], h = '';
      if (k === 'abertura') {
        var ab = mis.abertura, tagReg = '';
        reg = A.S.missoes[mis.id];
        if (reg && reg.feita) tagReg = reg.total ? '<span class="tag ok">✓ já feita · 1ª tentativa ' + reg.primeira + '/' + reg.total + (reg.externo ? ' · estudou por fora' : '') + '</span>' : '<span class="tag ok">✓ estudado por fora' + (reg.fonte ? ' · ' + A.esc(reg.fonte) : '') + '</span> <span class="mute" style="font-size:.84rem">Que tal fazer as questões para conferir?</span>';
        var pend = E.pendente(A.S, mis.id);
        h = '<div class="m-cabeca"><div><div class="olho">Missão · cerca de ' + mis.minutos + ' min</div><h1>' + A.esc(mis.titulo) + '</h1><p class="mute">' + mis.gancho + '</p>' + tagReg +
          (pend ? '<p style="margin:10px 0 0"><button class="linkbtn" data-a="externo">Já estudei por fora · marcar como concluído</button></p>' : '') + '</div>' + A.iconeArea(x.m.area) + '</div>' +
          '<div class="card"><span class="incid">📊 ' + ab.incidencia + '</span><h3>Por que cai</h3><p>' + ab.porque + '</p><h3 style="margin-top:16px">O que estudar primeiro</h3><ol class="lista-num">' + ab.estudar.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
          (ab.formulas ? '<div class="formulas">' + ab.formulas.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>' : '') +
          (ab.napratica ? '<div class="exemplo" style="margin-top:16px"><b>Na prática.</b> ' + ab.napratica + '</div>' : '') + '</div>';
      } else if (k === 'teoria') {
        h = '<div class="sec">' + mis.teoria.map(function (t, i) { return '<div class="card teoria-card"><div class="olho">Teoria ' + (i + 1) + ' de ' + mis.teoria.length + '</div><h3>' + t.titulo + '</h3>' + t.html + '<div class="guarde">' + t.guarde + '</div></div>'; }).join('') + '</div>';
      } else if (k === 'dica') {
        h = '<div class="sec card"><div class="olho">Dica do Prof</div><h2>Atalhos que resolvem rápido</h2>' + mis.dica.itens.map(function (d, i) { return '<div class="dica-item" data-n="0' + (i + 1) + '"><div><b>' + d[0] + '</b><br><span class="mute">' + d[1] + '</span></div></div>'; }).join('') +
          '<div class="mnemo"><b>“' + (mis.dica.mnemonico || '') + '”</b>' + (mis.dica.mnemonicoNota || '') + '</div></div>';
      } else if (k === 'resolvidos') {
        h = '<div class="sec">' + mis.resolvidos.map(function (r, i) { return '<div class="card"><div class="olho">Exercício resolvido ' + (i + 1) + ' · tente antes de ver</div><div id="rq' + i + '"></div><div id="rp' + i + '"></div></div>'; }).join('') + '</div>';
      } else if (k === 'pegadinhas') {
        h = '<div class="sec"><div class="olho">Onde a prova derruba</div><h2>As ' + mis.pegadinhas.length + ' confusões que custam ponto</h2>' + mis.pegadinhas.map(function (p, i) { return '<details class="peg"' + (i === 0 ? ' open' : '') + '><summary>' + p[0] + '</summary><div>' + p[1] + '</div></details>'; }).join('') +
          (mis.checagem ? '<div class="card"><h3>Checagem de 30 segundos antes de marcar</h3><ul class="check" style="padding:0;margin:0">' + mis.checagem.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>' : '') + '</div>';
      } else if (k === 'praticar') {
        h = '<div class="sec"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><div class="olho">Hora de praticar · sem consulta · teclas A–E + Enter</div><h2 style="margin-bottom:4px">' + mis.praticar.length + (mis.rotuloPratica || (mis.materia === 'red' ? ' exercícios de diagnóstico' : ' questões do ENEM')) + '</h2></div><span class="timer-q" id="qTimer">⏱ 00:00 · meta 3:00</span></div>' + (mis.avisoPratica ? '<p class="mute">' + mis.avisoPratica + '</p>' : '') + '<div class="placar" id="placar">' + mis.praticar.map(function () { return '<i></i>'; }).join('') + '</div><div class="card" style="margin-top:14px"><div id="pq"></div><div id="pn"></div></div></div>';
      }
      return h;
    }
    function render() {
      vistos[atual] = true;
      A.shell(cabeca() + '<div class="etapa" style="--c:' + cor + '">' + corpo() + rodapeNav() + '</div>', '');
      var root = A.app();
      root.onclick = function (e) {
        var ex = e.target.closest('[data-a=externo]'); if (ex) { return A.estudeiFora(mis.id, function () { atual = 0; render(); }); }
        var p = e.target.closest('[data-p]'); if (p) { atual = +p.getAttribute('data-p'); return render(); }
        var n = e.target.closest('[data-n]'); if (n) { atual += +n.getAttribute('data-n'); return render(); }
      };
      if (ETAPAS[atual][0] === 'resolvidos') mis.resolvidos.forEach(function (r, i) { resolvido(r, i); });
      if (ETAPAS[atual][0] === 'praticar') { pratica = { i: 0, res: [] }; questaoPratica(); }
    }
    function resolvido(r, i) {
      var pbox = document.getElementById('rp' + i);
      A.questao(document.getElementById('rq' + i), r.questao, { semComentario: true, semTeclado: true }, function (ok) {
        var k = 0;
        pbox.innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ Acertou! Confira se o seu caminho foi o mesmo.' : '✕ A resposta é ' + r.questao.correta + '. Veja o caminho passo a passo.') + '</b></div><div class="passos-res"></div><div class="acoes"><button class="btn sec2 maisp">Ver o 1º passo</button></div>';
        var lista = pbox.querySelector('.passos-res'), bt = pbox.querySelector('.maisp');
        bt.onclick = function () {
          lista.insertAdjacentHTML('beforeend', '<div class="passo"><b>' + (k + 1) + '</b><div>' + r.passos[k] + '</div></div>');
          k++;
          if (k >= r.passos.length) { bt.parentNode.outerHTML = r.atalho ? '<div class="atalho">' + r.atalho + '</div>' : ''; }
          else bt.textContent = 'Próximo passo (' + (k + 1) + ' de ' + r.passos.length + ')';
        };
      });
    }
    var timerId = null;
    function pararTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function iniciarTimer() {
      pararTimer();
      var seg = 0, el = document.getElementById('qTimer');
      if (!el) return;
      el.className = 'timer-q';
      el.textContent = '⏱ 00:00 · meta 3:00';
      timerId = setInterval(function () {
        if (!el.isConnected) return pararTimer();
        seg++;
        var m = Math.floor(seg / 60), sc = seg % 60;
        el.textContent = '⏱ ' + (m < 10 ? '0' : '') + m + ':' + (sc < 10 ? '0' : '') + sc + ' · meta 3:00';
        el.className = 'timer-q' + (seg >= 240 ? ' over' : seg >= 180 ? ' warn' : '');
      }, 1000);
    }
    function questaoPratica() {
      var qs = mis.praticar, i = pratica.i;
      var marcas = document.querySelectorAll('#placar i');
      iniciarTimer();
      A.questao(document.getElementById('pq'), qs[i], { rotulo: 'Questão ' + (i + 1) + ' de ' + qs.length }, function (ok) {
        pararTimer();
        pratica.res[i] = ok; marcas[i].className = ok ? 'ok' : 'no';
        if (!ok) E.addErro(A.S, mis.id, i); else if (A.S.erros[mis.id + ':' + i]) E.revisar(A.S, mis.id + ':' + i, true);
        A.salvar();
        var ult = i + 1 >= qs.length;
        var motivoHtml = !ok ? (
          '<div class="motivos" id="motivoBox"><div class="olho">Por que você errou esta questão? (opcional · ajuda a calibrar suas revisões)</div>' +
          '<div class="acoes">' + Object.keys(E.MOTIVOS).map(function (k) {
            return '<button type="button" class="motivo-btn" data-mt="' + k + '">' + E.MOTIVOS[k] + '</button>';
          }).join('') + '</div></div>'
        ) : '';
        document.getElementById('pn').innerHTML = motivoHtml + '<div class="acoes"><button class="btn" id="pnx">' + (ult ? 'Ver resultado →' : 'Próxima questão →') + '</button></div>';
        if (!ok) {
          Array.prototype.forEach.call(document.querySelectorAll('#motivoBox [data-mt]'), function (b) {
            b.onclick = function () {
              var mt = b.getAttribute('data-mt');
              E.motivoErro(A.S, mis.id, i, mt); A.salvar();
              Array.prototype.forEach.call(document.querySelectorAll('#motivoBox [data-mt]'), function (x) { x.classList.toggle('sel', x === b); });
              A.toast('Causa registrada: ' + E.MOTIVOS[mt]);
            };
          });
        }
        document.getElementById('pnx').onclick = function () { if (ult) resultado(); else { pratica.i++; document.getElementById('pn').innerHTML = ''; questaoPratica(); window.scrollTo({ top: 120, behavior: 'smooth' }); } };
      });
    }
    function resultado() {
      var tot = mis.praticar.length, ac = pratica.res.filter(Boolean).length, pct = Math.round(100 * ac / tot);
      var min = Math.max(1, Math.round((Date.now() - inicio) / 60000));
      E.concluirMissao(A.S, mis.id, ac, tot, min);
      if (viaFora) { var rf = A.S.missoes[mis.id]; rf.externo = true; if (viaFora.fonte) rf.fonte = viaFora.fonte.slice(0, 40); viaFora = null; }
      A.salvar();
      var r = A.S.missoes[mis.id], prox = E.proximo(A.S);
      var msg = pct === 100 ? 'Gabaritou! Esse assunto está dominado.' : pct >= 75 ? 'Muito bem. O erro foi para o caderno e volta daqui a 3 dias.' : pct >= 50 ? 'Bom começo. Releia as pegadinhas: as questões erradas voltam em 3 dias.' : 'Este assunto pede mais uma rodada. As erradas voltam em 3 dias, e você pode marcar "Reestudar" na Biblioteca.';
      var C = 2 * Math.PI * 52;
      var proxBt = prox ? (function () { var ro = E.rotulo(prox); var href = prox === 'rev' ? '#/erros' : prox === 'red-livre' ? '#/redacao' : '#/missao/' + prox; return '<a class="btn" href="' + href + '">Próximo bloco: ' + A.esc(ro.materia) + ' →</a>'; })() : '';
      A.shell('<div class="sec resultado" style="--c:' + cor + '"><div class="card"><div class="olho">Missão concluída · ' + min + ' min</div>' +
        '<svg class="anel" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#F3ECDD" stroke-width="12"/><circle id="anelp" cx="60" cy="60" r="52" fill="none" stroke="' + cor + '" stroke-width="12" stroke-linecap="round" transform="rotate(-90 60 60)" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/><text x="60" y="68" text-anchor="middle" font-size="26" font-weight="800" fill="#1D2A44" font-family="sans-serif">' + ac + '/' + tot + '</text></svg>' +
        '<div class="grande">' + pct + '%</div><p>' + msg + '</p>' + (r.tent > 1 ? '<p class="mute">1ª tentativa: ' + r.primeira + '/' + tot + ' · melhor: ' + r.melhor + '/' + tot + '. O professor vê as duas.</p>' : '') +
        '<div class="acoes" style="justify-content:center">' + proxBt + '<button class="btn sec2" id="refazer">Refazer missão</button><a class="btn sec2" href="#/">Voltar ao início</a></div></div></div>', '');
      setTimeout(function () { var c = document.getElementById('anelp'); if (c) c.style.strokeDashoffset = (C * (1 - ac / tot)).toFixed(1); }, 60);
      if (pct >= 75) A.confete();
      document.getElementById('refazer').onclick = function () { inicio = Date.now(); atual = ETAPAS.length - 1; vistos = {}; render(); };
      if (A.S.ciclo.volta && E.voltaCompleta(A.S.ciclo.volta)) E.garantirVolta(A.S);
    }
    render();
  }

  /* ---------- caderno de erros ---------- */
  A.views.erros = function () {
    var s = A.S, dev = E.errosDevidos(s), todas = Object.keys(s.erros);
    var futuras = todas.filter(function (k) { return dev.indexOf(k) < 0; }).sort(function (a, b) { return s.erros[a].prox.localeCompare(s.erros[b].prox); });
    var revFeita = s.ciclo.volta && s.ciclo.volta.feitos.indexOf('rev') >= 0;
    var lista = futuras.slice(0, 10).map(function (k) {
      var e = s.erros[k], r = E.rotulo(e.m);
      var tagMt = e.mt && E.MOTIVOS[e.mt] ? ' <span class="tag">' + E.MOTIVOS[e.mt] + '</span>' : '';
      return '<div class="assunto"><span class="n">' + E.br(e.prox).slice(0, 5) + '</span><span class="t" style="color:' + r.cor + '">' + r.materia + ' <span style="color:var(--tinta)">· ' + A.esc(r.titulo) + ' · questão ' + (e.q + 1) + '</span>' + tagMt + '</span><span class="tag">' + ((e.est || 0) + 1) + 'ª revisão</span></div>';
    }).join('');

    var mot = s.motivos || {};
    var totMot = Object.keys(E.MOTIVOS).reduce(function (p, k) { return p + (mot[k] || 0); }, 0);
    var coresMot = { conteudo: '#3D5A98', interpretacao: '#E4572E', desatencao: '#E8A33D', tempo: '#8E5BB5' };
    var cardMotivos = totMot ? (
      '<div class="card sec"><h3>Diagnóstico: por que você tem errado?</h3><p class="mute" style="font-size:.82rem;margin-top:-6px">Baseado nas ' + totMot + ' causas marcadas durante a prática.</p>' +
      Object.keys(E.MOTIVOS).map(function (k) {
        var n = mot[k] || 0, pct = Math.round(100 * n / totMot);
        return '<div class="area-linha" style="grid-template-columns:145px minmax(0,1fr) 85px"><b>' + E.MOTIVOS[k] + '</b><div class="barra" style="--c:' + coresMot[k] + '"><i style="width:' + pct + '%"></i></div><span>' + pct + '% (' + n + ')</span></div>';
      }).join('') + '</div>'
    ) : '';

    A.shell('<div class="sec"><div class="olho">Caderno de erros</div><h1>' + (dev.length ? dev.length + ' questões para revisar hoje' : 'Nada vencido hoje ✨') + '</h1><p class="mute">Toda questão que você erra volta <b>3 dias</b> depois. Cada acerto empurra a próxima revisão: <b>7</b>, depois <b>21</b> e depois <b>45 dias</b>. Acertou as quatro revisões, ela sai do caderno. Errou, volta para 3 dias.</p>' +
      '<div class="acoes">' + (dev.length ? '<button class="btn" id="comecar">Começar revisão →</button>' : (!revFeita ? '<button class="btn" id="marcar">Marcar a revisão da volta como feita</button>' : '<span class="tag ok">✓ revisão desta volta feita</span>')) + '</div></div>' +
      cardMotivos +
      (dev.length ? '' : '<div class="card"><h3>Sem questões vencidas?</h3><p class="mute">Use o bloco de revisão para reler a Dica do Prof e as pegadinhas das missões que você já fez. Dez minutos bastam.</p></div>') +
      '<div class="card"><h3>Próximas revisões (' + futuras.length + ')</h3>' + (lista || '<p class="mute">Nenhuma questão agendada.</p>') + '</div>', 'erros');
    var c = document.getElementById('comecar'); if (c) c.onclick = function () { revisao(dev); };
    var mk = document.getElementById('marcar'); if (mk) mk.onclick = function () { E.marcarFeito(s, 'rev'); E.registrarEstudo(s); E.garantirVolta(s); A.salvar(); A.toast('Revisão marcada como feita'); A.views.erros(); };
  };
  function revisao(chaves) {
    var s = A.S, ids = {}, i = 0, ac = 0;
    chaves.forEach(function (k) { if (s.erros[k]) ids[s.erros[k].m] = 1; });
    // uma missão que falhar ao carregar não derruba a revisão das outras
    Promise.all(Object.keys(ids).map(function (id) { return A.carregarMissao(id).catch(function () { return null; }); })).then(function () {
      // só fica o que ainda existe: questão apagada ou missão que não abriu sai da lista
      var perdidas = 0;
      chaves = chaves.filter(function (k) {
        var e = s.erros[k], mis = e && window.MISSOES[e.m];
        var ok = !!(mis && mis.praticar && mis.praticar[e.q]);
        if (e && mis && !ok) { delete s.erros[k]; perdidas++; } // a questão não existe mais na missão
        return ok;
      });
      if (perdidas) A.salvar();
      if (!chaves.length) {
        A.toast('Não consegui carregar as questões. Verifique a internet e tente de novo.');
        return A.views.erros();
      }
      function tela() {
        if (i >= chaves.length) return fim();
        var e = s.erros[chaves[i]], mis = window.MISSOES[e.m], q = mis.praticar[e.q], r = E.rotulo(e.m);
        A.shell('<div class="sec" style="--c:' + r.cor + '"><div class="olho">Revisão · ' + (i + 1) + ' de ' + chaves.length + ' · ' + r.materia + '</div><div class="card" style="margin-top:12px"><div id="rq"></div><div id="rn"></div></div></div>', 'erros');
        A.questao(document.getElementById('rq'), q, { rotulo: r.titulo }, function (ok) {
          if (ok) ac++; E.revisar(s, chaves[i], ok); A.salvar();
          document.getElementById('rn').innerHTML = '<div class="acoes"><button class="btn" id="rnx">' + (i + 1 < chaves.length ? 'Próxima →' : 'Concluir') + '</button></div>';
          document.getElementById('rnx').onclick = function () { i++; tela(); };
        });
      }
      function fim() {
        E.marcarFeito(s, 'rev'); E.registrarEstudo(s); E.garantirVolta(s); A.salvar();
        A.shell('<div class="sec resultado"><div class="card"><div class="olho">Revisão concluída</div><div class="grande">' + ac + '/' + chaves.length + '</div><p>As certas avançam no caderno; as erradas voltam em 3 dias.</p><div class="acoes" style="justify-content:center"><a class="btn" href="#/">Voltar ao início</a></div></div></div>', 'erros');
        if (ac === chaves.length) A.confete();
      }
      tela();
    }).catch(function () { A.toast('Não consegui carregar as questões.'); });
  }
})();
