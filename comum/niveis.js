/* Motor N: contagem de microestados, níveis de energia e sorteios. Unidades: k_B = 1. */
const Niveis = {
  // gerador de números ao acaso com semente
  sorte(s = 7) { s = s >>> 0 || 1; const r = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; r.int = n => r() * n | 0; r.g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); return r; },
  lnf(n) { const t = this._t ||= [0]; if (n > 20000) return n * Math.log(n) - n + .5 * Math.log(2 * Math.PI * n) + 1 / (12 * n); while (t.length <= n) t.push(t.at(-1) + Math.log(t.length)); return t[n]; },
  lnC(n, k) { return k < 0 || k > n ? -Infinity : this.lnf(n) - this.lnf(k) - this.lnf(n - k); },
  // maneiras de repartir q quanta entre N osciladores (Einstein)
  lnE(N, q) { return q < 0 ? -Infinity : N === 0 ? (q === 0 ? 0 : -Infinity) : this.lnC(q + N - 1, q); },
  // conjunto canônico de um sistema com níveis [[energia, degenerescência], ...]
  canonico(nv, T) { const e0 = Math.min(...nv.map(n => n[0])), w = nv.map(([e, g]) => g * Math.exp(-(e - e0) / T)), Z = w.reduce((a, b) => a + b, 0), p = w.map(x => x / Z); let U = 0, U2 = 0; nv.forEach(([e], i) => { U += p[i] * (e - e0); U2 += p[i] * (e - e0) ** 2; }); return {Z, p, U: U + e0, C: (U2 - U * U) / T ** 2, S: Math.log(Z) + U / T, F: e0 - T * Math.log(Z)}; },
  // capacidade térmica de um modo de energia x (em unidades de k_B T)
  einstein(x) { if (x < 1e-4) return 1; if (x > 500) return 0; const s = Math.sinh(x / 2); return x * x / 4 / (s * s); },
  // Osciladores que trocam quanta aos pares. Cada salto tem o mesmo peso que o inverso, e todos os microestados ficam igualmente prováveis.
  salta(n, r, vezes) { const N = n.length; for (let k = 0; k < vezes; k++) { const i = r.int(N), j = r.int(N); if (n[i] > 0 && i !== j) { n[i]--; n[j]++; } } },
  // desenha osciladores em uma grade, com a cor dada pelo número de quanta
  grade(g, x, y, w, h, n, de, ate, cor, cheio) { const N = ate - de, c = Math.max(1, Math.ceil(Math.sqrt(N * w / h))), l = Math.ceil(N / c), d = Math.min(w / c, h / l), x0 = x + (w - d * c) / 2; for (let k = 0; k < N; k++) { const v = Math.min(1, n[de + k] / cheio); g.globalAlpha = .1 + .9 * v; g.fillStyle = cor; g.fillRect(x0 + (k % c) * d + d * .06, y + Math.floor(k / c) * d + d * .06, d * .88, d * .88); } g.globalAlpha = 1; return {d, c, x0}; }
};
