import * as T from './vendor/three.module.min.js';

// Cinematic lighting layer for Playground 3D.
// 1) PCSS: contact-hardening sun shadows. The PCF_SOFT branch of three's
//    shadow chunk is replaced by a blocker search + Vogel-disk PCF whose
//    radius grows with blocker->receiver distance, rotated per pixel (IGN).
// 2) Contact AO: half-res, depth-only GTAO-style occlusion with a
//    depth-aware blur and nearest-depth upsample, composited before the
//    tone mapping, so the ACES curve sees the occluded radiance.

const query=typeof location!=='undefined'?location.search:'';

export function installPCSS({touch=false,width=34,depth=64,sunTan=.03}={}){
 if(query.includes('nopcss'))return false;
 const K=(depth*sunTan/width).toFixed(5),SEARCH=(1.3/width).toFixed(5);
 const writeDisk=count=>Array.from({length:count},(_,i)=>{
  const radius=Math.sqrt((i+.5)/count),angle=i*2.39996323;
  return `vec2(${(radius*Math.cos(angle)).toFixed(6)},${(radius*Math.sin(angle)).toFixed(6)})`;
 }).join(',');
 const blockerSamples=touch?4:6,filterSamples=touch?7:10;
 const code=`
 #define PCSS_BS ${blockerSamples}
 #define PCSS_FS ${filterSamples}
 float pcssIGN(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 const vec2 blockerDisk[PCSS_BS]=vec2[PCSS_BS](${writeDisk(blockerSamples)});
 const vec2 filterDisk[PCSS_FS]=vec2[PCSS_FS](${writeDisk(filterSamples)});
 float PCSS(sampler2D sm,vec4 sc,vec2 size){
  float phi=pcssIGN(gl_FragCoord.xy)*6.2831853,bsum=0.,bn=0.;
  float cs=cos(phi),sn=sin(phi);
  mat2 rotation=mat2(cs,sn,-sn,cs);
  for(int i=0;i<PCSS_BS;i++){
   float d=unpackRGBAToDepth(texture2D(sm,sc.xy+(rotation*blockerDisk[i])*${SEARCH}));
   if(d<sc.z){bsum+=d;bn+=1.;}
  }
  if(bn<.5)return 1.;
  float pen=clamp((sc.z-bsum/bn)*${K},1.5/size.x,${SEARCH});
  float s=0.;
  for(int i=0;i<PCSS_FS;i++)s+=texture2DCompare(sm,sc.xy+(rotation*filterDisk[i])*pen,sc.z);
  return s/float(PCSS_FS);
 }
 `;
 let ch=T.ShaderChunk.shadowmap_pars_fragment;const n0=ch.length;
 ch=ch.replace('float getShadow(',code+'\n\tfloat getShadow(');
 ch=ch.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )','#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tshadow = PCSS( shadowMap, shadowCoord, shadowMapSize );\n#if 0');
 ch=ch.replace('#elif defined( SHADOWMAP_TYPE_VSM )','#endif\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )');
 if(ch.length<n0+200||(ch.match(/#if 0/g)||[]).length<1)return false;
 T.ShaderChunk.shadowmap_pars_fragment=ch;return true;
}

const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function createPost(renderer,scene,camera,{touch=false}={}){
 const enabled=!query.includes('nopost');
 const size=new T.Vector2();
 const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:0});
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
 const half={type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 const aoRT=new T.WebGLRenderTarget(1,1,half),blurRT=new T.WebGLRenderTarget(1,1,half);
 const quadCam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;
 const common=`#include <packing>
 uniform sampler2D tDepth;uniform mat4 projInv;uniform float cNear,cFar;
 vec3 vpos(vec2 uv){float d=texture2D(tDepth,uv).x;vec4 p=projInv*vec4(vec3(uv,d)*2.-1.,1.);return p.xyz/p.w;}
 float vz(vec2 uv){return -perspectiveDepthToViewZ(texture2D(tDepth,uv).x,cNear,cFar);}`;
 const U={tDepth:{value:target.depthTexture},projInv:{value:camera.projectionMatrixInverse},proj:{value:camera.projectionMatrix},
  cNear:{value:camera.near},cFar:{value:camera.far},res:{value:new T.Vector2(1,1)},radius:{value:.55},intensity:{value:1.0}};
 const aoMat=new T.ShaderMaterial({uniforms:U,vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:common+`
 #define NS ${touch?6:9}
 uniform mat4 proj;uniform vec2 res;uniform float radius,intensity;varying vec2 vUv;
 void main(){
  float d=texture2D(tDepth,vUv).x;
  if(d>=.99999){gl_FragColor=vec4(1.,1e4,0.,1.);return;}
  vec3 P=vpos(vUv);vec2 px=2./res;
  vec3 pr=vpos(vUv+vec2(px.x,0.)),pl=vpos(vUv-vec2(px.x,0.)),pu=vpos(vUv+vec2(0.,px.y)),pd=vpos(vUv-vec2(0.,px.y));
  vec3 dx=abs(pr.z-P.z)<abs(P.z-pl.z)?pr-P:P-pl;
  vec3 dy=abs(pu.z-P.z)<abs(P.z-pd.z)?pu-P:P-pd;
  vec3 N=normalize(cross(dx,dy));
  // Radius scales down for the first-person rig so fingers get tight contact shading.
  float rad=radius*clamp(-P.z/1.5,.18,1.);
  vec2 rr=min(vec2(proj[0][0],proj[1][1])*.5*rad/-P.z,vec2(.12));
  float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
  float ao=0.,r2=rad*rad;
  for(int i=0;i<NS;i++){
   float r=sqrt((float(i)+.5)/float(NS));float th=float(i)*2.39996323+phi;
   vec3 v=vpos(vUv+r*vec2(cos(th),sin(th))*rr)-P;float d2=dot(v,v);
   ao+=max(dot(v,N)*inversesqrt(d2+1e-5)-.1,0.)*clamp(1.-d2/r2,0.,1.);
  }
  ao=clamp(1.-intensity*2.2*ao/float(NS),0.,1.);
  ao=mix(1.,ao,1.-smoothstep(24.,55.,-P.z));
  gl_FragColor=vec4(ao,-P.z,0.,1.);
 }`});
 const blurMat=new T.ShaderMaterial({uniforms:{tAO:{value:aoRT.texture},texel:{value:new T.Vector2()}},vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:`
 uniform sampler2D tAO;uniform vec2 texel;varying vec2 vUv;
 void main(){
  vec2 c=texture2D(tAO,vUv).rg;float s=0.,w=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
   vec2 t=texture2D(tAO,vUv+vec2(float(x),float(y))*texel).rg;
   float wt=exp(-abs(t.y-c.y)*6./max(c.y,.3))*(1.-.12*float(x*x+y*y)/2.);
   s+=t.x*wt;w+=wt;
  }
  gl_FragColor=vec4(s/max(w,1e-4),c.y,0.,1.);
 }`});
 // Integrate light shafts in a separate HDR pass at one quarter width/height.
 const shaftRT=new T.WebGLRenderTarget(1,1,half);
 const beam=new T.ShaderMaterial({vertexShader:VS,depthTest:false,depthWrite:false,toneMapped:false,
  uniforms:{depthTex:U.tDepth,skyTex:{value:target.texture},sun:{value:new T.Vector2()},ar:{value:1},ev:{value:1}},
  fragmentShader:`
  varying vec2 vUv;
  uniform sampler2D depthTex,skyTex;
  uniform vec2 sun;
  uniform float ar,ev;
  const int STEPS=${touch?16:28};
  void main(){
   vec2 ray=(vUv-sun)*vec2(ar,1.);
   float radius=length(ray);
   vec2 inc=(sun-vUv)*(.94/float(STEPS));
   float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 uv=vUv+inc*jitter;
   vec3 sum=vec3(0.);
   float weight=exp(-radius*3.6),advance=exp((radius*3.38-1.42)/float(STEPS));
   for(int i=0;i<STEPS;i++){
    vec3 sky=min(texture2D(skyTex,uv).rgb,vec3(6.));
    float glow=smoothstep(3.0,9.,dot(sky,vec3(.2126,.7152,.0722))*ev);
    sum+=sky*glow*step(.99999,texture2D(depthTex,uv).x)*weight;
    uv+=inc;weight*=advance;
   }
   gl_FragColor=vec4(min(sum/float(STEPS),vec3(.32))*vec3(1.,.86,.68),1.);
  }`});
 // Bottega optical kernel on the existing HDR color and depth. Only active during camera travel.
 const lensRT=new T.WebGLRenderTarget(1,1,half);
 const optics={focus:{value:6},intensity:{value:0},opticalPixel:{value:new T.Vector2()}};
 const lensPass=new T.ShaderMaterial({
  uniforms:{...U,...optics,radiance:{value:target.texture}},vertexShader:VS,
  depthTest:false,depthWrite:false,fragmentShader:common+`
   #define OPTICAL_TAPS ${touch?6:9}
   uniform sampler2D radiance;
   uniform float focus,intensity;
   uniform vec2 opticalPixel;
   varying vec2 vUv;
   float zAt(vec2 uv){return vz(uv);}
 float cocAt(float z){float gap=z-focus;float n=abs(gap)/max(.85,focus*.31);return smoothstep(.100,1.95,n)*(gap<0.? .78:1.0);}
   void main(){
    vec2 v=vUv;
    float d=zAt(v),coc=cocAt(d)*intensity;
    vec3 col=texture2D(radiance,v).rgb;
    if(coc>.046){
    vec3 sum=col;float w=1.0;float r= .57+coc*6.9;
    for(int j=0;j<OPTICAL_TAPS;j++){float k=float(j)+.5;float t=k*2.399963;vec2 p=v+vec2(cos(t),sin(t))*sqrt(k/float(OPTICAL_TAPS))*opticalPixel*r;
    float dz=zAt(p);float pc=cocAt(dz);
    float ok=smoothstep(.035,.18,pc)*exp(-abs(dz-d)*.09);sum+=texture2D(radiance,p).rgb*ok;w+=ok;}
    col=mix(col,sum/w,clamp(coc*2.7,.0,1.0));
    }
    gl_FragColor=vec4(col,d);
   }`
 });
 const compMat=new T.ShaderMaterial({uniforms:{lensTex:{value:lensRT.texture},focus:optics.focus,lensStrength:optics.intensity,shafts:{value:shaftRT.texture},tDiffuse:{value:target.texture},pixel:{value:new T.Vector2()},tAO:{value:blurRT.texture},tDepth:U.tDepth,projInv:U.projInv,
  cNear:U.cNear,cFar:U.cFar,htexel:{value:new T.Vector2()},useAO:{value:1},fogColor:{value:new T.Color()},fogRange:{value:new T.Vector2(0,0)},sunUV:{value:new T.Vector2(.5,.7)},rays:{value:0},aspect:{value:1},gSh:{value:new T.Vector3()},gHi:{value:new T.Vector3(1,1,1)},gSat:{value:1},gCon:{value:1},gLift:{value:0},gGrain:{value:0},gTime:{value:0}},vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:common+`
 uniform sampler2D tDiffuse,tAO,shafts,lensTex;uniform float focus,lensStrength;
 float cocAt(float z){float gap=z-focus;float n=abs(gap)/max(.85,focus*.31);return smoothstep(.100,1.95,n)*(gap<0.? .78:1.0);}
uniform vec2 htexel,sunUV,pixel;uniform vec2 fogRange;uniform float useAO,rays,aspect,gSat,gCon,gLift,gGrain,gTime;uniform vec3 fogColor,gSh,gHi;varying vec2 vUv;
 float gHash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}

 void main(){
  vec4 c=texture2D(tDiffuse,vUv);
  // Smooth subpixel contours at native resolution without a multisampled HDR/depth resolve.
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));
  vec2 slope=vec2(dFdx(lum),dFdy(lum));
  float contrast=length(slope);
  if(contrast>max(.055,lum*.19)){
   vec2 axis=normalize(slope)*pixel*.60;
   vec3 neighbours=texture2D(tDiffuse,vUv-axis).rgb+texture2D(tDiffuse,vUv+axis).rgb;
   c.rgb=mix(c.rgb,.5*neighbours,.58);
  }
  float depth=texture2D(tDepth,vUv).x;
  float z=-perspectiveDepthToViewZ(depth,cNear,cFar);
  if(lensStrength>.001){
   float d=z,coc=cocAt(d)*lensStrength;
   if(coc>.046){
    vec4 blur=texture2D(lensTex,vUv);
    float coherence=1.-smoothstep(.16,.42,abs(d-blur.w)/max(1.,d));
    c.rgb=mix(c.rgb,blur.rgb,clamp(coc*2.7,0.,1.)*coherence);
   }
  }
  float ao=1.;
  if(useAO>.5){
   float best=1e9;
   for(int i=0;i<4;i++){
    vec2 o=vec2(i==1||i==3?.5:-.5,i>=2?.5:-.5)*htexel;
    vec2 t=texture2D(tAO,vUv+o).rg;float dz=abs(t.y-z);
    if(dz<best){best=dz;ao=t.x;}
   }
   float l=dot(c.rgb,vec3(.2126,.7152,.0722));
   ao=mix(ao,1.,smoothstep(2.,5.,l));
  }
  // Composite shafts using full-resolution receiver depth to protect the ball and hands.
  if(rays>.001){
   float air=smoothstep(1.2,14.,z);
   c.rgb+=texture2D(shafts,vUv).rgb*rays*air;
  }
  // Subtle vignette and filmic lift, before the ACES curve.
  vec2 q=vUv-.5;c.rgb*=ao*(1.-.22*dot(q,q)*1.6);
  if(fogRange.y>0.&&depth<1.){
   c.rgb=mix(c.rgb,fogColor,smoothstep(fogRange.x,fogRange.y,z));
  }
  gl_FragColor=vec4(c.rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // Cinematic grade in display space: saturation, filmic S-curve, split toning
  // (tinted toe in the shadows, warm/cool roll-off in the highlights), lifted blacks, fine grain.
  vec3 g=gl_FragColor.rgb;const vec3 LW=vec3(.2126,.7152,.0722);
  float gl=dot(g,LW);g=clamp(mix(vec3(gl),g,gSat),0.,1.);
  g=mix(g,g*g*(3.-2.*g),clamp(gCon-1.,0.,1.)*1.6);
  gl=dot(g,LW);
  g+=gSh*(1.-gl)*(1.-gl)*.55;
  g*=mix(vec3(1.),gHi,smoothstep(.2,.95,gl));
  g=g*(1.-gLift)+gLift*normalize(gSh+.05)*.6;
  g+=(gHash(gl_FragCoord.xy+fract(gTime)*613.)-.5)*gGrain*(1.-.7*gl);
  gl_FragColor.rgb=clamp(g,0.,1.);
 }`});
 function setSize(){
  renderer.getDrawingBufferSize(size);
  const w=Math.max(1,size.x),h=Math.max(1,size.y);
  const effectScale=Math.min(.5,Math.sqrt(600000/(w*h)));
  const hw=Math.ceil(w*effectScale),hh=Math.ceil(h*effectScale);
  compMat.uniforms.pixel.value.set(1/w,1/h);
  if(optics.intensity.value>.001){
   lensRT.setSize(Math.ceil(w/2),Math.ceil(h/2));
   optics.opticalPixel.value.set(1.35/w,1.35/h);
  }
  shaftRT.setSize(Math.min(800,Math.ceil(w/4)),Math.min(450,Math.ceil(h/4)));target.setSize(w,h);aoRT.setSize(hw,hh);blurRT.setSize(hw,hh);
  U.res.value.set(w,h);blurMat.uniforms.texel.value.set(1/hw,1/hh);compMat.uniforms.htexel.value.set(1/hw,1/hh);
 }
 const state={enabled,setFocus(distance,strength){optics.focus.value=distance;optics.intensity.value=strength;},ao:!touch,fog:null,sun:null,rays:1.6,grade:null,render,setSize,target};
 const sunP=new T.Vector3(),fwd=new T.Vector3();
 function draw(mat,rt){quad.material=mat;renderer.setRenderTarget(rt);renderer.render(quad,quadCam);}
 function render(){
  if(!state.enabled){renderer.setRenderTarget(null);renderer.render(scene,camera);return;}
  renderer.getDrawingBufferSize(size);
  if(size.x!==target.width||size.y!==target.height)setSize();
  U.cNear.value=camera.near;U.cFar.value=camera.far;
  renderer.setRenderTarget(target);renderer.render(scene,camera);
  compMat.uniforms.useAO.value=state.ao?1:0;
  const f=state.fog;
  compMat.uniforms.fogRange.value.set(f?.near??0,f?.far??0);
  if(f)compMat.uniforms.fogColor.value.copy(f.color);
  // Sun on screen: fade the shafts in as the view turns toward it and out as it leaves the frame.
  let r=0;
  if(state.sun&&state.rays>0&&!query.includes('norays')){
   camera.updateMatrixWorld();sunP.copy(state.sun).normalize();
   const facing=fwd.set(0,0,-1).applyQuaternion(camera.quaternion).dot(sunP);
   sunP.multiplyScalar(500).add(camera.position).project(camera);
   compMat.uniforms.sunUV.value.set(sunP.x*.5+.5,sunP.y*.5+.5);
   const t=Math.min(1,Math.max(0,facing/.45));r=state.rays*t*t*(3-2*t);
  }
  const G=state.grade,cu=compMat.uniforms;
  if(G){cu.gSh.value.set(...G.sh);cu.gHi.value.set(...G.hi);cu.gSat.value=G.sat;cu.gCon.value=G.con;cu.gLift.value=G.lift;cu.gGrain.value=touch?0:.013;}
  cu.gTime.value=performance.now()*.001;
  compMat.uniforms.rays.value=r;compMat.uniforms.aspect.value=size.x/Math.max(1,size.y);
  if(r>.001){
   beam.uniforms.ar.value=cu.aspect.value;
   beam.uniforms.sun.value.copy(cu.sunUV.value);
   beam.uniforms.ev.value=renderer.toneMappingExposure;
   draw(beam,shaftRT);
  }
  if(optics.intensity.value>.001){
   const w=Math.ceil(size.x/2),h=Math.ceil(size.y/2);
   if(w!==lensRT.width||h!==lensRT.height){
    lensRT.setSize(w,h);optics.opticalPixel.value.set(1.35/size.x,1.35/size.y);
   }
   draw(lensPass,lensRT);
  }
  if(state.ao){draw(aoMat,aoRT);draw(blurMat,blurRT);}
  draw(compMat,null);
 }
 return state;
}
