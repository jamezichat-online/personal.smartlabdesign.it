import {buildScene} from './scene.mjs?v=gpu-1';
import {rome} from './rome.mjs?v=rome-2';
import {target} from './map.mjs?v=assago-ortho-1';
import {ledTiles} from './stage-rome.mjs?v=seat-depth-1';

const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// Preserve concave sector outlines when turning 3D faces into triangles.
export function triangles(p){
 if(p.length===3)return [0,1,2];
 let n=[0,0,0];
 for(let i=0;i<p.length;i++){
  const c=cross(p[i],p[(i+1)%p.length]);for(let k=0;k<3;k++)n[k]+=c[k];
 }
 const ax=n.map(Math.abs), drop=ax.indexOf(Math.max(...ax)),q=p.map(v=>v.filter((_,k)=>k!==drop));
 const area=(a,b,c)=>(q[b][0]-q[a][0])*(q[c][1]-q[a][1])-(q[b][1]-q[a][1])*(q[c][0]-q[a][0]);
 const direction=Math.sign(n[drop])*(drop===1?-1:1), ids=p.map((_,i)=>i), out=[];
 if(!direction)return out;
 while(ids.length>3){
  let found=false;
  for(let i=0;i<ids.length;i++){
   const a=ids[(i+ids.length-1)%ids.length],b=ids[i],c=ids[(i+1)%ids.length],d=area(a,b,c)*direction;
   if(d< -1e-8)continue;
   if(d<=1e-8){ids.splice(i,1);found=true;break;}
   if(ids.some(j=>j!==a&&j!==b&&j!==c&&Math.min(area(a,b,j)*direction,area(b,c,j)*direction,area(c,a,j)*direction)>=-1e-8))continue;
   out.push(a,b,c);ids.splice(i,1);found=true;break;
  }
  if(!found)return out;
 }
 if(ids.length===3&&Math.abs(area(...ids))>1e-8)out.push(...ids);
 return out;
}
export function geometry(city){
 const scene=buildScene(city==='roma'?rome:null),opaque=[],audience=[],spots=[],screen=[];
 const push=(list,face,origin=[0,0])=>{
  const col=rgb(face.c);
  for(const i of triangles(face.p))list.push(...face.p[i],...col,...origin);
 };
 for(const face of [...scene.room,...scene.base,...scene.roofRig,...scene.faces])push(opaque,face);
 for(const part of scene.crowd){
  if(part.kind!=='head'){push(audience,part,part.origin);continue;}
  // Small low-poly sphere with smooth colour gradient shared by both venues.
  const [x,y,z]=part.center, c=rgb(part.c);
  const vertex=(lat,lon)=>{
   const a=lat/6*Math.PI,b=lon/10*Math.PI*2;
   const n=[Math.cos(b)*Math.sin(a),Math.cos(a),Math.sin(b)*Math.sin(a)];
   const light=.59+.41*Math.max(0, .35*n[0]+.87*n[1]-.34*n[2]);
   return [x+n[0]*part.radius,y+n[1]*part.radius,z+n[2]*part.radius,...c.map(v=>v*light),...part.origin];
  };
  for(let i=0;i<6;i++)for(let j=0;j<10;j++){
   const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1);
   if(i<5)audience.push(...a,...b,...c);if(i>0)audience.push(...a,...c,...d);
  }
 }
 for(const [p,c,size] of scene.points)spots.push(...p,...rgb(c),size);
 const led=ledTiles(1)[0];
 for(const i of [0,1,2,0,2,3])screen.push(...led.p[i],...led.uv[i]);
 return [opaque,audience,spots,screen].map(v=>new Float32Array(v));
}

const header='#version 300 es\nprecision highp float;\n';
const camera=`uniform vec3 eye,right,up,forward;
uniform vec2 viewport;
uniform float lens;
vec3 camera(vec3 p){
 vec3 d=p-eye;
 return vec3(dot(d,right),dot(d,up),dot(d,forward));
}
vec4 project(vec3 p){
 float z=p.z;
 return vec4(p.xy * vec2(lens,lens*viewport.x/viewport.y),
   z*(180.15/179.85)-(54.0/179.85), z);
}`;
const vertexMesh=`${camera}
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
layout(location=2) in vec2 origin;
uniform bool crowd;
out vec3 tint;
void main(){
 tint=color;
 gl_Position=project(camera(position));
 if(crowd&&all(lessThan(abs(eye.xz-origin),vec2(.52))))gl_Position=vec4(0.,0.,-2.,1.);
}`;
const vertexSeats=`${camera}
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
layout(location=2) in float size;
out vec3 tint;
const vec2 corners[6]=vec2[](vec2(-.5,-.15),vec2(.5,-.15),vec2(.5,.65),vec2(-.5,-.15),vec2(.5,.65),vec2(-.5,.65));
void main(){
 tint=color;
 vec3 p=camera(position);
 gl_Position=project(p);
 if(p.z<.15){gl_Position=vec4(0.,0.,-2.,1.);return;}
 float pixels=min(viewport.x*.017,size*(viewport.x*lens*.5)*.13/p.z);
 gl_Position.xy+=corners[gl_VertexID]*pixels*2./viewport*p.z;
}`;
const fragColor='in vec3 tint;out vec4 col;void main(){col=vec4(tint,1.);}';
const vertexLed=`${camera}
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
out vec2 texcoord;
void main(){texcoord=uv;gl_Position=project(camera(position));}`;
const fragLed='in vec2 texcoord;uniform sampler2D poster;out vec4 col;void main(){col=texture(poster,texcoord);}';
const vertexOverlay=`const vec2 points[3]=vec2[](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));
void main(){gl_Position=vec4(points[gl_VertexID],0.,1.);}`;
const fragOverlay=`uniform vec2 viewport;
uniform vec3 glow;
uniform bool overlay;
out vec4 col;
void main(){
 vec2 p=gl_FragCoord.xy, uv=p/viewport;
 if(!overlay){col=vec4(mix(vec3(.145,.169,.251),vec3(.047,.063,.141),uv.y),1.);return;}
 float vig=smoothstep(viewport.y*.24,max(viewport.x,viewport.y)*.61,length(p-viewport*vec2(.52,.5)))*.455;
 float shine=glow.z>0.? .17*max(0.,1.-length(p-glow.xy)/glow.z):0.;
 col=vec4(mix(vec3(.667,.553,.914),vec3(.012,.024,.071),vig/max(.0001,vig+shine)),vig+shine*(1.-vig));
}`;

export function gpuScene(canvas,repaint){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,failIfMajorPerformanceCaveat:true});
 if(!gl)return null;
 const compile=(kind,source)=>{
  const s=gl.createShader(kind);gl.shaderSource(s,header+source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  return s;
 };
 const program=(vertex,fragment)=>{
  const p=gl.createProgram(),v=compile(gl.VERTEX_SHADER,vertex),f=compile(gl.FRAGMENT_SHADER,fragment);
  gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  return Object.fromEntries([['p',p],...['eye','right','up','forward','viewport','lens','crowd','glow','overlay'].map(n=>[n,gl.getUniformLocation(p,n)])]);
 };
 const mesh=program(vertexMesh,fragColor),seats=program(vertexSeats,fragColor),led=program(vertexLed,fragLed),overlay=program(vertexOverlay,fragOverlay);
 const buffer=(data,sizes,instances=false)=>{
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  const stride=sizes.reduce((a,b)=>a+b,0);let offset=0;
  sizes.forEach((s,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,stride*4,offset*4);if(instances)gl.vertexAttribDivisor(i,1);offset+=s;});
  return {vao,count:data.length/stride};
 };
 const cache=new Map(),fullscreen=gl.createVertexArray(), texture=gl.createTexture(), screenFrame=gl.createTexture();
 let frameRevision=-1,frameWidth=0,frameHeight=0;
 const fillTexture=()=>{
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([23,40,68,255]));
 };
 fillTexture();
 const poster=new Image();poster.onload=()=>{
  if(gl.isContextLost())return;
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,poster);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);repaint();
 };
 poster.src=new URL('./dream-theater-led-3x1.webp',import.meta.url).href;
 const lens=1/Math.tan(33*Math.PI/180);
 let checked=false;
 return function drawGPU(cam,people,city,liveFrame){
  if(gl.isContextLost())return false;
  if(!cache.has(city)){
   const [opaque,audience,spots,screen]=geometry(city);
   cache.set(city,[buffer(opaque,[3,3,2]),buffer(audience,[3,3,2]),buffer(spots,[3,3,1],true),buffer(screen,[3,2])]);
  }
  const [opaque,audience,spots,screen]=cache.get(city),w=canvas.width,h=canvas.height;
  const [ca,sa,cp,sp]=[Math.cos(cam.yaw),Math.sin(cam.yaw),Math.cos(cam.pitch),Math.sin(cam.pitch)];
  const f=[ca*cp,sp,sa*cp],r=[-sa,0,ca],u=[-ca*sp,cp,-sa*sp];
  const uniforms=program=>{
   gl.useProgram(program.p);gl.uniform3fv(program.eye,cam.p);
   gl.uniform3fv(program.right,r);gl.uniform3fv(program.up,u);gl.uniform3fv(program.forward,f);
   gl.uniform2f(program.viewport,w,h);gl.uniform1f(program.lens,lens);
  };
  const backdrop=enabled=>{
   gl.useProgram(overlay.p);gl.uniform2f(overlay.viewport,w,h);gl.uniform1i(overlay.overlay,enabled?1:0);
   if(enabled){
    const d=sub(target,cam.p),dot=v=>v[0]*d[0]+v[1]*d[1]+v[2]*d[2],z=dot(f);
    const k=z>0? w*.5*lens/z:0;
    gl.uniform3f(overlay.glow,w*.5+dot(r)*k,h*.5+dot(u)*k,z>0?Math.min(w*.32,k*9):0);
   }
   gl.bindVertexArray(fullscreen);gl.drawArrays(gl.TRIANGLES,0,3);
  };
  const batch=b=>{gl.bindVertexArray(b.vao);gl.drawArrays(gl.TRIANGLES,0,b.count);};
  gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);backdrop(false);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);uniforms(mesh);gl.uniform1i(mesh.crowd,0);batch(opaque);
  if(people){gl.uniform1i(mesh.crowd,1);batch(audience);}
  uniforms(led);
  if(liveFrame){
   gl.bindTexture(gl.TEXTURE_2D,screenFrame);
   if(liveFrame.revision!==frameRevision){
    const c=liveFrame.canvas;
    if(c.width!==frameWidth||c.height!==frameHeight){
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);frameWidth=c.width;frameHeight=c.height;
    }else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);
    frameRevision=liveFrame.revision;
   }
  }else gl.bindTexture(gl.TEXTURE_2D,texture);
  batch(screen);
  uniforms(seats);gl.bindVertexArray(spots.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,6,spots.count);
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);backdrop(true);gl.disable(gl.BLEND);
  if(!checked){checked=true;if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL scene failed its first frame');}
  return true;
 };
}
