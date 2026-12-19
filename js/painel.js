/* Painel, Meu ciclo e Biblioteca (filtros, selos de incidência/nível, fórmulas e pré-requisitos) */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;
  var filtroBib = 'todos';
  var buscaBib = '';
  var ACENTOS = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g');
  function normTxt(t) { return String(t || '').normalize('NFD').replace(ACENTOS, '').toLowerCase(); }

  function podeFora(it) { return it && it !== 'rev' && it !== 'red-livre'; }
  function btFora(id, cls) { return '<button class="' + (cls || 'btn peq sec2') + '" data-a="externo" data-id="' + id + '">Estudei por fora</button>'; }

  function seloIncNivel(a) {
    var niv = a.nivel || a.trilha || 1;
    var nomeNiv = (M.niveis && M.niveis[niv]) || (niv === 1 ? 'Base TRI' : niv === 2 ? 'Núcleo' : '780+');
    var clsNiv = niv === 1 ? 'base' : niv === 2 ? 'nucleo' : 'elite';
    var fogo = a.notaInc >= 9 ? '🔥 ' : '📊 ';
    var out = '';
    if (a.notaInc) out += '<span class="tag inc">' + fogo + a.notaInc + '/10</span> ';
    out += '<span class="tag ' + clsNiv + '">' + nomeNiv + '</span>';
    return out;
  }

  /* Aviso de pré-requisito pendente ao clicar em Adiantar */
  function adiantarComAviso(s, id, depois) {
    var pends = E.prereqsPendentes(s, id);
    if (!pends.length) {
      E.adiantar(s, id); A.salvar();
      A.toast('Assunto adiantado para a volta atual');
      return depois && depois();
    }
    var r = E.rotulo(id);
    var lista = pends.map(function (pid) {
      var rp = E.rotulo(pid);
      return '<li><b>' + A.esc(rp.titulo) + '</b> (' + A.esc(rp.materia) + ')</li>';
    }).join('');
    var prim = pends[0], rp0 = E.rotulo(prim);
    var box = A.modal(
      '<div class="olho">Pré-requisito recomendado</div>' +
      '<h2>Antes de "' + A.esc(r.titulo) + '"</h2>' +
      '<p class="mute">Este assunto costuma render muito mais depois de dominar:</p>' +
      '<ul style="padding-left:20px;margin:8px 0 14px">' + lista + '</ul>' +
      '<div class="acoes">' +
      '<button class="btn" id="adPre">Adiantar "' + A.esc(rp0.titulo) + '" primeiro</button>' +
      '<button class="btn sec2" id="adMesmo">Adiantar mesmo assim</button>' +
      '</div><div class="acoes"><button class="linkbtn" id="adCanc">Cancelar</button></div>'
    );
    box.querySelector('#adCanc').onclick = A.fecharModal;
    box.querySelector('#adPre').onclick = function () {
      E.adiantar(s, prim); A.salvar(); A.fecharModal();
      A.toast('Pré-requisito adiantado para esta volta');
      if (depois) depois();
    };
    box.querySelector('#adMesmo').onclick = function () {
      E.adiantar(s, id); A.salvar(); A.fecharModal();
      A.toast('Assunto adiantado para a volta atual');
      if (depois) depois();
    };
  }

  /* Modal "Fórmulas" por matéria: agrega abertura.formulas das missões publicadas da matéria */
  function abrirFormulas(mid) {
    var m = E.materia(mid); if (!m) return;
    var pubs = m.assuntos.filter(function (a) { return a.pub; });
    if (!pubs.length) return A.toast('As missões desta matéria ainda serão publicadas.');
    var box = A.modal('<div class="olho">Formulário · ' + A.esc(m.nome) + '</div><h2>Carregando fórmulas-chave…</h2><p class="mute">Reunindo os quadros das ' + pubs.length + ' missões publicadas.</p>');
    Promise.all(pubs.map(function (a) { return A.carregarMissao(a.id).catch(function () { return null; }); })).then(function (missoes) {
      if (!box.isConnected) return;
      var blocos = missoes.filter(function (mis) { return mis && mis.abertura && mis.abertura.formulas && mis.abertura.formulas.length; }).map(function (mis) {
        return '<div style="margin-top:16px"><h3 style="margin-bottom:6px">' + A.esc(mis.titulo) + '</h3><div class="formulas">' +
          mis.abertura.formulas.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') +
          '</div></div>';
      }).join('');
      box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><div class="olho">Formulário · ' + A.esc(m.nome) + '</div><h2 style="margin-bottom:0">Fórmulas e chaves rápidas</h2></div><button class="btn peq sec2" id="fFechar">Fechar</button></div>' +
        (blocos || '<p class="mute" style="margin-top:12px">Nenhuma fórmula cadastrada nas missões desta matéria.</p>');
      box.querySelector('#fFechar').onclick = A.fecharModal;
    });
  }

  A.views.painel = function () {
    var s = A.S; E.garantirVolta(s); A.salvar();
    var prox = E.proximo(s), st = E.stats(s), est = E.estimativa(s), v = s.ciclo.volta;
    var primeiro = s.perfil.nome.split(' ')[0];
    var cardProx;
    if (prox) {
      var r = E.rotulo(prox), href = prox === 'rev' ? '#/erros' : prox === 'red-livre' ? '#/redacao' : '#/missao/' + prox;
      var desc = prox === 'rev' ? (st.devidos ? st.devidos + ' questões para revisar hoje.' : 'Sem questões vencidas hoje: revise as Dicas do Prof das missões feitas.') :
        prox === 'red-livre' ? 'Escreva uma redação completa no papel e mande a foto para o professor.' : (r.num ? 'Assunto ' + r.num + ' · cerca de 35 minutos aqui, ou estude pela sua fonte e marque "Estudei por fora".' : '');
      cardProx = '<div class="card proximo" style="--c:' + r.cor + '"><div class="olho">Seu próximo bloco</div><div class="materia">' + A.esc(r.materia) + '</div><h2>' + A.esc(r.titulo) + '</h2><p class="mute">' + desc + '</p><div class="acoes"><a class="btn" href="' + href + '">Começar →</a>' + (podeFora(prox) ? btFora(prox, 'btn sec2') : '') + '<a class="btn sec2" href="#/ciclo">Ver a volta</a></div></div>';
    } else {
      cardProx = '<div class="card"><div class="olho">Seu próximo bloco</div><h2>Parabéns! Você concluiu todos os assuntos do mapa</h2><p class="mute">Mantenha os simulados, redações e revisões no caderno de erros em dia.</p><div class="acoes"><a class="btn" href="#/simulados">Abrir Simulados</a><a class="btn sec2" href="#/biblioteca">Abrir Biblioteca</a></div></div>';
    }
    var areas = M.areas.map(function (a) {
      var x = st.porArea[a.id]; if (!x.total) return '';
      var pct = x.tot ? Math.round(100 * x.ac / x.tot) : 0;
      return '<div class="area-linha"><b>' + a.curto + '</b><div class="barra" style="--c:' + a.cor + '"><i style="width:' + Math.round(100 * x.feitas / x.total) + '%"></i></div><span>' + x.feitas + '/' + x.total + (x.tot ? ' · ' + pct + '%' : '') + '</span></div>';
    }).join('');
    var diasEnem = E.diasParaEnem();
    var ritmo = E.alertaRitmo(s);
    var constancia = E.constanciaSemana(s);
    var simsOrd = (s.simulados || []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); });
    var ultSim = simsOrd.length ? simsOrd[simsOrd.length - 1] : null;
    var redsOrd = (s.redacao && s.redacao.historico ? s.redacao.historico : []).slice().sort(function (a, b) { return (a.data || '').localeCompare(b.data || ''); });
    var ultRed = redsOrd.length ? redsOrd[redsOrd.length - 1] : null;
    var meta = E.metaNota(s);
    var avisosHtml = A.avisoInApp();
    if (ritmo && ritmo.atrasado) {
      avisosHtml += '<div class="alerta-item warn"><b>⚠ Ritmo de estudo:</b> no ritmo atual o conteúdo termina <b>' + ritmo.semanas + ' semana(s) após</b> a data estimada do ENEM (' + E.br(ritmo.dataEnem) + '). Considere +1 bloco/dia em <a href="#/perfil"><b>Refazer questionário</b></a> ou priorize assuntos Base TRI.</div>';
    }
    if (E.precisaBackup(s)) {
      avisosHtml += '<div class="alerta-item"><b>💾 Lembrete de segurança:</b> faz tempo desde o seu último backup. <a href="#/enviar"><b>Salve um backup (.json)</b></a> para não perder seu progresso.</div>';
    }
    var cardRitmo = '<div class="grid g2 sec">' +
      '<div class="card"><h3>Constância desta semana</h3><p class="mute" style="font-size:.82rem;margin-top:-6px">' + constancia.feitosSemana + ' de ' + (s.perfil.dias || 5) + ' dias da meta semanal' + (constancia.sequencia >= 2 ? ' · 🔥 ' + constancia.sequencia + ' dias seguidos' : '') + '</p>' +
      '<div class="semana-bar">' + constancia.dias.map(function (d) {
        return '<div class="dia-dot' + (d.ok ? ' ok' : '') + (d.hoje ? ' hoje' : '') + '" title="' + E.br(d.iso) + '"><span>' + d.nome + '</span><span>' + (d.ok ? '✓' : '·') + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="card"><h3>Rumo à meta ' + meta + '+</h3>' +
      '<p style="margin:6px 0"><b>Último simulado:</b> ' + (ultSim ? ultSim.media + ' pts (' + (ultSim.media >= meta ? 'meta batida! 🎯' : 'faltam ' + (meta - ultSim.media) + ' pts') + ')' : '<span class="mute">nenhum registrado</span>') + '<br>' +
      '<b>Última redação:</b> ' + (ultRed ? ultRed.total + ' / 1000 (' + E.br(ultRed.data) + ')' : '<span class="mute">nenhuma corrigida ainda</span>') + '</p>' +
      '<div class="acoes" style="margin-top:10px"><a class="btn peq" href="#/simulados">⚡ Simulados & Retenção</a><a class="btn peq sec2" href="#/redacao">📝 Redação</a></div></div></div>';
    A.shell(
      '<section class="hero"><div><div class="olho">ENEM ' + M.enem.ano + (diasEnem ? ' · faltam ~' + diasEnem + ' dias' : '') + ' · Meta ' + meta + '+</div><h1>Olá, ' + A.esc(primeiro) + '! <span class="marca-texto">Volta ' + v.n + '</span> do seu ciclo.</h1>' +
      '<p class="mute" style="margin-top:-4px">O site organiza a ordem do que estudar e cuida da sua revisão. A teoria você pode aprender onde preferir (livro, aula, cursinho): é só registrar aqui o que concluiu.</p>' + cardProx + '</div>' + A.roda(s) + '</section>' +
      (avisosHtml ? '<div class="sec">' + avisosHtml + '</div>' : '') +
      '<div class="kpis"><div class="card kpi"><b>' + st.feitas + '<small style="font-size:1rem"> / ' + st.total + '</small></b><span>assuntos concluídos' + (st.externas ? ' · ' + st.externas + ' por fora' : '') + '</span></div>' +
      '<a class="card kpi" href="#/erros" style="text-decoration:none"><b>' + st.devidos + '</b><span>erros para revisar hoje (' + st.erros + ' no caderno)</span></a>' +
      '<div class="card kpi"><b>' + E.br(est.fim) + '</b><span>fim estimado do conteúdo · ' + est.semanas + ' semanas</span></div></div>' +
      cardRitmo +
      '<div class="grid g2 sec"><div class="card"><h3>Progresso por área</h3><p class="mute" style="font-size:.82rem;margin-top:-6px">assuntos concluídos · acertos na 1ª tentativa (só onde você fez as questões)</p>' + areas + '</div>' +
      '<div class="card"><h3>Mantenha o professor por dentro</h3><p class="mute">Mande o seu plano quando montar ou mudar o ciclo, e o progresso quando terminar uma volta.</p><div class="acoes"><a class="btn zap" href="#/enviar/progresso">💬 Enviar progresso</a><a class="btn sec2" href="#/enviar/plano">Enviar plano</a>' + (!A.ambiente().standalone ? '<button type="button" class="btn sec2" data-a="instalar">📲 Instalar no celular</button>' : '') + '</div></div></div>', '');
    A.app().onclick = function (e) {
      var inst = e.target.closest('[data-a=instalar]'); if (inst) return A.guiaInstalar();
      var b = e.target.closest('[data-a=externo]'); if (!b) return;
      A.estudeiFora(b.getAttribute('data-id'), A.views.painel);
    };
  };

  A.views.ciclo = function () {
    var s = A.S; E.garantirVolta(s); A.salvar();
    var v = s.ciclo.volta, pr = E.prioridades(s), est = E.estimativa(s);
    var fila = E.fila(s).filter(function (id) { return v.itens.indexOf(id) < 0; });
    var maxp = pr[0] ? pr[0].peso : 1;
    var prio = pr.map(function (x) { return '<div class="prio"><b>' + x.m.nome + '</b><div class="barra" style="--c:' + E.area(x.m.area).cor + '"><i style="width:' + Math.round(100 * x.peso / maxp) + '%"></i></div><span>' + x.pct + '%</span></div>'; }).join('');
    var lista = v.itens.map(function (it, i) {
      var feito = v.feitos.indexOf(it) >= 0;
      var extra = !feito && podeFora(it) ? '<div style="text-align:right;margin:-6px 0 12px">' + btFora(it, 'linkbtn') + '</div>' : '';
      return A.bloco(s, it, i) + extra;
    }).join('');
    var prox = fila.slice(0, 12).map(function (id, i) {
      var r = E.rotulo(id), pub = E.publicada(id);
      return '<div class="assunto"><span class="n">' + (v.itens.length + i + 1) + '</span><span class="t" style="color:' + r.cor + '">' + r.materia + ' <span style="color:var(--tinta)">· ' + A.esc(r.titulo) + '</span>' +
        '<br>' + (r.notaInc ? '<span class="tag inc">' + (r.notaInc >= 9 ? '🔥 ' : '📊 ') + r.notaInc + '/10</span> ' : '') +
        (pub ? '' : '<span class="tag breve">questões em breve · etapa ' + r.etapa + '</span>') +
        '</span><span class="bts"><button class="btn peq sec2" data-a="adiantar" data-id="' + id + '">Adiantar</button>' + btFora(id) + '</span></div>';
    }).join('');
    A.shell('<div class="sec"><div class="olho">Meu ciclo · Meta ' + E.metaNota(s) + '+</div><h1>Volta ' + v.n + ' · ' + v.feitos.length + ' de ' + v.itens.length + ' blocos</h1><p class="mute">Uma volta são os blocos de uma semana: ' + s.perfil.dias + ' dias × ' + E.blocosDia(s) + ' bloco(s) por dia, com 1 bloco de Redação e a revisão no fim. Estude cada bloco aqui ou pela sua fonte (livro, aula, cursinho) e toque em "Estudei por fora". Perdeu um dia? Continue de onde parou: o ciclo não acumula atraso.</p></div>' +
      '<div class="hero" style="margin-top:0"><div>' + lista + '</div>' + A.roda(s) + '</div>' +
      '<div class="grid g2 sec"><div class="card"><h3>Próximos na fila</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">"Adiantar" traz o assunto para esta volta. Já estudou por fora? Marque aqui e ele sai da fila. Para pular com teste ou reestudar, use a Biblioteca.</p>' + (prox || '<p class="mute">A fila acabou. Você chegou ao fim do conteúdo!</p>') + '</div>' +
      '<div class="card"><h3>Suas prioridades</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">Peso ajustado à sua meta (' + E.metaNota(s) + '+), dificuldade e últimos simulados.</p>' + prio + '<p class="mute" style="font-size:.84rem;margin-top:12px">Fim estimado do conteúdo: <b>' + E.br(est.fim) + '</b> (' + est.blocos + ' blocos restantes).</p>' +
      '<div class="acoes"><a class="btn peq sec2" href="#/perfil">Refazer questionário</a><a class="btn peq sec2" href="#/teste">Refazer teste</a></div></div></div>', 'ciclo');
    A.app().onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var id = b.getAttribute('data-id');
      if (b.getAttribute('data-a') === 'externo') { e.preventDefault(); return A.estudeiFora(id, A.views.ciclo); }
      if (b.getAttribute('data-a') === 'adiantar') return adiantarComAviso(s, id, A.views.ciclo);
    };
  };

  function passaFiltro(s, m, a) {
    if (buscaBib.trim()) {
      var q = normTxt(buscaBib.trim());
      if (normTxt(a.nome + ' ' + m.nome + ' ' + a.id).indexOf(q) < 0) return false;
    }
    if (filtroBib === 'liberados') return !!a.pub;
    if (filtroBib === 'pendentes') return E.pendente(s, a.id);
    if (filtroBib === 'base') return (a.nivel || a.trilha || 1) === 1;
    if (filtroBib === 'top') return (a.notaInc || 0) >= 9;
    return true;
  }

  A.views.biblioteca = function () {
    var s = A.S, v = s.ciclo.volta;
    var filtros = [
      ['todos', 'Todos'],
      ['liberados', 'Liberados'],
      ['pendentes', 'Pendentes'],
      ['base', 'Base TRI'],
      ['top', '🔥 Nota 9–10']
    ];
    var barraFiltros = '<div class="busca-bib"><input class="campo" id="buscaBib" type="search" value="' + A.esc(buscaBib) + '" placeholder="🔎 Buscar assunto ou matéria (ex.: logaritmo, Foucault, ecologia, pH)…">' +
      (buscaBib ? '<button type="button" class="btn peq sec2" id="limparBusca">Limpar</button>' : '') + '</div>' +
      '<div class="filtros">' + filtros.map(function (f) {
        return '<button type="button" class="filtro-btn' + (filtroBib === f[0] ? ' on' : '') + '" data-filtro="' + f[0] + '">' + f[1] + '</button>';
      }).join('') + '</div>';

    function renderLista() {
      var html = M.areas.map(function (ar) {
        var mats = E.materiasAtivas(s).filter(function (m) { return m.area === ar.id; });
        if (!mats.length) return '';
        var cards = mats.map(function (m) {
          var filtrados = m.assuntos.filter(function (a) { return passaFiltro(s, m, a); });
          if (!filtrados.length) return '';
          var feitas = m.assuntos.filter(function (a) { return E.feita(s, a.id); }).length;
          var temPub = m.assuntos.some(function (a) { return a.pub; });
          var ehExatas = m.id === 'mat' || m.id === 'fis' || m.id === 'qui';
          var btForm = temPub ? '<button type="button" class="btn peq sec2" data-a="formulas" data-id="' + m.id + '">' + (ehExatas ? '📐 Fórmulas' : '📌 Quadros') + '</button>' : '';
          return '<div class="card materia-card"><h3><span>' + m.nome + '</span><span style="display:flex;gap:6px;align-items:center">' + btForm + '<span class="tag">' + feitas + '/' + m.assuntos.length + '</span></span></h3>' + filtrados.map(function (a) {
            var idxOrig = m.assuntos.indexOf(a);
            var r = s.missoes[a.id], pul = s.ciclo.pulados.indexOf(a.id) >= 0, re = s.ciclo.reestudar.indexOf(a.id) >= 0, feita = E.feita(s, a.id);
            var tag = seloIncNivel(a);
            if (pul) tag += ' <span class="tag pulo">⏭ pulado</span>';
            else if (re) tag += ' <span class="tag re">↻ reestudar</span>';
            else if (feita) tag += ' <span class="tag ok">✓ ' + E.marcaFeita(r) + '</span>';
            else if (v && v.itens.indexOf(a.id) >= 0) tag += ' <span class="tag re">nesta volta</span>';
            if (!a.pub) tag += ' <span class="tag breve">questões em breve · etapa ' + (a.etapa || m.etapa) + '</span>';
            var bts = '<a class="btn peq" href="#/missao/' + a.id + '">Abrir</a>';
            if (E.pendente(s, a.id) && !pul) bts += btFora(a.id);
            if (a.pub && !feita && !pul) bts += '<button class="btn peq sec2" data-a="pular" data-id="' + a.id + '">Pular</button>';
            if (pul) bts += '<button class="btn peq sec2" data-a="despular" data-id="' + a.id + '">Voltar à fila</button>';
            if (feita && !re) bts += '<button class="btn peq sec2" data-a="reestudar" data-id="' + a.id + '">Reestudar</button>';
            if (!feita && !pul) bts += '<button class="btn peq sec2" data-a="adiantar" data-id="' + a.id + '">Adiantar</button>';
            return '<div class="assunto"><span class="n">' + (idxOrig + 1 < 10 ? '0' : '') + (idxOrig + 1) + '</span><span class="t">' + A.esc(a.nome) + '<br>' + tag + '</span><span class="bts">' + bts + '</span></div>';
          }).join('') + '</div>';
        }).filter(Boolean).join('');
        if (!cards) return '';
        return '<section class="sec area-sec" style="--c:' + ar.cor + '"><h2><i></i>' + ar.nome + '</h2><div class="grid g2">' + cards + '</div></section>';
      }).filter(Boolean).join('');
      return html || '<div class="card"><p class="mute">Nenhum assunto corresponde a esta busca ou filtro.</p></div>';
    }

    A.shell('<div class="sec"><div class="olho">Biblioteca</div><h1>Mapa completo do ENEM</h1>' +
      '<p class="mute">Siga o ciclo, estude por aqui ou marque o que já estudou por fora. Os selos mostram a incidência no Dossiê ENEM 2025 (nota 1 a 10) e o nível TRI de cada assunto.</p>' +
      barraFiltros + '</div><div id="bibLista">' + renderLista() + '</div>', 'biblioteca');

    var inpBusca = document.getElementById('buscaBib');
    if (inpBusca) {
      inpBusca.addEventListener('input', function () {
        buscaBib = inpBusca.value;
        var box = document.getElementById('bibLista');
        if (box) box.innerHTML = renderLista();
      });
    }
    var btLimpar = document.getElementById('limparBusca');
    if (btLimpar) btLimpar.onclick = function () { buscaBib = ''; A.views.biblioteca(); };

    A.app().onclick = function (e) {
      var fb = e.target.closest('[data-filtro]');
      if (fb) { filtroBib = fb.getAttribute('data-filtro'); return A.views.biblioteca(); }
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a'), id = b.getAttribute('data-id');
      if (a === 'formulas') return abrirFormulas(id);
      if (a === 'externo') return A.estudeiFora(id, A.views.biblioteca);
      if (a === 'pular') return testePulo(id);
      if (a === 'adiantar') return adiantarComAviso(s, id, A.views.biblioteca);
      if (a === 'despular') { E.desfazerPulo(s, id); A.toast('Assunto de volta à fila'); }
      if (a === 'reestudar') { E.reestudar(s, id); A.toast('Assunto marcado para reestudar'); }
      A.salvar(); A.views.biblioteca();
    };
  };

  /* Pular com teste: 2 questões do assunto. Acertou as duas, sai da fila. */
  function testePulo(id) {
    A.carregarMissao(id).then(function (mis) {
      var n = Math.min(2, (mis.praticar || []).length);
      if (!n) return A.toast('Este assunto ainda não tem questões para o teste.');
      var qs = mis.praticar.slice().sort(function () { return Math.random() - .5; }).slice(0, n), i = 0, acertos = 0;
      var box = A.modal('<div class="olho">Pular com teste · ' + A.esc(mis.titulo) + '</div><h2>Mostre que você já sabe</h2><p class="mute">Acerte as ' + n + ' questões e o assunto sai do seu ciclo.</p><div id="pq"></div><div id="pn"></div><div class="acoes"><button class="linkbtn" id="pc">Cancelar</button></div>');
      box.querySelector('#pc').onclick = A.fecharModal;
      function tela() {
        A.questao(box.querySelector('#pq'), qs[i], { rotulo: (i + 1) + ' de ' + n, semComentario: false }, function (ok) {
          if (ok) acertos++;
          box.querySelector('#pn').innerHTML = '<div class="acoes"><button class="btn" id="pnx">' + (i + 1 < n ? 'Próxima →' : 'Ver resultado') + '</button></div>';
          box.querySelector('#pnx').onclick = function () { i++; box.querySelector('#pn').innerHTML = ''; if (i < n) tela(); else fim(); };
        });
      }
      function fim() {
        if (acertos === n) {
          E.pular(A.S, id); A.salvar();
          box.innerHTML = '<div class="resultado"><div class="grande">' + n + '/' + n + ' ✓</div><h2>Assunto pulado</h2><p class="mute">Ele saiu do seu ciclo. Se mudar de ideia, use "Voltar à fila" na Biblioteca.</p><div class="acoes" style="justify-content:center"><button class="btn" id="ok">Fechar</button></div></div>';
          A.confete();
        } else {
          box.innerHTML = '<div class="resultado"><div class="grande">' + acertos + '/' + n + '</div><h2>Melhor estudar este assunto</h2><p class="mute">Ele continua no seu ciclo. Que tal adiantá-lo para esta volta?</p><div class="acoes" style="justify-content:center"><button class="btn" id="adi">Adiantar</button><button class="btn sec2" id="ok">Fechar</button></div></div>';
          box.querySelector('#adi').onclick = function () { E.adiantar(A.S, id); A.salvar(); A.fecharModal(); A.views.biblioteca(); A.toast('Assunto adiantado'); };
        }
        box.querySelector('#ok').onclick = function () { A.fecharModal(); A.views.biblioteca(); };
      }
      tela();
    }).catch(function () { A.toast('Não foi possível abrir este assunto agora.'); });
  }
})();
