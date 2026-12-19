/* Redação v2 (metas, C1-C5, gráfico), envio pelo WhatsApp + backup JSON e roteador */
(function () {
  'use strict';
  var M = window.MAPA, E = window.MOTOR, A = window.APP;
  var redChart = null;

  var CHECK = [
    ['Tema', ['Resumi a proposta numa frase só, com sujeito, verbo e recorte.', 'Todas as peças do tema aparecem no texto (não só o assunto amplo).']],
    ['Introdução', ['Contextualizei, apresentei o recorte e uma tese clara.', 'Anunciei os dois argumentos que vou desenvolver.']],
    ['Desenvolvimento', [
      'Cada parágrafo tem uma ideia só.',
      'Trouxe repertório que eu entendo e expliquei como ele se liga ao tema.',
      'Evitei "repertório de bolso" (citação genérica decorada): conectei a referência de forma produtiva ao argumento.',
      'Interpretei os dados em vez de só citar.',
      'Cada parágrafo fecha retomando a tese.'
    ]],
    ['Proposta de intervenção', ['Ação: o que deve ser feito, com verbo de comando.', 'Agente: quem faz, com nome preciso (ex.: Ministério da Educação).', 'Meio: como fazer.', 'Efeito: o que muda, na última frase.', 'Detalhamento de algum dos elementos.', 'A proposta resolve o problema que eu discuti, e respeita os direitos humanos.']],
    ['O que zera a redação', ['Não fugi do tema nem do tipo dissertativo-argumentativo.', 'Escrevi mais de 7 linhas (trechos copiados da prova não contam).', 'Não coloquei nome, assinatura ou desenho fora do lugar.']]
  ];

  var REPERT = [
    ['Constituição de 1988 · art. 5º e art. 6º', 'Igualdade e direitos sociais (educação, saúde, moradia). Mostre a distância entre o que a lei garante e a realidade.'],
    ['Declaração Universal dos Direitos Humanos (1948)', 'Dignidade e não discriminação. Aponte o princípio específico que o problema viola.'],
    ['Lei 10.639/2003', 'Obriga o ensino de história e cultura afro-brasileira. Existe há mais de 20 anos: discuta por que a aplicação ainda falha.'],
    ['Estatuto da Criança e do Adolescente (1990)', 'Infância, educação básica, trabalho infantil. Dever compartilhado entre família, Estado e sociedade.'],
    ['Lei Brasileira de Inclusão (2015)', 'Acessibilidade e inclusão da pessoa com deficiência. Diferença entre acesso garantido em lei e permanência real.'],
    ['Lei Maria da Penha (2006)', 'Violência de gênero. Funciona melhor discutindo a aplicação e a rede de proteção.'],
    ['Lei Geral de Proteção de Dados (2018)', 'Tecnologia, privacidade, manipulação de comportamento. O que a lei exige e onde o controle não chega.'],
    ['Carolina Maria de Jesus · "Quarto de despejo" (1960)', 'Diário de uma catadora na favela do Canindé. Invisibilidade social, pobreza, moradia, herança africana.'],
    ['Milton Santos · geógrafo', 'Território e desigualdade. Temas urbanos, periferia e acesso desigual a serviços. Explique o conceito antes de aplicar.']
  ];

  var COMP_NOMES = {
    c1: 'C1 · Norma culta',
    c2: 'C2 · Tema e repertório',
    c3: 'C3 · Argumentação',
    c4: 'C4 · Coesão',
    c5: 'C5 · Proposta de intervenção'
  };

  function optDegraus(sel) {
    return [0, 40, 80, 120, 160, 200].map(function (v) {
      return '<option value="' + v + '"' + (v === sel ? ' selected' : '') + '>' + v + '</option>';
    }).join('');
  }

  function competenciaMaisFraca(hist) {
    if (!hist || !hist.length) return null;
    var rec = hist.slice(-4), keys = ['c1', 'c2', 'c3', 'c4', 'c5'], pior = null;
    keys.forEach(function (k) {
      var med = rec.reduce(function (p, x) { return p + (+x[k] || 0); }, 0) / rec.length;
      if (!pior || med < pior.med) pior = { id: k, med: Math.round(med), nome: COMP_NOMES[k] };
    });
    return pior;
  }

  A.views.redacao = function () {
    if (redChart) { try { redChart.destroy(); } catch (e) {} redChart = null; }
    var s = A.S, m = E.materia('red');
    var hist = (s.redacao.historico || []).slice().sort(function (a, b) {
      return (a.data || '').localeCompare(b.data || '') || String(a.id || '').localeCompare(String(b.id || ''));
    });
    var fraca = competenciaMaisFraca(hist);
    var ultNota = hist.length ? hist[hist.length - 1].total : null;

    var comps = m.assuntos.map(function (a, i) {
      var feita = E.feita(s, a.id);
      var destaque = fraca && ('red-' + fraca.id === a.id) ? ' <span class="tag re">foco atual</span>' : '';
      return '<div class="assunto"><span class="n">0' + (i + 1) + '</span><span class="t">' + A.esc(a.nome) + '<br>' +
        (a.pub ? (feita ? '<span class="tag ok">✓ ' + E.marcaFeita(s.missoes[a.id]) + '</span>' : '') : '<span class="tag breve">em breve · etapa ' + (a.etapa || m.etapa) + '</span>') + destaque +
        '</span><span class="bts">' + (a.pub ? '<a class="btn peq" href="#/missao/' + a.id + '">Abrir</a>' : '') + '</span></div>';
    }).join('');

    var metasCard = '<div class="card sec"><div class="olho">Metas e diagnóstico da Redação</div>' +
      '<div class="grid g2" style="align-items:center;margin-top:8px"><div>' +
      '<div class="sim-grid" style="margin-top:0">' +
      '<label>Meta semanal<select class="campo" id="metaSemRed">' +
      [1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (+s.redacao.metaSemanal === n ? ' selected' : '') + '>' + n + ' por semana</option>'; }).join('') +
      '</select></label>' +
      '<label>Meta de nota<select class="campo" id="metaNotaRed">' +
      [800, 840, 880, 920, 960, 1000].map(function (n) { return '<option value="' + n + '"' + (+s.redacao.metaNota === n ? ' selected' : '') + '>' + n + ' pontos</option>'; }).join('') +
      '</select></label></div></div>' +
      '<div>' +
      (fraca
        ? '<div class="alerta" style="margin:0"><b>Competência mais fraca: ' + fraca.nome + '</b> (média recente: ' + fraca.med + '/200).<div class="acoes" style="margin-top:8px"><a class="btn peq" href="#/missao/red-' + fraca.id + '">Treinar ' + fraca.id.toUpperCase() + ' →</a></div></div>'
        : '<p class="mute" style="margin:0">Registre abaixo suas redações corrigidas (C1 a C5) para o site destacar automaticamente qual competência mais puxa sua nota para baixo.</p>') +
      '</div></div></div>';

    var regCard = '<div class="grid g2 sec">' +
      '<div class="card"><div class="olho">Notas corrigidas</div><h3>Registrar correção (C1 a C5)</h3>' +
      '<form id="redForm">' +
      '<div class="sim-grid">' +
      '<label style="grid-column:span 2">Tema<input class="campo" id="rTema" required maxlength="60" placeholder="Ex.: Invisibilidade do trabalho de cuidado"></label>' +
      '<label>Data<input class="campo" id="rData" type="date" value="' + E.hoje() + '" required></label>' +
      '<label>Tempo (min)<input class="campo" id="rTempo" type="number" min="0" max="240" placeholder="60"></label>' +
      '</div>' +
      '<div class="comp-grid">' +
      ['c1', 'c2', 'c3', 'c4', 'c5'].map(function (k) {
        return '<label>' + k.toUpperCase() + '<select class="campo" id="r_' + k + '">' + optDegraus(160) + '</select></label>';
      }).join('') +
      '</div>' +
      '<div class="acoes" style="align-items:center;justify-content:space-between"><span class="tag inc" id="rTotalPreview">Total: 800 / 1000</span><button class="btn" type="submit">✓ Salvar nota</button></div>' +
      '</form></div>' +
      '<div class="card"><div class="olho">Evolução</div><h3>Notas de Redação' + (ultNota != null ? ' · última: ' + ultNota : '') + '</h3>' +
      (hist.length
        ? '<div class="graf-box" id="boxGrafRed"></div>'
        : '<p class="mute">O gráfico aparece assim que você salvar sua primeira redação corrigida.</p>') +
      '</div></div>';

    var histTabela = hist.length ? (
      '<div class="card sec"><h3>Histórico de correções (' + hist.length + ')</h3><div class="tab-scroll"><table class="tab"><tr><th>Data</th><th>Tema</th><th>C1</th><th>C2</th><th>C3</th><th>C4</th><th>C5</th><th>Total</th><th></th></tr>' +
      hist.slice().reverse().map(function (x) {
        return '<tr><td>' + E.br(x.data) + '</td><td>' + A.esc(x.tema) + (x.tempoMin ? '<br><small class="mute">' + x.tempoMin + ' min</small>' : '') + '</td>' +
          '<td>' + x.c1 + '</td><td>' + x.c2 + '</td><td>' + x.c3 + '</td><td>' + x.c4 + '</td><td>' + x.c5 + '</td>' +
          '<td><b>' + x.total + '</b></td><td><button class="linkbtn" data-delred="' + A.esc(x.id) + '" title="Excluir">✕</button></td></tr>';
      }).join('') + '</table></div></div>'
    ) : '';

    var chk = CHECK.map(function (g, gi) { return '<h3 style="margin-top:16px">' + g[0] + '</h3>' + g[1].map(function (t, ti) { return '<label><input type="checkbox" data-c="' + gi + '-' + ti + '"> <span>' + t + '</span></label>'; }).join(''); }).join('');

    A.shell('<div class="sec"><div class="olho">Redação</div><h1>Cinco notas que somam <span class="marca-texto">1.000 pontos</span></h1><p class="mute">Cada competência vale até 200 pontos e é corrigida em degraus de 40. A ordem de estudo começa pela C2 (tema), porque fugir do tema zera a prova inteira.</p></div>' +
      metasCard +
      '<div class="grid g2"><div class="card"><h3>Competências</h3>' + comps + '<p class="mute" style="font-size:.84rem;margin-top:12px">Distribuição possível em 30 linhas: introdução 5 · desenvolvimento 1: 9 · desenvolvimento 2: 9 · conclusão 7.</p></div>' +
      '<div class="card" style="--c:' + E.area('red').cor + '"><h3>Enviar uma redação completa</h3><p>Escreva no papel, como na prova. Depois tire uma foto bem iluminada e mande para o professor corrigir.</p>' +
      '<label class="olho" for="tema">Tema da redação</label><input class="campo" id="tema" placeholder="Ex.: Desafios para a valorização da herança africana no Brasil" style="margin:6px 0 12px">' +
      '<button class="btn zap full" id="envRed">💬 Abrir o WhatsApp do professor</button><p class="mute" style="font-size:.82rem;margin-top:8px">O WhatsApp abre com a mensagem pronta. Anexe a foto da redação antes de enviar.</p>' +
      (s.redacao.enviadas ? '<p><span class="tag ok">' + s.redacao.enviadas + ' redação(ões) enviada(s)</span></p>' : '') + '</div></div>' +
      regCard + histTabela +
      '<div class="card sec checklist"><div class="olho">Antes de enviar</div><h2>Checklist de autocorreção</h2><p class="mute">Marque o que o seu texto já cumpre. O que ficar em branco é onde você pode perder pontos.</p>' + chk + '<p id="contChk" class="mute" style="margin-top:12px"></p></div>' +
      '<div class="grid g2 sec"><div class="card"><div class="olho">No dia da prova</div><h2>60 minutos para a redação</h2>' +
      '<div class="formulas"><div><b>10 min</b><span>ler a proposta, separar o tema em peças e montar a tese</span></div><div><b>40 min</b><span>escrever direto na folha definitiva</span></div><div><b>10 min</b><span>revisar com o checklist</span></div></div>' +
      '<p style="margin-top:14px"><b>No rascunho, só quatro coisas:</b> o tema separado em peças, a tese em uma linha, os dois argumentos com o repertório de cada um, e o agente da proposta.</p>' +
      '<p><b>Travou na introdução?</b> Escreva a proposta primeiro. <b>Faltou tempo?</b> Garanta a conclusão com proposta, mesmo curta: sem ela você perde até 200 pontos.</p></div>' +
      '<div class="card"><div class="olho">Banco de repertório</div><h2>Referências que servem a vários temas</h2><p class="mute" style="font-size:.86rem">Use só o que você entende: explique a referência e ligue ao tema. Não invente dado nem citação.</p>' +
      REPERT.map(function (r) { return '<div class="assunto"><span class="t">' + r[0] + '<br><span class="mute" style="font-weight:600;font-size:.84rem">' + r[1] + '</span></span></div>'; }).join('') + '</div></div>', 'redacao');

    // metas
    document.getElementById('metaSemRed').addEventListener('change', function (e) {
      s.redacao.metaSemanal = +e.target.value; A.salvar(); A.toast('Meta semanal atualizada');
    });
    document.getElementById('metaNotaRed').addEventListener('change', function (e) {
      s.redacao.metaNota = +e.target.value; A.salvar(); A.toast('Meta de nota atualizada');
      if (hist.length) desenharGraficoRedacao(hist, s.redacao.metaNota);
    });

    // preview total C1..C5
    function atuTotal() {
      var tot = ['c1', 'c2', 'c3', 'c4', 'c5'].reduce(function (p, k) { return p + (+document.getElementById('r_' + k).value || 0); }, 0);
      document.getElementById('rTotalPreview').textContent = 'Total: ' + tot + ' / 1000';
      return tot;
    }
    ['c1', 'c2', 'c3', 'c4', 'c5'].forEach(function (k) { document.getElementById('r_' + k).addEventListener('change', atuTotal); });

    document.getElementById('redForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var reg = {
        id: 'red-' + Date.now(),
        data: document.getElementById('rData').value || E.hoje(),
        tema: document.getElementById('rTema').value.trim(),
        tempoMin: document.getElementById('rTempo').value ? +document.getElementById('rTempo').value : null,
        c1: +document.getElementById('r_c1').value,
        c2: +document.getElementById('r_c2').value,
        c3: +document.getElementById('r_c3').value,
        c4: +document.getElementById('r_c4').value,
        c5: +document.getElementById('r_c5').value
      };
      reg.total = reg.c1 + reg.c2 + reg.c3 + reg.c4 + reg.c5;
      s.redacao.historico.push(reg);
      E.marcarFeito(s, 'red-livre'); E.registrarEstudo(s); E.garantirVolta(s);
      A.salvar();
      A.toast('✓ Nota de redação salva (' + reg.total + ' pts)');
      A.views.redacao();
    });

    A.app().onclick = function (e) {
      var d = e.target.closest('[data-delred]');
      if (!d) return;
      var id = d.getAttribute('data-delred');
      s.redacao.historico = s.redacao.historico.filter(function (x) { return x.id !== id; });
      A.salvar(); A.toast('Correção removida'); A.views.redacao();
    };

    if (hist.length) desenharGraficoRedacao(hist, s.redacao.metaNota || 920);

    var cont = function () { var t = A.app().querySelectorAll('.checklist input'), c = A.app().querySelectorAll('.checklist input:checked'); document.getElementById('contChk').textContent = c.length + ' de ' + t.length + ' itens cumpridos.'; };
    Array.prototype.forEach.call(A.app().querySelectorAll('.checklist input'), function (i) { i.addEventListener('change', cont); }); cont();
    document.getElementById('envRed').onclick = function () {
      var tema = document.getElementById('tema').value.trim();
      var marcados = A.app().querySelectorAll('.checklist input:checked').length, total = A.app().querySelectorAll('.checklist input').length;
      var txt = '📝 *Mentoria Promover ENEM — Redação para correção*\n👤 ' + s.perfil.nome + '\n📌 Tema: ' + (tema || '(não informado)') + '\n✅ Checklist: ' + marcados + ' de ' + total + ' itens\n\nSegue a foto da minha redação 👇\nEnviado em ' + E.agoraBR();
      s.redacao.enviadas = (s.redacao.enviadas || 0) + 1;
      E.marcarFeito(s, 'red-livre'); E.garantirVolta(s); A.salvar();
      window.open(E.whatsapp(txt), '_blank');
      A.toast('Não esqueça de anexar a foto!');
    };
  };

  function desenharGraficoRedacao(hist, meta) {
    var box = document.getElementById('boxGrafRed');
    if (!box) return;
    if (redChart) { try { redChart.destroy(); } catch (e) {} redChart = null; }
    var labels = hist.map(function (x) { return E.br(x.data).slice(0, 5); });
    A.comChart(function (ChartLib) {
      if (!box.isConnected) return;
      box.innerHTML = '<canvas></canvas>';
      redChart = new ChartLib(box.querySelector('canvas').getContext('2d'), {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Nota da redação',
              data: hist.map(function (x) { return x.total; }),
              borderColor: '#8E5BB5',
              backgroundColor: 'rgba(142,91,181,0.18)',
              fill: true,
              borderWidth: 3,
              tension: 0.2,
              pointRadius: 5,
              pointBackgroundColor: '#fff',
              pointBorderColor: '#8E5BB5',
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
          scales: { y: { min: 0, max: 1000, ticks: { stepSize: 200 } } }
        }
      });
    }, function () {
      box.innerHTML = '<p class="mute">Gráfico indisponível offline. Veja as notas na tabela abaixo.</p>';
    });
  }

  A.views.enviar = function (tipo) {
    var s = A.S; tipo = tipo === 'plano' ? 'plano' : 'progresso';
    function texto() { return tipo === 'plano' ? E.textoPlano(s) : E.textoProgresso(s); }
    A.shell('<div class="sec"><div class="olho">WhatsApp do professor · (85) 99262-1003</div><h1>Envie para o professor</h1><p class="mute">Confira o nome, escolha o que mandar e toque no botão verde. O WhatsApp abre com a mensagem pronta: é só enviar.</p></div>' +
      '<div class="grid g2"><div class="card"><label class="olho" for="nm">Seu nome completo</label><input class="campo" id="nm" value="' + A.esc(s.perfil.nome) + '" style="margin:6px 0 4px"><p class="mute" id="avn" style="font-size:.82rem;min-height:1.2em"></p>' +
      '<div class="opcoes" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="opcao' + (tipo === 'progresso' ? ' sel' : '') + '" data-t="progresso"><span class="emo">📈</span>Meu progresso<small>missões, acertos e erros</small></button><button class="opcao' + (tipo === 'plano' ? ' sel' : '') + '" data-t="plano"><span class="emo">🗺️</span>Meu plano<small>prioridades e ciclo</small></button></div>' +
      '<div class="acoes"><button class="btn zap" style="flex:1" id="env">💬 Abrir WhatsApp do professor</button><button class="btn sec2" id="copiarMsg">📋 Copiar mensagem</button></div><p class="mute" style="font-size:.82rem;margin-top:10px">Seus dados ficam só neste aparelho e vão apenas para o professor da Mentoria. Se o WhatsApp não abrir o link longo no celular, toque em <b>Copiar mensagem</b> e cole na conversa.</p></div>' +
      '<div class="card"><h3>Mensagem que será enviada</h3><pre class="msg" id="prev"></pre></div></div>' +
      '<div class="card sec"><div class="olho">Segurança dos seus dados</div><h2>Backup em arquivo (.json)</h2>' +
      '<p class="mute">Como o seu progresso fica salvo neste navegador, faça um backup de vez em quando ou quando for trocar de celular/computador.</p>' +
      '<div class="acoes"><button class="btn" id="expBkp">⬇ Exportar backup (.json)</button><label class="btn sec2" for="impBkpFile" style="cursor:pointer">⬆ Restaurar backup</label><input type="file" id="impBkpFile" accept=".json,application/json" style="display:none"></div></div>', '');
    var prev = document.getElementById('prev'), nm = document.getElementById('nm');
    prev.textContent = texto();
    nm.addEventListener('input', function () {
      var ok = nm.value.trim().split(/\s+/).length >= 2;
      document.getElementById('avn').textContent = ok ? '' : 'Escreva o nome completo.';
      if (ok) { s.perfil.nome = nm.value.trim().replace(/\s+/g, ' '); A.salvar(); prev.textContent = texto(); }
    });
    A.app().onclick = function (e) {
      var b = e.target.closest('[data-t]'); if (b) { tipo = b.getAttribute('data-t'); Array.prototype.forEach.call(A.app().querySelectorAll('[data-t]'), function (x) { x.classList.toggle('sel', x === b); }); prev.textContent = texto(); }
    };
    document.getElementById('env').onclick = function () {
      if (nm.value.trim().split(/\s+/).length < 2) { nm.focus(); return A.toast('Escreva o seu nome completo primeiro.'); }
      s.envios[tipo] = E.hoje(); A.salvar();
      window.open(E.whatsapp(texto()), '_blank', 'noopener,noreferrer');
    };
    document.getElementById('copiarMsg').onclick = function () {
      var t = texto();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(function () { A.toast('✓ Mensagem copiada! Cole no WhatsApp.'); }).catch(function () { copiarFallback(t); });
      } else copiarFallback(t);
    };
    function copiarFallback(t) {
      var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); A.toast('✓ Mensagem copiada! Cole no WhatsApp.'); } catch (e) { A.toast('Selecione e copie o texto ao lado.'); }
      document.body.removeChild(ta);
    }
    document.getElementById('expBkp').onclick = function () {
      E.exportarBackup(A.S);
      A.toast('✓ Backup baixado (.json)');
    };
    document.getElementById('impBkpFile').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          A.S = E.importarBackup(reader.result);
          A.toast('✓ Backup restaurado com sucesso!');
          A.go('/');
        } catch (err) {
          A.toast(err.message || 'Erro ao restaurar backup.');
        }
      };
      reader.readAsText(file);
    });
  };

  /* ---------- roteador ---------- */
  A.router = function () {
    A.fecharModal();
    if (A.limparTecladoQuestao) A.limparTecladoQuestao();
    A.app().onclick = null;
    var h = location.hash.replace(/^#\/?/, ''), partes = h.split('/'), v = partes[0], arg = partes[1];
    if (!A.S || !A.S.perfil) return A.views.onboarding(false);
    switch (v) {
      case 'perfil': return A.views.onboarding(true);
      case 'teste': return A.views.teste();
      case 'ciclo': return A.views.ciclo();
      case 'biblioteca': return A.views.biblioteca();
      case 'simulados': return A.views.simulados();
      case 'missao': return A.views.missao(arg);
      case 'erros': return A.views.erros();
      case 'redacao': return A.views.redacao();
      case 'enviar': return A.views.enviar(arg);
      default: return A.views.painel();
    }
  };
  window.addEventListener('hashchange', A.router);
  A.router();
  window.APP_OK = true;
})();
