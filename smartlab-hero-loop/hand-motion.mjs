import {clamp} from './geometry.mjs?v=viewport-1';
import {renderFinger} from './finger.mjs';

export const handScenes={
  rear:{size:[2048,1153],roi:[920,675,590,185], max:26, yaw:.28},
  pov:{size:[2048,1152],roi:[1313,797,735,355], max:53, yaw:0}
};
export function limbTransform(which,value){
  const cfg=handScenes[which], t=clamp(value,-1,1);
  return {x:t*cfg.max,y:which==='pov'?-Math.abs(t)*1.5:0,turn:t*cfg.yaw};
}
// Keep the mouse/hand rigid, then taper sleeve displacement all the way
// back to the original, stationary shoulder under the monitor.
export function rearColumn(x,value){
  const transition=clamp((x-255)/(538-255));
  const anchored=1-transition*transition*(3-2*transition);
  return x+limbTransform('rear',value).x*anchored;
}
function decodedImage(path){
  const img=new Image();
  img.src=path;img.alt='';img.draggable=false;
  return img.decode().then(()=>img);
}

// Arm and shadow together make one rigid sprite; the shoulder overlap is
// separately held behind a fixed, registered foreground layer.
export async function makeHandMotion({which,master,motion}){
  const cfg=handScenes[which], [sw,sh]=cfg.size,[x,y,w,h]=cfg.roi;
  const [clean,arm,shadow,holdout]=await Promise.all([
    decodedImage('./layers/'+which+'-clean.webp'),
    decodedImage('./layers/'+which+'-arm.png'+(which==='pov'?'?v=matte-4':'?v=contact-5')),
    decodedImage('./layers/'+which+'-shadow.png'+(which==='rear'?'?v=contact-5':'')),
    which==='rear'?decodedImage('./layers/rear-occlusion.png'):null
  ]);
  if(clean.naturalWidth!==sw||clean.naturalHeight!==sh||
     [arm,shadow,...(holdout?[holdout]:[])].some(layer=>layer.naturalWidth!==w||layer.naturalHeight!==h)){
    throw new Error('Hand plates are not registered to their source frame.');
  }
  const pos={left:(100*x/sw)+'%',top:(100*y/sh)+'%',width:(100*w/sw)+'%',height:(100*h/sh)+'%'};
  Object.assign(motion.style,pos);
  const canvas=which==='rear'?document.createElement('canvas'):null;
  if(canvas){canvas.width=w;canvas.height=h;canvas.className='limb-sleeve';}
  const ctx=canvas?.getContext('2d',{alpha:true});
  motion.append(shadow,ctx?canvas:arm);
  shadow.className='limb-shadow';arm.className='limb-arm';
  clean.className='clean-plate';
  motion.before(clean);
  if(holdout){
    const fixed=document.createElement('div');fixed.className='limb-occluder';
    Object.assign(fixed.style,pos);fixed.append(holdout);motion.after(fixed);
  }
  master.hidden=true;
  motion.dataset.ready='true';
  const finger=document.createElement('canvas');
  finger.width=w;finger.height=h;finger.className='limb-sleeve';
  const fingerCtx=finger.getContext('2d',{alpha:true});
  if(which==='pov'&&fingerCtx){finger.hidden=true;motion.append(finger);}
  const draw=(value,depth=0)=>{
    const flex=depth>0&&fingerCtx, source=flex?renderFinger(fingerCtx,arm,which,depth):arm;
    const v=limbTransform(which,value);
    if(ctx){
      shadow.style.transform='translateX('+(100*v.x/w)+'%)';
      ctx.clearRect(0,0,w,h);
      if(!value){ctx.drawImage(source,0,0);return}
      // Subdivide only in X. Rounded shared boundaries avoid transparent seams.
      let left=Math.round(rearColumn(0,value));
      for(let x=0;x<w;x+=12){
        const edge=Math.min(w,x+12),right=Math.round(rearColumn(edge,value));
        ctx.drawImage(source,x,0,edge-x,h,left,0,right-left,h);
        left=right;
      }
    }else{
      if(fingerCtx){finger.hidden=!flex;arm.hidden=!!flex;}
      motion.style.transform='translate3d('+(100*v.x/w)+'%,'+(100*v.y/h)+'%,0) rotate('+v.turn+'deg)';
    }
  };
  motion.dataset.clickReady=String(!!fingerCtx);
  draw(0);
  return draw;
}
