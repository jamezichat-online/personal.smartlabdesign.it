import * as T from './vendor/three.module.min.js';
import {sampleGuide} from './physics.js?v=15';

export function createAimGuide(){
 const count=34,positions=new Float32Array(count*6),links=[];
 for(let i=0;i<count;i++){
  positions.set([i/(count-1),-1,0,i/(count-1),1,0],i*6);
  if(i+1<count){const k=i*2;links.push(k,k+1,k+2,k+1,k+3,k+2);}
 }
 const geometry=new T.BufferGeometry();
 geometry.setIndex(links);
 geometry.setAttribute('position',new T.BufferAttribute(positions,3));
 const uniforms={
  uOrigin:{value:new T.Vector3()},uVelocity:{value:new T.Vector3()},
  uViewport:{value:new T.Vector2(1,1)},uColor:{value:new T.Color('#fff5df')},
  uOpacity:{value:.55},uPath:{value:Array.from({length:count},()=>new T.Vector3())},uCount:{value:0},
 };
 const material=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
  vertexShader:`
    uniform vec2 uViewport;
    uniform vec3 uPath[${count}];
    uniform int uCount;
    varying float edge;
    varying float run;
    vec4 projected(int i){return projectionMatrix * modelViewMatrix * vec4(uPath[i],1.);}
    vec2 ndc(vec4 clip){return clip.xy / max(.035, clip.w);}
    void main(){
      int end = max(0,uCount-1);
      int i = min(end,int(position.x * ${(count-1).toFixed(1)} + .5));
      vec4 c = projected(i);
      vec4 before = projected(max(0,i-1));
      vec4 after = projected(min(i+1,end));
      vec2 tangent = (ndc(after)-ndc(before))*uViewport;
      vec2 n = vec2(-tangent.y,tangent.x) / max(length(tangent),.00001);
      c.xy += c.w * n * position.y * 3.6 / uViewport;
      edge = position.y;
      run = float(i) / float(max(1,end));
      gl_Position = c;
    }`,
  fragmentShader:`
    uniform vec3 uColor; uniform float uOpacity;
    varying float edge; varying float run;
    void main(){
      float fill = 1.-smoothstep(.59,1.,abs(edge));
      float taper = smoothstep(0.,.04,run)*(1.-smoothstep(.91,1.,run));
      gl_FragColor = vec4(uColor,fill*taper*uOpacity);
      #include <colorspace_fragment>
    }`
 });
 const mesh=new T.Mesh(geometry,material);
 mesh.name='Traiettoria continua';mesh.visible=false;mesh.frustumCulled=false;
 const buffer=new Float32Array(count*3);
 let prev=[];
 mesh.setViewport=(width,height)=>uniforms.uViewport.value.set(Math.max(1,width),Math.max(1,height));
 mesh.setShot=(shot)=>{
  const {p,v}=shot;
  const key=[p.x,p.y,p.z,v.x,v.y,v.z,Number(!!shot.openCourt)];
  if(!key.every((entry,index)=>Math.abs(entry-prev[index])<.0005)){
   const size=sampleGuide(shot,buffer);
   uniforms.uOrigin.value.copy(p);uniforms.uVelocity.value.copy(v);
   uniforms.uCount.value=size;
   for(let i=0;i<size;i++)uniforms.uPath.value[i].fromArray(buffer,i*3);
   geometry.setDrawRange(0,Math.max(0,size-1)*6);
   prev=key;
  }
  mesh.visible=uniforms.uCount.value>1;
 };
 return mesh;
}
