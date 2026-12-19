import {batchCourtBoxes,courtFinish,photo,refreshShadows,cityBlocks,spectators} from './court-detail.js?v=52';
import * as T from './vendor/three.module.min.js';
import {R,VENICE_RETURN_Z} from './physics.js?v=36';
import {createAimGuide} from './aim-guide.js?v=36';
import {createHoop} from './hoop.js?v=home2';
import {drawCourtPaint,drawBeachPaint,beachPaint,threePointStations} from './court-paint.js?v=51';
import {createVenice,beachAsphalt} from './venice.js?v=53';
import {createHome} from './home-court.js?v=home2';
import {HOME} from './home-layout.js?v=home2';
import {createBrooklyn} from './brooklyn.js?v=52';
import {createArms,handContact} from './arms.js?v=48';
import {installPCSS,createPost} from './lighting.js?v=56';
import {createSky} from './sky.js?v=55';
export {T};
const TAU=Math.PI*2;
let seed=132991;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
const material=(color,roughness=.8,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
const add=(parent,geometry,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geometry,mat);m.position.set(x,y,z);parent.add(m);return m};
function box(parent,mat,w,h,d,x,y,z){return add(parent,new T.BoxGeometry(w,h,d),mat,x,y,z)}
function batchSegments(parent,arr,color,opacity=1){
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(arr,3));
 const line=new T.LineSegments(geo,new T.LineBasicMaterial({color,transparent:opacity<1,opacity}));parent.add(line);return line;
}
function asph(w,h,mode){
 return texture(w,h,(g,w,h)=>{
 const im=g.createImageData(w,h);
 for(let i=0;i<im.data.length;i+=4){
  const n=rand(), speck=rand(), x=i/4%w,y=Math.floor(i/4/w);
  const average=mode==='grain'?166:mode==='concrete'?164:160;
  const v=average+n*49+Math.sin(x*.042+y*.014)*9+Math.sin(x*.018-y*.026)*8+(speck>.987?39:speck<.024?-40:0);
  im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;
 }
 g.putImageData(im,0,0);
 for(let i=0;i<50;i++){const x=rand()*w,y=rand()*h;g.fillStyle='rgba(20,25,30,0.07)';g.fillRect(x,y,rand()*3+1,rand()*5+1)}
 });
}
export function createScene(canvas, Renderer=T.WebGLRenderer){
 const small=matchMedia('(pointer:coarse)').matches;
 installPCSS({touch:small});
 const renderer=new Renderer({canvas,antialias:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(window.devicePixelRatio || 1);
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const scene=new T.Scene();scene.background=new T.Color('#839ba9');
 const fog=new T.FogExp2('#9aadb8',.054);scene.fog=fog;
 const camera=new T.PerspectiveCamera(54,1,.05,330); scene.add(camera); // far enough for the Manhattan skyline across the river
 const ambient=new T.HemisphereLight('#cfebff','#66616b',2.24);scene.add(ambient);
 const sunlight=new T.DirectionalLight('#e9efff',2.05);scene.add(sunlight);sunlight.position.set(-11,21,5);
 sunlight.castShadow=true;sunlight.shadow.mapSize.set(small?2048:3072,small?2048:3072);
 Object.assign(sunlight.shadow.camera,{left:-14,right:14,top:15,bottom:-15,near:.5,far:48});sunlight.shadow.normalBias=.028;sunlight.shadow.bias=-.00015;sunlight.shadow.radius=3;
 const urban=new T.Group(),urbanSupport=new T.Group();scene.add(urban,urbanSupport);
 const grain=asph(512,512,'grain');grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(10,11);
 const concrete=asph(512,512,'concrete');concrete.wrapS=concrete.wrapT=T.RepeatWrapping;concrete.repeat.set(8,8);
 const courtMat=material('#57758d',.87,{map:grain});
 courtMat.userData.tileScale='1.97,2.08';courtFinish(courtMat,small);
 const walkway=material('#666e76',.9,{map:concrete});
 const floor=add(scene,new T.PlaneGeometry(85,85),walkway,0,-.025,3);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const arena=add(scene,new T.PlaneGeometry(15,15.9),courtMat,0,-.012,5.05);arena.rotation.x=-Math.PI/2;arena.receiveShadow=true;
 const paintTexture=(drawing,w0,h0)=>texture(w0,h0,(c,w,h)=>{
  drawing(c,w,h);
  for(let i=0;i<35000;i++){
   c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,'+(rand()*.21)+')';c.fillRect(rand()*w,rand()*h,rand()*2.2+.2,rand()*2+.2);
  }
  c.globalCompositeOperation='source-over';
 });
 const paint=paintTexture(drawCourtPaint,1024,1088);
 const paintMat=material('#ffffff',.87,{map:paint,transparent:true,alphaTest:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 const markings=add(scene,new T.PlaneGeometry(15,15.9),paintMat,0,-.006,5.05);
 markings.rotation.x=-Math.PI/2;markings.receiveShadow=true;
 let beachMarkings=null,beachFloor=null;
 // Steel chain link with a mipmapped alpha pattern, not thousands of wires.
 const meshTex=texture(128,128,(g,w,h)=>{
  g.strokeStyle='#68737a';g.lineWidth=2.1;g.beginPath();
  for(let i=-128;i<=256;i+=32){g.moveTo(i,0);g.lineTo(i+h,h);g.moveTo(i,0);g.lineTo(i-h,h)}
  g.stroke();
 });
 meshTex.wrapS=meshTex.wrapT=T.RepeatWrapping;
 const fence=material('#839298',.76,{map:meshTex,transparent:false,alphaTest:.24,side:T.DoubleSide});
 const black=material('#252b2a',.67,{metalness:.45});
 for(const [x1,z1,x2,z2] of [[-8.05,-3.65,8.05,-3.65],[-8.05,-3.65,-8.05,14.1],[8.05,-3.65,8.05,14.1],[-8.05,14.1,8.05,14.1]]){
  const w=Math.hypot(x2-x1,z2-z1), angle=-Math.atan2(z2-z1,x2-x1), cx=(x1+x2)/2,cz=(z1+z2)/2;
  const m=fence.clone();m.map=meshTex.clone();m.map.repeat.set(w*2.85,4.35*2.85);m.map.needsUpdate=true;
  const panel=add(urban,new T.PlaneGeometry(w,4.35),m,cx,2.25,cz);panel.rotation.y=angle;
  const n=Math.ceil(w/2.65);
  for(let j=0;j<=n;j++){
   const k=j/n;const post=box(urban,black,.064,4.5,.064,x1+(x2-x1)*k,2.25,z1+(z2-z1)*k);post.castShadow=true;
  }
  for(const height of [.13,1.95,4.43]){const beam=box(urban,black,w,.037,.043,cx,height,cz);beam.rotation.y=angle;}
 }
 // Backboard assembly. Model and collision plane share the same dimensions.
 const pole=box(urbanSupport,black,.17,3.54,.18,0,1.77,-2.16);pole.castShadow=true;
 const link=(x0,y0,z0,x1,y1,z1,thickness=.11)=>{
  const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1);
  const m=box(urbanSupport,black,thickness,thickness,a.distanceTo(b),0,0,0);m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),b.sub(a).normalize());m.castShadow=true;return m
 };
 link(0,2.48,-2.16,0,3.15,-1.62,.17);
 for(const x of [-.25,.25]){link(x,3.16,-2.16,x,3.22,-.40,.083);link(x,3.69,-2.16,x,3.75,-.40,.083);link(x,3.16,-2.16,x,3.69,-2.16,.07)}
 const beachSupport=new T.Group();scene.add(beachSupport);
 beachSupport.name='Venice · continuous gooseneck';
 const shape=new T.CatmullRomCurve3([[0,.05,-2.16],[0,2.14,-2.16],[0,2.53,-2.129],[0,2.86,-1.98],[0,3.09,-1.74],[0,3.25,-1.38],[0,3.34,-.86],[0,3.35,-.484]].map(a=>new T.Vector3(...a)));
 const column=add(beachSupport,new T.TubeGeometry(shape,46,.101,16),black);column.castShadow=true;
 const anchor=add(beachSupport,new T.CylinderGeometry(.166,.20,.09,18),black,0,.053,-2.16);anchor.castShadow=true;
 const pad=add(beachSupport,new T.CylinderGeometry(.122,.126,1.89,20),material('#252525',.91),0,.989,-2.16);pad.castShadow=true;
 box(beachSupport,black,.30,.29,.12,0,3.35,-.485).castShadow=true;
 const board=new T.Group();board.position.z=.06;scene.add(board);   // vetro a z=-.37: supporto del ferro corto
 const glass=material('#84a8b7',.23,{transparent:true,opacity:.46,metalness:.13,depthWrite:false});
 box(board,glass,1.83,1.10,.035,0,3.465,-.465);
 const white=material('#e4e6d8',.7);
 for(const a of [[0,2.92,1.83,.045],[0,4.01,1.83,.045],[-.91,3.465,.038,1.09],[.91,3.465,.038,1.09],[0,3.18,.59,.027],[0,3.64,.59,.027],[-.28,3.41,.03,.46],[.28,3.41,.03,.46]])box(board,white,a[2],a[3],.038,a[0],a[1],-.432);
 const beachBoard=new T.Group();beachBoard.position.z=.06;beachBoard.name='Venice · clear backboard + rear truss';scene.add(beachBoard);
 const aluminum=material('#9a9386',.37,{metalness:.52});
 const chalk=material('#e7decf',.70),urethane=material('#25272a',.91);
 const clearPane=material('#bccace',.22,{transparent:true,opacity:.19,metalness:.19,depthWrite:false});
 const pane=box(beachBoard,clearPane,1.798,1.065,.024,0,3.468,-.449);
 pane.name='Tempered glass';pane.renderOrder=2;
 function strut(parent,a,b,w,mat,depth=w){
  const u=new T.Vector3(...a),v=new T.Vector3(...b);
  const m=box(parent,mat,w,u.distanceTo(v),depth,0,0,0);
  m.position.copy(u).lerp(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());
  m.castShadow=true;return m;
 }
 for(const y of [2.923,4.010])box(beachBoard,aluminum,1.834,.035,.057,0,y,-.463).castShadow=true;
 for(const x of [-.905,.905])box(beachBoard,aluminum,.035,1.072,.055,x,3.464,-.463).castShadow=true;
 const cushion=box(beachBoard,urethane,1.874,.077,.081,0,2.919,-.448);cushion.castShadow=true;
 for(const s of [-1,1]){
  const x=s*.907;
  box(beachBoard,urethane,.068,.343,.075,x,3.066,-.45);
  box(beachBoard,aluminum,.030,1.034,.035,s*.525,3.465,-.492).name='Rear vertical brace';
  strut(beachBoard,[s*.114,3.291,-.545],[x,3.845,-.497],.030,black,.042).name='Rear diagonal stay';
  strut(beachBoard,[s*.117,3.311,-.649],[s*.65,2.966,-.50],.036,black).name='Lower gusset';
  for(const yy of [2.98,3.958]){
   const bolt=add(beachBoard,new T.CylinderGeometry(.010,.010,.008,8),aluminum,x,yy,-.425);bolt.rotation.x=Math.PI/2;
  }
 }
 for(const [x,y,w,h] of [[0,3.186,.59,.021],[0,3.642,.59,.021],[-.287,3.414,.021,.46],[.287,3.414,.021,.46]]){
  const stripe=box(beachBoard,chalk,w,h,.001,x,y,-.436);stripe.renderOrder=3;
 }
 const net=createHoop(scene);let secondNet=null,secondBasket=null;
 // Surrounding buildings: original procedural facades, with a second layer lost in mist.
 const facades=[];
 for(let q=0;q<5;q++){
  const t=texture(256,512,(g,w,h)=>{
   g.fillStyle=['#536d79','#587382','#5f7681','#7d8584','#455c69'][q];g.fillRect(0,0,w,h);
   const count=3+q%2, floor=27+(q%3)*3;
   for(let j=0;j<20;j++){
    g.fillStyle='#192e3d30';g.fillRect(0,j*floor+22,w,3);
    for(let i=0;i<count;i++){const dx=w/count,x=dx*i+9,y=j*floor+5;
     g.fillStyle='#142a3b85';g.fillRect(x,y,dx-19,15);
     g.fillStyle=rand()>.94?'#f0c482a0':'#97adb259';g.fillRect(x+2,y+2,dx-23,12);
     g.fillStyle='#172c3c78';g.fillRect(x+dx*.49-8,y+1,2,14);
     g.fillStyle='#d5dad54a';g.fillRect(x-1,y+15,dx-17,1);
    }
   }
   for(let i=0;i<1600;i++){g.fillStyle=i%2?'#ffffff0d':'#0d151c19';g.fillRect(rand()*w,rand()*h,rand()*3+1,rand()*4+1)}
  });
  t.wrapS=t.wrapT=T.RepeatWrapping;facades.push(t)
 }
 const brick=['#fff2e4','#dddfe0','#e4c3a9'].map(color=>material(color,.79,{map:photo('facade')}));
 const backdrop=facades.map(t=>material('#bdc6cb',.83,{map:t}));
 const skyline=new T.Group();scene.add(skyline);
 const detail=material('#627786');
 for(let i=0;i<46;i++){
  const ring=i<25?0:1, side=i%4, u=(Math.floor(i/4)-5.25)*6.8 + (rand()-.5)*3;
  const v=12.8+ring*17+rand()*5,w=4+rand()*6,d=4+rand()*6;
  let x=0,z=0;
  if(side===0){x=u;z=-v}else if(side===1){x=v;z=u+5}else if(side===2){x=-v;z=u+4}else{x=u;z=15+v}
  let height=8+Math.pow(rand(),.55)*32+ring*8; if(i===5||i===13)height+=12;
  const near=ring===0||i%3===0;
  const m=near?brick[i%3]:backdrop[i%5];
  const tower=box(skyline,[m,m,detail,detail,m,m],w,height,d,x,height/2-.15,z);
  const uv=tower.geometry.attributes.uv;
  for(let f=0;f<6;f++)for(let v=0;v<4;v++){
   const k=f*4+v,span=f<2?d:w;
   uv.setXY(k,uv.getX(k)*(near?Math.round(span/2.5)/6:1),uv.getY(k)*(near?Math.round(height/3.1)/5:height/37));
  }
  if(near){
   box(skyline,detail,w+.24,.22,d+.24,x,height-.26,z);
   for(let y=3.1;y<height-1;y+=9.3)box(skyline,detail,w+.10,.12,d+.10,x,y,z);
  }
  if(i<21)box(skyline,detail,w*.48,.6,d*.51,x,height+.13,z);
 }
 const foliage=texture(64,64,(g,w,h)=>{
  for(let i=0;i<42;i++){
   let x=rand()*50+7,y=rand()*50+7; if(Math.hypot(x-32,y-32)>28)continue;
   g.fillStyle=['#a7a994','#909580','#747b60','#cbc6a5','#889275'][i%5];
   g.beginPath();g.ellipse(x,y,1.3+rand()*2.2,2.4+rand()*3,rand()*TAU,0,TAU);g.fill();
  }
 });
 const trunk=material('#665c53',.91);
 const trees=[[-6,-5.7,6.65],[1.8,-6.8,5.55],[7,-5.4,6.5],[10.5,2.5,6.1],[-10.6,4.7,6],[-10.5,10,5.9]];
 const leafMesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),material('#e8e7d0',.95,{map:foliage,alphaTest:.29,side:T.DoubleSide}),trees.length*180);
 let leafIndex=0;
 const dummy=new T.Object3D();
 for(const [x,z,h] of trees){
  const tree=add(urban,new T.CylinderGeometry(.053,.133,h,9),trunk,x,h/2,z);tree.rotation.z=(rand()-.5)*.064;tree.castShadow=true;
  for(let j=0;j<7;j++){
   const a=j*TAU/7, ext=.8+rand()*.84, y=h-1.6+rand()*.5;
   const start=new T.Vector3(x,y,z),end=new T.Vector3(x+Math.cos(a)*ext,y+1.24,z+Math.sin(a)*ext);
   const branch=add(urban,new T.CylinderGeometry(.012,.036,start.distanceTo(end),6),trunk);
   branch.position.copy(start).lerp(end,.5);branch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());
  }
  for(let j=0;j<180;j++){
   const az=rand()*TAU, ring=Math.sqrt(rand())*(1.9+(h-6)*.32), offset=(rand()-.5)*2.65;
   dummy.position.set(x+Math.sin(az)*ring,h-.3+offset*(1-ring*.23),z+Math.cos(az)*ring*.88);
   dummy.rotation.set(rand()*TAU,rand()*TAU,rand()*TAU);dummy.scale.setScalar(.43+rand()*.42);dummy.updateMatrix();
   leafMesh.setMatrixAt(leafIndex++,dummy.matrix);
  }
 }
 leafMesh.receiveShadow=true;leafMesh.castShadow=!small;
 urban.add(leafMesh);
 const fixtures=material('#adb5b1',.55,{emissive:'#ffe4bf',emissiveIntensity:0});
 for(const [x,z] of [[-7.8,-3.15],[7.8,-3.15],[-7.8,12.8],[7.8,12.8]]){
  box(urban,black,.075,6.3,.075,x,3.15,z);
  box(urban,black,.63,.1,.23,x,6.29,z);
  box(urban,fixtures,.51,.028,.16,x,6.22,z+.03);
 }
 cityBlocks(skyline);
 spectators(urban,[[-5.65,-4.08,0,1.87,.42],[-4.7,-4.25,1,1.71,.32],[5.7,-4.15,3,1.80,-.33],[8.65,4.2,2,1.84,-1.47]]);
 batchCourtBoxes(urban);batchCourtBoxes(skyline);
 const vapor=texture(256,96,(g,w,h)=>{
 
  g.scale(1,h/w);g.fillStyle=g.createRadialGradient(w/2,w/2,1,w/2,w/2,w*.5);
  const k=g.fillStyle; // fillStyle returns the gradient object.
  k.addColorStop(0,'rgba(226,237,240,.57)');k.addColorStop(.46,'rgba(216,230,236,.22)');k.addColorStop(1,'rgba(208,225,230,0)');g.fillRect(0,0,w,w);
 });
 const mist=[];
 for(const [x,z] of [[-11,6],[9.2,0],[12,10],[3,-5],[-5,-6],[5,18],[-10,16],[18,-8],[-18,-9]]){
  const m=new T.Sprite(new T.SpriteMaterial({map:vapor,opacity:.52,transparent:true,depthWrite:false,fog:false}));m.position.set(x,1.55,z);m.scale.set(18,6.7,1);m.userData.x=x;urban.add(m);mist.push(m)
 }
 // The markings, physical channel shading and rubber grain all share one UV set.
 const loader=new T.TextureLoader();
 const leather=loader.load('./ball/wilson-leather.webp?v=6');leather.colorSpace=T.SRGBColorSpace;
 const pebbles=loader.load('./ball/wilson-normal.webp?v=6');pebbles.colorSpace=T.NoColorSpace;
 leather.anisotropy=pebbles.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 function branded(pigment=null){
  const mat=material('#ffffff',.67,{map:leather,normalMap:pebbles,normalScale:new T.Vector2(.80,.80),metalness:0});
  const color={value:new T.Color(pigment??'#8b4129')},override={value:pigment?1:0};
  mat.userData.setPigment=(value)=>{
   if(value===null)override.value=0;
   else {color.value.set(value);override.value=1;}
  };
  mat.onBeforeCompile=shader=>{
   shader.uniforms.uPigment=color;shader.uniforms.uPigmentOverride=override;shader.uniforms.uHand={value:handContact};
   // The ball has thousands of vertices but can cover hundreds of thousands
   // of pixels. Integrate contact once per vertex, skip distant/racked balls.
   shader.vertexShader='uniform vec4 uHand[32]; varying float contactAO;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    contactAO=1.;
    if(-mvPosition.z<1.15){
     vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
     for(int i=0;i<30;i++){
      vec4 c=uHand[i];vec3 delta=wp-c.xyz;
      contactAO=min(contactAO,.45+.55*smoothstep(c.w*c.w,(c.w+.025)*(c.w+.025),dot(delta,delta)));
     }
    }`);
   shader.fragmentShader='uniform vec3 uPigment; uniform float uPigmentOverride; varying float contactAO;\n'+shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=contactAO;\n#include <opaque_fragment>');
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     vec4 skin = texture2D(map, vMapUv);
     float hide = smoothstep(0.054,0.17,skin.r-skin.g);
     vec3 glazed = uPigment * clamp(skin.r/0.258,0.48,1.35);
     diffuseColor.rgb *= mix(skin.rgb, glazed, hide*uPigmentOverride);
    #endif
   `);
  };
  return mat;
 }
 const orange=branded(),pearl=branded('#b9b4a1');
 const sphere=new T.SphereGeometry(R,80,52);
 const rackSphere=new T.SphereGeometry(R,28,18);
 function ball(parent,bonus=false,foreground=false){
  const g=new T.Group();parent.add(g);add(g,foreground?sphere:rackSphere,bonus?pearl:orange);return g;
 }
 const sphereShadow=texture(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,3,w/2,w/2,w/2);f.addColorStop(0,'rgba(12,21,27,.56)');f.addColorStop(1,'rgba(12,21,27,0)');g.fillStyle=f;g.fillRect(0,0,w,w)});
 const shadeMat=new T.MeshBasicMaterial({map:sphereShadow,transparent:true,depthWrite:false});
 const shadow=add(scene,new T.PlaneGeometry(.76,.76),shadeMat,0,.001,4);shadow.rotation.x=-Math.PI/2;shadow.visible=false;
 const racks=[],rackModels=[];
 for(let i=0;i<threePointStations.length;i++){
  const [x,z]=threePointStations[i], d=Math.hypot(x,z);
  const rack=new T.Group();scene.add(rack);rack.position.set(x-x/d*1.38+z/d*1.19,0,z-z/d*1.38-x/d*1.19);rackModels.push(rack);rack.rotation.y=Math.atan2(-x,-z)+Math.PI/2;
  for(const dx of [-.69,.69])for(const dz of [-.167,.167])box(rack,black,.048,.87,.047,dx,.435,dz).castShadow=true;
  for(const dz of [-.167,.167])for(const y of [.15,.85])box(rack,black,1.42,.049,.048,0,y,dz).castShadow=true;
  for(const dx of [-.69,.69])box(rack,black,.049,.051,.38,dx,.91,0);
  const balls=[];
  for(let j=0;j<5;j++){const b=ball(rack,j===4);b.position.set((j-2)*.257,.99,0);b.rotation.set(rand()*TAU,rand()*TAU,rand()*TAU);balls.push(b)}
  racks.push(balls);
 }
 const held=ball(scene,false,true), heldBonus=ball(scene,true,true);
 const active=ball(scene,false,true), activeBonus=ball(scene,true,true);
 const editScene=new T.Scene();editScene.background=new T.Color('#202020');
 const ballCamera=new T.PerspectiveCamera(42,1,.05,30);ballCamera.position.set(0,.055,2.14);ballCamera.lookAt(0,0,0);
 editScene.add(new T.HemisphereLight('#eee9dd','#6b5650',1.25));
 const editLight=new T.DirectionalLight('#fff4e8',2.05);editLight.position.set(-2,4,3);editScene.add(editLight);
 const editBall=ball(editScene,false,true);editBall.scale.setScalar(4.1);
 const studioShadow=add(editScene,new T.PlaneGeometry(2.25,1.54),new T.MeshBasicMaterial({map:sphereShadow,transparent:true,opacity:.91,depthWrite:false}),0,-.542,0);
 studioShadow.rotation.x=-Math.PI/2;
 const grounded=add(editScene,new T.PlaneGeometry(25,25),material('#393b3e',.86),0,-.55,0);grounded.rotation.x=-Math.PI/2;grounded.visible=false;
 function materialEdit(prop,value){
  if(prop==='background')editScene.background.set(value);
  if(prop==='color')orange.userData.setPigment(value);
  if(prop==='detail')orange.normalScale.setScalar(value*.80);
  if(prop==='metal')orange.metalness=value*.7;
  if(prop==='rough')orange.roughness=Math.max(.12,value);
 }
 const hints=createAimGuide();scene.add(hints);
 const rainGeo=new T.BufferGeometry(),rainArray=new Float32Array((small?460:950)*6);
 for(let j=0;j<rainArray.length;j+=6){rainArray[j]=(rand()-.5)*30;rainArray[j+1]=rand()*13;rainArray[j+2]=(rand()-.5)*34+5;rainArray[j+3]=rainArray[j]+.13;rainArray[j+4]=rainArray[j+1]+.55;rainArray[j+5]=rainArray[j+2];}
 rainGeo.setAttribute('position',new T.BufferAttribute(rainArray,3));
 const rain=new T.LineSegments(rainGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0}},vertexShader:`uniform float time;void main(){vec3 p=position;p.y=mod(p.y-time*6.,13.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.83,.91,1.,.26);}`}));scene.add(rain);rain.visible=false;
 const arms=createArms(camera);arms.warm(renderer,scene,camera);let venice=null,brooklyn=null,brooklynSupport=null,home=null;
 const post=createPost(renderer,scene,camera,{touch:small});
 let venueName="urban",lastWeather="fog",cityEnabled=true;
 // Time-of-day sky: one atmosphere model drives the dome, sun/moon light, ambient, IBL, fog, exposure and grade.
 const sky=createSky(renderer,{touch:small});scene.add(sky.mesh);
 // Court floodlights that wake up after sunset (no shadows, two lights only).
 const lamps=[1,-1].map(()=>{const l=new T.PointLight('#ffd6a3',0,46,2);scene.add(l);return l;});
 const lampPoles=new T.Group();lampPoles.visible=false;scene.add(lampPoles);
 const poleMat=material('#2b2d2f',.6,{metalness:.6}),headMat=material('#1c1c1c',.4,{emissive:new T.Color('#ffe2b8'),emissiveIntensity:0});
 for(const sx of [1,-1]){const z=beachPaint.midpoint;add(lampPoles,new T.CylinderGeometry(.07,.1,8.4,10),poleMat,sx*10.3,4.2,z);
  const head=add(lampPoles,new T.BoxGeometry(.9,.16,.42),headMat,sx*9.95,8.42,z);head.rotation.z=sx*.18;}
 const WEATHER={
  clear:{urban:.012,beach:.006,brooklyn:.0026,rough:.88,mist:0,rain:false},
  fog:{urban:.054,beach:.021,brooklyn:.011,rough:.84,mist:.83,rain:false},
  rain:{urban:.042,beach:.014,brooklyn:.0075,rough:.54,mist:.74,rain:true}
 };
 // The active court stays clear. Each backdrop merges with a local air color before the far clip.
 const visibility={
  urban:{near:16,far:65,clip:80,tint:0xb6bac2},
  venice:{near:29,far:108,clip:135,tint:0xe9eff0},
  brooklyn:{near:26,far:181,clip:205,tint:0xacbfd4},
  home:{near:17,far:60,clip:92,tint:0xd9e1d1}
 };
 const airTint=new T.Color(),courtHaze={color:new T.Color(),near:16,far:65};
 function applySky(){
  const S=sky.state,beachOnly=venueName==='venice',homeOnly=venueName==='home',onBeach=venueName!=='urban',wk=WEATHER[lastWeather]??WEATHER.clear;
  sunlight.target.position.set(0,0,homeOnly?3:beachOnly?5:0);sunlight.target.updateMatrixWorld(true);
  sunlight.position.copy(sunlight.target.position).addScaledVector(S.lightDir,beachOnly?40:25);
  // The villa sits to the west of this patio: let it cast a diagonal shade instead of baking it in the textures.
  if(homeOnly&&S.sunUp)sunlight.position.set(-11,15,12);
  sunlight.color.copy(S.lightColor);sunlight.intensity=S.lightIntensity*(homeOnly?.91:onBeach?1.12:1.04);
  if(S.sunUp&&lastWeather==='clear'){
   const low=(1-T.MathUtils.smoothstep(S.elev,12,32))*(beachOnly?1:onBeach?.62:.80);
   sunlight.color.g*=1-.055*low;sunlight.color.b*=1-.13*low;
  }
  ambient.color.copy(S.skyColor);ambient.groundColor.copy(S.groundColor);ambient.intensity=(homeOnly?1.08:onBeach?.97:1.16)*S.ambient;
  if(S.env)scene.environment=S.env;scene.environmentRotation.set(0,0,0);scene.environmentIntensity=S.envIntensity;
  const exposure=(onBeach?1.0:1.08*(1-.32*S.night))*S.exposure; renderer.toneMappingExposure=exposure; // walled urban court: no open sky to fill the eye at night
  fog.density=venueName==='brooklyn'?wk.brooklyn:homeOnly?wk.urban*.63:onBeach?wk.beach:wk.urban;scene.background.copy(S.horizon);
  const air=visibility[venueName]??visibility.urban;
  const scale=lastWeather==='fog'?.64:lastWeather==='rain'?.80:1;
  courtHaze.near=air.near;
  courtHaze.far=air.far*scale;
  airTint.setHex(air.tint);
  courtHaze.color.copy(S.horizon).multiply(airTint).lerp(S.horizon,.62);
  fog.color.copy(courtHaze.color);
  sky.setHorizonHaze(courtHaze.color);
  post.sun=S.sunUp?S.sunDir:null;post.rays=(beachOnly?.36:onBeach?.29:.23)*S.rays;post.grade=S.grade;
  const on=Math.min(1,Math.max(0,(-S.elev-1)/6));
  lamps.forEach((l,i)=>{const sx=i?-1:1;
   if(homeOnly){l.position.set(-2.95,2.4,i?6.6:1.4);l.intensity=on*17;}
   else if(venueName==='brooklyn'&&brooklyn){l.position.copy(brooklyn.lampSpots[i]);l.intensity=on*150;}
   else{l.position.set(sx*(beachOnly?9.9:7.5),8.3,beachOnly?beachPaint.midpoint:0);l.intensity=on*(beachOnly?190:95);}});
  fixtures.emissiveIntensity=on*5;
  headMat.emissiveIntensity=on*6;lampPoles.visible=beachOnly;
  courtMat.roughness=wk.rough;walkway.roughness=wk.rain?.63:.90;
  paintMat.roughness=wk.rain?.50:.87;
  if(beachFloor){
   beachFloor.material.roughness=wk.rain?.53:.69;
   beachMarkings.material.roughness=wk.rain?.49:.84;
  }
  brooklyn?.surfaceWeather(wk.rain);if(homeOnly)home?.weather(wk.rain);rain.visible=wk.rain;
  // Mist sprites are unlit: tint them with the horizon radiance so they dim with the hour instead of glowing at night.
  for(const v of mist){v.material.opacity=wk.mist;v.material.color.copy(S.horizon).multiplyScalar(1.15);}
  venice?.setSky(S);brooklyn?.setSky(S);renderer.shadowMap.needsUpdate=true;
 }
 function weather(mode){
  if(!WEATHER[mode])mode=mode==='fog'?'fog':mode==='rain'?'rain':'clear';
  lastWeather=mode;sky.setWeather(mode);sky.update(0);applySky();
 }
 function setTime(hour){sky.setTime(hour);if(sky.update(0))applySky();}
 // Per frame: clouds drift; a pending IBL bake lands here.
 function tickSky(seconds){if(refreshShadows())renderer.shadowMap.needsUpdate=true;if(sky.update(seconds))applySky();}
 function venue(name){
  venueName=name;const beach=name==='venice',bk=name==='brooklyn',hm=name==='home',open=beach||bk||hm;
  if(post.enabled){scene.fog=null;post.fog=courtHaze;}
  camera.far=(visibility[name]??visibility.urban).clip;
  camera.updateProjectionMatrix();
  urban.visible=urbanSupport.visible=!open;
  skyline.visible=!open&&cityEnabled;
  if(bk&&!brooklyn){
   brooklyn=createBrooklyn(scene,{small});
   // Galvanized gooseneck (photos), same geometry as the Venice one; the pole pad stays black.
   brooklynSupport=beachSupport.clone(true);brooklynSupport.name='Brooklyn · galvanized gooseneck';
   const galv=material('#9da3a7',.4,{metalness:.7});
   brooklynSupport.traverse(o=>{if(o.isMesh&&(o.geometry.type==='TubeGeometry'||o.geometry.type==='BoxGeometry'))o.material=galv;});
   scene.add(brooklynSupport);
  }
  net.setYaw(hm?HOME.boardYaw:0);
  if(hm&&!home)home=createHome(scene,{small,onReady:()=>{renderer.shadowMap.needsUpdate=true;}});
  if(home)home.group.visible=hm;
  if(brooklyn)brooklyn.group.visible=bk;if(brooklynSupport)brooklynSupport.visible=bk;
  if(beach&&!venice){
   venice=createVenice(scene);
   // Court surface from ChatGPT (sun-faded acrylic over asphalt), made seamless offline, one tile every 2.4 m.
   const tl=(f,srgb)=>{const t=new T.TextureLoader().load(f);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(17.64/2.4,28.8/2.4);t.anisotropy=8;return t;};
   const wet=material('#857971',.76,{map:tl('./venice/court-acrylic.webp?v=36',true),normalMap:tl('./venice/court-acrylic-normal.webp?v=34',false),normalScale:new T.Vector2(.46,.46)});
   wet.userData.tileScale='1.27,1.27';courtFinish(wet,small);
   beachFloor=add(scene,new T.PlaneGeometry(17.64,28.8),wet,0,-.012,beachPaint.midpoint);
   beachFloor.rotation.x=-Math.PI/2;beachFloor.receiveShadow=true;
   const beachMat=paintMat.clone();beachMat.map=paintTexture(drawBeachPaint,1024,1760);
   beachMarkings=add(scene,new T.PlaneGeometry(beachPaint.width,beachPaint.length),beachMat,0,-.006,beachPaint.midpoint);
   beachMarkings.rotation.x=-Math.PI/2;beachMarkings.receiveShadow=true;
   secondBasket=new T.Group();secondBasket.name='Venice · western basket';secondBasket.position.z=VENICE_RETURN_Z;secondBasket.rotation.y=Math.PI;scene.add(secondBasket);
   const awaySupport=beachSupport.clone(true),awayBoard=beachBoard.clone(true);
   // Cloning from Urban copies the hidden flag. Only the venue parent should hide the away assembly.
   awaySupport.visible=awayBoard.visible=true;
   secondBasket.add(awaySupport,awayBoard);
   secondNet=createHoop(secondBasket,VENICE_RETURN_Z);
  }
  if(venice)venice.group.visible=beach;
  if(beachFloor)beachFloor.visible=beachMarkings.visible=secondBasket.visible=beach;
  arena.visible=floor.visible=markings.visible=!open;board.visible=!open;beachSupport.visible=beach;beachBoard.visible=beach||bk;
  Object.assign(sunlight.shadow.camera,beach?{left:-20,right:20,top:21,bottom:-21,near:1,far:78}:{left:-14,right:14,top:15,bottom:-15,near:.5,far:48});sunlight.shadow.camera.updateProjectionMatrix();
  weather('clear');surface(beach?'graphite':bk?'clay':'blue');
 }
 function city(visible){cityEnabled=visible;skyline.visible=venueName==='urban'&&visible;}
 function surface(name){
  if(venueName==='home')return;
  if(venueName==='brooklyn'){brooklyn?.keyMaterial.color.set(({blue:'#8cc4d0',graphite:'#7d8087',clay:'#d88d7d',green:'#5f9a78'})[name]??'#d88d7d');return;}
  const values=venueName==='venice'?{blue:'#5f7783',graphite:'#716764',clay:'#895e51',green:'#47786e'}:{blue:'#57788d',graphite:'#5c5c61',clay:'#895e51',green:'#47786e'};
  (venueName==='venice'&&beachFloor?beachFloor.material:courtMat).color.set(values[name]??values.blue);
 }
 function ballColor(name){orange.userData.setPigment(({orange:null,slate:'#526d85',cream:'#c6bda8'})[name]);}
 venue('urban');
 return {post,get venice(){return venice;},get brooklyn(){return brooklyn;},get secondNet(){return secondNet;},arms,venue,city,scene,renderer,camera,racks,rackModels,skyline,editScene,ballCamera,editBall,grounded,studioShadow,materialEdit,setTime,tickSky,sky,held,heldBonus,active,activeBonus,shadow,net,hints,mist,rain,weather,surface,ballColor};
}
