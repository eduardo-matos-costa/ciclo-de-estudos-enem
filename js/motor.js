/* Motor do ciclo de estudos: estado, prioridades, voltas, caderno de erros, relatórios e código do aluno.
   Usado pelo site do aluno (app.js) e pela página do professor (professor.js). */
(function () {
  'use strict';
  var M = window.MAPA;
  var KEY = 'promover_enem_v1';
  var E = {};

  /* ---------- datas ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  E.hoje = function () { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  E.somarDias = function (iso, n) { var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  E.br = function (iso) { if (!iso) return '—'; var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; };
  E.agoraBR = function () { var d = new Date(); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' às ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };

  /* ---------- estado ---------- */
  E.novo = function () {
    return { perfil: null, teste: {}, ciclo: { pulados: [], reestudar: [], adiantados: [], volta: null }, missoes: {}, erros: {}, redacao: { enviadas: 0 }, envios: {}, criado: Date.now() };
  };
  E.load = function () {
    try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.ciclo ? s : null; } catch (e) { return null; }
  };
  E.save = function (s) { s.atualizado = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  /* ---------- consultas ao mapa ---------- */
  E.area = function (id) { for (var i = 0; i < M.areas.length; i++) if (M.areas[i].id === id) return M.areas[i]; return null; };
  E.materia = function (id) { for (var i = 0; i < M.materias.length; i++) if (M.materias[i].id === id) return M.materias[i]; return null; };
  E.assunto = function (id) {
    for (var i = 0; i < M.materias.length; i++) {
      var m = M.materias[i];
      for (var j = 0; j < m.assuntos.length; j++) if (m.assuntos[j].id === id) return { a: m.assuntos[j], m: m, i: j };
    }
    return null;
  };
  E.lingua = function (s) { return (s.perfil && s.perfil.lingua) || 'ing'; };
  E.materiasAtivas = function (s) { return M.materias.filter(function (m) { return !m.lingua || m.lingua === E.lingua(s); }); };
  E.publicada = function (id) { var x = E.assunto(id); return !!(x && x.a.pub); };
  E.disponivel = function (item) { return item === 'rev' || item === 'red-livre' || E.publicada(item); };

  /* ---------- prioridades ---------- */
  var SELF = { 1: 0.6, 2: 1, 3: 1.5 };
  E.dificuldade = function (s, mid) {
    var auto = s.perfil && s.perfil.auto ? s.perfil.auto[mid] : null;
    var fs = SELF[auto] || 1;
    var t = s.teste && s.teste[mid];
    if (t && t[1] > 0) { var acc = t[0] / t[1]; var ft = 1.5 - 0.9 * acc; return 0.3 * fs + 0.7 * ft; }
    return fs;
  };
  E.fatorEnem = function (s, areaId) {
    var n = s.perfil && s.perfil.enem ? +s.perfil.enem[areaId] : 0;
    if (!n) return 1;
    if (n < 500) return 1.2; if (n < 650) return 1; if (n < 750) return 0.9; return 0.8;
  };
  E.pesoMateria = function (s, m) { return E.area(m.area).peso * m.parte * E.dificuldade(s, m.id) * E.fatorEnem(s, m.area); };
  E.incNorm = function (m, a) {
    var known = m.assuntos.filter(function (x) { return x.inc != null; }).map(function (x) { return x.inc; });
    var mean = known.length ? known.reduce(function (p, c) { return p + c; }, 0) / known.length : 1;
    return (a.inc != null ? a.inc : mean) / mean;
  };
  E.prioridades = function (s) {
    var lista = E.materiasAtivas(s).map(function (m) { return { m: m, peso: E.pesoMateria(s, m) }; });
    var tot = lista.reduce(function (p, c) { return p + c.peso; }, 0);
    lista.forEach(function (x) { x.pct = Math.round(100 * x.peso / tot); });
    return lista.sort(function (a, b) { return b.peso - a.peso; });
  };

  /* ---------- situação dos assuntos ---------- */
  E.feita = function (s, id) { return !!(s.missoes[id] && s.missoes[id].feita); };
  E.pendente = function (s, id) {
    var c = s.ciclo;
    if (c.pulados.indexOf(id) >= 0) return false;
    if (c.reestudar.indexOf(id) >= 0) return true;
    return !E.feita(s, id);
  };
  E.blocosDia = function (s) { return ({ '40': 1, '60': 2, '90': 3 })[s.perfil.tempo] || 1; };
  E.blocosSemana = function (s) { return Math.max(4, (+s.perfil.dias || 6) * E.blocosDia(s)); };

  /* Fila do ciclo (sem Redação): intercala as matérias pelo peso, respeitando a ordem da apostila
     dentro de cada matéria. Assuntos adiantados vêm primeiro. */
  E.fila = function (s) {
    var ad = s.ciclo.adiantados;
    var listas = E.materiasAtivas(s).filter(function (m) { return m.area !== 'red'; }).map(function (m) {
      var ids = m.assuntos.map(function (a) { return a.id; }).filter(function (id) { return E.pendente(s, id); });
      var adm = ad.filter(function (id) { return ids.indexOf(id) >= 0; });
      ids = adm.concat(ids.filter(function (id) { return adm.indexOf(id) < 0; }));
      return { m: m, ids: ids, pass: 0, peso: E.pesoMateria(s, m) };
    });
    var out = [];
    for (var guard = 0; guard < 500; guard++) {
      var vivos = listas.filter(function (l) { return l.ids.length; });
      if (!vivos.length) break;
      var pick = null;
      for (var k = 0; k < ad.length && !pick; k++) {
        for (var v = 0; v < vivos.length; v++) if (vivos[v].ids[0] === ad[k]) { pick = vivos[v]; break; }
      }
      if (!pick) { vivos.sort(function (x, y) { return (x.pass - y.pass) || (y.peso - x.peso); }); pick = vivos[0]; }
      var id = pick.ids.shift();
      var a = E.assunto(id).a;
      out.push(id);
      pick.pass += 1 / (pick.peso * E.incNorm(pick.m, a));
    }
    return out;
  };
  E.filaRed = function (s) {
    var m = E.materia('red');
    var ad = s.ciclo.adiantados;
    var ids = m.assuntos.map(function (a) { return a.id; }).filter(function (id) { return E.pendente(s, id); });
    var adm = ad.filter(function (id) { return ids.indexOf(id) >= 0; });
    return adm.concat(ids.filter(function (id) { return adm.indexOf(id) < 0; }));
  };

  /* Uma volta = blocos de uma semana: matérias pela fila, 1 bloco de Redação no meio e a revisão no fim. */
  E.montarItens = function (s, manter) {
    manter = manter || [];
    var size = E.blocosSemana(s);
    var fila = E.fila(s).filter(function (id) { return manter.indexOf(id) < 0; });
    var red = E.filaRed(s).filter(function (id) { return manter.indexOf(id) < 0; });
    var temRed = manter.some(function (i) { return i.indexOf('red') === 0; });
    var base = manter.filter(function (i) { return i !== 'rev'; });
    var slots = size - base.length - 1 - (temRed ? 0 : 1);
    var corpo = fila.slice(0, Math.max(0, slots));
    if (!temRed) corpo.splice(Math.floor(corpo.length / 2), 0, red[0] || 'red-livre');
    return base.concat(corpo).concat(['rev']);
  };
  E.voltaCompleta = function (v) { return v.itens.every(function (i) { return v.feitos.indexOf(i) >= 0; }); };
  E.garantirVolta = function (s) {
    var v = s.ciclo.volta;
    if (!v) { s.ciclo.volta = { n: 1, inicio: E.hoje(), itens: E.montarItens(s), feitos: [] }; return; }
    if (E.voltaCompleta(v)) {
      s.ciclo.volta = { n: v.n + 1, inicio: E.hoje(), itens: E.montarItens(s), feitos: [] };
    }
  };
  E.recalcularVolta = function (s) {
    var v = s.ciclo.volta;
    if (!v) return E.garantirVolta(s);
    var manter = v.itens.filter(function (i) { return v.feitos.indexOf(i) >= 0; });
    v.itens = E.montarItens(s, manter);
    v.feitos = v.feitos.filter(function (i) { return v.itens.indexOf(i) >= 0; });
    E.garantirVolta(s);
  };
  E.marcarFeito = function (s, item) {
    var v = s.ciclo.volta;
    if (v && v.itens.indexOf(item) >= 0 && v.feitos.indexOf(item) < 0) v.feitos.push(item);
  };
  E.proximo = function (s) {
    var v = s.ciclo.volta; if (!v) return null;
    for (var i = 0; i < v.itens.length; i++) {
      var it = v.itens[i];
      if (v.feitos.indexOf(it) < 0 && E.disponivel(it)) return it;
    }
    return null;
  };
  E.estimativa = function (s) {
    var total = E.fila(s).length + E.filaRed(s).length;
    var porSemana = Math.max(1, E.blocosSemana(s) - 1);
    var semanas = Math.ceil(total / porSemana);
    return { blocos: total, semanas: semanas, fim: E.somarDias(E.hoje(), semanas * 7) };
  };
  E.rotulo = function (item) {
    if (item === 'rev') return { titulo: 'Revisão do caderno de erros', materia: 'Revisão', cor: '#1D2A44', area: null };
    if (item === 'red-livre') return { titulo: 'Redação completa', materia: 'Redação', cor: E.area('red').cor, area: 'red' };
    var x = E.assunto(item); if (!x) return { titulo: item, materia: '', cor: '#999' };
    return { titulo: x.a.nome, materia: x.m.nome, cor: E.area(x.m.area).cor, area: x.m.area, num: pad(x.i + 1), etapa: x.m.etapa };
  };

  /* ---------- ações ---------- */
  function tirar(arr, id) { var i = arr.indexOf(id); if (i >= 0) arr.splice(i, 1); }
  E.concluirMissao = function (s, id, acertos, total, min) {
    var r = s.missoes[id] || { tent: 0 };
    if (r.primeira == null) r.primeira = acertos;
    r.melhor = Math.max(r.melhor || 0, acertos);
    r.total = total; r.tent = (r.tent || 0) + 1; r.feita = true; r.data = E.hoje(); r.min = min;
    s.missoes[id] = r;
    tirar(s.ciclo.reestudar, id); tirar(s.ciclo.adiantados, id); tirar(s.ciclo.pulados, id);
    E.marcarFeito(s, id);
    var x = E.assunto(id);
    if (x && x.m.area === 'red') E.marcarFeito(s, 'red-livre');
    E.garantirVolta(s);
  };
  E.pular = function (s, id) { if (s.ciclo.pulados.indexOf(id) < 0) s.ciclo.pulados.push(id); tirar(s.ciclo.reestudar, id); tirar(s.ciclo.adiantados, id); E.recalcularVolta(s); };
  E.desfazerPulo = function (s, id) { tirar(s.ciclo.pulados, id); E.recalcularVolta(s); };
  E.reestudar = function (s, id) { tirar(s.ciclo.pulados, id); if (s.ciclo.reestudar.indexOf(id) < 0) s.ciclo.reestudar.push(id); E.recalcularVolta(s); };
  E.adiantar = function (s, id) {
    tirar(s.ciclo.adiantados, id); s.ciclo.adiantados.unshift(id); tirar(s.ciclo.pulados, id);
    var v = s.ciclo.volta;
    if (v && v.itens.indexOf(id) < 0) {
      // entra na volta atual no lugar do último bloco ainda não feito
      var idx = -1;
      for (var i = v.itens.length - 1; i >= 0; i--) { var it = v.itens[i]; if (it !== 'rev' && it.indexOf('red') !== 0 && v.feitos.indexOf(it) < 0) { idx = i; break; } }
      if (idx >= 0) v.itens[idx] = id; else v.itens.splice(v.itens.length - 1, 0, id);
    }
    if (v) { var pos = v.itens.indexOf(id); var first = 0; while (first < v.itens.length && v.feitos.indexOf(v.itens[first]) >= 0) first++; if (pos > first) { v.itens.splice(pos, 1); v.itens.splice(first, 0, id); } }
  };

  /* ---------- caderno de erros (revisão espaçada: 3 e 7 dias) ---------- */
  E.addErro = function (s, missao, q) {
    s.erros[missao + ':' + q] = { m: missao, q: q, est: 0, prox: E.somarDias(E.hoje(), 3), c: E.hoje() };
  };
  E.errosDevidos = function (s) {
    var h = E.hoje();
    return Object.keys(s.erros).filter(function (k) { return s.erros[k].prox <= h; });
  };
  E.revisar = function (s, key, acertou) {
    var e = s.erros[key]; if (!e) return;
    if (acertou) { if (e.est >= 1) delete s.erros[key]; else { e.est = 1; e.prox = E.somarDias(E.hoje(), 7); } }
    else { e.est = 0; e.prox = E.somarDias(E.hoje(), 3); }
  };

  /* ---------- estatísticas ---------- */
  E.stats = function (s) {
    var ativos = E.materiasAtivas(s), total = 0, feitas = 0, por = {};
    M.areas.forEach(function (a) { por[a.id] = { ac: 0, tot: 0, feitas: 0, total: 0 }; });
    ativos.forEach(function (m) {
      m.assuntos.forEach(function (a) {
        total++; por[m.area].total++;
        var r = s.missoes[a.id];
        if (r && r.feita) { feitas++; por[m.area].feitas++; por[m.area].ac += r.primeira; por[m.area].tot += r.total; }
      });
    });
    return { total: total, feitas: feitas, porArea: por, erros: Object.keys(s.erros).length, devidos: E.errosDevidos(s).length };
  };

  /* ---------- código do aluno ---------- */
  E.hash = function (str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36).toUpperCase().slice(0, 5); };
  E.payload = function (s) {
    var m = {};
    Object.keys(s.missoes).forEach(function (k) { var r = s.missoes[k]; if (r.feita) m[k] = [r.primeira, r.melhor, r.total, r.min || 0, r.tent || 1]; });
    var p = s.perfil, v = s.ciclo.volta || { n: 0, itens: [], feitos: [] };
    return { v: 1, n: p.nome, l: p.lingua, d: p.dias, t: p.tempo, a: p.auto, e: p.enem || 0, x: s.teste || {},
      p: s.ciclo.pulados, r: s.ciclo.reestudar, ad: s.ciclo.adiantados, m: m,
      vn: v.n, vi: v.itens, vf: v.feitos, er: Object.keys(s.erros).length, ed: E.errosDevidos(s).length,
      rv: s.redacao.enviadas || 0, ts: Date.now() };
  };
  E.codificar = function (s) {
    var json = JSON.stringify(E.payload(s));
    var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return b64 + '.' + E.hash(json);
  };
  E.decodificar = function (code) {
    code = String(code || '').trim();
    var i = code.indexOf('#c='); if (i >= 0) code = code.slice(i + 3);
    var j = code.indexOf('c='); if (j === 0) code = code.slice(2);
    code = code.replace(/\s+/g, '');
    var parts = code.split('.');
    var b64 = parts[0].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var json = decodeURIComponent(escape(atob(b64)));
    var p = JSON.parse(json);
    return { p: p, ok: parts[1] === E.hash(json) };
  };
  E.estadoDePayload = function (p) {
    var s = E.novo();
    s.perfil = { nome: p.n, lingua: p.l, dias: p.d, tempo: p.t, auto: p.a || {}, enem: p.e || null };
    s.teste = p.x || {};
    s.ciclo.pulados = p.p || []; s.ciclo.reestudar = p.r || []; s.ciclo.adiantados = p.ad || [];
    Object.keys(p.m || {}).forEach(function (k) { var r = p.m[k]; s.missoes[k] = { feita: true, primeira: r[0], melhor: r[1], total: r[2], min: r[3], tent: r[4] }; });
    s.ciclo.volta = { n: p.vn, itens: p.vi || [], feitos: p.vf || [] };
    s.redacao.enviadas = p.rv || 0;
    return s;
  };

  /* ---------- textos ---------- */
  var TEMPO = { '40': '30 a 40 min por dia', '60': 'cerca de 1 hora por dia', '90': '1h30 ou mais por dia' };
  var AUTO = { 1: 'domino', 2: 'mais ou menos', 3: 'tenho dificuldade' };
  E.TEMPO = TEMPO; E.AUTO = AUTO;
  E.linkProfessor = function (s) {
    var code = E.codificar(s);
    var loc = window.location;
    if (/^https?:$/.test(loc.protocol)) {
      var base = loc.href.split('#')[0].replace(/[^\/]*$/, '');
      return { link: base + 'professor.html#c=' + code, code: code };
    }
    return { link: null, code: code };
  };
  E.textoPlano = function (s) {
    var p = s.perfil, pr = E.prioridades(s), v = s.ciclo.volta, est = E.estimativa(s), lk = E.linkProfessor(s);
    var L = [];
    L.push('📚 *Mentoria Promover ENEM — Meu plano*');
    L.push('👤 ' + (p.nome || '(sem nome)'));
    L.push('🌎 ' + (p.lingua === 'esp' ? 'Espanhol' : 'Inglês') + ' · 🗓️ ' + p.dias + ' dias/semana · ⏱ ' + TEMPO[p.tempo]);
    L.push('');
    L.push('*Prioridades*');
    pr.slice(0, 5).forEach(function (x, i) { L.push((i + 1) + '. ' + x.m.nome + ' — ' + x.pct + '%'); });
    L.push('');
    L.push('*Ciclo — volta ' + v.n + '*');
    v.itens.forEach(function (it) { var r = E.rotulo(it); L.push((v.feitos.indexOf(it) >= 0 ? '✅ ' : '⬜ ') + (r.materia ? r.materia + ' · ' : '') + r.titulo); });
    if (s.ciclo.pulados.length) L.push('⏭ Pulados: ' + s.ciclo.pulados.map(function (i) { return E.rotulo(i).titulo; }).join('; '));
    if (s.ciclo.reestudar.length) L.push('↻ Reestudar: ' + s.ciclo.reestudar.map(function (i) { return E.rotulo(i).titulo; }).join('; '));
    L.push('');
    L.push('🏁 Fim estimado do conteúdo: ' + E.br(est.fim) + ' (' + est.semanas + ' semanas)');
    L.push('');
    if (lk.link) L.push('🔎 Plano completo: ' + lk.link);
    else L.push('🔎 Código do aluno: ' + lk.code);
    L.push('Enviado em ' + E.agoraBR());
    return L.join('\n');
  };
  E.textoProgresso = function (s) {
    var p = s.perfil, st = E.stats(s), lk = E.linkProfessor(s), L = [];
    L.push('📈 *Mentoria Promover ENEM — Meu progresso*');
    L.push('👤 ' + (p.nome || '(sem nome)'));
    L.push('✅ Missões feitas: ' + st.feitas + ' de ' + st.total);
    L.push('');
    L.push('*Acertos na 1ª tentativa*');
    M.areas.forEach(function (a) {
      var x = st.porArea[a.id];
      if (x.total) L.push('• ' + a.curto + ': ' + (x.tot ? Math.round(100 * x.ac / x.tot) + '% (' + x.ac + '/' + x.tot + ')' : '—') + ' · ' + x.feitas + '/' + x.total + ' missões');
    });
    L.push('');
    var feitas = Object.keys(s.missoes).filter(function (k) { return s.missoes[k].feita; }).sort(function (a, b) { return (s.missoes[b].data || '').localeCompare(s.missoes[a].data || ''); });
    if (feitas.length) {
      L.push('*Últimas missões*');
      feitas.slice(0, 6).forEach(function (k) { var r = s.missoes[k], ro = E.rotulo(k); L.push('• ' + E.br(r.data) + ' ' + ro.materia + ' · ' + ro.titulo + ' — ' + r.primeira + '/' + r.total + (r.melhor > r.primeira ? ' (refez: ' + r.melhor + '/' + r.total + ')' : '') + (r.min ? ' · ⏱ ' + r.min + ' min' : '')); });
      L.push('');
    }
    L.push('📒 Caderno de erros: ' + st.erros + ' pendentes (' + st.devidos + ' para revisar hoje)');
    if (s.redacao.enviadas) L.push('📝 Redações enviadas: ' + s.redacao.enviadas);
    L.push('');
    if (lk.link) L.push('🔎 Detalhes: ' + lk.link);
    else L.push('🔎 Código do aluno: ' + lk.code);
    L.push('Enviado em ' + E.agoraBR());
    return L.join('\n');
  };
  E.whatsapp = function (texto) { return 'https://wa.me/' + M.whatsapp + '?text=' + encodeURIComponent(texto); };

  window.MOTOR = E;
})();
