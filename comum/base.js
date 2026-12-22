/* Base comum das simulações: página, controles, telas, gráficos, desafios e laço de tempo.
   Scripts clássicos, sem módulos, para abrir com dois cliques (file://). */
const K = (() => {
  const raiz = document.documentElement, cor = {}, NOMES = ['fundo','caixa','borda','texto','fraco','azul','laranja','amarelo','verde','lilas'];
  const el = (tag, props = {}, ...filhos) => { const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v);
    e.append(...filhos); return e; };
  const num = (x, casas = 2, sinal = false) => { if (Math.abs(x) < .5 * 10 ** -casas) x = 0;
    return (sinal && x > 0 ? '+' : '') + x.toLocaleString('pt-BR', {minimumFractionDigits: casas, maximumFractionDigits: casas}).replace('-', '−'); };
  const telas = [], passos = []; let pausado = false;

  // ---- tema e estado no endereço
  function tema(t) { raiz.dataset.tema = t; const c = getComputedStyle(raiz); for (const n of NOMES) cor[n] = c.getPropertyValue('--' + n).trim();
    try { localStorage.setItem('tema', t); } catch {} telas.forEach(d => d.suja = true); }
  let ini = 'escuro'; try { ini = localStorage.getItem('tema') || ini; } catch {}
  const url = new URLSearchParams(location.hash.slice(1)), campos = {};
  if (url.get('tema')) ini = url.get('tema') === 'claro' ? 'claro' : 'escuro';
  tema(ini);
  let agenda = 0;
  function guarda() { clearTimeout(agenda); agenda = setTimeout(() => {
    const p = new URLSearchParams(); for (const [k, f] of Object.entries(campos)) p.set(k, f());
    try { history.replaceState(null, '', '#' + p); } catch {} }, 250); }

  // ---- página
  function pagina(d) {
    document.title = d.titulo;
    const m = document.querySelector('main'), sim = document.getElementById('sim');
    const bt = (t, f, dica) => { const b = el('button', {type: 'button', textContent: t, title: dica}); b.onclick = () => f(b); return b; };
    const pausa = bt('Pausar', b => { pausado = !pausado; b.textContent = pausado ? 'Continuar' : 'Pausar'; }, 'Barra de espaço');
    const btTema = bt(raiz.dataset.tema === 'claro' ? 'Tema escuro' : 'Tema claro', b => { const c = raiz.dataset.tema !== 'claro'; tema(c ? 'claro' : 'escuro'); b.textContent = c ? 'Tema escuro' : 'Tema claro'; }, 'Para projetor');
    const cheia = bt('Tela cheia', () => document.fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen(), 'Tecla F');
    const nav = el('nav', {className: 'topo'}, el('a', {href: '../index.html', textContent: '← Todas as simulações'}), el('div', {}, pausa, btTema, cheia));
    m.prepend(nav, el('h1', {textContent: `${d.cod}  ${d.titulo}`}), el('p', {className: 'pergunta', textContent: d.pergunta}));
    const lista = (t, itens) => [el('h2', {textContent: t}), el('ul', {}, ...itens.map(i => el('li', {innerHTML: i})))];
    const des = el('section', {}, el('h2', {textContent: 'Preveja, mexa, confira'}), ...d.desafios.map(desafio));
    m.append(el('div', {className: 'notas'}, des, el('section', {}, ...lista('O que olhar', d.olhar), ...lista('O que é aproximado aqui', d.aprox),
      el('p', {innerHTML: `<b>No livro:</b> ${d.secoes}`}))));
    addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|BUTTON/.test(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); pausa.click(); } else if (e.key.toLowerCase() === 'f') cheia.click(); });
  }
  const metas = [];
  function desafio(d) {
    const cx = el('div', {className: 'des'}, el('p', {innerHTML: d.p}));
    const resp = el('p', {className: 'resp', innerHTML: d.exp, hidden: true});
    if (d.meta) { // objetivo a cumprir na simulação
      const est = el('p', {className: 'estado', textContent: 'Ainda não.'}); cx.append(est, resp);
      metas.push(() => { if (!cx.classList.contains('feito') && d.meta()) { cx.classList.add('feito'); est.textContent = 'Conseguiu.'; resp.hidden = false; } });
      return cx; }
    let marcada = -1; const bs = d.op.map((o, i) => { const b = el('button', {type: 'button', innerHTML: o}); b.setAttribute('aria-pressed', false);
      b.onclick = () => { if (!resp.hidden) return; marcada = i; bs.forEach((q, j) => q.setAttribute('aria-pressed', j === i)); conf.disabled = false; }; return b; });
    const est = el('p', {className: 'estado', textContent: 'Marque a sua previsão, teste na simulação e só então confira.'});
    const conf = el('button', {type: 'button', textContent: 'Já testei: conferir', disabled: true});
    conf.onclick = () => { const ok = marcada === d.certa; resp.hidden = false; conf.hidden = true; if (ok) cx.classList.add('feito');
      est.textContent = ok ? 'A sua previsão estava certa.' : 'A previsão era outra: ' + bs[d.certa].textContent + '.'; };
    cx.append(el('div', {className: 'botoes'}, ...bs), est, conf, resp); return cx;
  }
  setInterval(() => metas.forEach(f => f()), 200);

  // ---- controles
  const alvo = () => document.getElementById('controles');
  function barra({id, rot, min, max, passo = 'any', val, fmt = x => num(x), log = false, aoMudar = () => {}}) {
    const de = log ? Math.log : x => x, para = log ? Math.exp : x => x;
    if (url.has(id)) { const u = parseFloat(url.get(id)); if (isFinite(u)) val = Math.min(max, Math.max(min, u)); }
    const e = el('input', {type: 'range', id, min: de(min), max: de(max), step: log ? 'any' : passo}); e.value = de(val);
    const o = el('output', {htmlFor: id});
    const b = {el: e, v: val, set(v, avisa = true) { b.v = Math.min(max, Math.max(min, v)); e.value = de(b.v); mostra(); if (avisa) aoMudar(b.v); }, mostra: () => mostra()};
    const mostra = () => { o.textContent = fmt(b.v); e.setAttribute('aria-valuetext', o.textContent); guarda(); };
    e.oninput = () => { b.v = para(+e.value); mostra(); aoMudar(b.v); };
    if (log) e.onkeydown = q => { const s = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1}[q.key]; if (s) { q.preventDefault(); b.set(b.v * (max / min) ** (s / 50)); } };
    campos[id] = () => +b.v.toPrecision(5); mostra();
    alvo().append(el('div', {className: 'ctl'}, el('label', {htmlFor: id}, el('span', {innerHTML: rot}), o), e)); return b;
  }
  function caixa({id, rot, val = false, aoMudar = () => {}}) {
    if (url.has(id)) val = url.get(id) === '1';
    const e = el('input', {type: 'checkbox', id, checked: val}), b = {el: e, v: val, set(v) { e.checked = b.v = v; guarda(); aoMudar(v); }};
    e.onchange = () => { b.v = e.checked; guarda(); aoMudar(b.v); }; campos[id] = () => b.v ? 1 : 0;
    alvo().append(el('div', {className: 'ctl curto'}, el('label', {className: 'caixa'}, e, el('span', {innerHTML: rot})))); return b;
  }
  function escolha({id, rot, op, val, aoMudar = () => {}}) {
    if (url.has(id) && op.some(o => o[0] === url.get(id))) val = url.get(id);
    const e = el('select', {id}, ...op.map(([v, t]) => el('option', {value: v, textContent: t}))); e.value = val;
    const b = {el: e, v: val, set(v) { e.value = b.v = v; guarda(); aoMudar(v); }};
    e.onchange = () => { b.v = e.value; guarda(); aoMudar(b.v); }; campos[id] = () => b.v;
    alvo().append(el('div', {className: 'ctl curto'}, el('label', {htmlFor: id, textContent: rot}), e)); return b;
  }
  function botoes(...bs) { const es = bs.map(([t, f]) => { const b = el('button', {type: 'button', textContent: t}); b.onclick = () => f(b); return b; });
    alvo().append(el('div', {className: 'ctl curto botoes'}, ...es)); return es; }

  // ---- telas e gráficos
  function tela({alt, altura, desenhar, pega}) {
    const c = el('canvas', {role: 'img', 'aria-label': alt}), g = c.getContext('2d'), t = {el: c, g, L: 0, H: 0, suja: true};
    document.getElementById('sim').append(c);
    t.desenha = () => { const L = c.clientWidth, H = Math.round(altura(L)), d = Math.min(2.5, devicePixelRatio || 1);
      if (!L) return;
      if (c.width !== Math.round(L * d) || c.height !== Math.round(H * d)) { c.width = Math.round(L * d); c.height = Math.round(H * d); c.style.height = H + 'px'; }
      t.L = L; t.H = H; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, L, H); g.lineJoin = g.lineCap = 'round'; desenhar(g, L, H); };
    if (pega) { c.classList.add('pega'); let ativo = false; const xy = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      c.onpointerdown = e => { if (pega.desce(...xy(e)) === false) return; ativo = true; try { c.setPointerCapture(e.pointerId); } catch {} };
      c.onpointermove = e => { if (ativo) for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) pega.move(...xy(q)); };
      c.onpointerup = c.onpointercancel = () => { if (ativo) { ativo = false; pega.sobe?.(); } }; }
    telas.push(t); return t;
  }
  // texto com *itálico* e índice_{x}
  function txt(g, s, x, y, {tam = 15, cor: c = cor.texto, al = 'left', base = 'middle', peso = ''} = {}) {
    const ped = []; let it = false;
    for (const p of s.match(/\*|_\{[^}]*\}|_.|[^*_]+/g) || []) { if (p === '*') { it = !it; continue; }
      const sub = p[0] === '_'; ped.push({t: sub ? p.replace(/^_\{?|\}$/g, '') : p, f: `${it && !sub ? 'italic ' : ''}${peso} ${sub ? tam * .72 : tam}px Pagella,Palatino,Georgia,serif`, dy: sub ? tam * .28 : 0}); }
    let w = 0; for (const p of ped) { g.font = p.f; p.w = g.measureText(p.t).width; w += p.w; }
    if (al === 'center') x -= w / 2; if (al === 'right') x -= w;
    g.textAlign = 'left'; g.textBaseline = base; g.fillStyle = c;
    for (const p of ped) { g.font = p.f; g.fillText(p.t, x, y + p.dy); x += p.w; } return w;
  }
  function marcas(a, b, n = 5) { const p = 10 ** Math.floor(Math.log10((b - a) / n)), r = (b - a) / n / p, s = p * (r < 1.5 ? 1 : r < 3 ? 2 : r < 7.5 ? 5 : 10), v = [];
    for (let x = Math.ceil(a / s - 1e-9) * s; x <= b + 1e-9 * s; x += s) v.push(Math.abs(x) < 1e-9 * s ? 0 : x); return [v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))]; }
  function eixos(g, {x, y, w, h, xr, yr, rx, ry, tam = 14, semX, semY, logX, logY, titulo}) {
    const lx = logX ? Math.log : q => q, X = v => x + (lx(v) - lx(xr[0])) / (lx(xr[1]) - lx(xr[0])) * w, ly = logY ? Math.log : q => q, Y = v => y + h - (ly(v) - ly(yr[0])) / (ly(yr[1]) - ly(yr[0])) * h;
    const iX = p => { const f = (p - x) / w; return logX ? xr[0] * (xr[1] / xr[0]) ** f : xr[0] + f * (xr[1] - xr[0]); }, iY = p => yr[0] + (y + h - p) / h * (yr[1] - yr[0]);
    g.strokeStyle = cor.fraco; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h); g.lineTo(x + w, y + h); g.stroke();
    g.lineWidth = 1;
    if (!semX) { const [ms, cs] = logX ? [logX, null] : marcas(...xr, w < 260 ? 4 : 6); for (const v of ms) { g.beginPath(); g.moveTo(X(v), y + h); g.lineTo(X(v), y + h + 5); g.stroke(); txt(g, logX ? v.toLocaleString('pt-BR') : num(v, cs), X(v), y + h + 15, {tam: tam - 1, cor: cor.fraco, al: 'center'}); } }
    if (!semY) { const [ms, cs] = logY ? [logY, 0] : marcas(...yr, h < 200 ? 4 : 6); for (const v of ms) { g.beginPath(); g.moveTo(x, Y(v)); g.lineTo(x - 5, Y(v)); g.stroke(); txt(g, num(v, cs), x - 9, Y(v), {tam: tam - 1, cor: cor.fraco, al: 'right'}); } }
    txt(g, rx, x + w, y + h + (semX ? 16 : 34), {tam: tam + 1, al: 'right'}); txt(g, ry, x + (titulo ? 0 : 8), y - 13, {tam: tam + 1});
    const G = {X, Y, iX, iY, x, y, w, h, dentro: (px, py, m = 12) => px > x - m && px < x + w + m && py > y - m && py < y + h + m,
      recorta(f) { g.save(); g.beginPath(); g.rect(x, y - 1, w + 1, h + 2); g.clip(); f(); g.restore(); },
      curva(pts, c, larg = 2.5, {tr, op = 1, fecha} = {}) { G.recorta(() => { g.strokeStyle = c; g.lineWidth = larg; g.globalAlpha = op; if (tr) g.setLineDash(tr); g.beginPath(); let sobe = true;
          for (const p of pts) { if (!p || !isFinite(p[1])) { sobe = true; continue; } const a = X(p[0]), b = Math.max(-1e4, Math.min(1e4, Y(p[1]))); sobe ? g.moveTo(a, b) : g.lineTo(a, b); sobe = false; }
          if (fecha) { g.fillStyle = c; g.fill(); } else g.stroke(); }); },
      ponto(vx, vy, c, r = 6, anel) { const a = X(vx), b = Y(vy); g.fillStyle = c; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill();
        if (anel) { g.strokeStyle = c; g.lineWidth = 2; g.globalAlpha = .6; g.beginPath(); g.arc(a, b, r * 1.9, 0, 7); g.stroke(); g.globalAlpha = 1; } }};
    return G;
  }
  function seta(g, x1, y1, x2, y2, c, larg = 3) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = Math.min(11, L * .6);
    g.strokeStyle = g.fillStyle = c; g.lineWidth = larg; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - ux * p, y2 - uy * p); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - ux * p - uy * p * .6, y2 - uy * p + ux * p * .6); g.lineTo(x2 - ux * p + uy * p * .6, y2 - uy * p - ux * p * .6); g.fill(); }

  // ---- tempo: nunca reinicia; quadros longos são truncados
  function laco(passo) { let ant = 0; const q = z => { const dt = Math.min(.05, Math.max(0, (z - ant) / 1000)); ant = z; if (!pausado) passo(dt); telas.forEach(t => t.desenha()); requestAnimationFrame(q); };
    requestAnimationFrame(z => { ant = z; q(z); }); }
  return {el, num, cor, pagina, barra, caixa, escolha, botoes, tela, txt, eixos, seta, laco, guarda, campos, url, tema};
})();
