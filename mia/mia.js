var On=Uint8Array,za=Uint16Array,tv=Int32Array,ef=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),tf=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nv=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nf=function(n,e){for(var t=new za(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new tv(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},rf=nf(ef,2),af=rf.b,iv=rf.r;af[28]=258,iv[258]=28;var sf=nf(tf,0),rv=sf.b,Sx=sf.r,Jh=new za(32768);for(gt=0;gt<32768;++gt)Gi=(gt&43690)>>1|(gt&21845)<<1,Gi=(Gi&52428)>>2|(Gi&13107)<<2,Gi=(Gi&61680)>>4|(Gi&3855)<<4,Jh[gt]=((Gi&65280)>>8|(Gi&255)<<8)>>1;var Gi,gt,Zs=(function(n,e,t){for(var i=n.length,r=0,a=new za(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new za(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new za(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Jh[u]>>l]=c}else for(o=new za(i),r=0;r<i;++r)n[r]&&(o[r]=Jh[s[n[r]-1]++]>>15-n[r]);return o}),$s=new On(288);for(gt=0;gt<144;++gt)$s[gt]=8;var gt;for(gt=144;gt<256;++gt)$s[gt]=9;var gt;for(gt=256;gt<280;++gt)$s[gt]=7;var gt;for(gt=280;gt<288;++gt)$s[gt]=8;var gt,of=new On(32);for(gt=0;gt<32;++gt)of[gt]=5;var gt;var av=Zs($s,9,1);var sv=Zs(of,5,1),Zh=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},hi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},$h=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},ov=function(n){return(n+7)/8|0},lv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new On(n.subarray(e,t))};var cv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ui=function(n,e,t){var i=new Error(e||cv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ui),!t)throw i;return i},hv=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,m=e.d,v=e.m,p=e.n;if(!r||h&&!f)return o?new On(0):t.subarray(0,e.b||0);o&&(t=new On(r*3));var g=function(L){var w=t.length;if(L>w){var P=new On(Math.max(w*2,L));P.set(t),t=P}};do{if(!f){h=hi(n,u,1);var y=hi(n,u+1,3);if(u+=3,y)if(y==1)f=av,m=sv,v=9,p=5;else if(y==2){var E=hi(n,u,31)+257,A=hi(n,u+10,15)+4,b=E+hi(n,u+5,31)+1;u+=14;for(var I=new On(b),N=new On(19),B=0;B<A;++B)N[nv[B]]=hi(n,u+B*3,7);u+=A*3;for(var V=Zh(N),J=(1<<V)-1,j=Zs(N,V,1),B=0;B<b;){var ne=j[hi(n,u,J)];u+=ne&15;var x=ne>>4;if(x<16)I[B++]=x;else{var re=0,Q=0;for(x==16?(Q=3+hi(n,u,3),u+=2,re=I[B-1]):x==17?(Q=3+hi(n,u,7),u+=3):x==18&&(Q=11+hi(n,u,127),u+=7);Q--;)I[B++]=re}}var K=I.subarray(0,E),Z=I.subarray(E);v=Zh(K),p=Zh(Z),f=Zs(K,v,1),m=Zs(Z,p,1)}else ui(1);else{var x=ov(u)+4,M=n[x-4]|n[x-3]<<8,C=x+M;if(C>r){l&&ui(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(C,x+t.length-d)),d),e.b=d+=M,e.p=u=C*8,e.f=h;continue}if(u>s){l&&ui(0);break}}c&&g(d+131072);for(var ee=(1<<v)-1,G=(1<<p)-1,Y=u;;Y=u){var re=f[$h(n,u)&ee],ae=re>>4;if(u+=re&15,u>s){l&&ui(0);break}if(re||ui(2),ae<256)t[d++]=ae;else if(ae==256){Y=u,f=null;break}else{var me=ae-254;if(ae>264){var B=ae-257,he=ef[B];me=hi(n,u,(1<<he)-1)+af[B],u+=he}var T=m[$h(n,u)&G],R=T>>4;T||ui(3),u+=T&15;var Z=rv[R];if(R>3){var he=tf[R];Z+=$h(n,u)&(1<<he)-1,u+=he}if(u>s){l&&ui(0);break}c&&g(d+131072);var O=d+me;if(d<Z){var _=a-Z,S=Math.min(Z,O);for(_+d<0&&ui(3);d<S;++d)t[d]=i[_+d]}for(;d<O;++d)t[d]=t[d-Z]}}e.l=f,e.p=Y,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=m,e.n=p)}while(!h&&(c||d<t.length));return d!=t.length&&o?lv(t,0,d):t.subarray(0,d)};var uv=new On(0);var dv=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ui(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},pv=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function lf(n,e){var t=dv(n),i=n.length-t-8,r=pv(n);return(i<0||r>i*1032)&&ui(6,"invalid gzip data"),hv(n.subarray(t,-8),{i:2},e&&e.out||new On(r),e&&e.dictionary)}var fv=typeof TextDecoder<"u"&&new TextDecoder,mv=0;try{fv.decode(uv,{stream:!0}),mv=1}catch{}var _l=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?lf(e):e).slice().buffer};var Hf=0,Ou=1,Wf=2;var Bu=1,Ec=2,Li=3,ps=0,qn=1,It=2,Cr=0,Do=1,ku=2,Vu=3,Gu=4,Cc=5,fs=100,qf=101,Xf=102,jf=103,Yf=104,Rc=200,Zf=201,$f=202,Jf=203,Lc=204,Uo=205,Kf=206,Qf=207,em=208,tm=209,nm=210,im=211,rm=212,am=213,sm=214,Pc=0,Ic=1,Dc=2,No=3,Uc=4,Nc=5,Fc=6,zc=7,om=0,lm=1,cm=2,ir=0,hm=1,um=2,dm=3,Oc=4,pm=5,fm=6,mm=7,Au="attached",gm="detached",Hu=300,ca=301,ha=302,Bc=303,kc=304,Fo=306,Vn=1e3,es=1001,Yl=1002,ti=1003,vm=1004;var zo=1005;var An=1006,Vc=1007;var rr=1008;var gi=1009,Wu=1010,qu=1011,ms=1012,Gc=1013,Rr=1014,Dn=1015,_n=1016,Hc=1017,Wc=1018,gs=1020,Xu=35902,ym=1021,xm=1022,un=1023,_m=1024,Mm=1025,ts=1026,Qr=1027,vs=1028,qc=1029,Sm=1030,ju=1031;var Yu=1033,Xc=33776,jc=33777,Yc=33778,Zc=33779,Zu=35840,$u=35841,Ju=35842,Ku=35843,Qu=36196,ed=37492,td=37496,nd=37808,id=37809,rd=37810,ad=37811,sd=37812,od=37813,ld=37814,cd=37815,hd=37816,ud=37817,dd=37818,pd=37819,fd=37820,md=37821,$c=36492,gd=36494,vd=36495,bm=36283,yd=36284,xd=36285,_d=36286;var so=2300,Zl=2301,jl=2302,Eu=2400,Cu=2401,Ru=2402;var wm=3201;var Tm=0,Am=1,ar="",Xt="srgb",ea="srgb-linear",oo="linear",Mt="srgb";var Kr=7680;var Em=512,Cm=513,Rm=514,Md=515,Lm=516,Pm=517,Im=518,Dm=519,Lu=35044;var Sd="300 es",ta=2e3,lo=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Ka=Math.PI/180,ns=180/Math.PI;function Lr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(vn[255&n]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[255&e]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[63&t|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[255&i]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function Pu(n,e){return(n%e+e)%e}function io(n,e,t){return(1-t)*n+t*e}function $a(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:Ka,RAD2DEG:ns,generateUUID:Lr,clamp:qe,euclideanModulo:Pu,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:io,damp:function(n,e,t,i){return io(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Pu(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(cf=n);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ka},radToDeg:function(n){return n*ns},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Tn,denormalize:$a},fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=r[0],p=r[3],g=r[6],y=r[1],x=r[4],M=r[7],C=r[2],E=r[5],A=r[8];return a[0]=s*v+o*y+l*C,a[3]=s*p+o*x+l*E,a[6]=s*g+o*M+l*A,a[1]=c*v+h*y+u*C,a[4]=c*p+h*x+u*E,a[7]=c*g+h*M+u*A,a[2]=d*v+f*y+m*C,a[5]=d*p+f*x+m*E,a[8]=d*g+f*M+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new De;function bd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Um(){let n=is("canvas");return n.style.display="block",n}var hf={};function ua(n){n in hf||(hf[n]=!0,console.warn(n))}function Nm(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function Fm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var uf=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gv(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Mt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Mt&&(r.r=Qa(r.r),r.g=Qa(r.g),r.b=Qa(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?oo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:oo,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var ut=gv();function $i(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Qa(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Oa,$l=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oa===void 0&&(Oa=is("canvas")),Oa.width=e.width,Oa.height=e.height;let i=Oa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=is("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*$i(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*$i(t[i]/255)):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vv=0,co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Qh(r[s].image)):a.push(Qh(r[s]))}else a=Qh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yv=0,jt=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Lr(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=Hu,jt.DEFAULT_ANISOTROPY=1;var Xe=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(f+1)/2,C=(g+1)/2,E=(h+d)/4,A=(u+v)/4,b=(m+p)/4;return x>M&&x>C?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=E/i,a=A/i):M>C?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=E/r,a=b/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=A/a,r=b/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ho=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rs=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),E=Math.atan2(C,g*y);p=Math.sin(p*E)/C,o=Math.sin(o*E)/C}let M=o*y;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+v*M,p===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new D,pf=new Ge,Gn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,di):di.fromBufferAttribute(a,s),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Sl.subVectors(this.max,Js),Ba.subVectors(e.a,Js),ka.subVectors(e.b,Js),Va.subVectors(e.c,Js),mr.subVectors(ka,Ba),gr.subVectors(Va,ka),Yr.subVectors(Ba,Va);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Yr.z,Yr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Yr.z,0,-Yr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Yr.y,Yr.x,0];return!!tu(t,Ba,ka,Va,Sl)&&(t=[1,0,0,0,1,0,0,0,1],!!tu(t,Ba,ka,Va,Sl)&&(bl.crossVectors(mr,gr),t=[bl.x,bl.y,bl.z],tu(t,Ba,ka,Va,Sl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(di).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hi=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,Ml=new Gn,Ba=new D,ka=new D,Va=new D,mr=new D,gr=new D,Yr=new D,Js=new D,Sl=new D,bl=new D,Zr=new D;function tu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Zr.fromArray(n,a);let o=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xv=new Gn,Ks=new D,nu=new D,xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(nu)),this.expandByPoint(Ks.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wi=new D,iu=new D,wl=new D,vr=new D,ru=new D,Tl=new D,au=new D,na=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){iu.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(iu);let a=.5*e.distanceTo(t),s=-this.direction.dot(wl),o=vr.dot(this.direction),l=-vr.dot(wl),c=vr.lengthSq(),h=Math.abs(1-s*s),u,d,f,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(iu).addScaledVector(wl,d),f}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,r,a){ru.subVectors(t,e),Tl.subVectors(i,e),au.crossVectors(ru,Tl);let s,o=this.direction.dot(au);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}vr.subVectors(this.origin,e);let l=s*this.direction.dot(Tl.crossVectors(vr,Tl));if(l<0)return null;let c=s*this.direction.dot(ru.cross(vr));if(c<0||l+c>o)return null;let h=-s*vr.dot(au);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ga.setFromMatrixColumn(e,0).length(),a=1/Ga.setFromMatrixColumn(e,1).length(),s=1/Ga.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_v,e,Mv)}lookAt(e,t,i){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),yr.crossVectors(i,Bn),yr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),yr.crossVectors(i,Bn)),yr.normalize(),Al.crossVectors(Bn,yr),r[0]=yr.x,r[4]=Al.x,r[8]=Bn.x,r[1]=yr.y,r[5]=Al.y,r[9]=Bn.y,r[2]=yr.z,r[6]=Al.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],x=i[7],M=i[11],C=i[15],E=r[0],A=r[4],b=r[8],I=r[12],N=r[1],B=r[5],V=r[9],J=r[13],j=r[2],ne=r[6],re=r[10],Q=r[14],K=r[3],Z=r[7],ee=r[11],G=r[15];return a[0]=s*E+o*N+l*j+c*K,a[4]=s*A+o*B+l*ne+c*Z,a[8]=s*b+o*V+l*re+c*ee,a[12]=s*I+o*J+l*Q+c*G,a[1]=h*E+u*N+d*j+f*K,a[5]=h*A+u*B+d*ne+f*Z,a[9]=h*b+u*V+d*re+f*ee,a[13]=h*I+u*J+d*Q+f*G,a[2]=m*E+v*N+p*j+g*K,a[6]=m*A+v*B+p*ne+g*Z,a[10]=m*b+v*V+p*re+g*ee,a[14]=m*I+v*J+p*Q+g*G,a[3]=y*E+x*N+M*j+C*K,a[7]=y*A+x*B+M*ne+C*Z,a[11]=y*b+x*V+M*re+C*ee,a[15]=y*I+x*J+M*Q+C*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,x=m*d*c-h*p*c-m*l*f+s*p*f+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*f-s*v*f-h*o*g+s*u*g,C=m*u*l-h*v*l-m*o*d+s*v*d+h*o*p-s*u*p,E=t*y+i*x+r*M+a*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=y*A,e[1]=(v*d*a-u*p*a-v*r*f+i*p*f+u*r*g-i*d*g)*A,e[2]=(o*p*a-v*l*a+v*r*c-i*p*c-o*r*g+i*l*g)*A,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*A,e[4]=x*A,e[5]=(h*p*a-m*d*a+m*r*f-t*p*f-h*r*g+t*d*g)*A,e[6]=(m*l*a-s*p*a-m*r*c+t*p*c+s*r*g-t*l*g)*A,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*A,e[8]=M*A,e[9]=(m*u*a-h*v*a-m*i*f+t*v*f+h*i*g-t*u*g)*A,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*A,e[12]=C*A,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*p+t*u*p)*A,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*p-t*o*p)*A,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,m=a*u,v=s*h,p=s*u,g=o*u,y=l*c,x=l*h,M=l*u,C=i.x,E=i.y,A=i.z;return r[0]=(1-(v+g))*C,r[1]=(f+M)*C,r[2]=(m-x)*C,r[3]=0,r[4]=(f-M)*E,r[5]=(1-(d+g))*E,r[6]=(p+y)*E,r[7]=0,r[8]=(m+x)*A,r[9]=(p-y)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ga.set(r[0],r[1],r[2]).length(),s=Ga.set(r[4],r[5],r[6]).length(),o=Ga.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);let l=1/a,c=1/s,h=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===ta)f=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==lo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,m,v;if(o===ta)m=(s+a)*u,v=-2*u;else{if(o!==lo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ga=new D,pi=new Ae,_v=new D(0,0,0),Mv=new D(1,1,1),yr=new D,Al=new D,Bn=new D,ff=new Ae,mf=new Ge,Jt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Sv=0,gf=new D,Ha=new Ge,qi=new Ae,El=new D,Qs=new D,bv=new D,wv=new Ge,vf=new D(1,0,0),yf=new D(0,1,0),xf=new D(0,0,1),_f={type:"added"},Tv={type:"removed"},Wa={type:"childadded",child:null},su={type:"childremoved",child:null},hn=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Jt,i=new Ge,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new De}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.multiply(Ha),this}rotateOnWorldAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.premultiply(Ha),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?El.copy(e):El.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Qs,El,this.up):qi.lookAt(El,Qs,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Ha.setFromRotationMatrix(qi),this.quaternion.premultiply(Ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_f),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tv),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_f),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,bv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,wv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};hn.DEFAULT_UP=new D(0,1,0),hn.DEFAULT_MATRIX_AUTO_UPDATE=!0,hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new D,Xi=new D,ou=new D,ji=new D,qa=new D,Xa=new D,Mf=new D,lu=new D,cu=new D,hu=new D,uu=new Xe,du=new Xe,pu=new Xe,Yi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){fi.subVectors(r,t),Xi.subVectors(i,t),ou.subVectors(e,t);let s=fi.dot(fi),o=fi.dot(Xi),l=fi.dot(ou),c=Xi.dot(Xi),h=Xi.dot(ou),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)!==null&&ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ji.x),l.addScaledVector(s,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return uu.setScalar(0),du.setScalar(0),pu.setScalar(0),uu.fromBufferAttribute(e,t),du.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(uu,a.x),s.addScaledVector(du,a.y),s.addScaledVector(pu,a.z),s}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),Xi.subVectors(e,t),fi.cross(Xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),.5*fi.cross(Xi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;qa.subVectors(r,i),Xa.subVectors(a,i),lu.subVectors(e,i);let l=qa.dot(lu),c=Xa.dot(lu);if(l<=0&&c<=0)return t.copy(i);cu.subVectors(e,r);let h=qa.dot(cu),u=Xa.dot(cu);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(qa,s);hu.subVectors(e,a);let f=qa.dot(hu),m=Xa.dot(hu);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Xa,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Mf.subVectors(a,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Mf,o);let g=1/(p+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(qa,s).addScaledVector(Xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=Pu(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=fu(s,a,e+1/3),this.g=fu(s,a,e),this.b=fu(s,a,e-1/3)}return ut.toWorkingColorSpace(this,r),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=Om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return ut.fromWorkingColorSpace(yn.copy(this),e),65536*Math.round(qe(255*yn.r,0,255))+256*Math.round(qe(255*yn.g,0,255))+Math.round(qe(255*yn.b,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,r=yn.g,a=yn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Xt){ut.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,r=yn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Cl);let i=io(xr.h,Cl.h,t),r=io(xr.s,Cl.s,t),a=io(xr.l,Cl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Le;Le.NAMES=Om;var Av=0,br=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zi=Ev();function Ev(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Cv(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),Zi.floatView[0]=n;let e=Zi.uint32View[0],t=e>>23&511;return Zi.baseTable[t]+((8388607&e)>>Zi.shiftTable[t])}function Rv(n){let e=n>>10;return Zi.uint32View[0]=Zi.mantissaTable[Zi.offsetTable[e]+(1023&n)]+Zi.exponentTable[e],Zi.floatView[0]}var ys={toHalfFloat:Cv,fromHalfFloat:Rv},qt=new D,Rl=new fe,at=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$a(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$a(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$a(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$a(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$a(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array),r=Tn(r,this.array),a=Tn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}};var po=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fo=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lv=0,Qn=new Ae,mu=new hn,ja=new D,kn=new Gn,eo=new Gn,rn=new D,dt=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?fo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new De().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ja).negate(),this.translate(ja.x,ja.y,ja.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(kn.min,eo.min),kn.expandByPoint(rn),rn.addVectors(kn.max,eo.max),kn.expandByPoint(rn)):(kn.expandByPoint(eo.min),kn.expandByPoint(eo.max))}kn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)rn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(ja.fromBufferAttribute(e,c),rn.add(ja)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new D,l[b]=new D;let c=new D,h=new D,u=new D,d=new fe,f=new fe,m=new fe,v=new D,p=new D;function g(b,I,N){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,N),d.fromBufferAttribute(a,b),f.fromBufferAttribute(a,I),m.fromBufferAttribute(a,N),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(B),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(B),o[b].add(v),o[I].add(v),o[N].add(v),l[b].add(p),l[I].add(p),l[N].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,I=y.length;b<I;++b){let N=y[b],B=N.start;for(let V=B,J=B+N.count;V<J;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new D,M=new D,C=new D,E=new D;function A(b){C.fromBufferAttribute(r,b),E.copy(C);let I=o[b];x.copy(I),x.sub(C.multiplyScalar(C.dot(I))).normalize(),M.crossVectors(E,I);let N=M.dot(l[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,N)}for(let b=0,I=y.length;b<I;++b){let N=y[b],B=N.start;for(let V=B,J=B+N.count;V<J;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new at(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new at(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new Ae,$r=new na,Ll=new xn,bf=new D,Pl=new D,Il=new D,Dl=new D,gu=new D,Ul=new D,wf=new D,Nl=new D,He=class extends hn{constructor(e=new dt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ul.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(gu.fromBufferAttribute(u,e),s?Ul.addScaledVector(gu,h):Ul.addScaledVector(gu.sub(t),h))}t.add(Ul)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(a),$r.copy(e.ray).recast(e.near),Ll.containsPoint($r.origin)===!1&&($r.intersectSphere(Ll,bf)===null||$r.origin.distanceToSquared(bf)>(e.far-e.near)**2))return;Sf.copy(a).invert(),$r.copy(e.ray).applyMatrix4(Sf),i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,$r)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Fl(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);m<v;m+=3)r=Fl(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Fl(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);m<v;m+=3)r=Fl(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Fl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Pl),n.getVertexPosition(l,Il),n.getVertexPosition(c,Dl);let h=(function(u,d,f,m,v,p,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,p,v,!0,y):m.intersectTriangle(v,p,g,d.side===0,y),x===null)return null;Nl.copy(y),Nl.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Nl);return M<f.near||M>f.far?null:{distance:M,point:Nl.clone(),object:u}})(n,e,t,i,Pl,Il,Dl,wf);if(h){let u=new D;Yi.getBarycoord(wf,Pl,Il,Dl,u),r&&(h.uv=Yi.getInterpolatedAttribute(r,o,l,c,u,new fe)),a&&(h.uv1=Yi.getInterpolatedAttribute(a,o,l,c,u,new fe)),s&&(h.normal=Yi.getInterpolatedAttribute(s,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Yi.getNormal(Pl,Il,Dl,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function m(v,p,g,y,x,M,C,E,A,b,I){let N=M/A,B=C/b,V=M/2,J=C/2,j=E/2,ne=A+1,re=b+1,Q=0,K=0,Z=new D;for(let ee=0;ee<re;ee++){let G=ee*B-J;for(let Y=0;Y<ne;Y++){let ae=Y*N-V;Z[v]=ae*y,Z[p]=G*x,Z[g]=j,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[g]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Y/A),u.push(1-ee/b),Q+=1}}for(let ee=0;ee<b;ee++)for(let G=0;G<A;G++){let Y=d+G+ne*ee,ae=d+G+ne*(ee+1),me=d+(G+1)+ne*(ee+1),he=d+(G+1)+ne*ee;l.push(Y,ae,he),l.push(ae,me,he),K+=6}o.addGroup(f,K,I),f+=K,d+=Q}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function da(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=da(n[t]);for(let r in i)e[r]=i[r]}return e}function wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Bm={clone:da,merge:Mn},an=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ta}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new D,Tf=new fe,Af=new fe,$t=class extends wr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ns*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ka*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ns*Math.atan(Math.tan(.5*Ka*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ka*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ya=-90,as=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(Ya,1,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ya,1,e,t);a.layers=this.layers,this.add(a);let s=new $t(Ya,1,e,t);s.layers=this.layers,this.add(s);let o=new $t(Ya,1,e,t);o.layers=this.layers,this.add(o);let l=new $t(Ya,1,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ya,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ta)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==lo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},mo=class extends jt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ca,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new mo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qi(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new He(r,a),o=t.minFilter;return t.minFilter===rr&&(t.minFilter=An),new as(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ax=new D;var Ex=new D,Cx=new D,Rx=new D,Lx=new fe,Px=new fe,Ix=new Ae,Dx=new D,Ux=new D,Nx=new D,Fx=new fe,zx=new fe,Ox=new fe;var Bx=new D,kx=new D;var Ef=new D,Cf=new Xe,Rf=new Xe,Pv=new D,Lf=new Ae,zl=new D,vu=new xn,Pf=new Ae,yu=new na,er=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zl),this.boundingBox.expandByPoint(zl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zl),this.boundingSphere.expandByPoint(zl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(r),e.ray.intersectsSphere(vu)!==!1&&(Pf.copy(r).invert(),yu.copy(e.ray).applyMatrix4(Pf),this.boundingBox!==null&&yu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Cf.fromBufferAttribute(r.attributes.skinIndex,e),Rf.fromBufferAttribute(r.attributes.skinWeight,e),Ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Rf.getComponent(a);if(s!==0){let o=Cf.getComponent(a);Lf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Pv.copy(Ef).applyMatrix4(Lf),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},sn=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends jt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new Ae,Iv=new Ae,Ci=class n{constructor(e=[],t=[]){this.uuid=Lr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ae;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Iv;If.multiplyMatrices(o,t[a]),If.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new mi(t,e,e,un,Dn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new sn),this.bones.push(s),this.boneInverses.push(new Ae().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},vo=class extends at{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Za=new Ae,Df=new Ae,Ol=[],Uf=new Gn,Dv=new Ae,to=new He,no=new xn,ia=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Za),Uf.copy(e.boundingBox).applyMatrix4(Za),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Za),no.copy(e.boundingSphere).applyMatrix4(Za),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),e.ray.intersectsSphere(no)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Za),Df.multiplyMatrices(i,Za),to.matrixWorld=Df,to.raycast(e,Ol);for(let s=0,o=Ol.length;s<o;s++){let l=Ol[s];l.instanceId=a,l.object=this,t.push(l)}Ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,vs,Dn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},xu=new D,Uv=new D,Nv=new De,Ei=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xu.subVectors(i,t).cross(Uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nv.getNormalMatrix(e),r=this.coplanarPoint(xu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new xn,Bl=new D,tr=class{constructor(e=new Ei,t=new Ei,i=new Ei,r=new Ei,a=new Ei,s=new Ei){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],v=r[10],p=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,p-f,M-g).normalize(),i[1].setComponents(l+a,d+c,p+f,M+g).normalize(),i[2].setComponents(l+s,d+h,p+m,M+y).normalize(),i[3].setComponents(l-s,d-h,p-m,M-y).normalize(),i[4].setComponents(l-o,d-u,p-v,M-x).normalize(),t===ta)i[5].setComponents(l+o,d+u,p+v,M+x).normalize();else{if(t!==lo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bl.x=r.normal.x>0?e.max.x:e.min.x,Bl.y=r.normal.y>0?e.max.y:e.min.y,Bl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Iu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Vx=new Ae,Gx=new Le(1,1,1),Hx=new tr,Wx=new Gn,qx=new xn,Xx=new D,jx=new D,Yx=new D,Zx=new Iu,$x=new He;var Jx=new D,Kx=new D,Qx=new Ae,e_=new na,t_=new xn,n_=new D,i_=new D;var r_=new D,a_=new D;var s_=new Ae,o_=new na,l_=new xn,c_=new D;var on=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var yo=class extends jt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends jt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==ts&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ts&&(i=Rr),i===void 0&&h===Qr&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new fe:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new Ae;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(qe(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(qe(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends Wn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kl=class extends os{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var kl=new D,_u=new Td,Mu=new Td,Su=new Td,ls=class extends Wn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(kl.subVectors(r[0],r[1]).add(r[0]),o=kl);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(kl.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=kl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),_u.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,p),Mu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,p),Su.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,p)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Mu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Su.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(_u.calc(h),Mu.calc(h),Su.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function ro(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function ao(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var _o=class extends Wn{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ao(e,r.x,a.x,s.x,o.x),ao(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Wn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ao(e,r.x,a.x,s.x,o.x),ao(e,r.y,a.y,s.y,o.y),ao(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Wn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Wn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ro(e,r.x,a.x,s.x),ro(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Wn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ro(e,r.x,a.x,s.x),ro(e,r.y,a.y,s.y),ro(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Nf(o,l.x,c.x,h.x,u.x),Nf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:ls,CubicBezierCurve:_o,CubicBezierCurve3:Ql,EllipseCurve:os,LineCurve:Mo,LineCurve3:ec,QuadraticBezierCurve:So,QuadraticBezierCurve3:bo,SplineCurve:wo}),nc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new tc[r.type]().fromJSON(r))}return this}},cs=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Mo(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new So(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new _o(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new os(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ra=class n extends dt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=qe(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new D,d=new fe,f=new D,m=new D,v=new D,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),C=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*C,s.push(u.x,u.y,u.z),d.x=y/t,d.y=E/(e.length-1),o.push(d.x,d.y);let A=l[3*E+0]*M,b=l[3*E+1],I=l[3*E+0]*C;c.push(A,b,I)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,C=M,E=M+e.length,A=M+e.length+1,b=M+1;a.push(C,E,b),a.push(A,b,E)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ic=class n extends ra{constructor(e=1,t=1,i=4,r=8){let a=new cs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},hs=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new fe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nr=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;function y(x){let M=m,C=new fe,E=new D,A=0,b=x===!0?e:t,I=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),m++;let N=m;for(let B=0;B<=r;B++){let V=B/r*l+o,J=Math.cos(V),j=Math.sin(V);E.x=b*j,E.y=p*I,E.z=b*J,u.push(E.x,E.y,E.z),d.push(0,I,0),C.x=.5*J+.5,C.y=.5*j*I+.5,f.push(C.x,C.y),m++}for(let B=0;B<r;B++){let V=M+B,J=N+B;x===!0?h.push(J,J+1,V):h.push(J+1,J,V),A+=3}c.addGroup(g,A,x===!0?1:2),g+=A}(function(){let x=new D,M=new D,C=0,E=(t-e)/i;for(let A=0;A<=a;A++){let b=[],I=A/a,N=I*(t-e)+e;for(let B=0;B<=r;B++){let V=B/r,J=V*l+o,j=Math.sin(J),ne=Math.cos(J);M.x=N*j,M.y=-I*i+p,M.z=N*ne,u.push(M.x,M.y,M.z),x.set(j,E,ne).normalize(),d.push(x.x,x.y,x.z),f.push(V,1-I),b.push(m++)}v.push(b)}for(let A=0;A<r;A++)for(let b=0;b<a;b++){let I=v[b][A],N=v[b+1][A],B=v[b+1][A+1],V=v[b][A+1];(e>0||b!==0)&&(h.push(I,N,V),C+=3),(t>0||b!==a-1)&&(h.push(N,B,V),C+=3)}c.addGroup(g,C,0),g+=C})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rc=class n extends nr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ar=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,m,v){let p=v+1,g=[];for(let y=0;y<=p;y++){g[y]=[];let x=d.clone().lerp(m,y/p),M=f.clone().lerp(m,y/p),C=p-y;for(let E=0;E<=C;E++)g[y][E]=E===0&&y===p?x:x.clone().lerp(M,E/C)}for(let y=0;y<p;y++)for(let x=0;x<2*(p-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let m=3*d;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(d,f,m,v){v<0&&d.x===1&&(s[f]=d.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new D,m=new D,v=new D;for(let p=0;p<t.length;p+=3)c(t[p+0],f),c(t[p+1],m),c(t[p+2],v),o(f,m,v,d)})(r),(function(d){let f=new D;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(d),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,p=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-p)}var f;(function(){let m=new D,v=new D,p=new D,g=new D,y=new fe,x=new fe,M=new fe;for(let C=0,E=0;C<a.length;C+=9,E+=6){m.set(a[C+0],a[C+1],a[C+2]),v.set(a[C+3],a[C+4],a[C+5]),p.set(a[C+6],a[C+7],a[C+8]),y.set(s[E+0],s[E+1]),x.set(s[E+2],s[E+3]),M.set(s[E+4],s[E+5]),g.copy(m).add(v).add(p).divideScalar(3);let A=u(g);h(y,E+0,m,A),h(x,E+2,v,A),h(M,E+4,p,A)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],p=s[m+2],g=s[m+4],y=Math.max(v,p,g),x=Math.min(v,p,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),p<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ac=class n extends Ar{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vl=new D,Gl=new D,bu=new D,Hl=new Yi,sc=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ka*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:p,c:g}=Hl;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Hl.getNormal(bu),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],C=u[x],E=Hl[h[y]],A=Hl[h[x]],b=`${M}_${C}`,I=`${C}_${M}`;I in d&&d[I]?(bu.dot(d[I].normal)<=a&&(f.push(E.x,E.y,E.z),f.push(A.x,A.y,A.z)),d[I]=null):b in d||(d[b]={index0:c[y],index1:c[x],normal:bu.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:p}=d[m];Vl.fromBufferAttribute(o,v),Gl.fromBufferAttribute(o,p),f.push(Vl.x,Vl.y,Vl.z),f.push(Gl.x,Gl.y,Gl.z)}this.setAttribute("position",new Ue(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},To=class extends cs{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new cs().fromJSON(r))}return this}},Fv=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Ff(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(m,v,p,g){let y=[],x,M,C,E,A;for(x=0,M=v.length;x<M;x++)C=v[x]*g,E=x<M-1?v[x+1]*g:m.length,A=Ff(m,C,E,g,!1),A===A.next&&(A.steiner=!0),y.push(Wv(A));for(y.sort(Vv),x=0;x<y.length;x++)p=Gv(y[x],p);return p})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Ao(a,s,t,o,l,f,0),s};function Ff(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=zf(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=zf(a,n[a],n[a+1],s);return s&&Jc(s,s.next)&&(Co(s),s=s.next),s}function aa(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Jc(i,i.next)&&Ut(i.prev,i,i.next)!==0)i=i.next;else{if(Co(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ao(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let m=h;do m.z===0&&(m.z=Du(m.x,m.y,u,d,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let p,g,y,x,M,C,E,A,b=1;do{for(g=v,v=null,M=null,C=0;g;){for(C++,y=g,E=0,p=0;p<b&&(E++,y=y.nextZ,y);p++);for(A=b;E>0||A>0&&y;)E!==0&&(A===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,E--):(x=y,y=y.nextZ,A--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,b*=2}while(C>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Ov(n,i,r,a):zv(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Co(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Ao(n=Bv(aa(n),e,t),e,t,i,r,a,2):s===2&&kv(n,e,t,i,r,a):Ao(aa(n),e,t,i,r,a,1);break}}function zv(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ja(r,o,a,l,s,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ov(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Ut(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=Du(f,m,e,t,i),y=Du(v,p,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Ja(o,h,l,u,c,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Ja(o,h,l,u,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Ja(o,h,l,u,c,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Ja(o,h,l,u,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bv(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Jc(r,a)&&km(r,i,i.next,a)&&Eo(r,a)&&Eo(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Co(i),Co(i.next),i=n=a),i=i.next}while(i!==n);return aa(i)}function kv(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&qv(s,o)){let l=Vm(s,o);return s=aa(s,s.next),l=aa(l,l.next),Ao(s,e,t,i,r,a,0),void Ao(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Vv(n,e){return n.x-e.x}function Gv(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ja(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Eo(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Hv(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Vm(t,n);return aa(i,i.next),aa(t,t.next)}function Hv(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function Du(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Wv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ja(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function qv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&km(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Eo(n,e)&&Eo(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Jc(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jc(n,e){return n.x===e.x&&n.y===e.y}function km(n,e,t,i){let r=ql(Ut(n,e,t)),a=ql(Ut(n,e,i)),s=ql(Ut(t,i,n)),o=ql(Ut(t,i,e));return r!==a&&s!==o||!(r!==0||!Wl(n,t,e))||!(a!==0||!Wl(n,i,e))||!(s!==0||!Wl(t,n,i))||!(o!==0||!Wl(t,e,i))}function Wl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ql(n){return n>0?1:n<0?-1:0}function Eo(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Vm(n,e){let t=new Uu(n.i,n.x,n.y),i=new Uu(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function zf(n,e,t,i){let r=new Uu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ji=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Of(e),Bf(i,e);let s=e.length;t.forEach(Of);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Bf(i,t[l]);let o=Fv(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Of(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oc=class n extends dt{constructor(e=new To([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Xv,x,M,C,E,A,b=!1;g&&(x=g.getSpacedPoints(h),b=!0,d=!1,M=g.computeFrenetFrames(h,!1),C=new D,E=new D,A=new D),d||(p=0,f=0,m=0,v=0);let I=o.extractPoints(c),N=I.shape,B=I.holes;if(!Ji.isClockWise(N)){N=N.reverse();for(let _=0,S=B.length;_<S;_++){let L=B[_];Ji.isClockWise(L)&&(B[_]=L.reverse())}}let V=Ji.triangulateShape(N,B),J=N;for(let _=0,S=B.length;_<S;_++){let L=B[_];N=N.concat(L)}function j(_,S,L){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(S,L)}let ne=N.length,re=V.length;function Q(_,S,L){let w,P,F,H=_.x-S.x,z=_.y-S.y,X=L.x-_.x,W=L.y-_.y,te=H*H+z*z,ve=H*W-z*X;if(Math.abs(ve)>Number.EPSILON){let xe=Math.sqrt(te),Se=Math.sqrt(X*X+W*W),Me=S.x-z/xe,Pe=S.y+H/xe,q=((L.x-W/Se-Me)*W-(L.y+X/Se-Pe)*X)/(H*W-z*X);w=Me+H*q-_.x,P=Pe+z*q-_.y;let $=w*w+P*P;if($<=2)return new fe(w,P);F=Math.sqrt($/2)}else{let xe=!1;H>Number.EPSILON?X>Number.EPSILON&&(xe=!0):H<-Number.EPSILON?X<-Number.EPSILON&&(xe=!0):Math.sign(z)===Math.sign(W)&&(xe=!0),xe?(w=-z,P=H,F=Math.sqrt(te)):(w=H,P=z,F=Math.sqrt(te/2))}return new fe(w/F,P/F)}let K=[];for(let _=0,S=J.length,L=S-1,w=_+1;_<S;_++,L++,w++)L===S&&(L=0),w===S&&(w=0),K[_]=Q(J[_],J[L],J[w]);let Z=[],ee,G=K.concat();for(let _=0,S=B.length;_<S;_++){let L=B[_];ee=[];for(let w=0,P=L.length,F=P-1,H=w+1;w<P;w++,F++,H++)F===P&&(F=0),H===P&&(H=0),ee[w]=Q(L[w],L[F],L[H]);Z.push(ee),G=G.concat(ee)}for(let _=0;_<p;_++){let S=_/p,L=f*Math.cos(S*Math.PI/2),w=m*Math.sin(S*Math.PI/2)+v;for(let P=0,F=J.length;P<F;P++){let H=j(J[P],K[P],w);me(H.x,H.y,-L)}for(let P=0,F=B.length;P<F;P++){let H=B[P];ee=Z[P];for(let z=0,X=H.length;z<X;z++){let W=j(H[z],ee[z],w);me(W.x,W.y,-L)}}}let Y=m+v;for(let _=0;_<ne;_++){let S=d?j(N[_],G[_],Y):N[_];b?(E.copy(M.normals[0]).multiplyScalar(S.x),C.copy(M.binormals[0]).multiplyScalar(S.y),A.copy(x[0]).add(E).add(C),me(A.x,A.y,A.z)):me(S.x,S.y,0)}for(let _=1;_<=h;_++)for(let S=0;S<ne;S++){let L=d?j(N[S],G[S],Y):N[S];b?(E.copy(M.normals[_]).multiplyScalar(L.x),C.copy(M.binormals[_]).multiplyScalar(L.y),A.copy(x[_]).add(E).add(C),me(A.x,A.y,A.z)):me(L.x,L.y,u/h*_)}for(let _=p-1;_>=0;_--){let S=_/p,L=f*Math.cos(S*Math.PI/2),w=m*Math.sin(S*Math.PI/2)+v;for(let P=0,F=J.length;P<F;P++){let H=j(J[P],K[P],w);me(H.x,H.y,u+L)}for(let P=0,F=B.length;P<F;P++){let H=B[P];ee=Z[P];for(let z=0,X=H.length;z<X;z++){let W=j(H[z],ee[z],w);b?me(W.x,W.y+x[h-1].y,x[h-1].x+L):me(W.x,W.y,u+L)}}}function ae(_,S){let L=_.length;for(;--L>=0;){let w=L,P=L-1;P<0&&(P=_.length-1);for(let F=0,H=h+2*p;F<H;F++){let z=ne*F,X=ne*(F+1);T(S+w+z,S+P+z,S+P+X,S+w+X)}}}function me(_,S,L){l.push(_),l.push(S),l.push(L)}function he(_,S,L){R(_),R(S),R(L);let w=r.length/3,P=y.generateTopUV(i,r,w-3,w-2,w-1);O(P[0]),O(P[1]),O(P[2])}function T(_,S,L,w){R(_),R(S),R(w),R(S),R(L),R(w);let P=r.length/3,F=y.generateSideWallUV(i,r,P-6,P-3,P-2,P-1);O(F[0]),O(F[1]),O(F[3]),O(F[1]),O(F[2]),O(F[3])}function R(_){r.push(l[3*_+0]),r.push(l[3*_+1]),r.push(l[3*_+2])}function O(_){a.push(_.x),a.push(_.y)}(function(){let _=r.length/3;if(d){let S=0,L=ne*S;for(let w=0;w<re;w++){let P=V[w];he(P[2]+L,P[1]+L,P[0]+L)}S=h+2*p,L=ne*S;for(let w=0;w<re;w++){let P=V[w];he(P[0]+L,P[1]+L,P[2]+L)}}else{for(let S=0;S<re;S++){let L=V[S];he(L[2],L[1],L[0])}for(let S=0;S<re;S++){let L=V[S];he(L[0]+ne*h,L[1]+ne*h,L[2]+ne*h)}}i.addGroup(_,r.length/3-_,0)})(),(function(){let _=r.length/3,S=0;ae(J,S),S+=J.length;for(let L=0,w=B.length;L<w;L++){let P=B[L];ae(P,S),S+=P.length}i.addGroup(_,r.length/3-_,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tc[r.type]().fromJSON(r)),new n(i,e.options)}},Xv={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new fe(a,s),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],m=e[3*r+2],v=e[3*a],p=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new fe(s,1-l),new fe(c,1-u),new fe(d,1-m),new fe(v,1-g)]:[new fe(o,1-l),new fe(h,1-u),new fe(f,1-m),new fe(p,1-g)]}},lc=class n extends Ar{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cc=class n extends Ar{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pt=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),E=y+1+c*g;f.push(x,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Er=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new D,m=new fe;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let g=a+p/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let g=0;g<i;g++){let y=g+p,x=y,M=y+i+1,C=y+i+2,E=y+1;o.push(x,M,E),o.push(M,C,E)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hc=class n extends dt{constructor(e=new To([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ji.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Ji.isClockWise(y)===!0&&(m[p]=y.reverse())}let v=Ji.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],x=y[0]+u,M=y[1]+u,C=y[2]+u;i.push(x,M,C),l+=3}}this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Ri=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(r+E*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+E*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],C=h[g+1][y],E=h[g+1][y+1];(g!==0||s>0)&&f.push(x,M,E),(g!==i-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},uc=class n extends Ar{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},us=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let v=m/r*a,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,p=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,y=(r+1)*f+m;s.push(v,p,y),s.push(p,g,y)}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},dc=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,f=new D,m=new D,v=new D,p=new D,g=new D;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,f),y(M+.01,a,s,e,m),p.subVectors(m,f),g.addVectors(m,f),v.crossVectors(p,g),g.crossVectors(v,p),v.normalize(),g.normalize();for(let C=0;C<=r;++C){let E=C/r*Math.PI*2,A=-t*Math.cos(E),b=t*Math.sin(E);u.x=f.x+(A*g.x+b*v.x),u.y=f.y+(A*g.y+b*v.y),u.z=f.z+(A*g.z+b*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(C/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let C=(r+1)*(x-1)+(M-1),E=(r+1)*x+(M-1),A=(r+1)*x+M,b=(r+1)*(x-1)+M;o.push(C,E,b),o.push(E,A,b)}function y(x,M,C,E,A){let b=Math.cos(x),I=Math.sin(x),N=C/M*x,B=Math.cos(N);A.x=E*(2+B)*.5*b,A.y=E*(2+B)*I*.5,A.z=E*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},pc=class n extends dt{constructor(e=new bo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new fe,h=new D,u=[],d=[],f=[],m=[];function v(p){h=e.getPointAt(p/t,h);let g=s.normals[p],y=s.binormals[p];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,C=Math.sin(M),E=-Math.cos(M);l.x=E*g.x+C*y.x,l.y=E*g.y+C*y.y,l.z=E*g.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)v(p);v(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let y=(r+1)*(p-1)+(g-1),x=(r+1)*p+(g-1),M=(r+1)*p+g,C=(r+1)*(p-1)+g;m.push(y,x,C),m.push(x,M,C)}})()})(),this.setIndex(m),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fc=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,m=d+u.count;f<m;f+=3)for(let v=0;v<3;v++){let p=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,g),kf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),kf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function kf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var h_=Object.freeze({__proto__:null,BoxGeometry:Qi,CapsuleGeometry:ic,CircleGeometry:hs,ConeGeometry:rc,CylinderGeometry:nr,DodecahedronGeometry:ac,EdgesGeometry:sc,ExtrudeGeometry:oc,IcosahedronGeometry:lc,LatheGeometry:ra,OctahedronGeometry:cc,PlaneGeometry:Pt,PolyhedronGeometry:Ar,RingGeometry:Er,ShapeGeometry:hc,SphereGeometry:Ri,TetrahedronGeometry:uc,TorusGeometry:us,TorusKnotGeometry:dc,TubeGeometry:pc,WireframeGeometry:fc});var pt=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mc=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var sa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends sa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:a=e,o=2*t-i;break;case Ru:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:s=e,l=2*i-t;break;case Ru:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let C=0;C!==o;++C)a[C]=g*s[h+C]+y*s[c+C]+x*s[l+C]+M*s[u+C];return a}},yc=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},xc=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xl(t,this.TimeBufferType),this.values=Xl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xl(e.times,Array),values:Xl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&jv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===jl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ei.prototype.TimeBufferType=Float32Array,ei.prototype.ValueBufferType=Float32Array,ei.prototype.DefaultInterpolation=Zl;var Mr=class extends ei{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool",Mr.prototype.ValueBufferType=Array,Mr.prototype.DefaultInterpolation=so,Mr.prototype.InterpolantFactoryMethodLinear=void 0,Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends ei{};_c.prototype.ValueTypeName="color";var Mc=class extends ei{};Mc.prototype.ValueTypeName="number";var Sc=class extends sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(a,0,s,c-o,s,c,l);return a}},Ro=class extends ei{InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion",Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends ei{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="string",Sr.prototype.ValueBufferType=Array,Sr.prototype.DefaultInterpolation=so,Sr.prototype.InterpolantFactoryMethodLinear=void 0,Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends ei{};bc.prototype.ValueTypeName="vector";var Nu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Gm=new wc,ds=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tc=class extends ds{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Nu.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=is("img");function l(){h(),Nu.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var oa=class extends ds{constructor(e){super(e)}load(e,t,i,r){let a=new jt,s=new Tc(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Lo=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Po=class extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wu=new Ae,Vf=new D,Gf=new D,Fu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var u_=new Ae,d_=new D,p_=new D;var Io=class extends wr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zu=class extends Fu{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var f_=new Ae,m_=new Ae,g_=new Ae;var Ac=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var v_=new D,y_=new Ge,x_=new D,__=new D;var M_=new D,S_=new Ge,b_=new D,w_=new D;var Ad="\\[\\]\\.:\\/",Yv=new RegExp("["+Ad+"]","g"),Tu="[^"+Ad+"]",Zv="[^"+Ad.replace("\\.","")+"]",$v=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Tu)+/(WCOD+)?/.source.replace("WCOD",Zv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu)+"$"),Jv=["material","materials","bones","map"],Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=$v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Jv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=class{constructor(n,e,t){let i=t||Rt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray],Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var A_=new Ae;var E_=new fe;var C_=new D,R_=new D;var L_=new D;var P_=new D,I_=new Ae,D_=new Ae;var U_=new D,N_=new Le,F_=new Le;var z_=new D,O_=new D,B_=new D;var k_=new D,V_=new wr;var G_=new Gn;var H_=new D;function Ed(n,e,t,i){let r=(function(a){switch(a){case gi:case Wu:return{byteLength:1,components:1};case ms:case qu:case _n:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Rr:case Gc:case Dn:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case vs:case qc:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case un:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function d0(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Qv(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var je={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Pi={basic:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Mn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Mn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Mn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Mn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Mn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Mn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Mn([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Mn([be.lights,be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Pi.physical={uniforms:Mn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kc={r:0,b:0,g:0},pa=new Jt,e1=new Ae;function t1(n,e,t,i,r,a,s){let o=new Le(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function m(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function v(p,g){p.getRGB(Kc,wd(n)),i.buffers.color.setClear(Kc.r,Kc.g,Kc.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let g=!1,y=m(p);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(p,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Fo)?(c===void 0&&(c=new He(new Qi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:da(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),pa.copy(g.backgroundRotation),pa.x*=-1,pa.y*=-1,pa.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pa.y*=-1,pa.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(pa)),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==Mt,u===y&&d===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new He(new Pt(2,2),new an({name:"BackgroundMaterial",uniforms:da(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function n1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let C=0;C<t;C++)y[C]=0,x[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,C=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),C[g]!==y&&(n.vertexAttribDivisor(g,y),C[g]=y)}function f(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,C,E,A){A===!0?n.vertexAttribIPointer(g,y,x,C,E):n.vertexAttribPointer(g,y,x,M,C,E)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,C){let E=!1,A=(function(b,I,N){let B=N.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let J=V[I.id];J===void 0&&(J={},V[I.id]=J);let j=J[B];return j===void 0&&(j=c(n.createVertexArray()),J[B]=j),j})(M,x,y);a!==A&&(a=A,o(a.object)),E=(function(b,I,N,B){let V=a.attributes,J=I.attributes,j=0,ne=N.getAttributes();for(let re in ne)if(ne[re].location>=0){let Q=V[re],K=J[re];if(K===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),Q===void 0||Q.attribute!==K||K&&Q.data!==K.data)return!0;j++}return a.attributesNum!==j||a.index!==B})(g,M,x,C),E&&(function(b,I,N,B){let V={},J=I.attributes,j=0,ne=N.getAttributes();for(let re in ne)if(ne[re].location>=0){let Q=J[re];Q===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let K={};K.attribute=Q,Q&&Q.data&&(K.data=Q.data),V[re]=K,j++}a.attributes=V,a.attributesNum=j,a.index=B})(g,M,x,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,(function(b,I,N,B){h();let V=B.attributes,J=N.getAttributes(),j=I.defaultAttributeValues;for(let ne in J){let re=J[ne];if(re.location>=0){let Q=V[ne];if(Q===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let K=Q.normalized,Z=Q.itemSize,ee=e.get(Q);if(ee===void 0)continue;let G=ee.buffer,Y=ee.type,ae=ee.bytesPerElement,me=Y===n.INT||Y===n.UNSIGNED_INT||Q.gpuType===Gc;if(Q.isInterleavedBufferAttribute){let he=Q.data,T=he.stride,R=Q.offset;if(he.isInstancedInterleavedBuffer){for(let O=0;O<re.locationSize;O++)d(re.location+O,he.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let O=0;O<re.locationSize;O++)u(re.location+O);n.bindBuffer(n.ARRAY_BUFFER,G);for(let O=0;O<re.locationSize;O++)m(re.location+O,Z/re.locationSize,Y,K,T*ae,(R+Z/re.locationSize*O)*ae,me)}else{if(Q.isInstancedBufferAttribute){for(let he=0;he<re.locationSize;he++)d(re.location+he,Q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<re.locationSize;he++)u(re.location+he);n.bindBuffer(n.ARRAY_BUFFER,G);for(let he=0;he<re.locationSize;he++)m(re.location+he,Z/re.locationSize,Y,K,Z*ae,Z/re.locationSize*he*ae,me)}}else if(j!==void 0){let K=j[ne];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(re.location,K);break;case 3:n.vertexAttrib3fv(re.location,K);break;case 4:n.vertexAttrib4fv(re.location,K);break;default:n.vertexAttrib1fv(re.location,K)}}}}f()})(g,y,x,M),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let C in M)l(M[C].object),delete M[C];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function i1(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function r1(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===un||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==gi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Dn&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function a1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ei,o=new De,l={value:null,needsUpdate:!1};function c(h,u,d,f){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,f!==!0||v===null){let p=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=p.clippingState||null;l.value=x,x=c(f,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function s1(n){let e=new WeakMap;function t(r,a){return a===Bc?r.mapping=ca:a===kc&&(r.mapping=ha),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Bc||a===kc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new ss(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Hm=[.125,.215,.35,.446,.526,.582],Oo=20,Cd=new Io,Wm=new Le,Rd=null,Ld=0,Pd=0,Id=!1,ma=(1+Math.sqrt(5))/2,xs=1/ma,qm=[new D(-ma,xs,0),new D(ma,xs,0),new D(-xs,0,ma),new D(xs,0,ma),new D(0,ma,-xs),new D(0,ma,xs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Rd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rd,Ld,Pd),this._renderer.xr.enabled=Id,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:_n,format:un,colorSpace:ea,depthBuffer:!1},r=Xm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+Hm.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let m=1/f;d>s-4?m=Hm[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(f-2),p=-v,g=1+v,y=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,C=3,E=2,A=1,b=new Float32Array(C*M*x),I=new Float32Array(E*M*x),N=new Float32Array(A*M*x);for(let V=0;V<x;V++){let J=V%3*2/3-1,j=V>2?0:-1,ne=[J,j,0,J+2/3,j,0,J+2/3,j+1,0,J,j,0,J+2/3,j+1,0,J,j+1,0];b.set(ne,C*M*V),I.set(y,E*M*V);let re=[V,V,V,V,V,V];N.set(re,A*M*V)}let B=new dt;B.setAttribute("position",new at(b,C)),B.setAttribute("uv",new at(I,E)),B.setAttribute("faceIndex",new at(N,A)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Oo),h=new D(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Oo,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Cd)}_sceneToCubeUV(e,t,i,r){let a=new $t(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Wm),l.toneMapping=ir,l.autoClear=!1;let u=new Hn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),d=new He(new Qi,u),f=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,f=!0):(u.color.copy(Wm),f=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):p===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;Qc(r,p*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ca||e.mapping===ha;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jm());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new He(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Qc(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Cd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=qm[(r-a-1)%qm.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new He(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/f,v=isFinite(a)?1+Math.floor(3*m):Oo;v>Oo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],g=0;for(let M=0;M<Oo;++M){let C=M/m,E=Math.exp(-C*C/2);p.push(E),M===0?g+=E:M<v&&(g+=2*E)}for(let M=0;M<p.length;M++)p[M]=p[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-i;let x=this._sizeLods[r];Qc(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Cd)}};function Xm(n,e,t){let i=new En(n,e,t);return i.texture.mapping=Fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jm(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Ym(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Gd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o1(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Bc||a===kc,o=a===ca||a===ha;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ga(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new ga(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function l1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ua("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c1(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let p=0,g=v.length;p<g;p+=3){let y=v[p+0],x=v[p+1],M=v[p+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let p=0,g=v.length/3-1;p<g;p+=3){let y=p+0,x=p+1,M=p+2;c.push(y,x,x,M,M,y)}}}let f=new(bd(c)?fo:po)(c,1);f.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function h1(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function u1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function d1(n,e,t){let i=new WeakMap,r=new Xe;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let b=function(){E.dispose(),i.delete(s),s.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),f===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*M*4*h),E=new ho(C,x,M,h);E.type=Dn,E.needsUpdate=!0;let A=4*y;for(let I=0;I<h;I++){let N=v[I],B=p[I],V=g[I],J=x*M*4*I;for(let j=0;j<N.count;j++){let ne=j*A;d===!0&&(r.fromBufferAttribute(N,j),C[J+ne+0]=r.x,C[J+ne+1]=r.y,C[J+ne+2]=r.z,C[J+ne+3]=0),f===!0&&(r.fromBufferAttribute(B,j),C[J+ne+4]=r.x,C[J+ne+5]=r.y,C[J+ne+6]=r.z,C[J+ne+7]=0),m===!0&&(r.fromBufferAttribute(V,j),C[J+ne+8]=r.x,C[J+ne+9]=r.y,C[J+ne+10]=r.z,C[J+ne+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new fe(x,M)},i.set(s,u),s.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function p1(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var p0=new jt,Zm=new xo(1,1),f0=new ho,m0=new rs,g0=new mo,$m=[],Jm=[],Km=new Float32Array(16),Qm=new Float32Array(9),e0=new Float32Array(4);function Ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=$m[r];if(a===void 0&&(a=new Float32Array(r),$m[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=Jm[e];t===void 0&&(t=new Int32Array(e),Jm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;e0.set(i),n.uniformMatrix2fv(this.addr,!1,e0),Qt(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Qm.set(i),n.uniformMatrix3fv(this.addr,!1,Qm),Qt(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Km.set(i),n.uniformMatrix4fv(this.addr,!1,Km),Qt(t,i)}}function M1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function b1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function R1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Zm.compareFunction=Md,a=Zm):a=p0,t.setTexture2D(e||a,r)}function L1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||m0,r)}function P1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||g0,r)}function I1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||f0,r)}function D1(n,e){n.uniform1fv(this.addr,e)}function U1(n,e){let t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function N1(n,e){let t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function F1(n,e){let t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function z1(n,e){let t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){let t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B1(n,e){let t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k1(n,e){n.uniform1iv(this.addr,e)}function V1(n,e){n.uniform2iv(this.addr,e)}function G1(n,e){n.uniform3iv(this.addr,e)}function H1(n,e){n.uniform4iv(this.addr,e)}function W1(n,e){n.uniform1uiv(this.addr,e)}function q1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function j1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,r=e.length,a=nh(t,r);Kt(i,a)||(n.uniform1iv(this.addr,a),Qt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||p0,a[s])}function Z1(n,e,t){let i=this.cache,r=e.length,a=nh(t,r);Kt(i,a)||(n.uniform1iv(this.addr,a),Qt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||m0,a[s])}function $1(n,e,t){let i=this.cache,r=e.length,a=nh(t,r);Kt(i,a)||(n.uniform1iv(this.addr,a),Qt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||g0,a[s])}function J1(n,e,t){let i=this.cache,r=e.length,a=nh(t,r);Kt(i,a)||(n.uniform1iv(this.addr,a),Qt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||f0,a[s])}var Ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return f1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return y1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}})(t.type)}},Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return z1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return q1;case 36295:return X1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return J1}})(t.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function t0(n,e){n.seq.push(e),n.map[e.id]=e}function K1(n,e,t){let i=n.name,r=i.length;for(Dd.lastIndex=0;;){let a=Dd.exec(i),s=Dd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){t0(t,c===void 0?new Ud(o,n,e):new Nd(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Fd(o),t0(t,h)),t=h}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);K1(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function n0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q1=0,i0=new De;function r0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let m=f+1;h.push(`${m===l?">":" "} ${m}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function ey(n,e){let t=(function(i){ut._getMatrix(i0,ut.workingColorSpace,i);let r=`mat3( ${i0.elements.map((a=>a.toFixed(4)))} )`;switch(ut.getTransfer(i)){case oo:return[r,"LinearTransferOETF"];case Mt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ty(n,e){let t;switch(e){case hm:t="Linear";break;case um:t="Reinhard";break;case dm:t="Cineon";break;case Oc:t="ACESFilmic";break;case fm:t="AgX";break;case mm:t="Neutral";break;case pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new D;function ny(){return ut.getLuminanceCoefficients(eh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${eh.x.toFixed(4)}, ${eh.y.toFixed(4)}, ${eh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bo(n){return n!==""}function a0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function s0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(iy,ay)}var ry=new Map;function ay(n,e){let t=je[e];if(t===void 0){let i=ry.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return zd(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(n){return n.replace(sy,oy)}function oy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function l0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ly(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(B){let V="SHADOWMAP_TYPE_BASIC";return B.shadowMapType===Bu?V="SHADOWMAP_TYPE_PCF":B.shadowMapType===Ec?V="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===Li&&(V="SHADOWMAP_TYPE_VSM"),V})(t),c=(function(B){let V="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case ca:case ha:V="ENVMAP_TYPE_CUBE";break;case Fo:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(B){let V="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===ha&&(V="ENVMAP_MODE_REFRACTION"),V})(t),u=(function(B){let V="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case om:V="ENVMAP_BLENDING_MULTIPLY";break;case lm:V="ENVMAP_BLENDING_MIX";break;case cm:V="ENVMAP_BLENDING_ADD"}return V})(t),d=(function(B){let V=B.envMapCubeUVHeight;if(V===null)return null;let J=Math.log2(V)-2,j=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,J),112)),texelHeight:j,maxMip:J}})(t),f=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)})(t),m=(function(B){let V=[];for(let J in B){let j=B[J];j!==!1&&V.push("#define "+J+" "+j)}return V.join(`
`)})(a),v=r.createProgram(),p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bo).join(`
`),g.length>0&&(g+=`
`)):(p=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),g=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?je.tonemapping_pars_fragment:"",t.toneMapping!==ir?ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),s=zd(s),s=a0(s,t),s=s0(s,t),o=zd(o),o=a0(o,t),o=s0(o,t),s=o0(s),o=o0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+p+s,M=y+g+o,C=n0(r,r.VERTEX_SHADER,x),E=n0(r,r.FRAGMENT_SHADER,M);function A(B){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(v).trim(),J=r.getShaderInfoLog(C).trim(),j=r.getShaderInfoLog(E).trim(),ne=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,E);else{let Q=r0(r,C,"vertex"),K=r0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+V+`
`+Q+`
`+K)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):J!==""&&j!==""||(re=!1);re&&(B.diagnostics={runnable:ne,programLog:V,vertexShader:{log:J,prefix:p},fragmentShader:{log:j,prefix:g}})}r.deleteShader(C),r.deleteShader(E),b=new _s(r,v),I=(function(V,J){let j={},ne=V.getProgramParameter(J,V.ACTIVE_ATTRIBUTES);for(let re=0;re<ne;re++){let Q=V.getActiveAttrib(J,re),K=Q.name,Z=1;Q.type===V.FLOAT_MAT2&&(Z=2),Q.type===V.FLOAT_MAT3&&(Z=3),Q.type===V.FLOAT_MAT4&&(Z=4),j[K]={type:Q.type,location:V.getAttribLocation(J,K),locationSize:Z}}return j})(r,v)}let b,I;r.attachShader(v,C),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return b===void 0&&A(this),b},this.getAttributes=function(){return I===void 0&&A(this),I};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,37297)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var cy=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bd(e),t.set(e,i)),i}},Bd=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};function hy(n,e,t,i,r,a,s){let o=new uo,l=new Od,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,y,x,M){let C=x.fog,E=M.geometry,A=p.isMeshStandardMaterial?x.environment:null,b=(p.isMeshStandardMaterial?t:e).get(p.envMap||A),I=b&&b.mapping===Fo?b.image.height:null,N=m[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let B=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,V=B!==void 0?B.length:0,J,j,ne,re,Q=0;if(E.morphAttributes.position!==void 0&&(Q=1),E.morphAttributes.normal!==void 0&&(Q=2),E.morphAttributes.color!==void 0&&(Q=3),N){let kt=Pi[N];J=kt.vertexShader,j=kt.fragmentShader}else J=p.vertexShader,j=p.fragmentShader,l.update(p),ne=l.getVertexShaderID(p),re=l.getFragmentShaderID(p);let K=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ee=M.isInstancedMesh===!0,G=M.isBatchedMesh===!0,Y=!!p.map,ae=!!p.matcap,me=!!b,he=!!p.aoMap,T=!!p.lightMap,R=!!p.bumpMap,O=!!p.normalMap,_=!!p.displacementMap,S=!!p.emissiveMap,L=!!p.metalnessMap,w=!!p.roughnessMap,P=p.anisotropy>0,F=p.clearcoat>0,H=p.dispersion>0,z=p.iridescence>0,X=p.sheen>0,W=p.transmission>0,te=P&&!!p.anisotropyMap,ve=F&&!!p.clearcoatMap,xe=F&&!!p.clearcoatNormalMap,Se=F&&!!p.clearcoatRoughnessMap,Me=z&&!!p.iridescenceMap,Pe=z&&!!p.iridescenceThicknessMap,q=X&&!!p.sheenColorMap,$=X&&!!p.sheenRoughnessMap,de=!!p.specularMap,oe=!!p.specularColorMap,pe=!!p.specularIntensityMap,ce=W&&!!p.transmissionMap,ue=W&&!!p.thicknessMap,we=!!p.gradientMap,Ke=!!p.alphaMap,Qe=p.alphaTest>0,nt=!!p.alphaHash,Ye=!!p.extensions,it=ir;p.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(it=n.toneMapping));let k={shaderID:N,shaderType:p.type,shaderName:p.name,vertexShader:J,fragmentShader:j,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:G,batchingColor:G&&M._colorsTexture!==null,instancing:ee,instancingColor:ee&&M.instanceColor!==null,instancingMorph:ee&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ea,alphaToCoverage:!!p.alphaToCoverage,map:Y,matcap:ae,envMap:me,envMapMode:me&&b.mapping,envMapCubeUVHeight:I,aoMap:he,lightMap:T,bumpMap:R,normalMap:O,displacementMap:d&&_,emissiveMap:S,normalMapObjectSpace:O&&p.normalMapType===Am,normalMapTangentSpace:O&&p.normalMapType===Tm,metalnessMap:L,roughnessMap:w,anisotropy:P,anisotropyMap:te,clearcoat:F,clearcoatMap:ve,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:H,iridescence:z,iridescenceMap:Me,iridescenceThicknessMap:Pe,sheen:X,sheenColorMap:q,sheenRoughnessMap:$,specularMap:de,specularColorMap:oe,specularIntensityMap:pe,transmission:W,transmissionMap:ce,thicknessMap:ue,gradientMap:we,opaque:p.transparent===!1&&p.blending===Do&&p.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Qe,alphaHash:nt,combine:p.combine,mapUv:Y&&v(p.map.channel),aoMapUv:he&&v(p.aoMap.channel),lightMapUv:T&&v(p.lightMap.channel),bumpMapUv:R&&v(p.bumpMap.channel),normalMapUv:O&&v(p.normalMap.channel),displacementMapUv:_&&v(p.displacementMap.channel),emissiveMapUv:S&&v(p.emissiveMap.channel),metalnessMapUv:L&&v(p.metalnessMap.channel),roughnessMapUv:w&&v(p.roughnessMap.channel),anisotropyMapUv:te&&v(p.anisotropyMap.channel),clearcoatMapUv:ve&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:q&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&v(p.sheenRoughnessMap.channel),specularMapUv:de&&v(p.specularMap.channel),specularColorMapUv:oe&&v(p.specularColorMap.channel),specularIntensityMapUv:pe&&v(p.specularIntensityMap.channel),transmissionMapUv:ce&&v(p.transmissionMap.channel),thicknessMapUv:ue&&v(p.thicknessMap.channel),alphaMapUv:Ke&&v(p.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(O||P),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!E.attributes.uv&&(Y||Ke),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:M.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Y&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===Mt,decodeVideoTextureEmissive:S&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===Mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===It,flipSided:p.side===qn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ye&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&p.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return k.vertexUv1s=c.has(1),k.vertexUv2s=c.has(2),k.vertexUv3s=c.has(3),c.clear(),k},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)g.push(y),g.push(p.defines[y]);return p.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,p),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=m[p.type],y;if(g){let x=Pi[g];y=Bm.clone(x.uniforms)}else y=p.uniforms;return y},acquireProgram:function(p,g){let y;for(let x=0,M=h.length;x<M;x++){let C=h[x];if(C.cacheKey===g){y=C,++y.usedTimes;break}}return y===void 0&&(y=new ly(n,g,p,a),h.push(y)),y},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function uy(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function c0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function h0(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||dy),i.length>1&&i.sort(o||c0),r.length>1&&r.sort(o||c0)}}}function py(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new h0,n.set(e,[r])):t>=i.length?(r=new h0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function fy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var my=0;function gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vy(n){let e=new fy,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Ae,s=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,d=0,f=0,m=0,v=0,p=0,g=0,y=0,x=0,M=0,C=0;o.sort(gy);for(let A=0,b=o.length;A<b;A++){let I=o[A],N=I.color,B=I.intensity,V=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=N.r*B,c+=N.g*B,h+=N.b*B;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],B);C++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.directionalShadow[u]=re,i.directionalShadowMap[u]=J,i.directionalShadowMatrix[u]=I.shadow.matrix,p++}i.directional[u]=j,u++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(N).multiplyScalar(B),j.distance=V,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[f]=j;let ne=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,ne.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[f]=ne.matrix,I.castShadow){let re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.spotShadow[f]=re,i.spotShadowMap[f]=J,y++}f++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(N).multiplyScalar(B),j.halfWidth.set(.5*I.width,0,0),j.halfHeight.set(0,.5*I.height,0),i.rectArea[m]=j,m++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let ne=I.shadow,re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,re.shadowCameraNear=ne.camera.near,re.shadowCameraFar=ne.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=J,i.pointShadowMatrix[d]=I.shadow.matrix,g++}i.point[d]=j,d++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(B),j.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[v]=j,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let E=i.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===f&&E.rectAreaLength===m&&E.hemiLength===v&&E.numDirectionalShadows===p&&E.numPointShadows===g&&E.numSpotShadows===y&&E.numSpotMaps===x&&E.numLightProbes===C||(i.directional.length=u,i.spot.length=f,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,E.directionalLength=u,E.pointLength=d,E.spotLength=f,E.rectAreaLength=m,E.hemiLength=v,E.numDirectionalShadows=p,E.numPointShadows=g,E.numSpotShadows=y,E.numSpotMaps=x,E.numLightProbes=C,i.version=my++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,m=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),f++}}},state:i}}function u0(n){let e=new vy(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function yy(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new u0(n),e.set(t,[a])):i>=r.length?(a=new u0(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function xy(n,e,t){let i=new tr,r=new fe,a=new fe,s=new Xe,o=new mc({depthPacking:wm}),l=new gc,c={},h=t.maxTextureSize,u={[ps]:qn,[qn]:ps,[It]:It},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let g=this.type;function y(E,A){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,b,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,b,f,v,null)}function x(E,A,b,I){let N=null,B=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)N=B;else if(N=b.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=N.uuid,J=A.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let ne=j[J];ne===void 0&&(ne=N.clone(),j[J]=ne,A.addEventListener("dispose",C)),N=ne}return N.visible=A.visible,N.wireframe=A.wireframe,N.side=I===Li?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],N.alphaMap=A.alphaMap,N.alphaTest=A.alphaTest,N.map=A.map,N.clipShadows=A.clipShadows,N.clippingPlanes=A.clippingPlanes,N.clipIntersection=A.clipIntersection,N.displacementMap=A.displacementMap,N.displacementScale=A.displacementScale,N.displacementBias=A.displacementBias,N.wireframeLinewidth=A.wireframeLinewidth,N.linewidth=A.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(n.properties.get(N).light=b),N}function M(E,A,b,I,N){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Li)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let V=e.update(E),J=E.material;if(Array.isArray(J)){let j=V.groups;for(let ne=0,re=j.length;ne<re;ne++){let Q=j[ne],K=J[Q.materialIndex];if(K&&K.visible){let Z=x(E,K,I,N);E.onBeforeShadow(n,E,A,b,V,Z,Q),n.renderBufferDirect(b,null,V,Z,E,Q),E.onAfterShadow(n,E,A,b,V,Z,Q)}}}else if(J.visible){let j=x(E,J,I,N);E.onBeforeShadow(n,E,A,b,V,j,null),n.renderBufferDirect(b,null,V,j,E,null),E.onAfterShadow(n,E,A,b,V,j,null)}}let B=E.children;for(let V=0,J=B.length;V<J;V++)M(B[V],A,b,I,N)}function C(E){E.target.removeEventListener("dispose",C);for(let A in c){let b=c[A],I=E.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}this.render=function(E,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let I=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Cr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=g!==Li&&this.type===Li,j=g===Li&&this.type!==Li;for(let ne=0,re=E.length;ne<re;ne++){let Q=E[ne],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let Z=K.getFrameExtents();if(r.multiply(Z),a.copy(K.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/Z.x),r.x=a.x*Z.x,K.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/Z.y),r.y=a.y*Z.y,K.mapSize.y=a.y)),K.map===null||J===!0||j===!0){let G=this.type!==Li?{minFilter:ti,magFilter:ti}:{};K.map!==null&&K.map.dispose(),K.map=new En(r.x,r.y,G),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let ee=K.getViewportCount();for(let G=0;G<ee;G++){let Y=K.getViewport(G);s.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),V.viewport(s),K.updateMatrices(Q,G),i=K.getFrustum(),M(A,b,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===Li&&y(K,b),K.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(I,N,B)}}var _y={[Pc]:Ic,[Dc]:Fc,[Uc]:zc,[No]:Nc,[Ic]:Pc,[Fc]:Dc,[zc]:Uc,[Nc]:No};function My(n,e){let t=new function(){let w=!1,P=new Xe,F=null,H=new Xe(0,0,0,0);return{setMask:function(z){F===z||w||(n.colorMask(z,z,z,z),F=z)},setLocked:function(z){w=z},setClear:function(z,X,W,te,ve){ve===!0&&(z*=te,X*=te,W*=te),P.set(z,X,W,te),H.equals(P)===!1&&(n.clearColor(z,X,W,te),H.copy(P))},reset:function(){w=!1,F=null,H.set(-1,0,0,0)}}},i=new function(){let w=!1,P=!1,F=null,H=null,z=null;return{setReversed:function(X){if(P!==X){let W=e.get("EXT_clip_control");P?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT);let te=z;z=null,this.setClear(te)}P=X},getReversed:function(){return P},setTest:function(X){X?me(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(X){F===X||w||(n.depthMask(X),F=X)},setFunc:function(X){if(P&&(X=_y[X]),H!==X){switch(X){case Pc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case Uc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=X}},setLocked:function(X){w=X},setClear:function(X){z!==X&&(P&&(X=1-X),n.clearDepth(X),z=X)},reset:function(){w=!1,F=null,H=null,z=null,P=!1}}},r=new function(){let w=!1,P=null,F=null,H=null,z=null,X=null,W=null,te=null,ve=null;return{setTest:function(xe){w||(xe?me(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(xe){P===xe||w||(n.stencilMask(xe),P=xe)},setFunc:function(xe,Se,Me){F===xe&&H===Se&&z===Me||(n.stencilFunc(xe,Se,Me),F=xe,H=Se,z=Me)},setOp:function(xe,Se,Me){X===xe&&W===Se&&te===Me||(n.stencilOp(xe,Se,Me),X=xe,W=Se,te=Me)},setLocked:function(xe){w=xe},setClear:function(xe){ve!==xe&&(n.clearStencil(xe),ve=xe)},reset:function(){w=!1,P=null,F=null,H=null,z=null,X=null,W=null,te=null,ve=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Le(0,0,0),C=0,E=!1,A=null,b=null,I=null,N=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,j=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=j>=1):ne.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=j>=2);let re=null,Q={},K=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),ee=new Xe().fromArray(K),G=new Xe().fromArray(Z);function Y(w,P,F,H){let z=new Uint8Array(4),X=n.createTexture();n.bindTexture(w,X),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let W=0;W<F;W++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,z):n.texImage2D(P+W,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,z);return X}let ae={};function me(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function he(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}ae[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),me(n.DEPTH_TEST),i.setFunc(No),_(!1),S(Ou),me(n.CULL_FACE),O(Cr);let T={[fs]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};T[jf]=n.MIN,T[Yf]=n.MAX;let R={[Rc]:n.ZERO,[Zf]:n.ONE,[$f]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[nm]:n.SRC_ALPHA_SATURATE,[em]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[Uo]:n.ONE_MINUS_SRC_ALPHA,[tm]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[im]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[am]:n.CONSTANT_ALPHA,[sm]:n.ONE_MINUS_CONSTANT_ALPHA};function O(w,P,F,H,z,X,W,te,ve,xe){if(w!==Cr){if(d===!1&&(me(n.BLEND),d=!0),w===Cc)z=z||P,X=X||F,W=W||H,P===m&&z===g||(n.blendEquationSeparate(T[P],T[z]),m=P,g=z),F===v&&H===p&&X===y&&W===x||(n.blendFuncSeparate(R[F],R[H],R[X],R[W]),v=F,p=H,y=X,x=W),te.equals(M)!==!1&&ve===C||(n.blendColor(te.r,te.g,te.b,ve),M.copy(te),C=ve),f=w,E=!1;else if(w!==f||xe!==E){if(m===fs&&g===fs||(n.blendEquation(n.FUNC_ADD),m=fs,g=fs),xe)switch(w){case Do:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,p=null,y=null,x=null,M.set(0,0,0),C=0,f=w,E=xe}}else d===!0&&(he(n.BLEND),d=!1)}function _(w){A!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),A=w)}function S(w){w!==Hf?(me(n.CULL_FACE),w!==b&&(w===Ou?n.cullFace(n.BACK):w===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),b=w}function L(w,P,F){w?(me(n.POLYGON_OFFSET_FILL),N===P&&B===F||(n.polygonOffset(P,F),N=P,B=F)):he(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:me,disable:he,bindFramebuffer:function(w,P){return l[w]!==P&&(n.bindFramebuffer(w,P),l[w]=P,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=P),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(w,P){let F=h,H=!1;if(w){F=c.get(P),F===void 0&&(F=[],c.set(P,F));let z=w.textures;if(F.length!==z.length||F[0]!==n.COLOR_ATTACHMENT0){for(let X=0,W=z.length;X<W;X++)F[X]=n.COLOR_ATTACHMENT0+X;F.length=z.length,H=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,H=!0);H&&n.drawBuffers(F)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:O,setMaterial:function(w,P){w.side===It?he(n.CULL_FACE):me(n.CULL_FACE);let F=w.side===qn;P&&(F=!F),_(F),w.blending===Do&&w.transparent===!1?O(Cr):O(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let H=w.stencilWrite;r.setTest(H),H&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),L(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_,setCullFace:S,setLineWidth:function(w){w!==I&&(J&&n.lineWidth(w),I=w)},setPolygonOffset:L,setScissorTest:function(w){w?me(n.SCISSOR_TEST):he(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+V-1),re!==w&&(n.activeTexture(w),re=w)},bindTexture:function(w,P,F){F===void 0&&(F=re===null?n.TEXTURE0+V-1:re);let H=Q[F];H===void 0&&(H={type:void 0,texture:void 0},Q[F]=H),H.type===w&&H.texture===P||(re!==F&&(n.activeTexture(F),re=F),n.bindTexture(w,P||ae[w]),H.type=w,H.texture=P)},unbindTexture:function(){let w=Q[re];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,P){let F=s.get(P);F===void 0&&(F=new WeakMap,s.set(P,F));let H=F.get(w);H===void 0&&(H=n.getUniformBlockIndex(P,w.name),F.set(w,H))},uniformBlockBinding:function(w,P){let F=s.get(P).get(w);a.get(P)!==F&&(n.uniformBlockBinding(P,F,w.__bindingPointIndex),a.set(P,F))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ee.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ee.copy(w))},viewport:function(w){G.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),G.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},re=null,Q={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Le(0,0,0),C=0,E=!1,A=null,b=null,I=null,N=null,B=null,ee.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Sy(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,R){return f?new OffscreenCanvas(T,R):is("canvas")}function v(T,R,O){let _=1,S=he(T);if((S.width>O||S.height>O)&&(_=O/Math.max(S.width,S.height)),_<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let L=Math.floor(_*S.width),w=Math.floor(_*S.height);u===void 0&&(u=m(L,w));let P=R?m(L,w):u;return P.width=L,P.height=w,P.getContext("2d").drawImage(T,0,0,L,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+w+")."),P}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),T}return T}function p(T){return T.generateMipmaps}function g(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,R,O,_,S=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let L=R;if(R===n.RED&&(O===n.FLOAT&&(L=n.R32F),O===n.HALF_FLOAT&&(L=n.R16F),O===n.UNSIGNED_BYTE&&(L=n.R8)),R===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.R8UI),O===n.UNSIGNED_SHORT&&(L=n.R16UI),O===n.UNSIGNED_INT&&(L=n.R32UI),O===n.BYTE&&(L=n.R8I),O===n.SHORT&&(L=n.R16I),O===n.INT&&(L=n.R32I)),R===n.RG&&(O===n.FLOAT&&(L=n.RG32F),O===n.HALF_FLOAT&&(L=n.RG16F),O===n.UNSIGNED_BYTE&&(L=n.RG8)),R===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RG8UI),O===n.UNSIGNED_SHORT&&(L=n.RG16UI),O===n.UNSIGNED_INT&&(L=n.RG32UI),O===n.BYTE&&(L=n.RG8I),O===n.SHORT&&(L=n.RG16I),O===n.INT&&(L=n.RG32I)),R===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RGB8UI),O===n.UNSIGNED_SHORT&&(L=n.RGB16UI),O===n.UNSIGNED_INT&&(L=n.RGB32UI),O===n.BYTE&&(L=n.RGB8I),O===n.SHORT&&(L=n.RGB16I),O===n.INT&&(L=n.RGB32I)),R===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),O===n.UNSIGNED_INT&&(L=n.RGBA32UI),O===n.BYTE&&(L=n.RGBA8I),O===n.SHORT&&(L=n.RGBA16I),O===n.INT&&(L=n.RGBA32I)),R===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),R===n.RGBA){let w=S?oo:ut.getTransfer(_);O===n.FLOAT&&(L=n.RGBA32F),O===n.HALF_FLOAT&&(L=n.RGBA16F),O===n.UNSIGNED_BYTE&&(L=w===Mt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return L!==n.R16F&&L!==n.R32F&&L!==n.RG16F&&L!==n.RG32F&&L!==n.RGBA16F&&L!==n.RGBA32F||e.get("EXT_color_buffer_float"),L}function M(T,R){let O;return T?R===null||R===Rr||R===gs?O=n.DEPTH24_STENCIL8:R===Dn?O=n.DEPTH32F_STENCIL8:R===ms&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Rr||R===gs?O=n.DEPTH_COMPONENT24:R===Dn?O=n.DEPTH_COMPONENT32F:R===ms&&(O=n.DEPTH_COMPONENT16),O}function C(T,R){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==ti&&T.minFilter!==An?Math.log2(Math.max(R.width,R.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?R.mipmaps.length:1}function E(T){let R=T.target;R.removeEventListener("dispose",E),(function(O){let _=i.get(O);if(_.__webglInit===void 0)return;let S=O.source,L=d.get(S);if(L){let w=L[_.__cacheKey];w.usedTimes--,w.usedTimes===0&&b(O),Object.keys(L).length===0&&d.delete(S)}i.remove(O)})(R),R.isVideoTexture&&h.delete(R)}function A(T){let R=T.target;R.removeEventListener("dispose",A),(function(O){let _=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(_.__webglFramebuffer[L]))for(let w=0;w<_.__webglFramebuffer[L].length;w++)n.deleteFramebuffer(_.__webglFramebuffer[L][w]);else n.deleteFramebuffer(_.__webglFramebuffer[L]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[L])}else{if(Array.isArray(_.__webglFramebuffer))for(let L=0;L<_.__webglFramebuffer.length;L++)n.deleteFramebuffer(_.__webglFramebuffer[L]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let L=0;L<_.__webglColorRenderbuffer.length;L++)_.__webglColorRenderbuffer[L]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[L]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let S=O.textures;for(let L=0,w=S.length;L<w;L++){let P=i.get(S[L]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),s.memory.textures--),i.remove(S[L])}i.remove(O)})(R)}function b(T){let R=i.get(T);n.deleteTexture(R.__webglTexture);let O=T.source;delete d.get(O)[R.__cacheKey],s.memory.textures--}let I=0;function N(T,R){let O=i.get(T);if(T.isVideoTexture&&(function(_){let S=s.render.frame;h.get(_)!==S&&(h.set(_,S),_.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let _=T.image;if(_===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(_.complete!==!1)return void re(O,T,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+R)}let B={[Vn]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},V={[ti]:n.NEAREST,[vm]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Vc]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},J={[Em]:n.NEVER,[Dm]:n.ALWAYS,[Cm]:n.LESS,[Md]:n.LEQUAL,[Rm]:n.EQUAL,[Im]:n.GEQUAL,[Lm]:n.GREATER,[Pm]:n.NOTEQUAL};function j(T,R){if(R.type!==Dn||e.has("OES_texture_float_linear")!==!1||R.magFilter!==An&&R.magFilter!==Vc&&R.magFilter!==zo&&R.magFilter!==rr&&R.minFilter!==An&&R.minFilter!==Vc&&R.minFilter!==zo&&R.minFilter!==rr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,B[R.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,B[R.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,B[R.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,V[R.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ti||R.minFilter!==zo&&R.minFilter!==rr||R.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ne(T,R){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,R.addEventListener("dispose",E));let _=R.source,S=d.get(_);S===void 0&&(S={},d.set(_,S));let L=(function(w){let P=[];return P.push(w.wrapS),P.push(w.wrapT),P.push(w.wrapR||0),P.push(w.magFilter),P.push(w.minFilter),P.push(w.anisotropy),P.push(w.internalFormat),P.push(w.format),P.push(w.type),P.push(w.generateMipmaps),P.push(w.premultiplyAlpha),P.push(w.flipY),P.push(w.unpackAlignment),P.push(w.colorSpace),P.join()})(R);if(L!==T.__cacheKey){S[L]===void 0&&(S[L]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),S[L].usedTimes++;let w=S[T.__cacheKey];w!==void 0&&(S[T.__cacheKey].usedTimes--,w.usedTimes===0&&b(R)),T.__cacheKey=L,T.__webglTexture=S[L].texture}return O}function re(T,R,O){let _=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_=n.TEXTURE_3D);let S=ne(T,R),L=R.source;t.bindTexture(_,T.__webglTexture,n.TEXTURE0+O);let w=i.get(L);if(L.version!==w.__version||S===!0){t.activeTexture(n.TEXTURE0+O);let P=ut.getPrimaries(ut.workingColorSpace),F=R.colorSpace===ar?null:ut.getPrimaries(R.colorSpace),H=R.colorSpace===ar||P===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let z=v(R.image,!1,r.maxTextureSize);z=me(R,z);let X=a.convert(R.format,R.colorSpace),W=a.convert(R.type),te,ve=x(R.internalFormat,X,W,R.colorSpace,R.isVideoTexture);j(_,R);let xe=R.mipmaps,Se=R.isVideoTexture!==!0,Me=w.__version===void 0||S===!0,Pe=L.dataReady,q=C(R,z);if(R.isDepthTexture)ve=M(R.format===Qr,R.type),Me&&(Se?t.texStorage2D(n.TEXTURE_2D,1,ve,z.width,z.height):t.texImage2D(n.TEXTURE_2D,0,ve,z.width,z.height,0,X,W,null));else if(R.isDataTexture)if(xe.length>0){Se&&Me&&t.texStorage2D(n.TEXTURE_2D,q,ve,xe[0].width,xe[0].height);for(let $=0,de=xe.length;$<de;$++)te=xe[$],Se?Pe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,te.width,te.height,X,W,te.data):t.texImage2D(n.TEXTURE_2D,$,ve,te.width,te.height,0,X,W,te.data);R.generateMipmaps=!1}else Se?(Me&&t.texStorage2D(n.TEXTURE_2D,q,ve,z.width,z.height),Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,X,W,z.data)):t.texImage2D(n.TEXTURE_2D,0,ve,z.width,z.height,0,X,W,z.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Se&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,q,ve,xe[0].width,xe[0].height,z.depth);for(let $=0,de=xe.length;$<de;$++)if(te=xe[$],R.format!==un)if(X!==null)if(Se){if(Pe)if(R.layerUpdates.size>0){let oe=Ed(te.width,te.height,R.format,R.type);for(let pe of R.layerUpdates){let ce=te.data.subarray(pe*oe/te.data.BYTES_PER_ELEMENT,(pe+1)*oe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,pe,te.width,te.height,1,X,ce)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,te.width,te.height,z.depth,X,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,ve,te.width,te.height,z.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,te.width,te.height,z.depth,X,W,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,ve,te.width,te.height,z.depth,0,X,W,te.data)}else{Se&&Me&&t.texStorage2D(n.TEXTURE_2D,q,ve,xe[0].width,xe[0].height);for(let $=0,de=xe.length;$<de;$++)te=xe[$],R.format!==un?X!==null?Se?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,te.width,te.height,X,te.data):t.compressedTexImage2D(n.TEXTURE_2D,$,ve,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Pe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,te.width,te.height,X,W,te.data):t.texImage2D(n.TEXTURE_2D,$,ve,te.width,te.height,0,X,W,te.data)}else if(R.isDataArrayTexture)if(Se){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,q,ve,z.width,z.height,z.depth),Pe)if(R.layerUpdates.size>0){let $=Ed(z.width,z.height,R.format,R.type);for(let de of R.layerUpdates){let oe=z.data.subarray(de*$/z.data.BYTES_PER_ELEMENT,(de+1)*$/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,z.width,z.height,1,X,W,oe)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,X,W,z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,z.width,z.height,z.depth,0,X,W,z.data);else if(R.isData3DTexture)Se?(Me&&t.texStorage3D(n.TEXTURE_3D,q,ve,z.width,z.height,z.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,X,W,z.data)):t.texImage3D(n.TEXTURE_3D,0,ve,z.width,z.height,z.depth,0,X,W,z.data);else if(R.isFramebufferTexture){if(Me)if(Se)t.texStorage2D(n.TEXTURE_2D,q,ve,z.width,z.height);else{let $=z.width,de=z.height;for(let oe=0;oe<q;oe++)t.texImage2D(n.TEXTURE_2D,oe,ve,$,de,0,X,W,null),$>>=1,de>>=1}}else if(xe.length>0){if(Se&&Me){let $=he(xe[0]);t.texStorage2D(n.TEXTURE_2D,q,ve,$.width,$.height)}for(let $=0,de=xe.length;$<de;$++)te=xe[$],Se?Pe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,X,W,te):t.texImage2D(n.TEXTURE_2D,$,ve,X,W,te);R.generateMipmaps=!1}else if(Se){if(Me){let $=he(z);t.texStorage2D(n.TEXTURE_2D,q,ve,$.width,$.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X,W,z)}else t.texImage2D(n.TEXTURE_2D,0,ve,X,W,z);p(R)&&g(_),w.__version=L.version,R.onUpdate&&R.onUpdate(R)}T.__version=R.version}function Q(T,R,O,_,S,L){let w=a.convert(O.format,O.colorSpace),P=a.convert(O.type),F=x(O.internalFormat,w,P,O.colorSpace),H=i.get(R),z=i.get(O);if(z.__renderTarget=R,!H.__hasExternalTextures){let X=Math.max(1,R.width>>L),W=Math.max(1,R.height>>L);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,L,F,X,W,R.depth,0,w,P,null):t.texImage2D(S,L,F,X,W,0,w,P,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ae(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_,S,z.__webglTexture,0,Y(R)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_,S,z.__webglTexture,L),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(T,R,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),R.depthBuffer){let _=R.depthTexture,S=_&&_.isDepthTexture?_.type:null,L=M(R.stencilBuffer,S),w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=Y(R);ae(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P,L,R.width,R.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,P,L,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,T)}else{let _=R.textures;for(let S=0;S<_.length;S++){let L=_[S],w=a.convert(L.format,L.colorSpace),P=a.convert(L.type),F=x(L.internalFormat,w,P,L.colorSpace),H=Y(R);O&&ae(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,F,R.width,R.height):ae(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,F,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,F,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(T){let R=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==T.depthTexture){let _=T.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_){let S=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_.removeEventListener("dispose",S)};_.addEventListener("dispose",S),R.__depthDisposeCallback=S}R.__boundDepthTexture=_}if(T.depthTexture&&!R.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(_,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,_),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(S.depthTexture);L.__renderTarget=S,L.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let w=L.__webglTexture,P=Y(S);if(S.depthTexture.format===ts)ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(S.depthTexture.format!==Qr)throw new Error("Unknown depthTexture format");ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(R.__webglFramebuffer,T)}else if(O){R.__webglDepthbuffer=[];for(let _=0;_<6;_++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[_]),R.__webglDepthbuffer[_]===void 0)R.__webglDepthbuffer[_]=n.createRenderbuffer(),K(R.__webglDepthbuffer[_],T,!1);else{let S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=R.__webglDepthbuffer[_];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),K(R.__webglDepthbuffer,T,!1);else{let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,S)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ee=[],G=[];function Y(T){return Math.min(r.maxSamples,T.samples)}function ae(T){let R=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function me(T,R){let O=T.colorSpace,_=T.format,S=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ea&&O!==ar&&(ut.getTransfer(O)===Mt?_===un&&S===gi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),R}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T},this.resetTextureUnits=function(){I=0},this.setTexture2D=N,this.setTexture2DArray=function(T,R){let O=i.get(T);T.version>0&&O.__version!==T.version?re(O,T,R):t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+R)},this.setTexture3D=function(T,R){let O=i.get(T);T.version>0&&O.__version!==T.version?re(O,T,R):t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+R)},this.setTextureCube=function(T,R){let O=i.get(T);T.version>0&&O.__version!==T.version?(function(_,S,L){if(S.image.length!==6)return;let w=ne(_,S),P=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+L);let F=i.get(P);if(P.version!==F.__version||w===!0){t.activeTexture(n.TEXTURE0+L);let H=ut.getPrimaries(ut.workingColorSpace),z=S.colorSpace===ar?null:ut.getPrimaries(S.colorSpace),X=S.colorSpace===ar||H===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let W=S.isCompressedTexture||S.image[0].isCompressedTexture,te=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let ce=0;ce<6;ce++)ve[ce]=W||te?te?S.image[ce].image:S.image[ce]:v(S.image[ce],!0,r.maxCubemapSize),ve[ce]=me(S,ve[ce]);let xe=ve[0],Se=a.convert(S.format,S.colorSpace),Me=a.convert(S.type),Pe=x(S.internalFormat,Se,Me,S.colorSpace),q=S.isVideoTexture!==!0,$=F.__version===void 0||w===!0,de=P.dataReady,oe,pe=C(S,xe);if(j(n.TEXTURE_CUBE_MAP,S),W){q&&$&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Pe,xe.width,xe.height);for(let ce=0;ce<6;ce++){oe=ve[ce].mipmaps;for(let ue=0;ue<oe.length;ue++){let we=oe[ue];S.format!==un?Se!==null?q?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue,Pe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue,0,0,we.width,we.height,Se,Me,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue,Pe,we.width,we.height,0,Se,Me,we.data)}}}else{if(oe=S.mipmaps,q&&$){oe.length>0&&pe++;let ce=he(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Pe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(te){q?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ve[ce].width,ve[ce].height,Se,Me,ve[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,ve[ce].width,ve[ce].height,0,Se,Me,ve[ce].data);for(let ue=0;ue<oe.length;ue++){let we=oe[ue].image[ce].image;q?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue+1,0,0,we.width,we.height,Se,Me,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue+1,Pe,we.width,we.height,0,Se,Me,we.data)}}else{q?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Se,Me,ve[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,Se,Me,ve[ce]);for(let ue=0;ue<oe.length;ue++){let we=oe[ue];q?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue+1,0,0,Se,Me,we.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue+1,Pe,Se,Me,we.image[ce])}}}p(S)&&g(n.TEXTURE_CUBE_MAP),F.__version=P.version,S.onUpdate&&S.onUpdate(S)}_.__version=S.version})(O,T,R):t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+R)},this.rebindTextures=function(T,R,O){let _=i.get(T);R!==void 0&&Q(_.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Z(T)},this.setupRenderTarget=function(T){let R=T.texture,O=i.get(T),_=i.get(R);T.addEventListener("dispose",A);let S=T.textures,L=T.isWebGLCubeRenderTarget===!0,w=S.length>1;if(w||(_.__webglTexture===void 0&&(_.__webglTexture=n.createTexture()),_.__version=R.version,s.memory.textures++),L){O.__webglFramebuffer=[];for(let P=0;P<6;P++)if(R.mipmaps&&R.mipmaps.length>0){O.__webglFramebuffer[P]=[];for(let F=0;F<R.mipmaps.length;F++)O.__webglFramebuffer[P][F]=n.createFramebuffer()}else O.__webglFramebuffer[P]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){O.__webglFramebuffer=[];for(let P=0;P<R.mipmaps.length;P++)O.__webglFramebuffer[P]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(w)for(let P=0,F=S.length;P<F;P++){let H=i.get(S[P]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&ae(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let P=0;P<S.length;P++){let F=S[P];O.__webglColorRenderbuffer[P]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[P]);let H=a.convert(F.format,F.colorSpace),z=a.convert(F.type),X=x(F.internalFormat,H,z,F.colorSpace,T.isXRRenderTarget===!0),W=Y(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,X,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.RENDERBUFFER,O.__webglColorRenderbuffer[P])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),K(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture),j(n.TEXTURE_CUBE_MAP,R);for(let P=0;P<6;P++)if(R.mipmaps&&R.mipmaps.length>0)for(let F=0;F<R.mipmaps.length;F++)Q(O.__webglFramebuffer[P][F],T,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,F);else Q(O.__webglFramebuffer[P],T,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);p(R)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let P=0,F=S.length;P<F;P++){let H=S[P],z=i.get(H);t.bindTexture(n.TEXTURE_2D,z.__webglTexture),j(n.TEXTURE_2D,H),Q(O.__webglFramebuffer,T,H,n.COLOR_ATTACHMENT0+P,n.TEXTURE_2D,0),p(H)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let P=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,_.__webglTexture),j(P,R),R.mipmaps&&R.mipmaps.length>0)for(let F=0;F<R.mipmaps.length;F++)Q(O.__webglFramebuffer[F],T,R,n.COLOR_ATTACHMENT0,P,F);else Q(O.__webglFramebuffer,T,R,n.COLOR_ATTACHMENT0,P,0);p(R)&&g(P),t.unbindTexture()}T.depthBuffer&&Z(T)},this.updateRenderTargetMipmap=function(T){let R=T.textures;for(let O=0,_=R.length;O<_;O++){let S=R[O];if(p(S)){let L=y(T),w=i.get(S).__webglTexture;t.bindTexture(L,w),g(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(ae(T)===!1){let R=T.textures,O=T.width,_=T.height,S=n.COLOR_BUFFER_BIT,L=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(T),P=R.length>1;if(P)for(let F=0;F<R.length;F++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let F=0;F<R.length;F++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),P){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[F]);let H=i.get(R[F]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,O,_,0,0,O,_,S,n.NEAREST),l===!0&&(ee.length=0,G.length=0,ee.push(n.COLOR_ATTACHMENT0+F),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ee.push(L),G.push(L),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),P)for(let F=0;F<R.length;F++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,w.__webglColorRenderbuffer[F]);let H=i.get(R[F]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let R=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ae}function by(n,e){return{convert:function(t,i=ar){let r,a=ut.getTransfer(i);if(t===gi)return n.UNSIGNED_BYTE;if(t===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Wu)return n.BYTE;if(t===qu)return n.SHORT;if(t===ms)return n.UNSIGNED_SHORT;if(t===Gc)return n.INT;if(t===Rr)return n.UNSIGNED_INT;if(t===Dn)return n.FLOAT;if(t===_n)return n.HALF_FLOAT;if(t===ym)return n.ALPHA;if(t===xm)return n.RGB;if(t===un)return n.RGBA;if(t===_m)return n.LUMINANCE;if(t===Mm)return n.LUMINANCE_ALPHA;if(t===ts)return n.DEPTH_COMPONENT;if(t===Qr)return n.DEPTH_STENCIL;if(t===vs)return n.RED;if(t===qc)return n.RED_INTEGER;if(t===Sm)return n.RG;if(t===ju)return n.RG_INTEGER;if(t===Yu)return n.RGBA_INTEGER;if(t===Xc||t===jc||t===Yc||t===Zc)if(a===Mt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===jc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Zu||t===$u||t===Ju||t===Ku){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===$u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Qu||t===ed||t===td){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Qu||t===ed)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===td)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===nd||t===id||t===rd||t===ad||t===sd||t===od||t===ld||t===cd||t===hd||t===ud||t===dd||t===pd||t===fd||t===md){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===nd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===id)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===rd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ad)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===sd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===od)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ld)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===cd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===hd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ud)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===dd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===pd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===fd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===md)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===$c||t===gd||t===vd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===$c)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===gd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===vd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===bm||t===yd||t===xd||t===_d){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(t===yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===xd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===_d)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===gs?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var wy={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new jt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends Ki{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new kd,p=t.getContextAttributes(),g=null,y=null,x=[],M=[],C=new fe,E=null,A=new $t;A.viewport=new Xe;let b=new $t;b.viewport=new Xe;let I=[A,b],N=new Ac,B=null,V=null;function J(G){let Y=M.indexOf(G.inputSource);if(Y===-1)return;let ae=x[Y];ae!==void 0&&(ae.update(G.inputSource,G.frame,c||s),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",ne);for(let G=0;G<x.length;G++){let Y=M[G];Y!==null&&(M[G]=null,x[G].disconnect(Y))}B=null,V=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,y=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function ne(G){for(let Y=0;Y<G.removed.length;Y++){let ae=G.removed[Y],me=M.indexOf(ae);me>=0&&(M[me]=null,x[me].disconnect(ae))}for(let Y=0;Y<G.added.length;Y++){let ae=G.added[Y],me=M.indexOf(ae);if(me===-1){for(let T=0;T<x.length;T++){if(T>=M.length){M.push(ae),me=T;break}if(M[T]===null){M[T]=ae,me=T;break}}if(me===-1)break}let he=x[me];he&&he.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=x[G];return Y===void 0&&(Y=new ko,x[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=x[G];return Y===void 0&&(Y=new ko,x[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=x[G];return Y===void 0&&(Y=new ko,x[G]=Y),Y.getHandSpace()},this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",j),r.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Y=null,ae=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=p.stencil?Qr:ts,ae=p.stencil?gs:Rr);let he={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new En(d.textureWidth,d.textureHeight,{format:un,type:gi,depthTexture:new xo(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:un,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let re=new D,Q=new D;function K(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Y=G.near,ae=G.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),N.near=b.near=A.near=Y,N.far=b.far=A.far=ae,B===N.near&&V===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),A.layers.mask=2|G.layers.mask,b.layers.mask=4|G.layers.mask,N.layers.mask=A.layers.mask|b.layers.mask;let me=G.parent,he=N.cameras;K(N,me);for(let T=0;T<he.length;T++)K(he[T],me);he.length===2?(function(T,R,O){re.setFromMatrixPosition(R.matrixWorld),Q.setFromMatrixPosition(O.matrixWorld);let _=re.distanceTo(Q),S=R.projectionMatrix.elements,L=O.projectionMatrix.elements,w=S[14]/(S[10]-1),P=S[14]/(S[10]+1),F=(S[9]+1)/S[5],H=(S[9]-1)/S[5],z=(S[8]-1)/S[0],X=(L[8]+1)/L[0],W=w*z,te=w*X,ve=_/(-z+X),xe=ve*-z;if(R.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(xe),T.translateZ(ve),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),S[10]===-1)T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let Se=w+ve,Me=P+ve,Pe=W-xe,q=te+(_-xe),$=F*P/Me*Se,de=H*P/Me*Se;T.projectionMatrix.makePerspective(Pe,q,$,de,Se,Me),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(N,A,b):N.projectionMatrix.copy(A.projectionMatrix),(function(T,R,O){O===null?T.matrix.copy(R.matrixWorld):(T.matrix.copy(O.matrixWorld),T.matrix.invert(),T.matrix.multiply(R.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*ns*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(G,N,me)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)};let Z=null,ee=new d0;ee.setAnimationLoop((function(G,Y){if(h=Y.getViewerPose(c||s),m=Y,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let me=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let T=0;T<ae.length;T++){let R=ae[T],O=null;if(f!==null)O=f.getViewport(R);else{let S=u.getViewSubImage(d,R);O=S.viewport,T===0&&(e.setRenderTargetTextures(y,S.colorTexture,d.ignoreDepthValues?void 0:S.depthStencilTexture),e.setRenderTarget(y))}let _=I[T];_===void 0&&(_=new $t,_.layers.enable(T),_.viewport=new Xe,I[T]=_),_.matrix.fromArray(R.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(R.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(O.x,O.y,O.width,O.height),T===0&&(N.matrix.copy(_.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push(_)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")){let T=u.getDepthInformation(ae[0]);T&&T.isValid&&T.texture&&v.init(e,T,r.renderState)}}for(let ae=0;ae<x.length;ae++){let me=M[ae],he=x[ae];me!==null&&he!==void 0&&he.update(me,Y,c||s)}Z&&Z(G,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),m=null})),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}},fa=new Jt,Ty=new Ae;function Ay(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===qn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===qn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,fa.copy(l),fa.x*=-1,fa.y*=-1,fa.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),r.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(fa)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,wd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Ey(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,m){let v=u.value,p=d+"_"+f;if(m[p]===void 0)return m[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[p];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[p]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(p){let g=p.uniforms,y=0,x=16;for(let C=0,E=g.length;C<E;C++){let A=Array.isArray(g[C])?g[C]:[g[C]];for(let b=0,I=A.length;b<I;b++){let N=A[b],B=Array.isArray(N.value)?N.value:[N.value];for(let V=0,J=B.length;V<J;V++){let j=c(B[V]),ne=y%x,re=ne%j.boundary,Q=ne+re;y+=re,Q!==0&&x-Q<j.storage&&(y+=x-Q),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=j.storage}}}let M=y%x;M>0&&(y+=x-M),p.__size=y,p.__cache={}})(u),f=(function(p){let g=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=g;let y=n.createBuffer(),x=p.__size,M=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=f,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(p){let g=r[p.id],y=p.uniforms,x=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,C=y.length;M<C;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,b=E.length;A<b;A++){let I=E[A];if(l(I,M,A,x)===!0){let N=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],V=0;for(let J=0;J<B.length;J++){let j=B[J],ne=c(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,N+V,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,V),V+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var th=class{constructor(e={}){let{canvas:t=Um(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let m=new Uint32Array(4),v=new Int32Array(4),p=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=ir,this.toneMappingExposure=1;let M=this,C=!1,E=0,A=0,b=null,I=-1,N=null,B=new Xe,V=new Xe,J=null,j=new Le(0),ne=0,re=t.width,Q=t.height,K=1,Z=null,ee=null,G=new Xe(0,0,re,Q),Y=new Xe(0,0,re,Q),ae=!1,me=new tr,he=!1,T=!1;this.transmissionResolutionScale=1;let R=new Ae,O=new Ae,_=new D,S=new Xe,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function P(){return b===null?K:1}let F,H,z,X,W,te,ve,xe,Se,Me,Pe,q,$,de,oe,pe,ce,ue,we,Ke,Qe,nt,Ye,it,k=i;function kt(U,ie){return t.getContext(U,ie)}try{let U={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Hr,!1),t.addEventListener("webglcontextrestored",Wr,!1),t.addEventListener("webglcontextcreationerror",qr,!1),k===null){let ie="webgl2";if(k=kt(ie,U),k===null)throw kt(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function bn(){F=new l1(k),F.init(),nt=new by(k,F),H=new r1(k,F,e,nt),z=new My(k,F),H.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),X=new u1(k),W=new uy,te=new Sy(k,F,z,W,H,nt,X),ve=new s1(M),xe=new o1(M),Se=new Qv(k),Ye=new n1(k,Se),Me=new c1(k,Se,X,Ye),Pe=new p1(k,Me,Se,X),we=new d1(k,H,te),pe=new a1(W),q=new hy(M,ve,xe,F,H,Ye,pe),$=new Ay(M,W),de=new py,oe=new yy(F),ue=new t1(M,ve,xe,z,Pe,f,l),ce=new xy(M,Pe,H),it=new Ey(k,X,H,z),Ke=new i1(k,F,X),Qe=new h1(k,F,X),X.programs=q.programs,M.capabilities=H,M.extensions=F,M.properties=W,M.renderLists=de,M.shadowMap=ce,M.state=z,M.info=X}bn();let St=new Vd(M,k);function Hr(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Wr(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let U=X.autoReset,ie=ce.enabled,le=ce.autoUpdate,ge=ce.needsUpdate,se=ce.type;bn(),X.autoReset=U,ce.enabled=ie,ce.autoUpdate=le,ce.needsUpdate=ge,ce.type=se}function qr(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ki(U){let ie=U.target;ie.removeEventListener("dispose",ki),(function(le){(function(ge){let se=W.get(ge).programs;se!==void 0&&(se.forEach((function(ye){q.releaseProgram(ye)})),ge.isShaderMaterial&&q.releaseShaderCache(ge))})(le),W.remove(le)})(ie)}function Xs(U,ie,le){U.transparent===!0&&U.side===It&&U.forceSinglePass===!1?(U.side=qn,U.needsUpdate=!0,yl(U,ie,le),U.side=ps,U.needsUpdate=!0,yl(U,ie,le),U.side=It):yl(U,ie,le)}this.xr=St,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let U=F.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=F.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(re,Q,!1))},this.getSize=function(U){return U.set(re,Q)},this.setSize=function(U,ie,le=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(re=U,Q=ie,t.width=Math.floor(U*K),t.height=Math.floor(ie*K),le===!0&&(t.style.width=U+"px",t.style.height=ie+"px"),this.setViewport(0,0,U,ie))},this.getDrawingBufferSize=function(U){return U.set(re*K,Q*K).floor()},this.setDrawingBufferSize=function(U,ie,le){re=U,Q=ie,K=le,t.width=Math.floor(U*le),t.height=Math.floor(ie*le),this.setViewport(0,0,U,ie)},this.getCurrentViewport=function(U){return U.copy(B)},this.getViewport=function(U){return U.copy(G)},this.setViewport=function(U,ie,le,ge){U.isVector4?G.set(U.x,U.y,U.z,U.w):G.set(U,ie,le,ge),z.viewport(B.copy(G).multiplyScalar(K).round())},this.getScissor=function(U){return U.copy(Y)},this.setScissor=function(U,ie,le,ge){U.isVector4?Y.set(U.x,U.y,U.z,U.w):Y.set(U,ie,le,ge),z.scissor(V.copy(Y).multiplyScalar(K).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(U){z.setScissorTest(ae=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){ee=U},this.getClearColor=function(U){return U.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(U=!0,ie=!0,le=!0){let ge=0;if(U){let se=!1;if(b!==null){let ye=b.texture.format;se=ye===Yu||ye===ju||ye===qc}if(se){let ye=b.texture.type,Ee=ye===gi||ye===Rr||ye===ms||ye===gs||ye===Hc||ye===Wc,Ce=ue.getClearColor(),Ie=ue.getClearAlpha(),ke=Ce.r,Oe=Ce.g,Ve=Ce.b;Ee?(m[0]=ke,m[1]=Oe,m[2]=Ve,m[3]=Ie,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=ke,v[1]=Oe,v[2]=Ve,v[3]=Ie,k.clearBufferiv(k.COLOR,0,v))}else ge|=k.COLOR_BUFFER_BIT}ie&&(ge|=k.DEPTH_BUFFER_BIT),le&&(ge|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Hr,!1),t.removeEventListener("webglcontextrestored",Wr,!1),t.removeEventListener("webglcontextcreationerror",qr,!1),ue.dispose(),de.dispose(),oe.dispose(),W.dispose(),ve.dispose(),xe.dispose(),Pe.dispose(),Ye.dispose(),it.dispose(),q.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ia),St.removeEventListener("sessionend",Da),si.stop()},this.renderBufferDirect=function(U,ie,le,ge,se,ye){ie===null&&(ie=L);let Ee=se.isMesh&&se.matrixWorld.determinant()<0,Ce=(function(bt,Vt,wn,Ze,Be){Vt.isScene!==!0&&(Vt=L),te.resetTextureUnits();let oi=Vt.fog,Wh=Ze.isMeshStandardMaterial?Vt.environment:null,xl=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:ea,pr=(Ze.isMeshStandardMaterial?xe:ve).get(Ze.envMap||Wh),Ti=Ze.vertexColors===!0&&!!wn.attributes.color&&wn.attributes.color.itemSize===4,Na=!!wn.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),Vi=!!wn.morphAttributes.position,qh=!!wn.morphAttributes.normal,Fa=!!wn.morphAttributes.color,$p=ir;Ze.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||($p=M.toneMapping));let Jp=wn.morphAttributes.position||wn.morphAttributes.normal||wn.morphAttributes.color,Kg=Jp!==void 0?Jp.length:0,rt=W.get(Ze),Qg=g.state.lights;if(he===!0&&(T===!0||bt!==N)){let Kn=bt===N&&Ze.id===I;pe.setState(Ze,bt,Kn)}let li=!1;Ze.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==Qg.state.version||rt.outputColorSpace!==xl||Be.isBatchedMesh&&rt.batching===!1?li=!0:Be.isBatchedMesh||rt.batching!==!0?Be.isBatchedMesh&&rt.batchingColor===!0&&Be.colorTexture===null||Be.isBatchedMesh&&rt.batchingColor===!1&&Be.colorTexture!==null||Be.isInstancedMesh&&rt.instancing===!1?li=!0:Be.isInstancedMesh||rt.instancing!==!0?Be.isSkinnedMesh&&rt.skinning===!1?li=!0:Be.isSkinnedMesh||rt.skinning!==!0?Be.isInstancedMesh&&rt.instancingColor===!0&&Be.instanceColor===null||Be.isInstancedMesh&&rt.instancingColor===!1&&Be.instanceColor!==null||Be.isInstancedMesh&&rt.instancingMorph===!0&&Be.morphTexture===null||Be.isInstancedMesh&&rt.instancingMorph===!1&&Be.morphTexture!==null||rt.envMap!==pr||Ze.fog===!0&&rt.fog!==oi?li=!0:rt.numClippingPlanes===void 0||rt.numClippingPlanes===pe.numPlanes&&rt.numIntersection===pe.numIntersection?(rt.vertexAlphas!==Ti||rt.vertexTangents!==Na||rt.morphTargets!==Vi||rt.morphNormals!==qh||rt.morphColors!==Fa||rt.toneMapping!==$p||rt.morphTargetsCount!==Kg)&&(li=!0):li=!0:li=!0:li=!0:li=!0:(li=!0,rt.__version=Ze.version);let jr=rt.currentProgram;li===!0&&(jr=yl(Ze,Vt,Be));let Kp=!1,Ys=!1,Xh=!1,Gt=jr.getUniforms(),fr=rt.uniforms;if(z.useProgram(jr.program)&&(Kp=!0,Ys=!0,Xh=!0),Ze.id!==I&&(I=Ze.id,Ys=!0),Kp||N!==bt){z.buffers.depth.getReversed()?(R.copy(bt.projectionMatrix),Fm(R),zm(R),Gt.setValue(k,"projectionMatrix",R)):Gt.setValue(k,"projectionMatrix",bt.projectionMatrix),Gt.setValue(k,"viewMatrix",bt.matrixWorldInverse);let Kn=Gt.map.cameraPosition;Kn!==void 0&&Kn.setValue(k,_.setFromMatrixPosition(bt.matrixWorld)),H.logarithmicDepthBuffer&&Gt.setValue(k,"logDepthBufFC",2/(Math.log(bt.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&Gt.setValue(k,"isOrthographic",bt.isOrthographicCamera===!0),N!==bt&&(N=bt,Ys=!0,Xh=!0)}if(Be.isSkinnedMesh){Gt.setOptional(k,Be,"bindMatrix"),Gt.setOptional(k,Be,"bindMatrixInverse");let Kn=Be.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Gt.setValue(k,"boneTexture",Kn.boneTexture,te))}Be.isBatchedMesh&&(Gt.setOptional(k,Be,"batchingTexture"),Gt.setValue(k,"batchingTexture",Be._matricesTexture,te),Gt.setOptional(k,Be,"batchingIdTexture"),Gt.setValue(k,"batchingIdTexture",Be._indirectTexture,te),Gt.setOptional(k,Be,"batchingColorTexture"),Be._colorsTexture!==null&&Gt.setValue(k,"batchingColorTexture",Be._colorsTexture,te));let jh=wn.morphAttributes;jh.position===void 0&&jh.normal===void 0&&jh.color===void 0||we.update(Be,wn,jr),(Ys||rt.receiveShadow!==Be.receiveShadow)&&(rt.receiveShadow=Be.receiveShadow,Gt.setValue(k,"receiveShadow",Be.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(fr.envMap.value=pr,fr.flipEnvMap.value=pr.isCubeTexture&&pr.isRenderTargetTexture===!1?-1:1),Ze.isMeshStandardMaterial&&Ze.envMap===null&&Vt.environment!==null&&(fr.envMapIntensity.value=Vt.environmentIntensity),Ys&&(Gt.setValue(k,"toneMappingExposure",M.toneMappingExposure),rt.needsLights&&(ci=Xh,(Ai=fr).ambientLightColor.needsUpdate=ci,Ai.lightProbe.needsUpdate=ci,Ai.directionalLights.needsUpdate=ci,Ai.directionalLightShadows.needsUpdate=ci,Ai.pointLights.needsUpdate=ci,Ai.pointLightShadows.needsUpdate=ci,Ai.spotLights.needsUpdate=ci,Ai.spotLightShadows.needsUpdate=ci,Ai.rectAreaLights.needsUpdate=ci,Ai.hemisphereLights.needsUpdate=ci),oi&&Ze.fog===!0&&$.refreshFogUniforms(fr,oi),$.refreshMaterialUniforms(fr,Ze,K,Q,g.state.transmissionRenderTarget[bt.id]),_s.upload(k,Yp(rt),fr,te));var Ai,ci;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(_s.upload(k,Yp(rt),fr,te),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&Gt.setValue(k,"center",Be.center),Gt.setValue(k,"modelViewMatrix",Be.modelViewMatrix),Gt.setValue(k,"normalMatrix",Be.normalMatrix),Gt.setValue(k,"modelMatrix",Be.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let Kn=Ze.uniformsGroups;for(let Yh=0,ev=Kn.length;Yh<ev;Yh++){let Qp=Kn[Yh];it.update(Qp,jr),it.bind(Qp,jr)}}return jr})(U,ie,le,ge,se);z.setMaterial(ge,Ee);let Ie=le.index,ke=1;if(ge.wireframe===!0){if(Ie=Me.getWireframeAttribute(le),Ie===void 0)return;ke=2}let Oe=le.drawRange,Ve=le.attributes.position,et=Oe.start*ke,At=(Oe.start+Oe.count)*ke;ye!==null&&(et=Math.max(et,ye.start*ke),At=Math.min(At,(ye.start+ye.count)*ke)),Ie!==null?(et=Math.max(et,0),At=Math.min(At,Ie.count)):Ve!=null&&(et=Math.max(et,0),At=Math.min(At,Ve.count));let gn=At-et;if(gn<0||gn===1/0)return;let Ct;Ye.setup(se,ge,Ce,le,Ie);let Lt=Ke;if(Ie!==null&&(Ct=Se.get(Ie),Lt=Qe,Lt.setIndex(Ct)),se.isMesh)ge.wireframe===!0?(z.setLineWidth(ge.wireframeLinewidth*P()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if(se.isLine){let bt=ge.linewidth;bt===void 0&&(bt=1),z.setLineWidth(bt*P()),se.isLineSegments?Lt.setMode(k.LINES):se.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else se.isPoints?Lt.setMode(k.POINTS):se.isSprite&&Lt.setMode(k.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Lt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))Lt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let bt=se._multiDrawStarts,Vt=se._multiDrawCounts,wn=se._multiDrawCount,Ze=Ie?Se.get(Ie).bytesPerElement:1,Be=W.get(ge).currentProgram.getUniforms();for(let oi=0;oi<wn;oi++)Be.setValue(k,"_gl_DrawID",oi),Lt.render(bt[oi]/Ze,Vt[oi])}else if(se.isInstancedMesh)Lt.renderInstances(et,gn,se.count);else if(le.isInstancedBufferGeometry){let bt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Vt=Math.min(le.instanceCount,bt);Lt.renderInstances(et,gn,Vt)}else Lt.render(et,gn)},this.compile=function(U,ie,le=null){le===null&&(le=U),g=oe.get(le),g.init(ie),x.push(g),le.traverseVisible((function(se){se.isLight&&se.layers.test(ie.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))})),U!==le&&U.traverseVisible((function(se){se.isLight&&se.layers.test(ie.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))})),g.setupLights();let ge=new Set;return U.traverse((function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ye=se.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){let Ce=ye[Ee];Xs(Ce,le,se),ge.add(Ce)}else Xs(ye,le,se),ge.add(ye)})),x.pop(),g=null,ge},this.compileAsync=function(U,ie,le=null){let ge=this.compile(U,ie,le);return new Promise((se=>{function ye(){ge.forEach((function(Ee){W.get(Ee).currentProgram.isReady()&&ge.delete(Ee)})),ge.size!==0?setTimeout(ye,10):se(U)}F.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)}))};let Pa=null;function Ia(){si.stop()}function Da(){si.start()}let si=new d0;function Xr(U,ie,le,ge){if(U.visible===!1)return;if(U.layers.test(ie.layers)){if(U.isGroup)le=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ie);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||me.intersectsSprite(U)){ge&&S.setFromMatrixPosition(U.matrixWorld).applyMatrix4(O);let ye=Pe.update(U),Ee=U.material;Ee.visible&&p.push(U,ye,Ee,le,S.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||me.intersectsObject(U))){let ye=Pe.update(U),Ee=U.material;if(ge&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),S.copy(U.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),S.copy(ye.boundingSphere.center)),S.applyMatrix4(U.matrixWorld).applyMatrix4(O)),Array.isArray(Ee)){let Ce=ye.groups;for(let Ie=0,ke=Ce.length;Ie<ke;Ie++){let Oe=Ce[Ie],Ve=Ee[Oe.materialIndex];Ve&&Ve.visible&&p.push(U,ye,Ve,le,S.z,Oe)}}else Ee.visible&&p.push(U,ye,Ee,le,S.z,null)}}let se=U.children;for(let ye=0,Ee=se.length;ye<Ee;ye++)Xr(se[ye],ie,le,ge)}function Ua(U,ie,le,ge){let se=U.opaque,ye=U.transmissive,Ee=U.transparent;g.setupLightsView(le),he===!0&&pe.setGlobalState(M.clippingPlanes,le),ge&&z.viewport(B.copy(ge)),se.length>0&&vl(se,ie,le),ye.length>0&&vl(ye,ie,le),Ee.length>0&&vl(Ee,ie,le),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function js(U,ie,le,ge){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ge.id]===void 0&&(g.state.transmissionRenderTarget[ge.id]=new En(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?_n:gi,minFilter:rr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let se=g.state.transmissionRenderTarget[ge.id],ye=ge.viewport||B;se.setSize(ye.z*M.transmissionResolutionScale,ye.w*M.transmissionResolutionScale);let Ee=M.getRenderTarget();M.setRenderTarget(se),M.getClearColor(j),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),w&&ue.render(le);let Ce=M.toneMapping;M.toneMapping=ir;let Ie=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),g.setupLightsView(ge),he===!0&&pe.setGlobalState(M.clippingPlanes,ge),vl(U,le,ge),te.updateMultisampleRenderTarget(se),te.updateRenderTargetMipmap(se),F.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Oe=0,Ve=ie.length;Oe<Ve;Oe++){let et=ie[Oe],At=et.object,gn=et.geometry,Ct=et.material,Lt=et.group;if(Ct.side===It&&At.layers.test(ge.layers)){let bt=Ct.side;Ct.side=qn,Ct.needsUpdate=!0,jp(At,le,ge,gn,Ct,Lt),Ct.side=bt,Ct.needsUpdate=!0,ke=!0}}ke===!0&&(te.updateMultisampleRenderTarget(se),te.updateRenderTargetMipmap(se))}M.setRenderTarget(Ee),M.setClearColor(j,ne),Ie!==void 0&&(ge.viewport=Ie),M.toneMapping=Ce}function vl(U,ie,le){let ge=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,ye=U.length;se<ye;se++){let Ee=U[se],Ce=Ee.object,Ie=Ee.geometry,ke=ge===null?Ee.material:ge,Oe=Ee.group;Ce.layers.test(le.layers)&&jp(Ce,ie,le,Ie,ke,Oe)}}function jp(U,ie,le,ge,se,ye){U.onBeforeRender(M,ie,le,ge,se,ye),U.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(M,ie,le,ge,U,ye),se.transparent===!0&&se.side===It&&se.forceSinglePass===!1?(se.side=qn,se.needsUpdate=!0,M.renderBufferDirect(le,ie,ge,se,U,ye),se.side=ps,se.needsUpdate=!0,M.renderBufferDirect(le,ie,ge,se,U,ye),se.side=It):M.renderBufferDirect(le,ie,ge,se,U,ye),U.onAfterRender(M,ie,le,ge,se,ye)}function yl(U,ie,le){ie.isScene!==!0&&(ie=L);let ge=W.get(U),se=g.state.lights,ye=g.state.shadowsArray,Ee=se.state.version,Ce=q.getParameters(U,se.state,ye,ie,le),Ie=q.getProgramCacheKey(Ce),ke=ge.programs;ge.environment=U.isMeshStandardMaterial?ie.environment:null,ge.fog=ie.fog,ge.envMap=(U.isMeshStandardMaterial?xe:ve).get(U.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&U.envMap===null?ie.environmentRotation:U.envMapRotation,ke===void 0&&(U.addEventListener("dispose",ki),ke=new Map,ge.programs=ke);let Oe=ke.get(Ie);if(Oe!==void 0){if(ge.currentProgram===Oe&&ge.lightsStateVersion===Ee)return Zp(U,Ce),Oe}else Ce.uniforms=q.getUniforms(U),U.onBeforeCompile(Ce,M),Oe=q.acquireProgram(Ce,Ie),ke.set(Ie,Oe),ge.uniforms=Ce.uniforms;let Ve=ge.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Ve.clippingPlanes=pe.uniform),Zp(U,Ce),ge.needsLights=(function(et){return et.isMeshLambertMaterial||et.isMeshToonMaterial||et.isMeshPhongMaterial||et.isMeshStandardMaterial||et.isShadowMaterial||et.isShaderMaterial&&et.lights===!0})(U),ge.lightsStateVersion=Ee,ge.needsLights&&(Ve.ambientLightColor.value=se.state.ambient,Ve.lightProbe.value=se.state.probe,Ve.directionalLights.value=se.state.directional,Ve.directionalLightShadows.value=se.state.directionalShadow,Ve.spotLights.value=se.state.spot,Ve.spotLightShadows.value=se.state.spotShadow,Ve.rectAreaLights.value=se.state.rectArea,Ve.ltc_1.value=se.state.rectAreaLTC1,Ve.ltc_2.value=se.state.rectAreaLTC2,Ve.pointLights.value=se.state.point,Ve.pointLightShadows.value=se.state.pointShadow,Ve.hemisphereLights.value=se.state.hemi,Ve.directionalShadowMap.value=se.state.directionalShadowMap,Ve.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ve.spotShadowMap.value=se.state.spotShadowMap,Ve.spotLightMatrix.value=se.state.spotLightMatrix,Ve.spotLightMap.value=se.state.spotLightMap,Ve.pointShadowMap.value=se.state.pointShadowMap,Ve.pointShadowMatrix.value=se.state.pointShadowMatrix),ge.currentProgram=Oe,ge.uniformsList=null,Oe}function Yp(U){if(U.uniformsList===null){let ie=U.currentProgram.getUniforms();U.uniformsList=_s.seqWithValue(ie.seq,U.uniforms)}return U.uniformsList}function Zp(U,ie){let le=W.get(U);le.outputColorSpace=ie.outputColorSpace,le.batching=ie.batching,le.batchingColor=ie.batchingColor,le.instancing=ie.instancing,le.instancingColor=ie.instancingColor,le.instancingMorph=ie.instancingMorph,le.skinning=ie.skinning,le.morphTargets=ie.morphTargets,le.morphNormals=ie.morphNormals,le.morphColors=ie.morphColors,le.morphTargetsCount=ie.morphTargetsCount,le.numClippingPlanes=ie.numClippingPlanes,le.numIntersection=ie.numClipIntersection,le.vertexAlphas=ie.vertexAlphas,le.vertexTangents=ie.vertexTangents,le.toneMapping=ie.toneMapping}si.setAnimationLoop((function(U){Pa&&Pa(U)})),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(U){Pa=U,St.setAnimationLoop(U),U===null?si.stop():si.start()},St.addEventListener("sessionstart",Ia),St.addEventListener("sessionend",Da),this.render=function(U,ie){if(ie!==void 0&&ie.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(ie),ie=St.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,ie,b),g=oe.get(U,x.length),g.init(ie),x.push(g),O.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),me.setFromProjectionMatrix(O),T=this.localClippingEnabled,he=pe.init(this.clippingPlanes,T),p=de.get(U,y.length),p.init(),y.push(p),St.enabled===!0&&St.isPresenting===!0){let ye=M.xr.getDepthSensingMesh();ye!==null&&Xr(ye,ie,-1/0,M.sortObjects)}Xr(U,ie,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(Z,ee),w=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,w&&ue.addToRenderList(p,U),this.info.render.frame++,he===!0&&pe.beginShadows();let le=g.state.shadowsArray;ce.render(le,U,ie),he===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=p.opaque,se=p.transmissive;if(g.setupLights(),ie.isArrayCamera){let ye=ie.cameras;if(se.length>0)for(let Ee=0,Ce=ye.length;Ee<Ce;Ee++)js(ge,se,U,ye[Ee]);w&&ue.render(U);for(let Ee=0,Ce=ye.length;Ee<Ce;Ee++){let Ie=ye[Ee];Ua(p,U,Ie,Ie.viewport)}}else se.length>0&&js(ge,se,U,ie),w&&ue.render(U),Ua(p,U,ie);b!==null&&A===0&&(te.updateMultisampleRenderTarget(b),te.updateRenderTargetMipmap(b)),U.isScene===!0&&U.onAfterRender(M,U,ie),Ye.resetDefaultState(),I=-1,N=null,x.pop(),x.length>0?(g=x[x.length-1],he===!0&&pe.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),p=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(U,ie,le){W.get(U.texture).__webglTexture=ie,W.get(U.depthTexture).__webglTexture=le;let ge=W.get(U);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=le===void 0,ge.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,ie){let le=W.get(U);le.__webglFramebuffer=ie,le.__useDefaultFramebuffer=ie===void 0};let Zg=k.createFramebuffer();this.setRenderTarget=function(U,ie=0,le=0){b=U,E=ie,A=le;let ge=!0,se=null,ye=!1,Ee=!1;if(U){let Ce=W.get(U);if(Ce.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(k.FRAMEBUFFER,null),ge=!1;else if(Ce.__webglFramebuffer===void 0)te.setupRenderTarget(U);else if(Ce.__hasExternalTextures)te.rebindTextures(U,W.get(U.texture).__webglTexture,W.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Oe=U.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&W.has(Oe)&&(U.width!==Oe.image.width||U.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(U)}}let Ie=U.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);let ke=W.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(se=Array.isArray(ke[ie])?ke[ie][le]:ke[ie],ye=!0):se=U.samples>0&&te.useMultisampledRTT(U)===!1?W.get(U).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[le]:ke,B.copy(U.viewport),V.copy(U.scissor),J=U.scissorTest}else B.copy(G).multiplyScalar(K).floor(),V.copy(Y).multiplyScalar(K).floor(),J=ae;if(le!==0&&(se=Zg),z.bindFramebuffer(k.FRAMEBUFFER,se)&&ge&&z.drawBuffers(U,se),z.viewport(B),z.scissor(V),z.setScissorTest(J),ye){let Ce=W.get(U.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce.__webglTexture,le)}else if(Ee){let Ce=W.get(U.texture),Ie=ie;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.__webglTexture,le,Ie)}else if(U!==null&&le!==0){let Ce=W.get(U.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,le)}I=-1},this.readRenderTargetPixels=function(U,ie,le,ge,se,ye,Ee){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=W.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){z.bindFramebuffer(k.FRAMEBUFFER,Ce);try{let Ie=U.texture,ke=Ie.format,Oe=Ie.type;if(!H.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ie>=0&&ie<=U.width-ge&&le>=0&&le<=U.height-se&&k.readPixels(ie,le,ge,se,nt.convert(ke),nt.convert(Oe),ye)}finally{let Ie=b!==null?W.get(b).__webglFramebuffer:null;z.bindFramebuffer(k.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(U,ie,le,ge,se,ye,Ee){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=W.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){let Ie=U.texture,ke=Ie.format,Oe=Ie.type;if(!H.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=U.width-ge&&le>=0&&le<=U.height-se){z.bindFramebuffer(k.FRAMEBUFFER,Ce);let Ve=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ve),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(ie,le,ge,se,nt.convert(ke),nt.convert(Oe),0);let et=b!==null?W.get(b).__webglFramebuffer:null;z.bindFramebuffer(k.FRAMEBUFFER,et);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Nm(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ve),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.deleteBuffer(Ve),k.deleteSync(At),ye}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,ie=null,le=0){U.isTexture!==!0&&(ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,U=arguments[1]);let ge=Math.pow(2,-le),se=Math.floor(U.image.width*ge),ye=Math.floor(U.image.height*ge),Ee=ie!==null?ie.x:0,Ce=ie!==null?ie.y:0;te.setTexture2D(U,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,Ee,Ce,se,ye),z.unbindTexture()};let $g=k.createFramebuffer(),Jg=k.createFramebuffer();this.copyTextureToTexture=function(U,ie,le=null,ge=null,se=0,ye=null){let Ee,Ce,Ie,ke,Oe,Ve,et,At,gn;U.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,U=arguments[1],ie=arguments[2],ye=arguments[3]||0,le=null),ye===null&&(se!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=se,se=0):ye=0);let Ct=U.isCompressedTexture?U.mipmaps[ye]:U.image;if(le!==null)Ee=le.max.x-le.min.x,Ce=le.max.y-le.min.y,Ie=le.isBox3?le.max.z-le.min.z:1,ke=le.min.x,Oe=le.min.y,Ve=le.isBox3?le.min.z:0;else{let Ti=Math.pow(2,-se);Ee=Math.floor(Ct.width*Ti),Ce=Math.floor(Ct.height*Ti),Ie=U.isDataArrayTexture?Ct.depth:U.isData3DTexture?Math.floor(Ct.depth*Ti):1,ke=0,Oe=0,Ve=0}ge!==null?(et=ge.x,At=ge.y,gn=ge.z):(et=0,At=0,gn=0);let Lt=nt.convert(ie.format),bt=nt.convert(ie.type),Vt;ie.isData3DTexture?(te.setTexture3D(ie,0),Vt=k.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(te.setTexture2DArray(ie,0),Vt=k.TEXTURE_2D_ARRAY):(te.setTexture2D(ie,0),Vt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ie.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ie.unpackAlignment);let wn=k.getParameter(k.UNPACK_ROW_LENGTH),Ze=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Be=k.getParameter(k.UNPACK_SKIP_PIXELS),oi=k.getParameter(k.UNPACK_SKIP_ROWS),Wh=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ve);let xl=U.isDataArrayTexture||U.isData3DTexture,pr=ie.isDataArrayTexture||ie.isData3DTexture;if(U.isDepthTexture){let Ti=W.get(U),Na=W.get(ie),Vi=W.get(Ti.__renderTarget),qh=W.get(Na.__renderTarget);z.bindFramebuffer(k.READ_FRAMEBUFFER,Vi.__webglFramebuffer),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,qh.__webglFramebuffer);for(let Fa=0;Fa<Ie;Fa++)xl&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,W.get(U).__webglTexture,se,Ve+Fa),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,W.get(ie).__webglTexture,ye,gn+Fa)),k.blitFramebuffer(ke,Oe,Ee,Ce,et,At,Ee,Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);z.bindFramebuffer(k.READ_FRAMEBUFFER,null),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(se!==0||U.isRenderTargetTexture||W.has(U)){let Ti=W.get(U),Na=W.get(ie);z.bindFramebuffer(k.READ_FRAMEBUFFER,$g),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jg);for(let Vi=0;Vi<Ie;Vi++)xl?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ti.__webglTexture,se,Ve+Vi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ti.__webglTexture,se),pr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Na.__webglTexture,ye,gn+Vi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Na.__webglTexture,ye),se!==0?k.blitFramebuffer(ke,Oe,Ee,Ce,et,At,Ee,Ce,k.COLOR_BUFFER_BIT,k.NEAREST):pr?k.copyTexSubImage3D(Vt,ye,et,At,gn+Vi,ke,Oe,Ee,Ce):k.copyTexSubImage2D(Vt,ye,et,At,ke,Oe,Ee,Ce);z.bindFramebuffer(k.READ_FRAMEBUFFER,null),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pr?U.isDataTexture||U.isData3DTexture?k.texSubImage3D(Vt,ye,et,At,gn,Ee,Ce,Ie,Lt,bt,Ct.data):ie.isCompressedArrayTexture?k.compressedTexSubImage3D(Vt,ye,et,At,gn,Ee,Ce,Ie,Lt,Ct.data):k.texSubImage3D(Vt,ye,et,At,gn,Ee,Ce,Ie,Lt,bt,Ct):U.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,et,At,Ee,Ce,Lt,bt,Ct.data):U.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,et,At,Ct.width,Ct.height,Lt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,ye,et,At,Ee,Ce,Lt,bt,Ct);k.pixelStorei(k.UNPACK_ROW_LENGTH,wn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ze),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),k.pixelStorei(k.UNPACK_SKIP_ROWS,oi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wh),ye===0&&ie.generateMipmaps&&k.generateMipmap(Vt),z.unbindTexture()},this.copyTextureToTexture3D=function(U,ie,le=null,ge=null,se=0){return U.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ge=arguments[1]||null,U=arguments[2],ie=arguments[3],se=arguments[4]||0),ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,ie,le,ge,se)},this.initRenderTarget=function(U){W.get(U).__webglFramebuffer===void 0&&te.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?te.setTextureCube(U,0):U.isData3DTexture?te.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?te.setTexture2DArray(U,0):te.setTexture2D(U,0),z.unbindTexture()},this.resetState=function(){E=0,A=0,b=null,z.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Cy=[.0091,.0097,.009,.0073];async function y0(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=12").then(_l)]),i=e.vertexCount,r=e.parts,a=(u,d,f)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*f),s=new oa,o=(u,d)=>new Promise((f,m)=>s.load(n+u,v=>{v.colorSpace=d?Xt:ar,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>f(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var Hd=8,Wd=.043;function x0(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new Ge,o=new D;for(let c=0;c<Hd;c++)if(t.push(new Ae),c){let h=new sn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<Hd;u++){let d=u/Hd;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Wd*(1-d)*(1-d)).addScaledVector(a,Wd*d*d).addScaledVector(r,Wd*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function _0(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new dt;return l.setAttribute("position",new at(i,3)),l.setAttribute("normal",new at(r,3)),l.setAttribute("uv",new at(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new at(a,4)),l.setAttribute("skinWeight",new at(s,4)),l.setIndex(new at(o,1)),l}function M0(n,e={}){let t=new pt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new fe(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Xe(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.51,.25,.13);
   vec3 toBall=contactBall.xyz+vViewPosition;
   float gap=length(toBall)-contactBall.w;
   float facingBall=max(0.,dot(normal,toBall)/max(.001,length(toBall)));
   outgoingLight*=1.-(.16+.27*facingBall)*(1.-smoothstep(.0,.034,gap));
   #include <opaque_fragment>
  `),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function v0(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new Ge,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),p=v.length(),g=new Ge().setFromUnitVectors(a,v.clone().normalize()),y=new sn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:p}),i.push(y),u=g}let f=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:f,spread:f?e*.68:e*[.111,.035,-.054,-.153][c],wide:(f?.0139:Cy[c])*.77,anchor:h[0].clone()})}),s}function S0(n,e,t,i,r,a,s){let o=new sn,l=new sn,c=new sn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new er(new dt);u.add(o),v0(n,e,c,h),u.bind(new Ci(h));let d=[t,i,r],f=v0(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Ci(d,m),new Ae),f}var Fe=(n=0,e=0,t=0)=>new D(n,e,t),ni=Math.PI/180,As=Et.clamp,Es=(n,e,t)=>Et.smoothstep(t,n,e),qd=Fe(1,0,0),Ii=Fe(0,1,0),A2=Fe(0,0,1);function $e(n,e,t=20,i=0,r=.4,a=null){let s=Fe(...n).normalize(),o=Fe(...e).normalize(),l=s.angleTo(o)/ni,c=a?Fe(...a):l>20?s.clone().cross(o):Fe(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var lt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Ss=[.035,7,0,0,0,.5,0,0,0],bs=$e([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),Sn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),ws=[-1,0,0],Ir={dig:{keys:[lt(-1,Ss,bs),lt(-.72,[.1,16,0,0,0,.5,0,0,0],$e([.2,-.86,.46],[0,-.42,.91],28,4,.45)),lt(-.44,[.25,32,0,0,0,.5,0,.02,.12],$e([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,ws)),lt(-.25,[.27,34,0,0,0,.5,0,.03,.82],$e([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,ws)),lt(-.11,[.245,28,0,0,0,.5,0,.04,1],$e([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,ws)),lt(0,[.185,20,0,0,0,.5,0,.06,1],$e([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,ws)),lt(.13,[.09,17,0,0,0,.5,0,.09,1],$e([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,ws)),lt(.3,[.05,12,0,0,0,.5,0,.07,.8],$e([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,ws)),lt(.52,[.04,9,0,0,0,.5,0,.02,.1],$e([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),lt(.95,Ss,bs)],steps:[Sn("L",-.74,-.52,.31,.1,8),Sn("R",-.66,-.44,-.31,-.02,-8),Sn("L",.34,.58,.17,.04),Sn("R",.55,.78,-.17,0)]},set:{keys:[lt(-1,Ss,bs),lt(-.78,[.045,5,0,0,0,.5,0,0,0],$e([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),lt(-.56,[.07,-1,0,0,0,.5,0,0,0],$e([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),lt(-.34,[.13,-4,0,0,0,.5,0,.01,0],$e([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),lt(-.1,[.165,-5,0,0,0,.5,0,.02,0],$e([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),lt(0,[.13,-3,0,0,0,.5,0,.03,0],$e([.11,.08,.99],[-.29,.91,.3],36,40,.26)),lt(.07,[.06,0,0,0,0,.5,0,.05,0],$e([.08,.32,.94],[-.23,.91,.35],42,24,.22)),lt(.17,[-.02,2,0,0,0,.5,0,.07,0],$e([.05,.44,.9],[-.22,.9,.37],46,6,.24)),lt(.34,[0,4,0,0,0,.5,0,.07,0],$e([.06,.12,.99],[-.26,.82,.5],46,2,.34)),lt(.56,[.03,6,0,0,0,.5,0,.03,0],$e([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),lt(.95,Ss,bs)],steps:[Sn("L",-1.16,-1,.19,.02,0,.035),Sn("R",-1.02,-.86,-.19,.03,0,.035),Sn("L",-.8,-.58,.25,-.03,6),Sn("R",-.6,-.38,-.25,.08,-4),Sn("L",.42,.64,.17,.02),Sn("R",.62,.82,-.17,0)]},spike:{keys:[lt(-1.45,Ss,bs),lt(-1.18,[.05,6,0,0,0,.5,0,0,0],$e([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),lt(-.88,[.05,0,0,-4,-6,.58,0,0,0],$e([.16,.2,.97],[-.1,.9,.42],65,8,.3),$e([.26,.04,.96],[-.26,.94,.22],60,8,.3)),lt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],$e([.08,.52,.85],[.02,.8,.6],72,4,.2),$e([.8,.12,.35],[-.42,.7,.58],28,12,.3)),lt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],$e([.05,.6,.8],[.03,.76,.65],75,0,.18),$e([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),lt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],$e([.1,.3,.95],[-.02,.55,.84],70,0,.25),$e([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),lt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],$e([.18,-.2,.96],[-.12,.3,.95],60,0,.4),$e([.66,.72,.22],[.02,.66,-.75],6,34,.15)),lt(0,[.03,8,-9,4,12,.2,0,.12,0],$e([.22,-.62,.75],[-.24,.2,.95],45,0,.6),$e([.44,.76,.47],[.05,.93,.36],4,8,.12)),lt(.07,[.035,15,-8,9,22,.16,0,.14,0],$e([.24,-.8,.55],[-.3,.12,.95],40,0,.7),$e([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),lt(.17,[.05,21,-5,12,30,.14,0,.15,0],$e([.25,-.88,.4],[-.3,0,.95],40,0,.7),$e([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),lt(.32,[.06,20,-2,10,28,.22,0,.13,0],$e([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),$e([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),lt(.62,[.045,11,0,4,8,.45,0,.04,0],$e([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),$e([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),lt(1.05,Ss,bs)],steps:[Sn("R",-1.12,-.86,-.17,-.16,-14),Sn("L",-.62,-.26,.13,.4,2,.07),Sn("R",.13,.44,-.17,.3,0,.075),Sn("L",.52,.76,.17,.1),Sn("R",.78,1,-.17,0),Sn("L",.98,1.18,.17,0)]}},vi=29,rh=9,T0=10;for(let n of Object.values(Ir)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(vi));for(let i=0;i<vi;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function Ho(n,e,t){let i=Ir[n],r=i.keys;e=As(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,f=c-l;for(let m=0;m<vi;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+f*s*i.m[a+1][m];return t}var Xd=class{constructor(){this.out=new Float64Array(vi),this.off=new Float64Array(vi),this.a=new Float64Array(vi),this.b=new Float64Array(vi),this.fresh=!0}raw(e,t,i,r){Ho(e,t,this.a),Ho(i,-r,this.b);let a=Ir[i],s=Es(a.start,a.start+.3,-r);for(let o=0;o<vi;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<vi;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<vi;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},en=Fe(),Pr=Fe(),ln=Fe(),Vo=new Ge,Ry=new Ae,Ly=()=>({u:Fe(),h:Fe(),f:Fe(),g:Fe(),n:Fe(),shoulder:Fe(),elbow:Fe(),wrist:Fe(),curl:.4,pron:0,ext:0});function Py(n,e,t,i,r,a,s){let o=e>0?rh:rh+T0;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Ii,a),s.h.applyAxisAngle(Ii,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*ni),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),A0(s,e),s}function A0(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*ni),en.crossVectors(n.f,Pr.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(en,n.ext*ni),n.n.applyAxisAngle(en,n.ext*ni)}function jd(n,e,t,i,r){en.copy(t).sub(n.shoulder);let a=As(en.length(),Math.abs(i-r)+.02,(i+r)*.9985);en.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));ln.copy(n.h).addScaledVector(en,-n.h.dot(en)).normalize(),Pr.crossVectors(en,ln).normalize(),n.elbow.copy(n.shoulder).addScaledVector(en,s).addScaledVector(Pr,o),n.wrist.copy(n.shoulder).addScaledVector(en,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),ln.crossVectors(n.u,n.f),ln.lengthSq()>.004?(ln.normalize(),ln.dot(n.h)<0&&ln.negate(),n.h.copy(ln)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),A0(n,e)}function b0(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=Fe(1,0,0).applyAxisAngle(Ii,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),f=As(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(f).addScaledVector(m,Math.sqrt(d*d-f*f));jd(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function Go(n,e,t,i,r=Fe()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Ii.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(en.set(0,i*.5,i*.42))}var Yd=(n,e,t)=>Math.max(n==="set"?Es(-.48,-.04,-t):Es(-.17,-.01,-t),0),Ts=(n,e,t)=>(en.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Pr.crossVectors(n,en),t.setFromRotationMatrix(Ry.makeBasis(n,en,Pr))),ih=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],w0=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],Wo=class{constructor(e,t,i,r=null){this.H=i,this.corrL=Fe(),this.corrR=Fe(),this.onStep=null;let a=t.joints,s=h=>Fe(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[Fe(0,.52,-.012),Fe(0,.585,-.012),Fe(0,.69,-.018),Fe(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new on,this.root.scale.setScalar(i),e.add(this.root),this.bones=ih.map(h=>{let u=new sn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=w0[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Ci(this.bones,l.map(h=>new Ae().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=ih.map(()=>new Ge),this.P=ih.map(()=>Fe()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>Ts(h,u,new Ge).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],f=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),p=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(f).normalize(),f:v.clone().sub(m).normalize(),g:p.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},C=Fe(-1,0,0);this.side[h]={s:u,lu:r?r.lu:f.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,C),iff:c(M.f,C),ig:c(M.g,Fe(-u,0,0)),it:c(M.t,qd),is:c(M.s,qd),du:M.u,arm:Ly(),foot:{p:Fe(u*.17,0,0),a:Fe(u*.17,0,0),b:Fe(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new Xd,this.hip=Fe(0,0,0),this.anchor=Fe(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(p,g)=>g.set(p.x,0,p.z).applyAxisAngle(Ii,this.face).add(Pr.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[p,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,C]of Ir[p].steps.entries()){if(x!==C.t0<0||g<C.t0||g>C.t1)continue;let E=this.side[C.f].foot,A=y+":"+M;if(E.id===A)continue;E.id=A,E.goal={x:C.x,z:C.z,yaw:C.yaw*ni};let b=h(E.goal,Fe()),I=E.p.distanceTo(b);this.begin(E,b,E.goal.yaw+this.face,Math.max(C.t1-g,.13+I*.22),Math.max(.022,Math.min(C.h,.03+I*.16)))}let{L:d,R:f}=this.side,m=d.foot,v=f.foot;if(m.k>=1&&v.k>=1){let p=[m,v].map(y=>{let x=h(y.goal,Fe()).sub(y.p);return x.y=0,x}),g=p[0].clone().add(p[1]);if(Math.max(p[0].length(),p[1].length())>.085){let y=p[0].length()>p[1].length()+.05?0:p[1].length()>p[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=p[y].clampLength(0,this.run?1.05:.6),C=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+C*.105:(.14+C*.25)*u,.02+C*.07)}}for(let p of["L","R"]){let g=this.side[p].foot;if(g.k<1){g.tm+=e,g.k=As(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,ln),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(p==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(ih.map((ee,G)=>[ee,G])),f=h.L.foot,m=h.R.foot,v=e[0],p=e[1]*ni,g=e[2]*ni,y=e[3]*ni+this.face,x=e[4]*ni,M=e[5],C=Fe(e[6],0,e[7]-Math.sin(Math.max(0,p))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Ii,this.face),E=f.p.x+(m.p.x-f.p.x)*M+C.x,A=f.p.z+(m.p.z-f.p.z)*M+C.z,b=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(E-this.hip.x)*b,this.hip.z+=(A-this.hip.z)*b;let I=this.rest[0].y*c-v,N=new Jt(0,0,0,"YXZ");o[0].setFromEuler(N.set(p*.35,y,g*.4)),o[1].setFromEuler(N.set(p*.7,y+x*.5,g*.7)),o[2].setFromEuler(N.set(p,y+x,g)),l[0].set(this.hip.x,I,this.hip.z);let B=(ee,G)=>l[ee].copy(u[ee]).multiplyScalar(c).applyQuaternion(o[G]).add(l[G]);B(1,0),B(2,1),B(3,2),ln.copy(i).sub(l[3]);let V=this.face+As(Math.atan2(ln.x,Math.max(.15,ln.z))-this.face,-1,1),J=As(-Math.atan2(ln.y-.1,Math.hypot(ln.x,ln.z)),-.85,.55),j=t>=1?1:1-Math.exp(-t*11);this.headY+=(V-this.headY)*j,this.headP+=(J-this.headP)*j,o[3].setFromEuler(N.set(this.headP*.9,this.headY*.85,g*.3));let ne=y+x;for(let ee of["L","R"]){let G=h[ee],Y=d["up"+ee],ae=G.s>0?rh:rh+T0,me=Es(-.3,.8,e[ae+1]),he=Es(.3,1,e[ae+2]);s[Y].position.copy(u[Y]).add(ln.set(-G.s*(this.med*me+.022*e[8]),.026*me,.016*he+.02*e[8])),l[Y].copy(s[Y].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),Py(e,G.s,l[Y],G.lu,G.lf,ne,G.arm)}let re=h.L.arm,Q=h.R.arm,K=h.L.lu,Z=h.L.lf;b0(re,Q,e[8],K,Z,ne);{let ee=Fe();r&&a>0&&ee.copy(r.p).sub(Go(r.act,re,Q,r.r,Fe())).clampLength(0,.4).multiplyScalar(a);let G=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let Y=ee.clone(),ae=ee;if(r?.act==="spike"&&Y.set(0,0,0),r?.act==="set"&&a>0)for(let[me,he,T]of[[re,1,Y],[Q,-1,ae]])T.set(he*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(me.wrist).addScaledVector(me.g,-.09).addScaledVector(me.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ae,G),this.corrL.lerp(Y,G);for(let[me,he,T]of[[re,1,this.corrL],[Q,-1,this.corrR]])if(T.lengthSq()>1e-7){let R=me.wrist.clone().sub(me.shoulder),O=R.length(),_=R.clone().add(T),S=_.length();jd(me,he,_.setLength(S+(O-S)*Math.min(1,e[8])).add(me.shoulder),K,Z)}if(r&&a>.6&&r.act!=="set")for(let me=0;me<4;me++){let he=r.p.clone().sub(Go(r.act,re,Q,r.r,Fe())).clampLength(0,.25).multiplyScalar(Es(.6,1,a));if(r.act==="dig"){let T=re.wrist.clone().add(Q.wrist).sub(re.shoulder).sub(Q.shoulder).normalize();he.addScaledVector(T,-he.dot(T))}if(he.lengthSq()<1e-6)break;for(let[T,R]of r.act==="spike"?[[Q,-1]]:[[re,1],[Q,-1]]){let O=T.wrist.clone().sub(T.shoulder),_=O.length(),S=O.add(he),L=S.length();jd(T,R,S.setLength(L+(_-L)*Math.min(1,e[8])).add(T.shoulder),K,Z)}}e[8]>.01&&b0(re,Q,Math.min(1,e[8]),K,Z,ne,!0)}for(let ee of["L","R"]){let G=h[ee],Y=G.arm,ae=d["up"+ee],me=Ts(Y.u,Y.h,new Ge).multiply(G.iu),he=Fe(G.s,0,0),T=new Ge().setFromUnitVectors(he,Y.u).multiply(Vo.setFromUnitVectors(G.du,he));o[ae].copy(T).slerp(me,.55),ln.copy(G.du).applyQuaternion(o[ae]),o[ae].premultiply(Vo.setFromUnitVectors(ln,Y.u)),o[ae+1].copy(me);let R=Ts(Y.f,Y.h,new Ge).multiply(G.iff);o[ae+2].copy(R),o[ae+3].copy(Vo.setFromAxisAngle(Y.f,G.s*Y.pron*ni*.6)).multiply(R),o[ae+4].copy(Ts(Y.g,Y.n,new Ge).multiply(G.ig))}for(let ee of["L","R"]){let G=h[ee],Y=G.foot,ae=d["thigh"+ee],me=new Ge().setFromAxisAngle(Ii,Y.yaw),he=.066*c,T=.047*c;l[ae].copy(u[ae]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let R=Y.p.clone();this.air>0&&R.add(Pr.set(0,this.air*(ee==="R"?.24:.13),-this.air*(ee==="R"?.36:.2)).applyAxisAngle(Ii,this.face));let O=Y.lift,_=(G.lt+G.ls)*.993,S=Fe();for(let te=0;te<56&&(S.set(0,T*Math.cos(O)+he*Math.sin(O),he+T*Math.sin(O)-he*Math.cos(O)).applyQuaternion(me).add(R),S.z+=G.rz*.4,!(S.distanceTo(l[ae])<=_));te++)O+=.02;let L=Y.smooth??O;Y.smooth=L+(O-L)*(t>=1?1:1-Math.exp(-t*26)),O=Y.smooth+this.air*(ee==="R"?.85:.6),S.set(0,T*Math.cos(O)+he*Math.sin(O),he+T*Math.sin(O)-he*Math.cos(O)).applyQuaternion(me).add(R),S.z+=G.rz*.4,en.copy(S).sub(l[ae]);let w=Math.min(en.length(),_);en.normalize();let P=en.clone(),F=(G.lt**2-G.ls**2+w*w)/(2*w),H=Math.sqrt(Math.max(0,G.lt**2-F*F)),z=Fe(G.s*.16,0,1).applyAxisAngle(Ii,(Y.yaw+y)*.5);z.addScaledVector(P,-z.dot(P)).normalize();let X=l[ae].clone().addScaledVector(P,F).addScaledVector(z,H),W=z.clone().cross(P).normalize();o[ae].copy(Ts(X.clone().sub(l[ae]).normalize(),W,new Ge).multiply(G.it)),o[ae+1].copy(Ts(S.clone().sub(X).normalize(),W,new Ge).multiply(G.is)),o[ae+2].copy(me).multiply(Vo.setFromAxisAngle(qd,O))}s[0].position.copy(l[0]).divideScalar(c);for(let ee=0;ee<s.length;ee++){let G=w0[ee];G<0?s[ee].quaternion.copy(o[ee]):s[ee].quaternion.copy(Vo.copy(o[G]).invert()).multiply(o[ee])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let p=this.side[v].foot;c[v]=[p.p.clone(),p.yaw,p.lift,p.smooth];let g=Ir[e].steps.filter(y=>y.f===v&&y.t0<0).pop();p.p.set(g.x,0,g.z).applyAxisAngle(Ii,this.face).add(Pr.set(t,0,i)),p.yaw=g.yaw*ni+this.face,p.lift=0}let f=Ho(e,0,new Float64Array(vi));this.pose(f,1,Fe(0,2,3),null,0);let m=Go(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let p=this.side[v].foot;[p.yaw,p.lift]=[c[v][1],c[v][2]],p.p.copy(c[v][0]),p.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var ya=21,Zd=6;function E0(n,e,t){let i={type:_n,samples:4},r=Array.from({length:6},()=>({rt:new En(16,16,i),cam:new $t,q:new Ge,b:[0,0,0,0],on:!1})),a=new En(16,16,i),s={...Object.fromEntries(r.map((Z,ee)=>["v"+ee,{value:Z.rt.texture}])),vR:{value:r.map(()=>new De)},vB:{value:r.map(()=>new Xe)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new Xe(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new fe(1,1)},dofK:{value:1},keep:{value:new Xe},him:{value:new Xe(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new fe(1,1)},kick:{value:1},rush:{value:0},focus:{value:new fe},px:{value:new fe},hit:{value:0},rings:{value:Array.from({length:4},()=>new Xe)},eye:{value:new D},eye0:{value:new D},rot:{value:new De},rot0:{value:new De},shut:{value:0},pt:{value:Array.from({length:Zd},()=>new Xe)}},o=new an({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${Zd}];
  vec3 ray(vec2 p){float r=dot(p,p);return vec3(4.*p,4.-r)/(4.+r);} // stereografica inversa, z in avanti
  // p in unit\xE0 di focale dal centro
  vec4 look4(vec2 p){
   vec3 d=ray(p);d.z=-d.z;int up=p.y<0.?1:0;
   #define V(i,t) {vec3 e=vR[i]*d;vec2 q=(e.xy/-e.z-vB[i].xy)*vB[i].zw;return min(texture2D(t,q),vec4(12.));}
   if(p.x<-split){if(up==0)V(0,v0) else V(1,v1)}
   if(p.x>split){if(up==0)V(4,v4) else V(5,v5)}
   if(up==0)V(2,v2) else V(3,v3)
  }
  vec3 look(vec2 p){return look4(p).rgb;}
  float hash(vec2 v){return fract(52.9829189*fract(dot(v,vec2(.06711056,.00583715))));} // grana regolare, senza puntinato
  // dove stava questo punto della palestra un istante fa: rotazione pi\xF9 traslazione, con la profondit\xE0 della sala
  vec2 before(vec2 p){
   vec3 d=ray(p);d=rot*vec3(d.xy,-d.z);
   vec3 t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   vec3 q=normalize((eye+d*min(t3.x,min(t3.y,t3.z))-eye0)*rot0);return 2.*q.xy/(1.02-q.z);
  }
  // fuoco agganciato al compagno: lo sfondo si ammorbidisce oltre di lui, il primo piano resta nitido
  vec3 toWorld(vec2 p){vec3 d=ray(p);return rot*vec3(d.xy,-d.z);}
  float circle(vec2 p){vec3 d=toWorld(p),t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   float F=length(eye.xz-him.xz),t=min(t3.x,min(t3.y,t3.z));return .0088*dofK*smoothstep(F+1.,F+12.,t);}
  void main(){
   vec2 n=vUv*2.-1.,p=n*half_/kick;
   #ifdef HAZE
   { // Luci volumetriche: si percorre l'aria lungo lo sguardo e si somma ci\xF2 che faretti e sole illuminano
    vec3 d=ray(p);d=rot*vec3(d.xy,-d.z);vec3 t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
    float L=min(t3.x,min(t3.y,t3.z)),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),lamp=0.,sun=0.;
    for(int i=0;i<28;i++){float u=(float(i)+j)/28.,t=L*u;vec3 q=eye+d*t;
     vec2 a=vec2(q.x-lamps.x*clamp(floor(q.x/lamps.x+.5),-1.,1.),q.z-lamps.w-lamps.y*clamp(floor((q.z-lamps.w)/lamps.y+.5),0.,lampN));float h=lamps.z-q.y;
     if(h>0.){vec2 w=vec2(.42,.20)+h*vec2(.30,.25);a/=w;lamp+=exp(-dot(a,a)*1.5)/(1.+h*h*.20);}
     float k=(q.x+11.)/.575;vec2 g=vec2(q.y+k*.780,q.z-k*.247+20.);g.y-=3.*clamp(floor(g.y/3.+.5),0.,10.);float s=.03+.026*k;
     sun+=smoothstep(.95+s,.95-s,abs(g.x-6.))*smoothstep(1.15+s,1.15-s,abs(g.y))*smoothstep(.02,.05+s,abs(g.y)+s*.6);}
    float ph=.75+1.1*pow(max(0.,dot(d,-vec3(.575,-.780,.247))),3.);
    gl_FragColor=vec4((vec3(1.,.93,.80)*lamp*.055*air_.x+vec3(1.,.86,.64)*sun*.098*ph*air_.y)*L/28.,1.);return;}
   #endif
   #ifdef GLOW
   {vec2 h=px*2.;vec3 g=(look(p+h)+look(p-h)+look(p+vec2(h.x,-h.y))+look(p+vec2(-h.x,h.y)))*.25;float m=max(g.r,max(g.g,g.b));gl_FragColor=vec4(min(g*smoothstep(1.15,2.2,m),vec3(4.)),1.);return;}
   #endif
float j=hash(gl_FragCoord.xy+tick*5.588238);
   // Aria spostata, solo rifrazione: nessuna particella. L'indice cambia dove la pressione cambia,
   // quindi l'immagine dietro si piega senza mai sdoppiarsi (pendenza dello spostamento sempre < 1).
   float sheen=0.;
   for(int i=0;i<4;i++){vec4 o=rings[i];if(o.w<=0.)continue; // il primo \xE8 il fronte dell'impatto, gli altri il tunnel lasciato dalla palla
    vec2 e=p-o.xy;float r=length(e)+1e-5,an=atan(e.y,e.x),big=i==0?1.:0.,R=o.z*(1.+(.03*sin(an*3.+o.x*9.)+.015*sin(an*7.-o.y*13.))*(.4+.6*big)),
     th=mix(.004+.17*o.z,.030+.045*o.z,big),g=(r-R)/th,k=smoothstep(.0,.55*R+.02,r);
    p+=e/r*th*.92*o.w*k*g*exp(-g*g);
    sheen+=o.w*k*(.40*exp(-(g-.55)*(g-.55)*5.)-.24*exp(-(g+.75)*(g+.75)*3.));}
   vec2 v=(p-before(p))*shut;float vl=length(v);v*=smoothstep(.010,.045,vl)*min(1.,cap/(vl+1e-5));
   float sharp=keep.w>0.?mix(1.,smoothstep(keep.z,keep.z*2.1,length(p-keep.xy)),keep.w):1.;v*=sharp;
   v+=(p-focus)*rush*sharp*smoothstep(.10,1.5,length(p-focus));
   vec4 q4;float ck=0.,ca=(.0016+.020*hit)*dot(n,n);vec3 c;
   if(length(v)>2.2*px.x){c=vec3(0.);
    for(int i=0;i<${ya};i++){vec2 q=p-v*((float(i)+j)/${ya}.-.35);float w=float(i)/${ya-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ya}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${Zd};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ya+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ya+4}.-.42)),vec4(12.));s/=${ya+4}.;}
    else s=texture2D(arms,uv);
    c=c*(1.-clamp(s.a,0.,1.))+s.rgb;
   }
   c+=texture2D(bloom,vUv).rgb*.34;
   c*=(1.-.30*smoothstep(.72,1.42,length(n)))*(1.+.55*hit);
   // grading: contrasto attorno al grigio medio, ombre appena fredde, luci calde
   {float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.-.22*zone);c=pow(max(c,0.)/.20,vec3(1.10))*.20;c*=mix(vec3(.955,.985,1.06),vec3(1.025,1.0,.965),smoothstep(.03,.55,l));}
   c*=1.+(fract(sin(dot(gl_FragCoord.xy+tick*3.7,vec2(12.98,78.23)))*43758.5)-.5)*.045; // grana da sensore

   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),l=[0,1].map(()=>new En(16,16,{type:_n,depthBuffer:!1})),c={src:{value:null},step:{value:new fe}},h=new En(16,16,{type:_n,depthBuffer:!1}),u=h.clone(),d=new an({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),f=new an({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new an({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new Tr,p=new He(new Pt(2,2),o);p.frustumCulled=!1,v.add(p);for(let Z of r)Z.cam.matrixAutoUpdate=!1,Z.cam.matrixWorldAutoUpdate=!1;let g=new Ae,y=new wr,x=new $t(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new fe},vmOn:{value:0},vmPx:{value:new fe},vmRes:{value:new fe},vmHalf:{value:new fe},vmEye:{value:new D},vmRot:{value:new De},vmBall:{value:new Xe(0,-9,0,.1)}},C=[2,3,0,1,4,5].map(Z=>r[Z]),E=new tr,A=new Ae,b=200,I=1,N=1,B=!0,V=!0,J=new D,j=new fe,ne=new D,re=new De,Q=[],K={place(Z){s.lo.value.fromArray(Z?Z.box:[-11,0,-22]),s.hi.value.fromArray(Z?Z.box.slice(3):[11,9.4,11]);let ee=Z?.hz;ee&&ee[0]?s.lamps.value.set(ee[0],ee[1],ee[2],ee[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=ee&&ee[0]?ee[4]:8,s.air_.value.set(Z?ee[0]?.75:0:1,Z?0:1),s.dofK.value=Z?.62:1},set zone(Z){s.zone.value=Z},get wide(){return B},set wide(Z){B=Z,V=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new fe,rig:null,cull:[],ball:M.vmBall.value,viewmodel(Z,ee,G=!1){let Y=Z.onBeforeCompile;return Z.onBeforeCompile=(ae,me)=>{Y?.call(Z,ae,me),Object.assign(ae.uniforms,M,ee),ae.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+ae.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(G?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),G&&(ae.fragmentShader=ae.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),ae.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+ae.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},Z.customProgramCacheKey=()=>"vm"+Z.type+G,Z},resize(Z){I=innerWidth,N=innerHeight;let ee=I/N,G=Math.min(devicePixelRatio||1,Z?1.5:1);n.setPixelRatio(G),n.setSize(I,N),t.aspect=ee,t.fov=ee<.8?86:70,t.updateProjectionMatrix(),x.aspect=ee,x.updateProjectionMatrix(),b=N*Et.lerp(.285,.36,Et.smoothstep(ee,.7,1.35));let Y=ee<1;s.half_.value.set(I/2/b,N/2/b),s.px.value.set(1/(b*G),1/(b*G));let ae=I/2/b*1.27,me=N/2/b*1.27,he=Y?9:Math.min(.9,ae*.4),T=b*G*(Z?1.12:.85)*K.scale;s.split.value=he;let R=[],O=new D(1,0,0),_=new D(0,1,0),S=new D,L=new Ge,w=(H,z)=>{let X=H*H+z*z;return S.set(4*H,4*z,X-4).multiplyScalar(1/(4+X))};r.forEach((H,z)=>{let X=z>>1,W=z%2?-1:1;if(H.on=!Y||X===1,!H.on)return;let te=X===0?-ae:X===1?-Math.min(he,ae):he,ve=X===0?-he:X===1?Math.min(he,ae):ae,xe=10,Se=10,Me=null;for(let q=0;q<(X===1?1:6);q++)for(let $=0;$<7;$++){let de=X===1?0:(X===0?1:-1)*(.6+q*.12),oe=W*(.22+$*.12),pe=new Ge().setFromAxisAngle(_,de).multiply(new Ge().setFromAxisAngle(O,oe));L.copy(pe).invert();let ce=9,ue=-9,we=9,Ke=-9,Qe=9,nt=!0,Ye=(kt,bn)=>(w(kt,bn).applyQuaternion(L),S.z>-.12&&(nt=!1),[S.x/-S.z,S.y/-S.z]);for(let kt=0;kt<=xe&&nt;kt++)for(let bn=0;bn<=Se&&nt;bn++){let St=te+(ve-te)*kt/xe,Hr=W*me*bn/Se,[Wr,qr]=Ye(St,Hr);if(ce=Math.min(ce,Wr),ue=Math.max(ue,Wr),we=Math.min(we,qr),Ke=Math.max(Ke,qr),Math.abs(St)>I/2/b*1.02||Math.abs(Hr)>N/2/b*1.02)continue;let ki=.004,Xs=Ye(St+ki,Hr),Pa=Ye(St,Hr+ki),Ia=(Xs[0]-Wr)/ki,Da=(Pa[0]-Wr)/ki,si=(Xs[1]-qr)/ki,Xr=(Pa[1]-qr)/ki,Ua=Ia*Ia+Da*Da+si*si+Xr*Xr,js=Ia*Xr-Da*si;Qe=Math.min(Qe,Math.sqrt(Math.max(0,(Ua-Math.sqrt(Math.max(0,Ua*Ua-4*js*js)))/2)))}if(!nt)continue;let it=(ue-ce+.06)/Qe,k=(Ke-we+.06)/Qe;(!Me||it*k<Me.a)&&(Me={a:it*k,w:it,t:k,q:pe,b:[ce-.03,ue+.03,we-.03,Ke+.03],sv:Qe})}H.q.copy(Me.q),H.b=Me.b;let Pe=T*(Y||X===1?1:.8);H.w=Math.min(4096,Math.max(16,Math.round(Me.w*Pe))),H.h=Math.min(4096,Math.max(16,Math.round(Me.t*Pe)));{let q=Z?4:2;H.rt.samples!==q&&(H.rt.dispose(),H.rt.samples=q)}H.rt.setSize(H.w,H.h);{L.copy(Me.q).invert();let q=1.045,$=Math.max(te,-I/2/b*q),de=Math.min(ve,I/2/b*q),oe=N/2/b*q,pe=9,ce=-9,ue=9,we=-9;for(let k=0;k<=24;k++)for(let kt=0;kt<=24;kt++){w($+(de-$)*k/24,W*oe*kt/24-W*.012).applyQuaternion(L);let bn=S.x/-S.z,St=S.y/-S.z;pe=Math.min(pe,bn),ce=Math.max(ce,bn),ue=Math.min(ue,St),we=Math.max(we,St)}let Ke=H.b,Qe=H.w/(Ke[1]-Ke[0]),nt=H.h/(Ke[3]-Ke[2]),Ye=Math.max(0,Math.floor((pe-Ke[0])*Qe)-3),it=Math.max(0,Math.floor((ue-Ke[2])*nt)-3);H.cut=[Ye,it,Math.min(H.w,Math.ceil((ce-Ke[0])*Qe)+3)-Ye,Math.min(H.h,Math.ceil((we-Ke[2])*nt)+3)-it]}s.vR.value[z].setFromMatrix4(new Ae().makeRotationFromQuaternion(L.copy(Me.q).invert())),s.vB.value[z].set(Me.b[0],Me.b[2],1/(Me.b[1]-Me.b[0]),1/(Me.b[3]-Me.b[2]))});let P=H=>Math.min(4096,Math.max(16,Math.round(H)));for(let H of l)H.setSize(Math.max(16,Math.round(I/5)),Math.max(16,Math.round(N/5)));for(let H of[h,u])H.setSize(Math.max(16,Math.round(I/3)),Math.max(16,Math.round(N/3)));let F=G*Math.max(.7,K.scale);a.setSize(P(I*F),P(N*F)),M.vmRes.value.set(a.width,a.height),V=!0},arms(Z){let ee=t.matrixWorldInverse.copy(t.matrixWorld).invert(),G=K.back,Y=new D(0,0,-1),ae=new Ge,me=new Ae,he=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/I,2/N);for(let T of K.rig){let R=T.wrist.clone().applyMatrix4(ee),O=R.length(),_=R.clone().divideScalar(O),S=Math.min(1.15,Math.acos(Et.clamp(-_.z,-1,1)));ae.setFromUnitVectors(_,Y);let L=b*K.kick*(1+Math.tan(S/2)**2)/Math.max(.4,O),w=K.toScreen(T.wrist,new D),P=w.x/I*2-1,F=1-w.y/N*2;T.u.vmR.value.setFromMatrix4(me.makeRotationFromQuaternion(ae)),T.u.vmP.value.set(L,G,O),T.u.vmA.value.set(P,F),T.u.vmE.value.copy(T.elbow).applyMatrix4(ee).applyQuaternion(ae),T.u.vmS.value.copy(T.shoulder).applyMatrix4(ee).applyQuaternion(ae);{let H=T.u.vmE.value,z=T.u.vmS.value,X=Math.max(.12,G-H.z),W=L*(O+G)*2/I,te=L*(O+G)*2/N,ve=.13*W/X,xe=.13*te/X,Se=.72,Me=()=>{let Pe=1/(X*(1-Se)),q=P+z.x*Pe*W,$=F+z.y*Pe*te;return T.end=[q,$],Math.abs(q)>1.02+ve||Math.abs($)>1.02+xe};for(;!Me()&&Se<.985;)Se+=.008;T.u.vmC.value=Se,T.out=Me()}for(let H of["tip","wrist","elbow"]){J.copy(T[H]).applyMatrix4(ee).applyQuaternion(ae);let z=L*(O+G)/Math.max(.2,G-J.z),X=(P*I/2+J.x*z)/b,W=(F*N/2+J.y*z)/b,te=Q[he]??={x:X,y:W,vx:0,vy:0};K.freeze?te.vx=te.vy=0:Z>0&&(te.vx=V?0:(X-te.x)/Z,te.vy=V?0:(W-te.y)/Z),te.x=X,te.y=W,s.pt.value[he++].set(X,W,te.vx*K.shutterArms,te.vy*K.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(Z=1/60){let ee=K.rig?K.rig.flatMap(T=>T.mats):[];if(!B){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let G=t.near,Y=t.far;for(let T of ee)T.colorWrite=!1,T.depthWrite=!1;M.vmOn.value=0;let ae=K.kick>.985&&K.rush<=0&&K.shutter<=0&&!K.freeze&&!K.rings.some(T=>T.w>0),me=!0,he=K.rig?K.rig.flatMap(T=>T.meshes||[]):[];for(let T of C){if(!T.on)continue;let R=T.cam,O=T.b;if(R.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(T.q)),R.matrixWorldInverse.copy(R.matrixWorld).invert(),R.projectionMatrix.makePerspective(O[0]*G,O[1]*G,O[3]*G,O[2]*G,G,Y),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.near=G,R.far=Y,!me&&!K.warm){E.setFromProjectionMatrix(A.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));for(let _ of K.cull)_.o.visible=E.intersectsSphere(_.s);for(let _ of he)_.visible=!1}me=!1,ae&&T.rt.scissor.set(...T.cut),T.rt.scissorTest=ae,n.setRenderTarget(T.rt),n.render(e,R),n.shadowMap.needsUpdate=!1}for(let T of K.cull)T.o.visible=!0;for(let T of he)T.visible=!0;for(let T of ee)T.colorWrite=!0,T.depthWrite=!0;if(s.hasArms.value=K.rig?1:0,K.rig){K.arms(Z),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(K.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let T=e.background,R=n.getClearAlpha(),O=n.getClearColor(new Le);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=T,n.setClearColor(O,R)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!K.freeze||V)&&(s.eye0.value.copy(V?t.position:ne),s.rot0.value.copy(V?s.rot.value:re),s.shut.value=Z>0?K.shutter/Math.max(Z,1/240):0),ne.copy(t.position),re.copy(s.rot.value),V=!1,s.kick.value=K.kick,s.rush.value=K.rush,s.hit.value=K.hit,s.cap.value=K.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(K.focus);{p.material=d,n.setRenderTarget(h),n.render(v,y),p.material=m;for(let[T,R,O,_]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=T.texture,c.step.value.set(O/h.width,_/h.height),n.setRenderTarget(R),n.render(v,y);s.haze.value=h.texture,p.material=f,n.setRenderTarget(l[0]),n.render(v,y),p.material=m;for(let T of[1,2.6])for(let[R,O,_,S]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[R].texture,c.step.value.set(_*T/l[0].width,S*T/l[0].height),n.setRenderTarget(l[O]),n.render(v,y);p.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,y)},toScreen(Z,ee,G){if(t.updateMatrixWorld(),!B)return ee.copy(Z).project(t),ee.set((ee.x+1)/2*I,(1-ee.y)/2*N,0);ee.copy(Z).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let Y=ee.length(),ae=Math.acos(Et.clamp(-ee.z/Y,-1,1)),me=2*Math.tan(Math.min(ae,2.5)/2),he=Math.hypot(ee.x,ee.y)+1e-9,T=ee.x/he*me,R=ee.y/he*me;return G?.set(T,R),ee.set(I/2+T*b*K.kick,N/2-R*b*K.kick,0)}};return K}var xa=-3.75,Rs=2.43,Cs={netOn:{value:0},netCol:{value:new Le(.05,.04,.12)}};function C0(n,e){let t=new on;t.visible=!1,t.position.z=xa,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(A,b)=>(A.onBeforeCompile=I=>{Object.assign(I.uniforms,i),I.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(b?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${b?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},A.customProgramCacheKey=()=>"rete"+b,A),a=A=>(Object.assign(A,{transparent:!0,depthWrite:!1,blending:Cc,blendSrc:Lc,blendDst:Uo,blendSrcAlpha:Rc,blendDstAlpha:Uo}),A),s=e(256,256,(A,b,I)=>{A.clearRect(0,0,b,I),A.fillStyle="#fff";for(let N=0;N<4;N++)A.fillRect(N*64,0,5,I),A.fillRect(0,N*64,b,5);A.fillStyle="rgba(255,255,255,1)";for(let N=0;N<4;N++)for(let B=0;B<4;B++)A.beginPath(),A.arc(N*64+2.5,B*64+2.5,5.5,0,7),A.fill()});s.wrapS=s.wrapT=Vn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new pt({map:s,color:"#0c0d11",roughness:.7,side:It}),0)),l=e(128,128,(A,b,I)=>{A.fillStyle="#f3f2ec",A.fillRect(0,0,b,I);for(let N=0;N<b;N+=4)A.fillStyle=`rgba(60,60,70,${.05+.05*(N/4%2)})`,A.fillRect(N,0,2,I),A.fillRect(0,N,b,2)});l.wrapS=l.wrapT=Vn,l.repeat.set(120,1);let c=r(new pt({map:l,roughness:.75,side:It}),0),h=(A,b,I,N,B=0,V=120,J=2)=>{let j=new He(new Pt(b,I,V,J),A);return j.position.set(0,N,B),t.add(j),j},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let A of[-.006,.006])h(c,9.5,.07,Rs-.035,A);let d=h(c,9.5,.05,1.43),f=new pt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new pt({color:"#2b1d78",roughness:.55}),v=new pt({color:"#23262d",roughness:.5,metalness:.5}),p=(A,b,I,N,B)=>{let V=new He(new nr(A,A,b,24),B);return V.position.set(I,N,0),V.castShadow=!0,t.add(V),V};for(let A of[-1,1]){p(.045,2.55,A*5.15,1.275,f),p(.13,1.95,A*5.15,.98,m);for(let I of[2.4,1.43]){let N=new He(new nr(.006,.006,.42,8),v);N.rotation.z=Math.PI/2,N.position.set(A*4.95,I,0),t.add(N)}for(let I=0;I<18;I++){let N=new He(new nr(.005,.005,.1,8),new pt({color:I%2?"#f4f4f0":"#d3202c",roughness:.4}));N.position.set(A*4.5,1.48+I*.1,.02),t.add(N)}let b=new He(new Pt(.05,1),c);b.position.set(A*4.5,1.93,.008),t.add(b)}let g=e(2048,512,(A,b,I)=>{let N=A.createLinearGradient(0,0,0,I);N.addColorStop(0,"#2a1d63"),N.addColorStop(1,"#150f36"),A.fillStyle=N,A.fillRect(0,0,b,I);for(let B=0;B<9e3;B++)A.fillStyle=`rgba(${B%2?"255,255,255":"0,0,0"},.028)`,A.fillRect(Math.random()*b,Math.random()*I,2,1);A.fillStyle="#cbbdff",A.globalAlpha=.9,A.fillRect(0,26,b,5),A.fillRect(0,I-34,b,5),A.globalAlpha=1,A.textAlign="center",A.textBaseline="middle",A.fillStyle="#fff",A.font='italic 900 300px "Sofia Extra",sans-serif',A.fillText("MIA!",b/2,I/2+16),A.fillStyle="#3dffa0",A.font='italic 900 74px "Sofia Extra",sans-serif';for(let B of[-1,1])A.fillText("PALLA NASCOSTA",b/2+B*640,I/2+8)});g.anisotropy=16;let y=new Pt(9.5,2.4,240,40),x=y.attributes.position;for(let A=0;A<x.count;A++){let b=x.getX(A),I=.5-x.getY(A)/2.4,N=Math.abs(Math.sin(b*Math.PI/.95));x.setZ(A,.05*I*Math.sin(b*4.1)+.03*(.2+I)*Math.sin(b*11.3+I*1.5)+.016*Math.sin(b*23+2*I)),x.setY(A,x.getY(A)-.03*N*(1-I)**2)}y.computeVertexNormals();let M=r(new pt({map:g,roughness:.86,side:It}),1),C=new He(y,M);C.position.set(0,1.215,.03),C.castShadow=!0,t.add(C);let E={group:t,veil:C,set black(A){m.color.set(A?"#12141b":"#2b1d78")},get mode(){return Cs.netOn.value},set mode(A){Cs.netOn.value=A,t.visible=A>0,C.visible=A>1,u.visible=d.visible=A<2},hit(A,b){i.hitAt.value.copy(A),i.amp.value=b,i.tm.value=0},update(A){i.tm.value+=A,i.clock.value+=A}};return E.mode=0,E}var ct=-22,Ui=11,Re=11,Di=(ct+Ui)/2,Un=Ui-ct,qo=9.6,ii={feet:Array.from({length:4},()=>new Xe(0,-9,0,.16)),him:new Xe(0,0,-7.5,1.78),ball:new Xe(0,-9,0,.105)};function Iy(){let t=new Uint16Array(49152),i=[];for(let o=ct+3.7;o<Ui;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=ct+2;l<Ui;l+=3)i.push([o*Re,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,ct,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let f=[0,0,0];for(let m of i){let v=m[0]-o,p=m[1]-l,g=m[2]-c,y=v*v+p*p+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+p*u+g*d)/x),C=Math.max(0,-(v*m[3]+p*m[4]+g*m[5])/x),E=M*C/y*m[9];f[0]+=E*m[6],f[1]+=E*m[7],f[2]+=E*m[8]}return f},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let f=0;f<3;f++)t[d+f]=ys.toHalfFloat(h[f]+u[f]);t[d+3]=ys.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Re+2*Re*c,d=ct+Un*h,f=ct+Un*c,m=qo*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,qo-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Re+.05,m,f,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,ct+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new mi(t,256,48,un,_n);return s.minFilter=s.magFilter=An,s.needsUpdate=!0,s}var sr=.125,$d=-11.25,Jd=-.25,Kd=-22.25,ah=180,sh=84,Qd=268;function Dy(n){let e=new Uint8Array(ah*sh*Qd).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let f=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...f)||1e-6;l.push(m/2),o.push(f.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-$d)/sr)),Math.max(0,Math.ceil((s[1]-c[1]-Jd)/sr)),Math.max(0,Math.ceil((s[2]-c[2]-Kd)/sr))],u=[Math.min(ah-1,Math.floor((s[0]+c[0]-$d)/sr)),Math.min(sh-1,Math.floor((s[1]+c[1]-Jd)/sr)),Math.min(Qd-1,Math.floor((s[2]+c[2]-Kd)/sr))];for(let d=h[2];d<=u[2];d++)for(let f=h[1];f<=u[1];f++){let m=Kd+d*sr-s[2],v=Jd+f*sr-s[1],p=(d*sh+f)*ah+h[0];for(let g=h[0];g<=u[0];g++,p++){let y=$d+g*sr-s[0],x=0,M=-9;for(let A=0;A<3;A++){let b=Math.abs(y*o[A][0]+v*o[A][1]+m*o[A][2])-l[A];b>0&&(x+=b*b),b>M&&(M=b)}let C=M>0?Math.sqrt(x):M,E=(C+.2)*255;E<e[p]&&(e[p]=E<0?0:E)}}}let i=new rs(e,ah,sh,Qd);return i.format=vs,i.type=gi,i.minFilter=i.magFilter=An,i.unpackAlignment=1,i.needsUpdate=!0,i}var ep=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,Uy=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(ct+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-ct-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Re}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-ct-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Re}.)/${2*Re}.,z=(p.z+${-ct}.)/${Un}.,y=p.y/${qo};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Re}.-abs(p.x),.50,n.x)*corner(p.z+${-ct}.,.50,n.z)*corner(${Ui}.-p.z,.5,n.z)*corner(${qo}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Re}.:-${Re}.)-o.x)/r.x,tz=((r.z>0.?${Ui}.:${ct}.)-o.z)/r.z,ty=(${qo}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-ct-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-ct-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function R0(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:Iy()},feet:{value:ii.feet},him:{value:ii.him},balls:{value:ii.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...Cs},r=(_,S=0,L=null)=>(_.onBeforeCompile=w=>{Object.assign(w.uniforms,i),L&&(w.uniforms.tint={value:new Le(L)}),w.vertexShader=`varying vec3 vW;
`+w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),w.fragmentShader=`uniform float zone;
`+Uy+(S===1?"uniform sampler2D planks,boards,wear;"+(L?"uniform vec3 tint;":""):"")+`
`+w.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+ep).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${L?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Re}.)/${2*Re}.,(vW.z+${-ct}.)/${Un}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Re-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][S]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${S===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+S+!!L,_),a=(_,S,L={},w=0)=>r(new pt({color:_,roughness:S,...L}),w),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55),h=a("#2a2e38",.8,{metalness:.3}),u=a("#dfe3e8",.5,{metalness:0}),d=a("#b9bcc0",.9),f=a("#c3c8cf",.45,{metalness:0}),m=a("#46329c",.42,{side:It}),v=a("#8c97a8",.5),p=a("#eceef0",.45),g=a("#d8541c",.45),y=new Hn({color:new Le("#cfe0ff").multiplyScalar(1.7)}),x=new Hn({color:new Le("#fff6e0").multiplyScalar(5)}),M=new Map,C=new Ae,E=new Ge,A=new Jt,b=(_,S,L,w,P,F,H,z=0,X=0,W=!1)=>{let te=_.uuid+W;M.has(te)||M.set(te,{mat:_,cast:W,list:[]}),M.get(te).list.push(C.compose(new D(P,F,H),E.setFromEuler(A.set(X,0,z)).clone(),new D(S,L,w)).clone())},I,N=e(512,1024,(_,S,L)=>{I=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,S,L)},!1),B=e(1024,2048,(_,S,L)=>{for(let w=0;w<S;w+=64)for(let P=-600;P<L;){let F=320+t()*620,H=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${H}%)`,_.fillRect(w,P,64,F),I.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,I.fillRect(w/2,P/2,32,F/2),I.fillStyle="rgb(128,128,255)",I.fillRect(w/2,P/2,32,1),I.fillRect(w/2,P/2,1,F/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(w,P,64,2.5),_.fillRect(w,P,2,F);for(let z=0;z<26;z++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(w+t()*62,P+t()*F*.7,1+t(),F*(.15+t()*.5));P+=F}});B.wrapS=B.wrapT=Vn,B.anisotropy=16,N.wrapS=N.wrapT=Vn,N.anisotropy=16,i.planks.value=B,i.boards.value=N,i.wear.value=e(1408,2112,(_,S,L)=>{_.fillStyle="#000",_.fillRect(0,0,S,L),_.globalCompositeOperation="lighter";let w=S/(2*Re),P=H=>(H+Re)*w,F=H=>(H-ct)*w;_.lineCap="round";for(let H=0;H<520;H++){let z=t()<.7,X=z?(t()+t()-1)*3.2:(t()-.5)*10,W=z?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,te=t()*6.28,ve=.05+t()*.32,xe=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(P(X),F(W)),_.quadraticCurveTo(P(X+Math.cos(te)*ve/2-Math.sin(te)*xe),F(W+Math.sin(te)*ve/2+Math.cos(te)*xe),P(X+Math.cos(te)*ve),F(W+Math.sin(te)*ve)),_.stroke()}for(let H=0;H<46;H++){let z=P((t()-.5)*9),X=F(-16+t()*22),W=_.createRadialGradient(z,X,0,z,X,9);W.addColorStop(0,"rgba(255,0,0,.13)"),W.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=W,_.fillRect(z-9,X-9,18,18)}_.fillStyle="#0f0";for(let[H,z,X]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(P(H),F(z)),_.rotate(X),_.fillRect(-.16*w,-.024*w,.32*w,.048*w),_.restore()},!1);let V=(_,S,L,w,P)=>{let F=new He(_,S);return F.rotation.x=-Math.PI/2,F.position.set(L,w,P),F.receiveShadow=!0,n.add(F),F};V(new Pt(2*Re,Un),r(new pt({roughness:1}),1),0,0,Di);let J=r(new pt({roughness:1}),1,"#235089"),j=r(new pt({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])V(new Pt(Re-5.2,Un),J,_*(5.2+(Re-5.2)/2),.0015,Di);let ne=(_,S,L,w)=>V(new Pt(L,w),j,_,.004,S);for(let _ of[-4.5,4.5])ne(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])ne(0,_,9.05,.055);for(let _ of[-1,1])ne(_*5.2,Di,.05,Un);V(new hs(1.8,72),J,0,.0025,-7.5),V(new Er(1.78,1.835,90),j,0,.0045,-7.5),V(new Er(1.78,1.835,90),j,0,.0045,1.2),V(new Er(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),j,0,.0045,-1.6),b(s,2*Re,9.5,.2,0,4.75,ct-.1),b(s,2*Re,9.5,.2,0,4.75,Ui+.1);for(let _ of[-1,1]){b(s,.2,9.5,Un,_*(Re+.1),4.75,Di),b(o,.05,1.5,Un,_*(Re-.01),2.55,Di);for(let S=ct+2;S<Ui;S+=3)b(y,.06,1.9,2.3,_*(Re-.02),6,S),b(h,.1,2,.07,_*(Re-.05),6,S),b(h,.1,.07,2.4,_*(Re-.05),6.95,S),b(h,.1,.07,2.4,_*(Re-.05),5.05,S),b(d,.28,9.5,.34,_*(Re-.12),4.75,S+1.5)}b(o,2*Re,1.5,.05,0,2.55,ct+.02);for(let _=-Re+.8;_<Re;_+=1.6)b(l,1.54,1.8,.16,_,.9,ct+.1);for(let _=ct+1;_<Ui;_+=2)b(l,.14,1.8,1.93,-Re+.08,.9,_);for(let _=-8;_<=8;_+=4)b(y,2.6,1.3,.06,_,6.2,ct+.03),b(h,.07,1.3,.1,_,6.2,ct+.06);for(let _ of[-7,-5.5,5.5,7]){for(let S of[-.45,.45])b(c,.07,3,.07,_+S,1.5,ct+.26);for(let S=.3;S<3;S+=.2)b(c,.9,.045,.045,_,S,ct+.29)}let re=null,Q=[],K=(()=>{let _=new ls([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(z=>new D(z[0],z[1],0))),S=16,L=8,w=[],P=[];for(let z of[0,1])for(let X=0;X<=S;X++){let W=_.getPoint(X/S),te=_.getTangent(X/S),ve=-te.y,xe=te.x;for(let Se=0;Se<=L;Se++){let Me=Se/L*2-1,Pe=X/S,q=.215*(1-.16*Math.pow(Math.abs(Pe*2-1),6)),$=.028*Me*Me,de=(z?-.013:.013)*(1-Math.pow(Math.abs(Me),8))+$;w.push(W.x+ve*de,W.y+xe*de,Me*q)}}let F=(z,X,W)=>z*(S+1)*(L+1)+X*(L+1)+W;for(let z=0;z<S;z++)for(let X=0;X<L;X++)P.push(F(0,z,X),F(0,z,X+1),F(0,z+1,X),F(0,z,X+1),F(0,z+1,X+1),F(0,z+1,X),F(1,z,X),F(1,z+1,X),F(1,z,X+1),F(1,z,X+1),F(1,z+1,X),F(1,z+1,X+1));let H=new dt;return H.setAttribute("position",new Ue(w,3)),H.setIndex(P),H.computeVertexNormals(),H})();for(let _=0;_<4;_++){b(d,.9,.42*(_+1),24,Re-.55-(3-_)*.9,.21*(_+1),-8);for(let S=-19.4;S<3.6;S+=.56)t()>.05&&Q.push(C.makeTranslation(Re-.62-(3-_)*.9,.42*(_+1),S).clone())}{let _=new ia(K,m,Q.length);Q.forEach((S,L)=>_.setMatrixAt(L,S)),_.receiveShadow=!0,_.computeBoundingSphere(),n.add(_);for(let S of Q){let L=new D().setFromMatrixPosition(S);b(h,.05,.24,.05,L.x,L.y+.12,L.z)}}for(let _=0;_<4;_++)b(h,.012,.05,24,Re-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)b(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])b(u,.045,.045,23.9,7.36,_,-8);let Z=(_,S,L,w,P,F,H,z=0)=>{let X=e(1024,Math.round(1024*S/_),H),W=z?new Hn({map:X,color:new Le(z,z,z)}):r(new pt({map:X,roughness:.7})),te=new He(new Pt(_,S),W);return te.position.set(L,w,P),te.rotation.y=F,n.add(te),te};b(h,3.3,1.5,.14,0,4.35,ct+.12),Z(3.1,1.32,0,4.35,ct+.2,0,(_,S,L)=>{_.fillStyle="#07090d",_.fillRect(0,0,S,L),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",S-190,62),_.fillText("SET",S/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",S-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",S/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",S/2,330)},1.5);{let L=Re-.33,w=4.05,P=-8.5,F;F=e(4096,369,(W,te,ve)=>{let xe=W.createLinearGradient(0,0,0,ve);xe.addColorStop(0,"#14305f"),xe.addColorStop(1,"#0e2349"),W.fillStyle=xe,W.fillRect(0,0,te,ve),W.lineCap="round";for(let Me=0;Me<70;Me++){let Pe=Me<35,q=Pe?t()*430:te-430+t()*330,$=t()*ve,de=60+t()*170;W.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,W.lineWidth=2+t()*9,W.beginPath(),W.moveTo(q,$),W.quadraticCurveTo(q+de*.5,$-30-t()*30,q+de,$-40-t()*60),W.stroke()}W.fillStyle="#f4f3ee",W.fillRect(0,14,te,8),W.fillRect(0,ve-22,te,8),W.textAlign="center",W.textBaseline="middle",W.font='900 214px "Arial Black",Impact,system-ui,sans-serif',W.fillText("PAPIRO VOLLEY",te/2,ve/2-34),W.font="800 78px system-ui,sans-serif",W.fillText("F I U M E F R E D D O",te/2,ve-66);let Se=new Image;Se.onload=()=>{let Pe=322*Se.width/Se.height;for(let q of[te/2-1215,te/2+1215])W.save(),W.shadowColor="rgba(0,0,0,.45)",W.shadowBlur=14,W.shadowOffsetY=5,W.drawImage(Se,q-Pe/2,(ve-322)/2,Pe,322),W.restore();F.needsUpdate=!0},Se.src="./logo.webp"});let H=new Pt(15,1.35,180,8),z=H.attributes.position;for(let W=0;W<z.count;W++){let te=z.getX(W),ve=z.getY(W),xe=.5-ve/1.35,Se=Math.cos((te+P*0)/3*6.283);z.setZ(W,.022*Math.sin(te*5.3+xe*1.2)*(.35+xe)+.03*xe*Math.sin(te*1.7)),z.setY(W,ve-.035*(1+Se)*.5*(1-xe*.4))}H.computeVertexNormals(),F.anisotropy=16;let X=new He(H,r(new pt({map:F,roughness:.72,side:It})));X.position.set(L,w,P),X.rotation.y=-Math.PI/2,n.add(X),b(u,.03,.03,15+.2,L-.005,w+1.35/2-.01,P),re=[.05,1.35,15,L+.01,w,P]}for(let _ of[-9.4,9.4]){b(h,1.9,2.25,.1,_,1.12,ct+.22);for(let S of[-.44,.44])b(v,.84,2.08,.06,_+S,1.06,ct+.27),b(u,.62,.05,.06,_+S,1.02,ct+.33);Z(.62,.26,_,2.44,ct+.24,0,(S,L,w)=>{S.fillStyle="#0c8f4c",S.fillRect(0,0,L,w),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",S.font="800 230px system-ui,sans-serif",S.fillText("USCITA",L/2,w/2+12)},1.35)}for(let _ of[-16,-3]){b(p,.05,1.05,1.8,-Re+.62,3.35,_),b(h,.055,.05,1.84,-Re+.62,3.86,_),b(h,.055,.05,1.84,-Re+.62,2.84,_);for(let L of[-.6,.6])b(u,.6,.06,.06,-Re+.32,3.35,_+L);let S=new He(new us(.225,.012,8,28),g);S.rotation.x=Math.PI/2,S.position.set(-Re+.9,3.05,_),n.add(S)}{for(let P of[-.42,.42])for(let F of[-.3,.3])b(u,.03,.95,.03,-8.6+F,.55,-7.2+P),b(h,.05,.07,.05,-8.6+F,.05,-7.2+P);for(let P of[.42,1.02])for(let F of[-.42,.42])b(u,.62,.025,.025,-8.6,P,-7.2+F);for(let P of[.42,1.02])for(let F of[-.3,.3])b(u,.025,.025,.86,-8.6+F,P,-7.2);let L=[];for(let P=0;P<2;P++)for(let F=0;F<3;F++)for(let H=0;H<4;H++)L.push([-8.6-.2+F*.2+P*.03,.52+P*.19,-7.2-.31+H*.207]);let w=new ia(new Ri(.103,20,14),r(new pt({map:e(256,128,(P,F,H)=>{P.fillStyle="#e8a623",P.fillRect(0,0,F,H),P.strokeStyle="#17206b",P.lineWidth=26;for(let z=0;z<4;z++)P.beginPath(),P.moveTo(z*F/4,-10),P.bezierCurveTo(z*F/4+60,H*.35,z*F/4-20,H*.65,z*F/4+40,H+10),P.stroke()}),roughness:.5})),L.length);L.forEach((P,F)=>w.setMatrixAt(F,C.compose(new D(...P),E.setFromEuler(A.set(F*1.7,F*2.3,F)).clone(),new D(1,1,1)))),w.computeBoundingSphere(),n.add(w)}let ee=e(256,256,(_,S)=>{for(let L=0;L<S;L+=16){let w=_.createLinearGradient(L,0,L+16,0);w.addColorStop(0,"#868c96"),w.addColorStop(.35,"#b2b8c0"),w.addColorStop(.6,"#a2a8b0"),w.addColorStop(1,"#848a94"),_.fillStyle=w,_.fillRect(L,0,16,S)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,S,3)});ee.wrapS=ee.wrapT=Vn,ee.repeat.set(11,9);let G=r(new pt({map:ee,color:"#aeb6c2",roughness:.8}));for(let _ of[-1,1]){let S=new He(new Pt(Re+.4,Un),G);S.rotation.set(Math.PI/2,_*.13,0,"XYZ"),S.position.set(_*Re/2,9.35,Di),n.add(S)}let Y=_=>9.95-Math.abs(_)*.13,ae=(_,S,L,w,P,F)=>b(u,Math.hypot(L-_,w-S),F,F,(_+L)/2,(S+w)/2,P,Math.atan2(w-S,L-_));for(let _=ct+2;_<=Ui;_+=3.4){ae(-Re,Y(Re),0,Y(0),_,.13),ae(0,Y(0),Re,Y(Re),_,.13),ae(-Re,7.9,Re,7.9,_,.12);for(let S=-Re,L=0;S<Re-.1;S+=1.57,L++)ae(S,L%2?Y(S):7.9,Math.min(Re,S+1.57),L%2?7.9:Y(Math.min(Re,S+1.57)),_,.055);for(let S of[-6,0,6])b(h,1.1,.08,.5,S,7.55,_+1.7),b(x,.95,.02,.38,S,7.5,_+1.7)}for(let _ of[-7,-3,3,7])b(u,.09,.09,Un,_,8.6,Di);b(f,.75,.6,Un,-4.6,8.35,Di);for(let _ of[-1,1])b(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);b(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let me=new Qi(1,1,1);for(let{mat:_,cast:S,list:L}of M.values()){let w=new ia(me,_,L.length);L.forEach((P,F)=>w.setMatrixAt(F,P)),w.receiveShadow=!0,w.castShadow=S,w.computeBoundingSphere(),n.add(w)}let he=[];for(let{list:_}of M.values())he.push(..._);let T=(_,S,L,w,P,F,H=0)=>he.push(new Ae().compose(new D(w,P,F),new Ge().setFromEuler(new Jt(0,0,H)),new D(_,S,L)));for(let _ of Q){let S=new D().setFromMatrixPosition(_);T(.4,.05,.42,S.x-.03,S.y+.245,S.z),T(.05,.32,.42,S.x+.215,S.y+.43,S.z)}T(.6,.42,.82,-8.6,.7,-7.2),T(...re),T(2*Re+1,.4,Un+1,0,-.2,Di);for(let _ of[-1,1])T(Re+.6,.3,Un+1,_*Re/2,9.53,Di,-_*.13);i.field.value=Dy(he);let R=x.color.clone(),O=y.color.clone();return{set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,x.color.copy(R).multiplyScalar(1-.93*_),y.color.copy(O).multiplyScalar(1-.93*_)}}}var D0={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona"},oh=-3.75,L0=1.72,P0=12,I0="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Ny(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),f=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,f),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-f,d-f,2*f,2*f)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,f=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,p=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(f)),c.quadraticCurveTo(s(m+Math.cos(v)*p/2-Math.sin(v)*g),o(f+Math.sin(v)*p/2+Math.cos(v)*g),s(m+Math.cos(v)*p),o(f+Math.sin(v)*p)),c.stroke()}},!1);return l.flipY=!1,l}function U0(n,e){let t=new on;t.visible=!1,n.add(t);let i=(p=[90,90,90,255])=>{let g=new mi(new Uint8Array(p),1,1);return g.needsUpdate=!0,g},r=(()=>{let p=new mi(new Float32Array(4).fill(1),1,1,un,Dn);return p.needsUpdate=!0,p})(),a={pano:{value:i()},zone:{value:0},half_:{value:new fe(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Ny(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},feet:{value:ii.feet},him:{value:ii.him},balls:{value:ii.ball},...Cs},s="mix(1.,.10,zone)",o=new an({uniforms:a,side:It,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone;${I0}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${oh.toFixed(2)}))<half_.y)discard;
    gl_FragColor=vec4(hdr(texture2D(pano,vUv).rgb)*${s},1.);}`}),l=new pt({roughness:1});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a),p.vertexShader=`varying vec3 vW;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=`varying vec3 vW;uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,zone,vmax,span,netOn;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${I0}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${L0},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.5+ro*.5).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${oh.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+p.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+ep).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${oh.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
    float far_=length(vViewPosition),gr=(n2(vW.xz*210.)-.5)*exp(-far_*.75),use=n2(vW.xz*vec2(1.1,.7));pt=mix(vec3(dot(pt,vec3(.3,.55,.15))),pt,mix(.80,.94,wood));vec3 wr=texture2D(wear,vec2((c2.x+9.6)/19.2,(c2.y+15.)/30.)).rgb;
    // teli di gomma da 1,5 m saldati: giunta appena incisa, e ogni telo prende la luce in modo un po' diverso
    // parquet: ogni listello \xE8 inclinato di un soffio e lucida in modo diverso
    vec2 lk=vec2(floor((c2.x+half_.x)/.0715),0.);lk.y=floor(c2.y/.46+h21(lk.xx+9.));float pk=h21(lk),pj=h21(lk+17.);
    float roll=floor(c2.x/1.5+.5),sm=abs(fract(c2.x/1.5)-.5)*1.5,seam=smoothstep(.006+far_*.0011,.0,sm)/(1.+far_*.22)*(1.-wood),tint=mix(h21(vec2(roll,3.))-.5,pk-.5,wood);
    float scuff=wr.r*(1.-smoothstep(9.,20.,far_));
    pt*=1.+.030*tint;diffuseColor.rgb=pt*(1.-.34*seam)*(1.-.27*scuff)*(1.+.10*wr.g)*(.86+.08*use)*(1.+.22*gr);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {vec3 E=texture2D(irr,vec2(c2.x,-c2.y)/span+.5).rgb;float sh=1.,ao=1.;
    #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
     sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
    #endif
    for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
    vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);
    if(netOn>1.5)ao*=1.-.52*exp(-abs(c2.y)/.55)*smoothstep(5.,4.5,abs(c2.x));
    if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(c2.x)-5.1,c2.y);ao*=1.-.35*exp(-dot(d,d)/.09);}
    float dim=mix(1.,.10+.90*exp(-pow(length(c2/vec2(3.0,5.4)),2.6)),zone);
    E*=ao*mix(.42,1.,sh)*dim;reflectedLight.directDiffuse=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;
    vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((n2(vW.xz*vec2(2.1,1.3))-.5)*.012+tint*mix(.006,.020,wood),1.,(n2(vW.zx*vec2(1.7,1.2)+7.)-.5)*.012+(pj-.5)*.016*wood));
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}`)},l.customProgramCacheKey=()=>"campo";let c=new He(new Pt(1,1),l);c.rotation.x=-Math.PI/2,c.position.z=oh,c.receiveShadow=!0,t.add(c);let h=Array.from({length:P0},()=>{let p=new He(new dt,o);return p.geometry.setAttribute("position",new Ue([0,0,-5,.1,0,-5,0,.1,-5],3)),p.geometry.setAttribute("uv",new Ue([0,0,0,0,0,0],2)),t.add(p),p});function u(p){let g=Math.min(144,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=5,C=()=>(M=M*16807%2147483647)/2147483647,E=e(y,x,A=>{let b=.0715*g;for(let Q=0,K=0;Q<y;Q+=b,K++)for(let Z=-C()*.5*g;Z<x;){let ee=(.38+C()*.16)*g,G=C();A.fillStyle=`hsl(${29+C()*5},${29+C()*8}%,${G<.1?56+C()*4:G>.88?72+C()*3:63+C()*6}%)`,A.fillRect(Q,Z,b+.6,ee+.6);for(let Y=0;Y<4;Y++)A.fillStyle=`rgba(${C()<.6?"120,78,40":"255,236,205"},${.04+C()*.08})`,A.fillRect(Q+C()*b,Z,1,ee);A.fillStyle="rgba(74,44,20,.34)",A.fillRect(Q,Z,b,.8),A.fillStyle="rgba(74,44,20,.22)",A.fillRect(Q,Z,.7,ee),Z+=ee}let I=Q=>(Q+p.FX)*g,N=Q=>(Q+p.FZ)*g,B=(Q,K,...Z)=>{A.strokeStyle=Q,A.lineWidth=K*g,A.beginPath(),Z.forEach(([ee,G],Y)=>Y?A.lineTo(I(ee),N(G)):A.moveTo(I(ee),N(G))),A.stroke()},V=(Q,K,Z,ee,G,Y,ae)=>{A.strokeStyle=Q,A.lineWidth=K*g,A.beginPath(),A.arc(I(Z),N(ee),G*g,Y,ae),A.stroke()},J="rgba(95,112,128,.38)",j="rgba(100,140,178,.55)",ne="#eeece4",re="#b02a33";for(let Q of[-1.9,1.9])B(J,.035,[Q,-7.5],[Q,7.5]);B(j,.05,[-1,6.4],[-1,-3.2]),B(j,.05,[1.1,5.9],[1.1,-3.8]),B(J,.035,[-4.5,5.4],[4.4,5.4]),B(J,.035,[-4.5,-5.4],[4.4,-5.4]),B(ne,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),B(ne,.05,[-7.25,0],[7.25,0]),V(ne,.05,0,0,1.8,0,7);for(let Q of[-1,1]){let K=Q*12.65,Z=Q*(12.65-5.8);B(ne,.05,[-2.45,K],[-2.45,Z],[2.45,Z],[2.45,K]),V(ne,.05,0,Z,1.8,Q>0?Math.PI:0,Q>0?2*Math.PI:Math.PI);let ee=Q*(12.65-1.575),G=6.75,Y=Math.acos(6.6/6.75);B(ne,.05,[-6.6,K],[-6.6,ee-Q*6.75*Math.sin(Y)]),B(ne,.05,[6.6,K],[6.6,ee-Q*6.75*Math.sin(Y)]),Q>0?V(ne,.05,0,ee,G,Math.PI+Y,2*Math.PI-Y):V(ne,.05,0,ee,G,Y,Math.PI-Y),V(ne,.05,0,ee,1.25,Q>0?Math.PI:0,Q>0?2*Math.PI:Math.PI);for(let ae of[-1,1]){for(let T of[1.75,2.95,3.8,4.65])B(ne,.05,[ae*2.45,Q*(12.65-T)],[ae*2.6,Q*(12.65-T)]);A.fillStyle=ne;let me=ae>0?2.45:-2.61,he=Q>0?12.65-2.6:-12.65+2.2;A.fillRect(I(me),N(he),.16*g,.4*g),B(ne,.05,[ae*7.25,Q*4.3],[ae*7.4,Q*4.3])}}B(re,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let Q of[-1,1]){B(re,.055,[-4.5,Q*3],[4.5,Q*3]);for(let K of[-1,1])for(let Z=0;Z<5;Z++)B(re,.055,[K*(4.7+Z*.35),Q*3],[K*(4.85+Z*.35),Q*3])}});return E.flipY=!1,E.anisotropy=16,E}function d(p){if(p.floor==="wood")return u(p);let g=Math.min(100,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=e(y,x,C=>{let E=(N,B,V,J,j)=>{C.fillStyle=N,C.fillRect((B+p.FX)*g,(V+p.FZ)*g,J*g,j*g)};E(p.out,-p.FX,-p.FZ,2*p.FX,2*p.FZ),p.tri?p.tri.forEach((N,B)=>E(N,-4.5+B*3,-9,3.01,18)):E(p.inn,-4.5,-9,9,18);let A=.05,b="#f6f6f2";for(let N of[-1,1]){E(b,N*4.5-(N>0?A:0),-9,A,18),E(b,-4.5,N*9-(N>0?A:0),9,A),E(b,-4.5,N*3-(N>0?0:A),9,A);for(let B=0;B<5;B++)for(let V of[-1,1])E(b,V>0?4.7+B*.35:-4.85-B*.35,N*3-(N>0?0:A),.15,A)}E(b,-4.5,-A/2,9,A),C.textAlign="center",C.textBaseline="middle";let I=(N,B,V,J,j)=>{C.save(),C.translate((V+p.FX)*g,(J+p.FZ)*g),C.rotate(j),C.font=`italic 900 ${B*g}px "Sofia Extra",sans-serif`,C.fillStyle=p.ink,C.globalAlpha=.94,C.fillText(N,0,0),C.restore()};I(p.name,1.35,0,-(9+p.FZ)/2-.2,0),I(p.name,1.35,0,(9+p.FZ)/2+.2,Math.PI);for(let N of[-1,1])I("MIA!",1.5,N*(4.5+p.FX)/2+N*.35,-6.2,N*Math.PI/2),I("MIA!",1.5,N*(4.5+p.FX)/2+N*.35,6.2,N*Math.PI/2)});return M.flipY=!1,M.anisotropy=16,M}let f=null,m=matchMedia("(pointer:coarse)").matches,v={group:t,parts:[c,...h],get name(){return f},get cfg(){return v.c},async load(p,g){if(p===f)return v.c;let y=async Z=>{let ee=await fetch(Z);if(!ee.ok)throw new Error(Z+" "+ee.status);return ee},[x,M]=await Promise.all([y(`./venues/${p}.bin?v=12`).then(Z=>Z.arrayBuffer()),y(`./venues/${p}.webp?v=12`).then(Z=>Z.blob())]),C=new DataView(x).getUint32(0,!0),E=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,C))),{gw:A,gh:b}=E,I=A*(b+1),N=new Uint16Array(x,4+C,I),B=new Float32Array(x.slice(4+C+2*(I+I%2))),V=await createImageBitmap(M,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),J=Math.min(g.capabilities.maxTextureSize,m?4096:8192);V.width>J&&(V=await createImageBitmap(V,{resizeWidth:J,resizeHeight:Math.round(V.height*J/V.width),resizeQuality:"high"}));let j=new jt(V);j.flipY=!1,j.wrapS=Vn,j.minFilter=rr,j.anisotropy=4,j.generateMipmaps=!0,j.needsUpdate=!0,g.initTexture(j),a.pano.value.dispose(),a.pano.value=j;let ne=new Float32Array(1024*4);for(let Z=0;Z<1024;Z++)ne[Z*4]=B[Z*3],ne[Z*4+1]=B[Z*3+1],ne[Z*4+2]=B[Z*3+2],ne[Z*4+3]=1;for(let Z=0;Z<16;Z++)for(let ee=0;ee<128;ee++){let G=Z*128+ee,Y=(31-Z)*128+ee,ae=ne[G];ne[G]=ne[Y],ne[Y]=ae}let re=new Uint16Array(ne.length);for(let Z=0;Z<ne.length;Z++)re[Z]=ys.toHalfFloat(Math.min(60,ne[Z]));let Q=new mi(re,32,32,un,_n);Q.minFilter=Q.magFilter=An,Q.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=Q,a.paint.value.dispose(),a.paint.value=d(E),g.initTexture(a.paint.value),a.half_.value.set(E.FX,E.FZ),a.wood.value=E.floor==="wood"?1:0,a.span.value=E.span,a.vmax.value=E.vmax,a.lo.value.fromArray(E.box),a.hi.value.fromArray(E.box,3),c.scale.set(2*E.FX,2*E.FZ,1);let K=A/P0;return h.forEach((Z,ee)=>{let G=K+1,Y=new Float32Array(G*(b+1)*3),ae=new Float32Array(G*(b+1)*2),me=new Uint16Array(K*b*6),he=0,T=0,R=0;for(let _=0;_<=b;_++)for(let S=0;S<G;S++){let L=(ee*K+S)/A,w=_/b,P=(.5-w*E.vmax)*Math.PI,F=(L-.5)*2*Math.PI,H=N[_*A+(ee*K+S)%A]/900,z=Math.cos(P);Y[he++]=Math.sin(F)*z*H,Y[he++]=L0+Math.sin(P)*H,Y[he++]=-Math.cos(F)*z*H,ae[T++]=L,ae[T++]=w}for(let _=0;_<b;_++)for(let S=0;S<K;S++){let L=_*G+S;me[R++]=L,me[R++]=L+G,me[R++]=L+1,me[R++]=L+1,me[R++]=L+G,me[R++]=L+G+1}Z.geometry.dispose();let O=new dt;O.setAttribute("position",new at(Y,3)),O.setAttribute("uv",new at(ae,2)),O.setIndex(new at(me,1)),O.computeBoundingSphere(),Z.geometry=O}),f=p,v.c=E,E},set zone(p){a.zone.value=p}};return v}var F0=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],Fy=Object.fromEntries(F0.map(n=>[n,fetch(`./snd/${n}.wav?v=12`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ne=null,yi,hh,Ls,z0={},jo=0,Yo=null,lh=null,O0=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function B0(n){let e=Ne.sampleRate,t=n?O0(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Ne.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let p=v/i;o+=(Math.random()*2-1-o)*(.55-.45*p),s[v]=o*(1-p)**3.2}continue}let[l,c,h,u,d]=n,f=2*(c-1.7)/343;for(let v=0;v<i;v++){let p=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-p*2.6/t)),!(p<(d?.09:f))&&(s[v]=o*Math.exp(-6.9*p/t)*(d?.1:.5)*Math.min(1,(p-(d?.09:f))*30+.15))}let m=(v,p,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=p*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),C=0;for(let E=0;E<M&&y+E<i;E++)C+=(Math.random()*2-1-C)*Math.max(.12,.6-v*.004),s[y+E]+=C*x*(1-E/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var uh=!0,ip=.8,Zo=null,Ps=null,$o=!1;var k0=!1,ch=()=>uh&&k0&&!$o?.1:0,tp=(n,e=.1)=>Ls?.gain.setTargetAtTime(n,Ne.currentTime,e),tn={get on(){return uh},set on(n){uh=n,tp(ch())},get room(){return Ls?Ls.gain.value:null},get state(){return Ne?.state},set live(n){k0=n,Ne&&(n&&Ne.resume(),tp(ch(),n?.4:.18))},sleep(){Ne?.suspend()},get vol(){return ip},set vol(n){ip=n,Zo?.gain.setTargetAtTime(n/.8,Ne.currentTime,.03)},set space(n){Yo=n,jo=n?n[4]?.7:.5:0,!(!Ne||!Ps)&&(lh.buffer=B0(n),$o||Ps.gain.setTargetAtTime(jo,Ne.currentTime,.1))},get space(){return Yo&&{size:Yo,rt:O0(Yo)}},set zone(n){$o!==n&&($o=n,!(!Ne||!yi)&&(tp(ch(),n?.5:.25),Ps.gain.setTargetAtTime(n?Math.max(.55,jo*1.35):jo,Ne.currentTime,.2)))}};function V0(){try{Ne=Ne||new AudioContext,Ne.resume()}catch{return}if(yi)return;let n=Ne.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Zo=Ne.createGain(),Zo.gain.value=ip/.8,n.connect(Zo).connect(Ne.destination),yi=Ne.createGain(),yi.connect(n),hh=Ne.createBuffer(1,Ne.sampleRate,Ne.sampleRate);let e=hh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;lh=Ne.createConvolver(),lh.buffer=B0(Yo),Ps=Ne.createGain(),Ps.gain.value=$o?.55:jo,yi.connect(Ps).connect(lh).connect(n);for(let t of F0)Fy[t].then(i=>i&&Ne.decodeAudioData(i.slice(0))).then(i=>{if(i&&(z0[t]=i,t==="room")){let r=Ne.createBufferSource();Ls=Ne.createGain(),Ls.gain.value=ch(),r.buffer=i,r.loop=!0,r.connect(Ls).connect(Zo),r.start()}}).catch(()=>{})}var or=()=>Ne&&yi&&uh;function _a(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=z0[n];if(!s)return!1;let o=Ne.createBufferSource(),l=Ne.createGain(),c=Ne.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Ne.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(yi),o.start(),!0}function Xo(n,e,t,i){let r=Ne.currentTime,a=Ne.createOscillator(),s=Ne.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(yi),a.start(r),a.stop(r+i+.05)}function np(n,e,t,i){let r=Ne.currentTime,a=Ne.createBufferSource(),s=Ne.createBiquadFilter(),o=Ne.createGain();a.buffer=hh,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(yi),a.start(r),a.stop(r+i+.1)}function N0(n){let e=Ne.currentTime,t=Ne.createBufferSource(),i=Ne.createBiquadFilter(),r=Ne.createGain();t.buffer=hh,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(yi),t.start(e),t.stop(e+.5)}var dn={hit(n,e,t){if(!or())return;if(!t){_a(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)_a("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&_a(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&_a(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Xo(120,38,.42*h*h,.12+.16*h):n==="dig"&&Xo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&N0((e-.55)*(n==="spike"?.6:.34))},bounce(n){or()&&_a("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){or()&&(Xo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&_a("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!or())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ne.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Ne.createOscillator(),h=Ne.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(yi),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){or()&&(Xo(62,40,.3,.16),setTimeout(()=>or()&&Xo(54,38,.2,.16),190))},net(n){or()&&(np(1400,380,.3*n,.05),N0(.26*n),_a("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){or()&&np(500,1200,.12,.12)},rush(n){or()&&np(260,1500,.17,n)}};var xi={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},ph=[{name:"Pepper",k:1,sub:"Senza rete, il classico"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],zy={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},G0={A:"Attacco",E:"Alzata",D:"Difesa"},ap=6,wt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${G0[n]} positiva al ${e}% (min. ${t})`,v:i=>Dr(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Dr(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Dr(t,"A")>=e?q0(t,"A"):0,n})},Nt=[{name:"Under 17",goals:[wt.rally(6),wt.att(3),wt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[wt.rally(12),wt.shot("roll",2,"roll shot"),wt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[wt.rally(15),wt.shot("topspin",3,"topspin"),wt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[wt.shot("cut",3,"diagonali strette"),wt.combo("Cambio di ritmo",2),wt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[wt.zone(1),wt.combo("Repertorio completo",1),wt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[wt.hard(5,48),wt.combo("Giro perfetto",3),wt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[wt.zone(12),wt.eff(60,10),wt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[wt.combo("Contrattacco",5),wt.rally(50),wt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[wt.zone(24),wt.hard(10,56),wt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],H0=n=>n/(Nt.length-1);function W0(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Dr=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),q0=(n,e)=>{let t=Dr(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},rp=()=>({"#":0,"+":0,"-":0,"=":0}),sp=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:ph[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:rp(),E:rp(),D:rp()},prev:null}),Jo=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function X0(n,e){let t=Jo(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=zy[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=xi[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:xi[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=ap&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Jo(n),i}function j0(n){n.kills++;let e=Jo(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Y0(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Z0(n){let e=["A","E","D"].reduce((c,h)=>c+Dr(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:G0[c],n:Dr(n,c),h:n.tot[c]["#"],pos:Dr(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Dr(n,c)):0,err:n.tot[c]["="],eff:q0(n,c)}))}}var op=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",dh=n=>n>=100?3:n>=30?2:n>=8?1:0,$0=[8,30,100],J0="vp-carriera",Oy=()=>({cat:0,sel:0,goals:Nt.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function K0(){let n=Oy();try{let e=JSON.parse(localStorage.getItem(J0)||"null");e?n={...n,...e,goals:Nt.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function Ma(n){try{localStorage.setItem(J0,JSON.stringify(n))}catch{}}function Q0(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};Nt[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=dh(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],dh(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<Nt.length-1&&(n.cat++,n.sel=n.cat,t.promo=Nt[n.cat].name),Ma(n),t}var pn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var By="MIA!";var eg="sites.smartlabdesign.it/mia",_e=n=>document.getElementById(n),ri=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Sa=(n,e,t)=>Math.max(e,Math.min(t,n)),Is={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},tg={"#":"g","+":"p","-":"m","=":"e"},lp=matchMedia("(pointer:coarse)").matches,ng='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',ky={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},Vy=["palestra","panini","palaverde","trento","civitanova"],ig=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"Sotto le stelle",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}].map(n=>n.id!=="palestra"&&Vy.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),Gy=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),Hy=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function rg({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o}){let l=_e("aim"),c=l.getContext("2d"),h=Math.min(2,devicePixelRatio||1),u=null,d=0,f=0,m=0,v=null,p=0,g="",y=()=>{m=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),l.width=l.height=m*4*h,l.style.width=l.style.height=m*4+"px"};y(),addEventListener("resize",y);function x(q,$,de,oe,pe=0){c.strokeStyle=de;for(let[ce,ue]of pe?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])c.globalAlpha=oe*(ce===1?1:ue*pe),c.lineWidth=$*ce,c.beginPath(),c.arc(0,0,q,0,6.2832),c.stroke();c.globalAlpha=1}let M=0;function C(q,$){c.setTransform(h,0,0,h,0,0),c.clearRect(0,0,m*4,m*4);let de=!1,oe=m*.5;if(q){de=!0,l.style.transform=`translate(${q.x-m*2}px,${q.y-m*2}px)`,c.translate(m*2,m*2);let pe=q.left,ce=Math.abs(pe)<=q.win,ue=ce?1:pe>0?Sa(1-(pe-q.win)/.34,0,1)**1.6*.75:0,we=!ce&&pe<0,Ke=(it,k,kt)=>Math.round(it+(k-it)*kt),Qe=we?Is["-"]:`rgb(${Ke(255,61,ue)},255,${Ke(255,160,ue)})`,nt=1+Math.max(0,pe)*2.2-(pe<0?Math.min(.12,-pe):0);if(ce){let it=1-Math.abs(pe)/q.win*.45,k=c.createRadialGradient(0,0,0,0,0,oe*1.7);k.addColorStop(0,"rgba(61,255,160,0)"),k.addColorStop(.4,`rgba(61,255,160,${.05*it})`),k.addColorStop(.6,`rgba(61,255,160,${.38*it})`),k.addColorStop(1,"rgba(61,255,160,0)"),c.fillStyle=k,c.beginPath(),c.arc(0,0,oe*1.7,0,6.2832),c.fill()}x(oe,ce?5:2,ce?Is["#"]:"#fff",ce?1:.62,ce?1:.35),c.strokeStyle=ce?Is["#"]:"#fff",c.lineWidth=ce?6:3,c.lineCap="round";let Ye=ce?oe*1.17:oe*1.3-oe*.1*ue;c.globalAlpha=ce?1:.35+.5*ue;for(let it=0;it<4;it++){let k=it*1.5708+.7854;c.beginPath(),c.arc(0,0,Ye,k-.2,k+.2),c.stroke()}c.globalAlpha=1,(nt>1.01||we)&&x(oe*nt,2.5+4*ue,Qe,Sa((.8-pe)*5,0,1),.5+.5*ue),ce&&(de="go")}if(v){v.t+=$;let pe=v.t/.42;pe>=1?v=null:q||(l.style.transform=`translate(${v.x-m*2}px,${v.y-m*2}px)`,c.translate(m*2,m*2),de=!0,x(oe*(1+.75*(1-(1-pe)**3)),7*(1-pe)+1,v.c,(1-pe)**1.5,v.g))}l.style.opacity=de?1:0,M+=((de==="go"?1:0)-M)*(1-Math.exp(-$*(de==="go"?40:7))),_e("edge").style.opacity=M*.85,document.body.classList.toggle("now",de==="go"),d!==f&&(d+=(f-d)*(1-Math.exp(-$*11)),Math.abs(f-d)<3&&(d=f),_e("pts").textContent=ri(d)),p>0&&(p-=$)<=0&&_e("judge").classList.remove("on")}let E=(q,$)=>{q.classList.remove($),q.offsetWidth,q.classList.add($)};function A(){let q=Jo(u);_e("mult").textContent="\xD7"+q,_e("mult").className=q>1?"up":"",_e("rally").textContent=u.rally,_e("left").innerHTML=[0,1,2].map(pe=>`<i class="${pe<u.balls?"":"off"}">${ng}</i>`).join(""),_e("left").setAttribute("aria-label",`Palloni rimasti: ${u.balls}`),_e("flow").style.setProperty("--k",u.zone?1:Math.min(1,u.hash/ap));let $=Nt[u.cat].goals,de=$.findIndex((pe,ce)=>!n.goals[u.cat][ce]&&pe.v(u)<pe.n),oe=$[de];_e("goal").hidden=!oe,oe&&(_e("gname").textContent=oe.t,_e("gbar").style.transform=`scaleX(${Sa(oe.v(u)/oe.n,0,1)})`)}function b(q){let $=_e("strip"),de=document.createElement("b");for(de.className=tg[q[1]]+" in",de.textContent=q,$.append(de);$.children.length>(innerWidth<600?8:14);)$.firstChild.remove()}let I=[],N={play(q){Me(),u=q,d=f=0,_e("pts").textContent="0",_e("strip").innerHTML="",_e("rcat").textContent=Nt[q.cat].name,I=Nt[q.cat].goals.map(($,de)=>!!n.goals[q.cat][de]),document.body.className="play"+(lp&&n.runs<3?" guide":""),N.clear(),A()},cue(q,$=""){g!==q+$&&(g=q+$,_e("act").innerHTML=q?`${q}${$?` <span>${$}</span>`:""}`:"")},clear(){_e("judge").classList.remove("on"),p=0},say(q,$,de,oe=1.15){let pe=_e("judge");pe.style.setProperty("--c",Is[q]||"#fff"),pe.innerHTML=`<strong>${$}</strong><small>${de}</small>`,E(pe,"on"),p=oe},touch(q,$,de){de.skill==="A"&&document.body.classList.remove("guide"),A(),b(de.skill+de.grade),f=q.pts,E(_e("pts"),"hit");let oe=de.skill==="A"?xi[de.shot].name:{E:"Alzata",D:"Difesa"}[de.skill],pe=de.clean?"pulita":de.grade==="#"?"perfetta":de.grade==="+"?de.early?"in anticipo":"in ritardo":de.early?"troppo presto":"troppo tardi",ce=$.zoneOn?"In trance":$.tags.at(-1);N.say(de.grade,ce&&!$.zoneOn?ce:`${oe} ${de.grade}`,`+${ri($.pts)}${de.kmh?` \xB7 ${de.kmh} km/h`:""}${$.same&&!ce?" \xB7 colpo gi\xE0 letto":de.grade==="#"?de.clean?" \xB7 palla pulita":"":` \xB7 ${pe}`}`,ce?1.6:1.1),v={t:0,x:parseFloat(N.x||innerWidth/2),y:parseFloat(N.y||innerHeight/2),c:Is[de.grade],g:de.grade==="#"?1:.4},$.zoneOn&&(_e("zt").textContent="In trance",E(_e("zt"),"on")),document.body.classList.toggle("zone",!!q.zone),Nt[q.cat].goals.forEach((ue,we)=>{!I[we]&&ue.v(q)>=ue.n&&!ue.t.includes("%")&&(I[we]=!0,_e("toast").innerHTML=`<b>Obiettivo centrato</b> ${ue.t}`,E(_e("toast"),"on"))})},point(q,$){A(),f=q.pts,E(_e("pts"),"hit"),N.say("#","Punto!",$.back?`+${ri($.pts)} \xB7 pallone recuperato`:q.balls<3?`+${ri($.pts)} \xB7 ${$.left===1?"ancora uno":"ancora "+$.left} e recuperi un pallone`:`+${ri($.pts)}`,1.9)},tape(){N.say("-","Nastro!","la palla rallenta",.9)},miss(q){N.say("=",q,"")},ground(q){A(),document.body.classList.remove("zone");let $=q.code.at(-1);b($),N.say("=",_e("judge").querySelector("strong")?.textContent||"Palla a terra",q.balls?`Palla a terra \xB7 ${q.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},at(q,$){N.x=q,N.y=$},marker:C,stick(q,$){let de=_e("stick");if(de.style.opacity=q?1:0,!q)return;de.style.transform=`translate(${q[0]}px,${q[1]}px)`;let oe=$[0]-q[0],pe=$[1]-q[1],ce=Math.max(1,Math.hypot(oe,pe)/44);de.firstElementChild.style.transform=`translate(${oe/ce}px,${pe/ce}px)`},end(q,$){V(q,$)},ready(){_e("go").disabled=!1,_e("go").textContent="Scendi in campo",N.intro()},fail(q){Me(),_e("go").textContent=q},menu(q){document.body.className="menu",_e("resume").hidden=!q,_e("go").classList.toggle("ghost",q),_e("go").textContent=q?"Ricomincia":"Scendi in campo",Z(),q||z()}},B=null;_e("elogo").innerHTML=`<svg viewBox="${pn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${pn.word}"/><path fill="#3dffa0" d="${pn.mark+pn.ball}"/></svg>`;function V(q,$){let de=Z0(q);B={r:q,R:de},document.body.className="end";let oe=n.bestRally-q.bestRally,pe=Nt[q.cat].goals.map((ue,we)=>({g:ue,i:we,ok:n.goals[q.cat][we],v:ue.v(q)})),ce=pe.filter(ue=>!ue.ok).sort((ue,we)=>we.v/we.g.n-ue.v/ue.g.n)[0];_e("ehead").innerHTML=$.promo?`Promosso in ${$.promo}`:op(de.vote),_e("ehead").className=$.promo?"promo":"",_e("evote").textContent=String(de.vote).replace(".",","),_e("ecat").textContent=[Nt[q.cat].name,J(q)].filter(Boolean).join(" \xB7 "),_e("epts").innerHTML=`<b>${ri(q.pts)}</b> punti${$.record?" <em>record</em>":""}`,_e("erally").innerHTML=`<b>${q.bestRally}</b> tocchi di fila${$.rallyRecord?" <em>record</em>":""}`,_e("etop").innerHTML=`<b>${q.top}</b> km/h`,_e("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+de.rows.map(ue=>`<tr><th>${ue.name}</th><td>${ue.n}</td><td class="g">${ue.h}</td><td>${ue.err}</td><td>${ue.pos}</td><td>${ue.eff}</td></tr>`).join(""),_e("ecode").innerHTML=q.code.slice(-36).map(ue=>`<b class="${tg[ue[1]]}">${ue}</b>`).join(""),_e("egoals").innerHTML=pe.map(ue=>`<li class="${ue.ok?"ok":""}"><span>${ue.g.t}</span><i>${ue.ok?"fatto":`${ri(Math.min(ue.v,ue.g.n))} su ${ri(ue.g.n)}`}</i></li>`).join(""),_e("enext").textContent=$.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":$.stars.length?`${xi[$.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:oe>0&&oe<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${oe===1?"un tocco":oe+" tocchi"}.`:ce?`Per salire di categoria manca: ${ce.g.t}.`:"",_e("ecard").hidden=!0,_e("share").textContent="Condividi il tabellino"}let J=q=>[q.mode?ph[q.mode].name:"",q.place!=="palestra"?ig.find($=>$.id===q.place)?.name:""].filter(Boolean).join(" \xB7 "),j=()=>{let{r:q,R:$}=B;return`${By} ${Nt[q.cat].name}${J(q)?", "+J(q):""}, voto ${String($.vote).replace(".",",")}
${ri(q.pts)} punti, scambio di ${q.bestRally} tocchi
${q.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${eg}/`};function ne(){let{r:q,R:$}=B,de=document.createElement("canvas");de.width=1080,de.height=1350;let oe=de.getContext("2d"),pe="italic 900 ",ce='"Sofia Extra",sans-serif',ue='"Sofia Text",sans-serif',we=oe.createLinearGradient(0,0,500,1350);we.addColorStop(0,"#23184f"),we.addColorStop(.45,"#0d0c18"),we.addColorStop(1,"#07080c"),oe.fillStyle=we,oe.fillRect(0,0,1080,1350);let Ke=oe.createRadialGradient(860,240,0,860,240,560);Ke.addColorStop(0,"#6d4cff88"),Ke.addColorStop(1,"#6d4cff00"),oe.fillStyle=Ke,oe.fillRect(0,0,1080,900);let Qe=(Ye,it,k,kt,bn="#fff",St="left")=>{oe.font=kt,oe.fillStyle=bn,oe.textAlign=St,oe.fillText(Ye,it,k)};oe.save(),oe.translate(66,62),oe.scale(.352,.352),oe.translate(-pn.box[0],-pn.box[1]),oe.fillStyle="#fff",oe.fill(new Path2D(pn.word),"evenodd"),oe.fillStyle="#3dffa0",oe.fill(new Path2D(pn.mark+pn.ball)),oe.restore(),Qe(Nt[q.cat].name,1008,398,"700 42px "+ue,"#b9a8ff","right"),Qe(String($.vote).replace(".",","),1008,250,pe+"270px "+ce,"#3dffa0","right"),Qe(op($.vote),1008,340,"700 42px "+ue,"#fff","right"),Qe(ri(q.pts),72,520,pe+"190px "+ce),Qe(`punti \xB7 scambio di ${q.bestRally} tocchi \xB7 ${q.top} km/h`,76,578,"700 42px "+ue,"#d9d6ea"),J(q)&&Qe(J(q),76,630,"700 36px "+ue,"#b9a8ff");let nt=690;["Tot","#","Err","Pos%","Eff%"].forEach((Ye,it)=>Qe(Ye,482+it*127,nt,"700 36px "+ue,"#a9a4c4","right"));for(let Ye of $.rows)nt+=86,oe.fillStyle="#ffffff14",oe.fillRect(72,nt-62,936,74),Qe(Ye.name,92,nt-10,"700 46px "+ue),[Ye.n,Ye.h,Ye.err,Ye.pos,Ye.eff].forEach((it,k)=>Qe(String(it),482+k*127,nt-8,pe+"60px "+ce,k===1?"#3dffa0":"#fff","right"));return nt=1040,q.code.slice(-24).forEach((Ye,it)=>Qe(Ye,72+it%12*79,nt+Math.floor(it/12)*78,pe+"58px "+ce,Is[Ye[1]])),Qe("La prossima \xE8 tua?",72,1242,pe+"84px "+ce),Qe(eg,76,1300,"700 38px "+ue,"#b9a8ff"),de}_e("share").onclick=async()=>{let q=ne(),$=await new Promise(pe=>q.toBlob(pe,"image/png")),de=new File([$],"tabellino.png",{type:"image/png"});if(lp&&navigator.canShare?.({files:[de]}))try{await navigator.share({files:[de],text:j()});return}catch(pe){if(pe.name==="AbortError")return}let oe=!1;try{await navigator.clipboard.writeText(j()),oe=!0}catch{}_e("ecard").src=q.toDataURL("image/png"),_e("ecard").hidden=!1,_e("share").textContent=oe?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",_e("ecard").scrollIntoView({block:"center",behavior:"smooth"})},_e("again").onclick=e,_e("tomenu").onclick=()=>N.menu(!1);let re=n.sel,Q=!1;function K(){let q=Nt[re],$=re<=n.cat;_e("cgoals").innerHTML=q.goals.map((de,oe)=>`<li class="${n.goals[re][oe]?"ok":""}">${de.t}</li>`).join(""),_e("cnote").textContent=$?re===n.cat?re<Nt.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${Nt[re+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${Nt[re-1].name}.`}function Z(){re=n.sel,_e("cats").innerHTML=Nt.map((oe,pe)=>`<button data-c="${pe}" aria-pressed="${pe===re}" class="${pe>n.cat?"lk":pe<n.cat?"dn":""}">${oe.name}</button>`).join(""),K(),_e("cats").querySelectorAll("button").forEach(oe=>oe.onclick=()=>{re=+oe.dataset.c,re<=n.cat&&(n.sel=re,s()),_e("cats").querySelectorAll("button").forEach(pe=>pe.setAttribute("aria-pressed",pe===oe)),K()});let q=_e("cats").querySelector("[aria-pressed=true]");q&&(_e("cats").scrollLeft=q.offsetLeft-_e("cats").clientWidth/2+q.offsetWidth/2);let $={sc:n.place,bl:n.ball},de=(oe,pe)=>`<button class="card ${pe}${$[pe]===oe.id&&oe.on?" on":""}" ${oe.on?`data-id="${oe.id}" aria-pressed="${$[pe]===oe.id}"`:"disabled"}>${oe.img?`<img src="${oe.img}" alt="" loading="lazy">`:pe==="sc"?Hy(oe.beach):`<span class="ph">${ng}</span>`}<div><b>${oe.name}</b><small>${oe.sub}${oe.tag?`<br>${oe.tag}`:""}</small></div>${oe.on?"":"<em>In arrivo</em>"}</button>`;_e("scenes").innerHTML=ig.map(oe=>de(oe,"sc")).join(""),_e("balls").innerHTML=Gy.map(oe=>de(oe,"bl")).join(""),_e("modes").innerHTML=ph.map((oe,pe)=>`<button data-id="${pe}" aria-pressed="${n.mode===pe}"><b>${oe.name}${oe.k>1?` <i>punti \xD7${String(oe.k).replace(".",",")}</i>`:""}</b><small>${oe.sub}</small></button>`).join("");for(let[oe,pe]of[["scenes","place"],["balls","ball"],["modes","mode"]])_e(oe).querySelectorAll("[data-id]").forEach(ce=>ce.onclick=async()=>{if(Q||ce.getAttribute("aria-pressed")==="true")return;Q=!0;let ue=_e("go"),we=ue.textContent,Ke=_e("scenes").scrollLeft,Qe=_e("balls").scrollLeft;ce.classList.add("ld"),ue.disabled=!0,ue.textContent="Preparo la sala\u2026",pe==="ball"&&(ue.textContent="Gonfio il pallone\u2026"),pe==="mode"&&(ue.textContent="Monto la rete\u2026");let nt=!0;await new Promise(Ye=>setTimeout(Ye,30));try{await o(pe,pe==="mode"?+ce.dataset.id:ce.dataset.id)}catch{nt=!1}Q=!1,ue.disabled=!1,ue.textContent=we,_e("resume").hidden||(_e("resume").hidden=!0,ue.classList.remove("ghost"),ue.textContent="Scendi in campo"),Z(),_e("scenes").scrollLeft=Ke,_e("balls").scrollLeft=Qe,nt||(ue.textContent="Non si carica, riprova")});_e("shots").innerHTML=Object.entries(xi).map(([oe,pe])=>{let ce=n.shots[oe]||0,ue=dh(ce),we=$0[Math.min(2,ue)],Ke=ue>=3?1:ce/we;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${ky[oe]}"/></svg><div><b>${pe.name}</b><small>${lp?pe.how:pe.key}</small><span class="st" style="--p:${Ke}">${ue>=3?`${ce} #, padronanza completa`:`${ce} su ${we} #`}<i>${"\u2605".repeat(ue)}${"\u2606".repeat(3-ue)}</i></span></div></div>`}).join(""),_e("tot").innerHTML=n.runs?`Record <b>${ri(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${ri(n.total)}</b>`:""}_e("go").onclick=e,_e("resume").onclick=t,_e("esc").onclick=i,_e("vol").value=n.vol,_e("vol").oninput=q=>r(+q.target.value);for(let[q,$]of Object.entries(a))_e(q).onclick=de=>{de.currentTarget.textContent=$()};let[ee,G]=pn.c;_e("logo").innerHTML=`<svg viewBox="${pn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${pn.word}"/><g clip-path="url(#lc)"><path d="${pn.cut}"/></g><path d="${pn.leg}"/></g><path class="x" d="${pn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${pn.ball}"/></svg>`;let Y=_e("logo"),ae=Y.querySelector(".w"),me=Y.querySelector("rect"),he=ae.children[1],T=ae.children[2],R=Y.querySelector(".x"),O=Y.querySelector("circle"),_=Y.querySelector(".b"),S=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ee,G]],L=.72,w=q=>{let $=Sa(q,0,.99999)*(S.length-1),de=Math.floor($),oe=$-de,pe=ce=>S[Sa(ce,0,S.length-1)];return[0,1].map(ce=>{let ue=pe(de-1)[ce],we=pe(de)[ce],Ke=pe(de+1)[ce],Qe=pe(de+2)[ce];return .5*(2*we+(Ke-ue)*oe+(2*ue-5*we+4*Ke-Qe)*oe*oe+(3*we-ue-3*Ke+Qe)*oe*oe*oe)})};function P(q){let $=q<L,de=Sa(q/L,0,1),oe=1/(1+11*(1-de)),pe=((oe-1/12)/(11/12))**.62,[ce,ue]=$?w(pe):[ee,G],we=q-L,Ke=(kt,bn)=>$?0:Math.exp(-we*bn)*Math.sin(we*kt),Qe=58*Ke(19,5.6),nt=$?0:.15*Math.exp(-we*7)*Math.cos(we*19),Ye=Ke(23,6.5);_.setAttribute("transform",`translate(${ce+.31*Qe} ${ue+.95*Qe}) rotate(70) scale(${oe*(1-nt)} ${oe*(1+nt*.7)}) rotate(${-70+($?-560*(1-pe):0)}) translate(${-ee} ${-G})`),O.setAttribute("transform",`translate(${ce} ${ue}) scale(${oe})`),O.style.display=$?"":"none",T.style.display=$?"":"none",me.setAttribute("x",$?ce:1600),he.style.display=$?"":"none",ae.setAttribute("transform",`translate(${22*Ye} ${15*Ye})`);let it=Sa(we/.13,0,1),k=(1-it)**2;return R.style.opacity=$?0:Math.min(1,it*4),R.setAttribute("transform",`translate(${70*k+.31*Qe*.35} ${-250*k+.95*Qe*.35})`),q<L+1.15}let F=matchMedia("(prefers-reduced-motion: reduce)").matches,H=0;function z(q=.26){let $=++H;return new Promise(de=>{if(F){P(9),de();return}let oe=-q,pe=0;P(0);let ce=ue=>{if($!==H){de();return}oe+=pe?Math.min(1/30,(ue-pe)/1e3):0,pe=ue,P(Math.max(0,oe))?requestAnimationFrame(ce):(P(9),de())};requestAnimationFrame(ce)})}let X=_e("intro"),W=X.firstElementChild,te=Y.firstElementChild,ve=!0;W.append(te),P(0),N.busy=!1;let xe=()=>new Promise(requestAnimationFrame),Se=q=>new Promise($=>setTimeout($,q));function Me(){ve&&(ve=!1,N.busy=!1,H++,P(9),Y.append(te),X.remove())}N.intro=async()=>{let q=0,$=performance.now(),de=$;for(;q<4&&$-de<4e3;){let ce=await xe();q=ce-$<70?q+1:0,$=ce}if(!ve||(X.classList.add("on"),N.busy=!0,await z(.35),!ve)||(await Se(F?500:380),!ve))return;let oe=W.getBoundingClientRect(),pe=Y.getBoundingClientRect();X.classList.add("up"),F||await W.animate([{transform:"none"},{transform:`translate(${pe.left-oe.left}px,${pe.top-oe.top}px) scale(${pe.width/oe.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),Me()};for(let q of["pointerdown","keydown"])addEventListener(q,$=>{ve&&X.classList.contains("on")&&($.stopImmediatePropagation(),$.preventDefault(),Me())},!0);let Pe=0;_e("logo").addEventListener("pointerdown",()=>{Pe=setTimeout(()=>{n.cat=Nt.length-1,s(),Z()},3e3)});for(let q of["pointerup","pointerleave","pointercancel"])_e("logo").addEventListener(q,()=>clearTimeout(Pe));return N.logoAt=P,Z(),N}var Wy=n=>document.getElementById(n),ze=(n=0,e=0,t=0)=>new D(n,e,t),La=9.81,ol=1.78,qy=1.66,Nn=7.5,Fn=new th({antialias:!0,powerPreference:"high-performance"});Fn.outputColorSpace=Xt;Fn.toneMapping=Oc;Fn.toneMappingExposure=1.05;Fn.shadowMap.enabled=!0;Fn.shadowMap.type=Ec;document.body.prepend(Fn.domElement);var _t=new Tr;_t.background=new Le("#3a4048");_t.fog=new go("#a9a59c",20,90);var Ot=new $t(70,1,.03,160);Ot.position.set(0,qy,0);Ot.rotation.order="YXZ";_t.add(Ot);var zi=!0,We=E0(Fn,_t,Ot),Gs=()=>We.resize(zi),ll=n=>We.render(n);addEventListener("resize",Gs);Gs();var Uh=n=>(n.layers.enable(1),_t.add(n),n);function fl(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new yo(r);return i&&(a.colorSpace=Xt),a.anisotropy=8,a}var ag=7,hr=()=>(ag=ag*16807%2147483647)/2147483647;{let n=new Tr;n.background=new Le("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new He(new Pt(a,s),new Hn({color:new Le(l).multiplyScalar(o),side:It}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),_t.environment=new ga(Fn).fromScene(n,.03).texture,_t.environmentIntensity=.62}Uh(new Po("#dfe8ff","#6b4a30",.75));var zn=new la("#fff3e2",2.3);zn.position.set(-3.5,9,-1);zn.target.position.set(0,0,-3.6);zn.castShadow=!0;zn.shadow.mapSize.set(2048,2048);zn.shadow.bias=-4e-4;zn.shadow.normalBias=.02;Object.assign(zn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});zn.shadow.radius=4;Uh(zn);_t.add(zn.target);var Ah=new la("#ffdcae",1.5);Ah.position.set(-9,8,-10);Uh(Ah);var ml=new la("#fff4e6",1.25);ml.position.set(2,4,6);ml.target.position.set(0,1,-6);Uh(ml);_t.add(ml.target);var Nh=new on;_t.add(Nh);var Ag=R0(Nh,fl,hr),Eh=U0(_t,fl),Ra=C0(_t,fl),fh={};function Eg(n){if(fh[n])return fh[n];let e=[];_t.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==_t;)s=s.parent;s!==Nh&&s!==Eh.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new ss(256,{type:_n}),i=new as(.1,120,t);i.position.set(0,1.7,-3.5),_t.add(i),i.update(Fn,_t),_t.remove(i);let r=new ga(Fn);fh[n]=r.fromCubemap(t.texture).texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return fh[n]}var xp="palestra";async function Ch(n){let e=D0[n]?n:null,t=e?await Eh.load(e,Fn):null;xp=e||"palestra",Nh.visible=!e,Eh.group.visible=!!e,We.place(t),Ra.black=e==="fiume",zn.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),zn.color.set(e==="arena"?"#f3f5ff":e?"#fff8ee":"#fff3e2"),zn.intensity=e?1.75:2.3,Ah.intensity=e?1.15:1.5,Ah.color.set(e?"#fff0dc":"#ffdcae"),ml.intensity=e?.95:1.25,_t.environment=Eg(xp),_t.environmentIntensity=e?1.1:1.25;{let i=t?.box;tn.space=i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null}}_t.environment=Eg("palestra");_t.environmentIntensity=1.25;var Cg=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Wt=.105,Te=new He(new Ri(Wt,24,16),new pt({color:"#e8a623",roughness:.46})),cp=null;async function Rh(n="v200w"){if(n===cp)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=12`).then(f=>{if(!f.ok)throw new Error("pallone");return f.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(f,m)=>new m(e.slice(r+i[f][0],r+i[f][0]+i[f][1])),s=async(f,m)=>{let v=new jt(await createImageBitmap(new Blob([a(f,Uint8Array)],{type:"image/webp"})));return v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=Xt),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new dt;h.setAttribute("position",new at(a("pos",Float32Array),3)),h.setAttribute("normal",new at(a("nor",Float32Array),3)),h.setAttribute("uv",new at(a("uv",Float32Array),2)),h.setIndex(new at(a("idx",Uint16Array),1));let u=cp&&[Te.geometry,Te.material];cp=n,Te.geometry=h,Te.material=Cg(new pt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new fe(1.5,-1.5):new fe(1,-1),roughness:1,envMapIntensity:1}));let d=new dt;d.setAttribute("position",new at(a("gp",Float32Array),3)),d.setAttribute("color",new at(a("gc",Float32Array),3)),d.setIndex(new at(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let f of _p)f.geometry=d,f.material.map=null,f.material.color.set("#fff"),f.material.vertexColors=!0,f.material.roughness=.6,f.material.needsUpdate=!0;if(u){u[0].dispose();for(let f of["map","normalMap","roughnessMap"])u[1][f]?.dispose();u[1].dispose()}}Te.castShadow=!0;_t.add(Te);var Vr={v:0,dir:ze(0,0,1)},sg=new Ae,hp=new Ae,og=new Ge;Te.matrixAutoUpdate=!1;function Rg(){if(Te.updateMatrix(),Vr.v>.004){og.setFromUnitVectors(ze(0,0,1),Vr.dir);let n=Vr.v;hp.makeRotationFromQuaternion(og),sg.makeScale(1+n*.45,1+n*.45,1-n).premultiply(hp).multiply(hp.clone().invert());let e=Te.position.clone();Te.matrix.setPosition(0,0,0).premultiply(sg).setPosition(e.x,e.y,e.z)}}var Xy=new Ri(Wt,22,14),_p=Array.from({length:16},(n,e)=>{let t=new He(Xy,Te.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,_t.add(t),t}),xh=ze();function jy(n){let e=zi&&n>9.5&&Je==="play"&&Zt<=0&&jn<=0;_p.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/_p.length;t.position.copy(Te.position).addScaledVector(xh,-r*Math.min(.046-.016*Br,vt)),t.quaternion.copy(Te.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Br)*Math.min(1,(n-9.5)/3)})}var Lh=new He(new Pt(.5,.5),new Hn({map:fl(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Lh.rotation.x=-Math.PI/2;_t.add(Lh);var Hs=new on;Hs.position.set(0,0,-Nn);_t.add(Hs);var xt=null,st=null,Ws=new on;Ws.rotation.y=Math.PI;_t.add(Ws);async function Yy(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new oa,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=12").then(_l),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=Xt,l.anisotropy=8;xt=new Wo(Hs,t,ol),Hs.updateMatrixWorld(!0),st=new Wo(Ws,t,ol,{lu:Ea,lf:Ph,half:.18}),Ws.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new pt({map:r,roughness:.62}),"skin"),s(new pt({map:a,roughness:.82,side:It}),"cloth"),s(new pt({map:a,roughness:.76,side:It}),"cloth"),new pt({color:"#ecebe6",roughness:.5}),new pt({color:"#131c3c",roughness:.9})];o.forEach(Cg),t.groups.forEach((l,c)=>{let h=new dt,u=l.count,d=(C,E)=>new at(new Float32Array(i,l[C],u*E),E);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new at(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new at(new Uint32Array(i,l.idx,l.ni),1));let f=new er(h,o[c]);f.bind(xt.skeleton,new Ae),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,xt.root.add(f);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,p=v?l.ni:u,g=[],y=C=>{let E=m[C*4];return E>=3&&E<=13};for(let C=0;C<p;C+=3){let E=v?v[C]:C,A=v?v[C+1]:C+1,b=v?v[C+2]:C+2;!y(E)&&!y(A)&&!y(b)&&g.push(E,A,b)}let x=h.clone();x.setIndex(g);let M=new er(x,o[c]);M.bind(st.skeleton,new Ae),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,st.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var Up=new on;_t.add(Up);var lg=ze(0,1,0),Zy=ze(1,0,0),Ea=.296,Ph=.258,mh=new Ge,cl=[];function $y(n){let i=.636-(Ea+Ph),r=s=>s>=.636?s-i:s>=.334?Ea+(s-.334)*Ph/(.636-.334):s*Ea/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function Jy(){let n=$y(await y0(new URL("./arm/",location.href).href)),e=fl(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=hr()*i,o=r*(.25+hr()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+hr()*.7})`,t.lineWidth=1+hr()*3.2;let c=l*2.1-26,h=50+hr()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${hr()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(hr()*i,hr()*r,1,3)},!0);for(let t of[-1,1]){let i=new sn,r=new sn,a=new sn;i.add(r),r.position.y=Ea,r.add(a),a.position.y=Ph;let s={vmA:{value:new fe},vmP:{value:new D(1,.5,1)},vmR:{value:new De},vmE:{value:ze()},vmS:{value:ze()},vmC:{value:.72}},o=We.viewmodel(M0(n),s),l=new er(_0(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Up.add(l),l.add(i);let c=x0(a),h=S0(n,t,i,r,a,l,c),u=Ky(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new fe(y,g)),f=new ra(d,48),m=f.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),C=Math.atan2(M,y),E=1+.03*Math.sin(5*C+x*38)*mt(x,-.03,.12)+.018*Math.sin(9*C-x*60)*mt(x,-.02,.1);m.setXYZ(g,y*E,x,M*E*.96)}f.computeVertexNormals();let v=We.viewmodel(new pt({map:e,roughness:.82,side:It}),s,!0),p=new He(f,v);p.layers.enable(1),p.frustumCulled=!1,p.castShadow=!0,i.add(p),cl.push({sign:t,meshes:[l,p],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:ze(),elbow:ze(),wrist:ze(),tip:ze()})}We.rig=cl}function mt(n,e,t){return Et.smoothstep(n,e,t)}function Ky(n,e,t){let i=n.skeleton,r=i.bones.length,a=new sn,s=[0,1,2].map(()=>new sn);a.position.y=Ea,e.add(a);for(let p of s)t.add(p);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(p=>p.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,f=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let p=0;p<u.count;p++){let g=u.getY(p);if(g>=m[3]){for(let b=0;b<4;b++)d.getComponent(p,b)===1&&d.setComponent(p,b,r+3);continue}let y=(g-Ea)/.085,x=mt(-y,0,1),M=mt(y,0,1),C=0;for(;C<2&&g>m[C+1];)C++;let E=mt(g,m[C],m[C+1]),A=[[0,x],[r,1-x-M],[v[C],M*(1-E)],[v[C+1],M*E]];d.setXYZW(p,...A.map(b=>b[0])),f.setXYZW(p,...A.map(b=>b[1]))}return n.bind(new Ci(l,c),new Ae),{mid:a,tw:s}}var Fh=new He(new Ri(.115,20,14),new Hn({colorWrite:!1,depthWrite:!1}));Fh.castShadow=!0;Fh.scale.set(.85,1.15,1);_t.add(Fh);var al=0,_i=ze(),Zn=n=>n.set(-n.x,n.y,-n.z);function Qy(n,e){let t=new Jt().setFromQuaternion(n.W[2],"YXZ");return Zn(e.set(0,(.094-.034*al)*ol,(.07+.034*al)*ol).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var ba=ze(),Ds=ze(),Us=ze(),gh=ze(),cg=ze(),Ko=ze(),Ur=ze(),lr=ze(),Qo=new Ge,hg=new Ge,ug=new Ae,up=new Ge,vh=new Ge,ex=ze();function tx(){let n=st.side.L.arm,e=st.side.R.arm;for(let t of cl){let i=t.sign<0?n:e;Us.copy(i.shoulder),ba.copy(i.elbow),Ds.copy(i.wrist),i.jolt&&(ba.y+=i.jolt*.55,Ds.y+=i.jolt),Zn(Us),Zn(ba),Zn(Ds),Us.y+=Cn,ba.y+=Cn,Ds.y+=Cn,t.shoulder.copy(Us),t.elbow.copy(ba),t.wrist.copy(Ds),t.tip.copy(i.wrist).addScaledVector(i.g,.15),Zn(t.tip),t.tip.y+=Cn,Ur.copy(i.g),lr.copy(i.n).negate(),Zn(Ur),Zn(lr),lr.addScaledVector(Ur,-lr.dot(Ur)).normalize(),Ko.crossVectors(Ur,lr),Qo.setFromRotationMatrix(ug.makeBasis(Ko,Ur,lr)),gh.subVectors(Ds,ba).normalize(),cg.subVectors(ba,Us).normalize(),Ur.copy(lg).applyQuaternion(Qo),hg.setFromUnitVectors(Ur,gh).multiply(Qo),t.arc.update(gh,Qo),lr.copy(i.h),Zn(lr);let r=(s,o)=>(Ko.crossVectors(lr,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(ug.makeBasis(Ko,s,ex.crossVectors(Ko,s))));r(cg,up),r(gh,vh),t.clavicle.position.copy(Us),t.clavicle.quaternion.copy(up),t.hinge.quaternion.copy(up).invert().multiply(vh),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),mh.copy(vh).invert().multiply(hg);let a=2*Math.atan2(mh.y,mh.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(lg,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(vh).invert().multiply(Qo);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(mh.setFromAxisAngle(Zy,-o*(c?1:.55))))}}}var ht=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],Mp=1,Sp=0,_h=.07,Je="menu",ot=0,vt=0,tt=1.5,nn=ze(),Yt=ze(),yt=ze(),fn=!1,qs=0,Np=0;var hl=0,Aa=0,zr=0,nx=0,dp=0,pp=0,Zt=0,Ln=0,Rn=0,Jn=0,$n=0,jn=0,il=0,bp=0,dr=0,Lg=0,Mh=0,wp=0,wa=9,Pg=ze(),Ig=ze(),Or=null,Mi=null,Tp=0,zt={act:"set",t:9,id:"h0"},ft={act:"dig",t:9,id:"m0"},Sh=()=>st.mover,Ft=K0(),Tt=sp(Ft.sel),Ni="drive",Oi="drive",zh=1,ul=1,Br=0,Ap=0,Bs=null,ks=null,Gr=!1,mn=ze(0,-La,0),Fp=()=>H0(Tt.cat),ix=()=>Et.lerp(1.3,.72,Fp()),Ep=()=>Math.min(1,Tt.rally/45),rx=(n,e)=>e?(n==="set"?.2:.13)*Et.lerp(1,.78,Math.max(Fp(),Ep()*.7))*(1-.38*Math.min(1,Tt.rally/80)):(n==="set"?.078:.058)*ix()*(1-.28*Ep()),Yn=.415,dl=.5*La*Yn*Yn,dg=n=>Math.abs(n)<Yn?dl*(1-(n/Yn)**2):0,Dg=0,Cn=0,Nr=0,ai=null,Bi=null,Ht=0,pg=(n,e,t)=>Ht?Math.max(n.act==="spike"?dg(n.t):0,e==="spike"&&t<Yn?dg(t):0):0,fg=(n,e,t,i)=>{if(!Ht)return n;let r=t==="spike"?mt(i,Yn+.42,Yn+.16)*mt(i,Yn-.1,Yn+.1):0,a=e.act==="spike"?mt(e.t,Yn-.04,Yn+.07)*mt(e.t,Yn+.42,Yn+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Ug=()=>{if(Ht<2||Te.position.z>xa)return!1;let n=Ot.position,e=(xa-n.z)/(Te.position.z-n.z);return n.y+(Te.position.y-n.y)*e<Rs},Oh=()=>{let n=(xa-nn.z)/yt.z;return n>0&&n<tt?{k:n,h:nn.y+yt.y*n+.5*mn.y*n*n-Rs-Wt}:null},Vs=(n,e)=>rx(n,e)*(Ht>1&&n==="dig"?1.35:1);function Ih(n,e){let t=Oh();if(!t||!e&&t.h>=n)return;let i=n-t.h;mn.y-=2*i/(t.k*(tt-t.k)),yt.copy(Yt).sub(nn).divideScalar(tt).addScaledVector(mn,-.5*tt)}function zp(n,e){n.act=e,n.t=0,n.id="c"+ ++Tp,sx(n===ft?"me":"him")}var Fi=(n,e)=>n+Math.random()*(e-n),Pn=Et.clamp,ax={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Ng=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],Op=Ng[0],Si={me:[0,0],him:[0,0]},bi=[0,0],bh=9;function sx(n){let[e,t,i]=Op[n],r=Si[n];if(!(n==="me"&&bh<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=Fi(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Dh=()=>{let n=Math.max(3,Nn-Rn-$n);xt.faceT=Math.atan2(-Jn-Ln,n),st.faceT=Math.atan2(-Ln-Jn,n)};function ox(n){bh+=n;let e=Je==="play"&&ht[ot].who==="me",t=Je==="play"&&ht[ot].who==="him",i=1-Math.exp(-n*4.5);if(bi[0]||bi[1]){bh=0;let[r,a,s]=Op.me,o=Si.me;o[0]=Pn(o[0]-bi[0]*2.1*n,-r,r),o[1]=Pn(o[1]+bi[1]*2.1*n,a,s)}!e&&(ft.t>(Ht&&ft.act==="spike"?.46:.28)||bh<.1)&&(Jn+=(Si.me[0]-Jn)*i,$n+=(Si.me[1]-$n)*i),!t&&zt.t>(Ht&&zt.act==="spike"?.46:.28)&&Je==="play"&&(Ln+=(Si.him[0]-Ln)*i,Rn+=(Si.him[1]-Rn)*i),Dh()}function yh(n,e,t,i){let[r,a,s]=ax[n];return[e+Fi(-r,r)*i,t+Fi(a,s)*i]}function Fg(n,e,t=1){ot=n,vt=0,fn=!1,In=null,ai=null;let i=ht[n],r=Math.min(1,qs/18),a=.7+.3*r;tt=Et.lerp(i.T,i.min,r)*t,nn.copy(e);let s=i.act==="dig"?i.who==="him"?Ni:Oi:null,o=s&&xi[s],l=s==="cut"?i.who==="him"?zh:ul:0;if(i.who==="me"?(o&&($n=Pn($n+o.near,-1.6,1.7),Jn=Pn(Jn+l*.62,-2.2,2.2)),[Jn,$n]=i.act==="dig"?yh("dig",Jn,$n,a):yh(i.act,...Si.me,a),Ht&&(i.act==="spike"?($n=Fi(1.95,2.2),Jn*=.75):i.act==="set"&&($n+=.45)),Dh(),Mi={act:i.act,p:st.predict(i.act,Jn,$n,Wt),r:Wt},Yt.copy(Zn(Mi.p.clone())),Ht&&i.act==="spike"&&(Yt.y+=dl)):([Ln,Rn]=i.act==="dig"?yh("dig",Ln,Rn,a):yh(i.act,...Si.him,a),o&&(Ln=Pn(Ln+(l?l*.95:hl*.55),-2.4,2.4),Rn=Pn(Rn+o.near,-1.8,1.8),hl=0),Ht&&(i.act==="spike"?(Rn=Fi(1.8,2.1),Ln*=.75):i.act==="set"&&(Rn+=.45)),Dh(),Yt.copy(xt.predict(i.act,Ln,Rn,Wt)),Or={act:i.act,p:Yt.clone(),r:Wt},Yt.z-=Nn,Ht&&i.act==="spike"&&(Yt.y+=dl),Bi&&Yt.set(Pn(Ln+Bi.s*Fi(1,1.5),-4.2,4.2),Wt,Math.min(-8.2,-Nn+Rn-Fi(.1,.9)))),i.act==="dig"&&(tt*=Pn(Math.hypot(Yt.x-nn.x,Yt.z-nn.z)/6.4,.85,1.3)*(i.who==="me"?Et.lerp(1.12,.84,Fp())*(1-.1*Ep()):1)/(o.speed||1)),i.act==="dig"&&i.who==="him"&&Sp&&(tt=Math.hypot(Yt.x-nn.x,Yt.z-nn.z)/(Sp*(o.speed||1))),o?.time&&(tt=o.time*Fi(.96,1.06)),mn.set(0,-La,0),o?(mn.y*=1+o.dip,mn.x=l*o.side,sl=o.spin,rl.set(-Math.sign(nn.z-Yt.z||1),0,0),l&&rl.set(rl.x*.55,-l*Math.sign(nn.z-Yt.z||1),0).normalize()):rl.set(1,.2,0).normalize(),yt.copy(Yt).sub(nn).divideScalar(tt).addScaledVector(mn,-.5*tt),Ht&&i.act==="dig"&&i.who==="me"&&(Ih(.05),Tt.cat>1&&Math.random()<.05)){Ih(-.02,!0);let c=Oh();c&&(ai={k:c.k,kind:"tape",his:!0})}Lg=dr,dr=Math.round(yt.length()*3.6),i.who==="me"&&i.act==="dig"&&!o.time&&dn.rush(tt),i.who==="him"&&i.act==="spike"&&(Oi=W0(Nt[Tt.cat].pool),ul=Math.random()<.5?-1:1),Dt.cue(i.who==="me"?i.label:"",i.who==="me"&&o&&Oi!=="drive"&&Tt.cat<4&&Ht<2?xi[Oi].name:"")}function mg(n){let e=tt-vt+(Zt>0?Zt:0),t=ot;for(;ht[t].who!==n;)t=(t+1)%6,e+=Et.lerp(ht[t].T,ht[t].min,Math.min(1,qs/18));return[ht[t].act,e]}function zg(n,e,t){if(n!=="set"){Fg((ot+1)%6,Te.position.clone(),t),Vr.v=n==="spike"?.24:.13,Vr.dir.copy(yt).normalize();return}Zt=_h,Mp=t,Pg.copy(Te.position),Ig.copy(Te.position).add(ze(0,.085,e==="me"?-.045:.045))}function Og(n,e){return e.copy(nn).addScaledVector(yt,n).addScaledVector(mn,.5*n*n)}function lx(){Ht=Ft.mode,Ra.mode=Ht,Op=Ng[Ht?1:0],st.run=xt.run=Ht>0,Bi=ai=null,qs=0,Tt=sp(Ft.sel,Ht,xp),Dt.play(Tt),Si.me=[0,Ht?-.4:0],Si.him=[0,Ht?-.4:0],Jn=$n=0,Je="dead",zr=.45,Bg()}var Ta=ze();function Bg(){ot=5,vt=0,tt=1,Zt=0,fn=!1,[Ln,Rn]=Si.him,Dh(),Or={act:"set",p:xt.predict("set",Ln,Rn,Wt),r:Wt},Ta.copy(Or.p),Ta.z-=Nn,xt.mover.cut(zt.act,zt.t,"set",1),Dt.cue("")}var cx=.8,In=null,pl=!1,Ca=0,kr=0,Bp=()=>{if(Je==="play"&&ht[ot].who==="me"&&ht[ot].act!=="spike"){Vp(.5);return}pl=!0,Ca=0},Bh=()=>{pl=!1,Ca=0};function kp(){if(!pl)return;let n=Ca;if(Bh(),ht[ot].act==="spike"){let e=xx();Vp(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function Vp(n=.65,e="drive",t=1){if(Je!=="play"||fn||In||Zt>0)return;let i=ht[ot];if(i.who!=="me")return;let r=vt-tt;if(r<-.45)return;let a=Math.abs(r)<=Vs(i.act,1);if(Ni=e,zh=t,!a){fn=!0,Dt.miss(r<0?"Troppo presto":"Troppo tardi"),dn.swing(),yt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),nn.copy(Te.position),Gp();return}if(r<-.01){In={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}kg(n,r)}function kg(n,e){let t=ht[ot],i=Math.abs(e),r=Vs(t.act,0),a=i<=r,s=a?"#":i<=r+(Vs(t.act,1)-r)*.6?"+":"-",o=fx(),l=xi[Ni];fn=!0,In=null,nx=a?1:0,qs++,Mi={act:t.act,p:Zn(Te.position.clone()),r:Wt},Mi.p.y-=Cn,zp(ft,t.act),Sh().cut(ft.act,0,ht[(ot+2)%6].act,2),Sh().off.fill(0,19),t.act!=="spike"&&Sh().off.fill(0,9),Th=1,st.snap=!0,Bs=t.act==="spike"?Ni:null,dn.hit(Bs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Pn(dr/60,.3,1):Bs==="tip"?.3:Bs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Bi=Ht&&t.act==="spike"&&a&&(["drive","topspin"].includes(Ni)&&n>=.9&&c||Ni==="cut"&&n>=.6&&c||l.time&&Tt.fast&&["drive","topspin"].includes(Tt.last.at(-2)))?{s:Ni==="cut"?px():Math.random()<.5?-1:1}:null,zg(t.act,"me",t.act==="spike"?(Sp=Et.lerp(8.2,18.2,n)*(a?1:.93),1):Et.lerp(.84,1.26,n)),Ht&&t.act==="spike"){let d=Oh();if(d){let f=Dg=d.h+(a?.12:-.04-.24*Pn((i-r)/(Vs(t.act,1)-r),0,1));f<-.13&&!Bi?ai={k:d.k,kind:"net"}:f<0&&!Bi?(Ih(-.02,!0),ai={k:d.k,kind:"tape"}):Ih(.03)}}if(t.act==="spike"){let d=l.time?0:n;vg(l.time?.16:Et.lerp(.32,1.15,d)*(a?1:.8),"spike",mt(d,.22,1)*(a?1:.85))}else t.act==="dig"?vg((a?1:.78)*Et.lerp(.6,1.05,n)*Pn(o/42,.8,1.15),"dig",.8*mt(o,38,64)):(Bt.y.v+=.22,Bt.pitch.v+=.35);if(ai?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act],u=X0(Tt,{skill:h,grade:s,clean:c,shot:Ni,p:n,kmh:dr,caught:o,his:Oi});Np=Tt.pts,a&&dn.note(Tt.hash-1),u.zoneOn&&(tn.zone=!0,Ap=0),u.zoneOff&&(tn.zone=!1),Dt.touch(Tt,u,{skill:h,grade:s,clean:c,shot:Ni,kmh:t.act==="spike"?dr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var wh=[{x:0,v:0},{x:0,v:0}],cr=new fe,gg=ze(),Cp=ze(),fp=ze(),Vg=ze(),Gg=0,Fr=0,Hg=!1,Rp=9;function vg(n,e,t=0){let i=e==="spike";jn=(i?.085:.075)*n,Mh=(i?.2:.17)*n,bp=(i?1.75:1.35)*n,il=(i?1.9:1.1)*n,wp=(i?1:.8)*n,wa=0,Cp.copy(Te.position),Vg.copy(yt),Rp=0,Hg=i,Fr=t,Gg=i?t**2.4:.45*t**2,Vr.v=(i?.4:.34)*n,i?(Bt.pitch.v-=6.4*n,Bt.roll.v+=3.2*n,Bt.yaw.v+=2.9*n,Bt.y.v-=1.3*n,Bt.z.v-=1.8*n,wh[1].v+=5*n):(Bt.y.v-=2.9*n,Bt.pitch.v-=4.2*n,Bt.roll.v+=Fi(-1.6,1.6),Bt.z.v+=2.1*n,wh[0].v-=6.5*n,wh[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function Gp(n){Bi=ai=null,Je="dead",zr=-.75,Zt=0,qs=0,mn.set(0,-La,0),tn.zone=!1;let e=Y0(Tt,n||{spike:"A",set:"E",dig:"D"}[ht[ot].act]);Dt.cue(""),Dt.ground(Tt),e||(Hp=!0)}function hx(){Bi=null,Je="dead",zr=-.95,Zt=0,yt.addScaledVector(mn,vt),yt.y=-yt.y*.55,yt.x*=.7,yt.z*=.7,mn.set(0,-La,0),dn.bounce(1),dn.crowd(1);let n=j0(Tt);Np=Tt.pts,Dt.cue(""),Dt.point(Tt,n)}function ux(){let n=ai;if(ai=null,Og(n.k,Te.position),n.kind==="net"){yt.set(yt.x*.1,-.4,(Te.position.z>xa,1*.55)),Te.position.z=xa+Wt*1.1,Te.position.y=Math.min(Te.position.y,Rs-.12),Ra.hit(Te.position,.34),dn.net(1),Dt.miss("In rete"),Gp("A");return}Ra.hit(Te.position,.13),dn.net(.45),Dt.tape(),nn.copy(Te.position),nn.y=Math.max(nn.y,Rs+Wt),vt=0,tt=Fi(.72,.86),mn.set(0,-La,0),yt.copy(Yt).sub(nn).divideScalar(tt).addScaledVector(mn,-.5*tt),sl*=.3,dr=Math.round(yt.length()*3.6)}var Hp=!1;function dx(){Hp=!1,Je="over",tn.zone=!1,tn.live=!1;let n=Q0(Ft,Tt);Dt.end(Tt,n),n.promo&&dn.fanfare()}var px=()=>zh,fx=()=>ht[ot].act==="dig"?dr:Lg;function yg(){let n=ht[ot];zp(zt,n.act),xt.mover.cut(n.act,0,ht[(ot+2)%6].act,2),ks=n.act==="spike"?Oi:null,dn.hit(ks==="tip"?"set":n.act,ks==="roll"?.45:ks==="cut"?.75:.92,!1),zg(n.act,"him")}var el=ze();function mx(n){let e=ht[ot],t=Je==="play"&&e.who==="me"&&!fn&&!In&&Zt<=0&&tt-vt<.8&&!Ug();t&&(We.toScreen(Yt,el),Dt.at(el.x,el.y)),Dt.marker(t?{x:el.x,y:el.y,left:tt-vt,win:Vs(e.act,0)}:null,n)}var gx=()=>Je!=="play",tl=ze(0,-9,0),xg=ze(),_g=ze(),mp=0,gp=ze(),rl=ze(1,.2,0).normalize(),nl=ze(),sl=3,vp=0,Th=0,Ns=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),Bt={y:Ns(4.2,.72),pitch:Ns(4.6,.7),roll:Ns(4,.72),yaw:Ns(4.4,.72),x:Ns(3.6,.8),z:Ns(3.4,.75)},Xn=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Wg(n,e){Bt.y.v-=.14*e,Bt.pitch.v-=.05*e,Bt.roll.v+=n*.06*e,dn.step(e,!0)}var Fs=(n,e,t,i)=>Math.sin(Aa*n*.09+i)*.6+Math.sin(Aa*e*.09+i*2.1)*.4;function vx(n,e,t,i){let r=Je==="play"&&ht[ot].who==="me"&&t==="spike"&&!fn&&Zt<=0;pl&&r&&!In&&(Ca=Math.min(1,Ca+e/cx));let a=r&&(pl||In)?mt(In?In.p:Ca,0,1):0;kr+=(a-kr)*(1-Math.exp(-e*(a>kr?14:9)));let s=kr*(1-mt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Mg(n,e,t,i){let r=mt(e,.4,.85)*mt(t,.35,.95),a=i?1:.4,s=Math.sin(Aa*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Aa*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Aa*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Aa*1.9+i+.5),n}function Sg(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=mt(t.t,0,.07)*(1-mt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function yx(n,e,t){if(e!=="spike"||!xi[Oi].time||t>.6)return n;let i=mt(.6-t,0,.28)*(Oi==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var bg=(n,e,t)=>n+Et.clamp(e-n,-9*t,14*t);function kh(n){let e=n;jn>0?(jn-=n,e=n*.03):Mh>0&&(Mh-=n,e=n*Et.lerp(1,.32,Pn(Mh/.17,0,1)));let t=(b,I)=>b&&I<.34?b==="tip"?.45:b==="roll"?.72:1:1;Aa+=e,zt.t+=e*t(ks,zt.t),ft.t+=e*t(Bs,ft.t);{let b=Tt.zone&&Je==="play"?1:0;Br+=(b-Br)*(1-Math.exp(-n*(b?2.2:5))),Br<.002&&(Br=0),Ag.zone=Eh.zone=We.zone=Br,b&&(Ap-=n)<=0&&(Ap=1.05,dn.heart())}if(Je==="play"&&Zt>0){Zt-=e;let b=1-Math.max(0,Zt)/_h;Te.position.lerpVectors(Pg,Ig,b*b),Te.position.y-=Math.sin(Math.min(1,b*2)*Math.PI)*.018,Zt<=0&&(sl=.8,Fg((ot+1)%6,Te.position.clone(),Mp),Mp=1)}else if(Je==="play"){vt+=e*(In?In.rate:1);let b=ht[ot],I=(b.act==="dig"?.045:.12)/Math.hypot(yt.x+mn.x*tt,yt.y+mn.y*tt,yt.z);Og(vt<=tt?vt:b.who==="me"?tt+I*(1-Math.exp((tt-vt)/I)):tt,gp),Te.position.copy(gp),ai&&vt>=ai.k?ux():(b.who==="me"&&!fn&&vt>tt&&(Mi.p.copy(Zn(gp.clone())),Mi.p.y-=Cn),In&&vt>=tt?(vt=tt,Te.position.copy(Yt),kg(In.p,In.err)):b.who==="him"&&vt>=tt?(Te.position.copy(Yt),Bi?hx():yg()):b.who==="me"&&!fn&&vt>tt+Vs(b.act,1)&&(fn=!0,zp(ft,b.act),ft.t=vt-tt,Dt.miss("Non l'hai toccata"),dn.swing(),nn.copy(Te.position),yt.addScaledVector(mn,vt),vt=0,Gp()))}else if(Je==="dead")if(zr+=e,zr<.45&&zr-e<=.45)yt.y-=La*e,Te.position.addScaledVector(yt,e),Te.position.y<Wt&&(Te.position.y=Wt,yt.y<-.6&&dn.bounce(Math.min(1,-yt.y/6)),yt.y*=-.62,yt.x*=.8,yt.z*=.8);else{if(Hp){dx();return}zr-e<.45&&(Dt.clear(),Bg()),vt+=e;let b=Math.min(1,vt/tt),I=b<.35?0:(b-.35)/.65;Te.position.set(Ta.x,Ta.y,Ta.z);let N=1.08;b<.35?Te.position.y=N:Te.position.y=N+(Ta.y-N)*I+4*.55*I*(1-I),Te.position.z+=.1*(1-I),b>=1&&(Je="play",Te.position.copy(Ta),sl=2,yg())}else Je==="menu"&&Te.position.set(0,1.05,-Nn+.32);Te.rotateOnWorldAxis(rl,e*sl),Vr.v*=Math.exp(-e*26),Rg(),xh.copy(yt),Je==="play"&&xh.addScaledVector(mn,vt),jy(xh.length()),Lh.position.set(Te.position.x,.006,Te.position.z),Lh.material.opacity=zi?0:Et.clamp(1-Te.position.y/4,.15,1),Ra.update(e),ox(e);let i="set",r=9,a="spike",s=9;if(Je==="play"){if([i,r]=mg("him"),[a,s]=mg("me"),ht[ot].who==="me"&&fn&&Zt>0)s=9;else if(ht[ot].who==="me"&&!fn){let b=a==="spike"?.035:.012;s<b&&(s=b*Math.exp((s-b)/b*.5))}}else Je==="dead"&&zr>=.45&&(r=tt-vt);if(Je==="play"&&Zt>0)if(ht[ot].who==="him"){let b=(ot+2)%6;i=ht[b].act,r=9}else a=ht[(ot+2)%6].act,s=9;xt.feet(e,zt.act,zt.t,zt.id,i,r,"n"+Tp+i+(Je==="dead"),Ln,Rn);{let b=pg(zt,i,r),I=pg(ft,a,s);Cn>.05&&I<=.05&&Wg(1,1.5),Nr>.05&&b<=.05&&dn.step(1,!1),Nr=b,Cn=I,Hs.position.y=Nr,Ws.position.y=Cn,xt.air=mt(Nr,.02,dl*.75),st.air=mt(Cn,.02,dl*.75)}nl.copy(Te.position),nl.z+=Nn,nl.y-=Nr;let o=Math.max(Or&&i===Or.act?Yd(i,0,r):0,zt.act&&zt.t<.2?1-mt(zt.t,zt.act==="set"?_h:0,zt.act==="set"?.18:.11):0);vp=bg(vp,o,e);let l=Or?{...Or,p:zt.t<.2&&Zt>0&&ht[ot].who==="him"?nl:Or.p}:null;xt.pose(fg(Sg(yx(Mg(xt.mover.update(e,zt.act,zt.t,i,r),zt.t,r,1.3),i,r),ks,zt,ul),zt,i,r),e,nl,l,vp);let c=Math.max(Mi&&a===Mi.act&&!fn?Yd(a,0,s):0,ft.t<.2?1-mt(ft.t,ft.act==="set"?_h:0,ft.act==="set"?.2:.11):0);Th=bg(Th,c,e),st.feet(e,ft.act,ft.t,ft.id,a,s,"m"+Tp+a+(Je==="dead"),Jn,$n);let h=Mg(Sh().update(e,ft.act,ft.t,a,s),ft.t,s,0),u=Zn(Te.position.clone());u.y-=Cn,vx(h,e,a,s),Sg(h,Bs,ft,zh),fg(h,ft,a,s),st.pose(h,e,u,Mi?{...Mi,p:Zt>0&&ht[ot].who==="me"?u:Mi.p}:null,Th);for(let[b,I]of[[0,"L"],[1,"R"]]){let N=wh[b],B=n/4;for(let V=0;V<4;V++)N.v+=(-7100*N.x-58*N.v)*B*(jn>0?.12:1),N.x+=N.v*B*(jn>0?.12:1);st.side[I].arm.jolt=N.x}tx(),Qy(st,_i),_i.y+=Cn,Fh.position.set(_i.x,_i.y+.02,_i.z+.17);for(let b in Bt){let I=Bt[b],N=4,B=e/N;for(let V=0;V<N;V++)I.v+=(-I.k*I.x-I.c*I.v)*B,I.x+=I.v*B}let d=Te.position.x-_i.x,f=Te.position.y-_i.y,m=Math.max(.8,_i.z-Te.position.z),v=Je==="play"&&ht[ot].who==="me",p=v&&ht[ot].act==="dig"&&!fn?mt(-(tt-vt),-.45,-.12):ft.act==="dig"&&ft.t<.5?1-mt(ft.t,.25,.5):0,g=Je==="menu"?-.03:Pn(Math.atan2(f,m)*.34-.05,-.26,.36);g+=(-.2-g)*p;let y=v&&ht[ot].act==="set"&&(Zt>0||!fn)?mt(-(tt-vt),-.65,-.15):ft.act==="set"&&ft.t<.3?1-mt(ft.t,.1,.3):0;g+=(.16-g)*y,al+=(p-al)*(1-Math.exp(-e*9)),We.back=.4-.33*al-.12*y,dp+=(g-dp)*(1-Math.exp(-e*8)),pp+=(Pn((-Math.atan2(d,m)-st.face)*(v&&ht[ot].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-pp)*(1-Math.exp(-e*8));let x=mt(st.hip.distanceTo(xg)/Math.max(e,.001),.6,2.2);xg.copy(st.hip),mp+=(x-mp)*(1-Math.exp(-e*7));let M=Xn*(9e-4+.0016*mp),C=new Jt().setFromQuaternion(st.W[2],"YXZ");{let b=Math.max(1-mt(ft.t,.2,.45),v&&!fn?mt(-(tt-vt),-.4,-.15):0),I=tl.distanceTo(_i)>.6;tl.lerp(_i,I?1:1-Math.exp(-e*Et.lerp(11,60,b)))}Ot.position.set(tl.x+Bt.x.x*Xn+Fs(17,29,43,1)*M*.8,tl.y+Bt.y.x*Xn+Fs(19,31,47,2)*M*.9,tl.z+Bt.z.x*Xn+Fs(15,27,41,3)*M*.6),Ot.rotation.set(dp+Bt.pitch.x*Xn+Fs(21,33,52,4)*M,st.face+pp+Bt.yaw.x*Xn+Fs(18,31,49,5)*M,-C.z*.45*Xn+Bt.roll.x*Xn+Fs(16,28,45,6)*M*1.2),jn<=0&&(bp*=Math.exp(-n*6.2),il*=Math.exp(-n*Et.lerp(9,4.6,Fr)),il<.06&&(il=0)),wp*=Math.exp(-n*(jn>0?1:9)),wa+=n,We.kick=1-Pn(.115*bp*Xn,0,.205)+.075*kr*Xn,We.hit=wp*Xn,We.freeze=jn>0;{let b=Gg*Xn,I=wa/.6;We.toScreen(Cp,gg,cr),We.rings[0].set(cr.x,cr.y,.19+(.45+.85*b)*(1-Math.exp(-wa*4.2)),I<1?b*mt(wa,0,.07)*(1-I)**1.4:0),jn<=0&&(Rp+=e),[.035,.08,.14].forEach((N,B)=>{let V=Rp-N,J=We.rings[B+1];if(!Hg||b<=0||V<=0||V>.46){J.w=0;return}fp.copy(Cp).addScaledVector(Vg,N);let j=fp.distanceTo(Ot.position);We.toScreen(fp,gg,cr),J.set(cr.x,cr.y,(Wt*1.35+.5*(1-Math.exp(-V*6)))/Math.max(.5,j),b*.95*mt(V,0,.08)*(1-V/.46)**1.4)}),We.flutter.value.set(.0075*b*Math.exp(-wa*5.5),wa)}We.rush=(zi?1:.6)*Xn*(.045+.06*Fr)*il,We.toScreen(Hs.position.clone().setY(1.3),_g,We.focus);let E=ft.act!=="set"&&!gx()?(.45+1.05*Fr)*(1-mt(ft.t,.1+.08*Fr,.34+.16*Fr)):0,A=v&&!fn&&ht[ot].act==="spike"?mt(-(tt-vt),-.15,-.03)*(.35+.95*kr):0;{let b=Te.position.distanceTo(Ot.position);We.toScreen(Te.position,_g,cr),We.keep.set(cr.x,cr.y,Wt/Math.max(.3,b)*1.25,jn>0?1:0),We.him.copy(ii.him)}We.shutter=.04*Math.max(E,A),We.cap=jn>0?.05+.09*Fr:A>E?.08+.12*kr:.07+.33*Fr,We.ball.set(Te.position.x,Te.position.y,Te.position.z,Wt*(1-Vr.v*.3)),[[xt,1],[st,-1]].forEach(([b,I],N)=>["L","R"].forEach((B,V)=>{let J=b.side[B].foot.p;ii.feet[N*2+V].set(J.x*I,J.y+(b.side[B].foot.lift||0)+(N?Nr:Cn)*1,J.z*I-(N?0:Nn),.17)})),We.cull.length||We.cull.push({o:xt.root,s:new xn(ze(),1.5)},{o:st.root,s:new xn(ze(),.86)}),We.cull[0].s.center.set(xt.hip.x,1.1+Nr,xt.hip.z-Nn),We.cull[1].s.center.set(-st.hip.x,.72+Cn,-st.hip.z),ii.him.set(xt.hip.x,0,xt.hip.z-Nn,ol),ii.ball.set(Te.position.x,Te.position.y,Te.position.z,Wt),mx(n)}var wi=null,Lp=0,Vh=null,ur=[],Gh=new Set;function xx(){for(let o of["Down","Up","Left","Right"])if(Gh.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=ur.findIndex(o=>n-o[0]<140),t=ur.at(-1),i=ur[Math.max(0,e-1)];if(ur=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var qg=()=>{wi=null,bi=[0,0]},cn=null,wg=(n,e)=>{let t=n/(cn?44:70),i=-e/(cn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Wp=()=>{cn=null,bi=[0,0],Dt.stick(null)};addEventListener("pointerdown",n=>{if(!(Je==="menu"||Je==="over"||Gr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!cn&&n.clientX<innerWidth*.42){cn={id:n.pointerId,o:[n.clientX,n.clientY]},Dt.stick(cn.o,cn.o);return}wi===null&&(Vh=n.pointerId,wi=n.clientX,Lp=n.clientY,ur=[[performance.now(),wi,Lp]],Bp())}});addEventListener("pointermove",n=>{if(cn&&n.pointerId===cn.id){bi=wg(n.clientX-cn.o[0],n.clientY-cn.o[1]),Dt.stick(cn.o,[n.clientX,n.clientY]);return}wi===null||n.pointerId!==Vh||(ur.push([performance.now(),n.clientX,n.clientY]),ur.length>40&&ur.shift(),n.pointerType!=="touch"&&(bi=wg(n.clientX-wi,n.clientY-Lp)),Math.abs(n.clientX-wi)>42&&(hl=Math.sign(n.clientX-wi)))});addEventListener("pointerup",n=>{if(cn&&n.pointerId===cn.id){Wp();return}n.pointerId===Vh&&wi!==null&&(ur.push([performance.now(),n.clientX,n.clientY]),wi=null,cn||(bi=[0,0]),kp())});addEventListener("pointercancel",n=>{cn&&n.pointerId===cn.id?Wp():n.pointerId===Vh&&(wi=null,cn||(bi=[0,0]),Bh())});var Hh=new Set,Pp={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Xg=()=>{let n=0,e=0;for(let i of Hh)n+=Pp[i][0],e+=Pp[i][1];let t=Math.hypot(n,e)||1;bi=[n/t,e/t]};addEventListener("keydown",n=>{Pp[n.code]&&(Hh.add(n.code),Xg())});addEventListener("keyup",n=>{Hh.delete(n.code)&&Xg()});addEventListener("blur",()=>{Hh.clear(),Gh.clear(),qg(),Bh()});addEventListener("keydown",n=>{n.code==="Space"&&(n.preventDefault(),n.repeat||((Je==="menu"||Je==="over")&&gl&&!Gr?qp():Gr||Bp())),n.code.startsWith("Arrow")&&(Gh.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(hl=-1),n.code==="ArrowRight"&&(hl=1),n.code==="Escape"&&(Gr?jg():Xp())});addEventListener("keyup",n=>{n.code==="Space"&&kp(),Gh.delete(n.code)});var gl=!1;function qp(){gl&&(V0(),tn.live=!0,tn.vol=Ft.vol/100,tn.zone=!1,Gr=!1,st.onStep=Wg,xt.onStep=(n,e)=>dn.step(e,!1),document.activeElement?.blur(),lx())}function _x(n){zi=n,zn.castShadow=zi,Ag.fine=zi,Gs(),Wy("q").textContent="Qualit\xE0: "+(zi?"alta":"veloce")}function Xp(){Je!=="play"&&Je!=="dead"||(Gr=!0,Bh(),qg(),Wp(),tn.zone=!1,tn.live=!1,Dt.menu(!0))}function jg(){Gr=!1,tn.live=!0,document.activeElement?.blur(),document.body.className="play"+(Tt.zone?" zone":""),tn.zone=!!Tt.zone}var Dt=rg({save:Ft,go:qp,resume:jg,pause:Xp,onCat:()=>Ma(Ft),onPick:async(n,e)=>{n==="mode"?(Ft.mode=e,Ma(Ft),Ra.mode=e):n==="place"?(await Ch(e),Ft.place=e,Ma(Ft)):(await Rh(e),Ft.ball=e,Ma(Ft)),gl&&(kh(1/60),Yg(),ll(1/60))},audio:n=>{Ft.vol=n,Ma(Ft),tn.vol=n/100},toggles:{q:()=>(We.scale=1,Os=0,_x(!zi),"Qualit\xE0: "+(zi?"alta":"veloce")),lens:()=>(We.wide=!We.wide,Gs(),"Ottica: "+(We.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{document.hidden&&(Xp(),tn.sleep())});function Yg(){let n=[];_t.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),We.warm=!0,ll(1/60),ll(1/60),We.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var yp=performance.now(),Ip=!1,Os=0,Tg=0,zs=[];function Dp(n){let e=(n-yp)/1e3,t=Math.min(.05,e);if(yp=n,(Je==="menu"||Je==="over")&&e<.08&&!Ip){yp=n-e*1e3,requestAnimationFrame(Dp);return}if(!Ip&&!Gr&&!Dt.busy&&cl.length&&(kh(t),ll(t),Je==="play"&&e<.25&&Os<3&&(zs.push(e),zs.length>=150&&ht[ot].who==="him"&&ht[ot].act!=="dig"))){zs.sort((r,a)=>r-a);let i=zs[zs.length>>1];zs.length=0,Os&&Math.abs(i-Tg)<.0012?(Os=9,We.scale=1,Gs()):i>.025&&Os<2&&(Os++,Tg=i,We.scale*=.86,Gs())}requestAnimationFrame(Dp)}var Mx=async()=>{await Rh(Ft.ball).catch(()=>(Ft.ball="v200w",Rh())),Ft.place!=="palestra"&&await Ch(Ft.place).catch(()=>(Ft.place="palestra",Ch("palestra"))),Ra.mode=Ft.mode};Promise.all([Jy(),Yy(),Mx()]).then(()=>{gl=!0,kh(1/60),Yg(),Dt.ready(),requestAnimationFrame(Dp)}).catch(n=>{console.error(n),Dt.fail("Errore di caricamento")});location.hash==="#test"&&(window.vp={audio:tn,pickBall:Rh,lastNet:()=>Dg,place:Ch,mode:n=>{Ft.mode=n},dbg:()=>({off:[+(-st.hip.x+Jn).toFixed(2),+(st.hip.z-$n).toFixed(2)],hoff:[+(xt.hip.x-Ln).toFixed(2),+(xt.hip.z-Rn).toFixed(2)],jm:Cn,jh:Nr,netAct:ai,killAt:Bi,kills:Tt.kills,balls:Tt.balls,cov:Ug(),from:nn.toArray(),to:Yt.toArray(),on:Oh()}),room:()=>[tn.room,tn.state],run:()=>Tt,ui:()=>Dt,save:()=>Ft,shots:()=>[Ni,Oi,ul],setHis:(n,e=1)=>{Oi=n,ul=e},ball:()=>Te.position.toArray(),zone:()=>Br,over:()=>Je==="over",look:(n,e,t)=>{let i=xt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Ir[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),f=d*d*(3-2*d);c.p.lerpVectors(u,ze(h.x,0,h.z),f),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*f}}let r=i.predict(n,0,0,Wt),a=r.clone().add(ze(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Te.position.copy(a),Te.position.z-=Nn,Rg(),i.pose(Ho(n,e,new Float64Array(29)),1,a,null,0);let s=Ot.position.clone(),o=Ot.fov;We.wide=!1,Ot.fov=34,Ot.aspect=innerWidth/innerHeight,Ot.updateProjectionMatrix(),t?Ot.position.set(4.2,1.15,-Nn+.2):Ot.position.set(0,1.25,-Nn+4.4),Ot.lookAt(0,1.1,-Nn+.15),Up.visible=Ws.visible=!1,Fn.render(_t,Ot)},start:()=>qp(),hit:Vp,press:Bp,letGo:kp,charge:()=>[Ca,kr],step:n=>kh(n),cam:()=>[Ot,We],gap:()=>{let n=Go(ft.act,st.side.L.arm,st.side.R.arm,Wt),e=Zn(Te.position.clone());return n.distanceTo(e)*100},pend:()=>In,my:()=>ft,arms:()=>(Ot.updateMatrixWorld(),We.arms(1/60),cl),draw:n=>ll(n),manual:n=>Ip=n,rig:()=>xt,self:()=>st,CLIPS:Ir,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[xt,st])e.root.updateWorldMatrix(!0,!0);return{st:Je,step:ot,kL:xt.side.L.foot.k,kR:xt.side.R.foot.k,sL:st.side.L.foot.k,sR:st.side.R.foot.k,fk:["L","R"].map(e=>n(xt,e)),sk:["L","R"].map(e=>n(st,e)),w:xt.side.R.arm.wrist.toArray(),hip:xt.P[0].toArray(),mhip:st.P[0].toArray(),mw:st.side.R.arm.wrist.toArray(),eye:_i.toArray(),cam:Ot.position.toArray().concat(Ot.rotation.toArray().slice(0,3)),b:Te.position.toArray(),kmh:dr,hs:jn}},info:()=>({hold:Zt,state:Je,step:ot,left:tt-vt,streak:qs,score:Np,ready:gl,kmh:dr,tris:Fn.info.render.triangles,calls:Fn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
