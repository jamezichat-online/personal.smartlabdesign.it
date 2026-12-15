import * as T from './vendor/three.module.min.js';
// Realistic forearm + hand: one skinned mesh (bones: clavicle, hinge, wrist, 4x3 finger, 2 thumb).
// Geometry/weights are baked offline (arm/arm.bin), the left arm is the mirrored mesh.
const WIDE=[.0091,.0097,.0090,.0073];
export async function loadArmAsset(base=new URL('./arm/',import.meta.url).href){
 const [meta,buf]=await Promise.all([fetch(base+'arm.json?v=36').then(r=>r.json()),fetch(base+'arm.bin?v=36').then(r=>r.arrayBuffer())]);
 const n=meta.vertexCount,P=meta.parts,view=(k,C,c)=>new C(buf,P[k].offset,k==='index'?meta.indexCount:n*c);
 const tl=new T.TextureLoader(),load=(f,srgb)=>new Promise((ok,fail)=>tl.load(base+f,t=>{t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;(t.image.decode?t.image.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(t));},undefined,fail));
 const [albedo,normal,rm]=await Promise.all([load('arm_albedo.jpg?v=36',true),load('arm_normal.png?v=36',false),load('arm_rm.jpg?v=36',false)]);
 return refineArm({meta,pos:view('position',Float32Array,3),nrm:view('normal',Int8Array,4),uv:view('uv',Float32Array,2),
  si:view('skinIndex',Uint8Array,4),sw:view('skinWeight',Uint8Array,4),idx:view('index',Uint16Array,1),albedo,normal,rm});
}
// Canonical right-hand coordinates, in metres relative to the wrist.
// Restore the radial contour and dorsal ridge without moving the thumb pad.
function thumbVolume(x,y,z){
 const ridge=(x+.032+.36*y)/.019,along=(y-.018)/.031,depth=(z+.005)/.025;
 return Math.exp(-ridge*ridge-along*along-depth*depth)*T.MathUtils.smoothstep(z,-.032,-.011);
}
const WRIST_STEPS=8,HALF=.043;
function refineArm(a){
 const {pos:p,nrm,si,sw}=a,W=a.meta.rig.wrist[1];
 const normal=new T.Vector3(),h=.00015;
 for(let i=0;i<a.meta.vertexCount;i++){
  const j=3*i,k=4*i,x=p[j],y=p[j+1]-W,z=p[j+2];
  if(y<-.11||y>.11)continue;
  const f=thumbVolume(x,y,z);
  if(f>.00001){
   const dx=(thumbVolume(x+h,y,z)-thumbVolume(x-h,y,z))/(2*h);
   const dy=(thumbVolume(x,y+h,z)-thumbVolume(x,y-h,z))/(2*h);
   const dz=(thumbVolume(x,y,z+h)-thumbVolume(x,y,z-h))/(2*h);
   const lateral=-.007,back=.009;
   p[j]+=lateral*f;p[j+2]+=back*f;
   // Inverse transpose of the local displacement gradient; preserve UV seams.
   normal.set(nrm[k],nrm[k+1],nrm[k+2]);
   const d=(lateral*normal.x+back*normal.z)/(1+lateral*dx+back*dz);
   normal.set(normal.x-d*dx,normal.y-d*dy,normal.z-d*dz).normalize();
   nrm[k]=Math.round(127*normal.x);nrm[k+1]=Math.round(127*normal.y);nrm[k+2]=Math.round(127*normal.z);
  }
  if(y>HALF)continue;
  // Retain finger weights. The proximal thumb fans out gradually from the palm.
  let left=255,slot=0;
  for(let c=0;c<4;c++){
   const id=si[k+c];let w=sw[k+c];
   if(id<3||!w)continue;
   if(id===15)w=Math.round(w*T.MathUtils.smoothstep(y,.003,.036));
   if(w){si[k+slot]=id;sw[k+slot++]=w;left-=w;}
  }
  const u=T.MathUtils.clamp((y+HALF)/(2*HALF),0,1)*WRIST_STEPS;
  const b=Math.floor(u),w1=Math.round(left*(u-b));
  if(left>0&&slot<4){
   si[k+slot]=b===0?1:b===WRIST_STEPS?2:16+b;
   sw[k+slot]=slot===3?left:left-w1;slot++;
   if(w1&&slot<4){si[k+slot]=b+1===WRIST_STEPS?2:17+b;sw[k+slot++]=w1;}
  }
  while(slot<4){si[k+slot]=0;sw[k+slot++]=0;}
 }
 relaxWrist(a);
 return a;
}

// Cross sections follow a quadratic centreline tangent to both rigid segments.
// Helpers live in wrist space with identity rest transforms. The same matrices
// drive the collision samples and the GPU skin.
export function wristArc(wrist){
 const nodes=[],matrices=[],axis=new T.Vector3(),tangent=new T.Vector3(),up=new T.Vector3(0,1,0);
 const rot=new T.Quaternion(),offset=new T.Vector3();
 for(let i=0;i<WRIST_STEPS;i++){
  matrices.push(new T.Matrix4());
  if(i){const bone=new T.Bone();wrist.add(bone);nodes.push(bone);}
 }
 function update(fore,hand){
  axis.copy(fore).applyQuaternion(rot.copy(hand).invert()).normalize();
  for(let i=0;i<WRIST_STEPS;i++){
   const t=i/WRIST_STEPS;
   tangent.copy(axis).lerp(up,t).normalize();
   rot.setFromUnitVectors(up,tangent);
   offset.copy(axis).multiplyScalar(-HALF*(1-t)*(1-t)).addScaledVector(up,HALF*t*t)
     .addScaledVector(tangent,HALF*(1-2*t));
   matrices[i].makeRotationFromQuaternion(rot).setPosition(offset);
   if(i){nodes[i-1].position.copy(offset);nodes[i-1].quaternion.copy(rot);}
  }
 }
 return {nodes,matrices,update};
}
// Neighbourhood smoothing only on the radial wrist. Weld UV duplicates for
// this pass, then write back without changing texture coordinates or topology.
function relaxWrist({pos,nrm,idx,meta}){
 const W=meta.rig.wrist[1],byPosition=new Map(),vertices=[],lookup=[];
 for(let i=0;i<meta.vertexCount;i++){
  const j=3*i,x=pos[j],y=pos[j+1]-W,z=pos[j+2];
  if(Math.abs(y)>.107)continue;
  const key=[x,y,z].map(v=>Math.round(v*1e6)).join('/');
  let node=byPosition.get(key);
  if(!node){
   const fall=1-T.MathUtils.smoothstep(Math.abs(y+.004),.018,.066);
   const dorsal=T.MathUtils.smoothstep(z,-.026,.004);
   const radial=1-T.MathUtils.smoothstep(x,-.022,.025);
   const weight=fall*(.28+.72*radial)*(.30+.70*dorsal);
   node={p:new T.Vector3(x,y,z),ids:[],adj:new Set(),weight,n:new T.Vector3()};
   byPosition.set(key,node);vertices.push(node);
  }
  node.ids.push(i);lookup[i]=node;
 }
 const faces=[];
 for(let i=0;i<idx.length;i+=3){
  const a=lookup[idx[i]],b=lookup[idx[i+1]],c=lookup[idx[i+2]];
  if(!a||!b||!c)continue;
  a.adj.add(b).add(c);b.adj.add(a).add(c);c.adj.add(a).add(b);
  faces.push([a,b,c]);
 }
 const v=new T.Vector3(),e=new T.Vector3();
 for(let it=0;it<10;it++){
  for(const a of vertices)if(a.weight&&a.adj.size){
   a.n.set(0,0,0);
   for(const b of a.adj)a.n.add(b.p);
   a.n.multiplyScalar(1/a.adj.size).sub(a.p).multiplyScalar(.50*a.weight);
  }
  for(const a of vertices)a.p.add(a.n);
 }
 for(const a of vertices)a.n.set(0,0,0);
 for(const [a,b,c] of faces){
  v.subVectors(b.p,a.p).cross(e.subVectors(c.p,a.p)).normalize();
  a.n.add(v);b.n.add(v);c.n.add(v);
 }
 for(const a of vertices)if(a.weight&&a.n.lengthSq()){
  a.n.normalize();
  for(const i of a.ids){
   pos[3*i]=a.p.x;pos[3*i+1]=a.p.y+W;pos[3*i+2]=a.p.z;
   v.fromArray(nrm,4*i).normalize().lerp(a.n,Math.min(1,2.4*a.weight)).normalize();
   nrm[4*i]=Math.round(127*v.x);nrm[4*i+1]=Math.round(127*v.y);nrm[4*i+2]=Math.round(127*v.z);
  }
 }
}

export function armGeometry(a,sign){
 const n=a.meta.vertexCount,p=new Float32Array(a.pos),nm=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),idx=new Uint16Array(a.idx);
 for(let i=0;i<n;i++){
  nm[3*i]=a.nrm[4*i]/127;nm[3*i+1]=a.nrm[4*i+1]/127;nm[3*i+2]=a.nrm[4*i+2]/127;
  if(sign<0){p[3*i]=-p[3*i];nm[3*i]=-nm[3*i];}
 }
 for(let i=0;i<n*4;i++){si[i]=a.si[i];sw[i]=a.sw[i]/255;}
 if(sign<0)for(let k=0;k<idx.length;k+=3){const t=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=t;}
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nm,3));
 g.setAttribute('uv',new T.BufferAttribute(new Float32Array(a.uv),2));
 g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
 g.setIndex(new T.BufferAttribute(idx,1));return g;
}
export function armMaterial(a,opts={}){
 const material=new T.MeshStandardMaterial({roughnessMap:a.rm,map:a.albedo,normalMap:a.normal,normalScale:new T.Vector2(opts.normal??.39,opts.normal??.39),
  roughness:opts.roughness??.70,metalness:0,...(opts.extra||{})});
 // Remap the baked green channel so highlights stay broad even on low-roughness texels.
 material.userData.contactBall=new T.Vector4(0,0,10,0);
 material.onBeforeCompile=shader=>{
  shader.uniforms.contactBall={value:material.userData.contactBall};
  shader.fragmentShader='uniform vec4 contactBall;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.46,.19,.085);
   vec3 toBall=contactBall.xyz+vViewPosition;
   float gap=length(toBall)-contactBall.w;
   float facingBall=max(0.,dot(normal,toBall)/max(.001,length(toBall)));
   outgoingLight*=1.-(.16+.27*facingBall)*(1.-smoothstep(.0,.034,gap));
   #include <opaque_fragment>
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',
   '#include <roughnessmap_fragment>\nroughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);');
 };
 return material;
}
// Finger/thumb bones hang off the wrist bone in hand space. Their bind rotation follows the real finger
// directions of the mesh; the game then overwrites rotations absolutely (shootFingers), which re-poses the mesh.
export function armDigits(a,sign,wristBone,bones){
 const r=a.meta.rig,Y=new T.Vector3(0,1,0),digits=[];
 const chains=[...r.fingers.map(f=>({pts:f.pts})),{pts:r.thumb,thumb:true}];
 chains.forEach((c,ci)=>{
  const pts=c.pts.map(p=>new T.Vector3(sign*p[0],p[1]-r.wrist[1],p[2]));
  let parentQ=new T.Quaternion();const chain=[];
  for(let j=0;j<pts.length-1;j++){
   const dir=pts[j+1].clone().sub(pts[j]),len=dir.length(),q=new T.Quaternion().setFromUnitVectors(Y,dir.clone().normalize());
   const b=new T.Bone();b.quaternion.copy(parentQ.clone().invert().multiply(q));
   b.position.copy(j===0?pts[0]:new T.Vector3(0,chain[j-1].len,0));
   (j===0?wristBone:chain[j-1].bone).add(b);chain.push({bone:b,len});bones.push(b);parentQ=q;
  }
  const thumb=!!c.thumb;
  digits.push({base:chain[0].bone,pivots:chain.map(x=>x.bone),lens:chain.map(x=>x.len),thumb,
   spread:thumb?sign*.70:sign*(.09-ci*.056),wide:(thumb?.0139:WIDE[ci])*.77,anchor:pts[0].clone()});
 });
 return digits;
}

// Bind with analytically known rest transforms, so the mesh can be attached while the game already poses the bones.
export function armSkin(a,sign,clavicle,hinge,wristBone,mesh,arc){
 const restC=new T.Bone(),restH=new T.Bone(),restW=new T.Bone();restC.add(restH);restH.position.copy(hinge.position);restH.add(restW);restW.position.copy(wristBone.position);
 const restBones=[restC,restH,restW],tmp=new T.SkinnedMesh(new T.BufferGeometry());tmp.add(restC);armDigits(a,sign,restW,restBones);
 tmp.bind(new T.Skeleton(restBones));
 const bones=[clavicle,hinge,wristBone],digits=armDigits(a,sign,wristBone,bones);
 const inverse=tmp.skeleton.boneInverses.map(m=>m.clone());
 for(const node of arc.nodes){bones.push(node);inverse.push(inverse[2].clone());}
 mesh.bind(new T.Skeleton(bones,inverse),new T.Matrix4());
 return digits;
}

// Collision sampler built from the real mesh: skinned in hand space with the same bones the game poses, so the contact
// distance is measured on the visible skin (palm and fingers), not on an approximating capsule model.
export function armSampler(a,sign,digits,arc){
 const n=a.meta.vertexCount,W=a.meta.rig.wrist[1],sel=[];
 for(let i=0;i<n;i+=1)if(a.pos[3*i+1]>.60&&(i&1)===0)sel.push(i);
 const m=sel.length,pts=new Float32Array(m*3),bi=new Uint8Array(m*4),bw=new Float32Array(m*4),sd=new Int8Array(m);
 sel.forEach((v,k)=>{pts[3*k]=sign*a.pos[3*v];pts[3*k+1]=a.pos[3*v+1]-W;pts[3*k+2]=a.pos[3*v+2];
  let bb=-1,bm=0;for(let c=0;c<4;c++){bi[4*k+c]=a.si[4*v+c];bw[4*k+c]=a.sw[4*v+c]/255;if(bw[4*k+c]>bm){bm=bw[4*k+c];bb=bi[4*k+c];}}
  sd[k]=bb<3||bb>=17?-1:bb<15?(bb-3)/3|0:4;});
 // Compact per-digit spans avoid rescanning the entire hand during grip fitting.
 const groups=Array.from({length:6},()=>[]);
 for(let i=0;i<m;i++)groups[sd[i]+1].push(i);
 const NB=17,rel=Array.from({length:NB},()=>new T.Matrix4()),loc=new T.Matrix4(),one=new T.Vector3(1,1,1);
 const slot=(b)=>b<15?[(b-3)/3|0,(b-3)%3]:[4,b-15];
 const compose=()=>{for(let d=0;d<digits.length;d++){let parent=null;for(let j=0;j<digits[d].pivots.length;j++){
   const bone=digits[d].pivots[j];loc.compose(bone.position,bone.quaternion,one);
   const idx=d<4?3+3*d+j:15+j,M=rel[idx];if(parent)M.multiplyMatrices(parent,loc);else M.copy(loc);parent=M;}}};
 compose();const bindInv=rel.map(x=>x.clone().invert());
 const S=Array.from({length:NB},()=>new T.Matrix4()),SE=S.map(x=>x.elements);
 SE[1]=arc.matrices[0].elements;
 for(let i=1;i<WRIST_STEPS;i++)SE[16+i]=arc.matrices[i].elements;
 const update=()=>{compose();for(let b=0;b<3;b++)S[b].identity();for(let b=3;b<NB;b++)S[b].multiplyMatrices(rel[b],bindInv[b]);};

 const dist=(p,only=-2)=>{let best=1e9;
  const group=groups[only+1],end=group?group.length:m;
  for(let i=0;i<end;i++){const k=group?group[i]:i;let x=0,y=0,z=0;const px=pts[3*k],py=pts[3*k+1],pz=pts[3*k+2];
   for(let c=0;c<4;c++){const w=bw[4*k+c];if(w<=0)continue;const e=SE[bi[4*k+c]];
    x+=w*(e[0]*px+e[4]*py+e[8]*pz+e[12]);y+=w*(e[1]*px+e[5]*py+e[9]*pz+e[13]);z+=w*(e[2]*px+e[6]*py+e[10]*pz+e[14]);}
   const dx=x-p.x,dy=y-p.y,dz=z-p.z,d=dx*dx+dy*dy+dz*dz;if(d<best)best=d;}
  return Math.sqrt(best)-.0012;};
 return {update,dist,count:m};
}
