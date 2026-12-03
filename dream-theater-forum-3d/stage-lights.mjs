import {STAGE} from './stage-rome.mjs';
// An illustrative lighting cue: soft moving heads, no flashes.
const TAU=2*Math.PI;
const color=(r,g,b,a)=>`rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`;
const rgba=(rgb,a)=>color(...rgb,a);
// Four fixtures light the stage itself; the wider outer beams reach the arena floor.
const stageAims=new Map([[2,[-23.05,-6.8]],[4,[-21.37,-1.62]],[6,[-21.37,1.62]],[8,[-23.05,6.8]]]);
const palette=[[110,155,255],[157,118,255],[92,196,250],[250,184,121]];
export const lightMode=(enabled,onScreen,hidden,reduced)=>!enabled||!onScreen||hidden?'off':reduced?'still':'animate';
export function cuesAt(time){
 return Array.from({length:7},(_,i)=>{
  const panelIndex=[0,2,4,5,6,8,10][i], z=-9.62+panelIndex*1.924;
  const phase=time*TAU/(11.6+1.55*(i%3))+i*.91;
  const v=(Math.sin(time*TAU/23+i*.65)+1)/2;
  const colorA=palette[i%4],colorB=palette[(i+2)%4];
  const aim=stageAims.get(panelIndex), surface=aim?'stage':'floor';
  const to=aim
   ? [aim[0]+.28*Math.cos(phase*.82),STAGE.y+.012,aim[1]+(Math.abs(aim[1])<2?.65:1.22)*Math.sin(phase)]
   : [-12.6+2.6*Math.cos(phase*.82),.12,z*.71+4.4*Math.sin(phase)];
  // The lens sits under the fixture for downward beams pointing back into the set.
  return {from:[aim?-21.075:-20.875,aim?7.99:8.07,z],to,surface,
    tint:colorA.map((v0,k)=>v0+(colorB[k]-v0)*v),
    level:(aim?.57:.33)+.105*Math.sin(phase*.92+.25),
    spread:aim?.65+.12*Math.cos(phase+.2):1.04+.26*Math.cos(phase+.2),
    footprint:aim?.42:1.26};
 });
}
export function projector(cam,w,h){
 const a=Math.cos(cam.yaw),b=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),focal=w/(2*Math.tan(33*Math.PI/180));
 return ([x,y,z])=>{
  x-=cam.p[0];y-=cam.p[1];z-=cam.p[2];
  const k=a*cp*x+sp*y+b*cp*z;
  if(k<.15)return null;
  const f=focal/k;
  return [w/2+(-b*x+a*z)*f,h/2-(-a*sp*x+cp*y-b*sp*z)*f,k];
 };
}
export function paintLights(ctx,w,h,cam,t){
 ctx.clearRect(0,0,w,h);
 if(!cam)return;
 const project=projector(cam,w,h),focal=w/(2*Math.tan(33*Math.PI/180));
 ctx.save();
 // Transparent layers blend naturally over the dim stage, without whitening the LED.
 ctx.globalCompositeOperation='source-over';
 for(const cue of cuesAt(t)){
  const a=project(cue.from), b=project(cue.to);
  if(!a||!b)continue;
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);
  if(L<2)continue;
  const ux=-dy/L,uy=dx/L,wide=Math.min(w*.14,cue.spread*focal/b[2]);
  if(Math.max(a[0],b[0])+wide<0||Math.min(a[0],b[0])-wide>w||Math.max(a[1],b[1])+wide<0||Math.min(a[1],b[1])-wide>h)continue;
  const f=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
  f.addColorStop(0,rgba(cue.tint,cue.level*.38));f.addColorStop(.24,rgba(cue.tint,cue.level*.27));f.addColorStop(.75,rgba(cue.tint,cue.level*.115));f.addColorStop(1,rgba(cue.tint,0));
  ctx.fillStyle=f;
  for(const [ratio,alpha] of [[1,.25],[.77,.32],[.55,.39],[.31,.45]]){
   const rr=wide*ratio;ctx.globalAlpha=alpha;
   ctx.beginPath();ctx.moveTo(a[0]+ux,a[1]+uy);
   ctx.lineTo(b[0]+ux*rr,b[1]+uy*rr);
   ctx.quadraticCurveTo(b[0]+dx*.026,b[1]+dy*.026,b[0]-ux*rr,b[1]-uy*rr);
   ctx.lineTo(a[0]-ux,a[1]-uy);ctx.closePath();ctx.fill();
  }
  ctx.globalAlpha=1;
  const r=Math.max(2,Math.min(w*.03,focal*.4/a[2]));
  const glow=ctx.createRadialGradient(a[0],a[1],0,a[0],a[1],r);
  glow.addColorStop(0,rgba([245,244,253],cue.level*.77));glow.addColorStop(.24,rgba(cue.tint,cue.level*.70));glow.addColorStop(1,rgba(cue.tint,0));
  ctx.fillStyle=glow;ctx.fillRect(a[0]-r,a[1]-r,r*2,r*2);
  const c=project([cue.to[0]+cue.footprint,cue.to[1],cue.to[2]]),d=project([cue.to[0],cue.to[1],cue.to[2]+cue.spread]);
  if(c&&d){
   ctx.save();ctx.translate(b[0],b[1]);ctx.transform(c[0]-b[0],c[1]-b[1],d[0]-b[0],d[1]-b[1],0,0);
   const p=ctx.createRadialGradient(0,0,0,0,0,1.14);
   const onStage=cue.surface==='stage';
   p.addColorStop(0,rgba(cue.tint,cue.level*(onStage?.76:.33)));
   p.addColorStop(.38,rgba(cue.tint,cue.level*(onStage?.42:.14)));
   p.addColorStop(.76,rgba(cue.tint,cue.level*(onStage?.11:.045)));
   p.addColorStop(1,rgba(cue.tint,0));
   ctx.fillStyle=p;ctx.fillRect(-1.14,-1.14,2.28,2.28);ctx.restore();
  }
 }
 ctx.restore();
}
export function attachLights({canvas,viewport,button,reduced,getCamera}){
 const ctx=canvas.getContext('2d',{alpha:true});let enabled=false,visible=true,frame=0,last=-Infinity,epoch=0;
 function resize(){
  const b=viewport.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.4);
  const w=Math.max(2,Math.round(b.width*d)),h=Math.max(2,Math.round(b.height*d));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 }
 function sample(now=performance.now()){
  const mode=lightMode(enabled,visible,document.hidden,reduced.matches);
  if(mode==='off')return;
  paintLights(ctx,canvas.width,canvas.height,getCamera(),mode==='still'?2.0:(now-epoch)/1000);
  last=now;
 }
 function tick(now){frame=0;if(!enabled||!visible||document.hidden||reduced.matches)return;if(now-last>=29)sample(now);frame=requestAnimationFrame(tick);}
 function sync(){
  if(frame){cancelAnimationFrame(frame);frame=0;}
  const mode=lightMode(enabled,visible,document.hidden,reduced.matches);
  canvas.hidden=mode==='off';
  if(mode==='off'){ctx.clearRect(0,0,canvas.width,canvas.height);return;}
  resize();sample();
  if(mode==='animate')frame=requestAnimationFrame(tick);
 }
 button.addEventListener('click',()=>{
  enabled=!enabled;epoch=performance.now();button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'Luci: sì':'Luci: no';sync();
 });
 new ResizeObserver(()=>{if(enabled){resize();sample();}}).observe(viewport);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(viewport);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 return ()=>{if(enabled&&reduced.matches)sample();};
}
