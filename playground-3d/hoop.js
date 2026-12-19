// Canestro dettagliato: ferro rosso con fascia e saldature, blocco di fissaggio con viteria,
// retina a nodi con corde intrecciate guidata da net-rope.js
import * as T from './vendor/three.module.min.js';
import {HOOP,RIM,WIRE} from './physics.js?v=34';
import {createNetRope,NET_N,NET_DEPTH,CORD_R} from './net-rope.js?v=34';

const TAU=Math.PI*2,SEG=6;

function yarnTexture(){
 const size=128,data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size,i=(y*size+x)*4;
  // tre trefoli ritorti: diagonale con ombra tra un trefolo e l'altro
  const strand=Math.sin(TAU*(u*3+v*5)),fine=Math.sin(TAU*(u*24+v*40))*.5+Math.sin(TAU*(u*11-v*57))*.5;
  const s=Math.round(214+strand*28+fine*6);
  data.set([s,s-4,s-11,255],i);
 }
 const t=new T.DataTexture(data,size,size,T.RGBAFormat);
 t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;
 return t;
}
// Nodo: massa irregolare + due giri di corda stretti
function knotBody(){
 const g=new T.IcosahedronGeometry(.0062,2),p=g.attributes.position,v=new T.Vector3();
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i);
  const n=1+.14*Math.sin(v.x*900+v.y*410)+.1*Math.sin(v.z*760-v.y*530);
  p.setXYZ(i,v.x*n,v.y*n,v.z*n);
 }
 g.computeVertexNormals();return g;
}
function knotWrap(){const g=new T.TorusGeometry(.0072,.0021,6,14);g.rotateX(Math.PI/2);return g;}

export function createHoopPro(parent){
 const group=new T.Group();parent.add(group);
 const paint=new T.MeshPhysicalMaterial({color:'#b02a20',roughness:.34,metalness:.28,clearcoat:.75,clearcoatRoughness:.22});
 const paintDark=new T.MeshStandardMaterial({color:'#7d1d17',roughness:.62,metalness:.3});
 const steel=new T.MeshStandardMaterial({color:'#9a9da1',roughness:.3,metalness:.88});
 const yarn=yarnTexture();
 const cordMat=new T.MeshStandardMaterial({color:'#e6e1d6',map:yarn,bumpMap:yarn,bumpScale:.0006,roughness:.92});
 const knotMat=new T.MeshStandardMaterial({color:'#d3cdc0',roughness:.95});
 const add=(g,m,x=0,y=0,z=0,shadow=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;group.add(o);return o;};

 // --- ferro: anello pieno + collo piatto saldato (pezzo unico) + blocco sottostante ---
 const Y0=HOOP.y,ZB=-.3635;                       // faccia del tabellone a z=-.37 (12,8 cm dal tubo): la piastra vi poggia
 const ring=new T.TorusGeometry(RIM,WIRE,24,200);ring.rotateX(Math.PI/2);
 add(ring,paint,0,Y0,0).name='Anello';

 // fascia di rinforzo: mezza circonferenza dal lato del blocco, con le due testate arrotondate
 // (l'angolo inferiore si raccorda al tubo con un quarto di cerchio) e proseguimento nel collo
 {
  const HALF=Math.PI*.56,RHO=.032,H0=-.004,HB=-.0338;
  const prof=[[.0105,.006],[.0128,-.004],[.0124,-.031],[.0104,HB],[.0083,-.031],[.0095,-.004],[.0092,.006]];
  const bandMat=paint.clone();bandMat.side=T.DoubleSide;
  // campioni angolari: fitti nelle testate, radi al centro
  const rhoAng=RHO/RIM,phis=[];
  const cut=14,mid=70;
  for(let i=0;i<=cut;i++){const u=i/cut;phis.push(Math.PI-HALF+rhoAng*u);}
  for(let i=1;i<mid;i++)phis.push(Math.PI-HALF+rhoAng+(2*HALF-2*rhoAng)*i/mid);
  for(let i=0;i<=cut;i++){const u=i/cut;phis.push(Math.PI+HALF-rhoAng+rhoAng*u);}
  const kOf=phi=>{
   const s=Math.min(phi-(Math.PI-HALF),(Math.PI+HALF)-phi)*RIM;     // distanza dalla testata
   if(s>=RHO)return 1;
   const bottom=HB+RHO-Math.sqrt(Math.max(0,RHO*RHO-(RHO-s)*(RHO-s)));
   return (bottom-H0)/(HB-H0);
  };
  const pos=[],idx=[],P=prof.length;
  const ringAt=phi=>{const k=kOf(phi);return prof.map(([x,y])=>{const r=RIM+x,yy=y<H0?H0+(y-H0)*k:y;return [r*Math.sin(phi),yy,r*Math.cos(phi)];});};
  for(const phi of phis)for(const p of ringAt(phi))pos.push(...p);
  for(let i=0;i<phis.length-1;i++)for(let j=0;j<P;j++){
   const a0=i*P+j,b0=i*P+(j+1)%P,c0=(i+1)*P+(j+1)%P,d0=(i+1)*P+j;idx.push(a0,b0,d0,b0,c0,d0);
  }
  for(const [row,flip] of [[0,true],[phis.length-1,false]]){   // testate piane
   const base=pos.length/3;for(const p of ringAt(phis[row]))pos.push(...p);
   for(let j=1;j<P-1;j++)idx.push(...(flip?[base,base+j+1,base+j]:[base,base+j,base+j+1]));
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  add(g,bandMat,0,Y0,0).name='Fascia di rinforzo';
 }

 // collo: prosegue la fascia in un unico pezzo pieno, alto come la fascia, fino alla piastra
 {
  const R2=RIM+.0095,HW=.0705,ang=Math.asin(HW/R2),arc=n=>Array.from({length:n+1},(_,i)=>{const a=ang-2*ang*i/n;return new T.Vector2(R2*Math.sin(a),-R2*Math.cos(a));});
  const A=arc(16),sh=new T.Shape();
  sh.moveTo(A[0].x,A[0].y);
  sh.lineTo(HW,ZB);sh.lineTo(-HW,ZB);sh.lineTo(A[16].x,A[16].y);
  for(let i=15;i>=0;i--)sh.lineTo(A[i].x,A[i].y);
  const g=new T.ExtrudeGeometry(sh,{depth:.036,bevelEnabled:true,bevelSize:.0018,bevelThickness:.002,bevelSegments:3,curveSegments:14});
  g.rotateX(Math.PI/2);
  add(g,paint,0,Y0+.004,0).name='Collo (pezzo unico con la fascia)';
  const lip=add(new T.BoxGeometry(.141,.015,.011),paint,0,Y0+.0135,ZB+.0075);lip.rotation.x=-.28;lip.name='Nervatura';
 }
 // blocco: cubo con faccia frontale inclinata, montato sotto il collo
 {
  const sh=new T.Shape();
  sh.moveTo(ZB,Y0-.0045);sh.lineTo(-.285,Y0-.0045);sh.lineTo(-.322,Y0-.099);sh.lineTo(ZB,Y0-.099);sh.closePath();
  const g=new T.ExtrudeGeometry(sh,{depth:.141,bevelEnabled:true,bevelSize:.0026,bevelThickness:.0026,bevelSegments:3});
  g.rotateY(-Math.PI/2);g.translate(.0705,0,0);
  add(g,paint,0,0,0).name='Blocco';
  // piastra posteriore (contro il vetro)
  add(new T.BoxGeometry(.178,.106,.0065),paint,0,Y0-.0315,ZB-.00325).name='Piastra';
 }
 // viteria: 4 sulla piastra (testa esagonale + rondella), 2 sulla faccia superiore del collo (testa a cupola)
 const hexGeo=new T.CylinderGeometry(.0068,.0068,.0052,6),washerGeo=new T.CylinderGeometry(.0105,.0105,.0028,20);
 for(const x of [-.076,.076])for(const y of [Y0-.071,Y0+.010]){
  const wsh=add(washerGeo,steel,x,y,ZB+.0014),hex=add(hexGeo,steel,x,y,ZB+.0052);
  wsh.rotation.x=hex.rotation.x=Math.PI/2;
 }

 // golfari: piccole staffe dello stesso rosso, appoggiate sotto il tubo (non sporgono)
 for(let i=0;i<NET_N;i++){
  const a=i/NET_N*TAU,g=new T.TorusGeometry(.0136,.0017,8,18,Math.PI*1.12);g.rotateZ(-Math.PI*1.06);
  const o=add(g,paint,RIM*Math.cos(a),Y0,RIM*Math.sin(a),false);o.rotation.y=-a;
 }

 // --- retina ---
 const net=createNetRope(),{pos,ea,eb,K,N,RG,E}=net;
 const cords=new T.InstancedMesh(new T.CylinderGeometry(CORD_R,CORD_R,1,8,1,true),cordMat,E*SEG);
 const body=new T.InstancedMesh(knotBody(),knotMat,N*(RG-1));
 const wraps=new T.InstancedMesh(knotWrap(),knotMat,N*(RG-1)*2);
 const tips=new T.InstancedMesh(new T.SphereGeometry(CORD_R*1.08,8,6),cordMat,N);
 const nets=[cords,body,wraps,tips];
 for(const m of nets){m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;group.add(m);}
 cords.name='Corde';body.name='Nodi';

 // vicini per orientare ogni nodo lungo l'incrocio delle due corde
 const up=Array.from({length:K},()=>[]),down=Array.from({length:K},()=>[]);
 for(let e=0;e<E;e++){down[ea[e]].push(eb[e]);up[eb[e]].push(ea[e]);}
 const twist=Array.from({length:K},(_,i)=>Math.sin(i*12.9898)*Math.PI);
 const p0=new T.Vector3(),p1=new T.Vector3(),c=new T.Vector3(),ax=new T.Vector3(),aU=new T.Vector3(),aD=new T.Vector3();
 const o=new T.Object3D(),Y=new T.Vector3(0,1,0),qa=new T.Quaternion(),qt=new T.Quaternion(),dir=new T.Vector3(),prevP=new T.Vector3(),cur=new T.Vector3();
 const m4=new T.Matrix4(),sc=new T.Vector3();

 function upload(){
  for(let e=0;e<E;e++){
   p0.fromArray(pos,ea[e]*3);p1.fromArray(pos,eb[e]*3);c.fromArray(pos,(K+e)*3);
   c.multiplyScalar(2).addScaledVector(p0,-.5).addScaledVector(p1,-.5);       // controllo: la curva passa per la particella di mezzo
   prevP.copy(p0);
   for(let s=1;s<=SEG;s++){
    const u=s/SEG,a=(1-u)*(1-u),b=2*u*(1-u),d=u*u;
    cur.set(a*p0.x+b*c.x+d*p1.x,a*p0.y+b*c.y+d*p1.y,a*p0.z+b*c.z+d*p1.z);
    dir.subVectors(cur,prevP);const len=dir.length();
    o.position.copy(prevP).addScaledVector(dir,.5);o.scale.set(1,len+.0016,1);
    o.quaternion.setFromUnitVectors(Y,dir.multiplyScalar(1/Math.max(1e-6,len)));
    o.updateMatrix();cords.setMatrixAt(e*SEG+s-1,o.matrix);
    prevP.copy(cur);
   }
  }
  let w=0;
  for(let k=0;k<N*(RG-1);k++){
   p0.fromArray(pos,k*3);aU.set(0,0,0);aD.set(0,0,0);
   for(const n of up[k])aU.add(c.fromArray(pos,n*3));
   for(const n of down[k])aD.add(c.fromArray(pos,n*3));
   if(up[k].length){aU.multiplyScalar(1/up[k].length);ax.copy(aD.multiplyScalar(1/down[k].length)).sub(aU);}
   else ax.copy(aD.multiplyScalar(1/down[k].length)).sub(p0);
   ax.normalize();
   qa.setFromUnitVectors(Y,ax);qt.setFromAxisAngle(Y,twist[k]);qa.multiply(qt);
   sc.set(1.35,1.7,1.35);m4.compose(p0,qa,sc);body.setMatrixAt(k,m4);
   for(const off of [-.0044,.0044]){
    c.set(0,off,0).applyQuaternion(qa).add(p0);sc.set(1,1,1);m4.compose(c,qa,sc);wraps.setMatrixAt(w++,m4);
   }
  }
  for(let i=0;i<N;i++){
   p0.fromArray(pos,((RG-1)*N+i)*3);sc.set(1,1,1);m4.compose(p0,qa.identity(),sc);tips.setMatrixAt(i,m4);
  }
  for(const m of nets)m.instanceMatrix.needsUpdate=true;
 }
 upload();

 // debug: particelle e vincoli
 const dbg=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:'#8b5cf6',size:.009,sizeAttenuation:true,depthTest:false}));
 dbg.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(net.count*3),3));dbg.visible=false;dbg.renderOrder=9;dbg.frustumCulled=false;group.add(dbg);
 function syncDebug(){const a=dbg.geometry.attributes.position.array;for(let i=0;i<a.length;i++)a[i]=pos[i];dbg.geometry.attributes.position.needsUpdate=true;}

 return {
  group,net,pickTargets:[cords,body],
  step(balls){if(net.step(balls)){upload();if(dbg.visible)syncDebug();return true;}return false;},
  refresh(){upload();if(dbg.visible)syncDebug();},
  reset(){net.reset();upload();},
  setDebug(v){dbg.visible=v;if(v)syncDebug();},
  setWire(v){group.traverse(m=>{if(m.material&&m!==dbg)m.material.wireframe=v;});}
 };
}

// Adattatore: stessa API del vecchio canestro. update(dt,ball,loose) e reset().
// Per il secondo canestro (specchiato a mirrorZ) le palle vengono portate nel suo sistema locale.
export function createHoop(parent,mirrorZ=0){
 const h=createHoopPro(parent),list=[];
 const pool=Array.from({length:8},()=>({p:{x:0,y:0,z:0},v:{x:0,y:0,z:0}}));
 let used=0, co=1, si=0;
 const take=b=>{
  if(!b?.p)return;
  if(!mirrorZ&&si===0){if(b.v)list.push(b);return;}
  if(Math.abs(b.p.z-mirrorZ)>.52||used>=pool.length||!b.v)return;
  const o=pool[used++];
  o.p.y=b.p.y;o.v.y=b.v.y;
  if(mirrorZ){o.p.x=-b.p.x;o.p.z=mirrorZ-b.p.z;o.v.x=-b.v.x;o.v.z=-b.v.z;}
  else{o.p.x=co*b.p.x-si*b.p.z;o.p.z=si*b.p.x+co*b.p.z;o.v.x=co*b.v.x-si*b.v.z;o.v.z=si*b.v.x+co*b.v.z;}list.push(o);
 };
 return {
  update(dt,ball,loose){
   list.length=0;used=0;take(ball);
   for(const item of loose){const b=item.ball??item;if(b!==ball)take(b);}
   if(h.net.advance(dt,list))h.refresh();
  },
  setYaw(yaw){h.group.rotation.y=yaw;co=Math.cos(yaw);si=Math.sin(yaw);},
  reset(){h.reset();}
 };
}
