import * as T from './vendor/three.module.min.js';
import {HOOP,RIM,WIRE} from './physics.js?v=8';

export function makeRimGeometry(){
 const p=[],indices=[],M=112,N=20,w=7,h=4;
 const mod=(a,n)=>(a+n)%n;
 const idx=(i,j)=>mod(i,M)*N+mod(j,N);
 const point=(i,j)=>{
  const a=i*2*Math.PI/M,b=j*2*Math.PI/N,r=RIM+WIRE*Math.cos(b);
  return [r*Math.sin(a),HOOP.y+WIRE*Math.sin(b),-r*Math.cos(a)];
 };
 for(let i=0;i<M;i++)for(let j=0;j<N;j++)p.push(...point(i,j));
 for(let i=0;i<M;i++)for(let j=0;j<N;j++){
  const ci=i>=M-w?i-M:i,cj=j>=N-h?j-N:j;
  if(ci>=-w&&ci<w&&cj>=-h&&cj<h)continue;
  const a=idx(i,j),b=idx(i+1,j),c=idx(i+1,j+1),d=idx(i,j+1);
  indices.push(a,d,b,b,d,c);
 }
 // The outer rear patch of the ring continues into a flared saddle, a folded
 // neck and finally the mounting flange. They share actual vertices.
 const boundary=[];
 for(let i=-w;i<w;i++)boundary.push([i,-h]);
 for(let j=-h;j<h;j++)boundary.push([w,j]);
 for(let i=w;i>-w;i--)boundary.push([i,h]);
 for(let j=h;j>-h;j--)boundary.push([-w,j]);
 let prev=boundary.map(([i,j])=>idx(i,j));
 const sections=[
 // z, half width, top relative to rim, bottom, amount of profile rounding
  [-.247,.090,.010,-.030,.28],
  [-.256,.092,.012,-.041,.18],
  [-.273,.084,.013,-.045,.14],
  [-.309,.065,.013,-.053,.12],
  [-.377,.065,.013,-.074,.12],
  [-.425,.067,.013,-.078,.12],
  [-.435,.069,.014,-.079,.12],
  [-.438,.087,.024,-.088,.12],
  [-.442,.090,.027,-.091,.12],
  [-.450,.090,.027,-.091,.12],
 ];
 const along=(x)=>x*(1+.07*(1-x*x));
 for(const [z,sx,top,bottom,round] of sections){
  const next=boundary.map(([i,j])=>{
   const nx=along(i/w),ny=j/h;
   const k=p.length/3, corner=(Math.abs(nx)*Math.abs(ny))**6;
   p.push(nx*sx*(1-round*.11*corner),HOOP.y+(top+bottom)/2+ny*(top-bottom)/2*(1-round*.18*corner),z);
   return k;
  });
  for(let k=0;k<prev.length;k++){
   const j=(k+1)%prev.length;
   indices.push(prev[j],prev[k],next[k],prev[j],next[k],next[j]);
  }
  prev=next;
 }
 const center=p.length/3;p.push(0,HOOP.y-.032,sections.at(-1)[0]);
 for(let k=0;k<prev.length;k++)indices.push(center,prev[(k+1)%prev.length],prev[k]);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
 return g;
}
