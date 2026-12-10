import {createScene,T} from './scene.js?v=15';
import {STATIONS, launch,step,powerAt,clamp,HOOP,scrollBallDelta,practiceMove,shotOrigin,fixedDt,R,courtTarget,VENICE_RETURN_Z,visibleBasket,launchForward} from './physics.js?v=15';
import {dribblePose,DRIBBLE_BEAT,shootingHeight,ramp,shotGazeOffset,dribbleDepth,moveHead} from './shooting-motion.js?v=15';
const $=id=>document.getElementById(id);
const canvas=$('court'),settings=$('settings'),results=$('results');
let world;
try{world=createScene(canvas);}
catch(error){console.error(error);$('unsupported').hidden=false;document.querySelector('.hud').hidden=true;document.querySelector('footer').hidden=true;}
if(world)boot(world);
function boot(w){
 const {scene,renderer,camera,racks,rackModels,held,heldBonus,active,activeBonus,shadow,net,hints}=w;
 const hit=new T.Vector3(),eye=new T.Vector3(),look=new T.Vector3(),ballAt=new T.Vector3(),right=new T.Vector3();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let intro=true,editing=false,editAutoAfter=0;
 const editPose=new T.Quaternion(),editTurn=new T.Quaternion(),editAxis=new T.Vector3(),worldUp=new T.Vector3(0,1,0);
 const gameCanvasLabel=canvas.getAttribute('aria-label');
 function rotateEditor(dx,dy){
  const length=Math.hypot(dx,dy);
  if(!length)return;
  editAxis.set(dy/length,dx/length,0);
  editTurn.setFromAxisAngle(editAxis,length*.0085);
  editPose.premultiply(editTurn).normalize();
  editAutoAfter=performance.now()+1200;
 }
 let moveX=4.7,moveZ=4.7;
 const movement=new Set(),moveBasis=new T.Vector2(0,-1), forward=new T.Vector2(0,-1);
 const manualAxis=new T.Vector3(),rollAxis=new T.Vector3();
 const manualTurn=new T.Quaternion(),ballTurn=new T.Quaternion();
 let wheelTarget=0,wheelPitch=0;
 const coarse=matchMedia('(pointer:coarse)').matches;
 function moveStart(key){
  if(!movement.size)moveBasis.copy(forward);
  movement.add(key);
 }
 const game=$('game');
 let venueName=new URLSearchParams(location.search).get('campo')==='venice'?'venice':'urban';
 const armBall=new T.Vector3(),releasePoint=new T.Vector3(),projectileLocal=new T.Vector3(),carryPoint=new T.Vector3(),gaze=new T.Vector3(),dribbleDraw=new T.Vector3(),lastDribblePosition=new T.Vector3();
 const head={yaw:Math.PI,pitch:.052};let cameraPitch=head.pitch;
 let releaseAt=-Infinity,target=0,cameraYaw=Math.PI,dribbleWeight=0,dribbleClock=0,lastDribbleBeat=-1,gait=0,dribbleFinishing=false;
 const dribbleRig={weight:0,touch:0,swing:0};
 const isVenice=()=>venueName==='venice';
 const place=()=>mode==='contest'?STATIONS[station]:[moveX,moveZ];
 const editControl=()=>({bounce:$('previewBounce').checked,spin:$('previewRotate').checked});
 let station=3,mode='practice',score=0,attempts=0,baskets=0,taken=0,countdown=0,timeLeft=60,roundDone=false,best=0;
 try{best=Number(localStorage.getItem('urban-playground-best'))||0}catch{}
 let charge=null,dynamic=null,shotBonus=false,resetAt=0,acc=0,roundEndAt=0;
 const looseBalls=[],loosePool=[];
 let orbit=false, orbitDrag=null,azimuth=0,elevation=0,zoom=8.7,ax=0,ay=0;
 let wall=performance.now(),seconds=0,lull=false,feedbackEnd=0;
 const readout=$('number'),bar=$('fill'),ctl=$('controls');
 let clockText='';
 function paintClock(){
  const t=mode==='contest'?(timeLeft>=60?'01:00':'00:'+String(Math.ceil(timeLeft)).padStart(2,'0')):'—';
  if(t!==clockText){clockText=t;$('time').textContent=t}
 }
 const center=new T.Vector3(0,2.14,0);
 let audio=null,lastBounce=0,noiseBuffer=null;
 function wakeAudio(){
  if(!$('sound').checked)return;
  try{audio ||= new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});}catch{}
 }
 function sound(kind,strength=1){
  if (!audio || audio.state!=='running' || !$('sound').checked)return;
  const now=audio.currentTime;
  const freq={floor:126,rim:385,shot:140,basket:492,move:124,tick:490}[kind];
  const dur={floor:.16,rim:.27,shot:.11,basket:.31,move:.10,tick:.10}[kind];
  const scale=clamp(strength*.052,.024,.33);
  function tone(f,f2,vol,inset=0,type='sine'){
   const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;
   osc.frequency.setValueAtTime(f,now+inset);osc.frequency.exponentialRampToValueAtTime(f2,now+inset+dur*.8);
   gain.gain.setValueAtTime(.001,now+inset);
   gain.gain.exponentialRampToValueAtTime(vol,now+inset+.009);gain.gain.exponentialRampToValueAtTime(.001,now+inset+dur);
   osc.connect(gain);gain.connect(audio.destination);osc.start(now+inset);osc.stop(now+inset+dur+.01);
  }
  if(kind==='shot'||kind==='basket'||kind==='floor'){
   if(!noiseBuffer){
    noiseBuffer=audio.createBuffer(1,Math.floor(audio.sampleRate*.25),audio.sampleRate);
    const ar=noiseBuffer.getChannelData(0);for(let i=0;i<ar.length;i++)ar[i]=Math.random()*2-1;
   }
   const src=audio.createBufferSource(),f=audio.createBiquadFilter(),gain=audio.createGain();src.buffer=noiseBuffer;f.type='bandpass';f.frequency.value=kind==='basket'?1400:kind==='floor'?330:600;f.Q.value=.85;
   gain.gain.setValueAtTime(scale*.53,now);gain.gain.exponentialRampToValueAtTime(.001,now+.115);src.connect(f);f.connect(gain);gain.connect(audio.destination);src.start(now);src.stop(now+.13);
  }
  tone(freq,freq*(kind==='floor'?.43:.88),scale*.45,0,kind==='rim'?'triangle':'sine');
  if(kind==='rim')tone(freq*2.39,freq*2.33,scale*.19,.01);
  if(kind==='basket')tone(freq*1.48,freq*1.47,scale*.57,.09);
 }
 function loadProgress(){return charge?ramp(.025,.55,(wall-(charge.poseStart??charge.start))/1000):0;}
 function driveProgress(){return charge?.until?ramp(charge.until-112,charge.until,wall):0;}
 function origin(finalPose=false){
  const [x,z]=place();
  if(!isVenice())return shotOrigin(x,z);
  const drive=finalPose?1:driveProgress(),lift=finalPose?1:loadProgress();
  const yaw=charge?.yaw??cameraYaw,fx=Math.sin(yaw),fz=Math.cos(yaw);
  const length=Math.min(Math.hypot(x,z),Math.hypot(x,z-VENICE_RETURN_Z));
  const eyeReach=Math.min(.790,Math.max(0,length-.60)),depth=eyeReach+.488+.052*drive;
  return {x:x+fx*depth-fz*.085,y:shootingHeight(lift,drive),z:z+fz*depth+fx*.085};
 }
 function makeShot(power,predict=false){
  const o=origin(predict);
  const basket=isVenice()?(mode==='contest'?0:visibleBasket(o.x,o.z,charge?.yaw??cameraYaw)):0;
  const ball=basket===null?launchForward(o,power,(charge?.yaw??cameraYaw)-ax*.18,(charge?.pitch??cameraPitch)+ay*.18):launch(o,power,ax,ay,basket);
  ball.openCourt=isVenice();return ball;
 }
 function faceHoop(){
  const [x,z]=place();head.yaw=Math.atan2(-x,target-z);head.pitch=.052;
  cameraYaw=head.yaw;cameraPitch=head.pitch;
 }
 function changeVenue(name){
  venueName=name==='venice'?'venice':'urban';w.venue(venueName);
  $('venue').value=venueName;$('venueName').textContent=isVenice()?'VENICE BEACH':'CAMPO URBANO';
  $('venueLabel').textContent=isVenice()?'VENICE BEACH / 02':'CAMPO URBANO / 01';
  $('weather').value=isVenice()?'dusk':'fog';$('surface').value=isVenice()?'graphite':'blue';
  $('city').disabled=isVenice();game.dataset.venue=venueName;
 }

 function message(text,duration=1100){$('feedback').textContent=text;feedbackEnd=wall+duration}
 function hud(){
  paintPosition();$('score').textContent=String(score);
  paintClock();
  $('modeName').textContent=mode==='contest'?'GARA DA TRE':'ALLENAMENTO';
  $('practice').setAttribute('aria-pressed',mode==='practice');$('contest').setAttribute('aria-pressed',mode==='contest');
  $('previous').disabled=$('next').disabled=mode==='contest';
  $('orbit').setAttribute('aria-pressed',String(orbit));$('orbit').disabled=mode==='contest'&&!roundDone;
  $('shoot').disabled=orbit||roundDone;
  const practicing=mode==='practice'&&!intro;
  game.classList.toggle('freewalk',practicing&&!orbit);
  ctl.textContent=orbit?'Trascina per ruotare':coarse?'Tieni premuto e rilascia':practicing?(isVenice()?'WASD: palleggia · Mouse: guarda · Tasto destro: ruota':'WASD: muoviti · Rotella: ruota'):'Rotella: ruota · Tieni premuto per tirare';
 }
 function paintPosition(){
  const initial=STATIONS[station];
  const text=mode==='practice'&&Math.hypot(moveX-initial[0],moveZ-initial[1])>.10?'LIBERO':(station+1)+' / 5';
  if($('rack').textContent!==text)$('rack').textContent=text;
 }
 function reset(m){
  intro=false;$('intro').hidden=true;game.classList.remove('opening');movement.clear();
  for(const item of looseBalls){item.mesh.visible=false;loosePool.push(item);}
  looseBalls.length=0;acc=0;net.reset();w.arms.reset();releaseAt=-Infinity;
  if(results.open)results.close();if(settings.open)settings.close();$('options').setAttribute('aria-expanded','false');
  wakeAudio();mode=m;score=attempts=baskets=taken=0;station=m==='contest'?0:3;[moveX,moveZ]=isVenice()&&m==='practice'?[-.75,7.95]:STATIONS[station];timeLeft=60;roundDone=false;roundEndAt=0;dynamic=null;charge=null;orbit=false;ax=ay=0;countdown=mode==='contest'?2.8:0;resetAt=0;wheelTarget=wheelPitch=0;readout.textContent='00';bar.style.transform='scaleX(0)';
  for(const rack of racks)for(const model of rack)model.visible=true;
  for(const rack of rackModels)rack.visible=(mode==='contest');renderer.shadowMap.needsUpdate=true;
  if(mode==='contest')message('PRONTI?',850);else message('ALLENAMENTO');
  hud();target=courtTarget(moveZ,isVenice());faceHoop();
  dribbleClock=dribbleWeight=gait=0;lastDribbleBeat=-1;dribbleFinishing=false;w.secondNet?.reset();
  setCamera(1,true);canvas.focus({preventScroll:true});
 }
 function gameOver(){
  if(roundDone)return;roundDone=true;charge=null;hints.visible=false;
  const record=score>best;
  if(record){best=score;try{localStorage.setItem('urban-playground-best',String(best))}catch{}}
  $('total').textContent=score+(score===1?' punto':' punti');
  $('resultText').textContent=baskets+' canestri su '+attempts+' tiri. '+(record?'Nuovo record!':'Record: '+best+' punti.');
  if(settings.open)settings.close();
  $('options').setAttribute('aria-expanded','false');
  results.showModal();hud();
 }
 const currentPower=()=>charge?(charge.lockedPower??powerAt(wall-charge.start)):0;
 function choose(i){
  if(mode==='contest'||charge)return;movement.clear();
  station=((i%5)+5)%5;[moveX,moveZ]=STATIONS[station];target=0;if(isVenice())faceHoop();dribbleWeight=0;ax=ay=0;sound('move',2);hud();
 }
 function start(source,p=null){
  if(intro||editing||orbit||settings.open||results.open||roundDone||roundEndAt||charge||dynamic||countdown>0||resetAt>wall)return;
  wakeAudio();charge={source,start:performance.now(),x:p?.clientX??0,y:p?.clientY??0};
  if(isVenice()){charge.yaw=cameraYaw;charge.pitch=cameraPitch;}
  if(isVenice()&&dribbleWeight>.2){
   const d=dribblePose(dribbleClock);
   // Finish a free bounce before bringing the ball into the shooting pocket.
   if(d.touch<.68&&d.t>.078)charge.poseStart=charge.start+1000*(DRIBBLE_BEAT-d.t);
  }
  ax=ay=0;
 }
 function fire(source){
  if(!charge||charge.source!==source)return;
  wall=performance.now();
  const power=charge.flick??currentPower();
  if(isVenice()){
   if(charge.until)return;
   charge.lockedPower=power;charge.until=Math.max((charge.poseStart??charge.start)+662,wall+112);
   return;
  }
  release(power);
 }
 function release(power){
  dynamic=makeShot(power);
  releasePoint.set(dynamic.p.x,dynamic.p.y,dynamic.p.z);
  releaseAt=wall;charge=null;
  shotBonus=mode==='contest'&&taken===4;
  (shotBonus?activeBonus:active).quaternion.copy((shotBonus?heldBonus:held).quaternion);
  attempts++;
  if(mode==='contest')racks[station][taken].visible=false;
  resetAt=wall+2000;

  bar.style.transform='scaleX('+clamp((power-.24)/.76,0,1)+')';
  readout.textContent=String(Math.round(power*100)).padStart(2,'0');
  sound('shot',3.2);
 }
 let p1=null,lookDrag=null,touchLook=null;
 function capture(e){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}
 canvas.addEventListener('pointerdown',e=>{
  if(p1!==null||intro)return;
  if(e.button!==0&&e.button!==2)return; e.preventDefault();canvas.focus({preventScroll:true});p1=e.pointerId;capture(e);
  if(isVenice()&&!orbit&&!editing&&mode==='practice'&&!charge&&(e.button===2||e.pointerType==='touch')){
   lookDrag={x:e.clientX,y:e.clientY};
   touchLook=e.pointerType==='touch'?{x:e.clientX,y:e.clientY,moved:false}:null;
   return;
  }
  if(editing||orbit||(e.button===2&&mode==='practice'&&!isVenice())){if(!orbit&&!editing){orbit=true;azimuth=Math.atan2(...place());hud()}orbitDrag={x:e.clientX,y:e.clientY};return;}
  if(e.button===0)start('canvas',e);
 });
 canvas.addEventListener('pointermove',e=>{
  if(p1!==e.pointerId){
   if(p1===null&&e.pointerType==='mouse'&&isVenice()&&mode==='practice'&&movement.size&&!charge&&!orbit&&!settings.open&&!results.open&&!editing){
    moveHead(head,e.movementX||0,e.movementY||0);
   }
   return;
  }
  if(lookDrag){
   if(touchLook&&!touchLook.moved){
    if(Math.hypot(e.clientX-touchLook.x,e.clientY-touchLook.y)<7)return;
    touchLook.moved=true;
   }
   moveHead(head,e.clientX-lookDrag.x,e.clientY-lookDrag.y);
   lookDrag={x:e.clientX,y:e.clientY};return;
  }
  if(editing&&orbitDrag){rotateEditor(e.clientX-orbitDrag.x,e.clientY-orbitDrag.y);orbitDrag={x:e.clientX,y:e.clientY};}
  else if(orbitDrag){azimuth-=(e.clientX-orbitDrag.x)*.006;elevation=clamp(elevation+(e.clientY-orbitDrag.y)*.009,-1.15,6.35);orbitDrag={x:e.clientX,y:e.clientY};}
  else if(charge?.source==='canvas'&&!charge.until){
   const relative=Math.max(60,canvas.clientHeight*.16);
   ax=clamp((e.clientX-charge.x)/relative,-1.6,1.6);
   const lift=charge.y-e.clientY;
   if(lift>relative*.25){charge.flick=clamp(.24+lift/(relative*1.72),.24,1);ay=0;}
   else{charge.flick=undefined;ay=clamp(lift/relative,-1.4,1.4);}
  }
 });
 canvas.addEventListener('pointerup',e=>{
  if(p1!==e.pointerId)return;
  const tap=touchLook&&!touchLook.moved;p1=null;orbitDrag=lookDrag=touchLook=null;
  if(tap)start('canvas',e);
  fire('canvas');
 });
 canvas.addEventListener('pointercancel',()=>{p1=null;orbitDrag=lookDrag=touchLook=null;if(charge?.source==='canvas')charge=null;});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('wheel',e=>{
  if(intro||editing||settings.open||results.open||roundDone)return;
  e.preventDefault();
  if(orbit){zoom=clamp(zoom+e.deltaY*.01,3.8,13);return;}
  if(dynamic)return;
  wheelTarget+=scrollBallDelta(e.deltaY,e.deltaMode,canvas.clientHeight);
  if(Math.abs(wheelPitch)>Math.PI*8){
   const wrap=Math.trunc(wheelPitch/(2*Math.PI))*2*Math.PI;
   wheelPitch-=wrap;wheelTarget-=wrap;
  }
 },{passive:false});
 function walk(dx,dz){
  const next=practiceMove(moveX,moveZ,dx,dz,isVenice());
  const travel=Math.hypot(next.x-moveX,next.z-moveZ);
  moveX=next.x;moveZ=next.z;paintPosition();return travel;
 }
 for(const button of $('movementPad').querySelectorAll('button')){
  const key=button.dataset.step;
  button.addEventListener('pointerdown',e=>{
   if(mode!=='practice'||orbit||editing||intro)return;
   e.preventDefault();capture(e);moveStart(key);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(name,()=>movement.delete(key));
 }
 $('shoot').addEventListener('pointerdown',e=>{if(e.button===0){e.preventDefault();capture(e);start('button');}});
 $('shoot').addEventListener('pointerup',()=>fire('button'));
 $('shoot').addEventListener('pointercancel',()=>{if(charge?.source==='button')charge=null;});
 $('shoot').addEventListener('click',e=>{if(!e.detail&&charge?.source==='keyboard')fire('keyboard');});
 function turn(){
  if(mode==='contest'&&!roundDone)return;
  if(charge)charge=null;movement.clear();orbit=!orbit;
  if(orbit){azimuth=Math.atan2(...place());elevation=0;}
  hud();
 }
 addEventListener('keydown',e=>{
  if(intro||editing||settings.open||results.open||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof HTMLSelectElement)return;
  if(mode==='practice'&&['KeyW','KeyA','KeyS','KeyD'].includes(e.code)){moveStart(e.code);e.preventDefault();return;}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)start('keyboard');}
  else if(e.key==='o'||e.key==='O'){if(!e.repeat)turn();}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();if(charge)ax=clamp(ax+(e.key==='ArrowLeft'?-.13:.13),-1.6,1.6);
   else if(orbit)azimuth+=(e.key==='ArrowLeft'?-.17:.17);
   else if(isVenice()&&mode==='practice')moveHead(head,e.key==='ArrowLeft'?-28:28,0);
   else if(!e.repeat)choose(station+(e.key==='ArrowLeft'?-1:1));
  } else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  if(charge){e.preventDefault();ay=clamp(ay+(e.key==='ArrowUp'?.12:-.12),-1.4,1.4);}
  else if(isVenice()&&mode==='practice'&&!orbit){e.preventDefault();moveHead(head,0,e.key==='ArrowUp'?-26:26);}
 }
 });
 addEventListener('keyup',e=>{movement.delete(e.code);if(e.code==='Space'&&charge?.source==='keyboard'){e.preventDefault();fire('keyboard')}});
 window.addEventListener('blur',()=>{movement.clear();charge=null;p1=null;orbitDrag=lookDrag=touchLook=null;});
 $('previous').onclick=()=>choose(station-1);$('next').onclick=()=>choose(station+1);$('orbit').onclick=turn;
 $('options').onclick=()=>{movement.clear();charge=null;settings.showModal();$('options').setAttribute('aria-expanded','true');};
 $('close').onclick=()=>settings.close();
 settings.addEventListener('close',()=>$('options').setAttribute('aria-expanded','false'));
 settings.addEventListener('click',e=>{if(e.target===settings){const b=settings.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)settings.close();}});
 $('practice').onclick=()=>reset('practice');$('contest').onclick=()=>reset('contest');$('again').onclick=()=>reset('contest');$('free').onclick=()=>reset('practice');
 results.addEventListener('cancel',e=>{e.preventDefault();reset('practice');});
 $('introPlay').onclick=()=>reset('contest');$('introPractice').onclick=()=>reset('practice');
 $('introVenice').onclick=()=>{changeVenue('venice');reset('practice');};
 $('venue').onchange=e=>{changeVenue(e.target.value);reset(mode);};
 $('editBall').onclick=()=>{
  settings.close();charge=null;movement.clear();editing=true;$('editor').hidden=false;game.classList.add('editing');editPose.identity();w.editBall.quaternion.identity();editAutoAfter=performance.now()+550;canvas.setAttribute('aria-label','Ruota il pallone trascinando in ogni direzione o usando le frecce.');resize();$('editorClose').focus();
 };
 function leaveEdit(){editing=false;orbitDrag=null;p1=null;$('editor').hidden=true;game.classList.remove('editing');canvas.setAttribute('aria-label',gameCanvasLabel);$('options').focus();}
 $('editorClose').onclick=leaveEdit;
 addEventListener('keydown',e=>{
  if(!editing)return;
  if(e.key==='Escape'){leaveEdit();return;}
  if(e.target!==canvas)return;
  const n=19;
  switch(e.key){
   case 'ArrowLeft': rotateEditor(-n,0);break;
   case 'ArrowRight': rotateEditor(n,0);break;
   case 'ArrowUp': rotateEditor(0,-n);break;
   case 'ArrowDown': rotateEditor(0,n);break;
   default:return;
  }
  e.preventDefault();
 });
 for(const [id,prop,numeric] of [['customBall','color',false],['editBackground','background',false],['detail','detail',true],['roughness','rough',true],['metallness','metal',true]]){
  $(id).oninput=e=>w.materialEdit(prop,numeric?Number(e.target.value)/100:e.target.value);
 }
 $('daylight').oninput=e=>w.daylight(Number(e.target.value)/100);
 $('city').onchange=e=>w.city(e.target.checked);
 $('weather').onchange=e=>w.weather(e.target.value);$('surface').onchange=e=>w.surface(e.target.value);$('ballColor').onchange=e=>w.ballColor(e.target.value);$('sound').onchange=wakeAudio;
 function resize(){
  let width=canvas.clientWidth,height=Math.max(1,canvas.clientHeight);
  camera.aspect=width/height;
  camera.fov=camera.aspect<.82?64:53;
  w.ballCamera.aspect=camera.aspect;w.ballCamera.updateProjectionMatrix();
  camera.updateProjectionMatrix();hints.setViewport(width,height);renderer.setSize(width,height,false);
 }
 window.addEventListener('resize',resize,{passive:true});resize();
 function setCamera(dt,instant=false){
  const [x,z]=place(),d=Math.hypot(x,z);
  const k=instant||reduced?1:1-Math.exp(-7.3*dt);
  const beach=isVenice(),free=beach&&mode==='practice'&&!orbit;
  if(beach){
   const wanted=free?(charge?.yaw??head.yaw):Math.atan2(-x,-z),delta=wanted-cameraYaw;
   cameraYaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*(instant||reduced?1:1-Math.exp(-16*dt));
   cameraPitch+=( (free?(charge?.pitch??head.pitch):.064)-cameraPitch)*(instant||reduced?1:1-Math.exp(-18*dt));
   forward.set(Math.sin(cameraYaw),Math.cos(cameraYaw));
  }else if(d>.46)forward.set(-x/d,-z/d);
  const fx=forward.x,fz=forward.y;
  if(orbit){
   if(beach){const dd=zoom*1.91,a=azimuth+.64;eye.set(Math.sin(a)*dd,5.25+elevation+dd*.52,VENICE_RETURN_Z/2+Math.cos(a)*dd);look.set(0,.35,VENICE_RETURN_Z/2);}
   else{eye.set(Math.sin(azimuth)*zoom,2.45+elevation,Math.cos(azimuth)*zoom);look.copy(center);look.y=1.6;}
  }else if(beach){
   const dist=Math.min(d,Math.hypot(x,z-VENICE_RETURN_Z)),reach=Math.min(.790,Math.max(0,dist-.60));
   eye.set(x+fx*reach+fz*.028,1.75,z+fz*reach-fx*.028);
   const elapsed=dynamic?Math.max(0,(wall-releaseAt)/1000):-1;
   const lift=shotGazeOffset({beach:true,reduced,charging:!!charge,lift:loadProgress(),drive:driveProgress(),elapsed});
   const pitch=cameraPitch+lift*.110;
   camera.position.lerp(eye,k);
   // Uncouple yaw and pitch from the selected target and shot origin.
   // Crossing midfield changes neither the camera heading nor elevation.
   look.set(camera.position.x+fx*9,camera.position.y+Math.tan(pitch)*9,camera.position.z+fz*9);
   camera.lookAt(look);hit.copy(look);
   const lens=(camera.aspect<.82?64:53)+(charge?0:camera.aspect<.82?5:10)*ramp(0,1,dribbleWeight);
   if(lens!==camera.fov){camera.fov=lens;camera.updateProjectionMatrix();}
   return;
  }else{
   const side=camera.aspect<.8?.08:.21;
   eye.set(x-fx*.46+fz*side,1.89,z-fz*.46-fx*side);
   const depth=Math.max(.78,d),y=2.34+.62*(1-clamp(d/3,0,1));
   look.set(x+fx*depth,y,z+fz*depth);
  }
  camera.position.lerp(eye,k);hit.lerp(look,k);camera.lookAt(hit);
  const lens=camera.aspect<.82?64:53;if(lens!==camera.fov){camera.fov=lens;camera.updateProjectionMatrix();}
 }
 function rotateBall(mesh,ball,dt){
  const w=ball.w,length=Math.hypot(w.x,w.y,w.z);
  if(length<.0001)return;
  rollAxis.set(w.x/length,w.y/length,w.z/length);
  ballTurn.setFromAxisAngle(rollAxis,dt*length);
  mesh.quaternion.premultiply(ballTurn).normalize();
 }
 const looseContact={
  rim:strength=>sound('rim',strength),
  floor:strength=>{if(wall-lastBounce>145){lastBounce=wall;sound('floor',strength);}}
 };
 const liveContact={...looseContact,
  basket:()=>{
   const p=mode==='contest'?(shotBonus?2:1):3;
   score+=p;baskets++;
   message('CANESTRO  +'+p);sound('basket',4);hud();
  },
  miss:()=>message('FUORI',680)
 };
 function keepRolling(ball,source,bonus){
  if(ball.sleeping||Math.abs(ball.p.x)>17||Math.abs(ball.p.z-(isVenice()?10:5))>(isVenice()?26:20))return;
  let index=loosePool.findIndex(item=>item.bonus===bonus);
  let item=index>=0?loosePool.splice(index,1)[0]:null;
  if(!item){item={mesh:source.clone(),bonus};scene.add(item.mesh);}
  item.mesh.position.set(ball.p.x,ball.p.y,ball.p.z);
  item.mesh.quaternion.copy(source.quaternion);item.mesh.visible=true;
  item.ball=ball;item.until=ball.age+2.9;
  looseBalls.push(item);
  if(looseBalls.length>5){
   const old=looseBalls.shift();old.mesh.visible=false;loosePool.push(old);
  }
 }
 let raf=0,lastPaint=0,lastHz=0,frames=0;
 function frame(now){
  raf=requestAnimationFrame(frame);
  const realDt=Math.max(0,(now-wall)/1000);
  const dt=Math.min(.05,realDt);
  wall=now;seconds+=dt;frames++;
  const inDialog=settings.open||results.open||editing;
  if(feedbackEnd&&wall>=feedbackEnd){feedbackEnd=0;$('feedback').textContent='';}
  if(mode==='contest'&&!roundDone&&!inDialog){
   if(countdown>0){
    const was=Math.ceil(countdown);countdown=Math.max(0,countdown-realDt);const next=Math.ceil(countdown);
    if(was!==next||!$('feedback').textContent){message(next===0?'VIA!':String(next),750);if(was!==next)sound('tick',next===0?4:2);}
   }else if(!roundEndAt){
    timeLeft=Math.max(0,timeLeft-realDt);
    if(timeLeft===0){roundEndAt=wall+(dynamic&&!dynamic.resolved?1300:0);charge=null;}
   }
   if(roundEndAt&&wall>=roundEndAt)gameOver();
   paintClock();
  }
  if(charge?.until&&now>=charge.until)release(charge.lockedPower);
  if(charge){
   const p=charge.lockedPower??charge.flick??currentPower(), n=String(Math.round(p*100)).padStart(2,'0');
   bar.style.transform='scaleX('+clamp((p-.24)/.76,0,1)+')';if(readout.textContent!==n)readout.textContent=n;
   if(!isVenice()||loadProgress()>.25)hints.setShot(makeShot(p,true));else hints.visible=false;
  }else hints.visible=false;
  if((dynamic||looseBalls.length)&&!inDialog){
   acc+=dt;
   while(acc>=fixedDt){
    if(dynamic){
     rotateBall(shotBonus?activeBonus:active,dynamic,fixedDt);
     step(dynamic,fixedDt,liveContact);
    }
    for(const item of looseBalls){
     if(!item.ball.sleeping){rotateBall(item.mesh,item.ball,fixedDt);step(item.ball,fixedDt,looseContact);}
     else item.ball.age+=fixedDt;
    }
    acc-=fixedDt;
   }
   for(let i=looseBalls.length-1;i>=0;i--){
    const item=looseBalls[i],b=item.ball;
    item.mesh.position.set(b.p.x,b.p.y,b.p.z);
    if(b.age>Math.max(7,item.until)||Math.abs(b.p.x)>20||Math.abs(b.p.z-(isVenice()?10:5))>(isVenice()?28:23)){
     item.mesh.visible=false;loosePool.push(item);looseBalls.splice(i,1);
    }
   }
   if(dynamic&&(dynamic.age>3.74||(dynamic.age>1.82&&dynamic.resolved))){
    keepRolling(dynamic,shotBonus?activeBonus:active,shotBonus);
    dynamic=null;resetAt=0;
    if(mode==='contest'&&!roundDone){
     taken++;
     if(taken===5){taken=0;if(station===4)roundEndAt=wall+160;else {station++;ax=ay=0;message('POSTAZIONE '+(station+1),900);sound('move',2);}}
    }
    hud();if(!charge){bar.style.transform='scaleX(0)';readout.textContent='00';}
   }
  }else if(!dynamic&&!looseBalls.length)acc=0;
  let travel=0;
  if(mode==='practice'&&movement.size&&!inDialog&&!charge&&!orbit&&!intro&&(!isVenice()||!dynamic)){
   const f=Number(movement.has('KeyW'))-Number(movement.has('KeyS'));
   const h=Number(movement.has('KeyD'))-Number(movement.has('KeyA'));
   const distance=dt*3.8/Math.max(1,Math.hypot(f,h));
   const x=isVenice()?Math.sin(head.yaw):moveBasis.x,z=isVenice()?Math.cos(head.yaw):moveBasis.y;
   travel=walk((x*f-z*h)*distance,(z*f+x*h)*distance);
  }
  const bouncing=travel>.0001&&!dynamic&&!roundDone;
  if(!charge&&!dynamic)target=courtTarget(moveZ,isVenice()&&mode==='practice',target);
  let finishBounce=false;
  if(bouncing){
   if(dribbleWeight<.001){dribbleClock=0;lastDribbleBeat=-1;}
   dribbleClock+=dt;gait+=travel*8.15;
   dribbleWeight=Math.min(1,dribbleWeight+dt*5.0);dribbleFinishing=true;
  }else if(!dynamic&&!orbit&&!inDialog&&dribbleFinishing&&dribbleWeight>.2){
   const now=dribblePose(dribbleClock),canGather=now.touch>.70||now.t<.069;
   if(canGather&&!(charge?.poseStart>wall))dribbleFinishing=false;
   else{
    dribbleClock+=Math.min(dt,Math.max(0,DRIBBLE_BEAT-now.t-.00001));
    finishBounce=true;
   }
  }else dribbleFinishing=false;
  if(!bouncing&&!finishBounce)dribbleWeight=Math.max(0,dribbleWeight-dt*(charge?7.8:4.7));
  setCamera(dt);
  const o=origin(), toward=right.set(-forward.y,0,forward.x);
  ballAt.set(o.x,o.y,o.z);
  const carry=isVenice()&&!dynamic?(1-ramp(0,.40,loadProgress())):0;
  if(carry){
   carryPoint.set(camera.position.x+forward.x*.86+toward.x*.36,1.10,camera.position.z+forward.y*.86+toward.z*.36);
   ballAt.lerp(carryPoint,carry);
  }
  if(!reduced&&!charge)ballAt.y+=Math.sin(seconds*2.5)*.012*(1-dribbleWeight);
  if(dribbleWeight>0){
   const d=dribblePose(dribbleClock),phase=Math.floor((dribbleClock-.370)/DRIBBLE_BEAT);
   if((bouncing||finishBounce)&&phase>=0&&phase!==lastDribbleBeat){lastDribbleBeat=phase;sound('floor',3.3);}
   const x=camera.position.x,z=camera.position.z;
   const sway=.04*Math.sin(dribbleClock/DRIBBLE_BEAT*Math.PI*2);
   camera.getWorldDirection(gaze);
   const depth=dribbleDepth(d.y,camera.position.y,Math.asin(gaze.y),camera.fov);
   const side=.57+sway;
   dribbleDraw.set(x+gaze.x*depth+toward.x*side,d.y,z+gaze.z*depth+toward.z*side);
   if(bouncing||finishBounce||!charge)lastDribblePosition.copy(dribbleDraw);
   const blend=ramp(0,1,dribbleWeight);
   ballAt.lerp(lastDribblePosition,blend);
   dribbleRig.weight=ramp(0,1,dribbleWeight);dribbleRig.touch=d.touch;dribbleRig.swing=Math.sin(gait);
  }else{dribbleRig.weight=0;dribbleRig.touch=1;dribbleRig.swing=0;}
  if(carry>dribbleRig.weight)dribbleRig.weight=carry;
  held.visible=!dynamic&&!orbit&&!roundDone&&!(mode==='contest'&&taken===4);
  heldBonus.visible=!dynamic&&!orbit&&!roundDone&&mode==='contest'&&taken===4;
  if(held.visible||heldBonus.visible){
   const inHand=held.visible?held:heldBonus;
   wheelPitch+=(wheelTarget-wheelPitch)*(reduced?1:1-Math.exp(-22*dt));
   inHand.position.copy(ballAt);
   inHand.rotation.set(.16+.48*dribbleWeight*dribbleClock,.3+seconds*.045,-.42+.18*dribbleWeight*Math.sin(gait));
   manualAxis.copy(toward);
   manualTurn.setFromAxisAngle(manualAxis,wheelPitch);
   inHand.quaternion.premultiply(manualTurn);
   inHand.scale.setScalar(1+.05*(1-dribbleWeight));
  }
  if(isVenice()){
   camera.updateMatrixWorld(true);
   armBall.copy(dynamic?releasePoint:ballAt);
   camera.worldToLocal(armBall);
   const elapsed=dynamic?Math.max(0,(wall-releaseAt)/1000):-1;
   let movingBall=null;
   if(dynamic&&elapsed<.215){
    projectileLocal.set(dynamic.p.x,dynamic.p.y,dynamic.p.z);camera.worldToLocal(projectileLocal);movingBall=projectileLocal;
   }
   w.arms.update(armBall,dynamic?1:loadProgress(),elapsed,dt,!intro&&!orbit&&!inDialog&&!roundDone,reduced,camera.aspect,dynamic?1:driveProgress(),dribbleRig.weight>.001&&!dynamic?dribbleRig:null,movingBall);
   w.venice.update(reduced?0:seconds);
  } else w.arms.root.visible=false;
  const mesh=shotBonus?activeBonus:active;active.visible=!!dynamic&&!shotBonus;activeBonus.visible=!!dynamic&&shotBonus;
  shadow.visible=!!dynamic;
  if(dynamic||dribbleWeight>.075&&!orbit&&!intro){
   const p=dynamic?dynamic.p:ballAt;
   shadow.visible=true;if(dynamic)mesh.position.set(p.x,p.y,p.z);
   shadow.position.x=p.x;shadow.position.z=p.z;
   shadow.material.opacity=clamp(1-p.y*.42,.10,.9)*(dynamic?1:dribbleWeight);
   shadow.scale.setScalar(1+p.y*.26);
  }
  if(!inDialog){net.update(dt,dynamic,looseBalls);if(isVenice())w.secondNet?.update(dt,dynamic,looseBalls);}
  if(!reduced)for(let i=0;i<w.mist.length;i++){const s=w.mist[i];s.position.x=s.userData.x+Math.sin(seconds*.23+i)*.37;}
  w.rain.material.uniforms.time.value=reduced?0:seconds;
  // Bound GPU work after repeated heavy frames; keep native antialiasing and full use of WebGL.
  if(frames===110&&!document.hidden){
   frames=0;const rate=1/Math.max(.0001,(now-lastHz)/110);lastHz=now;
   const p=renderer.getPixelRatio();if(rate<43&&p>1.1){renderer.setPixelRatio(Math.max(1,p-.17));resize();}
  }
  if(!lull||now-lastPaint>250){
   if(editing){
    const e=editControl();
    if(e.spin&&!reduced&&!orbitDrag&&now>=editAutoAfter){
     editTurn.setFromAxisAngle(worldUp,dt*.40);
     editPose.premultiply(editTurn).normalize();
    }
    w.editBall.quaternion.slerp(editPose,reduced?1:1-Math.exp(-22*dt));
    w.grounded.visible=e.bounce;w.editBall.position.y=e.bounce?Math.abs(Math.sin(seconds*4))*.58-.04:0;
    w.studioShadow.material.opacity=e.bounce?.84-w.editBall.position.y*.5:.94;
    renderer.render(w.editScene,w.ballCamera);
   }else renderer.render(scene,camera);
   lastPaint=now;
  }
 }
 function onVisibility(){lull=document.hidden;if(!lull){wall=performance.now();lastHz=wall;frames=0;}}
 document.addEventListener('visibilitychange',onVisibility);
 changeVenue(venueName);faceHoop();lastHz=wall;game.classList.add('opening');for(const r of rackModels)r.visible=false;hud();setCamera(1,true);renderer.shadowMap.needsUpdate=true;raf=requestAnimationFrame(frame);
}
