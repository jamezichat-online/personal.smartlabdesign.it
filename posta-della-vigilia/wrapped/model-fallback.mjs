import * as T from './vendor/three.module.min.js';
export function canvasRenderer(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d');
 const cache=new WeakMap(),view=new T.Matrix4(),local=new T.Matrix4(),instance=new T.Matrix4(),combined=new T.Matrix4();
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),shade=new T.Color(),light=new T.Vector3(-.44,.52,.73).normalize();
 function list(geometry){
  if(cache.has(geometry))return cache.get(geometry);
  const pos=geometry.attributes.position,uv=geometry.attributes.uv,idx=geometry.index,groups=geometry.groups, out=[];
  for(let i=0;i<(idx?.count||pos.count);i+=3){
   const ids=[i,i+1,i+2].map(n=>idx?idx.getX(n):n);
   const group=groups.find(g=>i>=g.start&&i<g.start+g.count);if(groups.length&&!group)continue;
   out.push({p:ids.map(j=>new T.Vector3(pos.getX(j),pos.getY(j),pos.getZ(j))),uv:uv?ids.map(j=>[uv.getX(j),1-uv.getY(j)]):[],m:group?.materialIndex||0});
  }cache.set(geometry,out);return out;
 }
 function triangle(f,img){
  const [[u1,v1],[u2,v2],[u3,v3]]=f.uv.map(([u,v])=>[u*img.width,v*img.height]),X=u2-u1,Y=u3-u1,P=v2-v1,Q=v3-v1,d=X*Q-Y*P;
  if(Math.abs(d)<.001)return;
  const dx=f.x2-f.x,dy=f.y2-f.y,ex=f.x3-f.x,ey=f.y3-f.y;
  const a=(dx*Q-ex*P)/d,b=(dy*Q-ey*P)/d,c=(ex*X-dx*Y)/d,e=(ey*X-dy*Y)/d;
  ctx.save();const mx=(f.x+f.x2+f.x3)/3,my=(f.y+f.y2+f.y3)/3;ctx.beginPath();
  [[f.x,f.y],[f.x2,f.y2],[f.x3,f.y3]].forEach(([x,y],i)=>{const d=Math.hypot(x-mx,y-my)||1;ctx[i?'lineTo':'moveTo'](x+.5*(x-mx)/d,y+.5*(y-my)/d)});ctx.closePath();ctx.clip();ctx.setTransform(a,b,c,e,f.x-a*u1-c*v1,f.y-b*u1-e*v1);ctx.drawImage(img,0,0);
  if(f.turnShade){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(35,21,24,'+f.turnShade+')';ctx.fillRect(Math.min(f.x,f.x2,f.x3)-1,Math.min(f.y,f.y2,f.y3)-1,Math.max(f.x,f.x2,f.x3)-Math.min(f.x,f.x2,f.x3)+2,Math.max(f.y,f.y2,f.y3)-Math.min(f.y,f.y2,f.y3)+2)}ctx.restore();
 }
 return {domElement,capabilities:{getMaxAnisotropy:()=>1},setPixelRatio(){},setClearColor(){},setKeyDirection(v){light.set(...(v||[-.44,.52,.73])).normalize()},setSize(w,h){domElement.width=w;domElement.height=h},
 render(scene,camera){
  const w=domElement.width,h=domElement.height,hw=w/2,hh=h/2,F=[];
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  function add(o,m){
   combined.multiplyMatrices(view,m);
   for(const f of list(o.geometry)){
    const material=Array.isArray(o.material)?o.material[f.m]:o.material;
    a.copy(f.p[0]).applyMatrix4(combined);b.copy(f.p[1]).applyMatrix4(combined);c.copy(f.p[2]).applyMatrix4(combined);
    const area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(area<=0&&material.side!==T.DoubleSide)continue;
    const properFront=o.userData.frontArtwork&&m.elements[10]>.40;
    const Z=o.userData.rearDetail&&m.elements[10]<-.4?-2:properFront?-1:(a.z+b.z+c.z)/3;
    const img=material.map?.image;
    let color='#a47b5b';
    if(!img&&material.color){
     const x1=hw*(1+a.x),x2=hw*(1+b.x),x3=hw*(1+c.x),y1=hh*(1-a.y),y2=hh*(1-b.y),y3=hh*(1-c.y);
     a.copy(f.p[0]);b.copy(f.p[1]).sub(a);c.copy(f.p[2]).sub(a);n.crossVectors(b,c).transformDirection(m);
     shade.copy(material.color).multiplyScalar(.69+.53*Math.max(0,light.dot(n)));color=shade.getStyle();
     F.push({x:x1,y:y1,x2,y2,x3,y3,Z,color});
    }else{
     const face={x:hw*(1+a.x),y:hh*(1-a.y),x2:hw*(1+b.x),y2:hh*(1-b.y),x3:hw*(1+c.x),y3:hh*(1-c.y),Z,img,uv:f.uv,color};
     if(material.userData.crownGrain){
      a.copy(f.p[0]);b.copy(f.p[1]).sub(a);c.copy(f.p[2]).sub(a);n.crossVectors(b,c).transformDirection(m);
      face.turnShade=.27*(1-Math.max(0,light.dot(n)));
     }
     F.push(face);
    }
   }
  }
  scene.traverseVisible(o=>{if(!o.isMesh||!o.layers.test(camera.layers)||o.geometry.type==='PlaneGeometry')return;if(!o.isInstancedMesh)add(o,o.matrixWorld);else for(let i=0;i<o.count;i++){o.getMatrixAt(i,instance);local.multiplyMatrices(o.matrixWorld,instance);add(o,local)}});
  F.sort((a,b)=>b.Z-a.Z);
  for(const f of F){
   ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.lineTo(f.x3,f.y3);ctx.closePath();
   if(f.img&&f.uv.length)triangle(f,f.img);else{ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=.48;ctx.stroke()}
  }
 }};
}
