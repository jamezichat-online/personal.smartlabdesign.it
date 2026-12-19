import * as T from './vendor/three.module.min.js';
import {HOME} from './home-layout.js?v=home2';
const V=(x,y,z)=>new T.Vector3(x,y,z), TAU=Math.PI*2;
const material=(color,roughness=.85,others={})=>new T.MeshStandardMaterial({color,roughness,...others});
const add=(parent,g,m,x=0,y=0,z=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);a.receiveShadow=true;return a;};
const box=(p,m,w,h,b,x,y,z,cast=true)=>{const a=add(p,new T.BoxGeometry(w,h,b),m,x,y,z);a.castShadow=cast;return a;};
function between(p,m,a,b,r1,r2=r1,n=9,cast=true){const v=b.clone().sub(a);const o=add(p,new T.CylinderGeometry(r2,r1,v.length(),n),m);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());o.castShadow=cast;return o;}
function curve(p,m,points,r,n=28){const o=add(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),n,r,7,false),m);o.castShadow=true;return o;}
const color=(n)=>new T.Color(n);

export function createHome(scene,{small=false,onReady=()=>{}}={}){
 const group=new T.Group();scene.add(group);group.name='HOME COURT · Mediterranean courtyard';
 const tl=new T.TextureLoader();
 const read=(name,nx=1,nz=1,srgb=true)=>{const t=tl.load('./home/'+name+'.webp',onReady);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(nx,nz);t.anisotropy=small?4:8;return t;};
 const mapped=(id,col,nx,nz)=>material(col,.88,{map:read(id,nx,nz),normalMap:read(id+'-normal',nx,nz,false),normalScale:new T.Vector2(.47,.47)});
 const width=HOME.x1-HOME.x0, length=HOME.z1-HOME.z0;
 const clay=mapped('terracotta','#d9c3ba',width/1.82,length/1.82);
 const floor=add(group,new T.PlaneGeometry(width+.025,length+.025),clay,(HOME.x0+HOME.x1)/2,-.009,(HOME.z0+HOME.z1)/2);floor.rotation.x=-Math.PI/2;
 const stone=mapped('stone','#ccbaa2',5,1.05),rearStone=mapped('stone','#c5b7a3',3,1.05),stucco=mapped('stucco','#e7c476',3,3),cream=mapped('stucco','#fcf6d5',3,2);
 const coping=material('#916349',.89),loam=material('#524c36'),iron=material('#171e22',.52,{metalness:.65}),black=material('#1e2224',.79),roof=material('#a45436',.9);
 const garden=box(group,loam,31,.27,32,1,-.28,1,false);
 // The projecting volume and the balcony recess make two distinct facades.
 const glazed=mapped('stucco','#62766b',1,1);
 const shutter=material('#765137',.88), lining=material('#e9e1c9',.94), windowGlass=material('#9eafa3',.29,{metalness:.18});
 const {x0,x1,z0,z1,recessX,recess0,recess1,gap0,gap1,pathEnd}=HOME;
 const wallRun=(x,a,b)=>{
   const l=b-a, z=(a+b)/2;
   box(group,stucco,1.51,7.23,l,x-.75,3.61,z);
   box(group,rearStone,.09,.63,l,x+.045,.315,z);
   box(group,coping,.14,.032,l,x+.056,.64,z);
   for(const y of [2.67,5.08])box(group,cream,.135,.12,l,x+.04,y,z);
   box(group,cream,.29,.19,l,x+.09,7.17,z);
 };
 wallRun(x0,z0-.55,recess0);wallRun(recessX,recess0,recess1);wallRun(x0,recess1,z1+.62);
 for(const z of [recess0,recess1]){
   const w=x0-recessX,mid=(x0+recessX)/2;
   box(group,rearStone,w,.63,.084,mid,.315,z);
   box(group,coping,w,.033,.116,mid,.642,z);
   for(const y of [2.67,5.08])box(group,cream,w,.12,.128,mid,y,z);
 }
 const sidewalk=new T.Shape();
 sidewalk.moveTo(x0,z0-.44);sidewalk.lineTo(x0+.55,z0-.44);sidewalk.lineTo(x0+.55,recess0-.23);
 sidewalk.quadraticCurveTo(x0+.55,recess0-.05,x0+.37,recess0-.05);
 sidewalk.lineTo(recessX+.69,recess0-.05);sidewalk.quadraticCurveTo(recessX+.51,recess0-.05,recessX+.51,recess0+.13);
 sidewalk.lineTo(recessX+.51,recess1-.18);sidewalk.quadraticCurveTo(recessX+.51,recess1,recessX+.69,recess1);
 sidewalk.lineTo(x0+.34,recess1);sidewalk.quadraticCurveTo(x0+.55,recess1,x0+.55,recess1+.21);
 sidewalk.lineTo(x0+.55,z1+.57);sidewalk.lineTo(x0,z1+.57);sidewalk.lineTo(x0,recess1);
 sidewalk.lineTo(recessX,recess1);sidewalk.lineTo(recessX,recess0);sidewalk.lineTo(x0,recess0);sidewalk.closePath();
 const curbMat=material('#c19b75',.92), paver=new T.ExtrudeGeometry(sidewalk,{depth:.087,bevelEnabled:false,curveSegments:11});
 paver.rotateX(Math.PI/2);paver.translate(0,.086,0);
 const uv=paver.attributes.uv, pos=paver.attributes.position;
 for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)-x0)/width,1-(pos.getZ(i)-z0)/length);
 add(group,paver,[clay,curbMat]);
 const balconyFar=x0+.62, balconyDepth=balconyFar-recessX+.06, balconyZ0=recess0-.12, balconyZ1=recess1+.13, balconyL=balconyZ1-balconyZ0, balconyZ=(balconyZ1+balconyZ0)/2;
 box(group,cream,balconyDepth,.33,balconyL,balconyFar-balconyDepth/2,2.98,balconyZ);
 box(group,cream,.12,.23,balconyL,balconyFar,3.11,balconyZ);
 box(group,iron,.040,.048,balconyL,balconyFar,3.90,balconyZ);
 for(let zi=0;zi<=18;zi++)box(group,iron,.030,.67,.029,balconyFar,3.55,balconyZ0+zi*balconyL/18);
 for(const end of [balconyZ0,balconyZ1]){
  box(group,iron,balconyDepth,.048,.045,balconyFar-balconyDepth/2,3.90,end);
  for(let i=1;i<=8;i++)box(group,iron,.028,.67,.031,balconyFar-i*.133,3.55,end);
 }
 function windowAt(x,z,y,w,h,door=false){
   box(group,lining,.111,h+.067,w+.071,x+.068,y,z);
   box(group,glazed,.125,h,w,x+.080,y,z);
   box(group,windowGlass,.025,h-.10,w-.093,x+.154,y,z);
   for(const zz of [z-w*.5,z,z+w*.5])box(group,lining,.042,h,.033,x+.173,y,zz);
   box(group,lining,.051,.035,w,x+.178,y+h*.014,z);
   box(group,shutter,.076,door?.10:.215,w+.03,x+.17,y+h*.43,z);
   box(group,lining,.21,.062,w+.17,x+.12,y-h*.51,z);
 }
 windowAt(x0,-.32,1.29,.89,1.32);windowAt(x0,3.62,1.18,.92,1.34);windowAt(x0,6.42,1.18,.86,1.24);
 windowAt(recessX,1.68,1.14,1.20,2.09,true);windowAt(recessX,1.68,4.12,1.09,1.91,true);
 for(const z of [-.54,4.17,6.91]){windowAt(x0,z,3.96,.81,1.27);windowAt(x0,z,6.28,.75,1.19);}
 const rimLight=material('#41464a',.77);
 for(const z of [3.18,7.26]){
   const fixture=add(group,new T.SphereGeometry(.14,16,10),rimLight,x0+.12,2.29,z);fixture.scale.set(.36,1,.97);fixture.castShadow=true;
   const bulb=material('#e2d4b8',.52,{emissive:'#ffbc71',emissiveIntensity:0});
   const dome=add(group,new T.SphereGeometry(.125,14,9),bulb,x0+.169,2.29,z);dome.scale.set(.33,1,.83);
 }
 // Stone coping ends where the pale transverse path opens to the garden.
 const pathMat=mapped('stone','#e1ccac',3,1);
 box(group,pathMat,pathEnd-x1+1.6,.245,gap1-gap0,(pathEnd+x1+1.6)*.5,-.136,(gap0+gap1)*.5,false);
 for(const [a,b] of [[z0,gap0],[gap1,z1]]){
  const z=(a+b)/2,l=b-a;
  box(group,stone,.23,.65,l,x1+.125,.325,z);
  box(group,coping,.293,.051,l,x1+.13,.67,z);
 }
 box(group,rearStone,5.43,.57,.28,-1.37,.285,z0-.13);
 box(group,coping,5.46,.05,.33,-1.37,.58,z0-.13);
 box(group,rearStone,.27,.54,1.33,-1.96,.27,z0+.63);
 box(group,coping,.30,.05,1.38,-1.96,.55,z0+.63);
 const hedge=material('#2f4929',.96,{map:read('olive-leaves-1',4,1)});
 box(group,hedge,9.25,1.9,.45,.57,.91,z0-.77);
 box(group,hedge,.42,1.92,11.44,6.0,.92,3.05);
 const bush=new T.InstancedMesh(new T.IcosahedronGeometry(.31,2),material('#34492d',.94),7);
 const temp=new T.Object3D();bush.castShadow=true;bush.receiveShadow=true;group.add(bush);
 for(let i=0;i<7;i++){temp.position.set(-1.27+i*.42,.23,z0-.17+Math.sin(i)*.055);temp.scale.setScalar(.94+Math.cos(i*31)*.15);temp.updateMatrix();bush.setMatrixAt(i,temp.matrix);}
 // Villa across the planting and its drain, windows and terracotta edge.
 box(group,cream,8.35,5.65,7,3.45,2.825,-8.7);
 box(group,cream,8.57,.22,7.23,3.45,5.66,-8.7);
 box(group,roof,8.59,.065,7.27,3.45,5.78,-8.7);
 for(const x of [1.98,5.22]){box(group,material('#697660'),.69,1.34,.10,x,3.64,-5.17);box(group,cream,.82,.078,.15,x,2.995,-5.12);}
 box(group,cream,.49,.95,.46,5.97,6.15,-7.0);box(group,roof,.60,.24,.52,5.97,6.71,-7.0);
 between(group,material('#6e6348',.7,{metalness:.36}),V(6.80,0,-5.08),V(6.80,5.69,-5.08),.049);
 const h=7.6;between(group,material('#81785e'),V(4.05,0,9.75),V(4.01,h,9.74),.119,.10,10);
 curve(group,iron,[V(4.01,h-.30,9.74),V(0,6.85,9.3),V(-6.3,6.74,9.1)],.014,15);
 // Portable black padded pole, backboard and model-scale ballast base. Existing game's rim/net stay active.
 const goal=new T.Group();goal.name='Canestro diagonale';goal.rotation.y=HOME.boardYaw;group.add(goal);
 const post=HOME.postZ,B= -.386, bh=HOME.boardTop-HOME.boardBottom, bw=HOME.boardWidth;
 box(goal,black,.84,.15,.65,0,.088,post-.19);box(goal,black,.76,.045,.58,0,.179,post-.19);
 for(const off of [-1,1])between(goal,iron,V(off*.40,.07,post+.35),V(off*.056,.83,post),.029,.025);
 between(goal,iron,V(0,.15,post),V(0,3.60,post),.043,.038,14);
 between(goal,black,V(0,.42,post),V(0,1.60,post),.071,.070,18);
 for(const s of [-1,1]){
  between(goal,iron,V(s*.075,3.10,post+.02),V(s*.51,3.22,B-.025),.018,.017);
  between(goal,iron,V(s*.043,3.62,post),V(s*.43,3.79,B-.025),.017);
 }
 const paneMat=new T.MeshPhysicalMaterial({color:'#a7bbca',transparent:true,opacity:.156,roughness:.20,metalness:.22,clearcoat:1,depthWrite:false,side:T.DoubleSide});
 const shape=new T.Shape(),r=.063,L=-bw/2,R=bw/2,y0=HOME.boardBottom,y1=HOME.boardTop;
 shape.moveTo(L+r,y0);shape.lineTo(R-r,y0);shape.quadraticCurveTo(R,y0,R,y0+r);shape.lineTo(R,y1-r);shape.quadraticCurveTo(R,y1,R-r,y1);shape.lineTo(L+r,y1);shape.quadraticCurveTo(L,y1,L,y1-r);shape.lineTo(L,y0+r);shape.quadraticCurveTo(L,y0,L+r,y0);
 const sheet=add(goal,new T.ShapeGeometry(shape,12),paneMat,0,0,B);sheet.renderOrder=3;sheet.name='Transparent polycarbonate';
 const contour=shape.getPoints(8);const trimPts=contour.map(t=>V(t.x,t.y,B-.006));
 const frame=add(goal,new T.TubeGeometry(new T.CatmullRomCurve3(trimPts,true,'centripetal'),100,.018,8,true),black);frame.castShadow=true;
 const charcoal=material('#161b20',.69);
 for(const [x,y,w,b] of [[0,3.22,.526,.027],[0,3.535,.526,.027],[-.263,3.38,.026,.316],[.263,3.38,.026,.316]])box(goal,charcoal,w,b,.004,x,y,B+.009,false);
 function stamp(text,w,h,x,y,z,ink,vertical=false){
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='600 62px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.fillText(text,256,64);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const a=add(goal,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),x,y,z);a.renderOrder=4;if(vertical)a.rotation.z=Math.PI/2;return a;
 }
 stamp('T A R M A K',.62,.155,0,3.705,B+.009,'#151921');stamp('T A R M A K',.77,.16,0,1.015,post+.073,'#c7c7cb',true);
 // Folded cloth parasols with irregular panels. Geometry, not sprites, holds up from reverse angles.
 function parasol(x,z,kind,scale=1){
  const cloth=material(kind,.98,{side:T.DoubleSide}),accent=material(kind,.94,{side:T.DoubleSide});accent.color.multiplyScalar(.78);
  const N=48,rings=22,h=2.15*scale;
  const g=new T.BufferGeometry(),pos=[],idx=[];
  for(let i=0;i<=rings;i++)for(let j=0;j<N;j++){
   const t=i/rings,a=TAU*j/N;
   const flare=(.041+.26*Math.pow(t,.68)+.047*Math.sin(Math.PI*t)+.06*Math.sin(t*7.7)**2)*scale;
   const rr=flare*(1+.25*Math.cos(8*a+t*.40)+.061*Math.sin(16*a+t*6));
   pos.push(x+Math.cos(a)*rr,h+.05-t*1.52*scale+Math.sin(a*8)*.081*Math.pow(t,3),z+Math.sin(a)*rr);
   if(i<rings){let a0=i*N+j,b0=i*N+(j+1)%N;idx.push(a0,b0,a0+N,b0,b0+N,a0+N);}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  for(let i=0;i<rings;i++)for(let j=0;j<N;j++)g.addGroup((i*N+j)*6,6,j%6<2?1:0);
  // Coalesce contiguous material spans into one indexed buffer per finish.
  const sorted=[[],[]];for(const g0 of g.groups)sorted[g0.materialIndex].push(...idx.slice(g0.start,g0.start+g0.count));g.clearGroups();g.setIndex([...sorted[0],...sorted[1]]);g.addGroup(0,sorted[0].length,0);g.addGroup(sorted[0].length,sorted[1].length,1);
  const canvas=add(group,g,[cloth,accent]);canvas.castShadow=true;
  between(group,material('#c1c2b9',.61,{metalness:.47}),V(x,.08,z),V(x,h+.16,z),.032,.023);
  add(group,new T.SphereGeometry(.051,11,7),black,x,h+.126,z);
  const base=add(group,new T.SphereGeometry(.334*scale,16,9),mapped('stone','#ddd2b1',1,1),x,.053,z);base.scale.y=.25;base.castShadow=true;
 }
 parasol(2.17,1.53,'#59616a',1.0);parasol(2.04,6.77,'#4e5946',.81);
 // Garden furniture and grill, behind the shooting area.
 const patioLeg=material('#a6a296'),tabletop=material('#a8a6a1',.84,{map:read('stone',3,3)});
 const table=add(group,new T.CylinderGeometry(.56,.56,.05,28),tabletop,-2.27,.735,-1.1);table.castShadow=true;
 between(group,patioLeg,V(-2.27,.02,-1.10),V(-2.27,.72,-1.1),.115,.067,15);
 add(group,new T.CylinderGeometry(.182,.225,.06,18),patioLeg,-2.27,.045,-1.10);
 for(const [x,z,r] of [[-2.67,-.55,.47],[-1.73,-.84,-.9]]){
  const chair=new T.Group();chair.position.set(x,0,z);chair.rotation.y=r;group.add(chair);
  box(chair,black,.38,.032,.40,0,.44,0);
  box(chair,material('#4e493d'),.35,.33,.041,0,.74,-.19);
  for(const s of [-1,1])for(const q of [-1,1])between(chair,iron,V(s*.173,.01,q*.17),V(s*.17,q<0?.95:.45,q*.17),.014);
 }
 function bike(x,z,shade,scale=1,yaw=0) {
  const local=new T.Group();local.position.set(x,0,z);local.rotation.y=yaw;local.scale.setScalar(scale);group.add(local);
  const frameM=material(shade,.46,{metalness:.28}),silver=material('#a7aeab',.36,{metalness:.71}),rubber=material('#17181a',.9);
  const y=.244, r=.212, axle=[-.36,.36];
  const spokes=[];
  for(const a of axle){
   add(local,new T.TorusGeometry(r,.024,7,28),rubber,a,y,0);
   add(local,new T.TorusGeometry(r-.016,.008,6,25),silver,a,y,0);
   for(let j=0;j<12;j++){const h=TAU*j/12;spokes.push(a,y,.016,a+Math.cos(h)*(r-.017),y+Math.sin(h)*(r-.017),.001);}
  }
  local.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(spokes,3)),new T.LineBasicMaterial({color:'#858a87'})));
  const L=V(-.36,y,0),A=V(-.01,.31,0),S=V(-.13,.61,0),H=V(.248,.57,0),U=V(.267,.68,0),Q=V(.36,y,0);
  for(const [a,b] of [[L,A],[L,S],[A,S],[A,H],[S,H],[H,U],[H,Q]])between(local,frameM,a,b,.018,.016,7,false);
  between(local,silver,V(-.13,.59,0),V(-.155,.68,0),.010,.010,6,false);
  box(local,black,.16,.038,.112,-.174,.687,0,false);
  curve(local,iron,[V(.25,.62,-.13),V(.269,.72,-.074),V(.272,.71,.064),V(.23,.66,.16)],.014,15);
 }
 bike(-2.87,-1.26,'#86bfd2',.81,-.15);
 bike(-1.48,-1.18,'#8e3435',.56,-.63);
 const redBrick=material('#966a59',.88);
 box(group,redBrick,.56,.11,1.15,HOME.x0+.273,.047,4.90);
 const tray=material('#bccbcd',.74);box(group,tray,.28,.036,.33,HOME.x0+.39,.125,4.57,false);
 const towelGeo=new T.PlaneGeometry(.76,.64,10,8);
 for(let i=0;i<towelGeo.attributes.position.count;i++){const p=towelGeo.attributes.position,xx=p.getX(i),yy=p.getY(i);p.setZ(i,.065*Math.sin(xx*31)*(1.2+yy)+.070*Math.sin(yy*5));}
 towelGeo.computeVertexNormals();const towel=add(group,towelGeo,material('#e2ddd0',.98,{side:T.DoubleSide}),HOME.x0+.89,4.57,.96);towel.rotation.y=Math.PI/2;towel.castShadow=true;
 const bbqmat=mapped('stone','#a39a82',1.2,1.2),grill=new T.Group();grill.position.set(.82,0,-1.51);group.add(grill);
 box(grill,bbqmat,.61,.52,.45,0,.27,0);box(grill,coping,.68,.055,.51,0,.55,0);
 const grillCase=add(grill,new T.CylinderGeometry(.125,.302,.62,4,1,false),bbqmat,0,.916,-.02);grillCase.rotation.y=Math.PI/4;grillCase.castShadow=true;
 box(grill,black,.35,.21,.013,0,.69,.189);box(grill,bbqmat,.18,.27,.15,0,1.34,-.03);
 box(group,cream,1.17,1.39,.51,-1, .7,8.87);const closetSeam=material('#9b9d91');
 for(const xx of [-1.5,-1.06,-.61]){box(group,closetSeam,.016,1.30,.014,xx,.68,8.61);for(const y of [.23,1.16])box(group,black,.24,.060,.015,xx+.154,y,8.59);}
 // Olive groves: irregular branch skeletons with instanced leaf sprays; no repeated backdrop billboard.
 let sd=1761;const rad=()=>((sd=Math.imul(sd,1664525)+1013904223>>>0)/4294967296);
 const bark=mapped('olive-bark','#c3b9a2',2,1),spray=new T.PlaneGeometry(1,1);
 const foliage=[],farLeaves=[];
 function olive(x,z,h,w,near=false){
  const root=V(x,-.11,z),fork=V(x+.22,h*.37,z-.12);
  between(group,bark,root,fork,.27*h/4.5,.165*h/4.5,10,near);
  for(let j=0;j<7;j++){
   const a=j*2.39+rad()*.31,r=(.36+rad()*.27)*w;
   const a1=V(fork.x+Math.cos(a)*r*.57,h*(.50+rad()*.21),fork.z+Math.sin(a)*r*.58);
   const a2=V(fork.x+Math.cos(a)*r,h*(.73+rad()*.22),fork.z+Math.sin(a)*r);
   between(group,bark,fork,a1,.104,.067,7,near);between(group,bark,a1,a2,.064,.023,7,near);
   for(let k=0;k<4;k++){
    const end=V(a2.x+(rad()-.5)*w*.67,a2.y+.12+rad()*.95,a2.z+(rad()-.5)*w*.65);
    between(group,bark,a1,end,.032,.009,5,false);
    for(let i=0;i<(small?9:15);i++){
     const rr=rad()**.54*w*.32,tt=rad()*TAU;
     (near?foliage:farLeaves).push([end.x+Math.cos(tt)*rr,end.y+(rad()-.52)*h*.38,end.z+Math.sin(tt)*rr,.59+rad()*.53,rad()*TAU,(rad()-.48)*1.8]);
    }
   }
  }
 }
 olive(-2.97,-2.75,4.55,3.7,true);olive(.36,-3.39,4.35,3.7,true);olive(3.21,-.91,4.38,3.28,true);
 olive(3.76,3.81,4.47,3.70);olive(4.25,7.47,4.95,4.30);olive(-4.3,-4.40,4.14,4.2);olive(5.65,-4.39,3.83,3.75);
 const leavesMaterials=[0,1].map(n=>material(n?'#d4d7b8':'#d5d9bb',.86,{map:read('olive-leaves-'+n),side:T.DoubleSide,alphaTest:.47}));
 function batch(arr,cast){
  for(let j=0;j<2;j++){
   const ary=arr.filter((_,i)=>i%2===j),m=new T.InstancedMesh(spray,leavesMaterials[j],ary.length);m.castShadow=cast;m.receiveShadow=true;group.add(m);
   for(let i=0;i<ary.length;i++){
    const [x,y,z,s,a,b]=ary[i];temp.position.set(x,y,z);temp.rotation.set(b,a,b*.48);temp.scale.set(s,s,s);temp.updateMatrix();m.setMatrixAt(i,temp.matrix);
    m.setColorAt(i,color('#98a07e').lerp(color('#e3dcb1'),rad()));
   }
  }
 }
 // Bake the static branch skeleton into two draw calls, keeping foliage instanced.
 for(const cast of [false,true]){
   const src=group.children.filter(o=>o.isMesh&&o.material===bark&&o.castShadow===cast);
   if(!src.length)continue;
   const users=[],norm=[],uv=[],indices=[],mt=new T.Matrix3(),pt=new T.Vector3(),n0=new T.Vector3();
   for(const m of src){
     m.updateMatrix();mt.getNormalMatrix(m.matrix);const geo=m.geometry,a=geo.attributes,offset=users.length/3;
     for(let i=0;i<a.position.count;i++){
       pt.fromBufferAttribute(a.position,i).applyMatrix4(m.matrix);n0.fromBufferAttribute(a.normal,i).applyMatrix3(mt).normalize();
       users.push(pt.x,pt.y,pt.z);norm.push(n0.x,n0.y,n0.z);uv.push(a.uv.getX(i),a.uv.getY(i));
     }
     for(const j of geo.index.array)indices.push(offset+j);
     group.remove(m);geo.dispose();
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(users,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
   const branches=add(group,g,bark);branches.castShadow=cast;
 }
 batch(foliage,!small);batch(farLeaves,false);
 const low=[];
 for(let i=0;i<(small?390:690);i++){
  const t=i%3, x=t===0?-3.2+rad()*8.0:5.82+rad()*.31, y=.30+rad()*1.85,z=t===0?-2.8+rad()*.31:-1.8+rad()*10.8;
  low.push([x,y,z,.48+rad()*.58,rad()*TAU,(rad()-.5)*1.85]);
 }
 batch(low,false);
 const potted=material('#a46c48',.94);
 for(const [x,z,s] of [[.88,-1.22,.31],[1.60,-.33,.27],[-2.78,4.55,.21],[-2.93,6.04,.18]]){
  const pot=add(group,new T.CylinderGeometry(s,s*.79,s*1.27,14),potted,x,s*.63,z);pot.castShadow=true;
  add(group,new T.CylinderGeometry(s*.93,s*.93,.04,14),loam,x,s*1.24,z);
  const leaves=[];for(let i=0;i<64;i++){const a=rad()*TAU,rr=s*rad();leaves.push([x+rr*Math.cos(a),s*1.3+rad()*s*2,z+rr*Math.sin(a),s*1.35+rad()*.18,rad()*TAU,(rad()-.5)*1.8]);}batch(leaves,false);
 }
 // Red blossoms and a few oranges add depth and small colour accents near the garden.
 const red=material('#ae382b',.79),fruit=material('#cc7338',.63);
 const blossom=new T.InstancedMesh(new T.IcosahedronGeometry(.043,1),red,111);group.add(blossom);
 for(let i=0;i<111;i++){let t=rad()*TAU,r=rad()**.55;temp.position.set(1.80+.45*Math.cos(t)*r,.39+rad()*.83,-.93+.49*Math.sin(t)*r);temp.scale.setScalar(.52+rad());temp.rotation.set(rad()*3,rad()*3,rad()*3);temp.updateMatrix();blossom.setMatrixAt(i,temp.matrix);}
 const citrus=new T.InstancedMesh(new T.IcosahedronGeometry(.047,1),fruit,33);group.add(citrus);
 for(let i=0;i<33;i++){temp.position.set(2.35+rad()*1.55,1.1+rad()*1.42,5.7+rad()*3.05);temp.scale.setScalar(.70+rad()*.43);temp.updateMatrix();citrus.setMatrixAt(i,temp.matrix);}
 return {group,weather(wet){clay.roughness=wet?.69:.88;}};
}
