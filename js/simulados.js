/* Aba Simulados: registro, estimador TRI, KPIs e gráficos de evolução (Chart.js) */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;
  var AREAS_OBJ = ['ling', 'hum', 'nat', 'mat'];
  var TIPO_LABEL = { completo: 'Completo', dia1: 'Dia 1', dia2: 'Dia 2' };
  var modoGrafArea = 'acertos'; // 'acertos' | 'notas'
  var chartsAtivos = [];

  function limparCharts() {
    chartsAtivos.forEach(function (c) { try { c.destroy(); } catch (e) {} });
    chartsAtivos = [];
  }

  function simsOrdenados(s) {
    return (s.simulados || []).slice().sort(function (a, b) {
      return (a.data || '').localeCompare(b.data || '') || String(a.id || '').localeCompare(String(b.id || ''));
    });
  }

  function calcularRetornoTRI(sims) {
    var ult = sims.slice(-3);
    var melhor = null;
    AREAS_OBJ.forEach(function (aid) {
      var vals = [];
      ult.forEach(function (x) {
        if (x.acertos && x.acertos[aid] != null && x.acertos[aid] !== '') vals.push(+x.acertos[aid]);
      });
      if (!vals.length) return;
      var med = vals.reduce(function (p, c) { return p + c; }, 0) / vals.length;
      if (med >= 45) return;
      var atual = E.estimarTRI(aid, med);
      var mais5 = E.estimarTRI(aid, Math.min(45, med + 5));
      var ganho = mais5 - atual;
      var ar = E.area(aid);
      var score = ganho * (ar.pesoTRI || 1);
      if (!melhor || score > melhor.score) {
        melhor = { area: ar, ganho: ganho, score: score, acertos: Math.round(med) };
      }
    });
    return melhor;
  }

  A.views.simulados = function () {
    limparCharts();
    var s = A.S;
    var sims = simsOrdenados(s);
    var meta = E.metaNota(s);
    var ult = sims.length ? sims[sims.length - 1] : null;
    var prim = sims.length ? sims[0] : null;
    var diff = ult && prim && sims.length >= 2 ? (ult.media - prim.media) : null;
    var dist = ult ? (meta - ult.media) : null;
    var ret = calcularRetornoTRI(sims);

    var kpis = '<div class="kpis k4">' +
      '<div class="card kpi"><b>' + (ult ? ult.media : '—') + '</b><span>última média estimada</span></div>' +
      '<div class="card kpi"><b style="color:' + (diff == null ? 'inherit' : diff >= 0 ? 'var(--verde)' : 'var(--vermelho)') + '">' + (diff == null ? '—' : (diff >= 0 ? '+' : '') + diff + ' pts') + '</b><span>evolução vs. 1º simulado</span></div>' +
      '<div class="card kpi"><b>' + (dist == null ? meta + '+' : dist <= 0 ? 'Meta! 🎯' : '-' + dist + ' pts') + '</b><span>' + (dist == null ? 'sua meta de nota' : dist <= 0 ? 'acima da meta ' + meta + '+' : 'para chegar à meta ' + meta + '+') + '</span></div>' +
      '<div class="card kpi"><b style="font-size:1.25rem;color:' + (ret ? ret.area.cor : 'inherit') + '">' + (ret ? ret.area.curto : '—') + '</b><span>' + (ret ? 'maior retorno TRI (+' + ret.ganho + ' pts a cada +5 acertos)' : 'registre um simulado para calcular') + '</span></div>' +
      '</div>';

    var form = '<div class="card sec">' +
      '<div class="olho">Registrar simulado</div>' +
      '<h2>Anote seus acertos e acompanhe a curva TRI</h2>' +
      '<p class="mute" style="margin-top:-4px">Os últimos 3 simulados ajustam automaticamente as prioridades do seu ciclo. Se tiver a nota oficial TRI, você pode informá-la abaixo; senão, o site estima pela mediana do ENEM 2025.</p>' +
      '<form id="simForm">' +
      '<div class="sim-grid">' +
      '<label style="grid-column:span 2">Nome do simulado<input class="campo" id="simNome" required maxlength="50" placeholder="Ex.: ENEM 2025 · 1ª aplicação"></label>' +
      '<label>Data<input class="campo" id="simData" type="date" value="' + E.hoje() + '" required></label>' +
      '<label>Tipo<select class="campo" id="simTipo"><option value="completo">Completo</option><option value="dia1">Dia 1 (Ling/Hum/Red)</option><option value="dia2">Dia 2 (Nat/Mat)</option></select></label>' +
      '<label>Tempo (min)<input class="campo" id="simTempo" type="number" min="0" max="900" placeholder="Ex.: 330"></label>' +
      '</div>' +
      '<div class="sim-grid" id="simAcertos">' +
      '<label data-d="1">Linguagens (0–45)<input class="campo" id="ac_ling" type="number" min="0" max="45" placeholder="0 a 45"><small class="mute" id="est_ling"></small></label>' +
      '<label data-d="1">Humanas (0–45)<input class="campo" id="ac_hum" type="number" min="0" max="45" placeholder="0 a 45"><small class="mute" id="est_hum"></small></label>' +
      '<label data-d="2">Natureza (0–45)<input class="campo" id="ac_nat" type="number" min="0" max="45" placeholder="0 a 45"><small class="mute" id="est_nat"></small></label>' +
      '<label data-d="2">Matemática (0–45)<input class="campo" id="ac_mat" type="number" min="0" max="45" placeholder="0 a 45"><small class="mute" id="est_mat"></small></label>' +
      '<label data-d="1">Redação (0–1000)<input class="campo" id="nt_red" type="number" min="0" max="1000" step="20" placeholder="Opcional"></label>' +
      '</div>' +
      '<details class="peg" style="margin-top:14px"><summary>Tenho a nota TRI oficial (opcional · sobrescreve a estimativa)</summary><div>' +
      '<div class="sim-grid">' +
      '<label data-d="1">TRI Linguagens<input class="campo" id="nt_ling" type="number" min="0" max="1000" placeholder="Auto"></label>' +
      '<label data-d="1">TRI Humanas<input class="campo" id="nt_hum" type="number" min="0" max="1000" placeholder="Auto"></label>' +
      '<label data-d="2">TRI Natureza<input class="campo" id="nt_nat" type="number" min="0" max="1000" placeholder="Auto"></label>' +
      '<label data-d="2">TRI Matemática<input class="campo" id="nt_mat" type="number" min="0" max="1000" placeholder="Auto"></label>' +
      '</div></div></details>' +
      '<div class="acoes"><button class="btn" type="submit">✓ Salvar simulado</button></div>' +
      '</form></div>';

    var graficos = sims.length ? (
      '<div class="grid g2 sec">' +
      '<div class="card"><h3>Evolução da média geral</h3><p class="mute" style="font-size:.82rem;margin-top:-6px">Comparada à sua meta de <b>' + meta + '+ pontos</b> (linha tracejada).</p><div class="graf-box" id="boxGrafMedia"></div></div>' +
      '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="margin:0">Evolução por área</h3>' +
      '<div class="seg3"><button type="button" class="' + (modoGrafArea === 'acertos' ? 'sel' : '') + '" data-modo="acertos">Acertos (0–45)</button><button type="button" class="' + (modoGrafArea === 'notas' ? 'sel' : '') + '" data-modo="notas">Nota estimada</button></div></div>' +
      '<div class="graf-box" id="boxGrafAreas"></div></div>' +
      '</div>'
    ) : '';

    var linhas = sims.slice().reverse().map(function (x) {
      var ac = x.acertos || {}, nt = x.notas || {};
      function cel(a) {
        if (ac[a] == null && nt[a] == null) return '—';
        return (ac[a] != null ? ac[a] + '/45' : '') + (nt[a] != null ? '<br><small class="mute">' + nt[a] + '</small>' : '');
      }
      return '<tr><td>' + E.br(x.data) + '</td><td><b>' + A.esc(x.nome) + '</b><br><small class="mute">' + (TIPO_LABEL[x.tipo] || x.tipo) + (x.tempoMin ? ' · ' + x.tempoMin + ' min' : '') + '</small></td>' +
        '<td>' + cel('ling') + '</td><td>' + cel('hum') + '</td><td>' + cel('nat') + '</td><td>' + cel('mat') + '</td>' +
        '<td>' + (nt.red != null ? nt.red : '—') + '</td><td><b>' + x.media + '</b></td>' +
        '<td><button class="linkbtn" data-del="' + A.esc(x.id) + '" title="Excluir">✕</button></td></tr>';
    }).join('');

    var hist = '<div class="card sec"><h3>Histórico de simulados (' + sims.length + ')</h3>' +
      (sims.length
        ? '<div class="tab-scroll"><table class="tab"><tr><th>Data</th><th>Simulado</th><th>Ling</th><th>Hum</th><th>Nat</th><th>Mat</th><th>Red</th><th>Média</th><th></th></tr>' + linhas + '</table></div>'
        : '<p class="mute">Nenhum simulado registrado ainda. Quando fizer uma prova antiga do ENEM ou simulado, lance aqui para calibrar o seu ciclo.</p>') +
      '</div>';

    var miniCard = '<div class="card sec" style="border-left:10px solid var(--amarelo)"><div class="olho">Validação ativa · 10 questões · 30 min</div>' +
      '<h2>⚡ Mini-Simulado de Retenção</h2>' +
      '<p class="mute">Testa se o que você já concluiu (especialmente assuntos marcados como <b>"Estudei por fora"</b>) realmente fixou na memória, sob cronômetro real do ENEM. Os erros vão direto para o seu caderno de revisão.</p>' +
      '<div class="acoes"><button class="btn" id="btnMiniSim">⚡ Iniciar Mini-Simulado (10 questões)</button></div></div>';

    A.shell('<div class="sec"><div class="olho">Simulados · Curva TRI</div><h1>Acompanhe sua <span class="marca-texto">evolução real</span></h1>' +
      '<p class="mute">Simulado não serve só para dar nota: ele mostra onde cada hora de estudo rende mais pontos no seu ciclo.</p></div>' +
      kpis + miniCard + graficos + form + hist, 'simulados');

    document.getElementById('btnMiniSim').onclick = function () { iniciarMiniSimulado(s); };

    // visibilidade por tipo (Completo / Dia 1 / Dia 2)
    var selTipo = document.getElementById('simTipo');
    function atualizarCamposTipo() {
      var t = selTipo.value;
      Array.prototype.forEach.call(A.app().querySelectorAll('[data-d]'), function (el) {
        var d = el.getAttribute('data-d');
        var mostrar = t === 'completo' || (t === 'dia1' && d === '1') || (t === 'dia2' && d === '2');
        el.style.display = mostrar ? '' : 'none';
      });
    }
    selTipo.addEventListener('change', atualizarCamposTipo);
    atualizarCamposTipo();

    // pré-visualização da estimativa TRI ao digitar acertos
    AREAS_OBJ.forEach(function (aid) {
      var inp = document.getElementById('ac_' + aid);
      var out = document.getElementById('est_' + aid);
      if (!inp || !out) return;
      inp.addEventListener('input', function () {
        out.textContent = inp.value !== '' ? '≈ ' + E.estimarTRI(aid, +inp.value) + ' pts TRI' : '';
      });
    });

    // salvar simulado
    document.getElementById('simForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var tipo = selTipo.value;
      var nome = document.getElementById('simNome').value.trim();
      var data = document.getElementById('simData').value || E.hoje();
      var tempoMin = document.getElementById('simTempo').value ? +document.getElementById('simTempo').value : null;
      var permitidas = tipo === 'dia1' ? ['ling', 'hum'] : tipo === 'dia2' ? ['nat', 'mat'] : AREAS_OBJ;
      var acertos = {}, notas = {}, soma = 0, qtd = 0;

      permitidas.forEach(function (aid) {
        var acVal = document.getElementById('ac_' + aid).value;
        var ntVal = document.getElementById('nt_' + aid).value;
        if (acVal !== '') acertos[aid] = Math.max(0, Math.min(45, Math.round(+acVal)));
        if (ntVal !== '') {
          notas[aid] = Math.max(0, Math.min(1000, Math.round(+ntVal)));
        } else if (acertos[aid] != null) {
          notas[aid] = E.estimarTRI(aid, acertos[aid]);
        }
        if (notas[aid] != null) { soma += notas[aid]; qtd++; }
      });

      if (tipo !== 'dia2') {
        var redVal = document.getElementById('nt_red').value;
        if (redVal !== '') {
          notas.red = Math.max(0, Math.min(1000, Math.round(+redVal)));
          soma += notas.red; qtd++;
        }
      }

      if (!qtd) return A.toast('Informe os acertos de pelo menos uma área.');
      var reg = {
        id: 'sim-' + Date.now(),
        data: data,
        nome: nome || ('Simulado ' + E.br(data)),
        tipo: tipo,
        tempoMin: tempoMin,
        acertos: acertos,
        notas: notas,
        media: Math.round(soma / qtd)
      };
      s.simulados.push(reg);
      E.registrarEstudo(s);
      E.recalcularVolta(s);
      A.salvar();
      A.toast('✓ Simulado salvo! Prioridades do ciclo atualizadas.');
      A.views.simulados();
    });

    // cliques de alternância e exclusão
    A.app().onclick = function (e) {
      var m = e.target.closest('[data-modo]');
      if (m) {
        modoGrafArea = m.getAttribute('data-modo');
        Array.prototype.forEach.call(A.app().querySelectorAll('[data-modo]'), function (b) { b.classList.toggle('sel', b === m); });
        desenharGraficoAreas(sims);
        return;
      }
      var d = e.target.closest('[data-del]');
      if (d) {
        var id = d.getAttribute('data-del');
        s.simulados = s.simulados.filter(function (x) { return x.id !== id; });
        E.recalcularVolta(s);
        A.salvar();
        A.toast('Simulado removido');
        A.views.simulados();
      }
    };

    if (sims.length) {
      desenharGraficoMedia(sims, meta);
      desenharGraficoAreas(sims);
    }
  };

  function desenharGraficoMedia(sims, meta) {
    var box = document.getElementById('boxGrafMedia');
    if (!box) return;
    var labels = sims.map(function (x) { return E.br(x.data).slice(0, 5); });
    var medias = sims.map(function (x) { return x.media; });
    A.comChart(function (ChartLib) {
      if (!box.isConnected) return;
      box.innerHTML = '<canvas></canvas>';
      var ch = new ChartLib(box.querySelector('canvas').getContext('2d'), {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Média do simulado',
              data: medias,
              borderColor: '#1D2A44',
              backgroundColor: 'rgba(255,210,63,0.35)',
              fill: true,
              borderWidth: 3,
              tension: 0.2,
              pointRadius: 5,
              pointBackgroundColor: '#FFD23F',
              pointBorderColor: '#1D2A44',
              pointBorderWidth: 2
            },
            {
              label: 'Meta (' + meta + ')',
              data: labels.map(function () { return meta; }),
              borderColor: '#2BA36B',
              borderDash: [6, 6],
              borderWidth: 2,
              pointRadius: 0,
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { suggestedMin: 400, suggestedMax: Math.max(850, meta + 50) } }
        }
      });
      chartsAtivos.push(ch);
    }, function () {
      box.innerHTML = '<p class="mute">Gráfico indisponível offline. Veja os valores na tabela abaixo.</p>';
    });
  }

  function desenharGraficoAreas(sims) {
    var box = document.getElementById('boxGrafAreas');
    if (!box) return;
    var labels = sims.map(function (x) { return E.br(x.data).slice(0, 5); });
    var isNotas = modoGrafArea === 'notas';
    A.comChart(function (ChartLib) {
      if (!box.isConnected) return;
      // destrói apenas o gráfico anterior deste box se existir
      box.innerHTML = '<canvas></canvas>';
      var datasets = AREAS_OBJ.map(function (aid) {
        var ar = E.area(aid);
        return {
          label: ar.curto,
          data: sims.map(function (x) {
            var src = isNotas ? x.notas : x.acertos;
            return src && src[aid] != null ? src[aid] : null;
          }),
          borderColor: ar.cor,
          backgroundColor: ar.cor,
          borderWidth: 2.5,
          tension: 0.2,
          spanGaps: true,
          pointRadius: 4
        };
      });
      var ch = new ChartLib(box.querySelector('canvas').getContext('2d'), {
        type: 'line',
        data: { labels: labels, datasets: datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: isNotas ? { min: 300, max: 1000 } : { min: 0, max: 45 }
          }
        }
      });
      chartsAtivos.push(ch);
    }, function () {
      box.innerHTML = '<p class="mute">Gráfico indisponível offline. Veja os valores na tabela abaixo.</p>';
    });
  }

  /* ---------- Mini-Simulado de Retenção (10 questões · 30 min) ---------- */
  function iniciarMiniSimulado(s) {
    limparCharts();
    var externos = [], feitasSite = [], baseTop = [];
    E.materiasAtivas(s).forEach(function (m) {
      if (m.area === 'red') return;
      m.assuntos.forEach(function (a) {
        if (!a.pub) return;
        var r = s.missoes[a.id];
        if (r && r.feita && !r.total) externos.push(a.id);
        else if (r && r.feita) feitasSite.push(a.id);
        else if ((a.notaInc || 0) >= 8) baseTop.push(a.id);
      });
    });
    function embaralhar(arr) { return arr.slice().sort(function () { return Math.random() - 0.5; }); }
    var pool = embaralhar(externos).concat(embaralhar(feitasSite)).concat(embaralhar(baseTop)).slice(0, 10);
    if (!pool.length) return A.toast('Nenhum assunto disponível para o mini-simulado.');
    A.shell('<div class="vazio">Montando seu Mini-Simulado de Retenção…</div>', 'simulados');
    Promise.all(pool.map(function (id) { return A.carregarMissao(id).catch(function () { return null; }); })).then(function (missoes) {
      var itens = [];
      missoes.filter(Boolean).forEach(function (mis) {
        if (!mis.praticar || !mis.praticar.length) return;
        var idx = Math.floor(Math.random() * mis.praticar.length);
        itens.push({ mid: mis.id, qIdx: idx, q: mis.praticar[idx], rot: E.rotulo(mis.id) });
      });
      // se sobrou vaga para chegar a 10, pega uma 2ª questão das primeiras missões
      for (var j = 0; itens.length < 10 && j < missoes.length; j++) {
        var m2 = missoes[j];
        if (!m2 || !m2.praticar || m2.praticar.length < 2) continue;
        var usado = itens.filter(function (x) { return x.mid === m2.id; }).map(function (x) { return x.qIdx; });
        for (var k = 0; k < m2.praticar.length; k++) {
          if (usado.indexOf(k) < 0) { itens.push({ mid: m2.id, qIdx: k, q: m2.praticar[k], rot: E.rotulo(m2.id) }); break; }
        }
      }
      if (!itens.length) { A.toast('Não consegui carregar as questões.'); return A.views.simulados(); }
      var i = 0, res = [], segRest = 30 * 60, tmr = null;
      function parar() { if (tmr) { clearInterval(tmr); tmr = null; } }
      function fmt(sec) { var mm = Math.floor(sec / 60), ss = sec % 60; return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; }
      function tela() {
        if (i >= itens.length) return fim();
        var it = itens[i];
        A.shell('<div class="sec" style="--c:' + it.rot.cor + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><div class="olho">⚡ Mini-Simulado · ' + (i + 1) + ' de ' + itens.length + ' · ' + A.esc(it.rot.materia) + '</div><h2 style="margin-bottom:4px">' + A.esc(it.rot.titulo) + '</h2></div><span class="timer-q" id="msTimer">⏱ ' + fmt(segRest) + '</span></div>' +
          '<div class="placar" id="msPlacar">' + itens.map(function (_, idx) { return '<i class="' + (res[idx] === true ? 'ok' : res[idx] === false ? 'no' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="card" style="margin-top:14px"><div id="msq"></div><div id="msn"></div></div>' +
          '<div class="acoes"><button class="linkbtn" id="msSair">Encerrar agora</button></div></div>', 'simulados');
        if (!tmr) {
          tmr = setInterval(function () {
            var el = document.getElementById('msTimer');
            if (!el || !el.isConnected) return;
            if (segRest > 0) segRest--;
            el.textContent = '⏱ ' + fmt(segRest);
            el.className = 'timer-q' + (segRest <= 180 ? ' over' : segRest <= 360 ? ' warn' : '');
            if (segRest === 0) { parar(); A.toast('Tempo esgotado!'); fim(); }
          }, 1000);
        }
        document.getElementById('msSair').onclick = function () { parar(); fim(); };
        A.questao(document.getElementById('msq'), it.q, { rotulo: it.rot.materia }, function (ok) {
          res[i] = ok;
          var pl = document.querySelectorAll('#msPlacar i'); if (pl[i]) pl[i].className = ok ? 'ok' : 'no';
          if (!ok) E.addErro(s, it.mid, it.qIdx);
          else if (s.erros[it.mid + ':' + it.qIdx]) E.revisar(s, it.mid + ':' + it.qIdx, true);
          A.salvar();
          var motivoHtml = !ok ? (
            '<div class="motivos" id="msMot"><div class="olho">Por que você errou? (opcional)</div><div class="acoes">' +
            Object.keys(E.MOTIVOS).map(function (k) { return '<button type="button" class="motivo-btn" data-mt="' + k + '">' + E.MOTIVOS[k] + '</button>'; }).join('') +
            '</div></div>'
          ) : '';
          var ult = i + 1 >= itens.length;
          document.getElementById('msn').innerHTML = motivoHtml + '<div class="acoes"><button class="btn" id="msNx">' + (ult ? 'Ver resultado →' : 'Próxima →') + '</button></div>';
          if (!ok) {
            Array.prototype.forEach.call(document.querySelectorAll('#msMot [data-mt]'), function (b) {
              b.onclick = function () {
                E.motivoErro(s, it.mid, it.qIdx, b.getAttribute('data-mt')); A.salvar();
                Array.prototype.forEach.call(document.querySelectorAll('#msMot [data-mt]'), function (x) { x.classList.toggle('sel', x === b); });
              };
            });
          }
          document.getElementById('msNx').onclick = function () { i++; tela(); };
        });
      }
      function fim() {
        parar();
        var resp = res.filter(function (v) { return v !== undefined; }).length;
        var ac = res.filter(Boolean).length;
        var pct = resp ? Math.round(100 * ac / resp) : 0;
        if (resp) { E.registrarEstudo(s); A.salvar(); }
        var porMat = {};
        itens.forEach(function (it, idx) {
          if (res[idx] === undefined) return;
          porMat[it.rot.materia] = porMat[it.rot.materia] || [0, 0, it.rot.cor];
          porMat[it.rot.materia][1]++; if (res[idx]) porMat[it.rot.materia][0]++;
        });
        var resumo = Object.keys(porMat).map(function (nome) {
          var v = porMat[nome];
          return '<div class="area-linha"><b>' + A.esc(nome) + '</b><div class="barra" style="--c:' + v[2] + '"><i style="width:' + Math.round(100 * v[0] / v[1]) + '%"></i></div><span>' + v[0] + '/' + v[1] + '</span></div>';
        }).join('');
        A.shell('<div class="sec resultado"><div class="card"><div class="olho">Mini-Simulado de Retenção concluído</div><div class="grande">' + ac + '/' + resp + ' (' + pct + '%)</div>' +
          '<p class="mute">' + (pct >= 80 ? 'Retenção excelente! O conteúdo estudado está firme.' : pct >= 50 ? 'Boa retenção. As questões erradas já foram para o Caderno de Erros.' : 'Vale revisar os assuntos errados antes de avançar muito no ciclo.') + '</p>' +
          '<div style="text-align:left;max-width:520px;margin:16px auto 0">' + resumo + '</div>' +
          '<div class="acoes" style="justify-content:center"><a class="btn" href="#/simulados">Voltar aos Simulados</a><a class="btn sec2" href="#/erros">Abrir Caderno de Erros</a></div></div></div>', 'simulados');
        if (pct >= 75) A.confete();
      }
      tela();
    });
  }
})();
