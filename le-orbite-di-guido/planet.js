(()=>{'use strict';
const canvas=document.getElementById('planet');
let gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'low-power'})}catch{}if(!gl)return;
const vertex='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fragment=[
'precision mediump float;',
'uniform vec2 uSize; uniform vec3 uBase,uHigh; uniform float uTime,uSeed,uZoom,uRing;',
'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4375.5);}',
'float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}',
'float fb(vec2 p){return noise(p)*.58+noise(p*2.08)*.27+noise(p*4.21)*.11+noise(p*9.13)*.04;}',
'void main(){',
'vec2 p=(gl_FragCoord.xy-uSize*.5)/min(uSize.x,uSize.y); p/=uZoom;',
'float r=.302, d=length(p); vec3 light=normalize(vec3(-.72,.59,.56));',
'float halo=.14*exp(-abs(d-r)*27.)*smoothstep(.75,-.18,p.x);',
'vec3 col=uHigh*.48; float alpha=halo;',
'float ca=.94,sa=.34; vec2 q=vec2(dot(p,vec2(ca,sa)),dot(p,vec2(-sa,ca)));',
'float rd=length(vec2(q.x,q.y/.30)); float ring=smoothstep(.355,.367,rd)*(1.-smoothstep(.446,.464,rd))*uRing;',
'ring*=.54+.34*sin(rd*950.)+.08*sin(rd*505.); ring*=.77+.22*noise(q*42.);',
'vec3 ringCol=mix(uBase,uHigh,.7)*(.82+.18*smoothstep(-.4,.4,-p.x));',
'if(ring>0.){col=ringCol;alpha=max(alpha,ring*.84);}',
'if(d<r+.002){',
'vec2 xy=p/r; vec3 n=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));',
'float a=atan(n.x,n.z)+uTime*.11; vec2 uv=vec2(a*.98,n.y);',
'vec2 t=uv*vec2(8.7,13.); t.x+=uSeed*2.16;',
'float vapor=fb(t*.48); float band=.5+.5*sin(n.y*29.+vapor*7.+uSeed*.7);',
'float cloud=fb(t*.7+vec2(uTime*.018,0.)); float grain=noise(t*17.+uSeed);',
'float m=clamp(band*.38+cloud*.67+(grain-.5)*.11,0.,1.);',
'vec3 base=mix(uBase*.68,uHigh,m); float lam=max(.0,dot(n,light));',
'float rim=pow(1.-clamp(n.z,0.,1.),2.9)*(.17+.5*lam);',
'vec3 planet=base*(.20+lam*.83)+uHigh*rim*.53+vec3(.02,.028,.052)*(1.-lam);',
'planet+=vec3(.45,.31,.17)*pow(max(0.,dot(n,normalize(vec3(-.40,.44,1.)))),15.)*.51;',
'bool front=q.y<0.; float rr=front?ring*.76:0.;',
'float body=1.-smoothstep(r-.002,r+.001,d); col=mix(col,mix(planet,ringCol,rr),body); alpha=max(alpha,body);',
'}',
'if(alpha<.005) discard; gl_FragColor=vec4(col,alpha); }'].join('\n').replace('smoothstep(.75,-.18,p.x)','(1.-smoothstep(-.18,.75,p.x))');
function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
let program;try{program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return}catch(e){console.warn('Planetario:',e.message);return}
gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const names=['uSize','uBase','uHigh','uTime','uSeed','uZoom','uRing'];const U=Object.fromEntries(names.map(x=>[x,gl.getUniformLocation(program,x)]));
const palette=[[[.52,.25,.23],[1.,.79,.60]],[[.30,.32,.61],[.80,.75,1.]],[[.16,.41,.42],[.67,.88,.79]],[[.56,.31,.26],[1.,.77,.49]],[[.37,.25,.55],[.93,.77,.94]],[[.52,.33,.23],[1.,.83,.56]],[[.23,.38,.56],[.73,.91,1.]]];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=window.orbitVisualIndex??0,previous=current,since=performance.now(),last=0;
function configure(){const b=canvas.getBoundingClientRect();const ratio=Math.min(1.45,devicePixelRatio||1,690/Math.max(1,b.width,b.height));const w=Math.max(2,Math.round(b.width*ratio)),h=Math.max(2,Math.round(b.height*ratio));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}}
const ring=i=>[1,3,5].includes(i)?1:0;const lerp=(a,b,t)=>a+(b-a)*t;
function draw(now){configure();const f=reduced.matches?1:Math.min(1,(now-since)/660),e=f*f*(3-2*f);const p=palette[previous],n=palette[current];
 gl.uniform2f(U.uSize,canvas.width,canvas.height);gl.uniform3fv(U.uBase,p[0].map((x,i)=>lerp(x,n[0][i],e)));gl.uniform3fv(U.uHigh,p[1].map((x,i)=>lerp(x,n[1][i],e)));
 gl.uniform1f(U.uTime,reduced.matches?0:now/1000);gl.uniform1f(U.uSeed,lerp(previous,current,e));gl.uniform1f(U.uZoom,reduced.matches?1:1-.10*(1-e));gl.uniform1f(U.uRing,lerp(ring(previous),ring(current),e));gl.drawArrays(gl.TRIANGLES,0,3);}
let raf=0;function loop(now){if(document.hidden||reduced.matches){raf=0;return}if(now-last>32){last=now;draw(now)}raf=requestAnimationFrame(loop)}
function resume(){if(!raf&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(loop)}
window.addEventListener('orbit:planet',e=>{if(e.detail!==current){previous=current;current=e.detail;since=performance.now()}draw(performance.now());resume()});
const resizing=new ResizeObserver(()=>draw(performance.now()));resizing.observe(canvas);
reduced.addEventListener('change',()=>{draw(performance.now());resume()});document.addEventListener('visibilitychange',resume);
canvas.addEventListener('webglcontextlost',()=>{document.documentElement.classList.remove('gpu');if(raf)cancelAnimationFrame(raf);raf=0});
draw(performance.now());document.documentElement.classList.add('gpu');resume();
})();
