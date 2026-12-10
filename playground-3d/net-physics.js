import {R,RIM,HOOP} from './physics.js?v=8';

export const NET_DT=1/120,NET_ANCHORS=12;
export const NET_Y=[HOOP.y-.026,HOOP.y-.124,HOOP.y-.218,HOOP.y-.315,HOOP.y-.422];
const radii=[RIM-.007,.193,.165,.135,.123], n=NET_ANCHORS, stride=n*3;
const reach=R+.004;
const inReach=b=>b?.p.y>NET_Y.at(-1)-reach&&b.p.y<NET_Y[0]+reach&&b.p.x*b.p.x+b.p.z*b.p.z<.365**2;
export function createNetSolver(){
 const rest=new Float64Array(n*radii.length*3),edges=[],lengths=[];
 for(let j=0;j<radii.length;j++)for(let i=0;i<n;i++){
  const a=(i+(j%2)*.5)*Math.PI*2/n,k=(j*n+i)*3;
  const ripple=j===0?0:(j/4)**2*(Math.sin(i*2.39)*.004+Math.cos(i*.83)*.003);
  const r=radii[j]+ripple*.75;
  rest[k]=Math.cos(a)*r;rest[k+1]=NET_Y[j]+ripple;rest[k+2]=Math.sin(a)*r;
 }
 const pos=rest.slice(),prev=rest.slice();
 const edge=(a,b)=>{
  a*=3;b*=3;
  edges.push([a,b]);
  lengths.push(Math.hypot(rest[a]-rest[b],rest[a+1]-rest[b+1],rest[a+2]-rest[b+2]));
 };
 for(let j=0;j<radii.length-1;j++)for(let i=0;i<n;i++){
  edge(j*n+i,(j+1)*n+i);
  edge(j*n+i,(j+1)*n+(i+n+(j%2?1:-1))%n);
 }
 let pending=0,awake=0;
 const candidates=[];
 function collide(b){
  if(!b)return;
  const {x,y,z}=b.p;
  for(let k=stride;k<pos.length;k+=3){
   const dx=pos[k]-x,dy=pos[k+1]-y,dz=pos[k+2]-z,d2=dx*dx+dy*dy+dz*dz;
   if(d2>=reach*reach||d2<1e-10)continue;
   const move=reach/Math.sqrt(d2)-1;
   pos[k]+=dx*move;pos[k+1]+=dy*move;pos[k+2]+=dz*move;
   // Lose energy to drag on the ball without pulling every other cord.
   prev[k]+=dx*move*.42;prev[k+1]+=dy*move*.42;prev[k+2]+=dz*move*.42;
  }
 }
 function advanceStep(){
  for(let i=stride;i<pos.length;i++){
   const p=pos[i],delta=p-prev[i];
   pos[i]=p+.967*delta+(rest[i]-p)*(i%3===1?.021:.008);
   prev[i]=p;
  }
  for(let pass=0;pass<5;pass++){
   for(let j=0;j<edges.length;j++){
    const [a,b]=edges[j],x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2],len=Math.hypot(x,y,z);
    if(len<.00001)continue;
    const anchored=a<stride;
    const d=(len-lengths[j])/len*(anchored?.8:.4)*(len<lengths[j]?.22:1);
    if(!anchored){pos[a]+=x*d;pos[a+1]+=y*d;pos[a+2]+=z*d;}
    pos[b]-=x*d;pos[b+1]-=y*d;pos[b+2]-=z*d;
   }
   for(const b of candidates)collide(b);
  }
 }
 function gather(ball,loose){
  candidates.length=0;
  if(inReach(ball))candidates.push(ball);
  for(const item of loose){const b=item.ball??item;if(b!==ball&&inReach(b))candidates.push(b);}
 }
 function tick(ball,loose){gather(ball,loose);advanceStep();}
 function reset(){pos.set(rest);prev.set(rest);pending=awake=0;}
 function advance(dt,ball,loose){
  gather(ball,loose);
  if(candidates.length)awake=2.2;
  if(awake<=0)return false;
  dt=Math.max(0,Math.min(.05,dt));pending+=dt;awake-=dt;
  let changed=false;
  while(pending>=NET_DT){advanceStep();pending-=NET_DT;changed=true;}
  if(awake<=0){reset();return true;}
  return changed;
 }
 return {rest,pos,edges,tick,advance,reset};
}
