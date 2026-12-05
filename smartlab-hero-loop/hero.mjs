import {OPENING_RATIO, SCREEN, clamp, ease, safariGeometry, cameraLens} from './geometry.mjs';
import {desktopDrag,moveWindow,screenSpace,windowPosition} from './desktop.mjs';
import {addOrbit} from './orbit.mjs?v=snap-4';
import {TOUCH_SLOP,touchStart,touchStep,touchActivates,safariTap,pointerOffset} from './touch.mjs?v=touch-double-tap-12';
import {CLICK_MS,fingerPulse} from './finger.mjs';
import {makeFinder,covers} from './finder.mjs?v=desk-6';
import {wheelScrub,wheelPixels} from './scrub.mjs?v=snap-4';
import {makeHandMotion} from './hand-motion.mjs?v=finger-click-10';
const $=id=>document.getElementById(id);
const stage=$('stage'), camera=$('camera'), rear=$('rear'), pov=$('pov'), portal=$('portal'), screen=$('screen'), rearImage=$('rearImage'), povImage=$('povImage');
const hotspot=$('hotspot'), wheelSwitch=$('wheel'), home=$('home'), scene=$('scene'), guide=$('guide'), portalImage=$('portalImage');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), touch=matchMedia('(pointer: coarse)');
const geometry=safariGeometry(OPENING_RATIO), insert=geometry.content;
portal.style.setProperty('--portal-scale',insert.w);
const safari=$('safari');
const menuApp=stage.querySelector('#screen .mac-menu b');
const finder=makeFinder($('finder'),{desk:stage,screen:$('screen'),onToggle(onDesk){
  menuApp.textContent=onDesk?'Finder':'Safari';
  if(onDesk)setCursor(null);
}});
const deskFolders=[...stage.querySelectorAll('.desk-nav button')];
let position=windowPosition(0,0), press=null, touchTrack=null, suppressClick=false, mounted=false;
let pendingSafariTap=null;
const pointer=document.createElement('div');
pointer.className='screen-pointer';pointer.hidden=true;
// Trace the control pointer: short rounded nose, inward notch, no stem.
pointer.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M2.55 2.45C3.05 1.94 4.12 2.12 5.2 2.43L17.45 6.73C18.97 7.3 19.2 8.44 17.63 9.02L12.59 10.96Q11.41 11.4 10.93 12.63L8.96 17.56C8.42 18.9 6.99 18.85 6.48 17.46L2.19 4.46Q1.71 3.13 2.55 2.45Z"/></svg>';
function guardFolders(){
  const live=safari.getBoundingClientRect();
  for(const b of deskFolders)b.style.visibility=covers(live,b.getBoundingClientRect())?'hidden':'';
}
function place(next){
  position=next;
  rect(safari,screenSpace(position.window));
  rect(portal,screenSpace(position.content));
  guardFolders();
}
function deselectSafari(){
  pendingSafariTap=null;
  delete stage.dataset.safariSelected;
}
function resetPointer(){
  deselectSafari();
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
  finder.shut();
  view=which;
  stage.dataset.view=which;
  const first=which==='rear';
  resetPointer();
  scene.textContent=first?'Vista dallo studio':'Vista in prima persona';
  guide.textContent=touch.matches
    ? (first?'Scorri il dito sulla hero per muovere il braccio. Tocca il monitor per cambiare vista.':'Scorri il dito per muovere il puntatore. Tocca Safari per selezionarlo, poi trascinalo. Tocca due volte la finestra per tornare alla hero.')
    : (first?'Muovi il cursore in orizzontale, poi clicca sul monitor.':'Trascina Safari sul desktop, oppure clicca sulla finestra per tornare all’inizio.');
  hotspot.setAttribute('aria-label',first?'Passa alla visuale in prima persona':'Entra nello schermo e torna alla vista iniziale');
  if(mounted)place(windowPosition(0,0));
  else rect(portal,insert);
  portal.style.display=first?'none':'block';
  portal.style.opacity='1';
  for(const k of ['left','top','right','bottom','width','height','--k'])camera.style.removeProperty(k);
  rear.style.opacity='';rear.style.transform='';pov.style.transform='';
  guardFolders();
}
select('rear');hotspot.disabled=true;wheelSwitch.disabled=true;home.disabled=true;
const playOrbit=addOrbit({stage,video:$('orbitVideo'),screen,safari:$('safari'),portal,copy:$('heroCopy'),geometry});
// The tracked orbit keeps its own pristine clones. In the live POV all
// desktop contents sit inside the monitor's overflow mask.
screen.append(safari,portal,pointer);
mounted=true;
place(position);

const patches={rear:()=>{},pov:()=>{}};
Promise.all([rearImage.decode(),povImage.decode(),portalImage.decode()]).then(()=>{
  ready=true;hotspot.disabled=false;wheelSwitch.disabled=false;home.disabled=false;stage.dataset.ready='true';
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
function screenPoint(e){
  const r=stage.getBoundingClientRect();
  return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,width:r.width,height:r.height};
}
function inside(p,r){
  return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
}
function setCursor(p){
  const visible=!!p&&view==='pov'&&!traveling&&!finder.isOpen&&inside(p,SCREEN);
  if(pointer.hidden===visible){
    pointer.hidden=!visible;
    if(visible)stage.dataset.virtualCursor='true';
    else delete stage.dataset.virtualCursor;
  }
  if(!visible)return;
  const {x,y}=pointerOffset(p,SCREEN);
  // Only the compositor transform changes on pointermove.
  pointer.style.transform='translate3d('+x+'px,'+y+'px,0)';
}
const point=e=>({x:e.clientX,y:e.clientY});
const overPanel=e=>document.elementFromPoint(e.clientX,e.clientY)===hotspot;
const canTap=(p,over)=>over&&(view==='rear'||inside(p,position.window));
function touchHover(p,over){
  stage.toggleAttribute('data-touch-over',over);
  setCursor(over?p:null);
}
function advanceWindow(state,e,p,threshold){
  const moved=moveWindow(state,point(e),p.width,p.height,threshold);
  if(moved.dragged&&moved!==state){
    stage.dataset.dragging='true';
    place(moved.position);
  }
  return moved;
}
hotspot.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||traveling||view!=='pov'||e.button!==0||press)return;
  suppressClick=false;
  if(!inside(screenPoint(e),position.window))return;
  press={id:e.pointerId,state:desktopDrag(point(e),position)};
  hotspot.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary||touchTrack||traveling||!ready||e.target.closest('.frame-nav button, .desk-nav button, .finder'))return;
  if(e.cancelable)e.preventDefault();
  stage.dataset.input='touch';
  const p=screenPoint(e),over=overPanel(e);
  const tap=canTap(p,over);
  if(view==='pov'&&!tap)deselectSafari();
  touchTrack={id:e.pointerId,gesture:touchStart(point(e),tap),
    windowDrag:view==='pov'&&tap&&stage.dataset.safariSelected?desktopDrag(point(e),position):null};
  // Keep the gesture when the finger crosses the hotspot or leaves the hero.
  try{stage.setPointerCapture(e.pointerId);}catch(err){if(err.name!=='NotFoundError')throw err;}
  target(clamp(2*p.x-1,-1,1));
  touchHover(p,over);
});
stage.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'){
    if(touchTrack?.id!==e.pointerId||traveling)return;
    const p=screenPoint(e);
    touchTrack.gesture=touchStep(touchTrack.gesture,point(e));
    if(touchTrack.windowDrag)touchTrack.windowDrag=advanceWindow(touchTrack.windowDrag,e,p,TOUCH_SLOP);
    target(clamp(2*p.x-1,-1,1));
    touchHover(p,overPanel(e));
    return;
  }
  if(touchTrack)return;
  if(stage.dataset.input==='touch'){
    delete stage.dataset.input;
    deselectSafari();
  }
  const p=screenPoint(e);
  if(press?.id===e.pointerId)press.state=advanceWindow(press.state,e,p,5);
  target(clamp(2*p.x-1,-1,1));
  setCursor(p);
});
stage.addEventListener('pointerleave',e=>{
  if(e.pointerType==='touch'||touchTrack)return;
  target(0);setCursor(null);
});
function endTouch(e,cancel=false){
  if(touchTrack?.id!==e.pointerId)return;
  const track=touchTrack;touchTrack=null;
  const p=screenPoint(e),gesture=touchStep(track.gesture,point(e));
  touchHover(p,false);
  delete stage.dataset.dragging;
  if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
  if(touchActivates(gesture,canTap(p,overPanel(e)),cancel)){
    if(view==='rear'){travel({currentTarget:hotspot});return;}
    const {activate,pending}=safariTap(pendingSafariTap,point(e),e.timeStamp);
    if(activate){travel({currentTarget:hotspot});return;}
    pendingSafariTap=pending;
    stage.dataset.safariSelected='true';
  }else{
    pendingSafariTap=null;
  }
  target(0);
}
stage.addEventListener('pointerup',e=>endTouch(e));
stage.addEventListener('pointercancel',e=>endTouch(e,true));
stage.addEventListener('lostpointercapture',e=>endTouch(e,true));
function endPress(e,cancel=false){
  if(!press||press.id!==e.pointerId)return;
  suppressClick=cancel||press.state.dragged;
  // Do not suppress a later keyboard click; the next pointerdown resets this latch.
  const id=press.id;press=null;
  delete stage.dataset.dragging;
  if(hotspot.hasPointerCapture(id))hotspot.releasePointerCapture(id);
  setCursor(screenPoint(e));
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
  hotspot.disabled=true;home.disabled=true;
  function done(){
    delete stage.dataset.orbit;
    select(destination);patches.pov(0);traveling=false;hotspot.disabled=false;home.disabled=false;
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
      const {sx,sy,x,y}=cameraLens(aperture,t);
      // Zoom by layout, not by transform: Safari rasterises a scaled layer once,
      // small, and only repaints it sharp when the motion ends. Resizing the
      // camera box repaints the desktop at its real size on every frame.
      Object.assign(camera.style,{left:x*100+'%',top:y*100+'%',right:'auto',bottom:'auto',width:sx*100+'%',height:sy*100+'%'});
      camera.style.setProperty('--k',sx);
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
  if(e.pointerType==='touch'||(e.detail!==0&&stage.dataset.input==='touch'))return;
  if(view==='pov'&&e.detail!==0&&(suppressClick||!inside(screenPoint(e),position.window)))return;
  travel(e);
});
home.addEventListener('click',e=>{if(scrub.active)scrub.go(0);else if(view==='pov')travel(e);});

// Wheel orbit: opt-in from the switch, so the wheel is never hijacked by default.
let wheelOn=false, resume=null;
const scrub=wheelScrub({
  video:playOrbit.scrub,
  begin(){
    if(traveling||!ready||press||touchTrack)return false;
    resume=view==='pov'?position:null;
    patches[view](0);aim=0;hand=0;resetPointer();
    traveling=true;hotspot.disabled=true;
    stage.dataset.view='turning';
    return true;
  },
  finish(destination){
    select(destination);patches[destination](0);
    if(destination==='pov'&&resume)place(resume);
    traveling=false;hotspot.disabled=false;
  }
});
function setWheel(on){
  wheelOn=on;
  wheelSwitch.setAttribute('aria-checked',String(on));
  stage.toggleAttribute('data-wheel',on);
  if(!on){scrub.release();return}
  wheelSwitch.setAttribute('aria-busy','true');
  playOrbit.scrub.load('./orbita-scrub.mp4?v=sharp-1')
    .then(()=>wheelSwitch.removeAttribute('aria-busy'))
    .catch(()=>{wheelSwitch.removeAttribute('aria-busy');setWheel(false);scene.textContent='Rotazione con la rotella non disponibile'});
}
wheelSwitch.addEventListener('click',()=>setWheel(!wheelOn));
// Scrubbing is motion on demand: not offered when reduced motion is requested.
const offerWheel=()=>{wheelSwitch.hidden=reduced.matches;if(reduced.matches&&wheelOn)setWheel(false)};
reduced.addEventListener('change',offerWheel);offerWheel();
addEventListener('wheel',e=>{
  if(!wheelOn||e.ctrlKey||finder.isOpen)return;
  e.preventDefault();
  if(wheelSwitch.hasAttribute('aria-busy'))return;
  scrub.wheel(wheelPixels(e,innerHeight),view);
},{passive:false});
// Touch has no wheel: with the switch on, a vertical swipe drives the same scrub
// (swipe up = forward, like scrolling down). Taps and sideways drags stay as they were.
const SWIPE_GAIN=2.2;
let swipe=null, swipeStart=null;
stage.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary)return;
  swipe=null;
  swipeStart=wheelOn&&!finder.isOpen&&!e.target.closest('.frame-nav button, .desk-nav button, .finder')?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
},true);
stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='touch')return;
  if(!swipe){
    if(!swipeStart||swipeStart.id!==e.pointerId||!wheelOn||wheelSwitch.hasAttribute('aria-busy'))return;
    const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;
    if(Math.abs(dy)<TOUCH_SLOP*1.5||Math.abs(dy)<Math.abs(dx)*1.2)return;
    // Claim the gesture: drop the tap/drag tracking so the orbit may begin.
    swipe={id:e.pointerId,y:swipeStart.y};swipeStart=null;
    if(touchTrack){touchTrack=null;delete stage.dataset.dragging;target(0)}
  }
  if(swipe.id!==e.pointerId)return;
  const dy=e.clientY-swipe.y;swipe.y=e.clientY;
  scrub.wheel(clamp(-dy*SWIPE_GAIN,-240,240),view);
},true);
const endSwipe=e=>{if(swipe?.id===e.pointerId)swipe=null;if(swipeStart?.id===e.pointerId)swipeStart=null};
stage.addEventListener('pointerup',endSwipe,true);
stage.addEventListener('pointercancel',endSwipe,true);
addEventListener('resize',()=>{finder.refit();guardFolders();scrub.redraw()});
for(const b of deskFolders)b.addEventListener('click',()=>finder.open(b.dataset.folder,b));
