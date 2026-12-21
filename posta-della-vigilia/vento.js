'use strict';
(()=>{
 const url=new URL('audio/vento-soft.m4a?v=1',document.currentScript.src);
 let enabled=false,talking=false,ctx=null,clip=null,voiceLoop=null,gain=null,backup=null,serial=0;
 function update(){
  if(gain&&ctx)gain.gain.setTargetAtTime(talking?.18:.82,ctx.currentTime,talking?.038:.34);
  if(backup){if(!enabled||talking)backup.pause();else backup.play().catch(()=>{});}
 }
 function playFallback(){
  if(!enabled)return;
  try{
   backup??=new Audio(url.href);backup.loop=true;backup.preload='auto';
   update();
  }catch{}
 }
 function toggle(on,audioContext){
  if(Boolean(on)===enabled)return;
  enabled=Boolean(on);
  const stamp=++serial;
  if(!enabled){
   if(voiceLoop){try{voiceLoop.stop();}catch{}voiceLoop=null;gain=null;}
   backup?.pause();return;
  }
  ctx=audioContext;
  if(!ctx){playFallback();return;}
  const ac=ctx;
  clip??=fetch(url).then(r=>{if(!r.ok)throw Error('vento');return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));
  clip.then(buffer=>{
   if(!enabled||stamp!==serial)return;
   try{
    gain=ac.createGain();gain.gain.value=talking?.18:.82;
    voiceLoop=ac.createBufferSource();voiceLoop.buffer=buffer;voiceLoop.loop=true;
    voiceLoop.connect(gain);gain.connect(ac.destination);voiceLoop.start();update();
    if(backup){backup.pause();backup=null;}
   }catch{gain=null;voiceLoop=null;playFallback();}
  }).catch(()=>{clip=null;if(enabled&&stamp===serial)playFallback();});
 }
 window.BottegaVento={toggle,voice(active){talking=Boolean(active);update();}};
})();
