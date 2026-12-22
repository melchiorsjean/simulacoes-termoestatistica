const {num, cor, txt} = K, C = {
  quad: ['Parábola', x => .4 + .25 * x * x, x => .5 * x], gas: ['Exponencial (gás ideal a V constante)', x => .5 * Math.exp(.5 * x), x => .25 * Math.exp(.5 * x)],
  bar: ['Curva com barriga', x => { const z = x - 2; return .3 + x + .25 * (z ** 4 / 4 - z * z); }, x => { const z = x - 2; return 1 + .25 * (z ** 3 - 2 * z); }]};
const NOM = {gen: ['*Y*', '*X*', '*P*', '*ψ*'], ter: ['*U*', '*S*', '*T*', '*F*'], mag: ['*U*', '*I*', '*B*_e', '*U*[*B*_e]']};
let u = 1, fase = -.52, solto = 0, tang = new Map(), GG = [], qual = null;
K.pagina({cod: '5.1', titulo: 'A curva feita de tangentes', pergunta: 'Como trocar X pela inclinação P sem perder nada da curva original?',
  secoes: 'Seções 5.2 e 5.3 (transformações de Legendre; potenciais termodinâmicos).',
  olhar: ['A tangente percorre a curva sozinha. Arraste em qualquer dos três gráficos para assumir o controle.', 'O ponto laranja é o intercepto ψ, onde a tangente corta o eixo X = 0.', 'Mova a curva para o lado e veja qual dos dois gráficos da direita percebe a mudança.', 'Esconda a curva: as retas, desenhadas só com os pares (P, ψ), a refazem.'],
  aprox: ['Nada: a geometria é exata. A curva é uma função de uma só variável; no livro, as outras variáveis extensivas ficam fixas.', 'O valor de X no quadro é obtido derivando numericamente ψ(P), e não lido da curva.'],
  desafios: [{p: 'Desloque a curva para o lado. Quais gráficos da direita se alteram?', op: ['só o de Y em função de P', 'só o de ψ em função de P', 'os dois'], certa: 1, exp: 'Deslocada, a curva tem as mesmas alturas e as mesmas inclinações, e Y(P) não percebe a diferença. Uma infinidade de curvas distintas tem a mesma Y(P). O intercepto percebe, e por isso ψ(P) guarda tudo. É a razão de usarmos F(T), e não U(T), como relação fundamental.'},
    {p: 'No gráfico de ψ(P), o que é a inclinação, com o sinal trocado?', op: ['Y', 'X', 'P'], certa: 1, exp: 'dψ/dP = −X. É assim que se volta: a transformada da transformada devolve a curva. Com os nomes térmicos, −∂F/∂T = S.'},
    {p: '<b>Objetivo:</b> na “curva com barriga”, ache a reta que toca a curva em <i>dois</i> pontos ao mesmo tempo.', meta: () => curva.v === 'bar' && dupla(), exp: 'Os dois pontos têm o mesmo P e o mesmo ψ, e em ψ(P) a curva se cruza ali. Entre eles, a barriga nunca é a escolhida: uma mistura dos dois estados tem energia menor. É a transição de fase do Capítulo 9, que já aparece aqui como geometria.'}]});
const curva = K.escolha({id: 'curva', rot: 'Curva', op: Object.entries(C).map(([k, v]) => [k, v[0]]), val: 'gas', aoMudar: () => tang.clear()});
const nomes = K.escolha({id: 'nomes', rot: 'Nomes das variáveis', op: [['gen', 'gerais: Y, X, P, ψ'], ['ter', 'térmicas: U, S, T, F'], ['mag', 'magnéticas: U, I, Bₑ']], val: 'gen'});
const des = K.barra({id: 'c', rot: 'Deslocar a curva para o lado', min: -1, max: 1, passo: .01, val: 0, fmt: v => num(v, 2, true), aoMudar: () => tang.clear()});
const some = K.caixa({id: 'some', rot: 'Esconder a curva e juntar as tangentes', aoMudar: () => tang.clear()});
K.botoes(['Apagar as tangentes', () => tang.clear()], ['Deixar rolar', () => { solto = 0; }]);
const F = () => C[curva.v], P = x => F()[2](x), Y = x => F()[1](x), psi = x => Y(x) - (x + des.v) * P(x);
const dupla = () => Math.abs(P(u) - 1) < .02 && Math.abs(Math.abs(u - 2) - Math.SQRT2) < .06;
function pegaEm(x, y) { solto = 1e9; if (qual === 0) u = Math.min(4, Math.max(0, GG[0].iX(x) - des.v)); else { const G = GG[qual], h = qual === 1 ? Y : psi; let m = 1e9, b = u; for (let k = 0; k <= 400; k++) { const q = k / 100, d = Math.hypot(G.X(P(q)) - x, .6 * (G.Y(h(q)) - y)); if (d < m) { m = d; b = q; } } u = b; } }
K.tela({alt: 'Curva Y de X com a tangente; Y em função de P; intercepto em função de P', altura: L => L < 760 ? L * 2.45 : L * .47, pega: {desce(x, y) { qual = GG.findIndex(G => G.dentro(x, y)); if (qual < 0) return false; pegaEm(x, y); }, move: pegaEm}, desenhar(g, L, H) {
  const col = L < 760, [nY, nX, nP, nS] = NOM[nomes.v], c = des.v, p = P(u), s = psi(u), h = col ? H * .42 - 60 : H - 104, w = (col ? L : L * .46) - 70;
  const G = K.eixos(g, {x: 46, y: 28, w, h, xr: [-1, 5], yr: [-4, 5], rx: nX, ry: nY}); g.strokeStyle = cor.fraco; g.lineWidth = 1.2; g.beginPath(); g.moveTo(G.X(0), G.y); g.lineTo(G.X(0), G.y + h); g.moveTo(G.x, G.Y(0)); g.lineTo(G.x + w, G.Y(0)); g.stroke();
  const am = f => Array.from({length: 121}, (_, i) => f(i / 30));
  if (some.v) for (const [a, b] of tang.values()) G.curva([[-1, b - a], [5, b + 5 * a]], cor.azul, 1.3, {op: .55});
  else { if (c) G.curva(am(x => [x, Y(x)]), cor.fraco, 1.5, {tr: [5, 5]}); G.curva(am(x => [x + c, Y(x)]), cor.azul, 3); }
  G.curva([[-1, s - p], [5, s + 5 * p]], cor.amarelo, 2.5); G.ponto(0, s, cor.laranja, 7, true); if (!some.v || true) G.ponto(u + c, Y(u), cor.amarelo, 7);
  if (curva.v === 'bar' && dupla()) for (const q of [2 - Math.SQRT2, 2 + Math.SQRT2]) G.ponto(q + c, Y(q), cor.verde, 7, true);
  txt(g, nS, G.X(0) - 13, G.Y(s) - 16, {tam: 18, cor: cor.laranja, al: 'right'});
  const w2 = col ? L - 66 : (L * .54 - 150) / 2, xa = col ? 46 : L * .46 + 50, xb = col ? 46 : xa + w2 + 74, ya = 28, h2 = col ? H * .17 : h, yb = col ? H * .42 + 24 : 28, yc = col ? yb + h2 + 72 : 28;
  const G1 = K.eixos(g, {x: xa, y: yb, w: w2, h: h2, xr: [-.1, 2.1], yr: [0, 5], rx: nP, ry: `${nY}(${nP})`}), G2 = K.eixos(g, {x: xb, y: yc, w: w2, h: h2, xr: [-.1, 2.1], yr: [-6, 3], rx: nP, ry: `${nS}(${nP})`}); GG = [G, G1, G2];
  G1.curva(am(x => [P(x), Y(x)]), cor.azul, 3); G1.ponto(p, Y(u), cor.amarelo, 7); if (c) G2.curva(am(x => [P(x), Y(x) - x * P(x)]), cor.fraco, 1.5, {tr: [5, 5]}); G2.curva(am(x => [P(x), psi(x)]), cor.laranja, 3); G2.ponto(p, s, cor.amarelo, 7);
  { const m = -(u + c), a = p - .45, b = p + .45; G2.curva([[a, s + m * (a - p)], [b, s + m * (b - p)]], cor.amarelo, 1.5, {tr: [4, 4]}); }
  if (c) txt(g, 'não se moveu', G1.x + G1.w, G1.y + 14, {tam: 14, al: 'right', cor: cor.azul}), txt(g, 'mudou', G2.x + G2.w, G2.y + 14, {tam: 14, al: 'right', cor: cor.laranja});
  const e = .004, dp = P(u + e) - P(u - e), Xd = Math.abs(dp) > 1e-7 ? -(psi(u + e) - psi(u - e)) / dp : u + c; const q = [`${nP} = ${num(p)}`, `${nY} = ${num(Y(u))}`, `${nS} = ${nY} − ${nP}·${nX} = ${num(s)}`, `−d${nS}/d${nP} = ${num(Xd)} = ${nX}`]; let xx = 46; q.forEach((t, i) => { if (col) txt(g, t, 46, H - 86 + i * 23, {tam: 15, cor: [cor.amarelo, cor.azul, cor.laranja, cor.texto][i]}); else xx += txt(g, t, xx, H - 14, {tam: 17, cor: [cor.amarelo, cor.azul, cor.laranja, cor.texto][i]}) + 34; });
}});
K.laco(dt => { if (solto <= 0) { fase += dt * .55; const v = 2 + 1.97 * Math.sin(fase); u += (v - u) * Math.min(1, dt * 5); } const k = Math.round(u / .1); if (!tang.has(k)) tang.set(k, [P(u), psi(u)]); });
