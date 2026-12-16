// Deep Desktop · SmartLabDesign. Original engine: bodies, life, editions, controls.
import { Surface, Compositor } from './water.js';
import { Electric } from './electric.js';

const W = 1337, H = 653, FLOOR = 46, G = 1500;
const Q = Math.min(window.devicePixelRatio || 1, 1.5);
const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error(src)); i.src = src; });
const cv = (w, h, q = 1) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const x = c.getContext('2d'); x.scale(q, q); return [c, x]; };

const stage = $('#stage');
const win = $('#window');
const gl = $('#water');
gl.width = W * Q; gl.height = H * Q;
const [scene, sx] = cv(W, H, Q);
const [mask, mx] = cv(W, H, 0.25);
const comp = new Compositor(gl);
const surface = new Surface(W);

// ---------------------------------------------------------------- state
const S = { level: 36, gravity: 1, freeze: 0, winter: false, tilt: false, time: 0, winX: 0, winY: 0, winA: 0, shake: 0 };
const particles = [], bubbles = [], cracks = [], bodies = [];
let grab = null, electric;

// ---------------------------------------------------------------- sound
const audio = {
  ctx: null, out: null, muted: true, noise: null,
  toggle() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.out = this.ctx.createGain();
      this.out.connect(this.ctx.destination);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 3, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) { last = last * 0.7 + (Math.random() * 2 - 1) * 0.3; d[i] = last; }
      const src = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      src.buffer = this.noise; src.loop = true; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0.12;
      src.connect(f).connect(g).connect(this.out); src.start();
    }
    this.muted = !this.muted;
    this.ctx.resume();
    this.out.gain.value = this.muted ? 0 : 0.8;
  },
  splash(k) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime, src = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    src.buffer = this.noise; f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(380, t + 0.45);
    g.gain.setValueAtTime(clamp(k, 0.1, 1) * 1.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    src.connect(f).connect(g).connect(this.out); src.start(t, Math.random()); src.stop(t + 0.55);
  },
};

// ---------------------------------------------------------------- effects
const fx = {
  splash(x, y, count, speed, spread) {
    for (let i = 0; i < count; i++) particles.push({ x: x + rand(-spread, spread) * 0.5, y, vx: rand(-0.45, 0.45) * speed, vy: rand(0.2, 1) * speed * 0.75, r: rand(1, 3.6), life: rand(0.5, 1.3) });
  },
  burst(x, y, count) { for (let i = 0; i < count; i++) this.bubble(x + rand(-40, 40), y + rand(-30, 30), rand(2, 6), rand(-90, 90), rand(10, 120)); },
  bubble(x, y, r, vx = 0, vy = 40) { if (bubbles.length < 260) bubbles.push({ x, y, r, vx, vy, p: rand(0, 6) }); },
};

// ---------------------------------------------------------------- bodies
class Body {
  constructor(o) {
    Object.assign(this, { vx: 0, vy: 0, va: 0, angle: 0, rest: 0, density: 0.55, removed: false, userData: {}, wet: 0 }, o);
    this.spec = { w: this.w, h: this.h, radius: this.radius };
    this.m = (this.w * this.h) / 10000;
    this.I = (this.m * (this.w ** 2 + this.h ** 2)) / 12;
    this.rb = {
      mass: () => this.m,
      applyImpulse: (i) => { if (S.freeze < 0.5) { this.vx += (i.x / this.m) * 100; this.vy += (i.y / this.m) * 100; } },
      setAngvel: (w) => { if (S.freeze < 0.5) this.va = w; },
    };
    // collision discs in local space
    const long = this.w / this.h > 1.4;
    const r = this.h * (long ? 0.5 : 0.28);
    this.discs = long
      ? [-1, -0.5, 0, 0.5, 1].map((k) => [k * (this.w / 2 - r), 0, r])
      : [[0, 0, this.h * 0.45], ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (this.w / 2 - r), b * (this.h / 2 - r), r])];
    this.sprite = sprite(this);
  }
  world(lx, ly) { const c = Math.cos(this.angle), s = Math.sin(this.angle); return [this.x + c * lx - s * ly, this.y + s * lx + c * ly]; }
  impulse(jx, jy, px, py) {
    this.vx += jx / this.m; this.vy += jy / this.m;
    this.va += ((px - this.x) * jy - (py - this.y) * jx) / this.I;
  }
  step(dt) {
    const n = 6, share = (this.m / (n * n));
    let fxs = 0, fys = -G * S.gravity * this.m, tq = 0, under = 0;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const [px, py] = this.world(((i + 0.5) / n - 0.5) * this.w, ((j + 0.5) / n - 0.5) * this.h);
        const depth = surface.levelAt(px) - py;
        const k = clamp(depth / (this.h / n) + 0.5, 0, 1);
        if (!k) continue;
        under += k;
        const rx = px - this.x, ry = py - this.y;
        const ux = this.vx - this.va * ry, uy = this.vy + this.va * rx;
        const fx_ = -ux * 2.4 * share * k;
        const fy_ = ((G * S.gravity) / this.density) * share * k - uy * 3.4 * share * k - uy * Math.abs(uy) * 0.004 * share * k;
        fxs += fx_; fys += fy_; tq += rx * fy_ - ry * fx_;
      }
    under /= n * n;
    // the ballast that keeps a face readable
    let off = this.angle - this.rest;
    off = Math.atan2(Math.sin(off), Math.cos(off));
    tq += -off * this.I * 14 * under - this.va * this.I * (0.3 + 2.4 * under);
    if (grab?.body === this) {
      const [ax, ay] = this.world(grab.lx, grab.ly);
      const kx = ((grab.x - ax) * 240 - (this.vx - this.va * (ay - this.y)) * 24) * this.m;
      const ky = ((grab.y - ay) * 240 - (this.vy + this.va * (ax - this.x)) * 24) * this.m + G * S.gravity * this.m * 0.8;
      fxs += kx; fys += ky; tq += (ax - this.x) * ky - (ay - this.y) * kx - this.va * this.I * 4;
    }
    this.vx += (fxs / this.m) * dt; this.vy += (fys / this.m) * dt; this.va += (tq / this.I) * dt;
    this.vx *= Math.exp(-dt * 0.15);
    this.va = clamp(this.va, -12, 12);
    this.x += this.vx * dt; this.y += this.vy * dt; this.angle += this.va * dt;

    // entering the water
    if (this.wet < 0.02 && under > 0.05 && this.vy < -260) {
      const k = clamp(-this.vy / 1400, 0, 1);
      surface.disturb(this.x, -520 * k, this.w * 0.7);
      fx.splash(this.x, surface.levelAt(this.x), Math.round(12 + 50 * k), 300 + 700 * k, this.w);
      fx.burst(this.x, this.y - this.h / 2, Math.round(6 + 18 * k));
      audio.splash(k);
      this.vy *= 0.72;
    }
    this.wet = under;
    if (under > 0.03 && under < 0.97) surface.disturb(this.x, this.vy * dt * 2.6, this.w * 0.6);

    // walls and sand
    for (const [lx, ly, r] of this.discs) {
      const [px, py] = this.world(lx, ly);
      let nx = 0, ny = 0, pen = 0;
      if (px - r < 0) { nx = 1; pen = r - px; } else if (px + r > W) { nx = -1; pen = px + r - W; }
      else if (py - r < FLOOR) { ny = 1; pen = FLOOR - (py - r); } else if (py + r > H + 200) { ny = -1; pen = py + r - H - 200; }
      if (!pen) continue;
      this.x += nx * pen; this.y += ny * pen;
      const rx = px - nx * r - this.x, ry = py - ny * r - this.y;
      const vn = (this.vx - this.va * ry) * nx + (this.vy + this.va * rx) * ny;
      if (vn >= 0) continue;
      const rn = rx * ny - ry * nx;
      const j = (-1.3 * vn) / (1 / this.m + (rn * rn) / this.I);
      this.impulse(j * nx, j * ny, this.x + rx, this.y + ry);
      this.vx *= 0.98;
    }
  }
}

function collide() {
  for (let a = 0; a < bodies.length; a++)
    for (let b = a + 1; b < bodies.length; b++) {
      const A = bodies[a], B = bodies[b];
      if (Math.hypot(A.x - B.x, A.y - B.y) > (A.w + B.w) * 0.75) continue;
      for (const da of A.discs) {
        for (const db of B.discs) {
          const [ax, ay] = A.world(da[0], da[1]), [bx, by] = B.world(db[0], db[1]);
          const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy), pen = da[2] + db[2] - d;
          if (pen <= 0 || d < 0.01) continue;
          const nx = dx / d, ny = dy / d;
          const share = B.m / (A.m + B.m);
          A.x -= nx * pen * share * 0.5; A.y -= ny * pen * share * 0.5;
          B.x += nx * pen * (1 - share) * 0.5; B.y += ny * pen * (1 - share) * 0.5;
          const vn = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
          if (vn >= 0) continue;
          const j = (-1.25 * vn) / (1 / A.m + 1 / B.m) / 3;
          const cx = ax + nx * da[2], cy = ay + ny * da[2];
          A.impulse(-j * nx, -j * ny, cx, cy);
          B.impulse(j * nx, j * ny, cx, cy);
        }
      }
    }
}

// ---------------------------------------------------------------- sprites
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

/** a solid tile: extruded side, lit bevel, glossy face; drawn once */
function sprite(b) {
  const pad = 26, w = b.w + pad * 2, h = b.h + pad * 2;
  const [c, x] = cv(w, h, Q), [sc, s] = cv(w, h, Q);
  const depth = b.kind === 'tile' ? 15 : 9;
  for (let i = depth; i > 0; i--) {
    rr(s, pad, pad + i, b.w, b.h, b.radius);
    const l = 26 + (depth - i) * 3.4;
    s.fillStyle = b.side ? `color-mix(in srgb, ${b.side} ${100 - l}%, white ${l * 0.6}%)` : `hsl(195 12% ${l}%)`;
    s.fill();
  }
  x.save(); rr(x, pad, pad, b.w, b.h, b.radius); x.clip();
  b.paint(x, pad, pad, b.w, b.h);
  let g = x.createLinearGradient(pad, pad, pad + b.w * 0.55, pad + b.h);
  g.addColorStop(0, 'rgba(255,255,255,.30)'); g.addColorStop(0.45, 'rgba(255,255,255,.02)'); g.addColorStop(1, 'rgba(0,10,25,.28)');
  x.fillStyle = g; x.fillRect(pad, pad, b.w, b.h);
  x.restore();
  g = x.createLinearGradient(0, pad, 0, pad + b.h);
  g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.3, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,.35)');
  x.strokeStyle = g; x.lineWidth = 2.4; rr(x, pad + 1.2, pad + 1.2, b.w - 2.4, b.h - 2.4, b.radius - 1); x.stroke();
  return { face: c, side: sc, w, h };
}

function drawBody(c, b) {
  const s = b.sprite, cx = b.x, cy = H - b.y;
  // side stays toward the bottom of the screen whatever the tile does
  const depth = b.kind === 'tile' ? 15 : 9;
  const ox = Math.sin(b.angle) * depth * 0.4, oy = depth * (1 - Math.cos(b.angle)) * 0.5;
  c.save(); c.translate(cx + ox * 0, cy - oy * 0); c.rotate(-b.angle); c.drawImage(s.side, -s.w / 2, -s.h / 2, s.w, s.h); c.restore();
  c.save(); c.translate(cx - ox, cy); c.rotate(-b.angle); c.drawImage(s.face, -s.w / 2, -s.h / 2, s.w, s.h);
  const gl_ = b.userData.glint;
  if (gl_) {
    rr(c, -b.w / 2, -b.h / 2, b.w, b.h, b.radius); c.clip();
    const p = -b.w + gl_ * b.w * 2;
    const g = c.createLinearGradient(p - 40, -40, p + 40, 40);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(-b.w, -b.h, b.w * 2, b.h * 2);
  }
  c.restore();
}

// ---------------------------------------------------------------- scenery (drawn once)
function scenery() {
  const [back, c] = cv(W, H, Q);
  let g = c.createRadialGradient(W / 2, 60, 30, W / 2, 200, 900);
  g.addColorStop(0, '#1b2126'); g.addColorStop(1, '#0b0e11');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // far reef, out of focus
  c.filter = 'blur(7px)';
  for (let i = 0; i < 26; i++) { c.fillStyle = `hsl(${rand(150, 200)} 22% ${rand(9, 17)}%)`; c.beginPath(); c.ellipse(rand(0, W), H - FLOOR - rand(-6, 24), rand(30, 120), rand(20, 90), 0, 0, 7); c.fill(); }
  // rocks
  c.filter = 'blur(1.6px)';
  for (let i = 0; i < 16; i++) {
    const x = rand(0, W), y = H - FLOOR + rand(-4, 12), rx = rand(26, 80), ry = rx * rand(0.45, 0.75);
    g = c.createRadialGradient(x - rx * 0.3, y - ry * 0.8, 2, x, y, rx * 1.3);
    g.addColorStop(0, '#5d6b63'); g.addColorStop(0.55, '#2b3733'); g.addColorStop(1, '#10181a');
    c.fillStyle = g; c.beginPath();
    for (let k = 0; k <= 11; k++) { const a = Math.PI + (k / 11) * Math.PI, j = rand(0.82, 1.12); c.lineTo(x + Math.cos(a) * rx * j, y + Math.sin(a) * ry * j); }
    c.fill();
  }
  c.filter = 'none';
  // sand with grain, ripples and pebbles
  g = c.createLinearGradient(0, H - FLOOR - 14, 0, H);
  g.addColorStop(0, '#b9ab87'); g.addColorStop(1, '#6f654f');
  c.fillStyle = g; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, H - FLOOR - 4 + Math.sin(x * 0.012) * 6 + Math.sin(x * 0.047) * 2);
  c.lineTo(W, H); c.fill();
  for (let i = 0; i < 5200; i++) { const l = rand(30, 82); c.fillStyle = `hsl(42 ${rand(10, 32)}% ${l}% / .55)`; c.fillRect(rand(0, W), rand(H - FLOOR, H), rand(0.6, 2), rand(0.6, 1.6)); }
  for (let i = 0; i < 70; i++) {
    const x = rand(0, W), y = rand(H - FLOOR + 6, H - 3), r = rand(2, 7);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x + 2, y + r * 0.45, r * 1.25, r * 0.6, 0, 0, 7); c.fill();
    g = c.createRadialGradient(x - r * 0.4, y - r * 0.5, 1, x, y, r * 1.3); g.addColorStop(0, '#d6cfbd'); g.addColorStop(1, '#4e4a40');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * 1.2, r * 0.8, 0, 0, 7); c.fill();
  }
  return back;
}

const kelp = Array.from({ length: 30 }, (_, i) => {
  const edge = i < 22;
  const x = edge ? (i % 2 ? rand(10, 170) : rand(W - 180, W - 10)) : rand(230, W - 240);
  return { x, h: edge ? rand(110, 260) : rand(36, 86), w: rand(7, 15), p: rand(0, 6), hue: rand(96, 150), l: rand(17, 34), far: Math.random() < 0.45 };
});
function drawKelp(c, far) {
  for (const k of kelp) {
    if (k.far !== far) continue;
    const L = [], R = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, y = H - FLOOR + 8 - t * k.h;
      const x = k.x + Math.sin(S.time * 1.1 + k.p + t * 2.8) * 17 * t * t * (1 - S.freeze);
      const w = k.w * (1 - t * 0.9) * (0.8 + 0.2 * Math.sin(t * 17 + k.p));
      L.push([x - w / 2, y]); R.push([x + w / 2, y]);
    }
    c.fillStyle = `hsl(${k.hue} 48% ${far ? k.l * 0.6 : k.l}%)`;
    c.beginPath(); [...L, ...R.reverse()].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill();
  }
}

// ---------------------------------------------------------------- life
const fish = Array.from({ length: 13 }, (_, i) => ({
  x: rand(80, W - 80), y: rand(90, 220), vx: (i % 2 ? 1 : -1) * rand(30, 60), vy: 0, size: rand(13, 27), phase: rand(0, 6),
  hue: i % 4 === 0 ? 24 : i % 4 === 1 ? 190 : 214, depth: rand(0.62, 1), scare: 0,
}));
function stepFish(dt) {
  if (S.freeze > 0.4) return;
  for (const f of fish) {
    const top = surface.levelAt(f.x) - f.size - 16;
    f.scare = Math.max(0, f.scare - dt);
    const cruise = (f.scare ? 210 : 30 + f.size) * Math.sign(f.vx || 1);
    f.vx += (cruise - f.vx) * dt * 1.6;
    f.vy += (Math.sin(S.time * 0.7 + f.phase) * 14 - f.vy) * dt;
    if (f.x < 40) f.vx = Math.abs(f.vx); if (f.x > W - 40) f.vx = -Math.abs(f.vx);
    if (f.y > top) f.vy -= (f.y - top) * dt * 9; if (f.y < FLOOR + 30) f.vy += 70 * dt;
    f.x += f.vx * dt; f.y += f.vy * dt;
    f.phase += dt * (6 + Math.abs(f.vx) * 0.07);
  }
}
function drawFish(c, f) {
  const L = f.size, wag = Math.sin(f.phase) * L * 0.2;
  c.save(); c.translate(f.x, H - f.y); c.scale(Math.sign(f.vx), 1); c.rotate(clamp(-f.vy / Math.abs(f.vx || 1), -0.35, 0.35));
  c.globalAlpha = 0.45 + f.depth * 0.55;
  c.fillStyle = `hsl(${f.hue} 75% 45%)`;
  c.beginPath(); c.moveTo(-L * 0.7, 0); c.quadraticCurveTo(-L * 1.1, -L * 0.1 + wag * 0.4, -L * 1.45, -L * 0.45 + wag);
  c.quadraticCurveTo(-L * 1.2, wag, -L * 1.45, L * 0.45 + wag); c.quadraticCurveTo(-L * 1.1, L * 0.1 + wag * 0.4, -L * 0.7, 0); c.fill();
  const g = c.createLinearGradient(0, -L * 0.45, 0, L * 0.45);
  g.addColorStop(0, `hsl(${f.hue} 80% 28%)`); g.addColorStop(0.5, `hsl(${f.hue} 85% 56%)`); g.addColorStop(1, `hsl(${f.hue} 40% 86%)`);
  c.fillStyle = g; c.beginPath(); c.moveTo(L, 0); c.bezierCurveTo(L * 0.6, -L * 0.55, -L * 0.3, -L * 0.45, -L * 0.8, wag * 0.15);
  c.bezierCurveTo(-L * 0.3, L * 0.42, L * 0.6, L * 0.45, L, 0); c.fill();
  c.fillStyle = `hsl(${f.hue} 70% 38% / .8)`; c.beginPath(); c.moveTo(L * 0.2, -L * 0.36); c.quadraticCurveTo(-L * 0.15, -L * 0.75, -L * 0.45, -L * 0.3); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(L * 0.62, -L * 0.08, L * 0.11, 0, 7); c.fill();
  c.fillStyle = '#07121c'; c.beginPath(); c.arc(L * 0.65, -L * 0.08, L * 0.065, 0, 7); c.fill();
  c.restore();
}

const crab = { x: 250, dir: 1, t: 0 };
function drawCrab(c, dt) {
  if (S.freeze < 0.4) { crab.t += dt; crab.x += crab.dir * 16 * dt * (Math.sin(crab.t * 0.5) > 0 ? 1 : 0); if (crab.x > 420 || crab.x < 130) crab.dir *= -1; }
  const y = H - FLOOR - 16, t = crab.t * 7;
  c.save(); c.translate(crab.x, y);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 22, 50, 8, 0, 0, 7); c.fill();
  c.strokeStyle = '#a84a22'; c.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const lift = Math.sin(t + i * 1.7 + s) * 3;
      c.lineWidth = 4.5; c.beginPath(); c.moveTo(s * 20, i * 3 - 2); c.lineTo(s * (38 + i * 5), -10 + i * 7 + lift); c.lineTo(s * (46 + i * 6), 20 + lift * 0.4); c.stroke();
    }
    c.lineWidth = 6; c.beginPath(); c.moveTo(s * 18, -6); c.lineTo(s * 36, -20); c.lineTo(s * 30, -36); c.stroke();
    const g = c.createRadialGradient(s * 28, -46, 1, s * 30, -42, 15); g.addColorStop(0, '#f49b5c'); g.addColorStop(1, '#a7401c');
    c.fillStyle = g; c.beginPath(); c.arc(s * 31, -42, 12, -0.4 - (s > 0 ? Math.PI / 2 : 0), Math.PI * 1.6 - (s > 0 ? Math.PI / 2 : 0)); c.lineTo(s * 31, -42); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(s * 9, -20, 3.6, 0, 7); c.fill();
  }
  const g = c.createRadialGradient(-9, -10, 3, 0, 0, 34); g.addColorStop(0, '#ff9d5e'); g.addColorStop(0.6, '#d25a2a'); g.addColorStop(1, '#7b2a14');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 30, 19, 0, 0, 7); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- page text, in the scene so water can swallow it
function drawPage(c) {
  c.textAlign = 'center';
  c.fillStyle = '#b8f23c'; c.font = '600 13px Inter'; c.letterSpacing = '4px';
  c.fillText('SMARTLAB · LIVE', W / 2, 98);
  c.letterSpacing = '0px';
  c.fillStyle = '#f4f5f2'; c.font = 'italic 84px "Instrument Serif"'; c.fillText('Deep Desktop', W / 2, 184);
  c.fillStyle = '#aab3b8'; c.font = '19px Inter';
  c.fillText('Il desktop è andato sott’acqua. Prendi un’icona', W / 2, 232);
  c.fillText('e lanciala: torna sempre a galla.', W / 2, 261);
  c.textAlign = 'left'; c.fillStyle = '#f4f5f2'; c.font = '600 18px Inter'; c.fillText('SmartLab', 96, 44);
  c.strokeStyle = '#b8f23c'; c.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 0; x <= 24; x += 2) c.lineTo(62 + x, 31 + i * 7 + Math.sin(x * 0.55) * 2.4); c.stroke(); }
  c.font = '14px Inter'; c.textAlign = 'center';
  let x = 488;
  for (const [t, w] of [['Lavori', 82], ['Esperimenti', 120], ['Galleria', 90], ['Contatti', 92]]) {
    c.fillStyle = 'rgba(255,255,255,.05)'; c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    rr(c, x, 20, w, 36, 18); c.fill(); c.stroke(); c.fillStyle = '#dfe4e6'; c.fillText(t, x + w / 2, 43); x += w + 10;
  }
  c.fillStyle = '#b8f23c'; rr(c, W - 172, 20, 134, 36, 18); c.fill();
  c.fillStyle = '#12180a'; c.font = '600 14px Inter'; c.fillText('Parliamone →', W - 105, 43);
}

// ---------------------------------------------------------------- frame
let back;
function draw(dt) {
  sx.drawImage(back, 0, 0, W, H);
  drawPage(sx);
  drawKelp(sx, true);
  // contact and drop shadows on the sand
  for (const b of bodies) {
    const k = clamp(1 - (b.y - b.h / 2 - FLOOR) / 300, 0, 1);
    if (!k) continue;
    const g = sx.createRadialGradient(0, 0, 0, 0, 0, b.w * 0.75);
    g.addColorStop(0, `rgba(0,8,10,${0.55 * k})`); g.addColorStop(1, 'rgba(0,8,10,0)');
    sx.save(); sx.translate(b.x - 24 * (1 - k), H - FLOOR + 8); sx.scale(1, 0.2); sx.fillStyle = g; sx.beginPath(); sx.arc(0, 0, b.w * 0.75, 0, 7); sx.fill(); sx.restore();
  }
  drawCrab(sx, dt);
  for (const f of fish) if (f.depth < 0.8) drawFish(sx, f);
  for (const b of bodies) drawBody(sx, b);
  for (const f of fish) if (f.depth >= 0.8) drawFish(sx, f);
  drawKelp(sx, false);
  for (const b of bubbles) {
    sx.strokeStyle = 'rgba(205,245,250,.6)'; sx.lineWidth = 1.1; sx.beginPath(); sx.arc(b.x, H - b.y, b.r, 0, 7); sx.stroke();
    sx.fillStyle = 'rgba(255,255,255,.85)'; sx.beginPath(); sx.arc(b.x - b.r * 0.35, H - b.y - b.r * 0.35, b.r * 0.24, 0, 7); sx.fill();
  }
  for (const p of particles) {
    sx.strokeStyle = `rgba(220,248,255,${clamp(p.life * 1.6, 0, 0.9)})`; sx.lineWidth = p.r; sx.lineCap = 'round';
    sx.beginPath(); sx.moveTo(p.x, H - p.y); sx.lineTo(p.x - p.vx * 0.016, H - p.y + p.vy * 0.016); sx.stroke();
  }
  if (cracks.length) {
    sx.strokeStyle = 'rgba(240,252,255,.85)'; sx.lineWidth = 1.2;
    for (const line of cracks) { sx.beginPath(); line.forEach(([x, y], i) => (i ? sx.lineTo(x, H - y) : sx.moveTo(x, H - y))); sx.stroke(); }
  }
  mx.clearRect(0, 0, W, H);
  mx.fillStyle = '#fff';
  for (const b of bodies) { mx.save(); mx.translate(b.x, H - b.y); mx.rotate(-b.angle); rr(mx, -b.w / 2, -b.h / 2, b.w, b.h, b.radius); mx.fill(); mx.restore(); }
}

function step(dt) {
  S.time += dt * (1 - S.freeze * 0.95);
  const target = S.winter ? 1 : 0;
  S.freeze = clamp(S.freeze + Math.sign(target - S.freeze) * dt * (S.winter ? 0.42 : 0.7), 0, 1);
  surface.calm = clamp(S.freeze * 1.4, 0, 1);
  surface.base += (70 + S.level * 6 - surface.base) * Math.min(1, dt * 3);
  surface.tilt += (Math.tan(S.winA) - surface.tilt) * Math.min(1, dt * 5);
  const sub = Math.ceil(dt / (1 / 240)), h = dt / sub;
  for (let i = 0; i < sub; i++) {
    surface.step(h);
    // ice holds whatever is in the water; what is still in the air lands first
    for (const b of bodies) if (S.freeze < 0.6 || b.wet < 0.04) b.step(h); else b.vx = b.vy = b.va = 0;
    if (S.freeze < 0.6) collide();
  }
  stepFish(dt);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy -= G * S.gravity * dt * 0.8; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    if (p.life < 0 || (p.vy < 0 && p.y < surface.levelAt(p.x))) { if (p.r > 2.4 && p.life > 0) surface.disturb(p.x, -12, 10); particles.splice(i, 1); }
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    if (S.freeze > 0.5) break;
    b.vx *= Math.exp(-dt * 2); b.vy += (50 + b.r * 22 - b.vy) * dt * 2;
    b.x += (b.vx + Math.sin(S.time * 5 + b.p) * 12) * dt; b.y += b.vy * dt;
    if (b.y > surface.levelAt(b.x) - b.r) { surface.disturb(b.x, 3 * b.r, 8); bubbles.splice(i, 1); }
  }
  if (Math.random() < dt * 2.5) fx.bubble(rand(30, W - 30), FLOOR, rand(1.5, 4), 0, 30);
}

// window motion: drag the title bar to shake, alt-drag to tilt
function moveWindow(dt) {
  if (S.shake > 0) { S.shake -= dt; S.winX = Math.sin(S.shake * 42) * 26 * clamp(S.shake, 0, 1); push(Math.cos(S.shake * 42) * 900 * dt); }
  if (S.tilt && !S.drag) S.winA = Math.sin(S.time * 0.9) * 0.07;
  else if (!S.drag) S.winA *= Math.exp(-dt * 3);
  win.style.transform = `translate(${S.winX}px,${S.winY}px) rotate(${S.winA}rad)`;
}
function push(k) {
  if (S.freeze > 0.5) return;
  surface.disturb(k > 0 ? 40 : W - 40, Math.abs(k) * 5, 260);
  surface.disturb(k > 0 ? W - 40 : 40, -Math.abs(k) * 5, 260);
  for (const b of bodies) b.vx -= k * b.wet * 0.8;
}

let time = 0, flashLight = { x: W / 2, y: 300, col: [0.3, 0.4, 1] };
function frame(dt) {
  time += dt;
  moveWindow(dt);
  step(dt);
  draw(dt);
  const bolt = electric.bolts.filter((b) => !b.back && b.hit).pop();
  if (bolt) flashLight = { x: bolt.x, y: bolt.y, col: bolt.pal.glow.split(',').map((v) => +v / 255) };
  comp.render(scene, mask, surface, W, H, { time: S.time, freeze: S.freeze, flash: electric.flash, lx: flashLight.x, ly: flashLight.y, col: flashLight.col });
  electric.update(time);
  snow(dt);
}

// ---------------------------------------------------------------- winter snow
const snowCanvas = $('#snow'), nx = snowCanvas.getContext('2d');
const flakes = Array.from({ length: 420 }, () => ({ x: rand(0, 1672), y: rand(0, 941), r: rand(0.6, 3.4), p: rand(0, 6) }));
function snow(dt) {
  nx.clearRect(0, 0, 1672, 941);
  $('#winterpaper').style.opacity = S.freeze;
  if (S.freeze <= 0) return;
  nx.fillStyle = `rgba(245,250,255,${S.freeze * 0.85})`;
  for (const f of flakes) {
    f.y += (18 + f.r * 26) * dt; f.x += Math.sin(time + f.p) * 16 * dt;
    if (f.y > 945) { f.y = -5; f.x = rand(0, 1672); }
    nx.beginPath(); nx.arc(f.x, f.y, f.r, 0, 7); nx.fill();
  }
}

// ---------------------------------------------------------------- pointer
let scale = 1;
function fit() {
  scale = Math.min(innerWidth / 1672, innerHeight / 941);
  stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
}
const toStage = (e) => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale]; };
/** content px, y down → stage px, honouring the window's pose */
function contentToStage(x, y) {
  const ox = 168, oy = 80, cx = 668.5, cy = 356.5;
  const dx = x - cx, dy = y + 60 - cy, c = Math.cos(S.winA), s = Math.sin(S.winA);
  return { x: ox + cx + dx * c - dy * s + S.winX, y: oy + cy + dx * s + dy * c + S.winY };
}
function toContent(e) {
  const [x, y] = toStage(e), o = contentToStage(0, 0), c = Math.cos(S.winA), s = Math.sin(S.winA);
  const dx = x - o.x, dy = y - o.y;
  return [dx * c + dy * s, H - (-dx * s + dy * c)];
}
function crack(x, y) {
  for (let i = 0; i < 7; i++) {
    let a = rand(0, 6.3), px = x, py = y; const line = [[px, py]];
    for (let k = 0; k < 6; k++) { a += rand(-0.6, 0.6); px += Math.cos(a) * rand(10, 30); py += Math.sin(a) * rand(10, 30); line.push([px, py]); }
    cracks.push(line);
  }
  if (cracks.length > 90) cracks.splice(0, 30);
}
gl.addEventListener('pointerdown', (e) => {
  const [x, y] = toContent(e);
  if (S.freeze > 0.5) return crack(x, y);
  for (let i = bodies.length - 1; i >= 0; i--) {
    const b = bodies[i], c = Math.cos(b.angle), s = Math.sin(b.angle), dx = x - b.x, dy = y - b.y;
    const lx = dx * c + dy * s, ly = -dx * s + dy * c;
    if (Math.abs(lx) < b.w / 2 && Math.abs(ly) < b.h / 2) { grab = { body: b, lx, ly, x, y }; gl.setPointerCapture(e.pointerId); return; }
  }
  if (y < surface.levelAt(x) + 30) {
    surface.disturb(x, -420, 50); fx.splash(x, surface.levelAt(x), 14, 380, 30); fx.burst(x, y, 10); audio.splash(0.4);
    for (const f of fish) if (Math.hypot(f.x - x, f.y - y) < 220) { f.scare = 1.4; f.vx = Math.sign(f.x - x || 1) * 230; }
  }
  if (electric.on) electric.strike({ x });
});
gl.addEventListener('pointermove', (e) => {
  const [x, y] = toContent(e);
  if (grab) { grab.x = x; grab.y = y; }
  else if (e.buttons === 0 && S.freeze < 0.5 && Math.abs(y - surface.levelAt(x)) < 16) surface.disturb(x, clamp(e.movementY * 9, -90, 90), 24);
});
addEventListener('pointerup', () => { grab = null; S.drag = null; });
$('#toolbar').addEventListener('pointerdown', (e) => { const [x, y] = toStage(e); S.drag = { x: x - S.winX, y: y - S.winY, last: S.winX, tilt: e.altKey, sx: x, a: S.winA }; });
addEventListener('pointermove', (e) => {
  if (!S.drag) return;
  const [x, y] = toStage(e);
  if (S.drag.tilt) S.winA = clamp(S.drag.a + (x - S.drag.sx) * 0.0012, -0.22, 0.22);
  else { S.winX = clamp(x - S.drag.x, -150, 150); S.winY = clamp(y - S.drag.y, -60, 100); push((S.winX - S.drag.last) * 3); S.drag.last = S.winX; }
});
// the control panel is draggable too
$('#panel header').addEventListener('pointerdown', (e) => {
  const p = $('#panel'), [x, y] = toStage(e), dx = x - p.offsetLeft, dy = y - p.offsetTop;
  const move = (ev) => { const [mx_, my] = toStage(ev); p.style.left = `${mx_ - dx}px`; p.style.top = `${my - dy}px`; };
  addEventListener('pointermove', move);
  addEventListener('pointerup', () => removeEventListener('pointermove', move), { once: true });
});

// ---------------------------------------------------------------- controls
const press = (id, on) => $(`[data-act=${id}]`).classList.toggle('on', on);
const acts = {
  wave: () => { if (S.freeze < 0.5) { surface.disturb(60, 900, 200); for (const b of bodies) b.vx += 130 * b.wet; audio.splash(0.8); } },
  shake: () => { S.shake = 1.1; audio.splash(0.6); },
  tilt: () => { S.tilt = !S.tilt; press('tilt', S.tilt); },
  toss: () => { const b = bodies[Math.floor(rand(0, 6))]; if (S.freeze < 0.5) { b.vy = 1150; b.vx = rand(-350, 350); b.va = rand(-7, 7); } },
  bubbles: () => { for (let i = 0; i < 90; i++) fx.bubble(rand(20, W - 20), rand(FLOOR, FLOOR + 80), rand(2, 8), 0, rand(20, 120)); },
  sound: () => { audio.toggle(); press('sound', !audio.muted); $('[data-act=sound] span').textContent = audio.muted ? 'Audio off' : 'Audio on'; },
  reset: () => { S.level = 36; S.gravity = 1; $('#level').value = 36; $('#gravity').value = 100; labels(); S.winter = S.tilt = false; press('winter', false); press('tilt', false); electric.set(false); S.winX = S.winY = 0; cracks.length = 0; spawn(); },
  full: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()),
  electric: () => { if (!electric.on && S.winter) acts.winter(); electric.set(!electric.on); },
  mega: () => electric.strike(undefined, true),
  winter: () => { S.winter = !S.winter; if (S.winter) electric.set(false); else cracks.length = 0; press('winter', S.winter); },
};
$('#panel').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](); });
function labels() { $('#levelv').textContent = `${S.level}%`; $('#gravityv').textContent = `${S.gravity.toFixed(1)}×`; }
$('#level').oninput = (e) => { S.level = +e.target.value; labels(); };
$('#gravity').oninput = (e) => { S.gravity = e.target.value / 100; labels(); };
$('#voltage').oninput = (e) => { electric.setPower(e.target.value / 100); $('#voltagev').textContent = `${e.target.value}%`; };

// ---------------------------------------------------------------- boot
let images;
function spawn() {
  bodies.length = 0;
  const icon = (img) => (c, x, y, w, h) => c.drawImage(images[img], x - 2, y - 2, w + 4, h + 4);
  const sides = ['#2a86d8', '#c9ced6', '#d9dbdd', '#c65a35', '#1565d8', '#2e8fe0'];
  ['safari', 'photos', 'chatgpt', 'claude', 'appstore', 'finder'].forEach((n, i) => {
    bodies.push(new Body({ kind: 'tile', w: 136, h: 136, radius: 31, z: i, x: [140, 310, 640, 960, 815, 1190][i], y: 390 + (i % 3) * 60, angle: rand(-0.3, 0.3), rest: rand(-0.13, 0.13), density: [0.62, 0.7, 0.76, 0.58, 0.72, 0.65][i], side: sides[i], paint: icon(n) }));
  });
  bodies.push(new Body({ kind: 'card', w: 214, h: 138, radius: 16, z: 6, x: 475, y: 300, density: 0.82, paint: (c, x, y, w, h) => {
    c.fillStyle = '#17222a'; c.fillRect(x, y, w, h); c.drawImage(images.wallpaper, 500, 250, 800, 400, x + 6, y + 6, w - 12, 84);
    c.fillStyle = '#fff'; c.font = '600 15px Inter'; c.fillText('SmartLab Kit', x + 12, y + 111); c.fillStyle = '#9fb0b8'; c.font = '11px Inter'; c.fillText('24 componenti · SmartLabDesign', x + 12, y + 128);
  } }));
  bodies.push(new Body({ kind: 'pill', w: 186, h: 46, radius: 23, z: 7, x: 1050, y: 470, density: 0.4, paint: (c, x, y, w, h) => {
    c.fillStyle = '#eef1f2'; c.fillRect(x, y, w, h); c.fillStyle = '#152026'; c.font = '600 14px Inter'; c.fillText('Torna in superficie ↑', x + 20, y + 28);
  } }));
}

async function boot() {
  const names = ['safari', 'photos', 'chatgpt', 'claude', 'appstore', 'finder'];
  const [wallpaper, ...icons] = await Promise.all([load('assets/wallpaper.jpg'), ...names.map((n) => load(`assets/${n}.png`))]);
  images = { wallpaper, ...Object.fromEntries(names.map((n, i) => [n, icons[i]])) };
  await Promise.all(['400 14px Inter', '600 14px Inter', 'italic 84px "Instrument Serif"'].map((f) => document.fonts.load(f)));
  back = scenery();
  surface.base = 70 + S.level * 6;
  spawn();
  const host = {
    get time() { return time; }, W, H, floor: FLOOR,
    wm: { contentToStage, contentW: W },
    get digits() { return bodies.slice(0, 6); }, get extras() { return bodies.slice(6); },
    fluid: {
      levelAt: (x) => surface.levelAt(x),
      blast: (x, y, r, k) => { surface.disturb(x, -k * 0.3, r); surface.disturb(x - r, k * 0.12, r * 0.7); surface.disturb(x + r, k * 0.12, r * 0.7); },
    },
    fx, audio, eco: { click: (x, y) => { for (const f of fish) if (Math.hypot(f.x - x, f.y - y) < 420) { f.scare = 2; f.vx = Math.sign(f.x - x || 1) * 260; } } },
  };
  electric = new Electric(host, { stage, dim: $('.lv-storm-dim'), front: $('.lv-storm-front'), back: $('.lv-storm-back') });
  electric.onChange = (s) => { press('electric', s.on); $('[data-act=electric] span').textContent = s.on ? 'Electric on' : 'Electric off'; };
  labels();
  fit(); addEventListener('resize', fit);
  clock();  setInterval(clock, 15000);
  for (let i = 0; i < 60; i++) step(1 / 60);
  const q = new URLSearchParams(location.search);
  if (q.has('electric')) acts.electric();
  if (q.has('winter')) acts.winter();
  let last = performance.now();
  const loop = (now) => { frame(clamp((now - last) / 1000, 0, 1 / 30)); last = now; requestAnimationFrame(loop); };
  // ?still lets tests drive the clock by hand
  if (!q.has('still')) requestAnimationFrame(loop); else frame(1 / 60);
  window.deep = { bodies, surface, acts, S, advance: (sec) => { for (let t = 0; t < sec; t += 1 / 30) { moveWindow(1 / 30); step(1 / 30); time += 1 / 30; electric.update(time); snow(1 / 30); } frame(1 / 60); } };
}
function clock() {
  const d = new Date();
  $('#clock').textContent = `${d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/^./, (a) => a.toUpperCase())}  ${d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}`;
}
boot();
