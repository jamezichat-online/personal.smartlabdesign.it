import {unavailable,seatingRows} from './unavailable.mjs?v=seating-1';
import {buildRomeStage,ledTiles} from './stage-rome.mjs?v=stage-led-2';
import {sectors,position,world,deckHeight,color,mix,target} from './map.mjs?v=seating-1';
const V=(x,y,z)=>[x,y,z], sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), unit=a=>a.map(v=>v/Math.hypot(...a)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function buildScene(){
 const faces=[], crowd=[], points=[], base=[], room=[], roofRig=[];
 const poly=(p,c,layer=faces,stroke=null)=>layer.push({p,c,stroke});
 const shade=(c,k)=>'#'+c.slice(1).match(/.{2}/g).map(v=>Math.round(parseInt(v,16)*k).toString(16).padStart(2,'0')).join('');
 function prism(points,y,h,c,layer=faces) {
  const b=points.map(([x,z])=>V(x,y,z)),u=b.map(([x,y,z])=>V(x,y+h,z));
  poly(u,c,layer);
  for(let i=0;i<b.length;i++){const j=(i+1)%b.length;poly([b[i],b[j],u[j],u[i]],shade(c,[.58,.78,.67,.91][i%4]),layer);}
 }
 const box=(x,y,z,w,h,d,c,layer=faces)=>prism([[x,z],[x+w,z],[x+w,z+d],[x,z+d]],y,h,c,layer);
 const sphere=(x,y,z,r,c,layer=faces)=>{ const k=r*.74;poly([V(x-r,y,z),V(x,y-r,z),V(x+r,y,z),V(x,y+r,z)],c,layer);poly([V(x,y-r,z),V(x,y,z-k),V(x,y+r,z),V(x,y,z+k)],c,layer);};
 const tube=(x,y,z,r,h,c)=>prism(Array.from({length:10},(_,i)=>[x+r*Math.cos(i*.6283),z+r*Math.sin(i*.6283)]),y,h,c);
 // Inward room surfaces. These are the enclosure, never foreground occluders.
 const xl=-52,xr=52,zn=-38,zf=38,bottom=-.02,top=20.25;
 const wall=(a,b,c)=>poly([V(a[0],bottom,a[1]),V(b[0],bottom,b[1]),V(b[0],top,b[1]),V(a[0],top,a[1])],c,room);
 wall([xl,zn],[xl,zf],'#171e31');wall([xr,zn],[xr,zf],'#171e31');
 wall([xl,zn],[xr,zn],'#171f32');wall([xl,zf],[xr,zf],'#171f32');
 poly([V(xl,top,zn),V(xr,top,zn),V(xr,top,zf),V(xl,top,zf)],'#131a2d',room);
 poly([V(xl,bottom,zn),V(xr,bottom,zn),V(xr,bottom,zf),V(xl,bottom,zf)],'#25263b',base);
 // Raked tribunes, structural walls and aisles from a single plan.
 for(const s of sectors.filter(s=>s.group!=='P')){
  const n=s.group==='A'?5:10, k=s.group==='A'?9:12;
  for(let i=0;i<n;i++){
   const f=i/n,t=(i+1)/n,y=deckHeight(s,f),riser=Math.max(.32,deckHeight(s,t)-y+.012);
   prism([position(s,f,0),position(s,f,1),position(s,t,1),position(s,t,0)].map(p=>{const [x,,z]=world(p);return [x,z];}),y-riser,riser,i%2?'#36435b':'#303d54');
   for(let j=0;j<k;j++){const v=world(position(s,(i+.62)/n,(j+.5)/k),y+.32);points.push([v,i%3===0?color[s.tone]:'#64718e',2.4]);}
  }
 }
 for(const s of unavailable){
  for(const [i,row] of seatingRows(s).entries()){
   const {y,polygon,lip,seats,step}=row;
   if(polygon.length<3)continue;
   poly(polygon.map(p=>world(p,y)),i%2?'#37435a':'#303c52');
   if(lip){
    const lower=y-(i?step:.35);
    poly([world(lip[0],lower),world(lip[1],lower),world(lip[1],y),world(lip[0],y)],'#222e43');
   }
   for(const p of seats)points.push([world(p,y+.29),'#68758e',2.05]);
  }
 }
 for(let i=0;i<11;i++){
  const x=-46+9.2*i;
  box(x,20,zn,.24,.25,zf-zn,'#24324c',roofRig);
  if(i%2===0){box(x+.5,20.15,-29,.5,.13,1.5,'#66749a',roofRig);box(x+.5,20.15,27,.5,.13,1.5,'#66749a',roofRig);}
 }
 buildRomeStage({poly,box,tube});
 // Optional standing audience is illustrative, not a visibility guarantee.
 let seed=12; const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 for(let i=0;i<25;i++)for(let j=0;j<18;j++){
  const x=-18.7+i*1.55+(rnd()-.5)*.64,z=-10.15+j*1.18+(rnd()-.5)*.75;
  if(rnd()<.16)continue;
  const h=1.48+rnd()*.42;
  box(x-.17,0,z-.2,.34,h-.28,.4,['#222638','#45374f','#31364c','#322c45'][Math.floor(rnd()*4)],crowd);
  sphere(x,h-.16,z,.13,['#bd8b83','#997478','#c8a4a8'][Math.floor(rnd()*3)],crowd);
 }
 return {faces,crowd,points,base,room,roofRig};
}
const assets=buildScene();
assets.faces.push(...ledTiles());
let led;
export function loadLed(redraw){
 led=new Image();led.onload=redraw;led.src=new URL('./dream-theater-led-3x1.webp',import.meta.url).href;
}
function paintTriangle(ctx,screen,uv,img){
 const [p,q,r]=screen,[a,b,c]=uv.map(([u,v])=>[u*img.naturalWidth,v*img.naturalHeight]);
 const x=b[0]-a[0],y=b[1]-a[1],z=c[0]-a[0],w=c[1]-a[1],d=x*w-y*z;
 if(Math.abs(d)<1e-8)return;
 const lin=(k)=>[((q[k]-p[k])*w-(r[k]-p[k])*y)/d,((r[k]-p[k])*x-(q[k]-p[k])*z)/d];
 const [A,C]=lin(0),[B,D]=lin(1);
 if(Math.abs(A*D-B*C)<1e-10)return;
 // Subpixel overlap removes edge antialias seams between neighboring tiles.
 const winding=Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
 if(!winding)return;
 const normal=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [winding*dy/l,-winding*dx/l];};
 ctx.save();ctx.beginPath();
 screen.forEach(([x,y],i)=>{
  const k=normal(screen[(i+2)%3],screen[i]),m=normal(screen[i],screen[(i+1)%3]);
  const step=Math.min(2,.62/Math.max(.15,1+k[0]*m[0]+k[1]*m[1]));
  x+=(k[0]+m[0])*step;y+=(k[1]+m[1])*step;
  if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
 });
 ctx.closePath();ctx.clip();
 ctx.setTransform(A,B,C,D,p[0]-A*a[0]-C*a[1],p[1]-B*a[0]-D*a[1]);ctx.drawImage(img,0,0);
 ctx.restore();
}
export function draw(canvas,cam,people){
 const ctx=canvas.getContext('2d',{alpha:false}), w=canvas.width, h=canvas.height;
 const f=V(Math.cos(cam.yaw)*Math.cos(cam.pitch),Math.sin(cam.pitch),Math.sin(cam.yaw)*Math.cos(cam.pitch)),r=unit(cross(f,V(0,1,0))),up=cross(r,f), focal=w/(2*Math.tan(33*Math.PI/180));
 const toCam=p=>{const v=sub(p,cam.p);return [dot(v,r),dot(v,up),dot(v,f)]};
 const project=([x,y,z])=>[w/2+x*focal/z,h/2-y*focal/z];
 const horizon=ctx.createLinearGradient(0,0,0,h);horizon.addColorStop(0,'#0c1024');horizon.addColorStop(1,'#252b40');ctx.fillStyle=horizon;ctx.fillRect(0,0,w,h);
 const queue=[], n=.15;
 function add(face){
  const vertices=face.p.map(toCam);if(vertices.every(v=>v[2]<n))return;
  const c=[],uv=[];
  for(let i=0;i<vertices.length;i++){
   const j=(i+1)%vertices.length,a=vertices[i],b=vertices[j],vis=a[2]>=n,next=b[2]>=n;
   if(vis){c.push(a);if(face.texture)uv.push(face.uv[i]);}
   if(vis!==next){const t=(n-a[2])/(b[2]-a[2]);c.push(a.map((x,k)=>mix(x,b[k],t)));if(face.texture)uv.push(face.uv[i].map((x,k)=>mix(x,face.uv[j][k],t)));}
  }
  const p=c.map(project);if(!p.length||p.every(v=>v[0]<0)||p.every(v=>v[0]>w)||p.every(v=>v[1]<0)||p.every(v=>v[1]>h))return;
  queue.push({s:p,c:face.c,z:c.reduce((v,p)=>v+p[2],0)/c.length,texture:face.texture,uv});

 }
 const backToFront=(a,b)=>b.z-a.z;
 function paint(q){
  ctx.fillStyle=q.c;
  if(q.seat){const [x,y,s]=q.seat;ctx.fillRect(x-s/2,y-s*.65,s,s*.8);return;}
  if(q.texture&&led?.complete&&led.naturalWidth){for(let i=1;i<q.s.length-1;i++)paintTriangle(ctx,[q.s[0],q.s[i],q.s[i+1]],[q.uv[0],q.uv[i],q.uv[i+1]],led);return;}
  ctx.beginPath();for(let i=0;i<q.s.length;i++){const [x,y]=q.s[i];if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.closePath();ctx.fill();
 }
 // A camera inside the enclosure always sees its surfaces behind the stage and seats.
 // Never sort a hall-length wall against a small seat using their average depth.
 assets.room.forEach(add);assets.base.forEach(add);queue.splice(0).forEach(paint);
 assets.roofRig.forEach(add);queue.splice(0).sort(backToFront).forEach(paint);
 assets.faces.forEach(add);if(people)assets.crowd.forEach(add);
 for(const [p,c,sz] of assets.points){const a=toCam(p);if(a[2]<.9)continue;const [x,y]=project(a);if(x<0||x>w||y<0||y>h)continue;queue.push({z:a[2],c,seat:[x,y,Math.min(w*.017,sz*focal*.13/a[2])]});}
 queue.sort(backToFront).forEach(paint);
 const src=toCam(target);if(src[2]>0){const [x,y]=project(src), rad=Math.min(w*.32,focal*9/src[2]), g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,'#aa8de92c');g.addColorStop(1,'#a28de900');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
 const vig=ctx.createRadialGradient(w*.52,h*.5,h*.24,w*.52,h*.5,Math.max(w,h)*.61);vig.addColorStop(0,'#03061200');vig.addColorStop(1,'#03061274');ctx.fillStyle=vig;ctx.fillRect(0,0,w,h);
}
