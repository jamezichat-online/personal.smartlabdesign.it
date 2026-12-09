(()=>{
'use strict';
const grid=document.getElementById('days'),scene=document.getElementById('landGpu');
const dialog=document.getElementById('missionDay'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const surface=document.createElement('canvas');surface.className='orbit-gpu';surface.setAttribute('aria-hidden','true');
const gl=surface.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'low-power',depth:false,stencil:false});
if(!gl){grid.dataset.renderer='webp';return}
const vert='attribute vec2 pos;varying vec2 p;void main(){p=pos*.6;gl_Position=vec4(pos,0.,1.);}';
const frag=`
precision highp float;
uniform sampler2D maps;
uniform float planet, turn, radius;
uniform vec2 pixelStep;
varying vec2 p;
const float PI=3.1415926536;
void main(){
 float d=length(p);
 float edge=max(.004,.72*length(pixelStep*p/max(d,.0001)));
 float cover=1.-smoothstep(radius-edge,radius+edge,d);
 vec3 n=vec3(p/radius,sqrt(max(0.,1.-dot(p,p)/(radius*radius))));
 float u=fract((atan(n.x,n.z)+turn)/(2.*PI)+.5);
 float v=clamp(.5-asin(clamp(n.y,-1.,1.))/PI,.002,.998);
 vec3 color=texture2D(maps,vec2((planet+(u*510.+1.)/512.)/7.,v)).rgb;
 float l=.29+.75*max(0.,dot(n,vec3(-.54,.61,.62)));
 float a=cover;
 if(planet==6.){
  color*=.70+.36*n.z;
 }else color*=l;
 if(planet==5.){
  vec2 q=vec2(.932*p.x-.36*p.y,.36*p.x+.932*p.y);
  float ringd=length(vec2(q.x,q.y/.36));
  // Convert the ellipse gradient back into viewport axes before measuring its pixel footprint.
  vec2 slope=vec2(q.x,q.y/(.36*.36))/max(ringd,.0001);
  vec2 grad=vec2(.932*slope.x+.36*slope.y,-.36*slope.x+.932*slope.y);
  float aa=.72*length(pixelStep*grad);
  float inner=max(.007,aa),outer=max(.0095,aa);
  float ring=smoothstep(.379-inner,.379+inner,ringd)*(1.-smoothstep(.5645-outer,.5645+outer,ringd));
  ring*=(.70+.10*sin(ringd*232.))*(1.-.77*exp(-((ringd-.49)/.007)*((ringd-.49)/.007)));
  vec3 ice=vec3(.86,.74,.57)*(.80+.15*sin(ringd*125.));
  if(q.y<0.)color=mix(color,ice,ring);
  color=mix(ice,color,cover);
  a=max(a,ring);
 }
 if(a<.003)discard;
 gl_FragColor=vec4(color,a);
}`;
function shader(kind,source){
 const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
 return s;
}
let program;
try{
 program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<3584)throw Error('Atlas size not supported');
}catch{grid.dataset.renderer='webp';return}
gl.useProgram(program);
const pos=gl.getAttribLocation(program,'pos'),planet=gl.getUniformLocation(program,'planet'),turn=gl.getUniformLocation(program,'turn'),radius=gl.getUniformLocation(program,'radius'),pixelStep=gl.getUniformLocation(program,'pixelStep');
const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(pos);
const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.uniform1i(gl.getUniformLocation(program,'maps'),0);
let loaded=false,mode='',handle=0,last=-Infinity,layout=[],width=0,height=0,ratio=1;
const periods=[6.65,7.94,9.28,8.26,7.49,8.44,9.66],radii=[.42,.41,.38,.45,.44,.33,.41];
const atlas=new Image();
function measure(){
 if(!mode)return;
 const host=mode==='land'?scene:grid;
 const r=host.getBoundingClientRect();
 const pixelWidth=mode==='land'?scene.clientWidth:r.width,pixelHeight=mode==='land'?scene.clientHeight:r.height;
 if(!pixelWidth||!pixelHeight){layout=[];return}
 width=pixelWidth;height=pixelHeight;
 ratio=Math.min(devicePixelRatio||1,1.66,Math.sqrt(525000/(width*height)));
 const w=Math.round(width*ratio),h=Math.round(height*ratio);
 if(surface.width!==w)surface.width=w;if(surface.height!==h)surface.height=h;
 if(mode==='land'){layout=[{i:Number(dialog.dataset.worldIndex||0),x:0,y:0,w:width,h:height}];return}
 layout=[...grid.querySelectorAll('.tile-planet')].map((e,i)=>{
  const b=e.getBoundingClientRect();
  return {i,x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height};
 });
}
function frame(now){
 handle=0;if(!mode)return;
 if(now-last>13.5){
  last=now;gl.viewport(0,0,surface.width,surface.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  for(const {i,x,y,w,h} of layout){
   const t=now/1000;const offset=mode==='grid'?Math.sin(t*1.14+i*1.47)*3.2:0;
   const vw=Math.max(1,Math.round(w*ratio)),vh=Math.max(1,Math.round(h*ratio));
   gl.viewport(Math.round(x*ratio),Math.round((height-y-h-offset)*ratio),vw,vh);
   gl.uniform2f(pixelStep,1.2/vw,1.2/vh);
   gl.uniform1f(planet,i);gl.uniform1f(turn,(t%periods[i])*Math.PI*2/periods[i]+i*.39);gl.uniform1f(radius,radii[i]);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
 }
 handle=requestAnimationFrame(frame);
}
function refresh(){
 const desired=loaded&&!reduce.matches&&!document.hidden?(dialog.open?'land':document.querySelector('dialog[open]')?'':'grid'):'';
 if(mode!==desired){
  if(handle)cancelAnimationFrame(handle);handle=0;mode=desired;
  document.documentElement.classList.toggle('has-webgl-worlds',loaded&&!reduce.matches);
  grid.classList.toggle('gpu-world-grid',mode==='grid');dialog.classList.toggle('gpu-world-land',mode==='land');
  if(mode){(mode==='land'?scene:grid).append(surface);measure();last=-Infinity;handle=requestAnimationFrame(frame)}
  else surface.remove();
  window.dispatchEvent(new Event('orbit:graphics'));
 }else if(mode)measure();
 if(!loaded)grid.dataset.renderer='webp';
 else grid.dataset.renderer=reduce.matches?'still':'webgl';
}
atlas.onload=()=>{
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 if(gl.getError()!==gl.NO_ERROR){grid.dataset.renderer='webp';return}
 loaded=true;refresh();
};
atlas.src='globes.webp?v=8';
surface.addEventListener('webglcontextlost',e=>{e.preventDefault();loaded=false;refresh()});
new MutationObserver(refresh).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','data-world-index']});
if(window.ResizeObserver){const observer=new ResizeObserver(measure);observer.observe(grid);observer.observe(scene)}
window.addEventListener('resize',measure,{passive:true});
document.addEventListener('visibilitychange',refresh);
if(reduce.addEventListener)reduce.addEventListener('change',refresh);
})();
