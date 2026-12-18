/* Página do professor: lê o código/link do aluno e mostra o plano completo */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, root = document.getElementById('prof');
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function entrada(msg) {
    root.innerHTML = '<div class="sec"><div class="olho">Página do professor</div><h1>Ver o plano de um aluno</h1><p class="mute">Abra o link que veio na mensagem do aluno, ou cole aqui o link ou o código.</p></div>' +
      '<div class="card"><textarea class="campo" id="cod" rows="4" placeholder="Cole o link ou o código do aluno"></textarea>' + (msg ? '<p style="color:var(--vermelho);font-weight:700">' + msg + '</p>' : '') +
      '<div class="acoes"><button class="btn" id="ver">Ver plano →</button></div></div>';
    document.getElementById('ver').onclick = function () { abrir(document.getElementById('cod').value); };
  }

  function abrir(code) {
    var r;
    try { r = E.decodificar(code); } catch (e) { return entrada('Não consegui ler esse código. Confira se copiou tudo.'); }
    var p = r.p, s = E.estadoDePayload(p), st = E.stats(s), pr = E.prioridades(s), v = s.ciclo.volta, est = E.estimativa(s);
    var quando = new Date(p.ts);
    var auto = E.materiasAtivas(s).map(function (m) {
      var t = s.teste[m.id];
      return '<tr><td>' + m.nome + '</td><td>' + (E.AUTO[s.perfil.auto[m.id]] || '—') + '</td><td>' + (t ? t[0] + '/' + t[1] : '—') + '</td></tr>';
    }).join('');
    var prio = pr.map(function (x) { return '<div class="prio"><b>' + x.m.nome + '</b><div class="barra" style="--c:' + E.area(x.m.area).cor + '"><i style="width:' + Math.round(100 * x.peso / pr[0].peso) + '%"></i></div><span>' + x.pct + '%</span></div>'; }).join('');
    var volta = (v.itens || []).map(function (it, i) {
      var ro = E.rotulo(it), f = v.feitos.indexOf(it) >= 0;
      return '<div class="bloco' + (f ? ' feito' : '') + '" style="--c:' + ro.cor + '"><span class="num">' + (f ? '✓' : i + 1) + '</span><span class="info"><small>' + esc(ro.materia) + '</small><b>' + esc(ro.titulo) + '</b></span></div>';
    }).join('');
    var fila = E.fila(s).filter(function (id) { return v.itens.indexOf(id) < 0; }).slice(0, 10).map(function (id, i) { var ro = E.rotulo(id); return '<div class="assunto"><span class="n">' + (i + 1) + '</span><span class="t" style="color:' + ro.cor + '">' + ro.materia + ' <span style="color:var(--tinta)">· ' + esc(ro.titulo) + '</span></span></div>'; }).join('');
    var feitas = Object.keys(s.missoes).sort(function (a, b) { return (s.missoes[a].externo && !s.missoes[a].total ? 1 : 0) - (s.missoes[b].externo && !s.missoes[b].total ? 1 : 0); }).map(function (k) {
      var x = s.missoes[k], ro = E.rotulo(k), fonte = x.fonte ? ' · ' + esc(x.fonte) : '';
      if (!x.total) return '<tr><td>' + ro.materia + '</td><td>' + esc(ro.titulo) + '</td><td colspan="2"><span class="tag">Estudo externo' + fonte + '</span></td><td>—</td><td>—</td></tr>';
      return '<tr><td>' + ro.materia + '</td><td>' + esc(ro.titulo) + (x.externo ? '<br><small class="mute">estudou por fora' + fonte + '</small>' : '') + '</td><td>' + x.primeira + '/' + x.total + '</td><td>' + x.melhor + '/' + x.total + '</td><td>' + (x.tent || 1) + '</td><td>' + (x.min || '—') + ' min</td></tr>';
    }).join('');
    var areas = M.areas.map(function (a) { var x = st.porArea[a.id]; if (!x.total) return ''; return '<div class="area-linha"><b>' + a.curto + '</b><div class="barra" style="--c:' + a.cor + '"><i style="width:' + (x.tot ? Math.round(100 * x.ac / x.tot) : 0) + '%"></i></div><span>' + (x.tot ? Math.round(100 * x.ac / x.tot) + '%' : '—') + '</span></div>'; }).join('');
    var lista = function (arr) { return arr.length ? arr.map(function (i) { return esc(E.rotulo(i).materia + ' · ' + E.rotulo(i).titulo); }).join('<br>') : '<span class="mute">nenhum</span>'; };
    var enem = s.perfil.enem ? M.areas.map(function (a) { return s.perfil.enem[a.id] ? a.curto + ': ' + s.perfil.enem[a.id] : ''; }).filter(Boolean).join(' · ') : 'não informou';

    root.innerHTML = '<div class="sec"><div class="olho">Plano do aluno · enviado em ' + quando.toLocaleDateString('pt-BR') + ' às ' + quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</div><h1>' + esc(s.perfil.nome) + '</h1>' +
      (r.ok ? '<span class="tag ok">✓ código verificado</span>' : '<span class="tag" style="background:#FBE1E1">⚠ código alterado: os dados podem ter sido editados</span>') + '</div>' +
      '<div class="kpis"><div class="card kpi"><b>' + st.feitas + ' / ' + st.total + '</b><span>assuntos concluídos' + (st.externas ? ' · ' + st.externas + ' por fora' : '') + '</span></div><div class="card kpi"><b>' + p.er + '</b><span>erros no caderno (' + p.ed + ' vencidos)</span></div><div class="card kpi"><b>' + E.br(est.fim) + '</b><span>fim estimado · ' + est.semanas + ' semanas</span></div></div>' +
      '<div class="grid g2 sec"><div class="card"><h3>Perfil</h3><p>🌎 ' + (s.perfil.lingua === 'esp' ? 'Espanhol' : 'Inglês') + '<br>🗓️ ' + s.perfil.dias + ' dias por semana<br>⏱ ' + E.TEMPO[s.perfil.tempo] + '<br>📄 ENEM anterior: ' + enem + '<br>📝 Redações enviadas: ' + s.redacao.enviadas + '</p>' +
      '<table class="tab"><tr><th>Matéria</th><th>Autoavaliação</th><th>Teste</th></tr>' + auto + '</table></div>' +
      '<div class="card"><h3>Prioridades calculadas</h3>' + prio + '<h3 style="margin-top:18px">Acertos na 1ª tentativa</h3>' + areas + '</div></div>' +
      '<div class="grid g2 sec"><div class="card"><h3>Volta ' + v.n + ' · ' + v.feitos.length + ' de ' + v.itens.length + '</h3>' + volta + '</div>' +
      '<div class="card"><h3>Próximos na fila</h3>' + (fila || '<p class="mute">Fila vazia.</p>') + '<h3 style="margin-top:18px">Ajustes do aluno</h3><p><b>Pulados (com teste):</b><br>' + lista(s.ciclo.pulados) + '</p><p><b>Reestudar:</b><br>' + lista(s.ciclo.reestudar) + '</p><p><b>Adiantados:</b><br>' + lista(s.ciclo.adiantados) + '</p></div></div>' +
      '<div class="card sec"><h3>Missões feitas</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">"Estudo externo" = o aluno estudou o assunto em outra fonte e não fez as questões do site. Esses assuntos não entram nos percentuais de acerto.</p>' + (feitas ? '<table class="tab"><tr><th>Matéria</th><th>Assunto</th><th>1ª tentativa</th><th>Melhor</th><th>Tentativas</th><th>Tempo</th></tr>' + feitas + '</table>' : '<p class="mute">Nenhuma missão concluída ainda.</p>') + '</div>' +
      '<div class="acoes"><button class="btn sec2" id="outro">Ver outro aluno</button><button class="btn sec2" onclick="window.print()">Imprimir</button></div>';
    document.getElementById('outro').onclick = function () { history.replaceState(null, '', location.pathname); entrada(); };
  }

  var h = location.hash;
  if (h.indexOf('c=') >= 0) abrir(h); else entrada();
})();
