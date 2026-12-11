import {rome} from './rome.mjs?v=rome-2';
import {unavailable,seatingRows} from './unavailable.mjs?v=assago-ortho-1';
import {buildRomeStage,ledTiles,LED} from './stage-rome.mjs?v=seat-depth-1';
import {sectors,shell,position,world,deckHeight,color,mix,target} from './map.mjs?v=assago-ortho-1';
const V=(x,y,z)=>[x,y,z], sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), unit=a=>a.map(v=>v/Math.hypot(...a)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function buildScene(venue=null){
 const circular=venue?.hall, mapWorld=venue?.world??world;
 const faces=[], crowd=[], points=[], base=[], room=[], roofRig=[];
 let detail=false;
 const poly=(p,c,layer=faces,stroke=null)=>layer.push({p,c,stroke,detail});
 const depthDetail=draw=>{detail=true;try{draw();}finally{detail=false;}};
 const shade=(c,k)=>'#'+c.slice(1).match(/.{2}/g).map(v=>Math.min(255,Math.round(parseInt(v,16)*k)).toString(16).padStart(2,'0')).join('');
 function prism(points,y,h,c,layer=faces) {
  const b=points.map(([x,z])=>V(x,y,z)),u=b.map(([x,y,z])=>V(x,y+h,z));
  poly(u,c,layer);
  for(let i=0;i<b.length;i++){const j=(i+1)%b.length;poly([b[i],b[j],u[j],u[i]],shade(c,[.58,.78,.67,.91][i%4]),layer);}
 }
 const box=(x,y,z,w,h,d,c,layer=faces)=>prism([[x,z],[x+w,z],[x+w,z+d],[x,z+d]],y,h,c,layer);
 const actor=(x,z,h,topColor,headColor)=>{
  const radius=.145+(h-1.48)*.055, origin=[x,z],bodyHeight=h-.265;
  const ring=Array.from({length:8},(_,i)=>[x+radius*Math.cos(i*Math.PI/4),z+radius*Math.sin(i*Math.PI/4)]);
  const lower=ring.map(([x,z])=>V(x,0,z)),upper=ring.map(([x,z])=>V(x,bodyHeight,z));
  crowd.push({p:upper,c:shade(topColor,1.26),origin,kind:'cap'});
  for(let i=0;i<8;i++){
   const j=(i+1)%8,n=(i+.5)*Math.PI/4;
   const mid=V(x+radius*Math.cos(n),bodyHeight*.5,z+radius*Math.sin(n));
   crowd.push({p:[lower[i],lower[j],upper[j],upper[i]],c:shade(topColor,.76+.34*(1+Math.cos(n-2))*.5),origin,kind:'torso',mid,norm:[Math.cos(n),0,Math.sin(n)]});
  }
  crowd.push({origin,kind:'head',center:V(x,h-.115,z),radius:.123+(h-1.48)*.035,c:headColor});
 };
 const tube=(x,y,z,r,h,c)=>prism(Array.from({length:10},(_,i)=>[x+r*Math.cos(i*.6283),z+r*Math.sin(i*.6283)]),y,h,c);
 // Inward room surfaces. These are the enclosure, never foreground occluders.
 const bottom=-.02,top=20.25;
 const perimeter=shell.map(p=>{const [x,,z]=world(p);return [x,z];});
 const section=x=>{
  const hits=perimeter.flatMap(([ax,az],i)=>{const [bx,bz]=perimeter[(i+1)%perimeter.length];
   return ((ax<x)!==(bx<x))?[mix(az,bz,(x-ax)/(bx-ax))]:[];
  });
  return [Math.min(...hits),Math.max(...hits)];
 };
 const wall=(a,b,c)=>poly([V(a[0],bottom,a[1]),V(b[0],bottom,b[1]),V(b[0],top,b[1]),V(a[0],top,a[1])],c,room);
 if(circular){
  const {cx,cz,rx,rz,roof}=circular,N=56;
  const ring=(r,y)=>Array.from({length:N},(_,i)=>{const a=i*2*Math.PI/N;return V(cx+rx*r*Math.cos(a),y,cz+rz*r*Math.sin(a));});
  const ground=ring(1,bottom), rim=ring(1,17.1), crown=ring(.69,roof-.9);
  poly(ground,'#25263b',base);
  poly(crown,'#121a2d',room);
  for(let i=0;i<N;i++){
   const j=(i+1)%N;
   poly([ground[i],ground[j],rim[j],rim[i]],'#171f32',room);
   poly([rim[i],rim[j],crown[j],crown[i]],'#151d30',room);
   if(i%4===0){
    const j=(i+1)%N;
    poly([rim[i],rim[j],V(rim[j][0]*.999+.001*cx,16.91,rim[j][2]*.999+.001*cz),V(rim[i][0]*.999+.001*cx,16.91,rim[i][2]*.999+.001*cz)],'#313f5c',roofRig);
   }
  }
 }else{
  perimeter.forEach((p,i)=>{
   const q=perimeter[(i+1)%perimeter.length];
   wall(p,q,p[0]===q[0]?'#171e31':'#171f32');
  });
  poly(perimeter.map(([x,z])=>V(x,top,z)),'#131a2d',room);
  poly(perimeter.map(([x,z])=>V(x,bottom,z)),'#25263b',base);
 }
 // Raked tribunes, structural walls and aisles from a single plan.
 for(const s of (venue?[]:sectors.filter(s=>s.group!=='P'))){
  const n=s.group==='A'?5:10, k=s.group==='A'?9:12;
  for(let i=0;i<n;i++){
   const f=i/n,t=(i+1)/n,y=deckHeight(s,f),riser=Math.max(.32,deckHeight(s,t)-y+.012);
   prism([position(s,f,0),position(s,f,1),position(s,t,1),position(s,t,0)].map(p=>{const [x,,z]=world(p);return [x,z];}),y-riser,riser,i%2?'#36435b':'#303d54');
   for(let j=0;j<k;j++){const v=world(position(s,(i+.62)/n,(j+.5)/k),y+.32);points.push([v,i%3===0?color[s.tone]:'#64718e',2.4]);}
  }
 }
 for(const s of venue?[...venue.sectors.filter(s=>s.group!=='P'),...venue.unavailable]:unavailable){
  for(const [i,row] of seatingRows(s).entries()){
   const {y,polygon,lip,seats,step}=row;
   if(polygon.length<3)continue;
   poly(polygon.map(p=>mapWorld(p,y)),i%2?'#37435a':'#303c52');
   if(lip){
    const lower=y-(i?step:.35);
    poly([mapWorld(lip[0],lower),mapWorld(lip[1],lower),mapWorld(lip[1],y),mapWorld(lip[0],y)],'#222e43');
   }
   for(const p of seats)points.push([mapWorld(p,y+.29),(i%3===0&&venue&&s.tone!=='off')?venue.palette[s.tone]:'#68758e',2.05]);
  }
 }
 if(!circular)for(let i=0;i<11;i++){
  const x=-48+9.4*i,[zn,zf]=section(x+.12);
  box(x,20,zn,.24,.25,zf-zn,'#24324c',roofRig);
  if(i%2===0)for(const z of [zn+3.5,zf-5])box(x+.5,20.15,z,.5,.13,1.5,'#66749a',roofRig);
 }
 buildRomeStage({poly,box,tube,depthDetail});
 // Optional standing audience is illustrative, not a visibility guarantee.
 let seed=12; const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const inside=(x,z,poly)=>poly.every((p,i)=>{const q=poly[(i+1)%poly.length];return (q[0]-p[0])*(z-p[2])-(q[2]-p[2])*(x-p[0])<=1e-4;});
 const area=venue?.sectors[0].points.map(p=>mapWorld(p));
 const rows=venue?15:25,cols=venue?26:18;
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const x=(venue?-16.9:-18.7)+i*(venue?1.27:1.55)+(rnd()-.5)*.64;
  const z=(venue?-13.9:-10.15)+j*(venue?1.11:1.18)+(rnd()-.5)*.75;
  if(area&&!inside(x,z,area))continue;
  if(rnd()<.16)continue;
  const h=1.48+rnd()*.42;
  actor(x,z,h,['#272b3f','#533e50','#343c56','#39314d'][Math.floor(rnd()*4)],['#b5887b','#8b6564','#c4a49c'][Math.floor(rnd()*3)]);
 }
 return {faces,crowd,points,base,room,roofRig};
}
const ready=venue=>{const assets=buildScene(venue);assets.faces.push(...ledTiles());return assets;};
let assagoAssets,romeAssets;
let led;
export function loadLed(redraw){
 led=new Image();led.onload=redraw;led.src=new URL('./dream-theater-led-3x1.webp',import.meta.url).href;
}
function paintTriangle(ctx,screen,uv,img){
 const [p,q,r]=screen,[a,b,c]=uv.map(([u,v])=>[u*(img.naturalWidth||img.width),v*(img.naturalHeight||img.height)]);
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
// Correct visibility of small details using the depth of the overlapping surface
// rather than the centroid used by the coarse painter. Keep real occlusions.
function depthMask(ctx,w,h,project,faces){
 const cell=Math.max(24,w/24), cols=Math.ceil(w/cell), rows=Math.ceil(h/cell);
 const bins=Array.from({length:cols*rows},()=>[]);
 const col=x=>Math.min(cols-1,Math.max(0,Math.floor(x/cell)));
 const row=y=>Math.min(rows-1,Math.max(0,Math.floor(y/cell)));
 for(const q of faces){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity,near=Infinity,far=-Infinity;
  if(q.head){
   const [x,y,radius]=q.head;
   l=x-radius;r=x+radius;t=y-radius;b=y+radius;near=far=q.z;
  }else for(let i=0;i<q.s.length;i++){
   const [x,y]=q.s[i], z=q.vertices[i][2];
   l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
   near=Math.min(near,z);far=Math.max(far,z);
  }
  q.bounds=[l,t,r,b,near,far];
  for(let j=row(t);j<=row(b);j++)for(let i=col(l);i<=col(r);i++)bins[j*cols+i].push(q);
 }
 for(const q of faces)q.seen=0;
 let stamp=0;
 return ([l,t,r,b,,farTarget],distance,paint,self)=>{
  const key=++stamp;let clipped=false;
  for(let j=row(t);j<=row(b);j++)for(let i=col(l);i<=col(r);i++)for(const q of bins[j*cols+i]){
   if(q.seen===key)continue;
   q.seen=key;
   const [ql,qt,qr,qb,near,far]=q.bounds;
   if(q===self||near>=farTarget||ql>=r||qr<=l||qt>=b||qb<=t)continue;
   if(q.head && distance(q.center)<=0)continue;
   let polygon=q.s;
   if(!q.head && (self||far>=farTarget)){
    const distances=q.vertices.map(distance);
    if(distances.every(d=>d<=0))continue;
    if(distances.some(d=>d<=0)){
     polygon=[];
     for(let k=0;k<q.vertices.length;k++){
      const a=q.vertices[k], index=(k+1)%q.vertices.length, p=q.vertices[index];
      const da=distances[k],dp=distances[index];
      if(da>0)polygon.push(q.s[k]);
      if((da>0)!==(dp>0)){
       const u=da/(da-dp);
       polygon.push(project([mix(a[0],p[0],u),mix(a[1],p[1],u),mix(a[2],p[2],u)]));
      }
     }
    }
   }
   if(!q.head&&polygon.length<3)continue;
   if(!clipped){ctx.save();clipped=true;}
   ctx.beginPath();
   ctx.rect(l,t,r-l,b-t);
   if(q.head){
    const [u,v,radius]=q.head;ctx.moveTo(u+radius,v);ctx.arc(u,v,radius,0,Math.PI*2);
   }else for(let k=0;k<polygon.length;k++){
    const [u,v]=polygon[k];if(k)ctx.lineTo(u,v);else ctx.moveTo(u,v);
   }
   ctx.closePath();ctx.clip('evenodd');
  }
  paint();
  if(clipped)ctx.restore();
 };
}
export function draw(canvas,cam,people,city,liveFrame){
 const assets=city==='roma'?(romeAssets??=ready(rome)) :(assagoAssets??=ready(null));
 const ctx=canvas.getContext('2d',{alpha:false}), w=canvas.width, h=canvas.height;
 const f=V(Math.cos(cam.yaw)*Math.cos(cam.pitch),Math.sin(cam.pitch),Math.sin(cam.yaw)*Math.cos(cam.pitch)),r=unit(cross(f,V(0,1,0))),up=cross(r,f), focal=w/(2*Math.tan(33*Math.PI/180));
 const toCam=p=>{const v=sub(p,cam.p);return [dot(v,r),dot(v,up),dot(v,f)]};
 const project=([x,y,z])=>[w/2+x*focal/z,h/2-y*focal/z];
 const horizon=ctx.createLinearGradient(0,0,0,h);horizon.addColorStop(0,'#0c1024');horizon.addColorStop(1,'#252b40');ctx.fillStyle=horizon;ctx.fillRect(0,0,w,h);
 const queue=[], n=.15, screenImage=liveFrame?.canvas??(led?.complete&&led.naturalWidth?led:null);
 function add(face){
  const vertices=face.p.map(toCam);if(vertices.every(v=>v[2]<n))return;
  const c=[],uv=[];
  for(let i=0;i<vertices.length;i++){
   const j=(i+1)%vertices.length,a=vertices[i],b=vertices[j],vis=a[2]>=n,next=b[2]>=n;
   if(vis){c.push(a);if(face.texture)uv.push(face.uv[i]);}
   if(vis!==next){const t=(n-a[2])/(b[2]-a[2]);c.push(a.map((x,k)=>mix(x,b[k],t)));if(face.texture)uv.push(face.uv[i].map((x,k)=>mix(x,face.uv[j][k],t)));}
  }
  const p=c.map(project);if(!p.length||p.every(v=>v[0]<0)||p.every(v=>v[0]>w)||p.every(v=>v[1]<0)||p.every(v=>v[1]>h))return;
  queue.push({s:p,vertices:c,detail:face.detail,c:face.c,z:c.reduce((v,p)=>v+p[2],0)/c.length,texture:face.texture,uv});

 }
 const backToFront=(a,b)=>b.z-a.z;
 function paint(q){
  ctx.fillStyle=q.c;
  if(q.head){
   const [x,y,r]=q.head, g=ctx.createRadialGradient(x-.32*r,y-.38*r,r*.06,x,y,r*1.03);
   g.addColorStop(0,q.c);g.addColorStop(.52,q.c);g.addColorStop(1,'#362f40');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();return;
  }
  if(q.texture&&screenImage){for(let i=1;i<q.s.length-1;i++)paintTriangle(ctx,[q.s[0],q.s[i],q.s[i+1]],[q.uv[0],q.uv[i],q.uv[i+1]],screenImage);return;}
  ctx.beginPath();for(let i=0;i<q.s.length;i++){const [x,y]=q.s[i];if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.closePath();ctx.fill();
 }
 // A camera inside the enclosure always sees its surfaces behind the stage and seats.
 // Never sort a hall-length wall against a small seat using their average depth.
 assets.room.forEach(add);assets.base.forEach(add);queue.splice(0).forEach(paint);
 assets.roofRig.forEach(add);queue.splice(0).sort(backToFront).forEach(paint);
 assets.faces.forEach(add);
 if(people)for(const part of assets.crowd){
  if(Math.abs(cam.p[0]-part.origin[0])<.52&&Math.abs(cam.p[2]-part.origin[1])<.52)continue;
  if(part.kind==='head'){
   const v=toCam(part.center);if(v[2]<.34)continue;
   const [x,y]=project(v),r=part.radius*focal/v[2];
   if(x+r<0||x-r>w||y+r<0||y-r>h||r<.4)continue;
   queue.push({z:v[2],c:part.c,head:[x,y,r],center:v});
  }else if(part.kind==='cap'?cam.p[1]>part.p[0][1]:dot(sub(cam.p,part.mid),part.norm)>0)add(part);
 }
 queue.sort(backToFront).forEach(q=>{if(!q.detail)paint(q);});
 const mask=depthMask(ctx,w,h,project,queue);
 for(const q of queue){
  if(!q.detail)continue;
  const [a,b]=q.vertices;
  let normal;
  for(let i=2;i<q.vertices.length;i++){
   const n=cross(sub(b,a),sub(q.vertices[i],a));
   if(Math.hypot(...n)>1e-8){normal=unit(n);break;}
  }
  if(!normal)continue;
  const plane=dot(a,normal),sign=Math.sign(plane);
  if(!sign)continue;
  mask(q.bounds,p=>sign*(plane-dot(p,normal))-1e-6,()=>paint(q),q);
 }
 const seats=[];
 for(const [p,c,sz] of assets.points){
  // The emissive LED is opaque. Avoid tiny gaps between Canvas tiles
  // letting the seats behind the new texture ghost through.
  if(liveFrame&&p[0]<LED.x&&cam.p[0]>LED.x){
   const t=(LED.x-cam.p[0])/(p[0]-cam.p[0]), y=mix(cam.p[1],p[1],t), z=mix(cam.p[2],p[2],t);
   if(y>LED.y+.025&&y<LED.y+LED.height-.025&&Math.abs(z)<LED.width/2-.025)continue;
  }
  const a=toCam(p);if(a[2]<.15)continue;
  const [x,y]=project(a),size=Math.min(w*.017,sz*focal*.13/a[2]);
  if(x+size/2<0||x-size/2>w||y+size*.15<0||y-size*.65>h)continue;
  seats.push({z:a[2],c,seat:[x,y,size]});
 }
 seats.sort(backToFront).forEach(({seat:[x,y,size],z,c})=>{
  const l=x-size/2,t=y-size*.65,r=l+size,b=t+size*.8;
  mask([l,t,r,b,z,z],p=>z-p[2],()=>{ctx.fillStyle=c;ctx.fillRect(l,t,size,size*.8);});
 });
 const src=toCam(target);if(src[2]>0){const [x,y]=project(src), rad=Math.min(w*.32,focal*9/src[2]), g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,'#aa8de92c');g.addColorStop(1,'#a28de900');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
 const vig=ctx.createRadialGradient(w*.52,h*.5,h*.24,w*.52,h*.5,Math.max(w,h)*.61);vig.addColorStop(0,'#03061200');vig.addColorStop(1,'#03061274');ctx.fillStyle=vig;ctx.fillRect(0,0,w,h);
}
