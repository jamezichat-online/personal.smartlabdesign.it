import {HOME,HOME_START,HOME_STATIONS,homeMove,homeFacadeX,homeGap} from './home-layout.js?v=home2';
import {createScene,T} from './scene.js?v=home2';
import {STATIONS, launch,step,powerAt,clamp,HOOP,scrollBallDelta,practiceMove,shotOrigin,fixedDt,R,courtTarget,VENICE_RETURN_Z,visibleBasket,launchForward} from './physics.js?v=home2';
import {pointsForBasket,threePointStations,courtPaint,beachPaint} from './court-paint.js?v=51';
import {createArcadeFx} from './arcade-fx.js?v=3';
import {initScoreboard,ticker} from './scoreboard.js?v=1';
import {dribblePose,DRIBBLE_BEAT,shootingHeight,ramp,shotGazeOffset,dribbleDepth,moveHead} from './shooting-motion.js?v=36';
const $=id=>document.getElementById(id);
const canvas=$('court'),settings=$('settings'),results=$('results');
let world;
try{world=createScene(canvas);}
catch(error){console.error(error);$('unsupported').hidden=false;document.querySelector('.hud').hidden=true;document.querySelector('footer').hidden=true;$('intro').hidden=true;
 if(new URLSearchParams(location.search).get('campo')==='home'){
  const f=$('homeFallback');f.querySelector('img').src='./home/plan.svg';f.hidden=false;
 }
}
if(world)boot(world);
function boot(w){
 const {scene,renderer,camera,racks,rackModels,held,heldBonus,active,activeBonus,shadow,net,hints}=w;
 const arcade=createArcadeFx(scene);
 initScoreboard();
 const hit=new T.Vector3(),eye=new T.Vector3(),look=new T.Vector3(),ballAt=new T.Vector3(),right=new T.Vector3();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const singleBasket=[0];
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
 let scoreRecordKey='urban-playground-best-v2';
 const game=$('game');
 const VENUES={urban:['CAMPO URBANO','CAMPO URBANO / 01'],venice:['VENICE BEACH','VENICE BEACH / 02'],brooklyn:['BROOKLYN BRIDGE PARK','BROOKLYN BRIDGE PARK / 03'],home:['HOME COURT','HOME COURT / 04']};
 let venueName=VENUES[new URLSearchParams(location.search).get('campo')]?new URLSearchParams(location.search).get('campo'):'urban';
 const armBall=new T.Vector3(),releasePoint=new T.Vector3(),projectileLocal=new T.Vector3(),carryPoint=new T.Vector3(),gaze=new T.Vector3(),dribbleDraw=new T.Vector3(),lastDribblePosition=new T.Vector3();
 const head={yaw:Math.PI,pitch:.052};let cameraPitch=head.pitch;
 let releaseAt=-Infinity,target=0,cameraYaw=Math.PI,dribbleWeight=0,dribbleClock=0,lastDribbleBeat=-1,gait=0,dribbleFinishing=false;
 const DRIBBLE_TILT=0,dribbleRig={weight:0,touch:0,swing:0,catchY:-.6,tilt:0},catchLocal=new T.Vector3();
 const isVenice=()=>venueName==='venice',isHome=()=>venueName==='home';
 const stations=()=>isHome()?HOME_STATIONS:threePointStations;
 const place=()=>mode==='contest'?stations()[station]:[moveX,moveZ];
 const editControl=()=>({bounce:$('previewBounce').checked,spin:$('previewRotate').checked});
 let station=3,mode='practice',score=0,attempts=0,baskets=0,taken=0,countdown=0,timeLeft=60,roundDone=false,best=0;
 try{best=Number(localStorage.getItem(scoreRecordKey))||0}catch{}
 let charge=null,dynamic=null,shotBonus=false,resetAt=0,acc=0,roundEndAt=0;
 const looseBalls=[],loosePool=[];
 let orbit=false, orbitDrag=null,azimuth=0,elevation=0,zoom=8.7,ax=0,ay=0;
 let wall=performance.now(),seconds=0,lull=false,feedbackEnd=0;
 // Camera trauma (game-feel): impacts add to it, it decays linearly, and the shake scales with trauma².
 let trauma=0;
 const addTrauma=amount=>{trauma=Math.min(1,trauma+amount);};
 // Arcade layer: presentation only. Points, physics and contest rules are untouched.
 let streak=0;
 // Running: Shift sprints in practice mode; runAmt eases the lateral and vertical stride sway in first person.
 let sprintHeld=false,runAmt=0,shownScore=0,scoreFxEnd=0,fovKick=0,hypeTimer=0;
 const hype=ms=>{const b=$('board');b.classList.add('hype');clearTimeout(hypeTimer);hypeTimer=setTimeout(()=>b.classList.remove('hype'),ms);};
 const punch=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);};
 const showStreak=()=>{$('streak').textContent=streak>=2?'SERIE ×'+streak:'';$('board').classList.toggle('fire',streak>=3);};
 // Big animated call-out in the middle of the screen; kind 'big' for long range and milestones.
 const banner=(text,kind)=>{const el=$('banner');el.textContent=text;el.dataset.kind=kind;punch(el,'show');};
 const readout=$('number'),bar=$('fill');
 let clockText='';
 function paintClock(){
  const t=mode==='contest'?(timeLeft>=60?'01:00':'00:'+String(Math.ceil(timeLeft)).padStart(2,'0')):'—';
  if(t!==clockText){clockText=t;$('time').textContent=t}
 }
 const center=new T.Vector3(0,2.14,0);
 // Real recorded SFX from the Venice Beach court diorama (CC0 Freesound, credits in index.html). No synthesis.
 let audio=null,lastBounce=0,master=null,clips=null,bounceVariant=0,nextAmbience=0;
 const CLIPS={bounce:2,rim:1,swish:1,cheer:1,gull:1,skate:1};
 function wakeAudio(){
  if(!$('sound').checked)return;
  try{
   if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.gain.value=.7;master.connect(audio.destination);}
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   clips??=Promise.all(Object.entries(CLIPS).map(async([k,n])=>[k,await Promise.all(Array.from({length:n},(_,i)=>
    fetch(`./sfx/${k}_${i}.mp3?v=36`).then(r=>r.arrayBuffer()).then(b=>audio.decodeAudioData(b))))]))
    .then(e=>{clips=Object.fromEntries(e);return clips;}).catch(()=>{clips=null;});
  }catch{}
 }
 function play(name,volume,speed=1,index=0,delay=0){
  if(!audio||audio.state!=='running'||!$('sound').checked||!clips||clips instanceof Promise)return;
  const buffer=clips[name]?.[index];if(!buffer)return;
  const src=audio.createBufferSource(),gain=audio.createGain();
  src.buffer=buffer;src.playbackRate.value=speed;gain.gain.value=volume;
  src.connect(gain);gain.connect(master);src.start(audio.currentTime+delay);
 }
 function sound(kind,strength=1){
  const v=clamp(strength/4,.15,1);
  if(kind==='floor'){bounceVariant^=1;play('bounce',.55+.45*v,(bounceVariant?.98:1.04)*(.97+Math.random()*.06),bounceVariant);}
  else if(kind==='rim')play('rim',.26+.4*v,.96+Math.random()*.08);
  else if(kind==='basket'){
   const clean=strength>=4;play('swish',clean?1.15:.7);
   if(isVenice())play('cheer',.42,1,0,clean?.29:.19);
  }
  // 'shot', 'move' and 'tick' were synthetic beeps: intentionally silent now.
 }

 // Synthesised arcade SFX layered on top of the recorded clips (impact, sparkle, air horn, rising chime).
 let noiseBuffer=null;
 const noiseBuf=()=>{if(!noiseBuffer){noiseBuffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);const d=noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return noiseBuffer;};
 function tone(type,f0,f1,t,dur,vol,attack=.006){
  const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);
  if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);
 }
 function hiss(t,dur,vol,f0,f1,type='bandpass',q=1){
  const s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();
  s.buffer=noiseBuf();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);
 }
 function arcadeSfx(kind,level=1){
  if(!audio||audio.state!=='running'||!$('sound').checked)return;
  const t=audio.currentTime+.01;
  if(kind==='rim'){
   // Metallic ring on the iron, scaled by how hard the ball hit it.
   const v=clamp(level/4,.1,1);tone('sine',1750+Math.random()*180,1500,t,.22,.05+.08*v);tone('triangle',2630,2400,t,.14,.03*v);
  }else if(kind==='make'){
   // Pop, short zap and a chime that climbs with the streak.
   tone('sine',180,60,t,.2,.34);hiss(t,.18,.16,900,5200);
   const base=660*Math.pow(1.0595,Math.min(level,10)*2);
   tone('triangle',base,base,t+.04,.18,.14);tone('triangle',base*1.5,base*1.5,t+.12,.22,.12);
   for(let i=0;i<5;i++)tone('sine',3000+Math.random()*3500,2000,t+.03+i*.04,.12,.04);
  }else if(kind==='long'){
   // Explosion: sub boom, noise crack, rising whoosh, air horn, sparkle rain and a victory arpeggio.
   tone('sine',140,28,t,.9,.7);tone('sawtooth',90,30,t,.5,.22);
   hiss(t,.7,.5,2600,120,'lowpass',.7);hiss(t,.45,.26,400,7000);
   const horn=(f,vol)=>{const o1=audio.createOscillator(),o2=audio.createOscillator(),lp=audio.createBiquadFilter(),g=audio.createGain();
    o1.type=o2.type='sawtooth';o1.frequency.value=f;o2.frequency.value=f*1.012;lp.type='lowpass';lp.frequency.value=1500;
    g.gain.setValueAtTime(.0001,t+.12);g.gain.exponentialRampToValueAtTime(vol,t+.16);g.gain.setValueAtTime(vol,t+.62);g.gain.exponentialRampToValueAtTime(.0001,t+.95);
    o1.connect(lp);o2.connect(lp);lp.connect(g);g.connect(master);o1.start(t+.12);o2.start(t+.12);o1.stop(t+1);o2.stop(t+1);};
   horn(233,.2);horn(349,.14);
   [523,659,784,1047,1319].forEach((f,i)=>tone('square',f,f,t+.18+i*.075,.2,.07));
   for(let i=0;i<16;i++)tone('sine',2500+Math.random()*4500,1800,t+.1+i*.045,.14,.035);
  }
 }
 // Venice ambience: an occasional gull or a skater rolling by, like the diorama.
 function ambience(){
  if(!isVenice()||!audio||audio.state!=='running')return;
  if(!nextAmbience){nextAmbience=wall+6000+Math.random()*8000;return;}
  if(wall<nextAmbience)return;
  nextAmbience=wall+11000+Math.random()*16000;
  if(Math.random()<.6)play('gull',.5+Math.random()*.25,.94+Math.random()*.12);else play('skate',.24,.84);
 }
 function loadProgress(){return charge?ramp(.025,.55,(wall-(charge.poseStart??charge.start))/1000):0;}
 function driveProgress(){return charge?.until?ramp(charge.until-112,charge.until,wall):0;}
 function origin(finalPose=false){
  const [x,z]=place();
  const drive=finalPose?1:driveProgress(),lift=finalPose?1:loadProgress();
  const yaw=charge?.yaw??cameraYaw,fx=Math.sin(yaw),fz=Math.cos(yaw);
  const length=isVenice()?Math.min(Math.hypot(x,z),Math.hypot(x,z-VENICE_RETURN_Z)):Math.hypot(x,z);
  const eyeReach=Math.min(.790,Math.max(0,length-.60)),depth=eyeReach+.488+.052*drive;
  return {x:x+fx*depth-fz*.085,y:shootingHeight(lift,drive),z:z+fz*depth+fx*.085};
 }
 function makeShot(power,predict=false){
  const o=origin(predict);
  // First person on both courts: a shot aimed away from every basket flies where you look.
  const basket=mode==='contest'?0:visibleBasket(o.x,o.z,charge?.yaw??cameraYaw,isVenice()?undefined:[0]);
  const ball=basket===null?launchForward(o,power,(charge?.yaw??cameraYaw)-ax*.18,(charge?.pitch??cameraPitch)+ay*.18):launch(o,power,ax,ay,basket);
  ball.openCourt=venueName!=='urban';ball.twin=isVenice();ball.homeCourt=isHome();return ball;
 }
 function faceHoop(){
  const [x,z]=place();head.yaw=Math.atan2(-x,target-z);head.pitch=.052;
  cameraYaw=head.yaw;cameraPitch=head.pitch;
 }
 function changeVenue(name){
  const wasHome=isHome();
  venueName=VENUES[name]?name:'urban';w.venue(venueName);
  if(wasHome&&!isHome()&&oldTime!==null){offset=oldTime;oldTime=null;targetMin=null;applyTime(true);syncLive();}
  resetQualityWindow();
  scoreRecordKey=isHome()?'home-court-best-v1':'urban-playground-best-v2';try{best=Number(localStorage.getItem(scoreRecordKey))||0}catch{best=0;}
  $('contest').querySelector('strong').textContent=isHome()?'Sfida Home Court':'Gara da tre';
  $('venue').value=venueName;$('venueName').textContent=VENUES[venueName][0];
  $('venueLabel').textContent=VENUES[venueName][1];
  $('weather').value='clear';$('surface').value=isVenice()?'graphite':venueName==='brooklyn'?'clay':'blue';
  document.title=isHome()?'Playground 3D · Home Court':'Playground 3D · '+VENUES[venueName][0].toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
  $('surface').disabled=isHome();
  $('city').disabled=venueName!=='urban';game.dataset.venue=venueName;
  if(isHome()&&oldTime===null){oldTime=offset;stageHomeTime();}
  for(const b of document.querySelectorAll('#courts button'))b.setAttribute('aria-pressed',String(b.dataset.court===venueName));
 }

 function message(text,duration=1100){$('feedback').textContent=text;feedbackEnd=wall+duration}
 function hud(){
  paintPosition();
  paintClock();
  $('modeName').textContent=mode==='contest'?(isHome()?'SFIDA HOME COURT':'GARA DA TRE'):'ALLENAMENTO';
  $('practice').setAttribute('aria-pressed',mode==='practice');$('contest').setAttribute('aria-pressed',mode==='contest');
  $('previous').disabled=$('next').disabled=mode==='contest';
  $('orbit').setAttribute('aria-pressed',String(orbit));$('orbit').disabled=mode==='contest'&&!roundDone;
  $('shoot').disabled=orbit||roundDone;
  const practicing=mode==='practice'&&!intro;
  game.classList.toggle('freewalk',practicing&&!orbit);
 }
 function paintPosition(){
  const initial=isHome()?HOME_STATIONS[station]:STATIONS[station];
  const text=mode==='practice'&&Math.hypot(moveX-initial[0],moveZ-initial[1])>.10?'LIBERO':(station+1)+' / 5';
  if($('rack').textContent!==text)$('rack').textContent=text;
 }
 function reset(m){
  intro=false;$('intro').hidden=true;game.classList.remove('opening');movement.clear();
  for(const item of looseBalls){item.mesh.visible=false;loosePool.push(item);}
  looseBalls.length=0;acc=0;net.reset();w.arms.reset();releaseAt=-Infinity;
  if(results.open)results.close();if(settings.open)settings.close();$('options').setAttribute('aria-expanded','false');
  wakeAudio();mode=m;score=attempts=baskets=taken=streak=0;shownScore=0;$('score').textContent='0';$('scoreCell').classList.remove('long');showStreak();station=m==='contest'?0:3;[moveX,moveZ]=m!=='practice'?stations()[station]:isHome()?HOME_START:isVenice()?[-.75,7.95]:venueName==='brooklyn'?[0,7.4]:STATIONS[station];timeLeft=60;roundDone=false;roundEndAt=0;dynamic=null;charge=null;orbit=false;ax=ay=0;countdown=mode==='contest'?2.8:0;resetAt=0;wheelTarget=wheelPitch=0;readout.textContent='00';bar.style.transform='scaleX(0)';
  for(const rack of racks)for(const model of rack)model.visible=true;
  for(const rack of rackModels)rack.visible=(mode==='contest'&&!isHome());renderer.shadowMap.needsUpdate=true;
  if(mode==='contest')message('PRONTI?',850);else message('ALLENAMENTO');
  hud();target=courtTarget(moveZ,isVenice());faceHoop();
  dribbleClock=dribbleWeight=gait=0;lastDribbleBeat=-1;dribbleFinishing=false;w.secondNet?.reset();
  setCamera(1,true);canvas.focus({preventScroll:true});
 }
 function gameOver(){
  if(roundDone)return;roundDone=true;charge=null;hints.visible=false;
  const record=score>best;
  if(record){best=score;try{localStorage.setItem(scoreRecordKey,String(best))}catch{}}
  $('total').textContent=score+(score===1?' punto':' punti');
  $('resultText').textContent=baskets+' canestri su '+attempts+' tiri. '+(record?'Nuovo record!':'Record: '+best+' punti.');
  if(settings.open)settings.close();
  $('options').setAttribute('aria-expanded','false');
  results.showModal();hud();
 }
 const currentPower=()=>charge?(charge.lockedPower??powerAt(wall-charge.start)):0;
 function choose(i){
  if(mode==='contest'||charge)return;movement.clear();
  station=((i%5)+5)%5;[moveX,moveZ]=(isHome()?HOME_STATIONS:STATIONS)[station];target=0;faceHoop();dribbleWeight=0;ax=ay=0;if(isHome()&&station===4)message('FONDO DEL VIALETTO',1400);sound('move',2);hud();
 }
 function start(source,p=null){
  if(intro||editing||orbit||settings.open||results.open||roundDone||roundEndAt||charge||dynamic||countdown>0||resetAt>wall)return;
  wakeAudio();charge={source,start:performance.now(),x:p?.clientX??0,y:p?.clientY??0};
  charge.yaw=cameraYaw;charge.pitch=cameraPitch;
  if(dribbleWeight>.2){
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
  {
   if(charge.until)return;
   charge.lockedPower=power;charge.until=Math.max((charge.poseStart??charge.start)+662,wall+112);
   return;
  }
  release(power);
 }
 function release(power){
  dynamic=makeShot(power);
  [dynamic.shooterX,dynamic.shooterZ]=place();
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
  if(e.button!==0&&e.button!==2)return; e.preventDefault();canvas.focus({preventScroll:true});
  if(e.pointerType==='mouse'&&freeLook()&&!locked()){try{const r=canvas.requestPointerLock();r?.catch?.(()=>{});}catch{}}
  p1=e.pointerId;capture(e);
  if(!orbit&&!editing&&mode==='practice'&&!charge&&(e.button===2||e.pointerType==='touch')){
   lookDrag={x:e.clientX,y:e.clientY};
   touchLook=e.pointerType==='touch'?{x:e.clientX,y:e.clientY,moved:false}:null;
   return;
  }
  if(editing||orbit||false){if(!orbit&&!editing){orbit=true;azimuth=Math.atan2(...place());hud()}orbitDrag={x:e.clientX,y:e.clientY};return;}
  if(e.button===0)start('canvas',e);
 });
 // Mouse: the reticle IS the cursor (native cursor hidden over the court); touch keeps it centred.
 // In Venice the mouse always drives the gaze (pointer lock, FPS style): the reticle stays
 // centred and is the only cursor. Elsewhere the reticle follows the free mouse.
 const reticle=document.querySelector('.reticle');
 const freeLook=()=>mode==='practice'&&!orbit&&!editing&&!intro&&!settings.open&&!results.open;
 const locked=()=>document.pointerLockElement===canvas;
 function centreReticle(){if(reticle){reticle.style.left='';reticle.style.top='';}}
 document.addEventListener('pointerlockchange',()=>{if(locked()){centreReticle();reticle?.classList.remove('away');}});
 canvas.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!reticle)return;
  if(freeLook()){centreReticle();reticle.classList.remove('away');return;}
  reticle.style.left=e.offsetX+'px';reticle.style.top=e.offsetY+'px';reticle.classList.remove('away');
 });
 canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&reticle&&p1===null)reticle.classList.add('away');});
 canvas.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&reticle)reticle.classList.remove('away');});
 canvas.addEventListener('pointermove',e=>{
  if(p1!==e.pointerId){
   if(p1===null&&e.pointerType==='mouse'&&freeLook()&&!charge){
    moveHead(head,e.movementX||0,e.movementY||0);
   }
   return;
  }
  if(lookDrag){
   if(touchLook&&!touchLook.moved){
    if(Math.hypot(e.clientX-touchLook.x,e.clientY-touchLook.y)<7)return;
    touchLook.moved=true;
   }
   if(locked())moveHead(head,e.movementX||0,e.movementY||0);else moveHead(head,e.clientX-lookDrag.x,e.clientY-lookDrag.y);
   lookDrag={x:e.clientX,y:e.clientY};return;
  }
  if(editing&&orbitDrag){rotateEditor(e.clientX-orbitDrag.x,e.clientY-orbitDrag.y);orbitDrag={x:e.clientX,y:e.clientY};}
  else if(orbitDrag){azimuth-=(e.clientX-orbitDrag.x)*.006;elevation=clamp(elevation+(e.clientY-orbitDrag.y)*.009,-1.15,6.35);orbitDrag={x:e.clientX,y:e.clientY};}
  else if(charge?.source==='canvas'&&!charge.until){
   const relative=Math.max(60,canvas.clientHeight*.16);
   // Pointer lock freezes clientX/Y: integrate raw movement instead.
   charge.dx=(charge.dx??0)+(locked()?e.movementX||0:e.clientX-(charge.px??charge.x));
   charge.dy=(charge.dy??0)+(locked()?e.movementY||0:e.clientY-(charge.py??charge.y));
   charge.px=e.clientX;charge.py=e.clientY;
   ax=clamp(charge.dx/relative,-1.6,1.6);
   const lift=-charge.dy;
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
  const next=isHome()?homeMove(moveX,moveZ,dx,dz):practiceMove(moveX,moveZ,dx,dz,isVenice());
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
  if(e.code==='ShiftLeft'||e.code==='ShiftRight')sprintHeld=true;
  if(mode==='practice'&&['KeyW','KeyA','KeyS','KeyD'].includes(e.code)){moveStart(e.code);e.preventDefault();return;}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)start('keyboard');}
  else if(e.key==='o'||e.key==='O'){if(!e.repeat)turn();}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();if(charge)ax=clamp(ax+(e.key==='ArrowLeft'?-.13:.13),-1.6,1.6);
   else if(orbit)azimuth+=(e.key==='ArrowLeft'?-.17:.17);
   else if(mode==='practice')moveHead(head,e.key==='ArrowLeft'?-28:28,0);
   else if(!e.repeat)choose(station+(e.key==='ArrowLeft'?-1:1));
  } else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  if(charge){e.preventDefault();ay=clamp(ay+(e.key==='ArrowUp'?.12:-.12),-1.4,1.4);}
  else if(mode==='practice'&&!orbit){e.preventDefault();moveHead(head,0,e.key==='ArrowUp'?-26:26);}
 }
 });
 addEventListener('keyup',e=>{movement.delete(e.code);if(e.code==='ShiftLeft'||e.code==='ShiftRight')sprintHeld=false;if(e.code==='Space'&&charge?.source==='keyboard'){e.preventDefault();fire('keyboard')}});
 window.addEventListener('blur',()=>{movement.clear();sprintHeld=false;charge=null;p1=null;orbitDrag=lookDrag=touchLook=null;});
 $('previous').onclick=()=>choose(station-1);$('next').onclick=()=>choose(station+1);$('orbit').onclick=turn;
 $('options').onclick=()=>{movement.clear();charge=null;settings.showModal();$('options').setAttribute('aria-expanded','true');};
 $('close').onclick=()=>settings.close();
 settings.addEventListener('close',()=>$('options').setAttribute('aria-expanded','false'));
 settings.addEventListener('click',e=>{if(e.target===settings){const b=settings.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)settings.close();}});
 $('practice').onclick=()=>reset('practice');$('contest').onclick=()=>reset('contest');$('again').onclick=()=>reset('contest');$('free').onclick=()=>reset('practice');
 results.addEventListener('cancel',e=>{e.preventDefault();reset('practice');});
 $('introPlay').onclick=()=>reset('contest');$('introPractice').onclick=()=>reset('practice');
 $('introVenice').onclick=()=>{changeVenue('venice');reset('practice');};
 $('introBrooklyn').onclick=()=>{changeVenue('brooklyn');reset('practice');};
 $('introHome').onclick=()=>{changeVenue('home');reset('practice');};
 $('venue').onchange=e=>{changeVenue(e.target.value);reset(mode);};
 // Court switch in the main HUD: same as the settings select, one click away.
 for(const b of document.querySelectorAll('#courts button'))b.onclick=()=>{if(b.dataset.court===venueName)return;changeVenue(b.dataset.court);reset(mode);};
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
 const clockOut=$('clock'),hourIn=$('hour');let lapse=null;
 const fmt=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0');
 function setHour(minutes){clockOut.textContent=fmt(minutes);w.setTime(minutes/60);}
 // Live clock: the sky follows the device's local time, 1 s = 1 s. Scrubbing or the timelapse only
 // add an offset, so time keeps flowing from wherever the user leaves it; LIVE drops the offset.
 const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/60000;};
 function stageHomeTime(){
  offset=13*60+44-nowMin();lapseOn=false;$('timelapse').setAttribute('aria-pressed','false');
  targetMin=null;applyTime(true);syncLive();
 }
 function goldenHour(){
  offset=17*60+48-nowMin();lapseOn=false;$('timelapse').setAttribute('aria-pressed','false');
  applyTime(true);syncLive();
 }
 const liveBtn=$('live');let offset=0,applied=-1,dragging=false,oldTime=null;
 const dayMin=()=>(((nowMin()+offset)%1440)+1440)%1440;
 function syncLive(){const on=Math.abs(((offset%1440)+1440)%1440)<.5||Math.abs(((offset%1440)+1440)%1440-1440)<.5;liveBtn.setAttribute('aria-pressed',String(on));}
 function applyTime(force){const m=dayMin(), minute=String(Math.floor(m)), label=fmt(m);if(!dragging&&hourIn.value!==minute)hourIn.value=minute;if(clockOut.textContent!==label)clockOut.textContent=label;
  let d=Math.abs(m-applied);d=Math.min(d,1440-d);if(force||d>=.35){applied=m;w.setTime(m/60);}}
 // The clock never jumps: a new hour (slider or LIVE) becomes a target and the day sweeps there like a timelapse.
 let targetMin=null;
 const wrapDelta=d=>d-1440*Math.round(d/1440);
 hourIn.oninput=e=>{liveBtn.dataset.live='';targetMin=Number(e.target.value);};
 hourIn.addEventListener('pointerdown',()=>dragging=true);addEventListener('pointerup',()=>dragging=false);
 liveBtn.onclick=()=>{liveBtn.dataset.live='1';lapseOn=false;$('timelapse').setAttribute('aria-pressed','false');targetMin=(nowMin()+1440)%1440;};
 applyTime(true);syncLive();
 // Keep the slider's own arrow keys and drags away from the game controls.
 hourIn.addEventListener('keydown',e=>e.stopPropagation());
 let lapseOn=false;$('timelapse').onclick=e=>{lapseOn=!lapseOn;e.currentTarget.setAttribute('aria-pressed',String(lapseOn));};
 $('city').onchange=e=>w.city(e.target.checked);
 $('weather').onchange=e=>w.weather(e.target.value);$('surface').onchange=e=>w.surface(e.target.value);$('ballColor').onchange=e=>w.ballColor(e.target.value);$('sound').onchange=wakeAudio;
 const adaptive=$('adaptiveResolution');
 adaptive.checked=new URLSearchParams(location.search).get('quality')!=='native';
 const gl=renderer.getContext();
 const bufferLimit=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
 // Ceiling is the display's native resolution (hard cap 8.3 MP); the controller below only steps down while frames are late.
 const pixelBudget=matchMedia('(pointer:coarse)').matches?3600000:8300000;
 let maxDpr=1,minDpr=1;
 let qualitySeconds=0,qualityFrames=0,fastWindows=0,slowWindows=0;
 function resetQualityWindow(){qualitySeconds=qualityFrames=fastWindows=slowWindows=0;}
 function updateQuality(dt){
  if(!adaptive.checked||charge||dynamic||dt>.26){
   resetQualityWindow();
   return;
  }
  qualitySeconds+=dt;qualityFrames++;
  if(qualitySeconds<.68)return;
  const fps=qualityFrames/qualitySeconds,ratio=renderer.getPixelRatio();
  qualitySeconds=qualityFrames=0;
  slowWindows=fps<54?slowWindows+(fps<40?2:1):0;
  fastWindows=fps>=58?fastWindows+1:0;
  if(slowWindows>=2&&ratio>minDpr+.01){
   renderer.setPixelRatio(Math.max(minDpr,ratio*.89));resetQualityWindow();
  }else if(fastWindows>=3&&ratio<maxDpr-.01){
   renderer.setPixelRatio(Math.min(maxDpr,ratio+.09));resetQualityWindow();
  }
 }
 function resize(){
  let width=Math.max(1,canvas.clientWidth),height=Math.max(1,canvas.clientHeight);
  const nativeDpr=Math.min(window.devicePixelRatio||1,bufferLimit/Math.max(width,height));
  maxDpr=adaptive.checked?Math.min(nativeDpr,Math.sqrt(pixelBudget/(width*height))):nativeDpr;
  minDpr=Math.min(.7, maxDpr);
  resetQualityWindow();
  const targetDpr=adaptive.checked?clamp(renderer.getPixelRatio(),minDpr,maxDpr):nativeDpr;
  if(targetDpr!==renderer.getPixelRatio())renderer.setPixelRatio(targetDpr);
  camera.aspect=width/height;
  camera.fov=camera.aspect<.82?64:53;
  w.ballCamera.aspect=camera.aspect;w.ballCamera.updateProjectionMatrix();
  camera.updateProjectionMatrix();hints.setViewport(width,height);renderer.setSize(width,height,false);
 }
 adaptive.onchange=resize;
 window.addEventListener('resize',resize,{passive:true});resize();
 function setCamera(dt,instant=false){
  trauma=Math.max(0,trauma-dt*1.8);fovKick=Math.max(0,fovKick-dt*2.4);
  const [x,z]=place(),d=Math.hypot(x,z);
  const k=instant||reduced?1:1-Math.exp(-7.3*dt);
  // First-person rig on both courts (it used to be Venice-only).
  const beach=isVenice(),free=mode==='practice'&&!orbit;
  {
   const wanted=free?(charge?.yaw??head.yaw):Math.atan2(-x,-z),delta=wanted-cameraYaw;
   cameraYaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*(instant||reduced?1:1-Math.exp(-16*dt));
   cameraPitch+=( (free?(charge?.pitch??head.pitch):.064)-cameraPitch)*(instant||reduced?1:1-Math.exp(-18*dt));
   forward.set(Math.sin(cameraYaw),Math.cos(cameraYaw));
  }
  const fx=forward.x,fz=forward.y;
  if(orbit){
   if(isHome()){const dd=zoom*.67,a=azimuth+.10;eye.set(-.65+Math.sin(a)*dd,4.2+elevation,3.8+Math.cos(a)*dd);look.set(-.65,.85,3.8);}
   else if(beach){const dd=zoom*1.91,a=azimuth+.64;eye.set(Math.sin(a)*dd,5.25+elevation+dd*.52,VENICE_RETURN_Z/2+Math.cos(a)*dd);look.set(0,.35,VENICE_RETURN_Z/2);}
   else{eye.set(Math.sin(azimuth)*zoom,2.45+elevation,Math.cos(azimuth)*zoom);look.copy(center);look.y=1.6;}
  }else{
   const dist=beach?Math.min(d,Math.hypot(x,z-VENICE_RETURN_Z)):d,reach=Math.min(.790,Math.max(0,dist-.60));
   eye.set(x+fx*reach+fz*.028,1.75,z+fz*reach-fx*.028);
   if(isHome()){eye.z=clamp(eye.z,HOME.z0+.10,HOME.z1-.11);eye.x=clamp(eye.x,homeFacadeX(eye.z,.12)+.13,(homeGap(eye.z,.15)?HOME.pathEnd:HOME.x1)-.12);}
   // Stride sway: lateral along the camera's right vector (same axis as the eye offset above), vertical at twice the step rate.
   if(runAmt>.001&&!reduced){const sw=runAmt*Math.sin(gait);eye.x+=fz*sw*.022;eye.z-=fx*sw*.022;eye.y+=runAmt*Math.cos(2*gait)*.012;}
   const elapsed=dynamic?Math.max(0,(wall-releaseAt)/1000):-1;
   const lift=shotGazeOffset({beach:true,reduced,charging:!!charge,lift:loadProgress(),drive:driveProgress(),elapsed});
   // While dribbling the head tips down to watch the ball and the hand working it.
   const pitch=cameraPitch+lift*.110-(charge?0:DRIBBLE_TILT)*ramp(0,1,dribbleWeight);
   camera.position.lerp(eye,k);
   // Uncouple yaw and pitch from the selected target and shot origin.
   // Crossing midfield changes neither the camera heading nor elevation.
   look.set(camera.position.x+fx*9,camera.position.y+Math.tan(pitch)*9,camera.position.z+fz*9);
   hit.copy(look);
   // Shake rotates the view only: aim (hit) and the camera position stay exact, so nothing accumulates.
   if(trauma>0&&!reduced){
    const s=trauma*trauma*.4,t=wall*.001;
    camera.lookAt(look.x+s*Math.sin(t*37.1),look.y+s*.7*Math.sin(t*29.7+1.3),look.z);
   }else camera.lookAt(look);
   const lens=(camera.aspect<.82?76:73)+fovKick*7; // always wide-angle in first person, moving or standing
   if(lens!==camera.fov){camera.fov=lens;camera.updateProjectionMatrix();}
   return;
  }
  camera.position.lerp(eye,k);hit.lerp(look,k);camera.lookAt(hit);
  const lens=(camera.aspect<.82?64:53)+fovKick*6;if(lens!==camera.fov){camera.fov=lens;camera.updateProjectionMatrix();}
 }
 function rotateBall(mesh,ball,dt){
  const w=ball.w,length=Math.hypot(w.x,w.y,w.z);
  if(length<.0001)return;
  rollAxis.set(w.x/length,w.y/length,w.z/length);
  ballTurn.setFromAxisAngle(rollAxis,dt*length);
  mesh.quaternion.premultiply(ballTurn).normalize();
 }
 const looseContact={
  rim:strength=>{addTrauma(clamp(strength*.09,0,.6));sound('rim',strength);arcadeSfx('rim',strength);},
  floor:strength=>{addTrauma(clamp(strength*.04,0,.25));if(wall-lastBounce>145){lastBounce=wall;sound('floor',strength);}}
 };
 const liveContact={...looseContact,
  basket:(_downwardSpeed,basketZ)=>{
   const p=isHome()?2:pointsForBasket(dynamic.shooterX,dynamic.shooterZ,basketZ);
   score+=p;baskets++;
   addTrauma(.35);
   streak++;showStreak();punch($('scoreCell'),'pop');punch($('feedback'),'hot');
   // Long range = shooter in the far half, measured from the hoop being scored on.
   const depth=basketZ===HOOP.z?dynamic.shooterZ:basketZ-dynamic.shooterZ;
   const midDepth=isVenice()?beachPaint.midpoint:(courtPaint.bounds.near+courtPaint.bounds.far)/2;
   const long=!isHome()&&depth>midDepth;
   $('scoreCell').classList.toggle('long',long);
   if(long){
    scoreFxEnd=wall+2200;hype(2200);
    if(!reduced){
     const y=HOOP.y+.05;
     arcade.burst(0,y,basketZ,{count:520,power:2,ring:true,tint:.6});
     setTimeout(()=>arcade.burst(0,y+.4,basketZ,{count:300,power:2.6,tint:.8}),140);
     setTimeout(()=>arcade.burst(0,y-.3,basketZ,{count:240,power:1.6,ring:true,tint:.4}),320);
     addTrauma(.55);fovKick=1;punch($('arcadeFlash'),'on');
    }
   }else{
    hype(900);
    if(!reduced){arcade.burst(0,HOOP.y+.05,basketZ,{count:46,power:.95,tint:.2});fovKick=.3;}
   }
   arcadeSfx(long?'long':'make',streak);
   const label=long?'DA METÀ CAMPO':streak>=5?'ON FIRE ×'+streak:streak>=3?'SERIE ×'+streak:'CANESTRO';
   banner(label,long||streak>=5?'big':'small');
   ticker(label+'  +'+p+(streak>=2?'  ·  SERIE ×'+streak:''),long?3400:2200);
   message((long?'DA METÀ CAMPO!  +':'CANESTRO  +')+p);sound('basket',4);hud();
  },
  miss:()=>{streak=0;showStreak();$('feedback').classList.remove('hot');message('FUORI',680);}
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
 // Optional timer queries are polled asynchronously. Never stall the pipeline
 // with readPixels, finish, or a synchronous GPU wait.
 const meter=$('perfReadout'),toggle=$('perfToggle');
 let timing=null,pending=null,gpuMs=null,sampleStart=0,ticks=0;
 function setMeter(){
  meter.hidden=!toggle.checked;ticks=0;sampleStart=performance.now();gpuMs=null;
  if(pending){gl.deleteQuery(pending);pending=null;}
  timing=toggle.checked?gl.getExtension('EXT_disjoint_timer_query_webgl2'):null;
 }
 toggle.checked=new URLSearchParams(location.search).has('fps');
 toggle.onchange=setMeter;setMeter();
 function beginSample(now){
  if(!toggle.checked)return false;
  ticks++;
  if(timing&&pending&&gl.getQueryParameter(pending,gl.QUERY_RESULT_AVAILABLE)){
   gpuMs=gl.getParameter(timing.GPU_DISJOINT_EXT)?null:gl.getQueryParameter(pending,gl.QUERY_RESULT)/1e6;
   gl.deleteQuery(pending);pending=null;
  }
  if(now-sampleStart>=700){
   meter.textContent=Math.round(1000*ticks/(now-sampleStart))+' FPS  ·  '+canvas.width+' × '+canvas.height+
    (gpuMs===null?'':'  ·  GPU '+gpuMs.toFixed(1)+' ms');
   ticks=0;sampleStart=now;
  }
  if(!timing||pending||ticks%12!==1||gl.isContextLost())return false;
  pending=gl.createQuery();if(!pending)return false;
  gl.beginQuery(timing.TIME_ELAPSED_EXT,pending);return true;
 }

 function frame(now){
  requestAnimationFrame(frame);
  if(lull)return;
  const realDt=Math.max(0,(now-wall)/1000);
  const dt=Math.min(.05,realDt);
  wall=now;seconds+=dt;
  arcade.update(dt);
  // Scoreboard roll: the counter climbs toward the real score instead of snapping.
  if(shownScore!==score){const gap=score-shownScore;shownScore+=Math.sign(gap)*Math.max(1,Math.ceil(Math.abs(gap)*Math.min(1,dt*9)));$('score').textContent=String(shownScore);}
  if(scoreFxEnd&&wall>scoreFxEnd){scoreFxEnd=0;$('scoreCell').classList.remove('long');}
  // Real time always flows; the timelapse adds a day every three minutes on top of it.
  if(lapseOn){offset+=dt*8;syncLive();}
  if(targetMin!==null){
   // Live follows the real clock while it sweeps, so LIVE lands exactly on the current time.
   if(liveBtn.dataset.live==='1')targetMin=nowMin();
   const diff=wrapDelta(targetMin-dayMin());
   if(Math.abs(diff)<.4||reduced){offset+=diff;targetMin=null;liveBtn.dataset.live='';applyTime(true);}
   else{
    const step=Math.min(Math.abs(diff),Math.max(Math.abs(diff)*(1-Math.exp(-4*dt)),110*dt));
    offset+=Math.sign(diff)*step;
   }
   syncLive();
  }
  applyTime(false);
  w.tickSky(seconds);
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
   if(loadProgress()>.25)hints.setShot(makeShot(p,true));else hints.visible=false;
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
     if(taken===5){taken=0;if(station===4)roundEndAt=wall+160;else {station++;ax=ay=0;message(isHome()&&station===4?'FONDO DEL VIALETTO':'POSTAZIONE '+(station+1),900);sound('move',2);}}
    }
    hud();if(!charge){bar.style.transform='scaleX(0)';readout.textContent='00';}
   }
  }else if(!dynamic&&!looseBalls.length)acc=0;
  let travel=0;
  if(mode==='practice'&&movement.size&&!inDialog&&!charge&&!orbit&&!intro){
   const f=Number(movement.has('KeyW'))-Number(movement.has('KeyS'));
   const h=Number(movement.has('KeyD'))-Number(movement.has('KeyA'));
   const distance=dt*(sprintHeld?6.2:3.8)/Math.max(1,Math.hypot(f,h));
   const x=Math.sin(head.yaw),z=Math.cos(head.yaw);
   travel=walk((x*f-z*h)*distance,(z*f+x*h)*distance);
  }
  // Stride amplitude eases in while moving (walk ~0.55, sprint 1) and out when stopped.
  runAmt+=((travel>.0001?(sprintHeld?1:.55):0)-runAmt)*(1-Math.exp(-(travel>.0001?8:5)*dt));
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
  const carry=!dynamic?(1-ramp(0,.40,loadProgress())):0;
  if(carry){
   // The held ball is a view-model: it rides the camera, so looking up or down never changes the grip.
   // Offset tuned at the resting gaze (pitch .052): .61 m ahead, .175 m below the eye, .04 m to the right.
   carryPoint.set(.04,-.175*Math.cos(.052)-.61*Math.sin(.052),-(.61*Math.cos(.052)-.175*Math.sin(.052))).applyQuaternion(camera.quaternion).add(camera.position);
   ballAt.lerp(carryPoint,carry);
  }
  if(!reduced&&!charge)ballAt.y+=Math.sin(seconds*2.5)*.012*(1-dribbleWeight);
  if(dribbleWeight>0){
   const d=dribblePose(dribbleClock),phase=Math.floor((dribbleClock-.370)/DRIBBLE_BEAT);
   if((bouncing||finishBounce)&&phase>=0&&phase!==lastDribbleBeat){lastDribbleBeat=phase;sound('floor',3.3);}
   const x=camera.position.x,z=camera.position.z;
   const sway=.04*Math.sin(dribbleClock/DRIBBLE_BEAT*Math.PI*2);
   camera.getWorldDirection(gaze);
   // Ball worked at the right hip, inside arm's reach: ~.50 m ahead, ~.31 m to the side.
   const flat=Math.hypot(gaze.x,gaze.z)||1,depth=.56+.03*Math.sin(gait),side=.30+sway*.4;
   dribbleDraw.set(x+gaze.x/flat*depth+toward.x*side,d.y,z+gaze.z/flat*depth+toward.z*side);
   catchLocal.set(dribbleDraw.x,dribblePose(0).y,dribbleDraw.z);camera.updateMatrixWorld(true);camera.worldToLocal(catchLocal);dribbleRig.catchY=catchLocal.y;
   if(bouncing||finishBounce||!charge)lastDribblePosition.copy(dribbleDraw);
   const blend=ramp(0,1,dribbleWeight);
   ballAt.lerp(lastDribblePosition,blend);
   dribbleRig.weight=ramp(0,1,dribbleWeight);dribbleRig.tilt=charge?0:DRIBBLE_TILT*dribbleRig.weight;dribbleRig.touch=d.touch;dribbleRig.swing=Math.sin(gait);
  }else{dribbleRig.weight=0;dribbleRig.touch=1;dribbleRig.swing=0;}
  // Idle carry is a two-hand chest hold (reference keypose), not the one-hand dribble pocket.
  held.visible=!intro&&!dynamic&&!orbit&&!roundDone&&!(mode==='contest'&&taken===4);
  heldBonus.visible=!intro&&!dynamic&&!orbit&&!roundDone&&mode==='contest'&&taken===4;
  if(held.visible||heldBonus.visible){
   const inHand=held.visible?held:heldBonus;
   wheelPitch+=(wheelTarget-wheelPitch)*(reduced?1:1-Math.exp(-22*dt));
   inHand.position.copy(ballAt);
   inHand.rotation.set(.16+.48*dribbleWeight*dribbleClock,.3,-.42+.18*dribbleWeight*Math.sin(gait));
   manualAxis.copy(toward);
   manualTurn.setFromAxisAngle(manualAxis,wheelPitch);
   inHand.quaternion.premultiply(manualTurn);
   inHand.scale.setScalar(1);
  }
  {
   camera.updateMatrixWorld(true);
   armBall.copy(dynamic?releasePoint:ballAt);
   camera.worldToLocal(armBall);
   const elapsed=dynamic?Math.max(0,(wall-releaseAt)/1000):-1;
   let movingBall=null;
   if(dynamic&&elapsed<.215){
    projectileLocal.set(dynamic.p.x,dynamic.p.y,dynamic.p.z);camera.worldToLocal(projectileLocal);movingBall=projectileLocal;
   }
   w.arms.update(armBall,dynamic?1:loadProgress(),elapsed,dt,!intro&&!orbit&&!inDialog&&!roundDone,reduced,camera.aspect,dynamic?1:driveProgress(),dribbleRig.weight>.001&&!dynamic?dribbleRig:null,movingBall);
   if(isVenice()){w.venice.update(reduced?0:seconds);ambience();}
   else if(venueName==='brooklyn')w.brooklyn?.update(reduced?0:seconds);
  }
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
  updateQuality(realDt);
  {
   const sampling=beginSample(now);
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
   }else w.post.render();
   if(sampling)gl.endQuery(timing.TIME_ELAPSED_EXT);

  }
 }
 function onVisibility(){lull=document.hidden;if(!lull){wall=performance.now();resetQualityWindow();sampleStart=wall;ticks=0;}}
 document.addEventListener('visibilitychange',onVisibility);
 changeVenue(venueName);if(isHome()){[moveX,moveZ]=HOME_START;}if(new URLSearchParams(location.search).get('ora')==='golden')goldenHour();faceHoop();wall=performance.now();game.classList.add('opening');for(const r of rackModels)r.visible=false;hud();setCamera(1,true);renderer.shadowMap.needsUpdate=true;requestAnimationFrame(frame);
}
