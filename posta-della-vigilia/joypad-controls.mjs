export const pressed=b=>Boolean(b?.pressed || (b?.value??0)>.55);
export function stick(x=0,y=0,dead=.19){
 const mag=Math.hypot(x,y);
 if(!Number.isFinite(mag)||mag<=dead)return [0,0];
 const k=((Math.min(1,mag)-dead)/(1-dead))**1.45/mag;
 return [x*k,y*k];
}
export function buttonEdges(previous,next){
 const down=[],up=[];
 for(let i=0;i<Math.max(previous.length,next.length);i++){
  if(pressed(next[i])&&!pressed(previous[i]))down.push(i);
  if(!pressed(next[i])&&pressed(previous[i]))up.push(i);
 }
 return {down,up};
}
export function directional(entries,point,dx,dy){
 let result=null,score=Infinity;
 for(const el of entries){
  const x=el.x-point.x,y=el.y-point.y;
  const forward=x*dx+y*dy,across=Math.abs(x*dy-y*dx);
  if(forward<4)continue;
  const s=forward+across*2.9;
  if(s<score){result=el;score=s;}
 }
 return result;
}
