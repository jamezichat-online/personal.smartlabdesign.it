(()=>{
'use strict';
const button=document.getElementById('effectsToggle'),key='orbite-effetti-audio-v1';
let enabled=true,context,output,noise,current=[];
try{enabled=localStorage.getItem(key)!=='off'}catch{}
function label(){button.setAttribute('aria-pressed',String(enabled));button.title=enabled?'Silenzia effetti sonori':'Attiva effetti sonori'}
function audio(){
 const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;
 try{
  if(!context){
   context=new Ctx();output=context.createGain();output.gain.value=.35;output.connect(context.destination);
   noise=context.createBuffer(1,Math.floor(context.sampleRate*.8),context.sampleRate);
   const inner=noise.getChannelData(0);for(let i=0;i<inner.length;i++)inner[i]=Math.random()*2-1;
  }
  if(context.state!=='running')context.resume().catch(()=>{});
  return context;
 }catch{return null}
}
function quiet(){
 for(const n of current.splice(0))try{n.stop()}catch{}
}
function attach(node,gain,at,len,top){
 const g=context.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(top,at+len*.28);g.gain.exponentialRampToValueAtTime(.0001,at+len);
 gain.connect(g);g.connect(output);node.start(at);node.stop(at+len+.012);current.push(node);
 node.onended=()=>{try{node.disconnect();if(gain!==node)gain.disconnect();g.disconnect()}catch{}current=current.filter(x=>x!==node)};
}
function tone(at,f,end,len,volume){
 const osc=context.createOscillator();osc.type='sine';osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(end,at+len);
 attach(osc,osc,at,len,volume);
}
function wind(at,hi,lo,len,volume){
 const source=context.createBufferSource(),filter=context.createBiquadFilter();source.buffer=noise;
 filter.type='lowpass';filter.frequency.setValueAtTime(hi,at);filter.frequency.exponentialRampToValueAtTime(lo,at+len);source.connect(filter);
 attach(source,filter,at,len,volume);
}
function play(kind){
 if(!enabled)return;const ctx=audio();if(!ctx)return;
 quiet();const t=ctx.currentTime+.025;
 if(kind==='land'){
  wind(t,950,290,.57,.105);
  tone(t+.11,230,95,.55,.055);
  wind(t+1.19,720,135,.20,.24);
  tone(t+1.19,127,58,.17,.13);
  tone(t+1.47,660,660,.19,.075);
  tone(t+1.55,880,880,.25,.055);
 }else{
  tone(t,490,470,.13,.06);tone(t+.068,644,641,.17,.048);
 }
}
button.addEventListener('click',()=>{
 enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}
 label();if(enabled)play('tap');else quiet();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
document.getElementById('missionDay').addEventListener('close',quiet);
label();window.OrbitSfx={play,quiet};
})();
