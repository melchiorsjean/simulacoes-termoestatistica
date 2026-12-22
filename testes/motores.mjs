// Testes numéricos dos motores. Uso: node testes/motores.mjs [t|m|r]   (sem argumento, todos)
import fs from 'fs'; import vm from 'vm'; import {dirname} from 'path'; import {fileURLToPath} from 'url';
const D = dirname(fileURLToPath(import.meta.url)) + '/../comum/', quais = process.argv[2] || 'tmr'; let falhas = 0;
const carrega = (f, n) => vm.runInThisContext(fs.readFileSync(D + f, 'utf8') + `;globalThis.${n}=${n}`);
const ok = (nome, x, y, tol) => { const e = Math.abs(x - y), b = e <= tol; if (!b) falhas++; console.log(`${b ? 'ok   ' : 'FALHA'} ${nome}: ${(+x).toPrecision(6)}  esperado ${(+y).toPrecision(6)}  (tol ${tol})`); };
if (quais.includes('t')) { carrega('termo.js', 'Termo'); const V = Termo.vdw, ar = Termo.fluido({c: 1.5}), co2 = Termo.fluido({a: .401, b: 42.7e-6, c: 3.5});
  // Seção 1.8: de (1 L; 3,2 MPa) a (8 L; 0,1 MPa), ΔU = -3600 J; reta: W = -11 550 J
  let r = Termo.percorre(ar, [[1e-3, 3.2e6], [8e-3, 1e5]]).at(-1); ok('reta W', r.W, -11550, 1); ok('reta W+Q', r.W + r.Q, -3600, 2);
  const ad = Array.from({length: 200}, (_, i) => { const v = 1e-3 * 8 ** (i / 199); return [v, 3.2e6 * (1e-3 / v) ** (5 / 3)]; }); r = Termo.percorre(ar, ad).at(-1); ok('adiabática W', r.W, -3600, 2); ok('adiabática Q', r.Q, 0, 2);
  for (const [n, f] of [['ideal', ar], ['CO2 vdW', co2]]) { let s = 5; const rn = () => (s = s * 16807 % 2147483647) / 2147483647; let pior = 0;
    for (let k = 0; k < 40; k++) { const p = Array.from({length: 12}, () => [(1 + 8 * rn()) * 1e-3, (.5 + 3.4 * rn()) * 1e6]), q = Termo.percorre(f, p).at(-1), a = p[0], b = p.at(-1); pior = Math.max(pior, Math.abs(q.W + q.Q - f.U(f.T(b[1], b[0]), b[0]) + f.U(f.T(a[1], a[0]), a[0]))); } ok(`40 caminhos ao acaso, |W+Q-ΔU| máx (J), ${n}`, pior, 0, 15); }
  const h = 1e-6, T = 400, v = 2e-3; ok('P = T ∂S/∂V + ... (∂P/∂T = ∂S/∂V)', (co2.S(T, v * (1 + h)) - co2.S(T, v * (1 - h))) / (2 * h * v), (co2.P(T + .01, v) - co2.P(T - .01, v)) / .02, 1);
  let q = V.saturacao(.95); ok('T=0,95 P_sat', q.P, .8119, 2e-3); ok('T=0,95 v_l', q.vl, .684, 2e-3); ok('T=0,95 v_g', q.vg, 1.727, 3e-3);
  q = V.saturacao(.85); ok('T=0,85 P_sat', q.P, .5045, 1e-3); ok('T=0,85 v_l', q.vl, .5534, 1e-3); ok('T=0,85 v_g', q.vg, 3.128, 4e-3);
  for (const t of [.85, .92, .99]) { const s = V.saturacao(t), a = V.areas(s.P, t); ok(`áreas iguais em P_sat, T=${t}`, a.baixo - a.cima, 0, 1e-5); const b = V.areas(s.P * 1.02, t); if (b) ok(`Δg = diferença de áreas, T=${t}`, V.g(b.r[2], t, s.P * 1.02) - V.g(b.r[0], t, s.P * 1.02), b.baixo - b.cima, 1e-6); }
  ok('ponto crítico P', V.P(1, 1), 1, 1e-12); ok('ponto crítico dP', V.dP(1, 1), 0, 1e-12); }
if (quais.includes('m')) { carrega('moleculas.js', 'Gas'); const mede = (g, t, f) => { const n = Math.round(t / .002); let a = 0; for (let i = 0; i < n; i++) { g.passo(.002); if (f) a += f(g); } return a / n; };
  let g = new Gas({}), U0 = g.U(); mede(g, 5); ok('energia conservada', g.U() / U0, 1, 1e-9);
  { let imp = 0; const v = g.vx, n = 6000; for (let i = 0; i < n; i++) { let a = 0; for (let j = 0; j < g.N; j++) if (g.x[j] + v[j] * .002 > g.xp - g.r && v[j] > 0) a += 2 * v[j]; imp += a; g.passo(.002); }
    const e = g.N * Math.PI * g.r ** 2 / g.A(), Z = (1 + e * e / 8) / (1 - e) ** 2; ok('PA/NkT (Henderson)', imp / (n * .002) / g.H * g.A() / (g.N * g.T()), Z, .04); }
  { let a = 0, b = 0; for (let i = 0; i < 40; i++) { mede(g, .5); for (let j = 0; j < g.N; j++) { const q = g.vx[j] ** 2; a += q; b += q * q; } } const n = 40 * g.N; ok('Maxwell: <v⁴>/<v²>²', (b / n) / (a / n) ** 2, 3, .12); }
  for (const u of [.05, .2, 1, 3]) { const p = new Gas({semente: 11}); mede(p, 2); const S0 = p.S(), T0 = p.T(), E0 = p.U(); p.w = -u; mede(p, 1 / u); p.w = 0; const S1 = p.S(), T1 = p.T(); mede(p, 3); p.w = u; mede(p, 1 / u); p.w = 0; mede(p, 3);
    console.log(`      u=${u}: T/T0 comprimido ${(T1 / T0).toFixed(3)} (adiabática ${(p.Tadiab(S0, 1) / T0).toFixed(3)}), ΔS compressão ${(S1 - S0).toFixed(3)}, ΔS ciclo ${(p.S() - S0).toFixed(3)}`); ok(`trabalho = ΔU, u=${u}`, p.W, p.U() - E0, 1e-6 * E0);
    if (u === .05) ok('lento: quase reversível', p.S() - S0, .03, .06); if (u === 3) ok('rápido: muita entropia', p.S() - S0 > .5 ? 1 : 0, 1, 0); }
  const x = new Gas({semente: 5, L: 2}); x.xp = 1; for (let i = 0; i < x.N; i++) x.x[i] = Math.min(x.x[i] / 2, .99); mede(x, 2); const Ta = x.T(); x.w = 20; mede(x, .05); x.w = 0; mede(x, 3); ok('expansão livre: T não muda', x.T() / Ta, 1, .01); }
if (quais.includes('r')) { carrega('rede.js', 'Ising'); ok('T_c', Ising.Tc, 4.5384, 1e-3);
  const med = (L, T, n, f) => { const r = new Ising(L); f(r, 1); let a = 0, e = 0; for (let i = 0; i < n; i++) { f(r, 0); a += Math.abs(r.m()); e += r.e(); } return [a / n, e / n]; };
  const M = T => (r, q) => { for (let i = 0; i < (q ? 800 : 2); i++) r.varre(T); }, W = T => (r, q) => { for (let i = 0; i < (q ? 300 : 3); i++) r.mancha(T); };
  ok('|m| a T=4 (Onsager)', med(128, 4, 1500, M(4))[0], Ising.onsager(4), .004); ok('|m| a T=4, manchas', med(128, 4, 1500, W(4))[0], Ising.onsager(4), .006);
  ok('energia em T_c, manchas (-2√2 J)', med(162, Ising.Tc, 3000, W(Ising.Tc))[1], -2 * Math.SQRT2, .03);
  { const T = 1e4 , b = 5e3; const r = new Ising(128); let a = 0; for (let i = 0; i < 50; i++) r.varre(T, b); for (let i = 0; i < 300; i++) { r.varre(T, b); a += r.m() / 300; } ok('spins livres em campo: tanh(b/T)', a, Math.tanh(.5), .004); }
  const r = new Ising(486), t = performance.now(); for (let i = 0; i < 20; i++) r.varre(4.5); console.log('      varredura 486²:', ((performance.now() - t) / 20).toFixed(2), 'ms'); }
console.log(falhas ? `${falhas} FALHA(S)` : 'tudo certo'); process.exitCode = falhas ? 1 : 0;
