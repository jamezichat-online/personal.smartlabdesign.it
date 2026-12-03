import {attachLights} from './stage-lights.mjs';
import {sectors,shell,stage,muted,position,eyePosition,target,label,angleFor,clamp,mix,easeTravel,color} from './map.mjs';
import {draw,loadLed} from './scene.mjs?v=stage-led-2';
import {prices,displayPrice,priceGroups} from './prices.mjs';
const $=s=>document.getElementById(s), ws=$('view'), map=$('map'), ns='http://www.w3.org/2000/svg';
const sectorSelect=$('sector'),depth=$('depth'),across=$('across');
const regions=new Map();let pin,current,saved=null,cam,job=0,people=false,drag,req=0;
function svg(parent,n,attrs={},str){const e=document.createElementNS(ns,n);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(str)e.textContent=str;parent.append(e);return e;}
const pts=p=>p.map(x=>x.join(',')).join(' ');
svg(map,'polygon',{points:pts(shell),fill:'#132038',stroke:'#65738d','stroke-width':3});
for(const p of muted)svg(map,'polygon',{points:pts(p),fill:color.off,stroke:'#101a2d','stroke-width':3});
svg(map,'polygon',{points:pts(stage),fill:'#151a2e',stroke:'#eaa892','stroke-width':3});
svg(map,'text',{x:316,y:562,fill:'#ffe0cc','text-anchor':'middle','dominant-baseline':'central','font-size':24,'font-weight':800,transform:'rotate(-90 316 562)'},'PALCO');
const topText={'text-anchor':'middle',fill:'#a9b5cd','font-family':'monospace','font-size':16,'letter-spacing':3};
svg(map,'text',{x:515,y:198,...topText},'LATO OVEST · ASSAGO');
svg(map,'text',{x:515,y:932,...topText},'LATO EST · AUTOSTRADA');
for(const s of sectors){
 const g=svg(map,'g',{class:'region '+(s.id==='P'?'floor':''),tabindex:0,role:'button','aria-label':label(s),'aria-pressed':false});
 const fare=displayPrice(s.id), sub=prices[s.id]?.videoLabel;
 svg(g,'title',{},label(s)+(fare?' · da '+fare+' nel video'+(sub?' ('+sub+')':''):' · prezzo non visibile nel video'));
 svg(g,'polygon',{points:pts(s.points),fill:color[s.tone]});
 const [x,y]=position(s,.5,.5);
 if(s.id!=='P')svg(g,'text',{x,y,'text-anchor':'middle','dominant-baseline':'central','paint-order':'stroke',stroke:color[s.tone],'stroke-width':3},s.id);
 else svg(g,'text',{x,y:y-26,'text-anchor':'middle','dominant-baseline':'central'},'PARTERRE IN PIEDI');
 regions.set(s.id,g);
 g.addEventListener('click',()=>select(s.id,.5,.5));
 g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(s.id,.5,.5);}});
 const o=new Option(label(s),s.id);sectorSelect.add(o);
}
pin=svg(map,'circle',{r:9,fill:'#fff5e0',stroke:'#10172a','stroke-width':4,'pointer-events':'none'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const redrawLights=attachLights({canvas:$('stageLights'),viewport:ws,button:$('lights'),reduced,getCamera:()=>cam});
function aim(p){const v=target.map((x,i)=>x-p[i]);return {yaw:Math.atan2(v[2],v[0]),pitch:Math.atan2(v[1],Math.hypot(v[0],v[2]))};}
function render(){if(!req)req=requestAnimationFrame(()=>{req=0;if(cam){draw(ws,cam,people);redrawLights();}});}
function travel(p){const dst=aim(p), end={...dst,p};if(job)cancelAnimationFrame(job);if(!cam||reduced.matches){cam=end;render();return;}
 const from=cam,delta=Math.atan2(Math.sin(dst.yaw-from.yaw),Math.cos(dst.yaw-from.yaw)),start=performance.now();
 function step(now){const u=clamp((now-start)/820,0,1), t=easeTravel(u);
 cam={p:from.p.map((x,i)=>mix(x,p[i],t)),yaw:from.yaw+delta*t,pitch:mix(from.pitch,dst.pitch,t)};
 draw(ws,cam,people);job=u<1?requestAnimationFrame(step):0;
 }job=requestAnimationFrame(step);}
const caption=()=>saved?('Vista A · '+(saved.id==='P'?'parterre':'settore '+saved.id)+(displayPrice(saved.id)?' · da '+displayPrice(saved.id)+' nel video':'')):'';
for(const [fare,ids] of priceGroups()){
 const dt=document.createElement('dt'),dd=document.createElement('dd');
 dt.textContent='Da '+fare;
 dd.textContent=ids.map(id=>id==='P'?'Parterre in piedi':prices[id].videoLabel??id).join(', ');
 $('faretiers').append(dt,dd);
}
function select(id,d,a){
 const s=sectors.find(x=>x.id===id);if(!s)return;current={id,d,a};sectorSelect.value=id;
 const floor=id==='P';[...depth.options].forEach((o,i)=>o.textContent=(floor?['Verso il palco','Metà parterre','Fondo parterre']:['Prime file','Metà settore','Ultime file'])[i]);depth.value=String(d);across.value=String(a);
 const [x,y]=position(s,d,a);pin.setAttribute('cx',x);pin.setAttribute('cy',y);
 for(const [k,el] of regions){el.classList.toggle('active',k===id);el.setAttribute('aria-pressed',String(k===id));}
 const fare=displayPrice(id);
 $('ticket').textContent=fare?'Da '+fare:'Non visibile';
 $('ticketsub').textContent=prices[id]?.videoLabel?'Sottosettore '+prices[id].videoLabel:fare?'Non aggiornato in tempo reale':'Nessun prezzo nella registrazione';
 $('where').textContent=label(s);$('where2').textContent=depth.selectedOptions[0].textContent+' · '+across.selectedOptions[0].textContent;
 const p=eyePosition(s,d,a), angle=angleFor(p);
 $('angle').textContent=Math.round(angle)+'°';$('vtype').textContent=(angle<20?'Frontale':angle<45?'Di tre quarti':'Laterale')+(floor?' · In piedi':' · Seduto');
 travel(p);
}
const pOf=()=>sectors.find(s=>s.id===current.id);
sectorSelect.onchange=()=>select(sectorSelect.value,.5,.5);
depth.onchange=across.onchange=()=>select(current.id,+depth.value,+across.value);
$('center').onclick=()=>travel(eyePosition(pOf(),current.d,current.a));
$('crowd').onclick=e=>{people=!people;e.currentTarget.setAttribute('aria-pressed',people);e.currentTarget.textContent=people?'Pubblico: sì':'Pubblico: no';render();};
$('save').onclick=()=>{saved={...current};$('swap').disabled=false;$('comparetext').textContent=caption();};
$('swap').onclick=()=>{if(!saved)return;const next=saved;saved={...current};select(next.id,next.d,next.a);$('comparetext').textContent=caption();};
function look(dx,dy){if(job){cancelAnimationFrame(job);job=0;}cam.yaw-=dx;cam.pitch=clamp(cam.pitch+dy,-1.12,1.12);render();}
ws.onpointerdown=e=>{drag=[e.clientX,e.clientY];ws.setPointerCapture(e.pointerId);};
ws.onpointermove=e=>{if(!drag)return;look((e.clientX-drag[0])*.004,(e.clientY-drag[1])*.004);drag=[e.clientX,e.clientY];};
ws.onlostpointercapture=ws.onpointerup=ws.onpointercancel=()=>{drag=null;};
ws.onkeydown=e=>{const step={ArrowLeft:[-.075,0],ArrowRight:[.075,0],ArrowUp:[0,.075],ArrowDown:[0,-.075]}[e.key];if(step){e.preventDefault();look(...step);}};
new ResizeObserver(()=>{const box=ws.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.75);ws.width=Math.max(2,Math.round(box.width*d));ws.height=Math.max(2,Math.round(box.height*d));render();}).observe(ws);
loadLed(render);
select('B29',.5,.5);
