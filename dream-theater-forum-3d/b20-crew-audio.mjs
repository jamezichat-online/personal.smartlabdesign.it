export function crewSound(){
 const media=new Audio();
 media.preload='none';
 let context, output, release;
 const source=new URL('./b20-crew-track.mp3',import.meta.url).href;
 function prime(){
  if(!media.getAttribute('src')){
   media.preload='auto';
   media.src=source;
  }
 }
 function stopNow(){
  clearTimeout(release);release=undefined;
  media.pause();
 }
 window.addEventListener('pagehide',stopNow);
 return {
  prime,
  play(){
   stopNow();prime();
   try{media.currentTime=0;}catch{}
   const C=window.AudioContext||window.webkitAudioContext;
   if(C&&!context){
    try{
     context=new C();
     output=context.createGain();
     context.createMediaElementSource(media).connect(output).connect(context.destination);
    }catch{output=null;}
   }
   if(output){
    const t=context.currentTime;
    output.gain.cancelScheduledValues(t);
    output.gain.setValueAtTime(1,t);
    context.resume().catch(()=>{});
   }
   media.play().catch(()=>{});
  },
  fade(){
   if(media.paused||!output){stopNow();return;}
   clearTimeout(release);
   const t=context.currentTime;
   output.gain.cancelScheduledValues(t);
   output.gain.setValueAtTime(output.gain.value,t);
   output.gain.linearRampToValueAtTime(0,t+.65);
   release=setTimeout(stopNow,680);
  }
 };
}
