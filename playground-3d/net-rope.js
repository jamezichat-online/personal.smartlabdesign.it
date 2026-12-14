// Retina a nodi simulata come rete di corde (Verlet a passo fisso).
//  - 12 attacchi sul ferro, 8 anelli di nodi, maglia a diamante (2 corde per nodo)
//  - ogni corda ha una particella intermedia: puo' incurvarsi sotto gravita' e urti
//  - vincoli solo a trazione (la corda non spinge), rigidezza flessionale debole
//  - memoria di forma anisotropa: pendolo in orizzontale (k ~ g/profondita'), stretch in verticale
//  - contatto sfera/corda con attrito tangenziale e trascinamento della palla
//  - sonno: quando la retina e' ferma torna esattamente alla posa di riposo
import {G,R,RIM,HOOP} from './physics.js?v=34';

export const NET_DT=1/240,NET_N=12,NET_RINGS=8;
export const NET_DEPTH=[.0175,.112,.194,.268,.334,.392,.438,.472];
export const NET_RADII=[RIM-.002,.158,.128,.116,.109,.105,.103,.102];
export const CORD_R=.0033;
const REACH=R+CORD_R+.0012;

export function createNetRope(){
 const N=NET_N,RG=NET_RINGS,K=N*RG,TAU=Math.PI*2;
 const ea=[],eb=[];
 for(let j=0;j<RG-1;j++)for(let i=0;i<N;i++){
  ea.push(j*N+i);eb.push((j+1)*N+i);
  ea.push(j*N+i);eb.push((j+1)*N+(i+N+(j%2?1:-1))%N);
 }
 const E=ea.length,count=K+E;
 const rest=new Float64Array(count*3);
 let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647-.5;
 for(let j=0;j<RG;j++)for(let i=0;i<N;i++){
  const a=(i+(j%2)*.5)*TAU/N,k=(j*N+i)*3,r=NET_RADII[j]+(j>0?rnd()*.004:0);
  rest[k]=Math.cos(a)*r;rest[k+1]=HOOP.y-NET_DEPTH[j]+(j>0?rnd()*.004:0);rest[k+2]=Math.sin(a)*r;
 }
 // Lunghezza corda = 2.5% in piu' della distanza tra i nodi: lieve curvatura a riposo.
 const half=new Float64Array(E),midOff=new Float64Array(E*3);
 for(let e=0;e<E;e++){
  const a=ea[e]*3,b=eb[e]*3,m=(K+e)*3;
  const dx=rest[b]-rest[a],dy=rest[b+1]-rest[a+1],dz=rest[b+2]-rest[a+2],d0=Math.hypot(dx,dy,dz);
  const h=d0*1.012/2;half[e]=h;
  const sag=Math.sqrt(Math.max(0,h*h-d0*d0/4));
  const ux=dx/d0,uy=dy/d0,uz=dz/d0,dot=-uy;       // componente di (0,-1,0) lungo la corda
  let gx=-ux*dot,gy=-1-uy*dot,gz=-uz*dot;const gl=Math.hypot(gx,gy,gz)||1;
  gx/=gl;gy/=gl;gz/=gl;
  for(let c=0;c<3;c++){
   const mid=(rest[a+c]+rest[b+c])/2;
   rest[m+c]=mid+[gx,gy,gz][c]*sag;midOff[e*3+c]=[gx,gy,gz][c]*sag;
  }
 }
 const pos=rest.slice(),prev=rest.slice(),home=rest.slice();
 const kh=new Float64Array(count),kv=new Float64Array(count);
 for(let q=0;q<count;q++){
  let y;
  if(q<K)y=-(rest[q*3+1]-HOOP.y);else{const e=q-K;y=-(rest[ea[e]*3+1]+rest[eb[e]*3+1])/2+HOOP.y;}
  const depth=Math.max(0,y-.02),mid=q>=K;
  kh[q]=Math.min(120,Math.max(26,1.6*G/(depth+.04)))*(mid?.55:1);
  kv[q]=mid?110:300;
 }
 const params={wind:0,stiff:1,damp:2.4,friction:.6};
 const stats={contacts:0,kinetic:0};
 let t=0,calm=0,sleeping=true,pending=0,tick=0,wake=0;

 const near=b=>b&&b.p.y>HOOP.y-NET_DEPTH[RG-1]-REACH&&b.p.y<HOOP.y+REACH&&b.p.x*b.p.x+b.p.z*b.p.z<.37*.37;
 function pull(a,b,len){
  const ax=a*3,bx=b*3;
  const x=pos[bx]-pos[ax],y=pos[bx+1]-pos[ax+1],z=pos[bx+2]-pos[ax+2],d=Math.hypot(x,y,z);
  if(d<=len||d<1e-9)return;                      // corda lasca: nessuna spinta
  const s=(d-len)/d;
  if(a<N){pos[bx]-=x*s;pos[bx+1]-=y*s;pos[bx+2]-=z*s;return;}   // a e' fissato sul ferro
  pos[ax]+=x*s*.5;pos[ax+1]+=y*s*.5;pos[ax+2]+=z*s*.5;
  pos[bx]-=x*s*.5;pos[bx+1]-=y*s*.5;pos[bx+2]-=z*s*.5;
 }
 function collide(balls){
  let hits=0;
  for(const b of balls){
   if(!near(b))continue;
   const bx=b.p.x,by=b.p.y,bz=b.p.z,vx=b.v.x*NET_DT,vy=b.v.y*NET_DT,vz=b.v.z*NET_DT;
   for(let q=N;q<count;q++){
    const k=q*3,dx=pos[k]-bx,dy=pos[k+1]-by,dz=pos[k+2]-bz,d2=dx*dx+dy*dy+dz*dz;
    if(d2>=REACH*REACH||d2<1e-12)continue;
    const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,nz=dz/d,push=REACH-d;
    let ux=pos[k]-prev[k],uy=pos[k+1]-prev[k+1],uz=pos[k+2]-prev[k+2];
    pos[k]+=nx*push;pos[k+1]+=ny*push;pos[k+2]+=nz*push;
    // velocita' relativa alla palla: tolgo la parte entrante, attrito sulla tangente
    let rx=ux-vx,ry=uy-vy,rz=uz-vz;const vn=rx*nx+ry*ny+rz*nz;
    if(vn<0){rx-=vn*nx;ry-=vn*ny;rz-=vn*nz;}
    const f=1-params.friction;rx*=f;ry*=f;rz*=f;
    prev[k]=pos[k]-(vx+rx);prev[k+1]=pos[k+1]-(vy+ry);prev[k+2]=pos[k+2]-(vz+rz);
    hits++;
   }
  }
  stats.contacts=hits;
 }
 function substep(balls){
  t+=NET_DT;
  const damp=Math.exp(-params.damp*NET_DT),dt2=NET_DT*NET_DT,wind=params.wind,st=params.stiff;
  for(let q=N;q<count;q++){
   const k=q*3,gust=wind?wind*(1+.45*Math.sin(t*1.7+pos[k+1]*6)+.25*Math.sin(t*3.1+pos[k]*9)):0;
   for(let c=0;c<3;c++){
    const p=pos[k+c],v=(p-prev[k+c])*damp;
    let a=(rest[k+c]-p)*(c===1?kv[q]:kh[q])*st;
    if(c===0)a+=gust*1.8;else if(c===2)a+=gust*.6;
    prev[k+c]=p;pos[k+c]=p+v+a*dt2;
   }
  }
  for(let pass=0;pass<7;pass++){
   for(let e=0;e<E;e++){pull(ea[e],K+e,half[e]);pull(K+e,eb[e],half[e]);}
   // rigidezza flessionale: la particella di mezzo segue la corda tesa tra i nodi
   for(let e=0;e<E;e++){
    const a=ea[e]*3,b=eb[e]*3,m=(K+e)*3;
    for(let c=0;c<3;c++){const d=((pos[a+c]+pos[b+c])/2+midOff[e*3+c]-pos[m+c])*.09;pos[m+c]+=d;prev[m+c]+=d;}   // correzione solo di posizione: non inietta velocita'
   }
   collide(balls);
  }
  if(++tick%16===0){
   let kin=0;for(let q=N*3;q<count*3;q++){const v=pos[q]-prev[q];kin+=v*v;}
   stats.kinetic=Math.sqrt(kin/count)/NET_DT;
   if(stats.kinetic<.012&&!wind&&wake<=0)calm+=16*NET_DT;else calm=0;
   if(calm>.7){pos.set(home);prev.set(home);sleeping=true;calm=0;}
  }
 }
 function reset(){pos.set(home);prev.set(home);sleeping=true;calm=0;pending=0;}
 // Rilassa la posa di riposo contro i vincoli: da qui in poi 'home' e' lo stato a riposo reale.
 sleeping=false;for(let i=0;i<700;i++)substep([]);home.set(pos);prev.set(pos);sleeping=true;
 function step(balls){
  let anyNear=false;for(const b of balls)if(near(b)){anyNear=true;break;}
  if(anyNear){sleeping=false;wake=.5;}
  else if(wake>0)wake-=NET_DT;
  if(sleeping&&!params.wind)return false;
  sleeping=false;substep(balls);return true;
 }
 function advance(dt,balls){
  pending+=Math.min(.05,Math.max(0,dt));let ch=false;
  while(pending>=NET_DT){if(step(balls))ch=true;pending-=NET_DT;}
  return ch;
 }
 // Impulso locale (tocco con il dito o urto): velocita' in m/s con caduta gaussiana.
 function poke(x,y,z,dx,dy,dz,radius=.09,speed=2.2){
  sleeping=false;wake=.6;
  for(let q=N;q<count;q++){
   const k=q*3,d2=(pos[k]-x)**2+(pos[k+1]-y)**2+(pos[k+2]-z)**2;
   if(d2>radius*radius*4)continue;
   const f=Math.exp(-d2/(radius*radius))*speed*NET_DT;
   prev[k]-=dx*f;prev[k+1]-=dy*f;prev[k+2]-=dz*f;
  }
 }
 return {pos,rest,home,ea,eb,K,N,RG,E,count,params,stats,step,advance,poke,reset,get sleeping(){return sleeping;}};
}
