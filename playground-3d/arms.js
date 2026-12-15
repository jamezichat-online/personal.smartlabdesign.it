import * as T from './vendor/three.module.min.js';
import {solveArm,ARM_UPPER,ARM_LOWER} from './shooting-motion.js?v=36';
import {makeShotPose,shapeShotPose,orientShotHand,shootFingers} from './shot-choreography.js?v=48';
import {R} from './physics.js?v=36';
import {loadArmAsset,armGeometry,armMaterial,armSkin,wristArc,armSampler} from './arm-asset.js?v=42';
const UP=new T.Vector3(0,1,0);
const jointSpan=ARM_UPPER+ARM_LOWER;

function skinMap(){
 const size=128,d=new Uint8Array(size*size*4);let k=88439;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  k=(Math.imul(k,1664525)+1013904223)>>>0;
  let v=225+Math.sin(x*.48+Math.sin(y*.34)*.62)*3+(k%22-11);
  if(k%67===0)v-=22;
  const i=(y*size+x)*4;d.set([v,Math.round(v*.94),Math.round(v*.892),255],i);
 }
 // Short curved darker strands are woven into the map below the projection
 // of the geometry rather than multiplying draw calls for individual hairs.
 for(let h=0;h<36;h++){
  k=(Math.imul(k,1664525)+1013904223)>>>0;const ox=k%size;
  k=(Math.imul(k,1664525)+1013904223)>>>0;const oy=k%size;
  for(let n=0;n<6+(h%5);n++){
   const x=(ox+Math.round(.27*n+Math.sin(n*.27)*h%2)+size)%size,y=(oy+n)%size,i=(y*size+x)*4;
   if(n<3||h%2===0){d[i]*=.87;d[i+1]*=.86;d[i+2]*=.84;}
  }
 }
 const t=new T.DataTexture(d,size,size,T.RGBAFormat);
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,3.8);
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
 return t;
}
function makeSleeveGeo(profile,wristSign=0){
 const sides=40,p=[],uv=[],tri=[],si=[],sw=[];
 const direction=new T.Vector3();
 for(let j=0;j<profile.length;j++){
  const [y,rx,rz,rib]=profile[j],w=T.MathUtils.smoothstep(y,ARM_UPPER-.051,ARM_UPPER+.046), hand=wristSign?T.MathUtils.smoothstep(y,jointSpan-.038,jointSpan+.023):0;
  for(let i=0;i<=sides;i++){
   const a=i/sides*Math.PI*2,k=1+(rib??0)*(.52*Math.sin(6*a+j*.73)+.30*Math.cos(9*a-j*.88));
   const x=Math.cos(a)*rx*k,z=Math.sin(a)*rz*k+(profile[j][4]??0);
   const meat=wristSign?Math.exp(-(((y-jointSpan-.04)/.033)**2))*Math.max(0,-wristSign*x/.04):0;
   p.push(x-wristSign*meat*.008,y,z-meat*.004);uv.push(i/sides,y*.89/jointSpan);
   si.push(0,1,wristSign?2:0,0);sw.push(1-w,w-hand,hand,0);
   if(j+1<profile.length&&i<sides){const a=j*(sides+1)+i,b=a+sides+1;tri.push(a,b,a+1,b,b+1,a+1);}
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));
 g.setIndex(tri);g.computeVertexNormals();
 const n=g.getAttribute('normal');
 for(let i=0;i<profile.length;i++){
  const a=i*(sides+1),b=a+sides;direction.set(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();
  n.setXYZ(a,...direction);n.setXYZ(b,...direction);
 }
 return g;
}
// Fetch + decode the baked arm during module evaluation, in parallel with the scene build.
const armAssetPromise=loadArmAsset();armAssetPromise.catch(()=>{});
// World-space finger joints (xyz) + radius (w): the ball shader darkens itself near them (contact occlusion).
export const handContact=Array.from({length:32},()=>new T.Vector4(0,-99,0,0));
export function createArms(parent){
 const root=new T.Group();root.name='First-person shooting rig';parent.add(root);
 const pores=skinMap();
 const skin=new T.MeshPhysicalMaterial({color:'#c48e69',roughness:.62,metalness:0,map:pores,bumpMap:pores,bumpScale:.00125,clearcoat:.10,clearcoatRoughness:.75});
 const nails=new T.MeshStandardMaterial({color:'#b98671',roughness:.48});
 const dark=new T.MeshStandardMaterial({color:'#151517',roughness:.93});
 const seam=new T.MeshStandardMaterial({color:'#1e1e21',roughness:.87});
 const watch=new T.MeshStandardMaterial({color:'#18191d',roughness:.36,metalness:.65});
 const screen=new T.MeshPhysicalMaterial({color:'#111820',roughness:.19,metalness:.30,clearcoat:.55});
 const sphere=new T.SphereGeometry(1,20,13);
 function ell(group,mat,x,y,z,sx,sy,sz){
  const m=new T.Mesh(sphere,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m;
 }
 function roundedShape(w,h,r){
  const a=new T.Shape(),x=-w/2,y=-h/2;
  a.moveTo(x+r,y);a.lineTo(x+w-r,y);a.quadraticCurveTo(x+w,y,x+w,y+r);a.lineTo(x+w,y+h-r);
  a.quadraticCurveTo(x+w,y+h,x+w-r,y+h);a.lineTo(x+r,y+h);a.quadraticCurveTo(x,y+h,x,y+h-r);
  a.lineTo(x,y+r);a.quadraticCurveTo(x,y,x+r,y);return a;
 }
 const sideData=[];
 for(const sign of [-1,1]){
  const clavicle=new T.Bone(), hinge=new T.Bone(), wristBone=new T.Bone();
  clavicle.add(hinge);hinge.position.y=ARM_UPPER;hinge.add(wristBone);wristBone.position.y=ARM_LOWER;
  const armGeo=makeSleeveGeo([
   [0,.068,.071],[.045,.076,.073],[.11,.073,.065],[.165,.069,.061],[.221,.056,.052],[.277,.044,.043],
   [.309,.042,.039],[.337,.0438,.038],[.365,.044,.0375],[.389,.047,.038],[.433,.047,.039],
   [.477,.042,.035],[.531,.033,.027],[.570,.029,.024],[.608,.026,.021],
   ...[[0,.024,.019],[.012,.025,.019],[.023,.031,.020],[.041,.037,.021],[.063,.040,.018],[.081,.039,.015],
      [.093,.035,.012],[.100,.021,.010],[.104,.001,.001]].map(([y,x,z])=>[y+jointSpan,x,z])
  ],sign);
  const arm=new T.SkinnedMesh(armGeo,skin);arm.name=sign>0?'Tiro: braccio destro':'Appoggio: braccio sinistro';root.add(arm);arm.add(clavicle);
  const skeleton=new T.Skeleton([clavicle,hinge,wristBone]);arm.bind(skeleton);arm.frustumCulled=false;
  // Sleeve cuff follows the upper arm, with a folded seam and radial garment folds.
  function layer(g,mat){const o=new T.SkinnedMesh(g,mat);root.add(o);o.bind(skeleton,arm.bindMatrix);o.frustumCulled=false;return o;}
  // The scanned sleeve starts 17 cm from the shoulder and is centred
  // on the bone. Overlap into its solid section with a rolled edge.
  layer(makeSleeveGeo([
   [-.073,.089,.092,.03,0],[.045,.079,.077,.044,0],
   [.118,.074,.072,.045,0],[.151,.070,.067,.042,0],
   [.167,.068,.064,.033,0],[.177,.070,.065,.028,0],
   [.184,.069,.064,.022,0],[.187,.063,.061,.014,0],
   [.188,.051,.048,0,0],[.188,.001,.001,0,0]
  ]),dark);
  const hand=new T.Group();root.add(hand);
  let watchRig=null;
  if(sign<0){
   // The watch rides the distal forearm, not the hand: it follows forearm roll, never wrist flexion.
   watchRig=new T.Group();root.add(watchRig);const hand=watchRig;
   const bandG=new T.CylinderGeometry(.031,.029,.021,28,1);
   const band=new T.Mesh(bandG,seam);band.scale.z=.78;band.position.y=-.022;hand.add(band);
   const face=new T.Mesh(new T.ExtrudeGeometry(roundedShape(.041,.045,.009),{depth:.003,bevelEnabled:true,bevelSize:.0025,bevelThickness:.0015,curveSegments:5}),watch);
   face.position.set(.000,-.022,.023);hand.add(face);
   const glass=new T.Mesh(new T.ShapeGeometry(roundedShape(.035,.039,.007)),screen);glass.position.set(0,-.022,.0285);hand.add(glass);
   ell(hand,watch,.023,-.019,.024,.0043,.0043,.0033);
  }
  const digits=[];
  const lengths=[[.039,.021,.017],[.045,.026,.0175],[.042,.024,.0165],[.032,.021,.015]];
  const widths=[.0091,.0097,.0090,.0073];
  function digit(x,y,z,lens,wide,spread,thumb=false){
   const base=new T.Bone();base.position.set(x,y,z);
   const pivots=[base];let node=base;
   for(let j=1;j<lens.length;j++){const next=new T.Bone();next.position.y=lens[j-1];node.add(next);pivots.push(next);node=next;}
   const sum=lens.reduce((a,b)=>a+b,0),b1=lens[0],b2=lens.length===3?b1+lens[1]:Infinity;
   const profile=[];
   for(let i=0;i<=26;i++){
    const t=i/26,y=i===0?-.008:t*sum;
    const radius=wide*(1-.39*t)*(i>21?Math.sqrt(Math.max(.02,1-((i-21)/5)**2)):1)
      *(1+.064*Math.exp(-(((y-b1)/.004)**2))+.055*Math.exp(-(((y-b2)/.003)**2)));
    profile.push([y,radius,radius*.76]);
   }
   const g=makeSleeveGeo(profile),p=g.getAttribute('position'),si=g.getAttribute('skinIndex'),sw=g.getAttribute('skinWeight');
   for(let i=0;i<p.count;i++){
    const y=p.getY(i),first=T.MathUtils.smoothstep(y,b1-.010,b1+.010),second=lens.length>2?T.MathUtils.smoothstep(y,b2-.007,b2+.007):0;
    si.setXYZW(i,0,1,lens.length>2?2:1,0);sw.setXYZW(i,1-first,first-second,second,0);
   }
   const finger=new T.SkinnedMesh(g,skin);finger.name='Digit';finger.position.copy(base.position);base.position.set(0,0,0);
   finger.add(base);finger.bind(new T.Skeleton(pivots));finger.frustumCulled=false;hand.add(finger);
   const middle=lens.at(-1),r=wide*.63;
   ell(node,nails,0,middle*.52,r*.73,r*.65,middle*.32,r*.15);
   digits.push({base,pivots,spread,thumb,lens,wide,anchor:finger.position.clone()});
  }
  for(let i=0;i<4;i++)digit(sign*(-.027+i*.018),[.089,.099,.094,.081][i],.000,lengths[i],widths[i],sign*(.09-i*.056));
  digit(sign*-.034,.031,-.006,[.036,.025],.0139,sign*.70,true);
  sideData.push({arm,sign,clavicle,hinge,wristBone,hand,shoulder:new T.Vector3(sign*.248,-.422,.082),pose:makeShotPose(),
   elbow:new T.Vector3(),wrist:new T.Vector3(),vel:new T.Vector3(),prev:new T.Vector3(),digits,watchRig});
 }
 const watchX=new T.Vector3(),watchZ=new T.Vector3(),watchM=new T.Matrix4(),XAXIS=new T.Vector3(1,0,0),dir=new T.Vector3(),fore=new T.Vector3(),dorsal=new T.Vector3(),from=new T.Vector3(),nudge=new T.Vector3(),axes=new T.Vector3();
 const q=new T.Quaternion(),savedBase=new T.Vector3(),currentOrientation=new T.Quaternion(),filteredOrientation=new T.Quaternion();
 const handPoint=new T.Vector3(),capsuleFrom=new T.Vector3(),capsuleTo=new T.Vector3(),segment=new T.Vector3(),contact=new T.Vector3(),jointPose=new T.Quaternion(),basisInverse=new T.Quaternion();
 const palmSamples=[[.021,.031,.023],[.042,.039,.022],[.064,.042,.020],[.084,.041,.018],[.099,.028,.012]].flatMap(([y,x,z])=>Array.from({length:8},(_,k)=>new T.Vector3(Math.cos(k*Math.PI/4)*x,y,Math.sin(k*Math.PI/4)*z).multiplyScalar(.9)));
 let wasActive=false;
 function capsuleDistance(p,start,end,r){
  segment.subVectors(end,start);contact.subVectors(p,start);
  const u=T.MathUtils.clamp(contact.dot(segment)/Math.max(.0000001,segment.lengthSq()),0,1);
  return start.addScaledVector(segment,u).distanceTo(p)-r;
 }
 function handPointFor(a,ball){basisInverse.copy(currentOrientation).invert();return handPoint.copy(ball).sub(a.wrist).applyQuaternion(basisInverse);}
 function gapToSkin(a,ball,radius){
  if(a.sampler){basisInverse.copy(currentOrientation).invert();handPoint.copy(ball).sub(a.wrist).applyQuaternion(basisInverse);return a.sampler.dist(handPoint)-radius;}
  basisInverse.copy(currentOrientation).invert();
  handPoint.copy(ball).sub(a.wrist).applyQuaternion(basisInverse);
  let min=Infinity;
  // Sample the palm's elliptical cross sections. Each finger uses three
  // conservative capsules in hand space, not per-frame skinned vertices.
  for(const p of palmSamples)min=Math.min(min,p.distanceTo(handPoint)-radius-.0028);
  for(const d of a.digits){
   capsuleFrom.copy(d.anchor);jointPose.identity();
   for(let j=0;j<d.lens.length;j++){
    jointPose.multiply(d.pivots[j].quaternion);
    capsuleTo.set(0,d.lens[j],0).applyQuaternion(jointPose).add(capsuleFrom);
    const length=d.wide*(j===0?1.03:j===1?.85:.66);
    min=Math.min(min,capsuleDistance(handPoint,from.copy(capsuleFrom),capsuleTo,length)-radius);
    capsuleFrom.copy(capsuleTo);
   }
  }
  return min;
 }
 function curl(d,x){
  d.extra=x;
  const grip=d.thumb?0:d.ballGrip;
  d.base.rotation.x=d.baseX-x*(d.thumb?.48:T.MathUtils.lerp(.46,.13,grip));
  d.pivots[1].rotation.x=d.p1X-x*(d.thumb?.32:T.MathUtils.lerp(.34,.35,grip));
  if(d.pivots[2])d.pivots[2].rotation.x=d.p2X-x*T.MathUtils.lerp(.20,.16,grip);
 }
 function update(ball,load,elapsed,dt,visible,instant=false,eyeAspect=1.77,drive=0,dribble=null,airBall=null){
  root.visible=visible;
  if(!visible){if(wasActive)for(const p of handContact)p.set(0,-99,0,0);wasActive=false;return;}
  const first=!wasActive||instant, time=Math.min(.05,dt), held=elapsed<0;
  if(held||!wasActive||elapsed<.05)savedBase.copy(ball);
  for(const a of sideData){
   const right=a.sign>0,pose=a.pose,weight=dribble?.weight??0;
   const radius=R;
   if(a.surface){
    const center=held?ball:airBall;
    if(center)a.surface.set(center.x,center.y,center.z,R);
    else a.surface.set(0,0,10,0);
   }
   shapeShotPose(pose,a.sign,savedBase,load,drive,elapsed,radius,dribble,eyeAspect<.85);
   a.shoulder.y=-.344+.144*pose.lift+.022*weight;
   a.shoulder.z=.026-.065*pose.lift-.022*weight;
   // The head tips down while dribbling but the torso does not: counter-rotate the shoulders.
   if(dribble?.tilt)a.shoulder.applyAxisAngle(XAXIS,dribble.tilt);
   a.prev.copy(a.wrist);
   if(held||first){
    // In the hands the wrist tracks the ball contact tightly; its velocity is kept
    // so the release spring starts from the real motion, not from rest.
    a.wrist.lerp(pose.wrist,first||weight<.01?1:1-Math.exp(-45*time));
    if(first)a.vel.set(0,0,0);else a.vel.subVectors(a.wrist,a.prev).divideScalar(Math.max(.001,time));
   }else{
    // Damped spring (w=24 rad/s, zeta=.62): acceleration out of the set point and
    // a small overshoot at full extension, like the arm locking out.
    const steps=Math.ceil(time/.004),h=time/steps,w0=right?36:32,z=1.02;
    for(let s=0;s<steps;s++){
     nudge.subVectors(pose.wrist,a.wrist).multiplyScalar(w0*w0).addScaledVector(a.vel,-2*z*w0);
     a.vel.addScaledVector(nudge,h);a.wrist.addScaledVector(a.vel,h);
    }
   }
   // Keep the guide arm long while the shooting elbow finishes extending.
   // Preserve the wrist direction and let IK enforce real arm lengths.
   if(!held){
    const extension=1-pose.recover;
    const floor=right?.632*T.MathUtils.smoothstep(elapsed,0,.115):.623*T.MathUtils.smoothstep(elapsed,0,.065);
    const reach=axes.subVectors(a.wrist,a.shoulder).length();
    if(reach>1e-5&&reach<floor*extension)a.wrist.copy(a.shoulder).addScaledVector(axes,floor*extension/reach);
   }
   solveArm(a.shoulder,a.wrist,pose.pole,a.elbow);
   for(let i=0;i<a.digits.length;i++){
    const dg=a.digits[i];shootFingers(dg,a.sign,i,pose);
    if(!a.sampler)continue;
    dg.ballGrip=held?1-weight:0;
    dg.baseX=dg.base.rotation.x;dg.p1X=dg.pivots[1].rotation.x;dg.p2X=dg.pivots[2]?.rotation.x;
    if(first||dg.extra==null)dg.extra=0;
    if(!held||weight>.57)dg.extra*=Math.exp(-time*(right&&i<2?17:28));
    curl(dg,dg.extra);
   }
   fore.subVectors(a.wrist,a.elbow).normalize();
   orientShotHand(pose,fore,right,currentOrientation);
   if(!held&&!first){
    const snapResponse=right?18*T.MathUtils.smoothstep(elapsed,.047,.125)*(1-T.MathUtils.smoothstep(elapsed,.17,.27)):0;
    currentOrientation.copy(filteredOrientation.copy(a.hand.quaternion).slerp(currentOrientation,1-Math.exp(-(18+snapResponse)*time)));
   }
   dorsal.set(0,0,1).applyQuaternion(currentOrientation);
   const obstacle=held?(weight>.57?null:ball):airBall;
   if(obstacle&&a.wrist.distanceToSquared(obstacle)<.083){
    const fit=held&&a.sampler;
    const gripWeight=right?1:1-T.MathUtils.smoothstep(drive,.35,1);
    a.arc?.update(fore,currentOrientation);
    if(a.sampler)a.sampler.update();
    if(fit&&gripWeight>0){
     // Locate the palm first. Do not let a single bent finger push the whole hand away.
     const gap=a.sampler.dist(handPointFor(a,obstacle),-1)-radius;
     a.wrist.addScaledVector(dorsal,gripWeight*T.MathUtils.clamp(-gap,-.042,.024));
     solveArm(a.shoulder,a.wrist,pose.pole,a.elbow);
     a.arc.update(fore.subVectors(a.wrist,a.elbow).normalize(),currentOrientation);
     handPointFor(a,obstacle);
     for(let di=0;di<5;di++){
      const dg=a.digits[di];
      for(let it=0;it<4;it++){
       const error=a.sampler.dist(handPoint,di)-radius;
       if(gripWeight<1&&error>0)break;
       if(Math.abs(error)<.00045)break;
       const next=T.MathUtils.clamp(dg.extra+error*(di===4?17:14),di===4?-.5:-.48,di===4?.65:.92);
       if(next===dg.extra)break;
       curl(dg,next);a.sampler.update(di);
      }
     }
    }
    for(let i=0;i<3;i++){
     a.arc?.update(fore.subVectors(a.wrist,a.elbow).normalize(),currentOrientation);
     const gap=gapToSkin(a,obstacle,radius);
     if(gap>=.00035)break;
     nudge.copy(a.wrist).sub(obstacle).normalize().add(dorsal).normalize();
     a.wrist.addScaledVector(nudge,.001-gap);
     solveArm(a.shoulder,a.wrist,pose.pole,a.elbow);
    }
    if(held&&!first)a.vel.subVectors(a.wrist,a.prev).divideScalar(Math.max(.001,time)).clampLength(0,2.4);
   }
   dir.subVectors(a.elbow,a.shoulder).normalize();
   fore.subVectors(a.wrist,a.elbow).normalize();
   // Carry hand roll down the forearm. Parallel transport across the elbow
   // avoids the two independent shortest arcs pinching the skin at the joints.
   // Minimal swing leaves no residual roll concentrated at the wrist.
   watchX.copy(UP).applyQuaternion(currentOrientation);
   q.setFromUnitVectors(watchX,fore).multiply(currentOrientation);
   a.arc?.update(fore,currentOrientation);
   a.clavicle.position.copy(a.shoulder);
   a.clavicle.quaternion.setFromUnitVectors(fore,dir).multiply(q);
   a.hinge.quaternion.copy(a.clavicle.quaternion).invert().multiply(q);
   a.hand.position.copy(a.wrist);a.hand.quaternion.copy(currentOrientation);
   if(a.watchRig&&a.sampler){
    a.watchRig.quaternion.copy(q);
    a.watchRig.position.copy(a.wrist).addScaledVector(fore,-.015);
   }else if(a.watchRig){
    // Forearm frame: Y along the forearm, Z = back of the hand projected off that axis.
    watchZ.set(0,0,1).applyQuaternion(currentOrientation).addScaledVector(fore,-watchZ.dot(fore));
    if(watchZ.lengthSq()<1e-4)watchZ.set(0,0,1);watchZ.normalize();watchX.crossVectors(fore,watchZ).normalize();
    a.watchRig.quaternion.setFromRotationMatrix(watchM.makeBasis(watchX,fore,watchZ));
    a.watchRig.position.copy(a.wrist).addScaledVector(fore,-.012);
   }
   a.wristBone.quaternion.copy(q).invert().multiply(currentOrientation);
  }
  wasActive=true;
  if(armsReady){
   root.updateMatrixWorld(true);let k=0;
   for(const a of sideData)for(const d of a.digits){
    const r=d.wide*.95;
    for(let j=d.thumb?0:1;j<d.pivots.length;j++){p3.setFromMatrixPosition(d.pivots[j].matrixWorld);handContact[k++].set(p3.x,p3.y,p3.z,r);}
    const last=d.pivots[d.pivots.length-1];p3.set(0,d.lens[d.lens.length-1],0).applyMatrix4(last.matrixWorld);if(k<32)handContact[k++].set(p3.x,p3.y,p3.z,r*.8);
   }
   while(k<32)handContact[k++].set(0,-99,0,0);
  }
 }
 // Realistic forearm/hand (baked mesh, normal-mapped): replaces the procedural forearm, hand and fingers once loaded.
 let armsReady=false;const p3=new T.Vector3();
 const ready=armAssetPromise.then(asset=>{
  for(const a of sideData){
   const mesh=new T.SkinnedMesh(armGeometry(asset,a.sign),armMaterial(asset));mesh.name=a.sign>0?'Braccio destro (mesh)':'Braccio sinistro (mesh)';mesh.frustumCulled=false;root.add(mesh);
   a.surface=mesh.material.userData.contactBall;
   a.arc=wristArc(a.wristBone);
   const digits=armSkin(asset,a.sign,a.clavicle,a.hinge,a.wristBone,mesh,a.arc);
   if(a.watchRig){
    a.watchRig.scale.set(1.09,1.08,1.15);
    a.watchRig.children[0].position.z=.001;
    for(const part of a.watchRig.children.slice(1))part.position.z+=.003;
   }
   a.arm.visible=false;for(const d of a.digits)d.base.parent.visible=false;
   a.digits=digits;a.sampler=armSampler(asset,a.sign,digits,a.arc);
  }
  armsReady=true;return asset;
 }).catch(e=>console.warn('arm mesh not loaded, procedural arms kept',e));
 // Upload textures and compile the skinned-mesh program before the first visible frame (otherwise it hitches when the game starts).
 const warm=(renderer,scene,camera)=>ready.then(asset=>{
  if(!asset)return;const v=root.visible;root.visible=true;
  try{for(const t of [asset.albedo,asset.normal,asset.rm])renderer.initTexture(t);renderer.compile(scene,camera);}catch(e){console.warn('arm warm-up skipped',e)}
  root.visible=v;
 });
 root.visible=false;
 return {root,update,reset(){wasActive=false;},sides:sideData,ready,warm};
}
