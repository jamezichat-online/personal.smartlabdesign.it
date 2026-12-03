import {clamp,ease} from './geometry.mjs?v=viewport-1';

export const CLICK_MS=138;
// Coordinates on the existing hand sprites. Only the index and its own
// immediate contact with the mouse can flex; the wrist and desk stay fixed.
export const fingers={
  rear:{center:96,half:36,floor:125,slope:-.40,span:51,tip:15,depth:5.7},
  pov:{center:113,half:39,floor:113,slope:-.24,span:58,tip:13,depth:6.5}
};
export function fingerPulse(t){
  t=clamp(t);
  return t<=.42?ease(t/.42):1-ease((t-.42)/.58);
}
export function fingerColumn(which,x,amount){
  const c=fingers[which],d=x-c.center;
  const floor=Math.round(c.floor+c.slope*d);
  const influence=1-ease(clamp(Math.abs(d)/c.half));
  return {top:floor-c.span,hinge:floor-c.tip,floor,offset:Math.round(clamp(amount)*c.depth*influence)};
}
export function renderFinger(ctx,arm,which,amount){
  const c=fingers[which];
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.drawImage(arm,0,0);
  for(let x=c.center-c.half;x<=c.center+c.half;x++){
    const {top,hinge,floor,offset}=fingerColumn(which,x,amount);
    if(!offset)continue;
    ctx.clearRect(x,top,1,floor-top);
    ctx.drawImage(arm,x,top,1,hinge-top,x,top,1,hinge-top+offset);
    ctx.drawImage(arm,x,hinge,1,floor-hinge,x,hinge+offset,1,floor-hinge-offset);
  }
  return ctx.canvas;
}
