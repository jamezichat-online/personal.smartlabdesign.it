import * as T from './vendor/three.module.min.js';

// Physically based time-of-day sky for Playground 3D.
// - Single-scattering Rayleigh + Mie atmosphere (with earth shadow) baked into a small
//   equirect LUT whenever the hour or the weather changes, then sampled by an infinite dome.
// - Per-frame layer on top of the LUT: sun and moon discs, drifting fbm clouds lit by the
//   sun's transmitted colour, stars at night.
// - CPU port of the same model gives the sun/moon light colour, the sky ambient, the horizon
//   (fog) colour, an eye-adaptation exposure and the cinematic grade for the hour.
// - The dome is also rendered into a PMREM so the IBL follows the sky.

const RP=6371e3,RA=6471e3,HR=8e3,HM=1.2e3,G=.76,SUN_I=22;
const BR=[5.5e-6,13.0e-6,22.4e-6],BM=21e-6;
const LAT=34*Math.PI/180,DEC=14*Math.PI/180; // Venice Beach, late spring
const WEATHER={
 clear:{haze:.82,cover:.26,light:1,rays:1,overcast:0},
 fog:{haze:5,cover:.55,light:.5,rays:.55,overcast:.45},
 rain:{haze:3.5,cover:.93,light:.24,rays:.1,overcast:.85}
};

const GLSL_ATMOS=`
const float PI=3.14159265,RP=${RP.toFixed(1)},RA=${RA.toFixed(1)};
const vec3 BR=vec3(${BR.map(v=>v.toExponential(3)).join(',')});
uniform float haze;
vec2 rsi(vec3 o,vec3 d,float r){float b=dot(d,o),c=dot(o,o)-r*r,D=b*b-c;if(D<0.)return vec2(1e9,-1e9);D=sqrt(D);return vec2(-b-D,-b+D);}
vec3 scatter(vec3 d,vec3 s,float I){
 vec3 o=vec3(0.,RP+2.,0.);
 float tmax=rsi(o,d,RA).y;vec2 g=rsi(o,d,RP);if(g.x>0.)tmax=min(tmax,g.x);
 const int IS=24,JS=6;float ds=tmax/float(IS),t=0.,oR=0.,oM=0.;vec3 sR=vec3(0.),sM=vec3(0.);
 float BM=${BM.toExponential(3)}*haze;
 float mu=dot(d,s),gg=${(G*G).toFixed(4)};
 float pR=3./(16.*PI)*(1.+mu*mu);
 float pM=3./(8.*PI)*((1.-gg)*(mu*mu+1.))/(pow(1.+gg-2.*mu*${G},1.5)*(2.+gg));
 for(int i=0;i<IS;i++){
  vec3 x=o+d*(t+ds*.5);float h=length(x)-RP;
  float hr=exp(-h/${HR.toFixed(1)})*ds,hm=exp(-h/${HM.toFixed(1)})*ds;oR+=hr;oM+=hm;
  vec2 sh=rsi(x,s,RP);
  if(!(sh.x>0.)){
   float dl=rsi(x,s,RA).y/float(JS),tl=0.,lR=0.,lM=0.;
   for(int j=0;j<JS;j++){vec3 y=x+s*(tl+dl*.5);float hh=max(0.,length(y)-RP);lR+=exp(-hh/${HR.toFixed(1)})*dl;lM+=exp(-hh/${HM.toFixed(1)})*dl;tl+=dl;}
   vec3 att=exp(-(BR*(oR+lR)+BM*1.1*(oM+lM)));
   sR+=hr*att;sM+=hm*att;
  }
  t+=ds;
 }
 return I*(pR*BR*sR+pM*BM*sM);
}`;

// --- CPU port (light, ambient, fog colour) ---
function rsi(o,d,r){const b=o[0]*d[0]+o[1]*d[1]+o[2]*d[2],c=o[0]*o[0]+o[1]*o[1]+o[2]*o[2]-r*r,D=b*b-c;if(D<0)return[1e9,-1e9];const q=Math.sqrt(D);return[-b-q,-b+q];}
function opticalDepth(o,s,steps=16){
 const dl=rsi(o,s,RA)[1]/steps;let r=0,m=0;
 for(let j=0;j<steps;j++){const t=(j+.5)*dl,y=[o[0]+s[0]*t,o[1]+s[1]*t,o[2]+s[2]*t];const h=Math.max(0,Math.hypot(...y)-RP);r+=Math.exp(-h/HR)*dl;m+=Math.exp(-h/HM)*dl;}
 return[r,m];
}
function transmittance(s,haze){
 const o=[0,RP+2,0];if(rsi(o,s,RP)[0]>0)return[0,0,0];
 const [r,m]=opticalDepth(o,s,24);return BR.map(b=>Math.exp(-(b*r+BM*haze*1.1*m)));
}
function scatterCPU(d,s,I,haze){
 const o=[0,RP+2,0];let tmax=rsi(o,d,RA)[1];const g=rsi(o,d,RP);if(g[0]>0)tmax=Math.min(tmax,g[0]);
 const IS=10,ds=tmax/IS,BMh=BM*haze;let t=0,oR=0,oM=0;const sR=[0,0,0],sM=[0,0,0];
 const mu=d[0]*s[0]+d[1]*s[1]+d[2]*s[2],gg=G*G,pR=3/(16*Math.PI)*(1+mu*mu),pM=3/(8*Math.PI)*((1-gg)*(mu*mu+1))/(Math.pow(1+gg-2*mu*G,1.5)*(2+gg));
 for(let i=0;i<IS;i++){
  const x=[o[0]+d[0]*(t+ds/2),o[1]+d[1]*(t+ds/2),o[2]+d[2]*(t+ds/2)],h=Math.hypot(...x)-RP;
  const hr=Math.exp(-h/HR)*ds,hm=Math.exp(-h/HM)*ds;oR+=hr;oM+=hm;
  if(!(rsi(x,s,RP)[0]>0)){const [lR,lM]=opticalDepth(x,s,5);for(let c=0;c<3;c++){const a=Math.exp(-(BR[c]*(oR+lR)+BMh*1.1*(oM+lM)));sR[c]+=hr*a;sM[c]+=hm*a;}}
  t+=ds;
 }
 return[0,1,2].map(c=>I*(pR*BR[c]*sR[c]+pM*BMh*sM[c]));
}
const lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);

export function createSky(renderer,{touch=false,westward=new T.Vector3(-22,0,-33)}={}){
 // Compass: ENU (east,north,up) -> world, rotated so the sun sets over the sea (towards `westward`).
 const W=westward.clone().setY(0).normalize(),Y=new T.Vector3(0,1,0);
 const H0=Math.acos(-Math.tan(LAT)*Math.tan(DEC));
 const set0=[-Math.cos(DEC)*Math.sin(H0),Math.sin(DEC)*Math.cos(LAT)-Math.cos(DEC)*Math.cos(H0)*Math.sin(LAT)];
 const beta=Math.atan2(-set0[1],set0[0])-Math.atan2(W.z,W.x);
 const E=new T.Vector3(1,0,0).applyAxisAngle(Y,beta),N=new T.Vector3(0,0,-1).applyAxisAngle(Y,beta);
 function celestial(hour,dec,offset=0){
  const H=(hour-12.85)*Math.PI/12+offset;
  const e=-Math.cos(dec)*Math.sin(H),n=Math.sin(dec)*Math.cos(LAT)-Math.cos(dec)*Math.cos(H)*Math.sin(LAT),u=Math.sin(dec)*Math.sin(LAT)+Math.cos(dec)*Math.cos(H)*Math.cos(LAT);
  return new T.Vector3().addScaledVector(E,e).addScaledVector(N,n).addScaledVector(Y,u).normalize();
 }

 // LUT: equirect, elevation remapped (y = sign(t)*t^2) to spend texels near the horizon.
 const lut=new T.WebGLRenderTarget(touch?192:256,touch?96:128,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.ClampToEdgeWrapping,generateMipmaps:false});
 const lutU={sun:{value:new T.Vector3(0,1,0)},moon:{value:new T.Vector3(0,-1,0)},haze:{value:1},moonI:{value:.0},overcast:{value:0}};
 const lutMat=new T.ShaderMaterial({uniforms:lutU,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:GLSL_ATMOS+`
 uniform vec3 sun,moon;uniform float moonI,overcast;varying vec2 vUv;
 void main(){
  float tt=vUv.y*2.-1.,y=sign(tt)*tt*tt,ph=(vUv.x-.5)*2.*PI,c=sqrt(max(0.,1.-y*y));
  vec3 d=vec3(c*cos(ph),y,c*sin(ph));
  // Twilight: single scattering collapses once the sun dips (no multiple scattering), so the sun is held
  // at the horizon and faded/blued through civil and nautical twilight instead. Continuous at sunset.
  vec3 se=normalize(vec3(sun.x,max(sun.y,.06),sun.z));float f=smoothstep(-.21,.06,sun.y);f*=f;
  vec3 tint=mix(vec3(.36,.52,1.18),vec3(1.),smoothstep(-.08,.04,sun.y));
  vec3 col=scatter(d,se,${SUN_I.toFixed(1)})*f*tint+scatter(d,moon,moonI)*vec3(.78,.86,1.);
  // Cheap multiple-scattering floor: keeps civil twilight blue instead of collapsing to black.
  float tw=smoothstep(-.32,.02,sun.y);col+=vec3(.010,.018,.040)*tw*tw*(1.-.6*max(d.y,0.))*${SUN_I.toFixed(1)}*.06;
  col+=vec3(.0006,.0009,.0016); // airglow
  float L=dot(col,vec3(.2126,.7152,.0722));col=mix(col,vec3(L)*vec3(.96,.98,1.04),overcast*.8);
  gl_FragColor=vec4(col,1.);
 }`});
 const quadCam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2),lutMat);quad.frustumCulled=false;

 const domeU={lut:{value:lut.texture},sun:lutU.sun,moon:lutU.moon,sunDisc:{value:new T.Color()},moonDisc:{value:0},
  cover:{value:.2},cloudLit:{value:new T.Color()},cloudAmb:{value:new T.Color()},stars:{value:0},time:{value:0},clock:{value:0},overcast:lutU.overcast};
 const domeMat=new T.ShaderMaterial({uniforms:domeU,side:T.BackSide,depthWrite:false,depthTest:true,fog:false,
  vertexShader:'varying vec3 vDir;void main(){vDir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
  fragmentShader:`
 uniform sampler2D lut;uniform vec3 sun,moon,sunDisc,cloudLit,cloudAmb;uniform float moonDisc,cover,stars,time,clock,overcast;varying vec3 vDir;
 #define OCT ${touch?3:4}
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}
 float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*vn3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
 float fbmL(vec3 p){return .5*vn3(p)+.25*vn3(p*2.03+vec3(1.7,9.2,3.1))+.125*vn3(p*4.12+vec3(5.1,2.3,7.7))+.06;}
 // Cumulus density: domain-warped 3D noise; z is time, so shapes boil and reform as the hours pass.
 vec2 warp(vec2 p,float z){return (vec2(vn3(vec3(p*.45,z*.6)),vn3(vec3(p*.45+7.3,z*.6+2.)))-.5)*1.3;}
 float cumulus(vec2 p,float z,float t,vec2 w){float n=fbm3(vec3(p+w,z));float d=smoothstep(t,t+.13,n);
  float e=vn3(vec3((p+w)*6.3,z*1.7));return clamp(d-(1.-d)*e*.55,0.,1.);}
 float cumulusL(vec2 p,float z,float t,vec2 w){return smoothstep(t,t+.16,fbmL(vec3(p+w,z)));}
 vec3 sampleLut(vec3 d){float t=sign(d.y)*sqrt(abs(d.y));return texture2D(lut,vec2(atan(d.z,d.x)/6.2831853+.5,t*.5+.5)).rgb;}
 void main(){
  vec3 d=normalize(vDir);
  vec3 col=sampleLut(d);
  float up=smoothstep(-.02,.06,d.y);
  // Stars (night only, above the horizon, twinkling).
  if(stars>.001){
   vec3 q=d*220.,id=floor(q);float h=h31(id);
   if(h>.988){vec3 c=fract(q)-.5-(vec3(h31(id+7.1),h31(id+3.7),h31(id+1.3))-.5)*.6;
    float s=smoothstep(.11,.0,length(c))*(.35+.65*fract(h*91.7))*(.75+.25*sin(time*(2.+h*5.)+h*40.));
    col+=vec3(.85,.9,1.)*s*stars*up*.06;}
  }
  // Discs: the sun is HDR so god rays and the eye-adaptation pick it up.
  float mu=dot(d,sun);
  col+=sunDisc*(smoothstep(.99995,.999985,mu)*28.+pow(max(mu,0.),900.)*1.2)*up;
  float mm=dot(d,moon);col+=vec3(.9,.93,1.)*moonDisc*(smoothstep(.99993,.99997,mm)*.9+pow(max(mm,0.),400.)*.02)*up;
  // Clouds: two decks advected by a wind tied to the clock (hours, unwrapped), so scrubbing the
  // slider plays them like a timelapse: cumulus drift, grow, merge and dissolve; cirrus streak above.
  if(d.y>0.&&cover>.01){
   float cl=clock;
   // Cover breathes over the day: building in the afternoon, thinning at night, plus slow random swings.
   float hod=mod(cl,24.);
   float cov=cover+(1.-overcast)*(.22*(vn(vec2(cl*.32,1.7))-.5)+.08*smoothstep(11.,16.,hod)*(1.-smoothstep(19.,23.,hod))-.06*(1.-smoothstep(4.,9.,hod)));
   cov=clamp(cov,0.,1.);
   float thr=mix(.58,.3,cov);
   vec2 base=d.xz/(d.y+.07);
   vec2 wind=vec2(.95,.38);
   float z=cl*.55+time*.0045;
   vec2 p=base*.42+wind*(cl*1.25+time*.007);
   vec2 w=warp(p,z);
   float den=cumulus(p,z,thr,w);
   float fade=smoothstep(0.,.13,d.y);
   // High cirrus: stretched along the wind, slower and lighter.
   vec2 pc=base*.13+vec2(.6,-.2)*(cl*.55+time*.0015);
   float ci=fbm3(vec3(pc.x*1.0+pc.y*.4,pc.y*4.2-pc.x*.9,cl*.22))*1.15;
   ci=smoothstep(mix(.62,.42,cov),.85,ci)*(1.-overcast*.7)*smoothstep(.02,.25,d.y);
   float silver=pow(max(mu,0.),5.)*1.1+pow(max(mu,0.),30.)*2.4;
   vec3 amb=cloudAmb*(.9+.35*d.y);
   vec3 cic=amb*1.05+cloudLit*(.55+silver*.6);
   col=mix(col,cic,ci*.42);
   if(den>.002){
    // Self-shadowing: march a few steps towards the sun across the deck (Beer + powder).
    vec2 ls=normalize(sun.xz+vec2(1e-4))*mix(.09,.18,1.-clamp(sun.y*2.,0.,1.));
    float sh=0.;for(int i=1;i<=3;i++)sh+=cumulusL(p+ls*float(i),z,thr,w);
    float Tr=exp(-sh*1.9-den*.6);
    float powder=1.-exp(-den*4.);
    float ph=.55+silver*(1.-den*.6);
    vec3 c=amb*(.92-.5*den)+cloudLit*(Tr*ph*(.45+.8*powder)*1.75+.06);
    c*=mix(1.,.5,smoothstep(.45,1.,den)*(1.-Tr));
    c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),overcast*.5);
    // Aerial perspective: distant clouds melt into the sky colour at the horizon.
    c=mix(c,col,exp(-d.y*7.)*.55);
    col=mix(col,c,min(1.,den*1.25)*fade);
   }
  }
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 // Cache the existing cloud shader in a sky panorama. Keep the sun/moon discs
 // analytic so their HDR profiles are sharp across camera moves and zooms.
 const panorama=new T.WebGLRenderTarget(touch?640:1280,touch?320:640,{
  type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,
  wrapS:T.RepeatWrapping,wrapT:T.ClampToEdgeWrapping,generateMipmaps:false
 });
 const discs=domeMat.fragmentShader.slice(domeMat.fragmentShader.indexOf('  float mu='),domeMat.fragmentShader.indexOf('  // Clouds:'));
 const bakeMat=new T.ShaderMaterial({
  uniforms:domeU,depthWrite:false,depthTest:false,toneMapped:false,
  vertexShader:lutMat.vertexShader,
  fragmentShader:domeMat.fragmentShader
   .replace('varying vec3 vDir;', 'varying vec2 vUv;')
   .replace('vec3 d=normalize(vDir);',`
    float az=(vUv.x-.5)*6.2831853;
    float t=vUv.y*2.-1.,y=sign(t)*t*t;
    float r=sqrt(max(0.,1.-y*y));
    vec3 d=vec3(r*cos(az),y,r*sin(az));
   `)
   .replace(discs,'  float mu=dot(d,sun);')
   .replace('#include <tonemapping_fragment>', '')
   .replace('#include <colorspace_fragment>', '')
 });
 const skyDisplay=new T.ShaderMaterial({
  uniforms:{...domeU,panorama:{value:panorama.texture},horizonHaze:{value:new T.Color()}},vertexShader:domeMat.vertexShader,
  side:T.BackSide,depthWrite:false,depthTest:true,fog:false,
  fragmentShader:`
   uniform sampler2D panorama;uniform vec3 sun,moon,sunDisc,horizonHaze;
   uniform float moonDisc;varying vec3 vDir;
   void main(){
    vec3 d=normalize(vDir);
    float t=sign(d.y)*sqrt(abs(d.y));
    vec3 col=texture2D(panorama,vec2(atan(d.z,d.x)/6.2831853+.5,t*.5+.5)).rgb;
    // Match the distant geometry to the horizon even when the sea plane reaches the clip limit.
    col=mix(horizonHaze,col,smoothstep(0.,.062,d.y));
    float up=smoothstep(-.02,.06,d.y);
    ${discs}
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 let skyHour=-Infinity,skyWeather=null,skyBakeAt=-Infinity;
 const mesh=new T.Mesh(new T.BoxGeometry(2,2,2),skyDisplay);mesh.frustumCulled=false;mesh.renderOrder=90;mesh.name='Sky dome';

 // IBL from the same dome.
 const pmrem=new T.PMREMGenerator(renderer);const envScene=new T.Scene();const envDome=new T.Mesh(mesh.geometry,domeMat);envDome.frustumCulled=false;envScene.add(envDome);
 let envRT=null,envDirty=true,envAt=-Infinity,envHour=-100,envWeather=null;

 const state={hour:18.6,weather:'clear',sunDir:new T.Vector3(),moonDir:new T.Vector3(),lightDir:new T.Vector3(),
  lightColor:new T.Color(),lightIntensity:0,skyColor:new T.Color(),groundColor:new T.Color(),ambient:0,horizon:new T.Color(),
  exposure:1,night:0,golden:0,rays:0,sunUp:false,env:null,envIntensity:.5,grade:null,elev:0};
 let dirty=true;

 function solve(){
  const w=WEATHER[state.weather]??WEATHER.clear;
  const sun=celestial(state.hour,DEC),moon=celestial(state.hour,-6*Math.PI/180,Math.PI*.92);
  state.sunDir.copy(sun);state.moonDir.copy(moon);
  const s=[sun.x,sun.y,sun.z],elev=Math.asin(sun.y)*180/Math.PI;state.elev=elev;
  const night=1-smooth(-14,-4,elev),moonUp=smooth(-.05,.12,moon.y);
  state.night=night;state.golden=smooth(-3,2,elev)*(1-smooth(8,22,elev));
  // Direct light: sun until it is gone, then the moon (both ~0 at the switch, so no pop).
  const tr=transmittance(s,w.haze),trL=lum(tr),sunVis=smooth(-.035,.03,sun.y);
  if(elev>-3.2){
   state.lightDir.copy(sun);const k=Math.max(trL,1e-4);state.lightColor.setRGB(tr[0]/k,tr[1]/k,tr[2]/k);
   state.lightIntensity=4.4*Math.pow(trL,.85)*sunVis*w.light;
  }else{
   state.lightDir.copy(moon);state.lightColor.setRGB(.62,.72,.96);state.lightIntensity=.24*moonUp*smooth(-6,-12,elev)*(1-w.overcast*.8);
  }
  state.sunUp=sun.y>-.02;
  // Sky ambient (upper hemisphere average) and horizon colour from the CPU model.
  const se=[sun.x,Math.max(sun.y,.06),sun.z],sl=Math.hypot(...se);se.forEach((v,i)=>se[i]=v/sl);
  let tf=smooth(-.21,.06,sun.y);tf*=tf;const tt=smooth(-.08,.04,sun.y),tint=[.36,.52,1.18].map(v=>v+(1-v)*tt);
  const moonI=SUN_I*.0028*moonUp;const sampleAt=(d)=>{const a=scatterCPU(d,se,SUN_I,w.haze).map((v,i)=>v*tf*tint[i]),b=scatterCPU(d,[moon.x,moon.y,moon.z],moonI,w.haze);
   const tw=smooth(-.32,.02,sun.y);return[a[0]+b[0]*.78+.010*tw*tw*SUN_I*.06+.0006,a[1]+b[1]*.86+.018*tw*tw*SUN_I*.06+.0009,a[2]+b[2]+.040*tw*tw*SUN_I*.06+.0016];};
  let sky=sampleAt([0,1,0]),hor=[0,0,0];
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const up=sampleAt([Math.cos(a)*.8,.6,Math.sin(a)*.8]),lo=sampleAt([Math.cos(a)*.995,.1,Math.sin(a)*.995]);sky=sky.map((v,c)=>v+up[c]);hor=hor.map((v,c)=>v+lo[c]/6);}
  sky=sky.map(v=>v/7);
  const ov=w.overcast;const grey=c=>mix(c,[lum(c),lum(c),lum(c)].map((v,i)=>v*[.96,.98,1.04][i]),ov*.8);
  sky=grey(sky);hor=grey(hor);
  const Ls=Math.max(lum(sky),1e-5);
  state.skyColor.setRGB(sky[0]/Ls,sky[1]/Ls,sky[2]/Ls);
  state.groundColor.setRGB(...mix([.55,.47,.40],[.30,.33,.40],night).map((v,i)=>v*(sky[i]/Ls*.5+.5)));
  state.horizon.setRGB(...hor);
  // Eye adaptation: compress the ~5 decades between noon and moonlight into a readable range.
  state.exposure=Math.min(4.2,Math.max(.62,Math.pow(.55/(Ls+.0004),.42)));
  state.ambient=Math.min(1.1,Math.pow(Ls/.55,.55))*(1+ov*.4);
  state.envIntensity=.68*(1+ov*.5);
  state.rays=w.rays*smooth(-2.5,1,elev)*(.6+.8*(1-smooth(5,40,elev)));
  // Uniforms for the LUT and dome.
  lutU.sun.value.copy(sun);lutU.moon.value.copy(moon);lutU.haze.value=w.haze;lutU.moonI.value=moonI;lutU.overcast.value=ov;
  domeU.sunDisc.value.setRGB(tr[0],tr[1],tr[2]).multiplyScalar(sunVis*(1-ov*.9)*(w.haze>3?.5:1));
  domeU.moonDisc.value=moonUp*(1-ov)*smooth(-2,-8,elev)+.15*moonUp*(1-ov);
  domeU.cover.value=w.cover;domeU.stars.value=night*(1-ov);
  const sc=[sun.x,Math.max(sun.y,.012),sun.z],scl=Math.hypot(...sc),trc=transmittance(sc.map(v=>v/scl),w.haze);
  const cvis=smooth(-.11,.03,sun.y),below=1-smooth(-.02,.04,sun.y);
  const lit=[trc[0]*cvis,trc[1]*cvis*(1-.25*below),trc[2]*cvis*(1-.45*below)].map(v=>v*SUN_I*.045);
  // Moonlit cloud tops at night so the deck reads as silhouettes against the stars.
  const mk=moonUp*night*(1-ov*.6)*Ls*2.2;lit[0]+=.62*mk;lit[1]+=.72*mk;lit[2]+=.96*mk;
  domeU.cloudLit.value.setRGB(...lit);domeU.cloudAmb.value.setRGB(...sky.map(v=>v*1.15+hor[0]*0));
  state.grade=grade(elev,ov);
 }

 // Cinematic grade per hour: teal/orange at golden hour, cold blue hour, desaturated moonlit night.
 function grade(e,ov){
  const P={
   night:{sh:[.05,.09,.20],hi:[.86,.93,1.10],sat:.72,con:1.10,lift:.018},
   blue:{sh:[.04,.07,.17],hi:[1.04,.95,1.02],sat:.92,con:1.08,lift:.012},
   golden:{sh:[.013,.044,.086],hi:[1.06,1.005,.94],sat:1.07,con:1.10,lift:.006},
   day:{sh:[.01,.04,.05],hi:[1.03,1.00,.95],sat:1.04,con:1.10,lift:.004}
  };
  const lerpP=(a,b,t)=>({sh:mix(a.sh,b.sh,t),hi:mix(a.hi,b.hi,t),sat:a.sat+(b.sat-a.sat)*t,con:a.con+(b.con-a.con)*t,lift:a.lift+(b.lift-a.lift)*t});
  let g=lerpP(P.night,P.blue,smooth(-14,-6,e));g=lerpP(g,P.golden,smooth(-4,1,e));g=lerpP(g,P.day,smooth(9,28,e));
  if(ov>0){g.sat*=1-.25*ov;g.hi=mix(g.hi,[.98,1,1.03],ov*.7);g.sh=mix(g.sh,[.02,.04,.05],ov*.6);}
  return g;
 }

 let scrubAt=-Infinity;
 function setTime(h){h=((h%24)+24)%24;let dh=h-state.hour;if(Math.abs(dh)<1e-4)return;dh-=24*Math.round(dh/24);domeU.clock.value+=dh;state.hour=h;dirty=true;scrubAt=performance.now();}
 function setWeather(name){if(!WEATHER[name])name='clear';if(name===state.weather)return;state.weather=name;dirty=true;}
 // Called every frame: re-bake on change, IBL throttled while the slider moves.
 function update(seconds){
  domeU.time.value=seconds;
  let changed=false;
  if(dirty){
   dirty=false;solve();changed=true;
   const prev=renderer.getRenderTarget();renderer.setRenderTarget(lut);renderer.render(quad,quadCam);renderer.setRenderTarget(prev);
   envDirty=true;
  }
  const now=performance.now();
  const hourGap=Math.abs(state.hour-skyHour);
  // While the clock is being swept (slider, LIVE, timelapse) re-bake the clouds every frame so they flow;
  // at a standstill the cheap 380 ms / 3 min throttle applies.
  const scrubbing=now-scrubAt<140,gap=Math.min(hourGap,1440/60-hourGap);
  if(skyWeather!==state.weather||(scrubbing?(now-skyBakeAt>14&&gap>.0006):(now-skyBakeAt>380&&gap>.055))){
   skyHour=state.hour;skyWeather=state.weather;skyBakeAt=now;
   const prev=renderer.getRenderTarget();
   renderer.setRenderTarget(panorama);quad.material=bakeMat;renderer.render(quad,quadCam);
   quad.material=lutMat;renderer.setRenderTarget(prev);
  }
  // Keep the solar disc live while reusing the environment probe between changes.
  if(envDirty&&(envWeather!==state.weather||(now-envAt>850&&Math.abs(state.hour-envHour)>.08))){
   envWeather=state.weather;envHour=state.hour;
   envDirty=false;envAt=now;const t0=domeU.time.value,s0=domeU.stars.value;domeU.stars.value=0;
   const prev=renderer.getRenderTarget();const rt=pmrem.fromScene(envScene,0,.1,10);renderer.setRenderTarget(prev);
   domeU.time.value=t0;domeU.stars.value=s0;
   envRT?.dispose();envRT=rt;state.env=rt.texture;changed=true;
  }
  return changed;
 }
 domeU.clock.value=state.hour;solve();
 return {mesh,state,setTime,setWeather,update,solve,setHorizonHaze(color){skyDisplay.uniforms.horizonHaze.value.copy(color);},get hour(){return state.hour;}};
}
