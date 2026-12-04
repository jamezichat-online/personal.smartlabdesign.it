import {unavailable as offAssago} from './unavailable.mjs?v=assago-ortho-1';
import {rome} from './rome.mjs?v=rome-2';
import {attachLights} from './stage-lights.mjs';
import {sectors as seatsAssago,shell as hullAssago,concourse,stage as stageAssago,position as positionAssago,eyePosition as eyeAssago,target,label,angleFor,clamp,mix,easeTravel,color as colorsAssago} from './map.mjs?v=assago-ortho-1';
import {draw,loadLed} from './scene.mjs?v=gpu-1';
import {gpuScene} from './scene-gpu.mjs?v=gpu-1';
import {sectorFare as fareAssago,priceBands as bandsAssago} from './prices.mjs?v=assago-ortho-1';
const $=s=>document.getElementById(s), ws=$('view'), map=$('map'), ns='http://www.w3.org/2000/svg';
const isRome=new URLSearchParams(location.search).get('tappa')==='roma';
const venue=isRome?rome:{id:'assago',name:'Unipol Forum',city:'Assago',date:'13.11.2027',initial:'B29',
 viewBox:'0 173 1050 776',sectors:seatsAssago,hull:hullAssago,stage:stageAssago,unavailable:offAssago,
 position:positionAssago,eyePosition:eyeAssago,palette:colorsAssago,sectorFare:fareAssago,priceBands:bandsAssago,
 stageLabel:[316,562],floorLabel:[538,536]};
const {sectors,unavailable,hull,stage,position,eyePosition,palette:color,sectorFare,priceBands}=venue;
$('eventdate').textContent=venue.city.toUpperCase()+' · '+venue.date+' · ORE 20:00';
$('venuename').textContent=venue.name.toUpperCase();
$(isRome?'nav-roma':'nav-assago').setAttribute('aria-current','page');
document.title='Dream Theater · '+venue.city+' · Vista dal posto';
map.setAttribute('viewBox',venue.viewBox);
const sectorSelect=$('sector'),depth=$('depth'),across=$('across');
const regions=new Map();let pin,current,saved=null,cam,job=0,people=false,drag,req=0;
function svg(parent,n,attrs={},str){const e=document.createElementNS(ns,n);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(str)e.textContent=str;parent.append(e);return e;}
const pts=p=>p.map(x=>x.join(',')).join(' ');
svg(map,'polygon',{points:pts(hull),fill:'#132038',stroke:'#65738d','stroke-width':3});
if(!isRome)svg(map,'polygon',{points:pts(concourse),fill:'none',stroke:'#394866','stroke-width':1.6});
const defs=svg(map,'defs');
const seatPattern=svg(defs,'pattern',{id:'idleSeats',width:5,height:5,patternUnits:'userSpaceOnUse'});
svg(seatPattern,'rect',{width:5,height:5,fill:color.off});
svg(seatPattern,'rect',{x:1,y:1,width:2,height:2,rx:.5,fill:'#677692',opacity:.67});
for(const {id,points,secondary} of unavailable){
 const title='Settore '+id+(secondary?', porzione non selezionabile':' non selezionabile');
 const g=svg(map,'g',{class:'closed-sector',role:'img','aria-label':title});
 svg(g,'title',{},title);
 svg(g,'polygon',{points:pts(points),fill:'url(#idleSeats)',stroke:'#0b1425','stroke-width':3});
 if(secondary)continue;
 const centroid=i=>points.reduce((sum,p)=>sum+p[i],0)/points.length;
 const dx=Math.max(...points.map(p=>p[0]))-Math.min(...points.map(p=>p[0]));
 svg(g,'text',{x:centroid(0),y:centroid(1),'text-anchor':'middle','dominant-baseline':'central','font-size':dx<25?11:13},id);
}
svg(map,'polygon',{points:pts(stage),fill:'#151a2e',stroke:'#eaa892','stroke-width':3});
const [stageX,stageY]=venue.stageLabel;
svg(map,'text',{x:stageX,y:stageY,fill:'#ffe0cc','text-anchor':'middle','dominant-baseline':'central','font-size':isRome?32:24,'font-weight':800,...(isRome?{}:{transform:'rotate(-90 316 562)'})},'PALCO');
const topText={'text-anchor':'middle',fill:'#a9b5cd','font-family':'monospace','font-size':16,'letter-spacing':3};
if(!isRome){
 svg(map,'text',{x:515,y:198,...topText},'LATO OVEST · ASSAGO');
 svg(map,'text',{x:515,y:932,...topText},'LATO EST · AUTOSTRADA');
 svg(map,'text',{...topText,x:12,y:561,transform:'rotate(-90 12 561)','font-size':14},'LATO SUD · GENOVA');
 svg(map,'text',{...topText,x:1024,y:561,transform:'rotate(90 1024 561)','font-size':14},'LATO NORD · MILANO');
}
for(const s of sectors){
 const g=svg(map,'g',{class:'region '+(s.id==='P'?'floor':''),tabindex:0,role:'button','aria-label':label(s),'aria-pressed':false});
 const fare=sectorFare(s);
 svg(g,'title',{},label(s)+(fare?' · da '+fare:' · prezzo non disponibile'));
 svg(g,'polygon',{points:pts(s.points),fill:color[s.tone]});
 const [x,y]=position(s,.5,.5);
 if(s.id!=='P')svg(g,'text',{x,y,'text-anchor':'middle','dominant-baseline':'central','paint-order':'stroke',stroke:color[s.tone],'stroke-width':3},s.id);
 else svg(g,'text',{x:venue.floorLabel[0],y:venue.floorLabel[1],'text-anchor':'middle','dominant-baseline':'central'},'PARTERRE IN PIEDI');
 regions.set(s.id,g);
 g.addEventListener('click',()=>select(s.id,.5,.5));
 g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(s.id,.5,.5);}});
 const o=new Option(label(s),s.id);sectorSelect.add(o);
}
pin=svg(map,'circle',{r:9,fill:'#fff5e0',stroke:'#10172a','stroke-width':4,'pointer-events':'none'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let drawGPU,gpuAttempted=false,cpuPoster=false;
const gpuCanvas=document.createElement('canvas');
gpuCanvas.className='gpu-view';gpuCanvas.setAttribute('aria-hidden','true');
gpuCanvas.hidden=true;ws.before(gpuCanvas);
gpuCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();drawGPU=null;render();});
function paintView(){
 if(!gpuAttempted){
  gpuAttempted=true;
  try{drawGPU=gpuScene(gpuCanvas,render);}catch{drawGPU=null;}
 }
 if(drawGPU){
  if(gpuCanvas.width!==ws.width)gpuCanvas.width=ws.width;
  if(gpuCanvas.height!==ws.height)gpuCanvas.height=ws.height;
  try{
   if(drawGPU(cam,people,venue.id)){
    if(gpuCanvas.hidden){gpuCanvas.hidden=false;ws.classList.add('gpu-active');}
    return;
   }
  }catch{drawGPU=null;}
 }
 if(!gpuCanvas.hidden){gpuCanvas.hidden=true;ws.classList.remove('gpu-active');}
 if(!cpuPoster){cpuPoster=true;loadLed(render);}
 draw(ws,cam,people,venue.id);
}
const redrawLights=attachLights({canvas:$('stageLights'),viewport:ws,button:$('lights'),reduced,getCamera:()=>cam});
function aim(p){const v=target.map((x,i)=>x-p[i]);return {yaw:Math.atan2(v[2],v[0]),pitch:Math.atan2(v[1],Math.hypot(v[0],v[2]))};}
function render(){if(!req)req=requestAnimationFrame(()=>{req=0;if(cam){paintView();redrawLights();}});}
function travel(p){const dst=aim(p), end={...dst,p};if(job)cancelAnimationFrame(job);if(!cam||reduced.matches){cam=end;render();return;}
 const from=cam,delta=Math.atan2(Math.sin(dst.yaw-from.yaw),Math.cos(dst.yaw-from.yaw)),start=performance.now();
 function step(now){const u=clamp((now-start)/820,0,1), t=easeTravel(u);
 cam={p:from.p.map((x,i)=>mix(x,p[i],t)),yaw:from.yaw+delta*t,pitch:mix(from.pitch,dst.pitch,t)};
 paintView();redrawLights();job=u<1?requestAnimationFrame(step):0;
 }job=requestAnimationFrame(step);}
const caption=()=>{
 if(!saved)return '';
 const s=sectors.find(x=>x.id===saved.id),fare=sectorFare(s);
 return 'Vista A · '+label(s)+(fare?' · da '+fare:'');
};
function swatch(tone){
 const i=document.createElement('i');i.style.backgroundColor=color[tone];i.setAttribute('aria-hidden','true');return i;
}
for(const {tone,name,fare,sectors:list} of priceBands()){
 const item=document.createElement('li'),dt=document.createElement('dt'),dd=document.createElement('dd');
 item.style.color=color[tone];item.append(swatch(tone),'Da '+fare);item.setAttribute('aria-label',name+': da '+fare);
 $('fareLegend').append(item);
 dt.style.color=color[tone];dt.append(swatch(tone),name+' · Da '+fare);
 dd.textContent=list.map(s=>s.id==='P'?label(s):s.id).join(', ');
 $('faretiers').append(dt,dd);
}
const neutral=document.createElement('li');neutral.append(swatch('off'),'Settori non selezionabili');$('fareLegend').append(neutral);
function select(id,d,a){
 const s=sectors.find(x=>x.id===id);if(!s)return;current={id,d,a};sectorSelect.value=id;
 const floor=id==='P';[...depth.options].forEach((o,i)=>o.textContent=(floor?['Verso il palco','Metà parterre','Fondo parterre']:['Prime file','Metà settore','Ultime file'])[i]);depth.value=String(d);across.value=String(a);
 const [x,y]=position(s,d,a);pin.setAttribute('cx',x);pin.setAttribute('cy',y);
 for(const [k,el] of regions){el.classList.toggle('active',k===id);el.setAttribute('aria-pressed',String(k===id));}
 const fare=sectorFare(s);
 $('ticket').textContent=fare??'Non disponibile';
 $('positionCard').style.setProperty('--seat-tone',color[s.tone]??color.off);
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
select(venue.initial,.5,.5);
