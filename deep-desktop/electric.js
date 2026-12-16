const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const PX = 100;
const BLUE = { glow: "72,86,255", core: [205, 222, 255] };
const LIME = { glow: "176,230,30", core: [240, 255, 175] };
const LEADER = 0.13;
const LIFE = 1.7;
function jag(a, b, disp, depth) {
  if (depth === 0) return [a, b];
  const nx = -(b[1] - a[1]);
  const ny = b[0] - a[0];
  const l = Math.hypot(nx, ny) || 1;
  const k = rand(-disp, disp);
  const m = [(a[0] + b[0]) / 2 + nx / l * k, (a[1] + b[1]) / 2 + ny / l * k];
  const left = jag(a, m, disp * 0.54, depth - 1);
  left.pop();
  return left.concat(jag(m, b, disp * 0.54, depth - 1));
}
function tree(a, b, forks) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const trunk = jag(a, b, len * 0.11, 7);
  const lines = [{ pts: trunk, lv: 0, t0: 0, t1: 1 }];
  const grow = (from, n, lv, scale) => {
    for (let i = 0; i < n; i++) {
      const j = Math.floor(rand(0.06, 0.9) * (from.pts.length - 2));
      const p = from.pts[j];
      const q = from.pts[from.pts.length - 1];
      const dir = Math.atan2(q[1] - p[1], q[0] - p[0]) + rand(0.25, 0.95) * (Math.random() < 0.5 ? -1 : 1);
      const l = len * scale * rand(0.35, 1);
      const end = [p[0] + Math.cos(dir) * l, p[1] + Math.sin(dir) * l];
      const at = from.t0 + (from.t1 - from.t0) * (j / (from.pts.length - 1));
      const line = { pts: jag(p, end, l * 0.16, lv === 1 ? 5 : 4), lv, t0: at, t1: Math.min(1, at + l / len) };
      lines.push(line);
      if (lv === 1) grow(line, 3 + (Math.random() < 0.5 ? 1 : 0), 2, scale * 0.45);
    }
  };
  grow(lines[0], forks, 1, 0.34);
  return lines;
}
class Electric {
  on = false;
  power = 0.75;
  onChange = null;
  e;
  stage;
  dim;
  front;
  back;
  glow = document.createElement("canvas");
  gctx;
  bolts = [];
  embers = [];
  charge = /* @__PURE__ */ new Map();
  veins = [];
  water = 0;
  flash = 0;
  amount = 0;
  last = 0;
  next = 0;
  count = 0;
  lastStrike = -9;
  drawn = false;
  noise = null;
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  constructor(e, dom) {
    this.e = e;
    this.stage = dom.stage;
    this.dim = dom.dim;
    this.front = dom.front.getContext("2d");
    this.back = dom.back.getContext("2d");
    this.gctx = this.glow.getContext("2d");
  }
  state() {
    return { on: this.on, power: this.power };
  }
  set(on) {
    if (on === this.on) return;
    this.on = on;
    if (on) this.next = this.e.time + 0.55;
    else {
      for (const b of this.charge.keys()) b.userData.glint = 0;
      this.charge.clear();
      this.bolts.length = this.veins.length = this.embers.length = 0;
      this.water = this.flash = 0;
    }
    this.onChange?.(this.state());
  }
  setPower(p) {
    this.power = clamp(p, 0.2, 1);
    this.onChange?.(this.state());
  }
  // ------------------------------------------------------------ strikes
  /** content px, y up → stage px */
  toStage(x, y) {
    const p = this.e.wm.contentToStage(x, this.e.H - y);
    return [p.x, p.y];
  }
  /** a bolt on a piece, on a point of the water (content px), or anywhere */
  strike(at, mega = false) {
    if (!this.on) return;
    const e = this.e;
    if (e.time - this.lastStrike < 0.34) return;
    this.lastStrike = e.time;
    const W = this.stage.clientWidth;
    const H = this.stage.clientHeight;
    const pal = this.count % 2 ? LIME : BLUE;
    this.count++;
    const pieces = [...e.digits, ...e.extras];
    const n = mega ? 3 : 1;
    const first = Math.floor(rand(0, pieces.length));
    for (let i = 0; i < n; i++) {
      let body = null;
      let x = at ? at.x : rand(0.08, 0.92) * e.W;
      if (!at && (mega || Math.random() < 0.65) && pieces.length) body = pieces[(first + i * 3) % pieces.length];
      if (body) x = body.x;
      const y = body ? body.y + body.spec.h * 0.3 : e.fluid.levelAt(x);
      const end = this.toStage(x, y);
      const from = [clamp(end[0] + rand(-0.22, 0.22) * W, 0, W), -30];
      this.bolts.push({ lines: tree(from, end, mega ? 10 : 14), pal, age: -i * 0.07, hit: false, x, y, target: body, back: false, seed: rand(0, 99) });
    }
    for (let i = 0; i < (mega ? 3 : 1); i++) {
      const x = rand(0, W);
      const end = [x + rand(-0.15, 0.15) * W, rand(0.65, 1.05) * H];
      this.bolts.push({ lines: tree([x, -30], end, 8), pal, age: -rand(0, 0.12), hit: false, x: 0, y: 0, target: null, back: true, seed: rand(0, 99) });
    }
  }
  land(b) {
    const e = this.e;
    const p = this.power;
    this.flash = Math.min(1, this.flash + (b.back ? 0.35 : 0.8));
    if (b.back) return;
    this.thunder();
    this.water = 1;
    const lv = e.fluid.levelAt(b.x);
    e.fluid.blast(b.x, lv - 24, 150 + 110 * p, 500 + 900 * p);
    e.fx.splash(b.x, lv, Math.round(20 + 60 * p), 600 + 700 * p, 130);
    e.fx.burst(b.x, lv - 40, Math.round(14 + 26 * p), 60, 5);
    for (let i = 0; i < 22; i++) e.fx.bubble(b.x + rand(-70, 70), lv - rand(20, 160), rand(1.5, 6), rand(-60, 60), rand(20, 90));
    e.eco.click(b.x, lv - 40);
    const lines = [];
    for (let i = 0; i < 5; i++) {
      const end = [clamp(b.x + rand(-0.4, 0.4) * e.W, 8, e.W - 8), rand(e.floor, Math.max(e.floor + 10, lv - 20))];
      lines.push(...tree([b.x, lv - 6], end, 3));
    }
    this.veins.push({ lines, age: 0, pal: b.pal });
    for (const body of [...e.digits, ...e.extras]) {
      const d = Math.hypot(body.x - b.x, body.y - b.y);
      const k = body === b.target ? 1 : clamp(1 - d / (e.W * 0.45), 0, 0.7);
      if (k <= 0) continue;
      this.charge.set(body, Math.min(1.2, (this.charge.get(body) ?? 0) + k + 0.25));
      const m = body.rb.mass();
      const up = (body === b.target ? 1500 : 650 * k) * p;
      body.rb.applyImpulse({ x: m * rand(-260, 260) * k / PX, y: m * up / PX }, true);
      body.rb.setAngvel(rand(-7, 7) * k * p, true);
    }
    const s = this.toStage(b.x, b.y);
    for (let i = 0; i < 46; i++) {
      const a = rand(-Math.PI, 0);
      const v = rand(80, 620);
      this.embers.push({ x: s[0], y: s[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rand(0.5, 1.6), col: Math.random() < 0.6 ? b.pal.glow : "255,170,80" });
    }
  }
  // ------------------------------------------------------------ sound
  thunder() {
    const a = this.e.audio;
    const ctx = a.ctx;
    const out = a.out;
    if (!ctx || !out || a.muted) return;
    if (!this.noise) {
      this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.015 ? 3 : 0.7);
    }
    const t = ctx.currentTime;
    const hit = (type, f0, f1, gain, dur, delay) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.setValueAtTime(f0, t + delay);
      f.frequency.exponentialRampToValueAtTime(f1, t + delay + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(1e-4, t + delay);
      g.gain.exponentialRampToValueAtTime(gain * this.power, t + delay + 8e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + delay + dur);
      src.connect(f).connect(g).connect(out);
      src.start(t + delay);
      src.stop(t + delay + dur + 0.05);
    };
    hit("highpass", 2600, 1200, 0.5, 0.16, 0);
    hit("bandpass", 1800, 500, 0.35, 0.55, 0.04);
    hit("lowpass", 420, 60, 1.1, 1.8, 0.02);
  }
  // ------------------------------------------------------------ drawing
  stroke(c, pts, upTo, dx = 0, dy = 0) {
    const n = Math.max(2, Math.ceil(pts.length * upTo));
    c.beginPath();
    c.moveTo(pts[0][0] + dx, pts[0][1] + dy);
    for (let i = 1; i < Math.min(n, pts.length); i++) c.lineTo(pts[i][0] + dx, pts[i][1] + dy);
    c.stroke();
  }
  /** the three colour channels a hair apart: white where they meet, fringed where they part */
  fringed(c, pts, upTo, col, alpha, width, off) {
    c.lineWidth = width;
    const ch = [`rgba(${col[0]},0,0,${alpha})`, `rgba(0,${col[1]},0,${alpha})`, `rgba(0,0,${col[2]},${alpha})`];
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = ch[k];
      this.stroke(c, pts, upTo, (k - 1) * off, (k - 1) * off * 0.35);
    }
  }
  glowLine(pts, upTo, pal, alpha, width) {
    const g = this.gctx;
    g.strokeStyle = `rgba(${pal.glow},${alpha})`;
    g.lineWidth = width;
    this.stroke(g, pts, upTo);
  }
  bloom(c, w, h) {
    c.save();
    c.globalCompositeOperation = "lighter";
    c.filter = "blur(5px)";
    c.drawImage(this.glow, 0, 0, w, h);
    c.filter = "blur(22px)";
    c.globalAlpha = 0.65;
    c.drawImage(this.glow, 0, 0, w, h);
    c.restore();
  }
  begin(c, w, h, q) {
    const cv = c.canvas;
    if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) {
      cv.width = Math.round(w * q);
      cv.height = Math.round(h * q);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
    }
    c.setTransform(q, 0, 0, q, 0, 0);
    c.clearRect(0, 0, w, h);
    c.globalCompositeOperation = "lighter";
    c.lineCap = "round";
    c.lineJoin = "round";
    this.glow.width = Math.ceil(w / 4);
    this.glow.height = Math.ceil(h / 4);
    this.gctx.setTransform(0.25, 0, 0, 0.25, 0, 0);
    this.gctx.globalCompositeOperation = "lighter";
    this.gctx.lineCap = "round";
    this.gctx.lineJoin = "round";
  }
  drawBolt(c, b, unit) {
    const age = b.age;
    if (age < 0) return;
    const dimmed = b.back ? 0.6 : 1;
    const leading = age < LEADER;
    const front = age / LEADER;
    const pulse = (at, k, tau) => age < at ? 0 : k * Math.exp(-(age - at) / tau);
    const I = leading ? 0.42 : Math.min(1, pulse(LEADER, 1, 0.13) + pulse(LEADER + 0.24, 0.65, 0.08) + pulse(LEADER + 0.46, 0.45, 0.1));
    const wisp = leading ? 0 : clamp(1 - (age - LEADER) / (LIFE - LEADER), 0, 1);
    for (const l of b.lines) {
      if (leading && front < l.t0) continue;
      const upTo = leading ? clamp((front - l.t0) / Math.max(0.01, l.t1 - l.t0), 0, 1) : 1;
      const w = (l.lv === 0 ? 4.6 : l.lv === 1 ? 2 : 1) * unit * (b.back ? 0.6 : 1);
      const a = (l.lv === 0 ? 1 : l.lv === 1 ? 0.82 : 0.6) * dimmed;
      if (I > 0.03) {
        this.glowLine(l.pts, upTo, b.pal, a * I, w * (l.lv === 0 ? 7 : 4));
        this.fringed(c, l.pts, upTo, b.pal.core, a * Math.min(1, I * 1.3), w * (0.45 + 0.75 * I), (1.2 + 1.6 * (1 - I)) * unit);
      }
      if (wisp > 0.02 && I < 0.5) {
        const t = age * 9 + b.seed;
        const drift = (age - LEADER) * 16 * unit;
        const moved = l.pts.map((p, i) => [p[0] + Math.sin(i * 0.37 + t) * drift * 0.5, p[1] + Math.cos(i * 0.23 + t * 0.7) * drift * 0.4 - drift * 0.35]);
        this.fringed(c, moved, 1, b.pal.core, wisp * wisp * 0.55 * a, Math.max(0.6, w * 0.3), 2.2 * unit);
      }
    }
    if (!b.back && !leading && I > 0.05) {
      const p = b.lines[0].pts[b.lines[0].pts.length - 1];
      const r = (60 + 150 * I) * unit;
      const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      g.addColorStop(0, `rgba(255,255,255,${I})`);
      g.addColorStop(0.16, `rgba(${b.pal.glow},${0.75 * I})`);
      g.addColorStop(1, `rgba(${b.pal.glow},0)`);
      c.fillStyle = g;
      c.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
      c.strokeStyle = `rgba(${b.pal.core.join(",")},${I * 0.7})`;
      c.lineWidth = 1.2 * unit;
      for (let i = 0; i < 12; i++) {
        const an = b.seed + i * 0.55 + rand(-0.1, 0.1);
        c.beginPath();
        c.moveTo(p[0], p[1]);
        c.lineTo(p[0] + Math.cos(an) * r * rand(0.5, 1.25), p[1] + Math.sin(an) * r * rand(0.5, 1.25));
        c.stroke();
      }
    }
  }
  /** the outline of a piece as it sits now, shaken, a little outside its edge */
  outline(b, grow, shake) {
    const w = b.spec.w / 2 + grow;
    const h = b.spec.h / 2 + grow;
    const r = Math.min(b.spec.radius ?? Math.min(b.spec.w, b.spec.h) * 0.235, Math.min(w, h));
    const c = Math.cos(b.angle);
    const s = Math.sin(b.angle);
    const pts = [];
    const corners = [
      [w - r, h - r, 0],
      [-w + r, h - r, Math.PI / 2],
      [-w + r, -h + r, Math.PI],
      [w - r, -h + r, Math.PI * 1.5]
    ];
    for (const [cx, cy, a0] of corners)
      for (let i = 0; i <= 5; i++) {
        const a = a0 + i / 5 * (Math.PI / 2);
        const lx = cx + Math.cos(a) * r + rand(-shake, shake);
        const ly = cy + Math.sin(a) * r + rand(-shake, shake);
        pts.push(this.toStage(b.x + c * lx - s * ly, b.y + s * lx + c * ly));
      }
    pts.push(pts[0]);
    return pts;
  }
  drawCharged(c, unit, dt) {
    const e = this.e;
    const live = [];
    for (const [b, q] of this.charge) {
      const left = q - dt * 0.55;
      const u = b.userData;
      if (left <= 0 || b.removed) {
        this.charge.delete(b);
        u.glint = 0;
        continue;
      }
      this.charge.set(b, left);
      live.push(b);
      u.glint = (e.time * 1.7 + b.z * 0.31) % 1;
      const m = b.rb.mass();
      b.rb.applyImpulse({ x: m * rand(-55, 55) * left / PX, y: m * rand(-40, 70) * left / PX }, true);
      const a = clamp(left, 0, 1);
      const pal = b.z % 2 ? LIME : BLUE;
      const edge = this.outline(b, 4, 3 * unit);
      const ring = [];
      for (let i = 1; i < edge.length; i++) ring.push(...jag(edge[i - 1], edge[i], (4 + 9 * a) * unit, 3));
      this.glowLine(ring, 1, pal, a * 0.7, 11 * unit);
      this.fringed(c, ring, 1, pal.core, a, 1.3 * unit, 2 * unit);
      for (let i = 0; i < 4; i++) {
        if (Math.random() > a) continue;
        const k = Math.floor(rand(0, ring.length - 1));
        const p = ring[k];
        const o = this.toStage(b.x, b.y);
        const reach = rand(0.25, 0.8);
        const spark = jag(p, [p[0] + (p[0] - o[0]) * reach, p[1] + (p[1] - o[1]) * reach], 14 * unit, 4);
        this.glowLine(spark, 1, pal, a, 8 * unit);
        this.fringed(c, spark, 1, pal.core, a, 1.2 * unit, 1.4 * unit);
      }
    }
    live.sort((p, q) => p.x - q.x);
    for (let i = 1; i < live.length; i++) {
      const p = live[i - 1];
      const q = live[i];
      const a = Math.min(this.charge.get(p), this.charge.get(q), 1);
      if (Math.hypot(p.x - q.x, p.y - q.y) > e.W * 0.3 || Math.random() > a) continue;
      const arc = jag(this.toStage(p.x, p.y), this.toStage(q.x, q.y), 42 * unit, 5);
      this.glowLine(arc, 1, BLUE, a * 0.8, 12 * unit);
      this.fringed(c, arc, 1, BLUE.core, a, 1.6 * unit, 1.8 * unit);
    }
  }
  drawWater(c, unit, dt) {
    const e = this.e;
    const q = Math.max(this.water, this.on ? 0.22 : 0);
    for (let i = this.veins.length - 1; i >= 0; i--) {
      const v = this.veins[i];
      v.age += dt;
      const a = Math.exp(-v.age / 0.42) * (0.65 + Math.random() * 0.35);
      if (v.age > 1.5) {
        this.veins.splice(i, 1);
        continue;
      }
      for (const l of v.lines) {
        const pts = l.pts.map((p) => this.toStage(clamp(p[0] + rand(-2, 2), 2, e.W - 2), clamp(p[1] + rand(-2, 2), e.floor - 20, e.fluid.levelAt(p[0]))));
        this.glowLine(pts, 1, v.pal, a, (l.lv === 0 ? 14 : 7) * unit);
        this.fringed(c, pts, 1, v.pal.core, a, (l.lv === 0 ? 2.2 : 1) * unit, 1.6 * unit);
      }
    }
    if (q < 0.03) return;
    const skin = [];
    for (let x = 4; x <= e.W - 4; x += 16) skin.push(this.toStage(x, e.fluid.levelAt(x) + rand(-9, 9) * q));
    this.glowLine(skin, 1, BLUE, q * 0.55, 10 * unit);
    this.fringed(c, skin, 1, BLUE.core, q * 0.6, 1.1 * unit, 2.4 * unit);
    const n = Math.round(1 + q * 6);
    for (let i = 0; i < n; i++) {
      const x = rand(20, e.W - 20);
      const lv = e.fluid.levelAt(x);
      if (lv - e.floor < 40) continue;
      const y = rand(e.floor, lv - 10);
      const arc = jag([x, y], [clamp(x + rand(-160, 160), 4, e.W - 4), clamp(y + rand(-60, 90), e.floor, lv)], 30, 4).map((p) => this.toStage(p[0], p[1]));
      const pal = Math.random() < 0.5 ? LIME : BLUE;
      this.glowLine(arc, 1, pal, q * 0.7, 8 * unit);
      this.fringed(c, arc, 1, pal.core, q * 0.75, 1 * unit, 1.3 * unit);
    }
  }
  // ------------------------------------------------------------ frame
  /** once per drawn frame, on the engine's clock */
  update(time) {
    const dt = clamp(time - this.last, 0, 0.3);
    this.last = time;
    this.amount = clamp(this.amount + (this.on ? dt * 1.6 : -dt * 1.6), 0, 1);
    const idle = !this.on && this.amount <= 0 && !this.bolts.length && !this.charge.size && !this.veins.length && !this.embers.length;
    if (idle) {
      if (this.drawn) {
        for (const c2 of [this.front, this.back]) c2.canvas.style.display = "none";
        this.dim.style.opacity = "0";
        this.stage.style.translate = "";
        this.water = this.flash = 0;
        this.drawn = false;
      }
      return;
    }
    this.drawn = true;
    if (this.on && time >= this.next) {
      const mega = this.count % 5 === 4;
      this.strike(void 0, mega);
      this.next = time + rand(1, 1.9) * (1.6 - this.power * 0.75) + (mega ? 0.8 : 0);
    }
    this.flash *= Math.exp(-dt / 0.12);
    this.water *= Math.exp(-dt / 0.9);
    const w = this.stage.clientWidth;
    const h = this.stage.clientHeight;
    const unit = clamp(h / 941, 0.6, 2);
    const q = Math.min(devicePixelRatio || 1, 1.5);
    for (const c2 of [this.front, this.back]) c2.canvas.style.display = "block";
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.age += dt;
      if (!b.hit && b.age >= LEADER) {
        b.hit = true;
        this.land(b);
      }
      if (b.age > LIFE) this.bolts.splice(i, 1);
    }
    this.begin(this.back, w, h, q);
    for (const b of this.bolts) if (b.back) this.drawBolt(this.back, b, unit);
    this.bloom(this.back, w, h);
    const c = this.front;
    this.begin(c, w, h, q);
    this.drawWaterClipped(c, unit, dt);
    this.drawCharged(c, unit, dt);
    for (const b of this.bolts) if (!b.back) this.drawBolt(c, b, unit);
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const m = this.embers[i];
      m.life += dt;
      if (m.life > m.max) {
        this.embers.splice(i, 1);
        continue;
      }
      m.vx *= Math.exp(-dt * 2.2);
      m.vy = m.vy * Math.exp(-dt * 2.2) + 240 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      c.strokeStyle = `rgba(${m.col},${1 - m.life / m.max})`;
      c.lineWidth = 2 * unit;
      c.beginPath();
      c.moveTo(m.x, m.y);
      c.lineTo(m.x - m.vx * 0.03, m.y - m.vy * 0.03);
      c.stroke();
    }
    this.bloom(c, w, h);
    const fl = this.flash * (this.calm ? 0.3 : 1);
    if (fl > 0.02) {
      c.fillStyle = `rgba(${(this.count % 2 ? BLUE : LIME).glow},${0.13 * fl})`;
      c.fillRect(0, 0, w, h);
    }
    this.dim.style.opacity = String(this.amount * (0.84 - 0.5 * fl));
    const k = this.calm ? 0 : fl * fl * 9 * this.power;
    this.stage.style.translate = k > 0.3 ? `${rand(-k, k)}px ${rand(-k, k)}px` : "";
  }
  drawWaterClipped(c, unit, dt) {
    const wm = this.e.wm;
    const H = this.e.H;
    c.save();
    c.beginPath();
    const corners = [
      [0, 0],
      [wm.contentW, 0],
      [wm.contentW, H],
      [0, H]
    ].map(([x, y]) => wm.contentToStage(x, y));
    corners.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y));
    c.clip();
    this.drawWater(c, unit, dt);
    c.restore();
  }
}
export {
  Electric
};
