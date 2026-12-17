// Deep Desktop · SmartLabDesign. WebGL2 compositor: light, depth and foam over the FLIP water.

export const N = 256;

const VERT = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D scene, mask, surf, fluid;
uniform vec2 res, fres, ftex;
uniform float time, freeze, flash;
uniform vec3 lightPos, lightCol;

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y); }
float texel(int i){ vec2 t = texelFetch(surf, ivec2(clamp(i,0,255),0), 0).rg; return (t.r*65280.+t.g*255.)/32. - 512.; }
float level(float x){ float f = clamp(x/res.x,0.,1.)*255.; int i = int(f); return mix(texel(i), texel(i+1), fract(f)); }
float covered(float x){ float f = clamp(x/res.x,0.,1.)*255.; int i = int(f); return mix(texelFetch(surf, ivec2(i,0), 0).b, texelFetch(surf, ivec2(min(i+1,255),0), 0).b, fract(f)); }
float solid(vec2 p){ return texture(mask, p/res).a; }
vec3 img(vec2 p){ return texture(scene, clamp(p/res, .001, .999)).rgb; }
// cubic B-spline sampling in four bilinear taps: the density field reads as a smooth
// surface instead of the faceted contour plain bilinear filtering gives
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
vec4 F(vec2 p){ return bicubic(fluid, clamp(p, vec2(13.), res-vec2(13.))/fres, ftex); }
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
  float obj = solid(p);
  float below = step(p.y, s);
  // water is where the particles are, plus the inside of whatever floats below the line
  float wet = max(smoothstep(.44,.56,dens), smoothstep(.12,.42,obj)*below);
  // a hole well below the surface is trapped air: it stays water, with a bright skin
  float cavity = smoothstep(18.,40., s - p.y)*(1.-smoothstep(.40,.60,dens));
  wet = max(wet, cavity*.92);
  vec2 g = vec2(D(p+vec2(4,0))-D(p-vec2(4,0)), D(p+vec2(0,4))-D(p-vec2(0,4)))*.75;
  vec2 n = -g/(length(g)+1e-4);            // outward normal of the liquid
  float edge = clamp(length(g)*2.2, 0., 1.);
  float depth = max(s - p.y, f.b*765.);
  float slope = clamp((level(p.x+6.)-level(p.x-6.))/12., -.6, .6);

  // ---- air: the scene, and the top face of the water seen at a grazing angle
  vec3 air = img(p);
  float band = 30., d = s - p.y;
  // the receding top face only where the surface is calm enough to have one
  float calm = smoothstep(.55,.2,abs(slope))*smoothstep(.25,.6, D(vec2(p.x, s-6.)))*(1.-smoothstep(.05,.3,covered(p.x)));
  float avg = (level(p.x-90.)+level(p.x-45.)+level(p.x+45.)+level(p.x+90.))*.25;
  calm *= smoothstep(16.,6.,abs(s-avg));
  if(false){
    float t = -d/band;
    vec2 rip = vec2(noise(vec2(p.x*.03+time*.7, t*7.-time))-.5, noise(vec2(p.x*.05-time, t*9.))-.5);
    vec3 refl = img(vec2(p.x+rip.x*30., s+band+(1.-t)*70.+rip.y*20.));
    vec3 top = mix(vec3(.04,.24,.27), vec3(.16,.42,.44), t) + refl*.55;
    top += pow(noise(vec2(p.x*.11+time*1.9, t*22.+time*.6)), 14.)*3.*vec3(.8,1.,1.) + abs(slope)*vec3(.3,.6,.6);
    air = mix(air, mix(mix(air, top, .72), air, smoothstep(.1,.5,obj)), calm);
    air += vec3(.75,.95,.95)*exp(-abs(d+band)/1.3)*.38*(1.-obj)*calm;
  }

  // ---- water
  float near = exp(-max(depth,0.)/22.);
  vec2 off = vec2(sin(p.y*.045+time*2.1)+sin(p.x*.021-time*1.3), cos(p.x*.038+time*1.7))*(1.4+2.4*near);
  off += -n*edge*10.*near + vec2(slope*24.*exp(-max(depth,0.)/120.), 0.);
  off *= (1.-freeze)*mix(1., .2, smoothstep(.1,.5,obj));
  vec2 q = p + off;
  float oq = solid(q);
  float ca = 2.4*near + .8;
  vec3 col = vec3(img(q+vec2(ca,0)).r, img(q).g, img(q-vec2(ca,0)).b);
  float dd = max(depth, 4.);
  col *= exp(-vec3(.0021,.0006,.00048)*dd);
  col += vec3(.004,.085,.095)*(1.-exp(-dd*.0045));
  float sh = 0.;
  for(int i=1;i<=7;i++){ float k=float(i); sh += solid(q+vec2(.28,1.)*k*17.)/k; }
  sh = clamp(sh*.7,0.,1.);
  float c = caustic(q + vec2(0., dd*.2));
  float floorK = smoothstep(130.,20.,p.y);
  col += c*vec3(.45,.95,.85)*(.09 + .36*floorK + .16*oq)*exp(-dd/420.)*(1.-sh*.85)*(1.-freeze);
  col *= 1. - sh*.3*(1.-oq);
  float ax = p.x - p.y*.32;
  float ray = pow(noise(vec2(ax*.017+time*.11, 1.)), 3.)*.7 + pow(noise(vec2(ax*.049-time*.17, 4.)), 5.)*.5;
  col += ray*vec3(.20,.55,.55)*exp(-dd/300.)*(1.-sh)*(1.-oq*.7)*(1.-freeze)*.55;
  vec2 gg = (p + vec2(time*7., time*3.))/23.;
  vec2 cell = floor(gg);
  col += step(.93, hash(cell))*smoothstep(.09,.0, length(fract(gg)-vec2(hash(cell+3.),hash(cell+7.))))*.28*vec3(.7,.9,.9);
  // light caught by the skin of the water: a thin meniscus, brighter where it faces the sky
  float skin = edge*(1.-smoothstep(.08,.35,obj*below));
  float up = clamp(n.y*.8+.35, 0., 1.);
  col += vec3(.78,.97,1.)*skin*(.18 + .55*up)*near;
  col += vec3(.05,.2,.22)*near*.8;
  // whitewater
  float fo = clamp(f.g*1.3,0.,1.); fo *= .5 + .5*noise(p*.045+vec2(time*.3,-time*.6))*noise(p*.13-vec2(time*.5,0.))*2.;
  col = mix(col, vec3(.88,.96,1.), clamp(fo,0.,1.)*.7*smoothstep(.3,.9,wet));

  col = mix(air, col, wet);
  // the rim where water meets air, on both sides of it
  float rim = smoothstep(.30,.48,dens)*(1.-smoothstep(.48,.66,dens))*(1.-smoothstep(.03,.25,obj));
  col += vec3(.82,.98,1.)*rim*.5;
  col += vec3(.7,.95,1.)*cavity*edge*.5;

  if(freeze > 0. && (wet > .01 || d > -band)){
    float nn = noise(p*.018)*.6 + noise(p*.075)*.3 + noise(p*.3)*.1;
    float reach = freeze*900. - nn*260.;
    float ice = smoothstep(0., 40., reach - max(depth,0.))*smoothstep(0.,.08,freeze)*max(wet, step(-band,d)*step(d,0.));
    float vein = pow(1.-abs(noise(p*.045+noise(p*.02)*3.)-.5)*2., 14.);
    vec3 icy = mix(col, vec3(.62,.79,.88), .36 + .3*nn + .2*exp(-max(depth,0.)/60.)) + vein*.11 + pow(noise(p*.5),14.)*.6;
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
    this.tex = ['scene', 'mask', 'surf', 'fluid'].map((name, i) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, i === 2 ? gl.NEAREST : gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(p, name), i);
      return t;
    });
    this.u = {};
    for (const n of ['res', 'fres', 'ftex', 'time', 'freeze', 'flash', 'lightPos', 'lightCol']) this.u[n] = gl.getUniformLocation(p, n);
    this.row = new Uint8Array(N * 4);
  }

  render(scene, mask, fl, W, H, o) {
    const gl = this.gl;
    for (let i = 0; i < N; i++) {
      const v = Math.round((fl.levelAt((i / (N - 1)) * W) + 512) * 32);
      this.row[i * 4] = v >> 8;
      this.row[i * 4 + 1] = v & 255;
      this.row[i * 4 + 2] = fl.blocked && fl.blocked[Math.min(fl.nx - 1, Math.floor(((i / (N - 1)) * W) / fl.h))] ? 255 : 0;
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
    gl.activeTexture(gl.TEXTURE3);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fl.tw, fl.th, 0, gl.RGBA, gl.UNSIGNED_BYTE, fl.bytes);
    gl.uniform2f(this.u.fres, fl.tw * 4, fl.th * 4);
    gl.uniform2f(this.u.ftex, fl.tw, fl.th);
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
