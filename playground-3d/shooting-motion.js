import * as T from './vendor/three.module.min.js';
export const ARM_UPPER=.334,ARM_LOWER=.302;
const line=new T.Vector3(),offset=new T.Vector3();
const clamp=T.MathUtils.clamp;
export const ramp=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
export function solveArm(shoulder,wrist,pole,elbow){
 line.subVectors(wrist,shoulder);
 const raw=line.length();
 if(raw<1e-8)line.set(0,.1,-1).normalize();else line.multiplyScalar(1/raw);
 const d=clamp(raw,Math.abs(ARM_UPPER-ARM_LOWER)+.005,ARM_UPPER+ARM_LOWER-.003);
 const along=(ARM_UPPER**2-ARM_LOWER**2+d*d)/(2*d);
 const bend=Math.sqrt(Math.max(0,ARM_UPPER**2-along**2));
 offset.copy(pole).addScaledVector(line,-pole.dot(line));
 if(offset.lengthSq()<1e-7){
  offset.set(Math.abs(line.x)<.80?1:0,Math.abs(line.x)<.80?0:1,0);
  offset.addScaledVector(line,-offset.dot(line));
 }
 offset.normalize();
 elbow.copy(shoulder).addScaledVector(line,along).addScaledVector(offset,bend);
 wrist.copy(shoulder).addScaledVector(line,d);
}
export function shootPhase(load,elapsed){
 if(elapsed<0)return {lift:ramp(0,1,load),extension:0,snap:0,guide:0,reach:0};
 const recovery=1-ramp(.74,1.57,elapsed);
 return {lift:recovery,extension:ramp(0,.145,elapsed)*recovery,
   snap:ramp(.020,.095,elapsed)*(1-ramp(.71,1.18,elapsed)),guide:ramp(.003,.172,elapsed)*recovery,reach:recovery};
}

// Metres and seconds. At the top the moving palm presses for 105 ms,
// then the ball moves under gravity until it hits the court. No sine-wave
// bounce: floor contact reverses vertical velocity using restitution.
const GRAVITY=9.81, BALL_RADIUS=.119, PRESS=.105, DOWN=.32, PUSH=1.6;
const OUT=PUSH+GRAVITY*DOWN, REBOUND=OUT*.87, UP_TIME=REBOUND/GRAVITY;
export const DRIBBLE_BEAT=PRESS+DOWN+UP_TIME;
const RELEASE_HEIGHT=BALL_RADIUS+PUSH*DOWN+.5*GRAVITY*DOWN*DOWN;
const CATCH_HEIGHT=BALL_RADIUS+.5*REBOUND*UP_TIME;
export function dribblePose(seconds){
 const t=((seconds%DRIBBLE_BEAT)+DRIBBLE_BEAT)%DRIBBLE_BEAT;
 const hit=PRESS+DOWN;
 if(t<hit){
  const f=t/PRESS;
  if(f<1){const a=RELEASE_HEIGHT-CATCH_HEIGHT,b=-PUSH*PRESS;
   const h=CATCH_HEIGHT+a*(3*f*f-2*f**3)+b*(f**3-f*f);
   return {y:h,speed:(a*(6*f-6*f*f)+b*(3*f*f-2*f))/PRESS,touch:1-ramp(.068,.174,t),t};}
  const elapsed=t-PRESS;
  return {y:Math.max(BALL_RADIUS,RELEASE_HEIGHT-PUSH*elapsed-.5*GRAVITY*elapsed**2),speed:-PUSH-GRAVITY*elapsed,touch:1-ramp(.068,.174,t),t};
 }
 const time=t-hit;
 return {y:BALL_RADIUS+REBOUND*time-.5*GRAVITY*time*time,speed:REBOUND-GRAVITY*time,touch:ramp(hit+UP_TIME*.62,DRIBBLE_BEAT,t),t};
}
export function ballGather(elapsed){return ramp(0,.205,elapsed);}
export function shootingHeight(lift,drive){return 1.673+.249*lift+.114*drive;}
export function handAction(right,lift,drive,elapsed){
 const phase=shootPhase(lift,elapsed),extension=elapsed<0?drive:1;
 return {
  gap:right?.135-.056*lift-.018*extension:.137+.004*lift+.010*extension+.058*phase.guide,
  down:right?.059+.080*lift-.016*extension:.068-.033*lift,
  near:right?.099+.014*lift-.050*extension:.079-.014*lift,
  snap:right?phase.snap:0,
 };
}

export function shotGazeOffset({beach,orbit=false,reduced=false,charging=false,lift=0,drive=0,elapsed=-1}){
 if(!beach||orbit||reduced)return 0;
 // Head follows the hands up and keeps watching the arc during the held follow-through.
 if(elapsed>=0)return (.31+1.86*ramp(0,.16,elapsed)+.35*ramp(.16,.75,elapsed))*(1-ramp(1.0,1.7,elapsed));
 return charging?.15*ramp(0,.27,lift)+.16*drive:0;
}

// A controlled push dribble stays ahead of the feet, low in the frame.
// Determine depth from the bottom-safe screen ray, never from a downward
// pan or a screen-space fake of the ball. Render and collisions share y.
export function dribbleDepth(y,eyeHeight,pitch,verticalFov){
 const a=Math.atan(Math.tan(Math.PI*verticalFov/360)*.86)-clamp(pitch,0,.62);
 const depth=eyeHeight/Math.max(.22,Math.tan(a));
 return depth*(1-.095*ramp(.119,.72,y));
}

export function moveHead(head,dx,dy){
 const yaw=head.yaw-clamp(dx,-2000,2000)*.00345;
 head.yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));
 head.pitch=clamp(head.pitch-clamp(dy,-1000,1000)*.0032,-.54,.56);
 return head;
}
