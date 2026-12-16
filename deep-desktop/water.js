// Deep Desktop · SmartLabDesign. Water surface (1D wave equation) and WebGL2 compositor.

export const N = 256;

export class Surface {
  constructor(w) {
    this.w = w;
    this.h = new Float32Array(N);
    this.v = new Float32Array(N);
    this.base = 300;
    this.tilt = 0;
    this.time = 0;
    this.calm = 0; // 1 = frozen solid
  }

  step(dt) {
    const { h, v } = this;
    const c2 = (340 / (this.w / N)) ** 2;
    this.time += dt * (1 - this.calm);
    for (let i = 0; i < N; i++) {
      const l = h[i ? i - 1 : 0];
      const r = h[i < N - 1 ? i + 1 : N - 1];
      v[i] += (c2 * (l + r - 2 * h[i]) - 3 * h[i]) * dt;
      v[i] *= Math.exp(-dt * (1.2 + this.calm * 30));
    }
    for (let i = 0; i < N; i++) h[i] = Math.max(-70, Math.min(80, (h[i] + v[i] * dt) * (1 - this.calm * dt * 3)));
  }

  disturb(x, speed, radius = 40) {
    const c = (x / this.w) * (N - 1);
    const r = (radius / this.w) * N;
    for (let i = Math.max(0, Math.floor(c - r)); i <= Math.min(N - 1, Math.ceil(c + r)); i++) {
      const k = 0.5 + 0.5 * Math.cos(Math.min(1, Math.abs(i - c) / r) * Math.PI);
      this.v[i] += speed * k * (1 - this.calm);
    }
  }

  /** height of the water at x, px from the bottom */
  levelAt(x) {
    const f = Math.min(N - 1.001, Math.max(0, (x / this.w) * (N - 1)));
    const i = f | 0;
    const h = this.h[i] + (this.h[i + 1] - this.h[i]) * (f - i);
    const t = this.time;
    const swell = 3.2 * Math.sin(x * 0.014 + t * 1.5) + 1.8 * Math.sin(x * 0.037 - t * 2.3) + 0.8 * Math.sin(x * 0.091 + t * 3.7);
    return this.base + h + swell - (x - this.w / 2) * this.tilt;
  }
}

const VERT = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D scene, mask, surf;
uniform vec2 res;
uniform float time, freeze, flash;
uniform vec3 lightPos, lightCol;

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y); }
float texel(int i){ vec2 t = texelFetch(surf, ivec2(clamp(i,0,255),0), 0).rg; return (t.r*65280.+t.g*255.)/32. - 512.; }
float level(float x){ float f = clamp(x/res.x,0.,1.)*255.; int i = int(f); return mix(texel(i), texel(i+1), fract(f)); }
float solid(vec2 p){ return texture(mask, p/res).a; }
vec3 img(vec2 p){ return texture(scene, clamp(p/res, .001, .999)).rgb; }
float caustic(vec2 p){
  vec2 q = p*.022; float t = time*.55;
  for(int i=0;i<3;i++){ q += vec2(sin(q.y*1.3+t), cos(q.x*1.1-t*1.2))*.75; }
  float v = abs(sin(q.x)+sin(q.y));
  return pow(max(0., 1.-v*.85), 4.);
}

void main(){
  vec2 p = uv*res;               // px, y up
  float s = level(p.x);
  float slope = (level(p.x+5.)-level(p.x-5.))/10.;
  float d = s - p.y;             // depth
  float band = 30.;
  vec3 col;
  if(d < -band){
    col = img(p);
  } else if(d < 0.){
    // the top face of the water, seen at a grazing angle
    float t = -d/band;
    vec2 rip = vec2(noise(vec2(p.x*.03+time*.7, t*7.-time))-.5, noise(vec2(p.x*.05-time, t*9.))-.5);
    vec3 refl = img(vec2(p.x+rip.x*30., s+band+(1.-t)*70.+rip.y*20.));
    vec3 top = mix(vec3(.04,.24,.27), vec3(.16,.42,.44), t) + refl*.55;
    float spark = pow(noise(vec2(p.x*.11+time*1.9, t*22.+time*.6)), 14.)*3.;
    top += spark*vec3(.8,1.,1.) + abs(slope)*vec3(.25,.5,.5);
    float obj = solid(p);
    col = mix(mix(img(p), top, .72), img(p), obj);
    col += vec3(.75,.95,.95)*exp(-abs(d+band)/1.3)*.38*(1.-obj);
  } else {
    vec2 off = vec2(sin(p.y*.045+time*2.1)+sin(p.x*.021-time*1.3), cos(p.x*.038+time*1.7))*(1.6+2.6*exp(-d/90.));
    off.x += slope*26.*exp(-d/120.);
    off *= 1.-freeze;
    vec2 q = p + off;
    float obj = solid(q);
    // chromatic dispersion grows near the surface
    float ca = 2.2*exp(-d/140.);
    col = vec3(img(q+vec2(ca,0)).r, img(q).g, img(q-vec2(ca,0)).b);
    // Beer-Lambert: red dies first
    col *= exp(-vec3(.0021,.0006,.00048)*d);
    col += vec3(.004,.085,.095)*(1.-exp(-d*.0045));
    // shadow of whatever floats above, toward the key light
    float sh = 0.;
    for(int i=1;i<=7;i++){ float k=float(i); sh += solid(q+vec2(.28,1.)*k*17.)/k; }
    sh = clamp(sh*.7,0.,1.);
    float c = caustic(q + vec2(0., d*.2));
    float floorK = smoothstep(130.,20.,p.y);
    col += c*vec3(.45,.95,.85)*(.09 + .36*floorK + .16*obj)*exp(-d/420.)*(1.-sh*.85)*(1.-freeze);
    col *= 1. - sh*.3*(1.-obj);
    // god rays, stopped by solids
    float ax = p.x - p.y*.32;
    float ray = pow(noise(vec2(ax*.017+time*.11, 1.)), 3.)*.7 + pow(noise(vec2(ax*.049-time*.17, 4.)), 5.)*.5;
    col += ray*vec3(.20,.55,.55)*exp(-d/300.)*(1.-sh)*(1.-obj*.7)*(1.-freeze)*.55;
    // suspended particles
    vec2 g = (p + vec2(time*7., time*3.))/23.;
    vec2 cell = floor(g);
    float mote = step(.93, hash(cell)) * smoothstep(.09,.0, length(fract(g)-vec2(hash(cell+3.),hash(cell+7.))));
    col += mote*.28*vec3(.7,.9,.9);
    // waterline and meniscus, foam where it meets a solid
    float line = exp(-d/2.1);
    col += line*vec3(.8,1.,1.)*.75;
    col += exp(-d/14.)*vec3(.05,.2,.22);
    float foam = smoothstep(.35,.9,noise(vec2(p.x*.23+time*1.5, d*.4-time*2.)))*exp(-d/7.)*solid(vec2(p.x, s));
    col = mix(col, vec3(.9,.98,1.), foam*.85);
  }

  if(freeze > 0. && d > -band){
    float n = noise(p*.018)*.6 + noise(p*.075)*.3 + noise(p*.3)*.1;
    float reach = freeze*900. - n*260.;
    float ice = smoothstep(0., 40., reach - max(d,0.))*smoothstep(0.,.08,freeze);
    float vein = pow(1.-abs(noise(p*.045+noise(p*.02)*3.)-.5)*2., 14.);
    vec3 icy = mix(col, vec3(.62,.79,.88), .36 + .3*n + .2*exp(-max(d,0.)/60.)) + vein*.11 + pow(noise(p*.5),14.)*.6;
    col = mix(col, icy, ice);
  }

  // light thrown by a discharge
  if(flash > 0.){
    float r = distance(p, lightPos.xy);
    float wet = d > -band ? 1. : .35;
    float line = exp(-abs(d)/9.);
    col += lightCol*flash*wet*(exp(-r/240.)*.42 + line*exp(-abs(p.x-lightPos.x)/380.)*.55 + caustic(p*1.6)*exp(-r/380.)*.45);
  }
  float vig = smoothstep(1.15,.35, length((uv-.5)*vec2(1.15,1.)));
  col *= mix(.82,1.,vig);
  col += (hash(p+fract(time))-.5)/255.;
  o = vec4(col,1.);
}`;

export class Compositor {
  constructor(canvas) {
    const gl = (this.gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true }));
    if (!gl) throw new Error('WebGL2 non disponibile');
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = (this.p = gl.createProgram());
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.tex = ['scene', 'mask', 'surf'].map((name, i) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, i === 2 ? gl.NEAREST : gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(p, name), i);
      return t;
    });
    this.u = {};
    for (const n of ['res', 'time', 'freeze', 'flash', 'lightPos', 'lightCol']) this.u[n] = gl.getUniformLocation(p, n);
    this.row = new Uint8Array(N * 4);
  }

  render(scene, mask, surface, W, H, o) {
    const gl = this.gl;
    for (let i = 0; i < N; i++) {
      const v = Math.round((surface.levelAt((i / (N - 1)) * W) + 512) * 32);
      this.row[i * 4] = v >> 8;
      this.row[i * 4 + 1] = v & 255;
      this.row[i * 4 + 3] = 255;
    }
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    [scene, mask].forEach((c, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    });
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.activeTexture(gl.TEXTURE2);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, this.row);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.uniform2f(this.u.res, W, H);
    gl.uniform1f(this.u.time, o.time);
    gl.uniform1f(this.u.freeze, o.freeze);
    gl.uniform1f(this.u.flash, o.flash);
    gl.uniform3f(this.u.lightPos, o.lx, o.ly, 0);
    gl.uniform3fv(this.u.lightCol, o.col);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
