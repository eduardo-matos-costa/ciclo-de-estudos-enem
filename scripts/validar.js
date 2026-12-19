/* Script permanente de QA — Mentoria Educacional Promover ENEM
   Uso: node scripts/validar.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');

function fail(msg) {
  console.error('ERRO:', msg);
  process.exitCode = 1;
}

const sb = {
  window: {},
  location: { protocol: 'https:', href: 'https://mentoriapromover.github.io/enem/index.html' },
  Date, Math, Object, Array, Number, String, JSON,
  encodeURIComponent, decodeURIComponent, escape, unescape,
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  atob: s => Buffer.from(s, 'base64').toString('binary')
};
sb.window = sb;

// 1. Validar mapa e motor
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/mapa.js'), 'utf8'), sb);
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/motor.js'), 'utf8'), sb);
const M = sb.MAPA, E = sb.MOTOR;

// 2. Validar todas as missões
const allIds = new Set();
M.materias.forEach(m => m.assuntos.forEach(a => allIds.add(a.id)));

let totalAssuntos = 0, totalPrat = 0, totalRes = 0, totalGraf = 0;
for (const mat of M.materias) {
  for (const a of mat.assuntos) {
    totalAssuntos++;
    if (!a.pub) fail(a.id + ': pub !== true');
    if (a.inc == null || a.notaInc == null || a.nivel == null) fail(a.id + ': inc/notaInc/nivel ausente');
    (a.prereqs || []).forEach(p => { if (!allIds.has(p)) fail(a.id + ': prereq invalido ' + p); });

    const fp = path.join(root, 'missoes', a.id + '.js');
    if (!fs.existsSync(fp)) { fail(a.id + ': arquivo ausente'); continue; }
    const txt = fs.readFileSync(fp, 'utf8');
    if (/figura original|substitu[ií]da pela descri|descri[cç][aã]o da figura|imagem original/i.test(txt)) {
      fail(a.id + ': texto de figura adaptada detectado');
    }
    const msb = { window: { MISSOES: {} } };
    try { vm.runInNewContext(txt, msb); } catch (e) { fail(a.id + ': erro JS ' + e.message); continue; }
    const m = msb.window.MISSOES[a.id];
    if (!m) { fail(a.id + ': window.MISSOES[' + a.id + '] nao encontrado'); continue; }
    if (m.id !== a.id || m.materia !== mat.id) fail(a.id + ': id/materia divergente');
    if (!m.abertura || !Array.isArray(m.abertura.formulas) || !m.abertura.formulas.length) fail(a.id + ': sem abertura.formulas');
    if (!Array.isArray(m.teoria) || m.teoria.length < 3) fail(a.id + ': teoria < 3');
    if (!m.dica || !Array.isArray(m.dica.itens) || m.dica.itens.length < 4) fail(a.id + ': dica < 4');
    if (!Array.isArray(m.resolvidos) || m.resolvidos.length < 2) fail(a.id + ': resolvidos < 2');
    if (!Array.isArray(m.pegadinhas) || m.pegadinhas.length < 4) fail(a.id + ': pegadinhas < 4');
    if (!Array.isArray(m.checagem) || m.checagem.length < 4) fail(a.id + ': checagem < 4');
    if (!Array.isArray(m.praticar) || m.praticar.length < 5) fail(a.id + ': praticar < 5');

    const minAlts = mat.id === 'red' ? 4 : 5;
    const checkQ = (q, lbl) => {
      const ks = Object.keys((q && q.alternativas) || {});
      if (ks.length < minAlts || !q.alternativas[q.correta]) fail(a.id + ' ' + lbl + ': alternativas/gabarito invalido');
      if (q.grafico) {
        totalGraf++;
        const g = q.grafico;
        if (!Array.isArray(g.x) || !g.x.length) fail(a.id + ' ' + lbl + ': grafico.x invalido');
        if (Array.isArray(g.series)) {
          g.series.forEach(sr => { if (!Array.isArray(sr.data) || sr.data.length !== g.x.length) fail(a.id + ' ' + lbl + ': series length mismatch'); });
        } else if (!Array.isArray(g.y) || g.y.length !== g.x.length) {
          fail(a.id + ' ' + lbl + ': grafico.y length mismatch');
        }
      }
    };
    (m.resolvidos || []).forEach((r, i) => { totalRes++; checkQ(r.questao, 'res[' + i + ']'); });
    (m.praticar || []).forEach((q, i) => { totalPrat++; checkQ(q, 'prat[' + i + ']'); if (!q.comentario) fail(a.id + ' prat[' + i + ']: sem comentario'); });
  }
}

// 3. Testar payload v3 compacto (87 missoes + 4 simulados + 4 redacoes)
const sMax = E.novo();
sMax.perfil = { nome: 'Teste Carga Completa', lingua: 'ing', dias: 6, tempo: '60', metaNota: 780, auto: { mat: 3, fis: 3, qui: 2, bio: 2, his: 2, geo: 2, fil: 2, soc: 2, por: 2, ing: 1, red: 2 } };
E.garantirVolta(sMax);
M.materias.forEach(m => m.assuntos.forEach(a => { if (m.id !== 'esp') E.concluirMissao(sMax, a.id, 4, 5, 35); }));
const codeMax = E.codificar(sMax);
const dec = E.decodificar(codeMax);
const sRec = E.estadoDePayload(dec.p);
if (!dec.ok || Object.keys(sRec.missoes).length !== 87) fail('Payload v3 roundtrip falhou');

console.log(JSON.stringify({
  status: process.exitCode ? 'FAIL' : 'OK',
  totalAssuntos,
  totalRes,
  totalPrat,
  totalGraf,
  payloadV3_87Missoes_chars: codeMax.length,
  diasParaEnem: E.diasParaEnem()
}, null, 2));
