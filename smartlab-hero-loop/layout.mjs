import {OPENING_RATIO,clamp,mix} from './geometry.mjs?v=viewport-1';

export const PORTRAIT='(max-aspect-ratio: 21/20)';
// Focal points in stage space, for the studio view (0) and the first person view (1).
const FOCUS_X={wide:[.58,.5],tall:[.66,.5]};
const VISIBLE_TALL=[.6,.74];   // share of the stage width shown on portrait screens
const FOCUS_Y=.38;

// Cover the viewport without distorting the 2048:1153 plates.
// During the orbit the man crosses to the left: the camera dips with him.
const ORBIT_DIP=.1;

export function stageFrame(vw,vh,progress,tall,orbit=false){
  const m=clamp(progress);
  const width=tall?vw/mix(VISIBLE_TALL[0],VISIBLE_TALL[1],m):Math.max(vw,vh*OPENING_RATIO);
  const height=width/OPENING_RATIO;
  const area=tall?vw/VISIBLE_TALL[0]/OPENING_RATIO:vh;
  const focus=tall?FOCUS_X.tall:FOCUS_X.wide;
  const dip=orbit?ORBIT_DIP*Math.sin(Math.PI*m):0;
  const x=clamp(vw/2-(mix(focus[0],focus[1],m)-dip)*width,vw-width,0);
  // Portrait keeps the shorter first person framing centred in the same band.
  const y=tall?(area-height)/2:clamp(area/2-FOCUS_Y*height,area-height,0);
  // Cropped margins in cqi of the stage, so interface copies stay in register.
  const unit=100/width;
  return {x,y,width,height,area,crop:{l:-x*unit,r:(width+x-vw)*unit,t:-y*unit,b:(height+y-area)*unit}};
}

export function makeLayout({viewport,stage}){
  const media=matchMedia(PORTRAIT);
  let current=0, orbiting=false;
  return function fit(progress,orbit){
    if(progress===undefined){progress=current;orbit=orbiting;}
    current=progress;orbiting=orbit;
    const tall=media.matches, vw=viewport.clientWidth;
    const vh=tall?0:viewport.parentElement.clientHeight;
    const f=stageFrame(vw,vh,progress,tall,orbit), rest=stageFrame(vw,vh,0,tall);
    viewport.style.height=f.area+'px';
    Object.assign(stage.style,{left:f.x+'px',top:f.y+'px',width:f.width+'px',height:f.height+'px'});
    for(const k of ['l','r','t','b']){
      stage.style.setProperty('--live-'+k,f.crop[k].toFixed(4));
      stage.style.setProperty('--safe-'+k,rest.crop[k].toFixed(4));
    }
  };
}
