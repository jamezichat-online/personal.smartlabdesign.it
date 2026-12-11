import {ASSIGNMENTS,seatLabel} from './b20-crew-assignments.mjs?v=2';
import {projector} from './stage-lights.mjs';
import {LED,ledTiles} from './stage-rome.mjs';

const N=ASSIGNMENTS.length, wrap=n=>((n%N)+N)%N;
export const stagePose=()=>({p:[LED.x+17.6,6.45,0],yaw:Math.PI,pitch:Math.atan2(4.68-6.45,17.6)});
export function stageFlightPosition(from,to,t){
 const arc=Math.sin(Math.PI*t)**2;
 return from.map((x,i)=>x+(to[i]-x)*t+(i===1?.92:i===2?Math.sign(from[2])*.72:0)*arc);
}
export function stageBox(cam,w,h){
 const project=projector(cam,w,h), pts=ledTiles(1)[0].p.map(project);
 if(pts.some(v=>!v))return null;
 const x=Math.max(0,Math.min(...pts.map(v=>v[0]))),y=Math.max(0,Math.min(...pts.map(v=>v[1])));
 const right=Math.min(w,Math.max(...pts.map(v=>v[0]))),bottom=Math.min(h,Math.max(...pts.map(v=>v[1])));
 return right>x&&bottom>y?{x,y,width:right-x,height:bottom-y}:null;
}
export function attachWheel(el,step){
 let last=0, sum=0, locked=0;
 el.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  const raw=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!raw)return;
  e.preventDefault();
  const t=performance.now(), nowBurst=t-last>145;
  if(nowBurst)sum=0;last=t;
  if(e.deltaMode){if(t>=locked){step(Math.sign(raw));locked=t+190;}return;}
  if(t<locked||(!nowBurst&&sum===Infinity))return;
  sum+=raw;
  if(Math.abs(sum)>=32){step(Math.sign(sum));sum=Infinity;locked=t+270;}
 },{passive:false});
}
export function makeStage(section,reduced,repaint,leave){
 const scene=section.querySelector('.canvasarea');
 const hot=document.createElement('button');hot.type='button';hot.className='crew-stage-surface';
 hot.setAttribute('aria-label','Maxischermo: sfoglia i biglietti con rotella, trascinamento o frecce');hot.hidden=true;scene.append(hot);
 const nav=document.createElement('div');nav.className='crew-stage-nav';nav.hidden=true;
 nav.innerHTML='<button type="button" class="stage-back">Torna al posto</button><div class="stage-identity" aria-live="polite" aria-atomic="true"><strong></strong><small></small></div><div class="stage-arrows"><button type="button" aria-label="Biglietto precedente">‹</button><button type="button" aria-label="Biglietto successivo">›</button></div>';
 scene.after(nav);
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=400;
 const ctx=canvas.getContext('2d',{alpha:false}),art=new Image();art.src=new URL('./b20-tour-art.webp',import.meta.url).href;
 const frame={canvas,revision:0};let active=0,visible=false,raf=0,start=null;
 function card(i,x,y){
  const [serial,name,row,seat]=ASSIGNMENTS[i];
  ctx.save();ctx.translate(x,y);
  const grad=ctx.createLinearGradient(0,0,840,252);grad.addColorStop(0,'#101d45');grad.addColorStop(.58,'#12356b');grad.addColorStop(1,'#91513b');
  ctx.fillStyle=grad;ctx.fillRect(0,0,840,252);
  if(art.complete&&art.naturalWidth){
   ctx.save();ctx.beginPath();ctx.rect(460,0,380,252);ctx.clip();ctx.drawImage(art,460,-12,380,276);ctx.restore();
   const blend=ctx.createLinearGradient(455,0,535,0);blend.addColorStop(0,'#153267');blend.addColorStop(1,'#15326700');ctx.fillStyle=blend;ctx.fillRect(455,0,80,252);
  }
  ctx.fillStyle='#efe2ca';ctx.fillRect(0,0,88,252);
  ctx.strokeStyle='#59607a';ctx.setLineDash([6,7]);ctx.beginPath();ctx.moveTo(88,0);ctx.lineTo(88,252);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#14223e';ctx.font='800 24px system-ui';ctx.textAlign='center';ctx.fillText(serial,44,225);ctx.translate(43,114);ctx.rotate(-Math.PI/2);ctx.fillText('SOUVENIR',0,8);ctx.rotate(Math.PI/2);ctx.translate(-43,-114);
  ctx.textAlign='left';ctx.fillStyle='#e6b781';ctx.font='750 16px system-ui';ctx.fillText('COLLECTOR’S EDITION',110,31);
  ctx.fillStyle='#fff3db';ctx.font='700 44px Georgia';ctx.fillText('Dream Theater',109,80);
  ctx.font='600 18px system-ui';ctx.fillText('Unipol Forum · 13 novembre 2027',110,110);
  ctx.font='750 23px system-ui';ctx.fillText(name.toUpperCase(),110,158,393);
  ctx.fillStyle='#ffd38d';ctx.font='750 20px system-ui';ctx.fillText(seatLabel(row,seat),110,188);
  ctx.fillStyle='#ffecc7';ctx.font='700 12px system-ui';ctx.fillText('NON VALIDO PER L’ACCESSO',110,232);
  ctx.strokeStyle='#deb77b';ctx.lineWidth=2;ctx.strokeRect(1,1,838,250);ctx.restore();
 }
 function draw(from=active,dir=0,t=1){
  const g=ctx.createLinearGradient(0,0,1200,400);g.addColorStop(0,'#070d1d');g.addColorStop(.52,'#172a49');g.addColorStop(1,'#100d19');
  ctx.fillStyle=g;ctx.fillRect(0,0,1200,400);
  ctx.textAlign='center';ctx.fillStyle='#efca8c';ctx.font='700 25px Georgia';ctx.fillText('B20   ·   LA NOSTRA CREW',600,39);
  const shift=dir*t*900;
  for(const lane of [-2,-1,1,2])card(wrap(from+lane),180+lane*900-shift,69);
  card(from,180-shift,69);
  for(let i=0;i<N;i++){ctx.beginPath();ctx.arc(600+(i-3)*27,359,i===active?6:3.5,0,Math.PI*2);ctx.fillStyle=i===active?'#ffcd83':'#a0b1c3';ctx.fill();}
  ctx.textAlign='start';frame.revision++;repaint();
 }
 function update(){
  const [,name,row,seat]=ASSIGNMENTS[active];
  nav.querySelector('strong').textContent=name;
  nav.querySelector('small').textContent=seatLabel(row,seat)+' · '+(active+1)+'/'+N;
  section.dataset.crewTicket=String(active+1);
 }
 function step(dir){
  if(!visible)return;
  if(raf)cancelAnimationFrame(raf);
  const prev=active;active=wrap(active+dir);update();
  if(reduced.matches){draw();return;}
  const at=performance.now();
  function slide(now){
   const t=Math.min(1,(now-at)/470), eased=1-(1-t)**3;
   if(t<1){draw(prev,dir,eased);raf=requestAnimationFrame(slide);}else{raf=0;draw();}
  }raf=requestAnimationFrame(slide);
 }
 art.onload=()=>{if(visible&&!raf)draw();};
 nav.querySelector('.stage-back').onclick=leave;
 const [prev,next]=nav.querySelectorAll('.stage-arrows button');prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 attachWheel(hot,step);attachWheel(nav,step);
 for(const el of [hot,nav])el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
 hot.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0){start=[e.pointerId,e.clientX];hot.setPointerCapture(e.pointerId);}});
 hot.addEventListener('pointerup',e=>{if(start?.[0]===e.pointerId&&Math.abs(e.clientX-start[1])>32)step(e.clientX<start[1]?1:-1);start=null;});
 hot.addEventListener('pointercancel',()=>start=null);
 return {
  frame,
  start(){visible=true;active=0;nav.hidden=false;update();draw();},
  layout(cam){if(!visible||!cam)return;const b=stageBox(cam,scene.clientWidth,scene.clientHeight);hot.hidden=!b;if(b)Object.assign(hot.style,{left:b.x+'px',top:b.y+'px',width:b.width+'px',height:b.height+'px'});},
  stop(){visible=false;hot.hidden=true;nav.hidden=true;if(raf)cancelAnimationFrame(raf);raf=0;delete section.dataset.crewTicket;}
 };
}
