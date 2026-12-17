// Deep Desktop · SmartLabDesign. Everything on screen is drawn by the GPU: the scene and its
// sprites, the water surface rebuilt from the particles, light, depth, foam and spray.
// The CPU only hands over positions and a few numbers per frame.

export const N = 256;

const FULL = `#version 300 es
layout(location=0) in vec2 p; out vec2 uv;
void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

const COMMON = `
vec2 toClip(vec2 w, vec2 res){ return vec2(w.x/res.x*2.-1., 1.-w.y/res.y*2.); }   // content px, y down
vec3 hsl(float h, float s, float l){
  vec3 k = mod(vec3(0.,8.,4.) + h/30., 12.);
  return l - s*min(l,1.-l)*clamp(min(k-3., 9.-k), -1., 1.);
}`;

// ---- textured sprite (tiles, sand, crab): one quad, uniforms
const SPRITE_V = `#version 300 es
layout(location=0) in vec2 c;
uniform vec2 res, center, size; uniform float rot; out vec2 uv, lp, wp;
${COMMON}
void main(){ vec2 l = c*size; float cs = cos(rot), sn = sin(rot);
  vec2 w = center + vec2(l.x*cs - l.y*sn, l.x*sn + l.y*cs);
  uv = c + .5; lp = l; wp = vec2(w.x, res.y - w.y); gl_Position = vec4(toClip(w, res), 0., 1.); }`;
const SPRITE_F = `#version 300 es
precision highp float;
uniform sampler2D tex; uniform float alpha, glint, mono; uniform vec2 inner; uniform vec4 wl;
in vec2 uv, lp, wp; out vec4 o;
void main(){
  vec4 c = texture(tex, uv);
  if(glint >= 0.){                       // the engine's light sweep across a charged piece
    float p = -inner.x + glint*inner.x*2.;
    float t = dot(lp - vec2(p-40.,-40.), vec2(80.))/12800.;
    c.rgb += vec3(.55*max(0., 1.-abs(t-.5)*2.))*c.a;
  }
  if(mono > .5){                          // mask: coverage in alpha, depth below the piece's own waterline in red
    float tt = clamp((wp.x - wl.x)/max(wl.z - wl.x, 1.), 0., 1.);
    float dpt = clamp((mix(wl.y, wl.w, tt*tt*(3. - 2.*tt)) - wp.y)/96. + .5, 0., 1.);
    c = vec4(dpt*c.a, 0., 0., c.a);
  }
  o = c*alpha;
}`;

// ---- instanced procedural shapes: shadows, bubbles, fish, droplets
const SHAPE_V = `#version 300 es
layout(location=0) in vec2 c; layout(location=1) in vec2 ipos; layout(location=2) in vec2 isize;
layout(location=3) in float irot; layout(location=4) in vec4 icol; layout(location=5) in vec4 ipar;
uniform vec2 res; out vec2 lp, sz; out vec4 col, par;
${COMMON}
void main(){ vec2 l = c*isize; float cs = cos(irot), sn = sin(irot);
  float sg = ipar.z == 0. ? 1. : ipar.z;
  vec2 w = ipos + vec2((l.x*cs - l.y*sn)*sg, l.x*sn + l.y*cs);
  lp = l; sz = isize; col = icol; par = ipar; gl_Position = vec4(toClip(w, res), 0., 1.); }`;
const SHAPE_F = `#version 300 es
precision highp float;
uniform int mode; in vec2 lp, sz; in vec4 col, par; out vec4 o;
${COMMON}
float cover(float d){ return clamp(.5 - d, 0., 1.); }        // d in px, negative inside
vec4 over(vec4 dst, vec3 c, float a){ return vec4(c*a, a) + dst*(1.-a); }
float ellipse(vec2 p, vec2 r){ float k = length(p/r); return (k-1.)*min(r.x, r.y); }
void main(){
  if(mode == 0){                                     // soft contact shadow
    float r = length(lp/(sz*.5)); float a = col.a*max(0., 1.-r); o = vec4(col.rgb*a, a); return;
  }
  if(mode == 1){                                     // bubble: thin ring and a glint
    float R = sz.x*.5 - 2., d = length(lp);
    float ring = cover(abs(d - R) - .55)*.6;
    float hl = cover(length(lp + vec2(.35*R)) - .24*R)*.85;
    vec4 c = vec4(vec3(.8,.96,.98)*ring, ring); c = over(c, vec3(1.), hl); o = c; return;
  }
  if(mode == 2){                                     // fish, drawn from distance fields
    float L = sz.x/3.2, wag = par.x; vec2 p = lp;
    float h = col.x; vec4 c = vec4(0.);
    float u = clamp((-.7*L - p.x)/(.75*L), 0., 1.);
    float tail = max(abs(p.y - wag*u) - (.06*L + .42*L*u), max(-p.x - 1.45*L, p.x + .62*L));
    c = over(c, hsl(h,.75,.45), cover(tail));
    float ry = .45*L*(1. - .45*smoothstep(.25*L, L, p.x));
    float body = ellipse(p - vec2(.1*L, wag*.04), vec2(.92*L, ry));
    float g = clamp(p.y/(.45*L)*.5 + .5, 0., 1.);
    vec3 bc = g < .5 ? mix(hsl(h,.8,.28), hsl(h,.85,.56), g*2.) : mix(hsl(h,.85,.56), hsl(h,.4,.86), g*2.-1.);
    c = over(c, bc, cover(body));
    c = over(c, hsl(h,.7,.38), cover(ellipse(p - vec2(-.08*L, -.4*L), vec2(.34*L, .13*L)))*.8);
    c = over(c, vec3(1.), cover(length(p - vec2(.62*L, -.08*L)) - .11*L));
    c = over(c, vec3(.03,.07,.11), cover(length(p - vec2(.65*L, -.08*L)) - .065*L));
    o = c*par.y; return;
  }
  // droplet streak: a capsule
  float hl = max(par.x*.5 - par.y*.5, 0.); float d = length(vec2(max(abs(lp.x) - hl, 0.), lp.y)) - par.y*.5;
  float a = col.a*cover(d); o = vec4(col.rgb*a, a);
}`;

// ---- kelp: static strips, swayed in the vertex shader
const KELP_V = `#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec4 b;
uniform vec2 res; uniform float time, freeze, floorY; uniform float bend[32], hgt[32];
out vec3 col;
${COMMON}
void main(){
  int k = int(b.w); float t = a.y, ph = b.x;
  float y = floorY + 8. - t*hgt[k];
  float x = a.x + (sin(time*1.1 + ph + t*2.8)*17.*t*t + bend[k]*t*t)*(1.-freeze);
  float w = a.w*(1.-t*.9)*(.8+.2*sin(t*17.+ph));
  x += a.z*w*.5;
  col = hsl(b.y, .48, b.z);
  gl_Position = vec4(toClip(vec2(x,y), res), 0., 1.);
}`;
const KELP_F = `#version 300 es
precision highp float; in vec3 col; out vec4 o; void main(){ o = vec4(col, 1.); }`;

const LINE_V = `#version 300 es
layout(location=0) in vec2 p; uniform vec2 res;
${COMMON}
void main(){ gl_Position = vec4(toClip(p, res), 0., 1.); }`;
const LINE_F = `#version 300 es
precision highp float; uniform vec4 col; out vec4 o; void main(){ o = col; }`;

// ---- the water surface from the particles
const SPLAT_V = `#version 300 es
layout(location=0) in vec2 pos; layout(location=2) in float foam;
uniform vec2 res; uniform float psize; out float fo;
void main(){ gl_Position = vec4(pos/res*2.-1., 0., 1.); gl_PointSize = psize; fo = foam; }`;
const SPLAT_F = `#version 300 es
precision highp float; in float fo; uniform float norm; out vec4 o;
void main(){ vec2 d = gl_PointCoord*2.-1.; float r2 = dot(d,d); if(r2 >= 1.) discard;
  float w = (1.-r2)*(1.-r2)*norm; o = vec4(w, w*fo, 0., 0.); }`;
const BLUR_F = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D src; uniform vec2 dir; out vec4 o;
void main(){ o = (texture(src, uv-2.*dir) + 4.*texture(src, uv-dir) + 6.*texture(src, uv)
  + 4.*texture(src, uv+dir) + texture(src, uv+2.*dir))/16.; }`;
const RESOLVE_F = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D now, last; out vec4 o;
void main(){ vec4 n = texture(now, uv), l = texture(last, uv);
  // a touch of persistence hides the particles' frame-to-frame jitter
  float d = mix(l.r, n.r, .72), f = mix(l.g, n.r > .004 ? clamp(n.g/n.r, 0., 1.) : 0., .72);
  o = vec4(d, f, 0., 1.); }`;

// ---- spray: particles out of the bulk, one streak each, culled on the GPU
const SPRAY_V = `#version 300 es
layout(location=0) in vec2 c; layout(location=1) in vec2 pos; layout(location=3) in vec2 vel;
uniform vec2 res; uniform sampler2D dens; out vec2 lp, sz;
void main(){
  float d = texture(dens, pos/res).r*2., sp = length(vel);
  if(d > .42 || sp < 160.){ gl_Position = vec4(2.,2.,2.,1.); return; }
  vec2 dir = vel/sp; float len = sp*.012 + 2.6;
  vec2 l = c*vec2(len + 2., 4.6); lp = l; sz = vec2(len, 2.6);
  vec2 w = pos - vel*.006 + dir*l.x + vec2(-dir.y, dir.x)*l.y;
  gl_Position = vec4(w/res*2.-1., 0., 1.);
}`;
const SPRAY_F = `#version 300 es
precision highp float; in vec2 lp, sz; out vec4 o;
void main(){ float hl = max(sz.x*.5 - sz.y*.5, 0.); float d = length(vec2(max(abs(lp.x)-hl, 0.), lp.y)) - sz.y*.5;
  float a = .88*clamp(.5-d, 0., 1.); o = vec4(vec3(.886,.973,1.)*a, a); }`;

// ---- the final picture: light, depth, refraction, foam
const RUN0_F = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D src; out vec4 o;
void main(){ o = vec4(texture(src, uv).r > .25 ? 1./512. : 0., 0., 0., 1.); }`;
const RUNK_F = `#version 300 es
precision highp float; uniform sampler2D src; uniform int off; uniform float hk; out vec4 o;
void main(){
  ivec2 c = ivec2(gl_FragCoord.xy); ivec2 sz = textureSize(src, 0);
  float r = texelFetch(src, c, 0).r;
  float add = 0.;
  if(abs(r - hk) < .25/512. && c.y + off < sz.y) add = texelFetch(src, c + ivec2(0, off), 0).r;
  o = vec4(r + add, 0., 0., 1.);
}`;
const COMPOSE_F = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D scene, mask, surf, fluid, run;
uniform vec2 res, ftex;
uniform float time, freeze, flash;
uniform vec3 lightPos, lightCol;

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y); }
float texel(int i){ vec2 t = texelFetch(surf, ivec2(clamp(i,0,255),0), 0).rg; return (t.r*65280.+t.g*255.)/32. - 512.; }
float level(float x){ float f = clamp(x/res.x,0.,1.)*255.; int i = int(f); return mix(texel(i), texel(i+1), fract(f)); }
float solid(vec2 p){ return texture(mask, p/res).a; }
vec3 img(vec2 p){ return texture(scene, clamp(p/res, .001, .999)).rgb; }
// cubic B-spline sampling in four bilinear taps: a smooth surface, no facets
vec4 cubic(float v){ vec4 n = vec4(1.,2.,3.,4.) - v; vec4 s = n*n*n;
  float x = s.x, y = s.y-4.*s.x, z = s.z-4.*s.y+6.*s.x; return vec4(x, y, z, 6.-x-y-z)/6.; }
vec4 bicubic(sampler2D t, vec2 uv, vec2 size){
  uv = uv*size - .5; vec2 f = fract(uv); uv -= f;
  vec4 xc = cubic(f.x), yc = cubic(f.y);
  vec4 c = uv.xxyy + vec2(-.5, 1.5).xyxy;
  vec4 s = vec4(xc.xz+xc.yw, yc.xz+yc.yw);
  vec4 o = (c + vec4(xc.yw, yc.yw)/s)/size.xxyy;
  vec4 s0 = texture(t,o.xz), s1 = texture(t,o.yz), s2 = texture(t,o.xw), s3 = texture(t,o.yw);
  float sx = s.x/(s.x+s.y), sy = s.z/(s.z+s.w);
  return mix(mix(s3,s2,sx), mix(s1,s0,sx), sy);
}
vec4 F(vec2 p){ return bicubic(fluid, clamp(p, vec2(13.), res-vec2(13.))/res, ftex); }
float D(vec2 p){ return F(p).r*2.; }
float caustic(vec2 p){
  vec2 q = p*.022; float t = time*.55;
  for(int i=0;i<3;i++){ q += vec2(sin(q.y*1.3+t), cos(q.x*1.1-t*1.2))*.75; }
  float v = abs(sin(q.x)+sin(q.y));
  return pow(max(0., 1.-v*.85), 4.);
}

void main(){
  vec2 p = uv*res;               // px, y up
  float s = level(p.x);
  vec4 f = F(p);
  float dens = f.r*2.;
  vec4 mk = texture(mask, p/res);
  float obj = mk.a;
  float bdep = (mk.r/max(mk.a, 1e-3) - .5)*96.;                 // px below this piece's own waterline
  float nb = obj;
  for(int i=0;i<8;i++){ float a = float(i)*.7854; nb = max(nb, solid(p + vec2(cos(a), sin(a))*17.)); }
  float below = smoothstep(-7., 9., bdep);       // submerged part of a piece: its own waterline, no seams
  float wet = max(smoothstep(.38,.62,dens), smoothstep(.12,.42,obj)*below);
  // a hole well below the surface is trapped air: it stays water, with a bright skin
  float cavity = smoothstep(18.,40., s - p.y)*(1.-smoothstep(.40,.60,dens));
  wet = max(wet, cavity*.92);
  vec2 g = vec2(D(p+vec2(4,0))-D(p-vec2(4,0)), D(p+vec2(0,4))-D(p-vec2(0,4)))*.75*(1.-nb);   // the hole a piece leaves in the particles is not a water surface
  vec2 n = -g/(length(g)+1e-4);
  float edge = clamp(length(g)*2.2, 0., 1.);
  float depth = max(s - p.y, texture(run, uv).r*512.*(res.x/ftex.x));
  float slope = clamp((level(p.x+6.)-level(p.x-6.))/12., -.6, .6);
  vec3 air = img(p);
  float d = s - p.y;

  float near = exp(-depth/22.);
  vec2 off = vec2(sin(p.y*.045+time*2.1)+sin(p.x*.021-time*1.3), cos(p.x*.038+time*1.7))*(1.4+2.4*near);
  off += -n*edge*10.*near + vec2(slope*24.*exp(-depth/120.), 0.)*(1.-smoothstep(.05,.4,nb));
  off *= (1.-freeze)*mix(1., 1.35, smoothstep(.1,.5,obj));
  float ob = smoothstep(.1,.5,obj)*below*(1.-freeze*.8);
  off += vec2(sin(p.y*.11+time*2.6), cos(p.x*.09-time*2.2))*3.2*ob*(.4+.6*near) + vec2(0., -3.)*ob;   // icons ripple under the surface
  vec2 q = p + off;
  float oq = solid(q);
  float ca = (2.4*near + .8)*(1. - .65*ob);
  vec3 col = vec3(img(q+vec2(ca,0)).r, img(q).g, img(q-vec2(ca,0)).b);
  float dd = max(depth, 4.);
  col *= exp(-vec3(.0021,.0006,.00048)*dd*(1.+1.4*ob));
  col += vec3(.004,.085,.095)*(1.-exp(-dd*.0045))*(1.+1.2*ob);
  col *= 1. - ob*(.18 + .30*smoothstep(0.,240.,dd));            // a piece loses light as it sinks
  col = mix(col, col*vec3(.78,.95,1.08), ob);
  float sh = 0.;
  for(int i=1;i<=12;i++){ float k=float(i); sh += solid(q+vec2(.22,1.)*k*26.)*exp(-k*.16); }
  sh = clamp(sh*.62,0.,1.);
  float c = caustic(q + vec2(0., dd*.2));
  float floorK = smoothstep(130.,20.,p.y);
  col += c*vec3(.45,.95,.85)*(.09 + .36*floorK + .16*oq)*exp(-dd/420.)*(1.-sh*.85)*(1.-freeze);
  col *= 1. - sh*.62*(1.-oq);
  float ax = p.x - p.y*.32;
  float ray = pow(noise(vec2(ax*.017+time*.11, 1.)), 3.)*.7 + pow(noise(vec2(ax*.049-time*.17, 4.)), 5.)*.5;
  col += ray*vec3(.20,.55,.55)*exp(-dd/300.)*(1.-sh)*(1.-oq*.7)*(1.-freeze)*.55;
  vec2 gg = (p + vec2(time*7., time*3.))/23.;
  vec2 cell = floor(gg);
  col += step(.93, hash(cell))*smoothstep(.09,.0, length(fract(gg)-vec2(hash(cell+3.),hash(cell+7.))))*.28*vec3(.7,.9,.9);
  float skin = edge*(1.-nb);
  float up = clamp(n.y*.8+.35, 0., 1.);
  col += vec3(.78,.97,1.)*skin*(.18 + .55*up)*near;
  col += vec3(.05,.2,.22)*near*.8;
  float fo = clamp(f.g*1.3,0.,1.); fo *= .5 + .5*noise(p*.045+vec2(time*.3,-time*.6))*noise(p*.13-vec2(time*.5,0.))*2.;
  col = mix(col, vec3(.88,.96,1.), clamp(fo,0.,1.)*.5*smoothstep(.3,.9,wet)*smoothstep(110.,10.,depth));

  col = mix(air, col, wet);
  float rim = smoothstep(.30,.48,dens)*(1.-smoothstep(.48,.66,dens))*(1.-nb);
  col += vec3(.82,.98,1.)*rim*.5;
  col += vec3(.7,.95,1.)*cavity*edge*.5*(1.-nb);
  col += vec3(.8,.97,1.)*obj*exp(-abs(bdep)/3.)*.35*(1.-freeze);      // a fine meniscus where the piece meets the water

  if(freeze > 0. && (wet > .01 || d > -30.)){
    float nn = noise(p*.018)*.6 + noise(p*.075)*.3 + noise(p*.3)*.1;
    float reach = freeze*900. - nn*260.;
    float ice = smoothstep(0., 40., reach - depth)*smoothstep(0.,.08,freeze)*max(wet, step(-30.,d)*step(d,0.));
    float vein = pow(1.-abs(noise(p*.045+noise(p*.02)*3.)-.5)*2., 14.);
    vec3 icy = mix(col, vec3(.62,.79,.88), .36 + .3*nn + .2*exp(-depth/60.)) + vein*.11 + pow(noise(p*.5),14.)*.6;
    col = mix(col, icy, ice);
  }
  if(flash > 0.){
    float r = distance(p, lightPos.xy);
    float wl = max(wet, .3);
    col += lightCol*flash*wl*(exp(-r/240.)*.42 + skin*exp(-abs(p.x-lightPos.x)/380.)*.9 + caustic(p*1.6)*wet*exp(-r/380.)*.45);
  }
  float vig = smoothstep(1.15,.35, length((uv-.5)*vec2(1.15,1.)));
  col *= mix(.82,1.,vig);
  col += (hash(p+fract(time))-.5)/255.;
  o = vec4(col,1.);
}`;

const SHAPE_STRIDE = 13;

export class Renderer {
  constructor(canvas, W, H, Q, fluid) {
    const gl = (this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true }));
    if (!gl) throw new Error('WebGL2 non disponibile');
    Object.assign(this, { W, H, Q, fluid });
    this.hdr = !!gl.getExtension('EXT_color_buffer_float');
    this.progs = {
      sprite: this.program(SPRITE_V, SPRITE_F), shape: this.program(SHAPE_V, SHAPE_F),
      kelp: this.program(KELP_V, KELP_F), line: this.program(LINE_V, LINE_F),
      splat: this.program(SPLAT_V, SPLAT_F), blur: this.program(FULL, BLUR_F),
      resolve: this.program(FULL, RESOLVE_F), spray: this.program(SPRAY_V, SPRAY_F),
      compose: this.program(FULL, COMPOSE_F), run0: this.program(FULL, RUN0_F), runk: this.program(FULL, RUNK_F),
    };
    // render targets
    this.sw = Math.round(W * Q); this.sh = Math.round(H * Q);
    this.scene = this.target(this.sw, this.sh, false);
    this.mask = this.target(Math.ceil(W / 4), Math.ceil(H / 4), false);
    this.fw = Math.ceil(W / 2); this.fh = Math.ceil(H / 2);
    this.splat = this.target(this.fw, this.fh, this.hdr);
    this.tmp = this.target(this.fw, this.fh, this.hdr);
    this.hist = [this.target(this.fw, this.fh, this.hdr), this.target(this.fw, this.fh, this.hdr)];
    this.runs = [this.target(this.fw, this.fh, this.hdr), this.target(this.fw, this.fh, this.hdr)];
    this.cur = 0;
    this.surf = this.texture(N, 1, gl.NEAREST);
    this.row = new Uint8Array(N * 4);
    // geometry
    const buf = (data, usage = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage); return b; };
    const attr = (loc, b, n, stride = 0, off = 0, div = 0) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride, off); gl.vertexAttribDivisor(loc, div); };
    this.fullVao = gl.createVertexArray(); gl.bindVertexArray(this.fullVao);
    attr(0, buf(new Float32Array([-1, -1, 3, -1, -1, 3])), 2);
    const corners = buf(new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]));
    this.quadVao = gl.createVertexArray(); gl.bindVertexArray(this.quadVao); attr(0, corners, 2);
    // instanced shapes
    this.shapeData = new Float32Array(2048 * SHAPE_STRIDE);
    this.shapeBuf = buf(this.shapeData.byteLength, gl.DYNAMIC_DRAW);
    this.shapeVao = gl.createVertexArray(); gl.bindVertexArray(this.shapeVao);
    attr(0, corners, 2);
    const st = SHAPE_STRIDE * 4;
    attr(1, this.shapeBuf, 2, st, 0, 1); attr(2, this.shapeBuf, 2, st, 8, 1); attr(3, this.shapeBuf, 1, st, 16, 1);
    attr(4, this.shapeBuf, 4, st, 20, 1); attr(5, this.shapeBuf, 4, st, 36, 1);
    // particles: positions, velocities and foam straight from the simulation
    const bytes = fluid.max * 8;
    this.posBuf = buf(bytes, gl.DYNAMIC_DRAW); this.velBuf = buf(bytes, gl.DYNAMIC_DRAW); this.foamBuf = buf(fluid.max * 4, gl.DYNAMIC_DRAW);
    this.splatVao = gl.createVertexArray(); gl.bindVertexArray(this.splatVao);
    attr(0, this.posBuf, 2); attr(2, this.foamBuf, 1);
    this.sprayVao = gl.createVertexArray(); gl.bindVertexArray(this.sprayVao);
    attr(0, corners, 2); attr(1, this.posBuf, 2, 0, 0, 1); attr(3, this.velBuf, 2, 0, 0, 1);
    this.lineBuf = buf(4096 * 8, gl.DYNAMIC_DRAW);
    this.lineVao = gl.createVertexArray(); gl.bindVertexArray(this.lineVao); attr(0, this.lineBuf, 2);
    gl.bindVertexArray(null);
  }

  // ------------------------------------------------------------- plumbing

  program(vs, fs) {
    const gl = this.gl;
    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src.slice(0, 200));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const cache = new Map();
    return { p, u: (n) => { if (!cache.has(n)) cache.set(n, gl.getUniformLocation(p, n)); return cache.get(n); } };
  }

  texture(w, h, filter = this.gl.LINEAR, hdr = false) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, hdr ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    return t;
  }

  target(w, h, hdr) {
    const gl = this.gl, t = this.texture(w, h, gl.LINEAR, hdr), f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { t, f, w, h };
  }

  /** an image or canvas, uploaded once, with mipmaps so it stays clean when drawn small */
  image(src) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  }
  drop(t) { if (t) this.gl.deleteTexture(t); }

  bindTex(prog, name, unit, t) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.uniform1i(prog.u(name), unit);
  }

  into(t) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.f : null);
    if (t) gl.viewport(0, 0, t.w, t.h); else gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
  }

  // ------------------------------------------------------------- scene pieces

  /** the kelp, built once as strips; it moves in the vertex shader */
  setKelp(kelp, floorY) {
    const gl = this.gl, v = [], idx = [];
    let n = 0;
    const order = [...kelp.keys()].sort((a, b) => kelp[b].far - kelp[a].far);
    for (const k of order) {
      const K = kelp[k];
      if (!K.far && this.kelpFar === undefined) this.kelpFar = idx.length;
      for (let i = 0; i <= 12; i++) {
        for (const side of [-1, 1]) v.push(K.x, i / 12, side, K.w, K.p, K.hue, (K.far ? K.l * 0.6 : K.l) / 100, k);
        if (i) idx.push(n - 2, n - 1, n, n - 1, n + 1, n);
        n += 2;
      }
    }
    if (this.kelpFar === undefined) this.kelpFar = idx.length;
    this.kelpCount = idx.length;
    this.kelpVao = gl.createVertexArray(); gl.bindVertexArray(this.kelpVao);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
    const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    this.kelp = kelp; this.floorY = floorY;
    this.bend = new Float32Array(32); this.hgt = new Float32Array(32);
    kelp.forEach((k, i) => (this.hgt[i] = k.h));
  }

  drawKelp(far, time, freeze) {
    const gl = this.gl, P = this.progs.kelp;
    gl.useProgram(P.p);
    this.kelp.forEach((k, i) => (this.bend[i] = k.bend));
    gl.uniform2f(P.u('res'), this.W, this.H); gl.uniform1f(P.u('time'), time); gl.uniform1f(P.u('freeze'), freeze);
    gl.uniform1f(P.u('floorY'), this.floorY); gl.uniform1fv(P.u('bend'), this.bend); gl.uniform1fv(P.u('hgt'), this.hgt);
    gl.bindVertexArray(this.kelpVao);
    const a = far ? 0 : this.kelpFar, b = far ? this.kelpFar : this.kelpCount;
    if (b > a) gl.drawElements(gl.TRIANGLES, b - a, gl.UNSIGNED_SHORT, a * 2);
  }

  sprite(tex, cx, cy, w, h, rot = 0, o = {}) {
    const gl = this.gl, P = this.progs.sprite;
    gl.useProgram(P.p);
    gl.uniform2f(P.u('res'), this.W, this.H); gl.uniform2f(P.u('center'), cx, cy); gl.uniform2f(P.u('size'), w, h);
    gl.uniform1f(P.u('rot'), rot); gl.uniform1f(P.u('alpha'), o.alpha ?? 1); gl.uniform1f(P.u('glint'), o.glint ?? -1);
    gl.uniform1f(P.u('mono'), o.mono ? 1 : 0); gl.uniform4fv(P.u('wl'), o.wl4 ?? [0, 0, 1, 0]); gl.uniform2f(P.u('inner'), o.iw ?? w, o.ih ?? h);
    this.bindTex(P, 'tex', 0, tex);
    gl.bindVertexArray(this.quadVao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** a batch of procedural shapes: rows of [x, y, w, h, rot, r, g, b, a, p0, p1, p2, p3] */
  shapes(mode, rows) {
    if (!rows.length) return;
    const gl = this.gl, P = this.progs.shape, d = this.shapeData;
    const n = Math.min(rows.length, 2048);
    for (let i = 0; i < n; i++) d.set(rows[i], i * SHAPE_STRIDE);
    gl.useProgram(P.p);
    gl.uniform2f(P.u('res'), this.W, this.H); gl.uniform1i(P.u('mode'), mode);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.shapeBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, n * SHAPE_STRIDE);
    gl.bindVertexArray(this.shapeVao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
  }

  lines(segs, col) {
    if (!segs.length) return;
    const gl = this.gl, P = this.progs.line;
    const data = new Float32Array(segs.slice(0, 8192));
    gl.useProgram(P.p); gl.uniform2f(P.u('res'), this.W, this.H); gl.uniform4fv(P.u('col'), col);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.lineBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    gl.bindVertexArray(this.lineVao); gl.drawArrays(gl.LINES, 0, data.length / 2);
  }

  // ------------------------------------------------------------- water surface

  water() {
    const gl = this.gl, fl = this.fluid, n = fl.count;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fl.pos, 0, n * 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.velBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fl.vel, 0, n * 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.foamBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fl.foam, 0, n);
    // splat every particle as a soft kernel, additively
    const texel = this.W / this.fw, R = 13 / texel;
    const K = ((Math.PI * R * R) / 3) * ((texel * texel) / fl.area);
    let P = this.progs.splat;
    this.into(this.splat); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(P.p); gl.uniform2f(P.u('res'), this.W, this.H); gl.uniform1f(P.u('psize'), R * 2); gl.uniform1f(P.u('norm'), 0.5 / K);
    gl.bindVertexArray(this.splatVao); gl.drawArrays(gl.POINTS, 0, n);
    gl.disable(gl.BLEND);
    // a 1-4-6-4-1 blur on both axes
    P = this.progs.blur; gl.useProgram(P.p); gl.bindVertexArray(this.fullVao);
    this.into(this.tmp); this.bindTex(P, 'src', 0, this.splat.t); gl.uniform2f(P.u('dir'), 2 / this.fw, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.into(this.splat); this.bindTex(P, 'src', 0, this.tmp.t); gl.uniform2f(P.u('dir'), 0, 2 / this.fh); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // a second, wider round: the iso-surface of the density becomes a smooth, liquid skin
    this.into(this.tmp); this.bindTex(P, 'src', 0, this.splat.t); gl.uniform2f(P.u('dir'), 3 / this.fw, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.into(this.splat); this.bindTex(P, 'src', 0, this.tmp.t); gl.uniform2f(P.u('dir'), 0, 3 / this.fh); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // blend with the last frame
    const last = this.hist[this.cur]; this.cur ^= 1; const now = this.hist[this.cur];
    P = this.progs.resolve; gl.useProgram(P.p);
    this.into(now); this.bindTex(P, 'now', 0, this.splat.t); this.bindTex(P, 'last', 1, last.t); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // how deep each point lies inside its column of water: nine doubling passes
    let a = 0;
    this.into(this.runs[0]); P = this.progs.run0; gl.useProgram(P.p); this.bindTex(P, 'src', 0, now.t); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (this.hdr) {
      P = this.progs.runk; gl.useProgram(P.p);
      for (let k = 0; k < 9; k++) {
        const off = 1 << k;
        this.into(this.runs[a ^ 1]); this.bindTex(P, 'src', 0, this.runs[a].t);
        gl.uniform1i(P.u('off'), off); gl.uniform1f(P.u('hk'), off / 512); gl.drawArrays(gl.TRIANGLES, 0, 3);
        a ^= 1;
      }
    }
    this.runTex = this.runs[a].t;
    return now;
  }

  // ------------------------------------------------------------- the frame

  frame(o) {
    const gl = this.gl, { W, H } = this;
    const dens = this.water();
    // the scene behind and inside the water
    this.into(this.scene); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.sprite(o.back, W / 2, H / 2, W, H);
    this.drawKelp(true, o.time, o.freeze);
    this.shapes(0, o.shadows);
    this.sprite(o.crab.tex, o.crab.x, o.crab.y, o.crab.w, o.crab.h);
    this.shapes(2, o.fishFar);
    for (const b of o.bodies) {
      this.sprite(b.side, b.cx, b.cy, b.w, b.h, b.rot);
      this.sprite(b.face, b.fx, b.cy, b.w, b.h, b.rot, { glint: b.glint, iw: b.iw, ih: b.ih });
    }
    this.shapes(2, o.fishNear);
    this.drawKelp(false, o.time, o.freeze);
    this.shapes(1, o.bubbles);
    this.shapes(3, o.drops);
    this.lines(o.cracks, [0.84, 0.88, 0.9, 0.85]);
    // what floats, as a mask
    this.into(this.mask); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const b of o.bodies) this.sprite(b.face, b.mx, b.my, b.w, b.h, b.rot, { mono: true, wl4: b.wl4 });
    gl.disable(gl.BLEND);
    // the column surface, 256 numbers
    const fl = this.fluid;
    if (!this.lv) this.lv = new Float32Array(N).fill(NaN);
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * W, bl = fl.blocked[Math.min(fl.nx - 1, Math.floor(x / fl.h))] ? o.lineAt(x) : null, raw = bl ?? fl.levelAt(x);
      // under a piece the simulated level jumps about; its own waterline is steady
      this.lv[i] = isNaN(this.lv[i]) ? raw : this.lv[i] + (raw - this.lv[i]) * (bl == null ? 0.3 : 0.12);
      const v = Math.round((this.lv[i] + 512) * 32);
      this.row[i * 4] = v >> 8; this.row[i * 4 + 1] = v & 255; this.row[i * 4 + 2] = 0; this.row[i * 4 + 3] = 255;
    }
    gl.bindTexture(gl.TEXTURE_2D, this.surf);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.row);
    // compose
    const P = this.progs.compose;
    this.into(null); gl.useProgram(P.p); gl.bindVertexArray(this.fullVao);
    this.bindTex(P, 'scene', 0, this.scene.t); this.bindTex(P, 'mask', 1, this.mask.t);
    this.bindTex(P, 'surf', 2, this.surf); this.bindTex(P, 'fluid', 3, dens.t); this.bindTex(P, 'run', 4, this.runTex);
    gl.uniform2f(P.u('res'), W, H); gl.uniform2f(P.u('ftex'), this.fw, this.fh);
    gl.uniform1f(P.u('time'), o.time); gl.uniform1f(P.u('freeze'), o.freeze); gl.uniform1f(P.u('flash'), o.flash);
    gl.uniform3f(P.u('lightPos'), o.lx, o.ly, 0); gl.uniform3fv(P.u('lightCol'), o.col);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // spray over the top
    const S = this.progs.spray;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(S.p); gl.uniform2f(S.u('res'), W, H); this.bindTex(S, 'dens', 0, dens.t);
    gl.bindVertexArray(this.sprayVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, fl.count);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(null);
  }
}

// ---- the winter snow: flakes are pure functions of time, so the CPU sends one number a frame
const SNOW_V = `#version 300 es
layout(location=0) in vec4 f;       // x0, y0, radius, phase
uniform float t, k; uniform vec2 res; out float a;
float h(float n){ return fract(sin(n*91.345)*47453.5453); }
void main(){
  float speed = 18. + f.z*26., y = f.y + speed*t, cyc = floor(y/950.);
  float x0 = cyc < 1. ? f.x : h(f.x + cyc*7.13 + f.w)*res.x;
  float yy = y - cyc*950. - 5.;
  float x = x0 + 16.*(cos(f.w) - cos(t + f.w));
  gl_Position = vec4(x/res.x*2.-1., 1.-yy/res.y*2., 0., 1.);
  gl_PointSize = f.z*2. + 2.; a = k*.85;
}`;
const SNOW_F = `#version 300 es
precision highp float; in float a; out vec4 o;
void main(){ float d = length(gl_PointCoord*2.-1.); float c = a*clamp((1.-d)*3.5, 0., 1.); o = vec4(vec3(.961,.98,1.)*c, c); }`;

export class Snow {
  constructor(canvas, n, rnd) {
    const gl = (this.gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true }));
    this.W = canvas.width; this.H = canvas.height; this.n = n;
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = (this.p = gl.createProgram());
    gl.attachShader(p, mk(gl.VERTEX_SHADER, SNOW_V)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, SNOW_F)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const d = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) d.set([rnd(0, this.W), rnd(0, this.H + 4), rnd(0.6, 3.4), rnd(0, 6)], i * 4);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    this.u = { t: gl.getUniformLocation(p, 't'), k: gl.getUniformLocation(p, 'k'), res: gl.getUniformLocation(p, 'res') };
  }
  draw(time, k) {
    const gl = this.gl;
    gl.viewport(0, 0, this.W, this.H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (k <= 0) return;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.p); gl.bindVertexArray(this.vao);
    gl.uniform1f(this.u.t, time); gl.uniform1f(this.u.k, k); gl.uniform2f(this.u.res, this.W, this.H);
    gl.drawArrays(gl.POINTS, 0, this.n);
  }
}
