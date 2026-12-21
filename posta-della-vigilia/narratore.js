'use strict';
(()=>{
 const base=new URL('./audio-narratore/',document.currentScript.src);
 const valid=new Set(['welcome','letter','wrap','unlock','sealed','ready','viola','roby']);
 const tools=document.createElement('div');tools.className='narratore-tools';
 const enable=document.createElement('button');enable.type='button';enable.textContent='Attiva musica e voce';
 enable.setAttribute('aria-pressed','false');
 const quiet=document.createElement('button');quiet.type='button';quiet.textContent='Solo musica';quiet.hidden=true;
 quiet.setAttribute('aria-pressed','false');tools.append(enable,quiet);
 document.body.append(tools);
 let ctx,musicGain,voiceGain,bed,voice,active=false,narrates=true,epoch=0,welcome=false,readyAnnounced=false;
 const cache=new Map();
 function fetchAudio(k){
  if(cache.has(k))return cache.get(k);
  const promise=fetch(new URL(k+'.mp3',base)).then(r=>{if(!r.ok)throw Error('Audio non disponibile');return r.arrayBuffer();}).then(p=>ctx.decodeAudioData(p));
  cache.set(k,promise);promise.catch(()=>cache.delete(k));return promise;
 }
 function duck(yes){
  window.BottegaVento?.voice(yes);
  if(!ctx)return;
  musicGain.gain.setTargetAtTime(yes?.29:1,ctx.currentTime,yes?.050:.22);
 }
 function stopVoice(){
  epoch++;
  if(voice){voice.onended=null;try{voice.stop();}catch{}voice=null;}
  duck(false);
 }
 function sample(name){
  if(!active||!narrates||!valid.has(name)||document.hidden)return;
  stopVoice();
  const id=epoch;
  fetchAudio(name).then(b=>{
   if(id!==epoch||!active||!narrates||document.hidden)return;
   voice=ctx.createBufferSource();voice.buffer=b;voice.connect(voiceGain);duck(true);
   voice.onended=()=>{if(id===epoch){voice=null;duck(false);}};
   voice.start(ctx.currentTime+.085);
   document.dispatchEvent(new CustomEvent('santa-audio-play',{detail:name}));
  }).catch(()=>{if(id===epoch)duck(false);});
 }
 function welcomeWhenVisible(){
  if(!active||!narrates||!bed||welcome||document.querySelector('#modal[open],#opening[data-active="true"]'))return;
  welcome=true;
  sample('welcome');
 }
 const intro=document.querySelector('#opening');
 if(intro)new MutationObserver(welcomeWhenVisible).observe(intro,{attributes:true,attributeFilter:['data-active','hidden']});
 function display(){
  enable.textContent=active?'Disattiva musica e voce':'Attiva musica e voce';enable.setAttribute('aria-pressed',String(active));quiet.hidden=!active;
  quiet.textContent=narrates?'Solo musica':'Riattiva voce';quiet.setAttribute('aria-pressed',String(!narrates));
 }
 async function start(first=null){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC){enable.textContent='Audio non disponibile';return;}
  if(!ctx){
   ctx=new AC();musicGain=ctx.createGain();voiceGain=ctx.createGain();musicGain.connect(ctx.destination);voiceGain.connect(ctx.destination);
  }
  active=true;display();
  try{
   await ctx.resume();
   if(!active)return;
   const song=await fetchAudio('music');
   if(!active||bed)return;
   bed=ctx.createBufferSource();bed.buffer=song;bed.loop=true;bed.connect(musicGain);bed.start();
   if(first){welcome=true;narrates=true;display();sample(first);}
   else welcomeWhenVisible();
   for(const name of valid)fetchAudio(name).catch(()=>{});
  }catch{active=false;display();enable.textContent='Riprova audio';}
 }
 enable.addEventListener('click',()=>{
  if(active){active=false;stopVoice();if(bed){try{bed.stop();}catch{}bed=null;}display();}
  else start();
 });
 quiet.addEventListener('click',()=>{narrates=!narrates;if(!narrates)stopVoice();display();});
 function addListen(){
  const target=document.querySelector('#modal [id="modal-title"]');
  if(!target||target.parentElement.querySelector('.narratore-listen'))return;
  const b=document.createElement('button');b.type='button';b.className='quiet narratore-listen';b.textContent='Ascolta Babbo Natale';
  b.addEventListener('click',()=>{
   if(!active){start('letter');return;}
   if(!narrates){narrates=true;display();}
   sample('letter');
  });
  target.after(b);
 }
 function show(view){
  stopVoice();
  if(view==='postcard')addListen();
  if(view==='xmas')sample('sealed');
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden){stopVoice();ctx.suspend().catch(()=>{});}
  else if(active)ctx.resume().catch(()=>{});
 });
 window.NarratoreBottega={sample,show,stop:stopVoice,ready(){if(active&&narrates&&!readyAnnounced){readyAnnounced=true;sample('ready');}},gift:n=>{if(n==='Viola'||n==='Roby')sample(n.toLowerCase());}};
})();
