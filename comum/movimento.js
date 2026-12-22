/* Motor E: equações de movimento. Massa 1, constante das molas 1. */
class Cadeia { // N átomos entre paredes fixas; força da mola f(r) = r + a r² + a² r³
  constructor(N = 31, a = 0) { this.N = N; this.a = a; this.q = new Float64Array(N + 2); this.p = new Float64Array(N + 2); this.f = new Float64Array(N + 2); this.t = 0; const m = N + 1; this.sen = Array.from({length: N + 1}, (_, k) => Float64Array.from({length: N + 2}, (_, i) => Math.sqrt(2 / m) * Math.sin(Math.PI * k * i / m))); this.w = Array.from({length: N + 1}, (_, k) => 2 * Math.sin(Math.PI * k / 2 / m)); }
  modo(k, A) { for (let i = 1; i <= this.N; i++) { this.q[i] = A * Math.sin(Math.PI * k * i / (this.N + 1)); this.p[i] = 0; } this.t = 0; this.forca(); }
  forca() { const {q, f, a, N} = this; let ant = 0; for (let i = 0; i <= N; i++) { const r = q[i + 1] - q[i], F = r * (1 + a * r * (1 + a * r)); if (i) f[i] = F - ant; ant = F; } }
  passo(h) { const {q, p, f, N} = this; for (let i = 1; i <= N; i++) { p[i] += h / 2 * f[i]; q[i] += h * p[i]; } this.forca(); for (let i = 1; i <= N; i++) p[i] += h / 2 * f[i]; this.t += h; }
  E() { let e = 0; for (let i = 0; i <= this.N; i++) { const r = this.q[i + 1] - this.q[i], z = this.a * r; e += this.p[i] ** 2 / 2 + r * r * (.5 + z / 3 + z * z / 4); } return e; }
  modos() { const r = [0]; for (let k = 1; k <= this.N; k++) { let Q = 0, P = 0; const s = this.sen[k]; for (let i = 1; i <= this.N; i++) { Q += s[i] * this.q[i]; P += s[i] * this.p[i]; } r.push((P * P + (this.w[k] * Q) ** 2) / 2); } return r; }
  filtra(K) { const r = new Float64Array(this.N + 2); for (let k = 1; k <= K; k++) { let Q = 0; const s = this.sen[k]; for (let i = 1; i <= this.N; i++) Q += s[i] * this.q[i]; for (let i = 1; i <= this.N; i++) r[i] += Q * s[i]; } return r; }
}
