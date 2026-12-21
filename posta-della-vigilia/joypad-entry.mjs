export function pickProfile(pads,forced=false){
 if(forced)return 'joycon';
 const p=pads.find(g=>g?.connected&&(
  g.mapping==='standard'||g.axes?.length>=2&&g.buttons?.length>=2));
 if(!p)return null;
 return /joy[ -]?con.*\([lr]\)/i.test(p.id??'')||
   /joy[ -]?con.*(?:left|right|singolo)/i.test(p.id??'')||
   p.mapping!=='standard'&&(p.axes.length<4||p.buttons.length<16)?'joycon':'standard';
}
if(typeof window!=='undefined'){
 const forced=new URLSearchParams(location.search).get('joycon')==='1';
 let active=false,timer=0;
 const connected=()=>{
  if(active)return;
  clearTimeout(timer);
  let pads=[];try{pads=Array.from(navigator.getGamepads?.()??[]);}catch{}
  const profile=pickProfile(pads,forced);
  if(!profile){if(typeof navigator.getGamepads==='function'&&!document.hidden)timer=setTimeout(connected,200);return;}
  active=true;
  const module=profile==='joycon'?import('./joycon-orbit.mjs?v=1'):import('./joypad.mjs?v=pad1');
  module.catch(error=>{active=false;console.warn('Controller non disponibile:',error);});
 };
 addEventListener('gamepadconnected',connected);
 document.addEventListener('visibilitychange',connected);
 connected();
}
