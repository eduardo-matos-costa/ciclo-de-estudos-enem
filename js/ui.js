/* Utilidades de interface compartilhadas */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR;
  var A = window.APP = { views: {} };

  A.S = E.load();
  A.salvar = function () { E.save(A.S); };
  A.app = function () { return document.getElementById('app'); };
  A.esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  A.go = function (h) { if (location.hash === '#' + h) A.router(); else location.hash = h; };
  A.topo = function () { window.scrollTo(0, 0); };

  /* ilustrações por área (SVG próprio) */
  A.ICON = {
    mat: '<svg viewBox="0 0 120 120" class="flutua"><circle cx="60" cy="60" r="46" fill="#fff" stroke="#1D2A44" stroke-width="4"/><path d="M60 60 L60 14 A46 46 0 0 1 103 44 Z" fill="#3D5A98" stroke="#1D2A44" stroke-width="4"/><path d="M60 60 L103 44 A46 46 0 0 1 86 98 Z" fill="#FFD23F" stroke="#1D2A44" stroke-width="4"/><text x="40" y="78" font-size="22" font-weight="800" fill="#1D2A44" font-family="sans-serif">x²</text></svg>',
    nat: '<svg viewBox="0 0 120 120" class="flutua"><ellipse cx="60" cy="60" rx="48" ry="18" fill="none" stroke="#2A9D8F" stroke-width="4"/><ellipse cx="60" cy="60" rx="48" ry="18" fill="none" stroke="#1D2A44" stroke-width="4" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="48" ry="18" fill="none" stroke="#2A9D8F" stroke-width="4" transform="rotate(120 60 60)"/><circle cx="60" cy="60" r="11" fill="#FFD23F" stroke="#1D2A44" stroke-width="4"/></svg>',
    hum: '<svg viewBox="0 0 120 120" class="flutua"><circle cx="60" cy="60" r="44" fill="#fff" stroke="#1D2A44" stroke-width="4"/><path d="M30 46c10-6 18 4 28-2s14-12 26-4M24 70c12 4 20-6 32 0s20 8 38-2" fill="none" stroke="#E8A33D" stroke-width="6" stroke-linecap="round"/><path d="M60 16v88M16 60h88" stroke="#1D2A44" stroke-width="2" opacity=".35"/></svg>',
    ling: '<svg viewBox="0 0 120 120" class="flutua"><path d="M18 30h44v62H18z" fill="#fff" stroke="#1D2A44" stroke-width="4"/><path d="M62 30h40v62H62z" fill="#FBF7EF" stroke="#1D2A44" stroke-width="4"/><path d="M28 46h24M28 58h24M28 70h18M72 46h20M72 58h20" stroke="#E4572E" stroke-width="4" stroke-linecap="round"/><path d="M78 6h34v22H90l-8 8v-8h-4z" fill="#FFD23F" stroke="#1D2A44" stroke-width="3"/></svg>',
    red: '<svg viewBox="0 0 120 120" class="flutua"><rect x="22" y="14" width="64" height="88" rx="6" fill="#fff" stroke="#1D2A44" stroke-width="4"/><path d="M34 34h40M34 48h40M34 62h28M34 76h34" stroke="#8E5BB5" stroke-width="4" stroke-linecap="round"/><path d="M98 30l8 8-36 36-12 4 4-12z" fill="#FFD23F" stroke="#1D2A44" stroke-width="4" stroke-linejoin="round"/></svg>',
    inicio: '<svg viewBox="0 0 160 160" class="ilus flutua"><circle cx="80" cy="80" r="62" fill="#FFD23F" stroke="#1D2A44" stroke-width="4"/><circle cx="80" cy="80" r="40" fill="#fff" stroke="#1D2A44" stroke-width="4"/><circle cx="80" cy="80" r="18" fill="#E4572E" stroke="#1D2A44" stroke-width="4"/><path d="M80 80l52-52" stroke="#1D2A44" stroke-width="6" stroke-linecap="round"/><path d="M126 22l14-2-2 14-10 2z" fill="#3D5A98" stroke="#1D2A44" stroke-width="3"/></svg>'
  };
  A.iconeArea = function (area) { return A.ICON[area] || A.ICON.inicio; };

  /* casca com topo e navegação */
  A.shell = function (html, ativo) {
    var it = [['', 'Início', '🏠'], ['ciclo', 'Meu ciclo', '🔄'], ['biblioteca', 'Biblioteca', '📚'], ['erros', 'Erros', '📒'], ['redacao', 'Redação', '📝']];
    var nav = it.map(function (x) { return '<a href="#/' + x[0] + '" class="' + (ativo === x[0] ? 'on' : '') + '">' + x[2] + ' <span class="txt">' + x[1] + '</span></a>'; }).join('');
    nav += '<a href="#/enviar" class="zap">💬 <span class="txt">Enviar</span></a>';
    A.app().innerHTML = '<header class="topo"><div class="wrap"><a class="marca" href="#/"><small>Mentoria Educacional</small><b><em>Promover</em> ENEM</b></a><nav class="nav">' + nav + '</nav></div></header><main class="wrap">' + html + '<p class="rodape">Mentoria Educacional Promover · ENEM ' + M.enem.ano + ' · Seu progresso fica salvo só neste aparelho.</p></main>';
    A.topo();
  };

  /* modal e toast */
  A.modal = function (html) {
    A.fecharModal();
    var d = document.createElement('div');
    d.className = 'modal-fundo'; d.id = 'modal';
    d.innerHTML = '<div class="modal card">' + html + '</div>';
    d.addEventListener('click', function (e) { if (e.target === d) A.fecharModal(); });
    document.body.appendChild(d);
    return d.firstChild;
  };
  A.fecharModal = function () { var m = document.getElementById('modal'); if (m) m.remove(); };
  A.toast = function (t) {
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = t;
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600);
  };
  A.confete = function () {
    var cores = ['#FFD23F', '#E4572E', '#2A9D8F', '#3D5A98', '#8E5BB5', '#2BA36B'];
    for (var i = 0; i < 70; i++) {
      var c = document.createElement('i'); c.className = 'confete';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = cores[i % cores.length];
      c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's';
      c.style.animationDelay = (Math.random() * .4) + 's';
      c.style.borderRadius = i % 3 ? '2px' : '50%';
      document.body.appendChild(c);
      (function (el) { setTimeout(function () { el.remove(); }, 4200); })(c);
    }
  };

  /* roda do ciclo */
  A.roda = function (s) {
    var v = s.ciclo.volta; if (!v) return '';
    var n = v.itens.length, R = 46, cx = 60, cy = 60, gap = n > 1 ? 0.06 : 0, out = '';
    var atual = E.proximo(s);
    v.itens.forEach(function (it, i) {
      var a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + gap / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - gap / 2;
      var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      var r = E.rotulo(it), feito = v.feitos.indexOf(it) >= 0, disp = E.disponivel(it);
      var op = feito ? 1 : (disp ? 0.32 : 0.12);
      out += '<path class="seg' + (it === atual ? ' atual' : '') + '" d="M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + '" fill="none" stroke="' + r.cor + '" stroke-width="13" stroke-linecap="butt" opacity="' + op + '"><title>' + A.esc(r.materia + ' · ' + r.titulo) + '</title></path>';
    });
    out = '<circle cx="60" cy="60" r="' + (R + 9) + '" fill="#fff" stroke="#1D2A44" stroke-width="2.5"/><circle cx="60" cy="60" r="' + (R - 9) + '" fill="#FBF7EF" stroke="#1D2A44" stroke-width="2.5"/>' + out;
    return '<div class="roda-wrap"><svg viewBox="0 0 120 120" aria-label="Roda do ciclo">' + out + '</svg><div class="roda-centro"><b>' + v.feitos.length + '/' + n + '</b><span>volta ' + v.n + '</span></div></div>';
  };

  /* bloco de lista (assunto sem questões publicadas também abre: lá dá para marcar "Estudei por fora") */
  A.bloco = function (s, it, i, extra) {
    var v = s.ciclo.volta, r = E.rotulo(it), feito = v && v.feitos.indexOf(it) >= 0, disp = E.disponivel(it), agora = it === E.proximo(s);
    var href = it === 'rev' ? '#/erros' : it === 'red-livre' ? '#/redacao' : '#/missao/' + it;
    var reg = s.missoes[it], porFora = reg && reg.feita && !reg.total;
    var tag = feito ? '<span class="tag ok">✓ ' + (porFora ? 'por fora' : 'feito') + '</span>' : !disp ? '<span class="tag breve">questões em breve · etapa ' + r.etapa + '</span>' : agora ? '<span class="tag re">agora</span>' : '';
    var cls = 'bloco' + (feito ? ' feito' : '') + (!disp ? ' breve' : '') + (agora ? ' agora' : '');
    return '<a class="' + cls + '" style="--c:' + r.cor + '" href="' + href + '"><span class="num">' + (feito ? '✓' : (i + 1)) + '</span><span class="info"><small>' + A.esc(r.materia) + '</small><b>' + A.esc(r.titulo) + '</b></span>' + tag + (extra || '') + '</a>';
  };

  /* "Estudei por fora": marca o assunto como concluído no ciclo, com a fonte opcional.
     depois(): chamado para redesenhar a tela de onde o aluno veio. */
  A.FONTES = ['Livro/Apostila', 'Videoaula', 'Cursinho/Aula', 'Outro'];
  A.estudeiFora = function (id, depois) {
    var x = E.assunto(id); if (!x) return;
    var pub = !!x.a.pub;
    var box = A.modal('<div class="olho">Estudei por fora · ' + A.esc(x.m.nome) + '</div><h2>' + A.esc(x.a.nome) + '</h2>' +
      '<p class="mute">Estudou este assunto no livro, na apostila, numa videoaula ou no cursinho? Marque aqui para o ciclo seguir em frente. A teoria e as questões do site continuam abertas para quando você quiser revisar.</p>' +
      '<label class="olho" for="exFonte" style="display:block;margin-top:14px">Onde você estudou? (opcional)</label>' +
      '<div class="acoes" style="margin-top:8px">' + A.FONTES.map(function (f) { return '<button class="btn peq sec2" data-f="' + f + '">' + f + '</button>'; }).join('') + '</div>' +
      '<input class="campo" id="exFonte" maxlength="40" placeholder="ou escreva (ex.: apostila do cursinho)" style="margin-top:10px;font-size:1rem">' +
      '<div class="acoes"><button class="btn" id="exOk">✓ Marcar como concluído agora</button>' +
      (pub ? '<button class="btn sec2" id="exQ">Ir direto para as questões →</button>' : '') + '</div>' +
      (pub ? '<p class="mute" style="font-size:.82rem;margin-top:10px">"Ir direto para as questões" pula a teoria e abre o Praticar. Ao terminar, o assunto conta como concluído e os acertos entram no seu progresso.</p>'
           : '<p class="mute" style="font-size:.82rem;margin-top:10px">As questões deste assunto entram no site na etapa ' + (x.a.etapa || x.m.etapa) + '. Depois que elas saírem, você pode praticar quando quiser.</p>') +
      '<div class="acoes"><button class="linkbtn" id="exC">Cancelar</button></div>');
    var campo = box.querySelector('#exFonte');
    Array.prototype.forEach.call(box.querySelectorAll('[data-f]'), function (b) {
      b.onclick = function () {
        Array.prototype.forEach.call(box.querySelectorAll('[data-f]'), function (o) { o.classList.toggle('sec2', o !== b); });
        var f = b.getAttribute('data-f');
        if (f === 'Outro') { campo.value = ''; campo.focus(); } else campo.value = f;
      };
    });
    box.querySelector('#exC').onclick = A.fecharModal;
    box.querySelector('#exOk').onclick = function () {
      E.concluirExterno(A.S, id, { fonte: campo.value }); A.salvar(); A.fecharModal();
      A.toast('✓ Marcado como estudado por fora');
      if (depois) depois();
    };
    var q = box.querySelector('#exQ');
    if (q) q.onclick = function () {
      A.abrirEm = { id: id, etapa: 'praticar', fonte: campo.value.trim() };
      A.fecharModal();
      A.go('/missao/' + id);
    };
  };

  /* carregar missão */
  window.MISSOES = window.MISSOES || {};
  A.carregarMissao = function (id) {
    return new Promise(function (ok, erro) {
      if (window.MISSOES[id]) return ok(window.MISSOES[id]);
      var sc = document.createElement('script'), fim = false;
      sc.src = 'missoes/' + id + '.js?v=' + M.versao;
      sc.onload = function () { fim = true; window.MISSOES[id] ? ok(window.MISSOES[id]) : erro(new Error('vazio')); };
      sc.onerror = function () { fim = true; sc.remove(); erro(new Error('não encontrada')); };
      setTimeout(function () { if (!fim && !window.MISSOES[id]) { sc.remove(); erro(new Error('tempo esgotado: verifique a internet e abra de novo')); } }, 15000);
      document.head.appendChild(sc);
    });
  };

  /* questão interativa: chama onFim(acertou, letra) depois da verificação */
  A.questao = function (el, q, opts, onFim) {
    opts = opts || {};
    var letras = Object.keys(q.alternativas), escolha = null, travada = false;
    el.innerHTML = '<div class="q">' + (q.ano ? '<div class="ano">' + A.esc(q.ano) + (opts.rotulo ? ' · ' + A.esc(opts.rotulo) : '') + '</div>' : '') +
      '<div class="enun">' + q.enunciado + '</div><div class="alts">' +
      letras.map(function (l) { return '<button class="alt" data-l="' + l + '"><span class="l">' + l + '</span><span>' + q.alternativas[l] + '</span></button>'; }).join('') +
      '</div><div class="acoes"><button class="btn verif" disabled>Verificar resposta</button></div><div class="fb"></div></div>';
    var bts = el.querySelectorAll('.alt'), verif = el.querySelector('.verif');
    Array.prototype.forEach.call(bts, function (b) {
      b.addEventListener('click', function () {
        if (travada) return;
        escolha = b.getAttribute('data-l');
        Array.prototype.forEach.call(bts, function (x) { x.classList.toggle('sel', x === b); });
        verif.disabled = false;
      });
    });
    verif.addEventListener('click', function () {
      if (!escolha || travada) return;
      travada = true;
      var ok = escolha === q.correta;
      Array.prototype.forEach.call(bts, function (x) {
        x.disabled = true; var l = x.getAttribute('data-l');
        if (l === q.correta) x.classList.add('certa');
        else if (l === escolha) x.classList.add('errada');
      });
      verif.parentNode.remove();
      if (!opts.semComentario) {
        el.querySelector('.fb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ Acertou!' : '✕ Quase lá — resposta correta: ' + q.correta) + '</b>' + (q.comentario ? '<span>' + q.comentario + '</span>' : '') + '</div>';
      }
      onFim && onFim(ok, escolha);
    });
  };
})();
