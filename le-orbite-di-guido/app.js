(()=>{'use strict';
const $=id=>document.getElementById(id);
const {worlds,dateISO,dayNumber,landingFor}=window.OrbitSolar;
const {activityIcon,planetEffects,planetLines}=window.OrbitToys;
const toyURL=type=>'toys/'+type+'.svg'+(type==='blocks'?'?v=24':type==='backpack'?'?v=28':'');
const {planetSource,shouldPuff}=window.OrbitFlight;
const {routineFor}=window.OrbitRoutine;
const {storyFor,createStoryLoader,createNarrator,isChristmas}=window.OrbitNarration;
const media=window.OrbitStoryBytes=Object.create(null);
const prepareStory=createStoryLoader({bytes:media,loadPacket:url=>new Promise((resolve,reject)=>{
 const script=document.createElement('script');
 const timer=setTimeout(()=>complete(new Error('Audio download timeout')),5500);
 function complete(error){clearTimeout(timer);script.remove();error?reject(error):resolve()}
 script.onload=()=>complete();script.onerror=()=>complete(new Error('Audio download failed'));
 script.src=url;document.head.append(script);
})});
let storyTicket=0;
const listen=$('listen');
const narrator=createNarrator({audio:$('storyAudio'),quiet:()=>window.OrbitSfx.quiet(),onState:state=>{
 listen.textContent=state==='loading'?'■  Caricamento…':state==='playing'?'■  Ferma':'◖))  Raccontami!';
 $('feedback').textContent=state==='error'?'Non riesco a riprodurre il racconto. Tocca per riprovare.':'';
}});
const days=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const short=['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
const defaults=['Zainetto pronto, si va all’asilo!','Zainetto pronto, si va all’asilo!','Zainetto pronto, si va all’asilo!','Zainetto pronto, si va all’asilo!','Zainetto pronto, si va all’asilo!','Oggi giochiamo!','Oggi giochiamo!'];
const second=['Giochiamo con mamma!','Giochiamo con nonna!','Giochiamo con mamma!','Giochiamo con nonna!','Giochiamo con mamma!','',''];
const allowedIcons=new Set(['✦','⌂','♥','☀','♫']);
const key='orbite-agenda-v1',dadKey='orbite-dad-day-v1';
let agenda={},dadPref='';
try{const a=JSON.parse(localStorage.getItem(key)||'{}');if(a&&typeof a==='object'&&!Array.isArray(a))agenda=a;const d=localStorage.getItem(dadKey);if(['5','6'].includes(d))dadPref=d}catch{}
function romeDate(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));
 return new Date(Date.UTC(+parts.year,+parts.month-1,+parts.day));
}
const add=(d,delta)=>new Date(d.getTime()+delta*86400000);
let today=romeDate(),todayIndex=(today.getUTCDay()+6)%7,monday=add(today,-todayIndex),selected=todayIndex,weekOffset=0;
const shownMonday=()=>add(monday,weekOffset*7);
const dadIndex=()=>dadPref==='6'?6:5;
const bedtime=n=>n===1?'1 nanna':n+' nanne';
const distanceToDad=()=> (dadIndex()-todayIndex+7)%7;
const fmt=new Intl.DateTimeFormat('it-IT',{dateStyle:'long',timeZone:'UTC'});
const monthFmt=new Intl.DateTimeFormat('it-IT',{month:'long',timeZone:'UTC'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const captions={dad:'Papà',grandma:'Nonna',mom:'Mamma'};
function roles(text){const words=text.toLocaleLowerCase('it').match(/[\p{L}]+/gu)||[];return [['papà','dad'],['nonna','grandma'],['mamma','mom']].filter(([w])=>words.includes(w)).map(([,role])=>role)}
function eventAt(i){
 const e=agenda[i];return e&&typeof e.text==='string'&&e.text.trim()?{text:e.text,two:typeof e.two==='string'?e.two:'',icon:allowedIcons.has(e.icon)?e.icon:'✦',demo:false,custom:true}:{text:i===dadIndex()?'Arriva papà':defaults[i],two:second[i],icon:i>4?'♥':'⌂',demo:i!==dadIndex()||!dadPref};
}
function applyWorldImage(image,i){
 const animate=!reduced.matches&&!document.hidden&&!document.documentElement.classList.contains('has-webgl-worlds')&&(!document.querySelector('dialog[open]')||image.id==='landPlanet');
 image.onerror=animate?()=>{image.onerror=null;image.src=planetSource(i,false)}:null;
 const source=planetSource(i,animate);
 if(image.getAttribute('src')!==source)image.src=source;
}
const buttons=days.map((day,i)=>{
 const b=document.createElement('button');b.type='button';b.className='calendar-tile';b.style.setProperty('--world',worlds[i].color);
 b.innerHTML='<span class="tile-top"><span class="tile-day"></span><time></time></span><img src="planet-'+i+'.webp?v=4" alt="" width="80" height="80" draggable="false" class="tile-planet"><img class="tile-toy" alt="" width="45" height="45"><span class="tile-world"></span><span class="tile-holiday" aria-hidden="true">✦ Natale</span>';
 b.querySelector('.tile-world').textContent=worlds[i].name;applyWorldImage(b.querySelector('.tile-planet'),i);
 b.addEventListener('click',()=>openDay(i));$('days').insertBefore(b,$('weekNav'));
 const opt=document.createElement('option');opt.value=i;opt.textContent=day;$('editDay').append(opt);return b;
});
const todayBadge=$('todayBadge'),daysGrid=$('days');
function positionTodayBadge(){
 const card=daysGrid.querySelector('.calendar-tile[aria-current="date"]');
 todayBadge.hidden=!card;
 if(!card)return;
 const grid=daysGrid.getBoundingClientRect(), tile=card.getBoundingClientRect();
 const world=card.querySelector('.tile-planet').getBoundingClientRect();
 const halfW=todayBadge.offsetWidth/2+5,halfH=todayBadge.offsetHeight/2+4;
 const x=Math.max(tile.left+halfW,Math.min(tile.right-halfW,world.left+world.width*.5));
 const y=Math.max(tile.top+halfH,Math.min(tile.bottom-halfH,world.top+world.height*.78));
 todayBadge.style.left=(x-grid.left)+'px';
 todayBadge.style.top=(y-grid.top)+'px';
}
if(window.ResizeObserver)new ResizeObserver(positionTodayBadge).observe(daysGrid);
window.addEventListener('resize',positionTodayBadge,{passive:true});
function syncDate(){const now=romeDate();if(+now!==+today){today=now;todayIndex=(today.getUTCDay()+6)%7;monday=add(today,-todayIndex)}}
function render(){
 syncDate();const start=shownMonday(),end=add(start,6),m1=monthFmt.format(start),m2=monthFmt.format(end);
 $('weekRange').textContent=m1===m2?start.getUTCDate()+'–'+end.getUTCDate()+' '+m2:start.getUTCDate()+' '+m1+' – '+end.getUTCDate()+' '+m2;
 const dadN=distanceToDad();$('dadClock').textContent=weekOffset?dayNumber(start,dadIndex())+' '+monthFmt.format(add(start,dadIndex())):dadN===0?'Oggi':bedtime(dadN);
 buttons.forEach((b,i)=>{
  b.querySelector('.tile-day').textContent=days[i];const day=b.querySelector('time');day.dateTime=dateISO(start,i);day.textContent=dayNumber(start,i);
  const isToday=weekOffset===0&&i===todayIndex;
  const festive=isChristmas(day.dateTime);b.classList.toggle('is-christmas',festive);
  b.setAttribute('aria-label',(isToday?'Oggi, ':'')+days[i]+' '+day.textContent+', '+(festive?'Natale, ':'')+worlds[i].name);
  const e=eventAt(i),icon=activityIcon(e.text,e.icon);b.querySelector('.tile-toy').src=toyURL(i===dadIndex()&&icon==='heart'?'heart-dad':icon);
  if(isToday)b.setAttribute('aria-current','date');else b.removeAttribute('aria-current');
 });
 positionTodayBadge();
}
$('prevWeek').addEventListener('click',()=>{weekOffset--;render();window.OrbitSfx.play('tap')});
$('nextWeek').addEventListener('click',()=>{weekOffset++;render();window.OrbitSfx.play('tap')});
let landingTimer=0;
function makeToy(type){
 const image=document.createElement('img');image.className='activity-toy';image.alt='';image.width=66;image.height=66;if(type==='papiro-volley'){image.classList.add('team-logo');image.alt='Papiro Volley 2009';image.src='toys/papiro-volley.png'}
 else image.src=toyURL(type);return image;
}
function fillActivity(slot){
 const {id,label,text,icon,toy}=slot;
 const row=document.createElement('section');row.className='routine-card';row.dataset.phase=id;
 const members=slot.crew||roles(text);row.dataset.crew=String(members.length);
 if(text.length>47)row.dataset.density='long';
 const art=document.createElement('div');art.className='routine-art';
 art.append(makeToy(toy||activityIcon(text,icon)));
 if(members.length){
  row.classList.add('has-crew');
  const people=document.createElement('div');people.className='routine-people';people.dataset.count=members.length;
  for(const role of members){
   const face=document.createElement('span');face.className='portrait';face.dataset.role=role;
   face.setAttribute('role','img');face.setAttribute('aria-label',captions[role]+' in versione astronauta');people.append(face);
  }
  art.append(people);
 }
 const content=document.createElement('div');content.className='routine-copy';
 const heading=document.createElement('h3');heading.textContent=label;
 const title=document.createElement('p');title.textContent=text;
 content.append(heading,title);row.append(art,content);return row;
}
function reveal(){
 const dialog=$('missionDay');
 dialog.classList.remove('landing');
 $('landActivities').hidden=false;$('landControls').hidden=false;
}
function openDay(i){
 render();selected=i;
 const start=shownMonday(),date=dateISO(start,i),isToday=weekOffset===0&&i===todayIndex;
 const story=storyFor(date,window.OrbitStories),ticket=++storyTicket;
 narrator.select(null);listen.hidden=!story;listen.disabled=!!story;
 if(story){
  listen.textContent='Carico il racconto…';
  prepareStory(date,window.OrbitStories).then(src=>{
   if(ticket!==storyTicket)return;
   narrator.select(src);listen.disabled=false;
  });
 }
 const e=eventAt(i),w=worlds[i],dialog=$('missionDay'),festive=isChristmas(date);clearTimeout(landingTimer);
 dialog.classList.toggle('is-christmas',festive);
 $('landWorld').textContent=festive?'Buon Natale!':w.name;dialog.dataset.effect=planetEffects[i];dialog.dataset.worldIndex=String(i);$('landLine').textContent=festive?w.name+' · Missione di Natale':planetLines[i];$('landDate').textContent=(isToday?'OGGI · ':'')+days[i]+' '+dayNumber(start,i);
 applyWorldImage($('landPlanet'),i);dialog.style.setProperty('--world',w.color);$('feedback').textContent='';
 const dayEvent=festive&&!e.custom?{text:'Buon Natale!',two:'Una giornata di festa!',icon:'✦'}:e;
 const rows=routineFor(i,dayEvent,{christmas:festive,date}).map(fillActivity);
 $('landActivities').replaceChildren(...rows);
 const animate=landingFor(i,weekOffset===0?todayIndex:-1,reduced.matches);window.OrbitSfx.play(animate?'land':'tap');
 $('landActivities').hidden=animate;$('landControls').hidden=animate;
 dialog.classList.toggle('touchdown',shouldPuff(animate,reduced.matches));dialog.classList.toggle('landing',animate);dialog.classList.toggle('landed',isToday);
 dialog.showModal();
 if(animate)landingTimer=setTimeout(()=>{if(dialog.open)reveal()},1520);
}
$('missionDay').addEventListener('close',()=>{if($('missionDay').open)return;++storyTicket;clearTimeout(landingTimer);$('missionDay').classList.remove('landing','touchdown');narrator.stop()});
listen.addEventListener('click',narrator.toggle);
window.addEventListener('pagehide',narrator.stop);
function edit(){
 const e=agenda[$('editDay').value];$('editEvent').value=e?.text||'';$('editTwo').value=e?.two||'';$('editIcon').value=e?.icon||'✦';$('saved').textContent='';
}
$('adult').addEventListener('click',()=>{render();$('editDay').value=selected;$('dadDay').value=dadPref;$('dadSaved').textContent='';edit();$('parents').showModal()});
$('editDay').addEventListener('change',edit);
function persist(next){
 try{localStorage.setItem(key,JSON.stringify(next));agenda=next;render();return true}catch{$('saved').textContent='Il browser non consente il salvataggio.';return false}
}
$('schedule').addEventListener('submit',e=>{e.preventDefault();const text=$('editEvent').value.trim();const i=$('editDay').value;if(!text){$('saved').textContent='Scrivi prima un’attività.';return}const next={...agenda,[i]:{text,two:$('editTwo').value.trim(),icon:$('editIcon').value}};if(persist(next))$('saved').textContent='Attività salvata.'});
$('reset').addEventListener('click',()=>{const next={...agenda};delete next[$('editDay').value];if(persist(next)){edit();$('saved').textContent='Esempio ripristinato.'}});
$('dadDay').addEventListener('change',()=>{
 const value=$('dadDay').value;try{localStorage.setItem(dadKey,value);dadPref=value;render();$('dadSaved').textContent='Giorno salvato.'}catch{$('dadSaved').textContent='Non riesco a salvare su questo browser.'}
});
function stars(id,n,last){
 const holder=$(id);holder.replaceChildren();for(let i=0;i<Math.min(n,25);i++){const s=document.createElement('span');s.textContent='✦';s.className='dim';holder.append(s)}
 const dest=document.createElement('span');dest.className='arrival';dest.textContent=last;holder.append(dest);
}
$('weekend').addEventListener('click',()=>{
 render();const n=distanceToDad();$('dadStory').textContent=weekOffset?'Missione Papà: '+days[dadIndex()].toLowerCase()+' '+fmt.format(add(shownMonday(),dadIndex()))+'.':n===0?'Oggi arriva papà!':'Ancora '+bedtime(n)+'. Papà arriva '+days[dadIndex()].toLowerCase()+'.';
 $('dadDemo').textContent=dadPref?'':'Giorno di esempio.';stars('dadStars',weekOffset?0:n,'♥');$('weekendMission').showModal();
});
function updateWorldMotion(){
 buttons.forEach((b,i)=>applyWorldImage(b.querySelector('.tile-planet'),i));
 if($('missionDay').open)applyWorldImage($('landPlanet'),selected);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();else narrator.stop();updateWorldMotion()});
window.addEventListener('orbit:graphics',updateWorldMotion);
new MutationObserver(updateWorldMotion).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});

if(reduced.addEventListener)reduced.addEventListener('change',()=>{updateWorldMotion();if(reduced.matches&&$('missionDay').open){clearTimeout(landingTimer);$('missionDay').classList.remove('touchdown');reveal()}});

render();
})();
