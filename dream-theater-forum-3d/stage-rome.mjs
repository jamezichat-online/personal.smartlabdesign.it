import {stage,world} from './map.mjs';
const a=world(stage[0]),b=world(stage[2]);
// Approximate scale inferred from the Assago plan and audience/rig proportions
// in the Rome reference. Not surveyed measurements or a 2027 stage specification.
export const STAGE={x:a[0]+.025,z:a[2]+.025,y:1.38,depth:b[0]-a[0]-.05,width:b[2]-a[2]-.05};
// A single 3:1 wall, behind the band and below the front lighting bar.
const ledHeight=6.15;
export const LED={x:-25.27,y:1.55,width:3*ledHeight,height:ledHeight};
export function ledTiles(n=24){
 const {x,y,width,height}=LED;
 return Array.from({length:n},(_,i)=>{
  const u=i/n,v=(i+1)/n;
  const z=j=>width*(.5-j);
  return {p:[[x,y+height,z(u)],[x,y+height,z(v)],[x,y,z(v)],[x,y,z(u)]],
    uv:[[u,0],[v,0],[v,1],[u,1]],c:'#172844',texture:true};
 });
}
export const arrays=[-1,1].flatMap(side=>[
 {side,kind:'main',span:12.25,x:-20.65,top:11.85,units:12,step:.476,width:1.04,depth:.76,yaw:side*.07},
 {side,kind:'fill',span:16.55,x:-21.42,top:11.24,units:8,step:.414,width:.77,depth:.66,yaw:side*.59}
]);
const V=(x,y,z)=>[x,y,z], plus=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), unit=a=>mul(a,1/(Math.hypot(...a)||1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function buildRomeStage({poly,box,tube,depthDetail=draw=>draw()}){
 const steel='#48556c',lattice='#354158',trim='#5d6576';
 const beam=(a,b,w=.048,c=steel)=>{
  const t=unit(sub(b,a)), h=unit(cross(t,Math.abs(t[1])>.85?[1,0,0]:[0,1,0])),v=cross(t,h);
  const corners=[plus(mul(h,w),mul(v,w)),plus(mul(h,-w),mul(v,w)),plus(mul(h,-w),mul(v,-w)),plus(mul(h,w),mul(v,-w))];
  for(let i=0;i<4;i++){const j=(i+1)%4;poly([plus(a,corners[i]),plus(a,corners[j]),plus(b,corners[j]),plus(b,corners[i])],i===0?c:i===1?lattice:c);}
 };
 const tower=(x,z,h)=>{
  const d=.39, q=[V(x-d,0,z-d),V(x+d,0,z-d),V(x+d,0,z+d),V(x-d,0,z+d)];
  for(const p of q)beam(p,plus(p,[0,h,0]),.043,trim);
  for(let y=0;y<h-.25;y+=1.02){
   const h2=Math.min(h,y+1.02);
   for(let j=0;j<4;j++){const p=q[j],s=q[(j+1)%4];
    beam(plus(p,[0,y,0]),plus(s,[0,y,0]),.031);
    beam(plus(p,[0,y,0]),plus(s,[0,h2,0]),.024,lattice);
    beam(plus(s,[0,y,0]),plus(p,[0,h2,0]),.021,lattice);
   }
  }
  box(x-.59,.015,z-.59,1.18,.19,1.18,'#292d3b');
 };
 const girder=(a,b,w,h)=>{
  const t=unit(sub(b,a)), v=unit(cross(t,[0,1,0])), u=[0,1,0];
  const q=[plus(mul(v,w/2),mul(u,h/2)),plus(mul(v,-w/2),mul(u,h/2)),plus(mul(v,-w/2),mul(u,-h/2)),plus(mul(v,w/2),mul(u,-h/2))];
  for(const off of q)beam(plus(a,off),plus(b,off),.048,trim);
  const n=Math.ceil(Math.hypot(...sub(b,a))/1.08);
  let p=a;
  for(let i=0;i<n;i++){
   const k=plus(a,mul(sub(b,a),(i+1)/n));
   for(let j=0;j<4;j++){const l=(j+1)%4;beam(plus(p,q[j]),plus(p,q[l]),.028);beam(plus(p,q[i%2?j:l]),plus(k,q[i%2?l:j]),.023);}
   p=k;
  }
 };
 // Tessellate this long front so the Canvas fallback doesn't depth-sort its full width as one shape.
 const front=STAGE.x+STAGE.depth, y=STAGE.y, back=STAGE.x, strips=28, step=STAGE.width/strips;
 for(let i=0;i<strips;i++){
  const l=STAGE.z+i*step,r=l+step;
  for(let j=0;j<4;j++){
   const x=back+STAGE.depth*j/4,n=back+STAGE.depth*(j+1)/4;
   poly([V(x,y,l),V(n,y,l),V(n,y,r),V(x,y,r)],'#3b3d4d');
  }
  poly([V(front,0,l),V(front,0,r),V(front,y,r),V(front,y,l)],'#2b2d3d');
  poly([V(back,0,l),V(back,y,l),V(back,y,r),V(back,0,r)],'#202332');
 }
 for(const z of [STAGE.z,STAGE.z+STAGE.width])poly([V(back,0,z),V(front,0,z),V(front,y,z),V(back,y,z)],'#303243');
 for(const z of [-14.14,14.14])for(const x of [-25.1,-19.75])tower(x,z,13.21);
 for(const x of [-25.1,-22.68,-19.75])girder(V(x,12.99,-17.2),V(x,12.99,17.2),.73,.54);
 for(const z of [-14.14,-7.15,0,7.15,14.14])girder(V(-25.26,12.97,z),V(-19.48,12.97,z),.51,.49);
 // Suspended front lighting bar; the arena is visible behind the rig.
 for(const z of [-9.7,9.7])beam(V(-21.2,12.65,z),V(-21.2,8.52,z),.017,'#74778a');
 girder(V(-21.2,8.55,-10.65),V(-21.2,8.55,10.65),.37,.28);
 for(let i=0;i<11;i++){
  const z=-9.62+i*1.924;box(-21.34,8.0,z-.16,.40,.42,.32,'#3b3d4e');box(-20.92,8.07,z-.105,.015,.22,.21,'#ffa64c');
  box(-21.38,8.57,z-.13,.40,.16,.26,'#474555');box(-20.97,8.594,z-.082,.012,.09,.16,'#ffd191');
 }
 function cabinet(spec,i){
  const k=i/(spec.units-1), tilt=.37*k*k, yaw=spec.yaw, s=spec.step-.018;
  const cx=spec.x-(spec.kind==='main'?.76:.44)*k**2,cy=spec.top-i*spec.step-s*.5,cz=spec.span*spec.side;
  const transform=(f,y,z)=>{
   const x=f*Math.cos(tilt)+y*Math.sin(tilt), up=-f*Math.sin(tilt)+y*Math.cos(tilt);
   return V(cx+x*Math.cos(yaw)-z*Math.sin(yaw),cy+up,cz+x*Math.sin(yaw)+z*Math.cos(yaw));
  };
  const path=(x,y,z,d,h,w)=>[[x,y,z],[x+d,y,z],[x+d,y,z+w],[x,y,z+w],[x,y+h,z],[x+d,y+h,z],[x+d,y+h,z+w],[x,y+h,z+w]].map(q=>transform(...q));
  const q=path(-spec.depth/2,-s/2,-spec.width/2,spec.depth,s,spec.width);
  for(const [ids,c] of [[[0,1,2,3],'#131722'],[[0,4,5,1],'#252b3a'],[[0,3,7,4],'#171c28'],[[3,2,6,7],'#2d3341'],[[4,7,6,5],'#454b5c'],[[1,5,6,2],'#59606f']])poly(ids.map(j=>q[j]),c);
  const dd=spec.depth*.5+.019, ww=spec.width*.45;
  poly([transform(dd,-s*.44,-ww),transform(dd,s*.44,-ww),transform(dd,s*.44,ww),transform(dd,-s*.44,ww)],'#353a47');
  for(const y of [-.25,.04,.30]){
   const y0=y*s;poly([transform(dd+.012,y0,-ww),transform(dd+.012,y0+.017,-ww),transform(dd+.012,y0+.017,ww),transform(dd+.012,y0,ww)],'#252a36');
  }
 }
 for(const spec of arrays){
  const z=spec.side*spec.span;
  beam(V(spec.x,12.74,z),V(spec.x,spec.top+.19,z),.025,'#707788');
  depthDetail(()=>{
   box(spec.x-.24,spec.top+.014,z-spec.width*.5,.48,.12,spec.width,'#7a7f8e');
   for(let i=0;i<spec.units;i++)cabinet(spec,i);
  });
 }
 // The LED chassis is separate from the artwork, which is painted on the front plane.
 const seam=.085;
 box(LED.x-.205,LED.y-seam,-LED.width/2-seam,.2,seam,LED.width+2*seam,'#252b3b');
 box(LED.x-.205,LED.y+LED.height,-LED.width/2-seam,.2,seam,LED.width+2*seam,'#252b3b');
 for(const z of [-LED.width/2-seam,LED.width/2])
  box(LED.x-.205,LED.y,z,.2,LED.height,seam,'#252b3b');
 // Open stage with no curtain. Instrument placement is indicative.
 box(-24.68,1.38,-2.62,2.52,.43,5.24,'#484b63');
 const kit=['#8c596b','#99646e','#97606e'];
 for(const [x,z,r,h,i] of [[-23.48,-1.62,.49,.59,0],[-23.66,-.62,.37,.67,1],[-23.64,.52,.36,.71,2],[-23.6,1.56,.50,.61,0]]){
  tube(x,1.81,z,r,h,kit[i]);tube(x,1.81+h,z,r+.016,.037,'#d7c6ba');
 }
 for(const z of [-.54,.56]){
  const faceX=-22.36,yy=2.36,r=.535,p=Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return V(faceX,yy+r*Math.cos(a),z+r*Math.sin(a));});
  poly(p,'#e5c4ba');poly(p.map(q=>V(q[0]+.019,yy+(q[1]-yy)*.90,z+(q[2]-z)*.90)),'#2d2b38');
 }
 for(const [x,z,h] of [[-24.1,-2.05,2.9],[-23.47,-1.04,3.0],[-22.98,.83,2.75],[-24.16,1.48,3.18],[-23.29,2.09,2.9]]){
  tube(x,1.81,z,.031,h-1.81,'#b3b0bd');tube(x,h,z,.42,.038,'#edc586');tube(x,h+.038,z,.14,.026,'#ffc98d');
 }
 for(const z of [-8.35,-5.7,5.3,8.5]){
  box(-24.8,1.38,z,.74,1.10,1.11,'#232735');box(-24.055,1.53,z+.095,.02,.78,.92,'#525569');
  box(-24.77,2.49,z+.145,.54,.24,.82,'#36384a');box(-24.225,2.61,z+.243,.015,.042,.62,'#bfb7a5');
 }
 for(const x of [-22.77,-21.98])for(const z of [6.65,8.13])beam(V(x,1.38,z),V(x,2.63,z),.035);
 box(-22.9,2.42,6.42,1.17,.14,1.88,'#262939');box(-22.74,2.57,6.57,.82,.039,1.56,'#d2cad0');
 box(-23.19,2.76,6.61,.91,.10,1.60,'#2d3043');box(-23.04,2.868,6.68,.64,.035,1.42,'#bfc4d2');
 for(const z of [-7.5,-1,5.0]){
  tube(-20.96,1.38,z,.23,.04,'#aaa7bc');tube(-20.96,1.42,z,.023,1.49,'#b4b1bd');beam(V(-20.95,2.88,z),V(-21.45,3.07,z),.019);box(-21.56,3.025,z-.04,.22,.084,.085,'#969aac');
  box(-20.2,1.385,z+.37,.37,.28,.84,'#33364c');
 }
 depthDetail(()=>{
  for(let i=0;i<8;i++){const z=-10.64+i*3;const x=front+.14;box(x,.015,z,.65,.56,1.03,'#252938');box(x+.651,.12,z+.075,.012,.39,.87,'#45495a');}
 });
}
