/* Motor M: discos rígidos em duas dimensões, com um êmbolo móvel. Unidades: massa 1, k_B 1. */
class Gas {
  constructor({N = 600, L = 2, H = 1, r = .006, T = 1, semente = 1}) {
    Object.assign(this, {N, L, H, r, xp: L, w: 0, W: 0, t: 0}); this.s = semente >>> 0 || 1;
    this.x = new Float64Array(N); this.y = new Float64Array(N); this.vx = new Float64Array(N); this.vy = new Float64Array(N);
    const nx = Math.ceil(Math.sqrt(N * L / H)), ny = Math.ceil(N / nx);
    for (let i = 0; i < N; i++) { this.x[i] = (i % nx + .5) / nx * (L - 2 * r) + r; this.y[i] = (Math.floor(i / nx) + .5) / ny * (H - 2 * r) + r; this.vx[i] = this.gauss(); this.vy[i] = this.gauss(); }
    let a = 0, b = 0; for (let i = 0; i < N; i++) { a += this.vx[i] / N; b += this.vy[i] / N; } for (let i = 0; i < N; i++) { this.vx[i] -= a; this.vy[i] -= b; }
    this.escala(Math.sqrt(T / this.T()));
  }
  rnd() { let s = this.s; s ^= s << 13; s ^= s >>> 17; s ^= s << 5; this.s = s >>> 0; return this.s / 4294967296; }
  gauss() { return Math.sqrt(-2 * Math.log(1 - this.rnd())) * Math.cos(2 * Math.PI * this.rnd()); }
  escala(f) { for (let i = 0; i < this.N; i++) { this.vx[i] *= f; this.vy[i] *= f; } }
  U() { let e = 0; for (let i = 0; i < this.N; i++) e += this.vx[i] ** 2 + this.vy[i] ** 2; return e / 2; }
  T() { return this.U() / this.N; }                      // duas dimensões: U = N k_B T
  A() { return this.xp * this.H; }
  // S/Nk_B do equilíbrio com esta energia e esta área: gás ideal (c = 1) mais a área excluída (Henderson)
  S(T = this.T(), A = this.A()) { const e = this.N * Math.PI * this.r ** 2 / A, n = 20; let I = 0;
    for (let i = 0; i < n; i++) { const q = e * (i + .5) / n; I += ((1 + q * q / 8) / (1 - q) ** 2 - 1) / q * e / n; } return Math.log(T) + Math.log(A) - I; }
  Tadiab(S, A) { return Math.exp(S - this.S(1, A)); }     // temperatura no estado de entropia S e área A
  passo(dt) {
    const {N, H, r, x, y, vx, vy} = this; this.xp += this.w * dt; this.t += dt; const xp = this.xp, w = this.w;
    for (let i = 0; i < N; i++) {
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (x[i] < r) { x[i] = 2 * r - x[i]; if (vx[i] < 0) vx[i] = -vx[i]; }
      if (y[i] < r) { y[i] = 2 * r - y[i]; if (vy[i] < 0) vy[i] = -vy[i]; } else if (y[i] > H - r) { y[i] = 2 * (H - r) - y[i]; if (vy[i] > 0) vy[i] = -vy[i]; }
      if (x[i] > xp - r) { x[i] = Math.max(r, 2 * (xp - r) - x[i]); if (vx[i] > w) { const v = 2 * w - vx[i]; this.W += (v * v - vx[i] * vx[i]) / 2; vx[i] = v; } }
    }
    this.choques(dt);
  }
  choques(dt) {
    const {N, H, r, x, y, vx, vy} = this, d = 2 * r, nx = Math.max(1, Math.floor(this.xp / Math.max(d, .03))), ny = Math.max(1, Math.floor(H / Math.max(d, .03))), cx = nx / this.xp, cy = ny / H;
    if (!this.cab || this.cab.length < nx * ny) this.cab = new Int32Array(nx * ny + 64); this.prox ||= new Int32Array(N); const {cab, prox} = this; cab.fill(-1);
    for (let i = 0; i < N; i++) { const a = Math.min(nx - 1, x[i] * cx | 0), b = Math.min(ny - 1, y[i] * cy | 0);
      for (let q = Math.max(0, b - 1); q <= Math.min(ny - 1, b + 1); q++) for (let p = Math.max(0, a - 1); p <= Math.min(nx - 1, a + 1); p++)
        for (let j = cab[q * nx + p]; j >= 0; j = prox[j]) { const dx = x[i] - x[j], dy = y[i] - y[j], s = dx * dx + dy * dy; if (s >= d * d || s === 0) continue;
          const ux = vx[i] - vx[j], uy = vy[i] - vy[j], q1 = ux * dx + uy * dy; if (q1 >= 0) continue;
          // volta ao instante exato do contato, troca as componentes normais e avança de novo o mesmo tempo
          const vv = ux * ux + uy * uy, tau = Math.min(dt, (q1 + Math.sqrt(Math.max(0, q1 * q1 + vv * (d * d - s)))) / vv);
          let nx_ = dx - ux * tau, ny_ = dy - uy * tau; const h = Math.hypot(nx_, ny_); nx_ /= h; ny_ /= h ; const u = ux * nx_ + uy * ny_; if (u >= 0) continue;
          vx[i] -= u * nx_; vy[i] -= u * ny_; vx[j] += u * nx_; vy[j] += u * ny_;
          x[i] -= u * nx_ * tau; y[i] -= u * ny_ * tau; x[j] += u * nx_ * tau; y[j] += u * ny_ * tau; }
      const c = b * nx + a; prox[i] = cab[c]; cab[c] = i; }
  }
}
/* Moléculas que se atraem (Lennard-Jones cortado em 2,5 e deslocado), em duas dimensões, com bordas periódicas.
   Unidades: massa, sigma, epsilon e k_B iguais a 1. */
class Atrai {
  constructor({N = 400, L = 40, T = .5, semente = 7}) { Object.assign(this, {N, L, W: 0}); this.s = semente; for (const k of ['x', 'y', 'vx', 'vy', 'fx', 'fy']) this[k] = new Float64Array(N); this.viz = new Uint8Array(N); this.prox = new Int32Array(N);
    const n = Math.ceil(Math.sqrt(N)), d = Math.min(L / n, 1.12); for (let i = 0; i < N; i++) { this.x[i] = L / 2 + (i % n - n / 2 + .5 + .02 * this.g()) * d; this.y[i] = L / 2 + (Math.floor(i / n) - n / 2 + .5 + .02 * this.g()) * d; this.vx[i] = this.g() * Math.sqrt(T); this.vy[i] = this.g() * Math.sqrt(T); } this.dobra(); this.forcas(); }
  r() { this.s = this.s * 16807 % 2147483647; return this.s / 2147483647; } g() { return Math.sqrt(-2 * Math.log(1 - this.r())) * Math.cos(6.283185307 * this.r()); }
  dobra() { const {x, y, L, N} = this; for (let i = 0; i < N; i++) { x[i] -= L * Math.floor(x[i] / L); y[i] -= L * Math.floor(y[i] / L); } }
  forcas() { const {N, L, x, y, fx, fy, viz, prox} = this, m = Math.max(3, Math.floor(L / 2.5)), c = m / L, rc = 6.25, u0 = 4 * (2.5 ** -12 - 2.5 ** -6); if (!this.cab || this.cab.length !== m * m) this.cab = new Int32Array(m * m); const cab = this.cab; cab.fill(-1); fx.fill(0); fy.fill(0); viz.fill(0); let U = 0, w = 0;
    for (let i = 0; i < N; i++) { const a = Math.min(m - 1, x[i] * c | 0), b = Math.min(m - 1, y[i] * c | 0); for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) for (let j = cab[(b + q + m) % m * m + (a + p + m) % m]; j >= 0; j = prox[j]) { let dx = x[i] - x[j], dy = y[i] - y[j]; dx -= L * Math.round(dx / L); dy -= L * Math.round(dy / L); const r2 = dx * dx + dy * dy; if (r2 >= rc) continue; const s = 1 / r2, s6 = s * s * s, f = 24 * s6 * (2 * s6 - 1) * s; U += 4 * s6 * (s6 - 1) - u0; w += f * r2; fx[i] += f * dx; fy[i] += f * dy; fx[j] -= f * dx; fy[j] -= f * dy; if (r2 < 2.25) { viz[i]++; viz[j]++; } } const k = b * m + a; prox[i] = cab[k]; cab[k] = i; } this.Up = U; this.vir = w; }
  passo(h) { const {N, x, y, vx, vy, fx, fy} = this; for (let i = 0; i < N; i++) { vx[i] += h / 2 * fx[i]; vy[i] += h / 2 * fy[i]; x[i] += h * vx[i]; y[i] += h * vy[i]; } this.dobra(); this.forcas(); for (let i = 0; i < N; i++) { vx[i] += h / 2 * fx[i]; vy[i] += h / 2 * fy[i]; } }
  K() { let e = 0; for (let i = 0; i < this.N; i++) e += this.vx[i] ** 2 + this.vy[i] ** 2; return e / 2; }
  T() { return this.K() / this.N; } U() { return this.K() + this.Up; }
  banho(T, p) { const a = Math.sqrt(T); for (let i = 0; i < this.N; i++) if (this.r() < p) { this.vx[i] = a * this.g(); this.vy[i] = a * this.g(); } }   // termostato de Andersen
  aquece(dU) { const k = this.K(), f = Math.sqrt(Math.max(.2, 1 + dU / k)); for (let i = 0; i < this.N; i++) { this.vx[i] *= f; this.vy[i] *= f; } }
  caixa(L) { const f = L / this.L; for (let i = 0; i < this.N; i++) { this.x[i] = (this.x[i] - this.L / 2) + L / 2; this.y[i] = (this.y[i] - this.L / 2) + L / 2; } this.L = L; this.dobra(); }
}
