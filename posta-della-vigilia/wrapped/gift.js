'use strict';
const BOX={x:142,y:74,w:484,h:470}, W=768,H=640;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function random(seed){return()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function area(p){return Math.abs(p.reduce((a,v,i)=>{const u=p[(i+1)%p.length];return a+v[0]*u[1]-u[0]*v[1]},0))/2}
function hit(p,x,y){let b=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,c]=p[i],[d,e]=p[j];if((c>y)!=(e>y)&&x<(d-a)*(y-c)/(e-c)+a)b=!b}return b}
// Keep a continuous, distance-sampled tear independent of event rate.
function appendTear(s,x,y){
 const p=s.points.at(-1),d=Math.hypot(x-p[0],y-p[1]);
 for(let k=6;k<=d;k+=6)s.points.push([p[0]+(x-p[0])*k/d,p[1]+(y-p[1])*k/d]);
}
function ribbon(s){
 const a=s.points,n=a.length,L=[],R=[],j=random(s.seed),r=s.width;
 for(let i=0;i<n;i++){
  const p=a[i],u=a[Math.max(0,i-2)],v=a[Math.min(n-1,i+2)];
  const dx=v[0]-u[0],dy=v[1]-u[1],d=Math.hypot(dx,dy)||1;
  const end=Math.min(i,n-1-i),t=.13+.87*Math.sqrt(Math.min(1,end/5));
  const l=r*t*(.85+.14*Math.sin(i*.22+s.seed))+j()*8-4;
  const q=r*t*(.9+.16*Math.cos(i*.17+s.seed*.71))+j()*8-4;
  L.push([p[0]-dy/d*l,p[1]+dx/d*l]); R.push([p[0]+dy/d*q,p[1]-dx/d*q]);
 }
 return L.concat(R.reverse());
}
function sweptCells(cover,p){
 const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),{x,y,w,h}=BOX,N=64; let added=0;
 const i0=Math.max(0,Math.floor((Math.min(...xs)-x)*N/w)),i1=Math.min(N-1,Math.floor((Math.max(...xs)-x)*N/w));
 const j0=Math.max(0,Math.floor((Math.min(...ys)-y)*N/h)),j1=Math.min(N-1,Math.floor((Math.max(...ys)-y)*N/h));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*N+i;if(!cover[k]&&hit(p,x+(i+.5)*w/N,y+(j+.5)*h/N)){cover[k]=1;added++}}
 return added;
}
function giftViewport(w,h){
 const frame={x:10,y:39,w:708,h:584};
 const scale=Math.min(w/frame.w,h/frame.h);
 return {scale,sx:(w-frame.w*scale)*.5-frame.x*scale,sy:(h-frame.h*scale)*.5-frame.y*scale};
}
const RIBBON_KNOT=Object.freeze({x:520,y:384});
function bowKnotOffset(w,h,ratio=408/395){
 const bw=Math.min(w,h*ratio),bh=bw/ratio;
 return {x:(w-bw)/2+bw*.509,y:(h-bh)/2+bh*.282};
}
function wrappedBands(rest){
 const {x,y}=RIBBON_KNOT,left=BOX.x-6,right=BOX.x+BOX.w+6,top=BOX.y-5,bottom=BOX.y+BOX.h+10;
 return {vertical:{x:x-19.5,y:y+(top-y)*rest,w:39,h:(bottom-top)*rest},
 horizontal:{x:x+(left-x)*rest,y:y-17.5,w:(right-left)*rest,h:35}};
}
function ribbonBowPose(progress,end){
 const p=clamp(progress),{x:kx,y:ky}=RIBBON_KNOT,sx=kx+(end[0]-kx)*.25,sy=ky+(end[1]-ky)*.16;
 return {x:sx+(92-sx)*p,y:sy+(460-sy)*p-Math.sin(p*Math.PI)*22,
  sx:.68-.31*p,sy:.58-.363*p,rot:.25*Math.sin(p*4.2)-.18*p};
}
const restSatin=[
 [[99,473,1.2],[78,451,4],[32,468,.6],[45,487,1]],
 [[45,487,1],[58,508,2.6],[124,480,.3],[116,506,1.4]],
 [[116,506,1.4],[106,532,2.4],[72,512,.2],[44,530,.4]]
];
function restRibbon(unit){
 const t=clamp(unit)*restSatin.length,index=Math.min(restSatin.length-1,Math.floor(t)),p=t-index,[a,b,c,d]=restSatin[index];
 const i=1-p;
 return [0,1,2].map(n=>i*i*i*a[n]+3*i*i*p*b[n]+3*i*p*p*c[n]+p*p*p*d[n]);
}
function softTableMask(pixels,w,h,a,b){
 for(let i=0;i<a.length;i++)a[i]=pixels[i*4+3];
 const r=3,d=2*r+1;
 for(let pass=0;pass<2;pass++){
  for(let y=0;y<h;y++){
   let sum=0;const k=y*w;
   for(let q=-r;q<=r;q++)if(q>=0&&q<w)sum+=a[k+q];
   for(let x=0;x<w;x++){
    b[k+x]=sum/d;
    if(x>=r)sum-=a[k+x-r];if(x+r+1<w)sum+=a[k+x+r+1];
   }
  }
  for(let x=0;x<w;x++){
   let sum=0;for(let q=0;q<=r&&q<h;q++)sum+=b[q*w+x];
   for(let y=0;y<h;y++){
    a[y*w+x]=sum/d;
    if(y>=r)sum-=b[(y-r)*w+x];if(y+r+1<h)sum+=b[(y+r+1)*w+x];
   }
  }
 }
 for(let i=0,j=0;i<a.length;i++,j+=4){pixels[j]=53;pixels[j+1]=37;pixels[j+2]=29;pixels[j+3]=a[i]*.54;}
}
if(typeof module!=='undefined')module.exports={BOX,appendTear,ribbon ,sweptCells,giftViewport,RIBBON_KNOT,bowKnotOffset,wrappedBands,ribbonBowPose,restRibbon,softTableMask};
if(typeof document!=='undefined')start();
function start(){
const cv=document.querySelector('#gift'),cx=cv.getContext('2d',{alpha:true}),hint=document.querySelector('#hint'),adv=document.querySelector('#advance'),sound=document.querySelector('#sound'),tag=document.querySelector('#tag');
const params=new URLSearchParams(location.search);
const embedded=window.parent!==window&&params.get('embed')==='1';
const slot=embedded?Math.round(clamp(Number(params.get('slot'))||1,1,6)):1;
const embeddedPack=params.get('pack')==='viola'?'viola':'roby';
if(embedded)document.documentElement.classList.add('embedded');
let embedReady=!embedded,forcePhoto=false,embedImage=null,savedWrap=[],lastPublished='';
const photoOnly=()=>embedded&&(slot>1||forcePhoto);
const reference=document.querySelector('#showReference'),disassemble=document.querySelector('#disassemble');
let modelEngine=null, view3D={x:156,y:86,w:456,h:446}, modelActive=false, modelLoadFailed=false;
if(disassemble)disassemble.onclick=()=>modelEngine?.scatter();
if(reference)reference.onclick=()=>{clearCubeHover();enlarged=enlarged?'':'card';update();schedule()};
function prepare3D(){
 if(!reference||photoOnly())return;
 import('./gift-models.mjs?v=gift-finishing-1').then(m=>{view3D=m.PACK_VIEW;modelEngine=m.createBoxModels(schedule);modelEngine.prep('roby');modelEngine.prep('viola');modelEngine.select(pack,stage===3);schedule()}).catch(()=>{modelLoadFailed=true;update();schedule()});
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const imgs={}, names=['truck','bow','tag','cookie','card','globe','roby','viola'];
const photos={roby:'Costruzioni magnetiche',viola:'Zaino di Viola'}, saved={};let pack=embedded?embeddedPack:'roby';
let loaded=false, dirty=false, cover, scraps, stage=0, tStage=0, pointer=null, ripped=0, drawPending=0, now=0, scale=1, sx=0,sy=0,last=0;
let music=false,ac,noise,light=false,bites=0,snow=0, enlarged='', gen=random(111),nextCrinkle=0,lightAt=-1,lightsLevel=0,paperCount=0,cubeLightAt=-1;
const paper=layer(),cache=layer(),background=layer(),focusBackground=layer(),mask=layer(),active=layer(),edge=layer(),insidePaper=layer(),tintBow=layer();
function layer(){let c=document.createElement('canvas');c.width=W;c.height=H;return c}
const poly=(c,p)=>{c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.closePath()};
function grad(c,x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([s,v])=>g.addColorStop(s,v));return g}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function sprite(c,k,x,y,w,h){const im=imgs[k];if(!im?.naturalWidth)return;const s=Math.min(w/im.naturalWidth,h/im.naturalHeight);c.drawImage(im,x+(w-im.naturalWidth*s)/2,y+(h-im.naturalHeight*s)/2,im.naturalWidth*s,im.naturalHeight*s)}
function shaded(c,k,x,y,w,h){c.save();c.shadowColor='#22150db5';c.shadowBlur=15;c.shadowOffsetX=4;c.shadowOffsetY=9;sprite(c,k,x,y,w,h);c.restore()}
const pos={bow:[395,335,225,172],tag:[424,477,99,51],truck:[210,221,282,172],card:[267,151,192,271],globe:[429,256,144,177],cookie:[176,268,114,169]};
const bulbs=[[182,179],[205,150],[235,137],[287,127],[340,126],[398,127],[452,131],[507,143],[551,163],[579,193],[581,248],[577,305],[568,359],[559,423],[529,478],[492,501],[440,512],[380,506],[321,514],[263,502],[211,482],[187,446],[179,396],[175,339],[172,281],[172,226]];
function build(){
 const b=background.getContext('2d'),p=paper.getContext('2d'),{x,y,w,h}=BOX;
 b.clearRect(0,0,W,H);p.clearRect(0,0,W,H);
 b.save();b.shadowColor='#35251dc9';b.shadowBlur=38;b.shadowOffsetY=23;b.shadowOffsetX=14;rect(b,x-5,y-3,w+12,h+14,'#41362a');b.restore();
 rect(b,x-6,y-5,w+12,h+12,grad(b,x,y,x+40,y+190,[[0,'#4e473c'],[.47,'#9b7955'],[1,'#4a3728']]));
 rect(b,x+10,y+11,w-20,h-21,grad(b,x,y,x+w,y+h,[[0,'#9d744f'],[.38,'#6e4b33'],[.7,'#ad895e'],[1,'#74543a']]));
 const r=random(4599);b.save();b.beginPath();b.rect(x+11,y+12,w-22,h-23);b.clip();
 for(let i=0;i<4700;i++){
   const X=x+11+r()*(w-22),Y=y+12+r()*(h-23),a=r()*7,L=2+r()*13;
   b.strokeStyle=['#a78259','#dcbf91','#e6ce9f','#7c592f','#4e3729','#bc9670','#e4d7b1'][Math.floor(r()*7)];
   b.lineWidth=.35+r()*1.7;b.beginPath();b.moveTo(X,Y);b.quadraticCurveTo(X+Math.cos(a+.6)*L*.5,Y+Math.sin(a+.6)*L*.5,X+Math.cos(a)*L,Y+Math.sin(a)*L);b.stroke();
 }
 b.restore();
 const edge=b.createRadialGradient(370,305,126,370,305,331);edge.addColorStop(0,'#11090000');edge.addColorStop(.85,'#11090055');edge.addColorStop(1,'#110900dc');rect(b,x+10,y+11,w-20,h-21,edge);
 rect(p,x,y,w,h,'#34332e');
 for(let i=0;i<44;i++){const X=x+i*w/44;p.fillStyle=grad(p,X,0,X+w/44,0,[[0,'#272825'],[.18,'#3b3a34'],[.32,'#57554b'],[.43,'#45443c'],[.82,'#34342e'],[1,'#272825']]);p.fillRect(X,y,w/44+1,h)}
 for(let i=0;i<23500;i++){p.fillStyle=r()<.5?'#e7d8b713':'#06070729';p.fillRect(x+r()*w,y+r()*h,.3+r()*1.6,.24+r()*1.2)}
 const sheen=p.createRadialGradient(x+145,y+85,10,x+145,y+85,556);sheen.addColorStop(0,'#ffe9bf24');sheen.addColorStop(1,'#2118123b');rect(p,x,y,w,h,sheen);
 p.save();p.translate(370,171);p.rotate(-.16);p.textAlign='center';p.fillStyle='#edb8bf';p.shadowColor='#130f0a';p.shadowBlur=7;p.font='italic 52px Georgia';p.fillText('Merry',-9,11);p.font='italic 68px Georgia';p.fillText('Christmas!',0,65);p.restore();
 shaded(p,'truck',...pos.truck);if(pack!=='original')buildCustom(b,p);p.strokeStyle='#c9b5965e';p.lineWidth=2;p.strokeRect(x+.7,y+.7,w-1.4,h-1.4);p.strokeStyle='#1b1b16';p.strokeRect(x+4,y+4,w-8,h-8);
 if(pack==='viola'){
  const f=focusBackground.getContext('2d');f.clearRect(0,0,W,H);f.drawImage(background,0,0);f.save();f.beginPath();f.rect(x-4,y-4,w+8,h+8);f.clip();
  f.filter='blur(3.6px)';f.drawImage(background,0,0);f.filter='none';
  const g=f.createRadialGradient(383,310,112,383,310,314);g.addColorStop(0,'#2c112000');g.addColorStop(.7,'#2c112008');g.addColorStop(1,'#2c112036');rect(f,x-4,y-4,w+8,h+8,g);
  // A soft spill shares the frontal key; the cloth and lower walls fall away into shade.
  const keySpill=f.createRadialGradient(x+w*.48,y+h*.17,12,x+w*.50,y+h*.24,w*.67);
  keySpill.addColorStop(0,'#ffd3a723');keySpill.addColorStop(.55,'#ffd3a70a');keySpill.addColorStop(1,'#ffd3a700');
  rect(f,x+9,y+8,w-18,h-16,keySpill);
  const fall=f.createLinearGradient(0,y+h*.42,0,y+h);
  fall.addColorStop(0,'#30192600');fall.addColorStop(.62,'#30192617');fall.addColorStop(1,'#30192663');
  rect(f,x+9,y+8,w-18,h-16,fall);
  // Fixed rim occlusion, cast inward from the real lip of the box.
  f.beginPath();f.rect(x+10,y+10,w-20,h-20);f.clip();
  const rim=[
   [x+10,y+10,w-20,55,x+10,y+10,x+10,y+65,[[0,'#3013239a'],[.27,'#30132359'],[.58,'#30132321'],[1,'#30132300']]],
   [x+10,y+10,29,h-20,x+10,y+10,x+39,y+10,[[0,'#30132376'],[.36,'#3013232d'],[1,'#30132300']]],
   [x+w-34,y+10,24,h-20,x+w-10,y+10,x+w-34,y+10,[[0,'#3013236a'],[.47,'#30132322'],[1,'#30132300']]],
   [x+10,y+h-36,w-20,26,x+10,y+h-10,x+10,y+h-36,[[0,'#3013235f'],[.42,'#30132320'],[1,'#30132300']]]
  ];
  for(const [x,y,w,h,ax,ay,bx,by,v] of rim)rect(f,x,y,w,h,grad(f,ax,ay,bx,by,v));
  f.restore();
 }
}
const wrapPalette={
 roby:{wall:'#205b9b',tray:['#faf6ef','#e1d7cd','#f5ede3'],paper:['#235277','#2f7196','#367ca5'],ribbon:['#753125','#ab4b39','#e48363','#c65d44','#bd5238','#f48f6b','#864333'],bow:'#ad4a34'},
 viola:{wall:'#4e2832',tray:['#dcaeb6','#a26a76','#cf9ba9'],paper:['#5c283a','#72334b','#92506a'],ribbon:['#875059','#b47784','#e5b3bb','#cf8c9a','#bd788a','#dfa7b8','#884459'],bow:'#ab677c'}
};
const giftPaperVariants={
  roby:[null,['#2d553d','#46795a','#71a078','#725024','#aa8a46','#e2c47a'],['#763121','#bc513c','#e67f62','#203957','#3f7194','#83afcb'],['#775029','#b87d34','#e4ac52','#344b38','#67955d','#a7bc6c'],['#344869','#5a6995','#899dc0','#703a42','#ae5765','#dc8892'],['#215c5b','#318e89','#62b2a1','#693c39','#ac6859','#d39b7e']],
  viola:[null,['#395846','#679580','#96b09a','#6e4743','#a87e73','#d7aea0'],['#5e3d67','#8b5e91','#b689be','#5e513f','#a98c65','#d8be90'],['#355765','#548393','#86acbd','#684947','#b27d79','#d4a39e'],['#7c483c','#aa7166','#ce9185','#6b364b','#a55b78','#d588a6'],['#6d5641','#9d826a','#c9aa8b','#4a5645','#7e906b','#abbb9d']]
 }; 
if(embedded&&slot>1){
 const alt=giftPaperVariants[pack][slot-1], base=wrapPalette[pack];
 if(alt)wrapPalette[pack]={...base,wall:alt[0],paper:alt.slice(0,3),bow:alt[4],ribbon:[alt[3],alt[4],alt[5],alt[4],alt[4],alt[5],alt[3]]};
}
function buildCustom(b,p){
 const {x,y,w,h}=BOX,C=wrapPalette[pack],r=random(pack==='roby'?617:553);
 rect(b,x-5,y-3,w+10,h+12,C.wall);
 rect(b,x+10,y+11,w-20,h-21,grad(b,x,y,x+w,y+h,[[0,C.tray[0]],[.44,C.tray[1]],[1,C.tray[2]]]));
 b.save();b.beginPath();b.rect(x+11,y+12,w-22,h-23);b.clip();
 if(pack==='roby'){
  // Saturated laminated box walls, deliberately separate from the ivory puzzle bed.
  const sides=[['#42a0d4','#1d69b6','#164277'],['#176eaa','#257eab','#183c73'],['#b45239','#ed7542','#9e3f2a'],['#68a743','#33865b','#1c5452']];
  const walls=[[[x-5,y-3],[x+w+5,y-3],[x+w-31,y+31],[x+31,y+31]],
  [[x+w+5,y-3],[x+w+5,y+h+9],[x+w-31,y+h-31],[x+w-31,y+31]],
  [[x+w+5,y+h+9],[x-5,y+h+9],[x+31,y+h-31],[x+w-31,y+h-31]],
  [[x-5,y+h+9],[x-5,y-3],[x+31,y+31],[x+31,y+h-31]]];
  b.restore();
  walls.forEach((vertices,i)=>{const C=sides[i];b.save();poly(b,vertices);b.clip();
   const outer=i===0||i===2,light=grad(b,i===1?x+w:x,i===2?y+h:y,outer?x:(i===1?x+w-31:x+31),outer?(i===2?y+h-31:y+31):y,[[0,C[0]],[.44,C[1]],[1,C[2]]]);rect(b,x-6,y-5,w+14,h+16,light);
   for(let j=0;j<20;j++){
    const c=['#fff5b446','#fee28275','#bfefcf49','#15245550'][j%4];
    if(outer)rect(b,x+j*25,y+(i===2?h-17:12),7+6*(j%3),2+(j%3)*1.3,c);
    else rect(b,x+(i===1?w-16:11),y+j*25,2+(j%3)*1.3,7+6*(j%3),c);
   }
   b.restore();
  });
  b.save();b.beginPath();b.rect(x+31,y+31,w-62,h-62);b.clip();
  rect(b,x+30,y+30,w-60,h-60,grad(b,x+31,y+31,x+w-31,y+h-31,[[0,'#fcf9f2'],[.46,'#ece2d8'],[1,'#f7efe5']]));
  for(let i=0;i<6200;i++){b.fillStyle=r()<.5?'#76665c0e':'#ffffff21';b.fillRect(x+r()*w,y+r()*h,.3+r()*1.7,.3+r()*1.3)}
  for(const [Y,Z] of [[y+37,1],[y+h-37,-1]]){b.fillStyle=Z>0?'#f8f2e9':'#d7c6ba';b.beginPath();b.moveTo(x+10,Y);b.lineTo(x+49,Y+Z*14);b.lineTo(x+w-45,Y+Z*11);b.lineTo(x+w-10,Y);b.lineTo(x+w-10,Y-Z*29);b.lineTo(x+10,Y-Z*29);b.fill()}
  b.strokeStyle='#9e8a7f64';b.lineWidth=1.6;b.setLineDash([6,3]);b.strokeRect(x+32,y+30,w-64,h-60);b.setLineDash([]);
 }else{
  for(const [corner,side] of [[x+16,1],[x+w-15,-1]])for(let i=0;i<13;i++){
   const Y=y+h*i/12+(r()-.5)*35,L=23+r()*53;
   const shade=grad(b,corner,Y,corner+L*side,Y+22,[[0,'#a06475b8'],[.46,'#f1c6c5a0'],[.65,'#efb9b974'],[1,'#fbdfd78c']]);
   b.fillStyle=shade;b.beginPath();b.moveTo(corner,Y-22);b.bezierCurveTo(corner+side*L*.8,Y-6,corner+side*L*.6,Y+4,corner+side*L,Y+30);b.bezierCurveTo(corner+L*side*.4,Y+23,corner+side*L*.21,Y+29,corner,Y+53);b.fill();
  }
  for(let i=0;i<4800;i++){b.fillStyle=r()<.5?'#5420330e':'#ffcecd1a';b.fillRect(x+r()*w,y+r()*h,2*r()+.1,.8)}
 }
 if(pack==='roby'){
  const shades=[
   [x+31,y+31,w-62,46,x+31,y+31,x+31,y+77,.51],
   [x+31,y+31,24,h-62,x+31,y+31,x+55,y+31,.33],
   [x+w-53,y+31,22,h-62,x+w-31,y+31,x+w-53,y+31,.31],
   [x+31,y+h-52,w-62,21,x+31,y+h-31,x+31,y+h-52,.26]
  ];
  for(const [x,y,w,h,ax,ay,bx,by,v] of shades)rect(b,x,y,w,h,grad(b,ax,ay,bx,by,[[0,'rgba(39,26,43,'+v+')'],[.46,'rgba(39,26,43,'+(v*.23)+')'],[1,'rgba(39,26,43,0)']]));
 }
 const rim=b.createRadialGradient(382,313,152,382,313,333);rim.addColorStop(0,'#34201500');rim.addColorStop(.8,'#34201504');rim.addColorStop(1,'#342015a0');rect(b,x,y,w,h,rim);b.restore();
 rect(p,x,y,w,h,grad(p,x+35,y,x+w,y+h,[[0,C.paper[2]],[.22,C.paper[1]],[.76,C.paper[0]],[1,C.paper[1]]]));
 p.save();paperRect(p);
 if(pack==='roby'){
   const cols=['#facb48','#ed795c','#6eb165','#a8d7e5','#315775'];
   for(let j=0;j<13;j++)for(let i=0;i<13;i++){
    const X=x+39*i+(j%2)*18,Y=y+39*j,co=cols[Math.floor(r()*cols.length)],v=14+r()*7;p.globalAlpha=.78;
    p.beginPath();for(let n=0;n<10;n++){const q=n*Math.PI/5-Math.PI/2,R=v*(n%2?.28:.65);p[n?'lineTo':'moveTo'](X+Math.cos(q)*R,Y+Math.sin(q)*R)}p.closePath();p.fillStyle=co;p.fill();p.globalAlpha=.3;p.beginPath();p.arc(X+16,Y+14,1.8,0,Math.PI*2);p.fill();
   }
 }else{
   p.strokeStyle='#f9c8b673';p.lineWidth=1;
   for(let j=0;j<11;j++)for(let i=0;i<11;i++){const X=x+47*i+20*(j%2),Y=y+48*j,R=4+r()*5;p.beginPath();for(let n=0;n<6;n++){const q=n*Math.PI/3;p.moveTo(X,Y);p.lineTo(X+R*Math.cos(q),Y+R*Math.sin(q));}p.stroke()}
 }
 p.globalAlpha=1;
 for(let i=0;i<7900;i++){p.fillStyle=r()<.5?'#ffe9dc14':'#06070720';p.fillRect(x+r()*w,y+r()*h,.5+r()*1.2,.3+r()*.8)}
 p.restore();
 const bow=tintBow.getContext('2d');bow.clearRect(0,0,W,H);
 const im=imgs.bow;if(im?.naturalWidth){
  bow.drawImage(im,0,0,320,320*im.naturalHeight/im.naturalWidth);bow.globalCompositeOperation='source-atop';bow.globalAlpha=.46;rect(bow,0,0,320,320,C.bow);bow.globalAlpha=1;bow.globalCompositeOperation='source-over';
 }
}
function giftBow(c,x,y,w,h,cast=true){
 if(pack==='original'){shaded(c,'bow',x,y,w,h);return}
 const im=imgs.bow;if(!im?.naturalWidth)return;const sw=320,sh=320*im.naturalHeight/im.naturalWidth,k=Math.min(w/sw,h/sh);
 c.save();if(cast){c.shadowColor='#22150db5';c.shadowBlur=15;c.shadowOffsetX=4;c.shadowOffsetY=9;}
 c.drawImage(tintBow,0,0,sw,sh,x+(w-sw*k)/2,y+(h-sh*k)/2,sw*k,sh*k);c.restore();
}
function paperRect(c){c.beginPath();c.rect(BOX.x,BOX.y,BOX.w,BOX.h);c.clip()}
function erase(c,p){if(!p||p.length<6)return;poly(c,p);c.fillStyle='#000';c.fill()}
function refresh(){
 const m=active.getContext('2d');m.clearRect(0,0,W,H);m.drawImage(mask,0,0);erase(m,pointer?.piece?.shape);
 const b=edge.getContext('2d');b.clearRect(0,0,W,H);b.fillStyle='#eddfc9';b.fillRect(BOX.x,BOX.y,BOX.w,BOX.h);
 b.globalCompositeOperation='destination-in';b.drawImage(active,0,1.8);
 b.globalCompositeOperation='destination-out';b.drawImage(active,0,0);b.globalCompositeOperation='source-over';
 const c=cache.getContext('2d');c.clearRect(0,0,W,H);c.drawImage(paper,0,0);c.globalCompositeOperation='destination-out';c.drawImage(active,0,0);c.globalCompositeOperation='source-over';c.drawImage(edge,0,0);
}
function grabbed(piece){ // Only freshly cut paper can be lifted: no floating duplicates over old holes.
 const k=insidePaper.getContext('2d');k.clearRect(0,0,W,H);k.save();paperRect(k);erase(k,piece.shape);k.globalCompositeOperation='destination-out';k.drawImage(mask,0,0);k.restore();
}
function peel(c,a,t,flying){
 let u=flying?clamp((t-a.t)/a.life):0;
 if(u>=1||!a.shape)return;
 const [x,y]=a.tip,[dx,dy]=a.dir,k=clamp(a.travel/105);
 const rise=7+22*k,theta=Math.atan2(dy,dx),turn=flying?u*(2.5+a.twist):0;
 const roll=.95+1.02*k+turn,co=Math.cos(roll);
 c.save();c.globalAlpha=flying?clamp((1-u)*7):1;
 c.translate(x+dx*(rise+u*137),y+dy*(rise+u*137)-10*k+u*u*110);
 c.rotate(theta+u*a.twist);c.scale(Math.max(.12,Math.abs(co)),1-.2*k+u*.16);c.rotate(-theta);c.translate(-x,-y);
 const img=flying?a.image:insidePaper;
 c.shadowColor='#22140d9c';c.shadowBlur=10+12*k;c.shadowOffsetY=6+k*9;c.shadowOffsetX=4;
 if(co<0){const temp=underside.getContext('2d');temp.clearRect(0,0,W,H);temp.drawImage(backing,0,0);temp.globalCompositeOperation='destination-in';temp.drawImage(img,0,0);temp.globalCompositeOperation='source-over';c.drawImage(underside,0,0)}
 else {const temp=underside.getContext('2d');temp.clearRect(0,0,W,H);temp.drawImage(paper,0,0);temp.globalCompositeOperation='destination-in';temp.drawImage(img,0,0);temp.globalCompositeOperation='source-over';c.drawImage(underside,0,0)}
 c.shadowColor='transparent';c.restore();
}
const backing=layer(),underside=layer();
function buildBacking(){
 const b=backing.getContext('2d'),r=random(937);
 rect(b,0,0,W,H,grad(b,130,60,520,490,[[0,'#eaddca'],[.46,'#c7ae93'],[.68,'#f2dfc7'],[1,'#bba085']]));
 for(let i=0;i<4300;i++){const x=r()*W,y=r()*H;b.fillStyle=r()<.5?'#694a2c20':'#fff9e833';b.fillRect(x,y,1+r()*4,.5+r()*.6)}
}
function whyGlow(c,x,y,r,o){
 if(o<=.005)return;
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba(255,230,159,'+(.78*o)+')');g.addColorStop(.14,'rgba(255,192,87,'+(.54*o)+')');
 g.addColorStop(.48,'rgba(237,117,43,'+(.25*o)+')');g.addColorStop(1,'rgba(255,128,50,0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function getLight(t,i){
 const onset=light?clamp((t-lightAt-i*16)/410):lightsLevel;
 return onset*onset*(3-2*onset)*(.91+.055*Math.sin(t*.004+i*.37)+.034*Math.cos(t*.0073+i*1.6));
}
function drawLights(t){
 cx.save();cx.beginPath();bulbs.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.quadraticCurveTo(173,183,182,179);
 cx.strokeStyle='#352920';cx.lineWidth=2.1;cx.stroke();cx.lineWidth=.55;cx.strokeStyle='#b594652e';cx.stroke();
 cx.globalCompositeOperation='screen';
 for(let i=0;i<bulbs.length;i++){const [x,y]=bulbs[i],l=getLight(t,i);whyGlow(cx,x,y,32+6*Math.sin(i),l*.84)}
 cx.globalCompositeOperation='source-over';
 for(let i=0;i<bulbs.length;i++){
  const [x,y]=bulbs[i],l=getLight(t,i);cx.fillStyle='#594166';cx.beginPath();cx.ellipse(x,y+1,3.8,4.7,i*.42,0,Math.PI*2);cx.fill();
  cx.fillStyle='#ac8457';cx.beginPath();cx.ellipse(x,y,2.1,2.7,i*.42,0,Math.PI*2);cx.fill();
  if(l>.005){cx.globalAlpha=l;cx.shadowColor='#ffc275';cx.shadowBlur=12;cx.fillStyle='#fff0c1';cx.beginPath();cx.ellipse(x,y,2.6,3.2,i*.42,0,Math.PI*2);cx.fill();
   cx.shadowBlur=0;cx.fillStyle='#fffbe5';cx.beginPath();cx.arc(x-.45,y-.7,1.05,0,Math.PI*2);cx.fill();cx.globalAlpha=1}
 }
 cx.restore();
}
function bounceLight(t){
 if(lightsLevel<.004)return;
 cx.save();cx.globalCompositeOperation='screen';
 const indices=[2,4,8,11,13,16,19,23];
 for(const i of indices){const [x,y]=bulbs[i];whyGlow(cx,x,y,48,getLight(t,i)*.41)}
 const l=getLight(t,8);whyGlow(cx,464,308,31,l*.19);whyGlow(cx,533,420,26,l*.24);whyGlow(cx,309,212,37,l*.25);
 cx.restore();
}
function glowCubes(t,frame){
 if(!frame.assembled){cubeLightAt=-1;return;}
 if(cubeLightAt<0)cubeLightAt=t;
 cx.save();cx.globalCompositeOperation='screen';const points=[[324,205],[434,193],[342,351],[382,347],[505,231],[521,207],[531,280]];
 for(let i=0;i<points.length;i++){const [x,y]=points[i],f=clamp((t-cubeLightAt-i*29)/375);whyGlow(cx,x,y,24+5*Math.sin(i*1.7),.68*f*(.90+.10*Math.sin(t*.0037+i*.82)))}
 cx.restore();modelActive ||= !reduced||t-cubeLightAt<700;
}
const BITES=[[39,-17,27],[-33,-18,27],[8,-65,31],[26,47,30],[-21,52,32],[0,9,38]],BITE_MAX=BITES.length;
const cookieSkin=layer();let cookieVersion=-1,crumbs=[];
function drawCookie(){
 if(cookieVersion!==bites){
  const k=cookieSkin.getContext('2d');k.clearRect(0,0,180,210);k.save();k.translate(90,105);
  sprite(k,'cookie',-56,-81,112,162);k.globalCompositeOperation='destination-out';
  for(let i=0;i<bites;i++){const [x,y,r]=BITES[i];for(let j=-1;j<=1;j++){k.beginPath();k.arc(x+j*r*.35,y-Math.abs(j)*r*.35,r*(j===0?.85:.58),0,6.284);k.fill()}}
  k.restore();cookieVersion=bites;
 }
 cx.shadowColor='#22150db5';cx.shadowBlur=15;cx.shadowOffsetX=4;cx.shadowOffsetY=9;cx.drawImage(cookieSkin,0,0,180,210,-90,-105,180,210);
}
function drawCrumbs(t){
 for(let i=crumbs.length-1;i>=0;i--){
  const q=crumbs[i],u=(t-q.t)/q.life;if(u>1){crumbs.splice(i,1);continue}
  cx.save();cx.globalAlpha=clamp((1-u)*3);cx.translate(q.x+q.dx*u,q.y+q.dy*u+31*u*u);cx.rotate(q.spin*u);
  cx.fillStyle=q.tint;cx.fillRect(-q.r,-q.r*.5,q.r*1.6,q.r);cx.restore();
 }
}
function printPhoto(focus=false, customImage=null){
 const im=customImage||imgs[pack];if(!im?.naturalWidth)return;
 const sc=Math.min((focus?556:370)/im.naturalWidth,(focus?520:370)/im.naturalHeight);
 const w=im.naturalWidth*sc,h=im.naturalHeight*sc;
 cx.save();cx.translate(384,312);cx.rotate(focus?0:-.055);
 cx.save();cx.shadowColor='#221509cf';cx.shadowBlur=18;cx.shadowOffsetY=9;rect(cx,-w/2-9,-h/2-9,w+18,h+18,'#f3e5d0');cx.restore();
 cx.drawImage(im,-w/2,-h/2,w,h);cx.restore();
}
function drawVacancies(slots){
 for(const {x,y,w,h,active} of slots){
  const left=x-w/2+.5,top=y-h/2+.5,W=w-1,H=h-1;
  cx.save();cx.beginPath();cx.roundRect(left,top,W,H,1.7);
  cx.fillStyle=grad(cx,left,top,left,top+H,[[0,'#e1aaa5'],[.25,'#f8dcd7'],[1,'#fff5ee']]);cx.fill();
  cx.strokeStyle=active?'#a3262f':'#bd4a50';cx.lineWidth=active?2.45:1.75;cx.stroke();
  cx.lineWidth=.85;cx.strokeStyle='#ab4a52';cx.beginPath();cx.moveTo(x-3,y);cx.lineTo(x+3,y);cx.moveTo(x,y-3);cx.lineTo(x,y+3);cx.stroke();
  cx.restore();
 }
}
function objects(t){
 modelActive=false;
 if(pack!=='original'){
  if(stage===0)return;
  if(photoOnly()){
   if(embedImage?.naturalWidth)printPhoto(false,embedImage);
   else if(stage===3){
    cx.save();cx.translate(384,312);
    cx.shadowColor='#39221670';cx.shadowBlur=22;cx.shadowOffsetY=12;
    cx.beginPath();cx.roundRect(-151,-68,302,136,18);cx.fillStyle='#fff3df';cx.fill();cx.shadowColor='transparent';
    cx.fillStyle='#713d49';cx.textAlign='center';cx.font='bold 27px Georgia';cx.fillText('Buon Natale!',0,-3);
    cx.font='18px Georgia';cx.fillText('Una sorpresa per te.',0,27);cx.restore();
   }
   return;
  }
  const frame=modelEngine?.tick(pack,stage===3,t);
  if(frame){drawVacancies(frame.vacancies);cv.dataset.slots=String(frame.vacancies.length);cv.dataset.lift=String(frame.lift.toFixed(2));cv.dataset.floating=String(frame.floating);cv.dataset.hovered=String(frame.hovered);if(pack==='viola'){cv.dataset.charm=frame.charm;cv.dataset.shadow=frame.shadow;}cx.drawImage(frame.image,view3D.x,view3D.y,view3D.w,view3D.h);modelActive=frame.anim;cv.dataset.loose=String(frame.loose||0);cv.dataset.magnet=frame.magnet?'on':'off';cv.dataset.model=frame.assembled?'assembled':'visible';if(pack==='roby'&&stage===3)glowCubes(t,frame)}
  else if(modelLoadFailed)printPhoto();
  return;
 }
 drawLights(t);
 cx.save();cx.translate(361,296);cx.rotate(-.12);shaded(cx,'card',-94,-141,190,268);cx.restore();
 if(bites<BITE_MAX){cx.save();cx.translate(241,344);cx.rotate(-.28);drawCookie();cx.restore()}
 drawCrumbs(t);
 cx.save();const dx=snow>0?Math.sin(snow*29)*Math.min(3,snow):0;cx.translate(dx,0);shaded(cx,'globe',...pos.globe);
 if(snow>0){const rng=random(992);cx.save();cx.beginPath();cx.ellipse(502,327,51,59,0,0,6.284);cx.clip();for(let i=0;i<72;i++){const x=448+rng()*108+Math.sin(t*.008+i)*7,y=271+(rng()*120+t*(.015+.05*rng()))%120;cx.globalAlpha=clamp(snow)*(.18+rng()*.75);cx.fillStyle='#fff9e8';cx.beginPath();cx.arc(x,y,.5+rng()*1.15,0,6.284);cx.fill()}cx.restore()}cx.restore();
 bounceLight(t);
}
function satin(c,x,y,w,h,vertical){
 c.save();c.shadowColor='#1b100bc2';c.shadowBlur=8;c.shadowOffsetY=3;c.shadowOffsetX=2;
 const stops=[[0,'#885364'],[.13,'#c48598'],[.28,'#edbed0'],[.47,'#e5aabc'],[.72,'#c78ca0'],[.83,'#d7a3b6'],[1,'#8e566d']].map(([t,c],i)=>[t,wrapPalette[pack]?.ribbon[i]||c]);
 rect(c,x,y,w,h,grad(c,x,y,vertical?x+w:x,vertical?y:y+h,stops));c.restore();
 c.save();c.globalAlpha=.52;c.strokeStyle='#f0c4d2';c.lineWidth=.55;c.strokeRect(x+.8,y+.8,w-1.6,h-1.6);c.restore();
}
const noteText={original:'Per te, con affetto.',roby:'Buon Natale, Roby! Ti mando un abbraccio grande.',viola:'Buon Natale, Viola! Ti voglio tanto bene.'};
function setTag(){
 const line=tag.querySelector('[data-tag-line]');if(line)line.textContent=noteText[pack];tag.dataset.theme=pack;
}
function drawTag(x,y,c=cx){
 if(pack==='original'){shaded(c,'tag',x,y,111,55);c.fillStyle='#76574d';c.font='italic 14px Georgia';c.textAlign='center';c.fillText('Per te',x+58,y+34);return}
 c.save();c.translate(x+4,y+2);
 const isR=pack==='roby', colors=isR?['#ded19d','#fff0b7','#5c4733']:['#d59ba9','#ffe0df','#783d56'];
 c.shadowColor='#26120ca1';c.shadowBlur=9;c.shadowOffsetY=4;
 const q=[[8,4],[100,4],[111,25],[101,48],[8,48],[0,38],[0,15]];poly(c,q);c.fillStyle=grad(c,1,1,110,50,[[0,colors[0]],[.44,colors[1]],[1,colors[0]]]);c.fill();
 c.shadowColor='transparent';c.lineWidth=.85;c.strokeStyle=colors[2];c.stroke();c.beginPath();c.arc(98,25,2.1,0,7);c.fillStyle=colors[2];c.fill();
 c.fillStyle=colors[2];c.font='italic 15px Georgia';c.textAlign='center';c.fillText(embedded?'Pacco '+slot:isR?'Per Roby':'Per Viola',55,31);
 c.save();c.translate(15,25);c.strokeStyle=colors[2];c.lineWidth=1.1;c.beginPath();if(isR){for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=j%2?3:7;c[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}c.closePath();}else for(let j=0;j<6;j++){c.moveTo(0,0);c.lineTo(7*Math.cos(j*Math.PI/3),7*Math.sin(j*Math.PI/3));}c.stroke();c.restore();c.restore();
}
const satinDefault=['#885364','#c48598','#edbed0','#e5aabc','#c78ca0','#d7a3b6','#8e566d'];
let ribbonEnd=null;
function cubicPoint(a,b,c,d,t){
 const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;
}
function ribbonCurve(A,B,C,D,n=31){
 return Array.from({length:n},(_,i)=>{const t=i/(n-1);return [0,1,2].map(k=>cubicPoint(A[k],B[k],C[k],D[k],t))});
}
let tableMask=null,lastClothPose='',maskA,maskB;
function tableFabricShadow(c,pts,wide){
 if(!tableMask){tableMask=document.createElement('canvas');tableMask.width=W/4;tableMask.height=H/4;
  maskA=new Float32Array(tableMask.width*tableMask.height);maskB=new Float32Array(maskA.length);}
 const pose=[pts[0].join(','),pts.at(-1).join(','),pts[pts.length>>1].join(',')].join('|');
 if(pose!==lastClothPose){
  const k=tableMask.getContext('2d',{willReadFrequently:true}),w=tableMask.width,h=tableMask.height;
  k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,w,h);k.setTransform(.25,0,0,.25,0,0);
  k.beginPath();for(let i=0;i<pts.length;i++){const [x,y,z]=pts[i];k[i?'lineTo':'moveTo'](x+5+z*.12,y+8+z*.19);}
  k.lineCap='round';k.lineJoin='round';k.lineWidth=wide*.90;k.strokeStyle='#35251d';k.stroke();
  const px=k.getImageData(0,0,w,h);softTableMask(px.data,w,h,maskA,maskB);k.putImageData(px,0,0);
  lastClothPose=pose;
 }
 c.drawImage(tableMask,0,0,W,H);
}
function fabric(c,pts,wide=15,table=false){
 const colors=wrapPalette[pack]?.ribbon||satinDefault;
 c.save();
 if(table)tableFabricShadow(c,pts,wide);
 else{
  c.beginPath();for(let i=0;i<pts.length;i++){const [x,y,h]=pts[i];c[i?'lineTo':'moveTo'](x+3+h*.12,y+4+h*.22)}
  c.lineCap='round';c.lineJoin='round';c.strokeStyle='#321c1250';c.shadowColor='#38201050';c.shadowBlur=5;c.lineWidth=wide*.76;c.stroke();c.shadowColor='transparent';
 }
 const edges=pts.map(([x,y,h],i)=>{
  const a=pts[Math.min(pts.length-1,i+1)],b=pts[Math.max(0,i-1)],L=Math.hypot(a[0]-b[0],a[1]-b[1])||1,t=i/(pts.length-1);
  const twist=Math.cos(t*(table?12.4:7.7)+h*.044), w=wide*(.13+.39*Math.abs(twist));
  const ux=-(a[1]-b[1])*w/L,uy=(a[0]-b[0])*w/L;
  return {a:[x+ux,y+uy],b:[x-ux,y-uy],twist,h}
 });
 for(let i=1;i<edges.length;i++){
  const p=edges[i-1],q=edges[i],A=p.a,B=p.b;
  const g=c.createLinearGradient(A[0],A[1],B[0],B[1]);(p.twist>=0?[colors[0],colors[2],colors[3],colors[6]]:[colors[6],colors[4],colors[1],colors[0]]).forEach((col,j)=>g.addColorStop([0,.31,.59,1][j],col));
  const dx=(pts[i][0]-pts[i-1][0])*.13,dy=(pts[i][1]-pts[i-1][1])*.13;
  poly(c,[[A[0]-dx,A[1]-dy],[q.a[0]+dx,q.a[1]+dy],[q.b[0]+dx,q.b[1]+dy],[B[0]-dx,B[1]-dy]]);c.fillStyle=g;c.fill();
  c.strokeStyle='#fff0e748';c.lineWidth=.55;c.beginPath();c.moveTo(...p.a);c.lineTo(...q.a);c.stroke();
 }
 c.restore();
}
function intact(c=cx,interactive=true){
 const p=interactive&&pointer?.kind==='bow'?pointer:null,s=p?clamp(p.travel/120):0;
 const rest=1-s*.91;
 const {x:kx,y:ky}=RIBBON_KNOT,{vertical:v,horizontal:h}=wrappedBands(rest);
 satin(c,v.x,v.y,v.w,v.h,true);
 satin(c,h.x,h.y,h.w,h.h,false);
 if(p&&s>0){
  const X=clamp(p.lastX,38,731),Y=clamp(p.lastY,50,584);
  const coilX=kx+(X-kx)*.25,coilY=ky+(Y-ky)*.22;
  const pm=ribbonCurve([kx,ky,0],[coilX-89*s,coilY+74*s,24*s],[X+57*s,Y-48*s,15*s],[X,Y,0],33);
  fabric(c,pm,25);
 }
 c.save();c.translate(kx,ky);c.rotate(clamp((p?.dy||0)*.0018,-.4,.4));c.scale(1+s*.12,1-s*.40);c.globalAlpha=1-s*.82;
 const opt=bowKnotOffset(242,179);giftBow(c,-opt.x+(p?.dx||0)*.12,-opt.y+(p?.dy||0)*.09,242,179);c.restore();
 c.save();c.translate(496,507);c.rotate(-.25);drawTag(-57,-24,c);c.restore();
}
function ribbonAside(t){
 const u=reduced?1:clamp((t-tStage)/970),slide=u*u*(3-2*u);
 const {x:kx,y:ky}=RIBBON_KNOT,A=ribbonEnd||[kx,ky],bend=slide<.78?Math.sin(slide/.78*Math.PI)*29:0;
 const curl=[];
 for(let i=0;i<65;i++){
  const q=i/64,[xf,yf,hf]=restRibbon(q);
  const d=1-q,x0=A[0]+(kx-A[0])*d+Math.sin(q*7)*23,y0=A[1]+(ky-A[1])*d-Math.sin(q*5)*31;
  const w=clamp((slide-.15*q)/(1-.15*q));
  curl.push([x0+(xf-x0)*w,y0+(yf-y0)*w-bend*Math.sin(q*Math.PI),(1-w)*bend*Math.sin(q*Math.PI)+w*hf]);
 }
 fabric(cx,curl,19,true);
 const bow=ribbonBowPose(slide,A),opt=bowKnotOffset(242,179),rad=104*bow.sx;
 cx.save();cx.translate(bow.x+5,bow.y+14);cx.scale(1,.55);
 const shade=cx.createRadialGradient(0,0,0,0,0,rad);
 shade.addColorStop(0,'#35251d42');shade.addColorStop(.58,'#35251d22');shade.addColorStop(1,'#35251d00');
 cx.fillStyle=shade;cx.fillRect(-rad,-rad,2*rad,2*rad);cx.restore();
 cx.save();cx.translate(bow.x,bow.y);cx.rotate(bow.rot);cx.scale(bow.sx,bow.sy);
 giftBow(cx,-opt.x,-opt.y,242,179,false);cx.restore();
 if(slide>.57){const k=clamp((slide-.57)/.43);cx.save();cx.globalAlpha=k;cx.translate(86,542);cx.rotate(-.25);cx.scale(.62,.62);drawTag(-38,-19);cx.restore()}
}
function tick(t){
 drawPending=0;if(dirty){if(pointer?.piece?.shape)grabbed(pointer.piece);refresh();dirty=false}now=t;const dt=Math.min(.045,(t-last)/1000||.016);last=t;lightsLevel=light?Math.min(1,lightsLevel+dt*2.35):Math.max(0,lightsLevel-dt*3.1);
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(scale,0,0,scale,sx,sy);
 cx.drawImage(pack==='viola'?focusBackground:background,0,0);
 objects(t);
 if(stage!==3){
  cx.drawImage(cache,0,0);
  if(stage===0)intact();else ribbonAside(t);
 }else ribbonAside(t);
 if(pointer?.piece?.shape&&!reduced)peel(cx,pointer.piece,t,false);
 if(!reduced)for(let i=scraps.length-1;i>=0;i--){
  const a=scraps[i];if(t-a.t>=a.life){scraps.splice(i,1);continue}if(t>=a.t)peel(cx,a,t,true);
 }

 if(enlarged==='card'){
  cx.save();const veil=cx.createRadialGradient(W/2,H/2,125,W/2,H/2,310);veil.addColorStop(0,'#30221dba');veil.addColorStop(.66,'#30221d86');veil.addColorStop(1,'#30221d00');rect(cx,0,0,W,H,veil);cx.translate(388,320);cx.rotate(-.045);if(pack==='original')shaded(cx,'card',-160,-248,320,496);cx.restore();if(pack!=='original')printPhoto(true);
 }
 snow=Math.max(0,snow-dt*.72);
 if(modelActive||scraps.some(a=>t-a.t<a.life)||crumbs.length||snow>0||(lightsLevel>0&&(!reduced||!light||lightsLevel<1))||stage>0&&t-tStage<990||!!pointer)schedule();
}
function schedule(){if(!drawPending)drawPending=requestAnimationFrame(tick)}
function size(){const b=cv.getBoundingClientRect(),D=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(b.width*D));cv.height=Math.max(1,Math.round(b.height*D));({scale,sx,sy}=giftViewport(cv.width,cv.height));schedule()}
function scenePoint(e){const b=cv.getBoundingClientRect();return [( (e.clientX-b.left)*cv.width/b.width-sx)/scale,((e.clientY-b.top)*cv.height/b.height-sy)/scale]}
function update(){
 const content=[['01 / Tira una delle code del fiocco','Sciogli il fiocco'],['02 / Strappa la carta trascinando sulla scatola','Strappa un lembo'],['03 / Scopri gli ultimi regali','Togli l’ultima carta'],['04 / Agita la palla di neve, assaggia il biscotto o accendi le luci','Accendi le luci']][stage];
 hint.textContent=stage===3&&pack!=='original'?(pack==='roby'?'Trascina un cubo · Toccalo per rimetterlo a posto':'Zaino di Viola · Trascinalo per ruotarlo'):content[0];adv.textContent=stage===3&&pack!=='original'?(pack==='roby'?'Ricomponi i cubi':'Vista frontale'):stage===3&&light?'Spegni le luci':content[1];
 if(disassemble)disassemble.hidden=stage!==3||pack!=='roby'||photoOnly();
 if(photoOnly()&&stage===3){hint.textContent='Buon Natale!';adv.hidden=true}else adv.hidden=false;
 if(embedded&&stage===3&&!photoOnly()&&pack==='viola')adv.hidden=true;
 if(reference){reference.hidden=embedded||stage!==3||pack==='original';reference.textContent=enlarged?'Chiudi la foto':'Foto originale'}
 cv.dataset.pack=pack;
 cv.dataset.stage=String(stage);cv.dataset.ripped=String(ripped);cv.dataset.bites=String(bites);cv.dataset.tears=String(paperCount);
 publishWrapState();
}
function play(kind){
 if(!music)return;
 try{ac ||= new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime;
 if(kind==='tear'||kind==='bite'){
  if(!noise){noise=ac.createBuffer(1,ac.sampleRate*.23|0,ac.sampleRate);const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
  const a=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();a.buffer=noise;f.type='bandpass';f.frequency.value=kind==='bite'?2500:1050+Math.random()*850;f.Q.value=.7;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(kind==='bite'?.12:.082,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.14);a.connect(f).connect(g).connect(ac.destination);a.start(t,Math.random()*.04,.17);
 }else for(let i=0;i<4;i++){const a=ac.createOscillator(),g=ac.createGain(),s=t+i*.063;a.type='sine';a.frequency.value=[523.25,659.25,783.99,1046.50][i]*(kind==='globe'?1.5:1);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.035,s+.018);g.gain.exponentialRampToValueAtTime(.0001,s+.42);a.connect(g).connect(ac.destination);a.start(s);a.stop(s+.43)}
 }catch(e){}
}
function untie(){if(stage!==0)return;ribbonEnd=pointer?.kind==='bow'?[pointer.lastX,pointer.lastY]:[RIBBON_KNOT.x,RIBBON_KNOT.y];stage=1;tStage=performance.now();play('chime');update();schedule()}
function makePiece(x,y,width=48){return {points:[[x,y]],width,seed:1+Math.floor(gen()*2e8),tip:[x,y],dir:[1,0],travel:0}}
function pull(a,x,y){
 appendTear(a,x,y);const n=a.points.length;if(n<4)return false;
 const p=a.points[n-1],q=a.points[Math.max(n-5,0)],d=Math.hypot(p[0]-q[0],p[1]-q[1])||1;
 a.tip=p;a.dir=[(p[0]-q[0])/d,(p[1]-q[1])/d];a.travel=Math.max(a.travel,n*6);a.shape=ribbon(a);return true;
}
function commit(a,force=false){
 if(!a?.shape||stage<1||stage>2)return;
 const n=sweptCells(cover,a.shape);if(!n&&!force){dirty=true;schedule();return}
 grabbed(a);const m=mask.getContext('2d');
 if(!reduced){const img=layer();img.getContext('2d').drawImage(insidePaper,0,0);scraps.push({...a,image:img,t:performance.now(),twist:(gen()-.45)*1.5,life:570+gen()*160});if(scraps.length>4)scraps.shift()}
 erase(m,a.shape);ripped+=n;paperCount++;
 if(embedded&&savedWrap!==null){const flat=a.shape.flatMap(([x,y])=>[x,y]);if(flat.length>2048||savedWrap.reduce((n,x)=>n+x.length,0)+flat.length>4096)savedWrap=null;else savedWrap.push(flat)}
 if(force||ripped>=3110){ripped=4096;stage=3;play('chime')}
 else if(ripped>=1810)stage=2;
 dirty=true;update();schedule();
}
function autoTear(){
 if(stage===2){const a=makePiece(BOX.x-25,316,260);pull(a,BOX.x+BOX.w+30,316);commit(a,true);return}
 let row=0,best=-1;for(let j=8;j<58;j+=11){let n=0;for(let k=Math.max(0,j-7);k<Math.min(64,j+8);k++)for(let i=0;i<64;i++)n+=!cover[k*64+i];if(n>best){best=n;row=j}}
 const y=BOX.y+(row+.5)*BOX.h/64,a=makePiece(BOX.x-65,y,91);
 pull(a,BOX.x+BOX.w+65,y-23);play('tear');commit(a);
}
function inside(x,y,[u,v,w,h]){return x>u&&x<u+w&&y>v&&y<v+h}
function toggle(){light=!light;if(light)lightAt=performance.now();play('chime');update();schedule()}
function shake(){snow=2.8;play('globe');schedule()}
function bite(){
 if(stage!==3||bites>=BITE_MAX)return;
 const [x,y]=BITES[bites++],c=Math.cos(-.28),s=Math.sin(-.28),t=performance.now();
 if(!reduced)for(let i=0;i<17;i++)crumbs.push({x:241+c*x-s*y+(gen()-.5)*8,y:344+s*x+c*y+(gen()-.5)*8,dx:(gen()-.5)*62,dy:-12-gen()*49,life:290+gen()*340,r:.8+gen()*2.2,spin:(gen()-.5)*14,t,tint:['#986135','#d39456','#fae3b2'][i%3]});
 play('bite');update();schedule()
}
function input(e){
 if(!loaded||!embedReady||pointer||e.button>0||(stage===3&&photoOnly()))return;
 const [x,y]=scenePoint(e);
 if(enlarged){enlarged='';update();schedule();return}
 if(stage===0&&inside(x,y,[424,475,105,59])){setTag();tag.hidden=!tag.hidden;play('chime');return}
 if(stage===0&&!inside(x,y,[390,332,236,163]))return;
 if((stage<3||pack!=='original')&&!inside(x,y,[BOX.x-12,BOX.y-12,BOX.w+24,BOX.h+24]))return;
 e.isTrusted&&cv.setPointerCapture(e.pointerId);cv.classList.add('drag');pointer={id:e.pointerId,x,y,lastX:x,lastY:y,dx:0,dy:0,travel:0,kind:stage===0?'bow':stage===3?(pack!=='original'?'model':inside(x,y,pos.globe)?'globe':inside(x,y,[187,270,99,169])?'cookie':inside(x,y,[272,164,159,249])?'card':'lights'):'tear'};if(pointer.kind==='model'&&pack==='roby')pointer.hasCube=modelEngine?.grip(x,y);schedule();
}
function clearCubeHover(){modelEngine?.clearHover();cv.classList.remove('cube-hover')}
function updateCubeHover(e){
 if(photoOnly()||pack!=='roby'||stage!==3||enlarged||e.pointerType!=='mouse'){clearCubeHover();return}
 const [x,y]=scenePoint(e);
 const visible=inside(x,y,[BOX.x,BOX.y,BOX.w,BOX.h])&&modelEngine?.hoverAt(x,y);
 if(visible)cv.classList.add('cube-hover');else clearCubeHover();
}
function moving(e){
 if(!pointer){updateCubeHover(e);return}if(e.pointerId!==pointer.id)return;const p=pointer,[x,y]=scenePoint(e),dx=x-p.lastX,dy=y-p.lastY,d=Math.hypot(dx,dy);
 if(d<.1)return;p.dx=x-p.x;p.dy=y-p.y;p.travel+=d;
 if(p.kind==='bow'&&p.travel>132){p.lastX=x;p.lastY=y;untie();p.kind='done'}
 if(p.kind==='tear'&&p.travel>14){
  p.piece ||= makePiece(p.x,p.y,e.pointerType==='touch'?57:48);
  if(pull(p.piece,clamp(x,BOX.x-70,BOX.x+BOX.w+70),clamp(y,BOX.y-70,BOX.y+BOX.h+70))){
   dirty=true;const t=performance.now();if(t>nextCrinkle){play('tear');nextCrinkle=t+119}
  }
 }
 if(p.kind==='globe'&&p.travel>10)snow=2.8;
 if(p.kind==='model'&&pack==='viola')modelEngine?.rotate(dx,dy);
 if(p.kind==='model'&&pack==='roby'&&p.hasCube&&p.travel>3)modelEngine?.drag(x,y);
 p.lastX=x;p.lastY=y;schedule();
}
function ending(e){
 if(!pointer||pointer.id!==e.pointerId)return;const p=pointer;pointer=null;cv.classList.remove('drag');
 if(p.kind==='tear'&&p.piece?.shape)commit(p.piece);
 if(p.kind==='model'&&pack==='roby'){modelEngine?.letGo(e.type!=='pointercancel'&&p.travel<14&&!p.hasCube);if(e.type!=='pointercancel'&&p.travel>=3)updateCubeHover(e)}
 if(e.type==='pointercancel')return;
 if(p.kind==='bow'&&p.travel>78){ribbonEnd=[p.lastX,p.lastY];untie();ribbonEnd=[p.lastX,p.lastY]}
 if(p.kind==='globe')shake();

 if(p.kind==='cookie'&&p.travel<14)bite();
 if(p.kind==='card'&&p.travel<14){enlarged='card';update();schedule()}
 if(p.kind==='lights'&&p.travel<14)toggle();
}
function reset(){clearCubeHover();ribbonEnd=null;delete cv.dataset.model;modelEngine?.reset(pack);paperCount=0;lightsLevel=0;lightAt=-1;cubeLightAt=-1;cover=new Uint8Array(4096);mask.getContext('2d').clearRect(0,0,W,H);scraps=[];stage=0;tStage=0;ripped=0;snow=0;light=false;bites=0;crumbs=[];enlarged='';tag.hidden=true;pointer=null;cv.classList.remove('drag');refresh();update();schedule()}
cv.addEventListener('pointerdown',input);cv.addEventListener('pointermove',moving);cv.addEventListener('pointerup',ending);cv.addEventListener('pointercancel',ending);cv.addEventListener('pointerleave',clearCubeHover);
cv.addEventListener('keydown',e=>{if(e.key==='Escape'){tag.hidden=true;enlarged='';update();schedule()}if(stage===3){if(pack==='original'&&e.key.toLowerCase()==='n')shake();if(pack==='original'&&e.key.toLowerCase()==='b')bite();if(!embedded&&e.key.toLowerCase()==='c'){clearCubeHover();enlarged=enlarged?'':'card';update();schedule()}
 if(!photoOnly()&&pack==='viola'&&e.key.startsWith('Arrow')){e.preventDefault();modelEngine?.rotate(e.key==='ArrowRight'?14:e.key==='ArrowLeft'?-14:0,e.key==='ArrowDown'?14:e.key==='ArrowUp'?-14:0)}}});
document.querySelector('#closeTag').onclick=()=>{tag.hidden=true;cv.focus()};
document.querySelector('#reset').onclick=()=>reset();
sound.onclick=()=>{music=!music;sound.setAttribute('aria-pressed',String(music));sound.setAttribute('aria-label',music?'Disattiva suono':'Attiva suono');sound.textContent=music?'♫':'♪';if(music)play('chime')};
adv.onclick=()=>{if(!embedReady)return;if(stage===0)untie();else if(stage===3){if(pack==='original')toggle();else modelEngine?.center()}else autoTear()};
for(const button of document.querySelectorAll('[data-gift]'))button.onclick=()=>{
 const next=button.dataset.gift;if(next===pack||pointer)return;
 const snapshot=saved[pack]?.canvas||layer();const c=snapshot.getContext('2d');c.clearRect(0,0,W,H);c.drawImage(mask,0,0);
 saved[pack]={canvas:snapshot,ripped,cover,stage,bites,light};pack=next;
 for(const b of document.querySelectorAll('[data-gift]'))b.setAttribute('aria-pressed',String(b===button));
 const previous=saved[next];build();reset();modelEngine?.select(next,previous?.stage===3);if(previous){
  mask.getContext('2d').drawImage(previous.canvas,0,0);({ripped,cover,stage,bites,light}=previous);
  tStage=performance.now()-900;update();refresh();schedule()}
};
for(const name of names){const im=new Image();im.src=photos[name]?'assets/regalo-'+name+'.jpg':'assets/'+name+'.webp';imgs[name]=im}
function makeGiftPreviews(){
 if(embedded)return;
 const selected=pack;
 for(const el of document.querySelectorAll('[data-gift] .gift-preview')){
  pack=el.closest('[data-gift]').dataset.gift;build();
  const c=el.getContext('2d'),k=.246;
  c.fillStyle='#fff';c.fillRect(0,0,el.width,el.height);
  c.save();
  c.setTransform(k,0,0,k,(el.width-BOX.w*k)*.5-BOX.x*k,(el.height-BOX.h*k)*.5-BOX.y*k-2);
  c.drawImage(background,0,0);c.drawImage(paper,0,0);intact(c,false);c.restore();
 }
 pack=selected;
}
function publishWrapState(){
 if(!embedded||!embedReady)return;
 const opened=stage===3,ribbon=stage>0,percent=opened?100:Math.round(ripped/4096*100);
 const eventKey=[stage,paperCount,ripped].join(':');
 if(eventKey===lastPublished)return;
 lastPublished=eventKey;
 const wrapV2=!opened&&ripped?(savedWrap!==null?{polygons:savedWrap}:{grid:btoa(String.fromCharCode(...cover)),count:paperCount}):null;
 window.parent.postMessage({type:'santa-wrap-state',data:{ribbon,opened,wrapV2,percent}},location.origin);
}
function offeredPhoto(photo){
 if(typeof photo!=='string')return null;
 try{const u=new URL(photo,location.href);return u.origin===location.origin&&['http:','https:','blob:'].includes(u.protocol)?u.href:null}catch{return null}
}
function setEmbeddedSound(enabled){
 music=enabled===true;sound.setAttribute('aria-pressed',String(music));sound.setAttribute('aria-label',music?'Disattiva suono':'Attiva suono');sound.textContent=music?'♫':'♪';
}
function restoreWrap(data){
 const m=mask.getContext('2d'),v=data.wrapV2;
 if(data.opened===true){stage=3;ripped=4096}
 else if(data.ribbon===true||v){stage=1}
 if(stage===1&&v&&Array.isArray(v.polygons)){
  for(const flat of v.polygons.slice(0,128)){
   if(!Array.isArray(flat)||flat.length<12||flat.length>2048||flat.length%2||flat.some(n=>!Number.isFinite(n)||Math.abs(n)>2048))continue;
   const shape=[];for(let i=0;i<flat.length;i+=2)shape.push([flat[i],flat[i+1]]);
   ripped+=sweptCells(cover,shape);erase(m,shape);savedWrap.push(flat);paperCount++;
  }
 }else if(stage===1&&typeof v?.grid==='string'&&v.grid.length<=5464){
  try{const cells=atob(v.grid);if(cells.length===4096){
   savedWrap=null;paperCount=Number(v.count)||1;
   m.fillStyle='#000';for(let i=0;i<4096;i++)if(cells.charCodeAt(i)===1){
    cover[i]=1;ripped++;m.fillRect(BOX.x+(i%64)*BOX.w/64,BOX.y+Math.floor(i/64)*BOX.h/64,BOX.w/64+.5,BOX.h/64+.5)
   }
  }}catch{}
 }else if(stage===1&&Array.isArray(data.pieces)){
  // Legacy flat pieces may already be open; only preserve an untied state if we cannot reproduce their geometry.
 }
 if(stage===1&&ripped>=1810)stage=2;
 tStage=performance.now()-1000;refresh();
}
if(embedded)window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==window.parent||e.data?.type!=='santa-wrap-init')return;
 const data=e.data.data;if(!data||typeof data!=='object')return;
 if(typeof data.sound==='boolean')setEmbeddedSound(data.sound);
 if(embedReady)return;
 forcePhoto=data.forcePhoto===true;
 restoreWrap(data);
 if(photoOnly()){
  const url=offeredPhoto(data.photo);
  if(url){const im=new Image();im.onload=()=>{embedImage=im;schedule()};im.src=url}
 }else prepare3D();
 embedReady=true;lastPublished=[stage,paperCount,ripped].join(':');update();schedule();
});
buildBacking();build();reset();if(!embedded)prepare3D();new ResizeObserver(size).observe(cv);size();
Promise.allSettled(Object.values(imgs).map(i=>i.decode())).then(()=>{loaded=true;cookieVersion=-1;makeGiftPreviews();build();refresh();schedule();cv.dataset.ready='true'});
}
