import {attachWheel} from './b20-stage.mjs?v=crew-public-2';
import {ASSIGNMENTS,seatLabel} from './b20-crew-assignments.mjs?v=2';
export const COUNT=ASSIGNMENTS.length;
export const wraps=(n,count=COUNT)=>((n%count)+count)%count;
export const offset=(i,n)=>wraps(i-n+3)-3;
export const isCrewSector=(venue,id)=>venue==='assago'&&id==='B20';
export function installCrew(section,reduced,stageOpen){
 const trigger=document.createElement('button');
 trigger.id='crew-trigger';trigger.type='button';trigger.hidden=true;
 if(!stageOpen)trigger.setAttribute('aria-haspopup','dialog');
 trigger.innerHTML='<span class="crew-fan" aria-hidden="true"><i></i><i></i><i></i></span><span class="crew-intro"><strong>B20 · La nostra crew</strong><small>7 biglietti ricordo</small></span><span aria-hidden="true" class="crew-openmark">+</span>';
 section.querySelector('.canvasarea').append(trigger);
 const dialog=document.createElement('dialog');
 dialog.className='crew-dialog';dialog.setAttribute('aria-labelledby','crew-title');
 dialog.innerHTML='<div class="crew-shell"><header class="crew-head"><div><p>ASSAGO · 13 NOVEMBRE 2027</p><h2 id="crew-title">La nostra crew<span> B20</span></h2></div><button type="button" class="crew-close" aria-label="Chiudi biglietti">×</button></header><div class="crew-carousel" aria-label="Biglietti ricordo, scorri per sfogliare"></div><div class="crew-nav"><button type="button" class="crew-prev" aria-label="Biglietto precedente">‹</button><div class="crew-pages" aria-label="Scegli un biglietto"></div><button type="button" class="crew-next" aria-label="Biglietto successivo">›</button></div><div class="crew-foot"><div class="crew-active-detail" aria-live="polite" aria-atomic="true"><strong class="crew-active-name"></strong><small class="crew-active-seat"></small></div><span class="crew-status"></span><span>Ricordi, non titoli d’ingresso</span></div></div>';
 document.body.append(dialog);
 const deck=dialog.querySelector('.crew-carousel'), pages=dialog.querySelector('.crew-pages');
 let active=0,expanded=false,down=null,moved=false,swipeEnding=0;
 const cards=[],dots=[];
 for(let i=0;i<COUNT;i++){
  const [n,name,row,seat]=ASSIGNMENTS[i], b=document.createElement('button'), dot=document.createElement('button');
  b.type='button';b.className='crew-ticket';b.setAttribute('aria-label','Ingrandisci biglietto '+(i+1));
  b.innerHTML='<span class="crew-stub"><span>SOUVENIR</span><strong>'+n+'</strong></span><span class="crew-ticket-body"><span class="crew-cover" aria-hidden="true"></span><span class="crew-print"><span class="crew-edition">COLLECTOR’S EDITION</span><span class="crew-band">Dream Theater</span><span class="crew-venue">Unipol Forum · 13.11.2027</span><span class="crew-name"></span><b class="crew-seat"></b></span><span class="crew-disclaimer">NON VALIDO PER L’ACCESSO</span></span>';
  b.querySelector('.crew-name').textContent=name;
  b.querySelector('.crew-seat').textContent=seatLabel(row,seat);
  dot.type='button';dot.className='crew-dot';dot.setAttribute('aria-label','Biglietto '+(i+1));
  b.onclick=()=>{if(performance.now()-swipeEnding<240)return;if(active!==i){show(i);return;}expanded=!expanded;paint();};
  dot.onclick=()=>show(i);deck.append(b);pages.append(dot);cards.push(b);dots.push(dot);
 }
 function paint(){
  dialog.classList.toggle('crew-expanded',expanded);
  cards.forEach((card,i)=>{
   const rel=offset(i,active),visible=Math.abs(rel)<=1&&(!expanded||!rel);
   card.style.setProperty('--pos',rel);card.dataset.center=String(rel===0);card.dataset.visible=String(visible);
   card.tabIndex=visible&&rel===0?0:-1;card.setAttribute('aria-hidden',String(!visible));
   const [,name,row,seat]=ASSIGNMENTS[i];
   card.setAttribute('aria-label',(rel?'Seleziona':expanded?'Riduci':'Ingrandisci')+' biglietto '+(i+1)+' · '+name+' · '+seatLabel(row,seat));
   dots[i].setAttribute('aria-current',String(!rel));
  });
  const [,name,row,seat]=ASSIGNMENTS[active];
  dialog.querySelector('.crew-active-name').textContent=name;
  dialog.querySelector('.crew-active-seat').textContent=seatLabel(row,seat);
  dialog.querySelector('.crew-status').textContent='Biglietto '+(active+1)+' di '+COUNT;
 }
 function show(i){
  const keepFocus=cards.includes(document.activeElement);
  active=wraps(i);expanded=false;paint();if(keepFocus)cards[active].focus({preventScroll:true});
 }
 function close(){if(dialog.open)dialog.close();}
 trigger.onclick=()=>{if(stageOpen){stageOpen();return;}expanded=false;paint();if(!dialog.open)dialog.showModal();};
 dialog.querySelector('.crew-close').onclick=close;
 dialog.querySelector('.crew-prev').onclick=()=>show(active-1);
 dialog.querySelector('.crew-next').onclick=()=>show(active+1);
 dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
 dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}
  else if(e.key==='Escape'&&expanded){e.preventDefault();expanded=false;paint();}
 });
 deck.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;down={id:e.pointerId,x:e.clientX,y:e.clientY};moved=false;});
 deck.addEventListener('pointermove',e=>{
  if(down?.id!==e.pointerId)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;
  if(!moved&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)){moved=true;deck.setPointerCapture(e.pointerId);deck.classList.add('crew-dragging');}
  if(moved)deck.style.setProperty('--drag',Math.max(-96,Math.min(96,dx*.63))+'px');
 });
 function finish(e){
  if(down?.id!==e.pointerId)return;const dx=e.clientX-down.x;
  if(moved){swipeEnding=performance.now();if(e.type==='pointerup'&&Math.abs(dx)>35)show(active+(dx<0?1:-1));}
  down=null;moved=false;deck.classList.remove('crew-dragging');deck.style.removeProperty('--drag');
 }
 deck.addEventListener('pointerup',finish);deck.addEventListener('pointercancel',finish);deck.addEventListener('lostpointercapture',finish);
 attachWheel(deck,step=>show(active+step));
 deck.addEventListener('dragstart',e=>e.preventDefault());
 paint();
 return {
  selected(id,previous){
   if(!isCrewSector('assago',id)){close();trigger.hidden=true;return;}
   if(previous&&previous!==id){
    const viewport=section.querySelector('.canvasarea'), bounds=viewport.getBoundingClientRect();
    if(innerWidth<760&&(bounds.top<0||bounds.bottom>innerHeight))section.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'});
   }
  },
  arrived(id){if(isCrewSector('assago',id)&&trigger.hidden)trigger.hidden=false;}
 };
}
