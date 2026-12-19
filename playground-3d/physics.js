import {HOME,homeFacadeX,homeGap} from './home-layout.js?v=home2';
export const G=9.81, R=.119, RIM=.2286, WIRE=.012, HOOP={x:0,y:3.05,z:0};
export const VENICE_RETURN_Z=20.32;
export const BOARD={z:-.37};   // piano del vetro (faccia anteriore): 12,8 cm dal tubo del ferro
export const courtTarget=(z,beach,previous=0)=>!beach?0:z>11.05?VENICE_RETURN_Z:z<9.27?0:previous;
export const STATIONS=[[-6.45,.66],[-4.7,4.7],[0,6.75],[4.7,4.7],[6.45,.66]];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function powerAt(ms){const p=((ms/1150)%2+2)%2; return .24+.76*(p<=1?p:2-p)}
// Keep the upper surface rotating opposite to the shot's horizontal travel.
export function backspinAxis(v){
 const d=Math.hypot(v.x,v.z);
 return d>1e-8?{x:-v.z/d,y:0,z:v.x/d}:{x:1,y:0,z:0};
}
export function scrollBallDelta(delta,mode,viewport){
 const pixels=delta*(mode===1?16:mode===2?viewport:1);
 return clamp(pixels,-140,140)*.013;
}
export function practiceMove(x,z,dx,dz,beach=false){
 const nx=clamp(x+dx,-7.35,7.35), nz=clamp(z+dz,-2.75,beach?23.07:12.85);
 const clear=(a,b)=>Math.hypot(a,b+2.16)>=.30&&(!beach||Math.hypot(a,b-VENICE_RETURN_Z-2.16)>=.30);
 if(clear(nx,nz))return {x:nx,z:nz};
 if(clear(nx,z))return {x:nx,z};
 if(clear(x,nz))return {x,z:nz};
 return {x,z};
}
export function shotOrigin(x,z,target=0){
 if(target)return turnAtOtherHoop(shotOrigin(-x,target-z));
 const d=Math.hypot(x,z), fx=d>1e-7?x/d:0, fz=d>1e-7?z/d:1;
 const reach=Math.min(1.35,d*(.87-.31*clamp((d-.4)/1.8,0,1))), lateral=.15*clamp(d/2,.22,1);
 return {x:x-fx*reach-fz*lateral,y:1.52,z:z-fz*reach+fx*lateral};
}
// Metres, seconds and radians. Restitution and friction are independent.
// The dry-floor rebound is calibrated using a size 7 regulation drop.
export const fixedDt=1/240;
const AIR=.0175, MAGNUS=.0029, INV_INERTIA=1/(.64*R*R);
const AIR_SPIN=.075, FLOOR_E=.79, FLOOR_FRICTION=.31;
const hypot3=q=>Math.hypot(q.x,q.y,q.z);
const zero=()=>({x:0,y:0,z:0});
function advanceAir(p,v,w,dt){
 const drag=AIR*hypot3(v);
 const ax=-drag*v.x+MAGNUS*(w.y*v.z-w.z*v.y);
 const ay=-G-drag*v.y+MAGNUS*(w.z*v.x-w.x*v.z);
 const az=-drag*v.z+MAGNUS*(w.x*v.y-w.y*v.x);
 p.x+=(v.x+ax*.5*dt)*dt;p.y+=(v.y+ay*.5*dt)*dt;p.z+=(v.z+az*.5*dt)*dt;
 v.x+=ax*dt;v.y+=ay*dt;v.z+=az*dt;
}
let calibrated=null;
function neutral(p,t){
 if(calibrated&&p.x===calibrated.x&&p.y===calibrated.y&&p.z===calibrated.z)return calibrated.v;
 const v={x:-p.x/t,y:(HOOP.y-p.y)/t+.5*G*t,z:-p.z/t};
 const a=backspinAxis(v),w={x:a.x*12.62,y:0,z:a.z*12.62};
 const n=Math.ceil(t*38),dt=t/n;
 // Calibrate the neutral hand release once per position. In-flight there is
 // no tracking or steering: aim/power simply change the launch velocity.
 for(let j=0;j<4;j++){
  const q={...p},u={...v};
  for(let i=0;i<n;i++)advanceAir(q,u,w,dt);
  v.x-=q.x/t;v.y+=(HOOP.y-q.y)/t;v.z-=q.z/t;
 }
 calibrated={...p,v};return v;
}
const turnAtOtherHoop=p=>({x:-p.x,y:p.y,z:VENICE_RETURN_Z-p.z});
export function launch(p, power, ax=0, ay=0,target=0){
 if(target===VENICE_RETURN_Z){
  const shot=launch(turnAtOtherHoop(p),power,ax,ay);shot.p={...p};
  shot.v.x*=-1;shot.v.z*=-1;shot.w.x*=-1;shot.w.z*=-1;return shot;
 }
 const d=Math.max(.001,Math.hypot(p.x,p.z)), level=clamp(power,.24,1);
 let t=1.09+d*.052;
 if(p.z<-.30&&d<.90)t=Math.max(t,1.58);
 const behind=BOARD.z-R;
 if(p.z<behind){
  const u=(behind-p.z)/-p.z;
  if(u>.035&&u<.95&&Math.abs(p.x*(1-u))<.92+R){
   const rise=4.26-(p.y+(HOOP.y-p.y)*u);
   t=Math.max(t,Math.min(2.08,Math.sqrt(Math.max(0,2*rise/(G*u*(1-u))))));
  }
 }
 const base=neutral(p,t),gain=1+(level-.66)*.92;
 const v={x:base.x*gain+p.z/d*ax*1.14,y:base.y+(level-.66)*1.75+ay*.72,z:base.z*gain-p.x/d*ax*1.14};
 const spin=backspinAxis(v),omega=8+level*7;
 return {p:{...p},v,w:{x:spin.x*omega,y:0,z:spin.z*omega},age:0,made:false,resolved:false,sleeping:false};
}
// A contact impulse affects both linear velocity and the torque on the shell.
function contact(ball,nx,ny,nz,e,mu,load=0){
 const v=ball.v,w=ball.w;
 const rx=-nx*R,ry=-ny*R,rz=-nz*R;
 const sx=v.x+w.y*rz-w.z*ry,sy=v.y+w.z*rx-w.x*rz,sz=v.z+w.x*ry-w.y*rx;
 const vn=sx*nx+sy*ny+sz*nz,normal=Math.max(0,-(1+e)*vn);
 let tx=sx-vn*nx,ty=sy-vn*ny,tz=sz-vn*nz;
 const slip=Math.hypot(tx,ty,tz);
 const k=-Math.min(1/(1+R*R*INV_INERTIA),mu*Math.max(load,normal)/Math.max(slip,1e-8));
 tx*=k;ty*=k;tz*=k;
 v.x+=normal*nx+tx;v.y+=normal*ny+ty;v.z+=normal*nz+tz;
 w.x+=(ry*tz-rz*ty)*INV_INERTIA;w.y+=(rz*tx-rx*tz)*INV_INERTIA;w.z+=(rx*ty-ry*tx)*INV_INERTIA;
 return Math.max(0,-vn);
}
function report(c,type,strength,ball){
 if(strength<.025)return;
 c.impact?.(type,strength);
 if(type==='floor'){if(strength>.69)c.floor?.(strength);}
 else if(type==='rim'||type==='glass'||type==='post'){if(strength>.33)c.rim?.(strength);}
 else if(strength>1.0)c.floor?.(strength*.48);
}
function floorContact(ball,dt,c){
 const {p,v,w}=ball;
 if(p.y>R+.00003||v.y>0)return;
 p.y=R;
 const dropping=-v.y;
 report(c,'floor',contact(ball,0,1,0,dropping>.63?(ball.homeCourt?.73:FLOOR_E):0,FLOOR_FRICTION,G*dt),ball);
 if(dropping>.63)return;
 v.y=0;
 const rate=Math.hypot(v.x,v.z),ratio=rate>.001?Math.max(0,1-(.36+.037*rate)*dt/rate):0;
 v.x*=ratio;v.z*=ratio;
 w.x*=ratio;w.y*=Math.exp(-2.5*dt);w.z*=ratio;
 if(rate<.055&&hypot3(w)<.6){
  v.x=v.z=w.x=w.y=w.z=0;ball.sleeping=true;
 }
}
function hoopContact(ball,px,py,pz,dt,c,basketZ){
 const {p,v}=ball;
 // Torus: closest point on the centerline of the cylindrical metal rim.
 if(Math.abs(p.y-HOOP.y)<R+WIRE && Math.abs(p.x)<RIM+R+WIRE && Math.abs(p.z)<RIM+R+WIRE){
  const d=Math.hypot(p.x,p.z);const sx=d>.001?p.x/d*RIM:RIM,sz=d>.001?p.z/d*RIM:0;
  let nx=p.x-sx,ny=p.y-HOOP.y,nz=p.z-sz;
  const n=Math.hypot(nx,ny,nz),r=R+WIRE;
  if(n<r&&n>1e-7){
   nx/=n;ny/=n;nz/=n;p.x=sx+nx*(r+.0002);p.y=HOOP.y+ny*(r+.0002);p.z=sz+nz*(r+.0002);
   report(c,'rim',contact(ball,nx,ny,nz,.62,.27),ball);
  }
 }
 const boardW=ball.homeCourt?HOME.boardWidth*.5:.92,boardMin=ball.homeCourt?HOME.boardBottom:2.91,boardMax=ball.homeCourt?HOME.boardTop:4.02;
 if(Math.abs(p.x)<boardW+R && p.y>boardMin-R && p.y<boardMax+R){
  const front=BOARD.z+R,back=BOARD.z-R;
  if(pz>=front&&p.z<front&&v.z<0){p.z=front;report(c,'glass',contact(ball,0,0,1,.69,.19),ball);}
  else if(pz<=back&&p.z>back&&v.z>0){p.z=back;report(c,'glass',contact(ball,0,0,-1,.69,.19),ball);}
 }
 // Upright steel support, and the actual height of the chain-link enclosure.
 const support=ball.homeCourt?HOME.postZ:-2.16,pad=ball.homeCourt?.075:.10;
 if(p.y<3.54+R&&Math.abs(p.x)<pad+R&&Math.abs(p.z-support)<pad+R){
  const d=Math.hypot(p.x,p.z-support),r=pad+R;
  if(d<r&&d>1e-7){
   const nx=p.x/d,nz=(p.z-support)/d;p.x=nx*r;p.z=support+nz*r;
   report(c,'post',contact(ball,nx,0,nz,.48,.29),ball);
  }
 }
 if(!ball.resolved&&py>=HOOP.y&&p.y<HOOP.y&&v.y<0){
  const k=(py-HOOP.y)/(py-p.y);
  if(Math.hypot(px+(p.x-px)*k,pz+(p.z-pz)*k)<RIM-R+.008){
   ball.made=true;ball.resolved=true;c.basket?.(-v.y,basketZ);
  }
 }
 if(ball.made&&p.y<3.01&&p.y>2.59&&Math.hypot(p.x,p.z)<.24&&v.y<0){
  const catchNet=Math.exp(-2.8*dt);
  v.y*=catchNet;v.x*=catchNet;v.z*=catchNet;
 }
}
export function step(ball,dt,c={}){
 if(!ball.w)ball.w=zero();
 ball.age+=dt;
 if(ball.sleeping)return ball;
 const {p,v,w}=ball,py=p.y,pz=p.z,px=p.x;
 advanceAir(p,v,w,dt);
 const decay=Math.exp(-AIR_SPIN*dt);w.x*=decay;w.y*=decay;w.z*=decay;
 if(ball.homeCourt){
  const co=Math.cos(HOME.boardYaw),si=Math.sin(HOME.boardYaw);
  const local=(q)=>{const a=q.x,b=q.z;q.x=co*a-si*b;q.z=si*a+co*b;};
  const world=(q)=>{const a=q.x,b=q.z;q.x=co*a+si*b;q.z=co*b-si*a;};
  local(p);local(v);local(w);
  hoopContact(ball,co*px-si*pz,py,si*px+co*pz,dt,c,HOOP.z);
  world(p);world(v);world(w);
 }else hoopContact(ball,px,py,pz,dt,c,HOOP.z);
 if(ball.openCourt&&ball.twin!==false&&p.z>VENICE_RETURN_Z-1.6){
  // The other assembly is this same geometry turned 180° about Y.
  p.x=-p.x;p.z=VENICE_RETURN_Z-p.z;v.x=-v.x;v.z=-v.z;w.x=-w.x;w.z=-w.z;
  hoopContact(ball,-px,py,VENICE_RETURN_Z-pz,dt,c,VENICE_RETURN_Z);
  p.x=-p.x;p.z=VENICE_RETURN_Z-p.z;v.x=-v.x;v.z=-v.z;w.x=-w.x;w.z=-w.z;
 }
 if(ball.homeCourt){
   const xmin=homeFacadeX(p.z,R)+R,prevMin=homeFacadeX(pz,R)+R,xmax=(homeGap(p.z,R)?HOME.pathEnd:HOME.x1)-R,zmin=HOME.z0+R,zmax=HOME.z1-R;
   // The solid house reaches the balcony. The garden's low walls do not trap high shots.
   if(px>=prevMin&&p.x<xmin&&p.y<7.23){
    if(prevMin<xmin&&pz!==p.z){const towardFar=p.z>pz;p.z=towardFar?HOME.recess1-R:HOME.recess0+R;report(c,'fence',contact(ball,0,0,towardFar?-1:1,.61,.35),ball);}
    else {p.x=xmin;report(c,'fence',contact(ball,1,0,0,.61,.35),ball);}
   }
   if(px<=xmax&&p.x>xmax&&p.y<.72+R){p.x=xmax;report(c,'fence',contact(ball,-1,0,0,.49,.43),ball);}
   if(pz>=zmin&&p.z<zmin&&p.y<.82+R){p.z=zmin;report(c,'fence',contact(ball,0,0,1,.49,.43),ball);}
   if(pz<=zmax&&p.z>zmax&&p.y<1.38+R){p.z=zmax;report(c,'fence',contact(ball,0,0,-1,.44,.33),ball);}
 }
 if(!ball.openCourt&&p.y<4.43+R){
  const limit=8.05-R;
  if(Math.abs(px)<=limit&&Math.abs(p.x)>limit){const sign=Math.sign(p.x);p.x=sign*limit;report(c,'fence',contact(ball,-sign,0,0,.39,.39),ball);}
  const minZ=-3.64+R,maxZ=14.1-R;
  if(pz>=minZ&&p.z<minZ){p.z=minZ;report(c,'fence',contact(ball,0,0,1,.39,.39),ball);}
  else if(pz<=maxZ&&p.z>maxZ){p.z=maxZ;report(c,'fence',contact(ball,0,0,-1,.39,.39),ball);}
 }
 floorContact(ball,dt,c);
 if(!ball.resolved&&(ball.age>3.9 || p.y<1.6&&v.y<=0)){ball.resolved=true;c.miss?.();}
 return ball;
}
const previewCallbacks={impact(type,amount){if(amount>.38)previewImpact=true}};
let previewImpact=false;
export function sampleGuide(shot,out){
 const ball={...shot,p:{...shot.p},v:{...shot.v},w:{...shot.w}},count=out.length/3;
 let last=0;
 previewImpact=false;
 for(let i=0;i<count;i++){
  const tickGoal=24+i*10;
  while(last<tickGoal&&!previewImpact){step(ball,fixedDt,previewCallbacks);last++;}
  const j=i*3;out[j]=ball.p.x;out[j+1]=ball.p.y;out[j+2]=ball.p.z;
  if(previewImpact)return i+1;
 }
 return count;
}

export function visibleBasket(x,z,yaw,targets=[0,VENICE_RETURN_Z]){
 const fx=Math.sin(yaw),fz=Math.cos(yaw);
 let best=null,alignment=.925;
 for(const target of targets){
  const dz=target-z, length=Math.hypot(x,dz);
  if(length<.35)continue;
  const dot=(-x*fx+dz*fz)/length;
  if(dot>alignment){best=target;alignment=dot;}
 }
 return best;
}
export function launchForward(p,power,yaw,pitch){
 const level=clamp(power,.24,1),base=1.5+level*9.1;
 const heading=clamp(pitch*.56,-.39,.42);
 const v={x:Math.sin(yaw)*base,y:2.9+level*5.15+heading*4.4,z:Math.cos(yaw)*base};
 const spin=backspinAxis(v),omega=8+level*7;
 return {p:{...p},v,w:{x:spin.x*omega,y:0,z:spin.z*omega},age:0,made:false,resolved:false,sleeping:false};
}
