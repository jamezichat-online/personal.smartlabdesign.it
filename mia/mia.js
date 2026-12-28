var Si=Uint8Array,As=Uint16Array,A1=Int32Array,hm=new Si([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),um=new Si([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),E1=new Si([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),dm=function(n,e){for(var t=new As(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new A1(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},pm=dm(hm,2),fm=pm.b,C1=pm.r;fm[28]=258,C1[258]=28;var mm=dm(um,0),R1=mm.b,vM=mm.r,Xu=new As(32768);for(Lt=0;Lt<32768;++Lt)Ir=(Lt&43690)>>1|(Lt&21845)<<1,Ir=(Ir&52428)>>2|(Ir&13107)<<2,Ir=(Ir&61680)>>4|(Ir&3855)<<4,Xu[Lt]=((Ir&65280)>>8|(Ir&255)<<8)>>1;var Ir,Lt,jo=(function(n,e,t){for(var i=n.length,r=0,a=new As(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new As(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new As(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Xu[u]>>l]=c}else for(o=new As(i),r=0;r<i;++r)n[r]&&(o[r]=Xu[s[n[r]-1]++]>>15-n[r]);return o}),Yo=new Si(288);for(Lt=0;Lt<144;++Lt)Yo[Lt]=8;var Lt;for(Lt=144;Lt<256;++Lt)Yo[Lt]=9;var Lt;for(Lt=256;Lt<280;++Lt)Yo[Lt]=7;var Lt;for(Lt=280;Lt<288;++Lt)Yo[Lt]=8;var Lt,gm=new Si(32);for(Lt=0;Lt<32;++Lt)gm[Lt]=5;var Lt;var L1=jo(Yo,9,1);var P1=jo(gm,5,1),Wu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Yi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},qu=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},I1=function(n){return(n+7)/8|0},D1=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Si(n.subarray(e,t))};var U1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],$i=function(n,e,t){var i=new Error(e||U1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,$i),!t)throw i;return i},N1=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Si(0):t.subarray(0,e.b||0);o&&(t=new Si(r*3));var g=function(N){var E=t.length;if(N>E){var O=new Si(Math.max(E*2,N));O.set(t),t=O}};do{if(!p){h=Yi(n,u,1);var y=Yi(n,u+1,3);if(u+=3,y)if(y==1)p=L1,m=P1,v=9,f=5;else if(y==2){var w=Yi(n,u,31)+257,U=Yi(n,u+10,15)+4,_=w+Yi(n,u+5,31)+1;u+=14;for(var C=new Si(_),H=new Si(19),V=0;V<U;++V)H[E1[V]]=Yi(n,u+V*3,7);u+=U*3;for(var q=Wu(H),Z=(1<<q)-1,Q=jo(H,q,1),V=0;V<_;){var se=Q[Yi(n,u,Z)];u+=se&15;var x=se>>4;if(x<16)C[V++]=x;else{var ee=0,oe=0;for(x==16?(oe=3+Yi(n,u,3),u+=2,ee=C[V-1]):x==17?(oe=3+Yi(n,u,7),u+=3):x==18&&(oe=11+Yi(n,u,127),u+=7);oe--;)C[V++]=ee}}var j=C.subarray(0,w),re=C.subarray(w);v=Wu(j),f=Wu(re),p=jo(j,v,1),m=jo(re,f,1)}else $i(1);else{var x=I1(u)+4,S=n[x-4]|n[x-3]<<8,L=x+S;if(L>r){l&&$i(0);break}c&&g(d+S),t.set(n.subarray(x,Math.min(L,x+t.length-d)),d),e.b=d+=S,e.p=u=L*8,e.f=h;continue}if(u>s){l&&$i(0);break}}c&&g(d+131072);for(var ae=(1<<v)-1,B=(1<<f)-1,$=u;;$=u){var ee=p[qu(n,u)&ae],Y=ee>>4;if(u+=ee&15,u>s){l&&$i(0);break}if(ee||$i(2),Y<256)t[d++]=Y;else if(Y==256){$=u,p=null;break}else{var ie=Y-254;if(Y>264){var V=Y-257,J=hm[V];ie=Yi(n,u,(1<<J)-1)+fm[V],u+=J}var b=m[qu(n,u)&B],T=b>>4;b||$i(3),u+=b&15;var re=R1[T];if(T>3){var J=um[T];re+=qu(n,u)&(1<<J)-1,u+=J}if(u>s){l&&$i(0);break}c&&g(d+131072);var P=d+ie;if(d<re){var W=a-re,R=Math.min(re,P);for(W+d<0&&$i(3);d<R;++d)t[d]=i[W+d]}for(;d<P;++d)t[d]=t[d-re]}}e.l=p,e.p=$,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?D1(t,0,d):t.subarray(0,d)};var F1=new Si(0);var z1=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&$i(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},B1=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function vm(n,e){var t=z1(n),i=n.length-t-8,r=B1(n);return(i<0||r>i*1032)&&$i(6,"invalid gzip data"),N1(n.subarray(t,-8),{i:2},e&&e.out||new Si(r),e&&e.dictionary)}var O1=typeof TextDecoder<"u"&&new TextDecoder,k1=0;try{O1.decode(F1,{stream:!0}),k1=1}catch{}var Sc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?vm(e):e).slice().buffer};var Km=0,Dd=1,Qm=2;var Ud=1,Lh=2,xr=3,no=0,fi=1,Ft=2,Sa=0,Rl=1,Nd=2,Fd=3,zd=4,Ph=5,io=100,e0=101,t0=102,n0=103,i0=104,Ih=200,r0=201,a0=202,s0=203,Dh=204,Ll=205,o0=206,l0=207,c0=208,h0=209,u0=210,d0=211,p0=212,f0=213,m0=214,Uh=0,Nh=1,Fh=2,Pl=3,zh=4,Bh=5,Oh=6,kh=7,g0=0,v0=1,y0=2,Xr=0,x0=1,_0=2,M0=3,Vh=4,b0=5,S0=6,w0=7,Md="attached",T0="detached",Bd=300,es=301,ts=302,Gh=303,Hh=304,Il=306,Fn=1e3,Hs=1001,Jc=1002,Fi=1003,A0=1004;var Dl=1005;var En=1006,Wh=1007;var Ei=1008;var er=1009,Od=1010,kd=1011,ro=1012,qh=1013,wa=1014,ei=1015,ti=1016,Xh=1017,jh=1018,ao=1020,Vd=35902,E0=1021,C0=1022,mn=1023,R0=1024,L0=1025,Ws=1026,Xa=1027,so=1028,Yh=1029,P0=1030,Gd=1031;var Hd=1033,$h=33776,Zh=33777,Jh=33778,Kh=33779,Wd=35840,qd=35841,Xd=35842,jd=35843,Yd=36196,$d=37492,Zd=37496,Jd=37808,Kd=37809,Qd=37810,ep=37811,tp=37812,np=37813,ip=37814,rp=37815,ap=37816,sp=37817,op=37818,lp=37819,cp=37820,hp=37821,Qh=36492,up=36494,dp=36495,I0=36283,pp=36284,fp=36285,mp=36286;var rl=2300,Kc=2301,Zc=2302,bd=2400,Sd=2401,wd=2402;var D0=3201;var U0=0,N0=1,jr="",ln="srgb",ja="srgb-linear",al="linear",Nt="srgb";var qa=7680;var F0=512,z0=513,B0=514,gp=515,O0=516,k0=517,V0=518,G0=519,Td=35044;var vp="300 es",Ya=2e3,sl=2001,Vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,Vs=Math.PI/180,qs=180/Math.PI;function Ta(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Jn[255&n]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[255&e]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[63&t|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[255&i]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Ad(n,e){return(n%e+e)%e}function tl(n,e,t){return(1-t)*n+t*e}function Os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var jt={DEG2RAD:Vs,RAD2DEG:qs,generateUUID:Ta,clamp:dt,euclideanModulo:Ad,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:tl,damp:function(n,e,t,i){return tl(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Ad(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(ym=n);let e=ym+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Vs},radToDeg:function(n){return n*qs},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:ui,denormalize:Os},ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],S=r[7],L=r[2],w=r[5],U=r[8];return a[0]=s*v+o*y+l*L,a[3]=s*f+o*x+l*w,a[6]=s*g+o*S+l*U,a[1]=c*v+h*y+u*L,a[4]=c*f+h*x+u*w,a[7]=c*g+h*S+u*U,a[2]=d*v+p*y+m*L,a[5]=d*f+p*x+m*w,a[8]=d*g+p*S+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ju.makeScale(e,t)),this}rotate(e){return this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ju=new Ye;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H0(){let n=Xs("canvas");return n.style.display="block",n}var xm={};function ns(n){n in xm||(xm[n]=!0,console.warn(n))}function W0(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function q0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function X0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var _m=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){let n={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Nt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(r.r=Gs(r.r),r.g=Gs(r.g),r.b=Gs(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?al:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ja]:{primaries:e,whitePoint:i,transfer:al,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var At=V1();function Or(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Gs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Es,Qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Es===void 0&&(Es=Xs("canvas")),Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Or(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Or(t[i]/255)):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G1=0,ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Yu(r[s].image)):a.push(Yu(r[s]))}else a=Yu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Yu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H1=0,Xt=class n extends Vr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Ta(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=Bd,Xt.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,S=(p+1)/2,L=(g+1)/2,w=(h+d)/4,U=(u+v)/4,_=(m+f)/4;return x>S&&x>L?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=U/i):S>L?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=w/r,a=_/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=U/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Vr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Xt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},va=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var js=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let L=Math.sqrt(x),w=Math.atan2(L,g*y);f=Math.sin(f*w)/L,o=Math.sin(o*w)/L}let S=o*y;if(l=l*f+d*S,c=c*f+p*S,h=h*f+m*S,u=u*f+v*S,f===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new D,bm=new rt,pi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zi):Zi.fromBufferAttribute(a,s),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Tc.subVectors(this.max,$o),Cs.subVectors(e.a,$o),Rs.subVectors(e.b,$o),Ls.subVectors(e.c,$o),ca.subVectors(Rs,Cs),ha.subVectors(Ls,Rs),Va.subVectors(Cs,Ls);let t=[0,-ca.z,ca.y,0,-ha.z,ha.y,0,-Va.z,Va.y,ca.z,0,-ca.x,ha.z,0,-ha.x,Va.z,0,-Va.x,-ca.y,ca.x,0,-ha.y,ha.x,0,-Va.y,Va.x,0];return!!Zu(t,Cs,Rs,Ls,Tc)&&(t=[1,0,0,0,1,0,0,0,1],!!Zu(t,Cs,Rs,Ls,Tc)&&(Ac.crossVectors(ca,ha),t=[Ac.x,Ac.y,Ac.z],Zu(t,Cs,Rs,Ls,Tc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Zi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dr=[new D,new D,new D,new D,new D,new D,new D,new D],Zi=new D,wc=new pi,Cs=new D,Rs=new D,Ls=new D,ca=new D,ha=new D,Va=new D,$o=new D,Tc=new D,Ac=new D,Ga=new D;function Zu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Ga.fromArray(n,a);let o=r.x*Math.abs(Ga.x)+r.y*Math.abs(Ga.y)+r.z*Math.abs(Ga.z),l=e.dot(Ga),c=t.dot(Ga),h=i.dot(Ga);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var W1=new pi,Zo=new D,Ju=new D,zn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):W1.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Ju)),this.expandByPoint(Zo.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ur=new D,Ku=new D,Ec=new D,ua=new D,Qu=new D,Cc=new D,ed=new D,Gr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ku.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Ku);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ec),o=ua.dot(this.direction),l=-ua.dot(Ec),c=ua.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ku).addScaledVector(Ec,d),p}intersectSphere(e,t){Ur.subVectors(e.center,this.origin);let i=Ur.dot(this.direction),r=Ur.dot(Ur)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,r,a){Qu.subVectors(t,e),Cc.subVectors(i,e),ed.crossVectors(Qu,Cc);let s,o=this.direction.dot(ed);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ua.subVectors(this.origin,e);let l=s*this.direction.dot(Cc.crossVectors(ua,Cc));if(l<0)return null;let c=s*this.direction.dot(Qu.cross(ua));if(c<0||l+c>o)return null;let h=-s*ua.dot(ed);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),a=1/Ps.setFromMatrixColumn(e,1).length(),s=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q1,e,X1)}lookAt(e,t,i){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),da.crossVectors(i,wi),da.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),da.crossVectors(i,wi)),da.normalize(),Rc.crossVectors(wi,da),r[0]=da.x,r[4]=Rc.x,r[8]=wi.x,r[1]=da.y,r[5]=Rc.y,r[9]=wi.y,r[2]=da.z,r[6]=Rc.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],S=i[11],L=i[15],w=r[0],U=r[4],_=r[8],C=r[12],H=r[1],V=r[5],q=r[9],Z=r[13],Q=r[2],se=r[6],ee=r[10],oe=r[14],j=r[3],re=r[7],ae=r[11],B=r[15];return a[0]=s*w+o*H+l*Q+c*j,a[4]=s*U+o*V+l*se+c*re,a[8]=s*_+o*q+l*ee+c*ae,a[12]=s*C+o*Z+l*oe+c*B,a[1]=h*w+u*H+d*Q+p*j,a[5]=h*U+u*V+d*se+p*re,a[9]=h*_+u*q+d*ee+p*ae,a[13]=h*C+u*Z+d*oe+p*B,a[2]=m*w+v*H+f*Q+g*j,a[6]=m*U+v*V+f*se+g*re,a[10]=m*_+v*q+f*ee+g*ae,a[14]=m*C+v*Z+f*oe+g*B,a[3]=y*w+x*H+S*Q+L*j,a[7]=y*U+x*V+S*se+L*re,a[11]=y*_+x*q+S*ee+L*ae,a[15]=y*C+x*Z+S*oe+L*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*c-v*d*c+v*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,S=h*v*c-m*u*c+m*o*p-s*v*p-h*o*g+s*u*g,L=m*u*l-h*v*l-m*o*d+s*v*d+h*o*f-s*u*f,w=t*y+i*x+r*S+a*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/w;return e[0]=y*U,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*U,e[2]=(o*f*a-v*l*a+v*r*c-i*f*c-o*r*g+i*l*g)*U,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*U,e[4]=x*U,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*U,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*U,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*U,e[8]=S*U,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*U,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*U,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*U,e[12]=L*U,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*U,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*f-t*o*f)*U,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=l*c,x=l*h,S=l*u,L=i.x,w=i.y,U=i.z;return r[0]=(1-(v+g))*L,r[1]=(p+S)*L,r[2]=(m-x)*L,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(d+g))*w,r[6]=(f+y)*w,r[7]=0,r[8]=(m+x)*U,r[9]=(f-y)*U,r[10]=(1-(d+v))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ps.set(r[0],r[1],r[2]).length(),s=Ps.set(r[4],r[5],r[6]).length(),o=Ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let l=1/a,c=1/s,h=1/o;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=c,Ji.elements[5]*=c,Ji.elements[6]*=c,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Ya)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==sl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,v;if(o===Ya)m=(s+a)*u,v=-2*u;else{if(o!==sl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ps=new D,Ji=new De,q1=new D(0,0,0),X1=new D(1,1,1),da=new D,Rc=new D,wi=new D,Sm=new De,wm=new rt,Cn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wm.setFromEuler(this),this.setFromQuaternion(wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},j1=0,Tm=new D,Is=new rt,Nr=new De,Lc=new D,Jo=new D,Y1=new D,$1=new rt,Am=new D(1,0,0),Em=new D(0,1,0),Cm=new D(0,0,1),Rm={type:"added"},Z1={type:"removed"},Ds={type:"childadded",child:null},td={type:"childremoved",child:null},Wn=class n extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Cn,i=new rt,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Ye}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lc.copy(e):Lc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(Jo,Lc,this.up):Nr.lookAt(Lc,Jo,this.up),this.quaternion.setFromRotationMatrix(Nr),r&&(Nr.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Nr),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z1),td.child=e,this.dispatchEvent(td),td.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Wn.DEFAULT_UP=new D(0,1,0),Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new D,Fr=new D,nd=new D,zr=new D,Us=new D,Ns=new D,Lm=new D,id=new D,rd=new D,ad=new D,sd=new ut,od=new ut,ld=new ut,Qi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Ki.subVectors(r,t),Fr.subVectors(i,t),nd.subVectors(e,t);let s=Ki.dot(Ki),o=Ki.dot(Fr),l=Ki.dot(nd),c=Fr.dot(Fr),h=Fr.dot(nd),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zr)!==null&&zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,zr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,zr.x),l.addScaledVector(s,zr.y),l.addScaledVector(o,zr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return sd.setScalar(0),od.setScalar(0),ld.setScalar(0),sd.fromBufferAttribute(e,t),od.fromBufferAttribute(e,i),ld.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(sd,a.x),s.addScaledVector(od,a.y),s.addScaledVector(ld,a.z),s}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),Fr.subVectors(e,t),Ki.cross(Fr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),.5*Ki.cross(Fr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Us.subVectors(r,i),Ns.subVectors(a,i),id.subVectors(e,i);let l=Us.dot(id),c=Ns.dot(id);if(l<=0&&c<=0)return t.copy(i);rd.subVectors(e,r);let h=Us.dot(rd),u=Ns.dot(rd);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Us,s);ad.subVectors(e,a);let p=Us.dot(ad),m=Ns.dot(ad);if(m>=0&&p<=m)return t.copy(a);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ns,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Lm.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Lm,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Us,s).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pa={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function cd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=Ad(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=cd(s,a,e+1/3),this.g=cd(s,a,e),this.b=cd(s,a,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=ln){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=j0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return At.fromWorkingColorSpace(Kn.copy(this),e),65536*Math.round(dt(255*Kn.r,0,255))+256*Math.round(dt(255*Kn.g,0,255))+Math.round(dt(255*Kn.b,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Kn.copy(this),t);let i=Kn.r,r=Kn.g,a=Kn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=ln){At.fromWorkingColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,r=Kn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(pa),this.setHSL(pa.h+e,pa.s+t,pa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pa),e.getHSL(Pc);let i=tl(pa.h,Pc.h,t),r=tl(pa.s,Pc.s,t),a=tl(pa.l,Pc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new We;We.NAMES=j0;var J1=0,ya=class extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yi=class extends ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Br=K1();function K1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Q1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=dt(n,-65504,65504),Br.floatView[0]=n;let e=Br.uint32View[0],t=e>>23&511;return Br.baseTable[t]+((8388607&e)>>Br.shiftTable[t])}function ey(n){let e=n>>10;return Br.uint32View[0]=Br.mantissaTable[Br.offsetTable[e]+(1023&n)]+Br.exponentTable[e],Br.floatView[0]}var oo={toHalfFloat:Q1,fromHalfFloat:ey},bn=new D,Ic=new ye,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Td,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ic.fromBufferAttribute(this,t),Ic.applyMatrix3(e),this.setXY(t,Ic.x,Ic.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ui(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Os(t,this.array)),t}setX(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Os(t,this.array)),t}setY(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Os(t,this.array)),t}setW(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array),r=ui(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array),r=ui(r,this.array),a=ui(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Td&&(e.usage=this.usage),e}};var cl=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hl=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},ty=0,Ui=new De,hd=new Wn,Fs=new D,Ti=new pi,Ko=new pi,Nn=new D,ot=class n extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?hl:cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ye().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ti.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ko.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(Ti.min,Ko.min),Ti.expandByPoint(Nn),Nn.addVectors(Ti.max,Ko.max),Ti.expandByPoint(Nn)):(Ti.expandByPoint(Ko.min),Ti.expandByPoint(Ko.max))}Ti.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Nn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Nn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nn.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Nn.add(Fs)),r=Math.max(r,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new D,l[_]=new D;let c=new D,h=new D,u=new D,d=new ye,p=new ye,m=new ye,v=new D,f=new D;function g(_,C,H){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,H),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,C),m.fromBufferAttribute(a,H),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let V=1/(p.x*m.y-m.x*p.y);isFinite(V)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(V),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(V),o[_].add(v),o[C].add(v),o[H].add(v),l[_].add(f),l[C].add(f),l[H].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,C=y.length;_<C;++_){let H=y[_],V=H.start;for(let q=V,Z=V+H.count;q<Z;q+=3)g(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let x=new D,S=new D,L=new D,w=new D;function U(_){L.fromBufferAttribute(r,_),w.copy(L);let C=o[_];x.copy(C),x.sub(L.multiplyScalar(L.dot(C))).normalize(),S.crossVectors(w,C);let H=S.dot(l[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,H)}for(let _=0,C=y.length;_<C;++_){let H=y[_],V=H.start;for(let q=V,Z=V+H.count;q<Z;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pm=new De,Ha=new Gr,Dc=new zn,Im=new D,Uc=new D,Nc=new D,Fc=new D,ud=new D,zc=new D,Dm=new D,Bc=new D,$e=class extends Wn{constructor(e=new ot,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){zc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(ud.fromBufferAttribute(u,e),s?zc.addScaledVector(ud,h):zc.addScaledVector(ud.sub(t),h))}t.add(zc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(a),Ha.copy(e.ray).recast(e.near),Dc.containsPoint(Ha.origin)===!1&&(Ha.intersectSphere(Dc,Im)===null||Ha.origin.distanceToSquared(Im)>(e.far-e.near)**2))return;Pm.copy(a).invert(),Ha.copy(e.ray).applyMatrix4(Pm),i.boundingBox!==null&&Ha.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ha)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=Oc(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=Oc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=Oc(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)r=Oc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Oc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Uc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Fc);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;Bc.copy(y),Bc.applyMatrix4(u.matrixWorld);let S=p.ray.origin.distanceTo(Bc);return S<p.near||S>p.far?null:{distance:S,point:Bc.clone(),object:u}})(n,e,t,i,Uc,Nc,Fc,Dm);if(h){let u=new D;Qi.getBarycoord(Dm,Uc,Nc,Fc,u),r&&(h.uv=Qi.getInterpolatedAttribute(r,o,l,c,u,new ye)),a&&(h.uv1=Qi.getInterpolatedAttribute(a,o,l,c,u,new ye)),s&&(h.normal=Qi.getInterpolatedAttribute(s,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Qi.getNormal(Uc,Nc,Fc,d.normal),h.face=d,h.barycoord=u}return h}var zi=class n extends ot{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,S,L,w,U,_,C){let H=S/U,V=L/_,q=S/2,Z=L/2,Q=w/2,se=U+1,ee=_+1,oe=0,j=0,re=new D;for(let ae=0;ae<ee;ae++){let B=ae*V-Z;for(let $=0;$<se;$++){let Y=$*H-q;re[v]=Y*y,re[f]=B*x,re[g]=Q,c.push(re.x,re.y,re.z),re[v]=0,re[f]=0,re[g]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push($/U),u.push(1-ae/_),oe+=1}}for(let ae=0;ae<_;ae++)for(let B=0;B<U;B++){let $=d+B+se*ae,Y=d+B+se*(ae+1),ie=d+(B+1)+se*(ae+1),J=d+(B+1)+se*ae;l.push($,Y,J),l.push(Y,ie,J),j+=6}o.addGroup(p,j,C),p+=j,d+=oe}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ni(n){let e={};for(let t=0;t<n.length;t++){let i=is(n[t]);for(let r in i)e[r]=i[r]}return e}function xp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Y0={clone:is,merge:ni},Jt=class extends ya{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xa=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ya}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fa=new D,Um=new ye,Nm=new ye,An=class extends xa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*qs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Vs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*qs*Math.atan(Math.tan(.5*Vs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fa.x,fa.y).multiplyScalar(-e/fa.z),fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fa.x,fa.y).multiplyScalar(-e/fa.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Nm),t.subVectors(Nm,Um)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Vs*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Ys=class extends Wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(zs,1,e,t);r.layers=this.layers,this.add(r);let a=new An(zs,1,e,t);a.layers=this.layers,this.add(a);let s=new An(zs,1,e,t);s.layers=this.layers,this.add(s);let o=new An(zs,1,e,t);o.layers=this.layers,this.add(o);let l=new An(zs,1,e,t);l.layers=this.layers,this.add(l);let c=new An(zs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ya)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==sl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ul=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:es,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$s=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ul(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),a=new Jt({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new $e(r,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=En),new Ys(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var dl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_a=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var MM=new D;var bM=new D,SM=new D,wM=new D,TM=new ye,AM=new ye,EM=new De,CM=new D,RM=new D,LM=new D,PM=new ye,IM=new ye,DM=new ye;var UM=new D,NM=new D;var Fm=new D,zm=new ut,Bm=new ut,ny=new D,Om=new De,kc=new D,dd=new zn,km=new De,pd=new Gr,Hr=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Md,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dd.copy(this.boundingSphere),dd.applyMatrix4(r),e.ray.intersectsSphere(dd)!==!1&&(km.copy(r).invert(),pd.copy(e.ray).applyMatrix4(km),this.boundingBox!==null&&pd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,pd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===T0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;zm.fromBufferAttribute(r.attributes.skinIndex,e),Bm.fromBufferAttribute(r.attributes.skinWeight,e),Fm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Bm.getComponent(a);if(s!==0){let o=zm.getComponent(a);Om.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(ny.copy(Fm).applyMatrix4(Om),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bn=class extends Wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Xt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vm=new De,iy=new De,vr=class n{constructor(e=[],t=[]){this.uuid=Ta(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new De;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:iy;Vm.multiplyMatrices(o,t[a]),Vm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Qn(t,e,e,mn,ei);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Bn),this.bones.push(s),this.boneInverses.push(new De().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Bi=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new De,Gm=new De,Vc=[],Hm=new pi,ry=new De,Qo=new $e,el=new zn,yr=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),Hm.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Hm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),el.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(i),e.ray.intersectsSphere(el)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Bs),Gm.multiplyMatrices(i,Bs),Qo.matrixWorld=Gm,Qo.raycast(e,Vc);for(let s=0,o=Vc.length;s<o;s++){let l=Vc[s];l.instanceId=a,l.object=this,t.push(l)}Vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(r*this.count),r,this.count,so,ei));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},fd=new D,ay=new D,sy=new Ye,gr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=fd.subVectors(i,t).cross(ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sy.getNormalMatrix(e),r=this.coplanarPoint(fd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wa=new zn,Gc=new D,Wr=class{constructor(e=new gr,t=new gr,i=new gr,r=new gr,a=new gr,s=new gr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],S=r[15];if(i[0].setComponents(l-a,d-c,f-p,S-g).normalize(),i[1].setComponents(l+a,d+c,f+p,S+g).normalize(),i[2].setComponents(l+s,d+h,f+m,S+y).normalize(),i[3].setComponents(l-s,d-h,f-m,S-y).normalize(),i[4].setComponents(l-o,d-u,f-v,S-x).normalize(),t===Ya)i[5].setComponents(l+o,d+u,f+v,S+x).normalize();else{if(t!==sl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wa)}intersectsSprite(e){return Wa.center.set(0,0,0),Wa.radius=.7071067811865476,Wa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Gc.x=r.normal.x>0?e.max.x:e.min.x,Gc.y=r.normal.y>0?e.max.y:e.min.y,Gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ed=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},FM=new De,zM=new We(1,1,1),BM=new Wr,OM=new pi,kM=new zn,VM=new D,GM=new D,HM=new D,WM=new Ed,qM=new $e;var XM=new D,jM=new D,YM=new De,$M=new Gr,ZM=new zn,JM=new D,KM=new D;var QM=new D,e2=new D;var t2=new De,n2=new Gr,i2=new zn,r2=new D;var fn=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pl=class extends Xt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fl=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==Ws&&h!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ws&&(i=wa),i===void 0&&h===Xa&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fi,this.minFilter=l!==void 0?l:Fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ye:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new De;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(dt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zs=class extends Ai{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends Zs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function _p(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Hc=new D,md=new _p,gd=new _p,vd=new _p,Js=class extends Ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Hc.subVectors(r[0],r[1]).add(r[0]),o=Hc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Hc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),md.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,f),gd.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,f),vd.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,f)}else this.curveType==="catmullrom"&&(md.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),gd.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),vd.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(md.calc(h),gd.calc(h),vd.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wm(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function nl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function il(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var ml=class extends Ai{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(il(e,r.x,a.x,s.x,o.x),il(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nh=class extends Ai{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(il(e,r.x,a.x,s.x,o.x),il(e,r.y,a.y,s.y,o.y),il(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends Ai{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ih=class extends Ai{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Ai{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(nl(e,r.x,a.x,s.x),nl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Ai{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(nl(e,r.x,a.x,s.x),nl(e,r.y,a.y,s.y),nl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Wm(o,l.x,c.x,h.x,u.x),Wm(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Js,CubicBezierCurve:ml,CubicBezierCurve3:nh,EllipseCurve:Zs,LineCurve:gl,LineCurve3:ih,QuadraticBezierCurve:vl,QuadraticBezierCurve3:yl,SplineCurve:xl}),ah=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new rh[r.type]().fromJSON(r))}return this}},Ks=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new gl(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new vl(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new ml(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Zs(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$a=class n extends ot{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new D,d=new ye,p=new D,m=new D,v=new D,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,S=Math.sin(x),L=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*L,s.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let U=l[3*w+0]*S,_=l[3*w+1],C=l[3*w+0]*L;c.push(U,_,C)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let S=x+y*e.length,L=S,w=S+e.length,U=S+e.length+1,_=S+1;a.push(L,w,_),a.push(U,_,w)}this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sh=class n extends $a{constructor(e=1,t=1,i=4,r=8){let a=new Ks;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Qs=class n extends ot{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new ye;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qr=class n extends ot{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let S=m,L=new ye,w=new D,U=0,_=x===!0?e:t,C=x===!0?1:-1;for(let V=1;V<=r;V++)u.push(0,f*C,0),d.push(0,C,0),p.push(.5,.5),m++;let H=m;for(let V=0;V<=r;V++){let q=V/r*l+o,Z=Math.cos(q),Q=Math.sin(q);w.x=_*Q,w.y=f*C,w.z=_*Z,u.push(w.x,w.y,w.z),d.push(0,C,0),L.x=.5*Z+.5,L.y=.5*Q*C+.5,p.push(L.x,L.y),m++}for(let V=0;V<r;V++){let q=S+V,Z=H+V;x===!0?h.push(Z,Z+1,q):h.push(Z+1,Z,q),U+=3}c.addGroup(g,U,x===!0?1:2),g+=U}(function(){let x=new D,S=new D,L=0,w=(t-e)/i;for(let U=0;U<=a;U++){let _=[],C=U/a,H=C*(t-e)+e;for(let V=0;V<=r;V++){let q=V/r,Z=q*l+o,Q=Math.sin(Z),se=Math.cos(Z);S.x=H*Q,S.y=-C*i+f,S.z=H*se,u.push(S.x,S.y,S.z),x.set(Q,w,se).normalize(),d.push(x.x,x.y,x.z),p.push(q,1-C),_.push(m++)}v.push(_)}for(let U=0;U<r;U++)for(let _=0;_<a;_++){let C=v[_][U],H=v[_+1][U],V=v[_+1][U+1],q=v[_][U+1];(e>0||_!==0)&&(h.push(C,H,q),L+=3),(t>0||_!==a-1)&&(h.push(H,V,q),L+=3)}c.addGroup(g,L,0),g+=L})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oh=class n extends qr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class n extends ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),S=p.clone().lerp(m,y/f),L=f-y;for(let w=0;w<=L;w++)g[y][w]=w===0&&y===f?x:x.clone().lerp(S,w/L)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let S=Math.floor(x/2);x%2==0?(l(g[y][S+1]),l(g[y+1][S]),l(g[y][S])):(l(g[y][S+1]),l(g[y+1][S+1]),l(g[y+1][S]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new D,m=new D,v=new D;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new D;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new D,v=new D,f=new D,g=new D,y=new ye,x=new ye,S=new ye;for(let L=0,w=0;L<a.length;L+=9,w+=6){m.set(a[L+0],a[L+1],a[L+2]),v.set(a[L+3],a[L+4],a[L+5]),f.set(a[L+6],a[L+7],a[L+8]),y.set(s[w+0],s[w+1]),x.set(s[w+2],s[w+3]),S.set(s[w+4],s[w+5]),g.copy(m).add(v).add(f).divideScalar(3);let U=u(g);h(y,w+0,m,U),h(x,w+2,v,U),h(S,w+4,f,U)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},lh=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wc=new D,qc=new D,yd=new D,Xc=new Qi,ch=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Vs*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:f,c:g}=Xc;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xc.getNormal(yd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,S=u[y],L=u[x],w=Xc[h[y]],U=Xc[h[x]],_=`${S}_${L}`,C=`${L}_${S}`;C in d&&d[C]?(yd.dot(d[C].normal)<=a&&(p.push(w.x,w.y,w.z),p.push(U.x,U.y,U.z)),d[C]=null):_ in d||(d[_]={index0:c[y],index1:c[x],normal:yd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];Wc.fromBufferAttribute(o,v),qc.fromBufferAttribute(o,f),p.push(Wc.x,Wc.y,Wc.z),p.push(qc.x,qc.y,qc.z)}this.setAttribute("position",new ze(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_l=class extends Ks{constructor(e){super(e),this.uuid=Ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ks().fromJSON(r))}return this}},oy=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=qm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,S,L,w,U;for(x=0,S=v.length;x<S;x++)L=v[x]*g,w=x<S-1?v[x+1]*g:m.length,U=qm(m,L,w,g,!1),U===U.next&&(U.steiner=!0),y.push(my(U));for(y.sort(dy),x=0;x<y.length;x++)f=py(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ml(a,s,t,o,l,p,0),s};function qm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Xm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Xm(a,n[a],n[a+1],s);return s&&eu(s,s.next)&&(Sl(s),s=s.next),s}function Za(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!eu(i,i.next)&&sn(i.prev,i,i.next)!==0)i=i.next;else{if(Sl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ml(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Cd(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,S,L,w,U,_=1;do{for(g=v,v=null,S=null,L=0;g;){for(L++,y=g,w=0,f=0;f<_&&(w++,y=y.nextZ,y);f++);for(U=_;w>0||U>0&&y;)w!==0&&(U===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,w--):(x=y,y=y.nextZ,U--),S?S.nextZ=x:v=x,x.prevZ=S,S=x;g=y}S.nextZ=null,_*=2}while(L>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?cy(n,i,r,a):ly(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Sl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Ml(n=hy(Za(n),e,t),e,t,i,r,a,2):s===2&&uy(n,e,t,i,r,a):Ml(Za(n),e,t,i,r,a,1);break}}function ly(n){let e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ks(r,o,a,l,s,c,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cy(n,e,t,i){let r=n.prev,a=n,s=n.next;if(sn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=Cd(p,m,e,t,i),y=Cd(v,f,e,t,i),x=n.prevZ,S=n.nextZ;for(;x&&x.z>=g&&S&&S.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&ks(o,h,l,u,c,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=v&&S.y>=m&&S.y<=f&&S!==r&&S!==s&&ks(o,h,l,u,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&ks(o,h,l,u,c,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=y;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=f&&S!==r&&S!==s&&ks(o,h,l,u,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function hy(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!eu(r,a)&&$0(r,i,i.next,a)&&bl(r,a)&&bl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Sl(i),Sl(i.next),i=n=a),i=i.next}while(i!==n);return Za(i)}function uy(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&gy(s,o)){let l=Z0(s,o);return s=Za(s,s.next),l=Za(l,l.next),Ml(s,e,t,i,r,a,0),void Ml(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function dy(n,e){return n.x-e.x}function py(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&ks(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),bl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&fy(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Z0(t,n);return Za(i,i.next),Za(t,t.next)}function fy(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function Cd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function my(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ks(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function gy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&$0(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(bl(n,e)&&bl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||eu(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function eu(n,e){return n.x===e.x&&n.y===e.y}function $0(n,e,t,i){let r=Yc(sn(n,e,t)),a=Yc(sn(n,e,i)),s=Yc(sn(t,i,n)),o=Yc(sn(t,i,e));return r!==a&&s!==o||!(r!==0||!jc(n,t,e))||!(a!==0||!jc(n,i,e))||!(s!==0||!jc(t,n,i))||!(o!==0||!jc(t,e,i))}function jc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Yc(n){return n>0?1:n<0?-1:0}function bl(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function Z0(n,e){let t=new Rd(n.i,n.x,n.y),i=new Rd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Xm(n,e,t,i){let r=new Rd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var kr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];jm(e),Ym(i,e);let s=e.length;t.forEach(jm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Ym(i,t[l]);let o=oy(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function jm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ym(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hh=class n extends ot{constructor(e=new _l([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vy,x,S,L,w,U,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,S=g.computeFrenetFrames(h,!1),L=new D,w=new D,U=new D),d||(f=0,p=0,m=0,v=0);let C=o.extractPoints(c),H=C.shape,V=C.holes;if(!kr.isClockWise(H)){H=H.reverse();for(let W=0,R=V.length;W<R;W++){let N=V[W];kr.isClockWise(N)&&(V[W]=N.reverse())}}let q=kr.triangulateShape(H,V),Z=H;for(let W=0,R=V.length;W<R;W++){let N=V[W];H=H.concat(N)}function Q(W,R,N){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(R,N)}let se=H.length,ee=q.length;function oe(W,R,N){let E,O,M,I=W.x-R.x,A=W.y-R.y,z=N.x-W.x,G=N.y-W.y,X=I*I+A*A,le=I*G-A*z;if(Math.abs(le)>Number.EPSILON){let pe=Math.sqrt(X),ue=Math.sqrt(z*z+G*G),ce=R.x-A/pe,Se=R.y+I/pe,Ce=((N.x-G/ue-ce)*G-(N.y+z/ue-Se)*z)/(I*G-A*z);E=ce+I*Ce-W.x,O=Se+A*Ce-W.y;let Te=E*E+O*O;if(Te<=2)return new ye(E,O);M=Math.sqrt(Te/2)}else{let pe=!1;I>Number.EPSILON?z>Number.EPSILON&&(pe=!0):I<-Number.EPSILON?z<-Number.EPSILON&&(pe=!0):Math.sign(A)===Math.sign(G)&&(pe=!0),pe?(E=-A,O=I,M=Math.sqrt(X)):(E=I,O=A,M=Math.sqrt(X/2))}return new ye(E/M,O/M)}let j=[];for(let W=0,R=Z.length,N=R-1,E=W+1;W<R;W++,N++,E++)N===R&&(N=0),E===R&&(E=0),j[W]=oe(Z[W],Z[N],Z[E]);let re=[],ae,B=j.concat();for(let W=0,R=V.length;W<R;W++){let N=V[W];ae=[];for(let E=0,O=N.length,M=O-1,I=E+1;E<O;E++,M++,I++)M===O&&(M=0),I===O&&(I=0),ae[E]=oe(N[E],N[M],N[I]);re.push(ae),B=B.concat(ae)}for(let W=0;W<f;W++){let R=W/f,N=p*Math.cos(R*Math.PI/2),E=m*Math.sin(R*Math.PI/2)+v;for(let O=0,M=Z.length;O<M;O++){let I=Q(Z[O],j[O],E);ie(I.x,I.y,-N)}for(let O=0,M=V.length;O<M;O++){let I=V[O];ae=re[O];for(let A=0,z=I.length;A<z;A++){let G=Q(I[A],ae[A],E);ie(G.x,G.y,-N)}}}let $=m+v;for(let W=0;W<se;W++){let R=d?Q(H[W],B[W],$):H[W];_?(w.copy(S.normals[0]).multiplyScalar(R.x),L.copy(S.binormals[0]).multiplyScalar(R.y),U.copy(x[0]).add(w).add(L),ie(U.x,U.y,U.z)):ie(R.x,R.y,0)}for(let W=1;W<=h;W++)for(let R=0;R<se;R++){let N=d?Q(H[R],B[R],$):H[R];_?(w.copy(S.normals[W]).multiplyScalar(N.x),L.copy(S.binormals[W]).multiplyScalar(N.y),U.copy(x[W]).add(w).add(L),ie(U.x,U.y,U.z)):ie(N.x,N.y,u/h*W)}for(let W=f-1;W>=0;W--){let R=W/f,N=p*Math.cos(R*Math.PI/2),E=m*Math.sin(R*Math.PI/2)+v;for(let O=0,M=Z.length;O<M;O++){let I=Q(Z[O],j[O],E);ie(I.x,I.y,u+N)}for(let O=0,M=V.length;O<M;O++){let I=V[O];ae=re[O];for(let A=0,z=I.length;A<z;A++){let G=Q(I[A],ae[A],E);_?ie(G.x,G.y+x[h-1].y,x[h-1].x+N):ie(G.x,G.y,u+N)}}}function Y(W,R){let N=W.length;for(;--N>=0;){let E=N,O=N-1;O<0&&(O=W.length-1);for(let M=0,I=h+2*f;M<I;M++){let A=se*M,z=se*(M+1);b(R+E+A,R+O+A,R+O+z,R+E+z)}}}function ie(W,R,N){l.push(W),l.push(R),l.push(N)}function J(W,R,N){T(W),T(R),T(N);let E=r.length/3,O=y.generateTopUV(i,r,E-3,E-2,E-1);P(O[0]),P(O[1]),P(O[2])}function b(W,R,N,E){T(W),T(R),T(E),T(R),T(N),T(E);let O=r.length/3,M=y.generateSideWallUV(i,r,O-6,O-3,O-2,O-1);P(M[0]),P(M[1]),P(M[3]),P(M[1]),P(M[2]),P(M[3])}function T(W){r.push(l[3*W+0]),r.push(l[3*W+1]),r.push(l[3*W+2])}function P(W){a.push(W.x),a.push(W.y)}(function(){let W=r.length/3;if(d){let R=0,N=se*R;for(let E=0;E<ee;E++){let O=q[E];J(O[2]+N,O[1]+N,O[0]+N)}R=h+2*f,N=se*R;for(let E=0;E<ee;E++){let O=q[E];J(O[0]+N,O[1]+N,O[2]+N)}}else{for(let R=0;R<ee;R++){let N=q[R];J(N[2],N[1],N[0])}for(let R=0;R<ee;R++){let N=q[R];J(N[0]+se*h,N[1]+se*h,N[2]+se*h)}}i.addGroup(W,r.length/3-W,0)})(),(function(){let W=r.length/3,R=0;Y(Z,R),R+=Z.length;for(let N=0,E=V.length;N<E;N++){let O=V[N];Y(O,R),R+=O.length}i.addGroup(W,r.length/3-W,1)})()}this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new rh[r.type]().fromJSON(r)),new n(i,e.options)}},vy={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ye(a,s),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ye(s,1-l),new ye(c,1-u),new ye(d,1-m),new ye(v,1-g)]:[new ye(o,1-l),new ye(h,1-u),new ye(p,1-m),new ye(f,1-g)]}},uh=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},dh=class n extends Ma{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Kt=class n extends ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let S=x*u-a;m.push(S,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,S=y+c*(g+1),L=y+1+c*(g+1),w=y+1+c*g;p.push(x,S,w),p.push(S,L,w)}this.setIndex(p),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ba=class n extends ot{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new D,m=new ye;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,S=y+i+1,L=y+i+2,w=y+1;o.push(x,S,w),o.push(S,L,w)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ph=class n extends ot{constructor(e=new _l([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;kr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];kr.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=kr.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,S=y[1]+u,L=y[2]+u;i.push(x,S,L),l+=3}}this.setIndex(i),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Oi=class n extends ot{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new D,d=new D,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,S=0;g===0&&s===0?S=.5/t:g===i&&l===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){let w=L/t;u.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(w+S,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],S=h[g][y],L=h[g+1][y],w=h[g+1][y+1];(g!==0||s>0)&&p.push(x,S,w),(g!==i-1||l<Math.PI)&&p.push(S,L,w)}this.setIndex(p),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fh=class n extends Ma{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},eo=class n extends ot{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mh=class n extends ot{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,p=new D,m=new D,v=new D,f=new D,g=new D;for(let x=0;x<=i;++x){let S=x/i*a*Math.PI*2;y(S,a,s,e,p),y(S+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let L=0;L<=r;++L){let w=L/r*Math.PI*2,U=-t*Math.cos(w),_=t*Math.sin(w);u.x=p.x+(U*g.x+_*v.x),u.y=p.y+(U*g.y+_*v.y),u.z=p.z+(U*g.z+_*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(L/r)}}for(let x=1;x<=i;x++)for(let S=1;S<=r;S++){let L=(r+1)*(x-1)+(S-1),w=(r+1)*x+(S-1),U=(r+1)*x+S,_=(r+1)*(x-1)+S;o.push(L,w,_),o.push(w,U,_)}function y(x,S,L,w,U){let _=Math.cos(x),C=Math.sin(x),H=L/S*x,V=Math.cos(H);U.x=w*(2+V)*.5*_,U.y=w*(2+V)*C*.5,U.z=w*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gh=class n extends ot{constructor(e=new yl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new ye,h=new D,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let S=x/r*Math.PI*2,L=Math.sin(S),w=-Math.cos(S);l.x=w*g.x+L*y.x,l.y=w*g.y+L*y.y,l.z=w*g.z+L*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),S=(r+1)*f+g,L=(r+1)*(f-1)+g;m.push(y,x,L),m.push(x,S,L)}})()})(),this.setIndex(m),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vh=class extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),$m(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),$m(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $m(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var a2=Object.freeze({__proto__:null,BoxGeometry:zi,CapsuleGeometry:sh,CircleGeometry:Qs,ConeGeometry:oh,CylinderGeometry:qr,DodecahedronGeometry:lh,EdgesGeometry:ch,ExtrudeGeometry:hh,IcosahedronGeometry:uh,LatheGeometry:$a,OctahedronGeometry:dh,PlaneGeometry:Kt,PolyhedronGeometry:Ma,RingGeometry:ba,ShapeGeometry:ph,SphereGeometry:Oi,TetrahedronGeometry:fh,TorusGeometry:eo,TorusKnotGeometry:mh,TubeGeometry:gh,WireframeGeometry:vh});var bt=class extends ya{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yh=class extends ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xh=class extends ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $c(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ja=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Sd:a=e,o=2*t-i;break;case wd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sd:s=e,l=2*i-t;break;case wd:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,S=p*f-p*v;for(let L=0;L!==o;++L)a[L]=g*s[h+L]+y*s[c+L]+x*s[l+L]+S*s[u+L];return a}},Mh=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},bh=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$c(t,this.TimeBufferType),this.values=$c(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$c(e.times,Array),values:$c(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rl:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&yy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Zc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ni.prototype.TimeBufferType=Float32Array,Ni.prototype.ValueBufferType=Float32Array,Ni.prototype.DefaultInterpolation=Kc;var ma=class extends Ni{constructor(e,t,i){super(e,t,i)}};ma.prototype.ValueTypeName="bool",ma.prototype.ValueBufferType=Array,ma.prototype.DefaultInterpolation=rl,ma.prototype.InterpolantFactoryMethodLinear=void 0,ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Ni{};Sh.prototype.ValueTypeName="color";var wh=class extends Ni{};wh.prototype.ValueTypeName="number";var Th=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)rt.slerpFlat(a,0,s,c-o,s,c,l);return a}},wl=class extends Ni{InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};wl.prototype.ValueTypeName="quaternion",wl.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Ni{constructor(e,t,i){super(e,t,i)}};ga.prototype.ValueTypeName="string",ga.prototype.ValueBufferType=Array,ga.prototype.DefaultInterpolation=rl,ga.prototype.InterpolantFactoryMethodLinear=void 0,ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Ni{};Ah.prototype.ValueTypeName="vector";var Ld={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Eh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},J0=new Eh,to=class{constructor(e){this.manager=e!==void 0?e:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ch=class extends to{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ld.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=Xs("img");function l(){h(),Ld.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Ka=class extends to{constructor(e){super(e)}load(e,t,i,r){let a=new Xt,s=new Ch(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Tl=class extends Wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Al=class extends Tl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xd=new De,Zm=new D,Jm=new D,Pd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zm),Jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jm),t.updateMatrixWorld(),xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var s2=new De,o2=new D,l2=new D;var El=class extends xa{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Id=class extends Pd{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Id}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cl=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var c2=new De,h2=new De,u2=new De;var Rh=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var d2=new D,p2=new rt,f2=new D,m2=new D;var g2=new D,v2=new rt,y2=new D,x2=new D;var Mp="\\[\\]\\.:\\/",xy=new RegExp("["+Mp+"]","g"),_d="[^"+Mp+"]",_y="[^"+Mp.replace("\\.","")+"]",My=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",_d)+/(WCOD+)?/.source.replace("WCOD",_y)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d)+"$"),by=["material","materials","bones","map"],Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xy,"")}static parseTrackName(e){let t=My.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);by.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=class{constructor(n,e,t){let i=t||Zt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray],Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _2=new Float32Array(1);var M2=new De;var b2=new ye;var S2=new D,w2=new D;var T2=new D;var A2=new D,E2=new De,C2=new De;var R2=new D,L2=new We,P2=new We;var I2=new D,D2=new D,U2=new D;var N2=new D,F2=new xa;var z2=new pi;var B2=new D;function bp(n,e,t,i){let r=(function(a){switch(a){case er:case Od:return{byteLength:1,components:1};case ro:case kd:case ti:return{byteLength:2,components:1};case Xh:case jh:return{byteLength:2,components:4};case wa:case qh:case ei:return{byteLength:4,components:1};case Vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case so:case Yh:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case mn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Mg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function wy(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var pt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},_r={basic:{uniforms:ni([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:ni([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:ni([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:ni([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:ni([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:ni([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:ni([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:ni([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:ni([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:ni([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:ni([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:ni([Le.common,Le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:ni([Le.lights,Le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};_r.physical={uniforms:ni([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var tu={r:0,b:0,g:0},rs=new Cn,Ty=new De;function Ay(n,e,t,i,r,a,s){let o=new We(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(tu,xp(n)),i.buffers.color.setClear(tu.r,tu.g,tu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Il)?(c===void 0&&(c=new $e(new zi(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:is(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),rs.copy(g.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(rs)),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Nt,u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Kt(2,2),new Jt({name:"BackgroundMaterial",uniforms:is(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function Ey(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],S=[];for(let L=0;L<t;L++)y[L]=0,x[L]=0,S[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:S,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,S=a.enabledAttributes,L=a.attributeDivisors;x[g]=1,S[g]===0&&(n.enableVertexAttribArray(g),S[g]=1),L[g]!==y&&(n.vertexAttribDivisor(g,y),L[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,S=y.length;x<S;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,S,L,w,U){U===!0?n.vertexAttribIPointer(g,y,x,L,w):n.vertexAttribPointer(g,y,x,S,L,w)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,S,L){let w=!1,U=(function(_,C,H){let V=H.wireframe===!0,q=i[_.id];q===void 0&&(q={},i[_.id]=q);let Z=q[C.id];Z===void 0&&(Z={},q[C.id]=Z);let Q=Z[V];return Q===void 0&&(Q=c(n.createVertexArray()),Z[V]=Q),Q})(S,x,y);a!==U&&(a=U,o(a.object)),w=(function(_,C,H,V){let q=a.attributes,Z=C.attributes,Q=0,se=H.getAttributes();for(let ee in se)if(se[ee].location>=0){let oe=q[ee],j=Z[ee];if(j===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),oe===void 0||oe.attribute!==j||j&&oe.data!==j.data)return!0;Q++}return a.attributesNum!==Q||a.index!==V})(g,S,x,L),w&&(function(_,C,H,V){let q={},Z=C.attributes,Q=0,se=H.getAttributes();for(let ee in se)if(se[ee].location>=0){let oe=Z[ee];oe===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor));let j={};j.attribute=oe,oe&&oe.data&&(j.data=oe.data),q[ee]=j,Q++}a.attributes=q,a.attributesNum=Q,a.index=V})(g,S,x,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(_,C,H,V){h();let q=V.attributes,Z=H.getAttributes(),Q=C.defaultAttributeValues;for(let se in Z){let ee=Z[se];if(ee.location>=0){let oe=q[se];if(oe===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),oe!==void 0){let j=oe.normalized,re=oe.itemSize,ae=e.get(oe);if(ae===void 0)continue;let B=ae.buffer,$=ae.type,Y=ae.bytesPerElement,ie=$===n.INT||$===n.UNSIGNED_INT||oe.gpuType===qh;if(oe.isInterleavedBufferAttribute){let J=oe.data,b=J.stride,T=oe.offset;if(J.isInstancedInterleavedBuffer){for(let P=0;P<ee.locationSize;P++)d(ee.location+P,J.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let P=0;P<ee.locationSize;P++)u(ee.location+P);n.bindBuffer(n.ARRAY_BUFFER,B);for(let P=0;P<ee.locationSize;P++)m(ee.location+P,re/ee.locationSize,$,j,b*Y,(T+re/ee.locationSize*P)*Y,ie)}else{if(oe.isInstancedBufferAttribute){for(let J=0;J<ee.locationSize;J++)d(ee.location+J,oe.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let J=0;J<ee.locationSize;J++)u(ee.location+J);n.bindBuffer(n.ARRAY_BUFFER,B);for(let J=0;J<ee.locationSize;J++)m(ee.location+J,re/ee.locationSize,$,j,re*Y,re/ee.locationSize*J*Y,ie)}}else if(Q!==void 0){let j=Q[se];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(ee.location,j);break;case 3:n.vertexAttrib3fv(ee.location,j);break;case 4:n.vertexAttrib4fv(ee.location,j);break;default:n.vertexAttrib1fv(ee.location,j)}}}}p()})(g,y,x,S),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let S=y[x];for(let L in S)l(S[L].object),delete S[L];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let S=y[x];for(let L in S)l(S[L].object),delete S[L];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let S=x[g.id];for(let L in S)l(S[L].object),delete S[L];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Cy(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function Ry(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===mn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==er&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ei&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Ly(n){let e=this,t=null,i=0,r=!1,a=!1,s=new gr,o=new Ye,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,y,d);for(let S=0;S!==y;++S)x[S]=t[S];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Py(n){let e=new WeakMap;function t(r,a){return a===Gh?r.mapping=es:a===Hh&&(r.mapping=ts),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Gh||a===Hh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new $s(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var K0=[.125,.215,.35,.446,.526,.582],Ul=20,Sp=new El,Q0=new We,wp=null,Tp=0,Ap=0,Ep=!1,ss=(1+Math.sqrt(5))/2,lo=1/ss,eg=[new D(-ss,lo,0),new D(ss,lo,0),new D(-lo,0,ss),new D(lo,0,ss),new D(0,ss,-lo),new D(0,ss,lo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){wp=this._renderer.getRenderTarget(),Tp=this._renderer.getActiveCubeFace(),Ap=this._renderer.getActiveMipmapLevel(),Ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wp,Tp,Ap),this._renderer.xr.enabled=Ep,e.scissorTest=!1,nu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wp=this._renderer.getRenderTarget(),Tp=this._renderer.getActiveCubeFace(),Ap=this._renderer.getActiveMipmapLevel(),Ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:ti,format:mn,colorSpace:ja,depthBuffer:!1},r=tg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+K0.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=K0[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,S=6,L=3,w=2,U=1,_=new Float32Array(L*S*x),C=new Float32Array(w*S*x),H=new Float32Array(U*S*x);for(let q=0;q<x;q++){let Z=q%3*2/3-1,Q=q>2?0:-1,se=[Z,Q,0,Z+2/3,Q,0,Z+2/3,Q+1,0,Z,Q,0,Z+2/3,Q+1,0,Z,Q+1,0];_.set(se,L*S*q),C.set(y,w*S*q);let ee=[q,q,q,q,q,q];H.set(ee,U*S*q)}let V=new ot;V.setAttribute("position",new et(_,L)),V.setAttribute("uv",new et(C,w)),V.setAttribute("faceIndex",new et(H,U)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Ul),h=new D(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ul,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:zp(),fragmentShader:`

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
		`,blending:Sa,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Sp)}_sceneToCubeUV(e,t,i,r){let a=new An(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Q0),l.toneMapping=Xr,l.autoClear=!1;let u=new yi({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),d=new $e(new zi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(Q0),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;nu(r,f*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ng());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new $e(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;nu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Sp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=eg[(r-a-1)%eg.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):Ul;v>Ul&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let S=0;S<Ul;++S){let L=S/m,w=Math.exp(-L*L/2);f.push(w),S===0?g+=w:S<v&&(g+=2*w)}for(let S=0;S<f.length;S++)f[S]=f[S]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];nu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Sp)}};function tg(n,e,t){let i=new di(n,e,t);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ng(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zp(),fragmentShader:`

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
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function ig(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function zp(){return`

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
	`}function Iy(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Gh||a===Hh,o=a===es||a===ts;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new os(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new os(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Dy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ns("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Uy(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],S=v[f+2];c.push(y,x,x,S,S,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,S=f+2;c.push(y,x,x,S,S,y)}}}let p=new(yp(c)?hl:cl)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Ny(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function Fy(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function zy(n,e,t){let i=new WeakMap,r=new ut;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let L=new Float32Array(x*S*4*h),w=new va(L,x,S,h);w.type=ei,w.needsUpdate=!0;let U=4*y;for(let C=0;C<h;C++){let H=v[C],V=f[C],q=g[C],Z=x*S*4*C;for(let Q=0;Q<H.count;Q++){let se=Q*U;d===!0&&(r.fromBufferAttribute(H,Q),L[Z+se+0]=r.x,L[Z+se+1]=r.y,L[Z+se+2]=r.z,L[Z+se+3]=0),p===!0&&(r.fromBufferAttribute(V,Q),L[Z+se+4]=r.x,L[Z+se+5]=r.y,L[Z+se+6]=r.z,L[Z+se+7]=0),m===!0&&(r.fromBufferAttribute(q,Q),L[Z+se+8]=r.x,L[Z+se+9]=r.y,L[Z+se+10]=r.z,L[Z+se+11]=q.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new ye(x,S)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function By(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var bg=new Xt,rg=new fl(1,1),Sg=new va,wg=new js,Tg=new ul,ag=[],sg=[],og=new Float32Array(16),lg=new Float32Array(9),cg=new Float32Array(4);function ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=ag[r];if(a===void 0&&(a=new Float32Array(r),ag[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function au(n,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Rn(t,i))return;cg.set(i),n.uniformMatrix2fv(this.addr,!1,cg),Ln(t,i)}}function Wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Rn(t,i))return;lg.set(i),n.uniformMatrix3fv(this.addr,!1,lg),Ln(t,i)}}function qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Rn(t,i))return;og.set(i),n.uniformMatrix4fv(this.addr,!1,og),Ln(t,i)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function Zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function ex(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(rg.compareFunction=gp,a=rg):a=bg,t.setTexture2D(e||a,r)}function tx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wg,r)}function nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Tg,r)}function ix(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Sg,r)}function rx(n,e){n.uniform1fv(this.addr,e)}function ax(n,e){let t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function sx(n,e){let t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function ox(n,e){let t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function lx(n,e){let t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cx(n,e){let t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hx(n,e){let t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ux(n,e){n.uniform1iv(this.addr,e)}function dx(n,e){n.uniform2iv(this.addr,e)}function px(n,e){n.uniform3iv(this.addr,e)}function fx(n,e){n.uniform4iv(this.addr,e)}function mx(n,e){n.uniform1uiv(this.addr,e)}function gx(n,e){n.uniform2uiv(this.addr,e)}function vx(n,e){n.uniform3uiv(this.addr,e)}function yx(n,e){n.uniform4uiv(this.addr,e)}function xx(n,e,t){let i=this.cache,r=e.length,a=au(t,r);Rn(i,a)||(n.uniform1iv(this.addr,a),Ln(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||bg,a[s])}function _x(n,e,t){let i=this.cache,r=e.length,a=au(t,r);Rn(i,a)||(n.uniform1iv(this.addr,a),Ln(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||wg,a[s])}function Mx(n,e,t){let i=this.cache,r=e.length,a=au(t,r);Rn(i,a)||(n.uniform1iv(this.addr,a),Ln(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Tg,a[s])}function bx(n,e,t){let i=this.cache,r=e.length,a=au(t,r);Rn(i,a)||(n.uniform1iv(this.addr,a),Ln(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Sg,a[s])}var Rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Oy;case 35664:return ky;case 35665:return Vy;case 35666:return Gy;case 35674:return Hy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return jy;case 35668:case 35672:return Yy;case 35669:case 35673:return $y;case 5125:return Zy;case 36294:return Jy;case 36295:return Ky;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}})(t.type)}},Lp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return rx;case 35664:return ax;case 35665:return sx;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return fx;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}})(t.type)}},Pp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Cp=/(\w+)(\])?(\[|\.)?/g;function hg(n,e){n.seq.push(e),n.map[e.id]=e}function Sx(n,e,t){let i=n.name,r=i.length;for(Cp.lastIndex=0;;){let a=Cp.exec(i),s=Cp.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){hg(t,c===void 0?new Rp(o,n,e):new Lp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Pp(o),hg(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Sx(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ug(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var wx=0,dg=new Ye;function pg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Tx(n,e){let t=(function(i){At._getMatrix(dg,At.workingColorSpace,i);let r=`mat3( ${dg.elements.map((a=>a.toFixed(4)))} )`;switch(At.getTransfer(i)){case al:return[r,"LinearTransferOETF"];case Nt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ax(n,e){let t;switch(e){case x0:t="Linear";break;case _0:t="Reinhard";break;case M0:t="Cineon";break;case Vh:t="ACESFilmic";break;case S0:t="AgX";break;case w0:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new D;function Ex(){return At.getLuminanceCoefficients(iu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${iu.x.toFixed(4)}, ${iu.y.toFixed(4)}, ${iu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nl(n){return n!==""}function fg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(n){return n.replace(Cx,Lx)}var Rx=new Map;function Lx(n,e){let t=pt[e];if(t===void 0){let i=Rx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ip(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(n){return n.replace(Px,Ix)}function Ix(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function vg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Dx(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(V){let q="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===Ud?q="SHADOWMAP_TYPE_PCF":V.shadowMapType===Lh?q="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===xr&&(q="SHADOWMAP_TYPE_VSM"),q})(t),c=(function(V){let q="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case es:case ts:q="ENVMAP_TYPE_CUBE";break;case Il:q="ENVMAP_TYPE_CUBE_UV"}return q})(t),h=(function(V){let q="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===ts&&(q="ENVMAP_MODE_REFRACTION"),q})(t),u=(function(V){let q="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case g0:q="ENVMAP_BLENDING_MULTIPLY";break;case v0:q="ENVMAP_BLENDING_MIX";break;case y0:q="ENVMAP_BLENDING_ADD"}return q})(t),d=(function(V){let q=V.envMapCubeUVHeight;if(q===null)return null;let Z=Math.log2(q)-2,Q=1/q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:Q,maxMip:Z}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nl).join(`
`)})(t),m=(function(V){let q=[];for(let Z in V){let Q=V[Z];Q!==!1&&q.push("#define "+Z+" "+Q)}return q.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nl).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nl).join(`
`),g.length>0&&(g+=`
`)):(f=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nl).join(`
`),g=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nl).join(`
`)),s=Ip(s),s=fg(s,t),s=mg(s,t),o=Ip(o),o=fg(o,t),o=mg(o,t),s=gg(s),o=gg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,S=y+g+o,L=ug(r,r.VERTEX_SHADER,x),w=ug(r,r.FRAGMENT_SHADER,S);function U(V){if(n.debug.checkShaderErrors){let q=r.getProgramInfoLog(v).trim(),Z=r.getShaderInfoLog(L).trim(),Q=r.getShaderInfoLog(w).trim(),se=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,L,w);else{let oe=pg(r,L,"vertex"),j=pg(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+q+`
`+oe+`
`+j)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):Z!==""&&Q!==""||(ee=!1);ee&&(V.diagnostics={runnable:se,programLog:q,vertexShader:{log:Z,prefix:f},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(L),r.deleteShader(w),_=new co(r,v),C=(function(q,Z){let Q={},se=q.getProgramParameter(Z,q.ACTIVE_ATTRIBUTES);for(let ee=0;ee<se;ee++){let oe=q.getActiveAttrib(Z,ee),j=oe.name,re=1;oe.type===q.FLOAT_MAT2&&(re=2),oe.type===q.FLOAT_MAT3&&(re=3),oe.type===q.FLOAT_MAT4&&(re=4),Q[j]={type:oe.type,location:q.getAttribLocation(Z,j),locationSize:re}}return Q})(r,v)}let _,C;r.attachShader(v,L),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&U(this),_},this.getAttributes=function(){return C===void 0&&U(this),C};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(v,37297)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=w,this}var Ux=0,Dp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Up(e),t.set(e,i)),i}},Up=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Nx(n,e,t,i,r,a,s){let o=new ll,l=new Dp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,S){let L=x.fog,w=S.geometry,U=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||U),C=_&&_.mapping===Il?_.image.height:null,H=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let V=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,q=V!==void 0?V.length:0,Z,Q,se,ee,oe=0;if(w.morphAttributes.position!==void 0&&(oe=1),w.morphAttributes.normal!==void 0&&(oe=2),w.morphAttributes.color!==void 0&&(oe=3),H){let un=_r[H];Z=un.vertexShader,Q=un.fragmentShader}else Z=f.vertexShader,Q=f.fragmentShader,l.update(f),se=l.getVertexShaderID(f),ee=l.getFragmentShaderID(f);let j=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),ae=S.isInstancedMesh===!0,B=S.isBatchedMesh===!0,$=!!f.map,Y=!!f.matcap,ie=!!_,J=!!f.aoMap,b=!!f.lightMap,T=!!f.bumpMap,P=!!f.normalMap,W=!!f.displacementMap,R=!!f.emissiveMap,N=!!f.metalnessMap,E=!!f.roughnessMap,O=f.anisotropy>0,M=f.clearcoat>0,I=f.dispersion>0,A=f.iridescence>0,z=f.sheen>0,G=f.transmission>0,X=O&&!!f.anisotropyMap,le=M&&!!f.clearcoatMap,pe=M&&!!f.clearcoatNormalMap,ue=M&&!!f.clearcoatRoughnessMap,ce=A&&!!f.iridescenceMap,Se=A&&!!f.iridescenceThicknessMap,Ce=z&&!!f.sheenColorMap,Te=z&&!!f.sheenRoughnessMap,He=!!f.specularMap,Oe=!!f.specularColorMap,Fe=!!f.specularIntensityMap,Ae=G&&!!f.transmissionMap,ke=G&&!!f.thicknessMap,Qe=!!f.gradientMap,Ot=!!f.alphaMap,wn=f.alphaTest>0,kt=!!f.alphaHash,Tn=!!f.extensions,$n=Xr;f.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||($n=n.toneMapping));let K={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:Q,defines:f.defines,customVertexShaderID:se,customFragmentShaderID:ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:B,batchingColor:B&&S._colorsTexture!==null,instancing:ae,instancingColor:ae&&S.instanceColor!==null,instancingMorph:ae&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ja,alphaToCoverage:!!f.alphaToCoverage,map:$,matcap:Y,envMap:ie,envMapMode:ie&&_.mapping,envMapCubeUVHeight:C,aoMap:J,lightMap:b,bumpMap:T,normalMap:P,displacementMap:d&&W,emissiveMap:R,normalMapObjectSpace:P&&f.normalMapType===N0,normalMapTangentSpace:P&&f.normalMapType===U0,metalnessMap:N,roughnessMap:E,anisotropy:O,anisotropyMap:X,clearcoat:M,clearcoatMap:le,clearcoatNormalMap:pe,clearcoatRoughnessMap:ue,dispersion:I,iridescence:A,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:z,sheenColorMap:Ce,sheenRoughnessMap:Te,specularMap:He,specularColorMap:Oe,specularIntensityMap:Fe,transmission:G,transmissionMap:Ae,thicknessMap:ke,gradientMap:Qe,opaque:f.transparent===!1&&f.blending===Rl&&f.alphaToCoverage===!1,alphaMap:Ot,alphaTest:wn,alphaHash:kt,combine:f.combine,mapUv:$&&v(f.map.channel),aoMapUv:J&&v(f.aoMap.channel),lightMapUv:b&&v(f.lightMap.channel),bumpMapUv:T&&v(f.bumpMap.channel),normalMapUv:P&&v(f.normalMap.channel),displacementMapUv:W&&v(f.displacementMap.channel),emissiveMapUv:R&&v(f.emissiveMap.channel),metalnessMapUv:N&&v(f.metalnessMap.channel),roughnessMapUv:E&&v(f.roughnessMap.channel),anisotropyMapUv:X&&v(f.anisotropyMap.channel),clearcoatMapUv:le&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(f.sheenRoughnessMap.channel),specularMapUv:He&&v(f.specularMap.channel),specularColorMapUv:Oe&&v(f.specularColorMap.channel),specularIntensityMapUv:Fe&&v(f.specularIntensityMap.channel),transmissionMapUv:Ae&&v(f.transmissionMap.channel),thicknessMapUv:ke&&v(f.thicknessMap.channel),alphaMapUv:Ot&&v(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(P||O),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!w.attributes.uv&&($||Ot),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:re,skinning:S.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:$n,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&At.getTransfer(f.map.colorSpace)===Nt,decodeVideoTextureEmissive:R&&f.emissiveMap.isVideoTexture===!0&&At.getTransfer(f.emissiveMap.colorSpace)===Nt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ft,flipSided:f.side===fi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Tn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tn&&f.extensions.multiDraw===!0||B)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return K.vertexUv1s=c.has(1),K.vertexUv2s=c.has(2),K.vertexUv3s=c.has(3),c.clear(),K},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=_r[g];y=Y0.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,S=h.length;x<S;x++){let L=h[x];if(L.cacheKey===g){y=L,++y.usedTimes;break}}return y===void 0&&(y=new Dx(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Fx(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xg(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||zx),i.length>1&&i.sort(o||yg),r.length>1&&r.sort(o||yg)}}}function Bx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new xg,n.set(e,[r])):t>=i.length?(r=new xg,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var kx=0;function Vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gx(n){let e=new Ox,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new De,s=new De;return{setup:function(o){let l=0,c=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,S=0,L=0;o.sort(Vx);for(let U=0,_=o.length;U<_;U++){let C=o[U],H=C.color,V=C.intensity,q=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=H.r*V,c+=H.g*V,h+=H.b*V;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(C.sh.coefficients[Q],V);L++}else if(C.isDirectionalLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,ee=t.get(C);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,i.directionalShadow[u]=ee,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=C.shadow.matrix,f++}i.directional[u]=Q,u++}else if(C.isSpotLight){let Q=e.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(H).multiplyScalar(V),Q.distance=q,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[p]=Q;let se=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,se.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[p]=se.matrix,C.castShadow){let ee=t.get(C);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,i.spotShadow[p]=ee,i.spotShadowMap[p]=Z,y++}p++}else if(C.isRectAreaLight){let Q=e.get(C);Q.color.copy(H).multiplyScalar(V),Q.halfWidth.set(.5*C.width,0,0),Q.halfHeight.set(0,.5*C.height,0),i.rectArea[m]=Q,m++}else if(C.isPointLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let se=C.shadow,ee=t.get(C);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,ee.shadowCameraNear=se.camera.near,ee.shadowCameraFar=se.camera.far,i.pointShadow[d]=ee,i.pointShadowMap[d]=Z,i.pointShadowMatrix[d]=C.shadow.matrix,g++}i.point[d]=Q,d++}else if(C.isHemisphereLight){let Q=e.get(C);Q.skyColor.copy(C.color).multiplyScalar(V),Q.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[v]=Q,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let w=i.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===p&&w.rectAreaLength===m&&w.hemiLength===v&&w.numDirectionalShadows===f&&w.numPointShadows===g&&w.numSpotShadows===y&&w.numSpotMaps===x&&w.numLightProbes===L||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-S,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=L,w.directionalLength=u,w.pointLength=d,w.spotLength=p,w.rectAreaLength=m,w.hemiLength=v,w.numDirectionalShadows=f,w.numPointShadows=g,w.numSpotShadows=y,w.numSpotMaps=x,w.numLightProbes=L,i.version=kx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function _g(n){let e=new Gx(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Hx(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new _g(n),e.set(t,[a])):i>=r.length?(a=new _g(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function Wx(n,e,t){let i=new Wr,r=new ye,a=new ye,s=new ut,o=new yh({depthPacking:D0}),l=new xh,c={},h=t.maxTextureSize,u={[no]:fi,[fi]:no,[Ft]:Ft},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ot;m.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let g=this.type;function y(w,U){let _=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new di(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(U,null,_,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(U,null,_,p,v,null)}function x(w,U,_,C){let H=null,V=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(V!==void 0)H=V;else if(H=_.isPointLight===!0?l:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let q=H.uuid,Z=U.uuid,Q=c[q];Q===void 0&&(Q={},c[q]=Q);let se=Q[Z];se===void 0&&(se=H.clone(),Q[Z]=se,U.addEventListener("dispose",L)),H=se}return H.visible=U.visible,H.wireframe=U.wireframe,H.side=C===xr?U.shadowSide!==null?U.shadowSide:U.side:U.shadowSide!==null?U.shadowSide:u[U.side],H.alphaMap=U.alphaMap,H.alphaTest=U.alphaTest,H.map=U.map,H.clipShadows=U.clipShadows,H.clippingPlanes=U.clippingPlanes,H.clipIntersection=U.clipIntersection,H.displacementMap=U.displacementMap,H.displacementScale=U.displacementScale,H.displacementBias=U.displacementBias,H.wireframeLinewidth=U.wireframeLinewidth,H.linewidth=U.linewidth,_.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(n.properties.get(H).light=_),H}function S(w,U,_,C,H){if(w.visible===!1)return;if(w.layers.test(U.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===xr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let q=e.update(w),Z=w.material;if(Array.isArray(Z)){let Q=q.groups;for(let se=0,ee=Q.length;se<ee;se++){let oe=Q[se],j=Z[oe.materialIndex];if(j&&j.visible){let re=x(w,j,C,H);w.onBeforeShadow(n,w,U,_,q,re,oe),n.renderBufferDirect(_,null,q,re,w,oe),w.onAfterShadow(n,w,U,_,q,re,oe)}}}else if(Z.visible){let Q=x(w,Z,C,H);w.onBeforeShadow(n,w,U,_,q,Q,null),n.renderBufferDirect(_,null,q,Q,w,null),w.onAfterShadow(n,w,U,_,q,Q,null)}}let V=w.children;for(let q=0,Z=V.length;q<Z;q++)S(V[q],U,_,C,H)}function L(w){w.target.removeEventListener("dispose",L);for(let U in c){let _=c[U],C=w.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}this.render=function(w,U,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let C=n.getRenderTarget(),H=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Sa),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=g!==xr&&this.type===xr,Q=g===xr&&this.type!==xr;for(let se=0,ee=w.length;se<ee;se++){let oe=w[se],j=oe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let re=j.getFrameExtents();if(r.multiply(re),a.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/re.x),r.x=a.x*re.x,j.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/re.y),r.y=a.y*re.y,j.mapSize.y=a.y)),j.map===null||Z===!0||Q===!0){let B=this.type!==xr?{minFilter:Fi,magFilter:Fi}:{};j.map!==null&&j.map.dispose(),j.map=new di(r.x,r.y,B),j.map.texture.name=oe.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let ae=j.getViewportCount();for(let B=0;B<ae;B++){let $=j.getViewport(B);s.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),q.viewport(s),j.updateMatrices(oe,B),i=j.getFrustum(),S(U,_,j.camera,oe,this.type)}j.isPointLightShadow!==!0&&this.type===xr&&y(j,_),j.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(C,H,V)}}var qx={[Uh]:Nh,[Fh]:Oh,[zh]:kh,[Pl]:Bh,[Nh]:Uh,[Oh]:Fh,[kh]:zh,[Bh]:Pl};function Xx(n,e){let t=new function(){let E=!1,O=new ut,M=null,I=new ut(0,0,0,0);return{setMask:function(A){M===A||E||(n.colorMask(A,A,A,A),M=A)},setLocked:function(A){E=A},setClear:function(A,z,G,X,le){le===!0&&(A*=X,z*=X,G*=X),O.set(A,z,G,X),I.equals(O)===!1&&(n.clearColor(A,z,G,X),I.copy(O))},reset:function(){E=!1,M=null,I.set(-1,0,0,0)}}},i=new function(){let E=!1,O=!1,M=null,I=null,A=null;return{setReversed:function(z){if(O!==z){let G=e.get("EXT_clip_control");O?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT);let X=A;A=null,this.setClear(X)}O=z},getReversed:function(){return O},setTest:function(z){z?ie(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(z){M===z||E||(n.depthMask(z),M=z)},setFunc:function(z){if(O&&(z=qx[z]),I!==z){switch(z){case Uh:n.depthFunc(n.NEVER);break;case Nh:n.depthFunc(n.ALWAYS);break;case Fh:n.depthFunc(n.LESS);break;case Pl:n.depthFunc(n.LEQUAL);break;case zh:n.depthFunc(n.EQUAL);break;case Bh:n.depthFunc(n.GEQUAL);break;case Oh:n.depthFunc(n.GREATER);break;case kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}I=z}},setLocked:function(z){E=z},setClear:function(z){A!==z&&(O&&(z=1-z),n.clearDepth(z),A=z)},reset:function(){E=!1,M=null,I=null,A=null,O=!1}}},r=new function(){let E=!1,O=null,M=null,I=null,A=null,z=null,G=null,X=null,le=null;return{setTest:function(pe){E||(pe?ie(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(pe){O===pe||E||(n.stencilMask(pe),O=pe)},setFunc:function(pe,ue,ce){M===pe&&I===ue&&A===ce||(n.stencilFunc(pe,ue,ce),M=pe,I=ue,A=ce)},setOp:function(pe,ue,ce){z===pe&&G===ue&&X===ce||(n.stencilOp(pe,ue,ce),z=pe,G=ue,X=ce)},setLocked:function(pe){E=pe},setClear:function(pe){le!==pe&&(n.clearStencil(pe),le=pe)},reset:function(){E=!1,O=null,M=null,I=null,A=null,z=null,G=null,X=null,le=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,S=new We(0,0,0),L=0,w=!1,U=null,_=null,C=null,H=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Q=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(se)[1]),Z=Q>=1):se.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Z=Q>=2);let ee=null,oe={},j=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),ae=new ut().fromArray(j),B=new ut().fromArray(re);function $(E,O,M,I){let A=new Uint8Array(4),z=n.createTexture();n.bindTexture(E,z),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let G=0;G<M;G++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,I,0,n.RGBA,n.UNSIGNED_BYTE,A):n.texImage2D(O+G,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,A);return z}let Y={};function ie(E){o[E]!==!0&&(n.enable(E),o[E]=!0)}function J(E){o[E]!==!1&&(n.disable(E),o[E]=!1)}Y[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ie(n.DEPTH_TEST),i.setFunc(Pl),W(!1),R(Dd),ie(n.CULL_FACE),P(Sa);let b={[io]:n.FUNC_ADD,[e0]:n.FUNC_SUBTRACT,[t0]:n.FUNC_REVERSE_SUBTRACT};b[n0]=n.MIN,b[i0]=n.MAX;let T={[Ih]:n.ZERO,[r0]:n.ONE,[a0]:n.SRC_COLOR,[Dh]:n.SRC_ALPHA,[u0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[o0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[d0]:n.CONSTANT_COLOR,[p0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[m0]:n.ONE_MINUS_CONSTANT_ALPHA};function P(E,O,M,I,A,z,G,X,le,pe){if(E!==Sa){if(d===!1&&(ie(n.BLEND),d=!0),E===Ph)A=A||O,z=z||M,G=G||I,O===m&&A===g||(n.blendEquationSeparate(b[O],b[A]),m=O,g=A),M===v&&I===f&&z===y&&G===x||(n.blendFuncSeparate(T[M],T[I],T[z],T[G]),v=M,f=I,y=z,x=G),X.equals(S)!==!1&&le===L||(n.blendColor(X.r,X.g,X.b,le),S.copy(X),L=le),p=E,w=!1;else if(E!==p||pe!==w){if(m===io&&g===io||(n.blendEquation(n.FUNC_ADD),m=io,g=io),pe)switch(E){case Rl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nd:n.blendFunc(n.ONE,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case Rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}v=null,f=null,y=null,x=null,S.set(0,0,0),L=0,p=E,w=pe}}else d===!0&&(J(n.BLEND),d=!1)}function W(E){U!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),U=E)}function R(E){E!==Km?(ie(n.CULL_FACE),E!==_&&(E===Dd?n.cullFace(n.BACK):E===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),_=E}function N(E,O,M){E?(ie(n.POLYGON_OFFSET_FILL),H===O&&V===M||(n.polygonOffset(O,M),H=O,V=M)):J(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ie,disable:J,bindFramebuffer:function(E,O){return l[E]!==O&&(n.bindFramebuffer(E,O),l[E]=O,E===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=O),E===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(E,O){let M=h,I=!1;if(E){M=c.get(O),M===void 0&&(M=[],c.set(O,M));let A=E.textures;if(M.length!==A.length||M[0]!==n.COLOR_ATTACHMENT0){for(let z=0,G=A.length;z<G;z++)M[z]=n.COLOR_ATTACHMENT0+z;M.length=A.length,I=!0}}else M[0]!==n.BACK&&(M[0]=n.BACK,I=!0);I&&n.drawBuffers(M)},useProgram:function(E){return u!==E&&(n.useProgram(E),u=E,!0)},setBlending:P,setMaterial:function(E,O){E.side===Ft?J(n.CULL_FACE):ie(n.CULL_FACE);let M=E.side===fi;O&&(M=!M),W(M),E.blending===Rl&&E.transparent===!1?P(Sa):P(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),i.setFunc(E.depthFunc),i.setTest(E.depthTest),i.setMask(E.depthWrite),t.setMask(E.colorWrite);let I=E.stencilWrite;r.setTest(I),I&&(r.setMask(E.stencilWriteMask),r.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),r.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),N(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:W,setCullFace:R,setLineWidth:function(E){E!==C&&(Z&&n.lineWidth(E),C=E)},setPolygonOffset:N,setScissorTest:function(E){E?ie(n.SCISSOR_TEST):J(n.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=n.TEXTURE0+q-1),ee!==E&&(n.activeTexture(E),ee=E)},bindTexture:function(E,O,M){M===void 0&&(M=ee===null?n.TEXTURE0+q-1:ee);let I=oe[M];I===void 0&&(I={type:void 0,texture:void 0},oe[M]=I),I.type===E&&I.texture===O||(ee!==M&&(n.activeTexture(M),ee=M),n.bindTexture(E,O||Y[E]),I.type=E,I.texture=O)},unbindTexture:function(){let E=oe[ee];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,O){let M=s.get(O);M===void 0&&(M=new WeakMap,s.set(O,M));let I=M.get(E);I===void 0&&(I=n.getUniformBlockIndex(O,E.name),M.set(E,I))},uniformBlockBinding:function(E,O){let M=s.get(O).get(E);a.get(O)!==M&&(n.uniformBlockBinding(O,M,E.__bindingPointIndex),a.set(O,M))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){ae.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),ae.copy(E))},viewport:function(E){B.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),B.copy(E))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ee=null,oe={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,S=new We(0,0,0),L=0,w=!1,U=null,_=null,C=null,H=null,V=null,ae.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function jx(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,T){return p?new OffscreenCanvas(b,T):Xs("canvas")}function v(b,T,P){let W=1,R=J(b);if((R.width>P||R.height>P)&&(W=P/Math.max(R.width,R.height)),W<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let N=Math.floor(W*R.width),E=Math.floor(W*R.height);u===void 0&&(u=m(N,E));let O=T?m(N,E):u;return O.width=N,O.height=E,O.getContext("2d").drawImage(b,0,0,N,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+N+"x"+E+")."),O}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),b}return b}function f(b){return b.generateMipmaps}function g(b){n.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(b,T,P,W,R=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let N=T;if(T===n.RED&&(P===n.FLOAT&&(N=n.R32F),P===n.HALF_FLOAT&&(N=n.R16F),P===n.UNSIGNED_BYTE&&(N=n.R8)),T===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(N=n.R8UI),P===n.UNSIGNED_SHORT&&(N=n.R16UI),P===n.UNSIGNED_INT&&(N=n.R32UI),P===n.BYTE&&(N=n.R8I),P===n.SHORT&&(N=n.R16I),P===n.INT&&(N=n.R32I)),T===n.RG&&(P===n.FLOAT&&(N=n.RG32F),P===n.HALF_FLOAT&&(N=n.RG16F),P===n.UNSIGNED_BYTE&&(N=n.RG8)),T===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(N=n.RG8UI),P===n.UNSIGNED_SHORT&&(N=n.RG16UI),P===n.UNSIGNED_INT&&(N=n.RG32UI),P===n.BYTE&&(N=n.RG8I),P===n.SHORT&&(N=n.RG16I),P===n.INT&&(N=n.RG32I)),T===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(N=n.RGB8UI),P===n.UNSIGNED_SHORT&&(N=n.RGB16UI),P===n.UNSIGNED_INT&&(N=n.RGB32UI),P===n.BYTE&&(N=n.RGB8I),P===n.SHORT&&(N=n.RGB16I),P===n.INT&&(N=n.RGB32I)),T===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),P===n.UNSIGNED_INT&&(N=n.RGBA32UI),P===n.BYTE&&(N=n.RGBA8I),P===n.SHORT&&(N=n.RGBA16I),P===n.INT&&(N=n.RGBA32I)),T===n.RGB&&P===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),T===n.RGBA){let E=R?al:At.getTransfer(W);P===n.FLOAT&&(N=n.RGBA32F),P===n.HALF_FLOAT&&(N=n.RGBA16F),P===n.UNSIGNED_BYTE&&(N=E===Nt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return N!==n.R16F&&N!==n.R32F&&N!==n.RG16F&&N!==n.RG32F&&N!==n.RGBA16F&&N!==n.RGBA32F||e.get("EXT_color_buffer_float"),N}function S(b,T){let P;return b?T===null||T===wa||T===ao?P=n.DEPTH24_STENCIL8:T===ei?P=n.DEPTH32F_STENCIL8:T===ro&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wa||T===ao?P=n.DEPTH_COMPONENT24:T===ei?P=n.DEPTH_COMPONENT32F:T===ro&&(P=n.DEPTH_COMPONENT16),P}function L(b,T){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==Fi&&b.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?T.mipmaps.length:1}function w(b){let T=b.target;T.removeEventListener("dispose",w),(function(P){let W=i.get(P);if(W.__webglInit===void 0)return;let R=P.source,N=d.get(R);if(N){let E=N[W.__cacheKey];E.usedTimes--,E.usedTimes===0&&_(P),Object.keys(N).length===0&&d.delete(R)}i.remove(P)})(T),T.isVideoTexture&&h.delete(T)}function U(b){let T=b.target;T.removeEventListener("dispose",U),(function(P){let W=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(W.__webglFramebuffer[N]))for(let E=0;E<W.__webglFramebuffer[N].length;E++)n.deleteFramebuffer(W.__webglFramebuffer[N][E]);else n.deleteFramebuffer(W.__webglFramebuffer[N]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[N])}else{if(Array.isArray(W.__webglFramebuffer))for(let N=0;N<W.__webglFramebuffer.length;N++)n.deleteFramebuffer(W.__webglFramebuffer[N]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let N=0;N<W.__webglColorRenderbuffer.length;N++)W.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[N]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}let R=P.textures;for(let N=0,E=R.length;N<E;N++){let O=i.get(R[N]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),s.memory.textures--),i.remove(R[N])}i.remove(P)})(T)}function _(b){let T=i.get(b);n.deleteTexture(T.__webglTexture);let P=b.source;delete d.get(P)[T.__cacheKey],s.memory.textures--}let C=0;function H(b,T){let P=i.get(b);if(b.isVideoTexture&&(function(W){let R=s.render.frame;h.get(W)!==R&&(h.set(W,R),W.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void ee(P,b,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+T)}let V={[Fn]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},q={[Fi]:n.NEAREST,[A0]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Wh]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Z={[F0]:n.NEVER,[G0]:n.ALWAYS,[z0]:n.LESS,[gp]:n.LEQUAL,[B0]:n.EQUAL,[V0]:n.GEQUAL,[O0]:n.GREATER,[k0]:n.NOTEQUAL};function Q(b,T){if(T.type!==ei||e.has("OES_texture_float_linear")!==!1||T.magFilter!==En&&T.magFilter!==Wh&&T.magFilter!==Dl&&T.magFilter!==Ei&&T.minFilter!==En&&T.minFilter!==Wh&&T.minFilter!==Dl&&T.minFilter!==Ei||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,V[T.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,V[T.wrapT]),b!==n.TEXTURE_3D&&b!==n.TEXTURE_2D_ARRAY||n.texParameteri(b,n.TEXTURE_WRAP_R,V[T.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,q[T.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fi||T.minFilter!==Dl&&T.minFilter!==Ei||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function se(b,T){let P=!1;b.__webglInit===void 0&&(b.__webglInit=!0,T.addEventListener("dispose",w));let W=T.source,R=d.get(W);R===void 0&&(R={},d.set(W,R));let N=(function(E){let O=[];return O.push(E.wrapS),O.push(E.wrapT),O.push(E.wrapR||0),O.push(E.magFilter),O.push(E.minFilter),O.push(E.anisotropy),O.push(E.internalFormat),O.push(E.format),O.push(E.type),O.push(E.generateMipmaps),O.push(E.premultiplyAlpha),O.push(E.flipY),O.push(E.unpackAlignment),O.push(E.colorSpace),O.join()})(T);if(N!==b.__cacheKey){R[N]===void 0&&(R[N]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,P=!0),R[N].usedTimes++;let E=R[b.__cacheKey];E!==void 0&&(R[b.__cacheKey].usedTimes--,E.usedTimes===0&&_(T)),b.__cacheKey=N,b.__webglTexture=R[N].texture}return P}function ee(b,T,P){let W=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=n.TEXTURE_3D);let R=se(b,T),N=T.source;t.bindTexture(W,b.__webglTexture,n.TEXTURE0+P);let E=i.get(N);if(N.version!==E.__version||R===!0){t.activeTexture(n.TEXTURE0+P);let O=At.getPrimaries(At.workingColorSpace),M=T.colorSpace===jr?null:At.getPrimaries(T.colorSpace),I=T.colorSpace===jr||O===M?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let A=v(T.image,!1,r.maxTextureSize);A=ie(T,A);let z=a.convert(T.format,T.colorSpace),G=a.convert(T.type),X,le=x(T.internalFormat,z,G,T.colorSpace,T.isVideoTexture);Q(W,T);let pe=T.mipmaps,ue=T.isVideoTexture!==!0,ce=E.__version===void 0||R===!0,Se=N.dataReady,Ce=L(T,A);if(T.isDepthTexture)le=S(T.format===Xa,T.type),ce&&(ue?t.texStorage2D(n.TEXTURE_2D,1,le,A.width,A.height):t.texImage2D(n.TEXTURE_2D,0,le,A.width,A.height,0,z,G,null));else if(T.isDataTexture)if(pe.length>0){ue&&ce&&t.texStorage2D(n.TEXTURE_2D,Ce,le,pe[0].width,pe[0].height);for(let Te=0,He=pe.length;Te<He;Te++)X=pe[Te],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,X.width,X.height,z,G,X.data):t.texImage2D(n.TEXTURE_2D,Te,le,X.width,X.height,0,z,G,X.data);T.generateMipmaps=!1}else ue?(ce&&t.texStorage2D(n.TEXTURE_2D,Ce,le,A.width,A.height),Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,z,G,A.data)):t.texImage2D(n.TEXTURE_2D,0,le,A.width,A.height,0,z,G,A.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,le,pe[0].width,pe[0].height,A.depth);for(let Te=0,He=pe.length;Te<He;Te++)if(X=pe[Te],T.format!==mn)if(z!==null)if(ue){if(Se)if(T.layerUpdates.size>0){let Oe=bp(X.width,X.height,T.format,T.type);for(let Fe of T.layerUpdates){let Ae=X.data.subarray(Fe*Oe/X.data.BYTES_PER_ELEMENT,(Fe+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,X.width,X.height,1,z,Ae)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,X.width,X.height,A.depth,z,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,le,X.width,X.height,A.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,X.width,X.height,A.depth,z,G,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,le,X.width,X.height,A.depth,0,z,G,X.data)}else{ue&&ce&&t.texStorage2D(n.TEXTURE_2D,Ce,le,pe[0].width,pe[0].height);for(let Te=0,He=pe.length;Te<He;Te++)X=pe[Te],T.format!==mn?z!==null?ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,X.width,X.height,z,X.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,le,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,X.width,X.height,z,G,X.data):t.texImage2D(n.TEXTURE_2D,Te,le,X.width,X.height,0,z,G,X.data)}else if(T.isDataArrayTexture)if(ue){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,le,A.width,A.height,A.depth),Se)if(T.layerUpdates.size>0){let Te=bp(A.width,A.height,T.format,T.type);for(let He of T.layerUpdates){let Oe=A.data.subarray(He*Te/A.data.BYTES_PER_ELEMENT,(He+1)*Te/A.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,A.width,A.height,1,z,G,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,z,G,A.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,A.width,A.height,A.depth,0,z,G,A.data);else if(T.isData3DTexture)ue?(ce&&t.texStorage3D(n.TEXTURE_3D,Ce,le,A.width,A.height,A.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,z,G,A.data)):t.texImage3D(n.TEXTURE_3D,0,le,A.width,A.height,A.depth,0,z,G,A.data);else if(T.isFramebufferTexture){if(ce)if(ue)t.texStorage2D(n.TEXTURE_2D,Ce,le,A.width,A.height);else{let Te=A.width,He=A.height;for(let Oe=0;Oe<Ce;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,le,Te,He,0,z,G,null),Te>>=1,He>>=1}}else if(pe.length>0){if(ue&&ce){let Te=J(pe[0]);t.texStorage2D(n.TEXTURE_2D,Ce,le,Te.width,Te.height)}for(let Te=0,He=pe.length;Te<He;Te++)X=pe[Te],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,z,G,X):t.texImage2D(n.TEXTURE_2D,Te,le,z,G,X);T.generateMipmaps=!1}else if(ue){if(ce){let Te=J(A);t.texStorage2D(n.TEXTURE_2D,Ce,le,Te.width,Te.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z,G,A)}else t.texImage2D(n.TEXTURE_2D,0,le,z,G,A);f(T)&&g(W),E.__version=N.version,T.onUpdate&&T.onUpdate(T)}b.__version=T.version}function oe(b,T,P,W,R,N){let E=a.convert(P.format,P.colorSpace),O=a.convert(P.type),M=x(P.internalFormat,E,O,P.colorSpace),I=i.get(T),A=i.get(P);if(A.__renderTarget=T,!I.__hasExternalTextures){let z=Math.max(1,T.width>>N),G=Math.max(1,T.height>>N);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,N,M,z,G,T.depth,0,E,O,null):t.texImage2D(R,N,M,z,G,0,E,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Y(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,R,A.__webglTexture,0,$(T)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,R,A.__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(b,T,P){if(n.bindRenderbuffer(n.RENDERBUFFER,b),T.depthBuffer){let W=T.depthTexture,R=W&&W.isDepthTexture?W.type:null,N=S(T.stencilBuffer,R),E=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=$(T);Y(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,N,T.width,T.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,N,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,N,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,b)}else{let W=T.textures;for(let R=0;R<W.length;R++){let N=W[R],E=a.convert(N.format,N.colorSpace),O=a.convert(N.type),M=x(N.internalFormat,E,O,N.colorSpace),I=$(T);P&&Y(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,M,T.width,T.height):Y(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,M,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,M,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(b){let T=i.get(b),P=b.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){let R=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",R)};W.addEventListener("dispose",R),T.__depthDisposeCallback=R}T.__boundDepthTexture=W}if(b.depthTexture&&!T.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");(function(W,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(R.depthTexture);N.__renderTarget=R,N.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let E=N.__webglTexture,O=$(R);if(R.depthTexture.format===Ws)Y(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0);else{if(R.depthTexture.format!==Xa)throw new Error("Unknown depthTexture format");Y(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0)}})(T.__webglFramebuffer,b)}else if(P){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=n.createRenderbuffer(),j(T.__webglDepthbuffer[W],b,!1);else{let R=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,N)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),j(T.__webglDepthbuffer,b,!1);else{let W=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ae=[],B=[];function $(b){return Math.min(r.maxSamples,b.samples)}function Y(b){let T=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(b,T){let P=b.colorSpace,W=b.format,R=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||P!==ja&&P!==jr&&(At.getTransfer(P)===Nt?W===mn&&R===er||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),T}function J(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=C;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),C+=1,b},this.resetTextureUnits=function(){C=0},this.setTexture2D=H,this.setTexture2DArray=function(b,T){let P=i.get(b);b.version>0&&P.__version!==b.version?ee(P,b,T):t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(b,T){let P=i.get(b);b.version>0&&P.__version!==b.version?ee(P,b,T):t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(b,T){let P=i.get(b);b.version>0&&P.__version!==b.version?(function(W,R,N){if(R.image.length!==6)return;let E=se(W,R),O=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+N);let M=i.get(O);if(O.version!==M.__version||E===!0){t.activeTexture(n.TEXTURE0+N);let I=At.getPrimaries(At.workingColorSpace),A=R.colorSpace===jr?null:At.getPrimaries(R.colorSpace),z=R.colorSpace===jr||I===A?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let G=R.isCompressedTexture||R.image[0].isCompressedTexture,X=R.image[0]&&R.image[0].isDataTexture,le=[];for(let Ae=0;Ae<6;Ae++)le[Ae]=G||X?X?R.image[Ae].image:R.image[Ae]:v(R.image[Ae],!0,r.maxCubemapSize),le[Ae]=ie(R,le[Ae]);let pe=le[0],ue=a.convert(R.format,R.colorSpace),ce=a.convert(R.type),Se=x(R.internalFormat,ue,ce,R.colorSpace),Ce=R.isVideoTexture!==!0,Te=M.__version===void 0||E===!0,He=O.dataReady,Oe,Fe=L(R,pe);if(Q(n.TEXTURE_CUBE_MAP,R),G){Ce&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Se,pe.width,pe.height);for(let Ae=0;Ae<6;Ae++){Oe=le[Ae].mipmaps;for(let ke=0;ke<Oe.length;ke++){let Qe=Oe[ke];R.format!==mn?ue!==null?Ce?He&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,Qe.width,Qe.height,ue,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Se,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?He&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,Qe.width,Qe.height,ue,ce,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Se,Qe.width,Qe.height,0,ue,ce,Qe.data)}}}else{if(Oe=R.mipmaps,Ce&&Te){Oe.length>0&&Fe++;let Ae=J(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(X){Ce?He&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,le[Ae].width,le[Ae].height,ue,ce,le[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,le[Ae].width,le[Ae].height,0,ue,ce,le[Ae].data);for(let ke=0;ke<Oe.length;ke++){let Qe=Oe[ke].image[Ae].image;Ce?He&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,Qe.width,Qe.height,ue,ce,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Se,Qe.width,Qe.height,0,ue,ce,Qe.data)}}else{Ce?He&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ue,ce,le[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ue,ce,le[Ae]);for(let ke=0;ke<Oe.length;ke++){let Qe=Oe[ke];Ce?He&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,ue,ce,Qe.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Se,ue,ce,Qe.image[Ae])}}}f(R)&&g(n.TEXTURE_CUBE_MAP),M.__version=O.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version})(P,b,T):t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(b,T,P){let W=i.get(b);T!==void 0&&oe(W.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&re(b)},this.setupRenderTarget=function(b){let T=b.texture,P=i.get(b),W=i.get(T);b.addEventListener("dispose",U);let R=b.textures,N=b.isWebGLCubeRenderTarget===!0,E=R.length>1;if(E||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=T.version,s.memory.textures++),N){P.__webglFramebuffer=[];for(let O=0;O<6;O++)if(T.mipmaps&&T.mipmaps.length>0){P.__webglFramebuffer[O]=[];for(let M=0;M<T.mipmaps.length;M++)P.__webglFramebuffer[O][M]=n.createFramebuffer()}else P.__webglFramebuffer[O]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){P.__webglFramebuffer=[];for(let O=0;O<T.mipmaps.length;O++)P.__webglFramebuffer[O]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(E)for(let O=0,M=R.length;O<M;O++){let I=i.get(R[O]);I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture(),s.memory.textures++)}if(b.samples>0&&Y(b)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let O=0;O<R.length;O++){let M=R[O];P.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[O]);let I=a.convert(M.format,M.colorSpace),A=a.convert(M.type),z=x(M.internalFormat,I,A,M.colorSpace,b.isXRRenderTarget===!0),G=$(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,P.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),j(P.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Q(n.TEXTURE_CUBE_MAP,T);for(let O=0;O<6;O++)if(T.mipmaps&&T.mipmaps.length>0)for(let M=0;M<T.mipmaps.length;M++)oe(P.__webglFramebuffer[O][M],b,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,M);else oe(P.__webglFramebuffer[O],b,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);f(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(E){for(let O=0,M=R.length;O<M;O++){let I=R[O],A=i.get(I);t.bindTexture(n.TEXTURE_2D,A.__webglTexture),Q(n.TEXTURE_2D,I),oe(P.__webglFramebuffer,b,I,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,0),f(I)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(O=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,W.__webglTexture),Q(O,T),T.mipmaps&&T.mipmaps.length>0)for(let M=0;M<T.mipmaps.length;M++)oe(P.__webglFramebuffer[M],b,T,n.COLOR_ATTACHMENT0,O,M);else oe(P.__webglFramebuffer,b,T,n.COLOR_ATTACHMENT0,O,0);f(T)&&g(O),t.unbindTexture()}b.depthBuffer&&re(b)},this.updateRenderTargetMipmap=function(b){let T=b.textures;for(let P=0,W=T.length;P<W;P++){let R=T[P];if(f(R)){let N=y(b),E=i.get(R).__webglTexture;t.bindTexture(N,E),g(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(Y(b)===!1){let T=b.textures,P=b.width,W=b.height,R=n.COLOR_BUFFER_BIT,N=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=i.get(b),O=T.length>1;if(O)for(let M=0;M<T.length;M++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let M=0;M<T.length;M++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,E.__webglColorRenderbuffer[M]);let I=i.get(T[M]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,P,W,0,0,P,W,R,n.NEAREST),l===!0&&(ae.length=0,B.length=0,ae.push(n.COLOR_ATTACHMENT0+M),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ae.push(N),B.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let M=0;M<T.length;M++){t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,E.__webglColorRenderbuffer[M]);let I=i.get(T[M]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let T=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Y}function Yx(n,e){return{convert:function(t,i=jr){let r,a=At.getTransfer(i);if(t===er)return n.UNSIGNED_BYTE;if(t===Xh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===jh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Od)return n.BYTE;if(t===kd)return n.SHORT;if(t===ro)return n.UNSIGNED_SHORT;if(t===qh)return n.INT;if(t===wa)return n.UNSIGNED_INT;if(t===ei)return n.FLOAT;if(t===ti)return n.HALF_FLOAT;if(t===E0)return n.ALPHA;if(t===C0)return n.RGB;if(t===mn)return n.RGBA;if(t===R0)return n.LUMINANCE;if(t===L0)return n.LUMINANCE_ALPHA;if(t===Ws)return n.DEPTH_COMPONENT;if(t===Xa)return n.DEPTH_STENCIL;if(t===so)return n.RED;if(t===Yh)return n.RED_INTEGER;if(t===P0)return n.RG;if(t===Gd)return n.RG_INTEGER;if(t===Hd)return n.RGBA_INTEGER;if(t===$h||t===Zh||t===Jh||t===Kh)if(a===Nt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===$h)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Jh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Kh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===$h)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Jh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Kh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Wd||t===qd||t===Xd||t===jd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Wd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===qd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Xd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===jd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Yd||t===$d||t===Zd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Yd||t===$d)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Zd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Jd||t===Kd||t===Qd||t===ep||t===tp||t===np||t===ip||t===rp||t===ap||t===sp||t===op||t===lp||t===cp||t===hp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Jd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Kd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Qd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ep)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===tp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===np)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ip)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===rp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ap)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===sp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===op)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===lp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===cp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qh||t===up||t===dp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Qh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===up)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===dp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===I0||t===pp||t===fp||t===mp){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Qh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===pp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===fp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===mp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ao?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var $x={type:"move"},Fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($x)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends Vr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new Np,f=t.getContextAttributes(),g=null,y=null,x=[],S=[],L=new ye,w=null,U=new An;U.viewport=new ut;let _=new An;_.viewport=new ut;let C=[U,_],H=new Rh,V=null,q=null;function Z(B){let $=S.indexOf(B.inputSource);if($===-1)return;let Y=x[$];Y!==void 0&&(Y.update(B.inputSource,B.frame,c||s),Y.dispatchEvent({type:B.type,data:B.inputSource}))}function Q(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",se);for(let B=0;B<x.length;B++){let $=S[B];$!==null&&(S[B]=null,x[B].disconnect($))}V=null,q=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}function se(B){for(let $=0;$<B.removed.length;$++){let Y=B.removed[$],ie=S.indexOf(Y);ie>=0&&(S[ie]=null,x[ie].disconnect(Y))}for(let $=0;$<B.added.length;$++){let Y=B.added[$],ie=S.indexOf(Y);if(ie===-1){for(let b=0;b<x.length;b++){if(b>=S.length){S.push(Y),ie=b;break}if(S[b]===null){S[b]=Y,ie=b;break}}if(ie===-1)break}let J=x[ie];J&&J.connect(Y)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=x[B];return $===void 0&&($=new Fl,x[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=x[B];return $===void 0&&($=new Fl,x[B]=$),$.getGripSpace()},this.getHand=function(B){let $=x[B];return $===void 0&&($=new Fl,x[B]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",se),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let $=null,Y=null,ie=null;f.depth&&(ie=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=f.stencil?Xa:Ws,Y=f.stencil?ao:wa);let J={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(J),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:mn,type:er,depthTexture:new fl(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new di(p.framebufferWidth,p.framebufferHeight,{format:mn,type:er,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ee=new D,oe=new D;function j(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let $=B.near,Y=B.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),H.near=_.near=U.near=$,H.far=_.far=U.far=Y,V===H.near&&q===H.far||(r.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,q=H.far),U.layers.mask=2|B.layers.mask,_.layers.mask=4|B.layers.mask,H.layers.mask=U.layers.mask|_.layers.mask;let ie=B.parent,J=H.cameras;j(H,ie);for(let b=0;b<J.length;b++)j(J[b],ie);J.length===2?(function(b,T,P){ee.setFromMatrixPosition(T.matrixWorld),oe.setFromMatrixPosition(P.matrixWorld);let W=ee.distanceTo(oe),R=T.projectionMatrix.elements,N=P.projectionMatrix.elements,E=R[14]/(R[10]-1),O=R[14]/(R[10]+1),M=(R[9]+1)/R[5],I=(R[9]-1)/R[5],A=(R[8]-1)/R[0],z=(N[8]+1)/N[0],G=E*A,X=E*z,le=W/(-A+z),pe=le*-A;if(T.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(pe),b.translateZ(le),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),R[10]===-1)b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ue=E+le,ce=O+le,Se=G-pe,Ce=X+(W-pe),Te=M*O/ce*ue,He=I*O/ce*ue;b.projectionMatrix.makePerspective(Se,Ce,Te,He,ue,ce),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(H,U,_):H.projectionMatrix.copy(U.projectionMatrix),(function(b,T,P){P===null?b.matrix.copy(T.matrixWorld):(b.matrix.copy(P.matrixWorld),b.matrix.invert(),b.matrix.multiply(T.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrixInverse.copy(T.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*qs*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(B,H,ie)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)};let re=null,ae=new Mg;ae.setAnimationLoop((function(B,$){if(h=$.getViewerPose(c||s),m=$,h!==null){let Y=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ie=!1;Y.length!==H.cameras.length&&(H.cameras.length=0,ie=!0);for(let b=0;b<Y.length;b++){let T=Y[b],P=null;if(p!==null)P=p.getViewport(T);else{let R=u.getViewSubImage(d,T);P=R.viewport,b===0&&(e.setRenderTargetTextures(y,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(y))}let W=C[b];W===void 0&&(W=new An,W.layers.enable(b),W.viewport=new ut,C[b]=W),W.matrix.fromArray(T.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(T.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(P.x,P.y,P.width,P.height),b===0&&(H.matrix.copy(W.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ie===!0&&H.cameras.push(W)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")){let b=u.getDepthInformation(Y[0]);b&&b.isValid&&b.texture&&v.init(e,b,r.renderState)}}for(let Y=0;Y<x.length;Y++){let ie=S[Y],J=x[Y];ie!==null&&J!==void 0&&J.update(ie,$,c||s)}re&&re(B,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null})),this.setAnimationLoop=function(B){re=B},this.dispose=function(){}}},as=new Cn,Zx=new De;function Jx(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===fi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===fi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,as.copy(l),as.x*=-1,as.y*=-1,as.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),r.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(as)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,xp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fi&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Kx(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let L=0,w=g.length;L<w;L++){let U=Array.isArray(g[L])?g[L]:[g[L]];for(let _=0,C=U.length;_<C;_++){let H=U[_],V=Array.isArray(H.value)?H.value:[H.value];for(let q=0,Z=V.length;q<Z;q++){let Q=c(V[q]),se=y%x,ee=se%Q.boundary,oe=se+ee;y+=ee,oe!==0&&x-oe<Q.storage&&(y+=x-oe),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=Q.storage}}}let S=y%x;S>0&&(y+=x-S),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let L=0;L<o;L++)if(s.indexOf(L)===-1)return s.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,S=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let S=0,L=y.length;S<L;S++){let w=Array.isArray(y[S])?y[S]:[y[S]];for(let U=0,_=w.length;U<_;U++){let C=w[U];if(l(C,S,U,x)===!0){let H=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],q=0;for(let Z=0;Z<V.length;Z++){let Q=V[Z],se=c(Q);typeof Q=="number"||typeof Q=="boolean"?(C.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,H+q,C.__data)):Q.isMatrix3?(C.__data[0]=Q.elements[0],C.__data[1]=Q.elements[1],C.__data[2]=Q.elements[2],C.__data[3]=0,C.__data[4]=Q.elements[3],C.__data[5]=Q.elements[4],C.__data[6]=Q.elements[5],C.__data[7]=0,C.__data[8]=Q.elements[6],C.__data[9]=Q.elements[7],C.__data[10]=Q.elements[8],C.__data[11]=0):(Q.toArray(C.__data,q),q+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var ru=class{constructor(e={}){let{canvas:t=H0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Xr,this.toneMappingExposure=1;let S=this,L=!1,w=0,U=0,_=null,C=-1,H=null,V=new ut,q=new ut,Z=null,Q=new We(0),se=0,ee=t.width,oe=t.height,j=1,re=null,ae=null,B=new ut(0,0,ee,oe),$=new ut(0,0,ee,oe),Y=!1,ie=new Wr,J=!1,b=!1;this.transmissionResolutionScale=1;let T=new De,P=new De,W=new D,R=new ut,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function O(){return _===null?j:1}let M,I,A,z,G,X,le,pe,ue,ce,Se,Ce,Te,He,Oe,Fe,Ae,ke,Qe,Ot,wn,kt,Tn,$n,K=i;function un(F,he){return t.getContext(F,he)}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",de,!1),K===null){let he="webgl2";if(K=un(he,F),K===null)throw un(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function vi(){M=new Dy(K),M.init(),kt=new Yx(K,M),I=new Ry(K,M,e,kt),A=new Xx(K,M),I.reverseDepthBuffer&&d&&A.buffers.depth.setReversed(!0),z=new Fy(K),G=new Fx,X=new jx(K,M,A,G,I,kt,z),le=new Py(S),pe=new Iy(S),ue=new wy(K),Tn=new Ey(K,ue),ce=new Uy(K,ue,z,Tn),Se=new By(K,ce,ue,z),Qe=new zy(K,I,X),Fe=new Ly(G),Ce=new Nx(S,le,pe,M,I,Tn,Fe),Te=new Jx(S,G),He=new Bx,Oe=new Hx(M),ke=new Ay(S,le,pe,A,Se,p,l),Ae=new Wx(S,Se,I),$n=new Kx(K,z,I,A),Ot=new Cy(K,M,z),wn=new Ny(K,M,z),z.programs=Ce.programs,S.capabilities=I,S.extensions=M,S.properties=G,S.renderLists=He,S.shadowMap=Ae,S.state=A,S.info=z}vi();let k=new Fp(S,K);function te(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let F=z.autoReset,he=Ae.enabled,ge=Ae.autoUpdate,_e=Ae.needsUpdate,fe=Ae.type;vi(),z.autoReset=F,Ae.enabled=he,Ae.autoUpdate=ge,Ae.needsUpdate=_e,Ae.type=fe}function de(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function xe(F){let he=F.target;he.removeEventListener("dispose",xe),(function(ge){(function(_e){let fe=G.get(_e).programs;fe!==void 0&&(fe.forEach((function(we){Ce.releaseProgram(we)})),_e.isShaderMaterial&&Ce.releaseShaderCache(_e))})(ge),G.remove(ge)})(he)}function Ee(F,he,ge){F.transparent===!0&&F.side===Ft&&F.forceSinglePass===!1?(F.side=fi,F.needsUpdate=!0,sa(F,he,ge),F.side=no,F.needsUpdate=!0,sa(F,he,ge),F.side=Ft):sa(F,he,ge)}this.xr=k,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let F=M.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=M.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(F){F!==void 0&&(j=F,this.setSize(ee,oe,!1))},this.getSize=function(F){return F.set(ee,oe)},this.setSize=function(F,he,ge=!0){k.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=F,oe=he,t.width=Math.floor(F*j),t.height=Math.floor(he*j),ge===!0&&(t.style.width=F+"px",t.style.height=he+"px"),this.setViewport(0,0,F,he))},this.getDrawingBufferSize=function(F){return F.set(ee*j,oe*j).floor()},this.setDrawingBufferSize=function(F,he,ge){ee=F,oe=he,j=ge,t.width=Math.floor(F*ge),t.height=Math.floor(he*ge),this.setViewport(0,0,F,he)},this.getCurrentViewport=function(F){return F.copy(V)},this.getViewport=function(F){return F.copy(B)},this.setViewport=function(F,he,ge,_e){F.isVector4?B.set(F.x,F.y,F.z,F.w):B.set(F,he,ge,_e),A.viewport(V.copy(B).multiplyScalar(j).round())},this.getScissor=function(F){return F.copy($)},this.setScissor=function(F,he,ge,_e){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,he,ge,_e),A.scissor(q.copy($).multiplyScalar(j).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(F){A.setScissorTest(Y=F)},this.setOpaqueSort=function(F){re=F},this.setTransparentSort=function(F){ae=F},this.getClearColor=function(F){return F.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(F=!0,he=!0,ge=!0){let _e=0;if(F){let fe=!1;if(_!==null){let we=_.texture.format;fe=we===Hd||we===Gd||we===Yh}if(fe){let we=_.texture.type,Ue=we===er||we===wa||we===ro||we===ao||we===Xh||we===jh,Ne=ke.getClearColor(),je=ke.getClearAlpha(),ct=Ne.r,at=Ne.g,ht=Ne.b;Ue?(m[0]=ct,m[1]=at,m[2]=ht,m[3]=je,K.clearBufferuiv(K.COLOR,0,m)):(v[0]=ct,v[1]=at,v[2]=ht,v[3]=je,K.clearBufferiv(K.COLOR,0,v))}else _e|=K.COLOR_BUFFER_BIT}he&&(_e|=K.DEPTH_BUFFER_BIT),ge&&(_e|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ke.dispose(),He.dispose(),Oe.dispose(),G.dispose(),le.dispose(),pe.dispose(),Se.dispose(),Tn.dispose(),$n.dispose(),Ce.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ve),k.removeEventListener("sessionend",Rt),lt.stop()},this.renderBufferDirect=function(F,he,ge,_e,fe,we){he===null&&(he=N);let Ue=fe.isMesh&&fe.matrixWorld.determinant()<0,Ne=(function(zt,dn,hi,gt,st){dn.isScene!==!0&&(dn=N),X.resetTextureUnits();let qi=dn.fog,Ou=gt.isMeshStandardMaterial?dn.environment:null,bc=_===null?S.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:ja,oa=(gt.isMeshStandardMaterial?pe:le).get(gt.envMap||Ou),fr=gt.vertexColors===!0&&!!hi.attributes.color&&hi.attributes.color.itemSize===4,ws=!!hi.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Pr=!!hi.morphAttributes.position,ku=!!hi.morphAttributes.normal,Ts=!!hi.morphAttributes.color,sm=Xr;gt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(sm=S.toneMapping));let om=hi.morphAttributes.position||hi.morphAttributes.normal||hi.morphAttributes.color,S1=om!==void 0?om.length:0,_t=G.get(gt),w1=g.state.lights;if(J===!0&&(b===!0||zt!==H)){let Di=zt===H&&gt.id===C;Fe.setState(gt,zt,Di)}let Xi=!1;gt.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==w1.state.version||_t.outputColorSpace!==bc||st.isBatchedMesh&&_t.batching===!1?Xi=!0:st.isBatchedMesh||_t.batching!==!0?st.isBatchedMesh&&_t.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&_t.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&_t.instancing===!1?Xi=!0:st.isInstancedMesh||_t.instancing!==!0?st.isSkinnedMesh&&_t.skinning===!1?Xi=!0:st.isSkinnedMesh||_t.skinning!==!0?st.isInstancedMesh&&_t.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&_t.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&_t.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&_t.instancingMorph===!1&&st.morphTexture!==null||_t.envMap!==oa||gt.fog===!0&&_t.fog!==qi?Xi=!0:_t.numClippingPlanes===void 0||_t.numClippingPlanes===Fe.numPlanes&&_t.numIntersection===Fe.numIntersection?(_t.vertexAlphas!==fr||_t.vertexTangents!==ws||_t.morphTargets!==Pr||_t.morphNormals!==ku||_t.morphColors!==Ts||_t.toneMapping!==sm||_t.morphTargetsCount!==S1)&&(Xi=!0):Xi=!0:Xi=!0:Xi=!0:Xi=!0:(Xi=!0,_t.__version=gt.version);let ka=_t.currentProgram;Xi===!0&&(ka=sa(gt,dn,st));let lm=!1,Xo=!1,Vu=!1,pn=ka.getUniforms(),la=_t.uniforms;if(A.useProgram(ka.program)&&(lm=!0,Xo=!0,Vu=!0),gt.id!==C&&(C=gt.id,Xo=!0),lm||H!==zt){A.buffers.depth.getReversed()?(T.copy(zt.projectionMatrix),q0(T),X0(T),pn.setValue(K,"projectionMatrix",T)):pn.setValue(K,"projectionMatrix",zt.projectionMatrix),pn.setValue(K,"viewMatrix",zt.matrixWorldInverse);let Di=pn.map.cameraPosition;Di!==void 0&&Di.setValue(K,W.setFromMatrixPosition(zt.matrixWorld)),I.logarithmicDepthBuffer&&pn.setValue(K,"logDepthBufFC",2/(Math.log(zt.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&pn.setValue(K,"isOrthographic",zt.isOrthographicCamera===!0),H!==zt&&(H=zt,Xo=!0,Vu=!0)}if(st.isSkinnedMesh){pn.setOptional(K,st,"bindMatrix"),pn.setOptional(K,st,"bindMatrixInverse");let Di=st.skeleton;Di&&(Di.boneTexture===null&&Di.computeBoneTexture(),pn.setValue(K,"boneTexture",Di.boneTexture,X))}st.isBatchedMesh&&(pn.setOptional(K,st,"batchingTexture"),pn.setValue(K,"batchingTexture",st._matricesTexture,X),pn.setOptional(K,st,"batchingIdTexture"),pn.setValue(K,"batchingIdTexture",st._indirectTexture,X),pn.setOptional(K,st,"batchingColorTexture"),st._colorsTexture!==null&&pn.setValue(K,"batchingColorTexture",st._colorsTexture,X));let Gu=hi.morphAttributes;Gu.position===void 0&&Gu.normal===void 0&&Gu.color===void 0||Qe.update(st,hi,ka),(Xo||_t.receiveShadow!==st.receiveShadow)&&(_t.receiveShadow=st.receiveShadow,pn.setValue(K,"receiveShadow",st.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(la.envMap.value=oa,la.flipEnvMap.value=oa.isCubeTexture&&oa.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&dn.environment!==null&&(la.envMapIntensity.value=dn.environmentIntensity),Xo&&(pn.setValue(K,"toneMappingExposure",S.toneMappingExposure),_t.needsLights&&(ji=Vu,(mr=la).ambientLightColor.needsUpdate=ji,mr.lightProbe.needsUpdate=ji,mr.directionalLights.needsUpdate=ji,mr.directionalLightShadows.needsUpdate=ji,mr.pointLights.needsUpdate=ji,mr.pointLightShadows.needsUpdate=ji,mr.spotLights.needsUpdate=ji,mr.spotLightShadows.needsUpdate=ji,mr.rectAreaLights.needsUpdate=ji,mr.hemisphereLights.needsUpdate=ji),qi&&gt.fog===!0&&Te.refreshFogUniforms(la,qi),Te.refreshMaterialUniforms(la,gt,j,oe,g.state.transmissionRenderTarget[zt.id]),co.upload(K,Mc(_t),la,X));var mr,ji;if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(co.upload(K,Mc(_t),la,X),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&pn.setValue(K,"center",st.center),pn.setValue(K,"modelViewMatrix",st.modelViewMatrix),pn.setValue(K,"normalMatrix",st.normalMatrix),pn.setValue(K,"modelMatrix",st.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Di=gt.uniformsGroups;for(let Hu=0,T1=Di.length;Hu<T1;Hu++){let cm=Di[Hu];$n.update(cm,ka),$n.bind(cm,ka)}}return ka})(F,he,ge,_e,fe);A.setMaterial(_e,Ue);let je=ge.index,ct=1;if(_e.wireframe===!0){if(je=ce.getWireframeAttribute(ge),je===void 0)return;ct=2}let at=ge.drawRange,ht=ge.attributes.position,yt=at.start*ct,qt=(at.start+at.count)*ct;we!==null&&(yt=Math.max(yt,we.start*ct),qt=Math.min(qt,(we.start+we.count)*ct)),je!==null?(yt=Math.max(yt,0),qt=Math.min(qt,je.count)):ht!=null&&(yt=Math.max(yt,0),qt=Math.min(qt,ht.count));let Zn=qt-yt;if(Zn<0||Zn===1/0)return;let $t;Tn.setup(fe,_e,Ne,ge,je);let nn=Ot;if(je!==null&&($t=ue.get(je),nn=wn,nn.setIndex($t)),fe.isMesh)_e.wireframe===!0?(A.setLineWidth(_e.wireframeLinewidth*O()),nn.setMode(K.LINES)):nn.setMode(K.TRIANGLES);else if(fe.isLine){let zt=_e.linewidth;zt===void 0&&(zt=1),A.setLineWidth(zt*O()),fe.isLineSegments?nn.setMode(K.LINES):fe.isLineLoop?nn.setMode(K.LINE_LOOP):nn.setMode(K.LINE_STRIP)}else fe.isPoints?nn.setMode(K.POINTS):fe.isSprite&&nn.setMode(K.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)nn.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if(M.get("WEBGL_multi_draw"))nn.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let zt=fe._multiDrawStarts,dn=fe._multiDrawCounts,hi=fe._multiDrawCount,gt=je?ue.get(je).bytesPerElement:1,st=G.get(_e).currentProgram.getUniforms();for(let qi=0;qi<hi;qi++)st.setValue(K,"_gl_DrawID",qi),nn.render(zt[qi]/gt,dn[qi])}else if(fe.isInstancedMesh)nn.renderInstances(yt,Zn,fe.count);else if(ge.isInstancedBufferGeometry){let zt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,dn=Math.min(ge.instanceCount,zt);nn.renderInstances(yt,Zn,dn)}else nn.render(yt,Zn)},this.compile=function(F,he,ge=null){ge===null&&(ge=F),g=Oe.get(ge),g.init(he),x.push(g),ge.traverseVisible((function(fe){fe.isLight&&fe.layers.test(he.layers)&&(g.pushLight(fe),fe.castShadow&&g.pushShadow(fe))})),F!==ge&&F.traverseVisible((function(fe){fe.isLight&&fe.layers.test(he.layers)&&(g.pushLight(fe),fe.castShadow&&g.pushShadow(fe))})),g.setupLights();let _e=new Set;return F.traverse((function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let we=fe.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let Ne=we[Ue];Ee(Ne,ge,fe),_e.add(Ne)}else Ee(we,ge,fe),_e.add(we)})),x.pop(),g=null,_e},this.compileAsync=function(F,he,ge=null){let _e=this.compile(F,he,ge);return new Promise((fe=>{function we(){_e.forEach((function(Ue){G.get(Ue).currentProgram.isReady()&&_e.delete(Ue)})),_e.size!==0?setTimeout(we,10):fe(F)}M.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)}))};let Me=null;function Ve(){lt.stop()}function Rt(){lt.start()}let lt=new Mg;function tn(F,he,ge,_e){if(F.visible===!1)return;if(F.layers.test(he.layers)){if(F.isGroup)ge=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(he);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ie.intersectsSprite(F)){_e&&R.setFromMatrixPosition(F.matrixWorld).applyMatrix4(P);let we=Se.update(F),Ue=F.material;Ue.visible&&f.push(F,we,Ue,ge,R.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ie.intersectsObject(F))){let we=Se.update(F),Ue=F.material;if(_e&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),R.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),R.copy(we.boundingSphere.center)),R.applyMatrix4(F.matrixWorld).applyMatrix4(P)),Array.isArray(Ue)){let Ne=we.groups;for(let je=0,ct=Ne.length;je<ct;je++){let at=Ne[je],ht=Ue[at.materialIndex];ht&&ht.visible&&f.push(F,we,ht,ge,R.z,at)}}else Ue.visible&&f.push(F,we,Ue,ge,R.z,null)}}let fe=F.children;for(let we=0,Ue=fe.length;we<Ue;we++)tn(fe[we],he,ge,_e)}function Vt(F,he,ge,_e){let fe=F.opaque,we=F.transmissive,Ue=F.transparent;g.setupLightsView(ge),J===!0&&Fe.setGlobalState(S.clippingPlanes,ge),_e&&A.viewport(V.copy(_e)),fe.length>0&&Gt(fe,he,ge),we.length>0&&Gt(we,he,ge),Ue.length>0&&Gt(Ue,he,ge),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Ut(F,he,ge,_e){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[_e.id]===void 0&&(g.state.transmissionRenderTarget[_e.id]=new di(1,1,{generateMipmaps:!0,type:M.has("EXT_color_buffer_half_float")||M.has("EXT_color_buffer_float")?ti:er,minFilter:Ei,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let fe=g.state.transmissionRenderTarget[_e.id],we=_e.viewport||V;fe.setSize(we.z*S.transmissionResolutionScale,we.w*S.transmissionResolutionScale);let Ue=S.getRenderTarget();S.setRenderTarget(fe),S.getClearColor(Q),se=S.getClearAlpha(),se<1&&S.setClearColor(16777215,.5),S.clear(),E&&ke.render(ge);let Ne=S.toneMapping;S.toneMapping=Xr;let je=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),g.setupLightsView(_e),J===!0&&Fe.setGlobalState(S.clippingPlanes,_e),Gt(F,ge,_e),X.updateMultisampleRenderTarget(fe),X.updateRenderTargetMipmap(fe),M.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let at=0,ht=he.length;at<ht;at++){let yt=he[at],qt=yt.object,Zn=yt.geometry,$t=yt.material,nn=yt.group;if($t.side===Ft&&qt.layers.test(_e.layers)){let zt=$t.side;$t.side=fi,$t.needsUpdate=!0,Hn(qt,ge,_e,Zn,$t,nn),$t.side=zt,$t.needsUpdate=!0,ct=!0}}ct===!0&&(X.updateMultisampleRenderTarget(fe),X.updateRenderTargetMipmap(fe))}S.setRenderTarget(Ue),S.setClearColor(Q,se),je!==void 0&&(_e.viewport=je),S.toneMapping=Ne}function Gt(F,he,ge){let _e=he.isScene===!0?he.overrideMaterial:null;for(let fe=0,we=F.length;fe<we;fe++){let Ue=F[fe],Ne=Ue.object,je=Ue.geometry,ct=_e===null?Ue.material:_e,at=Ue.group;Ne.layers.test(ge.layers)&&Hn(Ne,he,ge,je,ct,at)}}function Hn(F,he,ge,_e,fe,we){F.onBeforeRender(S,he,ge,_e,fe,we),F.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),fe.onBeforeRender(S,he,ge,_e,F,we),fe.transparent===!0&&fe.side===Ft&&fe.forceSinglePass===!1?(fe.side=fi,fe.needsUpdate=!0,S.renderBufferDirect(ge,he,_e,fe,F,we),fe.side=no,fe.needsUpdate=!0,S.renderBufferDirect(ge,he,_e,fe,F,we),fe.side=Ft):S.renderBufferDirect(ge,he,_e,fe,F,we),F.onAfterRender(S,he,ge,_e,fe,we)}function sa(F,he,ge){he.isScene!==!0&&(he=N);let _e=G.get(F),fe=g.state.lights,we=g.state.shadowsArray,Ue=fe.state.version,Ne=Ce.getParameters(F,fe.state,we,he,ge),je=Ce.getProgramCacheKey(Ne),ct=_e.programs;_e.environment=F.isMeshStandardMaterial?he.environment:null,_e.fog=he.fog,_e.envMap=(F.isMeshStandardMaterial?pe:le).get(F.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&F.envMap===null?he.environmentRotation:F.envMapRotation,ct===void 0&&(F.addEventListener("dispose",xe),ct=new Map,_e.programs=ct);let at=ct.get(je);if(at!==void 0){if(_e.currentProgram===at&&_e.lightsStateVersion===Ue)return am(F,Ne),at}else Ne.uniforms=Ce.getUniforms(F),F.onBeforeCompile(Ne,S),at=Ce.acquireProgram(Ne,je),ct.set(je,at),_e.uniforms=Ne.uniforms;let ht=_e.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(ht.clippingPlanes=Fe.uniform),am(F,Ne),_e.needsLights=(function(yt){return yt.isMeshLambertMaterial||yt.isMeshToonMaterial||yt.isMeshPhongMaterial||yt.isMeshStandardMaterial||yt.isShadowMaterial||yt.isShaderMaterial&&yt.lights===!0})(F),_e.lightsStateVersion=Ue,_e.needsLights&&(ht.ambientLightColor.value=fe.state.ambient,ht.lightProbe.value=fe.state.probe,ht.directionalLights.value=fe.state.directional,ht.directionalLightShadows.value=fe.state.directionalShadow,ht.spotLights.value=fe.state.spot,ht.spotLightShadows.value=fe.state.spotShadow,ht.rectAreaLights.value=fe.state.rectArea,ht.ltc_1.value=fe.state.rectAreaLTC1,ht.ltc_2.value=fe.state.rectAreaLTC2,ht.pointLights.value=fe.state.point,ht.pointLightShadows.value=fe.state.pointShadow,ht.hemisphereLights.value=fe.state.hemi,ht.directionalShadowMap.value=fe.state.directionalShadowMap,ht.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,ht.spotShadowMap.value=fe.state.spotShadowMap,ht.spotLightMatrix.value=fe.state.spotLightMatrix,ht.spotLightMap.value=fe.state.spotLightMap,ht.pointShadowMap.value=fe.state.pointShadowMap,ht.pointShadowMatrix.value=fe.state.pointShadowMatrix),_e.currentProgram=at,_e.uniformsList=null,at}function Mc(F){if(F.uniformsList===null){let he=F.currentProgram.getUniforms();F.uniformsList=co.seqWithValue(he.seq,F.uniforms)}return F.uniformsList}function am(F,he){let ge=G.get(F);ge.outputColorSpace=he.outputColorSpace,ge.batching=he.batching,ge.batchingColor=he.batchingColor,ge.instancing=he.instancing,ge.instancingColor=he.instancingColor,ge.instancingMorph=he.instancingMorph,ge.skinning=he.skinning,ge.morphTargets=he.morphTargets,ge.morphNormals=he.morphNormals,ge.morphColors=he.morphColors,ge.morphTargetsCount=he.morphTargetsCount,ge.numClippingPlanes=he.numClippingPlanes,ge.numIntersection=he.numClipIntersection,ge.vertexAlphas=he.vertexAlphas,ge.vertexTangents=he.vertexTangents,ge.toneMapping=he.toneMapping}lt.setAnimationLoop((function(F){Me&&Me(F)})),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(F){Me=F,k.setAnimationLoop(F),F===null?lt.stop():lt.start()},k.addEventListener("sessionstart",Ve),k.addEventListener("sessionend",Rt),this.render=function(F,he){if(he!==void 0&&he.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(L===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(he),he=k.getCamera()),F.isScene===!0&&F.onBeforeRender(S,F,he,_),g=Oe.get(F,x.length),g.init(he),x.push(g),P.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),ie.setFromProjectionMatrix(P),b=this.localClippingEnabled,J=Fe.init(this.clippingPlanes,b),f=He.get(F,y.length),f.init(),y.push(f),k.enabled===!0&&k.isPresenting===!0){let we=S.xr.getDepthSensingMesh();we!==null&&tn(we,he,-1/0,S.sortObjects)}tn(F,he,0,S.sortObjects),f.finish(),S.sortObjects===!0&&f.sort(re,ae),E=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,E&&ke.addToRenderList(f,F),this.info.render.frame++,J===!0&&Fe.beginShadows();let ge=g.state.shadowsArray;Ae.render(ge,F,he),J===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=f.opaque,fe=f.transmissive;if(g.setupLights(),he.isArrayCamera){let we=he.cameras;if(fe.length>0)for(let Ue=0,Ne=we.length;Ue<Ne;Ue++)Ut(_e,fe,F,we[Ue]);E&&ke.render(F);for(let Ue=0,Ne=we.length;Ue<Ne;Ue++){let je=we[Ue];Vt(f,F,je,je.viewport)}}else fe.length>0&&Ut(_e,fe,F,he),E&&ke.render(F),Vt(f,F,he);_!==null&&U===0&&(X.updateMultisampleRenderTarget(_),X.updateRenderTargetMipmap(_)),F.isScene===!0&&F.onAfterRender(S,F,he),Tn.resetDefaultState(),C=-1,H=null,x.pop(),x.length>0?(g=x[x.length-1],J===!0&&Fe.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(F,he,ge){G.get(F.texture).__webglTexture=he,G.get(F.depthTexture).__webglTexture=ge;let _e=G.get(F);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=ge===void 0,_e.__autoAllocateDepthBuffer||M.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,he){let ge=G.get(F);ge.__webglFramebuffer=he,ge.__useDefaultFramebuffer=he===void 0};let _1=K.createFramebuffer();this.setRenderTarget=function(F,he=0,ge=0){_=F,w=he,U=ge;let _e=!0,fe=null,we=!1,Ue=!1;if(F){let Ne=G.get(F);if(Ne.__useDefaultFramebuffer!==void 0)A.bindFramebuffer(K.FRAMEBUFFER,null),_e=!1;else if(Ne.__webglFramebuffer===void 0)X.setupRenderTarget(F);else if(Ne.__hasExternalTextures)X.rebindTextures(F,G.get(F.texture).__webglTexture,G.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let at=F.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&G.has(at)&&(F.width!==at.image.width||F.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(F)}}let je=F.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ue=!0);let ct=G.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(fe=Array.isArray(ct[he])?ct[he][ge]:ct[he],we=!0):fe=F.samples>0&&X.useMultisampledRTT(F)===!1?G.get(F).__webglMultisampledFramebuffer:Array.isArray(ct)?ct[ge]:ct,V.copy(F.viewport),q.copy(F.scissor),Z=F.scissorTest}else V.copy(B).multiplyScalar(j).floor(),q.copy($).multiplyScalar(j).floor(),Z=Y;if(ge!==0&&(fe=_1),A.bindFramebuffer(K.FRAMEBUFFER,fe)&&_e&&A.drawBuffers(F,fe),A.viewport(V),A.scissor(q),A.setScissorTest(Z),we){let Ne=G.get(F.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne.__webglTexture,ge)}else if(Ue){let Ne=G.get(F.texture),je=he;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ne.__webglTexture,ge,je)}else if(F!==null&&ge!==0){let Ne=G.get(F.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ne.__webglTexture,ge)}C=-1},this.readRenderTargetPixels=function(F,he,ge,_e,fe,we,Ue){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=G.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Ne){A.bindFramebuffer(K.FRAMEBUFFER,Ne);try{let je=F.texture,ct=je.format,at=je.type;if(!I.textureFormatReadable(ct))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(at))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");he>=0&&he<=F.width-_e&&ge>=0&&ge<=F.height-fe&&K.readPixels(he,ge,_e,fe,kt.convert(ct),kt.convert(at),we)}finally{let je=_!==null?G.get(_).__webglFramebuffer:null;A.bindFramebuffer(K.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(F,he,ge,_e,fe,we,Ue){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=G.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Ne){let je=F.texture,ct=je.format,at=je.type;if(!I.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(he>=0&&he<=F.width-_e&&ge>=0&&ge<=F.height-fe){A.bindFramebuffer(K.FRAMEBUFFER,Ne);let ht=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ht),K.bufferData(K.PIXEL_PACK_BUFFER,we.byteLength,K.STREAM_READ),K.readPixels(he,ge,_e,fe,kt.convert(ct),kt.convert(at),0);let yt=_!==null?G.get(_).__webglFramebuffer:null;A.bindFramebuffer(K.FRAMEBUFFER,yt);let qt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await W0(K,qt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ht),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,we),K.deleteBuffer(ht),K.deleteSync(qt),we}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,he=null,ge=0){F.isTexture!==!0&&(ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),he=arguments[0]||null,F=arguments[1]);let _e=Math.pow(2,-ge),fe=Math.floor(F.image.width*_e),we=Math.floor(F.image.height*_e),Ue=he!==null?he.x:0,Ne=he!==null?he.y:0;X.setTexture2D(F,0),K.copyTexSubImage2D(K.TEXTURE_2D,ge,0,0,Ue,Ne,fe,we),A.unbindTexture()};let M1=K.createFramebuffer(),b1=K.createFramebuffer();this.copyTextureToTexture=function(F,he,ge=null,_e=null,fe=0,we=null){let Ue,Ne,je,ct,at,ht,yt,qt,Zn;F.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,F=arguments[1],he=arguments[2],we=arguments[3]||0,ge=null),we===null&&(fe!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=fe,fe=0):we=0);let $t=F.isCompressedTexture?F.mipmaps[we]:F.image;if(ge!==null)Ue=ge.max.x-ge.min.x,Ne=ge.max.y-ge.min.y,je=ge.isBox3?ge.max.z-ge.min.z:1,ct=ge.min.x,at=ge.min.y,ht=ge.isBox3?ge.min.z:0;else{let fr=Math.pow(2,-fe);Ue=Math.floor($t.width*fr),Ne=Math.floor($t.height*fr),je=F.isDataArrayTexture?$t.depth:F.isData3DTexture?Math.floor($t.depth*fr):1,ct=0,at=0,ht=0}_e!==null?(yt=_e.x,qt=_e.y,Zn=_e.z):(yt=0,qt=0,Zn=0);let nn=kt.convert(he.format),zt=kt.convert(he.type),dn;he.isData3DTexture?(X.setTexture3D(he,0),dn=K.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(X.setTexture2DArray(he,0),dn=K.TEXTURE_2D_ARRAY):(X.setTexture2D(he,0),dn=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,he.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,he.unpackAlignment);let hi=K.getParameter(K.UNPACK_ROW_LENGTH),gt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),st=K.getParameter(K.UNPACK_SKIP_PIXELS),qi=K.getParameter(K.UNPACK_SKIP_ROWS),Ou=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,$t.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,$t.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ct),K.pixelStorei(K.UNPACK_SKIP_ROWS,at),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ht);let bc=F.isDataArrayTexture||F.isData3DTexture,oa=he.isDataArrayTexture||he.isData3DTexture;if(F.isDepthTexture){let fr=G.get(F),ws=G.get(he),Pr=G.get(fr.__renderTarget),ku=G.get(ws.__renderTarget);A.bindFramebuffer(K.READ_FRAMEBUFFER,Pr.__webglFramebuffer),A.bindFramebuffer(K.DRAW_FRAMEBUFFER,ku.__webglFramebuffer);for(let Ts=0;Ts<je;Ts++)bc&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,G.get(F).__webglTexture,fe,ht+Ts),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,G.get(he).__webglTexture,we,Zn+Ts)),K.blitFramebuffer(ct,at,Ue,Ne,yt,qt,Ue,Ne,K.DEPTH_BUFFER_BIT,K.NEAREST);A.bindFramebuffer(K.READ_FRAMEBUFFER,null),A.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(fe!==0||F.isRenderTargetTexture||G.has(F)){let fr=G.get(F),ws=G.get(he);A.bindFramebuffer(K.READ_FRAMEBUFFER,M1),A.bindFramebuffer(K.DRAW_FRAMEBUFFER,b1);for(let Pr=0;Pr<je;Pr++)bc?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,fr.__webglTexture,fe,ht+Pr):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,fr.__webglTexture,fe),oa?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ws.__webglTexture,we,Zn+Pr):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ws.__webglTexture,we),fe!==0?K.blitFramebuffer(ct,at,Ue,Ne,yt,qt,Ue,Ne,K.COLOR_BUFFER_BIT,K.NEAREST):oa?K.copyTexSubImage3D(dn,we,yt,qt,Zn+Pr,ct,at,Ue,Ne):K.copyTexSubImage2D(dn,we,yt,qt,ct,at,Ue,Ne);A.bindFramebuffer(K.READ_FRAMEBUFFER,null),A.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else oa?F.isDataTexture||F.isData3DTexture?K.texSubImage3D(dn,we,yt,qt,Zn,Ue,Ne,je,nn,zt,$t.data):he.isCompressedArrayTexture?K.compressedTexSubImage3D(dn,we,yt,qt,Zn,Ue,Ne,je,nn,$t.data):K.texSubImage3D(dn,we,yt,qt,Zn,Ue,Ne,je,nn,zt,$t):F.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,we,yt,qt,Ue,Ne,nn,zt,$t.data):F.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,we,yt,qt,$t.width,$t.height,nn,$t.data):K.texSubImage2D(K.TEXTURE_2D,we,yt,qt,Ue,Ne,nn,zt,$t);K.pixelStorei(K.UNPACK_ROW_LENGTH,hi),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,gt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,st),K.pixelStorei(K.UNPACK_SKIP_ROWS,qi),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Ou),we===0&&he.generateMipmaps&&K.generateMipmap(dn),A.unbindTexture()},this.copyTextureToTexture3D=function(F,he,ge=null,_e=null,fe=0){return F.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ge=arguments[0]||null,_e=arguments[1]||null,F=arguments[2],he=arguments[3],fe=arguments[4]||0),ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,he,ge,_e,fe)},this.initRenderTarget=function(F){G.get(F).__webglFramebuffer===void 0&&X.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?X.setTextureCube(F,0):F.isData3DTexture?X.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?X.setTexture2DArray(F,0):X.setTexture2D(F,0),A.unbindTexture()},this.resetState=function(){w=0,U=0,_=null,A.reset(),Tn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Qx=[.0091,.0097,.009,.0073];async function Eg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=38").then(Sc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new Ka,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?ln:jr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var Bp=8,Op=.043;function Cg(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new rt,o=new D;for(let c=0;c<Bp;c++)if(t.push(new De),c){let h=new Bn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<Bp;u++){let d=u/Bp;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Op*(1-d)*(1-d)).addScaledVector(a,Op*d*d).addScaledVector(r,Op*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function Rg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new ot;return l.setAttribute("position",new et(i,3)),l.setAttribute("normal",new et(r,3)),l.setAttribute("uv",new et(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new et(a,4)),l.setAttribute("skinWeight",new et(s,4)),l.setIndex(new et(o,1)),l}function Lg(n,e={}){let t=new bt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new ye(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new ut(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function Ag(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new rt,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new rt().setFromUnitVectors(a,v.clone().normalize()),y=new Bn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:Qx[c])*.77,anchor:h[0].clone()})}),s}function Pg(n,e,t,i,r,a,s){let o=new Bn,l=new Bn,c=new Bn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new Hr(new ot);u.add(o),Ag(n,e,c,h),u.bind(new vr(h));let d=[t,i,r],p=Ag(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new vr(d,m),new De),p}var tt=(n=0,e=0,t=0)=>new D(n,e,t),ki=Math.PI/180,go=jt.clamp,vo=(n,e,t)=>jt.smoothstep(t,n,e),kp=tt(1,0,0),Mr=tt(0,1,0),_w=tt(0,0,1);function vt(n,e,t=20,i=0,r=.4,a=null){let s=tt(...n).normalize(),o=tt(...e).normalize(),l=s.angleTo(o)/ki,c=a?tt(...a):l>20?s.clone().cross(o):tt(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var St=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),uo=[.035,7,0,0,0,.5,0,0,0],po=vt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),ii=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),fo=[-1,0,0],Ea={dig:{keys:[St(-1,uo,po),St(-.72,[.1,16,0,0,0,.5,0,0,0],vt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),St(-.44,[.25,32,0,0,0,.5,0,.02,.12],vt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,fo)),St(-.25,[.27,34,0,0,0,.5,0,.03,.82],vt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,fo)),St(-.11,[.245,28,0,0,0,.5,0,.04,1],vt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,fo)),St(0,[.185,20,0,0,0,.5,0,.06,1],vt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,fo)),St(.13,[.09,17,0,0,0,.5,0,.09,1],vt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,fo)),St(.3,[.05,12,0,0,0,.5,0,.07,.8],vt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,fo)),St(.52,[.04,9,0,0,0,.5,0,.02,.1],vt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),St(.95,uo,po)],steps:[ii("L",-.74,-.52,.31,.1,8),ii("R",-.66,-.44,-.31,-.02,-8),ii("L",.34,.58,.17,.04),ii("R",.55,.78,-.17,0)]},set:{keys:[St(-1,uo,po),St(-.78,[.045,5,0,0,0,.5,0,0,0],vt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),St(-.56,[.07,-1,0,0,0,.5,0,0,0],vt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),St(-.34,[.13,-4,0,0,0,.5,0,.01,0],vt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),St(-.1,[.165,-5,0,0,0,.5,0,.02,0],vt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),St(0,[.13,-3,0,0,0,.5,0,.03,0],vt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),St(.07,[.06,0,0,0,0,.5,0,.05,0],vt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),St(.17,[-.02,2,0,0,0,.5,0,.07,0],vt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),St(.34,[0,4,0,0,0,.5,0,.07,0],vt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),St(.56,[.03,6,0,0,0,.5,0,.03,0],vt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),St(.95,uo,po)],steps:[ii("L",-1.16,-1,.19,.02,0,.035),ii("R",-1.02,-.86,-.19,.03,0,.035),ii("L",-.8,-.58,.25,-.03,6),ii("R",-.6,-.38,-.25,.08,-4),ii("L",.42,.64,.17,.02),ii("R",.62,.82,-.17,0)]},spike:{keys:[St(-1.45,uo,po),St(-1.18,[.05,6,0,0,0,.5,0,0,0],vt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),St(-.88,[.05,0,0,-4,-6,.58,0,0,0],vt([.16,.2,.97],[-.1,.9,.42],65,8,.3),vt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),St(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],vt([.08,.52,.85],[.02,.8,.6],72,4,.2),vt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),St(-.34,[.09,-10,0,-24,-30,.62,0,0,0],vt([.05,.6,.8],[.03,.76,.65],75,0,.18),vt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),St(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],vt([.1,.3,.95],[-.02,.55,.84],70,0,.25),vt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),St(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],vt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),vt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),St(0,[.03,8,-9,4,12,.2,0,.12,0],vt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),vt([.44,.76,.47],[.05,.93,.36],4,8,.12)),St(.07,[.035,15,-8,9,22,.16,0,.14,0],vt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),vt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),St(.17,[.05,21,-5,12,30,.14,0,.15,0],vt([.25,-.88,.4],[-.3,0,.95],40,0,.7),vt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),St(.32,[.06,20,-2,10,28,.22,0,.13,0],vt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),vt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),St(.62,[.045,11,0,4,8,.45,0,.04,0],vt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),vt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),St(1.05,uo,po)],steps:[ii("R",-1.12,-.86,-.17,-.16,-14),ii("L",-.62,-.26,.13,.4,2,.07),ii("R",.13,.44,-.17,.3,0,.075),ii("L",.52,.76,.17,.1),ii("R",.78,1,-.17,0),ii("L",.98,1.18,.17,0)]}},tr=29,ou=9,Ug=10;for(let n of Object.values(Ea)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(tr));for(let i=0;i<tr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function Ol(n,e,t){let i=Ea[n],r=i.keys;e=go(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<tr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var Vp=class{constructor(){this.out=new Float64Array(tr),this.off=new Float64Array(tr),this.a=new Float64Array(tr),this.b=new Float64Array(tr),this.fresh=!0}raw(e,t,i,r){Ol(e,t,this.a),Ol(i,-r,this.b);let a=Ea[i],s=vo(a.start,a.start+.3,-r);for(let o=0;o<tr;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<tr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<tr;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Pn=tt(),Aa=tt(),On=tt(),zl=new rt,e_=new De,t_=()=>({u:tt(),h:tt(),f:tt(),g:tt(),n:tt(),shoulder:tt(),elbow:tt(),wrist:tt(),curl:.4,pron:0,ext:0});function n_(n,e,t,i,r,a,s){let o=e>0?ou:ou+Ug;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Mr,a),s.h.applyAxisAngle(Mr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*ki),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Ng(s,e),s}function Ng(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*ki),Pn.crossVectors(n.f,Aa.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Pn,n.ext*ki),n.n.applyAxisAngle(Pn,n.ext*ki)}function Gp(n,e,t,i,r){Pn.copy(t).sub(n.shoulder);let a=go(Pn.length(),Math.abs(i-r)+.02,(i+r)*.9985);Pn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));On.copy(n.h).addScaledVector(Pn,-n.h.dot(Pn)).normalize(),Aa.crossVectors(Pn,On).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Pn,s).addScaledVector(Aa,o),n.wrist.copy(n.shoulder).addScaledVector(Pn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),On.crossVectors(n.u,n.f),On.lengthSq()>.004?(On.normalize(),On.dot(n.h)<0&&On.negate(),n.h.copy(On)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Ng(n,e)}function Ig(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=tt(1,0,0).applyAxisAngle(Mr,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=go(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));Gp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function Bl(n,e,t,i,r=tt()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Mr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Pn.set(0,i*.5,i*.42))}var Hp=(n,e,t)=>Math.max(n==="set"?vo(-.48,-.04,-t):vo(-.17,-.01,-t),0),mo=(n,e,t)=>(Pn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Aa.crossVectors(n,Pn),t.setFromRotationMatrix(e_.makeBasis(n,Pn,Aa))),su=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],Dg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],kl=class{constructor(e,t,i,r=null){this.H=i,this.corrL=tt(),this.corrR=tt(),this.onStep=null;let a=t.joints,s=h=>tt(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[tt(0,.52,-.012),tt(0,.585,-.012),tt(0,.69,-.018),tt(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new fn,this.root.scale.setScalar(i),e.add(this.root),this.bones=su.map(h=>{let u=new Bn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=Dg[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new vr(this.bones,l.map(h=>new De().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=su.map(()=>new rt),this.P=su.map(()=>tt()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>mo(h,u,new rt).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),S={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},L=tt(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(S.u,L),iff:c(S.f,L),ig:c(S.g,tt(-u,0,0)),it:c(S.t,kp),is:c(S.s,kp),du:S.u,arm:t_(),foot:{p:tt(u*.17,0,0),a:tt(u*.17,0,0),b:tt(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new Vp,this.hip=tt(0,0,0),this.anchor=tt(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Mr,this.face).add(Aa.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[S,L]of Ea[f].steps.entries()){if(x!==L.t0<0||g<L.t0||g>L.t1)continue;let w=this.side[L.f].foot,U=y+":"+S;if(w.id===U)continue;w.id=U,w.goal={x:L.x,z:L.z,yaw:L.yaw*ki};let _=h(w.goal,tt()),C=w.p.distanceTo(_);this.begin(w,_,w.goal.yaw+this.face,Math.max(L.t1-g,.13+C*.22),Math.max(.022,Math.min(L.h,.03+C*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,tt()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],S=f[y].clampLength(0,this.run?1.05:.6),L=S.length();this.begin(x,S.add(x.p),x.goal.yaw+this.face,this.run?.115+L*.105:(.14+L*.25)*u,.02+L*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=go(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,On),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(su.map((ae,B)=>[ae,B])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*ki,g=e[2]*ki,y=e[3]*ki+this.face,x=e[4]*ki,S=e[5],L=tt(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Mr,this.face),w=p.p.x+(m.p.x-p.p.x)*S+L.x,U=p.p.z+(m.p.z-p.p.z)*S+L.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(w-this.hip.x)*_,this.hip.z+=(U-this.hip.z)*_;let C=this.rest[0].y*c-v,H=new Cn(0,0,0,"YXZ");o[0].setFromEuler(H.set(f*.35,y,g*.4)),o[1].setFromEuler(H.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(H.set(f,y+x,g)),l[0].set(this.hip.x,C,this.hip.z);let V=(ae,B)=>l[ae].copy(u[ae]).multiplyScalar(c).applyQuaternion(o[B]).add(l[B]);V(1,0),V(2,1),V(3,2),On.copy(i).sub(l[3]);let q=this.face+go(Math.atan2(On.x,Math.max(.15,On.z))-this.face,-1,1),Z=go(-Math.atan2(On.y-.1,Math.hypot(On.x,On.z)),-.85,.55),Q=t>=1?1:1-Math.exp(-t*11);this.headY+=(q-this.headY)*Q,this.headP+=(Z-this.headP)*Q,o[3].setFromEuler(H.set(this.headP*.9,this.headY*.85,g*.3));let se=y+x;for(let ae of["L","R"]){let B=h[ae],$=d["up"+ae],Y=B.s>0?ou:ou+Ug,ie=vo(-.3,.8,e[Y+1]),J=vo(.3,1,e[Y+2]);s[$].position.copy(u[$]).add(On.set(-B.s*(this.med*ie+.022*e[8]),.026*ie,.016*J+.02*e[8])),l[$].copy(s[$].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),n_(e,B.s,l[$],B.lu,B.lf,se,B.arm)}let ee=h.L.arm,oe=h.R.arm,j=h.L.lu,re=h.L.lf;Ig(ee,oe,e[8],j,re,se);{let ae=tt();r&&a>0&&ae.copy(r.p).sub(Bl(r.act,ee,oe,r.r,tt())).clampLength(0,.4).multiplyScalar(a);let B=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let $=ae.clone(),Y=ae;if(r?.act==="spike"&&$.set(0,0,0),r?.act==="set"&&a>0)for(let[ie,J,b]of[[ee,1,$],[oe,-1,Y]])b.set(J*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(ie.wrist).addScaledVector(ie.g,-.09).addScaledVector(ie.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(Y,B),this.corrL.lerp($,B);for(let[ie,J,b]of[[ee,1,this.corrL],[oe,-1,this.corrR]])if(b.lengthSq()>1e-7){let T=ie.wrist.clone().sub(ie.shoulder),P=T.length(),W=T.clone().add(b),R=W.length();Gp(ie,J,W.setLength(R+(P-R)*Math.min(1,e[8])).add(ie.shoulder),j,re)}if(r&&a>.6&&r.act!=="set")for(let ie=0;ie<4;ie++){let J=r.p.clone().sub(Bl(r.act,ee,oe,r.r,tt())).clampLength(0,.25).multiplyScalar(vo(.6,1,a));if(r.act==="dig"){let b=ee.wrist.clone().add(oe.wrist).sub(ee.shoulder).sub(oe.shoulder).normalize();J.addScaledVector(b,-J.dot(b))}if(J.lengthSq()<1e-6)break;for(let[b,T]of r.act==="spike"?[[oe,-1]]:[[ee,1],[oe,-1]]){let P=b.wrist.clone().sub(b.shoulder),W=P.length(),R=P.add(J),N=R.length();Gp(b,T,R.setLength(N+(W-N)*Math.min(1,e[8])).add(b.shoulder),j,re)}}e[8]>.01&&Ig(ee,oe,Math.min(1,e[8]),j,re,se,!0)}for(let ae of["L","R"]){let B=h[ae],$=B.arm,Y=d["up"+ae],ie=mo($.u,$.h,new rt).multiply(B.iu),J=tt(B.s,0,0),b=new rt().setFromUnitVectors(J,$.u).multiply(zl.setFromUnitVectors(B.du,J));o[Y].copy(b).slerp(ie,.55),On.copy(B.du).applyQuaternion(o[Y]),o[Y].premultiply(zl.setFromUnitVectors(On,$.u)),o[Y+1].copy(ie);let T=mo($.f,$.h,new rt).multiply(B.iff);o[Y+2].copy(T),o[Y+3].copy(zl.setFromAxisAngle($.f,B.s*$.pron*ki*.6)).multiply(T),o[Y+4].copy(mo($.g,$.n,new rt).multiply(B.ig))}for(let ae of["L","R"]){let B=h[ae],$=B.foot,Y=d["thigh"+ae],ie=new rt().setFromAxisAngle(Mr,$.yaw),J=.066*c,b=.047*c;l[Y].copy(u[Y]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let T=$.p.clone();this.air>0&&T.add(Aa.set(0,this.air*(ae==="R"?.24:.13),-this.air*(ae==="R"?.36:.2)).applyAxisAngle(Mr,this.face));let P=$.lift,W=(B.lt+B.ls)*.993,R=tt();for(let X=0;X<56&&(R.set(0,b*Math.cos(P)+J*Math.sin(P),J+b*Math.sin(P)-J*Math.cos(P)).applyQuaternion(ie).add(T),R.z+=B.rz*.4,!(R.distanceTo(l[Y])<=W));X++)P+=.02;let N=$.smooth??P;$.smooth=N+(P-N)*(t>=1?1:1-Math.exp(-t*26)),P=$.smooth+this.air*(ae==="R"?.85:.6),R.set(0,b*Math.cos(P)+J*Math.sin(P),J+b*Math.sin(P)-J*Math.cos(P)).applyQuaternion(ie).add(T),R.z+=B.rz*.4,Pn.copy(R).sub(l[Y]);let E=Math.min(Pn.length(),W);Pn.normalize();let O=Pn.clone(),M=(B.lt**2-B.ls**2+E*E)/(2*E),I=Math.sqrt(Math.max(0,B.lt**2-M*M)),A=tt(B.s*.16,0,1).applyAxisAngle(Mr,($.yaw+y)*.5);A.addScaledVector(O,-A.dot(O)).normalize();let z=l[Y].clone().addScaledVector(O,M).addScaledVector(A,I),G=A.clone().cross(O).normalize();o[Y].copy(mo(z.clone().sub(l[Y]).normalize(),G,new rt).multiply(B.it)),o[Y+1].copy(mo(R.clone().sub(z).normalize(),G,new rt).multiply(B.is)),o[Y+2].copy(ie).multiply(zl.setFromAxisAngle(kp,P))}s[0].position.copy(l[0]).divideScalar(c);for(let ae=0;ae<s.length;ae++){let B=Dg[ae];B<0?s[ae].quaternion.copy(o[ae]):s[ae].quaternion.copy(zl.copy(o[B]).invert()).multiply(o[ae])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;c[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Ea[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Mr,this.face).add(Aa.set(t,0,i)),f.yaw=g.yaw*ki+this.face,f.lift=0}let p=Ol(e,0,new Float64Array(tr));this.pose(p,1,tt(0,2,3),null,0);let m=Bl(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[c[v][1],c[v][2]],f.p.copy(c[v][0]),f.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var ls=21,Wp=6;function Fg(n,e,t){let i={type:ti,samples:4},r=Array.from({length:6},()=>({rt:new di(16,16,i),cam:new An,q:new rt,b:[0,0,0,0],on:!1})),a=new di(16,16,i),s={...Object.fromEntries(r.map((re,ae)=>["v"+ae,{value:re.rt.texture}])),vR:{value:r.map(()=>new Ye)},vB:{value:r.map(()=>new ut)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new ut(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new ye(1,1)},dofK:{value:1},keep:{value:new ut},him:{value:new ut(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new ye(1,1)},kick:{value:1},rush:{value:0},focus:{value:new ye},px:{value:new ye},hit:{value:0},rings:{value:Array.from({length:4},()=>new ut)},eye:{value:new D},eye0:{value:new D},rot:{value:new Ye},rot0:{value:new Ye},shut:{value:0},pt:{value:Array.from({length:Wp},()=>new ut)}},o=new Jt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${Wp}];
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
    for(int i=0;i<${ls};i++){vec2 q=p-v*((float(i)+j)/${ls}.-.35);float w=float(i)/${ls-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ls}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${Wp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ls+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ls+4}.-.42)),vec4(12.));s/=${ls+4}.;}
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
  }`}),l=[0,1].map(()=>new di(16,16,{type:ti,depthBuffer:!1})),c={src:{value:null},step:{value:new ye}},h=new di(16,16,{type:ti,depthBuffer:!1}),u=h.clone(),d=new Jt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),p=new Jt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Jt({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new _a,f=new $e(new Kt(2,2),o);f.frustumCulled=!1,v.add(f);for(let re of r)re.cam.matrixAutoUpdate=!1,re.cam.matrixWorldAutoUpdate=!1;let g=new De,y=new xa,x=new An(60,1,.05,6);x.layers.set(1);let S={vmF:{value:new ye},vmOn:{value:0},vmPx:{value:new ye},vmRes:{value:new ye},vmHalf:{value:new ye},vmEye:{value:new D},vmRot:{value:new Ye},vmBall:{value:new ut(0,-9,0,.1)}},L=[2,3,0,1,4,5].map(re=>r[re]),w=new Wr,U=new De,_=200,C=1,H=1,V=!0,q=!0,Z=new D,Q=new ye,se=new D,ee=new Ye,oe=[],j={place(re){s.lo.value.fromArray(re?re.box:[-11,0,-22]),s.hi.value.fromArray(re?re.box.slice(3):[11,9.4,11]);let ae=re?.hz;ae&&ae[0]?s.lamps.value.set(ae[0],ae[1],ae[2],ae[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=ae&&ae[0]?ae[4]:8,s.air_.value.set(re?ae[0]?.75:0:1,re?0:1),s.dofK.value=re?.62:1},set zone(re){s.zone.value=re},set dof(re){s.dofK.value=re},get dof(){return s.dofK.value},get wide(){return V},set wide(re){V=re,q=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:S.vmF,focus:new ye,rig:null,cull:[],ball:S.vmBall.value,viewmodel(re,ae,B=!1){let $=re.onBeforeCompile;return re.onBeforeCompile=(Y,ie)=>{$?.call(re,Y,ie),Object.assign(Y.uniforms,S,ae),Y.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(B?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),B&&(Y.fragmentShader=Y.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),Y.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+Y.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},re.customProgramCacheKey=()=>"vm"+re.type+B,re},resize(re){C=innerWidth,H=innerHeight;let ae=C/H,B=Math.min(devicePixelRatio||1,re?1.5:1);n.setPixelRatio(B),n.setSize(C,H),t.aspect=ae,t.fov=ae<.8?86:70,t.updateProjectionMatrix(),x.aspect=ae,x.updateProjectionMatrix(),_=H*jt.lerp(.285,.36,jt.smoothstep(ae,.7,1.35));let $=ae<1;s.half_.value.set(C/2/_,H/2/_),s.px.value.set(1/(_*B),1/(_*B));let Y=C/2/_*1.27,ie=H/2/_*1.27,J=$?9:Math.min(.9,Y*.4),b=_*B*(re?1.12:.85)*j.scale;s.split.value=J;let T=[],P=new D(1,0,0),W=new D(0,1,0),R=new D,N=new rt,E=(I,A)=>{let z=I*I+A*A;return R.set(4*I,4*A,z-4).multiplyScalar(1/(4+z))};r.forEach((I,A)=>{let z=A>>1,G=A%2?-1:1;if(I.on=!$||z===1,!I.on)return;let X=z===0?-Y:z===1?-Math.min(J,Y):J,le=z===0?-J:z===1?Math.min(J,Y):Y,pe=10,ue=10,ce=null;for(let Ce=0;Ce<(z===1?1:6);Ce++)for(let Te=0;Te<7;Te++){let He=z===1?0:(z===0?1:-1)*(.6+Ce*.12),Oe=G*(.22+Te*.12),Fe=new rt().setFromAxisAngle(W,He).multiply(new rt().setFromAxisAngle(P,Oe));N.copy(Fe).invert();let Ae=9,ke=-9,Qe=9,Ot=-9,wn=9,kt=!0,Tn=(un,vi)=>(E(un,vi).applyQuaternion(N),R.z>-.12&&(kt=!1),[R.x/-R.z,R.y/-R.z]);for(let un=0;un<=pe&&kt;un++)for(let vi=0;vi<=ue&&kt;vi++){let k=X+(le-X)*un/pe,te=G*ie*vi/ue,[me,de]=Tn(k,te);if(Ae=Math.min(Ae,me),ke=Math.max(ke,me),Qe=Math.min(Qe,de),Ot=Math.max(Ot,de),Math.abs(k)>C/2/_*1.02||Math.abs(te)>H/2/_*1.02)continue;let xe=.004,Ee=Tn(k+xe,te),Me=Tn(k,te+xe),Ve=(Ee[0]-me)/xe,Rt=(Me[0]-me)/xe,lt=(Ee[1]-de)/xe,tn=(Me[1]-de)/xe,Vt=Ve*Ve+Rt*Rt+lt*lt+tn*tn,Ut=Ve*tn-Rt*lt;wn=Math.min(wn,Math.sqrt(Math.max(0,(Vt-Math.sqrt(Math.max(0,Vt*Vt-4*Ut*Ut)))/2)))}if(!kt)continue;let $n=(ke-Ae+.06)/wn,K=(Ot-Qe+.06)/wn;(!ce||$n*K<ce.a)&&(ce={a:$n*K,w:$n,t:K,q:Fe,b:[Ae-.03,ke+.03,Qe-.03,Ot+.03],sv:wn})}I.q.copy(ce.q),I.b=ce.b;let Se=b*($||z===1?1:.8);I.w=Math.min(4096,Math.max(16,Math.round(ce.w*Se))),I.h=Math.min(4096,Math.max(16,Math.round(ce.t*Se)));{let Ce=re?4:2;I.rt.samples!==Ce&&(I.rt.dispose(),I.rt.samples=Ce)}I.rt.setSize(I.w,I.h);{N.copy(ce.q).invert();let Ce=1.045,Te=Math.max(X,-C/2/_*Ce),He=Math.min(le,C/2/_*Ce),Oe=H/2/_*Ce,Fe=9,Ae=-9,ke=9,Qe=-9;for(let K=0;K<=24;K++)for(let un=0;un<=24;un++){E(Te+(He-Te)*K/24,G*Oe*un/24-G*.012).applyQuaternion(N);let vi=R.x/-R.z,k=R.y/-R.z;Fe=Math.min(Fe,vi),Ae=Math.max(Ae,vi),ke=Math.min(ke,k),Qe=Math.max(Qe,k)}let Ot=I.b,wn=I.w/(Ot[1]-Ot[0]),kt=I.h/(Ot[3]-Ot[2]),Tn=Math.max(0,Math.floor((Fe-Ot[0])*wn)-3),$n=Math.max(0,Math.floor((ke-Ot[2])*kt)-3);I.cut=[Tn,$n,Math.min(I.w,Math.ceil((Ae-Ot[0])*wn)+3)-Tn,Math.min(I.h,Math.ceil((Qe-Ot[2])*kt)+3)-$n]}s.vR.value[A].setFromMatrix4(new De().makeRotationFromQuaternion(N.copy(ce.q).invert())),s.vB.value[A].set(ce.b[0],ce.b[2],1/(ce.b[1]-ce.b[0]),1/(ce.b[3]-ce.b[2]))});let O=I=>Math.min(4096,Math.max(16,Math.round(I)));for(let I of l)I.setSize(Math.max(16,Math.round(C/5)),Math.max(16,Math.round(H/5)));for(let I of[h,u])I.setSize(Math.max(16,Math.round(C/3)),Math.max(16,Math.round(H/3)));let M=B*Math.max(.7,j.scale);a.setSize(O(C*M),O(H*M)),S.vmRes.value.set(a.width,a.height),q=!0},arms(re){let ae=t.matrixWorldInverse.copy(t.matrixWorld).invert(),B=j.back,$=new D(0,0,-1),Y=new rt,ie=new De,J=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),S.vmPx.value.set(2/C,2/H);for(let b of j.rig){let T=b.wrist.clone().applyMatrix4(ae),P=T.length(),W=T.clone().divideScalar(P),R=Math.min(1.15,Math.acos(jt.clamp(-W.z,-1,1)));Y.setFromUnitVectors(W,$);let N=_*j.kick*(1+Math.tan(R/2)**2)/Math.max(.4,P),E=j.toScreen(b.wrist,new D),O=E.x/C*2-1,M=1-E.y/H*2;b.u.vmR.value.setFromMatrix4(ie.makeRotationFromQuaternion(Y)),b.u.vmP.value.set(N,B,P),b.u.vmA.value.set(O,M),b.u.vmE.value.copy(b.elbow).applyMatrix4(ae).applyQuaternion(Y),b.u.vmS.value.copy(b.shoulder).applyMatrix4(ae).applyQuaternion(Y);{let I=b.u.vmE.value,A=b.u.vmS.value,z=Math.max(.12,B-I.z),G=N*(P+B)*2/C,X=N*(P+B)*2/H,le=.13*G/z,pe=.13*X/z,ue=.72,ce=()=>{let Se=1/(z*(1-ue)),Ce=O+A.x*Se*G,Te=M+A.y*Se*X;return b.end=[Ce,Te],Math.abs(Ce)>1.02+le||Math.abs(Te)>1.02+pe};for(;!ce()&&ue<.985;)ue+=.008;b.u.vmC.value=ue,b.out=ce()}for(let I of["tip","wrist","elbow"]){Z.copy(b[I]).applyMatrix4(ae).applyQuaternion(Y);let A=N*(P+B)/Math.max(.2,B-Z.z),z=(O*C/2+Z.x*A)/_,G=(M*H/2+Z.y*A)/_,X=oe[J]??={x:z,y:G,vx:0,vy:0};j.freeze?X.vx=X.vy=0:re>0&&(X.vx=q?0:(z-X.x)/re,X.vy=q?0:(G-X.y)/re),X.x=z,X.y=G,s.pt.value[J++].set(z,G,X.vx*j.shutterArms,X.vy*j.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(re=1/60){let ae=j.rig?j.rig.flatMap(b=>b.mats):[];if(!V){S.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let B=t.near,$=t.far;for(let b of ae)b.colorWrite=!1,b.depthWrite=!1;S.vmOn.value=0;let Y=j.kick>.985&&j.rush<=0&&j.shutter<=0&&!j.freeze&&!j.rings.some(b=>b.w>0),ie=!0,J=j.rig?j.rig.flatMap(b=>b.meshes||[]):[];for(let b of L){if(!b.on)continue;let T=b.cam,P=b.b;if(T.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(b.q)),T.matrixWorldInverse.copy(T.matrixWorld).invert(),T.projectionMatrix.makePerspective(P[0]*B,P[1]*B,P[3]*B,P[2]*B,B,$),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.near=B,T.far=$,!ie&&!j.warm){w.setFromProjectionMatrix(U.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let W of j.cull)W.o.visible=w.intersectsSphere(W.s);for(let W of J)W.visible=!1}ie=!1,Y&&b.rt.scissor.set(...b.cut),b.rt.scissorTest=Y,n.setRenderTarget(b.rt),n.render(e,T),n.shadowMap.needsUpdate=!1}for(let b of j.cull)b.o.visible=!0;for(let b of J)b.visible=!0;for(let b of ae)b.colorWrite=!0,b.depthWrite=!0;if(s.hasArms.value=j.rig?1:0,j.rig){j.arms(re),S.vmOn.value=1,S.vmHalf.value.copy(s.half_.value).divideScalar(j.kick),S.vmEye.value.copy(t.position),S.vmRot.value.setFromMatrix4(t.matrixWorld);let b=e.background,T=n.getClearAlpha(),P=n.getClearColor(new We);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=b,n.setClearColor(P,T)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!j.freeze||q)&&(s.eye0.value.copy(q?t.position:se),s.rot0.value.copy(q?s.rot.value:ee),s.shut.value=re>0?j.shutter/Math.max(re,1/240):0),se.copy(t.position),ee.copy(s.rot.value),q=!1,s.kick.value=j.kick,s.rush.value=j.rush,s.hit.value=j.hit,s.cap.value=j.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(j.focus);{f.material=d,n.setRenderTarget(h),n.render(v,y),f.material=m;for(let[b,T,P,W]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=b.texture,c.step.value.set(P/h.width,W/h.height),n.setRenderTarget(T),n.render(v,y);s.haze.value=h.texture,f.material=p,n.setRenderTarget(l[0]),n.render(v,y),f.material=m;for(let b of[1,2.6])for(let[T,P,W,R]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[T].texture,c.step.value.set(W*b/l[0].width,R*b/l[0].height),n.setRenderTarget(l[P]),n.render(v,y);f.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,y)},toScreen(re,ae,B){if(t.updateMatrixWorld(),!V)return ae.copy(re).project(t),ae.set((ae.x+1)/2*C,(1-ae.y)/2*H,0);ae.copy(re).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let $=ae.length(),Y=Math.acos(jt.clamp(-ae.z/$,-1,1)),ie=2*Math.tan(Math.min(Y,2.5)/2),J=Math.hypot(ae.x,ae.y)+1e-9,b=ae.x/J*ie,T=ae.y/J*ie;return B?.set(b,T),ae.set(C/2+b*_*j.kick,H/2-T*_*j.kick,0)}};return j}var cs=8,br=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),zg=new va(new Uint8Array(4*cs).fill(128),1,1,cs);zg.needsUpdate=!0;var Sn={mic:{value:zg},relief:{value:0},ampio:{value:1},sole:{value:new ut(0,1,0,0)},sab:{value:null}};Sn.sab.value=(()=>{let n=new Qn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var qp=null,Bg=n=>qp||(qp=fetch("./sabbia.webp?v=38").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=br(new Xt(e));t.flipY=!1,t.wrapS=t.wrapT=Fn,t.minFilter=Ei,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),Sn.sab.value=t}).catch(e=>{throw qp=null,e})),hs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
 const vec3 LUX=vec3(0.,10.5,-3.75);
 vec3 lampada(vec3 p){return sole.w>.5?sole.xyz:normalize(LUX-p);} // all'aperto il sole, al chiuso il centro delle lampade
 // pendenze (x,z) e cavit\xE0 della sabbia
 vec3 sabbia(vec2 p){vec3 a=texture2D(sab,p*.2).rgb-.502,b=texture2D(sab,vec2(p.x*.829-p.y*.559,p.x*.559+p.y*.829)*.171+.37).rgb-.502;b.xy=vec2(b.x*.829+b.y*.559,-b.x*.559+b.y*.829)*.86;
  float k=smoothstep(-.35,.35,sin(p.x*.83+1.7*sin(p.y*.47))+sin(p.y*.71+1.3*sin(p.x*.39+2.)));return mix(a,b,k)*vec3(2.32,2.32,2.05);}
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=lampada(p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,Xp=null,lu=()=>Xp||(Xp=(async()=>{let n=await fetch("./micro.webp?v=38");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*cs;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*cs).data,s=new Uint8Array(t*t*cs*4),o=t-1;for(let c=0;c<cs;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let l=new va(s,t,t,cs);l.format=mn,l.wrapS=l.wrapT=Fn,l.minFilter=Ei,l.magFilter=En,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,Sn.mic.value=l})().catch(n=>{throw Xp=null,n}));var Ca=-3.75,us=2.43,$r={netOn:{value:0},netCol:{value:new We(.05,.04,.12)},netX:{value:1}};function Og(n,e){let t=new fn;t.visible=!1,t.position.z=Ca,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,C)=>(_.onBeforeCompile=H=>{Object.assign(H.uniforms,i),H.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(C?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${C?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+C,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:Ph,blendSrc:Dh,blendDst:Ll,blendSrcAlpha:Ih,blendDstAlpha:Ll}),_),s=e(256,256,(_,C,H)=>{_.clearRect(0,0,C,H),_.fillStyle="#fff";for(let V=0;V<4;V++)_.fillRect(V*64,0,5,H),_.fillRect(0,V*64,C,5);_.fillStyle="rgba(255,255,255,1)";for(let V=0;V<4;V++)for(let q=0;q<4;q++)_.beginPath(),_.arc(V*64+2.5,q*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=Fn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new bt({map:s,color:"#0c0d11",roughness:.7,side:Ft}),0)),l=e(128,128,(_,C,H)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,C,H);for(let V=0;V<C;V+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(V/4%2)})`,_.fillRect(V,0,2,H),_.fillRect(0,V,C,2)});l.wrapS=l.wrapT=Fn,l.repeat.set(120,1);let c=r(new bt({map:l,roughness:.75,side:Ft}),0),h=(_,C,H,V,q=0,Z=120,Q=2)=>{let se=new $e(new Kt(C,H,Z,Q),_);return se.position.set(0,V,q),t.add(se),se},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(c,9.5,.07,us-.035,_);let d=h(c,9.5,.05,1.43),p=new bt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new bt({color:"#2b1d78",roughness:.55}),v=new bt({color:"#23262d",roughness:.5,metalness:.5}),f=(_,C,H,V,q)=>{let Z=new $e(new qr(_,_,C,24),q);return Z.position.set(H,V,0),Z.castShadow=!0,t.add(Z),Z};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let H of[2.4,1.43]){let V=new $e(new qr(.006,.006,.42,8),v);V.rotation.z=Math.PI/2,V.position.set(_*4.95,H,0),t.add(V)}for(let H=0;H<18;H++){let V=new $e(new qr(.005,.005,.1,8),new bt({color:H%2?"#f4f4f0":"#d3202c",roughness:.4}));V.position.set(_*4.5,1.48+H*.1,.02),t.add(V)}let C=new $e(new Kt(.05,1),c);C.position.set(_*4.5,1.93,.008),t.add(C)}let g=e(2048,512,(_,C,H)=>{let V=_.createLinearGradient(0,0,0,H);V.addColorStop(0,"#2a1d63"),V.addColorStop(1,"#150f36"),_.fillStyle=V,_.fillRect(0,0,C,H);for(let q=0;q<9e3;q++)_.fillStyle=`rgba(${q%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*C,Math.random()*H,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,C,5),_.fillRect(0,H-34,C,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",C/2,H/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let q of[-1,1])_.fillText("PALLA NASCOSTA",C/2+q*640,H/2+8)});g.anisotropy=16;let y=new Kt(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let C=x.getX(_),H=.5-x.getY(_)/2.4,V=Math.abs(Math.sin(C*Math.PI/.95));x.setZ(_,.05*H*Math.sin(C*4.1)+.03*(.2+H)*Math.sin(C*11.3+H*1.5)+.016*Math.sin(C*23+2*H)),x.setY(_,x.getY(_)-.03*V*(1-H)**2)}y.computeVertexNormals();let S=r(new bt({map:g,roughness:.86,side:Ft}),1),L=new $e(y,S);L.position.set(0,1.215,.03),L.castShadow=!0,t.add(L);let w={group:t,veil:L,set beach(_){t.scale.x=$r.netX.value=_?.895:1,c.color.set(_?.tape||"#ffffff"),U.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return $r.netOn.value},set mode(_){$r.netOn.value=_,t.visible=_>0,L.visible=_>1,u.visible=d.visible=_<2},hit(_,C){i.hitAt.value.copy(_),i.amp.value=C,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},U=new fn;U.visible=!1,t.add(U);{let _=[],C=(j,re,ae)=>{let B=new D(...j),$=new D(...re).sub(B),Y=new zi(ae,$.length(),ae);Y.applyQuaternion(new rt().setFromUnitVectors(new D(0,1,0),$.clone().normalize())),Y.translate(B.x+$.x/2,B.y+$.y/2,B.z+$.z/2),_.push(Y)};for(let j of[-.42,.42]){for(let re of[-.42,.42])C([j*1.15,-.05,re*1.15],[j*.8,1.85,re*.8],.05),C([j*1.05,1.85,re*1.05],[j*1.05,2.75,re*1.05],.04);C([j*.92,1.1,-.39],[j*.92,1.1,.39],.04)}for(let j=0;j<6;j++)C([.62-.05*j,.28*(j+1),-.26],[.62-.05*j,.28*(j+1),.26],.035);C([.66,0,-.28],[.36,1.85,-.28],.04),C([.66,0,.28],[.36,1.85,.28],.04);for(let j of[2.35,2.75]){for(let re of[-.44,.44])C([-.44,j,re],[.44,j,re],.035);C([.44,j,-.44],[.44,j,.44],.035)}let H=0;for(let j of _)H+=j.attributes.position.count;let V=new Float32Array(H*3),q=new Float32Array(H*3),Z=[],Q=0;for(let j of _){V.set(j.attributes.position.array,Q*3),q.set(j.attributes.normal.array,Q*3);for(let re of j.index.array)Z.push(re+Q);Q+=j.attributes.position.count,j.dispose()}let se=new ot;se.setAttribute("position",new et(V,3)),se.setAttribute("normal",new et(q,3)),se.setIndex(Z);let ee=new $e(se,new bt({color:"#ecebe6",roughness:.45})),oe=new $e(new zi(.95,.06,.95),m);oe.position.y=1.85,ee.castShadow=oe.castShadow=!0,U.add(ee,oe),U.position.x=6.95}return w.mode=0,w}var wt=-22,wr=11,Ge=11,Sr=(wt+wr)/2,xi=wr-wt,Vl=9.6,ri={feet:Array.from({length:4},()=>new ut(0,-9,0,.16)),him:new ut(0,0,-7.5,1.78),ball:new ut(0,-9,0,.105)};function i_(){let t=new Uint16Array(49152),i=[];for(let o=wt+3.7;o<wr;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=wt+2;l<wr;l+=3)i.push([o*Ge,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,wt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-l,g=m[2]-c,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),S=Math.max(0,(v*h+f*u+g*d)/x),L=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),w=S*L/y*m[9];p[0]+=w*m[6],p[1]+=w*m[7],p[2]+=w*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=oo.toHalfFloat(h[p]+u[p]);t[d+3]=oo.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ge+2*Ge*c,d=wt+xi*h,p=wt+xi*c,m=Vl*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,Vl-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ge+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,wt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Qn(t,256,48,mn,ti);return s.minFilter=s.magFilter=En,s.needsUpdate=!0,s}var Zr=.125,jp=-11.25,Yp=-.25,$p=-22.25,cu=180,hu=84,Zp=268;function r_(n){let e=new Uint8Array(cu*hu*Zp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-jp)/Zr)),Math.max(0,Math.ceil((s[1]-c[1]-Yp)/Zr)),Math.max(0,Math.ceil((s[2]-c[2]-$p)/Zr))],u=[Math.min(cu-1,Math.floor((s[0]+c[0]-jp)/Zr)),Math.min(hu-1,Math.floor((s[1]+c[1]-Yp)/Zr)),Math.min(Zp-1,Math.floor((s[2]+c[2]-$p)/Zr))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=$p+d*Zr-s[2],v=Yp+p*Zr-s[1],f=(d*hu+p)*cu+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=jp+g*Zr-s[0],x=0,S=-9;for(let U=0;U<3;U++){let _=Math.abs(y*o[U][0]+v*o[U][1]+m*o[U][2])-l[U];_>0&&(x+=_*_),_>S&&(S=_)}let L=S>0?Math.sqrt(x):S,w=(L+.2)*255;w<e[f]&&(e[f]=w<0?0:w)}}}let i=new js(e,cu,hu,Zp);return i.format=so,i.type=er,i.minFilter=i.magFilter=En,i.unpackAlignment=1,i.needsUpdate=!0,i}var Jp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,a_=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(wt+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-wt-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ge}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-wt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ge}.)/${2*Ge}.,z=(p.z+${-wt}.)/${xi}.,y=p.y/${Vl};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ge}.-abs(p.x),.50,n.x)*corner(p.z+${-wt}.,.50,n.z)*corner(${wr}.-p.z,.5,n.z)*corner(${Vl}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ge}.:-${Ge}.)-o.x)/r.x,tz=((r.z>0.?${wr}.:${wt}.)-o.z)/r.z,ty=(${Vl}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-wt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-wt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function kg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:i_()},feet:{value:ri.feet},him:{value:ri.him},balls:{value:ri.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...$r},r=(M,I=0,A=null,z=[6,3,1,6][I],G=!1)=>(M.userData={kind:I,cls:z,surf:G},M.onBeforeCompile=X=>{Object.assign(X.uniforms,i,Sn,{cls:{value:z}}),A&&(X.uniforms.tint={value:new We(A)}),X.vertexShader=(G?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+X.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${G?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),X.fragmentShader="uniform float zone;"+(G?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+a_+hs+(I===1?"uniform sampler2D planks,boards,wear;"+(A?"uniform vec3 tint;":""):"")+`
`+X.fragmentShader.replace("#include <roughnessmap_fragment>",G?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",G?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Jp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${A?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ge}.)/${2*Ge}.,(vW.z+${-wt}.)/${xi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ge-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][I]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${I===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${I===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},M.customProgramCacheKey=()=>"gym"+I+!!A+G,M),a=(M,I,A={},z=0,G)=>r(new bt({color:M,roughness:I,...A}),z,null,G),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Ft},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new yi({color:new We("#cfe0ff").multiplyScalar(1.7)}),x=new yi({color:new We("#fff6e0").multiplyScalar(5)}),S=new Map,L=new De,w=new rt,U=new Cn,_=(M,I,A,z,G,X,le,pe=0,ue=0,ce=!1)=>{let Se=M.uuid+ce;S.has(Se)||S.set(Se,{mat:M,cast:ce,list:[]}),S.get(Se).list.push(L.compose(new D(G,X,le),w.setFromEuler(U.set(ue,0,pe)).clone(),new D(I,A,z)).clone())},C,H=e(512,1024,(M,I,A)=>{C=M,M.fillStyle="rgb(128,128,90)",M.fillRect(0,0,I,A)},!1),V=e(1024,2048,(M,I,A)=>{for(let z=0;z<I;z+=64)for(let G=-600;G<A;){let X=320+t()*620,le=57+t()*11;M.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${le}%)`,M.fillRect(z,G,64,X),C.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,C.fillRect(z/2,G/2,32,X/2),C.fillStyle="rgb(128,128,255)",C.fillRect(z/2,G/2,32,1),C.fillRect(z/2,G/2,1,X/2),M.fillStyle="rgba(70,38,14,.42)",M.fillRect(z,G,64,2.5),M.fillRect(z,G,2,X);for(let pe=0;pe<26;pe++)M.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,M.fillRect(z+t()*62,G+t()*X*.7,1+t(),X*(.15+t()*.5));G+=X}});V.wrapS=V.wrapT=Fn,V.anisotropy=16,H.wrapS=H.wrapT=Fn,H.anisotropy=16,i.planks.value=V,i.boards.value=H,i.wear.value=e(1408,2112,(M,I,A)=>{M.fillStyle="#000",M.fillRect(0,0,I,A),M.globalCompositeOperation="lighter";let z=I/(2*Ge),G=le=>(le+Ge)*z,X=le=>(le-wt)*z;M.lineCap="round";for(let le=0;le<520;le++){let pe=t()<.7,ue=pe?(t()+t()-1)*3.2:(t()-.5)*10,ce=pe?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Se=t()*6.28,Ce=.05+t()*.32,Te=(t()-.5)*.25;M.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,M.lineWidth=1+t()*2.6,M.beginPath(),M.moveTo(G(ue),X(ce)),M.quadraticCurveTo(G(ue+Math.cos(Se)*Ce/2-Math.sin(Se)*Te),X(ce+Math.sin(Se)*Ce/2+Math.cos(Se)*Te),G(ue+Math.cos(Se)*Ce),X(ce+Math.sin(Se)*Ce)),M.stroke()}for(let le=0;le<46;le++){let pe=G((t()-.5)*9),ue=X(-16+t()*22),ce=M.createRadialGradient(pe,ue,0,pe,ue,9);ce.addColorStop(0,"rgba(255,0,0,.13)"),ce.addColorStop(1,"rgba(255,0,0,0)"),M.fillStyle=ce,M.fillRect(pe-9,ue-9,18,18)}M.fillStyle="#0f0";for(let[le,pe,ue]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])M.save(),M.translate(G(le),X(pe)),M.rotate(ue),M.fillRect(-.16*z,-.024*z,.32*z,.048*z),M.restore()},!1);let q=new Map,Z=(M,I,A,z,G)=>{M.rotateX(-Math.PI/2).translate(A,z,G),q.has(I)||q.set(I,[]),q.get(I).push(M)},Q=M=>{let I=new ot,A=[],z=0;for(let G of M){for(let X of G.index.array)A.push(X+z);z+=G.attributes.position.count}for(let[G,X]of[["position",3],["normal",3],["uv",2]]){let le=new Float32Array(z*X),pe=0;for(let ue of M)le.set(ue.attributes[G].array,pe),pe+=ue.attributes[G].array.length;I.setAttribute(G,new et(le,X))}return I.setIndex(A),I};Z(new Kt(2*Ge,xi),r(new bt({roughness:1}),1),0,0,Sr);let se=r(new bt({roughness:1}),1,"#235089"),ee=r(new bt({roughness:1}),1,"#e9e6de");for(let M of[-1,1])Z(new Kt(Ge-5.2,xi),se,M*(5.2+(Ge-5.2)/2),.0015,Sr);let oe=(M,I,A,z)=>Z(new Kt(A,z),ee,M,.004,I);for(let M of[-4.5,4.5])oe(M,-4.5,.055,18);for(let M of[4.5,-1.5,-4.5,-7.5,-13.5])oe(0,M,9.05,.055);for(let M of[-1,1])oe(M*5.2,Sr,.05,xi);Z(new Qs(1.8,72),se,0,.0025,-7.5),Z(new ba(1.78,1.835,90),ee,0,.0045,-7.5),Z(new ba(1.78,1.835,90),ee,0,.0045,1.2),Z(new ba(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),ee,0,.0045,-1.6),_(s,2*Ge,9.5,.2,0,4.75,wt-.1),_(s,2*Ge,9.5,.2,0,4.75,wr+.1);for(let M of[-1,1]){_(s,.2,9.5,xi,M*(Ge+.1),4.75,Sr),_(o,.05,1.5,xi,M*(Ge-.01),2.55,Sr);for(let I=wt+2;I<wr;I+=3)_(y,.06,1.9,2.3,M*(Ge-.02),6,I),_(h,.1,2,.07,M*(Ge-.05),6,I),_(h,.1,.07,2.4,M*(Ge-.05),6.95,I),_(h,.1,.07,2.4,M*(Ge-.05),5.05,I),_(d,.28,9.5,.34,M*(Ge-.12),4.75,I+1.5)}_(o,2*Ge,1.5,.05,0,2.55,wt+.02);for(let M=-Ge+.8;M<Ge;M+=1.6)_(l,1.54,1.8,.16,M,.9,wt+.1);for(let M=wt+1;M<wr;M+=2)_(l,.14,1.8,1.93,-Ge+.08,.9,M);for(let M=-8;M<=8;M+=4)_(y,2.6,1.3,.06,M,6.2,wt+.03),_(h,.07,1.3,.1,M,6.2,wt+.06);for(let M of[-7,-5.5,5.5,7]){for(let I of[-.45,.45])_(c,.07,3,.07,M+I,1.5,wt+.26);for(let I=.3;I<3;I+=.2)_(c,.9,.045,.045,M,I,wt+.29)}let j=null,re=[],ae=(M,I)=>{let A=new Js([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(ue=>new D(ue[0],ue[1],0))),z=I.length-1,G=[],X=[];for(let ue of[0,1])for(let ce=0;ce<=M;ce++){let Se=A.getPoint(ce/M),Ce=A.getTangent(ce/M),Te=-Ce.y,He=Ce.x;for(let Oe=0;Oe<=z;Oe++){let Fe=I[Oe],Ae=ce/M,ke=.215*(1-.16*Math.pow(Math.abs(Ae*2-1),6)),Qe=.028*Fe*Fe,Ot=(ue?-.013:.013)*(1-Math.pow(Math.abs(Fe),8))+Qe;G.push(Se.x+Te*Ot,Se.y+He*Ot,Fe*ke)}}let le=(ue,ce,Se)=>ue*(M+1)*(z+1)+ce*(z+1)+Se;for(let ue=0;ue<M;ue++)for(let ce=0;ce<z;ce++)X.push(le(0,ue,ce),le(0,ue,ce+1),le(0,ue+1,ce),le(0,ue,ce+1),le(0,ue+1,ce+1),le(0,ue+1,ce),le(1,ue,ce),le(1,ue+1,ce),le(1,ue,ce+1),le(1,ue,ce+1),le(1,ue+1,ce),le(1,ue+1,ce+1));let pe=new ot;return pe.setAttribute("position",new ze(G,3)),pe.setIndex(X),pe.computeVertexNormals(),pe},B=ae(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),$=ae(12,[-1,-.86,0,.86,1]),Y=null;for(let M=0;M<4;M++){_(d,.9,.42*(M+1),24,Ge-.55-(3-M)*.9,.21*(M+1),-8);for(let I=-19.4;I<3.6;I+=.56)t()>.05&&re.push(L.makeTranslation(Ge-.62-(3-M)*.9,.42*(M+1),I).clone())}{let M=Y=new yr($,m,re.length);re.forEach((I,A)=>M.setMatrixAt(A,I)),M.receiveShadow=!0,M.computeBoundingSphere(),n.add(M);for(let I of re){let A=new D().setFromMatrixPosition(I);_(h,.05,.24,.05,A.x,A.y+.12,A.z)}}for(let M=0;M<4;M++)_(h,.012,.05,24,Ge-1.006-(3-M)*.9,.42*(M+1)-.03,-8);for(let M=-19.6;M<4;M+=2.4)_(u,.045,1,.045,7.36,.5,M);for(let M of[.55,1])_(u,.045,.045,23.9,7.36,M,-8);let ie=(M,I,A,z,G,X,le,pe=0)=>{let ue=e(1024,Math.round(1024*I/M),le),ce=pe?new yi({map:ue,color:new We(pe,pe,pe)}):r(new bt({map:ue,roughness:.7})),Se=new $e(new Kt(M,I),ce);return Se.position.set(A,z,G),Se.rotation.y=X,n.add(Se),Se};_(h,3.3,1.5,.14,0,4.35,wt+.12),ie(3.1,1.32,0,4.35,wt+.2,0,(M,I,A)=>{M.fillStyle="#07090d",M.fillRect(0,0,I,A),M.textAlign="center",M.textBaseline="middle",M.fillStyle="#c9d2e2",M.font="700 58px system-ui,sans-serif",M.fillText("CASA",190,62),M.fillText("OSPITI",I-190,62),M.fillText("SET",I/2,62),M.fillStyle="#ff4a2e",M.font="800 210px ui-monospace,monospace",M.fillText("21",190,235),M.fillText("18",I-190,235),M.fillStyle="#ffc23a",M.font="800 120px ui-monospace,monospace",M.fillText("2",I/2,190),M.font="800 84px ui-monospace,monospace",M.fillText("12:47",I/2,330)},1.5);{let A=Ge-.33,z=4.05,G=-8.5,X;X=e(4096,369,(ce,Se,Ce)=>{let Te=ce.createLinearGradient(0,0,0,Ce);Te.addColorStop(0,"#14305f"),Te.addColorStop(1,"#0e2349"),ce.fillStyle=Te,ce.fillRect(0,0,Se,Ce),ce.lineCap="round";for(let Oe=0;Oe<70;Oe++){let Fe=Oe<35,Ae=Fe?t()*430:Se-430+t()*330,ke=t()*Ce,Qe=60+t()*170;ce.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,ce.lineWidth=2+t()*9,ce.beginPath(),ce.moveTo(Ae,ke),ce.quadraticCurveTo(Ae+Qe*.5,ke-30-t()*30,Ae+Qe,ke-40-t()*60),ce.stroke()}ce.fillStyle="#f4f3ee",ce.fillRect(0,14,Se,8),ce.fillRect(0,Ce-22,Se,8),ce.textAlign="center",ce.textBaseline="middle",ce.font='900 214px "Arial Black",Impact,system-ui,sans-serif',ce.fillText("PAPIRO VOLLEY",Se/2,Ce/2-34),ce.font="800 78px system-ui,sans-serif",ce.fillText("F I U M E F R E D D O",Se/2,Ce-66);let He=new Image;He.onload=()=>{let Fe=322*He.width/He.height;for(let Ae of[Se/2-1215,Se/2+1215])ce.save(),ce.shadowColor="rgba(0,0,0,.45)",ce.shadowBlur=14,ce.shadowOffsetY=5,ce.drawImage(He,Ae-Fe/2,(Ce-322)/2,Fe,322),ce.restore();X.needsUpdate=!0},He.src="./logo.webp"});let le=new Kt(15,1.35,180,8),pe=le.attributes.position;for(let ce=0;ce<pe.count;ce++){let Se=pe.getX(ce),Ce=pe.getY(ce),Te=.5-Ce/1.35,He=Math.cos((Se+G*0)/3*6.283);pe.setZ(ce,.022*Math.sin(Se*5.3+Te*1.2)*(.35+Te)+.03*Te*Math.sin(Se*1.7)),pe.setY(ce,Ce-.035*(1+He)*.5*(1-Te*.4))}le.computeVertexNormals(),X.anisotropy=16;let ue=new $e(le,r(new bt({map:X,roughness:.72,side:Ft})));ue.position.set(A,z,G),ue.rotation.y=-Math.PI/2,n.add(ue),_(u,.03,.03,15+.2,A-.005,z+1.35/2-.01,G),j=[.05,1.35,15,A+.01,z,G]}for(let M of[-9.4,9.4]){_(h,1.9,2.25,.1,M,1.12,wt+.22);for(let I of[-.44,.44])_(v,.84,2.08,.06,M+I,1.06,wt+.27),_(u,.62,.05,.06,M+I,1.02,wt+.33);ie(.62,.26,M,2.44,wt+.24,0,(I,A,z)=>{I.fillStyle="#0c8f4c",I.fillRect(0,0,A,z),I.fillStyle="#fff",I.textAlign="center",I.textBaseline="middle",I.font="800 230px system-ui,sans-serif",I.fillText("USCITA",A/2,z/2+12)},1.35)}for(let M of[-16,-3]){_(f,.05,1.05,1.8,-Ge+.62,3.35,M),_(h,.055,.05,1.84,-Ge+.62,3.86,M),_(h,.055,.05,1.84,-Ge+.62,2.84,M);for(let A of[-.6,.6])_(u,.6,.06,.06,-Ge+.32,3.35,M+A);let I=new $e(new eo(.225,.012,8,28),g);I.rotation.x=Math.PI/2,I.position.set(-Ge+.9,3.05,M),n.add(I)}{for(let G of[-.42,.42])for(let X of[-.3,.3])_(u,.03,.95,.03,-8.6+X,.55,-7.2+G),_(h,.05,.07,.05,-8.6+X,.05,-7.2+G);for(let G of[.42,1.02])for(let X of[-.42,.42])_(u,.62,.025,.025,-8.6,G,-7.2+X);for(let G of[.42,1.02])for(let X of[-.3,.3])_(u,.025,.025,.86,-8.6+X,G,-7.2);let A=[];for(let G=0;G<2;G++)for(let X=0;X<3;X++)for(let le=0;le<4;le++)A.push([-8.6-.2+X*.2+G*.03,.52+G*.19,-7.2-.31+le*.207]);let z=new yr(new Oi(.103,20,14),r(new bt({map:e(256,128,(G,X,le)=>{G.fillStyle="#e8a623",G.fillRect(0,0,X,le),G.strokeStyle="#17206b",G.lineWidth=26;for(let pe=0;pe<4;pe++)G.beginPath(),G.moveTo(pe*X/4,-10),G.bezierCurveTo(pe*X/4+60,le*.35,pe*X/4-20,le*.65,pe*X/4+40,le+10),G.stroke()}),roughness:.5})),A.length);A.forEach((G,X)=>z.setMatrixAt(X,L.compose(new D(...G),w.setFromEuler(U.set(X*1.7,X*2.3,X)).clone(),new D(1,1,1)))),z.computeBoundingSphere(),n.add(z)}let J=e(256,256,(M,I)=>{for(let A=0;A<I;A+=16){let z=M.createLinearGradient(A,0,A+16,0);z.addColorStop(0,"#868c96"),z.addColorStop(.35,"#b2b8c0"),z.addColorStop(.6,"#a2a8b0"),z.addColorStop(1,"#848a94"),M.fillStyle=z,M.fillRect(A,0,16,I)}M.fillStyle="rgba(30,34,40,.45)",M.fillRect(0,0,I,3)});J.wrapS=J.wrapT=Fn,J.repeat.set(11,9);let b=r(new bt({map:J,color:"#aeb6c2",roughness:.8}),0,null,4);for(let M of[-1,1]){let I=new $e(new Kt(Ge+.4,xi),b);I.rotation.set(Math.PI/2,M*.13,0,"XYZ"),I.position.set(M*Ge/2,9.35,Sr),n.add(I)}let T=M=>9.95-Math.abs(M)*.13,P=(M,I,A,z,G,X)=>_(u,Math.hypot(A-M,z-I),X,X,(M+A)/2,(I+z)/2,G,Math.atan2(z-I,A-M));for(let M=wt+2;M<=wr;M+=3.4){P(-Ge,T(Ge),0,T(0),M,.13),P(0,T(0),Ge,T(Ge),M,.13),P(-Ge,7.9,Ge,7.9,M,.12);for(let I=-Ge,A=0;I<Ge-.1;I+=1.57,A++)P(I,A%2?T(I):7.9,Math.min(Ge,I+1.57),A%2?7.9:T(Math.min(Ge,I+1.57)),M,.055);for(let I of[-6,0,6])_(h,1.1,.08,.5,I,7.55,M+1.7),_(x,.95,.02,.38,I,7.5,M+1.7)}for(let M of[-7,-3,3,7])_(u,.09,.09,xi,M,8.6,Sr);_(p,.75,.6,xi,-4.6,8.35,Sr);for(let M of[-1,1])_(h,.07,.44,.3,-8.4+M,.22,-12,0,0,!0);_(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let W=new zi(1,1,1);for(let[M,I]of q){let A=new $e(Q(I),M);A.receiveShadow=!0,n.add(A)}let R=new Map,N=new yi;for(let M of S.values()){let I=M.mat.userData,A=M.mat.isMeshBasicMaterial?"luci":I.kind+"/"+M.cast;R.has(A)||R.set(A,{cast:M.cast,kind:I.kind,luci:A==="luci",L:[]}),R.get(A).L.push(M)}for(let M of R.values()){let I=M.L.reduce((le,pe)=>le+pe.list.length,0),A=W.clone(),z=new Float32Array(I*3),G=new yr(A,M.luci?N:r(new bt,M.kind,null,0,!0),I),X=0;for(let{mat:le,list:pe}of M.L)for(let ue of pe)G.setMatrixAt(X,ue),G.setColorAt(X,le.color),z.set([le.roughness||0,le.metalness||0,le.userData.cls||0],X*3),X++;M.luci||A.setAttribute("aS",new Bi(z,3)),G.receiveShadow=!0,G.castShadow=M.cast,G.computeBoundingSphere(),n.add(G)}let E=[];for(let{list:M}of S.values())E.push(...M);let O=(M,I,A,z,G,X,le=0)=>E.push(new De().compose(new D(z,G,X),new rt().setFromEuler(new Cn(0,0,le)),new D(M,I,A)));for(let M of re){let I=new D().setFromMatrixPosition(M);O(.4,.05,.42,I.x-.03,I.y+.245,I.z),O(.05,.32,.42,I.x+.215,I.y+.43,I.z)}O(.6,.42,.82,-8.6,.7,-7.2),O(...j),O(2*Ge+1,.4,xi+1,0,-.2,Sr);for(let M of[-1,1])O(Ge+.6,.3,xi+1,M*Ge/2,9.53,Sr,-M*.13);return i.field.value=r_(E),{set vicino(M){Y.geometry=M?B:$},set fine(M){i.fine.value=M?1:0},set zone(M){i.zone.value=M,N.color.setScalar(1-.93*M)}}}var Hg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},uu=-3.75,Kp=1.72,Vg=12,Gg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function s_(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(p)),c.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),c.stroke()}},!1);return l.flipY=!1,l}function Wg(n,e){let t=new fn;t.visible=!1,n.add(t);let i=(w=[90,90,90,255])=>{let U=new Qn(new Uint8Array(w),1,1);return U.needsUpdate=!0,U},r=(()=>{let w=new Qn(new Float32Array(4).fill(1),1,1,mn,ei);return w.needsUpdate=!0,w})(),a={pano:{value:i()},zone:{value:0},half_:{value:new ye(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:s_(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:ri.feet},him:{value:ri.him},balls:{value:ri.ball},...$r},s="mix(1.,.10,zone)",o=new Jt({uniforms:a,side:Ft,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone,mare,ora;${Gg}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${uu.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb);
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${Kp},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${s},1.);}`}),l={map:{value:i()},ora:a.ora,sole:Sn.sole,cieloq:a.cieloq,luce:{value:1.3},zone:a.zone},c=new Jt({uniforms:l,side:Ft,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${s},1.);}`}),h=new Cl;{let w=new Kt(1,1,18,5);h.setIndex(w.index),h.setAttribute("position",w.attributes.position),h.setAttribute("uv",w.attributes.uv),h.setAttribute("posto",new Bi(new Float32Array(80),4)),h.instanceCount=1}let u=new $e(h,c);u.frustumCulled=!1,u.visible=!1,t.add(u);let d=null,p=new bt({roughness:1});p.onBeforeCompile=w=>{Object.assign(w.uniforms,a,Sn),w.vertexShader=`varying vec3 vW;
`+w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),w.fragmentShader=`varying vec3 vW;${hs}uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${Gg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Kp},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${uu.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+w.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Jp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${uu.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
    float far_=length(vViewPosition),gr=(n2(vW.xz*210.)-.5)*exp(-far_*.75),use=n2(vW.xz*vec2(1.1,.7));pt=mix(vec3(dot(pt,vec3(.3,.55,.15))),pt,mix(.80,.94,wood));vec3 wr=texture2D(wear,vec2((c2.x+9.6)/19.2,(c2.y+15.)/30.)).rgb;
    // teli di gomma da 1,5 m saldati: giunta appena incisa, e ogni telo prende la luce in modo un po' diverso
    // parquet: ogni listello \xE8 inclinato di un soffio e lucida in modo diverso
    vec2 lk=vec2(floor((c2.x+half_.x)/.0715),0.);lk.y=floor(c2.y/.46+h21(lk.xx+9.));float pk=h21(lk),pj=h21(lk+17.);
    float roll=floor(c2.x/1.5+.5),sm=abs(fract(c2.x/1.5)-.5)*1.5,seam=smoothstep(.006+far_*.0011,.0,sm)/(1.+far_*.22)*(1.-wood),tint=mix(h21(vec2(roll,3.))-.5,pk-.5,wood);
    float scuff=wr.r*(1.-smoothstep(9.,20.,far_));
    pt*=1.+.030*tint;vec3 sb=vec3(0.);float nastro=0.;if(sand>.5){sb=sabbia(vW.xz);vec3 p0=texture2D(paint,c2/(2.*half_)+.5).rgb;nastro=smoothstep(.02,.16,p0.b-p0.r);float g2=(n2(vW.xz*330.)-.5)*exp(-far_*.55);diffuseColor.rgb=p0*(.90+.13*n2(vW.xz*.55)+.07*n2(vW.xz*3.1))*(1.+.30*g2*(1.-nastro));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.49,.31),nastro*smoothstep(.70,.86,n2(vW.xz*5.7))*.75);}
    else diffuseColor.rgb=pt*(1.-.34*seam)*(1.-.27*scuff)*(1.+.10*wr.g)*(.86+.08*use)*(1.+.22*gr);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {vec3 E=texture2D(irr,vec2(c2.x,-c2.y)/span+.5).rgb;float sh=1.,ao=1.;
    #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
     sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
    #endif
    for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
    vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);
    if(netOn>1.5)ao*=1.-.52*exp(-abs(c2.y)/.55)*smoothstep(5.*netX,4.5*netX,abs(c2.x));
    if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(c2.x)-5.1*netX,c2.y);ao*=1.-.35*exp(-dot(d,d)/.09);}
    float dim=mix(1.,.10+.90*exp(-pow(length(c2/vec2(3.0,5.4)),2.6)),zone);
    if(sand>.5){ // il sole radente disegna ogni impronta; le ombre sono nette e azzurre di cielo
     vec3 M=normalize(vec3(-sb.x*(1.-.55*nastro),1.,-sb.y*(1.-.55*nastro)));float nd=dot(M,sole.xyz);E*=((1.-cieloq)*max(0.,nd)/sole.y*smoothstep(-.04,.15,nd)*sh*mix(.55,1.,ao)+cieloq*vec3(.90,.99,1.16)*ao*(1.+.34*clamp(sb.z,-1.,1.)))*dim;reflectedLight.directDiffuse=reflectedLight.directSpecular=reflectedLight.indirectSpecular=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;}
    else{E*=ao*mix(.42,1.,sh)*dim;reflectedLight.directDiffuse=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;
    vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((n2(vW.xz*vec2(2.1,1.3))-.5)*.012+tint*mix(.006,.020,wood),1.,(n2(vW.zx*vec2(1.7,1.2)+7.)-.5)*.012+(pj-.5)*.016*wood));
    if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/mix(.24,.6,wood),wood>.5?3.:0.));N=normalize(N+vec3((mt.y-.5)*.034*relief,0.,(mt.x-.5)*.034*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*mix(.13,.10,wood)*relief;}
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},p.customProgramCacheKey=()=>"campo";let m=new $e(new Kt(1,1),p);m.rotation.x=-Math.PI/2,m.position.z=uu,m.receiveShadow=!0,t.add(m);let v=Array.from({length:Vg},()=>{let w=new $e(new ot,o);return w.geometry.setAttribute("position",new ze([0,0,-5,.1,0,-5,0,.1,-5],3)),w.geometry.setAttribute("uv",new ze([0,0,0,0,0,0],2)),t.add(w),w});function f(w){let U=Math.min(144,4096/(2*w.FZ)),_=Math.round(2*w.FX*U),C=Math.round(2*w.FZ*U),H=5,V=()=>(H=H*16807%2147483647)/2147483647,q=e(_,C,Z=>{let Q=.0715*U;for(let Y=0,ie=0;Y<_;Y+=Q,ie++)for(let J=-V()*.5*U;J<C;){let b=(.38+V()*.16)*U,T=V();Z.fillStyle=`hsl(${29+V()*5},${29+V()*8}%,${T<.1?56+V()*4:T>.88?72+V()*3:63+V()*6}%)`,Z.fillRect(Y,J,Q+.6,b+.6);for(let P=0;P<4;P++)Z.fillStyle=`rgba(${V()<.6?"120,78,40":"255,236,205"},${.04+V()*.08})`,Z.fillRect(Y+V()*Q,J,1,b);Z.fillStyle="rgba(74,44,20,.34)",Z.fillRect(Y,J,Q,.8),Z.fillStyle="rgba(74,44,20,.22)",Z.fillRect(Y,J,.7,b),J+=b}let se=Y=>(Y+w.FX)*U,ee=Y=>(Y+w.FZ)*U,oe=(Y,ie,...J)=>{Z.strokeStyle=Y,Z.lineWidth=ie*U,Z.beginPath(),J.forEach(([b,T],P)=>P?Z.lineTo(se(b),ee(T)):Z.moveTo(se(b),ee(T))),Z.stroke()},j=(Y,ie,J,b,T,P,W)=>{Z.strokeStyle=Y,Z.lineWidth=ie*U,Z.beginPath(),Z.arc(se(J),ee(b),T*U,P,W),Z.stroke()},re="rgba(95,112,128,.38)",ae="rgba(100,140,178,.55)",B="#eeece4",$="#b02a33";for(let Y of[-1.9,1.9])oe(re,.035,[Y,-7.5],[Y,7.5]);oe(ae,.05,[-1,6.4],[-1,-3.2]),oe(ae,.05,[1.1,5.9],[1.1,-3.8]),oe(re,.035,[-4.5,5.4],[4.4,5.4]),oe(re,.035,[-4.5,-5.4],[4.4,-5.4]),oe(B,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),oe(B,.05,[-7.25,0],[7.25,0]),j(B,.05,0,0,1.8,0,7);for(let Y of[-1,1]){let ie=Y*12.65,J=Y*(12.65-5.8);oe(B,.05,[-2.45,ie],[-2.45,J],[2.45,J],[2.45,ie]),j(B,.05,0,J,1.8,Y>0?Math.PI:0,Y>0?2*Math.PI:Math.PI);let b=Y*(12.65-1.575),T=6.75,P=Math.acos(6.6/6.75);oe(B,.05,[-6.6,ie],[-6.6,b-Y*6.75*Math.sin(P)]),oe(B,.05,[6.6,ie],[6.6,b-Y*6.75*Math.sin(P)]),Y>0?j(B,.05,0,b,T,Math.PI+P,2*Math.PI-P):j(B,.05,0,b,T,P,Math.PI-P),j(B,.05,0,b,1.25,Y>0?Math.PI:0,Y>0?2*Math.PI:Math.PI);for(let W of[-1,1]){for(let E of[1.75,2.95,3.8,4.65])oe(B,.05,[W*2.45,Y*(12.65-E)],[W*2.6,Y*(12.65-E)]);Z.fillStyle=B;let R=W>0?2.45:-2.61,N=Y>0?12.65-2.6:-12.65+2.2;Z.fillRect(se(R),ee(N),.16*U,.4*U),oe(B,.05,[W*7.25,Y*4.3],[W*7.4,Y*4.3])}}oe($,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let Y of[-1,1]){oe($,.055,[-4.5,Y*3],[4.5,Y*3]);for(let ie of[-1,1])for(let J=0;J<5;J++)oe($,.055,[ie*(4.7+J*.35),Y*3],[ie*(4.85+J*.35),Y*3])}});return q.flipY=!1,q.anisotropy=16,q}function g(w){let U=Math.min(110,4096/(2*w.FZ)),_=Math.round(2*w.FX*U),C=Math.round(2*w.FZ*U),H=e(_,C,V=>{V.fillStyle=w.out,V.fillRect(0,0,_,C);let q=ee=>(ee+w.FX)*U,Z=ee=>(ee+w.FZ)*U,Q=.08;V.fillStyle=w.nastro||"#1f56b8";let se=(ee,oe,j,re)=>{let ae=Math.ceil(Math.hypot(j-ee,re-oe)/.5);V.beginPath();for(let B of[-1,1])for(let $=0;$<=ae;$++){let Y=(B<0?$:ae-$)/ae,ie=.012*Math.sin(Y*ae*1.7+ee*3+oe)+B*Q/2,J=re===oe?0:1,b=q(ee+(j-ee)*Y+ie*J),T=Z(oe+(re-oe)*Y+ie*(1-J));V[B<0&&!$?"moveTo":"lineTo"](b,T)}V.fill()};se(-4,-8,4,-8),se(-4,8,4,8),se(-4,-8,-4,8),se(4,-8,4,8)});return H.flipY=!1,H.anisotropy=16,H}function y(w){if(w.floor==="wood")return f(w);if(w.floor==="sand")return g(w);let U=Math.min(100,4096/(2*w.FZ)),_=Math.round(2*w.FX*U),C=Math.round(2*w.FZ*U),H=e(_,C,V=>{let q=(ee,oe,j,re,ae)=>{V.fillStyle=ee,V.fillRect((oe+w.FX)*U,(j+w.FZ)*U,re*U,ae*U)};q(w.out,-w.FX,-w.FZ,2*w.FX,2*w.FZ),w.tri?w.tri.forEach((ee,oe)=>q(ee,-4.5+oe*3,-9,3.01,18)):q(w.inn,-4.5,-9,9,18);let Z=.05,Q="#f6f6f2";for(let ee of[-1,1]){q(Q,ee*4.5-(ee>0?Z:0),-9,Z,18),q(Q,-4.5,ee*9-(ee>0?Z:0),9,Z),q(Q,-4.5,ee*3-(ee>0?0:Z),9,Z);for(let oe=0;oe<5;oe++)for(let j of[-1,1])q(Q,j>0?4.7+oe*.35:-4.85-oe*.35,ee*3-(ee>0?0:Z),.15,Z)}q(Q,-4.5,-Z/2,9,Z),V.textAlign="center",V.textBaseline="middle";let se=(ee,oe,j,re,ae)=>{V.save(),V.translate((j+w.FX)*U,(re+w.FZ)*U),V.rotate(ae),V.font=`italic 900 ${oe*U}px "Sofia Extra",sans-serif`,V.fillStyle=w.ink,V.globalAlpha=.94,V.fillText(ee,0,0),V.restore()};se(w.name,1.35,0,-(9+w.FZ)/2-.2,0),se(w.name,1.35,0,(9+w.FZ)/2+.2,Math.PI);for(let ee of[-1,1])se("MIA!",1.5,ee*(4.5+w.FX)/2+ee*.35,-6.2,ee*Math.PI/2),se("MIA!",1.5,ee*(4.5+w.FX)/2+ee*.35,6.2,ee*Math.PI/2)});return H.flipY=!1,H.anisotropy=16,H}let x=null,S=matchMedia("(pointer:coarse)").matches,L={pano:a.pano,tick(w){(a.mare.value||u.visible)&&(a.ora.value=(a.ora.value+w)%3600)},get ora(){return a.ora},flags:u,set walls(w){for(let U of v)U.visible=w},group:t,parts:[m,...v],get name(){return x},get cfg(){return L.c},async load(w,U){if(w===x)return L.c;["roma","cervia"].includes(w)&&await Bg(U);let _=async J=>{let b=await fetch(J);if(!b.ok)throw new Error(J+" "+b.status);return b},[C,H]=await Promise.all([_(`./venues/${w}.bin?v=38`).then(J=>J.arrayBuffer()),_(`./venues/${w}.webp?v=38`).then(J=>J.blob())]),V=new DataView(C).getUint32(0,!0),q=JSON.parse(new TextDecoder().decode(new Uint8Array(C,4,V))),{gw:Z,gh:Q}=q,se=Z*(Q+1),ee=new Uint16Array(C,4+V,se),oe=new Float32Array(C.slice(4+V+2*(se+se%2))),j=await createImageBitmap(H,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),re=Math.min(U.capabilities.maxTextureSize,S?4096:8192);if(j.width>re){let J=j;j=await createImageBitmap(J,{resizeWidth:re,resizeHeight:Math.round(J.height*re/J.width),resizeQuality:"high"}),J.close()}let ae=br(new Xt(j));ae.flipY=!1,ae.wrapS=Fn,ae.minFilter=Ei,ae.anisotropy=4,ae.generateMipmaps=!0,ae.needsUpdate=!0,U.initTexture(ae),a.pano.value.dispose(),a.pano.value=ae;let B=new Float32Array(1024*4);for(let J=0;J<1024;J++)B[J*4]=oe[J*3],B[J*4+1]=oe[J*3+1],B[J*4+2]=oe[J*3+2],B[J*4+3]=1;for(let J=0;J<16;J++)for(let b=0;b<128;b++){let T=J*128+b,P=(31-J)*128+b,W=B[T];B[T]=B[P],B[P]=W}let $=new Uint16Array(B.length);for(let J=0;J<B.length;J++)$[J]=oo.toHalfFloat(Math.min(60,B[J]));let Y=new Qn($,32,32,mn,ti);if(Y.minFilter=Y.magFilter=En,Y.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=Y,a.paint.value.dispose(),a.paint.value=br(y(q)),U.initTexture(a.paint.value),a.mare.value=q.mare||0,u.visible=!!q.bandiere,q.bandiere){h.attributes.posto.array.set(q.bandiere.flat().slice(0,80)),h.attributes.posto.needsUpdate=!0,h.instanceCount=Math.min(20,q.bandiere.length);let J=0;for(let b=0;b<1024;b++)J+=oe[b*3+1];l.luce.value=J/1024,d||(d=br(new Xt(await _("./bandiere.webp?v=38").then(b=>b.blob()).then(b=>createImageBitmap(b,{colorSpaceConversion:"none"})))),d.flipY=!1,d.anisotropy=4,d.minFilter=Ei,d.needsUpdate=!0,l.map.value=d,U.initTexture(d))}a.half_.value.set(q.FX,q.FZ),a.wood.value=q.floor==="wood"?1:0,a.sand.value=q.floor==="sand"?1:0,a.cieloq.value=q.cieloq??.3,q.sole?Sn.sole.value.set(...q.sole,1):Sn.sole.value.set(0,1,0,0),a.span.value=q.span,a.vmax.value=q.vmax,a.lo.value.fromArray(q.box),a.hi.value.fromArray(q.box,3),m.scale.set(2*q.FX,2*q.FZ,1);let ie=Z/Vg;return v.forEach((J,b)=>{let T=ie+1,P=new Float32Array(T*(Q+1)*3),W=new Float32Array(T*(Q+1)*2),R=new Uint16Array(ie*Q*6),N=0,E=0,O=0;for(let I=0;I<=Q;I++)for(let A=0;A<T;A++){let z=(b*ie+A)/Z,G=I/Q,X=(.5-G*q.vmax)*Math.PI,le=(z-.5)*2*Math.PI,pe=ee[I*Z+(b*ie+A)%Z]/900,ue=Math.cos(X);P[N++]=Math.sin(le)*ue*pe,P[N++]=Kp+Math.sin(X)*pe,P[N++]=-Math.cos(le)*ue*pe,W[E++]=z,W[E++]=G}for(let I=0;I<Q;I++)for(let A=0;A<ie;A++){let z=I*T+A;R[O++]=z,R[O++]=z+T,R[O++]=z+1,R[O++]=z+1,R[O++]=z+T,R[O++]=z+T+1}J.geometry.dispose();let M=new ot;M.setAttribute("position",new et(P,3)),M.setAttribute("uv",new et(W,2)),M.setIndex(new et(R,1)),M.computeBoundingSphere(),J.geometry=M}),x=w,L.c=q,q},set zone(w){a.zone.value=w}};return L}var o_=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},kn=1/450,qg=null,Xg=null,jg={value:32767/450},Vi=-3.75,yo=1,Gl=1.68,l_=.62,Qp=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Yg(n,e){let t=new fn;t.visible=!1,n.add(t);let r={mats:{value:(()=>{let B=new Qn(new Float32Array(768),64,3,mn,ei);return B.needsUpdate=!0,B})()},pano:e,vmax:{value:.625},half_:{value:new ye(9,15)},cieloq:{value:.3},...$r,...Sn,qs:jg},a={map:{value:new Qn(new Uint8Array([200,200,200,255]),1,1)}};a.map.value.needsUpdate=!0;let s=new Jt({uniforms:r,side:Ft,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*qs,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano;uniform vec2 half_;uniform float vmax,cieloq;${Qp}${hs}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB);float d=length(cameraPosition-vW),k=vM.z;int cl=int(vK+.5);if(cl==8){vec3 q=sabbia(vW.xz);vec3 M=normalize(N+vec3(-q.x,0.,-q.y));float w=max(.15,sole.y);E*=mix(max(0.,dot(M,sole.xyz))/w*smoothstep(-.05,.14,dot(M,sole.xyz)),1.+.3*q.z,cieloq);N=M;}else if(cl==10){float f=exp(-d*.07),a=v3(vec3(vW.x*38.,0.,vW.z*38.)),b=v3(vec3(vW.x*95.,3.,vW.z*95.)),g=v3(vec3(vW.x*.9,5.,vW.z*.9));E*=mix(1.,.62+.76*mix(a,b,.5),f)*(.90+.20*g)*(1.+.05*sin(vW.z*3.7));}else if(cl==9){float f=exp(-d*.05),a=v3(vW*vec3(26.,19.,26.)),b=v3(vW*vec3(61.,47.,61.)+7.),g=v3(vW*3.1);float l=smoothstep(.22,.78,mix(.5,a*.6+b*.4,f));E*=mix(.28,1.5,l)*(.72+.56*g);}else if(relief>.0)E*=rilievo(vW,N,cl,d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);vec2 uv=vec2(atan(r.x,-r.z)/6.28318+.5,(.5-asin(clamp(r.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w;float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),o=new Jt({uniforms:a,side:Ft,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),l=new Jt({uniforms:Sn,side:Ft,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${hs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),c={map:{value:a.map.value}},h=new Jt({uniforms:c,side:fi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;${Qp} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.),1.);}`}),u={map:c.map,ora:{value:0},sole:Sn.sole},d=new Jt({uniforms:u,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;${Qp}
   float h1(vec2 p){return h3(vec3(p,7.));}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
   float onda(vec2 p){return n1(p*vec2(.62,.22)+vec2(ora*.42,ora*.05))*.55+n1(p*vec2(1.7,.8)+vec2(ora*.75,-ora*.2))*.28+n1(p*vec2(4.6,3.1)+vec2(ora*1.2,ora*.5))*.11;}
   vec3 cielo(vec3 d){vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,.01,1.)))/1.7104227,.001,.90));return hdr(texture2D(map,uv).rgb);}
   float riva(float z){return 30.5+.9*sin(z*.13)+.5*sin(z*.31+1.);}
   void main(){vec3 V=cameraPosition-vW;float d=length(V);V/=d;vec2 p=vW.xz;float f=1./(1.+d*.035),e=.05+d*.004,a=onda(p);vec3 N=normalize(vec3(-(onda(p+vec2(e,0.))-a)/e*.42*f,1.,-(onda(p+vec2(0.,e))-a)/e*.42*f));
    float F=.02+.98*pow(1.-max(.03,dot(N,V)),5.);vec3 r=reflect(-V,N);r.y=abs(r.y);float s=vW.x-riva(vW.z),k=clamp(s/70.,0.,1.);
    vec3 fondo=mix(vec3(.150,.40,.40),vec3(.040,.205,.265),smoothstep(0.,.4,k));fondo=mix(fondo,vec3(.020,.100,.175),smoothstep(.35,1.,k))*(.85+.4*a);
    vec3 c=mix(fondo,cielo(r)*.8,min(F,.42));float g=pow(max(0.,dot(r,sole.xyz)),420.);c+=vec3(1.,.95,.85)*g*9.*f;
    // frangenti: la cresta corre verso riva, lascia una trina bianca e si ritira
    float t=ora*.115,sch=0.;for(int i=0;i<3;i++){float q=fract(t+float(i)/3.+.10*sin(vW.z*.045+float(i)*2.)),x=mix(13.,-1.6,pow(q,.8)),w=mix(.25,1.5,q)*(.6+.8*n1(vec2(vW.z*.35,float(i)*9.+floor(t+float(i)/3.))));float b=smoothstep(w,0.,abs(s-x-.5*n1(vec2(vW.z*.8,q*3.))))*smoothstep(0.,.35,q)*smoothstep(1.,.8,q);sch=max(sch,b*smoothstep(.30,.62,n1(p*vec2(3.2,2.1)+vec2(ora*.3,float(i)*5.))*.6+n1(p*9.)*.4+b*.22));}
    c=mix(c,vec3(.86,.90,.91),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),p=()=>{let B=[28.4,31,35,42,55,80,130,260,600,1500,4e3],$=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],Y=[],ie=[];for(let T of B)for(let P of $)Y.push(T,-.3,P);for(let T=0;T<B.length-1;T++)for(let P=0;P<$.length-1;P++){let W=T*$.length+P,R=W+$.length;ie.push(W,W+1,R,R,W+1,R+1)}let J=new ot;J.setAttribute("position",new ze(Y,3)),J.setIndex(ie);let b=new $e(J,d);return b.frustumCulled=!1,b.renderOrder=2,b},m=B=>{let $=new $e(new Oi(1,32,20),B);return $.frustumCulled=!1,$.renderOrder=-5,$},v=(B,$)=>{let Y=new ot;Y.setAttribute("position",new ze([0,0,-5,.1,0,-5,0,.1,-5],3)),Y.setAttribute("uv",new ze([0,0,0,0,0,0],2));for(let ie of["la","lb"])Y.setAttribute(ie,new ze([0,0,0,0,0,0,0,0,0],3));return Y.setAttribute("mi",new ze([0,0,0],1)),$&&Y.setAttribute("tint",new Bi(new Float32Array(3),3)),$?new yr(Y,B,1):new $e(Y,B)},f=[v(s),v(o),v(l,1),m(h),v(d)];t.add(...f);let g=null,y=null,x=null,S=9,L=15,w=null,U=null,_=(B,$)=>(Math.floor(B/yo)+200)*1e3+Math.floor($/yo)+400,C=[new D,new D,new D],H=new Qi(...C),V=new Gr,q=new D,Z=B=>{for(let $=0;$<3;$++){let Y=U[B*3+$]*3;C[$].set(w[Y]*kn,w[Y+1]*kn,w[Y+2]*kn)}},Q=!1,se=(B,$)=>{if($<-20||$>4||B<6.95)return 0;for(let Y=3;Y>=0;Y--)if(B>10.45-.45-(3-Y)*.9)return .42*(Y+1);return B>7.3?.42:0};function ee(B,$,Y,ie=l_){if(Q)return se(B,$);let J=Math.abs(B)<S&&Math.abs($-Vi)<L&&Y+ie>=0?0:-1e9,b=g.get(_(B,$));if(b)for(let T of b){Z(T);let[P,W,R]=C,N=(W.z-R.z)*(P.x-R.x)+(R.x-W.x)*(P.z-R.z);if(Math.abs(N)<1e-6)continue;let E=((W.z-R.z)*(B-R.x)+(R.x-W.x)*($-R.z))/N,O=((R.z-P.z)*(B-R.x)+(P.x-R.x)*($-R.z))/N;if(E<-.002||O<-.002||E+O>1.002)continue;let M=E*P.y+O*W.y+(1-E-O)*R.y;M<=Y+ie&&M>J&&(J=M)}return J}function oe(B,$,Y,ie,J){if(Q)return Math.abs(Y)>10.55||ie<-21.4||ie>10.6?!0:ie>-20.2&&ie<4.2&&B<7.42!=Y<7.42||B>7.42&&(ie<-19.8||ie>3.8);let b=Math.hypot(Y-B,ie-$);if(b<1e-6)return!1;let T=(Y-B)/b,P=(ie-$)/b,W=b+.28,R=new Set;for(let N of[0,.5,1])for(let E of[-.2,.2]){let O=g.get(_(B+T*W*N-P*E,$+P*W*N+T*E));if(O)for(let M of O)R.add(M)}for(let N of R){Z(N);for(let E of[.7,1.15,1.6]){V.origin.set(B,J+E,$),V.direction.set(T,0,P);let O=V.intersectTriangle(C[0],C[1],C[2],!1,q);if(O&&O.distanceTo(V.origin)<W)return!0}}return!1}let j=new D,re={group:t,get parts(){return f},pos:j,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(Q)return j.y<.1?"campo":"pietra";if(Math.abs(j.x)<S&&Math.abs(j.z-Vi)<L&&Math.abs(j.y)<.05)return"campo";let B=-1e9,$=null;for(let J of g.get(_(j.x,j.z))||[]){Z(J);let[b,T,P]=C,W=(T.z-P.z)*(b.x-P.x)+(P.x-T.x)*(b.z-P.z);if(Math.abs(W)<1e-6)continue;let R=((T.z-P.z)*(j.x-P.x)+(P.x-T.x)*(j.z-P.z))/W,N=((P.z-b.z)*(j.x-P.x)+(b.x-P.x)*(j.z-P.z))/W;if(R<-.002||N<-.002||R+N>1.002)continue;let E=R*b.y+N*T.y+(1-R-N)*P.y;E<=j.y+.05&&E>B&&(B=E,$=Xg[qg[U[J*3]]])}if(!$)return"pietra";let Y=$.t||0,ie=$.c;return Y===8?"sabbia":Y===9||Y===10?"erba":Y===6?"tappeto":Y===3?"legno":Y===4?"metallo":Y<=2&&ie[0]>.2&&ie[0]>2.6*ie[1]?"terra":"pietra"},gym(){Q=!0,t.visible=!1,re.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(B){if(!(!x||x===B)){for(let $ of f)t.remove($),$.geometry.dispose(),$.dispose?.();f=[],a.map.value.dispose(),c.map.value.dispose(),g=y=w=U=null,x=null,re.spots=[]}},async load(B,$){if(Q=!1,x===B)return;let[Y,ie]=await Promise.all([fetch(`./venues/${B}_v.bin.gz?v=38`).then(o_),fetch(`./venues/${B}_c.webp?v=38`).then(A=>{if(!A.ok)throw new Error(B);return A.blob()}).then(A=>createImageBitmap(A))]),J=new DataView(Y).getUint32(0,!0),b=JSON.parse(new TextDecoder().decode(new Uint8Array(Y,4,J))),T=4+J,P=(A,z)=>{let G=new A(Y,T,z);return T+=G.byteLength,T+=(4-T%4)%4,G};kn=1/(b.q||450),jg.value=32767*kn,U=P(Uint32Array,b.nf*3),w=P(Int16Array,b.nv*3);let W=P(Uint8Array,b.nv*3),R=P(Uint8Array,b.nv*3),N=P(Uint8Array,b.nv);qg=N,Xg=b.mats;let E=new Float32Array(768);b.mats.forEach((A,z)=>{E.set([...A.c,A.a],z*4),E.set([A.r,A.m,A.n,Math.min(14,A.e)],(64+z)*4),E.set([...A.ec,A.t||0],(128+z)*4)}),r.mats.value.image.data.set(E),r.mats.value.needsUpdate=!0;for(let A of f)t.remove(A),A.geometry.dispose(),A.dispose?.();f=[];let O=14,M=new Map;for(let A=0;A<b.nf;A++){let z=U[A*3]*3,G=(Math.floor(w[z]*kn/O)+9)*100+Math.floor((w[z+2]*kn-Vi)/O)+9,X=M.get(G);X||M.set(G,X=[]),X.push(U[A*3],U[A*3+1],U[A*3+2])}let I={position:new et(w,3,!0),la:new et(W,3,!0),lb:new et(R,3,!0),mi:new et(N,1)};for(let A of M.values()){let z=new ot;for(let le in I)z.setAttribute(le,I[le]);z.setIndex(new et(new Uint32Array(A),1));let G=new pi;for(let le of A)G.expandByPoint(C[0].set(w[le*3]*kn,w[le*3+1]*kn,w[le*3+2]*kn));z.boundingSphere=G.getBoundingSphere(new zn);let X=new $e(z,s);f.push(X)}if(b.cards.length){let A=[],z=[],G=[],X=[];b.cards.forEach((ce,Se)=>{A.push(...ce.p);let[Ce,Te,He,Oe]=ce.u,Fe=8e-4;z.push(Ce+Fe,Te+Oe-Fe,Ce+He-Fe,Te+Oe-Fe,Ce+He-Fe,Te+Fe,Ce+Fe,Te+Fe);for(let ke=0;ke<4;ke++)G.push(...ce.l);let Ae=Se*4;X.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)});let le=new ot;le.setAttribute("position",new ze(A,3)),le.setAttribute("uv",new ze(z,2)),le.setAttribute("la",new ze(G,3)),le.setIndex(X);let pe=br(new Xt(ie));pe.flipY=!1,pe.colorSpace=ln,pe.anisotropy=8,pe.needsUpdate=!0,a.map.value.dispose(),a.map.value=pe;let ue=new $e(le,o);ue.frustumCulled=!1,f.push(ue)}if(B==="cervia"&&f.push(p()),b.sky){let A=await fetch(`./venues/${B}_s.webp?v=38`).then(G=>{if(!G.ok)throw new Error(B);return G.blob()}).then(G=>createImageBitmap(G,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),z=br(new Xt(A));z.flipY=!1,z.wrapS=Fn,z.minFilter=z.magFilter=En,z.generateMipmaps=!1,z.needsUpdate=!0,c.map.value.dispose(),c.map.value=z,$.initTexture(z),f.push(m(h))}if(y=null,b.ni){let A=P(Int16Array,b.ni*3),z=P(Uint16Array,b.ni),G=P(Uint8Array,b.ni*3),X=P(Uint8Array,b.ni),le=new Map,pe=new De;if(b.ni>2e3&&!b.sky){y=new Map;for(let ue=0;ue<b.ni;ue++){let ce=_(A[ue*3]*kn,A[ue*3+2]*kn),Se=y.get(ce);Se||y.set(ce,Se=[]),Se.push(A[ue*3+1]*kn)}}for(let ue=0;ue<b.ni;ue++){let ce=X[ue]+":"+Math.floor(A[ue*3]*kn/O)+":"+Math.floor(A[ue*3+2]*kn/O),Se=le.get(ce);Se||le.set(ce,Se=[]),Se.push(ue)}for(let ue of le.values()){let ce=b.pro[X[ue[0]]],Se=new ot;Se.setAttribute("position",new ze(ce.v.flat(),3)),Se.setIndex(ce.f.flat());let Ce=new yr(Se,l,ue.length),Te=new Float32Array(ue.length*3),He=Oe=>{let Fe=(Oe/255)**2;return Fe/Math.max(.0045,1-Fe)};ue.forEach((Oe,Fe)=>{pe.makeRotationY(z[Oe]/1e4-Math.PI).setPosition(A[Oe*3]*kn,A[Oe*3+1]*kn,A[Oe*3+2]*kn),Ce.setMatrixAt(Fe,pe);for(let Ae=0;Ae<3;Ae++)Te[Fe*3+Ae]=He(G[Oe*3+Ae])*ce.mat.c[Ae]}),Se.setAttribute("tint",new Bi(Te,3)),Ce.computeBoundingSphere(),f.push(Ce)}}t.add(...f),g=new Map;for(let A=0;A<b.nf;A++){Z(A);let z=Math.min(C[0].x,C[1].x,C[2].x),G=Math.max(C[0].x,C[1].x,C[2].x),X=Math.min(C[0].z,C[1].z,C[2].z),le=Math.max(C[0].z,C[1].z,C[2].z);if(!(Math.min(C[0].y,C[1].y,C[2].y)>24))for(let pe=Math.floor(z/yo);pe<=Math.floor(G/yo);pe++)for(let ue=Math.floor(X/yo);ue<=Math.floor(le/yo);ue++){let ce=(pe+200)*1e3+ue+400,Se=g.get(ce);Se||g.set(ce,Se=[]),Se.push(A)}}x=B},place(B){S=B.FX-.25,L=B.FZ-.25,r.half_.value.set(B.FX,B.FZ),r.vmax.value=B.vmax,r.cieloq.value=B.cieloq??.3;let $=(N,E,O)=>{let M=0;for(let[I,A]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])ee(N+I,E+A,O)>O-.8&&M++;return M>=3},Y=(N,E,O)=>{let M=1e9,I=g.get(_(N,E));if(I)for(let A of I){Z(A);let[z,G,X]=C,le=(G.z-X.z)*(z.x-X.x)+(X.x-G.x)*(z.z-X.z);if(Math.abs(le)<1e-6)continue;let pe=((G.z-X.z)*(N-X.x)+(X.x-G.x)*(E-X.z))/le,ue=((X.z-z.z)*(N-X.x)+(z.x-X.x)*(E-X.z))/le;if(pe<0||ue<0||pe+ue>1)continue;let ce=pe*z.y+ue*G.y+(1-pe-ue)*X.y;ce>O&&ce<M&&(M=ce)}return M},ie=new D,J=new D,b=(N,E,O,M,I,A)=>{ie.set(N,E,O),J.set(M-N,I-E,A-O);let z=J.length();J.divideScalar(z);let G=new Set;for(let X=0;X<z;X+=.45){let le=g.get(_(N+J.x*X,O+J.z*X));if(le)for(let pe of le){if(G.has(pe))continue;G.add(pe),Z(pe),V.origin.copy(ie),V.direction.copy(J);let ue=V.intersectTriangle(C[0],C[1],C[2],!1,q);if(ue&&ue.distanceTo(ie)<z-.3)return!1}}return!0},T=[];for(let N=0;N<48;N++){let E=N/48*6.2832,O=Math.sin(E),M=Math.cos(E);for(let I=5;I<66;I+=.4){let A=O*I,z=Vi+M*I;if(Math.abs(A)<S+.8&&Math.abs(z-Vi)<L+.8)continue;let G=ee(A,z,30,0);for(let X=0;X<8&&G>-1;X++){if(G<(B.vista?.[1]??20)&&(!B.vista||Math.abs(A)<B.vista[0]&&Math.abs(z-Vi)<B.vista[2])&&(!y||[0,1,-1].some(le=>[0,1,-1].some(pe=>y.get(_(A+le,z+pe))?.some(ue=>Math.abs(ue-G)<.75))))&&Y(A,z,G+.25)>G+2&&$(A,z,G)&&b(A,G+Gl,z,0,1.2,Vi)&&b(A,G+Gl,z,2.5,1.2,Vi+5)&&b(A,G+Gl,z,-2.5,1.2,Vi-5)){T.push({p:[A,G,z],w:E,r:I});break}G=ee(A,z,G-.9,0)}}}let P=N=>Math.abs(Math.sin(N.w)),W=(N,E)=>{let O=T.filter(M=>M.p[1]>.9&&!R.some(I=>Math.hypot(I.p[0]-M.p[0],I.p[2]-M.p[2])<4)).sort((M,I)=>E(I)-E(M));O.length&&R.push({name:N,p:O[0].p})},R=[{name:"Campo",p:[0,0,Vi+6]}];W("Tribuna",N=>P(N)*8-Math.abs(N.p[1]-3.2)),W("In alto",N=>N.p[1]+P(N)*1.5-Math.abs(N.p[2]-Vi)*.12),W("Curva",N=>-P(N)*8+Math.min(N.p[1],6)*.4),W("Di fronte",N=>N.p[0]*-Math.sign(R[1]?.p[0]||1)*.3-Math.abs(N.p[1]-4)),re.spots=R,re.count=T.length},go(B){let $=re.spots[B];if(!$)return;j.set($.p[0],$.p[1],$.p[2]);let Y=-j.x,ie=Vi-j.z;re.yaw=B?Math.atan2(-Y,-ie):0,re.pitch=B?-Math.atan2(j.y+Gl-.5,Math.hypot(Y,ie))*.75:.06,ae=j.y},update(B,$,Y,ie){u.ora.value=(u.ora.value+B)%3600;let J=Math.hypot($,Y),b=(ie?5.2:2.7)*Math.min(1,J),T=0;if(J>.05){let P=Math.sin(re.yaw),W=Math.cos(re.yaw),R=($*W-Y*P)/J,N=(-$*P-Y*W)/J,E=b*B;for(let[O,M]of[[R,N],[R,0],[0,N]]){let I=j.x+O*E,A=j.z+M*E;if(Math.hypot(O,M)<.05||oe(j.x,j.z,I,A,j.y))continue;let z=ee(I,A,j.y);if(!(z<j.y-.75)){j.set(I,z,A),T=E*Math.hypot(O,M);break}}}return ae+=(j.y-ae)*(1-Math.exp(-B*11)),re.bob+=T,T},eye(B){return B.set(j.x,ae+Gl+Math.sin(re.bob*4.6)*.012,j.z)}},ae=0;return re}var Jg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],c_=Object.fromEntries(Jg.map(n=>[n,fetch(`./snd/${n}.wav?v=38`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),be=null,_i,Xl,_o,Kg={},Hl=0,Wl=null,pu=null,Qg=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function ev(n){let e=be.sampleRate,t=n?Qg(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=be.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[l,c,h,u,d]=n,p=2*(c-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),S=Math.round(e*(.004+v*12e-5)),L=0;for(let w=0;w<S&&y+w<i;w++)L+=(Math.random()*2-1-L)*Math.max(.12,.6-v*.004),s[y+w]+=L*x*(1-w/S)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var mi=null,Mo=null,jl=!0,rf=.8,Ra=null,bo=null,So=!1;var fu=!1,ql=()=>jl&&fu&&!So&&!mi?.1:0,du=(n,e=.1)=>{_o?.gain.setTargetAtTime(n,be.currentTime,e);let t=jl&&fu&&!So&&mi;Mo?.brezza.gain.setTargetAtTime(t?mi==="mare"?.03:.045:0,be.currentTime,e),Mo?.mare.gain.setTargetAtTime(t&&mi==="mare"?.58:0,be.currentTime,e),Mo?.cicale.gain.setTargetAtTime(t&&mi==="brezza"?1:0,be.currentTime,e)};function tv(){let n=be.sampleRate*9,e=be.createBuffer(2,n,be.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,c[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;c[u]=c[u]*d+c[n-4e3+u]*(1-d)}}let t=(l,c)=>{let h=be.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/be.sampleRate,h.playbackRate.value=l,h.start(0,Math.random()*6),h},i=(l,c,h)=>{let u=be.createOscillator(),d=be.createGain();u.frequency.value=c,d.gain.value=h,u.connect(d).connect(l),u.start()},r=be.createGain(),a=be.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Ra);let s=be.createGain();s.gain.value=0,s.connect(Ra),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([l,c,h,u])=>{let d=be.createGain(),p=be.createBiquadFilter(),m=be.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let U=0;U<v;U++){let _=U/(v-1),C=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[U]=c*Math.max(0,C)+.004,g[U]=h*(.55+.9*C)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(l*be.sampleRate),x=be.createBuffer(1,y,be.sampleRate),S=x.getChannelData(0),L=0;for(let U=0;U<y;U++){let _=U/y*(v-1),C=Math.min(v-2,_|0),H=f[C]+(f[C+1]-f[C])*(_-C),V=Math.min(.6,g[C]/be.sampleRate*6.28);L+=(Math.random()*2-1-L)*V,S[U]=L*H*3.2}let w=be.createBufferSource();w.buffer=x,w.loop=!0,d.gain.value=1,p.frequency.value=5200,w.connect(p).connect(d).connect(m).connect(s),w.start(0,Math.random()*l)});{let c=Math.ceil(6.7*be.sampleRate),h=be.createBuffer(1,c,be.sampleRate),u=h.getChannelData(0),d=be.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<c;y++)f--<=0&&(f=Math.round(be.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(c-y)/3e3);let g=be.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=be.createGain();return o.gain.value=0,o.connect(Ra),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([l,c,h,u])=>{let d=Math.ceil(l*be.sampleRate),p=be.createBuffer(1,d,be.sampleRate),m=p.getChannelData(0),v=0;for(let S=0;S<d;S++){let L=S/be.sampleRate,w=S/d,U=Math.sin(Math.PI*Math.min(1,w*1.25))**.6*(w<.8?1:0);v+=h*(1+.03*Math.sin(L*2.1))/be.sampleRate;let _=v%1;m[S]=(Math.random()*2-1)*Math.exp(-_*4.2)*U*(.8+.2*Math.sin(L*5.3))}let f=be.createBufferSource(),g=be.createBiquadFilter(),y=be.createGain(),x=be.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=c,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*l)}),{brezza:r,mare:s,cicale:o}}var Et={get on(){return jl},set on(n){jl=n,du(ql())},set sand(n){mi=n||null,!(!be||!_i)&&(mi&&!Mo&&(Mo=tv()),mi&&mu(["sabbia"]),du(ql()))},get sand(){return mi},get room(){return _o?_o.gain.value:null},get state(){return be?.state},set live(n){fu=n,be&&(n&&be.resume().catch(()=>{}),du(ql(),n?.4:.18))},sleep(){be?.suspend()},get vol(){return rf},set vol(n){rf=n,Ra?.gain.setTargetAtTime(n/.8,be.currentTime,.03)},set space(n){Wl=n,Hl=n?n[4]?n[5]??.7:.5:0,!(!be||!bo)&&(pu.buffer=ev(n),So||bo.gain.setTargetAtTime(Hl,be.currentTime,.1))},get space(){return Wl&&{size:Wl,rt:Qg(Wl)}},set zone(n){So!==n&&(So=n,!(!be||!_i)&&(du(ql(),n?.5:.25),bo.gain.setTargetAtTime(n?Math.max(.55,Hl*1.35):Hl,be.currentTime,.2)))}},h_=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{be?fu&&be.state!=="running"&&be.resume().catch(()=>{}):wo()},{capture:!0,passive:!0});function wo(){h_();try{be=be||new AudioContext,be.resume().catch(()=>{})}catch{return}if(_i)return;let n=be.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Ra=be.createGain(),Ra.gain.value=rf/.8,n.connect(Ra).connect(be.destination),_i=be.createGain(),_i.connect(n),Xl=be.createBuffer(1,be.sampleRate,be.sampleRate);let e=Xl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;pu=be.createConvolver(),pu.buffer=ev(Wl),bo=be.createGain(),bo.gain.value=So?.55:Hl,_i.connect(bo).connect(pu).connect(n),mi&&(Mo=tv(),mu(["sabbia"]));for(let t of Jg)c_[t].then(i=>i&&be.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Kg[t]=i,t==="room")){let r=be.createBufferSource();_o=be.createGain(),_o.gain.value=ql(),r.buffer=i,r.loop=!0,r.connect(_o).connect(Ra),r.start()}}).catch(()=>{})}var Tr=()=>be&&_i&&jl,nv={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},iv={},ef=new Set,$g=null;function mu(n){if(be){for(let e of n)if(!ef.has(e)){ef.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=38`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>be.decodeAudioData(i)).then(i=>(iv[e]??=[]).push(i)).catch(()=>ef.delete(e))}}}function u_(n,e){let t=n==="tappeto",i=t?"pietra":n,r=iv[i];if(!r?.length){mu([i]);return}let a=r[Math.random()*r.length|0];a===$g&&(a=r[(r.indexOf(a)+1)%r.length]),$g=a;let s=be.createBufferSource(),o=be.createGain(),l=be.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*nv[i]*(.85+Math.random()*.3)*(t?.7:1),l.pan.value=(Math.random()-.5)*.44;let c=s.connect(o);if(t){let h=be.createBiquadFilter();h.type="lowpass",h.frequency.value=900,c=c.connect(h)}c.connect(l).connect(_i),s.start()}var tf={},d_=n=>{let e=Kg[n];if(!e||!mi)return e;if(tf[n])return tf[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let c=0;c+r<Math.min(i.length,t*.3);c+=r){let h=0;for(let u=0;u<r;u++)h+=i[c+u]*i[c+u];h>s&&(s=h,a=c)}let o=Math.min(i.length,a+Math.round(t*.42)),l=be.createBuffer(e.numberOfChannels,o,t);for(let c=0;c<e.numberOfChannels;c++){let h=e.getChannelData(c),u=l.getChannelData(c),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return tf[n]=l};function p_(n,e,t,i){let r=be.currentTime,a=be.createBufferSource(),s=be.createBiquadFilter(),o=be.createBiquadFilter(),l=be.createGain(),c=be.createStereoPanner();a.buffer=Xl,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,c.pan.value=i,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)l.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(l).connect(c).connect(_i),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function ds(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=d_(n);if(!s)return!1;let o=be.createBufferSource(),l=be.createGain(),c=be.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=be.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(_i),o.start(),!0}function xo(n,e,t,i){let r=be.currentTime,a=be.createOscillator(),s=be.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(_i),a.start(r),a.stop(r+i+.05)}function nf(n,e,t,i){let r=be.currentTime,a=be.createBufferSource(),s=be.createBiquadFilter(),o=be.createGain();a.buffer=Xl,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(_i),a.start(r),a.stop(r+i+.1)}function Zg(n){let e=be.currentTime,t=be.createBufferSource(),i=be.createBiquadFilter(),r=be.createGain();t.buffer=Xl,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(_i),t.start(e),t.stop(e+.5)}var Bt={hit(n,e,t){if(!Tr())return;if(!t){ds(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(mi?.86:1),{cut:mi?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)ds("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&ds(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&ds(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?xo(120,38,.42*h*h,.12+.16*h):n==="dig"&&xo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Zg((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Tr()&&mi){xo(90,42,.34*n,.1),p_(.2*n,1500,.16,0);return}Tr()&&ds("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Tr()){if(mi&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){u_(t,n*(e?1:.34));return}xo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&ds("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){mu(Object.keys(nv))},note(n,e=.07){if(!Tr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=be.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=be.createOscillator(),h=be.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(_i),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Tr()&&(xo(62,40,.3,.16),setTimeout(()=>Tr()&&xo(54,38,.2,.16),190))},net(n){Tr()&&(nf(1400,380,.3*n,.05),Zg(.26*n),ds("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Tr()&&nf(500,1200,.12,.12)},rush(n){Tr()&&nf(260,1500,.17,n)}};var Mi={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},To=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],f_={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},rv={A:"Attacco",E:"Alzata",D:"Difesa"},sf=6,Ht={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${rv[n]} positiva al ${e}% (min. ${t})`,v:i=>La(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/La(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>La(t,"A")>=e?ov(t,"A"):0,n})},on=[{name:"Under 17",goals:[Ht.rally(6),Ht.att(3),Ht.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Ht.rally(12),Ht.shot("roll",2,"roll shot"),Ht.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Ht.rally(15),Ht.shot("topspin",3,"topspin"),Ht.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Ht.shot("cut",3,"diagonali strette"),Ht.combo("Cambio di ritmo",2),Ht.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Ht.zone(1),Ht.combo("Repertorio completo",1),Ht.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Ht.hard(5,48),Ht.combo("Giro perfetto",3),Ht.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Ht.zone(12),Ht.eff(60,10),Ht.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Ht.combo("Contrattacco",5),Ht.rally(50),Ht.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Ht.zone(24),Ht.hard(10,56),Ht.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],av=n=>n/(on.length-1);function sv(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var La=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),ov=(n,e)=>{let t=La(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},af=()=>({"#":0,"+":0,"-":0,"=":0}),vu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:To[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:af(),E:af(),D:af()},prev:null}),Yl=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function lv(n,e){let t=Yl(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=f_[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Mi[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Mi[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=sf&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Yl(n),i}function cv(n){n.kills++;let e=Yl(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function hv(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function uv(n){let e=["A","E","D"].reduce((c,h)=>c+La(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:rv[c],n:La(n,c),h:n.tot[c]["#"],pos:La(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/La(n,c)):0,err:n.tot[c]["="],eff:ov(n,c)}))}}var of=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",gu=n=>n>=100?3:n>=30?2:n>=8?1:0,dv=[8,30,100],pv="vp-carriera",m_=()=>({cat:0,sel:0,goals:on.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function fv(){let n=m_();try{let e=JSON.parse(localStorage.getItem(pv)||"null");e?n={...n,...e,goals:on.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function Jr(n){try{localStorage.setItem(pv,JSON.stringify(n))}catch{}}function mv(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};on[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=gu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],gu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<on.length-1&&(n.cat++,n.sel=n.cat,t.promo=on[n.cat].name),Jr(n),t}var qn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var g_="MIA!";var lf="sites.smartlabdesign.it/mia",ne=n=>document.getElementById(n),Ci=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),ps=(n,e,t)=>Math.max(e,Math.min(t,n)),fs={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},gv={"#":"g","+":"p","-":"m","=":"e"},Pa=matchMedia("(pointer:coarse)").matches,vv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',v_={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},y_=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],yv=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],ms=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&y_.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),xv=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),x_=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function _v({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=ne("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",S=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};S(),addEventListener("resize",S);function L(k,te,me,de,xe=0){u.strokeStyle=me;for(let[Ee,Me]of xe?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=de*(Ee===1?1:Me*xe),u.lineWidth=te*Ee,u.beginPath(),u.arc(0,0,k,0,6.2832),u.stroke();u.globalAlpha=1}let w=0;function U(k,te){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let me=!1,de=f*.5;if(k){me=!0,h.style.transform=`translate(${k.x-f*2}px,${k.y-f*2}px)`,u.translate(f*2,f*2);let xe=k.left,Ee=Math.abs(xe)<=k.win,Me=Ee?1:xe>0?ps(1-(xe-k.win)/.34,0,1)**1.6*.75:0,Ve=!Ee&&xe<0,Rt=(Ut,Gt,Hn)=>Math.round(Ut+(Gt-Ut)*Hn),lt=Ve?fs["-"]:`rgb(${Rt(255,61,Me)},255,${Rt(255,160,Me)})`,tn=1+Math.max(0,xe)*2.2-(xe<0?Math.min(.12,-xe):0);if(Ee){let Ut=1-Math.abs(xe)/k.win*.45,Gt=u.createRadialGradient(0,0,0,0,0,de*1.7);Gt.addColorStop(0,"rgba(61,255,160,0)"),Gt.addColorStop(.4,`rgba(61,255,160,${.05*Ut})`),Gt.addColorStop(.6,`rgba(61,255,160,${.38*Ut})`),Gt.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=Gt,u.beginPath(),u.arc(0,0,de*1.7,0,6.2832),u.fill()}L(de,Ee?5:2,Ee?fs["#"]:"#fff",Ee?1:.62,Ee?1:.35),u.strokeStyle=Ee?fs["#"]:"#fff",u.lineWidth=Ee?6:3,u.lineCap="round";let Vt=Ee?de*1.17:de*1.3-de*.1*Me;u.globalAlpha=Ee?1:.35+.5*Me;for(let Ut=0;Ut<4;Ut++){let Gt=Ut*1.5708+.7854;u.beginPath(),u.arc(0,0,Vt,Gt-.2,Gt+.2),u.stroke()}u.globalAlpha=1,(tn>1.01||Ve)&&L(de*tn,2.5+4*Me,lt,ps((.8-xe)*5,0,1),.5+.5*Me),Ee&&(me="go")}if(g){g.t+=te;let xe=g.t/.42;xe>=1?g=null:k||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),me=!0,L(de*(1+.75*(1-(1-xe)**3)),7*(1-xe)+1,g.c,(1-xe)**1.5,g.g))}h.style.opacity=me?1:0,w+=((me==="go"?1:0)-w)*(1-Math.exp(-te*(me==="go"?40:7))),ne("edge").style.opacity=w*.85,document.body.classList.toggle("now",me==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-te*11)),Math.abs(v-m)<3&&(m=v),ne("pts").textContent=Ci(m)),y>0&&!oe&&(y-=te)<=0&&ne("judge").classList.remove("on")}let _=(k,te)=>{k.classList.remove(te),k.offsetWidth,k.classList.add(te)};function C(){let k=Yl(p);ne("mult").textContent="\xD7"+k,ne("mult").className=k>1?"up":"",ne("rally").textContent=p.rally,ne("left").innerHTML=[0,1,2].map(xe=>`<i class="${xe<p.balls?"":"off"}">${vv}</i>`).join(""),ne("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),ne("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/sf));let te=on[p.cat].goals,me=te.findIndex((xe,Ee)=>!n.goals[p.cat][Ee]&&xe.v(p)<xe.n),de=te[me];ne("goal").hidden=!de,de&&(ne("gname").textContent=de.t,ne("gbar").style.transform=`scaleX(${ps(de.v(p)/de.n,0,1)})`)}function H(k){let te=ne("strip"),me=document.createElement("b");for(me.className=gv[k[1]]+" in",me.textContent=k,te.append(me);te.children.length>(innerWidth<600?8:14);)te.firstChild.remove()}let V=document.title,q=k=>k==="Avversario"?"Il tuo avversario":k,Z=0;function Q(k,te){let me=ne("dpres");me.hidden=!1,[k.seat,1-k.seat].forEach((de,xe)=>{let Ee=me.children[xe],Me=k.on[de],Ve=Me&&k.ready[de];Ee.className=Ve?"ok":Me?"on":"",Ee.children[1].textContent=te[xe],Ee.children[2].textContent=Ve?de?"Ha accettato":"Pronto":Me?xe?de?"Sta per accettare":"Fuori dalla pagina":de?"Tocca a te":"Ti preparo il campo":de?"Non ancora arrivato":"Fuori dalla pagina"})}let se=[],ee=["Tu","Avversario"],oe="",j=null,re=k=>[ms.find(te=>te.id===k.place)?.name,To[k.mode].name.toLowerCase(),k.tre?"tre tocchi":"un tocco a testa"].join(", ");function ae(){let{mine:k,his:te,names:me}=j,de=(Me,Ve)=>{let Rt=Me?+Ve(Me):NaN;return Number.isFinite(Rt)?Ci(Math.max(0,Math.min(999,Rt))):"\u2013"},xe=[["Attacchi perfetti",Me=>Me.tot?.A?.["#"]],["Alzate perfette",Me=>Me.tot?.E?.["#"]],["Difese perfette",Me=>Me.tot?.D?.["#"]],["Errori",Me=>(Me.tot?.A?.["="]||0)+(Me.tot?.E?.["="]||0)+(Me.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Me=>Me.top]];ne("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+xe.map(([Me,Ve])=>`<tr><th>${Me}</th><td>${de(k,Ve)}</td><td>${de(te,Ve)}</td></tr>`).join("");let Ee=ne("erows").querySelectorAll("tr:first-child th");Ee[1].textContent=me[0],Ee[2].textContent=me[1]}function B(){ne("dmodi").innerHTML=To.map((te,me)=>`<button data-v="${me}" aria-pressed="${n.mode===me}">${te.name}</button>`).join(""),ne("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([te,me,de])=>`<button data-v="${te}" aria-pressed="${String(+!!n.tre)===te}"><b>${me}</b><small>${de}</small></button>`).join(""),ne("dv").textContent=`Si gioca in ${ms.find(te=>te.id===n.place)?.name}, con ${xv.find(te=>te.id===n.ball)?.name}`;let k=(te,me)=>te.parentNode.querySelectorAll("button").forEach(de=>de.setAttribute("aria-pressed",de===te));ne("dmodi").querySelectorAll("button").forEach(te=>te.onclick=async()=>{k(te),await o("mode",+te.dataset.v),ne("modes").querySelectorAll("button").forEach(me=>me.setAttribute("aria-pressed",+me.dataset.id===n.mode)),c.change()}),ne("dtocchi").querySelectorAll("button").forEach(te=>te.onclick=()=>{k(te),n.tre=te.dataset.v==="1",c.change()})}let $="";async function Y(){if(Pa&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:$});return}catch(k){if(k.name==="AbortError")return}try{await navigator.clipboard.writeText($),ne("dok").textContent="Link copiato"}catch{ne("dlink").select()}}ne("davv").onclick=async()=>{let k="";try{k=await Notification.requestPermission()}catch{}ne("davv").hidden=!0,k==="granted"&&(ne("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},ne("duel").onclick=()=>ie.duel({}),ne("dx").onclick=()=>c.leave(),ne("dnome").oninput=k=>{n.nome=k.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ne("dok").onclick=()=>{let k=ne("sfida"),te=k.dataset.st;if(te==="arriva")k.dataset.st="pronto",ne("dok").disabled=!0,ne("dok").textContent="Preparo il campo\u2026",c.accept();else if(te==="scegli"){if(!c.can){ne("dn").textContent="Le sfide funzionano dal sito: "+lf;return}k.dataset.st="attesa",$=c.open({}),ne("dlink").value=$,ne("dt").textContent="Invito pronto",ne("dok").textContent=Pa&&navigator.share?"Manda l'invito":"Copia il link",ne("dn").textContent="Preparo la stanza\u2026",ne("davv").hidden=Pa||window.Notification?.permission!=="default"}else te==="attesa"&&Y()};let ie={play(k){un(),document.body.classList.remove("vs"),p=k,m=v=0,ne("pts").textContent="0",ne("strip").innerHTML="",ne("rcat").textContent=on[k.cat].name,se=on[k.cat].goals.map((te,me)=>!!n.goals[k.cat][me]),document.body.className="play"+(k.vs?" vs":"")+(Pa&&n.runs<3?" guide":""),ie.clear(),C()},cue(k,te=""){x!==k+te&&(x=k+te,ne("act").innerHTML=k?`${k}${te?` <span>${te}</span>`:""}`:"")},clear(){ne("judge").classList.remove("on"),y=0},say(k,te,me,de=1.15){let xe=ne("judge");xe.style.setProperty("--c",fs[k]||"#fff"),xe.innerHTML=`<strong>${te}</strong><small>${me}</small>`,_(xe,"on"),y=de},touch(k,te,me){me.skill==="A"&&document.body.classList.remove("guide"),C(),H(me.skill+me.grade),v=k.pts,_(ne("pts"),"hit");let de=me.skill==="A"?Mi[me.shot].name:{E:"Alzata",D:"Difesa"}[me.skill],xe=me.clean?"pulita":me.grade==="#"?"perfetta":me.grade==="+"?me.early?"in anticipo":"in ritardo":me.early?"troppo presto":"troppo tardi",Ee=te.zoneOn?"In trance":te.tags.at(-1);ie.say(me.grade,Ee&&!te.zoneOn?Ee:`${de} ${me.grade}`,`+${Ci(te.pts)}${me.kmh?` \xB7 ${me.kmh} km/h`:""}${te.same&&!Ee?" \xB7 colpo gi\xE0 letto":me.grade==="#"?me.clean?" \xB7 palla pulita":"":` \xB7 ${xe}`}`,Ee?1.6:1.1),g={t:0,x:parseFloat(ie.x||innerWidth/2),y:parseFloat(ie.y||innerHeight/2),c:fs[me.grade],g:me.grade==="#"?1:.4},te.zoneOn&&(ne("zt").textContent="In trance",_(ne("zt"),"on")),document.body.classList.toggle("zone",!!k.zone),on[k.cat].goals.forEach((Me,Ve)=>{!se[Ve]&&Me.v(k)>=Me.n&&!Me.t.includes("%")&&(se[Ve]=!0,ne("toast").innerHTML=`<b>Obiettivo centrato</b> ${Me.t}`,_(ne("toast"),"on"))})},point(k,te){C(),v=k.pts,_(ne("pts"),"hit"),ie.say("#","Punto!",te.back?`+${Ci(te.pts)} \xB7 pallone recuperato`:k.balls<3?`+${Ci(te.pts)} \xB7 ${te.left===1?"ancora uno":"ancora "+te.left} e recuperi un pallone`:`+${Ci(te.pts)}`,1.9)},tape(){ie.say("-","Nastro!","la palla rallenta",.9)},miss(k){ie.say("=",k,"")},ground(k){C(),document.body.classList.remove("zone");let te=k.code.at(-1);H(te),ie.say("=",ne("judge").querySelector("strong")?.textContent||"Palla a terra",k.balls?`Palla a terra \xB7 ${k.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(k,te){document.body.className="visit"+(Pa?" tch":""),ne("spots").innerHTML=k.map((me,de)=>`<button data-i="${de}">${me}</button>`).join("")+'<button id="vout">Esci</button>',ne("vout").onclick=i,ne("spots").querySelectorAll("[data-i]").forEach(me=>me.onclick=()=>{te(+me.dataset.i),me.blur()}),ne("vhelp").textContent=Pa?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",ne("vname").textContent=ms.find(me=>me.id===n.place)?.name||""},at(k,te){ie.x=k,ie.y=te},marker:U,stick(k,te){let me=ne("stick");if(me.style.opacity=k?1:0,!k)return;me.style.transform=`translate(${k[0]}px,${k[1]}px)`;let de=te[0]-k[0],xe=te[1]-k[1],Ee=Math.max(1,Math.hypot(de,xe)/44);me.firstElementChild.style.transform=`translate(${de/Ee}px,${xe/Ee}px)`},end(k,te){b(k,te)},panel:()=>!ne("sfida").hidden,titolo(k){document.title=k?`(1) ${k} \xB7 MIA!`:V},notifica(k,te){try{if(window.Notification?.permission==="granted"){let me=new Notification(k,{body:te,icon:"favicon-64.png",tag:"mia-sfida"});me.onclick=()=>{window.focus(),me.close()}}}catch{}},contro(k,te,me){clearInterval(Z);let de=ne("contro");if(!k){de.hidden=!0;return}ne("c1").textContent=k[0],ne("c2").textContent=k[1],ne("c3").textContent=re(te),de.hidden=!1;let xe=3,Ee=()=>{xe>0?(ne("c4").textContent=xe,_(ne("c4"),"on"),me(xe),xe--):(clearInterval(Z),de.hidden=!0,me(0))};Ee(),Z=setInterval(Ee,1e3)},hold(k){oe=k,ne("attesa").textContent=k,ne("attesa").hidden=!k},note(k){ne("toast").textContent=k,_(ne("toast"),"on")},score(k){let te=k.seat,me=1-te;[[te,"sa"],[me,"sb"]].forEach(([de,xe])=>{let Ee=ne(xe),Me=Ee.children[1];Ee.classList.toggle("bt",k.serve===de),Me.textContent!==String(k.score[de])&&(Me.textContent=k.score[de],_(Me,"hit"))}),ne("sn").textContent=ee[0],ne("so").textContent=ee[1],ne("vsb").setAttribute("aria-label",`${ee[0]} ${k.score[te]}, ${ee[1]} ${k.score[me]}`)},tap(k,te){document.body.classList.remove("guide"),ne("rally").textContent=k.rally;let me=te.skill==="A"?Mi[te.shot].name:{E:"Alzata",D:"Difesa"}[te.skill],de=te.grade==="#"?te.clean?"pulita":"perfetta":te.grade==="+"?te.early?"in anticipo":"in ritardo":te.early?"troppo presto":"troppo tardi";ie.say(te.grade,`${me} ${te.grade}`,(te.kmh?`${te.kmh} km/h \xB7 `:"")+de,1),g={t:0,x:parseFloat(ie.x||innerWidth/2),y:parseFloat(ie.y||innerHeight/2),c:fs[te.grade],g:te.grade==="#"?1:.4}},duel(k){let te=ne("sfida");if(!k){te.hidden=!0;return}te.hidden=!1,te.dataset.st=k.dead?"no":k.guest?"arriva":"scegli",ne("dt").textContent=k.dead?"Niente sfida":k.guest?"Sei stato sfidato":"Sfida un amico",ne("dn").textContent=k.dead||(k.guest?"Cerco la sfida\u2026":""),ne("dnome").value=n.nome||"",ne("dpres").hidden=!0,ne("davv").hidden=!0,ne("dok").disabled=!1,ne("dok").textContent=k.guest?"Accetta la sfida":"Crea l'invito",k.guest&&!k.dead&&(ne("dok").disabled=!0,c.open(k)),B()},duelNote(k){ne("dn").textContent=k},duelRoom(k,te,me){ee=te;let de=ne("sfida");if(de.hidden)return;Q(k,te);let xe=k.on[1-k.seat],Ee=de.dataset.st,Me=k.cfg;me?(xe?ne("dn").textContent=Ee==="pronto"?k.ready[1-k.seat]?"Si comincia":`Hai accettato. ${te[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${te[1]} ti aspetta in campo: ${re(Me)}`:ne("dn").textContent=Ee==="pronto"?`Hai accettato. ${te[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${te[1]} ti ha sfidato: ${re(Me)}`,Ee==="arriva"?ne("dok").disabled=!1:Ee==="pronto"&&k.ready[k.seat]&&(ne("dok").textContent="Accettata"),ne("dv").textContent=""):Ee==="attesa"&&(ne("dn").textContent=xe?k.ready[1-k.seat]?`${q(te[1])} ha accettato, si comincia`:`${q(te[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(k){document.body.className="end vsend",j=k;let te=k.score[k.seat]>k.score[1-k.seat];ee=k.names,ne("ehead").textContent=k.resa?`${k.names[1]} ha lasciato il campo`:te?"Hai vinto":`Ha vinto ${k.names[1]}`,ne("ehead").className=te?"promo":"",ne("evote").textContent=`${k.score[k.seat]}-${k.score[1-k.seat]}`,ne("ecat").textContent=re(k.cfg),ne("epts").innerHTML=`Scambio pi\xF9 lungo <b>${k.best}</b>`,ne("erally").textContent=ne("etop").textContent="";for(let me of["ecode","egoals"])ne(me).innerHTML="";ne("ecard").hidden=ne("share").hidden=!0,ne("again").textContent="Rivincita",ne("again").disabled=!1,ne("tomenu").textContent="Esci",ne("enext").textContent="",ae();{let me=k.fluido,de=k.solo;ne("eflu").hidden=!me,me&&(ne("eflu").textContent=`Fluidit\xE0: ${me.fps} fotogrammi al secondo, ${me.salti} saltati al minuto${de?`. Da solo: ${de.fps} e ${de.salti}`:""}`)}},hisStats(k){j&&(j.his=k,ae())},rematch(k,te){let me=!k||!k.on[1-k.seat];ne("enext").textContent=me?`${te[1]} \xE8 uscito`:k.ready[1-k.seat]?`${te[1]} vuole la rivincita`:k.ready[k.seat]?`Aspetto ${te[1]}\u2026`:"",me?ne("again").disabled=!0:k.ready[k.seat]||(ne("again").disabled=!1,ne("again").textContent="Rivincita")},ready(){ne("go").disabled=!1,ne("go").textContent="Scendi in campo",ie.intro()},fail(k){un(),ne("go").textContent=k},menu(k){document.body.className="menu",ne("resume").hidden=!k,ne("go").classList.toggle("ghost",k),ne("go").textContent=k?"Ricomincia":"Scendi in campo",M(),k||ke()}},J=null;ne("elogo").innerHTML=`<svg viewBox="${qn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${qn.word}"/><path fill="#3dffa0" d="${qn.mark+qn.ball}"/></svg>`;function b(k,te){let me=uv(k);J={r:k,R:me},j=null,ne("eflu").hidden=!0,ne("share").hidden=!1,ne("again").disabled=!1,ne("again").textContent="Ancora",ne("tomenu").textContent="Menu",document.body.className="end";let de=n.bestRally-k.bestRally,xe=on[k.cat].goals.map((Me,Ve)=>({g:Me,i:Ve,ok:n.goals[k.cat][Ve],v:Me.v(k)})),Ee=xe.filter(Me=>!Me.ok).sort((Me,Ve)=>Ve.v/Ve.g.n-Me.v/Me.g.n)[0];ne("ehead").innerHTML=te.promo?`Promosso in ${te.promo}`:of(me.vote),ne("ehead").className=te.promo?"promo":"",ne("evote").textContent=String(me.vote).replace(".",","),ne("ecat").textContent=[on[k.cat].name,T(k)].filter(Boolean).join(" \xB7 "),ne("epts").innerHTML=`<b>${Ci(k.pts)}</b> punti${te.record?" <em>record</em>":""}`,ne("erally").innerHTML=`<b>${k.bestRally}</b> tocchi di fila${te.rallyRecord?" <em>record</em>":""}`,ne("etop").innerHTML=`<b>${k.top}</b> km/h`,ne("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+me.rows.map(Me=>`<tr><th>${Me.name}</th><td>${Me.n}</td><td class="g">${Me.h}</td><td>${Me.err}</td><td>${Me.pos}</td><td>${Me.eff}</td></tr>`).join(""),ne("ecode").innerHTML=k.code.slice(-36).map(Me=>`<b class="${gv[Me[1]]}">${Me}</b>`).join(""),ne("egoals").innerHTML=xe.map(Me=>`<li class="${Me.ok?"ok":""}"><span>${Me.g.t}</span><i>${Me.ok?"fatto":`${Ci(Math.min(Me.v,Me.g.n))} su ${Ci(Me.g.n)}`}</i></li>`).join(""),ne("enext").textContent=te.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":te.stars.length?`${Mi[te.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:de>0&&de<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${de===1?"un tocco":de+" tocchi"}.`:Ee?`Per salire di categoria manca: ${Ee.g.t}.`:"",ne("ecard").hidden=!0,ne("share").textContent="Condividi il tabellino"}let T=k=>[k.mode?To[k.mode].name:"",k.place!=="palestra"?ms.find(te=>te.id===k.place)?.name:""].filter(Boolean).join(" \xB7 "),P=()=>{let{r:k,R:te}=J;return`${g_} ${on[k.cat].name}${T(k)?", "+T(k):""}, voto ${String(te.vote).replace(".",",")}
${Ci(k.pts)} punti, scambio di ${k.bestRally} tocchi
${k.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${lf}/`};function W(){let{r:k,R:te}=J,me=document.createElement("canvas");me.width=1080,me.height=1350;let de=me.getContext("2d"),xe="italic 900 ",Ee='"Sofia Extra",sans-serif',Me='"Sofia Text",sans-serif',Ve=de.createLinearGradient(0,0,500,1350);Ve.addColorStop(0,"#23184f"),Ve.addColorStop(.45,"#0d0c18"),Ve.addColorStop(1,"#07080c"),de.fillStyle=Ve,de.fillRect(0,0,1080,1350);let Rt=de.createRadialGradient(860,240,0,860,240,560);Rt.addColorStop(0,"#6d4cff88"),Rt.addColorStop(1,"#6d4cff00"),de.fillStyle=Rt,de.fillRect(0,0,1080,900);let lt=(Vt,Ut,Gt,Hn,sa="#fff",Mc="left")=>{de.font=Hn,de.fillStyle=sa,de.textAlign=Mc,de.fillText(Vt,Ut,Gt)};de.save(),de.translate(66,62),de.scale(.352,.352),de.translate(-qn.box[0],-qn.box[1]),de.fillStyle="#fff",de.fill(new Path2D(qn.word),"evenodd"),de.fillStyle="#3dffa0",de.fill(new Path2D(qn.mark+qn.ball)),de.restore(),lt(on[k.cat].name,1008,398,"700 42px "+Me,"#b9a8ff","right"),lt(String(te.vote).replace(".",","),1008,250,xe+"270px "+Ee,"#3dffa0","right"),lt(of(te.vote),1008,340,"700 42px "+Me,"#fff","right"),lt(Ci(k.pts),72,520,xe+"190px "+Ee),lt(`punti \xB7 scambio di ${k.bestRally} tocchi \xB7 ${k.top} km/h`,76,578,"700 42px "+Me,"#d9d6ea"),T(k)&&lt(T(k),76,630,"700 36px "+Me,"#b9a8ff");let tn=690;["Tot","#","Err","Pos%","Eff%"].forEach((Vt,Ut)=>lt(Vt,482+Ut*127,tn,"700 36px "+Me,"#a9a4c4","right"));for(let Vt of te.rows)tn+=86,de.fillStyle="#ffffff14",de.fillRect(72,tn-62,936,74),lt(Vt.name,92,tn-10,"700 46px "+Me),[Vt.n,Vt.h,Vt.err,Vt.pos,Vt.eff].forEach((Ut,Gt)=>lt(String(Ut),482+Gt*127,tn-8,xe+"60px "+Ee,Gt===1?"#3dffa0":"#fff","right"));return tn=1040,k.code.slice(-24).forEach((Vt,Ut)=>lt(Vt,72+Ut%12*79,tn+Math.floor(Ut/12)*78,xe+"58px "+Ee,fs[Vt[1]])),lt("La prossima \xE8 tua?",72,1242,xe+"84px "+Ee),lt(lf,76,1300,"700 38px "+Me,"#b9a8ff"),me}ne("share").onclick=async()=>{let k=W(),te=await new Promise(xe=>k.toBlob(xe,"image/png")),me=new File([te],"tabellino.png",{type:"image/png"});if(Pa&&navigator.canShare?.({files:[me]}))try{await navigator.share({files:[me],text:P()});return}catch(xe){if(xe.name==="AbortError")return}let de=!1;try{await navigator.clipboard.writeText(P()),de=!0}catch{}ne("ecard").src=k.toDataURL("image/png"),ne("ecard").hidden=!1,ne("share").textContent=de?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",ne("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ne("again").onclick=()=>{if(!j){e();return}ne("again").disabled=!0,ne("again").textContent="Aspetto\u2026",c.again()},ne("tomenu").onclick=()=>{j?(j=null,c.leave()):ie.menu(!1)};let R=n.sel,N=!1,E=null;function O(){let k=on[R],te=R<=n.cat;ne("cgoals").innerHTML=k.goals.map((me,de)=>`<li class="${n.goals[R][de]?"ok":""}">${me.t}</li>`).join(""),ne("cnote").textContent=te?R===n.cat?R<on.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${on[R+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${on[R-1].name}.`}function M(){R=n.sel,ne("cats").innerHTML=on.map((de,xe)=>`<button data-c="${xe}" aria-pressed="${xe===R}" class="${xe>n.cat?"lk":xe<n.cat?"dn":""}">${de.name}</button>`).join(""),O(),ne("cats").querySelectorAll("button").forEach(de=>de.onclick=()=>{R=+de.dataset.c,R<=n.cat&&(n.sel=R,s()),ne("cats").querySelectorAll("button").forEach(xe=>xe.setAttribute("aria-pressed",xe===de)),O()});let k=ne("cats").querySelector("[aria-pressed=true]");k&&(ne("cats").scrollLeft=k.offsetLeft-ne("cats").clientWidth/2+k.offsetWidth/2),ne("tour").hidden=!yv.includes(n.place);let te={sc:n.place,bl:n.ball},me=(de,xe)=>`<button class="card ${xe}${te[xe]===de.id&&de.on?" on":""}" ${de.on?`data-id="${de.id}" aria-pressed="${te[xe]===de.id}"`:"disabled"}>${de.img?`<img src="${de.img}" alt="" loading="lazy">`:xe==="sc"?x_(de.beach):`<span class="ph">${vv}</span>`}<div><b>${de.name}</b><small>${de.sub}${de.tag?`<br>${de.tag}`:""}</small></div>${de.on?"":"<em>In arrivo</em>"}</button>`;ne("scenes").innerHTML=ms.map(de=>me(de,"sc")).join(""),ne("balls").innerHTML=xv.map(de=>me(de,"bl")).join(""),ne("modes").innerHTML=To.map((de,xe)=>`<button data-id="${xe}" aria-pressed="${n.mode===xe}"><b>${de.name}${de.k>1?` <i>punti \xD7${String(de.k).replace(".",",")}</i>`:""}</b><small>${de.sub}</small></button>`).join("");for(let[de,xe]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Ee=[...ne(de).querySelectorAll("[data-id]")],Me=Ve=>Ee.forEach(Rt=>{Rt.setAttribute("aria-pressed",Rt===Ve),xe!=="mode"&&Rt.classList.toggle("on",Rt===Ve)});Ee.forEach(Ve=>Ve.onclick=async()=>{if(N){E=Ve;return}if(Ve.getAttribute("aria-pressed")==="true")return;N=!0;let Rt=Ee.find(Hn=>Hn.getAttribute("aria-pressed")==="true"),lt=ne("go"),tn=ne("veil");Me(Ve),ne("resume").hidden||(ne("resume").hidden=!0,lt.classList.remove("ghost"),lt.textContent="Scendi in campo");let Vt=lt.textContent,Ut=setTimeout(()=>{lt.disabled=!0,lt.textContent=xe==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",Ve.classList.add("ld")},350);xe==="place"?(tn.classList.add("on"),await new Promise(Hn=>setTimeout(Hn,170))):await new Promise(Hn=>setTimeout(Hn,0));let Gt=!0;try{await o(xe,xe==="mode"?+Ve.dataset.id:Ve.dataset.id)}catch{Gt=!1}if(clearTimeout(Ut),Ve.classList.remove("ld"),lt.disabled=!1,lt.textContent=Gt?Vt:"Non si carica, riprova",Gt||Me(Rt),ne("tour").hidden=!yv.includes(n.place),requestAnimationFrame(()=>tn.classList.remove("on")),N=!1,E){let Hn=E;E=null,Hn.click()}})}ne("shots").innerHTML=Object.entries(Mi).map(([de,xe])=>{let Ee=n.shots[de]||0,Me=gu(Ee),Ve=dv[Math.min(2,Me)],Rt=Me>=3?1:Ee/Ve;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${v_[de]}"/></svg><div><b>${xe.name}</b><small>${Pa?xe.how:xe.key}</small><span class="st" style="--p:${Rt}">${Me>=3?`${Ee} #, padronanza completa`:`${Ee} su ${Ve} #`}<i>${"\u2605".repeat(Me)}${"\u2606".repeat(3-Me)}</i></span></div></div>`}).join(""),ne("tot").innerHTML=n.runs?`Record <b>${Ci(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Ci(n.total)}</b>`:""}ne("tour").onclick=async()=>{if(N)return;N=!0;let k=ne("tour"),te=k.textContent;k.disabled=!0,k.textContent="Apro le porte\u2026",await new Promise(me=>setTimeout(me,30));try{un(),await l()}catch(me){console.error(me),k.textContent="Non si carica, riprova",k.disabled=!1,N=!1;return}k.textContent=te,k.disabled=!1,N=!1},ne("go").onclick=e,ne("resume").onclick=t,ne("esc").onclick=i,ne("vol").value=n.vol,ne("vol").oninput=k=>r(+k.target.value);for(let[k,te]of Object.entries(a))ne(k).onclick=me=>{me.currentTarget.textContent=te()};let[I,A]=qn.c;ne("logo").innerHTML=`<svg viewBox="${qn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${qn.word}"/><g clip-path="url(#lc)"><path d="${qn.cut}"/></g><path d="${qn.leg}"/></g><path class="x" d="${qn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${qn.ball}"/></svg>`;let z=ne("logo"),G=z.querySelector(".w"),X=z.querySelector("rect"),le=G.children[1],pe=G.children[2],ue=z.querySelector(".x"),ce=z.querySelector("circle"),Se=z.querySelector(".b"),Ce=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[I,A]],Te=.72,He=k=>{let te=ps(k,0,.99999)*(Ce.length-1),me=Math.floor(te),de=te-me,xe=Ee=>Ce[ps(Ee,0,Ce.length-1)];return[0,1].map(Ee=>{let Me=xe(me-1)[Ee],Ve=xe(me)[Ee],Rt=xe(me+1)[Ee],lt=xe(me+2)[Ee];return .5*(2*Ve+(Rt-Me)*de+(2*Me-5*Ve+4*Rt-lt)*de*de+(3*Ve-Me-3*Rt+lt)*de*de*de)})};function Oe(k){let te=k<Te,me=ps(k/Te,0,1),de=1/(1+11*(1-me)),xe=((de-1/12)/(11/12))**.62,[Ee,Me]=te?He(xe):[I,A],Ve=k-Te,Rt=(Hn,sa)=>te?0:Math.exp(-Ve*sa)*Math.sin(Ve*Hn),lt=58*Rt(19,5.6),tn=te?0:.15*Math.exp(-Ve*7)*Math.cos(Ve*19),Vt=Rt(23,6.5);Se.setAttribute("transform",`translate(${Ee+.31*lt} ${Me+.95*lt}) rotate(70) scale(${de*(1-tn)} ${de*(1+tn*.7)}) rotate(${-70+(te?-560*(1-xe):0)}) translate(${-I} ${-A})`),ce.setAttribute("transform",`translate(${Ee} ${Me}) scale(${de})`),ce.style.display=te?"":"none",pe.style.display=te?"":"none",X.setAttribute("x",te?Ee:1600),le.style.display=te?"":"none",G.setAttribute("transform",`translate(${22*Vt} ${15*Vt})`);let Ut=ps(Ve/.13,0,1),Gt=(1-Ut)**2;return ue.style.opacity=te?0:Math.min(1,Ut*4),ue.setAttribute("transform",`translate(${70*Gt+.31*lt*.35} ${-250*Gt+.95*lt*.35})`),k<Te+1.15}let Fe=matchMedia("(prefers-reduced-motion: reduce)").matches,Ae=0;function ke(k=.26){let te=++Ae;return new Promise(me=>{if(Fe){Oe(9),me();return}let de=-k,xe=0;Oe(0);let Ee=Me=>{if(te!==Ae){me();return}de+=xe?Math.min(1/30,(Me-xe)/1e3):0,xe=Me,Oe(Math.max(0,de))?requestAnimationFrame(Ee):(Oe(9),me())};requestAnimationFrame(Ee)})}let Qe=ne("intro"),Ot=Qe.firstElementChild,wn=z.firstElementChild,kt=!0,Tn=ne("av");Oe(0),wn.style.opacity=0,Ot.append(wn),ie.busy=!1;let $n=()=>new Promise(requestAnimationFrame),K=k=>new Promise(te=>setTimeout(te,k));function un(){kt&&(kt=!1,ie.busy=!1,Ae++,Oe(9),wn.style.opacity="",z.append(wn),Qe.remove())}ie.intro=async()=>{let k=0,te=performance.now(),me=te;for(;k<4&&te-me<4e3;){let Me=await $n();k=Me-te<70?k+1:0,te=Me}let de=performance.now()-(window.avvioT||0);if(await K(Fe?0:Math.max(620,1500-de)),!kt||(Qe.classList.add("on","via"),await K(Fe?0:430),!kt)||(wn.style.opacity="",Tn?.remove(),ie.busy=!0,await ke(.05),!kt)||(await K(Fe?500:380),!kt))return;let xe=Ot.getBoundingClientRect(),Ee=z.getBoundingClientRect();Qe.classList.add("up"),Fe||await Ot.animate([{transform:"none"},{transform:`translate(${Ee.left-xe.left}px,${Ee.top-xe.top}px) scale(${Ee.width/xe.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),un()};for(let k of["pointerdown","keydown"])addEventListener(k,te=>{kt&&Qe.classList.contains("on")&&(te.stopImmediatePropagation(),te.preventDefault(),un())},!0);let vi=0;ne("logo").addEventListener("pointerdown",()=>{vi=setTimeout(()=>{n.cat=on.length-1,s(),M()},3e3)});for(let k of["pointerup","pointerleave","pointercancel"])ne("logo").addEventListener(k,()=>clearTimeout(vi));return ie.logoAt=Oe,M(),ie}async function Mv(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},p=async g=>{let y=[],x=[],S=+location.hash.split("=")[1]||6;for(let L=0;L<(S<6?1:4);L++)for(let w of L&1?[1,0]:[0,1]){n.relief(w),d(g);for(let U=0;U<S;U++)(w?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],f=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await p(n.playStep);n.stop(),await n.visit(g);let S=await p(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=f()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(S[0]).padStart(8)+m(S[1]).padStart(10)),l.textContent=f()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var bv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),__=bv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",M_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",cf=bv||location.hostname==="sites.smartlabdesign.it",Sv=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>M_[n%32]).join(""),wv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,Tv=n=>location.href.split("#")[0]+"#sfida-"+n;function Av(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${__}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(l=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var b_=n=>document.getElementById(n),it=(n=0,e=0,t=0)=>new D(n,e,t),pr=9.81,oc=1.78,S_=1.66,jn=7.5,Gn=new ru({antialias:!0,powerPreference:"high-performance"});Gn.outputColorSpace=ln;Gn.toneMapping=Vh;Gn.toneMappingExposure=1.05;Gn.shadowMap.enabled=!0;Gn.shadowMap.type=Lh;document.body.prepend(Gn.domElement);var Dt=new _a;Dt.background=new We("#3a4048");Dt.fog=new dl("#a9a59c",20,90);var rn=new An(70,1,.03,160);rn.position.set(0,S_,0);rn.rotation.order="YXZ";Dt.add(rn);var or=!0,qe=Fg(Gn,Dt,rn),Fo=()=>qe.resize(or),lr=n=>qe.render(n);addEventListener("resize",Fo);Fo();var Iu=n=>(n.layers.enable(1),Dt.add(n),n);function fc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new pl(r);return i&&(a.colorSpace=ln),a.anisotropy=8,a}var Ev=7,ea=()=>(Ev=Ev*16807%2147483647)/2147483647;{let n=new _a;n.background=new We("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new $e(new Kt(a,s),new yi({color:new We(l).multiplyScalar(o),side:Ft}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Dt.environment=new os(Gn).fromScene(n,.03).texture,Dt.environmentIntensity=.62}Iu(new Al("#dfe8ff","#6b4a30",.75));var Xn=new Qa("#fff3e2",2.3);Xn.position.set(-3.5,9,-1);Xn.target.position.set(0,0,-3.6);Xn.castShadow=!0;Xn.shadow.mapSize.set(2048,2048);Xn.shadow.bias=-4e-4;Xn.shadow.normalBias=.02;Object.assign(Xn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});Xn.shadow.radius=4;Iu(Xn);Dt.add(Xn.target);var Do=new Qa("#ffdcae",1.5);Do.position.set(-9,8,-10);Iu(Do);var zo=new Qa("#fff4e6",1.25);zo.position.set(2,4,6);zo.target.position.set(0,1,-6);Iu(zo);Dt.add(zo.target);var Du=new fn;Dt.add(Du);var lc=kg(Du,fc,ea),dr=Wg(Dt,fc),Yn=Og(Dt,fc),en=Yg(Dt,dr.pano),Ao={},yu={};function Jv(n){for(let a in Ao)a!=="palestra"&&a!==n&&(yu[a].dispose(),delete Ao[a],delete yu[a]);if(Ao[n])return Ao[n];let e=[];Dt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Dt;)s=s.parent;s!==Du&&s!==dr.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new $s(256,{type:ti}),i=new Ys(.1,120,t);i.position.set(0,1.7,-3.5),Dt.add(i),i.update(Gn,Dt),Dt.remove(i);let r=new os(Gn);yu[n]=r.fromCubemap(t.texture),Ao[n]=yu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Ao[n]}var cr="palestra",wf=!1;async function Bo(n){en.free(n);let e=Hg[n]?n:null,t=e?await dr.load(e,Gn):null;cr=e||"palestra",Du.visible=!e,dr.group.visible=!!e,qe.place(t),Yn.black=e==="fiume",Xn.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),Xn.color.set(e==="arena"?"#fff1dc":e?"#fff8ee":"#fff3e2"),Xn.intensity=e?1.75:2.3,Do.intensity=e?1.15:1.5,Do.color.set(e==="arena"?"#8ea8ff":e?"#fff0dc":"#ffdcae"),zo.intensity=e?.95:1.25,t?.sole&&(Xn.position.set(t.sole[0]*10.5,t.sole[1]*10.5,t.sole[2]*10.5-3.6),Xn.color.set(t.lsole),Xn.intensity=t.isole,Do.color.set(t.lrim),Do.intensity=t.irim,zo.intensity=t.ifill),wf=t?.floor==="sand",Yn.beach=t?.rete||null,Et.sand=wf?cr==="cervia"?"mare":"brezza":null,Dt.environment=Jv(cr),Dt.environmentIntensity=e?1.1:1.25;{let i=t?.box;Et.space=t?.eco===0?null:t?.eco||(i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null)}}Dt.environment=Jv("palestra");Dt.environmentIntensity=1.25;var Kv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},It=.105,Re=new $e(new Oi(It,24,16),new bt({color:"#e8a623",roughness:.46})),wu=null;async function cc(n="v200w"){if(n===wu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=38`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Xt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return br(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=ln),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new ot;h.setAttribute("position",new et(a("pos",Float32Array),3)),h.setAttribute("normal",new et(a("nor",Float32Array),3)),h.setAttribute("uv",new et(a("uv",Float32Array),2)),h.setIndex(new et(a("idx",Uint16Array),1));let u=wu&&[Re.geometry,Re.material];wu=n,Re.geometry=h,Re.material=Kv(new bt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new ye(1.5,-1.5):new ye(1,-1),roughness:1,envMapIntensity:1}));let d=new ot;d.setAttribute("position",new et(a("gp",Float32Array),3)),d.setAttribute("color",new et(a("gc",Float32Array),3)),d.setIndex(new et(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Cu)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Re.castShadow=!0;Dt.add(Re);var Cr={v:0,dir:it(0,0,1)},Cv=new De,hf=new De,Rv=new rt;Re.matrixAutoUpdate=!1;function Qv(){if(Re.updateMatrix(),Cr.v>.004){Rv.setFromUnitVectors(it(0,0,1),Cr.dir);let n=Cr.v;hf.makeRotationFromQuaternion(Rv),Cv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(hf).multiply(hf.clone().invert());let e=Re.position.clone();Re.matrix.setPosition(0,0,0).premultiply(Cv).setPosition(e.x,e.y,e.z)}}var w_=new Oi(It,22,14),Cu=Array.from({length:16},(n,e)=>{let t=new $e(w_,Re.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Dt.add(t),t}),Tu=it();function T_(n){let e=or&&n>9.5&&Pe==="play"&&Ct<=0&&gi<=0;Cu.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Cu.length;t.position.copy(Re.position).addScaledVector(Tu,-r*Math.min(.046-.016*na,nt)),t.quaternion.copy(Re.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*na)*Math.min(1,(n-9.5)/3)})}var hc=new $e(new Kt(.5,.5),new yi({map:fc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));hc.rotation.x=-Math.PI/2;Dt.add(hc);var Ms=new fn;Ms.position.set(0,0,-jn);Dt.add(Ms);var Mt=null,mt=null,bs=new fn;bs.rotation.y=Math.PI;Dt.add(bs);async function A_(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new Ka,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=38").then(Sc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=ln,l.anisotropy=8;Mt=new kl(Ms,t,oc),Ms.updateMatrixWorld(!0),mt=new kl(bs,t,oc,{lu:_s,lf:Ru,half:.18}),bs.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new bt({map:r,roughness:.62}),"skin"),s(new bt({map:a,roughness:.82,side:Ft}),"cloth"),s(new bt({map:a,roughness:.76,side:Ft}),"cloth"),new bt({color:"#ecebe6",roughness:.5}),new bt({color:"#131c3c",roughness:.9})];o.forEach(Kv),t.groups.forEach((l,c)=>{let h=new ot,u=l.count,d=(L,w)=>new et(new Float32Array(i,l[L],u*w),w);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new et(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new et(new Uint32Array(i,l.idx,l.ni),1));let p=new Hr(h,o[c]);p.bind(Mt.skeleton,new De),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Mt.root.add(p);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=v?l.ni:u,g=[],y=L=>{let w=m[L*4];return w>=3&&w<=13};for(let L=0;L<f;L+=3){let w=v?v[L]:L,U=v?v[L+1]:L+1,_=v?v[L+2]:L+2;!y(w)&&!y(U)&&!y(_)&&g.push(w,U,_)}let x=h.clone();x.setIndex(g);let S=new Hr(x,o[c]);S.bind(mt.skeleton,new De),S.castShadow=!0,S.receiveShadow=!0,S.frustumCulled=!1,mt.root.add(S),S.material=o[c].clone(),S.material.colorWrite=S.material.depthWrite=!1})}var Uu=new fn;Dt.add(Uu);var Lv=it(0,1,0),E_=it(1,0,0),_s=.296,Ru=.258,xu=new rt,Oo=[];function C_(n){let i=.636-(_s+Ru),r=s=>s>=.636?s-i:s>=.334?_s+(s-.334)*Ru/(.636-.334):s*_s/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function R_(){let n=C_(await Eg(new URL("./arm/",location.href).href)),e=fc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=ea()*i,o=r*(.25+ea()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+ea()*.7})`,t.lineWidth=1+ea()*3.2;let c=l*2.1-26,h=50+ea()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${ea()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(ea()*i,ea()*r,1,3)},!0);for(let t of[-1,1]){let i=new Bn,r=new Bn,a=new Bn;i.add(r),r.position.y=_s,r.add(a),a.position.y=Ru;let s={vmA:{value:new ye},vmP:{value:new D(1,.5,1)},vmR:{value:new Ye},vmE:{value:it()},vmS:{value:it()},vmC:{value:.72}},o=qe.viewmodel(Lg(n),s),l=new Hr(Rg(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Uu.add(l),l.add(i);let c=Cg(a),h=Pg(n,t,i,r,a,l,c),u=L_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new ye(y,g)),p=new $a(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),S=m.getZ(g),L=Math.atan2(S,y),w=1+.03*Math.sin(5*L+x*38)*Tt(x,-.03,.12)+.018*Math.sin(9*L-x*60)*Tt(x,-.02,.1);m.setXYZ(g,y*w,x,S*w*.96)}p.computeVertexNormals();let v=qe.viewmodel(new bt({map:e,roughness:.82,side:Ft}),s,!0),f=new $e(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Oo.push({sign:t,meshes:[l,f],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:it(),elbow:it(),wrist:it(),tip:it()})}qe.rig=Oo}function Tt(n,e,t){return jt.smoothstep(n,e,t)}function L_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Bn,s=[0,1,2].map(()=>new Bn);a.position.y=_s,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-_s)/.085,x=Tt(-y,0,1),S=Tt(y,0,1),L=0;for(;L<2&&g>m[L+1];)L++;let w=Tt(g,m[L],m[L+1]),U=[[0,x],[r,1-x-S],[v[L],S*(1-w)],[v[L+1],S*w]];d.setXYZW(f,...U.map(_=>_[0])),p.setXYZW(f,...U.map(_=>_[1]))}return n.bind(new vr(l,c),new De),{mid:a,tw:s}}var mc=new $e(new Oi(.115,20,14),new yi({colorWrite:!1,depthWrite:!1}));mc.castShadow=!0;mc.scale.set(.85,1.15,1);Dt.add(mc);var nc=0,nr=it(),si=n=>n.set(-n.x,n.y,-n.z);function P_(n,e){let t=new Cn().setFromQuaternion(n.W[2],"YXZ");return si(e.set(0,(.094-.034*nc)*oc,(.07+.034*nc)*oc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var gs=it(),Eo=it(),Co=it(),_u=it(),Pv=it(),$l=it(),Ia=it(),Kr=it(),Zl=new rt,Iv=new rt,Dv=new De,uf=new rt,Mu=new rt,I_=it();function D_(){let n=mt.side.L.arm,e=mt.side.R.arm;for(let t of Oo){let i=t.sign<0?n:e;Co.copy(i.shoulder),gs.copy(i.elbow),Eo.copy(i.wrist),i.jolt&&(gs.y+=i.jolt*.55,Eo.y+=i.jolt),si(Co),si(gs),si(Eo),Co.y+=ai,gs.y+=ai,Eo.y+=ai,t.shoulder.copy(Co),t.elbow.copy(gs),t.wrist.copy(Eo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),si(t.tip),t.tip.y+=ai,Ia.copy(i.g),Kr.copy(i.n).negate(),si(Ia),si(Kr),Kr.addScaledVector(Ia,-Kr.dot(Ia)).normalize(),$l.crossVectors(Ia,Kr),Zl.setFromRotationMatrix(Dv.makeBasis($l,Ia,Kr)),_u.subVectors(Eo,gs).normalize(),Pv.subVectors(gs,Co).normalize(),Ia.copy(Lv).applyQuaternion(Zl),Iv.setFromUnitVectors(Ia,_u).multiply(Zl),t.arc.update(_u,Zl),Kr.copy(i.h),si(Kr);let r=(s,o)=>($l.crossVectors(Kr,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(Dv.makeBasis($l,s,I_.crossVectors($l,s))));r(Pv,uf),r(_u,Mu),t.clavicle.position.copy(Co),t.clavicle.quaternion.copy(uf),t.hinge.quaternion.copy(uf).invert().multiply(Mu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),xu.copy(Mu).invert().multiply(Iv);let a=2*Math.atan2(xu.y,xu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(Lv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Mu).invert().multiply(Zl);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(xu.setFromAxisAngle(E_,-o*(c?1:.55))))}}}var Bf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],U_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],Ze=Bf,ve=null,ko=n=>{let e=Ze[n].who;do n=(n+1)%6;while(Ze[n].who!==e);return n},Tf=1,Af=0,ic=.07,Pe="menu",Xe=0,nt=0,Be=1.5,vn=it(),Yt=it(),ft=it(),gn=!1,Oa=0,Of=0;var uc=0,ys=0,li=0,N_=0,df=0,pf=0,Ct=0,xn=0,yn=0,Dn=0,In=0,gi=0,tc=0,Ef=0,Pi=0,kf=0,rc=0,Cf=0,vs=9,Vf=it(),Gf=it(),rr=null,oi=null,Rf=0,Qt={act:"set",t:9,id:"h0"},xt={act:"dig",t:9,id:"m0"},Uo=()=>mt.mover,Ke=fv();Ke.tre??=!0;var Je=vu(Ke.sel),Gi="drive",hr="drive",gc=1,Vo=1,na=0,Lf=0,xs=null,Er=null,Rr=!1,Wt=it(0,-pr,0),Hf=()=>av(Je.cat),F_=()=>jt.lerp(1.3,.72,Hf()),Pf=()=>Math.min(1,Je.rally/45),z_=(n,e)=>e?(n==="set"?.2:.13)*jt.lerp(1,.78,Math.max(Hf(),Pf()*.7))*(1-.38*Math.min(1,Je.rally/80)):(n==="set"?.078:.058)*F_()*(1-.28*Pf()),Li=.415,Go=.5*pr*Li*Li,Uv=n=>Math.abs(n)<Li?Go*(1-(n/Li)**2):0,e1=0,ai=0,ta=0,an=null,Ii=null,Pt=0,Nv=(n,e,t)=>Pt?Math.max(n.act==="spike"?Uv(n.t):0,e==="spike"&&t<Li?Uv(t):0):0,Fv=(n,e,t,i)=>{if(!Pt)return n;let r=t==="spike"?Tt(i,Li+.42,Li+.16)*Tt(i,Li-.1,Li+.1):0,a=e.act==="spike"?Tt(e.t,Li-.04,Li+.07)*Tt(e.t,Li+.42,Li+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},t1=()=>{if(Pt<2||Re.position.z>Ca)return!1;let n=rn.position,e=(Ca-n.z)/(Re.position.z-n.z);return n.y+(Re.position.y-n.y)*e<us},Nu=()=>{let n=(Ca-vn.z)/ft.z;return n>0&&n<Be?{k:n,h:vn.y+ft.y*n+.5*Wt.y*n*n-us-It}:null},No=(n,e)=>z_(n,e)*(Pt>1&&n==="dig"?1.35:1)*(ve?n==="dig"?ve.hard?.62:1:ve.q:1);function Lu(n,e){let t=Nu();if(!t||!e&&t.h>=n)return;let i=n-t.h;Wt.y-=2*i/(t.k*(Be-t.k)),ft.copy(Yt).sub(vn).divideScalar(Be).addScaledVector(Wt,-.5*Be)}function vc(n,e){n.act=e,n.t=0,n.id="c"+ ++Rf,(!ve||n===xt)&&O_(n===xt?"me":"him")}var ar=(n,e)=>n+Math.random()*(e-n),_n=jt.clamp,B_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Wf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],Fu=Wf[0],Vn={me:[0,0],him:[0,0]},ci=[0,0],Au=9;function O_(n){let[e,t,i]=Fu[n],r=Vn[n];if(!(n==="me"&&Au<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=ar(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Ba=()=>{let n=Math.max(3,jn-yn-In);Mt.faceT=Math.atan2(-Dn-xn,n),mt.faceT=Math.atan2(-xn-Dn,n)};function k_(n){Au+=n;let e=Pe==="play"&&Ze[Xe].who==="me",t=Pe==="play"&&Ze[Xe].who==="him",i=1-Math.exp(-n*4.5);if(ci[0]||ci[1]){Au=0;let[r,a,s]=Fu.me,o=Vn.me;o[0]=_n(o[0]-ci[0]*2.1*n,-r,r),o[1]=_n(o[1]+ci[1]*2.1*n,a,s)}!e&&(xt.t>(Pt&&xt.act==="spike"?.46:.28)||Au<.1)&&(Dn+=(Vn.me[0]-Dn)*i,In+=(Vn.me[1]-In)*i),!t&&Qt.t>(Pt&&Qt.act==="spike"?.46:.28)&&Pe==="play"&&(xn+=(Vn.him[0]-xn)*i,yn+=(Vn.him[1]-yn)*i),Ba()}function bu(n,e,t,i){let[r,a,s]=B_[n];return[e+ar(-r,r)*i,t+ar(a,s)*i]}function n1(n,e,t=1){Xe=n,nt=0,gn=!1,Mn=null,an=null;let i=Ze[n],r=Math.min(1,Oa/18),a=.7+.3*r;Be=jt.lerp(i.T,i.min,r)*t,vn.copy(e);let s=ve?.free;ve&&(ve.free=!1),s&&i.act==="dig"&&(Be=1.45);let o=i.act==="dig"&&!s?i.who==="him"?Gi:hr:null,l=o&&Mi[o],c=o==="cut"?i.who==="him"?gc:Vo:0;if(i.who==="me"?(l&&(In=_n(In+l.near,-1.6,1.7),Dn=_n(Dn+c*.62,-2.2,2.2)),[Dn,In]=i.act==="dig"?bu("dig",Dn,In,a):bu(i.act,...Vn.me,a),Pt&&(i.act==="spike"?(In=ar(1.95,2.2),Dn*=.75):i.act==="set"&&(In+=.45)),Ba(),oi={act:i.act,p:mt.predict(i.act,Dn,In,It),r:It},Yt.copy(si(oi.p.clone())),Pt&&i.act==="spike"&&(Yt.y+=Go)):([xn,yn]=i.act==="dig"?bu("dig",xn,yn,a):bu(i.act,...Vn.him,a),l&&(xn=_n(xn+(c?c*.95:uc*.55),-2.4,2.4),yn=_n(yn+l.near,-1.8,1.8),uc=0),Pt&&(i.act==="spike"?(yn=ar(1.8,2.1),xn*=.75):i.act==="set"&&(yn+=.45)),Ba(),Yt.copy(Mt.predict(i.act,xn,yn,It)),rr={act:i.act,p:Yt.clone(),r:It},Yt.z-=jn,Pt&&i.act==="spike"&&(Yt.y+=Go),Ii&&Yt.set(_n(xn+Ii.s*ar(1,1.5),-4.2,4.2),It,Math.min(-8.2,-jn+yn-ar(.1,.9)))),o&&(Be*=_n(Math.hypot(Yt.x-vn.x,Yt.z-vn.z)/6.4,.85,1.3)*(i.who==="me"?jt.lerp(1.12,.84,Hf())*(1-.1*Pf()):1)/(l.speed||1)),o&&i.who==="him"&&Af&&(Be=Math.hypot(Yt.x-vn.x,Yt.z-vn.z)/(Af*(l.speed||1))),l?.time&&(Be=l.time*ar(.96,1.06)),ve&&o&&(Be=Math.max(.4,Be)),Wt.set(0,-pr,0),l?(Wt.y*=1+l.dip,Wt.x=c*l.side,Fa=l.spin,ia.set(-Math.sign(vn.z-Yt.z||1),0,0),c&&ia.set(ia.x*.55,-c*Math.sign(vn.z-Yt.z||1),0).normalize()):ia.set(1,.2,0).normalize(),ft.copy(Yt).sub(vn).divideScalar(Be).addScaledVector(Wt,-.5*Be),Pt&&i.act==="dig"&&i.who==="me"&&(Lu(.05),Je.cat>1&&Math.random()<.05)){Lu(-.02,!0);let h=Nu();h&&(an={k:h.k,kind:"tape",his:!0})}kf=Pi,Pi=Math.round(ft.length()*3.6),i.who==="me"&&o&&!l.time&&Bt.rush(Be),!ve&&i.who==="him"&&i.act==="spike"&&(hr=sv(on[Je.cat].pool),Vo=Math.random()<.5?-1:1),Ie.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&hr!=="drive"&&Je.cat<4&&Pt<2?Mi[hr].name:"")}function zv(n){let e=Be-nt+(Ct>0?Ct:0),t=Xe;for(;Ze[t].who!==n;)t=(t+1)%6,e+=jt.lerp(Ze[t].T,Ze[t].min,Math.min(1,Oa/18));return[Ze[t].act,e]}function qf(n,e,t){if(n!=="set"){n1((Xe+1)%6,Re.position.clone(),t),Cr.v=n==="spike"?.24:.13,Cr.dir.copy(ft).normalize();return}Ct=ic,Tf=t,Vf.copy(Re.position),Gf.copy(Re.position).add(it(0,.085,e==="me"?-.045:.045))}function i1(n,e){return e.copy(vn).addScaledVector(ft,n).addScaledVector(Wt,.5*n*n)}function V_(){Pt=Ke.mode,Yn.mode=Pt,Fu=Wf[Pt?1:0],mt.run=Mt.run=Pt>0,Ii=an=null,Oa=0,Je=vu(Ke.sel,Pt,cr),Ie.play(Je),Vn.me=[0,Pt?-.4:0],Vn.him=[0,Pt?-.4:0],Dn=In=0,Pe="dead",li=.45,r1()}var sr=it();function r1(){if(ve){Z_();return}Xe=5,nt=0,Be=1,Ct=0,gn=!1,[xn,yn]=Vn.him,Ba(),rr={act:"set",p:Mt.predict("set",xn,yn,It),r:It},sr.copy(rr.p),sr.z-=jn,Mt.mover.cut(Qt.act,Qt.t,"set",1),Ie.cue("")}var G_=.8,Mn=null,dc=!1,Na=0,Ua=0,Xf=()=>{if(Pe==="play"&&Ze[Xe].who==="me"&&Ze[Xe].act!=="spike"){Yf(.5);return}dc=!0,Na=0},aa=()=>{dc=!1,Na=0};function jf(){if(!dc)return;let n=Na;if(aa(),Ze[Xe].act==="spike"){let e=pM();Yf(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function Yf(n=.65,e="drive",t=1){if(Pe!=="play"||gn||Mn||Ct>0)return;let i=Ze[Xe];if(i.who!=="me")return;let r=nt-Be;if(r<-.45)return;let a=Math.abs(r)<=No(i.act,1);if(Gi=e,gc=t,!a){gn=!0,Ie.miss(r<0?"Troppo presto":"Troppo tardi"),Bt.swing(),ft.set((Math.random()-.5)*2,r<0?-1:1,-1.2),vn.copy(Re.position),$f();return}if(r<-.01){Mn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}a1(n,r)}function a1(n,e){let t=Ze[Xe],i=Math.abs(e),r=No(t.act,0),a=i<=r,s=a?"#":i<=r+(No(t.act,1)-r)*.6?"+":"-",o=lM(),l=Mi[Gi];gn=!0,Mn=null,N_=a?1:0,ve?(Jf(),ve.q={"#":1,"+":.88,"-":.74}[s]):Oa++,oi={act:t.act,p:si(Re.position.clone()),r:It},oi.p.y-=ai,vc(xt,t.act),Uo().cut(xt.act,0,Ze[ko(Xe)].act,2),Uo().off.fill(0,19),t.act!=="spike"&&Uo().off.fill(0,9),ac=1,mt.snap=!0,xs=t.act==="spike"?Gi:null,Bt.hit(xs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?_n(Pi/60,.3,1):xs==="tip"?.3:xs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Ii=Pt&&t.act==="spike"&&a&&(["drive","topspin"].includes(Gi)&&n>=.9&&c||Gi==="cut"&&n>=.6&&c||l.time&&Je.fast&&["drive","topspin"].includes(Je.last.at(-2)))?{s:Gi==="cut"?oM():Math.random()<.5?-1:1}:null,ve&&(ve.kill=!!Ii,Ii=null),qf(t.act,"me",t.act==="spike"?(Af=jt.lerp(8.2,18.2,n)*(a?1:.93),1):jt.lerp(.84,1.26,n)),Pt&&t.act==="spike"){let d=Nu();if(d){let p=e1=d.h+(a?.12:-.04-.24*_n((i-r)/(No(t.act,1)-r),0,1));p<-.13&&!Ii?an={k:d.k,kind:"net"}:p<0&&!Ii?(Lu(-.02,!0),an={k:d.k,kind:"tape"}):Lu(.03)}}if(t.act==="spike"){let d=l.time?0:n;Ov(l.time?.16:jt.lerp(.32,1.15,d)*(a?1:.8),"spike",Tt(d,.22,1)*(a?1:.85))}else t.act==="dig"?Ov((a?1:.78)*jt.lerp(.6,1.05,n)*_n(o/42,.8,1.15),"dig",.8*Tt(o,38,64)):(cn.y.v+=.22,cn.pitch.v+=.35);if(ve&&(t.act==="set"?Ss({k:"c"}):c1(t.act)),an?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(ve){Je.tot[h][s]++,t.act==="spike"&&(Je.top=Math.max(Je.top,Pi)),a?Bt.note(Math.min(5,Je.hash++)):Je.hash=0,Ie.tap(Je,{skill:h,grade:s,clean:c,shot:Gi,kmh:t.act==="spike"?Pi:t.act==="dig"?o:0,early:e<0});return}let u=lv(Je,{skill:h,grade:s,clean:c,shot:Gi,p:n,kmh:Pi,caught:o,his:hr});Of=Je.pts,a&&Bt.note(Je.hash-1),u.zoneOn&&(Et.zone=!0,Lf=0),u.zoneOff&&(Et.zone=!1),Ie.touch(Je,u,{skill:h,grade:s,clean:c,shot:Gi,kmh:t.act==="spike"?Pi:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Eu=[{x:0,v:0},{x:0,v:0}],Qr=new ye,Bv=it(),If=it(),ff=it(),s1=it(),o1=0,Da=0,l1=!1,Df=9;function Ov(n,e,t=0){let i=e==="spike";gi=(i?.085:.075)*n,rc=(i?.2:.17)*n,Ef=(i?1.75:1.35)*n,tc=(i?1.9:1.1)*n,Cf=(i?1:.8)*n,vs=0,If.copy(Re.position),s1.copy(ft),Df=0,l1=i,Da=t,o1=i?t**2.4:.45*t**2,Cr.v=(i?.4:.34)*n,i?(cn.pitch.v-=6.4*n,cn.roll.v+=3.2*n,cn.yaw.v+=2.9*n,cn.y.v-=1.3*n,cn.z.v-=1.8*n,Eu[1].v+=5*n):(cn.y.v-=2.9*n,cn.pitch.v-=4.2*n,cn.roll.v+=ar(-1.6,1.6),cn.z.v+=2.1*n,Eu[0].v-=6.5*n,Eu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function $f(n){if(ve){$_(n||{spike:"A",set:"E",dig:"D"}[Ze[Xe].act]);return}Ii=an=null,Pe="dead",li=-.75,Ct=0,Oa=0,Wt.set(0,-pr,0),Et.zone=!1;let e=hv(Je,n||{spike:"A",set:"E",dig:"D"}[Ze[Xe].act]);Ie.cue(""),Ie.ground(Je),e||(Zf=!0)}function H_(){Ii=null,Pe="dead",li=-.95,Ct=0,ft.addScaledVector(Wt,nt),ft.y=-ft.y*.55,ft.x*=.7,ft.z*=.7,Wt.set(0,-pr,0),Bt.bounce(1),Bt.crowd(1);let n=cv(Je);Of=Je.pts,Ie.cue(""),Ie.point(Je,n)}function W_(){let n=an;if(an=null,i1(n.k,Re.position),ve&&n.kind==="net"&&Ze[(Xe+5)%6].who==="him"){ft.set(ft.x*.1,-.4,-.55),Re.position.z=Ca-It*1.1,Re.position.y=Math.min(Re.position.y,us-.12),Yn.hit(Re.position,.34),Bt.net(1),Pe="dead",li=-99,Wt.set(0,-pr,0);return}if(n.kind==="net"){ft.set(ft.x*.1,-.4,(Re.position.z>Ca,1*.55)),Re.position.z=Ca+It*1.1,Re.position.y=Math.min(Re.position.y,us-.12),Yn.hit(Re.position,.34),Bt.net(1),Ie.miss("In rete"),$f("A");return}Yn.hit(Re.position,.13),Bt.net(.45),Ie.tape(),vn.copy(Re.position),vn.y=Math.max(vn.y,us+It),nt=0,Be=n.d||ar(.72,.86),ve&&Ze[Xe].who==="him"&&Kf(Be+ve.w.rtt),Wt.set(0,-pr,0),ft.copy(Yt).sub(vn).divideScalar(Be).addScaledVector(Wt,-.5*Be),Fa*=.3,Pi=Math.round(ft.length()*3.6)}var Zf=!1,Wi=()=>performance.now()/1e3,Ar=n=>Math.round(n*1e3)/1e3,Un=null,Lr=null,pc=!1,Ho=!1,Jl=null,mf=!1,Ss=n=>Un?.tx({n:ve?.n,...n}),kv=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),bi=()=>{let n=Lr?.seat||0;return[kv(Lr?.names[n])||"Tu",kv(Lr?.names[1-n])||"Avversario"]},Su=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),q_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&Su(n.a,2,3)&&Su(n.c,3,900)&&Su(n.e,4,60)&&Su(n.w,2,3)&&(!n.shot||Object.hasOwn(Mi,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Jf=()=>{Je.rally++,Je.bestRally=Math.max(Je.bestRally,Je.rally),Oa=Je.rally/2};function c1(n){let e=Ze[Xe],t=e.who==="me",i=t?[Dn,In]:[xn,yn],r=Math.max(0,rc),a=t?Math.max(0,gi)*.97+.68*(r>.17?r-.085:r*r/.34):0;an?.kind==="tape"&&(an.d=ar(.72,.86)),Ss({k:"h",act:n,i:(Xe+3)%6,d:Ar(Be),l:Ar(a),a:i.map(Ar),c:[-Wt.x,Wt.y,-Wt.z].map(Ar),e:[Ar(Fa),-Ar(ia.x),Ar(ia.y),-Ar(ia.z)],shot:n==="spike"?Gi:0,cut:-gc,w:Vn.me.map(Ar),net:an?{k:Ar(an.k),kind:an.kind,d:an.d}:0,hard:n==="spike"&&ve.kill?1:0}),t||Kf(Be+ve.w.rtt)}function X_(n,e){let t=Be-nt;ve.rx.length&&!ve.visto&&(ve.visto=!0,ve.media+=(_n(Wi()-ve.nom,-.04,.16)-ve.media)*.3,ve.due=Math.min(ve.due,Wi()+Math.max(.03,t/1.5)));let i=ve.due-Wi();return gi>0?nt+e:i<=n?Math.min(Be,nt+n*1.7):Math.min(Be,nt+_n(t*n/i,e*.4,n*1.7))}function Kf(n){ve.nom=Wi()+n,ve.due=ve.nom+_n(ve.media+.02,0,.13),ve.visto=!1,ve.asked=0}function Vv(n,e){Pe="play",Jf(),vc(Qt,n),Mt.mover.cut(n,0,Ze[ko(Xe)].act,2),Er=n==="spike"?e:null,Bt.hit(Er==="tip"?"set":n,Er==="roll"?.45:Er==="cut"?.75:.92,!1)}function j_(n){Xe=n.i,nt=0,gn=!1,Mn=null,Ct=0,ve.hard=!!n.hard,Ze[Xe].act==="dig"&&(ve.q=1);let e=Ze[Xe];Be=n.d,vn.copy(Re.position),[Vn.him[0],Vn.him[1]]=n.w,n.shot&&(hr=n.shot,Vo=n.cut),e.who==="me"?([Dn,In]=n.a,Ba(),oi={act:e.act,p:mt.predict(e.act,Dn,In,It),r:It},Yt.copy(si(oi.p.clone()))):([xn,yn]=n.a,Ba(),Yt.copy(Mt.predict(e.act,xn,yn,It)),rr={act:e.act,p:Yt.clone(),r:It},Yt.z-=jn,Kf(n.d+n.l)),Pt&&e.act==="spike"&&(Yt.y+=Go),Wt.set(...n.c),Fa=n.e[0],ia.set(n.e[1],n.e[2],n.e[3]),ft.copy(Yt).sub(vn).divideScalar(Be).addScaledVector(Wt,-.5*Be),an=n.net||null,kf=Pi,Pi=Math.round(ft.length()*3.6);let t=e.act==="dig"&&n.shot&&Mi[n.shot];e.who==="me"&&t&&!t.time&&Bt.rush(Be),n.act!=="set"&&(Cr.v=n.act==="spike"?.24:.13,Cr.dir.copy(ft).normalize()),Ie.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Pt<2?t.name:"")}function Y_(){for(;;){let n=ve.rx[0];if(!n)return;if(n.n!==ve.n){ve.rx.shift();continue}let e=Pe==="play"?Ze[Xe].who==="him"&&Ct<=0&&nt>=Be-1e-4:Pe==="dead"&&li>=.45&&ve.serve!==ve.seat&&nt>=Be-.02;if(n.k==="c"){if(!e)return;ve.rx.shift(),Vv("set"),Ct=ic,Vf.copy(Re.position),Gf.copy(Re.position).add(it(0,.085,.045))}else{if(n.act==="set"){if(!(Pe==="play"&&Ct>0&&Ct<=.001))return}else{if(!e)return;Vv(n.act,n.shot)}ve.rx.shift(),j_(n)}}}function $_(n){Pe="dead",li=-99,Ct=0,an=null,Mn=null,Wt.set(0,-pr,0),Je.tot[n]["="]++,Je.hash=0,aa(),Ss({k:"f",why:n}),Ie.cue("")}function Z_(){let n=ve.serve===ve.seat;Xe=ve.tre?n?0:3:n?2:5,nt=0,Be=1,Ct=0,gn=!0,an=Mn=null,ve.free=!0,ve.asked=0,ve.hard=!1,ve.q=1,Je.rally=0,Oa=0,n?([Dn,In]=Vn.me,Ba(),oi={act:"set",p:mt.predict("set",Dn,In,It),r:It},sr.copy(si(oi.p.clone())),Uo().cut(xt.act,xt.t,"set",1)):([xn,yn]=Vn.him,Ba(),rr={act:"set",p:Mt.predict("set",xn,yn,It),r:It},sr.copy(rr.p),sr.z-=jn,Mt.mover.cut(Qt.act,Qt.t,"set",1)),Ie.cue("")}function J_(){Pe="play",Re.position.copy(sr),Fa=2,Jf(),oi.p=si(Re.position.clone()),vc(xt,"set"),Uo().cut("set",0,Ze[ko(Xe)].act,2),xs=null,ac=1,Bt.hit("set",.5,!0),Ss({k:"c"}),qf("set","me",1)}function Uf(n){Ie.contro(null),Pe="dead",li=-1e9,Ct=0,an=Mn=null,ve.rx.length=0,aa(),Ie.cue(""),Ie.clear(),Ie.hold(n)}function h1(n){ve.n=n.n,ve.serve=n.serve,ve.score=n.score,ve.rx.length=0,ve.over=!1,Pe="dead",li=-1.25,ft.set(0,0,0),Wt.set(0,-pr,0),Ct=0,an=Mn=Ii=null,aa(),Ie.hold(""),Ie.score(ve),Ie.say("+",n.serve===ve.seat?"Batti tu":`Batte ${bi()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function K_(n){let e=Lr.cfg;Pt=e.mode,Yn.mode=Pt,Fu=Wf[Pt?1:0],mt.run=Mt.run=Pt>0,Ze=e.tre?U_:Bf,ve={w:Un,tre:e.tre,seat:Lr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},Un.active=!0,Je=vu(3,Pt,cr),Je.vs=!0,wo(),Et.live=!0,Et.vol=Ke.vol/100,Et.zone=!1,Rr=!1,mt.onStep=tm,Mt.onStep=(t,i)=>Bt.step(i,!1),document.activeElement?.blur(),Vn.me=[0,Pt?-.4:0],Vn.him=[0,Pt?-.4:0],Dn=In=xn=yn=0,Re.position.set(0,It,-jn/2-.4),Ie.duel(null),Ie.titolo(""),(document.hidden||!document.hasFocus())&&Ie.notifica(`${bi()[1]} ha accettato`,"La partita sta per cominciare."),Ie.play(Je),h1(n),li=-2.95,Ie.clear(),Ie.contro(bi(),e,t=>{Bt.note(t?4:9,t?.11:.14),t||Ie.say("+",n.serve===ve?.seat?"Batti tu":`Batte ${bi()[1]}`,"Si va a 7, con due di scarto",1.6)})}function Q_(n){let e=n.to===ve.seat;ve.n=n.n,ve.serve=n.serve,ve.score=n.score,ve.rx.length=0,Pe==="play"&&(ft.addScaledVector(Wt,nt),Wt.set(0,-pr,0)),Pe="dead",li=n.win?-1.9:-1.35,Ct=0,an=Mn=null,aa(),ve.over=n.win,n.win&&Ss({k:"s",tot:Je.tot,top:Je.top,best:Je.bestRally}),Ie.cue(""),Ie.score(ve);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Ie.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${bi()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function u1(){Pe="over",Et.zone=!1,Et.live=!1,Un.active=!1,Ie.endVs({score:ve.score,seat:ve.seat,names:bi(),mine:{tot:Je.tot,top:Je.top},his:ve.his,best:Je.bestRally,cfg:ve.cfg,resa:ve.resa,fluido:x1(),solo:Ke.fluido}),Ie.hold(""),!ve.resa&&ve.score[ve.seat]>ve.score[1-ve.seat]&&Bt.fanfare()}async function d1(n){if(n.place!==cr&&await Bo(n.place),await cc(n.ball),Pt=n.mode,Yn.mode=n.mode,Pe==="menu"||Pe==="over"){let e=Yn.mode;za(1/60),rm(),lr(1/60),Yn.mode=e}}async function Qf(){if(mf=!0,!Jl){for(;mf;){mf=!1,Jl=d1(Lr.cfg);try{await Jl}catch(n){console.error(n),Ie.duelNote("La sala non si carica, riprova"),Jl=null;return}Jl=null}Un&&Ho&&!document.hidden&&Un.tx({k:"ok"})}}function eM(n){if(n.k==="room"){let e=1-n.seat,t=Lr,i=n.on[e],r=i&&n.ready[e];Lr=n,!ve&&!pc&&n.phase==="lobby"&&(r&&!t?.ready[e]?Gv(1):i&&!t?.on[e]?Gv(0):!i&&t?.on[e]&&Ie.titolo("")),Ie.duelRoom(n,bi(),pc),ve&&Pe==="over"&&Ie.rematch(n,bi()),Ho&&!n.ready[n.seat]&&(n.phase!=="end"||ve?.bis)&&Qf();return}if(n.k==="go"){if(!Lr)return;!ve||ve.over||Pe==="over"?K_(n):h1(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];Un=null,ve&&em(),Ie.duel({guest:!0,dead:e});return}if(n.k==="bye"){ve&&Pe==="over"&&Ie.rematch(null,bi());return}if(!ve){n.k==="giu"&&Ie.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?Pe!=="over"&&Uf("Linea caduta, mi ricollego"):n.k==="wait"?Pe!=="over"&&Uf(n.who===ve.seat?"Riprendo la partita":n.off?`${bi()[1]} si \xE8 scollegato, aspetto che torni`:`${bi()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?q_(n)&&ve.rx.length<12?ve.rx.push(n):window.SCARTO=n:n.k==="p"?Q_(n):n.k==="via"?(Pe!=="over"&&(ve.resa=!0,u1()),Ie.rematch(null,bi())):n.k==="s"&&(ve.his=n,Pe==="over"&&Ie.hisStats(n))}function Gv(n){let e=bi()[1]==="Avversario"?"Il tuo avversario":bi()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>Bt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Ie.titolo(t),(document.hidden||!document.hasFocus())&&Ie.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function tM(){document.hidden?(Un.tx({k:"away"}),ve&&Pe!=="over"&&Uf("")):(Un.nudge(),ve&&(Et.live=Pe!=="over"),Ho&&(Pe!=="over"||ve?.bis)&&Qf())}function nM({code:n,guest:e,name:t,tre:i}){pc=!!e,Ho=!e;let r=n||Sv();return Un?.close(),Un=Av(r,()=>({n:Ke.nome||"",host:!pc,cfg:{mode:Ke.mode,tre:Ke.tre,place:Ke.place,ball:Ke.ball}}),eM),Tv(r)}function iM(){wo(),Ho=!0,Un?.tx({k:"nome",n:Ke.nome||""}),Qf()}function rM(){Jr(Ke),Un&&!pc&&!ve&&Un.tx({k:"cfg",cfg:{mode:Ke.mode,tre:Ke.tre,place:Ke.place,ball:Ke.ball}})}function aM(){ve&&(ve.bis=!0,Un?.tx({k:"ok"}))}async function em(){let n=ve;Un?.bye(),Un=Lr=null,Ho=!1,ve=null,Ie.contro(null),Ie.titolo(""),Ze=Bf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Ie.hold(""),Ie.duel(null),(n||cr!==Ke.place||wu!==Ke.ball||Yn.mode!==Ke.mode)&&(Pe="menu",Et.live=!1,aa(),nm(),yc(),Ie.menu(!1),ai=ta=0,await d1(Ke).catch(()=>{}))}function sM(){Zf=!1,Pe="over",Et.zone=!1,Et.live=!1;let n=mv(Ke,Je);Ie.end(Je,n),n.promo&&Bt.fanfare()}var oM=()=>gc,lM=()=>Ze[Xe].act==="dig"?Pi:kf;function Hv(){let n=Ze[Xe];vc(Qt,n.act),Mt.mover.cut(n.act,0,Ze[ko(Xe)].act,2),Er=n.act==="spike"?hr:null,Bt.hit(Er==="tip"?"set":n.act,Er==="roll"?.45:Er==="cut"?.75:.92,!1),qf(n.act,"him")}var Kl=it();function cM(n){let e=Ze[Xe],t=Pe==="play"&&e.who==="me"&&!gn&&!Mn&&Ct<=0&&Be-nt<.8&&!t1();t&&(qe.toScreen(Yt,Kl),Ie.at(Kl.x,Kl.y)),Ie.marker(t?{x:Kl.x,y:Kl.y,left:Be-nt,win:No(e.act,0)}:null,n)}var hM=()=>Pe!=="play",Ql=it(0,-9,0),Wv=it(),qv=it(),gf=0,vf=it(),ia=it(1,.2,0).normalize(),ec=it(),Fa=3,yf=0,ac=0,xf=0,Ro=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),cn={y:Ro(4.2,.72),pitch:Ro(4.6,.7),roll:Ro(4,.72),yaw:Ro(4.4,.72),x:Ro(3.6,.8),z:Ro(3.4,.75)},Ri=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function tm(n,e){cn.y.v-=.14*e,cn.pitch.v-=.05*e,cn.roll.v+=n*.06*e,Bt.step(e,!0)}var Lo=(n,e,t,i)=>Math.sin(ys*n*.09+i)*.6+Math.sin(ys*e*.09+i*2.1)*.4;function uM(n,e,t,i){let r=Pe==="play"&&Ze[Xe].who==="me"&&t==="spike"&&!gn&&Ct<=0;dc&&r&&!Mn&&(Na=Math.min(1,Na+e/G_));let a=r&&(dc||Mn)?Tt(Mn?Mn.p:Na,0,1):0;Ua+=(a-Ua)*(1-Math.exp(-e*(a>Ua?14:9)));let s=Ua*(1-Tt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Xv(n,e,t,i){let r=Tt(e,.4,.85)*Tt(t,.35,.95),a=i?1:.4,s=Math.sin(ys*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(ys*1.9+i),n[1]+=r*(3+.7*a*Math.sin(ys*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(ys*1.9+i+.5),n}function jv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Tt(t.t,0,.07)*(1-Tt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function dM(n,e,t){if(e!=="spike"||!Mi[hr].time||t>.6)return n;let i=Tt(.6-t,0,.28)*(hr==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var Yv=(n,e,t)=>n+jt.clamp(e-n,-9*t,14*t);function za(n){let e=n;gi>0?(gi-=n,e=n*.03):rc>0&&(rc-=n,e=n*jt.lerp(1,.32,_n(rc/.17,0,1)));let t=(_,C)=>_&&C<.34?_==="tip"?.45:_==="roll"?.72:1:1;ve&&Y_(),ys+=e,Qt.t+=e*t(Er,Qt.t),xt.t+=e*t(xs,xt.t);{let _=Je.zone&&Pe==="play"?1:0;na+=(_-na)*(1-Math.exp(-n*(_?2.2:5))),na<.002&&(na=0),lc.zone=dr.zone=qe.zone=na,_&&(Lf-=n)<=0&&(Lf=1.05,Bt.heart())}if(Pe==="play"&&Ct>0){Ct-=e;let _=1-Math.max(0,Ct)/ic;Re.position.lerpVectors(Vf,Gf,_*_),Re.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Ct<=0&&ve&&Ze[Xe].who==="him"?Ct=5e-4:Ct<=0&&(Fa=.8,n1((Xe+1)%6,Re.position.clone(),Tf),Tf=1,ve&&c1("set"))}else if(Pe==="play"){let _=Ze[Xe],C=ve&&_.who==="him";C?nt=X_(n,e):nt+=e*(Mn?Mn.rate:1);let H=(_.act==="dig"?.045:.12)/Math.hypot(ft.x+Wt.x*Be,ft.y+Wt.y*Be,ft.z);i1(C&&nt>=Be?Be+H*(1-Math.exp(-Math.max(0,Wi()-ve.due)/H)):nt<=Be?nt:_.who==="me"?Be+H*(1-Math.exp((Be-nt)/H)):Be,vf),Re.position.copy(vf),an&&nt>=an.k?W_():(_.who==="me"&&!gn&&nt>Be&&(oi.p.copy(si(vf.clone())),oi.p.y-=ai),Mn&&nt>=Be?(nt=Be,Re.position.copy(Yt),a1(Mn.p,Mn.err)):C?Wi()-Math.max(ve.due,ve.asked||0)>3.5&&(ve.asked=Wi(),Ss({k:"x"})):_.who==="him"&&nt>=Be?(Re.position.copy(Yt),Ii?H_():Hv()):_.who==="me"&&!gn&&nt>Be+No(_.act,1)&&(gn=!0,vc(xt,_.act),xt.t=nt-Be,Ie.miss("Non l'hai toccata"),Bt.swing(),vn.copy(Re.position),ft.addScaledVector(Wt,nt),nt=0,$f()))}else if(Pe==="dead")if(li+=e,li<.45&&li-e<=.45)ft.y-=pr*e,Re.position.addScaledVector(ft,e),Re.position.y<It&&(Re.position.y=It,ft.y<-.6&&Bt.bounce(Math.min(1,-ft.y/6)),wf?(ft.y*=-.16,ft.x*=.35,ft.z*=.35):(ft.y*=-.62,ft.x*=.8,ft.z*=.8));else{if(ve?.over){u1();return}if(Zf){sM();return}li-e<.45&&(Ie.clear(),r1()),nt+=e;let _=Math.min(1,nt/Be),C=_<.35?0:(_-.35)/.65;Re.position.set(sr.x,sr.y,sr.z);let H=1.08;_<.35?Re.position.y=H:Re.position.y=H+(sr.y-H)*C+4*.55*C*(1-C);let V=ve&&ve.serve===ve.seat;Re.position.z+=(V?-.1:.1)*(1-C),ve?_>=1&&V?J_():nt>Be+4&&Wi()-(ve.asked||0)>4&&(ve.asked=Wi(),Ss({k:"x"})):_>=1&&(Pe="play",Re.position.copy(sr),Fa=2,Hv())}else Pe==="menu"&&Re.position.set(0,1.05,-jn+.32);Re.rotateOnWorldAxis(ia,e*Fa),Cr.v*=Math.exp(-e*26),Qv(),Tu.copy(ft),Pe==="play"&&Tu.addScaledVector(Wt,nt),T_(Tu.length()),hc.position.set(Re.position.x,.006,Re.position.z),hc.material.opacity=or?0:jt.clamp(1-Re.position.y/4,.15,1),Yn.update(e),dr.tick(e),k_(e);let i="set",r=9,a="spike",s=9;if(Pe==="play"){if([i,r]=zv("him"),[a,s]=zv("me"),Ze[Xe].who==="me"&&gn&&Ct>0)s=9;else if(Ze[Xe].who==="me"&&!gn){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else Pe==="dead"&&li>=.45&&(ve&&ve.serve===ve.seat?(a="set",s=Math.max(.001,Be-nt)):r=Math.max(.001,Be-nt));if(Pe==="play"&&Ct>0)if(Ze[Xe].who==="him"){let _=ko(Xe);i=Ze[_].act,r=9}else a=Ze[ko(Xe)].act,s=9;Mt.feet(e,Qt.act,Qt.t,Qt.id,i,r,"n"+Rf+i+(Pe==="dead"),xn,yn);{let _=Nv(Qt,i,r),C=Nv(xt,a,s);ai>.05&&C<=.05&&tm(1,1.5),ta>.05&&_<=.05&&Bt.step(1,!1),ta=_,ai=C,Ms.position.y=ta,bs.position.y=ai,Mt.air=Tt(ta,.02,Go*.75),mt.air=Tt(ai,.02,Go*.75)}ec.copy(Re.position),ec.z+=jn,ec.y-=ta;let o=Math.max(rr&&i===rr.act&&r<9?Hp(i,0,r):0,Qt.act&&Qt.t<.2?1-Tt(Qt.t,Qt.act==="set"?ic:0,Qt.act==="set"?.18:.11):0);yf=Yv(yf,o,e);let l=rr?{...rr,p:Qt.t<.2&&Ct>0&&Ze[Xe].who==="him"?ec:rr.p}:null;Mt.pose(Fv(jv(dM(Xv(Mt.mover.update(e,Qt.act,Qt.t,i,r),Qt.t,r,1.3),i,r),Er,Qt,Vo),Qt,i,r),e,ec,l,yf);let c=Math.max(oi&&a===oi.act&&(!gn||Pe==="dead"&&ve&&li>=.45)&&s<9?Hp(a,0,s):0,xt.t<.2?1-Tt(xt.t,xt.act==="set"?ic:0,xt.act==="set"?.2:.11):0);ac=Yv(ac,c,e),mt.feet(e,xt.act,xt.t,xt.id,a,s,"m"+Rf+a+(Pe==="dead"),Dn,In);let h=Xv(Uo().update(e,xt.act,xt.t,a,s),xt.t,s,0),u=si(Re.position.clone());u.y-=ai,uM(h,e,a,s),jv(h,xs,xt,gc),Fv(h,xt,a,s),mt.pose(h,e,u,oi?{...oi,p:Ct>0&&Ze[Xe].who==="me"?u:oi.p}:null,ac);for(let[_,C]of[[0,"L"],[1,"R"]]){let H=Eu[_],V=n/4;for(let q=0;q<4;q++)H.v+=(-7100*H.x-58*H.v)*V*(gi>0?.12:1),H.x+=H.v*V*(gi>0?.12:1);mt.side[C].arm.jolt=H.x}D_(),P_(mt,nr),nr.y+=ai,mc.position.set(nr.x,nr.y+.02,nr.z+.17);for(let _ in cn){let C=cn[_],H=4,V=e/H;for(let q=0;q<H;q++)C.v+=(-C.k*C.x-C.c*C.v)*V,C.x+=C.v*V}let d=Re.position.x-nr.x,p=Re.position.y-nr.y,m=Math.max(.8,nr.z-Re.position.z),v=Pe==="play"&&Ze[Xe].who==="me",f=v&&Ze[Xe].act==="dig"&&!gn?Tt(-(Be-nt),-.45,-.12):xt.act==="dig"&&xt.t<.5?1-Tt(xt.t,.25,.5):0,g=Pe==="menu"?-.03:_n(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&xt.act==="set"&&Ct>0||v&&Ze[Xe].act==="set"&&!gn?Tt(-(Be-nt),-.65,-.15):xt.act==="set"&&xt.t<.3?1-Tt(xt.t,.1,.3):0;g+=(.16-g)*y;{let _=ve?.tre&&v&&!gn&&Ze[(Xe+5)%6].who==="me"&&Ct<=0?Tt(Be-nt,.1,.34):0;xf+=(_-xf)*(1-Math.exp(-e*9)),g+=(_n(Math.atan2(p,m)*.62,-.1,.62)-g)*xf}nc+=(f-nc)*(1-Math.exp(-e*9)),qe.back=.4-.33*nc-.12*y,df+=(g-df)*(1-Math.exp(-e*8)),pf+=(_n((-Math.atan2(d,m)-mt.face)*(v&&Ze[Xe].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-pf)*(1-Math.exp(-e*8));let x=Tt(mt.hip.distanceTo(Wv)/Math.max(e,.001),.6,2.2);Wv.copy(mt.hip),gf+=(x-gf)*(1-Math.exp(-e*7));let S=Ri*(9e-4+.0016*gf),L=new Cn().setFromQuaternion(mt.W[2],"YXZ");{let _=Math.max(1-Tt(xt.t,.2,.45),v&&!gn?Tt(-(Be-nt),-.4,-.15):0),C=Ql.distanceTo(nr)>.6;Ql.lerp(nr,C?1:1-Math.exp(-e*jt.lerp(11,60,_)))}rn.position.set(Ql.x+cn.x.x*Ri+Lo(17,29,43,1)*S*.8,Ql.y+cn.y.x*Ri+Lo(19,31,47,2)*S*.9,Ql.z+cn.z.x*Ri+Lo(15,27,41,3)*S*.6),rn.rotation.set(df+cn.pitch.x*Ri+Lo(21,33,52,4)*S,mt.face+pf+cn.yaw.x*Ri+Lo(18,31,49,5)*S,-L.z*.45*Ri+cn.roll.x*Ri+Lo(16,28,45,6)*S*1.2),gi<=0&&(Ef*=Math.exp(-n*6.2),tc*=Math.exp(-n*jt.lerp(9,4.6,Da)),tc<.06&&(tc=0)),Cf*=Math.exp(-n*(gi>0?1:9)),vs+=n,qe.kick=1-_n(.115*Ef*Ri,0,.205)+.075*Ua*Ri,qe.hit=Cf*Ri,qe.freeze=gi>0;{let _=o1*Ri,C=vs/.6;qe.toScreen(If,Bv,Qr),qe.rings[0].set(Qr.x,Qr.y,.19+(.45+.85*_)*(1-Math.exp(-vs*4.2)),C<1?_*Tt(vs,0,.07)*(1-C)**1.4:0),gi<=0&&(Df+=e),[.035,.08,.14].forEach((H,V)=>{let q=Df-H,Z=qe.rings[V+1];if(!l1||_<=0||q<=0||q>.46){Z.w=0;return}ff.copy(If).addScaledVector(s1,H);let Q=ff.distanceTo(rn.position);qe.toScreen(ff,Bv,Qr),Z.set(Qr.x,Qr.y,(It*1.35+.5*(1-Math.exp(-q*6)))/Math.max(.5,Q),_*.95*Tt(q,0,.08)*(1-q/.46)**1.4)}),qe.flutter.value.set(.0075*_*Math.exp(-vs*5.5),vs)}qe.rush=(or?1:.6)*Ri*(.045+.06*Da)*tc,qe.toScreen(Ms.position.clone().setY(1.3),qv,qe.focus);let w=xt.act!=="set"&&!hM()?(.45+1.05*Da)*(1-Tt(xt.t,.1+.08*Da,.34+.16*Da)):0,U=v&&!gn&&Ze[Xe].act==="spike"?Tt(-(Be-nt),-.15,-.03)*(.35+.95*Ua):0;{let _=Re.position.distanceTo(rn.position);qe.toScreen(Re.position,qv,Qr),qe.keep.set(Qr.x,Qr.y,It/Math.max(.3,_)*1.25,gi>0?1:0),qe.him.copy(ri.him)}qe.shutter=.04*Math.max(w,U),qe.cap=gi>0?.05+.09*Da:U>w?.08+.12*Ua:.07+.33*Da,qe.ball.set(Re.position.x,Re.position.y,Re.position.z,It*(1-Cr.v*.3)),[[Mt,1],[mt,-1]].forEach(([_,C],H)=>["L","R"].forEach((V,q)=>{let Z=_.side[V].foot.p;ri.feet[H*2+q].set(Z.x*C,Z.y+(_.side[V].foot.lift||0)+(H?ta:ai)*1,Z.z*C-(H?0:jn),.17)})),qe.cull.length||qe.cull.push({o:Mt.root,s:new zn(it(),1.5)},{o:mt.root,s:new zn(it(),.86)}),qe.cull[0].s.center.set(Mt.hip.x,1.1+ta,Mt.hip.z-jn),qe.cull[1].s.center.set(-mt.hip.x,.72+ai,-mt.hip.z),ri.him.set(Mt.hip.x,0,Mt.hip.z-jn,oc),ri.ball.set(Re.position.x,Re.position.y,Re.position.z,It),cM(n)}var ur=null,Nf=0,zu=null,ra=[],Wo=new Set;function pM(){for(let o of["Down","Up","Left","Right"])if(Wo.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=ra.findIndex(o=>n-o[0]<140),t=ra.at(-1),i=ra[Math.max(0,e-1)];if(ra=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var nm=()=>{ur=null,ci=[0,0]},hn=null,$v=(n,e)=>{let t=n/(hn?44:70),i=-e/(hn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},yc=()=>{hn=null,ci=[0,0],Ie.stick(null)};addEventListener("pointerdown",n=>{if(Pe==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Ie.stick(hn.o,hn.o);return}Hi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(Pe==="menu"||Pe==="over"||Rr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Ie.stick(hn.o,hn.o);return}ur===null&&(zu=n.pointerId,ur=n.clientX,Nf=n.clientY,ra=[[performance.now(),ur,Nf]],Xf())}});addEventListener("pointermove",n=>{if(hn&&n.pointerId===hn.id){ci=$v(n.clientX-hn.o[0],n.clientY-hn.o[1]),Ie.stick(hn.o,[n.clientX,n.clientY]);return}if(Hi&&n.pointerId===Hi.id){let e=2.6/Math.min(innerWidth,innerHeight);en.yaw-=(n.clientX-Hi.x)*e,en.pitch=_n(en.pitch-(n.clientY-Hi.y)*e,-1.2,1.25),Hi.x=n.clientX,Hi.y=n.clientY;return}ur===null||n.pointerId!==zu||(ra.push([performance.now(),n.clientX,n.clientY]),ra.length>40&&ra.shift(),n.pointerType!=="touch"&&(ci=$v(n.clientX-ur,n.clientY-Nf)),Math.abs(n.clientX-ur)>42&&(uc=Math.sign(n.clientX-ur)))});addEventListener("pointerup",n=>{if(Hi?.id===n.pointerId){Hi=null;return}if(hn&&n.pointerId===hn.id){yc();return}n.pointerId===zu&&ur!==null&&(ra.push([performance.now(),n.clientX,n.clientY]),ur=null,hn||(ci=[0,0]),jf())});addEventListener("pointercancel",n=>{Hi?.id===n.pointerId&&(Hi=null),hn&&n.pointerId===hn.id?yc():n.pointerId===zu&&(ur=null,hn||(ci=[0,0]),aa())});var qo=new Set,Ff={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},p1=()=>{let n=0,e=0;for(let i of qo)n+=Ff[i][0],e+=Ff[i][1];let t=Math.hypot(n,e)||1;ci=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{f1=e.shiftKey});addEventListener("keydown",n=>{Ff[n.code]&&(qo.add(n.code),p1())});addEventListener("keyup",n=>{qo.delete(n.code)&&p1()});addEventListener("blur",()=>{qo.clear(),Wo.clear(),nm(),aa()});addEventListener("keydown",n=>{if(n.code==="Space"&&Pe==="visit"){n.preventDefault();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((Pe==="menu"||Pe==="over")&&xc&&!Rr&&!ve&&!Ie.panel()&&n.target.tagName!=="INPUT"?Bu():Rr||Xf())),n.code.startsWith("Arrow")&&(Wo.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(uc=-1),n.code==="ArrowRight"&&(uc=1),n.code==="Escape"&&!Ie.panel()&&(Rr?y1():_c())});addEventListener("keyup",n=>{n.code==="Space"&&jf(),Wo.delete(n.code)});var xc=!1;function Bu(){xc&&(wo(),Et.live=!0,Et.vol=Ke.vol/100,Et.zone=!1,Rr=!1,mt.onStep=tm,Mt.onStep=(n,e)=>Bt.step(e,!1),document.activeElement?.blur(),V_())}function fM(n){or=n,Xn.castShadow=or,lc.fine=or,Fo(),b_("q").textContent="Qualit\xE0: "+(or?"alta":"veloce")}var f1=!1,Hi=null,_f=0,m1=1,g1=n=>{for(let e of[Ms,bs,Uu,Re,mc,hc])e.visible=!n;if(n)for(let e of Cu)e.visible=!1};async function im(){await lu().catch(()=>{}),Sn.relief.value=or?1:0,Sn.ampio.value=matchMedia("(pointer:coarse)").matches&&(Ke.place==="panini"||Ke.place==="mandela")?0:1,lc.vicino=!0,cr==="palestra"?en.gym():(await en.load(cr,Gn),en.place(dr.cfg),cr==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{en.spots[t]&&(en.spots[t].name=e)})),wo(),Bt.passi(),Et.live=!0,Et.vol=Ke.vol/100,Et.zone=!1,Pe="visit",Rr=!1,g1(!0);let n=cr!=="palestra";en.group.visible=n,dr.walls=!n,Yn.mode=1,na=0,lc.zone=dr.zone=qe.zone=0,m1=qe.dof,qe.dof=0;for(let e of ri.feet)e.set(0,-9,-900,.16);ri.him.set(0,0,-900,1.78),ri.ball.set(0,-9,-900,.1),qe.him.copy(ri.him),qe.rig=null,Object.assign(qe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of qe.rings)e.w=0;qe.keep.w=0,en.go(0),Ie.visit(en.spots.map(e=>e.name),e=>en.go(e)),document.activeElement?.blur()}function v1(){Pe="menu",lc.vicino=!1,Sn.relief.value=0,qe.kick=1,g1(!1),en.group.visible=!1,dr.walls=!0,Yn.mode=Ke.mode,qe.dof=m1,qe.rig=Oo,Et.live=!1,Hi=null,ci=[0,0],qo.clear(),yc(),Ie.menu(!1),za(1/60)}function Pu(n){Yn.update(n),dr.tick(n);let e=Wo,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);en.yaw+=t*1.7*n,en.pitch=_n(en.pitch+i*1.2*n,-1.2,1.25);let r=en.update(n,ci[0],ci[1],f1);_f+=r,_f>.78&&(_f=0,Bt.step(.7,!0,en.sotto())),en.eye(rn.position),rn.rotation.set(en.pitch,en.yaw,0)}function _c(){if(Pe==="visit"){v1();return}if(ve){Wi()-(ve.esc||-9)<3?em():(ve.esc=Wi(),Ie.note("Tocca di nuovo per abbandonare la sfida"));return}Pe!=="play"&&Pe!=="dead"||(Rr=!0,aa(),nm(),yc(),Et.zone=!1,Et.live=!1,Ie.menu(!0))}function y1(){Rr=!1,Et.live=!0,document.activeElement?.blur(),document.body.className="play"+(Je.zone?" zone":""),Et.zone=!!Je.zone}var Ie=_v({save:Ke,go:Bu,resume:y1,pause:_c,onCat:()=>Jr(Ke),onVisit:()=>im(),duel:{can:cf,open:nM,accept:iM,change:rM,leave:()=>em(),again:aM},onPick:async(n,e)=>{n==="mode"?(Ke.mode=e,Jr(Ke),Yn.mode=e):n==="place"?(await Bo(e),Ke.place=e,Jr(Ke)):(await cc(e),Ke.ball=e,Jr(Ke)),xc&&(za(1/60),n!=="mode"&&rm(),lr(1/60))},audio:n=>{Ke.vol=n,Jr(Ke),Et.vol=n/100},toggles:{q:()=>(qe.scale=1,Io=0,fM(!or),"Qualit\xE0: "+(or?"alta":"veloce")),lens:()=>(qe.wide=!qe.wide,Fo(),"Ottica: "+(qe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(Un){tM(),document.hidden&&ve&&Et.sleep();return}document.hidden?(Pe==="visit"?(qo.clear(),Wo.clear(),ci=[0,0]):_c(),Et.sleep()):Pe==="visit"&&(Et.live=!0)});function rm(){let n=[];Dt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),qe.warm=!0,lr(1/60),lr(1/60),qe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Mf=performance.now(),sc=!1,Io=0,Zv=0,Po=[],ir={n:0,s:0,k:0,di:null},x1=()=>ir.n>300?{fps:Math.round(ir.n/ir.s),salti:Math.round(ir.k/ir.s*60)}:null;function mM(n){let e=ve||"solo";if(ir.di!==e){let t=ir.di==="solo"&&x1();t&&(Ke.fluido=t),Object.assign(ir,{n:0,s:0,k:0,di:e})}ir.n++,ir.s+=n,n>.025&&ir.k++}function zf(n){let e=(n-Mf)/1e3,t=Math.min(.05,e);if(Mf=n,(Pe==="menu"||Pe==="over")&&e<.08&&!sc){Mf=n-e*1e3,requestAnimationFrame(zf);return}if(Pe==="visit"&&!sc)Pu(t),lr(t);else if(!sc&&!Rr&&!Ie.busy&&Oo.length&&(Pe==="play"&&e<.5&&mM(e),za(t),lr(t),Pe==="play"&&e<.25&&Io<3&&(Po.push(e),Po.length>=150&&Ze[Xe].who==="him"&&Ze[Xe].act!=="dig"))){Po.sort((r,a)=>r-a);let i=Po[Po.length>>1];Po.length=0,Io&&Math.abs(i-Zv)<.0012?(Io=9,qe.scale=1,Fo()):i>.025&&Io<2&&(Io++,Zv=i,qe.scale*=.86,Fo())}requestAnimationFrame(zf)}var gM=async()=>{await cc(Ke.ball).catch(()=>(Ke.ball="v200w",cc())),Ke.place!=="palestra"&&await Bo(Ke.place).catch(()=>(Ke.place="palestra",Bo("palestra"))),Yn.mode=Ke.mode},bf=0,Sf=n=>n.then(e=>(bf++,window.avvio?.(.42+bf*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][bf]),e));window.avvio?.(.42);Promise.all([Sf(R_()),Sf(A_()),Sf(gM())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),xc=!0,za(1/60),rm();{let n=cf&&wv();n&&Ie.duel({guest:!0,code:n})}if(Ie.ready(),requestAnimationFrame(zf),location.hash.startsWith("#misura")){let n=Ke.place;sc=!0,Mv({gl:Gn.getContext(),relief:e=>{Sn.relief.value=e},async play(e){await lu(),await Bo(e),Ke.place=e,Bu();for(let t=0;t<30;t++)za(1/60);for(let t=0;t<4;t++)lr(1/60)},playStep(){za(1/900),lr(1/60)},stop(){Pe!=="menu"&&_c()},async visit(e){await im(),en.go(2);for(let t=0;t<4;t++)Pu(1/60),lr(1/60)},visitStep(){en.yaw+=.012,Pu(1/60),lr(1/60)},leave(){v1(),Ke.place=n}},ms.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Ie.fail("Errore di caricamento")});Gn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(Jr(Ke),location.reload()):(_c(),Ie.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={vs:()=>ve,filo:()=>Un,judged:()=>gn,due:()=>ve&&ve.due-Wi(),steps:()=>Ze[Xe],setCharge:n=>{Na=n},visit:en,micU:Sn,loadMicro:lu,gl:()=>Gn.getContext(),enter:im,stroll:(n,e=0,t=0)=>{ci=[e,t],Pu(n)},audio:Et,pickBall:cc,lastNet:()=>e1,place:Bo,mode:n=>{Ke.mode=n},dbg:()=>({off:[+(-mt.hip.x+Dn).toFixed(2),+(mt.hip.z-In).toFixed(2)],hoff:[+(Mt.hip.x-xn).toFixed(2),+(Mt.hip.z-yn).toFixed(2)],jm:ai,jh:ta,netAct:an,killAt:Ii,kills:Je.kills,balls:Je.balls,cov:t1(),from:vn.toArray(),to:Yt.toArray(),on:Nu()}),room:()=>[Et.room,Et.state],run:()=>Je,ui:()=>Ie,save:()=>Ke,shots:()=>[Gi,hr,Vo],setHis:(n,e=1)=>{hr=n,Vo=e},ball:()=>Re.position.toArray(),zone:()=>na,over:()=>Pe==="over",look:(n,e,t)=>{let i=Mt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Ea[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,it(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,It),a=r.clone().add(it(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Re.position.copy(a),Re.position.z-=jn,Qv(),i.pose(Ol(n,e,new Float64Array(29)),1,a,null,0);let s=rn.position.clone(),o=rn.fov;qe.wide=!1,rn.fov=34,rn.aspect=innerWidth/innerHeight,rn.updateProjectionMatrix(),t?rn.position.set(4.2,1.15,-jn+.2):rn.position.set(0,1.25,-jn+4.4),rn.lookAt(0,1.1,-jn+.15),Uu.visible=bs.visible=!1,Gn.render(Dt,rn)},start:()=>Bu(),hit:Yf,press:Xf,letGo:jf,charge:()=>[Na,Ua],step:n=>za(n),cam:()=>[rn,qe],gap:()=>{let n=Bl(xt.act,mt.side.L.arm,mt.side.R.arm,It),e=si(Re.position.clone());return n.distanceTo(e)*100},pend:()=>Mn,my:()=>xt,arms:()=>(rn.updateMatrixWorld(),qe.arms(1/60),Oo),draw:n=>lr(n),manual:n=>sc=n,rig:()=>Mt,self:()=>mt,CLIPS:Ea,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Mt,mt])e.root.updateWorldMatrix(!0,!0);return{st:Pe,step:Xe,kL:Mt.side.L.foot.k,kR:Mt.side.R.foot.k,sL:mt.side.L.foot.k,sR:mt.side.R.foot.k,fk:["L","R"].map(e=>n(Mt,e)),sk:["L","R"].map(e=>n(mt,e)),w:Mt.side.R.arm.wrist.toArray(),hip:Mt.P[0].toArray(),mhip:mt.P[0].toArray(),mw:mt.side.R.arm.wrist.toArray(),eye:nr.toArray(),cam:rn.position.toArray().concat(rn.rotation.toArray().slice(0,3)),b:Re.position.toArray(),kmh:Pi,hs:gi}},info:()=>({hold:Ct,state:Pe,step:Xe,left:Be-nt,streak:Oa,score:Of,ready:xc,kmh:Pi,tris:Gn.info.render.triangles,calls:Gn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
