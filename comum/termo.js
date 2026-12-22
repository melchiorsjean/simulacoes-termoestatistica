/* Motor T: relações fundamentais, caminhos no plano P-V e o fluido de van der Waals. SI, salvo indicação. */
const Termo = (() => {
  const R = 8.314;
  // "Fluido ideal de van der Waals" (Seção 3.5); com a = b = 0, gás ideal
  const fluido = ({a = 0, b = 0, c}) => ({a, b, c,
    T: (P, V, N = 1) => (P + a * N * N / V / V) * (V - N * b) / (N * R),
    P: (T, V, N = 1) => N * R * T / (V - N * b) - a * N * N / V / V,
    U: (T, V, N = 1) => c * N * R * T - a * N * N / V,
    S: (T, V, N = 1) => N * R * (c * Math.log(T) + Math.log((V - N * b) / N)),
    Tadiab: (T0, V0, V, N = 1) => T0 * ((V0 - N * b) / (V - N * b)) ** (1 / c),
    Tespinodal: (V, N = 1) => { const v = V / N; return 2 * a * (v - b) ** 2 / (R * v ** 3); }});
  // W = -∫P dV e Q = ∫T dS, cada um pela sua definição. A soma NÃO é imposta: compará-la a ΔU é o teste.
  function percorre(f, pts, N = 1) {
    const r = [{V: pts[0][0], P: pts[0][1], W: 0, Q: 0}]; let W = 0, Q = 0;
    for (let i = 1; i < pts.length; i++) { const [V0, P0] = pts[i - 1], [V1, P1] = pts[i];
      const n = Math.max(1, Math.ceil(60 * (Math.abs(V1 / V0 - 1) + Math.abs(P1 / P0 - 1))));
      for (let j = 1; j <= n; j++) { const u = (j - 1) / n, w = j / n, Va = V0 + (V1 - V0) * u, Vb = V0 + (V1 - V0) * w, Pa = P0 + (P1 - P0) * u, Pb = P0 + (P1 - P0) * w;
        const Ta = f.T(Pa, Va, N), Tb = f.T(Pb, Vb, N); W -= (Pa + Pb) / 2 * (Vb - Va); Q += (Ta + Tb) / 2 * (f.S(Tb, Vb, N) - f.S(Ta, Va, N)); r.push({V: Vb, P: Pb, W, Q}); } }
    return r;
  }
  // ---- van der Waals em variáveis reduzidas (Seção 9.4)
  const bis = (f, a, b, n = 60) => { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  const P = (v, T) => 8 * T / (3 * v - 1) - 3 / v / v, dP = (v, T) => -24 * T / (3 * v - 1) ** 2 + 6 / v ** 3;
  const g = (v, T, p = P(v, T)) => -8 * T / 3 * Math.log(3 * v - 1) - 3 / v + p * v;      // a menos de uma função de T
  const Tesp = v => (3 * v - 1) ** 2 / (4 * v ** 3);
  const espinodal = T => T >= 1 ? null : [bis(v => Tesp(v) - T, .3334, 1), bis(v => Tesp(v) - T, 1, 400)];
  // volumes em que a isoterma T cruza a pressão p: um ou três
  function raizes(p, T) { const h = v => P(v, T) - p, alto = Math.max(50, 20 * T / Math.max(p, 1e-3)), e = espinodal(T);
    if (!e) return [bis(h, .33334, alto)];
    const [a, b] = e, r = []; if (h(a) < 0) r.push(bis(h, .33334, a)); if (h(a) < 0 && h(b) > 0) r.push(bis(h, a, b)); if (h(b) > 0) r.push(bis(h, b, alto)); return r; }
  function saturacao(T) { if (T >= 1) return null; const [a, b] = espinodal(T), lo = Math.max(1e-6, P(a, T)) + 1e-9, hi = P(b, T) - 1e-9;
    const d = p => { const r = raizes(p, T); return g(r[0], T, p) - g(r[2], T, p); }, p = bis(d, lo, hi, 50), r = raizes(p, T); return {P: p, vl: r[0], vg: r[2]}; }
  // áreas entre a isoterma e a reta p, por integração numérica
  function areas(p, T) { const r = raizes(p, T); if (r.length < 3) return null;
    const I = (a, b) => { const n = 400, h = (b - a) / n; let s = P(a, T) + P(b, T); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * P(a + i * h, T); return s * h / 3; };
    return {r, baixo: p * (r[1] - r[0]) - I(r[0], r[1]), cima: I(r[1], r[2]) - p * (r[2] - r[1])}; }
  return {R, fluido, percorre, bis, vdw: {P, dP, g, Tesp, espinodal, raizes, saturacao, areas}};
})();
