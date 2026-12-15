import * as T from './vendor/three.module.min.js';
import {ramp} from './shooting-motion.js?v=36';

// Jump-shot choreography rebuilt as a keypose timeline, matched to the reference
// clip (24 fps, analysed at 8 fps): chest hold -> rise past the face -> set point
// above the forehead -> two-hand extension -> gooseneck follow-through held while
// the ball travels -> slow recovery. Camera space: +x right, +y up, -z forward.
//
// Phase 1 (ball in hands, driven by load 0..1): each hand is placed on the ball
//   surface. N = direction ball-centre -> palm, Y = finger direction.
// Phase 2 (after release, driven by seconds): wrists chase absolute targets
//   through a damped spring in arms.js, so the release has real acceleration
//   and a small overshoot instead of a linear blend.

const V=(x,y,z)=>new T.Vector3(x,y,z).normalize();
const P=(x,y,z)=>new T.Vector3(x,y,z);

// Ball-contact keyposes, sampled by load u.            u    N (palm side)        Y (fingers)          pole (elbow)
const HOLD={
 right:[
  {u:0,  N:V(.77,-.12,.62), Y:V(-.10,.96,.15), pole:V(.72,-.62,.30)},
  {u:.45,N:V(.46,-.28,.84), Y:V(.04,.95,.30), pole:V(.31,-.85,-.43)},
  {u:1,  N:V(.14,-.48,.87), Y:V(.05,.88,.48),  pole:V(.10,-.82,-.56)},
 ],
 left:[
  {u:0,  N:V(-.87,.04,.49),Y:V(.10,.96,.08),  pole:V(-.78,-.58,.24)},
  {u:.45,N:V(-.95,.00,.31), Y:V(.06,.94,-.33),  pole:V(-.74,-.64,.06)},
  {u:1,  N:V(-.94,.05,.34), Y:V(.05,.90,-.43),  pole:V(-.66,-.70,-.20)},
 ],
};
// Post-release targets (absolute, camera space).
const EXTEND={right:P(.182,.175,-.548),left:P(-.158,.058,-.610)};
const HOLD_DRIFT={right:P(.185,.163,-.543),left:P(-.166,.049,-.606)};
const REST={right:P(.27,-.66,-.22),left:P(-.27,-.67,-.23)};
const GUIDE_N=V(-.56,.14,.82), GUIDE_Y=V(.27,.94,-.29);
const REST_N={right:V(.55,.25,.80),left:V(-.55,.25,.80)}, REST_Y={right:V(.12,-.45,-.88),left:V(-.12,-.45,-.88)};

// Timing (seconds after release).
export const SHOT_TIMING={extend:.11,snap:[.032,.145],hold:.95,recover:1.55};

const a1=new T.Vector3(),a2=new T.Vector3(),tangent=new T.Vector3(),transverse=new T.Vector3(),dorsal=new T.Vector3(),hinge=new T.Vector3(),fingers=new T.Vector3();
const mat=new T.Matrix4(),holdQ=new T.Quaternion(),postQ=new T.Quaternion(),fromUnit=new T.Quaternion(),identity=new T.Quaternion();
const X=new T.Vector3(1,0,0);

function sampleHold(keys,u,out){
 let i=1;while(i<keys.length-1&&u>keys[i].u)i++;
 const a=keys[i-1],b=keys[i],f=ramp(a.u,b.u,u);
 out.normal.copy(a.N).lerp(b.N,f).normalize();
 out.up.copy(a.Y).lerp(b.Y,f);out.up.addScaledVector(out.normal,-out.normal.dot(out.up)).normalize();
 out.pole.copy(a.pole).lerp(b.pole,f).normalize();
}
export function makeShotPose(){
 return {wrist:new T.Vector3(),normal:new T.Vector3(),up:new T.Vector3(),pole:new T.Vector3(),
  lift:0,grip:1,release:0,free:0,flex:0,droop:0,spread:0,recover:0,gather:0,tap:0,held:true};
}
export function shapeShotPose(out,sign,ball,lift,drive,seconds,radius,dribble,portrait){
 const right=sign>0,side=right?'right':'left',held=seconds<0;
 const u=held?T.MathUtils.clamp(lift*.92+drive*.08,0,1):1;
 out.held=held;
 sampleHold(HOLD[side],u,out);
 // Seat the ball against the base of the fingers so the pads can meet it with shallow flexion.
 out.wrist.copy(ball).addScaledVector(out.normal,radius+.025).addScaledVector(out.up,-.105);
 if(held){
  // The guide hand peels away without adding force to the shot.
  if(!right)out.wrist.x-=.024*ramp(.35,1,drive);
  out.lift=u;out.grip=1;out.release=0;out.free=0;out.recover=0;
  out.flex=right?-.55*u:0;out.droop=0;out.spread=.55+.10*u;
 }else{
  const t=SHOT_TIMING;
  const free=ramp(0,right?.072:.093,seconds);                      // hands leave the ball
  const ext=ramp(0,t.extend,seconds);                    // arms reach full extension
  const recover=ramp(t.hold,t.recover,seconds)**1.6;     // slow lowering, eases out of frame
  out.free=free;out.release=ext;out.recover=recover;
  out.lift=1-recover;
  out.grip=1-ramp(0,.05,seconds);
  // Build wrist speed late (peak at 75% of the snap), then ease into the follow-through.
  const snap=T.MathUtils.clamp((seconds-t.snap[0])/(t.snap[1]-t.snap[0]),0,1);
  const releaseFlex=snap**4*(5-4*snap);
  out.flex=right?(-.48+1.61*releaseFlex)*(1-.55*recover):-.18*(1-recover);
  out.droop=right?ramp(.05,.22,seconds)*(1-.4*recover):0;
  out.spread=right?.18:.23*(1-recover);
  a1.copy(EXTEND[side]).lerp(HOLD_DRIFT[side],ramp(t.extend,t.hold,seconds));
  if(portrait)a1.x*=.82;
  if(!right)out.wrist.x-=.024;
  out.wrist.lerp(a1,free).lerp(REST[side],recover);
  out.pole.lerp(right?a2.set(.08,-.86,.50):a2.set(-.20,-.85,.48),ext).normalize();
  if(!right){
   out.up.lerp(GUIDE_Y,free).normalize();
   out.normal.lerp(GUIDE_N,free).normalize();
  }
  out.up.lerp(REST_Y[side],recover).normalize();
  out.normal.lerp(REST_N[side],recover).normalize();
 }
 const w=out.gather=dribble?.weight??0;out.tap=dribble?.touch??0;
 if(w){
  if(right){
   // Dribbling hand rides the ball: palm on its top-back while in contact, then waits
   // at catch height over the bounce point and meets the ball on the way up.
   a2.set(.06,.96,.26).applyAxisAngle(X,dribble.tilt??0).normalize();a1.set(-.03,.20,-.98).applyAxisAngle(X,dribble.tilt??0);a1.addScaledVector(a2,-a2.dot(a1)).normalize();
   out.up.lerp(a1,w).normalize();out.normal.lerp(a2,w).normalize();
   tangent.set(ball.x,Math.max(ball.y,dribble.catchY??ball.y),ball.z).addScaledVector(a2,radius+.025).addScaledVector(a1,-.067);
   out.wrist.lerp(tangent,w);
   // Elbow out and back at wrist height, so the forearm reaches down over the ball.
   out.pole.lerp(a1.set(.78,.10,.62).applyAxisAngle(X,dribble.tilt??0),w).normalize();
  }else{
   const tilt=dribble.tilt??0;
   // Off hand relaxed beside the hip, swinging with the gait.
   out.wrist.lerp(a1.set(-.30,-.66+(dribble.swing??0)*.02,-.20-(dribble.swing??0)*.05).applyAxisAngle(X,tilt),w);
   out.up.lerp(a1.set(.06,-.86,-.50).applyAxisAngle(X,tilt),w).normalize();
   out.normal.lerp(a1.set(-.95,-.05,.30).applyAxisAngle(X,tilt),w).normalize();
   out.pole.lerp(a1.set(-.55,-.30,.78).applyAxisAngle(X,tilt),w).normalize();
  }
  out.flex*=1-w;
 }
 return out;
}
function basis(Y,N,q){
 transverse.crossVectors(Y,N).normalize();
 dorsal.crossVectors(transverse,Y).normalize();
 return q.setFromRotationMatrix(mat.makeBasis(transverse,Y,dorsal));
}
// Hand frame from the forearm and a wrist flexion angle about its transverse axis.
// flex>0 folds the fingers toward the palm (gooseneck), flex<0 cocks the wrist back.
// The hinge is perpendicular to the forearm and to the target direction, so the
// gooseneck fingers point at the rim instead of folding sideways.
const AIM=new T.Vector3(0,-.30,-.95).normalize();
export function shootingHandBasis(fore,flex,out){
 // Keep the hinge lateral even as the arm passes through the aim direction.
 hinge.copy(X).addScaledVector(fore,-fore.x);
 if(hinge.lengthSq()<.001)hinge.set(0,0,1).addScaledVector(fore,-fore.z);
 hinge.normalize();
 fingers.copy(fore).applyAxisAngle(hinge,-flex);
 // Back of the hand faces up and toward the eye, palm down over the rim.
 transverse.copy(hinge);
 dorsal.crossVectors(transverse,fingers).normalize();
 return out.setFromRotationMatrix(mat.makeBasis(transverse,fingers,dorsal));
}
export function orientShotHand(pose,fore,right,out){
 // Contact frame, with the wrist limited to an anatomical cone around the forearm.
 tangent.copy(pose.up).addScaledVector(pose.normal,-pose.up.dot(pose.normal)).normalize();
 const allowed=pose.gather>.10?1.27:1.32,angle=fore.angleTo(tangent);
 if(angle>allowed){
  fromUnit.setFromUnitVectors(fore,tangent).slerp(identity,1-allowed/angle);
  tangent.copy(fore).applyQuaternion(fromUnit);
 }
 basis(tangent,pose.normal,holdQ);
 if(!right||pose.held)return out.copy(holdQ);
 // Shooting hand: hand the frame over to the forearm-driven flexion as it leaves the ball.
 shootingHandBasis(fore,pose.flex,postQ);
 return out.copy(holdQ).slerp(postQ,ramp(0,1,pose.free)*(1-pose.recover*.6));
}
export function shootFingers(joint,side,index,pose){
 const {grip,droop,gather,tap,lift,spread}=pose;
 const finish=side>0&&!pose.held?ramp(.15,.98,pose.free)*(1-pose.recover):0;
 const g=grip*(1-.25*gather)*.62; // open hand: less finger curl than the original procedural hand
 if(joint.thumb){
  if(joint.pivots.length===3){
   // Oppose the first metacarpal gradually. Keep flexion at MCP and IP separate.
   joint.base.rotation.set(-.09-.13*g,.16*side,T.MathUtils.lerp(joint.spread*(1-.14*droop),.39,finish));
   joint.pivots[1].rotation.set(-.08-.19*g-.10*droop-.14*finish,0,.068*side);
   joint.pivots[2].rotation.set(-.045-.12*g-.11*droop,0,-.035*side);
   return;
  }
  joint.base.rotation.set(-.04-.16*g+.05*droop,.30*side,joint.spread*(1-.18*droop));
  joint.pivots[1].rotation.x=-.12-.20*g-.10*droop;return;
 }
 // Pinky curls most in a relaxed hand; the index stays longest on the ball.
 const loosen=[.78,.92,1.05,1.20][index];
 const fan=joint.spread*(1.28+.76*spread*(1-gather));
 const closedFan=[-.092,-.020,.046,.110][index];
 // The proximal phalanx approaches the ball almost straight. Let the more
 // distal joints conform to the sphere so the knuckle doesn't form a hook.
 const ballGrip=pose.held?1-gather:0;
 const baseFlex=T.MathUtils.lerp(-.045-.024*index-.27*g,-.022-.010*index-.13*g,ballGrip);
 joint.base.rotation.set(baseFlex-.32*droop*loosen-.08*gather*(1-tap),0,T.MathUtils.lerp(fan,closedFan,finish));
 joint.pivots[1].rotation.x=-.07-.23*g-.49*droop*loosen-.07*finish+ballGrip*(.025+.055*g);
 joint.pivots[2].rotation.x=-.09-.16*g-.26*droop*loosen+ballGrip*.08;
 if(!pose.held&&side<0){
  // Guide hand: fingers extended and fanned, held vertical.
  joint.base.rotation.x*=.55;joint.pivots[1].rotation.x*=.5;joint.pivots[2].rotation.x*=.5;
 }
}
