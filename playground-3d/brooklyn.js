import {batchCourtBoxes,courtFinish,cityBlocks,photo,spectators} from './court-detail.js?v=52';
import * as T from './vendor/three.module.min.js';
import {courtPaint} from './court-paint.js?v=51';

// Brooklyn Bridge Park, Pier 2 — procedural set built from the user's reference photos:
// dark asphalt half court with a painted key, lawn strip, concrete waterfront with teal railings,
// the East River, Lower Manhattan across the water (One WTC, setback towers, a gothic crown),
// the Brooklyn Bridge to the north and the Pier 2 steel canopy beside the court.
// Distances are compressed (camera far plane) but angular sizes follow the real view.
const TAU=Math.PI*2;
export function createBrooklyn(parent,{small=false}={}){
 const group=new T.Group();group.name='Brooklyn Bridge Park';parent.add(group);
 let seed=40721;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const M=(color,roughness=.85,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
 const mesh=(geo,mat,x=0,y=0,z=0,p=group)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);return o;};
 const box=(mat,w,h,d,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
 const canvas=(w,h,draw,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;};
 const noise=(g,w,h,base,spread,specks=0)=>{const im=g.createImageData(w,h);
  for(let i=0;i<im.data.length;i+=4){const n=rand(),s=rand(),x=i/4%w,y=(i/4/w)|0;
   const v=base+(n-.5)*spread+Math.sin(x*.05+y*.017)*3+(s>1-specks?28:s<specks?-24:0);
   im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;}
  g.putImageData(im,0,0);};

 // ---------- Ground: asphalt, court, key, lines ----------
 const asphaltTex=canvas(512,512,(g,w,h)=>{noise(g,w,h,150,60,.02);
  for(let i=0;i<90;i++){g.fillStyle=i%2?'#00000014':'#ffffff10';g.beginPath();g.ellipse(rand()*w,rand()*h,4+rand()*30,3+rand()*18,rand()*TAU,0,TAU);g.fill();}});
 asphaltTex.repeat.set(14,12);
 const asphalt=M('#3a3d41',.9,{map:asphaltTex});
 const ground=mesh(new T.PlaneGeometry(70,60),asphalt,0,-.02,8);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
 const courtTex=asphaltTex.clone();courtTex.repeat.set(4,4);courtTex.needsUpdate=true;
 const court=mesh(new T.PlaneGeometry(16.2,17),M('#2f3236',.86,{map:courtTex}),0,-.014,5.05);court.rotation.x=-Math.PI/2;court.receiveShadow=true;
 const {bounds,lane,free,three}=courtPaint;
 const X=(x,w)=>(x+7.5)*w/15,Z=(z,h)=>(z+2.9)*h/15.9;
 // Key: white shape tinted by the material, so the surface menu recolours it (salmon / sky blue / orange…).
 const keyTex=canvas(512,544,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(X(-lane.side,w),Z(bounds.far,h),X(lane.side,w)-X(-lane.side,w),Z(lane.end,h)-Z(bounds.far,h));
  g.globalCompositeOperation='destination-out';for(let i=0;i<9000;i++){g.fillStyle='rgba(0,0,0,'+rand()*.35+')';g.fillRect(rand()*w,rand()*h,rand()*2+.3,rand()*2+.3);}});
 const keyMat=M('#d88d7d',.82,{map:keyTex,transparent:true,alphaTest:.08,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 const key=mesh(new T.PlaneGeometry(15,15.9),keyMat,0,-.009,5.05);key.rotation.x=-Math.PI/2;key.receiveShadow=true;
 const lineTex=canvas(1024,1088,(g,w,h)=>{
  g.strokeStyle='#ecebe3';g.lineWidth=4.6;g.lineJoin='round';
  g.strokeRect(X(-bounds.side,w),Z(bounds.far,h),X(bounds.side,w)-X(-bounds.side,w),Z(bounds.near,h)-Z(bounds.far,h));
  g.strokeRect(X(-lane.side,w),Z(bounds.far,h),X(lane.side,w)-X(-lane.side,w),Z(lane.end,h)-Z(bounds.far,h));
  const a=(x,z,r,s,e)=>{g.beginPath();g.ellipse(X(x,w),Z(z,h),w*r/15,h*r/15.9,0,s,e);g.stroke();};
  a(free.x,free.z,free.r,0,TAU);
  g.beginPath();g.moveTo(X(three.side,w),Z(bounds.far,h));g.lineTo(X(three.side,w),Z(three.join,h));
  g.ellipse(X(three.x,w),Z(three.z,h),w*three.r/15,h*three.r/15.9,0,three.start,three.end);g.lineTo(X(-three.side,w),Z(bounds.far,h));g.stroke();
  a(0,12.95,1.82,Math.PI,TAU);
  g.globalCompositeOperation='destination-out';for(let i=0;i<26000;i++){g.fillStyle='rgba(0,0,0,'+rand()*.3+')';g.fillRect(rand()*w,rand()*h,rand()*2.4+.2,rand()*2+.2);}});
 const lines=mesh(new T.PlaneGeometry(15,15.9),M('#ffffff',.8,{map:lineTex,transparent:true,alphaTest:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),0,-.006,5.05);
 lines.rotation.x=-Math.PI/2;lines.receiveShadow=true;

 // ---------- Lawn and waterfront edge ----------
 const grassTex=canvas(256,256,(g,w,h)=>{const im=g.createImageData(w,h);
  for(let i=0;i<im.data.length;i+=4){const n=rand();im.data[i]=70+n*40;im.data[i+1]=118+n*52;im.data[i+2]=48+n*26;im.data[i+3]=255;}g.putImageData(im,0,0);
  for(let i=0;i<500;i++){g.strokeStyle=i%2?'#8fbf5a40':'#2e561e40';g.beginPath();const x=rand()*w,y=rand()*h;g.moveTo(x,y);g.lineTo(x+(rand()-.5)*3,y-3-rand()*5);g.stroke();}});
 grassTex.repeat.set(60,5);
 const lawn=mesh(new T.PlaneGeometry(140,9.4),M('#6f8f4a',.95,{map:grassTex}),0,-.012,-9.9);lawn.rotation.x=-Math.PI/2;lawn.receiveShadow=true;
 const concreteTex=canvas(256,256,(g,w,h)=>noise(g,w,h,175,34,.015));concreteTex.repeat.set(30,1);
 const concrete=M('#b9b5ad',.92,{map:concreteTex});
 box(concrete,140,.12,.32,0,.03,-5.2).receiveShadow=true; // curb asphalt/lawn
 const wall=box(concrete,140,.82,.5,0,.41,-14.85);wall.castShadow=wall.receiveShadow=true;
 const teal=M('#6fc6c4',.48,{metalness:.35});
 const pylon=new T.BoxGeometry(.95,1.55,.95),post=new T.BoxGeometry(.075,3.05,.075);
 const nP=Math.floor(140/7.2),nPost=Math.floor(140/2.4);
 const pylons=new T.InstancedMesh(pylon,concrete,nP),posts=new T.InstancedMesh(post,teal,nPost);
 const dm=new T.Object3D();
 for(let i=0;i<nP;i++){dm.position.set(-70+3.6+i*7.2,.78,-14.85);dm.updateMatrix();pylons.setMatrixAt(i,dm.matrix);}
 for(let i=0;i<nPost;i++){dm.position.set(-70+1.2+i*2.4,1.52,-14.62);dm.updateMatrix();posts.setMatrixAt(i,dm.matrix);}
 pylons.castShadow=posts.castShadow=true;group.add(pylons,posts);
 for(const y of [1.05,3.0])box(teal,140,.06,.06,0,y,-14.62);
 // A few benches and the concrete seating blocks along the lawn.
 const wood=M('#7a5b40',.8),metal=M('#55595c',.5,{metalness:.6});
 for(const x of [-16,-9.5,10.5,17]){box(wood,2.2,.06,.5,x,.46,-12.9).castShadow=true;box(wood,2.2,.5,.06,x,.74,-13.12);box(metal,.06,.46,.45,x-.95,.23,-12.9);box(metal,.06,.46,.45,x+.95,.23,-12.9);}

 // ---------- East River ----------
 const ripple=canvas(256,256,(g,w,h)=>{const im=g.createImageData(w,h);
  const f=(x,y)=>Math.sin(x*.21+Math.sin(y*.07)*2)+Math.sin(y*.33+x*.05)*.7+Math.sin((x+y)*.12)*.5;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=f(x+1,y)-f(x-1,y),dy=f(x,y+1)-f(x,y-1),i=(y*w+x)*4;
   im.data[i]=128+dx*40+(rand()-.5)*14;im.data[i+1]=128+dy*40+(rand()-.5)*14;im.data[i+2]=255;im.data[i+3]=255;}
  g.putImageData(im,0,0);},false);
 ripple.repeat.set(90,40);
 const waterMat=M('#1d3540',.14,{metalness:.05,normalMap:ripple,normalScale:new T.Vector2(.42,.42),envMapIntensity:1.25});
 const water=mesh(new T.PlaneGeometry(520,170),waterMat,0,-1.1,-100);water.rotation.x=-Math.PI/2;

 // ---------- Lower Manhattan ----------
 // Facades: one tile = 4 m × 4 m of curtain wall; night copies keep a random set of lit offices.
 const facade=(kind)=>{
  const day=canvas(128,128,(g,w,h)=>{
   const P={glass:['#46616f','#1e2d36','#86a2b0'],dark:['#1f2a31','#0e1519','#3c4f5b'],stone:['#978a76','#2f2f31','#b9ab93'],brick:['#74493a','#2b2220','#93624f'],green:['#3d6461','#182c2c','#6f9b95']}[kind];
   g.fillStyle=P[0];g.fillRect(0,0,w,h);
   const cols=kind==='stone'||kind==='brick'?4:8,rows=kind==='stone'||kind==='brick'?4:6;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x=c*w/cols,y=r*h/rows,pw=w/cols,ph=h/rows;
    if(kind==='stone'||kind==='brick'){g.fillStyle=P[1];g.fillRect(x+pw*.22,y+ph*.2,pw*.56,ph*.6);}
    else{const t=rand();g.fillStyle=t<.5?P[1]:P[2]+'';g.globalAlpha=.25+t*.35;g.fillRect(x,y,pw,ph);g.globalAlpha=1;g.fillStyle='#0d14188a';g.fillRect(x,y,1.2,ph);g.fillRect(x,y,pw,1);}
   }
   if(kind!=='stone'&&kind!=='brick'){const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#ffffff22');gr.addColorStop(.5,'#ffffff00');gr.addColorStop(1,'#ffffff18');g.fillStyle=gr;g.fillRect(0,0,w,h);}
  });
  const night=canvas(128,128,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);
   const cols=kind==='stone'||kind==='brick'?4:8,rows=kind==='stone'||kind==='brick'?4:6;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(rand()<.24){const x=c*w/cols,y=r*h/rows,pw=w/cols,ph=h/rows;
    g.fillStyle=rand()<.75?'#ffd9a0':'#cfe6ff';g.globalAlpha=.45+rand()*.55;g.fillRect(x+pw*.18,y+ph*.18,pw*.64,ph*.64);g.globalAlpha=1;}}
  });
  return {day,night};
 };
 const kinds=['glass','dark','stone','brick','green'];
 const winMats=[];
 const skyMat={};
 for(const k of kinds){const f=facade(k);
  if(k==='brick')f.day=photo('facade');
  const m=M('#ffffff',k==='glass'||k==='dark'||k==='green'?.3:.86,{map:f.day,emissiveMap:f.night,emissive:new T.Color('#ffffff'),emissiveIntensity:0,metalness:k==='glass'||k==='dark'||k==='green'?.28:0,envMapIntensity:.9});
  skyMat[k]=m;winMats.push(m);}
 const roofMat=M('#3b3f44',.9);
 // Box with UVs in metres (1 tile = 4 m), so every tower shares one material per facade kind.
 function tower(kind,w,h,d,x,y0,z,p=group){
  const g=new T.BoxGeometry(w,h,d),uv=g.getAttribute('uv');
  const span=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*span[f][0]/(kind==="brick"?14:10),uv.getY(i)*span[f][1]/(kind==="brick"?15:13));}
  const o=mesh(g,[skyMat[kind],skyMat[kind],roofMat,roofMat,skyMat[kind],skyMat[kind]],x,y0+h/2,z,p);return o;
 }
 const city=new T.Group();city.name='Lower Manhattan';group.add(city);
 // Built at true-ish proportions, then shrunk and pushed back so its angular size matches the photos.
 city.scale.setScalar(.64);city.position.z=-62;
 // Far shore: seawall, FDR Drive viaduct, piers.
 const shoreMat=M('#8d8a84',.9);
 box(shoreMat,520,2.4,8,0,.1,-124,city);
 const quay=M('#55585b',.8);
 box(quay,520,.9,5,0,6.2,-122.5,city);
 for(let x=-250;x<=250;x+=9)box(quay,.7,5.6,.7,x,3,-122.5,city);
 for(const x of [-70,-38,8,52])box(shoreMat,9,1.4,16,x,.1,-113,city);
 // Dense downtown massing: taller toward the Financial District, lower toward the edges.
 for(let i=0;i<120;i++){
  const x=-150+rand()*300,z=-130-rand()*28,core=Math.exp(-Math.pow((x+15)/70,2));
  const h=14+rand()*22+core*(28+rand()*42),w=7+rand()*11,d=7+rand()*10;
  const kind=kinds[(rand()*kinds.length)|0];
  tower(kind,w,h,d,x,0,z,city);
  if(rand()<.35){const k2=rand()<.5?kind:kinds[(rand()*kinds.length)|0];tower(k2,w*.62,h*.25+rand()*12,d*.62,x,h,z,city);}
  if(rand()<.2)box(roofMat,w*.3,2.2,d*.3,x,h+1.1,z,city);
 }
 // One World Trade Center: square base, chamfered tapering shaft, spire.
 const owtc=new T.Group();owtc.position.set(-34,0,-150);city.add(owtc);
 tower('glass',16,14,16,0,0,0,owtc);
 const shaftGeo=new T.CylinderGeometry(6.2,11.3,96,4,1);shaftGeo.rotateY(Math.PI/4);
 const shaft=mesh(shaftGeo,M('#9fbccb',.12,{metalness:.75,envMapIntensity:1.8,emissive:new T.Color('#c9dcff'),emissiveIntensity:0}),0,62,0,owtc);
 const shaftB=mesh(shaftGeo.clone(),shaft.material,0,62,0,owtc);shaftB.rotation.y=Math.PI/4;shaftB.scale.set(.93,1,.93);
 box(roofMat,9,3,9,0,111.5,0,owtc);
 const spireMat=M('#d9dde0',.4,{metalness:.8,emissive:new T.Color('#ffffff'),emissiveIntensity:0});
 mesh(new T.CylinderGeometry(.22,.5,36,8),spireMat,0,131,0,owtc);
 // Setback "wedding cake" tower (left of One WTC in the reference).
 const zig=new T.Group();zig.position.set(-62,0,-132);city.add(zig);
 let zy=0;[[22,30,18],[18,10,15],[15,9,12],[12,8,9.5],[9,7,7],[6,6,5],[3.6,5,3]].forEach(([w,h,d])=>{tower('stone',w,h,d,0,zy,0,zig);zy+=h;});
 // Gothic crown tower (Woolworth-like) and a slender glass needle.
 const goth=new T.Group();goth.position.set(16,0,-146);city.add(goth);
 tower('stone',24,38,15,0,0,0,goth);tower('stone',11,26,11,0,38,0,goth);tower('stone',8,8,8,0,64,0,goth);
 const crown=mesh(new T.ConeGeometry(5.9,13,4),M('#6f7b6a',.6,{metalness:.35}),0,78.5,0,goth);crown.rotation.y=Math.PI/4;
 tower('dark',11,82,11,40,0,-138,city);tower('green',13,70,12,-8,0,-136,city);tower('glass',10,88,10,62,0,-152,city);
 // Construction crane on one site (reference photo).
 const craneMat=M('#c4572e',.6);box(craneMat,1,74,1,28,0+37,-128,city);box(craneMat,26,1,1,36,74,-128,city);
 // Aviation warning lights.
 const beaconMat=new T.MeshBasicMaterial({color:'#ff3b2a'});const beacons=[];
 for(const [x,y,z] of [[-34,149,-150],[40,82.5,-138],[62,88.5,-152],[-8,70.5,-136]]){const b=mesh(new T.SphereGeometry(.45,8,6),beaconMat,x,y,z,city);beacons.push(b);}

 // ---------- Brooklyn Bridge (north = +x, crossing the river) ----------
 const bridge=new T.Group();bridge.name='Brooklyn Bridge';group.add(bridge);
 const stoneTex=canvas(128,128,(g,w,h)=>{noise(g,w,h,170,40,.02);g.strokeStyle='#5d4c3c55';g.lineWidth=1;for(let y=0;y<h;y+=10){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=(y/10%2)*12;x<w;x+=24){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+10);g.stroke();}}});
 stoneTex.repeat.set(2,6);
 const stone=M('#b09a80',.9,{map:stoneTex});
 const BX=82,deckY=12.5,towersZ=[-34,-104];
 const deck=box(M('#3e3b38',.8),17,1.6,190,BX,deckY,-62,bridge);deck.castShadow=true;
 box(M('#6b5b4c',.8),17.4,.5,190,BX,deckY+1.4,-62,bridge);
 for(const tz of towersZ){
  for(const [dx,w] of [[-7.4,3.4],[0,2.6],[7.4,3.4]])box(stone,w,46,7.5,BX+dx,23,tz,bridge);
  box(stone,18.2,9,7.5,BX,41.5,tz,bridge);box(stone,18.8,1.2,8,BX,46.6,tz,bridge);
  for(const dx of [-3.7,3.7]){const arch=mesh(new T.CylinderGeometry(2.3,2.3,7.6,16,1,false,0,Math.PI),stone,BX+dx,37,tz,bridge);arch.rotation.set(Math.PI/2,0,Math.PI/2);arch.rotation.order='YXZ';arch.rotation.set(-Math.PI/2,Math.PI/2,0);}
  box(stone,20,4,10,BX,-.2,tz,bridge);
 }
 box(stone,26,18,18,BX,8,12,bridge);box(stone,26,18,18,BX,8,-136,bridge);
 const cablePts=[],hang=[];
 const tTop=46,[zA,zB]=towersZ;
 const cat=(z)=>{ // main span sags between towers; side spans drop to the anchorages
  if(z<=zA&&z>=zB){const t=(z-zA)/(zB-zA);return tTop-(tTop-deckY-3)*4*t*(1-t);}
  if(z>zA){const t=(z-zA)/(12-zA);return tTop-(tTop-deckY-6)*Math.pow(t,1.25)*.98;}
  const t=(zB-z)/(zB+136);return tTop-(tTop-deckY-6)*Math.pow(t,1.25)*.98;};
 for(const dx of [-7.6,-2.5,2.5,7.6]){
  let prev=null;for(let z=12;z>=-136;z-=2){const y=cat(z);if(prev)cablePts.push(BX+dx,prev[1],prev[0],BX+dx,y,z);prev=[z,y];
   if(z%4===0&&y>deckY+2.4)hang.push(BX+dx,y,z,BX+dx,deckY+1.6,z);}
 }
 for(const tz of towersZ)for(const dx of [-7.6,7.6])for(let k=1;k<=7;k++)for(const s of [1,-1]){const z=tz+s*k*5.2;hang.push(BX+dx,tTop-2,tz,BX+dx,deckY+1.6,z);}
 const lineSet=(arr,color,op)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(arr,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color,transparent:true,opacity:op}));bridge.add(l);return l;};
 const cableLines=lineSet(cablePts,'#2d2b29',.95),hangLines=lineSet(hang,'#3a3734',.6);
 const bridgeLights=[];
 for(let z=6;z>=-130;z-=11)for(const dx of [-8.4,8.4]){const b=mesh(new T.SphereGeometry(.28,6,4),new T.MeshBasicMaterial({color:'#ffd9a2',transparent:true,opacity:0}),BX+dx,deckY+2.2,z,bridge);bridgeLights.push(b);}

 // ---------- Pier 2 canopy (east side of the court) ----------
 const pier=new T.Group();pier.name='Pier 2 canopy';group.add(pier);
 const steel=M('#a9adb0',.45,{metalness:.65}),roofBlue=M('#4f93c9',.55,{metalness:.25}),under=M('#c9ced2',.6,{metalness:.3});
 const px0=12.5,px1=40,pz0=-8,pz1=26,roofY=8.6;
 for(let x=px0;x<=px1;x+=9)for(let z=pz0;z<=pz1;z+=8.5){
  const c=box(concrete,.75,roofY-.4,.75,x,(roofY-.4)/2,z,pier);c.castShadow=true;}
 for(let z=pz0;z<=pz1;z+=8.5){const t=box(steel,px1-px0+3,.55,.35,(px0+px1)/2,roofY-.2,z,pier);t.castShadow=true;
  for(let x=px0;x<px1;x+=3){const d=box(steel,.12,1.1,.12,x+1.5,roofY-.75,z,pier);d.rotation.z=.6*(x%6?1:-1);}}
 const roof=box(under,px1-px0+4,.25,pz1-pz0+5,(px0+px1)/2,roofY+.2,(pz0+pz1)/2,pier);roof.castShadow=true;
 box(roofBlue,px1-px0+4.4,.7,.3,(px0+px1)/2,roofY+.1,pz0-2.5,pier);box(roofBlue,.3,.7,pz1-pz0+5.4,px0-2,roofY+.1,(pz0+pz1)/2,pier);
 const solar=M('#1b2431',.25,{metalness:.5});
 for(let x=px0;x<px1;x+=2.2)box(solar,2,.06,pz1-pz0+3,x+1.1,roofY+.42,(pz0+pz1)/2,pier);
 const pierFloor=mesh(new T.PlaneGeometry(px1-px0+4,pz1-pz0+5),M('#3d4247',.88,{map:courtTex}),(px0+px1)/2,-.013,(pz0+pz1)/2,pier);pierFloor.rotation.x=-Math.PI/2;pierFloor.receiveShadow=true;
 // Under-canopy fixtures glow at night.
 const fixMat=M('#222',.5,{emissive:new T.Color('#fff1d8'),emissiveIntensity:0});
 for(let x=px0+4.5;x<px1;x+=9)for(let z=pz0+4;z<pz1;z+=8.5)box(fixMat,1.4,.08,.35,x,roofY-.48,z,pier);
 // A covered court with its own hoop under the shed.
 const black=M('#26292b',.6,{metalness:.4});
 box(black,.2,3.3,.2,26,1.65,-5.2,pier).castShadow=true;box(black,.16,.16,1.2,26,3.15,-4.6,pier);
 box(M('#e8ecef',.4,{transparent:true,opacity:.55}),1.8,1.05,.04,26,3.45,-4.0,pier);
 mesh(new T.TorusGeometry(.23,.012,6,20),M('#b33a2c',.4),26,3.05,-3.7,pier).rotation.x=Math.PI/2;
 // Teal fence along the shed edge (photo 2).
 for(let z=pz0;z<=pz1;z+=2.4)box(teal,.06,2.6,.06,px0-3.2,1.3,z,pier);
 for(const y of [.2,2.58])box(teal,.05,.05,pz1-pz0,px0-3.2,y,(pz0+pz1)/2,pier);

 // ---------- Floodlight masts (galvanized, multi-arm, photo 3) ----------
 const galv=M('#9aa0a4',.42,{metalness:.7}),headMat=M('#202224',.4,{emissive:new T.Color('#ffe8c4'),emissiveIntensity:0});
 const masts=[[-9.2,-4.2],[9.2,-4.2],[-9.2,13.4],[9.2,13.4]];
 for(const [x,z] of masts){
  const m=mesh(new T.CylinderGeometry(.09,.14,9,10),galv,x,4.5,z);m.castShadow=true;
  const s=-Math.sign(x);
  for(const [h,len] of [[7.6,1.6],[8.6,1.1]]){const a=box(galv,len,.08,.08,x+s*len/2,h,z);a.castShadow=true;
   const head=box(headMat,.55,.22,.4,x+s*len,h-.1,z);head.rotation.z=s*.35;}
  box(galv,.3,.3,.3,x,9,z);
 }
 // Lamps of the light poles sit at these points (scene.js aims the night PointLights here).
 const lampSpots=[new T.Vector3(-8.3,8.2,4.6),new T.Vector3(8.3,8.2,4.6)];

 // ---------- Brooklyn side behind the player: trees and low-rise ----------
 const treeAtlas=photo('brooklyn-trees');
 const treeMaterial=new T.MeshLambertMaterial({map:treeAtlas,alphaTest:.39,side:T.DoubleSide});
 const treeTime={value:0};
 treeMaterial.onBeforeCompile=shader=>{
  shader.uniforms.treeTime=treeTime;
  shader.vertexShader='uniform float treeTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float gust=sin(treeTime*1.25+instanceMatrix[3].x*.66);
   transformed.x+=.018*gust*position.y*position.y;
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   normal=normalize(normal*.36+mat3(viewMatrix)*vec3(0.,.75,0.));
  `);
 };
 const treeRows=[[],[],[]];
 for(let i=0;i<26;i++){
  const x=-30+i*2.6+(rand()-.5),z=19+rand()*4;
  if(x>10&&x<14)continue;
  const h=4.4+rand()*1.8;
  treeRows[i%treeRows.length].push({x,z,h,yaw:rand()*Math.PI,width:.91+rand()*.18});
 }
 treeRows.forEach((trees,species)=>{
  const geometry=new T.PlaneGeometry(384/512,1,1,5);
  geometry.translate(0,.5,0);
  const uv=geometry.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setX(i,(species+uv.getX(i))/treeRows.length);
  const batch=new T.InstancedMesh(geometry,treeMaterial,trees.length*2);
  batch.name='Brooklyn park · image trees';
  batch.castShadow=true;
  const transform=new T.Object3D();
  trees.forEach(({x,z,h,yaw,width},i)=>{
   transform.position.set(x,-.01,z);
   transform.scale.set(h*width,h,1);
   for(let panel=0;panel<2;panel++){
    transform.rotation.y=yaw+panel*Math.PI/2;
    transform.updateMatrix();
    batch.setMatrixAt(i*2+panel,transform.matrix);
   }
  });
  group.add(batch);
 });
 for(let i=0;i<16;i++){const x=-80+i*10+rand()*4,h=10+rand()*16;tower(rand()<.6?'brick':'stone',8+rand()*4,h,10+rand()*6,x,0,48+rand()*18);}

 cityBlocks(city);cityBlocks(group);
 spectators(group,[[-6,-4.4,2,1.82,.35],[-5.24,-4.32,1,1.73,.19],[5.31,-4.6,0,1.91,-.25],[8.85,3.8,3,1.85,-1.25]]);
 court.material.color.set('#666364');asphalt.color.set('#575859');
 court.material.userData.tileScale='0.76,0.72';
 for(const parent of [group,city,bridge,pier])batchCourtBoxes(parent);
 courtFinish(court.material,small);
 function surfaceWeather(rain){
  asphalt.roughness=rain?.61:.90;
  court.material.roughness=rain?.51:.86;
  pierFloor.material.roughness=rain?.66:.88;
  keyMat.roughness=rain?.48:.82;
  lines.material.roughness=rain?.53:.80;
 }
 // ---------- Animation and time-of-day ----------
 let nightK=0;
 function setSky(S){
  // Offices and the bridge necklace switch on through dusk, fully at night.
  const dusk=Math.min(1,Math.max(0,(-S.elev+2)/9));nightK=dusk;
  for(const m of winMats)m.emissiveIntensity=dusk*.3;
  shaft.material.emissiveIntensity=dusk*.06;spireMat.emissiveIntensity=dusk*1.6;
  headMat.emissiveIntensity=dusk*7;fixMat.emissiveIntensity=dusk*4;
  for(const b of bridgeLights)b.material.opacity=dusk;
  cableLines.material.color.setRGB(.18+dusk*.25,.17+dusk*.2,.16+dusk*.1);
 }
 function update(t){
  treeTime.value=t;
  ripple.offset.set(t*.006,t*.011);
  const blink=(Math.sin(t*2.2)>.6?1:.15);for(const b of beacons)b.visible=blink>.5||nightK<.2;
 }
 return {group,setSky,surfaceWeather,update,lampSpots,keyMaterial:keyMat};
}
