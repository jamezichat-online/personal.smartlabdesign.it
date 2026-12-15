import * as T from './vendor/three.module.min.js';

// The Bottega rail uses a quintic ease so entering or skipping a shot never adds camera shake.
function postalEase(t){
 const u=Math.min(1,Math.max(0,t));
 return u*u*u*(10+u*(-15+6*u));
}

const presets={
 urban:[[-3.65,2.4,4.0],[-4.8,4.1,8.6],[-.65,3.15,10.8]],
 venice:[[-5.7,2.4,4.8],[-6.9,5.1,9.3],[-.8,3.55,13.2]],
 brooklyn:[[4.55,2.65,4.7],[5.3,4.9,8.8],[.8,3.45,12.0]]
};
const subject=new T.Vector3(0,3.04,0);

export function createCinematicRail(camera){
 const initialAim=new T.Vector3(0,2.58,0),aim=new T.Vector3(),focusPoint=new T.Vector3();
 const reserved=new T.Vector3(),pose=new T.Quaternion(),endPose=new T.Quaternion();
 const finish=new T.Vector3();
 let curve,started=0,lens=53,automaticFocus=6,active=false;
 return {
  get active(){return active;},
  start(venue,time){
   finish.copy(camera.position);
   endPose.copy(camera.quaternion);
   lens=camera.fov;
   const points=(presets[venue]??presets.urban).map(p=>new T.Vector3(...p));
   points.push(finish.clone());
   curve=new T.CatmullRomCurve3(points,false,'centripetal');
   automaticFocus=points[0].distanceTo(initialAim)*.63;
   started=time;
   active=true;
  },
  stop(){active=false;},
  update(time,dt){
   const progress=T.MathUtils.clamp((time-started)/6700,0,1);
   const exit=T.MathUtils.smootherstep(progress,.73,1);
   const railTime=postalEase(progress);
   curve.getPointAt(railTime,camera.position);
   aim.copy(initialAim).lerp(subject,T.MathUtils.smoothstep(progress,.11,.58));
   camera.lookAt(aim);
   pose.copy(camera.quaternion).slerp(endPose,exit);
   camera.quaternion.copy(pose);
   camera.fov=T.MathUtils.lerp(51,lens,exit);
   camera.updateProjectionMatrix();
   camera.updateMatrixWorld(true);
   // As in the original autofocus, use distance on the view axis and damp the focus pull.
   camera.getWorldDirection(reserved);
   focusPoint.copy(aim).sub(camera.position);
   const rack=T.MathUtils.smoothstep(progress,.08,.56);
   const distance=Math.max(.92,focusPoint.dot(reserved)*T.MathUtils.lerp(.63,1,rack));
   automaticFocus+=(distance-automaticFocus)*(1-Math.exp(-3.75*dt));
   if(progress===1)active=false;
   return {distance:automaticFocus,strength:.78*(1-exit)};
  }
 };
}
