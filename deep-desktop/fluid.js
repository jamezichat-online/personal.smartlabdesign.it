// Deep Desktop · SmartLabDesign. 2D FLIP water: particles carry the liquid, a staggered
// grid keeps it incompressible, floating bodies are moving solids it has to flow around.
const FLUID = 0, AIR = 1, SOLID = 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** signed distance to a rounded box centred at 0, and its outward normal */
function roundBox(x, y, bx, by, r, out) {
  const ax = Math.abs(x), ay = Math.abs(y);
  const qx = ax - bx + r, qy = ay - by + r;
  if (qx > 0 && qy > 0) {
    const l = Math.hypot(qx, qy) || 1;
    out[0] = (Math.sign(x) * qx) / l; out[1] = (Math.sign(y) * qy) / l;
    return l - r;
  }
  if (qx > qy) { out[0] = Math.sign(x) || 1; out[1] = 0; } else { out[0] = 0; out[1] = Math.sign(y) || 1; }
  return Math.max(qx, qy) - r;
}

export class Fluid {
  constructor(W, H, h = 9) {
    this.W = W; this.H = H; this.h = h;
    this.nx = Math.ceil(W / h) + 1; this.ny = Math.ceil(H / h) + 1;
    const n = this.nx * this.ny;
    for (const k of ['u', 'v', 'du', 'dv', 'pu', 'pv', 's', 'rho', 'bu', 'bv']) this[k] = new Float32Array(n);
    this.type = new Int32Array(n);
    this.isBody = new Uint8Array(n);
    this.r = 0.3 * h;
    this.max = 36000;
    this.pos = new Float32Array(this.max * 2);
    this.vel = new Float32Array(this.max * 2);
    this.foam = new Float32Array(this.max);
    this.pos2 = new Float32Array(this.max * 2);
    this.vel2 = new Float32Array(this.max * 2);
    this.foam2 = new Float32Array(this.max);
    this.fl = new Int32Array(n);
    this.nf = 0;
    this.count = 0;
    this.cs = 2.2 * this.r;
    this.hx = Math.ceil(W / this.cs) + 2; this.hy = Math.ceil(H / this.cs) + 2;
    this.first = new Int32Array(this.hx * this.hy + 1);
    this.ids = new Int32Array(this.max);
    this.cellOf = new Int32Array(this.max);
    this.rho0 = 0;
    this.surf = new Float32Array(this.nx);
    this.raw = new Float32Array(this.nx);
    this.blocked = new Uint8Array(this.nx);
    this.tw = Math.ceil(W / 4) + 1; this.th = Math.ceil(H / 4) + 1;
    this.dens = new Float32Array(this.tw * this.th);
    this.froth = new Float32Array(this.tw * this.th);
    this.tmp = new Float32Array(this.tw * this.th);
    this.last = new Float32Array(this.tw * this.th);
    this.bytes = new Uint8Array(this.tw * this.th * 4);
    this.area = 2 * this.r * Math.sqrt(3) * this.r;
    this.K = ((Math.PI * 2.2 * 2.2) / 3) * (16 / this.area);
    this.maxSpeed = 0;
    this.visc = 0.42;
    this.n2 = [0, 0];
  }

  add(x, y, vx = 0, vy = 0) {
    if (this.count >= this.max) return;
    const i = this.count++;
    this.pos[2 * i] = x; this.pos[2 * i + 1] = y;
    this.vel[2 * i] = vx; this.vel[2 * i + 1] = vy;
    this.foam[i] = 0;
  }

  remove(i) {
    const l = --this.count;
    this.pos[2 * i] = this.pos[2 * l]; this.pos[2 * i + 1] = this.pos[2 * l + 1];
    this.vel[2 * i] = this.vel[2 * l]; this.vel[2 * i + 1] = this.vel[2 * l + 1];
    this.foam[i] = this.foam[l];
  }

  /** a still tank filled to `level` px */
  fill(level) {
    const { h, r } = this;
    this.count = 0;
    const dx = 2 * r, dy = (Math.sqrt(3) / 2) * dx;
    let row = 0;
    for (let y = h + r; y < level; y += dy, row++)
      for (let x = h + r + (row % 2 ? r : 0); x < (this.nx - 1) * h - r; x += dx) this.add(x, y);
    this.perPx = this.count / Math.max(1, level - h);
    this.rho0 = 0;
    this.surf.fill(level);
  }

  // ------------------------------------------------------------- simulation

  step(dt, gx, gy, bodies) {
    const sub = this.maxSpeed * dt > this.h * 1.2 ? 2 : 1;
    for (let k = 0; k < sub; k++) {
      const d = dt / sub;
      this.solids(bodies);
      this.integrate(d, gx, gy);
      this.separate(2);
      this.collide(bodies);
      this.toGrid();
      this.density();
      this.solve(this.iters ?? 34, d);
      this.toParticles(0.9);
      this.aerate(d);
    }
    this.surface();
    if (!this.gpu) this.raster();
  }

  solids(bodies) {
    const { nx, ny, h, s, bu, bv, isBody } = this;
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const c = i * ny + j;
        s[c] = i === 0 || j === 0 || i === nx - 1 || j === ny - 1 ? 0 : 1;
        bu[c] = bv[c] = 0;
        isBody[c] = 0;
      }
    const n = this.n2;
    for (const b of bodies) {
      const R = Math.hypot(b.w, b.h) / 2;
      const co = Math.cos(b.angle), si = Math.sin(b.angle);
      const i0 = clamp(Math.floor((b.x - R) / h), 1, nx - 2), i1 = clamp(Math.floor((b.x + R) / h), 1, nx - 2);
      const j0 = clamp(Math.floor((b.y - R) / h), 1, ny - 2), j1 = clamp(Math.floor((b.y + R) / h), 1, ny - 2);
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
          const x = (i + 0.5) * h, y = (j + 0.5) * h, dx = x - b.x, dy = y - b.y;
          if (roundBox(co * dx + si * dy, -si * dx + co * dy, b.w / 2, b.h / 2, b.radius, n) > 0) continue;
          const c = i * ny + j;
          s[c] = 0; isBody[c] = 1;
          bu[c] = b.vx - b.va * dy; bv[c] = b.vy + b.va * dx;
        }
    }
  }

  integrate(dt, gx, gy) {
    const { pos, vel } = this;
    let m = 0;
    const keep = Math.exp(-dt * this.visc), calm = Math.exp(-dt * (this.visc + (this.calmK ?? 5)));
    for (let i = 0; i < this.count; i++) {
      // fast water stays lively; slow water is damped hard, so a pool comes to rest
      const sp2 = vel[2 * i] * vel[2 * i] + vel[2 * i + 1] * vel[2 * i + 1], kk = sp2 < 110 * 110 ? calm : keep;
      vel[2 * i] = vel[2 * i] * kk + gx * dt; vel[2 * i + 1] = vel[2 * i + 1] * kk + gy * dt;
      if (sp2 > 1000 * 1000) { const s = 1000 / Math.sqrt(sp2); vel[2 * i] *= s; vel[2 * i + 1] *= s; }   // water is never flung faster than a splash can be
      pos[2 * i] += vel[2 * i] * dt; pos[2 * i + 1] += vel[2 * i + 1] * dt;
      const q = vel[2 * i] * vel[2 * i] + vel[2 * i + 1] * vel[2 * i + 1];
      if (q > m) m = q;
    }
    this.maxSpeed = Math.sqrt(m);
  }

  /** keep particles one diameter apart, so the volume is kept. Particles are first
   *  re-sorted by cell, so neighbours sit next to each other in memory. */
  separate(iters) {
    const { cs, hx, hy, first, cellOf } = this;
    const N = hx * hy, n = this.count;
    let { pos, vel, foam } = this;
    first.fill(0);
    for (let i = 0; i < n; i++) {
      const c = clamp(Math.floor(pos[2 * i] / cs), 0, hx - 1) * hy + clamp(Math.floor(pos[2 * i + 1] / cs), 0, hy - 1);
      cellOf[i] = c; first[c]++;
    }
    for (let c = 1; c <= N; c++) first[c] += first[c - 1];
    const P = this.pos2, V = this.vel2, Fo = this.foam2;
    for (let i = n - 1; i >= 0; i--) {
      const d = --first[cellOf[i]];
      P[2 * d] = pos[2 * i]; P[2 * d + 1] = pos[2 * i + 1];
      V[2 * d] = vel[2 * i]; V[2 * d + 1] = vel[2 * i + 1];
      Fo[d] = foam[i];
    }
    this.pos2 = pos; this.vel2 = vel; this.foam2 = foam;
    this.pos = pos = P; this.vel = V; this.foam = foam = Fo;
    const min = 2 * this.r, min2 = min * min;
    for (let it = 0; it < iters; it++)
      for (let x = 0; x < hx; x++)
        for (let y = 0; y < hy; y++) {
          const c = x * hy + y, a = first[c], e = first[c + 1];
          if (a === e) continue;
          for (let i = a; i < e; i++) {
            // each pair once: rest of this cell, then the four cells ahead
            for (let k = 0; k < 5; k++) {
              let j0, j1;
              if (k === 0) { j0 = i + 1; j1 = e; }
              else {
                const nx_ = k === 1 ? x : x + 1, ny_ = k === 1 ? y + 1 : y + k - 3;
                if (nx_ >= hx || ny_ < 0 || ny_ >= hy) continue;
                const cc = nx_ * hy + ny_; j0 = first[cc]; j1 = first[cc + 1];
              }
              for (let j = j0; j < j1; j++) {
                let dx = pos[2 * j] - pos[2 * i], dy = pos[2 * j + 1] - pos[2 * i + 1];
                const d2 = dx * dx + dy * dy;
                if (d2 > min2 || d2 === 0) continue;
                const d = Math.sqrt(d2), s = (0.5 * (min - d)) / d;
                dx *= s; dy *= s;
                pos[2 * i] -= dx; pos[2 * i + 1] -= dy;
                pos[2 * j] += dx; pos[2 * j + 1] += dy;
                if (it === 0) { const f = (foam[i] - foam[j]) * 0.03; foam[i] -= f; foam[j] += f; }
              }
            }
          }
        }
  }

  collide(bodies) {
    const { pos, vel, h, r } = this;
    const x0 = h + r, x1 = (this.nx - 1) * h - r, y0 = h + r, y1 = (this.ny - 1) * h - r;
    for (let i = 0; i < this.count; i++) {
      const x = pos[2 * i], y = pos[2 * i + 1];
      if (x < x0) { pos[2 * i] = x0; vel[2 * i] = 0; } else if (x > x1) { pos[2 * i] = x1; vel[2 * i] = 0; }
      if (y < y0) { pos[2 * i + 1] = y0; vel[2 * i + 1] = 0; } else if (y > y1) { pos[2 * i + 1] = y1; vel[2 * i + 1] = 0; }
    }
    const n = this.n2, mp = (this.area / 10000) * 0.55;
    for (const b of bodies) {
      const R = Math.hypot(b.w, b.h) / 2 + r, R2 = R * R;
      const co = Math.cos(b.angle), si = Math.sin(b.angle);
      for (let i = 0; i < this.count; i++) {
        const dx = pos[2 * i] - b.x, dy = pos[2 * i + 1] - b.y;
        if (dx * dx + dy * dy > R2) continue;
        const sd = roundBox(co * dx + si * dy, -si * dx + co * dy, b.w / 2, b.h / 2, b.radius, n) - r;
        if (sd >= 0) continue;
        const nX = co * n[0] - si * n[1], nY = si * n[0] + co * n[1];
        const px = (pos[2 * i] -= nX * sd), py = (pos[2 * i + 1] -= nY * sd);
        const vbx = b.vx - b.va * (py - b.y), vby = b.vy + b.va * (px - b.x);
        const vn = (vel[2 * i] - vbx) * nX + (vel[2 * i + 1] - vby) * nY;
        if (vn >= 0) continue;
        vel[2 * i] -= vn * nX; vel[2 * i + 1] -= vn * nY;
        // water slamming into a piece pushes it
        if (vn < -260 && !b.held) b.impulse(mp * 0.25 * (vn + 260) * nX, mp * 0.25 * (vn + 260) * nY, px, py);
      }
    }
  }

  toGrid() {
    const { nx, ny, h, u, v, du, dv, pu, pv, type, s, bu, bv, pos, vel } = this;
    u.fill(0); v.fill(0); du.fill(0); dv.fill(0);
    for (let c = 0; c < nx * ny; c++) type[c] = s[c] === 0 ? SOLID : AIR;
    for (let i = 0; i < this.count; i++) {
      const c = clamp(Math.floor(pos[2 * i] / h), 0, nx - 1) * ny + clamp(Math.floor(pos[2 * i + 1] / h), 0, ny - 1);
      if (type[c] === AIR) type[c] = FLUID;
    }
    let nf = 0;
    for (let i = 1; i < nx - 1; i++) for (let j = 1; j < ny - 1; j++) if (type[i * ny + j] === FLUID) this.fl[nf++] = i * ny + j;
    this.nf = nf;
    for (let comp = 0; comp < 2; comp++) {
      const f = comp ? v : u, d = comp ? dv : du, ox = comp ? h / 2 : 0, oy = comp ? 0 : h / 2;
      for (let i = 0; i < this.count; i++) {
        const x = clamp(pos[2 * i], h, (nx - 1) * h) - ox, y = clamp(pos[2 * i + 1], h, (ny - 1) * h) - oy;
        const xa = Math.min(Math.floor(x / h), nx - 2), tx = (x - xa * h) / h, xb = Math.min(xa + 1, nx - 2);
        const ya = Math.min(Math.floor(y / h), ny - 2), ty = (y - ya * h) / h, yb = Math.min(ya + 1, ny - 2);
        const sx = 1 - tx, sy = 1 - ty, q = vel[2 * i + comp];
        const w0 = sx * sy, w1 = tx * sy, w2 = tx * ty, w3 = sx * ty;
        const n0 = xa * ny + ya, n1 = xb * ny + ya, n2 = xb * ny + yb, n3 = xa * ny + yb;
        f[n0] += w0 * q; d[n0] += w0; f[n1] += w1 * q; d[n1] += w1;
        f[n2] += w2 * q; d[n2] += w2; f[n3] += w3 * q; d[n3] += w3;
      }
      for (let c = 0; c < nx * ny; c++) if (d[c] > 0) f[c] /= d[c];
    }
    // faces touching a solid move with it
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const c = i * ny + j, sc = type[c] === SOLID;
        if (i > 0) {
          const l = c - ny, sl = type[l] === SOLID;
          if (sc || sl) u[c] = sc && sl ? 0.5 * (bu[c] + bu[l]) : sc ? bu[c] : bu[l];
        }
        if (j > 0) {
          const b = c - 1, sb = type[b] === SOLID;
          if (sc || sb) v[c] = sc && sb ? 0.5 * (bv[c] + bv[b]) : sc ? bv[c] : bv[b];
        }
      }
    pu.set(u); pv.set(v);
  }

  density() {
    const { nx, ny, h, rho, pos } = this;
    rho.fill(0);
    const hh = h / 2;
    for (let i = 0; i < this.count; i++) {
      const x = clamp(pos[2 * i], h, (nx - 1) * h) - hh, y = clamp(pos[2 * i + 1], h, (ny - 1) * h) - hh;
      const xa = Math.floor(x / h), tx = (x - xa * h) / h, xb = Math.min(xa + 1, nx - 2);
      const ya = Math.floor(y / h), ty = (y - ya * h) / h, yb = Math.min(ya + 1, ny - 2);
      const sx = 1 - tx, sy = 1 - ty;
      if (xa < nx && ya < ny) rho[xa * ny + ya] += sx * sy;
      if (xb < nx && ya < ny) rho[xb * ny + ya] += tx * sy;
      if (xb < nx && yb < ny) rho[xb * ny + yb] += tx * ty;
      if (xa < nx && yb < ny) rho[xa * ny + yb] += sx * ty;
    }
    if (!this.rho0) {
      let sum = 0, n = 0;
      for (let c = 0; c < nx * ny; c++) if (this.type[c] === FLUID) { sum += rho[c]; n++; }
      this.rho0 = n ? sum / n : 1;
    }
  }

  solve(iters, dt) {
    const { ny, u, v, s, rho, rho0, fl, nf } = this;
    const kd = (0.4 * this.h * 60) / rho0; // crowding turned into a velocity, the same at any frame rate
    const omega = 1.9;
    for (let it = 0; it < iters; it++)
        for (let q = 0; q < nf; q++) {
          const c = fl[q];
          const l = c - ny, r = c + ny, b = c - 1, t = c + 1;
          const S = s[l] + s[r] + s[b] + s[t];
          if (!S) continue;
          let div = u[r] - u[c] + v[t] - v[c];
          const k = rho[c] - rho0;
          if (k > 0) div -= k * kd; // drift compensation: crowded cells push apart
          const p = (-div / S) * omega;
          u[c] -= s[l] * p; u[r] += s[r] * p;
          v[c] -= s[b] * p; v[t] += s[t] * p;
        }
  }

  toParticles(flip) {
    const { nx, ny, h, u, v, pu, pv, type, pos, vel } = this;
    for (let comp = 0; comp < 2; comp++) {
      const f = comp ? v : u, pf = comp ? pv : pu, ox = comp ? h / 2 : 0, oy = comp ? 0 : h / 2, off = comp ? 1 : ny;
      for (let i = 0; i < this.count; i++) {
        const x = clamp(pos[2 * i], h, (nx - 1) * h) - ox, y = clamp(pos[2 * i + 1], h, (ny - 1) * h) - oy;
        const xa = Math.min(Math.floor(x / h), nx - 2), tx = (x - xa * h) / h, xb = Math.min(xa + 1, nx - 2);
        const ya = Math.min(Math.floor(y / h), ny - 2), ty = (y - ya * h) / h, yb = Math.min(ya + 1, ny - 2);
        const sx = 1 - tx, sy = 1 - ty;
        const n0 = xa * ny + ya, n1 = xb * ny + ya, n2 = xb * ny + yb, n3 = xa * ny + yb;
        const v0 = type[n0] !== AIR || type[n0 - off] !== AIR ? 1 : 0;
        const v1 = type[n1] !== AIR || type[n1 - off] !== AIR ? 1 : 0;
        const v2 = type[n2] !== AIR || type[n2 - off] !== AIR ? 1 : 0;
        const v3 = type[n3] !== AIR || type[n3 - off] !== AIR ? 1 : 0;
        const w0 = v0 * sx * sy, w1 = v1 * tx * sy, w2 = v2 * tx * ty, w3 = v3 * sx * ty;
        const d = w0 + w1 + w2 + w3;
        if (d <= 0) continue;
        const pic = (w0 * f[n0] + w1 * f[n1] + w2 * f[n2] + w3 * f[n3]) / d;
        const corr = (w0 * (f[n0] - pf[n0]) + w1 * (f[n1] - pf[n1]) + w2 * (f[n2] - pf[n2]) + w3 * (f[n3] - pf[n3])) / d;
        vel[2 * i + comp] = (1 - flip) * pic + flip * (vel[2 * i + comp] + corr);
      }
    }
  }

  /** whitewater: fast or airborne water turns white, then settles */
  aerate(dt) {
    const { vel, foam, h, ny, rho, rho0, pos, nx } = this;
    for (let i = 0; i < this.count; i++) {
      const sp = Math.hypot(vel[2 * i], vel[2 * i + 1]);
      const c = clamp(Math.floor(pos[2 * i] / h), 0, nx - 1) * ny + clamp(Math.floor(pos[2 * i + 1] / h), 0, ny - 1);
      let g = Math.max(0, sp - 420) / 600;
      if (rho[c] < 0.45 * rho0) g += 0.35;
      foam[i] = Math.min(1, foam[i] + g * dt * 4) * Math.exp(-dt * 1.5);
    }
  }

  // ------------------------------------------------------------- reading the water

  surface() {
    const { nx, ny, h, rho, rho0, type, isBody, raw, surf } = this;
    const full = 0.5 * rho0;
    for (let i = 1; i < nx - 1; i++) {
      let found = -1, blocked = false;
      for (let j = ny - 2; j >= 1; j--) {
        const c = i * ny + j;
        if (isBody[c]) { blocked = true; break; }
        if (rho[c] > full && (rho[c - 1] > full || type[c - 1] === SOLID)) { found = j * h + Math.min(1, rho[c] / rho0) * h; break; }
      }
      raw[i] = found >= 0 ? found : blocked ? NaN : h;
      this.blocked[i] = found < 0 && blocked ? 1 : 0;
    }
    raw[0] = raw[1]; raw[nx - 1] = raw[nx - 2];
    // columns hidden behind a piece get the pool's own surface carried across it: a cubic that
    // leaves the free water on each side with the slope it had there, so waves bend through
    for (let i = 0; i < nx; i++) {
      if (!isNaN(raw[i])) continue;
      let a = i - 1, b = i + 1;
      while (a >= 0 && isNaN(raw[a])) a--;
      while (b < nx && isNaN(raw[b])) b++;
      if (a < 0 || b >= nx) { raw[i] = a < 0 ? (b < nx ? raw[b] : surf[i]) : raw[a]; continue; }
      const span = b - a, lim = 0.35 * h * span;
      const pa = raw[Math.max(0, a - 1)], pb = raw[Math.min(nx - 1, b + 1)];
      const ma = isNaN(pa) ? 0 : clamp((raw[a] - pa) * span, -lim, lim), mb = isNaN(pb) ? 0 : clamp((pb - raw[b]) * span, -lim, lim);
      const t = (i - a) / span, t2 = t * t, t3 = t2 * t;
      raw[i] = (2 * t3 - 3 * t2 + 1) * raw[a] + (t3 - 2 * t2 + t) * ma + (-2 * t3 + 3 * t2) * raw[b] + (t3 - t2) * mb;
    }
    for (let i = 0; i < nx; i++) {
      const t = (raw[Math.max(0, i - 1)] + 2 * raw[i] + raw[Math.min(nx - 1, i + 1)]) / 4;
      surf[i] += (t - surf[i]) * 0.85;
    }
  }

  levelAt(x) {
    const f = clamp(x / this.h - 0.5, 0, this.nx - 1.001), i = f | 0;
    return this.surf[i] + (this.surf[i + 1] - this.surf[i]) * (f - i);
  }

  velAt(x, y) {
    const { nx, ny, h, u, v } = this;
    const sample = (f, ox, oy) => {
      const px = clamp(x, h, (nx - 1) * h) - ox, py = clamp(y, h, (ny - 1) * h) - oy;
      const xa = Math.min(Math.floor(px / h), nx - 2), tx = (px - xa * h) / h, ya = Math.min(Math.floor(py / h), ny - 2), ty = (py - ya * h) / h;
      return (1 - tx) * (1 - ty) * f[xa * ny + ya] + tx * (1 - ty) * f[(xa + 1) * ny + ya] + tx * ty * f[(xa + 1) * ny + ya + 1] + (1 - tx) * ty * f[xa * ny + ya + 1];
    };
    return [sample(u, 0, h / 2), sample(v, h / 2, 0)];
  }

  bodyAt(x, y) {
    const { nx, ny, h } = this;
    return this.isBody[clamp(Math.floor(x / h), 0, nx - 1) * ny + clamp(Math.floor(y / h), 0, ny - 1)] === 1;
  }

  /** how full the cell at x,y is, 1 = bulk water */
  wetAt(x, y) {
    const { nx, ny, h } = this;
    return this.rho0 ? this.rho[clamp(Math.floor(x / h), 0, nx - 1) * ny + clamp(Math.floor(y / h), 0, ny - 1)] / this.rho0 : 0;
  }

  isFluid(x, y) {
    const { nx, ny, h } = this;
    return this.type[clamp(Math.floor(x / h), 0, nx - 1) * ny + clamp(Math.floor(y / h), 0, ny - 1)] === FLUID;
  }

  // ------------------------------------------------------------- forcing

  blast(x, y, r, k) {
    const { pos, vel } = this;
    for (let i = 0; i < this.count; i++) {
      const dx = pos[2 * i] - x, dy = pos[2 * i + 1] - y, d = Math.hypot(dx, dy);
      if (d > r || d < 1e-3) continue;
      const f = (1 - d / r) * k;
      vel[2 * i] += (dx / d) * f * 0.8;
      vel[2 * i + 1] += (dy / d) * f * 0.8 + f * 0.45;
      this.foam[i] = Math.min(1, this.foam[i] + 0.6 * (1 - d / r));
    }
  }

  stir(x, y, r, vx, vy, amt) {
    const { pos, vel } = this;
    for (let i = 0; i < this.count; i++) {
      const dx = pos[2 * i] - x, dy = pos[2 * i + 1] - y, d2 = dx * dx + dy * dy;
      if (d2 > r * r) continue;
      const w = (1 - Math.sqrt(d2) / r) * amt;
      vel[2 * i] += (vx - vel[2 * i]) * w;
      vel[2 * i + 1] += (vy - vel[2 * i + 1]) * w;
    }
  }

  /** a splash crown: water around the impact is thrown up and outward, more at the rim */
  crown(x, y, w, k) {
    const { pos, vel } = this, R = w * 0.9 + 40;
    for (let i = 0; i < this.count; i++) {
      const dx = pos[2 * i] - x, dy = pos[2 * i + 1] - y;
      if (Math.abs(dy) > 70 || Math.abs(dx) > R) continue;
      const a = Math.abs(dx) / R, up = (1 - a) * (1 - Math.abs(dy) / 70);
      if (up <= 0) continue;
      const s = Math.sign(dx || (Math.random() - 0.5));
      vel[2 * i] += s * (0.25 + a) * k * 380 * up;
      vel[2 * i + 1] += k * (420 + 380 * a) * up * (0.7 + 0.6 * Math.random());
      this.foam[i] = Math.min(1, this.foam[i] + 0.8 * up);
    }
  }
  push(x0, x1, vx, vy) {
    const { pos, vel } = this;
    for (let i = 0; i < this.count; i++) {
      const x = pos[2 * i];
      if (x < x0 || x > x1) continue;
      const w = 1 - (x - x0) / (x1 - x0);
      vel[2 * i] += vx * w; vel[2 * i + 1] += vy * w;
    }
  }

  // ------------------------------------------------------------- texture for the compositor

  raster() {
    const { tw, th, dens, froth, tmp, pos, foam, bytes, K } = this;
    dens.fill(0); froth.fill(0);
    const R = 2.2, R2 = R * R;
    for (let i = 0; i < this.count; i++) {
      const gx = pos[2 * i] / 4 - 0.5, gy = pos[2 * i + 1] / 4 - 0.5, f = foam[i];
      const xa = Math.max(0, Math.ceil(gx - R)), xb = Math.min(tw - 1, Math.floor(gx + R));
      const ya = Math.max(0, Math.ceil(gy - R)), yb = Math.min(th - 1, Math.floor(gy + R));
      for (let y = ya; y <= yb; y++) {
        const dy = y - gy, row = y * tw;
        for (let x = xa; x <= xb; x++) {
          const dx = x - gx, d2 = dx * dx + dy * dy;
          if (d2 >= R2) continue;
          const w = (1 - d2 / R2) ** 2;
          dens[row + x] += w; froth[row + x] += w * f;
        }
      }
    }
    // two 1-2-1 passes on both axes (a 1-4-6-4-1 kernel): rounder edges, no grain
    for (const a of [dens, dens, froth]) {
      for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { const k = y * tw + x; tmp[k] = (a[k - (x > 0)] + 2 * a[k] + a[k + (x < tw - 1)]) / 4; }
      for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { const k = y * tw + x; a[k] = (tmp[y > 0 ? k - tw : k] + 2 * tmp[k] + tmp[y < th - 1 ? k + tw : k]) / 4; }
    }
    // a touch of persistence hides the particles' frame-to-frame jitter
    const last = this.last;
    for (let k = 0; k < tw * th; k++) { dens[k] = dens[k] * 0.72 + last[k] * 0.28; last[k] = dens[k]; }
    for (let x = 0; x < tw; x++) {
      let run = 0;
      for (let y = th - 1; y >= 0; y--) {
        const k = y * tw + x, d = dens[k] / K;
        run = d > 0.5 ? run + 1 : 0;
        bytes[4 * k] = Math.min(255, d * 127.5);
        bytes[4 * k + 1] = dens[k] > 0.05 ? Math.min(255, (froth[k] / dens[k]) * 255) : 0;
        bytes[4 * k + 2] = Math.min(255, (run * 4) / 3);
        bytes[4 * k + 3] = 255;
      }
    }
  }
}
