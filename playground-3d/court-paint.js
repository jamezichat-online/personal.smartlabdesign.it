import {HOOP} from './physics.js?v=8';

// Keep the compact outdoor footprint. Size the two arcs independently
// around their actual reference points: the basket and the free-throw stripe.
const far=-2.84,freeZ=HOOP.z+4.18,side=6.62,r=6.75,cut=Math.acos(side/r);
export const courtPaint={
 bounds:{side:7.42,far,near:12.94},
 lane:{side:2.4,end:freeZ},
 free:{x:0,z:freeZ,r:1.8},
 three:{x:HOOP.x,z:HOOP.z,r,side,start:cut,end:Math.PI-cut,join:HOOP.z+r*Math.sin(cut)}
};
const threePointLineHalfWidth=.032;
const cornerStation=side+.16,wingStation=(r+.16)*Math.SQRT1_2;
export const threePointStations=[
 [-cornerStation,.66],[-wingStation,wingStation],[0,r+.16],[wingStation,wingStation],[cornerStation,.66],
];

// The arc and the straight corner segments share their dimensions with the painted markings.
export function pointsForBasket(x,z,basketZ=HOOP.z){
 const {three}=courtPaint;
 const dx=Math.abs(x-three.x),dz=basketZ===HOOP.z?z-three.z:basketZ-z;
 const limit=threePointLineHalfWidth;
 const onOrInside=dz<=three.join-three.z?dx<=three.side+limit:Math.hypot(dx,dz)<=three.r+limit;
 return onOrInside?2:3;
}
export function drawCourtPaint(c,w,h){
 const {bounds,lane,free,three}=courtPaint;
 const X=x=>(x+7.5)*w/15,Z=z=>(z+2.9)*h/15.9;
 c.fillStyle='#bd974d';c.fillRect(X(-lane.side+.01),Z(bounds.far+.01),X(lane.side-.01)-X(-lane.side+.01),Z(lane.end)-Z(bounds.far+.01));
 c.strokeStyle='#e7e5d8';c.lineWidth=4.4;
 c.strokeRect(X(-bounds.side),Z(bounds.far),X(bounds.side)-X(-bounds.side),Z(bounds.near)-Z(bounds.far));
 c.strokeRect(X(-lane.side),Z(bounds.far),X(lane.side)-X(-lane.side),Z(lane.end)-Z(bounds.far));
 const a=(x,z,r,s,e)=>{c.beginPath();c.ellipse(X(x),Z(z),w*r/15,h*r/15.9,0,s,e);c.stroke()};
 a(free.x,free.z,free.r,0,Math.PI);a(0,0,1.25,0,Math.PI);
 c.beginPath();c.moveTo(X(three.x+three.side),Z(bounds.far));c.lineTo(X(three.x+three.side),Z(three.join));
 c.ellipse(X(three.x),Z(three.z),w*three.r/15,h*three.r/15.9,0,three.start,three.end);
 c.lineTo(X(three.x-three.side),Z(bounds.far));c.stroke();
 a(0,12.95,1.82,Math.PI,2*Math.PI);
}

export const beachPaint={length:26, width:15, far:-2.84, midpoint:10.16};
export function drawBeachPaint(c,w,h){
 const {length,width,far,midpoint}=beachPaint,{three,free,lane}=courtPaint;
 const X=x=>(x+width/2)*w/width,Z=z=>(z-far)*h/length;
 c.strokeStyle='#e7e0cb';c.lineWidth=w*.0037;c.lineJoin='round';
 c.strokeRect(X(-7.42),Z(far+.067),X(7.42)-X(-7.42),Z(far+length-.067)-Z(far+.067));
 const L=(x,y,k,z)=>{c.beginPath();c.moveTo(X(x),Z(y));c.lineTo(X(k),Z(z));c.stroke();};
 const A=(x,z,r,a,b)=>{c.beginPath();c.ellipse(X(x),Z(z),w*r/width,h*r/length,0,a,b);c.stroke();};
 L(-7.42,midpoint,7.42,midpoint);A(0,midpoint,1.8,0,Math.PI*2);A(0,midpoint,.258,0,Math.PI*2);
 for(const flip of [false,true]){
  const F=z=>flip?midpoint*2-z:z;
  L(-lane.side,F(far+.07),-lane.side,F(lane.end));L(lane.side,F(far+.07),lane.side,F(lane.end));
  L(-lane.side,F(lane.end),lane.side,F(lane.end));
  A(0,F(free.z),free.r,flip?Math.PI:0,flip?2*Math.PI:Math.PI);
  A(0,F(0),1.25,flip?Math.PI:0,flip?2*Math.PI:Math.PI);
  const a=flip?Math.PI+three.start:three.start,b=flip?Math.PI+three.end:three.end;
  A(0,F(0),three.r,a,b);
  for(const x of [-three.side,three.side])L(x,F(far+.07),x,F(three.join));
  for(const x of [-1,1])for(const z of [-.50,.34,1.20,2.52])L(x*lane.side,F(z),x*(lane.side+.19),F(z));
 }
}
