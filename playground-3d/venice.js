import * as T from './vendor/three.module.min.js';

const TAU=2*Math.PI;
export function beachAsphalt(){
 const c=document.createElement('canvas');c.width=c.height=768;
 const ctx=c.getContext('2d'),n=c.width,px=ctx.createImageData(n,n);
 let seed=86603;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const t=(y*n+x)*4,r=rand(), wobble=Math.sin(x*.018+Math.cos(y*.013))*4+Math.sin(y*.025+x*.011)*6+Math.cos(y*.041-x*.014)*3;
  const g=177+wobble+(r-.5)*43+(r>.985?25:r<.016?-25:0);
  px.data[t]=g+9;px.data[t+1]=g+4;px.data[t+2]=g;px.data[t+3]=255;
 }
 ctx.putImageData(px,0,0);
 // Irregular local aggregate damage and old patch seams, not a periodic grid.
 for(let i=0;i<380;i++){
  const x=rand()*n,y=rand()*n,r=1.5+rand()**3*37,a=rand()*TAU;
  ctx.fillStyle=i%3?'#3b362e18':'#d7bda730';ctx.beginPath();
  for(let j=0;j<12;j++){const v=a+j*TAU/12,k=r*(.48+rand()*.65),xx=x+Math.sin(v)*k,yy=y+Math.cos(v)*k*.68;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}
  ctx.closePath();ctx.fill();
 }
 for(let i=0;i<67;i++){
  const x=rand()*n,y=rand()*n,length=13+rand()**2*142,theta=rand()*TAU;
  let xx=x,yy=y;
  ctx.strokeStyle=i%3?'#302820a8':'#e2cbab4e';ctx.lineWidth=.32+rand()*1.23;ctx.beginPath();ctx.moveTo(x,y);
  for(let j=1;j<=9;j++){
   xx=x+Math.cos(theta)*j*length/9+(rand()-.5)*8;yy=y+Math.sin(theta)*j*length/9+(rand()-.5)*7;
   ctx.lineTo(xx,yy);
   if(j===4||j===7){ctx.lineTo(xx+5-Math.sin(theta)*(4+rand()*9),yy+Math.cos(theta)*(2+rand()*10));ctx.moveTo(xx,yy);}
  }
  ctx.stroke();
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
export function createVenice(parent){
 const group=new T.Group();group.name='Venice Beach';parent.add(group);
 const M=(color,roughness=.9,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
 const place=(geo,mat,x,y,z)=>{let o=new T.Mesh(geo,mat);o.position.set(x,y,z);group.add(o);return o};
 const box=(mat,w,h,d,x,y,z)=>place(new T.BoxGeometry(w,h,d),mat,x,y,z);
 const texLoad=(file,srgb,rep)=>{const t=new T.TextureLoader().load(file);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=8;return t;};
 const sandMap=texLoad('./venice/sand.webp?v=34',true,1),sandNormal=texLoad('./venice/sand-normal.webp?v=34',false,1);
 const sand=M('#e8dccb',.97,{map:sandMap,normalMap:sandNormal,normalScale:new T.Vector2(.9,.9)});
 // World-space UVs: one ChatGPT sand tile every 3.2 m on any plane size.
 const worldUV=(geo,w,h,tile)=>{const uv=geo.getAttribute('uv');for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/tile,uv.getY(i)*h/tile);return geo;};
 const sandGround=place(worldUV(new T.PlaneGeometry(230,110),230,110,3.2),sand,0,-.015,21);
 sandGround.rotation.x=-Math.PI/2;sandGround.receiveShadow=true;
 const beach=place(worldUV(new T.PlaneGeometry(230,76),230,76,3.2),sand,0,-.017,-39);
 beach.rotation.x=-Math.PI/2;beach.receiveShadow=true;
 const walk=M('#bcae9f',.88);
 const prom=box(walk,70,.024,3.8,0,-.009,-6.32);prom.receiveShadow=true;
 const trim=M('#877765'),rail=M('#66635a',.54,{metalness:.40});
 const seats=M('#aaa193',.54,{metalness:.57}), cotton=['#969990','#89653d','#7c3528','#324852','#c6b3a5','#c6a24e','#353a56'].map(c=>M(c));
 const cover=M('#25282c',.76),socks=M('#cdbdaf');
 for(let i=-13;i<=13;i++)box(rail,.072,.69,.072,i*2,.34,-8.22);
 for(const y of [.23,.65])box(rail,52,.042,.044,0,y,-8.22);
 box(trim,52,.08,.23,0,.033,-8.27).receiveShadow=true;
 const beachHut=M('#dbcbb1',.84),roof=M('#695f55'),hutGlass=M('#39515c',.30),beams=M('#7b6d59');
 const hx=18.4,hz=-21.4;
 const hut=(mat,w,h,d,x,y,z)=>{const o=box(mat,w,h,d,hx+x,y,hz+z);o.castShadow=o.receiveShadow=true;return o;};
 hut(beams,4.0,.17,3.2,0,1.34,0);
 hut(beachHut,2.95,1.47,2.17,0,2.17,0);
 hut(roof,3.65,.16,2.78,0,2.95,-.03);
 hut(hutGlass,1.39,.55,.033,0,2.33,1.09);
 hut(hutGlass,.033,.55,1.16,-1.487,2.33,0);
 for(const x of [-1.57,1.57])for(const z of [-1.15,1.15]){
  hut(beams,.13,1.42,.13,x,.69,z).rotation.z=x*.087;
  hut(beams,.06,.92,.065,x,1.8,z);
 }
 for(const xx of [-1.57,1.57])hut(beams,.065,.09,2.36,xx,2.16,0);
 for(let i=0;i<10;i++)hut(beams,1.0,.066,.38,-1.28,.12+i*.122,4.65-i*.295);
 // A distant slice of the pier, deliberately atmospheric rather than a backdrop.
 const pier=M('#857373',.87);
 box(pier,57,.48,5.6,-71,3.32,-49);
 for(let i=0;i<16;i++)for(const z of [-51.4,-46.6])box(pier,.39,3.59,.48,-44-i*3.59,1.54,z);
 for(const z of [-51.8,-46.2])box(pier,57,.46,.12,-71,3.78,z);
 for(let i=0;i<7;i++)box(hutGlass,3.2,1.6+i%3*.65,2.8,-53-i*5.5,4.18,-49);
 const seaUniforms={elapsed:{value:0},bright:{value:1},sun:{value:new T.Vector3(0,.2,-1)},sunCol:{value:new T.Color(1,.6,.3)},skyCol:{value:new T.Color(1,1,1)},horizon:{value:new T.Color(.5,.5,.5)}};
 const seaMat=new T.ShaderMaterial({uniforms:seaUniforms,vertexShader:`varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`
 uniform float elapsed,bright; uniform vec3 sun,sunCol,skyCol,horizon; varying vec3 world;
 void main(){
  float d=distance(world,cameraPosition), z=-world.z;
  float wobble=sin(world.x*.21+z*.10)*.45+sin(world.x*.07-z*.3)*.51;
  float wave=z*1.25+wobble-elapsed*.87;
  float light=sin(z*.42+world.x*.09-elapsed*.93)*.4+sin(wave*2.9)*.26+sin(z*8.15+sin(world.x*.51)*1.3-elapsed*1.45)*.15;
  float calm=smoothstep(14.,118.,d),shore=smoothstep(13.,31.,z)*(1.-smoothstep(66.,108.,z));
  float foam=pow(max(0.,sin(wave)),18.)*shore*(.3+.38*pow(max(0.,sin(world.x*.31+wave*.6)),3.));
  vec3 water=mix(vec3(.109,.245,.313),vec3(.243,.378,.405),light*.49+.5);
  water=mix(water,vec3(.43,.50,.53),calm*.64);
  vec2 flatDir=normalize(world.xz-cameraPosition.xz),sd=normalize(sun.xz);
  float glare=pow(max(0.,dot(flatDir,sd)),47.)*(.23+pow(max(0.,sin(z*6.6+wobble+elapsed*.88)*sin(world.x*3.1+wobble)),2.8)*1.26);
  // Lit by the hour: body colour under the sky ambient, horizon reflection at grazing angles, sun glitter in its own colour.
  vec3 body=water*skyCol*bright+vec3(.54,.55,.54)*foam*bright;
  float fres=.18+.55*calm;
  water=mix(body,horizon*.9,fres)+sunCol*glare*shore*2.2;
  gl_FragColor=vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 const sea=place(new T.PlaneGeometry(480,240),seaMat,0,-.011,-144);
 sea.rotation.x=-Math.PI/2;


 // Chaise, clothes and spectators built as instanced solids, rather than a flat crowd card.
 const ball=new T.SphereGeometry(1,13,9),cyl=new T.CylinderGeometry(.8,1,1,10);
 const obj=new T.Object3D(),axis=new T.Vector3(0,1,0),A=new T.Vector3(),B=new T.Vector3();
 const batches=new Map();
 function inst(geo,mat){
  const key=geo.uuid+mat.uuid; if(!batches.has(key))batches.set(key,{geo,mat,list:[]});
  batches.get(key).list.push(obj.matrix.clone());
 }
 function ell(mat,x,y,z,rx,ry,rz){obj.position.set(x,y,z);obj.rotation.set(0,0,0);obj.scale.set(rx,ry,rz);obj.updateMatrix();inst(ball,mat);}
 function segment(geo,mat,from,to,r1,r2=r1){
  A.set(...from);B.set(...to);obj.position.copy(A).lerp(B,.5);B.sub(A);
  obj.scale.set(r1,B.length(),r2);obj.quaternion.setFromUnitVectors(axis,B.normalize());obj.updateMatrix();inst(geo,mat);
 }
 const cornice=M('#353537',.78), wall=M('#25272b',1);
 const muralTex=new T.TextureLoader().load('./venice/mamba-wall.webp?v=34');muralTex.colorSpace=T.SRGBColorSpace;muralTex.anisotropy=4;
 const mural = M('#dddddc',1,{map:muralTex});
 const muralWall=new T.Group();muralWall.position.set(-10.14,0,.9);muralWall.rotation.y=1.31;group.add(muralWall);
 const muralPart=(geo,mat,x,y,z)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);muralWall.add(o);return o;};
 const panel=muralPart(new T.BoxGeometry(9.90,3.61,2.33),wall,0,1.80,0);panel.castShadow=true;panel.receiveShadow=true;
 muralPart(new T.BoxGeometry(10.03,.22,2.48),cornice,0,3.65,0).castShadow=true;
 const flashing=M('#555253',.66,{metalness:.27});
 for(let i=0;i<5;i++)muralPart(new T.BoxGeometry(.016,.01,2.31),flashing,-3.96+i*1.98,3.768,0);
 for(const x of [-4.94,4.94])muralPart(new T.BoxGeometry(.11,3.58,.15),cornice,x,1.79,1.155);
 const painting=muralPart(new T.PlaneGeometry(9.77,3.31),mural,0,1.79,1.172);painting.receiveShadow=true;
 const plinth=muralPart(new T.BoxGeometry(9.94,.13,.11),cornice,0,.081,1.20);plinth.receiveShadow=true;
 const skins=['#936b4f','#b18561','#b98562','#613b2b','#a17355'].map(c=>M(c,.74));
 const hair=M('#312a25',.88);
 const rows=[{x:8.61,y:.43},{x:9.33,y:.78},{x:10.04,y:1.13}];
 for(const row of rows){
  box(seats,.42,.065,9.40,row.x,row.y,10.05).castShadow=true;
  box(rail,.69,.055,9.40,row.x-.23,row.y-.26,10.05).castShadow=true;
  for(let j=0;j<6;j++){
   const z=5.56+j*1.77;
   box(rail,.064,row.y,.052,row.x-.12,row.y*.49,z).castShadow=true;
   box(rail,.064,row.y,.052,row.x+.14,row.y*.49,z).castShadow=true;
   segment(cyl,rail,[row.x-.29,.05,z],[row.x+.20,row.y,z],.035);
  }
 }
 for(const h of [.72,1.23,1.70])box(rail,.049,.043,9.55,10.37,h,10.05);
 for(let i=0;i<8;i++)box(rail,.043,1.75,.056,10.37,.87,5.35+i*1.34).castShadow=true;
 for(let i=0;i<12;i++){
  const row=rows[i%3],z=5.75+i*.76,x=row.x+.08,s=skins[i%skins.length], shirt=cotton[i%cotton.length], y=row.y-.45;
  ell(shirt,x,.86+y,z,.16,.29,.19);ell(s,x-.045,1.25+y,z,.095,.123,.094);ell(hair,x-.026,1.326+y,z,.092,.057,.091);
  for(const sign of [-1,1]){
   const zz=z+sign*.095;
   segment(cyl,cover,[x,.61+y,zz],[x-.38,.48+y,zz],.085);
   segment(cyl,cover,[x-.38,.48+y,zz],[x-.44,.15+y,zz+.016*sign],.060);
   ell(i%3===0?socks:cover,x-.51,.084+y,zz,.12,.055,.061);
   segment(cyl,shirt,[x,.99+y,z+sign*.155],[x-.10,.76+y,z+sign*.205],.052);
   segment(cyl,s,[x-.10,.76+y,z+sign*.205],[x-.31,.59+y,zz+sign*.045],.041);
  }
 }
 for(const [x,z,id] of [[-5,-7.8,1],[-3.4,-7.55,3],[-1.85,-7.88,2],[4.4,-7.85,4],[12,-7.8,1],[14,-7.9,0],[-13,-11.8,4],[12,-13.1,2],[-16,-16,3],[4,-23,2],[6,-24,1],[9,-19.2,1],[22,-18.3,1],[7.95,3.4,4],[11.3,11.3,5],[-8.26,16.3,1]]){
  ell(cotton[id],x,1.16,z,.163,.33,.13);ell(skins[id%skins.length],x,1.63,z,.097,.132,.095);ell(hair,x,1.719,z,.097,.067,.095);
  for(const s of [-1,1]){
   segment(cyl,cover,[x+s*.083,.99,z],[x+s*.10,.11,z-.027*s],.076);
   segment(cyl,skins[id%skins.length],[x+s*.164,1.35,z],[x+s*.21,.80,z-.047*s],.044);
  }
 }
 // Palm bark from ChatGPT (leaf-base scales and fibre), made seamless; one tile per ~0.4 x 0.3 m segment.
 const barkTex=(f,srgb)=>{const t=new T.TextureLoader().load(f);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,1);t.anisotropy=8;return t;};
 const barkMap=barkTex('./venice/palm-bark.webp?v=34',true),barkNormal=barkTex('./venice/palm-bark-normal.webp?v=34',false);
 const bark=M('#c4b09a',.95,{map:barkMap,normalMap:barkNormal,normalScale:new T.Vector2(1.1,1.1)}), scar=M('#ad9580',.93,{map:barkMap,normalMap:barkNormal,normalScale:new T.Vector2(1.1,1.1)});
 const trunkGeo=new T.CylinderGeometry(.91,1,1,9);
 let randSeed=8339;const rand=()=>((randSeed=(Math.imul(randSeed,1664525)+1013904223)>>>0)/4294967296);
 const leafP=[], leafC=[];
 const greens=['#556435','#656837','#947d40','#495a35','#78834c'].map(c=>new T.Color(c));
 const palmList=[[-10.5,16.8,9.2],[-11.9,23.1,8.5],[-10.6,5.2,8.8],[-4.8,-5.7,8.4],[-1.95,-8.7,7.8],[5.3,-7.4,8.8],[8.6,-6.3,10.1],[15.4,15.3,8.7],[15.9,22.2,9.9],[13.2,8.2,8.5],[-14,-8,6.9],[-18,-9.5,7.4],[17,-10.2,6.1],[23,-12.2,8.9],[-7.6,-6.5,7.2],[-22,-20,7.3],[10.5,-17.8,6.9]];
 const vec=(x,y,z)=>new T.Vector3(x,y,z);
 const tri=(a,b,c,color)=>{for(const pt of [a,b,c]){leafP.push(pt.x,pt.y,pt.z);leafC.push(color.r,color.g,color.b);}};
 for(const [tx,tz,h] of palmList){
  const bend=(rand()-.5)*1.48,bendz=(rand()-.5)*1.20;
  const path=t=>[tx+bend*t*t,h*t,tz+bendz*t*t];
  for(let i=0;i<27;i++){
   const k=i/27,n=(i+1)/27;
   segment(trunkGeo,i%5===1?scar:bark,path(Math.max(0,k-.002)),path(n+.002),.19+.075*(1-k)**4-.042*k);
  }
  const cap=path(1);
  ell(scar,cap[0],h-.30,cap[2],.235,.47,.228);
  for(let f=0;f<12;f++){
   const a=f*TAU/12+rand()*.32, length=1.48+rand()*1.34,droop=.63+rand()*.81;
   const frond=t=>vec(cap[0]+Math.cos(a)*length*t,h+Math.sin(t*2.8)*.58-t*t*droop,cap[2]+Math.sin(a)*length*t);
   if(f<7){const v=frond(.56);segment(cyl,bark,[cap[0],h,cap[2]],[v.x,v.y,v.z],.015);}
   for(let j=2;j<19;j++){
    const t=j/20, root=frond(t), sty=.39*Math.sin(Math.PI*t)**.65*(.76+rand()*.44);
    const color=greens[(f+j)%greens.length];
    for(const k of [-1,1]){
     const tip=root.clone().add(vec(Math.cos(a)*sty*.77-Math.sin(a)*k*sty,-sty*(.31+rand()*.42),Math.sin(a)*sty*.77+Math.cos(a)*k*sty));
     const m=root.clone().lerp(tip,.51).add(vec(Math.cos(a)*.045,sty*.08,Math.sin(a)*.045));
     const b=m.clone().add(vec(-Math.cos(a)*.095,-sty*.15,-Math.sin(a)*.095));
     const c=m.clone().add(vec(Math.cos(a)*.047,-sty*.11,Math.sin(a)*.047));
     tri(root,b,m,color);tri(root,m,c,color);tri(m,b,tip,color);tri(c,m,tip,color);
    }
   }
  }
 }
 const leafGeo=new T.BufferGeometry();leafGeo.setAttribute('position',new T.Float32BufferAttribute(leafP,3));leafGeo.setAttribute('color',new T.Float32BufferAttribute(leafC,3));leafGeo.computeVertexNormals();
 const palms=place(leafGeo,M('#ffffff',.87,{vertexColors:true,side:T.DoubleSide}),0,0,0);palms.castShadow=true;palms.receiveShadow=true;
 for(const {geo,mat,list} of batches.values()){
  const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((v,i)=>m.setMatrixAt(i,v));
  m.castShadow=true;m.receiveShadow=true;group.add(m);
 }
 // Static boxes share a unit cube and keep their original local transform and shadow flags.
 const cubes=new Map(),unit=new T.BoxGeometry();
 for(const o of group.children){
  if(o.geometry?.type!=='BoxGeometry')continue;
  const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow;
  if(!cubes.has(key))cubes.set(key,[]);
  cubes.get(key).push(o);
 }
 for(const items of cubes.values()){
  if(items.length<3)continue;
  const first=items[0],batch=new T.InstancedMesh(unit,first.material,items.length);
  batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;
  items.forEach((o,i)=>{
   const {width,height,depth}=o.geometry.parameters;
   o.updateMatrix();batch.setMatrixAt(i,o.matrix.scale(A.set(width,height,depth)));
   group.remove(o);o.geometry.dispose();
  });
  group.add(batch);
 }
 function setSky(S){
  seaUniforms.sun.value.copy(S.sunUp?S.sunDir:S.moonDir);
  const k=S.sunUp?1:.05;seaUniforms.sunCol.value.copy(S.lightColor).multiplyScalar(Math.min(1.4,S.lightIntensity/4.4)*k+.0001);
  seaUniforms.skyCol.value.copy(S.skyColor);seaUniforms.bright.value=S.ambient*.95;seaUniforms.horizon.value.copy(S.horizon);
 }
 group.visible=false;
 return {group,setSky,update(t){seaUniforms.elapsed.value=t;}};
}
