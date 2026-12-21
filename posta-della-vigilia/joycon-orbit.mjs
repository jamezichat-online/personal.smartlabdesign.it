import {decode, merge, saved, rightPreset} from './joycon-transfer.mjs?v=2';
let importMap=decode(location.hash), importedMessage='', fixedProfile=false;
if(importMap){
 const clean=new URL(location.href);clean.hash='';
 history.replaceState(history.state,'',clean.href);
}
import {buttonEdges,pressed,choosePad,needsCalibration,singleButtons,singleStick,cameraDelta,buttonAction,zoneState,advanceZone,zoomWheel,zoomAssign} from './joycon-controls.mjs?v=5';
const stage=document.querySelector('#stage'), modal=document.querySelector('#modal');
const hud=document.createElement('div'), dot=document.createElement('span'), hint=document.createElement('span');
hud.className='joypad-hud';dot.className='joypad-cursor';hint.className='joypad-hint';hud.append(dot,hint);
dot.hidden=true;hint.hidden=true;dot.setAttribute('aria-hidden','true');
const pop=typeof hud.showPopover==='function';
if(pop)hud.setAttribute('popover','manual');
const diagnostics=document.createElement('aside'), info=document.createElement('span'), remap=document.createElement('button');
diagnostics.className='joycon-diagnostics';info.setAttribute('role','status');
remap.type='button';remap.textContent='Scegli i tasti';remap.hidden=true;
const zoomSetup=document.createElement('button');zoomSetup.type='button';zoomSetup.textContent='Configura zoom';zoomSetup.hidden=true;
const zoomKey='vigilia-joycon-zoom-v1:', controlsKey='vigilia-joycon-tasti-v1:';
let zoomMapping=null,zoomCalibrating=false,zoomTouched=false;
diagnostics.append(info,document.createElement('br'),remap,zoomSetup);document.body.append(diagnostics,hud);
const showInfo=s=>{if(info.textContent!==s)info.textContent=s;};
const showHint=s=>{if(hint.textContent!==s)hint.textContent=s;hint.hidden=false;};
let selected=null,positioned=false, calibrating=false, mapping=null, previous=[], padIndex=null, signature=null, stickSeen=false;
let zone=zoneState(),sampleAt=0, locationHit=null, timer=0, raf=0,last=0;
let x=innerWidth*.5,y=innerHeight*.47, cursorMode='', waitNeutral=false;
const selector='button:not(:disabled),[role="button"]:not([aria-disabled="true"])';
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const intro=()=>document.querySelector('#opening[data-active="true"]');
const clickTarget=(u,v)=>{
 const hit=document.elementFromPoint(u,v);
 if(!hit)return null;
 if(hit.tagName==='IFRAME'){
  try{const r=hit.getBoundingClientRect();return hit.contentDocument?.elementFromPoint(u-r.left,v-r.top)?.closest(selector)??null;}catch{return null;}
 }
 return hit.closest(selector);
};
function pin(){
 const to=modal.open?modal:document.body;
 if(positioned&&hud.parentElement===to)return;
 if(pop&&hud.matches(':popover-open'))hud.hidePopover();
 to.append(hud);
 if(pop)hud.showPopover();else modal.classList.toggle('joypad-rect',to===modal);
 positioned=true;
}
function cursor(){
 dot.style.transform='translate3d('+Math.round(x-12)+'px,'+Math.round(y-12)+'px,0)';
 dot.classList.toggle('grip',!!clickTarget(x,y));
}
function centerOn(el){
 if(!el)return false;
 const a=el.getBoundingClientRect(),f=el.ownerDocument===document?null:el.ownerDocument.defaultView.frameElement,
 r=f?.getBoundingClientRect();
 const u=a.left+a.width*.5+(r?.left??0),v=a.top+a.height*.5+(r?.top??0);
 if(!a.width||!a.height||clickTarget(u,v)!==el)return false;
 x=u;y=v;return true;
}
function rectProbe(){
 if(document.querySelector('#canvas canvas'))return null;
 for(const id of ['read-envelope','mailbox']){
  const e=document.getElementById(id);if(!e||e.hidden)continue;
  const r=e.getBoundingClientRect(),u=r.left+r.width/2,v=r.top+r.height/2;
  if(r.width>10&&clickTarget(u,v)===e)return {key:id,x:u,y:v};
 }
 return null;
}
function probe(){
 const result={hit:null};
 stage.dispatchEvent(new CustomEvent('bottega-joy-probe',{detail:result}));
 return result.hit??rectProbe();
}
function alignMode(next,hit){
 if(next===cursorMode)return;
 cursorMode=next;
 waitNeutral=Boolean(next);
 dot.hidden=!next;
 if(!next)return;
 x=hit?.x??innerWidth*.5;y=hit?.y??innerHeight*.5;
 if(next==='modal'){
  const items=Array.from(modal.querySelectorAll(selector));
  items.sort((a,b)=>Number(a.id==='close')-Number(b.id==='close'));
  items.some(centerOn);
 }
 if(next==='intro')centerOn(intro()?.querySelector('#skip-opening'));
 cursor();
}
function confirm(){
 if(!cursorMode)return;
 const e=clickTarget(x,y);
 if(e&&e.isConnected&&(!modal.open||modal.contains(e)||e.ownerDocument!==document)){
  if(modal.open||intro()||e.closest('#stage,#boardFace'))e.click();
  return;
 }
 if(!modal.open&&!intro()&&zone.active){
  stage.dispatchEvent(new CustomEvent('bottega-joy-select',{detail:{x,y}}));
 }
}
function back(now){
 if(modal.open){document.querySelector('#close')?.click();return;}
 if(intro()){intro().querySelector('#skip-opening')?.click();return;}
 zone=advanceZone(zone,locationHit?.key??null,now,true);
 alignMode('',null);
}
function suspend(){
 dot.hidden=true;hint.hidden=true;alignMode('',null);padIndex=null;previous=[];last=0;
 zone=zoneState();locationHit=null;sampleAt=0;
}
function poll(now){
 raf=0;timer=0;if(document.hidden)return;
 let pads;try{pads=Array.from(navigator.getGamepads?.()??[]);}catch{pads=[];}
 const p=choosePad(pads,padIndex);
 if(!p){
  if(padIndex!==null)suspend();
  remap.hidden=true;zoomSetup.hidden=true;
  showInfo('Joy-Con non ancora visibile al gioco. Apri qui in Safari e premi un tasto fisico.');
  timer=setTimeout(()=>poll(performance.now()),200);return;
 }
 if(padIndex!==p.index){previous=Array.from(p.buttons,pressed).map(pressed=>({pressed}));padIndex=p.index;}
 const shape=[p.axes.length,p.buttons.length,p.mapping].join(':'), device=p.id+':'+shape, sig=p.index+':'+device;
 if(sig!==signature){
  signature=sig;calibrating=false;stickSeen=false;zoomCalibrating=false;zoomTouched=false;
  let c=null,z=null;
  try{c=saved(localStorage,controlsKey,p.id,shape,'confirm','back',p.buttons.length);
      z=saved(localStorage,zoomKey,p.id,shape,'out','in',p.buttons.length);}catch{}
  const preset=rightPreset(p);
  const final=preset??merge(importMap,c??(needsCalibration(p)?null:{confirm:0,back:1}),z,p.buttons.length);
  fixedProfile=Boolean(preset);
  mapping=final.controls;zoomMapping=final.zoom;
  if(preset){importedMessage='Joy-Con destro · comandi preimpostati';importMap=null;}
  if(importMap){
   if(final.imported){
    try{
     if(mapping)localStorage.setItem(controlsKey+device,JSON.stringify(mapping));
     else if(final.conflict)localStorage.removeItem(controlsKey+device);
     if(zoomMapping)localStorage.setItem(zoomKey+device,JSON.stringify(zoomMapping));
     else if(final.conflict)localStorage.removeItem(zoomKey+device);
    }catch{}
    importedMessage=mapping&&zoomMapping?'Comandi e zoom salvati.':zoomMapping?'Zoom salvato. Conferma e Indietro non erano disponibili.':'Tasti di azione salvati.';
   }else importedMessage='I tasti salvati non corrispondono al Joy-Con rilevato.';
   importMap=null;
  }
 }
 const dt=last?Math.min(.042,(now-last)/1000):1/60;last=now;
 const edges=buttonEdges(previous,p.buttons),stick=singleStick(p.axes,p.buttons);
 previous=Array.from(p.buttons,pressed).map(pressed=>({pressed}));
 if(stick[0]||stick[1])stickSeen=true;
 remap.hidden=fixedProfile||calibrating||zoomCalibrating;
 zoomSetup.hidden=fixedProfile||calibrating||zoomCalibrating;
 pin();
 if(calibrating){
  mapping=singleButtons(p,edges.down.filter(i=>(i<12||i>15)&&i!==zoomMapping?.out&&i!==zoomMapping?.in),mapping);
  calibrating=mapping?.back==null;
  if(!calibrating)try{localStorage.setItem(controlsKey+device,JSON.stringify(mapping));}catch{}
  showInfo(calibrating?(mapping?'Premi un altro tasto per Indietro.':'Premi il tasto che vuoi usare per confermare.'):'Tasti configurati.');
  raf=requestAnimationFrame(poll);return;
 }
 if(zoomCalibrating){
  zoomMapping=zoomAssign(p.buttons,edges.down,mapping,zoomMapping);
  zoomCalibrating=zoomMapping?.in==null;
  if(!zoomCalibrating)try{localStorage.setItem(zoomKey+device,JSON.stringify(zoomMapping));}catch{}
  showInfo(zoomCalibrating?(zoomMapping?'Premi il tasto per avvicinare.':'Premi il tasto per allontanare.'):'Zoom configurato.');
  raf=requestAnimationFrame(poll);return;
 }
 showInfo(importedMessage||(stickSeen?'Joy-Con · levetta attiva'+(zoomTouched?' · zoom attivo':''):'Joy-Con rilevato · muovi la levetta'));
 const opening=intro(),isModal=modal.open;
 if(!opening&&!isModal&&now>=sampleAt&&(!zone.active||!cursorMode)){
  locationHit=probe();sampleAt=now+120;
  zone=advanceZone(zone,locationHit?.key??null,now);
 }
 const next=opening?'intro':isModal?'modal':zone.active?'zone':'';
 alignMode(next,next==='zone'?locationHit:null);
 const act=buttonAction(edges.down,mapping);
 if(act==='back'){back(now);}
 else if(act==='confirm'){confirm();}
 if(!modal.open&&!intro()&&!act){
  const dy=zoomWheel(p.buttons,dt,mapping,zoomMapping);
  if(dy){
   zoomTouched=true;
   stage.dispatchEvent(new WheelEvent('wheel',{deltaY:dy,bubbles:true,cancelable:true}));
  }
 }
 if(!cursorMode&&!modal.open&&!intro()&&act!=='back'){
  const d=cameraDelta(p,dt,true);
  if(d)stage.dispatchEvent(new CustomEvent('bottega-joy-orbit',{detail:d}));
 }else if(!waitNeutral&&(stick[0]||stick[1])){
  const speed=clamp(Math.min(innerWidth,innerHeight)*.94,240,620);
  x=clamp(x+stick[0]*speed*dt,1,innerWidth-2);y=clamp(y+stick[1]*speed*dt,1,innerHeight-2);cursor();
 }else if(!stick[0]&&!stick[1])waitNeutral=false;
 showHint(cursorMode?'Cursore · Levetta: scegli · Conferma: premi · Indietro: visuale':'Visuale · Grilletti: zoom · Inquadra la cassetta o il pannello');
 raf=requestAnimationFrame(poll);
}
function wake(){clearTimeout(timer);if(!document.hidden&&!raf)raf=requestAnimationFrame(poll);}
addEventListener('gamepadconnected',wake);
addEventListener('gamepaddisconnected',wake);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);cancelAnimationFrame(raf);raf=0;suspend();}else wake();});
remap.onclick=()=>{importedMessage='';mapping=null;calibrating=true;alignMode('',null);};
zoomSetup.onclick=()=>{importedMessage='';zoomMapping=null;zoomCalibrating=true;alignMode('',null);};
if(typeof navigator.getGamepads==='function')wake();
else showInfo('Il controller non è disponibile in questa vista. Apri il link direttamente in Safari.');
