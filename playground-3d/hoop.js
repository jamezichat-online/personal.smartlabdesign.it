import * as T from './vendor/three.module.min.js';
import {RIM} from './physics.js?v=8';
import {createNetSolver,NET_ANCHORS,NET_Y} from './net-physics.js?v=33';
import {makeRimGeometry} from './rim-geometry.js?v=33';

const TAU=Math.PI*2;
function yarnTexture(){
 const size=64, data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size,i=(y*size+x)*4;
  const braid=Math.sin(TAU*(u*3-v*6));
  const fleck=Math.sin(TAU*(u*9+v*21))*Math.cos(TAU*(u*5-v*19));
  const shade=Math.round(226+braid*15+fleck*5);
  data.set([shade,shade-3,shade-8,255],i);
 }
 const t=new T.DataTexture(data,size,size,T.RGBAFormat);
 t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;
 return t;
}
export function createHoop(scene,mirrorZ=0){
 const group=new T.Group();scene.add(group);
 const red=new T.MeshStandardMaterial({color:'#a92e26',roughness:.37,metalness:.37});
 const under=new T.MeshStandardMaterial({color:'#963129',roughness:.46,metalness:.38});
 const nickel=new T.MeshStandardMaterial({color:'#79756d',roughness:.36,metalness:.62});
 const textile=yarnTexture();
 const cord=new T.MeshStandardMaterial({color:'#ddd8cd',map:textile,bumpMap:textile,bumpScale:.00027,roughness:.91});
 const knot=new T.MeshStandardMaterial({color:'#c7c1b6',roughness:.93});
 const mesh=(g,m,x=0,y=0,z=0,shadow=true)=>{
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;group.add(o);return o;
 };
 mesh(makeRimGeometry(),red).name='Rim + welded mount';
 for(const x of [-.075,.075])for(const y of [2.979,3.060]){
  const washer=mesh(new T.CylinderGeometry(.0090,.0090,.003,14),under,x,y,-.436);
  const bolt=mesh(new T.CylinderGeometry(.0059,.0065,.005,6),nickel,x,y,-.433);
  bolt.rotation.x=washer.rotation.x=Math.PI/2;
 }
 const solver=createNetSolver();
 const dirs=new T.Vector3(),aPos=new T.Vector3(),bPos=new T.Vector3(),start=new T.Vector3(),end=new T.Vector3(),up=new T.Vector3(0,1,0),o=new T.Object3D();
 for(let i=0;i<NET_ANCHORS;i++){
  const a=i/NET_ANCHORS*TAU;
  const hook=mesh(new T.TorusGeometry(.008,.0029,8,16,Math.PI*1.72),under,
   (RIM-.005)*Math.cos(a),NET_Y[0]+.008,(RIM-.005)*Math.sin(a),false);
  hook.rotation.y=Math.PI/2-a;
 }
 // Cords sag in short curves between knots; the separate V returns at the
 // mouth have no circumferential band. Tube shading and braid mipmaps stay on the GPU.
 const cuts=4,cordGeo=new T.CylinderGeometry(.00305,.00305,1,8,1,true);
 const cords=new T.InstancedMesh(cordGeo,cord,solver.edges.length*cuts);
 const knots=new T.InstancedMesh(new T.SphereGeometry(.0038,8,6),knot,solver.pos.length/3);
 for(const m of [cords,knots]){
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;group.add(m);
 }
 function upload(){
  const p=solver.pos, r=solver.rest;
  for(let i=0;i<solver.edges.length;i++){
   const [a,b]=solver.edges[i];aPos.fromArray(p,a);bPos.fromArray(p,b);
   const slack=Math.max(.15,1-Math.hypot(p[a]-r[a],p[a+1]-r[a+1],p[a+2]-r[a+2],p[b]-r[b],p[b+1]-r[b+1],p[b+2]-r[b+2])*8);
   const bow=(i<2*NET_ANCHORS?.0033:.0058)*slack;
   const sway=Math.sin(i*2.399)*.003*slack;
   start.copy(aPos);
   for(let j=0;j<cuts;j++){
    const t=(j+1)/cuts,f=4*t*(1-t);
    end.copy(aPos).lerp(bPos,t);
    end.y-=f*bow;end.x+=f*sway;
    dirs.subVectors(end,start);const len=dirs.length();
    o.position.copy(start).addScaledVector(dirs,.5);o.scale.set(1,len+.0017,1);
    o.quaternion.setFromUnitVectors(up,dirs.multiplyScalar(1/Math.max(.00001,len)));
    o.updateMatrix();cords.setMatrixAt(i*cuts+j,o.matrix);
    start.copy(end);
   }
  }
  for(let i=0;i<p.length/3;i++){
   o.rotation.set(.24*Math.sin(i),0,.38*Math.cos(i*1.87));
   o.scale.set(i<NET_ANCHORS?1.03:1.16,i>=p.length/3-NET_ANCHORS?1.30:1.37,.91);
   o.position.fromArray(p,i*3);o.updateMatrix();knots.setMatrixAt(i,o.matrix);
  }
  cords.instanceMatrix.needsUpdate=knots.instanceMatrix.needsUpdate=true;
 }
 upload();
 const mirrorItems=[],live={p:{},v:{}};
 function local(ball,out){
  if(!ball?.p||Math.abs(ball.p.z-mirrorZ)>.52)return null;
  out.p.x=-ball.p.x;out.p.y=ball.p.y;out.p.z=mirrorZ-ball.p.z;return out;
 }
 const pool=Array.from({length:5},()=>({p:{},v:{}}));
 return {update(dt,ball,loose){
  if(mirrorZ){mirrorItems.length=0;for(let i=0;i<loose.length&&i<pool.length;i++){const clone=local(loose[i].ball,pool[i]);if(clone)mirrorItems.push(clone);}
   if(solver.advance(dt,local(ball,live),mirrorItems))upload();
  }else if(solver.advance(dt,ball,loose))upload();
 },reset(){solver.reset();upload();}};
}
