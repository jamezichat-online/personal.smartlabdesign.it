import {T} from './scene.js?v=56';

// Arcade burst for long-range makes: additive sparks with gravity and a rim shockwave.
// Pure presentation. It never touches physics, scoring or the contest rules.
const MAX=520;
const PALETTE=[[1,.31,.85],[.24,.91,1],[1,.82,.25],[.62,.42,1],[.43,1,.54]];

export function createArcadeFx(scene){
 const pos=new Float32Array(MAX*3),col=new Float32Array(MAX*3),base=new Float32Array(MAX*3),vel=new Float32Array(MAX*3),life=new Float32Array(MAX);
 const geo=new T.BufferGeometry();
 const posAttr=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage);
 const colAttr=new T.BufferAttribute(col,3).setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',posAttr);geo.setAttribute('color',colAttr);
 const points=new T.Points(geo,new T.PointsMaterial({size:.13,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));
 points.frustumCulled=false;scene.add(points);

 // One shockwave ring around the rim, reused for every burst.
 const ringMat=new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 const ring=new T.Mesh(new T.RingGeometry(.92,1,64),ringMat);
 ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);

 let cursor=0,ringT=-1;

 function burst(x,y,z,count,power=1){
  for(let n=0;n<count;n++){
   const i=cursor;cursor=(cursor+1)%MAX;
   const c=PALETTE[(Math.random()*PALETTE.length)|0];
   // Upper hemisphere with jittered spread: reads as a firework rather than a splash.
   const a=Math.random()*Math.PI*2,e=.15+Math.random()*Math.PI*.5,s=(2.2+Math.random()*4.8)*power;
   vel[i*3]=Math.cos(a)*Math.cos(e)*s;vel[i*3+1]=Math.sin(e)*s;vel[i*3+2]=Math.sin(a)*Math.cos(e)*s;
   pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;
   base[i*3]=c[0];base[i*3+1]=c[1];base[i*3+2]=c[2];
   life[i]=.7+Math.random()*.9;
  }
  const hue=PALETTE[(Math.random()*PALETTE.length)|0];
  ringMat.color.setRGB(hue[0],hue[1],hue[2]);
  ring.position.set(x,y,z);ring.visible=true;ringT=0;
 }

 function update(dt){
  for(let i=0;i<MAX;i++){
   if(life[i]<=0)continue;
   life[i]-=dt;
   if(life[i]<=0){col[i*3]=col[i*3+1]=col[i*3+2]=0;continue;}
   vel[i*3+1]-=5.2*dt;
   const drag=Math.exp(-1.1*dt);
   vel[i*3]*=drag;vel[i*3+1]*=drag;vel[i*3+2]*=drag;
   pos[i*3]+=vel[i*3]*dt;pos[i*3+1]+=vel[i*3+1]*dt;pos[i*3+2]+=vel[i*3+2]*dt;
   const f=Math.min(1,life[i]);
   col[i*3]=base[i*3]*f;col[i*3+1]=base[i*3+1]*f;col[i*3+2]=base[i*3+2]*f;
  }
  posAttr.needsUpdate=true;colAttr.needsUpdate=true;
  if(ringT>=0){
   ringT+=dt;const u=Math.min(1,ringT/.7);
   ring.scale.setScalar(.3+u*3.1);ringMat.opacity=(1-u)*.9;
   if(u>=1){ringT=-1;ring.visible=false;}
  }
 }

 return {burst,update};
}
