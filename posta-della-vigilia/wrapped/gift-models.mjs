import * as T from './vendor/three.module.min.js';
import {canvasRenderer} from './model-fallback.mjs?v=viola-grain-1';
const v=(x,y,z)=>new T.Vector3(x,y,z), pi=Math.PI;
const brown=0x493027, tan=0xab8063, seam=0x987053,gold=0xd4a365;
const geometry=new T.BoxGeometry(1,1,1);
function mat(c,roughness=.74,metalness=0){return new T.MeshStandardMaterial({color:c,roughness,metalness})}
function mesh(g,m,p,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
function tube(points,r,p,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>v(...q))),40,r,7,false),m,p)}
function rearTulip(){
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=720;
 const k=canvas.getContext('2d'),colors=['#e4d3b9','#d9c6a9','#a76e54','#a78273','#798476','#ead0a9','#a06d78','#59695a'];
 const l=(x,y,r,w,h,c)=>{k.fillStyle=c;k.beginPath();k.ellipse(x,y,w,h,r,0,Math.PI*2);k.fill()};
 k.fillStyle=colors[0];k.fillRect(0,0,640,720);
 const blobs=[[64,419,1.3,96,164,2],[560,451,-.47,101,161,4],[283,566,.17,166,135,2],[435,271,.82,140,110,1],[39,600,.52,84,171,7],[156,325,-.37,135,79,1],[563,624,.18,115,91,3],[321,484,-.73,173,95,4],[62,292,.7,95,75,5]];
 for(const [x,y,a,w,h,c] of blobs)l(x,y,a,w,h,colors[c]);
 function flower(x,y,r,petals,col,center){for(let i=0;i<petals;i++){const a=i/petals*6.283; l(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,a,r*.6,r*.29,col)}l(x,y,0,r*.31,r*.29,center)}
 [[377,488,79,8,'#e1ba76','#bd8350'],[470,635,35,10,'#e8c1ac','#aa8490'],[185,465,52,10,'#ede0cf','#bfaa85'],[561,251,48,8,'#dad0ba','#745766'],[111,326,23,7,'#bb7b78','#deac88'],[122,603,36,9,'#a4a982','#7d816b']].forEach(q=>flower(...q));
 let z=21;const rand=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<9;i++){
   const a=rand()*6.28, X=130+rand()*400,Y=260+rand()*400;
   for(let j=0;j<12;j++){const f=j/11;l(X+48*Math.cos(a)*f+(rand()-.5)*18,Y+60*Math.sin(a)*f+(rand()-.5)*16,a,4+rand()*6,3+rand()*4,i%2?'#f0dfc9':'#7b6173')}
 }
 const g=k.createLinearGradient(0,0,0,225);g.addColorStop(0,'#a9775e');g.addColorStop(.75,'#9b6551');g.addColorStop(1,'#674437');k.fillStyle=g;k.fillRect(0,0,640,217);
 k.fillStyle='#775744';k.fillRect(0,166,640,67);
 for(let i=0;i<24500;i++){const X=rand()*640,Y=rand()*720;k.fillStyle=rand()<.52?'#fff3dc1a':'#34262219';k.fillRect(X,Y,.6+rand()*2,.45+rand()*.65)}
 k.fillStyle='#a98061';k.fillRect(263,348,112,113);k.strokeStyle='#594233';k.lineWidth=2;k.strokeRect(267,352,104,105);
 k.beginPath();k.moveTo(283,401);k.lineTo(284,371);k.lineTo(299,382);k.quadraticCurveTo(320,372,335,385);k.lineTo(349,373);k.lineTo(352,405);k.quadraticCurveTo(326,430,284,401);k.stroke();
 k.fillStyle='#a34c3b';k.beginPath();k.moveTo(317,443);k.bezierCurveTo(283,422,310,412,318,426);k.bezierCurveTo(332,411,350,425,317,443);k.fill();
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
function roundProfile(points,splits=4){
 const out=[],n=points.length;
 const cat=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
 for(let i=0;i<n;i++)for(let j=0;j<splits;j++){
  const a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n],d=points[(i+2)%n],t=j/splits;
  out.push(new T.Vector2(cat(a.x,b.x,c.x,d.x,t),cat(a.y,b.y,c.y,d.y,t)));
 }
 return out;
}
// Finite light centered in front of the box and raised above its vertical axis.
export const bagKeyPosition=Object.freeze([0,4.45,7.8]);
export function floorProjection(x,y,z,floor=-1.24){
 const [lx,ly,lz]=bagKeyPosition,reach=Math.max(0,z-floor)/Math.max(.5,lz-z);
 return [x+(x-lx)*reach,y+(y-ly)*reach];
}
// Soften the coverage itself. Never draw the unfiltered silhouette or rely on Canvas filter support.
export function blurShadowPixels(img,w,h,r,power=1,workA=new Float32Array(w*h),workB=new Float32Array(w*h)){
 const n=w*h,span=2*r+1;
 for(let j=0;j<n;j++)workA[j]=img[j*4+3]/255;
 for(let pass=0;pass<3;pass++){
  for(let y=0;y<h;y++){const j=y*w;let s=0;for(let x=0;x<=r&&x<w;x++)s+=workA[j+x];for(let x=0;x<w;x++){
   workB[j+x]=s/span;if(x-r>=0)s-=workA[j+x-r];if(x+r+1<w)s+=workA[j+x+r+1];
  }}
  for(let x=0;x<w;x++){let s=0;for(let y=0;y<=r&&y<h;y++)s+=workB[y*w+x];for(let y=0;y<h;y++){
   workA[y*w+x]=s/span;if(y-r>=0)s-=workB[(y-r)*w+x];if(y+r+1<h)s+=workB[(y+r+1)*w+x];
  }}
 }
 for(let j=0;j<n;j++){const k=j*4;img[k]=57;img[k+1]=29;img[k+2]=41;img[k+3]=Math.round(255*Math.min(1,workA[j]*power));}
 return img;
}
function silhouetteHull(p){
 if(p.length<3)return p;
 p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]), edge=[];
 for(let turn=0;turn<2;turn++){
  const start=edge.length;
  for(let i=0;i<p.length;i++){
   const q=p[turn?p.length-1-i:i];while(edge.length>start+1&&cross(edge[edge.length-2],edge.at(-1),q)<=0)edge.pop();
   edge.push(q);
  }
  edge.pop();
 }
 return edge;
}
export function crownGrain(x,y,v){
 const k=T.MathUtils.smoothstep(v,.55,.91);
 if(!k)return 0;
 const h=(Math.imul(x+31,0x45d9f3b)^Math.imul(y+71,0x119de1f3))|0;
 const r=(Math.imul(h^h>>>16,0x45d9f3b)>>>0)/4294967296;
 // Fine cross-directional fibers and a little irregularity, with no animated speckle.
 const warp=Math.cos(x*1.34+.39*Math.sin(y*.34)),weft=Math.sin(y*1.42+.28*Math.sin(x*.29));
 return k*(.31*warp+.23*weft+.45*(2*r-1));
}
function crownTexture(color){
 const c=document.createElement('canvas');c.width=382;c.height=328;
 const k=c.getContext('2d'),pixels=k.createImageData(c.width,c.height);
 const palette=[(color>>16)&255,(color>>8)&255,color&255];
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const g=crownGrain(x,y,1-y/(c.height-1)),at=4*(y*c.width+x);
  for(let i=0;i<3;i++)pixels.data[at+i]=palette[i]+g*32;
  pixels.data[at+3]=255;
 }
 k.putImageData(pixels,0,0);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}
export const zipHingeLimits=Object.freeze([[-.12,.54],[-.28,.21],[-.46,-.19]]);
const zipRest=Object.freeze([.30,-.04,-.215]);
export function zipGravityTarget(bagRotation){
 const down=v(0,-.91,-.41).applyQuaternion(bagRotation.clone().invert());
 const raw=[.82*Math.atan2(-down.z,-down.y),zipRest[1],zipRest[2]+Math.atan2(down.x,-down.y)*.27];
 return raw.map((q,i)=>T.MathUtils.clamp(q,...zipHingeLimits[i]));
}
export function trayFloatZ(seat,nearest){
 return Math.max(seat,-1.24+.15-nearest);
}
export function cubeShadowTuning(x,y,z,w,h,iw,ih,sceneSpan){
 const lift=Math.max(0,z-.08),P=ih/sceneSpan;
 const rx=w*P*(.80+.20*lift),ry=h*P*(.73+.19*lift);
 return {x:Math.min(iw-rx*.26,iw*.5+x*P+lift*3.1),
  y:Math.min(ih-ry*.25,ih*.5-y*P+lift*37),rx,ry};
}
export function bagShadowProfile(near,far){
 const spread=T.MathUtils.clamp((far-near-1)/1.05,0,1);
 return {outerBlur:6+Math.round(3*spread),innerBlur:2+Math.round(T.MathUtils.clamp(near*3.2,0,2)),
  innerOpacity:T.MathUtils.clamp(.84-near*.36,.56,.81)};
}
export function pendulumStep(axis,target,dt){
 axis.speed+=(36*(target-axis.angle)-7.4*axis.speed)*dt;
 axis.angle+=axis.speed*dt;
 if(Math.abs(target-axis.angle)<.0013&&Math.abs(axis.speed)<.006){axis.angle=target;axis.speed=0;}
 return axis;
}
function zipTulip(group){
 const gold=mat(0xcbb184,.31,.67),aged=mat(0x5c5148,.42,.49),claret=mat(0x7d3434,.39,.09),cream=mat(0xdac39a,.68);
 const anchor=new T.Group();anchor.userData.zipCharmAnchor=true;anchor.position.set(-1.073,.624,.029);group.add(anchor);
 const ring=(r,t,p,x,y,z,rx=0)=>{const a=mesh(new T.TorusGeometry(r,t,7,22),gold,p,x,y,z);a.rotation.x=rx;return a;};
 ring(.046,.010,anchor,-.024,-.034,.037,.24);
 tube([[.009,0,0],[-.065,-.047,.042],[-.164,-.124,.068]],.017,anchor,gold);
 const ch=new T.Group();ch.position.set(-.165,-.114,.069);anchor.add(ch);group.userData.zipCharm=ch;
 const wire=(points,r=.013,m=gold)=>tube(points,r,ch,m);
 const clasp=wire([[0,.01,0],[-.047,-.044,.013],[-.039,-.154,.019],[.015,-.17,.003],[.034,-.077,-.005],[.015,-.02,0]],.016);
 clasp.userData.zipCharmClasp=true;
 ring(.052,.012,ch,-.013,-.225,.015,.1);
 // Openwork bloom: curled gold edge, two cut-outs and the small claret inset.
 const outline=wire([[-.020,-.269,.018],[-.119,-.323,.023],[-.196,-.422,.018],[-.207,-.548,.024],[-.137,-.587,.034],[-.04,-.577,.037],[.104,-.556,.029],[.205,-.487,.023],[.190,-.448,.028],[.113,-.423,.032],[.090,-.345,.026],[.033,-.31,.019],[-.020,-.269,.018]]);
 outline.userData.tulipContour=true;
 wire([[-.131,-.578,.031],[-.07,-.461,.047],[-.018,-.376,.043],[.033,-.31,.02]]);
 wire([[-.123,-.573,.049],[-.020,-.487,.056],[.097,-.431,.05],[.143,-.429,.043]],.011);
 function inset(points,z,m){
  const q=new T.Shape();points.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();
  const o=mesh(new T.ExtrudeGeometry(q,{depth:.006,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2,steps:1}),m,ch,0,0,z);o.userData.tulipEnamel=true;
 }
 inset([[-.106,-.339],[-.036,-.311],[.006,-.342],[-.012,-.401],[-.071,-.414],[-.11,-.378]],.032,cream);
 inset([[.047,-.322],[.080,-.336],[.100,-.399],[.059,-.420],[.021,-.408]],.034,claret);
 ring(.033,.008,ch,-.142,-.621,.030,.38);
 wire([[-.145,-.657,.03],[-.203,-.711,.012],[-.192,-.822,.006],[-.138,-.89,.008],[-.082,-.858,.009],[-.063,-.751,.013],[-.114,-.695,.03],[-.145,-.657,.03]],.012,aged);
 wire([[-.155,-.674,.036],[-.121,-.725,.038],[-.123,-.813,.024],[-.143,-.883,.018]],.009,aged);
 ch.rotation.set(...zipRest);ch.userData.hinges=zipRest.map(angle=>({angle,speed:0}));
}
export function backpack(atlas,physicalLight=false){
 const printed=map=>physicalLight?new T.MeshStandardMaterial({map,roughness:.82,metalness:0}):new T.MeshBasicMaterial({map});
 const group=new T.Group();
 // Trace the supplied photograph's silhouette in pixel coordinates.
 const coords=[[240,116],[276,121],[312,136],[345,159],[374,192],[395,226],[409,270],[417,326],[423,405],[427,492],[420,529],[404,550],[382,562],[342,571],[143,571],[94,567],[67,557],[53,531],[50,492],[53,408],[56,328],[61,270],[75,226],[99,188],[130,157],[164,136],[201,121]];
 const xy=(x,y)=>[(x-240)/162,(355-y)/162], outline=roundProfile(coords.map(q=>new T.Vector2(...xy(...q))));
 // The texture closes the shell: omit the coincident rigid face underneath.
 function openArtworkCap(g,sign){
  const n=g.attributes.normal, chunks=g.groups.map(b=>({...b}));g.clearGroups();
  for(const b of chunks){
   if(b.materialIndex!==0){g.addGroup(b.start,b.count,b.materialIndex);continue;}
   let from=b.start;
   for(let i=b.start;i<b.start+b.count;i+=3)if(sign*n.getZ(i)>.85){if(i>from)g.addGroup(from,i-from,b.materialIndex);from=i+3;}
   if(from<b.start+b.count)g.addGroup(from,b.start+b.count-from,b.materialIndex);
  }
 }
 const widthAt=y=>Math.max(0,Math.min(1,(y-.18)/1.31));
 const slope=y=>Math.pow(widthAt(y),1.2)*.13;
 function shell(spec){
  const [id,sx,sy,offset,z,depth,wall,panel,bend]=spec;
  const patterned=id==='posteriore'&&typeof document!=='undefined';
  const shape=new T.Shape(outline.map(p=>new T.Vector2(p.x*sx,p.y*sy+offset)));
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:8,steps:3,bevelSize:.039,bevelThickness:.052,curveSegments:20});
  const p=g.attributes.position;
  if(patterned){
   // Put the artwork on the rear hull itself, including its rear-facing bevel.
   const n=g.attributes.normal, uv=g.attributes.uv, old=g.groups.map(q=>({...q}));g.clearGroups();
   for(let i=0;i<p.count;i++)uv.setXY(i,.5-p.getX(i)/2.29,.5+(p.getY(i)+.08)/2.73);
   for(const q of old){let run=q.start,last=-1;for(let i=q.start;i<q.start+q.count;i+=3){
    const t=(n.getZ(i)+n.getZ(i+1)+n.getZ(i+2))/3, m=t<-.33&&(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3<depth*.16?2:q.materialIndex;
    if(m!==last){if(last>=0)g.addGroup(run,i-run,last);run=i;last=m;}
   }if(last>=0)g.addGroup(run,q.start+q.count-run,last);}
  }
  for(let i=0;i<p.count;i++){
   const y=p.getY(i),thick=p.getZ(i),k=widthAt(y),mid=depth*.5;
   // Soft padding narrows at the crown, unlike a straight, rigid extrusion.
   const taper=1-(bend===0?.34:.53)*k*k;
   const lip=Math.abs(thick-mid)/Math.max(.09,mid), dome=.099*k*k*Math.min(1,lip);
   p.setY(i,y-dome);p.setZ(i,mid+(thick-mid)*taper+bend*slope(y));
  }
  if(id==='anteriore')openArtworkCap(g,1);p.needsUpdate=true;g.computeVertexNormals();
  const mats=[mat(panel,.87),mat(wall,.78)];
  if(typeof document!=='undefined'){
   const uv=g.attributes.uv, grain=crownTexture(wall);
   // Apply only to the material wrapping around the side, not to the printed caps.
   for(const q of g.groups)if(q.materialIndex===1)for(let i=q.start;i<q.start+q.count;i++){
    const u=T.MathUtils.clamp(.50+.23*p.getX(i)+.57*(p.getZ(i)-depth*.5),0,1);
    const v=T.MathUtils.clamp((p.getY(i)+1.55)/3.03,0,1);
    uv.setXY(i,u,v);
   }
   mats[1]=physicalLight?new T.MeshStandardMaterial({map:grain,bumpMap:grain,bumpScale:.011,roughness:.87}):new T.MeshBasicMaterial({map:grain});mats[1].userData.crownGrain=true;
  }
  if(patterned)mats.push(printed(rearTulip()));
  const o=mesh(g,mats,group,0,0,z);o.userData.shell=id;return o;
 }
 const specs=[
  ['anteriore',1,.997,0,-.055,.265,0xb99173,0x775044,-1],
  ['soffietto',.955,.86,-.22,-.688,.574,0x65473b,0x644438,0],
  ['posteriore',.955,.974,-.022,-.889,.247,0xa27d66,0x714b38,1]
 ];
 for(const item of specs)shell(item);
 const fp=[],fu=[],fi=[],rings=[0,.29,.55,.77,.91,1],N=outline.length;
 for(let j=0;j<rings.length;j++)for(const p of outline){
  const u=rings[j],x=p.x*u,y=p.y*u,z=.291+.127*(1-u*u)-.023*y-slope(y);
  fp.push(x,y,z);fu.push((x*162+240)/480,1-(355-y*162)/600);
 }
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;fi.push(a,b,a+N,b,b+N,a+N)}
 // A textured return rolls over the rim into the gusset instead of ending in air.
 for(const ring of [1])for(const p of outline){
  const y=p.y*(1-.016*ring)-.032*ring*widthAt(p.y);
  fp.push(p.x*(1+.022*ring),y,.291-.023*p.y-slope(p.y)-(.038+.075*widthAt(p.y))*ring);
  const x=p.x*.993;fu.push((x*162+240)/480,1-(355-p.y*.993*162)/600);
 }
 for(let j=rings.length-1;j<rings.length;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;fi.push(a,b,a+N,b,b+N,a+N)}
 const front=new T.BufferGeometry();front.setAttribute('position',new T.Float32BufferAttribute(fp,3));front.setAttribute('uv',new T.Float32BufferAttribute(fu,2));front.setIndex(fi);front.computeVertexNormals();
 mesh(front,printed(atlas),group,0,0,0).userData.frontArtwork=true;
 // The closure is a single leather strap hinged into the rear shell, not a front applique.
 const flapRows=[
  [.255,1.055,-.953],[.275,1.273,-.944],[.292,1.440,-.860],
  [.304,1.515,-.676],[.313,1.533,-.411],[.316,1.530,-.178],
  [.318,1.510,.010],[.331,1.437,.196],[.349,1.292,.321],
  [.376,1.083,.362],[.403,.879,.393],[.398,.729,.410],[.333,.669,.424]
 ];
 const flapSpine=new T.CatmullRomCurve3(flapRows.map(([w,y,z])=>v(w,y,z))), sides=16, depth=42;
 const fPositions=[],fUv=[],fIndices=[];
 const fEdgeL=[],fEdgeR=[];
 for(let j=0;j<=depth;j++){
  const t=j/depth,p=flapSpine.getPoint(t),frontMix=T.MathUtils.smoothstep(t,.50,.70);
  for(let i=0;i<=sides;i++){
   const k=i/sides*2-1,x=k*p.x-.012, y=p.y-k*k*(.033+.042*frontMix),z=p.z-k*k*.034;
   fPositions.push(x,y,z);
   const texU=(x*162+240)/480,texV=1-(355-y*162)/600;
   fUv.push(T.MathUtils.lerp(.485+k*.061,texU,frontMix),T.MathUtils.lerp(.70+t*.134,texV,frontMix));
   if(i===1)fEdgeL.push([x,y+.006,z+.008]);
   if(i===sides-1)fEdgeR.push([x,y+.006,z+.008]);
   if(j<depth&&i<sides){const a=j*(sides+1)+i,b=a+1,c=a+sides+1;fIndices.push(a,c,b,b,c,c+1);}
  }
 }
 const flapGeo=new T.BufferGeometry();flapGeo.setAttribute('position',new T.Float32BufferAttribute(fPositions,3));flapGeo.setAttribute('uv',new T.Float32BufferAttribute(fUv,2));flapGeo.setIndex(fIndices);flapGeo.computeVertexNormals();
 const outerFlap=printed(atlas);outerFlap.side=T.DoubleSide;
 mesh(flapGeo,outerFlap,group).userData.closureBridge=true;
 const flapLiner=mat(0x694e3e,.92);flapLiner.side=T.DoubleSide;
 const lining=mesh(flapGeo.clone(),flapLiner,group,0,-.015,-.012);lining.userData.closureLining=true;
 const flax=mat(0x987861,.81);for(const rim of [fEdgeL,fEdgeR])tube(rim,.008,group,flax);
 const sMat=mat(seam), bMat=mat(brown), gMat=mat(gold,.28,.78), leather=mat(0x493d32);
 const edge=outline.map(q=>[q.x*1.014,q.y*.995,.221-slope(q.y)]);edge.push(edge[0]);tube(edge,.010,group,mat(0x9d755b,.81));
 const zipper=coords.slice(18).concat(coords.slice(0,13)).map(q=>{const [x,y]=xy(...q);return [x*1.013,y,.046-slope(y)]});
 tube(zipper,.023,group,bMat);zipTulip(group);
 const zip=new T.CatmullRomCurve3(zipper.map(q=>v(...q)));
 const tooth=new T.InstancedMesh(geometry,gMat,70), dummy=new T.Object3D();
 for(let i=0;i<70;i++){const u=i/69;dummy.position.copy(zip.getPointAt(u));dummy.rotation.z=Math.atan2(zip.getTangentAt(u).y,zip.getTangentAt(u).x);dummy.scale.set(.016,.022,.036);dummy.updateMatrix();tooth.setMatrixAt(i,dummy.matrix)}group.add(tooth);
 const carry=[[-.36,1.10,-.941],[-.38,1.35,-.989],[-.37,1.62,-.955],[-.25,1.85,-.835],[0,1.97,-.773],[.25,1.85,-.835],[.38,1.61,-.955],[.39,1.33,-.989],[.35,1.10,-.941]];
 const loop=tube(carry,.067,group,bMat);loop.userData.carry=true;
 const topStitch=mat(0xab886e,.9);
 for(const side of [-1,1]){
  const anchor=mesh(new T.SphereGeometry(1,14,9),bMat,group,.355*side,1.12,-.930);anchor.scale.set(.088,.173,.060);anchor.userData.carryAnchor=true;
  tube([[.416*side,1.016,-.981],[.422*side,1.13,-.992],[.40*side,1.25,-.982]],.009,group,topStitch);
 }

 // The padded straps leave their stitched upper tabs, bow away from the back,
 // and fold back into lower side wings. A closed cross-section stays legible edge-on.
 for(const side of [-1,1]){
  const curve=[
   [.218*side,1.095,-.806],[.247*side,.951,-.899],[.285*side,.703,-.957],
   [.362*side,.407,-1.053],[.476*side,.080,-1.141],
   [.589*side,-.27,-1.233],[.649*side,-.60,-1.264],
   [.726*side,-.90,-1.108],[.795*side,-1.065,-.944],[.827*side,-1.118,-.859]];
  const path=new T.CatmullRomCurve3(curve.map(q=>v(...q)),false,'centripetal');
  const radial=8,steps=34,positions=[],ids=[],left=[],right=[];
  const h=new T.Vector3(),cross=new T.Vector3(),normal=new T.Vector3(),W=new T.Vector3(0,0,1);
  function frame(t){
   const q=path.getPointAt(t);path.getTangentAt(t,h);cross.crossVectors(h,W).normalize();normal.crossVectors(cross,h).normalize();
   if(normal.z<0)normal.negate();return q;
  }
  for(let i=0;i<=steps;i++){
   const t=i/steps,q=frame(t),wide=.072+.031*Math.sin(Math.PI*t)+.010*Math.sin(Math.PI*t*2.7),d=.016+.016*Math.sin(.85*Math.PI*t);
   left.push(q.clone().addScaledVector(cross,wide*.81).addScaledVector(normal,-d*.82).toArray());
   right.push(q.clone().addScaledVector(cross,-wide*.81).addScaledVector(normal,-d*.82).toArray());
   for(let j=0;j<radial;j++){
    const a=2*pi*j/radial;
    positions.push(...q.clone().addScaledVector(cross,Math.cos(a)*wide).addScaledVector(normal,Math.sin(a)*d).toArray());
    if(i<steps){const k=i*radial+j,nx=i*radial+(j+1)%radial;ids.push(k,nx,k+radial,nx,nx+radial,k+radial)}
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(ids);geo.computeVertexNormals();
  const cloth=leather.clone();cloth.side=T.DoubleSide;
  const padded=mesh(geo,cloth,group);padded.userData.rearDetail=true;padded.userData.strap=true;
  const piping=mat(0x9e7958,.91);
  for(const edge of [left,right])tube(edge,.007,group,piping).userData.rearDetail=true;
  function anchor(x,y,z,angle,isTop){
   const shape=new T.Shape();shape.moveTo(-.087,-.105);shape.quadraticCurveTo(-.098,-.105,-.105,-.085);
   shape.lineTo(-.102,.085);shape.quadraticCurveTo(-.098,.114,-.065,.124);shape.lineTo(.065,.124);shape.quadraticCurveTo(.104,.118,.106,.085);
   shape.lineTo(.108,-.07);shape.quadraticCurveTo(.096,-.118,.062,-.129);shape.lineTo(-.062,-.129);shape.quadraticCurveTo(-.083,-.126,-.087,-.105);
   const patch=mesh(new T.ExtrudeGeometry(shape,{depth:.027,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:8}),mat(isTop?0x624434:0x5d4334,.88),group,x,y,z);
   patch.rotation.z=angle;patch.userData.rearDetail=true;patch.userData.strapAnchor=true;
   const box=[[-.078,-.084,-.014],[.077,-.084,-.014],[.08,.097,-.014],[-.078,.097,-.014],[-.078,-.084,-.014]];
   const stitch=tube(box,.006,patch,piping);stitch.userData.rearDetail=true;
  }
  anchor(.226*side,.98,-.896,-.11*side,true);
  anchor(.803*side,-1.103,-.918,-.51*side,false);
  const p=path.getPointAt(.59);
  const buckle=mesh(new T.TorusGeometry(.080,.0115,8,24),gMat,group,p.x,p.y,p.z-.032);
  buckle.scale.set(1.35,.76,1);buckle.rotation.z=-side*.22;buckle.userData.rearDetail=true;
 }
 tube([[-.88,.41,-.958],[-.42,.455,-.964],[0,.455,-.964],[.42,.455,-.964],[.88,.41,-.958]],.023,group,gMat).userData.rearDetail=true;
 // Distinct zip rails on both outer lobes and the recessed, flexible middle compartment.
 const sideArch=coords.slice(18).concat(coords.slice(0,13));
 for(const [j,z,sign] of [[1,-.401,0],[2,-.796,1]]){
  const pp=sideArch.map(q=>{const [x,y]=xy(...q);return [x*(j===1?.977:.977),j===1?y*.86-.223:y*.974-.022,z+sign*slope(y)]});
  tube(pp,.026,group,mat(j===1?0x34241c:0xae876e,.78));
  tube(pp.map(([x,y,z])=>[x*1.003,y+.007,z+.017]),.0095,group,gMat);
  const a=pp[j%2?pp.length-4:3];const pull=mesh(new T.TorusGeometry(.026,.008,6,14),gMat,group,a[0],a[1]-.058,z+.02);pull.scale.y=1.55;
 }
 for(const sign of [-1,1]){
  const rail=[ [.79*sign,.34,-.42],[.94*sign,.04,-.42],[1.035*sign,-.43,-.42],[1.06*sign,-.82,-.42],[.99*sign,-1.23,-.42] ];
  const strap=mat(0x513627,.83);tube(rail,.026,group,strap);
  const join=mesh(new T.TorusGeometry(.061,.012,8,18),gMat,group,1.08*sign,-.54,-.48);join.rotation.y=Math.PI/2;join.scale.y=1.31;
 }
 const k=mesh(new T.TorusGeometry(.045,.013,7,18),gMat,group,-.77,.32,-.966);k.userData.rearDetail=true;
 const bnd=new T.Box3();group.updateMatrixWorld(true);for(const child of group.children)if(child.userData.shell)bnd.union(new T.Box3().setFromObject(child));group.userData.pivot=bnd.getCenter(new T.Vector3());
 return group;
}
export const PACK_VIEW={x:156,y:86,w:456,h:446};
export function photoGrid(cols,rows){
 return Array.from({length:cols*rows},(_,i)=>({x:i%cols,y:Math.floor(i/cols),u:(i%cols)/cols,v:1-(Math.floor(i/cols)+1)/rows}));
}
// Attraction is allowed only after leaving the starting socket, or for an already loose tile.
export function socketMagnet(distance,armed,latched){
 return {armed:armed||distance>.199,latched:armed&&distance<(latched?.172:.127)};
}
export const bagShadowTone=Object.freeze({penumbra:.41,contact:.74,underlayOffset:.085});
export const bagPresentation=Object.freeze({clearance:.31,verticalLift:.12,keyPower:148,fillPower:1.10});
export function bagDisplayCenter(bag,shellOnly=false){
 bag.updateWorldMatrix(true,true);
 const box=new T.Box3(),temp=new T.Box3();
 for(const child of bag.children){
  if(child.userData.zipCharmAnchor||shellOnly&&!child.userData.shell)continue;
  box.union(temp.setFromObject(child,true));
 }
 return box.getCenter(new T.Vector3());
}
export function cubeHoverAmount(a,active,dt,reduce){
 if(reduce)return 0;
 const target=active?1:0, v=target+(a-target)*Math.exp(-dt*(active?24:19));
 return Math.abs(v-target)<.015?target:v;
}
export function createBoxModels(onFrame){
 const engineCanvas=document.createElement('canvas'), gl=engineCanvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
 const renderer=gl?new T.WebGLRenderer({canvas:engineCanvas,context:gl,alpha:true,antialias:true,powerPreference:'high-performance'}):canvasRenderer();
 renderer.setPixelRatio(1);renderer.setClearColor(0,0);renderer.setSize(PACK_VIEW.w,PACK_VIEW.h,false);
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;
 const image=document.createElement('canvas'),bagGrade=document.createElement('canvas'),shadeCanvas=document.createElement('canvas'),contactCanvas=document.createElement('canvas');
 image.width=bagGrade.width=PACK_VIEW.w;image.height=bagGrade.height=PACK_VIEW.h;
 const bg=bagGrade.getContext('2d'),duotone=bg.createLinearGradient(0,0,0,bagGrade.height);
 [[0,'#ffe2a64a'],[.30,'#ffe7c42b'],[.53,'#ffe2b410'],[.65,'#38242303'],[.83,'#3f25332c'],[1,'#2919235b']].forEach(([p,c])=>duotone.addColorStop(p,c));
 const rShadow=.25,sw=Math.ceil(image.width*rShadow),shh=Math.ceil(image.height*rShadow);
 shadeCanvas.width=contactCanvas.width=sw;shadeCanvas.height=contactCanvas.height=shh;
 const sh=shadeCanvas.getContext('2d',{willReadFrequently:true}),ch=contactCanvas.getContext('2d',{willReadFrequently:true});
 const fa=new Float32Array(sw*shh),fb=new Float32Array(sw*shh),projected=new T.Vector3(),sculptPoints=new WeakMap();
 const ctx=image.getContext('2d'), sc=new T.Scene(), size=4.08, aspect=PACK_VIEW.w/PACK_VIEW.h;
 const cam=new T.OrthographicCamera(-size*aspect/2,size*aspect/2,size/2,-size/2,.01,35);
 cam.position.set(0,0,8);cam.lookAt(0,0,0);
 const hemi=new T.HemisphereLight(0xffedda,0xaa8870,1.65), key=new T.DirectionalLight(0xfff0db,2.1), rim=new T.DirectionalLight(0xe4efff,1.14);
 const bagLamp=new T.PointLight(0xffe6c6,bagPresentation.keyPower,0,2);
 bagLamp.position.set(...bagKeyPosition);bagLamp.visible=false;
 key.position.set(-2,4,5);rim.position.set(3,3,-4);sc.add(hemi,key,rim,bagLamp);for(const l of [hemi,key,rim])l.layers.enable(1);
 const bagRoot=new T.Group(), robRoot=new T.Group();sc.add(bagRoot,robRoot);
 const atlas={}, pending={}, objects={};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let kind='', dirty=true, anim=false, wasOpen=false, start=0, last=0, grabbed=null, regroup=false, returningCube=null, hovered=null;
 const contact=new T.Box3(),supportMesh=new T.Box3();
 const loader=new T.TextureLoader();
 function prep(name){
  if(name==='original'||pending[name])return;
  pending[name]=loader.loadAsync('./assets/regalo-'+name+'.jpg').then(tex=>{
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
   atlas[name]=tex;
   if(name==='viola'){
     const bag=backpack(tex,!!gl);bag.scale.setScalar(.99);bag.position.copy(bag.userData.pivot).multiplyScalar(-.99);
     const fitted=bagDisplayCenter(bag);bagRoot.position.set(0,-fitted.y+bagPresentation.verticalLift,0);
     bagRoot.add(bag);objects.viola=bag;
     // Keep the pivot centered on the approved body, even if the accessories are asymmetric.
     bagRoot.position.x=-bagDisplayCenter(bag,true).x;
     supportBag();
   }else objects.roby=tiles(tex);
   dirty=true;onFrame();
  }).catch(()=>{pending[name]=null});
 }
 function tiles(tex){
  const cols=12, rows=Math.round(cols*tex.image.height/tex.image.width), range=3.40, tall=range*tex.image.height/tex.image.width;
  const s=range/cols,t=tall/rows,material=new T.MeshBasicMaterial({map:tex}), side=[0x749e43,0x597b45,0x9b6239,0x4ea0b5,0xaa894d].map(x=>mat(x,.53));
  const warm=document.createElement('canvas');warm.width=tex.image.width;warm.height=tex.image.height;
  const wctx=warm.getContext('2d');wctx.drawImage(tex.image,0,0);wctx.fillStyle='rgba(255,235,184,.19)';wctx.fillRect(0,0,warm.width,warm.height);
  const litTex=new T.CanvasTexture(warm);litTex.colorSpace=T.SRGBColorSpace;litTex.anisotropy=tex.anisotropy;
  const litFace=new T.MeshBasicMaterial({map:litTex});
  const q=(n)=>{const a=Math.sin(n*51.139+1.91)*7514.9;return a-Math.floor(a)};
  const list=[];
  for(const [id,p] of photoGrid(cols,rows).entries()){
   const g=new T.BoxGeometry(s*.995,t*.995,s*.94),uv=g.attributes.uv;
   // Front and back follow the original pixel artwork; retain solid colored cube sides.
   for(let j=16;j<24;j++)uv.setXY(j,p.u+uv.getX(j)/cols,p.v+uv.getY(j)/rows);
   const m=side[Math.floor(q(id+33)*side.length)], o=mesh(g,[m,m,m,m,material,material],robRoot);
   const home=v((p.x+.5)*s-range/2,tall/2-(p.y+.5)*t,.1);
   const shuffled=(id*73+11)%(cols*rows), gx=shuffled%cols,gy=Math.floor(shuffled/cols), spread=.307;
   const from=v((gx-(cols-1)/2)*spread+(q(id+4)-.5)*.24,(gy-(rows-1)/2)*spread+(q(id+6)-.5)*.24,-.58+q(id+2)*.71);
   const rot=v((q(id+77)-.5)*2.65,(q(id+29)-.5)*3.2,(q(id+17)-.5)*2.8);
   o.userData={home,from,rot,delay:q(id+72)*.51,kick:0,hover:0,plain:o.material,lit:[m,m,m,m,litFace,litFace]};list.push(o);
  }
  return list;
 }
 function select(name,open=false){
  if(name===kind)return;clearHover();kind=name;wasOpen=open;anim=false;grabbed=null;returningCube=null;regroup=false;start=open?performance.now()-2400:0;
  robRoot.visible=name==='roby';bagRoot.visible=name==='viola';
  bagLamp.visible=bagRoot.visible;key.visible=!bagRoot.visible;
  hemi.intensity=bagRoot.visible?bagPresentation.fillPower:1.65;rim.intensity=bagRoot.visible?.52:1.14;
  renderer.setKeyDirection?.(bagRoot.visible?[0,.50,.86]:null);dirty=true;prep(name);onFrame();
 }
 function replay(scatterIfDone=false){
  if(kind!=='roby'||!objects.roby)return;
  clearHover();
  const anyLoose=objects.roby.some(o=>o.userData.manual||o.position.distanceToSquared(o.userData.home)>.0005);
  regroup=anyLoose||!scatterIfDone;
  for(const o of objects.roby){
   const f=o.userData;f.rejoin=regroup?o.position.clone():null;f.rejoinRot=regroup?new T.Vector3(o.rotation.x,o.rotation.y,o.rotation.z):null;
   f.manual=null;f.landing=0;f.kick=0;f.motion=null;f.floatManual=false;
  }
  grabbed=null;returningCube=null;start=performance.now();dirty=true;onFrame();
 }
 function choreograph(o,to,mode,lag=0){
  const u=o.userData;
  u.manual ||= o.position.clone();
  u.landing=0;u.floatManual=false;
  if(reduce){
   u.manual=mode==='home'?null:to.clone();u.motion=null;o.position.copy(to);o.rotation.set(0,0,0);return;
  }
  u.motion={from:o.position.clone(),to:to.clone(),startScale:o.scale.x,spin:new T.Vector3(o.rotation.x,o.rotation.y,o.rotation.z),
   t:performance.now()+lag,ms:mode==='home'?410+122*Math.min(2,o.position.distanceTo(to)):545,mode};
 }
 function scatter(){
  if(kind!=='roby'||!objects.roby)return;
  clearHover();grabbed=null;returningCube=null;
  for(const [i,o] of objects.roby.entries()){
   const p=o.userData.from, end=v(T.MathUtils.clamp(p.x,-1.82,1.82),T.MathUtils.clamp(p.y,-1.80,1.80),.095);
   choreograph(o,end,'scatter',(i%12)*13);
  }
  dirty=true;onFrame();
 }
 let neutralBagZ=null,bagNear=.31,bagFar=1.6;
 function supportBag(){
  bagRoot.position.z=0;bagRoot.updateMatrixWorld(true);
  if(objects.viola){
   contact.makeEmpty();objects.viola.traverse(o=>{if(o.userData.shell)contact.union(supportMesh.setFromObject(o))});
   neutralBagZ??=-1.24+bagPresentation.clearance-contact.min.z;
   bagRoot.position.z=trayFloatZ(neutralBagZ,contact.min.z);bagRoot.updateMatrixWorld(true);
   bagNear=1.24+bagRoot.position.z+contact.min.z;bagFar=1.24+bagRoot.position.z+contact.max.z;
  }
 }
 function reset(name){
  clearHover();
  if(name==='viola'){bagRoot.rotation.set(.16,.10,0);const c=objects.viola?.userData.zipCharm;if(c)c.userData.hinges.forEach((h,i)=>{h.angle=zipRest[i];h.speed=0;});supportBag()}
  if(name==='roby'){robRoot.rotation.set(0,0,0);for(const cube of objects.roby||[]){const f=cube.userData;f.kick=0;f.manual=null;f.rejoin=null;f.rejoinRot=null;f.landing=0;f.motion=null;f.floatManual=false;}}
  wasOpen=false;start=0;dirty=true;grabbed=null;regroup=false;onFrame()
 }
 bagRoot.rotation.set(.16,.10,0);
 let cachedShadowPose='';
 function compositeBagShadow(){
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(shadeCanvas,0,0,image.width,image.height);
  ctx.drawImage(contactCanvas,0,0,image.width,image.height);
  ctx.restore();
 }
 function castBagShadow(){
  const bag=objects.viola;
  if(!bag)return;
  const pose=bagRoot.quaternion.toArray().join(',')+':'+bagRoot.position.z;
  if(pose===cachedShadowPose){compositeBagShadow();return}
  cachedShadowPose=pose;bagRoot.updateMatrixWorld(true);
  for(const k of [sh,ch]){k.clearRect(0,0,sw,shh);k.fillStyle='#000'}
  function fillHull(k,points){const hull=silhouetteHull(points);if(hull.length<3)return;k.beginPath();for(let i=0;i<hull.length;i++)k[i?'lineTo':'moveTo'](...hull[i]);k.closePath();k.fill()}
  bag.traverse(o=>{
   if(!o.userData.shell&&!o.userData.carry&&!o.userData.closureBridge)return;
   let points=sculptPoints.get(o.geometry);
   if(!points){
    points=[];const a=o.geometry.attributes.position,S=new Set();
    for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=[x,y,z].map(n=>Math.round(n*66)).join();if(!S.has(k)){S.add(k);points.push([x,y,z])}}
    sculptPoints.set(o.geometry,points);
   }
   const penumbra=[],contactEdge=[];
   for(const [x,y,z] of points){
    projected.set(x,y,z).applyMatrix4(o.matrixWorld);
    const [u,v]=floorProjection(projected.x,projected.y,projected.z);
    const texel=[sw*.5+u*shh/size,shh*.5-v*shh/size];
    penumbra.push([texel[0],texel[1]+bagShadowTone.underlayOffset*shh/size]);if(projected.z < -1.24+bagNear+.255&&!o.userData.carry)contactEdge.push(texel);
   }
   fillHull(sh,penumbra);fillHull(ch,contactEdge);
  });
  const a=sh.getImageData(0,0,sw,shh),b=ch.getImageData(0,0,sw,shh);
  const tone=bagShadowProfile(bagNear,bagFar);
  blurShadowPixels(a.data,sw,shh,tone.outerBlur,bagShadowTone.penumbra,fa,fb);
  blurShadowPixels(b.data,sw,shh,tone.innerBlur,tone.innerOpacity,fa,fb);
  // At grazing turns the cast can approach the wall; feather before the tray boundary.
 for(let y=0;y<shh;y++)for(let x=0;x<sw;x++){
  const edge=Math.min(1,x/7,(sw-1-x)/7,y/6,(shh-1-y)/9);
  if(edge<1){const i=4*(y*sw+x)+3,w=edge*edge*(3-2*edge);a.data[i]*=w;b.data[i]*=w;}
 }
 sh.putImageData(a,0,0);ch.putImageData(b,0,0);compositeBagShadow();
 }
 function cubeShadow(o){
  const g=o.geometry.parameters,{x,y,rx,ry}=cubeShadowTuning(o.position.x,o.position.y,o.position.z,g.width,g.height,image.width,image.height,size);
  ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
  const gleam=ctx.createRadialGradient(0,0,0,0,0,rx);
  gleam.addColorStop(0,'rgba(35,21,29,.89)');gleam.addColorStop(.39,'rgba(35,21,29,.70)');gleam.addColorStop(.72,'rgba(39,26,34,.31)');gleam.addColorStop(1,'rgba(39,26,34,0)');
  ctx.fillStyle=gleam;ctx.fillRect(-rx,-rx,2*rx,2*rx);ctx.restore();
 }
 function tick(name,opened,t){
  select(name,opened); if(!objects[name])return null;
  if(opened&&!wasOpen&&kind==='roby'){start=t;dirty=true}
  wasOpen=opened;
  if(dirty||anim){
   const dt=Math.max(.001,Math.min(.05,(t-last)/1000));last=t;anim=false;
   if(kind==='roby'){
    const a=opened?(reduce?10:Math.max(0,(t-start)/1000)):0;
    for(const o of objects.roby){
     o.scale.setScalar(1);
     const u=o.userData,f=T.MathUtils.clamp((a-(regroup?.07:.19)-u.delay*(regroup?.6:1))/1.07,0,1),p=f*f*(3-2*f), hop=Math.sin(p*Math.PI)*(.16+u.delay);
     if(u.motion){
      const m=u.motion,tau=T.MathUtils.clamp((t-m.t)/m.ms,0,1),p=tau*tau*(3-2*tau);
      o.position.lerpVectors(m.from,m.to,p);o.position.z+=Math.sin(Math.PI*p)*(m.mode==='home'?.82:.61);
      if(m.mode==='home')o.scale.setScalar(m.startScale+(1-m.startScale)*p+.29*Math.sin(Math.PI*p));
      const turn=m.mode==='home'?Math.PI*2:Math.PI*.78;
      o.rotation.set(m.spin.x*(1-p)+Math.sin(Math.PI*p)*.42,m.spin.y*(1-p)+turn*p,m.spin.z*(1-p)+(m.mode==='scatter'?u.rot.z*.37*p:0));
      if(tau>=1){u.manual=m.mode==='home'?null:m.to.clone();u.motion=null;o.position.copy(m.to);if(m.mode==='home'){o.rotation.set(0,0,0);if(returningCube===o)returningCube=null}}else anim=true;
     }else if(u.manual){
      o.position.copy(u.manual);o.rotation.set(.19,.24,.14);
      if(u.floatManual){o.position.z=Math.max(1.0,o.position.z);o.scale.setScalar(1.34);o.rotation.set(.29,-.23,-.14)}
      if(u.landing){const q=T.MathUtils.clamp((t-u.landing)/225,0,1);o.position.z+=.38*(1-q)*(1-q)+Math.sin(q*7)*.09*(1-q);o.rotation.x*=1+.9*(1-q);o.scale.setScalar(1+.16*(1-q));if(q<1)anim=true;else u.landing=0;}
      if(grabbed?.tile===o){
       if(grabbed.latched){o.position.copy(u.home);o.position.z+=.08;o.rotation.set(0,0,0)}
       else {o.position.z=1.23;o.rotation.set(.40,-.30,-.18);o.scale.setScalar(1.43)}
      }
     }else{
      const R=u.rejoinRot||u.rot;o.position.lerpVectors(u.rejoin||u.from,u.home,p);o.position.z+=hop;
      o.rotation.set(R.x*(1-p),R.y*(1-p),R.z*(1-p));
      if(opened&&f<1)anim=true;
     }
     const highlight=hovered===o&&!u.motion&&!grabbed&&opened;
     if(u.hover||highlight)u.hover=cubeHoverAmount(u.hover,highlight,dt,reduce);
     if(u.hover!==(highlight&&!reduce?1:0))anim=true;
     if(u.hover&&!u.motion&&!grabbed){
      o.scale.multiplyScalar(1+.095*u.hover);o.position.y+=.028*u.hover;o.position.z+=.14*u.hover;
      o.rotation.x+=.12*u.hover;o.rotation.y-=.11*u.hover;
     }
     o.material=highlight?u.lit:u.plain;
    }
   }
   if(kind==='viola'){
    const c=objects.viola.userData.zipCharm,H=c.userData.hinges;
    const targets=zipGravityTarget(bagRoot.quaternion);
    for(let i=0;i<3;i++){
     if(reduce){H[i].angle=targets[i];H[i].speed=0}else{
      pendulumStep(H[i],targets[i],dt);
      const safe=T.MathUtils.clamp(H[i].angle,...zipHingeLimits[i]);
      if(safe!==H[i].angle){H[i].angle=safe;H[i].speed*=-.23;}
     }
     if(H[i].speed!==0||H[i].angle!==targets[i])anim=true;
    }
    c.rotation.set(H[0].angle,H[1].angle,H[2].angle);
   }
   const floating=[];
   if(kind==='roby')for(const o of objects.roby){
    if((o.userData.floatManual||o===hovered||o===returningCube&&o.userData.motion)&&!(o===grabbed?.tile&&grabbed.latched))floating.push(o);
   }
   if(kind==='roby'&&grabbed?.moved&&!grabbed.latched&&!floating.includes(grabbed.tile))floating.push(grabbed.tile);
   ctx.clearRect(0,0,image.width,image.height);
   for(const o of floating)o.visible=false;
   renderer.render(sc,cam);
   if(kind==='viola'){
    castBagShadow();
    bg.clearRect(0,0,bagGrade.width,bagGrade.height);
    bg.drawImage(renderer.domElement,0,0,bagGrade.width,bagGrade.height);
    bg.globalCompositeOperation='source-atop';bg.fillStyle=duotone;bg.fillRect(0,0,bagGrade.width,bagGrade.height);
    bg.globalCompositeOperation='source-over';ctx.drawImage(bagGrade,0,0);
   }else ctx.drawImage(renderer.domElement,0,0,image.width,image.height);
   if(floating.length){
    for(const o of floating){o.visible=true;cubeShadow(o);o.layers.enable(1);}
    cam.layers.set(1);renderer.render(sc,cam);ctx.drawImage(renderer.domElement,0,0,image.width,image.height);
    cam.layers.set(0);for(const o of floating)o.layers.disable(1);
   }
   dirty=false;
  }
  const vacancies=[];
  if(kind==='roby'&&opened)for(const o of objects.roby){
   const f=o.userData;if(!f.manual||grabbed?.tile===o&&grabbed.latched)continue;
   vacancies.push({x:PACK_VIEW.x+PACK_VIEW.w*.5+f.home.x*PACK_VIEW.h/size,
    y:PACK_VIEW.y+PACK_VIEW.h*.5-f.home.y*PACK_VIEW.h/size,
    w:o.geometry.parameters.width*PACK_VIEW.h/size,h:o.geometry.parameters.height*PACK_VIEW.h/size,active:grabbed?.tile===o});
  }
  return {image,anim,vacancies,shadow:kind==='viola'?bagNear.toFixed(3)+','+bagFar.toFixed(3):'',charm:kind==='viola'?objects.viola.userData.zipCharm.userData.hinges.map(h=>h.angle.toFixed(3)).join(','):'',floating:kind==='roby'?objects.roby.filter(o=>o.userData.floatManual).length:0,lift:kind==='roby'?(grabbed?.moved&&!grabbed.latched?grabbed.tile.scale.x:returningCube?.userData.motion?returningCube.scale.x:1):1,magnet:!!grabbed?.latched,loose:kind==='roby'?objects.roby.filter(o=>!!o.userData.manual).length:0,hovered:kind==='roby'&&hovered?objects.roby.indexOf(hovered):-1,assembled:kind==='roby'&&opened&&!objects.roby.some(o=>o.userData.manual||o.userData.motion||o.position.distanceToSquared(o.userData.home)>.0004)};
 }
 const ray=new T.Raycaster(), cursor=new T.Vector2();
 function pointerXY(x,y){
  cursor.set(2*(x-PACK_VIEW.x)/PACK_VIEW.w-1,1-2*(y-PACK_VIEW.y)/PACK_VIEW.h);
  return [cursor.x*size*aspect/2,cursor.y*size/2];
 }
 function clearHover(){
  if(!hovered)return;
  hovered=null;dirty=true;onFrame();
 }
 function hoverAt(x,y){
  if(kind!=='roby'||!objects.roby||grabbed)return false;
  pointerXY(x,y);ray.setFromCamera(cursor,cam);
  const target=ray.intersectObjects(objects.roby,false)[0]?.object;
  const next=target&&!target.userData.motion?target:null;
  if(next!==hovered){hovered=next;dirty=true;onFrame()}
  return !!hovered;
 }
 function grip(x,y){
  if(kind!=='roby'||!objects.roby)return false;
  const [u,v]=pointerXY(x,y);ray.setFromCamera(cursor,cam);
  const target=ray.intersectObjects(objects.roby,false)[0]?.object;
  clearHover();
  grabbed=target?{tile:target,dx:target.position.x-u,dy:target.position.y-v,moved:false,armed:!!target.userData.manual,latched:false}:null;
  return !!grabbed;
 }
 function drag(x,y){
  if(!grabbed)return;
  const [a,b]=pointerXY(x,y),tile=grabbed.tile, u=tile.userData;u.motion=null;
  u.manual ||= tile.position.clone();
  u.manual.set(T.MathUtils.clamp(a+grabbed.dx,-1.85,1.85),T.MathUtils.clamp(b+grabbed.dy,-1.84,1.84),.07);
  const d=Math.hypot(u.manual.x-u.home.x,u.manual.y-u.home.y);
  const state=socketMagnet(d,grabbed.armed,grabbed.latched);grabbed.armed=state.armed;grabbed.latched=state.latched;
  grabbed.moved=true;dirty=true;onFrame();
 }
 function letGo(background){
  if(grabbed&&!grabbed.moved&&grabbed.tile.userData.manual&&!background){
   const o=grabbed.tile;choreograph(o,o.userData.home,'home');if(!reduce)returningCube=o;
  }else if(grabbed?.moved&&grabbed.latched){
   const o=grabbed.tile,u=o.userData;u.manual=null;u.floatManual=false;u.landing=0;u.rejoin=null;u.rejoinRot=null;o.position.copy(u.home);o.rotation.set(0,0,0);
  }else if(grabbed?.moved){
   const o=grabbed.tile,q=o.userData.manual;
   let ground=.095;
   for(const other of objects.roby)if(other!==o&&Math.abs(q.x-other.position.x)<.235&&Math.abs(q.y-other.position.y)<.235)ground=Math.max(ground,Math.min(.70,other.position.z+.27));
   q.z=Math.max(1,ground);o.userData.floatManual=true;o.userData.landing=0;
  }
  if(background&&!grabbed)replay(false);
  grabbed=null;dirty=true;onFrame();
 }
 function rotate(dx,dy){
  const r=kind==='viola'?bagRoot:robRoot; if(kind!=='viola')return;
  r.rotation.y+=dx*.012;r.rotation.x=T.MathUtils.clamp(r.rotation.x+dy*.01,-.74,.8);
  const h=objects.viola?.userData.zipCharm.userData.hinges;
  if(h&&!reduce)for(const [i,n] of [dy*.037,-dx*.051,dx*.026].entries())h[i].speed=T.MathUtils.clamp(h[i].speed+n,-2.8,2.8);
  supportBag();dirty=true;onFrame();
 }
 function center(){if(kind==='viola'){bagRoot.rotation.set(.16,.10,0);supportBag();dirty=true;onFrame()}else replay(true)}
 return {prep,select,tick,hoverAt,clearHover,grip,drag,letGo,rotate,center,replay,scatter,reset};
}
