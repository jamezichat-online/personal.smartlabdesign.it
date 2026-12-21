import {stick,buttonEdges,directional,pressed} from './joypad-controls.mjs';
const doc=document,stage=doc.querySelector('#stage'),dialog=doc.querySelector('#modal');
const SELECTOR='button:not([disabled]),a[href],input:not([type="hidden"]):not([disabled]),select:not([disabled]),textarea:not([disabled]),[role=button]';
const dot=doc.createElement('span'),hint=doc.createElement('span'),hud=doc.createElement('div');
hud.className='joypad-hud';hud.append(dot,hint);
dot.className='joypad-cursor';hint.className='joypad-hint';
hint.textContent='Prova joypad · Connetti il controller e premi un tasto';
hint.hidden=true;hint.setAttribute('aria-live','polite');dot.setAttribute('aria-hidden','true');dot.hidden=true;
const hasPopover=typeof hud.showPopover==='function';
if(hasPopover)hud.setAttribute('popover','manual');
function pinHUD(parent){
 if(hasPopover&&hud.matches(':popover-open'))hud.hidePopover();
 if(hud.parentElement!==parent)parent.append(hud);
 if(hasPopover)hud.showPopover();
 dialog.classList.toggle('joypad-rect',!hasPopover&&parent===dialog);
}
pinHUD(doc.body);
let x=innerWidth*.5,y=innerHeight*.47,index=null,buttons=[],last=0,grab=null,hover=null,dest=null,shown=false;
let nextCamera=0,nextDpad=0,lastDpad=-1,frame=0,timer=0;
const PID=98137,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const cursor=()=>{dot.style.transform='translate3d('+Math.round(x-12)+'px,'+Math.round(y-12)+'px,0)';};
const mode=()=>doc.querySelector('#opening[data-active="true"]')?'intro':dialog.open?'dialog':'scene';
function layer(){
 if(mode()==='intro') return doc.querySelector('#opening');
 return dialog.open?dialog:doc.body;
}
function target(px=x,py=y){
 let el=doc.elementFromPoint(px,py);
 if(!el||!layer()?.contains(el))return null;
 if(el.tagName==='IFRAME'){
  const f=el,r=f.getBoundingClientRect();try{
   const fd=f.contentDocument;
   el=fd?.elementFromPoint(px-r.left,py-r.top);
   return el?{el,frame:f}:null;
  }catch{return null;}
 }
 return {el,frame:null};
}
function coords(frame,px=x,py=y){
 const r=frame?.getBoundingClientRect();
 return {x:px-(r?.left??0),y:py-(r?.top??0)};
}
function ptr(data,type,held=false){
 if(!data?.el.isConnected||data.frame&&!data.frame.isConnected)return;
 const win=data.el.ownerDocument.defaultView;if(!win?.PointerEvent)return;
 const pos=coords(data.frame);
 data.el.dispatchEvent(new win.PointerEvent(type,{bubbles:true,cancelable:true,composed:true,pointerType:'mouse',pointerId:PID,isPrimary:true,
  clientX:pos.x,clientY:pos.y,buttons:held?1:0,button:type==='pointermove'?-1:0}));
}
function move(){
 if(grab){if(Math.hypot(x-grab.x,y-grab.y)>7)grab.moved=true;ptr(grab,'pointermove',true);return;}
 const next=target();
 if(hover?.el!==next?.el){ptr(hover,'pointerleave');hover=next;}
 ptr(next,'pointermove');
}
function startGrab(){
 if(grab)return;
 const at=target();
 if(!at)return;
 const ui=at.el.closest(SELECTOR);
 grab={...at,x,y,moved:false,ui};
 dot.classList.add('grip');
 ptr(grab,'pointerdown',true);
}
function endGrab(cancel=false){
 if(!grab)return;
 const start=grab,end=target();grab=null;
 dot.classList.remove('grip');
 ptr(start,cancel?'pointercancel':'pointerup');
 if(!cancel&&!start.moved&&start.ui&&start.ui.isConnected&&end?.el.closest(SELECTOR)===start.ui){
  if(!start.ui.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,select'))start.ui.click();
  else start.ui.focus({preventScroll:true});
 }
}
function controls(){
 const base=layer();if(!base)return [];
 const items=[];
 function add(container,frame=null){
  for(const el of container.querySelectorAll(SELECTOR)){
   if(el.closest('[hidden],[aria-hidden=true]'))continue;
   const r=el.getBoundingClientRect(),f=frame?.getBoundingClientRect();
   const a=r.left+r.width*.5+(f?.left??0),b=r.top+r.height*.5+(f?.top??0);
   if(r.width<2||r.height<2||a<0||b<0||a>=innerWidth||b>=innerHeight)continue;
   const on=target(a,b);if(on?.el.closest(SELECTOR)!==el)continue;
   items.push({el,x:a,y:b});
  }
 }
 add(base);
 for(const f of base.querySelectorAll('iframe.gift-interactive-frame')){
  try{if(f.contentDocument)add(f.contentDocument,f);}catch{}
 }
 return items;
}
const directions={12:[0,-1],13:[0,1],14:[-1,0],15:[1,0]};
function selectDirection(i){
 if(grab)return;
 const c=controls(),d=directions[i];
 const next=directional(c,{x,y},...d)??(c.some(e=>Math.hypot(x-e.x,y-e.y)<3)?null:c.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]);
 if(next){x=next.x;y=next.y;cursor();move();}
 else {
  const under=target();
  const sc=under?.el.closest('.paper,.wrap');
  sc?.scrollBy?.({top:d[1]*105,left:d[0]*80,behavior:'auto'});
 }
}
function back(){
 if(grab){endGrab(true);return;}
 const f=dialog.querySelector('iframe.gift-interactive-frame');
 try{
  const tag=f?.contentDocument?.querySelector('#tag:not([hidden]) #closeTag');
  if(tag){tag.click();return;}
 }catch{}
 if(dialog.open){doc.querySelector('#close')?.click();return;}
 const skip=doc.querySelector('#opening[data-active="true"] #skip-opening');if(skip){skip.click();return;}
 doc.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
}
function camera(pad,rx,ry,dt,now){
 if(mode()!=='scene'||grab)return;
 if((rx||ry)&&now>=nextCamera){
  nextCamera=now+(1-Math.max(Math.abs(rx),Math.abs(ry)))*165+110;
  for(const key of [Math.abs(rx)>.09?(rx>0?'ArrowRight':'ArrowLeft'):'',Math.abs(ry)>.09?(ry>0?'ArrowDown':'ArrowUp'):''].filter(Boolean)){
   stage.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
  }
 }
 const zoom=(pad.buttons[6]?.value??0)-(pad.buttons[7]?.value??0);
 if(Math.abs(zoom)>.12)stage.dispatchEvent(new WheelEvent('wheel',{deltaY:zoom*dt*1050,bubbles:true,cancelable:true}));
}
function renderHint(){
 const current=mode()+(dialog.querySelector('iframe.gift-interactive-frame')?'gift':'');
 if(dest===current)return;dest=current;
 pinHUD(dialog.open?dialog:doc.body);
 hint.textContent=current==='dialoggift'?'Stick sinistro: punta · A / ✕: tieni premuto e trascina · B / ○: indietro':current==='scene'?'Stick sinistro: punta · destro: visuale · grilletti: zoom · A / ✕: interagisci':'Frecce: scegli · A / ✕: conferma · B / ○: indietro';
}
function suspend(){
 endGrab(true);ptr(hover,'pointerleave');hover=null;last=0;lastDpad=-1;
 dot.hidden=true;shown=false;index=null;dest=null;buttons=[];
}
function tick(now){
 frame=0;timer=0;
 if(doc.hidden)return;
 let pads;try{pads=Array.from(navigator.getGamepads?.()??[]);}catch{pads=[];}
 const p=pads.find(g=>g?.connected&&g.index===index)??pads.find(g=>g?.connected&&g.mapping==='standard')??pads.find(g=>g?.connected&&g.buttons.length>=16&&g.axes.length>=4);
 if(!p){
  if(index!==null){suspend();pinHUD(doc.body);hint.textContent='Joypad scollegato · Puoi continuare con il touch';}
  timer=setTimeout(()=>tick(performance.now()),200);return;
 }
 if(index!==p.index){suspend();index=p.index;buttons=Array.from(p.buttons,pressed).map(pressed=>({pressed}));}
 const dt=last?Math.min(.042,(now-last)/1000):1/60;last=now;
 const [lx,ly]=stick(p.axes[0],p.axes[1]),[rx,ry]=stick(p.axes[2],p.axes[3]);
 if(!shown){shown=true;dot.hidden=false;hint.hidden=false;cursor();}
 renderHint();
 const edges=buttonEdges(buttons,p.buttons);
 if(edges.up.includes(0))endGrab();
 if(edges.down.includes(1)||edges.down.includes(8))back();
 if(edges.down.includes(0))startGrab();
 if(lx||ly){
  const speed=clamp(Math.min(innerWidth,innerHeight)*.94,240,620);
  x=clamp(x+lx*speed*dt,1,innerWidth-2);y=clamp(y+ly*speed*dt,1,innerHeight-2);
  cursor();move();
 }
 if(!grab){
  const d=[12,13,14,15].find(i=>pressed(p.buttons[i]));
  if(d==null)lastDpad=-1;
  else if(d!==lastDpad||now>=nextDpad){selectDirection(d);nextDpad=now+(d!==lastDpad?320:130);lastDpad=d;}
 }
 camera(p,rx,ry,dt,now);
 buttons=Array.from(p.buttons,pressed).map(pressed=>({pressed}));
 frame=requestAnimationFrame(tick);
}
function wake(){clearTimeout(timer);if(!doc.hidden&&!frame)frame=requestAnimationFrame(tick);}
doc.addEventListener('visibilitychange',()=>{if(doc.hidden){clearTimeout(timer);cancelAnimationFrame(frame);frame=0;suspend();}else wake();});
addEventListener('blur',()=>{if(!doc.hasFocus())suspend();});
addEventListener('gamepadconnected',wake);
addEventListener('gamepaddisconnected',wake);
addEventListener('resize',()=>{x=clamp(x,1,innerWidth-2);y=clamp(y,1,innerHeight-2);cursor();});
doc.addEventListener('pointerdown',e=>{if(e.isTrusted&&grab)endGrab(true);},true);
if(typeof navigator.getGamepads==='function')wake();

