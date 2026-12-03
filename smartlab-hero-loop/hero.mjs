import {OPENING_RATIO, SCREEN, clamp, ease, safariGeometry, cameraLens} from './geometry.mjs';
import {desktopDrag,moveWindow,screenSpace,windowPosition} from './desktop.mjs';
import {addOrbit} from './orbit.mjs?v=orbit-join-8';
import {CLICK_MS,fingerPulse} from './finger.mjs';
import {makeHandMotion} from './hand-motion.mjs?v=finger-click-10';
const $=id=>document.getElementById(id);
const stage=$('stage'), camera=$('camera'), rear=$('rear'), pov=$('pov'), portal=$('portal'), screen=$('screen'), rearImage=$('rearImage'), povImage=$('povImage');
const hotspot=$('hotspot'), next=$('next'), home=$('home'), scene=$('scene'), guide=$('guide'), portalImage=$('portalImage');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), touch=matchMedia('(pointer: coarse)');
const geometry=safariGeometry(OPENING_RATIO), insert=geometry.content;
portal.style.setProperty('--portal-scale',insert.w);
const safari=$('safari'), lens=$('lens');
let position=windowPosition(0,0), press=null, suppressClick=false, mounted=false;
const pointer=document.createElement('div');
pointer.className='screen-pointer';pointer.hidden=true;
// Trace the control pointer: short rounded nose, inward notch, no stem.
pointer.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M2.55 2.45C3.05 1.94 4.12 2.12 5.2 2.43L17.45 6.73C18.97 7.3 19.2 8.44 17.63 9.02L12.59 10.96Q11.41 11.4 10.93 12.63L8.96 17.56C8.42 18.9 6.99 18.85 6.48 17.46L2.19 4.46Q1.71 3.13 2.55 2.45Z"/></svg>';
function place(next){
  position=next;
  rect(safari,screenSpace(position.window));
  rect(portal,screenSpace(position.content));
}
function resetPointer(){
  pointer.hidden=true;delete stage.dataset.virtualCursor;
  delete stage.dataset.dragging;
  if(press){
    const id=press.id;press=null;
    if(hotspot.hasPointerCapture(id))hotspot.releasePointerCapture(id);
  }
}
function rect(el,r){Object.assign(el.style,{left:r.x*100+'%',top:r.y*100+'%',width:r.w*100+'%',height:r.h*100+'%'})}
rect(screen,SCREEN);
rect($('safari'),geometry.window);
$('safariBar').style.height=100*geometry.chrome/geometry.window.h+'%';
let view='rear', traveling=false, ready=false, aim=0, hand=0, motionFrame=0;
function select(which){
  view=which;
  stage.dataset.view=which;
  const first=which==='rear';
  resetPointer();
  scene.textContent=first?'Vista dallo studio':'Vista in prima persona';
  guide.textContent=touch.matches
    ? (first?'Tocca il monitor per passare alla scrivania.':'Trascina Safari sul desktop, oppure tocca la finestra per tornare alla scena iniziale.')
    : (first?'Muovi il cursore in orizzontale, poi clicca sul monitor.':'Trascina Safari sul desktop, oppure clicca sulla finestra per tornare all’inizio.');
  hotspot.setAttribute('aria-label',first?'Passa alla visuale in prima persona':'Entra nello schermo e torna alla vista iniziale');
  next.textContent=first?'Lo studio':'Torna alla hero';
  if(mounted)place(windowPosition(0,0));
  else rect(portal,insert);
  portal.style.display=first?'none':'block';
  portal.style.opacity='1';
  camera.style.transform='';lens.style.removeProperty('--lens-blur');
  rear.style.opacity='';rear.style.transform='';pov.style.transform='';
}
select('rear');hotspot.disabled=true;next.disabled=true;home.disabled=true;
const playOrbit=addOrbit({stage,video:$('orbitVideo'),screen,safari:$('safari'),portal,copy:$('heroCopy'),geometry});
// The tracked orbit keeps its own pristine clones. In the live POV all
// desktop contents sit inside the monitor's overflow mask.
screen.append(safari,portal,pointer);
mounted=true;
place(position);

const patches={rear:()=>{},pov:()=>{}};
Promise.all([rearImage.decode(),povImage.decode(),portalImage.decode()]).then(()=>{
  ready=true;hotspot.disabled=false;next.disabled=false;home.disabled=false;stage.dataset.ready='true';
  Promise.allSettled([
    makeHandMotion({which:'rear',master:rearImage,motion:$('rearHand')}),
    makeHandMotion({which:'pov',master:povImage,motion:$('povHand')})
  ]).then(([a,b])=>{
    if(a.status==='fulfilled')patches.rear=a.value;
    if(b.status==='fulfilled')patches.pov=b.value;
    stage.dataset.pointer=a.status==='fulfilled'&&b.status==='fulfilled'?'layered':'partial';
  });
}).catch(()=>{guide.textContent='Non riesco a caricare le immagini. Ricarica la pagina per riprovare.'});
function paint(){
  hand+=(aim-hand)*.23;
  if(Math.abs(aim-hand)<.009)hand=aim;
  if(!traveling)patches[view](hand);
  motionFrame=(hand!==aim&&!traveling)?requestAnimationFrame(paint):0;
}
function target(x){if(traveling||!ready||reduced.matches)return;aim=x;if(!motionFrame)motionFrame=requestAnimationFrame(paint)}
stage.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const r=stage.getBoundingClientRect();target(clamp(2*(e.clientX-r.left)/r.width-1,-1,1));
});
stage.addEventListener('pointerleave',()=>target(0));
function screenPoint(e){
  const r=stage.getBoundingClientRect();
  return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,width:r.width,height:r.height};
}
function inside(p,r){
  return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
}
function cursor(e){
  const p=screenPoint(e);
  const visible=view==='pov'&&!traveling&&e.pointerType!=='touch'&&inside(p,SCREEN);
  pointer.hidden=!visible;
  if(visible){
    stage.dataset.virtualCursor='true';
    pointer.style.left=(p.x-SCREEN.x)/SCREEN.w*100+'%';
    pointer.style.top=(p.y-SCREEN.y)/SCREEN.h*100+'%';
  }else delete stage.dataset.virtualCursor;
}
hotspot.addEventListener('pointerenter',cursor);
hotspot.addEventListener('pointerleave',()=>{pointer.hidden=true;delete stage.dataset.virtualCursor;});
hotspot.addEventListener('pointerdown',e=>{
  if(traveling||view!=='pov'||e.button!==0||press)return;
  suppressClick=false;
  if(!inside(screenPoint(e),position.window))return;
  press={id:e.pointerId,state:desktopDrag({x:e.clientX,y:e.clientY},position)};
  hotspot.setPointerCapture(e.pointerId);
});
hotspot.addEventListener('pointermove',e=>{
  cursor(e);
  if(!press||press.id!==e.pointerId)return;
  const p=screenPoint(e);
  press.state=moveWindow(press.state,{x:e.clientX,y:e.clientY},p.width,p.height,e.pointerType==='touch'?8:5);
  if(!press.state.dragged)return;
  stage.dataset.dragging='true';
  place(press.state.position);
});
function endPress(e,cancel=false){
  if(!press||press.id!==e.pointerId)return;
  suppressClick=cancel||press.state.dragged;
  // Do not suppress a later keyboard click; the next pointerdown resets this latch.
  const id=press.id;press=null;
  delete stage.dataset.dragging;
  if(hotspot.hasPointerCapture(id))hotspot.releasePointerCapture(id);
  cursor(e);
}
hotspot.addEventListener('pointerup',e=>endPress(e));
hotspot.addEventListener('pointercancel',e=>endPress(e,true));
hotspot.addEventListener('lostpointercapture',e=>endPress(e,true));
function travel(e){
  if(traveling||!ready)return;
  const source=e.currentTarget, restore=document.activeElement===source;
  const turning=view==='rear', destination=turning?'pov':'rear';
  if(reduced.matches){select(destination);return}
  traveling=true;resetPointer();
  const oldPose=hand, movedHand=$((turning?'rear':'pov')+'Hand');
  aim=0;hand=0;
  hotspot.disabled=true;next.disabled=true;home.disabled=true;
  function done(){
    delete stage.dataset.orbit;
    select(destination);patches.pov(0);traveling=false;hotspot.disabled=false;next.disabled=false;home.disabled=false;
    if(restore)source.focus({preventScroll:true});
  }
  function animate(ms, draw){
    let start;
    function frame(now){
      start??=now;
      const t=clamp((now-start)/ms);
      draw(t);
      if(t<1)requestAnimationFrame(frame);
      else done();
    }
    requestAnimationFrame(frame);
  }
  function startMove(){
  if(!turning){
    stage.dataset.view='returning';
    const aperture=position.content;
    animate(1160,t=>{
      // Target the window wherever the user left it. Only the camera moves.
      const {sx,sy,x,y,blur}=cameraLens(aperture,t);
      camera.style.transform='translate3d('+x*100+'%,'+y*100+'%,0) scale('+sx+','+sy+')';
      lens.style.setProperty('--lens-blur',blur+'px');
    });
    return;
  }
  stage.dataset.view='turning';
  playOrbit({done,fail:()=>{
    // Reveal the whole POV as one shot if the video cannot play.
    stage.dataset.orbit='fallback';
    portal.style.display='block';portal.style.opacity='1';
    animate(880,t=>{
      const blend=ease(clamp((t-.18)/.68));
      rear.style.opacity=1-blend;
      rear.style.transform='translateX('+(-3*ease(t))+'%) scale('+(1+.22*ease(t))+')';
      const k=1+.038*(1-ease(t));
      pov.style.transform='scale('+k+')';
    });
  }});
  }
  if(movedHand.dataset.clickReady!=='true'){
    if(turning)patches[view](0);
    startMove();return;
  }
  stage.dataset.clicking='true';
  let started;
  function clickFrame(now){
    started??=now;
    const t=clamp((now-started)/CLICK_MS);
    patches[view](turning?oldPose*(1-ease(t)):oldPose,fingerPulse(t));
    if(t<1)requestAnimationFrame(clickFrame);
    else{delete stage.dataset.clicking;startMove();}
  }
  requestAnimationFrame(clickFrame);
}
hotspot.addEventListener('click',e=>{
  if(view==='pov'&&e.detail!==0&&(suppressClick||!inside(screenPoint(e),position.window)))return;
  travel(e);
});
next.addEventListener('click',travel);
home.addEventListener('click',e=>{if(view==='pov')travel(e);});
