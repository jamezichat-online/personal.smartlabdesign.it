(function(){
 'use strict';
 const clipVersion=date=>/^2026-12-(15|16|17)$/.test(date)?34:date==='2026-12-12'?33:25;
 function storyFor(date,available){
  if(!Object.prototype.hasOwnProperty.call(available,date))return null;
  return 'stories/'+date+'.mp3?v='+clipVersion(date);
 }
 // A regular same-origin script carries the MP3 bytes. The media element then
 // plays a local data URL, independent of server media range/seek behavior.
 function createStoryLoader({bytes,loadPacket}){
  const inflight=new Map();
  return function prepare(date,available){
   const fallback=storyFor(date,available);
   if(!fallback)return Promise.resolve(null);
   const fromMemory=()=>bytes[date]?'data:audio/mpeg;base64,'+bytes[date]:fallback;
   if(bytes[date])return Promise.resolve(fromMemory());
   if(inflight.has(date))return inflight.get(date);
   const request=Promise.resolve().then(()=>loadPacket('story-packets/'+date+'.js?v='+clipVersion(date)))
    .then(fromMemory,fromMemory).finally(()=>inflight.delete(date));
   inflight.set(date,request);
   return request;
  };
 }
 function createNarrator({audio,quiet,onState}){
  let selected=null,attempt=0,state='idle';
  function setState(next){state=next;onState(next)}
  function reset(){
   ++attempt;
   audio.pause();
   try{audio.currentTime=0}catch{}
  }
  function stop(){reset();setState('idle')}
  function select(src){
   stop();
   if(src===selected)return;
   selected=src;
   if(src)audio.src=src;
   else if(audio.getAttribute('src')){audio.removeAttribute('src');audio.load()}
  }
  function toggle(){
   if(!selected)return;
   if(state==='loading'||state==='playing'){stop();return}
   quiet();
   if(audio.error)audio.load();
   const id=++attempt;setState('loading');
   function failed(){
    if(id!==attempt)return;
    reset();setState('error');
   }
   try{
    Promise.resolve(audio.play()).then(()=>{
     if(id===attempt&&!audio.paused)setState('playing');
    },failed);
   }catch{failed()}
  }
  audio.addEventListener('ended',()=>{if(audio.ended)stop()});
  audio.addEventListener('pause',()=>{if(state==='playing'&&audio.paused&&!audio.ended)stop()});
  return {select,toggle,stop};
 }
 const isChristmas=date=>/^\d{4}-12-25$/.test(date);
 const api={storyFor,createStoryLoader,createNarrator,isChristmas};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitNarration=api;
})();
