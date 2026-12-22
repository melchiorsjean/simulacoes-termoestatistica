const {num, cor, txt} = K, W = Termo.vdw, PMI = .35, PMA = 1.4, FL = {red: ['unidades críticas', null], co2: ['CO₂', [.401, 42.7e-6]], h2o: ['H₂O', [.554, 30.5e-6]], n2: ['N₂', [.136, 38.5e-6]]};
let v = 4, ramo = 'g', x = 1, sat = null, Ts = -1, rz = [], ar = null, G = null, Gg = null, tt = 0, foco = null, qual = 0;
const sorte = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const bol = Array.from({length: 230}, (_, i) => [sorte(i), sorte(i + 500), i * 2.4, .6 + sorte(i + 900)]), dom = [];
for (let T = .85; T < .9995; T += .005) { const s = W.saturacao(T); dom.push([T, s]); }
K.pagina({cod: '9.1', titulo: 'Consertar van der Waals', pergunta: 'A que pressão o vapor vira líquido, se a isoterma sobe onde deveria descer?',
  secoes: 'Seção 9.4 (isotermas instáveis e transições de fase de primeira ordem).',
  olhar: ['Arraste a reta amarela, em qualquer dos dois gráficos, até igualar as áreas. Olhe então o que acontece no potencial de Gibbs.', 'O cilindro está à pressão e à temperatura escolhidas. O fluido segue o ramo em que está, até não poder mais.', 'Sem núcleos, vapor e líquido passam da pressão de transição sem mudar de fase. Com núcleos, mudam assim que a outra fase tem <i>g</i> menor.'],
  aprox: ['A equação de van der Waals acerta a forma do fenômeno, não os números. Os valores em kelvins e megapascals usam <i>a</i> e <i>b</i> da Tabela 3.1.', 'As moléculas do cilindro só ilustram as densidades. O estado vem da equação, com uma evolução amortecida até o equilíbrio.', 'Sem flutuações, o estado metaestável dura até o fim do ramo. Em um fluido real, uma gota se forma antes.'],
  desafios: [{p: '<b>Objetivo:</b> com T abaixo de 1, iguale as duas áreas.', meta: () => ar && !varre.v && T.v < .985 && Math.abs(ar.baixo - ar.cima) < .004, exp: 'A diferença entre as áreas é ∫<i>v</i> d<i>P</i> ao longo da isoterma, isto é, <i>g</i><sub>vapor</sub> − <i>g</i><sub>líquido</sub>. Áreas iguais e cruzamento em <i>g</i>(<i>P</i>) são a mesma condição, vista em dois gráficos.'},
    {p: 'Suba a temperatura em direção à crítica. O patamar horizontal:', op: ['encurta até sumir', 'fica do mesmo tamanho', 'se alonga'], certa: 0, exp: 'Os volumes do líquido e do vapor se aproximam, e em T = 1 se confundem. Acima dela a isoterma desce sempre, <i>g</i>(<i>P</i>) não se cruza mais, e não há transição: passa-se de “gás” a “líquido” sem fronteira.'},
    {p: '<b>Objetivo:</b> sem núcleos, leve o <i>vapor</i> a uma pressão 5% acima da de transição sem que ele condense.', meta: () => sat && !nuc.v && ramo === 'g' && v > 1.05 && p.v > 1.05 * sat.P && T.v < .97, exp: 'É vapor supersaturado, um estado metaestável: mínimo local de <i>g</i>, mas não o menor. A câmara de nuvens funciona assim. Continue a comprimir, e no ponto em que ∂<i>P</i>/∂<i>v</i> = 0 o ramo acaba e o vapor desaba.'}]});
const T = K.barra({id: 'T', rot: 'Temperatura <i>T</i>/<i>T</i><sub>cr</sub>', min: .85, max: 1.15, passo: .001, val: .9, fmt: q => real(q, 0)});
const p = K.barra({id: 'P', rot: 'Pressão <i>P</i>/<i>P</i><sub>cr</sub>', min: PMI, max: PMA, passo: .0005, val: .5, fmt: q => real(q, 1), aoMudar: () => { if (varre?.v) varre.set(false); }});
var flu = K.escolha({id: 'fluido', rot: 'Mostrar valores de', op: Object.entries(FL).map(([k, q]) => [k, q[0]]), val: 'red', aoMudar: () => { T.mostra(); p.mostra(); }});
const nuc = K.caixa({id: 'nuc', rot: 'Com núcleos de condensação', val: false}), varre = K.caixa({id: 'varre', rot: 'Variar a pressão sozinho', val: false}), domo = K.caixa({id: 'domo', rot: 'Mostrar o domo de coexistência', val: false});
function real(q, k) { const f = !flu ? null : FL[flu.v][1]; if (!f) return num(q, 3); const [a, b] = f; return k ? `${num(q, 3)} (${num(q * a / 27 / b / b / 1e6, 2)} MPa)` : `${num(q, 3)} (${num(q * 8 * a / 27 / b / Termo.R, 0)} K)`; }
T.mostra(); p.mostra();
const pegaEm = (a, b) => { p.set(qual ? Gg.iX(a) : G.iY(b)); };
function passo(dt) {
  tt += dt; if (Ts !== T.v) { Ts = T.v; sat = W.saturacao(T.v); }
  if (varre.v) { const c = .85, q = .42; p.v = c + q * Math.sin(tt * .35); p.el.value = p.v; p.mostra(); }
  rz = W.raizes(p.v, T.v); ar = sat ? W.areas(p.v, T.v) : null; const rel = 1 - Math.exp(-dt * 4);
  if (rz.length === 3) { if (nuc.v) { x = Math.min(1, Math.max(0, x + Math.max(-1, Math.min(1, 9 * (W.g(rz[0], T.v, p.v) - W.g(rz[2], T.v, p.v)))) * dt)); v += (x * rz[2] + (1 - x) * rz[0] - v) * rel; if (x === 0) ramo = 'l'; if (x === 1) ramo = 'g'; }
    else { if (x > 0 && x < 1) x = ramo === 'g' ? 1 : 0; v += ((ramo === 'g' ? rz[2] : rz[0]) - v) * rel; } }
  else { v += (rz[0] - v) * (1 - Math.exp(-dt * 2.2)); ramo = v > (T.v < 1 ? W.espinodal(T.v)[1] : 1) || (rz[0] > 1 && v > 1) ? 'g' : rz[0] < 1 && v < 1 ? 'l' : ramo; if (rz[0] < 1 && v < 1.0) ramo = 'l'; x = ramo === 'g' ? 1 : 0; }
}
K.tela({alt: 'Cilindro com o fluido, isoterma de van der Waals no plano P-v e potencial de Gibbs em função da pressão', altura: L => L < 760 ? L * 2 : L * .47, pega: {desce(a, b) { if (G?.dentro(a, b, 4)) qual = 0; else if (Gg?.dentro(a, b, 4)) qual = 1; else return false; pegaEm(a, b); }, move: pegaEm}, desenhar(g, L, H) {
  const col = L < 760, cw = col ? L * .22 : L * .1, x0 = 10, ch = col ? H * .4 : H - 76, y1 = col ? ch + 24 : H - 44, e = (ch - 30) / 5.5, hv = Math.min(5.5, v) * e, duas = nuc.v && rz.length === 3 && x > .001 && x < .999, hl = duas ? Math.min(hv, (1 - x) * rz[0] * e) : 0;
  if (duas) { g.globalAlpha = .3; g.fillStyle = cor.azul; g.fillRect(x0, y1 - hl, cw, hl); g.globalAlpha = 1; }
  g.fillStyle = duas ? cor.texto : ramo === 'l' ? cor.azul : cor.laranja; g.beginPath(); bol.forEach(([a, b, f, w], i) => { const liq = duas && i / bol.length < 1 - x, h = duas ? (liq ? hl : hv - hl) : hv, y = duas ? (liq ? y1 : y1 - hl) : y1, X = x0 + 4 + (cw - 8) * Math.abs(((a + .06 * Math.sin(tt * w + f)) % 1 + 1) % 1), Y = y - 3 - (h - 6) * Math.min(1, Math.max(0, b + .04 * Math.cos(tt * w * 1.3 + f))); g.moveTo(X + 2, Y); g.arc(X, Y, 2, 0, 7); }); g.fill();
  g.strokeStyle = cor.fraco; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y1 - ch); g.lineTo(x0, y1); g.lineTo(x0 + cw, y1); g.lineTo(x0 + cw, y1 - ch); g.stroke(); g.fillStyle = cor.texto; g.fillRect(x0 + 2, y1 - hv - 11, cw - 4, 11);
  txt(g, duas ? 'líquido + vapor' : T.v >= 1 ? 'fluido' : ramo === 'l' ? 'líquido' : 'vapor', x0 + cw / 2, y1 + 17, {al: 'center', tam: 15});
  if (!duas && sat && rz.length === 3 && (ramo === 'g' ? p.v > sat.P * 1.002 : p.v < sat.P * .998)) txt(g, 'metaestável', x0 + cw / 2, y1 + 35, {al: 'center', tam: 14, cor: cor.amarelo});
  // P-v
  const gx = x0 + cw + 58, gw = col ? L - gx - 8 : L * .47 - 20, gh = col ? ch - 26 : H - 88; G = K.eixos(g, {x: gx, y: 28, w: gw, h: gh, xr: [.3, 5.5], yr: [0, 1.5], rx: '*v* / *v*_{cr}', ry: '*P* / *P*_{cr}'});
  const es = W.espinodal(T.v), faixa = (a, b) => { const n = 160, k = (b / a) ** (1 / n), q = []; for (let i = 0, z = a; i <= n; i++, z *= k) q.push([z, W.P(z, T.v)]); return q; };
  if (domo.v) { G.curva([...dom.map(([, s]) => [s.vl, s.P]), [1, 1], ...dom.slice().reverse().map(([, s]) => [s.vg, s.P])], cor.fraco, 1.5, {tr: [5, 5]}); }
  if (ar) for (const [a, b, c] of [[ar.r[0], ar.r[1], cor.verde], [ar.r[1], ar.r[2], cor.lilas]]) G.curva([[a, p.v], ...faixa(a, b), [b, p.v]], c, 1, {op: .5, fecha: true});
  if (es) { G.curva(faixa(.345, es[0]), cor.azul, 3); G.curva(faixa(es[0], es[1]), cor.fraco, 2.5, {tr: [6, 5]}); G.curva(faixa(es[1], 6), cor.laranja, 3); } else G.curva(faixa(.345, 6), cor.texto, 3);
  G.curva([[.3, p.v], [5.5, p.v]], cor.amarelo, 2); G.ponto(Math.min(5.45, v), p.v, cor.amarelo, 7, true);
  if (ar) { const d = ar.baixo - ar.cima, eq = Math.abs(d) < .004; txt(g, `área de baixo ${num(ar.baixo, 3)}`, gx + gw, 40, {al: 'right', tam: 15, cor: cor.verde}); txt(g, `área de cima ${num(ar.cima, 3)}`, gx + gw, 60, {al: 'right', tam: 15, cor: cor.lilas}); txt(g, eq ? 'iguais: esta é a pressão de transição' : d > 0 ? '*g* do líquido é menor' : '*g* do vapor é menor', gx + gw, 82, {al: 'right', tam: 15, cor: eq ? cor.amarelo : cor.texto}); }
  else txt(g, T.v >= 1 ? 'acima da crítica: desce sempre' : 'um só cruzamento', gx + gw, 40, {al: 'right', tam: 15, cor: cor.fraco});
  // g(P)
  const hx = col ? 46 : gx + gw + 46, hw = L - hx - 12, hy = col ? y1 + 84 : 28, hh = col ? H - hy - 44 : gh, g0 = sat ? W.g(sat.vg, T.v, sat.P) : W.g(1, T.v), Pc = sat ? sat.P : W.P(1, T.v);
  Gg = K.eixos(g, {x: hx, y: hy, w: hw, h: hh, xr: [PMI, PMA], yr: [-.75, .75], rx: '*P* / *P*_{cr}', ry: '*g*, a partir da transição', semY: true}); const gp = q => q.map(([z]) => [W.P(z, T.v), W.g(z, T.v) - g0]);
  if (es) { Gg.curva(gp(faixa(es[0], es[1])), cor.fraco, 2, {tr: [6, 5]}); Gg.curva(gp(faixa(.36, es[0])), cor.azul, 3); Gg.curva(gp(faixa(es[1], 12)), cor.laranja, 3); txt(g, 'vapor', Gg.X(Math.max(p.v, Pc)) + 12, Gg.Y(-.6), {cor: cor.laranja}); txt(g, 'líquido', hx + hw, Gg.Y(.5), {cor: cor.azul, al: 'right'}); } else Gg.curva(gp(faixa(.36, 12)), cor.texto, 3);
  Gg.curva([[p.v, -.75], [p.v, .75]], cor.amarelo, 2); rz.forEach((z, i) => Gg.ponto(p.v, W.g(z, T.v, p.v) - g0, rz.length === 3 && i === 1 ? cor.fraco : cor.amarelo, 5));
}});
K.laco(passo);
