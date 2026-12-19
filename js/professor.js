/* Página do professor v2.5: carteira local de alunos, alertas automáticos, gráficos Chart.js e exportação CSV */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, root = document.getElementById('prof');
  var KEY_PROF = 'promover_prof_v1';
  var ACENTOS = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g');
  var chartsProf = [];

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chaveNome(nome) { return String(nome || '').normalize('NFD').replace(ACENTOS, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'aluno'; }
  function limparCharts() { chartsProf.forEach(function (c) { try { c.destroy(); } catch (e) {} }); chartsProf = []; }

  function comChart(fn) {
    if (window.Chart) return fn(window.Chart);
    if (document.readyState !== 'complete') {
      window.addEventListener('load', function () { if (window.Chart) fn(window.Chart); }, { once: true });
    }
  }

  /* tema claro / escuro compartilhado */
  function aplicarTema(t) {
    var dark = t === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('promover_tema', dark ? 'dark' : 'light'); } catch (e) {}
    var b = document.getElementById('btnTemaProf');
    if (b) { b.textContent = dark ? '☀️' : '🌙'; b.title = dark ? 'Mudar para tema claro' : 'Mudar para tema escuro'; }
  }
  try { aplicarTema(localStorage.getItem('promover_tema') || 'light'); } catch (e) {}
  var btTema = document.getElementById('btnTemaProf');
  if (btTema) btTema.onclick = function () { aplicarTema(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); };

  /* carteira local do professor */
  function loadCarteira() {
    try { var d = JSON.parse(localStorage.getItem(KEY_PROF)); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; }
  }
  function saveCarteira(c) { try { localStorage.setItem(KEY_PROF, JSON.stringify(c)); } catch (e) {} }
  function registrarNaCarteira(code, p, s, st) {
    if (!s.perfil || !s.perfil.nome) return;
    var c = loadCarteira();
    var k = chaveNome(s.perfil.nome);
    var sims = (s.simulados || []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); });
    var reds = (s.redacao && s.redacao.historico ? s.redacao.historico : []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); });
    var ultSim = sims.length ? sims[sims.length - 1].media : null;
    var ultRed = reds.length ? reds[reds.length - 1].total : null;
    var snap = {
      ts: p.ts || Date.now(),
      data: E.hoje(),
      feitas: st.feitas,
      total: st.total,
      externas: st.externas,
      errosVenc: p.ed || 0,
      ultSim: ultSim,
      ultRed: ultRed
    };
    var al = c[k] || { key: k, nome: s.perfil.nome, envios: [] };
    al.nome = s.perfil.nome;
    al.meta = E.metaNota(s);
    al.code = code.indexOf('#c=') >= 0 ? code.slice(code.indexOf('#c=') + 3) : code.trim();
    al.ultimo = snap;
    var jaTem = al.envios.some(function (x) { return x.ts === snap.ts; });
    if (!jaTem) {
      al.envios.push(snap);
      if (al.envios.length > 10) al.envios = al.envios.slice(-10);
    }
    c[k] = al;
    saveCarteira(c);
  }
  function exportarCSV() {
    var c = loadCarteira();
    var lista = Object.keys(c).map(function (k) { return c[k]; }).sort(function (a, b) { return (b.ultimo.ts || 0) - (a.ultimo.ts || 0); });
    if (!lista.length) return;
    var linhas = [['Aluno', 'Meta', 'Ultimo envio', 'Assuntos feitos', 'Total assuntos', 'Por fora', 'Ultimo simulado', 'Ultima redacao', 'Erros vencidos'].join(';')];
    lista.forEach(function (al) {
      var u = al.ultimo || {};
      linhas.push([
        '"' + String(al.nome || '').replace(/"/g, '""') + '"',
        al.meta || 780,
        E.br(u.data),
        u.feitas || 0,
        u.total || 0,
        u.externas || 0,
        u.ultSim != null ? u.ultSim : '',
        u.ultRed != null ? u.ultRed : '',
        u.errosVenc || 0
      ].join(';'));
    });
    var blob = new Blob(['\uFEFF' + linhas.join('\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = 'carteira-mentoria-promover-' + E.hoje() + '.csv';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
  }

  function gerarAlertasMentor(s, st, p) {
    var alertas = [];
    var ritmo = E.alertaRitmo(s);
    if (ritmo && ritmo.atrasado) {
      alertas.push({ cls: 'warn', txt: '<b>Ritmo abaixo da data do ENEM:</b> previsão de término ' + ritmo.semanas + ' semana(s) após ' + E.br(ritmo.dataEnem) + '. Recomende aumentar blocos/dia ou priorizar Base TRI.' });
    }
    if ((p.ed || 0) >= 5) {
      alertas.push({ cls: 'perigo', txt: '<b>Revisão acumulada:</b> ' + p.ed + ' erros vencidos no caderno esperando revisão ativa.' });
    }
    if (st.externas >= 3 && st.externas >= Math.ceil(st.feitas * 0.5)) {
      alertas.push({ cls: 'warn', txt: '<b>Alto volume só "por fora":</b> ' + st.externas + ' de ' + st.feitas + ' assuntos concluídos sem fazer questões no site. Sugira um Mini-Simulado de Retenção.' });
    }
    var mot = s.motivos || {};
    var totMot = Object.keys(E.MOTIVOS).reduce(function (acc, k) { return acc + (mot[k] || 0); }, 0);
    if (totMot >= 3) {
      var dom = Object.keys(E.MOTIVOS).sort(function (a, b) { return (mot[b] || 0) - (mot[a] || 0); })[0];
      var pctDom = Math.round(100 * (mot[dom] || 0) / totMot);
      if (pctDom >= 40) {
        alertas.push({ cls: 'warn', txt: '<b>Causa dominante de erro:</b> ' + E.MOTIVOS[dom] + ' (' + pctDom + '% de ' + totMot + ' registros).' });
      }
    }
    var reds = s.redacao && s.redacao.historico ? s.redacao.historico : [];
    if (reds.length) {
      var keys = ['c1', 'c2', 'c3', 'c4', 'c5'], pior = null;
      keys.forEach(function (k) {
        var med = Math.round(reds.reduce(function (acc, x) { return acc + (+x[k] || 0); }, 0) / reds.length);
        if (!pior || med < pior.med) pior = { k: k.toUpperCase(), med: med };
      });
      if (pior && pior.med <= 160) {
        alertas.push({ cls: 'warn', txt: '<b>Ponto de atenção na Redação:</b> ' + pior.k + ' é a competência mais baixa (média ' + pior.med + '/200).' });
      }
    }
    if (!alertas.length) {
      alertas.push({ cls: 'ok', txt: '<b>Tudo nos trilhos:</b> ritmo compatível com o calendário e sem alertas críticos no momento.' });
    }
    return alertas;
  }

  function entrada(msg) {
    limparCharts();
    var c = loadCarteira();
    var lista = Object.keys(c).map(function (k) { return c[k]; }).sort(function (a, b) { return (b.ultimo.ts || 0) - (a.ultimo.ts || 0); });
    var carteiraHtml = '';
    if (lista.length) {
      var rows = lista.map(function (al) {
        var u = al.ultimo || {};
        var ant = al.envios && al.envios.length >= 2 ? al.envios[al.envios.length - 2] : null;
        var diffSim = u.ultSim != null && ant && ant.ultSim != null ? (u.ultSim - ant.ultSim) : null;
        var diasSem = u.data ? E.diasEntre(u.data, E.hoje()) : 0;
        var tagDias = diasSem >= 10 ? ' <span class="tag re">' + diasSem + 'd sem enviar</span>' : '';
        return '<tr><td><b>' + esc(al.nome) + '</b><br><small class="mute">Meta ' + (al.meta || 780) + '+ · ' + (al.envios ? al.envios.length : 1) + ' envio(s)</small>' + tagDias + '</td>' +
          '<td>' + E.br(u.data) + '</td>' +
          '<td>' + (u.feitas || 0) + '/' + (u.total || 0) + (u.externas ? '<br><small class="mute">' + u.externas + ' por fora</small>' : '') + '</td>' +
          '<td>' + (u.ultSim != null ? '<b>' + u.ultSim + '</b>' + (diffSim != null ? ' <small style="color:' + (diffSim >= 0 ? 'var(--verde)' : 'var(--vermelho)') + '">(' + (diffSim >= 0 ? '+' : '') + diffSim + ')</small>' : '') : '—') + '</td>' +
          '<td>' + (u.ultRed != null ? u.ultRed : '—') + '</td>' +
          '<td>' + (u.errosVenc ? '<span class="tag re">' + u.errosVenc + '</span>' : '0') + '</td>' +
          '<td><div style="display:flex;gap:6px"><button class="btn peq" data-open="' + esc(al.key) + '">Abrir</button><button class="linkbtn" data-rm="' + esc(al.key) + '" title="Remover da carteira">✕</button></div></td></tr>';
      }).join('');
      carteiraHtml = '<div class="card sec"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><div class="olho">Salvo só neste navegador</div><h2 style="margin-bottom:0">Carteira de mentorados (' + lista.length + ')</h2></div><button class="btn peq sec2" id="expCsv">⬇ Exportar CSV</button></div>' +
        '<div class="tab-scroll"><table class="tab"><tr><th>Aluno</th><th>Último envio</th><th>Assuntos</th><th>Simulado</th><th>Redação</th><th>Erros venc.</th><th></th></tr>' + rows + '</table></div></div>';
    }

    root.innerHTML = '<div class="sec"><div class="olho">Página do professor</div><h1>Ver o plano de um aluno</h1><p class="mute">Abra o link que veio na mensagem do aluno, ou cole aqui o link ou o código. Todo aluno aberto é salvo automaticamente na sua carteira abaixo.</p></div>' +
      '<div class="card"><textarea class="campo" id="cod" rows="4" placeholder="Cole o link ou o código do aluno"></textarea>' + (msg ? '<p style="color:var(--vermelho);font-weight:700">' + msg + '</p>' : '') +
      '<div class="acoes"><button class="btn" id="ver">Ver plano →</button></div></div>' + carteiraHtml;
    document.getElementById('ver').onclick = function () { abrir(document.getElementById('cod').value); };
    var csv = document.getElementById('expCsv'); if (csv) csv.onclick = exportarCSV;
    root.onclick = function (e) {
      var op = e.target.closest('[data-open]');
      if (op) { var al = loadCarteira()[op.getAttribute('data-open')]; if (al && al.code) abrir(al.code); return; }
      var rm = e.target.closest('[data-rm]');
      if (rm) { var c2 = loadCarteira(); delete c2[rm.getAttribute('data-rm')]; saveCarteira(c2); entrada(); }
    };
  }

  function abrir(code) {
    limparCharts();
    var r;
    try { r = E.decodificar(code); } catch (e) { return entrada('Não consegui ler esse código. Confira se copiou tudo.'); }
    var p = r.p, s = E.estadoDePayload(p), st = E.stats(s), pr = E.prioridades(s), v = s.ciclo.volta, est = E.estimativa(s);
    if (r.ok) registrarNaCarteira(code, p, s, st);

    var quando = new Date(p.ts);
    var alertas = gerarAlertasMentor(s, st, p);
    var alertasHtml = '<div class="card sec"><h3>Diagnóstico automático do mentor</h3>' +
      alertas.map(function (al) { return '<div class="alerta-item ' + al.cls + '">' + al.txt + '</div>'; }).join('') + '</div>';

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

    var secGraf = '';
    if ((s.simulados && s.simulados.length) || (s.redacao && s.redacao.historico && s.redacao.historico.length)) {
      secGraf = '<div class="grid g2 sec">' +
        (s.simulados && s.simulados.length ? '<div class="card"><h3>Evolução dos simulados vs. Meta ' + E.metaNota(s) + '+</h3><div class="graf-box" id="profGrafSim"></div></div>' : '') +
        (s.redacao && s.redacao.historico && s.redacao.historico.length ? '<div class="card"><h3>Média por competência (Redação)</h3><div class="graf-box" id="profGrafRed"></div></div>' : '') +
        '</div>';
    }

    var secSims = '';
    if (s.simulados && s.simulados.length) {
      var rowsSim = s.simulados.slice().reverse().map(function (x) {
        var ac = x.acertos || {}, nt = x.notas || {};
        return '<tr><td>' + E.br(x.data) + '</td><td>' + esc(x.nome) + '</td><td>' + (ac.ling != null ? ac.ling + '/45' : '—') + '</td><td>' + (ac.hum != null ? ac.hum + '/45' : '—') + '</td><td>' + (ac.nat != null ? ac.nat + '/45' : '—') + '</td><td>' + (ac.mat != null ? ac.mat + '/45' : '—') + '</td><td>' + (nt.red != null ? nt.red : '—') + '</td><td><b>' + x.media + '</b></td></tr>';
      }).join('');
      secSims = '<div class="card sec"><h3>Últimos simulados (' + s.simulados.length + ')</h3><div class="tab-scroll"><table class="tab"><tr><th>Data</th><th>Simulado</th><th>Ling</th><th>Hum</th><th>Nat</th><th>Mat</th><th>Red</th><th>Média</th></tr>' + rowsSim + '</table></div></div>';
    }

    var secReds = '';
    if (s.redacao && s.redacao.historico && s.redacao.historico.length) {
      var rowsRed = s.redacao.historico.slice().reverse().map(function (x) {
        return '<tr><td>' + E.br(x.data) + '</td><td>' + esc(x.tema) + '</td><td>' + x.c1 + '</td><td>' + x.c2 + '</td><td>' + x.c3 + '</td><td>' + x.c4 + '</td><td>' + x.c5 + '</td><td><b>' + x.total + '</b></td></tr>';
      }).join('');
      secReds = '<div class="card sec"><h3>Últimas redações corrigidas (' + s.redacao.historico.length + ')</h3><div class="tab-scroll"><table class="tab"><tr><th>Data</th><th>Tema</th><th>C1</th><th>C2</th><th>C3</th><th>C4</th><th>C5</th><th>Total</th></tr>' + rowsRed + '</table></div></div>';
    }

    var mot = s.motivos || {};
    var totMot = Object.keys(E.MOTIVOS).reduce(function (acc, k) { return acc + (mot[k] || 0); }, 0);
    var coresMot = { conteudo: '#3D5A98', interpretacao: '#E4572E', desatencao: '#E8A33D', tempo: '#8E5BB5' };
    var secMot = totMot ? (
      '<div class="card sec"><h3>Causas dos erros (' + totMot + (totMot === 1 ? ' registro' : ' registros') + ')</h3>' +
      Object.keys(E.MOTIVOS).map(function (k) {
        var n = mot[k] || 0, pct = Math.round(100 * n / totMot);
        return '<div class="area-linha" style="grid-template-columns:145px minmax(0,1fr) 85px"><b>' + E.MOTIVOS[k] + '</b><div class="barra" style="--c:' + coresMot[k] + '"><i style="width:' + pct + '%"></i></div><span>' + pct + '% (' + n + ')</span></div>';
      }).join('') + '</div>'
    ) : '';

    root.onclick = null;
    root.innerHTML = '<div class="sec"><div style="margin-bottom:8px"><button class="linkbtn" id="voltarCart">← Carteira de alunos</button></div><div class="olho">Plano do aluno · enviado em ' + quando.toLocaleDateString('pt-BR') + ' às ' + quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</div><h1>' + esc(s.perfil.nome) + '</h1>' +
      (r.ok ? '<span class="tag ok">✓ código verificado</span>' : '<span class="tag" style="background:#FBE1E1">⚠ código alterado: os dados podem ter sido editados</span>') +
      ' <span class="tag inc">🎯 Meta ' + E.metaNota(s) + '+</span></div>' +
      '<div class="kpis"><div class="card kpi"><b>' + st.feitas + ' / ' + st.total + '</b><span>assuntos concluídos' + (st.externas ? ' · ' + st.externas + ' por fora' : '') + '</span></div><div class="card kpi"><b>' + p.er + '</b><span>erros no caderno (' + p.ed + ' vencidos)</span></div><div class="card kpi"><b>' + E.br(est.fim) + '</b><span>fim estimado · ' + est.semanas + ' semanas</span></div></div>' +
      alertasHtml + secGraf +
      '<div class="grid g2 sec"><div class="card"><h3>Perfil</h3><p>🎯 Meta: <b>' + E.metaNota(s) + '+ pontos</b><br>🌎 ' + (s.perfil.lingua === 'esp' ? 'Espanhol' : 'Inglês') + '<br>🗓️ ' + s.perfil.dias + ' dias por semana<br>⏱ ' + E.TEMPO[s.perfil.tempo] + '<br>📄 ENEM anterior: ' + enem + '<br>📝 Redações enviadas: ' + s.redacao.enviadas + '</p>' +
      '<table class="tab"><tr><th>Matéria</th><th>Autoavaliação</th><th>Teste</th></tr>' + auto + '</table></div>' +
      '<div class="card"><h3>Prioridades calculadas</h3>' + prio + '<h3 style="margin-top:18px">Acertos na 1ª tentativa</h3>' + areas + '</div></div>' +
      secSims + secReds + secMot +
      '<div class="grid g2 sec"><div class="card"><h3>Volta ' + v.n + ' · ' + v.feitos.length + ' de ' + v.itens.length + '</h3>' + volta + '</div>' +
      '<div class="card"><h3>Próximos na fila</h3>' + (fila || '<p class="mute">Fila vazia.</p>') + '<h3 style="margin-top:18px">Ajustes do aluno</h3><p><b>Pulados (com teste):</b><br>' + lista(s.ciclo.pulados) + '</p><p><b>Reestudar:</b><br>' + lista(s.ciclo.reestudar) + '</p><p><b>Adiantados:</b><br>' + lista(s.ciclo.adiantados) + '</p></div></div>' +
      '<div class="card sec"><h3>Missões feitas</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">"Estudo externo" = o aluno estudou o assunto em outra fonte e não fez as questões do site. Esses assuntos não entram nos percentuais de acerto.</p>' + (feitas ? '<table class="tab"><tr><th>Matéria</th><th>Assunto</th><th>1ª tentativa</th><th>Melhor</th><th>Tentativas</th><th>Tempo</th></tr>' + feitas + '</table>' : '<p class="mute">Nenhuma missão concluída ainda.</p>') + '</div>' +
      '<div class="acoes"><button class="btn sec2" id="outro">← Carteira / Outro aluno</button><button class="btn sec2" onclick="window.print()">Imprimir</button></div>';

    var voltarFn = function () { history.replaceState(null, '', location.pathname); entrada(); };
    document.getElementById('outro').onclick = voltarFn;
    document.getElementById('voltarCart').onclick = voltarFn;

    // gráficos Chart.js na visão do professor
    if (s.simulados && s.simulados.length) {
      comChart(function (ChartLib) {
        var box = document.getElementById('profGrafSim'); if (!box) return;
        box.innerHTML = '<canvas></canvas>';
        var labels = s.simulados.map(function (x) { return E.br(x.data).slice(0, 5); });
        var meta = E.metaNota(s);
        chartsProf.push(new ChartLib(box.querySelector('canvas').getContext('2d'), {
          type: 'line',
          data: {
            labels: labels,
            datasets: [
              { label: 'Média', data: s.simulados.map(function (x) { return x.media; }), borderColor: '#3D5A98', backgroundColor: 'rgba(61,90,152,0.18)', fill: true, borderWidth: 3, tension: 0.2, pointRadius: 5 },
              { label: 'Meta (' + meta + ')', data: labels.map(function () { return meta; }), borderColor: '#2BA36B', borderDash: [6, 6], borderWidth: 2, pointRadius: 0 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { suggestedMin: 400, suggestedMax: Math.max(850, meta + 40) } } }
        }));
      });
    }
    if (s.redacao && s.redacao.historico && s.redacao.historico.length) {
      comChart(function (ChartLib) {
        var box = document.getElementById('profGrafRed'); if (!box) return;
        box.innerHTML = '<canvas></canvas>';
        var hist = s.redacao.historico;
        var keys = ['c1', 'c2', 'c3', 'c4', 'c5'];
        var meds = keys.map(function (k) { return Math.round(hist.reduce(function (acc, x) { return acc + (+x[k] || 0); }, 0) / hist.length); });
        chartsProf.push(new ChartLib(box.querySelector('canvas').getContext('2d'), {
          type: 'bar',
          data: {
            labels: ['C1', 'C2', 'C3', 'C4', 'C5'],
            datasets: [{ label: 'Média (0–200)', data: meds, backgroundColor: meds.map(function (v) { return v >= 160 ? '#2BA36B' : v >= 120 ? '#E8A33D' : '#D64545'; }), borderColor: '#1D2A44', borderWidth: 2 }]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 200, ticks: { stepSize: 40 } } } }
        }));
      });
    }
  }

  var h = location.hash;
  if (h.indexOf('c=') >= 0) abrir(h); else entrada();
})();
