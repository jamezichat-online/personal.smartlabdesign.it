import {T} from './scene.js?v=56';

// Spark bursts: soft additive glow sprites, heat-coloured (white-hot, amber, ember), with
// motion trails, gravity and air drag. Presentation only: never touches physics, scoring or rules.
const MAX=1600;
const G=9.8;
const SCALE=720;
const HOT=[1,.97,.82],AMBER=[1,.5,.12],EMBER=[.55,.12,.03],BLACK=[0,0,0];
const HUES=[[1,.31,.85],[.24,.91,1],[1,.82,.25],[.62,.42,1],[.43,1,.54]];

const mix=(a,b,k,o)=>{o[0]=a[0]+(b[0]-a[0])*k;o[1]=a[1]+(b[1]-a[1])*k;o[2]=a[2]+(b[2]-a[2])*k;return o;};
// a: normalised age 0 (birth) to 1 (dead). White-hot core, cooling to amber, then ember, then black.
const heat=(a,o)=>a<.22?mix(HOT,AMBER,a/.22,o):a<.6?mix(AMBER,EMBER,(a-.22)/.38,o):mix(EMBER,BLACK,Math.min(1,(a-.6)/.4),o);

// Soft round glow: a hard square point reads as a pixel cube, this reads as a spark.
function glowTexture(){
 const c=document.createElement('canvas');c.width=c.height=64;
 const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(255,255,255,.95)');
 gr.addColorStop(.35,'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,64,64);
 return new T.CanvasTexture(c);
}

export function createArcadeFx(scene){
 const P=new Float32Array(MAX*3),V=new Float32Array(MAX*3),L=new Float32Array(MAX),LM=new Float32Array(MAX);
 const SZ=new Float32Array(MAX),TK=new Float32Array(MAX),TN=new Float32Array(MAX),HU=new Float32Array(MAX*3);
 const aSize=new Float32Array(MAX),aAlpha=new Float32Array(MAX),aColor=new Float32Array(MAX*3);
 const lPos=new Float32Array(MAX*6),lCol=new Float32Array(MAX*6);
 const tex=glowTexture();

 const sparkGeo=new T.BufferGeometry();
 const pAttr=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage);
 const sAttr=new T.BufferAttribute(aSize,1).setUsage(T.DynamicDrawUsage);
 const aAttr=new T.BufferAttribute(aAlpha,1).setUsage(T.DynamicDrawUsage);
 const cAttr=new T.BufferAttribute(aColor,3).setUsage(T.DynamicDrawUsage);
 sparkGeo.setAttribute('position',pAttr);sparkGeo.setAttribute('aSize',sAttr);
 sparkGeo.setAttribute('aAlpha',aAttr);sparkGeo.setAttribute('aColor',cAttr);
 const sparkMat=new T.ShaderMaterial({
  uniforms:{map:{value:tex},scale:{value:SCALE}},
  vertexShader:`attribute float aSize;attribute float aAlpha;attribute vec3 aColor;
   uniform float scale;varying vec3 vColor;varying float vAlpha;
   void main(){vColor=aColor;vAlpha=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.0);
    gl_PointSize=aSize*scale/max(0.1,-mv.z);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform sampler2D map;varying vec3 vColor;varying float vAlpha;
   void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vColor*t.rgb,t.a*vAlpha);}`,
  transparent:true,depthWrite:false,blending:T.AdditiveBlending
 });
 const sparks=new T.Points(sparkGeo,sparkMat);sparks.frustumCulled=false;scene.add(sparks);

 // Each spark has one trail segment: tail behind it along its velocity, head at its position.
 const lineGeo=new T.BufferGeometry();
 const lpAttr=new T.BufferAttribute(lPos,3).setUsage(T.DynamicDrawUsage);
 const lcAttr=new T.BufferAttribute(lCol,3).setUsage(T.DynamicDrawUsage);
 lineGeo.setAttribute('position',lpAttr);lineGeo.setAttribute('color',lcAttr);
 const trails=new T.LineSegments(lineGeo,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 trails.frustumCulled=false;scene.add(trails);

 // Shockwave ring for long-range makes only.
 const ringMat=new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 const ring=new T.Mesh(new T.RingGeometry(.92,1,64),ringMat);
 ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);

 let cursor=0,ringT=-1;

 // Options: count sparks, power scales speed, ring adds the shockwave, tint (0-1) shifts sparks toward the burst hue as they cool.
 function burst(x,y,z,{count=40,power=1,ring:withRing=false,tint=0}={}){
  const hue=HUES[(Math.random()*HUES.length)|0];
  for(let n=0;n<count;n++){
   const i=cursor;cursor=(cursor+1)%MAX;
   const a=Math.random()*Math.PI*2,e=-.1+Math.random()*1.5;
   // Speed skewed low: most sparks are slow embers, a few fly far.
   const s=power*(1.2+8.5*Math.pow(Math.random(),1.6)),ce=Math.cos(e);
   V[i*3]=Math.cos(a)*ce*s;V[i*3+1]=Math.sin(e)*s;V[i*3+2]=Math.sin(a)*ce*s;
   P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;
   const life=.5+Math.random()*1.2;L[i]=life;LM[i]=life;
   SZ[i]=(.045+Math.random()*.07)*(.7+.3*power);
   TK[i]=.03+.03*Math.min(1,s/9);
   TN[i]=tint;
   HU[i*3]=hue[0];HU[i*3+1]=hue[1];HU[i*3+2]=hue[2];
  }
  if(withRing){
   ringMat.color.setRGB(hue[0],hue[1],hue[2]);
   ring.position.set(x,y,z);ring.visible=true;ringT=0;
  }
 }

 const h=[0,0,0];
 function update(dt){
  for(let i=0;i<MAX;i++){
   if(L[i]<=0)continue;
   L[i]-=dt;
   if(L[i]<=0){
    L[i]=0;aAlpha[i]=0;aSize[i]=0;
    for(let j=0;j<6;j++)lCol[i*6+j]=0;
    continue;
   }
   const k=i*3,li=L[i];
   V[k+1]-=G*dt;
   const d=Math.exp(-1.6*dt);V[k]*=d;V[k+1]*=d;V[k+2]*=d;
   P[k]+=V[k]*dt;P[k+1]+=V[k+1]*dt;P[k+2]+=V[k+2]*dt;

   const a=1-li/LM[i];
   heat(a,h);
   const t=TN[i]*Math.sqrt(a);
   aColor[k]=h[0]+(HU[k]-h[0])*t;aColor[k+1]=h[1]+(HU[k+1]-h[1])*t;aColor[k+2]=h[2]+(HU[k+2]-h[2])*t;

   const fade=Math.min(1,li/.4),twinkle=.82+.18*Math.sin(a*70+i*1.7);
   aAlpha[i]=fade*twinkle;
   aSize[i]=SZ[i]*(1-a*.45);

   const tl=TK[i],o=i*6;
   lPos[o]=P[k]-V[k]*tl;lPos[o+1]=P[k+1]-V[k+1]*tl;lPos[o+2]=P[k+2]-V[k+2]*tl;
   lPos[o+3]=P[k];lPos[o+4]=P[k+1];lPos[o+5]=P[k+2];
   lCol[o]=aColor[k]*.1*fade;lCol[o+1]=aColor[k+1]*.1*fade;lCol[o+2]=aColor[k+2]*.1*fade;
   lCol[o+3]=aColor[k]*fade;lCol[o+4]=aColor[k+1]*fade;lCol[o+5]=aColor[k+2]*fade;
  }
  pAttr.needsUpdate=true;sAttr.needsUpdate=true;aAttr.needsUpdate=true;cAttr.needsUpdate=true;
  lpAttr.needsUpdate=true;lcAttr.needsUpdate=true;

  if(ringT>=0){
   ringT+=dt;const u=Math.min(1,ringT/.7);
   ring.scale.setScalar(.3+u*3.1);ringMat.opacity=(1-u)*.9;
   if(u>=1){ringT=-1;ring.visible=false;}
  }
 }

 return {burst,update};
}
