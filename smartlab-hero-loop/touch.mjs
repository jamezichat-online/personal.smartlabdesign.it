export const TOUCH_SLOP=8;

export function touchStart(origin,canTap){
  return {origin,canTap,dragged:false};
}
export function touchStep(gesture,point){
  if(gesture.dragged || Math.hypot(point.x-gesture.origin.x,point.y-gesture.origin.y)<TOUCH_SLOP)return gesture;
  return {...gesture,dragged:true};
}
export function touchActivates(gesture,over,cancel=false){
  return !cancel&&gesture.canTap&&over&&!gesture.dragged;
}
// Translate from stage-relative pointer coordinates into CSS pixels inside
// the simulated screen. No easing; the native pointer and icon share a tip.
export function pointerOffset({x,y,width,height},screen){
  return {x:(x-screen.x)*width,y:(y-screen.y)*height};
}
