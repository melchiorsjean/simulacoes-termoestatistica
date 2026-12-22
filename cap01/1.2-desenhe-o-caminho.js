const {num, cor, txt} = K, GASES = {ar: ['Argônio, gás ideal (c = 3/2)', {c: 1.5}], n2: ['Nitrogênio, gás ideal (c = 5/2)', {c: 2.5}], co2: ['CO₂, van der Waals (c = 7/2)', {a: .401, b: 42.7e-6, c: 3.5}]};
let A = [2, 2.5], B = [7, 1.2], cam = [], r = [], s = [], u = 0, dir = 1, espera = 0, risco = null, pega = null, G = null, antigos = [], f, WQ = [0, 0], nome = 'reta';
const VMAX = 9.5, VMIN = 1, PMAX = 4, PMIN = .15, lim = ([v, p]) => [Math.min(VMAX, Math.max(VMIN, v)), Math.min(PMAX, Math.max(PMIN, p))], si = ([v, p]) => [v * 1e-3, p * 1e6];
const UU = ([v, p]) => f.U(f.T(p * 1e6, v * 1e-3), v * 1e-3), Pespin = v => f.a ? f.P(f.Tespinodal(v * 1e-3), v * 1e-3) / 1e6 : -1;
K.pagina({cod: '1.2', titulo: 'Desenhe o caminho', pergunta: 'O que muda, e o que não muda, quando se vai de A a B por caminhos diferentes?',
  secoes: 'Seções 1.7 e 1.8 (mensurabilidade da energia; definição quantitativa de calor).',
  olhar: ['Desenhe com o mouse ou o dedo, de A até B. O gás passa a percorrer o seu desenho, para lá e para cá.', 'W é o trabalho feito <i>sobre</i> o gás; Q, o calor recebido por ele. As barras se enchem enquanto o êmbolo anda.', 'A marca branca é ΔU, calculada só com os estados. Compare-a com a ponta da barra W + Q.'],
  aprox: ['O processo é quase-estático: em cada instante há um estado de equilíbrio, com P e V definidos. Um processo brusco não seria uma linha neste plano.', 'Um mol. W vem de −∫P dV e Q vem de ∫T dS, em separado; a soma não é imposta.', 'Na região sombreada do CO₂, a equação de van der Waals deixa de valer, porque o fluido se separaria em duas fases (Capítulo 9).'],
  desafios: [{p: 'Compare dois caminhos bem diferentes entre os mesmos A e B. O que sai igual nos dois?', op: ['o trabalho W', 'o calor Q', 'a soma W + Q', 'nada'], certa: 2, exp: 'W é a área sob o caminho (com sinal trocado), e a área depende do desenho. Q muda na medida exata para compensar. Só a soma depende apenas de A e de B, e por isso ela é a variação de uma propriedade do gás, a energia interna. Não existe “calor contido” nem “trabalho contido” em A ou em B.'},
    {p: '<b>Objetivo:</b> faça o gás terminar em B, com volume maior que o de A, tendo <i>recebido</i> trabalho no total (W &gt; 0).', meta: () => !risco && r.length && B[0] > A[0] && r.at(-1).W > 50, exp: 'É preciso expandir a pressão baixa e comprimir a pressão alta, isto é, dar uma volta no plano. O volume final maior não decide o sinal do trabalho: quem decide é o caminho.'},
    {p: '<b>Objetivo, mais difícil:</b> chegue a B com Q total quase nulo (menos de 0,1 kJ), mas trocando pelo menos 1 kJ de calor no meio do percurso.', meta: () => !risco && r.length && Math.abs(r.at(-1).Q) < 100 && r.some(q => Math.abs(q.Q) > 1000), exp: '“Calor total nulo” não é o mesmo que “adiabático”. No processo adiabático não há troca em trecho algum; aqui o gás recebeu calor em uma parte e o devolveu em outra.'}]});
const gas = K.escolha({id: 'gas', rot: 'Gás', op: Object.entries(GASES).map(([k, v]) => [k, v[0]]), val: 'ar', aoMudar: () => { limpa(); refaz(); }});
const curvas = K.caixa({id: 'ref', rot: 'Mostrar a isoterma e a adiabática de A', val: true});
K.botoes(['Reta', () => usa([A, B], 'reta')], ['Volume, depois pressão constante', () => usa([A, [A[0], B[1]], B], 'V, depois P')], ['Pressão, depois volume constante', () => usa([A, [B[0], A[1]], B], 'P, depois V')], ['Seguir a adiabática', () => { const T = f.Tadiab(f.T(A[1] * 1e6, A[0] * 1e-3), A[0] * 1e-3, 6e-3); limpa(); r = []; B = lim([6, f.P(T, 6e-3) / 1e6]); const T0 = f.T(A[1] * 1e6, A[0] * 1e-3); usa([A, ...Array.from({length: 40}, (_, i) => { const v = A[0] + (6 - A[0]) * (i + 1) / 40; return [v, f.P(f.Tadiab(T0, A[0] * 1e-3, v * 1e-3), v * 1e-3) / 1e6]; })], 'adiabática'); }]);
const lerp = (a, b, n = 40) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n]);
function usa(p, n) { guardaAntigo(); cam = [p[0]]; for (let i = 1; i < p.length; i++) cam.push(...lerp(p[i - 1], p[i], p.length > 9 ? 3 : 40)); nome = n; refaz(); u = 0; dir = 1; }
function guardaAntigo() { if (r.length) { antigos.unshift({cam, W: r.at(-1).W, Q: r.at(-1).Q, nome}); antigos.length = Math.min(4, antigos.length); } }
function limpa() { antigos = []; }
function refaz() { f = Termo.fluido(GASES[gas.v][1]); r = Termo.percorre(f, cam.map(si)); s = [0]; for (let i = 1; i < r.length; i++) s.push(s[i - 1] + Math.hypot((r[i].V - r[i - 1].V) * 1e3 / VMAX, (r[i].P - r[i - 1].P) / 1e6 / PMAX)); tabela();
  document.getElementById('aviso').textContent = r.some(q => q.P / 1e6 < Pespin(q.V * 1e3)) ? 'O caminho passa por onde o CO₂ se separaria em líquido e vapor. Ali os números não valem.' : ''; }
function tabela() { const l = (n, W, Q) => `<tr><td>${n}</td><td>${num(W / 1e3, 2, true)}</td><td>${num(Q / 1e3, 2, true)}</td><td>${num((W + Q) / 1e3, 2, true)}</td></tr>`;
  document.getElementById('extra').innerHTML = `<div class="rolagem"><table class="reg"><tr><th>Caminho de A a B</th><th>W (kJ)</th><th>Q (kJ)</th><th>W + Q (kJ)</th></tr>${l('atual: ' + nome, r.at(-1).W, r.at(-1).Q)}${antigos.map(a => l(a.nome, a.W, a.Q)).join('')}</table></div>`; }
function agora() { const S = u * s.at(-1); let a = 0, b = s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; s[m] <= S ? a = m : b = m; } const h = (S - s[a]) / (s[b] - s[a] || 1), q = {}; for (const k of ['V', 'P', 'W', 'Q']) q[k] = r[a][k] + (r[b][k] - r[a][k]) * h; q.dQ = (r[b].Q - r[a].Q) / (s[b] - s[a] || 1) * dir; q.dW = (r[b].W - r[a].W) / (s[b] - s[a] || 1) * dir; return q; }
cam = [A, ...lerp(A, B)]; refaz();
const t = K.tela({alt: 'Plano P-V com o caminho desenhado, cilindro com gás e balanço de energia', altura: L => L < 700 ? L * 1.45 : L * .47, desenhar, pega: {
  desce(x, y) { if (!G || !G.dentro(x, y)) return false; const d = q => Math.hypot(G.X(q[0]) - x, G.Y(q[1]) - y); if (d(B) < 20) pega = 'B'; else { pega = 'risco'; risco = [A]; if (d(A) > 20) risco.push(...lerp(A, lim([G.iX(x), G.iY(y)]), 12)); } },
  move(x, y) { const q = lim([G.iX(x), G.iY(y)]); if (pega === 'B') { const v = [q[0] - B[0], q[1] - B[1]], n = cam.length - 1; B = q; cam = cam.map((c, i) => lim([c[0] + v[0] * i / n, c[1] + v[1] * i / n])); limpa(); refaz(); }
    else { const z = risco.at(-1); if (Math.hypot(G.X(z[0]) - G.X(q[0]), G.Y(z[1]) - G.Y(q[1])) > 3) risco.push(q); } },
  sobe() { if (pega === 'risco' && risco.length > 4) { const z = risco.at(-1); risco.push(...lerp(z, B, 12)); guardaAntigo(); cam = risco; nome = 'desenhado'; risco = null; refaz(); u = 0; dir = 1; } risco = null; pega = null; }}});
function desenhar(g, L, H) {
  const col = L < 700, h1 = col ? H * .5 : H - 76, w1 = (col ? L : L * .58) - 74, q = agora(), T = f.T(q.P, q.V);
  G = K.eixos(g, {x: 52, y: 26, w: w1, h: h1 - (col ? 50 : 0), xr: [0, 10], yr: [0, 4.2], rx: '*V* (L)', ry: '*P* (MPa)'});
  if (f.a) { const p = [[1, 0]]; for (let v = 1; v <= 5; v += .1) p.push([v, Math.max(0, Pespin(v))]); G.curva([...p, [5, 0]], cor.fraco, 1, {op: .3, fecha: true}); }
  if (curvas.v) { const Ta = f.T(A[1] * 1e6, A[0] * 1e-3), a = [], b = []; for (let v = VMIN; v <= 10; v += .1) { a.push([v, f.P(Ta, v * 1e-3) / 1e6]); b.push([v, f.P(f.Tadiab(Ta, A[0] * 1e-3, v * 1e-3), v * 1e-3) / 1e6]); }
    G.curva(a, cor.fraco, 1.5, {tr: [2, 5]}); G.curva(b, cor.fraco, 1.5, {tr: [9, 5]}); const v = 9.9; txt(g, 'isoterma', G.X(v), G.Y(f.P(Ta, v * 1e-3) / 1e6) - 11, {tam: 13, cor: cor.fraco, al: 'right'}); txt(g, 'adiabática', G.X(v), G.Y(f.P(f.Tadiab(Ta, A[0] * 1e-3, v * 1e-3), v * 1e-3) / 1e6) + 11, {tam: 13, cor: cor.fraco, al: 'right'}); }
  for (const a of antigos) G.curva(a.cam, cor.fraco, 1.5, {op: .55});
  G.curva(cam, cor.amarelo, 3, {op: risco ? .25 : 1}); if (risco) G.curva(risco, cor.amarelo, 3);
  for (const [n, p] of [['A', A], ['B', B]]) { G.ponto(p[0], p[1], cor.texto, 7); txt(g, `${n}`, G.X(p[0]) + 12, G.Y(p[1]) - 13, {tam: 18, peso: 'bold'}); }
  G.ponto(q.V * 1e3, q.P / 1e6, cor.amarelo, 7, true);
  // cilindro
  const x0 = col ? 60 : L * .635, cw = col ? L * .22 : L * .1, y1 = col ? H * .925 : H - 56, ch = col ? H * .36 : H - 130, hg = ch * q.V * 1e3 / 10, yp = y1 - hg;
  g.globalAlpha = Math.min(.75, .08 + T / 1600); g.fillStyle = cor.laranja; g.fillRect(x0, yp, cw, hg); g.globalAlpha = 1;
  g.strokeStyle = cor.fraco; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y1 - ch - 8); g.lineTo(x0, y1); g.lineTo(x0 + cw, y1); g.lineTo(x0 + cw, y1 - ch - 8); g.stroke();
  g.fillStyle = cor.texto; g.fillRect(x0 + 2, yp - 11, cw - 4, 11); g.fillRect(x0 + cw / 2 - 3, yp - 34, 6, 24);
  txt(g, `*T* = ${num(T, 0)} K`, x0 + cw / 2, y1 - Math.min(18, hg / 2), {al: 'center', tam: 15});
  const esc = v => Math.sign(v) * Math.min(44, 8 + Math.abs(v) / 260), xq = x0 - 10, eq = espera > 0 ? 0 : esc(q.dQ);
  if (Math.abs(q.dQ) > 150 && !espera) K.seta(g, x0 + cw * .25, y1 + (eq > 0 ? 6 + eq : 6), x0 + cw * .25, y1 + (eq > 0 ? 6 : 6 - eq), cor.lilas, 5); txt(g, 'calor', x0 + cw * .36, y1 + 24, {tam: 14, cor: cor.lilas});
  // balanço
  const bx = x0 + cw + (col ? 34 : 40), bw = L - bx - 12, fim = r.at(-1); let mx = 2; for (const k of r) mx = Math.max(mx, Math.abs(k.W) / 1e3, Math.abs(k.Q) / 1e3); mx *= 1.05; const X = v => bx + bw / 2 + v / 1e3 / mx * bw / 2, dU = UU([q.V * 1e3, q.P / 1e6]) - UU(A), by = col ? H * .565 : 34, dy = (y1 - by) / 3.3;
  [['*W*, trabalho', q.W, cor.verde], ['*Q*, calor', q.Q, cor.lilas], ['*W* + *Q*', q.W + q.Q, cor.amarelo]].forEach(([n, v, c], i) => { const y = by + i * dy; txt(g, n, bx, y, {tam: 16, cor: c}); txt(g, num(v / 1e3, 2, true) + ' kJ', bx + bw, y, {tam: 16, al: 'right', peso: 'bold'});
    g.fillStyle = cor.caixa; g.fillRect(bx, y + 14, bw, 20); g.fillStyle = c; g.fillRect(Math.min(X(0), X(v)), y + 14, Math.abs(X(v) - X(0)), 20); g.fillStyle = cor.fraco; g.fillRect(X(0) - .5, y + 10, 1, 28);
    if (i === 2) { g.fillStyle = cor.texto; g.fillRect(X(dU) - 2, y + 8, 4, 32); txt(g, `Δ*U* = ${num(dU / 1e3, 2, true)} kJ, só pelos estados`, bx + bw, y + 54, {tam: 14, al: 'right'}); } });
}
K.laco(dt => { if (espera > 0) { espera = Math.max(0, espera - dt); return; } u += dir * dt / Math.max(2.5, 5 * s.at(-1)); if (u >= 1) { u = 1; dir = -1; espera = 1.2; } if (u <= 0) { u = 0; dir = 1; espera = .5; } });
