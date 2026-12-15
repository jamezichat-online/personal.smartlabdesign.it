import * as T from './vendor/three.module.min.js';
// Realistic forearm + hand: one skinned mesh (bones: clavicle, hinge, wrist, 4x3 finger, 3 thumb).
// Geometry/weights are baked offline (tripo41/arm.bin), the left arm is the mirrored mesh.
const WIDE=[.0091,.0097,.0090,.0073];
export async function loadArmAsset(base=new URL('./tripo41/',import.meta.url).href){
 const [meta,buf]=await Promise.all([fetch(base+'arm.json?v=41').then(r=>r.json()),fetch(base+'arm.bin?v=41').then(r=>r.arrayBuffer())]);
 const n=meta.vertexCount,P=meta.parts,view=(k,C,c)=>new C(buf,P[k].offset,k==='index'?meta.indexCount:n*c);
 const tl=new T.TextureLoader(),load=(f,srgb)=>new Promise((ok,fail)=>tl.load(base+f,t=>{t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;(t.image.decode?t.image.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(t));},undefined,fail));
 const [albedo,normal,rm]=await Promise.all([load('skin.webp?v=41',true),load('normal.webp?v=41',false),load('rm.webp?v=41',false)]);
 return ({meta,pos:view('position',Float32Array,3),nrm:view('normal',Int8Array,4),uv:view('uv',Float32Array,2),
  si:view('skinIndex',Uint8Array,4),sw:view('skinWeight',Uint8Array,4),idx:view('index',Uint16Array,1),albedo,normal,rm});
}
const WRIST_STEPS=8,HALF=.043;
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
 const material=new T.MeshStandardMaterial({roughnessMap:a.rm,map:a.albedo,normalMap:a.normal,normalScale:new T.Vector2(opts.normal??.44,opts.normal??.44),
  roughness:opts.roughness??.80,metalness:0,...(opts.extra||{})});
 // Remap the baked green channel so highlights stay broad even on low-roughness texels.
 material.userData.contactBall=new T.Vector4(0,0,10,0);
 material.onBeforeCompile=shader=>{
  shader.uniforms.contactBall={value:material.userData.contactBall};
  shader.fragmentShader='uniform vec4 contactBall;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.51,.25,.13);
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
   spread:thumb?sign*.68:sign*[.111,.035,-.054,-.153][ci],wide:(thumb?.0139:WIDE[ci])*.77,anchor:pts[0].clone()});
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
 // Keep a single surface sample per 4 mm grid cell, including UV seams.
 const seen=new Set();
 for(let i=0;i<n;i++){
  const j=3*i;
  if(a.pos[j+1]<W-.045)continue;
  const key=(Math.round(a.pos[j]*250)+64)*65536+Math.round(a.pos[j+1]*250)*256+Math.round(a.pos[j+2]*250)+64;
  if(!seen.has(key)){seen.add(key);sel.push(i);}
 }
 const m=sel.length,pts=new Float32Array(m*3),bi=new Uint8Array(m*4),bw=new Float32Array(m*4),sd=new Int8Array(m);
 sel.forEach((v,k)=>{pts[3*k]=sign*a.pos[3*v];pts[3*k+1]=a.pos[3*v+1]-W;pts[3*k+2]=a.pos[3*v+2];
  let bb=-1,bm=0;for(let c=0;c<4;c++){bi[4*k+c]=a.si[4*v+c];bw[4*k+c]=a.sw[4*v+c]/255;if(bw[4*k+c]>bm){bm=bw[4*k+c];bb=bi[4*k+c];}}
  sd[k]=bb<3||bb>=18?-1:bb<15?(bb-3)/3|0:4;});
 // Compact per-digit spans avoid rescanning the entire hand during grip fitting.
 const groups=Array.from({length:6},()=>[]);
 for(let i=0;i<m;i++)groups[sd[i]+1].push(i);
 const NB=18,rel=Array.from({length:NB},()=>new T.Matrix4()),loc=new T.Matrix4(),one=new T.Vector3(1,1,1);
 
 const compose=(digit=-1)=>{for(let d=digit<0?0:digit;d<(digit<0?digits.length:digit+1);d++){let parent=null;for(let j=0;j<digits[d].pivots.length;j++){
   const bone=digits[d].pivots[j];loc.compose(bone.position,bone.quaternion,one);
   const idx=d<4?3+3*d+j:15+j,M=rel[idx];if(parent)M.multiplyMatrices(parent,loc);else M.copy(loc);parent=M;}}};
 compose();const bindInv=rel.map(x=>x.clone().invert());
 const S=Array.from({length:NB},()=>new T.Matrix4()),SE=S.map(x=>x.elements);
 SE[1]=arc.matrices[0].elements;
 for(let i=1;i<WRIST_STEPS;i++)SE[17+i]=arc.matrices[i].elements;
 const update=(digit=-1)=>{
  compose(digit);
  const start=digit<0?3:3+digit*3;
  const end=digit<0?NB:start+digits[digit].pivots.length;
  for(let b=start;b<end;b++)S[b].multiplyMatrices(rel[b],bindInv[b]);
 };

 const dist=(p,only=-2)=>{let best=1e9;
  const group=groups[only+1],end=group?group.length:m;
  for(let i=0;i<end;i++){const k=group?group[i]:i;let x=0,y=0,z=0;const px=pts[3*k],py=pts[3*k+1],pz=pts[3*k+2];
   for(let c=0;c<4;c++){const w=bw[4*k+c];if(w<=0)continue;const e=SE[bi[4*k+c]];
    x+=w*(e[0]*px+e[4]*py+e[8]*pz+e[12]);y+=w*(e[1]*px+e[5]*py+e[9]*pz+e[13]);z+=w*(e[2]*px+e[6]*py+e[10]*pz+e[14]);}
   const dx=x-p.x,dy=y-p.y,dz=z-p.z,d=dx*dx+dy*dy+dz*dz;if(d<best)best=d;}
  return Math.sqrt(best)-.0012;};
 return {update,dist,count:m};
}
