import {SCREEN,clamp,safariGeometry} from './geometry.mjs?v=viewport-1';

export const screenSpace=r=>({x:(r.x-SCREEN.x)/SCREEN.w,y:(r.y-SCREEN.y)/SCREEN.h,w:r.w/SCREEN.w,h:r.h/SCREEN.h});
export function windowPosition(dx,dy,geometry=safariGeometry()){
  const w=geometry.window, insetX=.006*SCREEN.w, insetY=.008*SCREEN.h;
  dx=clamp(dx,SCREEN.x+insetX-w.x,SCREEN.x+SCREEN.w-insetX-w.x-w.w);
  dy=clamp(dy,SCREEN.y+SCREEN.h*.058+insetY-w.y,SCREEN.y+SCREEN.h-insetY-w.y-w.h);
  const move=r=>({...r,x:r.x+dx,y:r.y+dy});
  return {dx,dy,window:move(w),content:move(geometry.content),chrome:geometry.chrome};
}
export function desktopDrag(point,position){
  return {start:point,origin:{dx:position.dx,dy:position.dy},dragged:false,position};
}
export function moveWindow(state,point,width,height,threshold=5){
  const x=point.x-state.start.x,y=point.y-state.start.y;
  if(!state.dragged && Math.hypot(x,y)<threshold)return state;
  return {...state,dragged:true,position:windowPosition(state.origin.dx+x/width,state.origin.dy+y/height)};
}
