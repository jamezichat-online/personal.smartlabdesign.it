import {clamp,ease,mix,SCREEN} from './geometry.mjs';
// Display corners of the silent take, one key per video frame (24 fps),
// clockwise from the top left. Sub-pixel edge tracking on the 1280x720 master,
// expressed on a 480x270 proxy and then mapped to the current stage.
export const FPS=24;
const track=[
 [2.1667,[201.76,53.61,245.76,18.62,239.07,179.75,199.16,140.15]],
 [2.2083,[195.40,53.44,258.44,19.01,253.00,180.92,193.40,141.29]],
 [2.2500,[189.37,53.27,271.01,19.27,266.18,181.81,187.69,142.04]],
 [2.2917,[183.59,53.10,283.29,19.46,278.67,182.39,182.09,142.54]],
 [2.3333,[178.02,52.90,295.17,19.61,290.54,182.70,176.64,142.88]],
 [2.3750,[172.65,52.68,306.60,19.76,301.83,182.77,171.34,143.11]],
 [2.4167,[167.51,52.42,317.40,19.93,312.70,182.69,166.16,143.23]],
 [2.4583,[162.57,52.11,327.65,20.15,323.22,182.40,161.16,143.48]],
 [2.5000,[157.79,51.75,337.35,20.43,333.19,181.99,156.34,143.77]],
 [2.5417,[153.14,51.34,346.61,20.79,342.66,181.48,151.64,144.07]],
 [2.5833,[148.60,50.89,355.35,21.22,351.55,180.90,146.99,144.37]],
 [2.6250,[144.16,50.38,363.58,21.72,359.88,180.23,142.39,144.69]],
 [2.6667,[139.77,49.84,371.34,22.29,367.66,179.44,137.90,145.05]],
 [2.7083,[135.35,49.26,378.50,22.93,374.68,178.56,133.50,145.44]],
 [2.7500,[130.91,48.66,385.04,23.62,380.98,177.62,129.16,145.85]],
 [2.7917,[126.54,48.03,390.86,24.37,386.65,176.62,124.91,146.26]],
 [2.8333,[122.27,47.39,396.00,25.15,391.74,175.59,120.77,146.70]],
 [2.8750,[118.08,46.74,400.53,25.95,396.28,174.50,116.72,147.16]],
 [2.9167,[113.91,46.09,404.50,26.77,400.35,173.36,112.70,147.65]],
 [2.9583,[109.79,45.45,407.93,27.59,403.96,172.15,108.69,148.18]],
 [3.0000,[105.84,44.82,410.81,28.41,407.06,170.91,104.81,148.73]],
 [3.0417,[102.16,44.20,413.12,29.20,409.58,169.66,101.17,149.29]],
 [3.0833,[98.76,43.61,414.86,29.98,411.50,168.43,97.84,149.84]],
 [3.1250,[95.67,43.04,416.04,30.72,412.87,167.24,94.79,150.37]],
 [3.1667,[92.93,42.49,416.73,31.41,413.75,166.11,92.05,150.87]],
 [3.2083,[90.60,41.98,416.99,32.07,414.17,165.07,89.76,151.33]],
 [3.2500,[88.57,41.50,416.89,32.67,414.22,164.12,87.86,151.74]],
 [3.2917,[86.74,41.04,416.55,33.23,414.01,163.23,86.22,152.13]],
 [3.3333,[85.06,40.62,416.05,33.73,413.68,162.37,84.68,152.50]],
 [3.3750,[83.54,40.23,415.42,34.18,413.21,161.56,83.31,152.85]],
 [3.4167,[82.19,39.86,414.67,34.59,412.63,160.80,82.08,153.17]],
 [3.4583,[80.98,39.52,413.85,34.94,411.97,160.09,81.00,153.47]],
 [3.5000,[79.93,39.21,413.00,35.26,411.26,159.44,80.05,153.75]],
 [3.5417,[79.02,38.91,412.15,35.54,410.55,158.85,79.20,154.02]],
 [3.5833,[78.23,38.63,411.31,35.78,409.85,158.33,78.46,154.26]],
 [3.6250,[77.54,38.36,410.49,35.99,409.16,157.87,77.80,154.48]],
 [3.6667,[76.92,38.12,409.70,36.18,408.49,157.47,77.24,154.69]],
 [3.7083,[76.39,37.88,408.95,36.35,407.86,157.11,76.75,154.87]],
 [3.7500,[75.95,37.66,408.26,36.50,407.28,156.80,76.33,155.03]],
 [3.7917,[75.58,37.46,407.62,36.63,406.75,156.54,75.97,155.17]],
 [3.8333,[75.29,37.29,407.06,36.73,406.27,156.32,75.68,155.28]],
 [3.8750,[75.08,37.14,406.59,36.81,405.87,156.13,75.44,155.37]],
 [3.9167,[74.94,37.03,406.24,36.85,405.54,155.97,75.27,155.45]],
 [3.9583,[74.86,36.97,406.02,36.85,405.30,155.83,75.15,155.50]],
 [4.0000,[74.84,36.95,405.93,36.80,405.17,155.71,75.10,155.55]]
];
// Time of the video frame on screen: the overlay must never run ahead of it.
export const frameTime=t=>Math.floor(t*FPS+.001)/FPS;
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
  // iOS/iPadOS composite <video> on a native layer that runs about two frames ahead of
  // CSS, so the corner pin trails the picture. Measured on an iPad at 2.5 frames; the
  // Mac needs none. ?lead=N overrides it (0 turns it off) for calibration.
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const param=new URLSearchParams(location.search).get('lead');
  const lead=(param!==null&&param!==''&&Number.isFinite(Number(param))?Number(param):ios?2.5:0)/FPS;
  function pin(t,duration,ahead=lead){
    t=Math.min(t+ahead,duration);
    if(t<2.208){projection.style.opacity='0';return}
    const w=stage.clientWidth,h=stage.clientHeight;
    const quad=registeredPanel(t,duration).map((v,j)=>v*(j%2?h:w));
    const M=quadMatrix(quad,w*SCREEN.w,h*SCREEN.h);
    if(M){
      projection.style.transform='matrix3d('+M.join(',')+')';
      projection.style.opacity=String(ease(clamp((t-2.208)/.23)));
    }
  }
  function compose(source,t,ft,duration,ahead){
    const {enter,opacity,landing}=orbitMix(t,duration);
    if(landing){stage.dataset.orbit='landing';portal.style.display='block';}
    const {sx,sy,x,y}=orbitRegistration(t,duration);
    orbitLayer.style.opacity=String(opacity);
    source.style.opacity='1';
    source.style.transform='translate3d('+x*100+'%,'+y*100+'%,0) scale('+sx+','+sy+')';
    copy.style.opacity=String(1-enter);
    pin(ft,duration,ahead);
  }
  // The window may have been dragged on the live desktop: the clones follow.
  function mirror(){
    for(const [from,to] of [[safari,frame],[portal,content]])
      for(const k of ['left','top','width','height'])if(from.style[k])to.style[k]=from.style[k];
  }
  function clear(){
    orbitLayer.style.opacity='0';projection.style.opacity='0';copy.style.opacity='';portal.style.display='none';
    for(const v of orbitLayer.querySelectorAll('video')){v.style.opacity='0';v.style.transform=''}
    delete stage.dataset.orbit;
  }
  function play({done,fail}){
    let frameId, timer, videoFrameId, presented=null, finished=false, sawFrame=false;
    const finish=(ok)=>{
      if(finished)return;finished=true;clearTimeout(timer);cancelAnimationFrame(frameId);
      if(videoFrameId!==undefined)video.cancelVideoFrameCallback(videoFrameId);
      video.removeEventListener('ended',end);video.removeEventListener('error',error);
      video.pause();clear();
      ok?done():fail();
    };
    const end=()=>finish(true),error=()=>finish(false);
    // Where supported, lock the corner pin to the frame actually presented.
    function onVideoFrame(_,meta){
      if(finished)return;
      presented=meta.mediaTime;
      pin(presented,Number.isFinite(video.duration)?video.duration:4.04);
      videoFrameId=video.requestVideoFrameCallback(onVideoFrame);
    }
    function animate(){
      if(finished)return;
      const t=video.currentTime;
      const duration=Number.isFinite(video.duration)?video.duration:4.04;
      if(t>.02&&!sawFrame){sawFrame=true;clearTimeout(timer);timer=setTimeout(()=>finish(true),6500)}
      if(video.readyState<2){frameId=requestAnimationFrame(animate);return}
      compose(video,t,presented??frameTime(t),duration);
      frameId=requestAnimationFrame(animate);
    }
    mirror();
    stage.dataset.orbit='playing';
    video.muted=true;
    video.playbackRate=1.22;
    video.currentTime=0;
    video.addEventListener('ended',end);video.addEventListener('error',error);
    timer=setTimeout(()=>finish(sawFrame),1250);
    if(video.requestVideoFrameCallback)videoFrameId=video.requestVideoFrameCallback(onVideoFrame);
    video.play().then(()=>{if(!finished)frameId=requestAnimationFrame(animate)}).catch(error);
  }
  // Wheel scrubbing uses an all-intra copy of the take, fetched only on demand.
  let source=null, loading=null, wanted=null, seeking=false;
  function load(url){
    loading??=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()}).then(blob=>new Promise((ok,ko)=>{
      const v=document.createElement('video');v.className='orbit-video orbit-scrub';v.muted=true;v.playsInline=true;v.preload='auto';
      v.addEventListener('loadeddata',()=>{source=v;ok()},{once:true});v.addEventListener('error',ko,{once:true});
      v.src=URL.createObjectURL(blob);orbitLayer.insertBefore(v,projection);v.load();
    })).catch(err=>{loading=null;orbitLayer.querySelector('.orbit-scrub')?.remove();throw err});
    return loading;
  }
  // The overlay follows the frame the browser really presented, not the one asked for:
  // WebKit can land a couple of frames away from currentTime after a seek.
  let shown={t:null,ft:null}, frameToken=0;
  // The scrub pins to the presented frame already, so it takes no iOS lead; ?slead=N tunes it.
  const sparam=new URLSearchParams(location.search).get('slead');
  const slead=(sparam!==null&&sparam!==''&&Number.isFinite(Number(sparam))?Number(sparam):0)/FPS;
  function seek(){
    if(seeking||wanted===null)return;
    const t=wanted;wanted=null;
    const show=()=>{
      const d=source.duration;stage.dataset.orbit='playing';portal.style.display='none';
      compose(source,t,shown.t===t?shown.ft:t,d,slead);
      if(source.requestVideoFrameCallback){
        const token=++frameToken;
        source.requestVideoFrameCallback((_,meta)=>{
          if(token!==frameToken||stage.dataset.scrub===undefined)return;
          shown={t,ft:meta.mediaTime};
          compose(source,t,meta.mediaTime,source.duration,slead);
        });
      }
    };
    // Aim just inside the frame: Chrome shows the frame that covers the time,
    // WebKit the nearest one. At .15 of a frame both agree, at .5 WebKit lands one frame late.
    const at=t+.15/FPS;
    if(Math.abs(source.currentTime-at)<.001){show();return}
    seeking=true;
    source.addEventListener('seeked',()=>{seeking=false;if(stage.dataset.scrub!==undefined){show();seek()}},{once:true});
    source.currentTime=at;
  }
  play.scrub={
    load,
    begin(from){mirror();stage.dataset.scrub='';stage.dataset.orbit=from?'landing':'playing';portal.style.display=from?'block':'none'},
    draw(t){wanted=frameTime(t);seek()},
    busy:()=>seeking||wanted!==null,
    end(){wanted=null;frameToken++;shown={t:null,ft:null};delete stage.dataset.scrub;clear()}
  };
  return play;
}
