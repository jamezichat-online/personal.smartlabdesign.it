import * as T from './vendor/three.module.min.js';
import {ramp,solveArm} from './shooting-motion.js?v=15';

const AXIS=new T.Vector3(1,0,0),UP=new T.Vector3(0,1,0),REST_LEFT=new T.Vector3(-.25,-.53,-.32),REST_RIGHT=new T.Vector3(.26,-.52,-.30);
const normal=new T.Vector3(),fingers=new T.Vector3(),tangent=new T.Vector3(),transverse=new T.Vector3(),hinge=new T.Vector3(),dorsal=new T.Vector3(),axis=new T.Vector3();
const mat=new T.Matrix4(),gripQ=new T.Quaternion(),foldQ=new T.Quaternion(),fromUnit=new T.Quaternion(),identity=new T.Quaternion();

const guides=[
 // lift, palm normal, fingers up. All axes are camera-relative.
 [0,[-.924,.055,.380],[.12,.985,-.10]],
 [.42,[-.963,.035,.267],[.05,.961,-.27]],
 [1,[-.975,.025,.225],[.045,.930,-.36]],
];
const shooters=[
 [0,[.898,-.17,.407],[-.06,.975,-.21]],
 [.40,[.78,-.46,.430],[.08,.82,-.57]],
 [.77,[.49,-.715,.495],[.17,.61,-.77]],
 [1,[.359,-.82,.448],[.23,.56,-.80]],
];
function gripFrame(table,u,N,Y){
 let i=1;
 while(i<table.length-1&&u>table[i][0])i++;
 const a=table[i-1],b=table[i],f=ramp(a[0],b[0],u);
 N.fromArray(a[1]).lerp(axis.fromArray(b[1]),f).normalize();
 Y.fromArray(a[2]).lerp(axis.fromArray(b[2]),f);
 Y.addScaledVector(N,-N.dot(Y)).normalize();
}
function basis(Y,N,q){
 transverse.crossVectors(Y,N).normalize();
 dorsal.crossVectors(transverse,Y).normalize();
 return q.setFromRotationMatrix(mat.makeBasis(transverse,Y,dorsal));
}
export function shootingHandBasis(fore,flex,out){
 // The wrist closes about the forearm's transverse axis. We never infer
 // roll from the flying ball or from a nearly antipodal pair of vectors.
 hinge.copy(AXIS).addScaledVector(fore,-fore.dot(AXIS)).normalize();
 if(hinge.lengthSq()<.001)hinge.set(0,1,0).addScaledVector(fore,-fore.y).normalize();
 fingers.copy(fore).applyAxisAngle(hinge,-flex);
 transverse.copy(hinge).negate();
 dorsal.crossVectors(transverse,fingers).normalize();
 return out.setFromRotationMatrix(mat.makeBasis(transverse,fingers,dorsal));
}
export function makeShotPose(){
 return {wrist:new T.Vector3(),normal:new T.Vector3(),up:new T.Vector3(),pole:new T.Vector3(),palm:new T.Quaternion(),
  lift:0,grip:0,follow:0,fold:0,drape:0,tap:0,gather:0};
}
export function shapeShotPose(out,sign,ball,lift,drive,seconds,radius,dribble,portrait){
 const right=sign>0, held=seconds<0;
 const u=held?T.MathUtils.clamp(lift*.91+drive*.09,0,1):1;
 const taper=held?0:ramp(.70,1.56,seconds);
 const free=held?0:right?ramp(.007,.15,seconds):ramp(-.004,.126,seconds);
 const turn=held||!right?0:ramp(.006,.078,seconds)*(1-ramp(.78,1.40,seconds));
 const finish=held?0:ramp(.025,.17,seconds)*(1-taper);
 out.lift=u*(1-taper);out.grip=held?1:1-ramp(0,right?.067:.073,seconds);
 out.follow=finish;out.fold=turn;out.drape=right?turn:0;out.gather=dribble?.weight??0;out.tap=dribble?.touch??0;
 // Shoulders point forward over the knees. Both hands first follow the same ball;
 // the guide then peels sideways while the right elbow extends along the shot.
 gripFrame(right?shooters:guides,u,out.normal,out.up);
 out.wrist.copy(ball).addScaledVector(out.normal,radius+.013+(!right?drive*.004:0)).addScaledVector(out.up,-.067);
 out.pole.set(sign*(right?.66:.80),right?-.67:-.73,.315);
 if(!held){
  const reach=right?axis.set(.196,.111,-.520):axis.set(-.143,.120,-.498);
  if(portrait)reach.x*=.81;
  out.wrist.lerp(reach,free).lerp(right?REST_RIGHT:REST_LEFT,taper);
  if(right){
   // Move the elbow behind the wrist in follow-through, so the real hinge
   // brings a forward-reaching hand down rather than twisting its palm.
   out.pole.lerp(axis.set(.10,.82,.86),finish);
  }else{
   out.up.lerp(axis.set(.22,.972,-.055),free).normalize();
   out.normal.lerp(axis.set(-.56,.11,.82),free).normalize();
  }
  out.up.lerp(axis.set(sign*.16,-.45,-.88),taper).normalize();
  out.normal.lerp(axis.set(sign*.59,.20,.78),taper).normalize();
 }
 const w=out.gather;
 if(w){
  if(right){
   out.wrist.lerp(axis.set(.269,-.445-(1-out.tap)*.07,-.369-.055*out.tap),w);
   out.up.lerp(axis.set(-.03,-.52,-.85),w).normalize();
   out.normal.lerp(axis.set(.13,.852,.49),w).normalize();
  }else{
   out.wrist.lerp(axis.set(-.287,-.488+(dribble.swing??0)*.023,-.318),w);
   out.up.lerp(axis.set(-.20,-.61,-.77),w).normalize();
   out.normal.lerp(axis.set(-.29,.70,.65),w).normalize();
  }
 }
 return out;
}
export function orientShotHand(pose,fore,right,out){
 const g=pose.gather,u=pose.fold;
 tangent.copy(pose.up).addScaledVector(pose.normal,-pose.up.dot(pose.normal)).normalize();
 const allowed=g>.10?1.27:1.04,angle=fore.angleTo(tangent);
 if(angle>allowed){
  fromUnit.setFromUnitVectors(fore,tangent).slerp(identity,1-allowed/angle);
  tangent.copy(fore).applyQuaternion(fromUnit);
 }
 basis(tangent,pose.normal,gripQ);
 if(right&&u>0){
  shootingHandBasis(fore,1.53*u,foldQ);
  return out.copy(gripQ).slerp(foldQ,ramp(0,.70,u));
 }
 return out.copy(gripQ);
}
export function shootFingers(joint,side,index,pose){
 const {grip,drape,gather,tap,lift}=pose;
 const gel=grip*(1-.63*gather),follow=drape;
 if(joint.thumb){
  joint.base.rotation.set(-.15-.27*gel+.035*follow,.30*side,joint.spread*(1-.21*follow));
  joint.pivots[1].rotation.x=-.19-.26*gel-.075*follow;return;
 }
 const loosen=(index===0?.81:index===1?.92:index===2?1.04:1.17);
 joint.base.rotation.set(-.045-.024*index-.13*gel-.23*follow*loosen-.08*gather*(1-tap),0,joint.spread*(.84+.37*lift*gel));
 joint.pivots[1].rotation.x=-.07-.17*gel-.34*follow*loosen;
 joint.pivots[2].rotation.x=-.09-.13*gel-.21*follow*loosen;
}
