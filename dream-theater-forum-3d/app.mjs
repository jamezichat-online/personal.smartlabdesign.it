import {unavailable as offAssago} from './unavailable.mjs?v=assago-ortho-1';
import {rome} from './rome.mjs?v=rome-2';
import {attachLights} from './stage-lights.mjs';
import {sectors as seatsAssago,shell as hullAssago,concourse,stage as stageAssago,position as positionAssago,eyePosition as eyeAssago,target,label,angleFor,clamp,mix,easeTravel,color as colorsAssago} from './map.mjs?v=assago-ortho-1';
import {draw,loadLed} from './scene.mjs?v=b20-3';
import {gpuScene} from './scene-gpu.mjs?v=b20-3';
import {sectorFare as fareAssago,priceBands as bandsAssago} from './prices.mjs?v=assago-ortho-1';
import {crewSound} from './b20-crew-audio.mjs?v=1';
import {installCrew} from './b20-crew.mjs?v=crew-public-2';
import {makeStage,stagePose,stageFlightPosition} from './b20-stage.mjs?v=crew-public-2';
const $=s=>document.getElementById(s), ws=$('view'), map=$('map'), ns='http://www.w3.org/2000/svg';
const params=new URLSearchParams(location.search);
const isRome=params.get('tappa')==='roma', useStage=!isRome;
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
 if(!isRome&&s.id==='B20'){
  g.classList.add('crew-sector');
  g.setAttribute('aria-description','Apri la visuale per scoprire La nostra crew.');
 }
 const [x,y]=position(s,.5,.5);
 if(s.id!=='P')svg(g,'text',{x,y,'text-anchor':'middle','dominant-baseline':'central','paint-order':'stroke',stroke:color[s.tone],'stroke-width':3},s.id);
 else svg(g,'text',{x:venue.floorLabel[0],y:venue.floorLabel[1],'text-anchor':'middle','dominant-baseline':'central'},'PARTERRE IN PIEDI');
 regions.set(s.id,g);
 g.addEventListener('click',()=>select(s.id,.5,.5));
 g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(s.id,.5,.5);}});
 const o=new Option(label(s),s.id);sectorSelect.add(o);
}
// Draw the B20 beacon above every sector so adjacent polygons cannot cover the halo.
if(!isRome){
 const crew=sectors.find(s=>s.id==='B20');
 if(crew){
  const beacon=svg(map,'g',{class:'crew-beacon','aria-hidden':'true','pointer-events':'none'});
  for(const name of ['crew-beacon-rim','crew-beacon-wave']){
   svg(beacon,'polygon',{points:pts(crew.points),class:name,'vector-effect':'non-scaling-stroke'});
  }
 }
}
pin=svg(map,'circle',{r:9,fill:'#fff5e0',stroke:'#10172a','stroke-width':4,'pointer-events':'none'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const viewSection=$('visuale');
const stageshow=useStage?makeStage(viewSection,reduced,render,()=>leaveCrew(true)):null;
const crew=!isRome?installCrew(viewSection,reduced,useStage?openCrew:null):null;
const crewMusic=useStage?crewSound():null;
let stageState=null, screenFrame=null;
function setShowAudience(on){if(people!==on)$('crowd').click();}
function setShowLights(on){if(($('lights').getAttribute('aria-pressed')==='true')!==on)$('lights').click();}
function openCrew(){
 if(stageState||current?.id!=='B20')return;
 crewMusic?.play();
 const before={...cam,p:[...cam.p]};
 stageState={before,people,lights:$('lights').getAttribute('aria-pressed')==='true'};
 const state=stageState;
 viewSection.dataset.crewScene='travel';
 setShowLights(true);
 glide(stagePose(),2850,()=>{
  if(state!==stageState)return;
  setShowAudience(true);
  viewSection.dataset.crewScene='show';
  screenFrame=stageshow.frame;
  stageshow.start();stageshow.layout(cam);
  viewSection.querySelector('.stage-back').focus({preventScroll:true});
  render();
 },t=>{if(t>.51&&stageState===state)setShowAudience(true);},stageFlightPosition);
}
function leaveCrew(returnToPlace){
 if(!stageState)return;
 crewMusic?.fade();
 const old=stageState;stageState=null;screenFrame=null;stageshow.stop();
 delete viewSection.dataset.crewScene;
 setShowAudience(old.people);setShowLights(old.lights);
 if(returnToPlace){glide(old.before,1250,()=>{$('crew-trigger')?.focus({preventScroll:true});render();});}
 else if(job){cancelAnimationFrame(job);job=0;}
 render();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stageState){e.preventDefault();leaveCrew(true);}});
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
   if(drawGPU(cam,people,venue.id,screenFrame)){
    if(gpuCanvas.hidden){gpuCanvas.hidden=false;ws.classList.add('gpu-active');}
    return;
   }
  }catch{drawGPU=null;}
 }
 if(!gpuCanvas.hidden){gpuCanvas.hidden=true;ws.classList.remove('gpu-active');}
 if(!cpuPoster){cpuPoster=true;loadLed(render);}
 draw(ws,cam,people,venue.id,screenFrame);
}
const redrawLights=attachLights({canvas:$('stageLights'),viewport:ws,button:$('lights'),reduced,getCamera:()=>cam});
function aim(p){const v=target.map((x,i)=>x-p[i]);return {yaw:Math.atan2(v[2],v[0]),pitch:Math.atan2(v[1],Math.hypot(v[0],v[2]))};}
function render(){if(!req)req=requestAnimationFrame(()=>{req=0;if(cam){paintView();redrawLights();if(screenFrame)stageshow.layout(cam);}});}
function glide(end,ms,finish,progress,path){
 if(job){cancelAnimationFrame(job);job=0;}
 if(!cam||reduced.matches){cam=end;progress?.(1);render();finish?.();return;}
 const from=cam,delta=Math.atan2(Math.sin(end.yaw-from.yaw),Math.cos(end.yaw-from.yaw)),start=performance.now();
 function step(now){
  const u=clamp((now-start)/ms,0,1),t=easeTravel(u);
  cam={p:path?path(from.p,end.p,t):from.p.map((x,i)=>mix(x,end.p[i],t)),yaw:from.yaw+delta*t,pitch:mix(from.pitch,end.pitch,t)};
  progress?.(u);paintView();redrawLights();
  job=u<1?requestAnimationFrame(step):0;
  if(!job){cam=end;finish?.();}
 }
 job=requestAnimationFrame(step);
}
function travel(p){glide({...aim(p),p},820,()=>crew?.arrived(current?.id));}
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
 const s=sectors.find(x=>x.id===id);if(!s)return;leaveCrew(false);if(id==='B20')crewMusic?.prime();crew?.selected(id,current?.id);current={id,d,a};sectorSelect.value=id;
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
$('center').onclick=()=>{if(stageState){leaveCrew(true);return;}travel(eyePosition(pOf(),current.d,current.a));};
$('crowd').onclick=e=>{people=!people;e.currentTarget.setAttribute('aria-pressed',people);e.currentTarget.textContent=people?'Pubblico: sì':'Pubblico: no';render();};
$('save').onclick=()=>{saved={...current};$('swap').disabled=false;$('comparetext').textContent=caption();};
$('swap').onclick=()=>{if(!saved)return;const next=saved;saved={...current};select(next.id,next.d,next.a);$('comparetext').textContent=caption();};
function look(dx,dy){if(stageState)return;if(job){cancelAnimationFrame(job);job=0;crew?.arrived(current?.id);}cam.yaw-=dx;cam.pitch=clamp(cam.pitch+dy,-1.12,1.12);render();}
ws.onpointerdown=e=>{drag=[e.clientX,e.clientY];ws.setPointerCapture(e.pointerId);};
ws.onpointermove=e=>{if(!drag)return;look((e.clientX-drag[0])*.004,(e.clientY-drag[1])*.004);drag=[e.clientX,e.clientY];};
ws.onlostpointercapture=ws.onpointerup=ws.onpointercancel=()=>{drag=null;};
ws.onkeydown=e=>{const step={ArrowLeft:[-.075,0],ArrowRight:[.075,0],ArrowUp:[0,.075],ArrowDown:[0,-.075]}[e.key];if(step){e.preventDefault();look(...step);}};
new ResizeObserver(()=>{const box=ws.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.75);ws.width=Math.max(2,Math.round(box.width*d));ws.height=Math.max(2,Math.round(box.height*d));render();}).observe(ws);
select(venue.initial,.5,.5);
