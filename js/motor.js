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
    return E.migrar({ perfil: null, teste: {}, ciclo: { pulados: [], reestudar: [], adiantados: [], volta: null }, missoes: {}, erros: {}, redacao: { enviadas: 0 }, envios: {}, criado: Date.now() });
  };
  E.MOTIVOS = { conteudo: 'Faltou conteúdo', interpretacao: 'Interpretação', desatencao: 'Desatenção/conta', tempo: 'Faltou tempo' };
  /* Schema v2: completa campos novos sem apagar nada do aluno já salvo. */
  E.migrar = function (s) {
    if (!s || typeof s !== 'object') return s;
    s.teste = s.teste || {};
    s.ciclo = s.ciclo || {};
    ['pulados', 'reestudar', 'adiantados'].forEach(function (k) { if (!Array.isArray(s.ciclo[k])) s.ciclo[k] = []; });
    if (s.ciclo.volta === undefined) s.ciclo.volta = null;
    s.missoes = s.missoes || {};
    s.erros = s.erros || {};
    s.envios = s.envios || {};
    if (s.perfil && !s.perfil.metaNota) s.perfil.metaNota = 780;
    s.redacao = Object.assign({ enviadas: 0, metaSemanal: 1, metaNota: 920, historico: [] }, s.redacao || {});
    if (!Array.isArray(s.redacao.historico)) s.redacao.historico = [];
    if (!Array.isArray(s.simulados)) s.simulados = [];
    if (!Array.isArray(s.diasEstudo)) s.diasEstudo = [];
    if (s.ultimoBackup === undefined) s.ultimoBackup = null;
    s.motivos = Object.assign({ conteudo: 0, interpretacao: 0, desatencao: 0, tempo: 0 }, s.motivos || {});
    s.versaoSchema = 2;
    return s;
  };
  E.registrarEstudo = function (s) {
    if (!s) return;
    s.diasEstudo = s.diasEstudo || [];
    var h = E.hoje();
    if (s.diasEstudo.indexOf(h) < 0) s.diasEstudo.push(h);
    if (s.diasEstudo.length > 90) s.diasEstudo = s.diasEstudo.slice(-90);
  };
  E.constanciaSemana = function (s) {
    var set = {}; (s.diasEstudo || []).forEach(function (d) { set[d] = 1; });
    var hoje = new Date();
    var dow = (hoje.getDay() + 6) % 7; // 0=Seg .. 6=Dom
    var seg = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - dow);
    var nomes = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    var dias = [], feitosSemana = 0, hojeIso = E.hoje();
    for (var i = 0; i < 7; i++) {
      var d = new Date(seg.getFullYear(), seg.getMonth(), seg.getDate() + i);
      var iso = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      var ok = !!set[iso];
      if (ok) feitosSemana++;
      dias.push({ nome: nomes[i], iso: iso, ok: ok, hoje: iso === hojeIso });
    }
    var seq = 0, cur = hojeIso;
    if (!set[cur]) cur = E.somarDias(cur, -1);
    while (set[cur]) { seq++; cur = E.somarDias(cur, -1); }
    return { dias: dias, feitosSemana: feitosSemana, sequencia: seq };
  };
  E.diasEntre = function (isoA, isoB) {
    if (!isoA || !isoB) return null;
    var a = isoA.split('-'), b = isoB.split('-');
    var da = new Date(+a[0], +a[1] - 1, +a[2]), db = new Date(+b[0], +b[1] - 1, +b[2]);
    return Math.round((db - da) / 86400000);
  };
  E.diasParaEnem = function () {
    if (!M.enem || !M.enem.data) return null;
    var d = E.diasEntre(E.hoje(), M.enem.data);
    return d != null && d > 0 ? d : null;
  };
  E.alertaRitmo = function (s) {
    if (!M.enem || !M.enem.data) return null;
    var est = E.estimativa(s);
    if (!est.blocos) return null;
    var diff = E.diasEntre(M.enem.data, est.fim);
    if (diff > 0) {
      var semAtraso = Math.ceil(diff / 7);
      return { atrasado: true, semanas: semAtraso, fim: est.fim, dataEnem: M.enem.data };
    }
    return { atrasado: false, folgaSemanas: Math.floor(-diff / 7), fim: est.fim, dataEnem: M.enem.data };
  };
  E.precisaBackup = function (s) {
    var st = E.stats(s);
    if (st.feitas < 3 && !(s.simulados && s.simulados.length)) return false;
    if (!s.ultimoBackup) return true;
    var d = E.diasEntre(s.ultimoBackup, E.hoje());
    return d != null && d >= 14;
  };
  E.load = function () {
    try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.ciclo ? E.migrar(s) : null; } catch (e) { return null; }
  };
  E.save = function (s) { s.atualizado = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  /* ---------- backup em arquivo .json ---------- */
  E.exportarBackup = function (s) {
    var ACENTOS = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g');
    var nome = ((s.perfil && s.perfil.nome) || 'aluno').normalize('NFD').replace(ACENTOS, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
    s.ultimoBackup = E.hoje(); E.save(s);
    var conteudo = JSON.stringify({ app: 'promover_enem', versaoSchema: 2, exportado: new Date().toISOString(), dados: s }, null, 1);
    var blob = new Blob([conteudo], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'promover-enem-' + (nome || 'aluno') + '-' + E.hoje() + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
  };
  /* Devolve o estado restaurado ou lança um erro com mensagem para o aluno. */
  E.importarBackup = function (jsonStr) {
    var obj;
    try { obj = JSON.parse(jsonStr); } catch (e) { throw new Error('O arquivo não é um backup válido.'); }
    var s = obj && obj.app === 'promover_enem' ? obj.dados : obj;
    if (!s || typeof s !== 'object' || !s.ciclo || !s.perfil) throw new Error('Este arquivo não parece ser um backup da Mentoria Promover.');
    s = E.migrar(s);
    E.save(s);
    return s;
  };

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
  E.disponivel = function (item) { return item === 'rev' || item === 'red-livre' || !!E.assunto(item); };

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
    var ar = E.area(areaId), f = (ar && ar.faixasEnem) || [500, 650, 750];
    if (n < f[0]) return 1.3; if (n < f[1]) return 1.1; if (n < f[2]) return 0.95; return 0.8;
  };
  /* Quanto pior o desempenho nos últimos 3 simulados, mais a área sobe na prioridade. */
  E.fatorLacunaSimulado = function (s, areaId) {
    var sims = (s.simulados || []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); }).slice(-3);
    var vals = [];
    sims.forEach(function (x) {
      if (areaId === 'red') { if (x.notas && x.notas.red != null && x.notas.red !== '') vals.push(+x.notas.red / 1000); }
      else if (x.acertos && x.acertos[areaId] != null && x.acertos[areaId] !== '') vals.push(+x.acertos[areaId] / 45);
    });
    if (!vals.length) return 1;
    var acc = vals.reduce(function (p, c) { return p + c; }, 0) / vals.length;
    return Math.max(0.8, Math.min(1.35, 1.35 - 0.65 * acc));
  };
  E.metaNota = function (s) { return (s.perfil && +s.perfil.metaNota) || 780; };
  E.pesoArea = function (s, areaId) { var ar = E.area(areaId); return E.metaNota(s) >= 720 && ar.pesoTRI ? ar.pesoTRI : ar.peso; };
  E.pesoMateria = function (s, m) { return E.pesoArea(s, m.area) * m.parte * E.dificuldade(s, m.id) * E.fatorEnem(s, m.area) * E.fatorLacunaSimulado(s, m.area); };

  /* Estimativa de nota TRI a partir dos acertos (interpolação linear em medianas aproximadas).
     É só uma referência: se o aluno tiver a nota oficial, ela vale mais. */
  var TRI = {
    ling: [[0, 300], [15, 480], [25, 565], [35, 635], [40, 683], [45, 794]],
    hum:  [[0, 320], [15, 500], [25, 590], [35, 685], [40, 747], [45, 830]],
    nat:  [[0, 320], [15, 515], [25, 625], [35, 730], [40, 790], [45, 865]],
    mat:  [[0, 340], [15, 585], [25, 715], [35, 830], [40, 910], [45, 980]]
  };
  E.estimarTRI = function (areaId, acertos) {
    var t = TRI[areaId]; if (!t || acertos == null || acertos === '') return null;
    var x = Math.max(0, Math.min(45, +acertos));
    for (var i = 1; i < t.length; i++) {
      if (x <= t[i][0]) { var a = t[i - 1], b = t[i]; return Math.round(a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); }
    }
    return t[t.length - 1][1];
  };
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

  /* ---------- níveis, trilhas e pré-requisitos ---------- */
  var MODULARES = { bio: 1, geo: 1, his: 1, fil: 1, soc: 1, por: 1 };
  E.nivel = function (id) { var x = E.assunto(id); return (x && (x.a.nivel || x.a.trilha)) || 1; };
  E.trilha = E.nivel;
  E.fatorNivel = function (nivel) { return ({ 1: 1.25, 2: 1.0, 3: 0.8 })[nivel] || 1; };
  E.prereqs = function (id) { var x = E.assunto(id); return (x && x.a.prereqs) || []; };
  /* Pré-requisito resolvido = concluído (no site ou por fora) ou pulado. */
  E.prereqsOk = function (s, id) {
    return E.prereqs(id).every(function (p) { return E.feita(s, p) || s.ciclo.pulados.indexOf(p) >= 0; });
  };
  E.prereqsPendentes = function (s, id) {
    return E.prereqs(id).filter(function (p) { return !(E.feita(s, p) || s.ciclo.pulados.indexOf(p) >= 0); });
  };
  /* Ordena os assuntos de uma matéria:
     - Matérias modulares (bio, geo, his, fil, soc, por): nivel crescente (1→2→3), desempate por inc decrescente.
     - Demais matérias: nivel crescente mantendo a sequência pedagógica do mapa.
     Sempre respeita pré-requisitos presentes na fila (e dá preferência a quem tem prereqsOk). */
  function ordenarMateria(s, m, ids) {
    var pos = {}, inc = {}, niv = {};
    ids.forEach(function (id, i) {
      var x = E.assunto(id);
      pos[id] = i;
      inc[id] = (x && x.a.inc != null) ? x.a.inc : 0;
      niv[id] = (x && (x.a.nivel || x.a.trilha)) || 1;
    });
    var modular = !!MODULARES[m.id];
    var resto = ids.slice().sort(function (a, b) {
      if (niv[a] !== niv[b]) return niv[a] - niv[b];
      if (modular && inc[a] !== inc[b]) return inc[b] - inc[a];
      return pos[a] - pos[b];
    });
    var out = [], colocado = {};
    while (resto.length) {
      var k = -1;
      for (var i = 0; i < resto.length; i++) {
        var id = resto[i];
        var livreFila = E.prereqs(id).every(function (p) { return colocado[p] || pos[p] == null; });
        var livreGeral = E.prereqs(id).every(function (p) { return colocado[p] || E.feita(s, p) || s.ciclo.pulados.indexOf(p) >= 0; });
        if (livreFila && livreGeral) { k = i; break; }
      }
      if (k < 0) {
        for (var j = 0; j < resto.length; j++) {
          var id2 = resto[j];
          if (E.prereqs(id2).every(function (p) { return colocado[p] || pos[p] == null; })) { k = j; break; }
        }
      }
      if (k < 0) k = 0;
      var pick = resto.splice(k, 1)[0];
      colocado[pick] = true; out.push(pick);
    }
    return out;
  }

  /* Fila do ciclo (sem Redação): calcula o passo pelo próximo assunto da ponta ANTES de escolher,
     pondera por incidência e nível (Base TRI → Núcleo → 780+) e aplica fator anti-repetição de área (× 1.15).
     Assuntos adiantados têm prioridade absoluta. */
  E.fila = function (s, opts) {
    opts = opts || {};
    var ad = s.ciclo.adiantados;
    var listas = E.materiasAtivas(s).filter(function (m) { return m.area !== 'red'; }).map(function (m) {
      var ids = m.assuntos.map(function (a) { return a.id; }).filter(function (id) { return E.pendente(s, id) && (!opts.apenasPublicados || E.publicada(id)); });
      ids = ordenarMateria(s, m, ids);
      var adm = ad.filter(function (id) { return ids.indexOf(id) >= 0; });
      ids = adm.concat(ids.filter(function (id) { return adm.indexOf(id) < 0; }));
      return { m: m, ids: ids, pass: 0, peso: E.pesoMateria(s, m) };
    });
    function calcStep(l) {
      var prox = E.assunto(l.ids[0]).a;
      var niv = prox.nivel || prox.trilha || 1;
      return 1 / (l.peso * E.incNorm(l.m, prox) * E.fatorNivel(niv));
    }
    var out = [], ultimaArea = null;
    for (var guard = 0; guard < 1000; guard++) {
      var vivos = listas.filter(function (l) { return l.ids.length; });
      if (!vivos.length) break;
      var pick = null;
      for (var k = 0; k < ad.length && !pick; k++) {
        for (var v = 0; v < vivos.length; v++) if (vivos[v].ids[0] === ad[k]) { pick = vivos[v]; break; }
      }
      if (!pick) {
        var haOutraArea = vivos.some(function (l) { return l.m.area !== ultimaArea; });
        vivos.sort(function (x, y) {
          var sx = (x.pass + calcStep(x)) * (haOutraArea && x.m.area === ultimaArea ? 1.15 : 1);
          var sy = (y.pass + calcStep(y)) * (haOutraArea && y.m.area === ultimaArea ? 1.15 : 1);
          return (sx - sy) || (y.peso - x.peso);
        });
        pick = vivos[0];
      }
      var stp = calcStep(pick);
      var id = pick.ids.shift();
      out.push(id);
      pick.pass += stp;
      ultimaArea = pick.m.area;
    }
    return out;
  };
  E.filaRed = function (s, opts) {
    opts = opts || {};
    var m = E.materia('red');
    var ad = s.ciclo.adiantados;
    var ids = m.assuntos.map(function (a) { return a.id; }).filter(function (id) { return E.pendente(s, id) && (!opts.apenasPublicados || E.publicada(id)); });
    var adm = ad.filter(function (id) { return ids.indexOf(id) >= 0; });
    return adm.concat(ids.filter(function (id) { return adm.indexOf(id) < 0; }));
  };

  /* Uma volta = blocos de uma semana: matérias pela fila, 1 bloco de Redação no meio e a revisão no fim.
     Prioriza assuntos já publicados; se sobrarem vagas na semana, completa com os demais pendentes
     (que podem ser concluídos via "Estudei por fora"). */
  E.montarItens = function (s, manter) {
    manter = manter || [];
    var size = E.blocosSemana(s);
    var filaPub = E.fila(s, { apenasPublicados: true }).filter(function (id) { return manter.indexOf(id) < 0; });
    var filaTodas = E.fila(s).filter(function (id) { return manter.indexOf(id) < 0 && filaPub.indexOf(id) < 0; });
    var fila = filaPub.concat(filaTodas);
    var red = E.filaRed(s, { apenasPublicados: true }).filter(function (id) { return manter.indexOf(id) < 0; });
    var temRed = manter.some(function (i) { return i.indexOf('red') === 0; });
    var base = manter.filter(function (i) { return i !== 'rev'; });
    var slots = size - base.length - 1 - (temRed ? 0 : 1);
    var corpo = fila.slice(0, Math.max(0, slots));
    if (!temRed) corpo.splice(Math.floor(corpo.length / 2), 0, red[0] || 'red-livre');
    return base.concat(corpo).concat(['rev']);
  };
  /* Todos os itens do ciclo podem ser concluídos (publicados ou via "Estudei por fora"). */
  E.voltaCompleta = function (v) { return v.itens.every(function (i) { return v.feitos.indexOf(i) >= 0 || !E.disponivel(i); }); };
  E.garantirVolta = function (s) {
    var v = s.ciclo.volta;
    if (!v) { s.ciclo.volta = { n: 1, inicio: E.hoje(), itens: E.montarItens(s), feitos: [] }; return; }
    var invalidos = v.itens.some(function (i) { return v.feitos.indexOf(i) < 0 && !E.disponivel(i); });
    if (invalidos && !E._recalculando) { E._recalculando = true; try { E.recalcularVolta(s); } finally { E._recalculando = false; } v = s.ciclo.volta; }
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
    return {
      titulo: x.a.nome, materia: x.m.nome, cor: E.area(x.m.area).cor, area: x.m.area,
      num: pad(x.i + 1), etapa: x.a.etapa || x.m.etapa,
      nivel: x.a.nivel || x.a.trilha || 1, trilha: x.a.nivel || x.a.trilha || 1,
      notaInc: x.a.notaInc || null, inc: x.a.inc != null ? x.a.inc : null, pub: !!x.a.pub
    };
  };

  /* ---------- ações ---------- */
  function tirar(arr, id) { var i = arr.indexOf(id); if (i >= 0) arr.splice(i, 1); }
  /* Se o aluno tinha marcado "Estudei por fora" e depois faz as questões, os números entram
     normalmente (a 1ª tentativa é a primeira vez que ele faz as questões) e a marca "externo" fica. */
  E.concluirMissao = function (s, id, acertos, total, min) {
    var r = s.missoes[id] || { tent: 0 };
    if (r.primeira == null || !r.total) r.primeira = acertos;
    r.melhor = Math.max(r.melhor || 0, acertos);
    r.total = total; r.tent = (r.tent || 0) + 1; r.feita = true; r.data = E.hoje(); r.min = min;
    s.missoes[id] = r;
    tirar(s.ciclo.reestudar, id); tirar(s.ciclo.adiantados, id); tirar(s.ciclo.pulados, id);
    E.marcarFeito(s, id);
    E.registrarEstudo(s);
    var x = E.assunto(id);
    if (x && x.m.area === 'red') E.marcarFeito(s, 'red-livre');
    E.garantirVolta(s);
  };
  /* "Estudei por fora": conclui o assunto no ciclo sem passar pela teoria nem pelas questões do site.
     Vale também para assuntos ainda não publicados. Se o aluno já tinha feito as questões antes
     (ex.: estava em "Reestudar"), os números antigos são mantidos. */
  E.concluirExterno = function (s, id, opts) {
    var x = E.assunto(id); if (!x) return;
    var velho = s.missoes[id], fonte = String((opts && opts.fonte) || '').trim().slice(0, 40);
    if (velho && velho.total) {
      velho.feita = true; velho.externo = true; velho.fonte = fonte || velho.fonte || ''; velho.data = E.hoje();
    } else {
      s.missoes[id] = { feita: true, externo: true, fonte: fonte, primeira: null, melhor: null, total: 0, tent: 0, data: E.hoje(), min: 0 };
    }
    tirar(s.ciclo.reestudar, id); tirar(s.ciclo.adiantados, id); tirar(s.ciclo.pulados, id);
    E.marcarFeito(s, id);
    E.registrarEstudo(s);
    if (x.m.area === 'red') E.marcarFeito(s, 'red-livre');
    E.garantirVolta(s);
  };
  /* Marca de conclusão para mostrar na tela: nunca "null/0". */
  E.marcaFeita = function (r) {
    if (!r || !r.feita) return '';
    if (!r.total) return 'por fora';
    return r.primeira + '/' + r.total + (r.externo ? ' · por fora' : '');
  };
  E.pular = function (s, id) { if (s.ciclo.pulados.indexOf(id) < 0) s.ciclo.pulados.push(id); tirar(s.ciclo.reestudar, id); tirar(s.ciclo.adiantados, id); E.recalcularVolta(s); };
  E.desfazerPulo = function (s, id) { tirar(s.ciclo.pulados, id); E.recalcularVolta(s); };
  E.reestudar = function (s, id) { tirar(s.ciclo.pulados, id); if (s.ciclo.reestudar.indexOf(id) < 0) s.ciclo.reestudar.push(id); E.recalcularVolta(s); };
  E.adiantar = function (s, id) {
    tirar(s.ciclo.adiantados, id); s.ciclo.adiantados.unshift(id); tirar(s.ciclo.pulados, id);
    var v = s.ciclo.volta;
    if (!E.disponivel(id)) return;
    if (v && v.itens.indexOf(id) < 0) {
      // entra na volta atual no lugar do último bloco ainda não feito
      var idx = -1;
      for (var i = v.itens.length - 1; i >= 0; i--) { var it = v.itens[i]; if (it !== 'rev' && it.indexOf('red') !== 0 && v.feitos.indexOf(it) < 0) { idx = i; break; } }
      if (idx >= 0) v.itens[idx] = id; else v.itens.splice(v.itens.length - 1, 0, id);
    }
    if (v) { var pos = v.itens.indexOf(id); var first = 0; while (first < v.itens.length && v.feitos.indexOf(v.itens[first]) >= 0) first++; if (pos > first) { v.itens.splice(pos, 1); v.itens.splice(first, 0, id); } }
  };

  /* ---------- caderno de erros (revisão espaçada: 3 → 7 → 21 → 45 dias) ---------- */
  var INTERVALOS_REV = [3, 7, 21, 45];
  E.INTERVALOS_REV = INTERVALOS_REV;
  E.addErro = function (s, missao, q, motivo) {
    var key = missao + ':' + q, velho = s.erros[key];
    s.erros[key] = { m: missao, q: q, est: 0, prox: E.somarDias(E.hoje(), INTERVALOS_REV[0]), c: (velho && velho.c) || E.hoje(), mt: (velho && velho.mt) || null };
    if (motivo) E.motivoErro(s, missao, q, motivo);
  };
  /* Registra por que o aluno errou. Conta no resumo mesmo depois que a questão sai do caderno. */
  E.motivoErro = function (s, missao, q, motivo) {
    if (!E.MOTIVOS[motivo]) return;
    var e = s.erros[missao + ':' + q];
    s.motivos = s.motivos || {};
    if (e && e.mt && e.mt !== motivo && s.motivos[e.mt] > 0) s.motivos[e.mt]--;
    if (!e || e.mt !== motivo) s.motivos[motivo] = (s.motivos[motivo] || 0) + 1;
    if (e) e.mt = motivo;
  };
  E.errosDevidos = function (s) {
    var h = E.hoje();
    return Object.keys(s.erros).filter(function (k) { return s.erros[k].prox <= h; });
  };
  E.revisar = function (s, key, acertou) {
    var e = s.erros[key]; if (!e) return;
    if (acertou) {
      if (e.est >= INTERVALOS_REV.length - 1) delete s.erros[key];
      else { e.est++; e.prox = E.somarDias(E.hoje(), INTERVALOS_REV[e.est]); }
    } else { e.est = 0; e.prox = E.somarDias(E.hoje(), INTERVALOS_REV[0]); }
  };

  /* ---------- estatísticas ---------- */
  E.stats = function (s) {
    var ativos = E.materiasAtivas(s), total = 0, feitas = 0, externas = 0, por = {};
    M.areas.forEach(function (a) { por[a.id] = { ac: 0, tot: 0, feitas: 0, total: 0, externas: 0 }; });
    ativos.forEach(function (m) {
      m.assuntos.forEach(function (a) {
        total++; por[m.area].total++;
        var r = s.missoes[a.id];
        if (r && r.feita) {
          feitas++; por[m.area].feitas++;
          // acertos só contam quando o aluno fez as questões do site
          if (r.total > 0 && r.primeira != null) { por[m.area].ac += +r.primeira; por[m.area].tot += +r.total; }
          else { externas++; por[m.area].externas++; }
        }
      });
    });
    return { total: total, feitas: feitas, externas: externas, porArea: por, erros: Object.keys(s.erros).length, devidos: E.errosDevidos(s).length };
  };

  /* ---------- código do aluno (payload v3 ultra-compacto, retrocompatível com v1/v2) ---------- */
  function listaIdsMapa() {
    var out = [];
    M.materias.forEach(function (m) { m.assuntos.forEach(function (a) { out.push(a.id); }); });
    return out;
  }
  E.hash = function (str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36).toUpperCase().slice(0, 5); };
  E.payload = function (s) {
    var ids = listaIdsMapa(), idxOf = {};
    ids.forEach(function (id, i) { idxOf[id] = i; });
    var encId = function (id) { return idxOf[id] != null ? idxOf[id] : id; };
    var m = [];
    // [idx, 1ª, melhor, total, min, tent, (fonte|1 se externo)]
    Object.keys(s.missoes).forEach(function (k) {
      var r = s.missoes[k]; if (!r.feita) return;
      var arr = [encId(k), r.primeira == null ? null : r.primeira, r.melhor == null ? null : r.melhor, r.total || 0, r.min || 0, r.tent != null ? r.tent : 1];
      if (r.externo) arr.push(r.fonte ? String(r.fonte).slice(0, 20) : 1);
      m.push(arr);
    });
    var p = s.perfil, v = s.ciclo.volta || { n: 0, itens: [], feitos: [] };
    var out = {
      v: 3, n: p.nome, l: p.lingua, d: p.dias, t: p.tempo, a: p.auto, e: p.enem || 0, mn: p.metaNota || 780, x: s.teste || {},
      p: s.ciclo.pulados.map(encId), r: s.ciclo.reestudar.map(encId), ad: s.ciclo.adiantados.map(encId), m: m,
      vn: v.n, vi: v.itens.map(encId), vf: v.feitos.map(encId), er: Object.keys(s.erros).length, ed: E.errosDevidos(s).length,
      rv: s.redacao.enviadas || 0, ts: Date.now()
    };
    var sims = (s.simulados || []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); }).slice(-4);
    if (sims.length) {
      out.sm = sims.map(function (x) {
        var ac = x.acertos || {}, nt = x.notas || {};
        return [x.data || '', String(x.nome || '').slice(0, 36), x.tipo || 'completo', x.media || 0,
          [ac.ling != null ? ac.ling : null, ac.hum != null ? ac.hum : null, ac.nat != null ? ac.nat : null, ac.mat != null ? ac.mat : null],
          [nt.ling != null ? nt.ling : null, nt.hum != null ? nt.hum : null, nt.nat != null ? nt.nat : null, nt.mat != null ? nt.mat : null, nt.red != null ? nt.red : null]];
      });
    }
    var reds = (s.redacao && s.redacao.historico ? s.redacao.historico : []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); }).slice(-4);
    if (reds.length) {
      out.rh = reds.map(function (x) { return [x.data || '', String(x.tema || '').slice(0, 36), x.total || 0, x.c1 || 0, x.c2 || 0, x.c3 || 0, x.c4 || 0, x.c5 || 0]; });
    }
    var mot = s.motivos || {};
    var em = [mot.conteudo || 0, mot.interpretacao || 0, mot.desatencao || 0, mot.tempo || 0];
    if (em[0] + em[1] + em[2] + em[3] > 0) out.em = em;
    return out;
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
    var ids = listaIdsMapa();
    var decId = function (x) { return typeof x === 'number' && ids[x] ? ids[x] : x; };
    var s = E.novo();
    s.perfil = { nome: p.n, lingua: p.l, dias: p.d, tempo: p.t, auto: p.a || {}, enem: p.e || null, metaNota: p.mn || 780 };
    s.teste = p.x || {};
    s.ciclo.pulados = (p.p || []).map(decId); s.ciclo.reestudar = (p.r || []).map(decId); s.ciclo.adiantados = (p.ad || []).map(decId);
    if (Array.isArray(p.m)) {
      p.m.forEach(function (r) {
        if (!Array.isArray(r)) return;
        var k = decId(r[0]);
        var o = { feita: true, primeira: r[1], melhor: r[2], total: r[3] || 0, min: r[4], tent: r[5] };
        if (r.length > 6 && r[6]) { o.externo = true; o.fonte = typeof r[6] === 'string' ? r[6] : ''; }
        s.missoes[k] = o;
      });
    } else {
      Object.keys(p.m || {}).forEach(function (k) {
        var r = p.m[k]; if (!Array.isArray(r)) return;
        var o = { feita: true, primeira: r[0], melhor: r[1], total: r[2] || 0, min: r[3], tent: r[4] };
        if (r.length > 5 && r[5]) { o.externo = true; o.fonte = typeof r[5] === 'string' ? r[5] : ''; }
        s.missoes[k] = o;
      });
    }
    s.ciclo.volta = { n: p.vn || 1, itens: (p.vi || []).map(decId), feitos: (p.vf || []).map(decId) };
    s.redacao.enviadas = p.rv || 0;
    if (Array.isArray(p.sm)) {
      s.simulados = p.sm.map(function (x, i) {
        var ac = x[4] || [], nt = x[5] || [];
        return {
          id: 'p-sim-' + i, data: x[0], nome: x[1], tipo: x[2] || 'completo', media: x[3] || 0,
          acertos: { ling: ac[0], hum: ac[1], nat: ac[2], mat: ac[3] },
          notas: { ling: nt[0], hum: nt[1], nat: nt[2], mat: nt[3], red: nt[4] }
        };
      });
    }
    if (Array.isArray(p.rh)) {
      s.redacao.historico = p.rh.map(function (x, i) {
        return { id: 'p-red-' + i, data: x[0], tema: x[1], total: x[2] || 0, c1: x[3] || 0, c2: x[4] || 0, c3: x[5] || 0, c4: x[6] || 0, c5: x[7] || 0 };
      });
    }
    if (Array.isArray(p.em)) {
      s.motivos = { conteudo: p.em[0] || 0, interpretacao: p.em[1] || 0, desatencao: p.em[2] || 0, tempo: p.em[3] || 0 };
    }
    return E.migrar(s);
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
    L.push('🌎 ' + (p.lingua === 'esp' ? 'Espanhol' : 'Inglês') + ' · 🎯 Meta ' + E.metaNota(s) + '+ · 🗓️ ' + p.dias + ' dias/semana · ⏱ ' + TEMPO[p.tempo]);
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
    L.push('✅ Assuntos concluídos: ' + st.feitas + ' de ' + st.total + (st.externas ? ' (' + st.externas + ' estudados por fora)' : ''));
    L.push('');
    L.push('*Acertos na 1ª tentativa* (só conta onde fez as questões)');
    M.areas.forEach(function (a) {
      var x = st.porArea[a.id];
      if (x.total) L.push('• ' + a.curto + ': ' + (x.tot ? Math.round(100 * x.ac / x.tot) + '% (' + x.ac + '/' + x.tot + ')' : '—') + ' · ' + x.feitas + '/' + x.total + ' assuntos');
    });
    L.push('');
    var feitas = Object.keys(s.missoes).filter(function (k) { return s.missoes[k].feita; }).sort(function (a, b) { return (s.missoes[b].data || '').localeCompare(s.missoes[a].data || ''); });
    if (feitas.length) {
      L.push('*Últimas missões*');
      feitas.slice(0, 6).forEach(function (k) {
        var r = s.missoes[k], ro = E.rotulo(k), res;
        if (!r.total) res = 'estudo externo' + (r.fonte ? ' (' + r.fonte + ')' : '');
        else res = r.primeira + '/' + r.total + (r.melhor > r.primeira ? ' (refez: ' + r.melhor + '/' + r.total + ')' : '') + (r.externo ? ' · estudou por fora' + (r.fonte ? ' (' + r.fonte + ')' : '') : '') + (r.min ? ' · ⏱ ' + r.min + ' min' : '');
        L.push('• ' + E.br(r.data) + ' ' + ro.materia + ' · ' + ro.titulo + ' — ' + res);
      });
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
