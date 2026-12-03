export const OPENING_RATIO=2048/1153;
export const POV_RATIO=2048/1152;
export const SCREEN={x:320/2048,y:148/1152,w:1412/2048,h:517/1152};
export const FULL={x:0,y:0,w:1,h:1};
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export const mix=(a,b,t)=>a+(b-a)*t;
export const ease=t=>t*t*(3-2*t);
export function contain(box,contentRatio,stageRatio){
  const w=Math.min(box.w,box.h*contentRatio/stageRatio);
  const h=Math.min(box.h,box.w*stageRatio/contentRatio);
  return {x:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};
}
export function lerpRect(a,b,t){return Object.fromEntries(['x','y','w','h'].map(k=>[k,mix(a[k],b[k],t)]))}

export function safariGeometry(stageRatio=OPENING_RATIO){
  const area={x:SCREEN.x+SCREEN.w*.095,y:SCREEN.y+SCREEN.h*.150,w:SCREEN.w*.64,h:SCREEN.h*.824};
  const content=contain(area,OPENING_RATIO,stageRatio);
  const chrome=SCREEN.h*.071;
  return {content,window:{x:content.x,y:content.y-chrome,w:content.w,h:content.h+chrome},chrome};
}

// Advance the camera toward the content aperture, not the content toward us.
// The CSS stage keeps the same aspect as the aperture, so one scale fits both axes.
export function returnCamera(aperture,t){
  const k=ease(clamp(t));
  const width=k===1?aperture.w:k===0?1:aperture.w**k;
  const pan=(1-width)/(1-aperture.w);
  const scale=1/width;
  return {scale,x:-aperture.x*pan*scale,y:-aperture.y*pan*scale};
}

// A small, speed-shaped lens expansion centered on the current viewport.
// Overscan only expands the camera, so even an off-center window cannot expose its edges.
export function cameraLens(aperture,t){
  const clock=ease(clamp(t));
  const {scale,x,y}=returnCamera(aperture,clock);
  const pulse=Math.sin(Math.PI*clock)**3;
  const ax=1+.044*pulse, ay=1+.024*pulse;
  return {sx:scale*ax,sy:scale*ay,x:(x-.5)*ax+.5,y:(y-.5)*ay+.5,blur:2.9*pulse};
}
