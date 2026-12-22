/* Motor R: modelo de Ising na rede quadrada, com a convenção do livro (cada par de vizinhos contribui com -2Jσσ').
   Temperatura em unidades de J/k_B; campo b em unidades de J (energia -bσ por spin). */
class Ising {
  constructor(L, semente = 7) { this.L = L; this.n = L * L; this.s = new Int8Array(this.n).fill(1); this.q = semente >>> 0 || 1; this.pilha = new Int32Array(this.n); }
  rnd() { let s = this.q; s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return this.q = s >>> 0; }
  sorteia() { for (let i = 0; i < this.n; i++) this.s[i] = this.rnd() & 1024 ? 1 : -1; }
  // uma varredura de Metropolis, em tabuleiro de xadrez (L par)
  varre(T, b = 0) {
    const {L, s} = this, p = new Float64Array(18); for (const a of [-1, 1]) for (let v = -4; v <= 4; v++) p[(a + 1) / 2 * 9 + v + 4] = Math.min(1, Math.exp(-(4 * a * v + 2 * b * a) / T)) * 4294967296;
    let q = this.q;
    for (let c = 0; c < 2; c++) for (let y = 0; y < L; y++) { const l = y * L, a = (y ? y - 1 : L - 1) * L, d = (y < L - 1 ? y + 1 : 0) * L;
      for (let x = (y + c) & 1; x < L; x += 2) { const e = s[l + x], v = s[a + x] + s[d + x] + s[l + (x ? x - 1 : L - 1)] + s[l + (x < L - 1 ? x + 1 : 0)];
        q ^= q << 13; q ^= q >>> 17; q ^= q << 5; if ((q >>> 0) < p[(e + 1) / 2 * 9 + v + 4]) s[l + x] = -e; } }
    this.q = q >>> 0;
  }
  // Wolff: inverte uma mancha inteira. Só vale sem campo.
  mancha(T) { const {L, n, s, pilha} = this, pr = (1 - Math.exp(-4 / T)) * 4294967296, i0 = this.rnd() % n, e = s[i0]; let k = 0, m = 1; pilha[k++] = i0; s[i0] = -e;
    while (k) { const i = pilha[--k], x = i % L, y = i - x; for (const j of [y + (x ? x - 1 : L - 1), y + (x < L - 1 ? x + 1 : 0), (y ? y - L : n - L) + x, (y < n - L ? y + L : 0) + x])
      if (s[j] === e && this.rnd() < pr) { s[j] = -e; pilha[k++] = j; m++; } }
    return m; }
  m() { let a = 0; for (let i = 0; i < this.n; i++) a += this.s[i]; return a / this.n; }
  // energia por spin, em J, sem campo
  e() { const {L, s, n} = this; let a = 0; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) a += s[y * L + x] * (s[y * L + (x + 1) % L] + s[(y + 1) % L * L + x]); return -2 * a / n; }
  // blocos 3 x 3 pela maioria: a rede vista três vezes mais de longe
  static afasta(s, L) { const M = L / 3, r = new Int8Array(M * M); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { let a = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) a += s[(3 * y + j) * L + 3 * x + i]; r[y * M + x] = a > 0 ? 1 : -1; } return r; }
  static Tc = 4 / Math.log(1 + Math.SQRT2);
  static onsager(T) { return T >= Ising.Tc ? 0 : (1 - Math.sinh(4 / T) ** -4) ** .125; }
}
