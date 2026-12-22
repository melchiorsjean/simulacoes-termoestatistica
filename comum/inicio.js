/* Página inicial: a demonstração dos modos normais e a lista de páginas, montada do catálogo. */
(() => {
  const $ = i => document.getElementById(i), {cor, num, txt} = K, W1 = 2.2, W2 = W1 * Math.sqrt(3), R = 10 / 6, M = .36; let t = 0, a1 = .67, a2 = .39, v = 1, mexeu = false; const h = [];
  const tema = () => { $('tema').textContent = document.documentElement.dataset.tema === 'claro' ? 'Tema escuro' : 'Tema claro'; }; $('tema').onclick = () => { K.tema(document.documentElement.dataset.tema === 'claro' ? 'escuro' : 'claro'); tema(); }; tema();
  const f = () => $('div').value / 100;
  function fala() { const q = f(), so = $('so').checked; $('e1').textContent = num(100 * q, 0) + '%'; $('e2').textContent = num(100 - 100 * q, 0) + '%'; $('div').style.background = `linear-gradient(90deg,var(--azul) calc(13px + (100% - 26px)*${q}),var(--laranja) 0)`;
    $('fala').textContent = !mexeu ? 'Dois corpos, três molas, energia constante. A barra reparte a energia entre dois movimentos. Arraste-a.' : so && q < .04 ? 'O ponto parou, e a energia é a mesma de antes. Quem só visse o centro de massa diria que o atrito a consumiu. Toda a termodinâmica começa nessa energia que está lá e não se vê.' : so ? 'Agora leve a barra toda para a esquerda.' : q < .04 ? 'O centro de massa está parado. Marque a caixa e veja o que sobraria para um instrumento grosseiro.' : 'Marque a caixa para enxergar só o centro de massa, como faria um instrumento grosseiro.'; }
  $('div').oninput = $('so').onchange = () => { mexeu = true; fala(); }; fala();
  K.tela({alt: 'Dois corpos ligados por três molas, oscilando, e o gráfico do centro de massa', altura: L => Math.max(170, L * .3), desenhar(g, L, H) {
    const u = L / 10.6, X = x => L / 2 + x * u, y = H * .34, p = a1 * Math.cos(W1 * t), q = a2 * Math.cos(W2 * t), c1 = -R + p + q, c2 = R + p - q;
    const lin = (c, w, al, d) => { g.strokeStyle = c; g.lineWidth = w; g.globalAlpha = al; g.beginPath(); d(); g.stroke(); g.globalAlpha = 1; };
    for (const w of [-5, 5]) lin(cor.fraco, 4, 1, () => { g.moveTo(X(w), y - .7 * u); g.lineTo(X(w), y + .7 * u); });
    for (const [a, b] of [[-5, c1 - M], [c1 + M, c2 - M], [c2 + M, 5]]) lin(cor.fraco, 2, v, () => { g.moveTo(X(a), y); for (let i = 0; i <= 252; i++) { const s = i / 252, k = 18 * Math.PI * s; g.lineTo(X(a + .18 + (b - a - .36) * s + .13 * Math.cos(k) * Math.min(1, 12 * Math.min(s, 1 - s))), y - .17 * u * Math.sin(k)); } g.lineTo(X(b), y); });
    for (const [c, k] of [[c1, cor.verde], [c2, cor.lilas]]) { g.beginPath(); g.roundRect(X(c - M), y - M * u, 2 * M * u, 2 * M * u, .08 * u); g.globalAlpha = .28 * v; g.fillStyle = k; g.fill(); g.globalAlpha = v; g.strokeStyle = k; g.lineWidth = 2.5; g.stroke(); g.globalAlpha = 1; }
    g.setLineDash([5, 5]); lin(cor.amarelo, 1.5, .5, () => { g.moveTo(X(0), y - .65 * u); g.lineTo(X(0), y + .65 * u); }); g.setLineDash([]); const xc = X((c1 + c2) / 2); g.fillStyle = cor.amarelo; g.beginPath(); g.arc(xc, y, .11 * u, 0, 7); g.fill(); lin(cor.amarelo, 2, .6, () => g.arc(xc, y, .2 * u, 0, 7));
    const y0 = H * .82; lin(cor.fraco, 1, .5, () => { g.moveTo(X(-5), y0); g.lineTo(X(5), y0); }); lin(cor.amarelo, 2.5, 1, () => h.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](X(5) - (t - q[0]) * u * .8, y0 - q[1] * .5 * u))); txt(g, 'posição do centro de massa', X(-5), y0 - .72 * u, {tam: 14, cor: cor.amarelo});
  }});
  const passo = dt => { t += dt; const k = 1 - Math.exp(-dt / .12); a1 += (.95 * Math.sqrt(f()) - a1) * k; a2 += (.95 * Math.sqrt((1 - f()) / 3) - a2) * k; v += (($('so').checked ? .09 : 1) - v) * (1 - Math.exp(-dt / .25)); h.push([t, a1 * Math.cos(W1 * t)]); while (h[0][0] < t - 12.5) h.shift(); };
  for (let i = 0; i < 750; i++) passo(1 / 60); K.laco(passo);
  const pr = CATALOGO.filter(p => p.pronta); $('quantas').textContent = pr.length < CATALOGO.length ? `Já são ${pr.length} páginas de ${CATALOGO.length} planejadas.` : `São ${pr.length} páginas.`;
  for (const [id, tit, cap, tx] of PARTES) { const ps = pr.filter(p => p.parte === id); if (!ps.length) continue;
    $('trilhas').append(K.el('section', {className: 'trilha', id}, K.el('div', {}, K.el('h2', {textContent: tit}), K.el('p', {className: 'cap', textContent: cap}), K.el('p', {textContent: tx})),
      K.el('ul', {}, ...ps.map(p => K.el('li', {}, K.el('a', {href: `${p.pasta}/${p.arq}.html`, textContent: p.perg}), K.el('span', {textContent: `${p.tit} · ${p.sec}`})))))); }
})();
