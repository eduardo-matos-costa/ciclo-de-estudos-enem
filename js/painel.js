/* Painel, Meu ciclo e Biblioteca */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;

  A.views.painel = function () {
    var s = A.S; E.garantirVolta(s); A.salvar();
    var prox = E.proximo(s), st = E.stats(s), est = E.estimativa(s), v = s.ciclo.volta;
    var primeiro = s.perfil.nome.split(' ')[0];
    var cardProx;
    if (prox) {
      var r = E.rotulo(prox), href = prox === 'rev' ? '#/erros' : prox === 'red-livre' ? '#/redacao' : '#/missao/' + prox;
      var desc = prox === 'rev' ? (st.devidos ? st.devidos + ' questões para revisar hoje.' : 'Sem questões vencidas hoje: revise as Dicas do Prof das missões feitas.') :
        prox === 'red-livre' ? 'Escreva uma redação completa no papel e mande a foto para o professor.' : (r.num ? 'Assunto ' + r.num + ' · cerca de 35 minutos' : '');
      cardProx = '<div class="card proximo" style="--c:' + r.cor + '"><div class="olho">Seu próximo bloco</div><div class="materia">' + A.esc(r.materia) + '</div><h2>' + A.esc(r.titulo) + '</h2><p class="mute">' + desc + '</p><div class="acoes"><a class="btn" href="' + href + '">Começar →</a><a class="btn sec2" href="#/ciclo">Ver a volta</a></div></div>';
    } else {
      cardProx = '<div class="card"><div class="olho">Seu próximo bloco</div><h2>Os próximos blocos ainda estão sendo publicados</h2><p class="mute">Enquanto isso, abra qualquer assunto já liberado na Biblioteca ou revise o caderno de erros.</p><div class="acoes"><a class="btn" href="#/biblioteca">Abrir a Biblioteca</a></div></div>';
    }
    var areas = M.areas.map(function (a) {
      var x = st.porArea[a.id]; if (!x.total) return '';
      var pct = x.tot ? Math.round(100 * x.ac / x.tot) : 0;
      return '<div class="area-linha"><b>' + a.curto + '</b><div class="barra" style="--c:' + a.cor + '"><i style="width:' + Math.round(100 * x.feitas / x.total) + '%"></i></div><span>' + x.feitas + '/' + x.total + (x.tot ? ' · ' + pct + '%' : '') + '</span></div>';
    }).join('');
    A.shell(
      '<section class="hero"><div><div class="olho">ENEM ' + M.enem.ano + ' · data a confirmar pelo INEP</div><h1>Olá, ' + A.esc(primeiro) + '! <span class="marca-texto">Volta ' + v.n + '</span> do seu ciclo.</h1>' + cardProx + '</div>' + A.roda(s) + '</section>' +
      '<div class="kpis"><div class="card kpi"><b>' + st.feitas + '<small style="font-size:1rem"> / ' + st.total + '</small></b><span>missões feitas</span></div>' +
      '<a class="card kpi" href="#/erros" style="text-decoration:none"><b>' + st.devidos + '</b><span>erros para revisar hoje (' + st.erros + ' no caderno)</span></a>' +
      '<div class="card kpi"><b>' + E.br(est.fim) + '</b><span>fim estimado do conteúdo · ' + est.semanas + ' semanas</span></div></div>' +
      '<div class="grid g2 sec"><div class="card"><h3>Progresso por área</h3><p class="mute" style="font-size:.82rem;margin-top:-6px">missões feitas · acertos na 1ª tentativa</p>' + areas + '</div>' +
      '<div class="card"><h3>Mantenha o professor por dentro</h3><p class="mute">Mande o seu plano quando montar ou mudar o ciclo, e o progresso quando terminar uma volta.</p><div class="acoes"><a class="btn zap" href="#/enviar/progresso">💬 Enviar progresso</a><a class="btn sec2" href="#/enviar/plano">Enviar plano</a></div></div></div>', '');
  };

  A.views.ciclo = function () {
    var s = A.S; E.garantirVolta(s); A.salvar();
    var v = s.ciclo.volta, pr = E.prioridades(s), est = E.estimativa(s);
    var fila = E.fila(s).filter(function (id) { return v.itens.indexOf(id) < 0; });
    var maxp = pr[0] ? pr[0].peso : 1;
    var prio = pr.map(function (x) { return '<div class="prio"><b>' + x.m.nome + '</b><div class="barra" style="--c:' + E.area(x.m.area).cor + '"><i style="width:' + Math.round(100 * x.peso / maxp) + '%"></i></div><span>' + x.pct + '%</span></div>'; }).join('');
    var lista = v.itens.map(function (it, i) { return A.bloco(s, it, i); }).join('');
    var prox = fila.slice(0, 12).map(function (id, i) {
      var r = E.rotulo(id), pub = E.publicada(id);
      return '<div class="assunto"><span class="n">' + (v.itens.length + i + 1) + '</span><span class="t" style="color:' + r.cor + '">' + r.materia + ' <span style="color:var(--tinta)">· ' + A.esc(r.titulo) + '</span></span><span class="bts">' + (pub ? '' : '<span class="tag breve">etapa ' + r.etapa + '</span>') + '<button class="btn peq sec2" data-a="adiantar" data-id="' + id + '">Adiantar</button></span></div>';
    }).join('');
    A.shell('<div class="sec"><div class="olho">Meu ciclo</div><h1>Volta ' + v.n + ' · ' + v.feitos.length + ' de ' + v.itens.length + ' blocos</h1><p class="mute">Uma volta são os blocos de uma semana: ' + s.perfil.dias + ' dias × ' + E.blocosDia(s) + ' bloco(s) por dia, com 1 bloco de Redação e a revisão no fim. Perdeu um dia? Continue de onde parou: o ciclo não acumula atraso.</p></div>' +
      '<div class="hero" style="margin-top:0"><div>' + lista + '</div>' + A.roda(s) + '</div>' +
      '<div class="grid g2 sec"><div class="card"><h3>Próximos na fila</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">Toque em "Adiantar" para estudar um assunto antes. Para pular ou reestudar, use a Biblioteca.</p>' + (prox || '<p class="mute">A fila acabou. Você chegou ao fim do conteúdo!</p>') + '</div>' +
      '<div class="card"><h3>Suas prioridades</h3><p class="mute" style="font-size:.84rem;margin-top:-6px">Peso igual ao do ENEM por área, ajustado pela sua dificuldade.</p>' + prio + '<p class="mute" style="font-size:.84rem;margin-top:12px">Fim estimado do conteúdo: <b>' + E.br(est.fim) + '</b> (' + est.blocos + ' blocos restantes).</p>' +
      '<div class="acoes"><a class="btn peq sec2" href="#/perfil">Refazer questionário</a><a class="btn peq sec2" href="#/teste">Refazer teste</a></div></div></div>', 'ciclo');
    A.app().onclick = function (e) {
      var b = e.target.closest('[data-a=adiantar]'); if (!b) return;
      E.adiantar(s, b.getAttribute('data-id')); A.salvar(); A.toast('Assunto adiantado para a volta atual'); A.views.ciclo();
    };
  };

  A.views.biblioteca = function () {
    var s = A.S, v = s.ciclo.volta;
    var html = M.areas.map(function (ar) {
      var mats = E.materiasAtivas(s).filter(function (m) { return m.area === ar.id; });
      if (!mats.length) return '';
      return '<section class="sec area-sec" style="--c:' + ar.cor + '"><h2><i></i>' + ar.nome + '</h2><div class="grid g2">' + mats.map(function (m) {
        var feitas = m.assuntos.filter(function (a) { return E.feita(s, a.id); }).length;
        return '<div class="card materia-card"><h3><span>' + m.nome + '</span><span class="tag">' + feitas + '/' + m.assuntos.length + '</span></h3>' + m.assuntos.map(function (a, i) {
          var r = s.missoes[a.id], pul = s.ciclo.pulados.indexOf(a.id) >= 0, re = s.ciclo.reestudar.indexOf(a.id) >= 0, feita = E.feita(s, a.id);
          var tag = !a.pub ? '<span class="tag breve">em breve · etapa ' + m.etapa + '</span>' : pul ? '<span class="tag pulo">⏭ pulado</span>' : re ? '<span class="tag re">↻ reestudar</span>' : feita ? '<span class="tag ok">✓ ' + r.primeira + '/' + r.total + '</span>' : (v && v.itens.indexOf(a.id) >= 0 ? '<span class="tag re">nesta volta</span>' : '');
          var bts = '';
          if (a.pub) {
            bts += '<a class="btn peq" href="#/missao/' + a.id + '">Abrir</a>';
            if (!feita && !pul) bts += '<button class="btn peq sec2" data-a="pular" data-id="' + a.id + '">Pular</button>';
            if (pul) bts += '<button class="btn peq sec2" data-a="despular" data-id="' + a.id + '">Voltar à fila</button>';
            if (feita && !re) bts += '<button class="btn peq sec2" data-a="reestudar" data-id="' + a.id + '">Reestudar</button>';
          }
          if (!feita && !pul) bts += '<button class="btn peq sec2" data-a="adiantar" data-id="' + a.id + '">Adiantar</button>';
          return '<div class="assunto"><span class="n">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><span class="t">' + A.esc(a.nome) + '<br>' + tag + '</span><span class="bts">' + bts + '</span></div>';
        }).join('') + '</div>';
      }).join('') + '</div></section>';
    }).join('');
    A.shell('<div class="sec"><div class="olho">Biblioteca</div><h1>Todo o conteúdo, aberto desde o primeiro dia</h1><p class="mute">O ciclo sugere a ordem, mas você pode estudar qualquer assunto publicado. Tudo o que fizer aqui conta no seu progresso.</p></div>' + html, 'biblioteca');
    A.app().onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a'), id = b.getAttribute('data-id');
      if (a === 'pular') return testePulo(id);
      if (a === 'despular') { E.desfazerPulo(s, id); A.toast('Assunto de volta à fila'); }
      if (a === 'reestudar') { E.reestudar(s, id); A.toast('Assunto marcado para reestudar'); }
      if (a === 'adiantar') { E.adiantar(s, id); A.toast('Assunto adiantado para a volta atual'); }
      A.salvar(); A.views.biblioteca();
    };
  };

  /* Pular com teste: 2 questões do assunto. Acertou as duas, sai da fila. */
  function testePulo(id) {
    A.carregarMissao(id).then(function (mis) {
      var qs = mis.praticar.slice().sort(function () { return Math.random() - .5; }).slice(0, 2), i = 0, acertos = 0;
      var box = A.modal('<div class="olho">Pular com teste · ' + A.esc(mis.titulo) + '</div><h2>Mostre que você já sabe</h2><p class="mute">Acerte as 2 questões e o assunto sai do seu ciclo.</p><div id="pq"></div><div id="pn"></div><div class="acoes"><button class="linkbtn" id="pc">Cancelar</button></div>');
      box.querySelector('#pc').onclick = A.fecharModal;
      function tela() {
        A.questao(box.querySelector('#pq'), qs[i], { rotulo: (i + 1) + ' de 2', semComentario: false }, function (ok) {
          if (ok) acertos++;
          box.querySelector('#pn').innerHTML = '<div class="acoes"><button class="btn" id="pnx">' + (i === 0 ? 'Próxima →' : 'Ver resultado') + '</button></div>';
          box.querySelector('#pnx').onclick = function () { i++; box.querySelector('#pn').innerHTML = ''; if (i < 2) tela(); else fim(); };
        });
      }
      function fim() {
        if (acertos === 2) {
          E.pular(A.S, id); A.salvar();
          box.innerHTML = '<div class="resultado"><div class="grande">2/2 ✓</div><h2>Assunto pulado</h2><p class="mute">Ele saiu do seu ciclo. Se mudar de ideia, use "Voltar à fila" na Biblioteca.</p><div class="acoes" style="justify-content:center"><button class="btn" id="ok">Fechar</button></div></div>';
          A.confete();
        } else {
          box.innerHTML = '<div class="resultado"><div class="grande">' + acertos + '/2</div><h2>Melhor estudar este assunto</h2><p class="mute">Ele continua no seu ciclo. Que tal adiantá-lo para esta volta?</p><div class="acoes" style="justify-content:center"><button class="btn" id="adi">Adiantar</button><button class="btn sec2" id="ok">Fechar</button></div></div>';
          box.querySelector('#adi').onclick = function () { E.adiantar(A.S, id); A.salvar(); A.fecharModal(); A.views.biblioteca(); A.toast('Assunto adiantado'); };
        }
        box.querySelector('#ok').onclick = function () { A.fecharModal(); A.views.biblioteca(); };
      }
      tela();
    }).catch(function () { A.toast('Não foi possível abrir este assunto agora.'); });
  }
})();
