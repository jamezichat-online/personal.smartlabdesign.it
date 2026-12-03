import {clamp} from './geometry.mjs?v=viewport-1';
import {ORBIT_IN,ORBIT_OUT} from './orbit.mjs?v=viewport-1';

export const ORBIT_END=4;            // last frame of the take, in seconds
export const WHEEL_TRAVEL=1400;      // wheel pixels for the whole orbit
const SMOOTH_MS=90, SETTLE_MS=260;

export function wheelPixels(e,page=800){
  const unit=e.deltaMode===1?40:e.deltaMode===2?page:1;
  // One violent notch must not jump across the take.
  return clamp(e.deltaY*unit,-240,240);
}
// Both ends are crossfades with a still plate: never rest inside one.
export function restTarget(p){
  const t=p*ORBIT_END;
  return t<ORBIT_IN?0:t>ORBIT_END-ORBIT_OUT?1:p;
}

export function wheelScrub({video,begin,finish}){
  let p=0, goal=0, active=false, frame=0, last=0, input=0;
  function tick(now){
    const dt=Math.min(64,now-(last||now-16));last=now;
    if(now-input>SETTLE_MS)goal=restTarget(goal);
    p+=(goal-p)*(1-Math.exp(-dt/SMOOTH_MS));
    if(Math.abs(goal-p)<.002)p=goal;
    video.draw(p*ORBIT_END);
    if(p===goal&&(goal===0||goal===1)&&!video.busy()){
      active=false;frame=0;video.end();finish(goal?'pov':'rear');return;
    }
    // Parked mid-orbit: sleep until the next wheel, release or resize.
    if(p===goal&&now-input>SETTLE_MS&&goal===restTarget(goal)&&!video.busy()){frame=0;last=0;return}
    frame=requestAnimationFrame(tick);
  }
  const kick=()=>{if(active&&!frame)frame=requestAnimationFrame(tick)};
  return {
    get active(){return active},
    wheel(pixels,view){
      if(!pixels)return;
      if(!active){
        const from=view==='pov'?1:0;
        if(clamp(from+pixels/WHEEL_TRAVEL)===from||!begin())return;
        active=true;p=goal=from;last=0;video.begin(from);
      }
      input=performance.now();
      goal=clamp(goal+pixels/WHEEL_TRAVEL);
      kick();
    },
    // Switching off mid-orbit glides to the nearest view.
    release(){if(active){goal=Math.round(p);input=performance.now();kick()}},
    // The brand mark brings a parked orbit back to a view.
    go(to){if(active){goal=to;input=performance.now();kick()}},
    redraw:kick
  };
}
