import {clamp,ease,mix,SCREEN} from './geometry.mjs';
// Display corners measured in the silent take, clockwise from the top left.
// Coordinates are on a 480x270 review proxy, then mapped to the current stage.
const track=[
 [2.208,[194,61,267,19,267,183,194,147]],
 [2.375,[172,52,309,18,305,183,172,146]],
 [2.625,[144,46,362,21,362,180,144,146]],
 [2.875,[117,46,401,24,396,173,117,148]],
 [3.125,[95,42,417,30,412,167,95,151]],
 [3.375,[84,39,415,34,413,162,84,154]],
 [3.625,[78,37,409,36,409,157,78,156]],
 [3.875,[75,36,406,37,406,156,75,156]],
 [4.041,[75,35,406,35,406,156,75,156]]
];
export function cornersAt(time){
  let i=1;
  while(i<track.length-1&&time>track[i][0])i++;
  const [a,p]=track[i-1],[b,q]=track[i];
  return p.map((v,j)=>mix(v,q[j],clamp((time-a)/(b-a))));
}
export const ORBIT_IN=.34, ORBIT_OUT=.43;
// Gradient registration on the two endpoint plates (measured on a 640×360 proxy).
// Retain the framing correction through the blend and ease it out in the orbit.
export function orbitRegistration(t,duration){
  const first=1-ease(clamp(t/.94)),last=ease(clamp((t-(duration-.88))/.55));
  return {
    sx:1+.00358*first+.00274*last,
    sy:1+.02258*first+.02266*last,
    x:(-.81543*first-1.19179*last)/640,
    y:(-5.08761*first-4.43422*last)/360
  };
}
export function orbitMix(t,duration){
  const arrival=duration-ORBIT_OUT;
  const enter=ease(clamp(t/ORBIT_IN)),leave=1-ease(clamp((t-arrival)/ORBIT_OUT));
  return {enter,opacity:enter*leave,landing:t>=arrival};
}
const fixedPanel=[SCREEN.x,SCREEN.y,SCREEN.x+SCREEN.w,SCREEN.y,
  SCREEN.x+SCREEN.w,SCREEN.y+SCREEN.h,SCREEN.x,SCREEN.y+SCREEN.h];
export function registeredPanel(t,duration){
  const {sx,sy,x,y}=orbitRegistration(t,duration);
  const settle=ease(clamp((t-(duration-.24))/.20));
  return cornersAt(t).map((v,i)=>mix(i%2?(v/270)*sy+y:(v/480)*sx+x,fixedPanel[i],settle));
}
export function quadMatrix([x0,y0,x1,y1,x2,y2,x3,y3],w,h){
  const dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3;
  const dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3;
  const D=dx1*dy2-dx2*dy1;
  if(Math.abs(D)<1e-8||w<=0||h<=0)return null;
  const g=(dx3*dy2-dx2*dy3)/D, i=(dx1*dy3-dx3*dy1)/D;
  return [(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+i*x3)/h,(y3-y0+i*y3)/h,0,i/h,0,0,1,0,x0,y0,0,1];
}
function relative(r){return {x:(r.x-SCREEN.x)/SCREEN.w,y:(r.y-SCREEN.y)/SCREEN.h,w:r.w/SCREEN.w,h:r.h/SCREEN.h}}
function rect(el,r){Object.assign(el.style,{left:r.x*100+'%',top:r.y*100+'%',width:r.w*100+'%',height:r.h*100+'%'})}
export function addOrbit({stage,video,screen,safari,portal,copy,geometry}){
  const projection=document.createElement('div');projection.className='orbit-projection';projection.setAttribute('aria-hidden','true');
  Object.assign(projection.style,{width:SCREEN.w*100+'%',height:SCREEN.h*100+'%'});
  const dup=el=>{const n=el.cloneNode(true);n.removeAttribute('id');n.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));projection.append(n);return n};
  const desk=dup(screen), frame=dup(safari), content=dup(portal);
  rect(desk,{x:0,y:0,w:1,h:1});rect(frame,relative(geometry.window));rect(content,relative(geometry.content));
  content.style.display='block';content.style.opacity='1';
  // Blend the orbit as one shot: the tracked desktop stays opaque inside it
  // instead of crossfading separately to an empty monitor.
  const orbitLayer=document.createElement('div');
  orbitLayer.className='orbit-layer';orbitLayer.setAttribute('aria-hidden','true');
  stage.insertBefore(orbitLayer,copy);
  orbitLayer.append(video,projection);
  return function play({done,fail}){
    let frameId, timer, finished=false, sawFrame=false;
    const finish=(ok)=>{
      if(finished)return;finished=true;clearTimeout(timer);cancelAnimationFrame(frameId);
      video.removeEventListener('ended',end);video.removeEventListener('error',error);
      video.pause();orbitLayer.style.opacity='0';video.style.opacity='0';video.style.transform='';projection.style.opacity='0';copy.style.opacity='';portal.style.display='none';
      delete stage.dataset.orbit;ok?done():fail();
    };
    const end=()=>finish(true),error=()=>finish(false);
    function animate(){
      if(finished)return;
      const t=video.currentTime;
      const duration=Number.isFinite(video.duration)?video.duration:4.04;
      if(t>.02&&!sawFrame){sawFrame=true;clearTimeout(timer);timer=setTimeout(()=>finish(true),6500)}
      if(video.readyState<2){frameId=requestAnimationFrame(animate);return}
      const {enter,opacity,landing}=orbitMix(t,duration);
      if(landing){stage.dataset.orbit='landing';portal.style.display='block';}
      const {sx,sy,x,y}=orbitRegistration(t,duration);
      orbitLayer.style.opacity=String(opacity);
      video.style.opacity='1';
      video.style.transform='translate3d('+x*100+'%,'+y*100+'%,0) scale('+sx+','+sy+')';
      copy.style.opacity=String(1-enter);
      if(t>=2.208){
        const w=stage.clientWidth,h=stage.clientHeight;
        const quad=registeredPanel(t,duration).map((v,j)=>v*(j%2?h:w));
        const M=quadMatrix(quad,w*SCREEN.w,h*SCREEN.h);
        if(M){
          projection.style.transform='matrix3d('+M.join(',')+')';
          projection.style.opacity=String(ease(clamp((t-2.208)/.23)));
        }
      }
      frameId=requestAnimationFrame(animate);
    }
    stage.dataset.orbit='playing';
    video.muted=true;
    video.playbackRate=1.22;
    video.currentTime=0;
    video.addEventListener('ended',end);video.addEventListener('error',error);
    timer=setTimeout(()=>finish(sawFrame),1250);
    video.play().then(()=>{if(!finished)frameId=requestAnimationFrame(animate)}).catch(error);
  }
}
