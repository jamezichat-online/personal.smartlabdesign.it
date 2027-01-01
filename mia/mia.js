var Ni=Uint8Array,Ks=Uint16Array,p2=Int32Array,Xf=new Ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jf=new Ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),f2=new Ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),$f=function(n,e){for(var t=new Ks(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new p2(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Yf=$f(Xf,2),Zf=Yf.b,m2=Yf.r;Zf[28]=258,m2[258]=28;var Kf=$f(jf,0),g2=Kf.b,yM=Kf.r,B0=new Ks(32768);for(kt=0;kt<32768;++kt)Qr=(kt&43690)>>1|(kt&21845)<<1,Qr=(Qr&52428)>>2|(Qr&13107)<<2,Qr=(Qr&61680)>>4|(Qr&3855)<<4,B0[kt]=((Qr&65280)>>8|(Qr&255)<<8)>>1;var Qr,kt,Tl=(function(n,e,t){for(var i=n.length,r=0,a=new Ks(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Ks(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ks(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[B0[u]>>c]=l}else for(o=new Ks(i),r=0;r<i;++r)n[r]&&(o[r]=B0[s[n[r]-1]++]>>15-n[r]);return o}),Al=new Ni(288);for(kt=0;kt<144;++kt)Al[kt]=8;var kt;for(kt=144;kt<256;++kt)Al[kt]=9;var kt;for(kt=256;kt<280;++kt)Al[kt]=7;var kt;for(kt=280;kt<288;++kt)Al[kt]=8;var kt,Jf=new Ni(32);for(kt=0;kt<32;++kt)Jf[kt]=5;var kt;var v2=Tl(Al,9,1);var x2=Tl(Jf,5,1),F0=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},mr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},N0=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},y2=function(n){return(n+7)/8|0},_2=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ni(n.subarray(e,t))};var M2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],gr=function(n,e,t){var i=new Error(e||M2[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,gr),!t)throw i;return i},b2=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Ni(0):t.subarray(0,e.b||0);o&&(t=new Ni(r*3));var g=function(E){var b=t.length;if(E>b){var w=new Ni(Math.max(b*2,E));w.set(t),t=w}};do{if(!p){h=mr(n,u,1);var x=mr(n,u+1,3);if(u+=3,x)if(x==1)p=v2,m=x2,v=9,f=5;else if(x==2){var A=mr(n,u,31)+257,O=mr(n,u+10,15)+4,_=A+mr(n,u+5,31)+1;u+=14;for(var I=new Ni(_),B=new Ni(19),C=0;C<O;++C)B[f2[C]]=mr(n,u+C*3,7);u+=O*3;for(var V=F0(B),W=(1<<V)-1,X=Tl(B,V,1),C=0;C<_;){var Y=X[mr(n,u,W)];u+=Y&15;var y=Y>>4;if(y<16)I[C++]=y;else{var J=0,ce=0;for(y==16?(ce=3+mr(n,u,3),u+=2,J=I[C-1]):y==17?(ce=3+mr(n,u,7),u+=3):y==18&&(ce=11+mr(n,u,127),u+=7);ce--;)I[C++]=J}}var ee=I.subarray(0,A),he=I.subarray(A);v=F0(ee),f=F0(he),p=Tl(ee,v,1),m=Tl(he,f,1)}else gr(1);else{var y=y2(u)+4,M=n[y-4]|n[y-3]<<8,P=y+M;if(P>r){c&&gr(0);break}l&&g(d+M),t.set(n.subarray(y,Math.min(P,y+t.length-d)),d),e.b=d+=M,e.p=u=P*8,e.f=h;continue}if(u>s){c&&gr(0);break}}l&&g(d+131072);for(var te=(1<<v)-1,q=(1<<f)-1,K=u;;K=u){var J=p[N0(n,u)&te],ue=J>>4;if(u+=J&15,u>s){c&&gr(0);break}if(J||gr(2),ue<256)t[d++]=ue;else if(ue==256){K=u,p=null;break}else{var Q=ue-254;if(ue>264){var C=ue-257,pe=Xf[C];Q=mr(n,u,(1<<pe)-1)+Zf[C],u+=pe}var L=m[N0(n,u)&q],T=L>>4;L||gr(3),u+=L&15;var he=g2[T];if(T>3){var pe=jf[T];he+=N0(n,u)&(1<<pe)-1,u+=pe}if(u>s){c&&gr(0);break}l&&g(d+131072);var F=d+Q;if(d<he){var G=a-he,D=Math.min(he,F);for(G+d<0&&gr(3);d<D;++d)t[d]=i[G+d]}for(;d<F;++d)t[d]=t[d-he]}}e.l=p,e.p=K,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(l||d<t.length));return d!=t.length&&o?_2(t,0,d):t.subarray(0,d)};var S2=new Ni(0);var w2=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&gr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},T2=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Qf(n,e){var t=w2(n),i=n.length-t-8,r=T2(n);return(i<0||r>i*1032)&&gr(6,"invalid gzip data"),b2(n.subarray(t,-8),{i:2},e&&e.out||new Ni(r),e&&e.dictionary)}var A2=typeof TextDecoder<"u"&&new TextDecoder,E2=0;try{A2.decode(S2,{stream:!0}),E2=1}catch{}var Jc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Qf(e):e).slice().buffer};var Um=0,Td=1,zm=2;var Ad=1,au=2,kr=3,Co=0,Ri=1,Xt=2,Wa=0,sc=1,Ed=2,Cd=3,Rd=4,qa=5,Ro=100,Fm=101,Nm=102,Bm=103,Om=104,da=200,Xa=201,su=202,km=203,ou=204,oc=205,Vm=206,Gm=207,Hm=208,Wm=209,qm=210,Xm=211,jm=212,$m=213,Ym=214,lu=0,cu=1,hu=2,lc=3,uu=4,du=5,pu=6,fu=7,Zm=0,Km=1,Jm=2,pa=0,Qm=1,e1=2,t1=3,mu=4,n1=5,i1=6,r1=7,pd="attached",a1="detached",Ld=300,Ts=301,As=302,gu=303,vu=304,cc=306,kn=1e3,mo=1001,Ah=1002,Zi=1003,s1=1004;var hc=1005;var dn=1006,xu=1007;var jn=1008;var br=1009,Pd=1010,Id=1011,Lo=1012,yu=1013,ja=1014,vi=1015,Sn=1016,_u=1017,Mu=1018,Po=1020,Dd=35902,o1=1021,l1=1022,wn=1023,c1=1024,h1=1025,go=1026,vs=1027,Io=1028,bu=1029,u1=1030,Ud=1031;var zd=1033,Su=33776,wu=33777,Tu=33778,Au=33779,Fd=35840,Nd=35841,Bd=35842,Od=35843,kd=36196,Vd=37492,Gd=37496,Hd=37808,Wd=37809,qd=37810,Xd=37811,jd=37812,$d=37813,Yd=37814,Zd=37815,Kd=37816,Jd=37817,Qd=37818,ep=37819,tp=37820,np=37821,Eu=36492,ip=36494,rp=36495,d1=36283,ap=36284,sp=36285,op=36286;var Fl=2300,Eh=2301,Th=2302,fd=2400,md=2401,gd=2402;var p1=3201;var f1=0,m1=1,fa="",bn="srgb",la="srgb-linear",Nl="linear",jt="srgb";var gs=7680;var g1=512,v1=513,x1=514,lp=515,y1=516,_1=517,M1=518,b1=519,vd=35044,cp=35048;var hp="300 es",xs=2e3,Bl=2001,ca=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],em=1234567,po=Math.PI/180,vo=180/Math.PI;function $a(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(fi[255&n]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[255&e]+fi[e>>8&255]+"-"+fi[e>>16&15|64]+fi[e>>24&255]+"-"+fi[63&t|128]+fi[t>>8&255]+"-"+fi[t>>16&255]+fi[t>>24&255]+fi[255&i]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function xd(n,e){return(n%e+e)%e}function Dl(n,e,t){return(1-t)*n+t*e}function ho(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var cn={DEG2RAD:po,RAD2DEG:vo,generateUUID:$a,clamp:_t,euclideanModulo:xd,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Dl,damp:function(n,e,t,i){return Dl(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(xd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(em=n);let e=em+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*po},radToDeg:function(n){return n*vo},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ai,denormalize:ho},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],x=r[1],y=r[4],M=r[7],P=r[2],A=r[5],O=r[8];return a[0]=s*v+o*x+c*P,a[3]=s*f+o*y+c*A,a[6]=s*g+o*M+c*O,a[1]=l*v+h*x+u*P,a[4]=l*f+h*y+u*A,a[7]=l*g+h*M+u*O,a[2]=d*v+p*x+m*P,a[5]=d*f+p*y+m*A,a[8]=d*g+p*M+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,d=o*c-h*a,p=l*a-s*c,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(O0.makeScale(e,t)),this}rotate(e){return this.premultiply(O0.makeRotation(-e)),this}translate(e,t){return this.premultiply(O0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},O0=new rt;function up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S1(){let n=xo("canvas");return n.style.display="block",n}var tm={};function Es(n){n in tm||(tm[n]=!0,console.warn(n))}function w1(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function T1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function A1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var nm=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C2(){let n={enabled:!0,workingColorSpace:la,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===jt&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===jt&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Nl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[la]:{primaries:e,whitePoint:i,transfer:Nl,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var Ft=C2();function sa(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function fo(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Js,Ch=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Js===void 0&&(Js=xo("canvas")),Js.width=e.width,Js.height=e.height;let i=Js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*sa(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*sa(t[i]/255)):t[i]=sa(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R2=0,Ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=$a(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(k0(r[s].image)):a.push(k0(r[s]))}else a=k0(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function k0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L2=0,Kt=class n extends ca{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=$a(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case mo:e.x=e.x<0?0:1;break;case Ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case mo:e.y=e.y<0?0:1;break;case Ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=Ld,Kt.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(p+1)/2,P=(g+1)/2,A=(h+d)/4,O=(u+v)/4,_=(m+f)/4;return y>M&&y>P?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=A/i,a=O/i):M>P?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=A/r,a=_/r):P<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(P),i=O/a,r=_/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rh=class extends ca{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Kt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Rh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,g*x);f=Math.sin(f*A)/P,o=Math.sin(o*A)/P}let M=o*x;if(c=c*f+d*M,l=l*f+p*M,h=h*f+m*M,u=u*f+v*M,f===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(a/2),d=c(i/2),p=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*h,this.y=i+c*h+o*l-a*u,this.z=r+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return V0.copy(this).projectOnVector(e),this.sub(V0)}reflect(e){return this.sub(V0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},V0=new U,rm=new dt,Ei=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,vr):vr.fromBufferAttribute(a,s),vr.applyMatrix4(e.matrixWorld),this.expandByPoint(vr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qc.copy(i.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vr),vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),eh.subVectors(this.max,El),Qs.subVectors(e.a,El),eo.subVectors(e.b,El),to.subVectors(e.c,El),Ia.subVectors(eo,Qs),Da.subVectors(to,eo),ds.subVectors(Qs,to);let t=[0,-Ia.z,Ia.y,0,-Da.z,Da.y,0,-ds.z,ds.y,Ia.z,0,-Ia.x,Da.z,0,-Da.x,ds.z,0,-ds.x,-Ia.y,Ia.x,0,-Da.y,Da.x,0,-ds.y,ds.x,0];return!!G0(t,Qs,eo,to,eh)&&(t=[1,0,0,0,1,0,0,0,1],!!G0(t,Qs,eo,to,eh)&&(th.crossVectors(Ia,Da),t=[th.x,th.y,th.z],G0(t,Qs,eo,to,eh)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(vr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ea)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ea=[new U,new U,new U,new U,new U,new U,new U,new U],vr=new U,Qc=new Ei,Qs=new U,eo=new U,to=new U,Ia=new U,Da=new U,ds=new U,El=new U,eh=new U,th=new U,ps=new U;function G0(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ps.fromArray(n,a);let o=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var P2=new Ei,Cl=new U,H0=new U,ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P2.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cl.subVectors(e,this.center);let t=Cl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Cl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(H0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cl.copy(e.center).add(H0)),this.expandByPoint(Cl.copy(e.center).sub(H0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ta=new U,W0=new U,nh=new U,Ua=new U,q0=new U,ih=new U,X0=new U,ha=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ta)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ta.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ta.copy(this.origin).addScaledVector(this.direction,t),ta.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){W0.copy(e).add(t).multiplyScalar(.5),nh.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(W0);let a=.5*e.distanceTo(t),s=-this.direction.dot(nh),o=Ua.dot(this.direction),c=-Ua.dot(nh),l=Ua.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*c-o,d=s*o-c,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*c)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(W0).addScaledVector(nh,d),p}intersectSphere(e,t){ta.subVectors(e.center,this.origin);let i=ta.dot(this.direction),r=ta.dot(ta)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,ta)!==null}intersectTriangle(e,t,i,r,a){q0.subVectors(t,e),ih.subVectors(i,e),X0.crossVectors(q0,ih);let s,o=this.direction.dot(X0);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ua.subVectors(this.origin,e);let c=s*this.direction.dot(ih.crossVectors(Ua,ih));if(c<0)return null;let l=s*this.direction.dot(q0.cross(Ua));if(l<0||c+l>o)return null;let h=-s*Ua.dot(X0);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/no.setFromMatrixColumn(e,0).length(),a=1/no.setFromMatrixColumn(e,1).length(),s=1/no.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I2,e,D2)}lookAt(e,t,i){let r=this.elements;return Bi.subVectors(e,t),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),za.crossVectors(i,Bi),za.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),za.crossVectors(i,Bi)),za.normalize(),rh.crossVectors(Bi,za),r[0]=za.x,r[4]=rh.x,r[8]=Bi.x,r[1]=za.y,r[5]=rh.y,r[9]=Bi.y,r[2]=za.z,r[6]=rh.z,r[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],x=i[3],y=i[7],M=i[11],P=i[15],A=r[0],O=r[4],_=r[8],I=r[12],B=r[1],C=r[5],V=r[9],W=r[13],X=r[2],Y=r[6],J=r[10],ce=r[14],ee=r[3],he=r[7],te=r[11],q=r[15];return a[0]=s*A+o*B+c*X+l*ee,a[4]=s*O+o*C+c*Y+l*he,a[8]=s*_+o*V+c*J+l*te,a[12]=s*I+o*W+c*ce+l*q,a[1]=h*A+u*B+d*X+p*ee,a[5]=h*O+u*C+d*Y+p*he,a[9]=h*_+u*V+d*J+p*te,a[13]=h*I+u*W+d*ce+p*q,a[2]=m*A+v*B+f*X+g*ee,a[6]=m*O+v*C+f*Y+g*he,a[10]=m*_+v*V+f*J+g*te,a[14]=m*I+v*W+f*ce+g*q,a[3]=x*A+y*B+M*X+P*ee,a[7]=x*O+y*C+M*Y+P*he,a[11]=x*_+y*V+M*J+P*te,a[15]=x*I+y*W+M*ce+P*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*c*u-r*l*u-a*o*d+i*l*d+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*u-t*o*p-a*s*u+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*s*u-i*s*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],x=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,y=m*d*l-h*f*l-m*c*p+s*f*p+h*c*g-s*d*g,M=h*v*l-m*u*l+m*o*p-s*v*p-h*o*g+s*u*g,P=m*u*c-h*v*c-m*o*d+s*v*d+h*o*f-s*u*f,A=t*x+i*y+r*M+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return e[0]=x*O,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*O,e[2]=(o*f*a-v*c*a+v*r*l-i*f*l-o*r*g+i*c*g)*O,e[3]=(u*c*a-o*d*a-u*r*l+i*d*l+o*r*p-i*c*p)*O,e[4]=y*O,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*O,e[6]=(m*c*a-s*f*a-m*r*l+t*f*l+s*r*g-t*c*g)*O,e[7]=(s*d*a-h*c*a+h*r*l-t*d*l-s*r*p+t*c*p)*O,e[8]=M*O,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*O,e[10]=(s*v*a-m*o*a+m*i*l-t*v*l-s*i*g+t*o*g)*O,e[11]=(h*o*a-s*u*a-h*i*l+t*u*l+s*i*p-t*o*p)*O,e[12]=P*O,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*O,e[14]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*f-t*o*f)*O,e[15]=(s*u*r-h*o*r+h*i*c-t*u*c-s*i*d+t*o*d)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,d=a*l,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,x=c*l,y=c*h,M=c*u,P=i.x,A=i.y,O=i.z;return r[0]=(1-(v+g))*P,r[1]=(p+M)*P,r[2]=(m-y)*P,r[3]=0,r[4]=(p-M)*A,r[5]=(1-(d+g))*A,r[6]=(f+x)*A,r[7]=0,r[8]=(m+y)*O,r[9]=(f-x)*O,r[10]=(1-(d+v))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=no.set(r[0],r[1],r[2]).length(),s=no.set(r[4],r[5],r[6]).length(),o=no.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],xr.copy(this);let c=1/a,l=1/s,h=1/o;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=h,xr.elements[9]*=h,xr.elements[10]*=h,t.setFromRotationMatrix(xr),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let c=this.elements,l=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===xs)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Bl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*l,p=(i+r)*h,m,v;if(o===xs)m=(s+a)*u,v=-2*u;else{if(o!==Bl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},no=new U,xr=new Ne,I2=new U(0,0,0),D2=new U(1,1,1),za=new U,rh=new U,Bi=new U,am=new Ne,sm=new dt,Un=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var kl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},U2=0,om=new U,io=new dt,na=new Ne,ah=new U,Rl=new U,z2=new U,F2=new dt,lm=new U(1,0,0),cm=new U(0,1,0),hm=new U(0,0,1),um={type:"added"},N2={type:"removed"},ro={type:"childadded",child:null},j0={type:"childremoved",child:null},si=class n extends ca{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Un,i=new dt,r=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new rt}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ah.copy(e):ah.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?na.lookAt(Rl,ah,this.up):na.lookAt(ah,Rl,this.up),this.quaternion.setFromRotationMatrix(na),r&&(na.extractRotation(r.matrixWorld),io.setFromRotationMatrix(na),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(um),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N2),j0.child=e,this.dispatchEvent(j0),j0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),na.multiply(e.parent.matrixWorld)),e.applyMatrix4(na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(um),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,e,z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,F2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};si.DEFAULT_UP=new U(0,1,0),si.DEFAULT_MATRIX_AUTO_UPDATE=!0,si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yr=new U,ia=new U,$0=new U,ra=new U,ao=new U,so=new U,dm=new U,Y0=new U,Z0=new U,K0=new U,J0=new Ye,Q0=new Ye,ed=new Ye,_r=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yr.subVectors(e,t),r.cross(yr);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){yr.subVectors(r,t),ia.subVectors(i,t),$0.subVectors(e,t);let s=yr.dot(yr),o=yr.dot(ia),c=yr.dot($0),l=ia.dot(ia),h=ia.dot($0),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(s*h-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,ra)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ra.x),c.addScaledVector(s,ra.y),c.addScaledVector(o,ra.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return J0.setScalar(0),Q0.setScalar(0),ed.setScalar(0),J0.fromBufferAttribute(e,t),Q0.fromBufferAttribute(e,i),ed.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(J0,a.x),s.addScaledVector(Q0,a.y),s.addScaledVector(ed,a.z),s}static isFrontFacing(e,t,i,r){return yr.subVectors(i,t),ia.subVectors(e,t),yr.cross(ia).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yr.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),.5*yr.cross(ia).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ao.subVectors(r,i),so.subVectors(a,i),Y0.subVectors(e,i);let c=ao.dot(Y0),l=so.dot(Y0);if(c<=0&&l<=0)return t.copy(i);Z0.subVectors(e,r);let h=ao.dot(Z0),u=so.dot(Z0);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(ao,s);K0.subVectors(e,a);let p=ao.dot(K0),m=so.dot(K0);if(m>=0&&p<=m)return t.copy(a);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(so,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return dm.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(dm,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(ao,s).addScaledVector(so,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},sh={h:0,s:0,l:0};function td(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=xd(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=td(s,a,e+1/3),this.g=td(s,a,e),this.b=td(s,a,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=bn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let i=E1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Ft.fromWorkingColorSpace(mi.copy(this),e),65536*Math.round(_t(255*mi.r,0,255))+256*Math.round(_t(255*mi.g,0,255))+Math.round(_t(255*mi.b,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(mi.copy(this),t);let i=mi.r,r=mi.g,a=mi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case i:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-i)/u+2;break;case a:c=(i-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=bn){Ft.fromWorkingColorSpace(mi.copy(this),e);let t=mi.r,i=mi.g,r=mi.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Fa),this.setHSL(Fa.h+e,Fa.s+t,Fa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fa),e.getHSL(sh);let i=Dl(Fa.h,sh.h,t),r=Dl(Fa.s,sh.s,t),a=Dl(Fa.l,sh.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Je;Je.NAMES=E1;var B2=0,Va=class extends ca{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ci=class extends Va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},aa=O2();function O2(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function k2(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=_t(n,-65504,65504),aa.floatView[0]=n;let e=aa.uint32View[0],t=e>>23&511;return aa.baseTable[t]+((8388607&e)>>aa.shiftTable[t])}function V2(n){let e=n>>10;return aa.uint32View[0]=aa.mantissaTable[aa.offsetTable[e]+(1023&n)]+aa.exponentTable[e],aa.floatView[0]}var Ya={toHalfFloat:k2,fromHalfFloat:V2},On=new U,oh=new Se,nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vd,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oh.fromBufferAttribute(this,t),oh.applyMatrix3(e),this.setXY(t,oh.x,oh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ho(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ai(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array),r=Ai(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array),r=Ai(r,this.array),a=Ai(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vd&&(e.usage=this.usage),e}};var Vl=class extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gl=class extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ge=class extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},G2=0,$i=new Ne,nd=new si,oo=new U,Oi=new Ei,Ll=new Ei,ti=new U,pt=class n extends ca{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?Gl:Vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new rt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ge(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Oi.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ll.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Oi.min,Ll.min),Oi.expandByPoint(ti),ti.addVectors(Oi.max,Ll.max),Oi.expandByPoint(ti)):(Oi.expandByPoint(Ll.min),Oi.expandByPoint(Ll.max))}Oi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)ti.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(ti));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ti.fromBufferAttribute(o,l),c&&(oo.fromBufferAttribute(e,l),ti.add(oo)),r=Math.max(r,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new U,c[_]=new U;let l=new U,h=new U,u=new U,d=new Se,p=new Se,m=new Se,v=new U,f=new U;function g(_,I,B){l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,B),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,I),m.fromBufferAttribute(a,B),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),o[_].add(v),o[I].add(v),o[B].add(v),c[_].add(f),c[I].add(f),c[B].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,I=x.length;_<I;++_){let B=x[_],C=B.start;for(let V=C,W=C+B.count;V<W;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new U,M=new U,P=new U,A=new U;function O(_){P.fromBufferAttribute(r,_),A.copy(P);let I=o[_];y.copy(I),y.sub(P.multiplyScalar(P.dot(I))).normalize(),M.crossVectors(A,I);let B=M.dot(c[_])<0?-1:1;s.setXYZW(_,y.x,y.y,y.z,B)}for(let _=0,I=x.length;_<I;++_){let B=x[_],C=B.start;for(let V=C,W=C+B.count;V<W;V+=3)O(e.getX(V+0)),O(e.getX(V+1)),O(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new U,a=new U,s=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pm=new Ne,fs=new ha,lh=new ni,fm=new U,ch=new U,hh=new U,uh=new U,id=new U,dh=new U,mm=new U,ph=new U,je=class extends si{constructor(e=new pt,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){dh.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(id.fromBufferAttribute(u,e),s?dh.addScaledVector(id,h):dh.addScaledVector(id.sub(t),h))}t.add(dh)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),lh.copy(i.boundingSphere),lh.applyMatrix4(a),fs.copy(e.ray).recast(e.near),lh.containsPoint(fs.origin)===!1&&(fs.intersectSphere(lh,fm)===null||fs.origin.distanceToSquared(fm)>(e.far-e.near)**2))return;pm.copy(a).invert(),fs.copy(e.ray).applyMatrix4(pm),i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,fs)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=fh(this,g,e,i,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=fh(this,s,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=fh(this,g,e,i,l,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)r=fh(this,s,e,i,l,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function fh(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,ch),n.getVertexPosition(c,hh),n.getVertexPosition(l,uh);let h=(function(u,d,p,m,v,f,g,x){let y;if(y=d.side===1?m.intersectTriangle(g,f,v,!0,x):m.intersectTriangle(v,f,g,d.side===0,x),y===null)return null;ph.copy(x),ph.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(ph);return M<p.near||M>p.far?null:{distance:M,point:ph.clone(),object:u}})(n,e,t,i,ch,hh,uh,mm);if(h){let u=new U;_r.getBarycoord(mm,ch,hh,uh,u),r&&(h.uv=_r.getInterpolatedAttribute(r,o,c,l,u,new Se)),a&&(h.uv1=_r.getInterpolatedAttribute(a,o,c,l,u,new Se)),s&&(h.normal=_r.getInterpolatedAttribute(s,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};_r.getNormal(ch,hh,uh,d.normal),h.face=d,h.barycoord=u}return h}var Ki=class n extends pt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,x,y,M,P,A,O,_,I){let B=M/O,C=P/_,V=M/2,W=P/2,X=A/2,Y=O+1,J=_+1,ce=0,ee=0,he=new U;for(let te=0;te<J;te++){let q=te*C-W;for(let K=0;K<Y;K++){let ue=K*B-V;he[v]=ue*x,he[f]=q*y,he[g]=X,l.push(he.x,he.y,he.z),he[v]=0,he[f]=0,he[g]=A>0?1:-1,h.push(he.x,he.y,he.z),u.push(K/O),u.push(1-te/_),ce+=1}}for(let te=0;te<_;te++)for(let q=0;q<O;q++){let K=d+q+Y*te,ue=d+q+Y*(te+1),Q=d+(q+1)+Y*(te+1),pe=d+(q+1)+Y*te;c.push(K,ue,pe),c.push(ue,Q,pe),ee+=6}o.addGroup(p,ee,I),p+=ee,d+=ce}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function xi(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let r in i)e[r]=i[r]}return e}function dp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var C1={clone:Cs,merge:xi},Vt=class extends Va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ji=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Na=new U,gm=new Se,vm=new Se,In=class extends Ji{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*vo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*po*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*vo*Math.atan(Math.tan(.5*po*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Na.x,Na.y).multiplyScalar(-e/Na.z),Na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Na.x,Na.y).multiplyScalar(-e/Na.z)}getViewSize(e,t){return this.getViewBounds(e,gm,vm),t.subVectors(vm,gm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*po*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=-90,_o=class extends si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(lo,1,e,t);r.layers=this.layers,this.add(r);let a=new In(lo,1,e,t);a.layers=this.layers,this.add(a);let s=new In(lo,1,e,t);s.layers=this.layers,this.add(s);let o=new In(lo,1,e,t);o.layers=this.layers,this.add(o);let c=new In(lo,1,e,t);c.layers=this.layers,this.add(c);let l=new In(lo,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===xs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Bl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hl=class extends Kt{constructor(e,t,i,r,a,s,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ts,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),a=new Vt({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new je(r,a),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=dn),new _o(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Wl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var SM=new U;var wM=new U,TM=new U,AM=new U,EM=new Se,CM=new Se,RM=new Ne,LM=new U,PM=new U,IM=new U,DM=new Se,UM=new Se,zM=new Se;var FM=new U,NM=new U;var xm=new U,ym=new Ye,_m=new Ye,H2=new U,Mm=new Ne,mh=new U,rd=new ni,bm=new Ne,ad=new ha,Br=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pd,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mh),this.boundingBox.expandByPoint(mh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mh),this.boundingSphere.expandByPoint(mh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(r),e.ray.intersectsSphere(rd)!==!1&&(bm.copy(r).invert(),ad.copy(e.ray).applyMatrix4(bm),this.boundingBox!==null&&ad.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ad)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;ym.fromBufferAttribute(r.attributes.skinIndex,e),_m.fromBufferAttribute(r.attributes.skinWeight,e),xm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=_m.getComponent(a);if(s!==0){let o=ym.getComponent(a);Mm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(H2.copy(xm).applyMatrix4(Mm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},ii=class extends si{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends Kt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,u,d){super(null,s,o,c,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sm=new Ne,W2=new Ne,Or=class n{constructor(e=[],t=[]){this.uuid=$a(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:W2;Sm.multiplyMatrices(o,t[a]),Sm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Vn(t,e,e,wn,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new ii),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},gi=class extends nt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},co=new Ne,wm=new Ne,gh=[],Tm=new Ei,q2=new Ne,Pl=new je,Il=new ni,er=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,q2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),Tm.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(Tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),Il.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Pl.geometry=this.geometry,Pl.material=this.material,Pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),e.ray.intersectsSphere(Il)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,co),wm.multiplyMatrices(i,co),Pl.matrixWorld=wm,Pl.raycast(e,gh);for(let s=0,o=gh.length;s<o;s++){let c=gh[s];c.instanceId=a,c.object=this,t.push(c)}gh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(r*this.count),r,this.count,Io,vi));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},sd=new U,X2=new U,j2=new rt,Nr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=sd.subVectors(i,t).cross(X2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j2.getNormalMatrix(e),r=this.coplanarPoint(sd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new ni,vh=new U,ua=class{constructor(e=new Nr,t=new Nr,i=new Nr,r=new Nr,a=new Nr,s=new Nr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],x=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-a,d-l,f-p,M-g).normalize(),i[1].setComponents(c+a,d+l,f+p,M+g).normalize(),i[2].setComponents(c+s,d+h,f+m,M+x).normalize(),i[3].setComponents(c-s,d-h,f-m,M-x).normalize(),i[4].setComponents(c-o,d-u,f-v,M-y).normalize(),t===xs)i[5].setComponents(c+o,d+u,f+v,M+y).normalize();else{if(t!==Bl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vh.x=r.normal.x>0?e.max.x:e.min.x,vh.y=r.normal.y>0?e.max.y:e.min.y,vh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},BM=new Ne,OM=new Je(1,1,1),kM=new ua,VM=new Ei,GM=new ni,HM=new U,WM=new U,qM=new U,XM=new yd,jM=new je;var $M=new U,YM=new U,ZM=new Ne,KM=new ha,JM=new ni,QM=new U,e3=new U;var t3=new U,n3=new U;var i3=new Ne,r3=new ha,a3=new ni,s3=new U;var zn=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ql=class extends Kt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xl=class extends Kt{constructor(e,t,i,r,a,s,o,c,l,h=1026){if(h!==go&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===go&&(i=ja),i===void 0&&h===vs&&(i=1020),super(null,r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zi,this.minFilter=c!==void 0?c:Zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Se:new U);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],s=[],o=new U,c=new Ne;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new U)}a[0]=new U,s[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_t(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(_t(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends ki{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lh=class extends bo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function pp(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var xh=new U,od=new pp,ld=new pp,cd=new pp,So=class extends ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(xh.subVectors(r[0],r[1]).add(r[0]),o=xh);let u=r[l%a],d=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(xh.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=xh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),od.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),ld.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),cd.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(od.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),ld.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),cd.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(od.calc(h),ld.calc(h),cd.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ul(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function zl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var jl=class extends ki{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(zl(e,r.x,a.x,s.x,o.x),zl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ph=class extends ki{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(zl(e,r.x,a.x,s.x,o.x),zl(e,r.y,a.y,s.y,o.y),zl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends ki{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ih=class extends ki{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends ki{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ul(e,r.x,a.x,s.x),Ul(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends ki{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ul(e,r.x,a.x,s.x),Ul(e,r.y,a.y,s.y),Ul(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Am(o,c.x,l.x,h.x,u.x),Am(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Lh,CatmullRomCurve3:So,CubicBezierCurve:jl,CubicBezierCurve3:Ph,EllipseCurve:bo,LineCurve:$l,LineCurve3:Ih,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Zl,SplineCurve:Kl}),Uh=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Dh[r.type]().fromJSON(r))}return this}},wo=class extends Uh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $l(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Yl(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new jl(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Kl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new bo(e,t,i,r,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class n extends pt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=_t(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,u=new U,d=new Se,p=new U,m=new U,v=new U,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,M=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*P,s.push(u.x,u.y,u.z),d.x=x/t,d.y=A/(e.length-1),o.push(d.x,d.y);let O=c[3*A+0]*M,_=c[3*A+1],I=c[3*A+0]*P;l.push(O,_,I)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,P=M,A=M+e.length,O=M+e.length+1,_=M+1;a.push(P,A,_),a.push(O,_,A)}this.setIndex(a),this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(o,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},zh=class n extends ys{constructor(e=1,t=1,i=4,r=8){let a=new wo;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},To=class n extends pt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new U,h=new Se;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(o,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mr=class n extends pt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function x(y){let M=m,P=new Se,A=new U,O=0,_=y===!0?e:t,I=y===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,f*I,0),d.push(0,I,0),p.push(.5,.5),m++;let B=m;for(let C=0;C<=r;C++){let V=C/r*c+o,W=Math.cos(V),X=Math.sin(V);A.x=_*X,A.y=f*I,A.z=_*W,u.push(A.x,A.y,A.z),d.push(0,I,0),P.x=.5*W+.5,P.y=.5*X*I+.5,p.push(P.x,P.y),m++}for(let C=0;C<r;C++){let V=M+C,W=B+C;y===!0?h.push(W,W+1,V):h.push(W+1,W,V),O+=3}l.addGroup(g,O,y===!0?1:2),g+=O}(function(){let y=new U,M=new U,P=0,A=(t-e)/i;for(let O=0;O<=a;O++){let _=[],I=O/a,B=I*(t-e)+e;for(let C=0;C<=r;C++){let V=C/r,W=V*c+o,X=Math.sin(W),Y=Math.cos(W);M.x=B*X,M.y=-I*i+f,M.z=B*Y,u.push(M.x,M.y,M.z),y.set(X,A,Y).normalize(),d.push(y.x,y.y,y.z),p.push(V,1-I),_.push(m++)}v.push(_)}for(let O=0;O<r;O++)for(let _=0;_<a;_++){let I=v[_][O],B=v[_+1][O],C=v[_+1][O+1],V=v[_][O+1];(e>0||_!==0)&&(h.push(I,B,V),P+=3),(t>0||_!==a-1)&&(h.push(B,C,V),P+=3)}l.addGroup(g,P,0),g+=P})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fh=class n extends Mr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class n extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let x=0;x<=f;x++){g[x]=[];let y=d.clone().lerp(m,x/f),M=p.clone().lerp(m,x/f),P=f-x;for(let A=0;A<=P;A++)g[x][A]=A===0&&x===f?y:y.clone().lerp(M,A/P)}for(let x=0;x<f;x++)for(let y=0;y<2*(f-x)-1;y++){let M=Math.floor(y/2);y%2==0?(c(g[x][M+1]),c(g[x+1][M]),c(g[x][M])):(c(g[x][M+1]),c(g[x+1][M+1]),c(g[x+1][M]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,m=new U,v=new U;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new U;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new U;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new U,v=new U,f=new U,g=new U,x=new Se,y=new Se,M=new Se;for(let P=0,A=0;P<a.length;P+=9,A+=6){m.set(a[P+0],a[P+1],a[P+2]),v.set(a[P+3],a[P+4],a[P+5]),f.set(a[P+6],a[P+7],a[P+8]),x.set(s[A+0],s[A+1]),y.set(s[A+2],s[A+3]),M.set(s[A+4],s[A+5]),g.copy(m).add(v).add(f).divideScalar(3);let O=u(g);h(x,A+0,m,O),h(y,A+2,v,O),h(M,A+4,f,O)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],x=Math.max(v,f,g),y=Math.min(v,f,g);x>.9&&y<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(a.slice(),3)),this.setAttribute("uv",new Ge(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Nh=class n extends Ga{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yh=new U,_h=new U,hd=new U,Mh=new _r,Bh=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(po*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=Mh;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Mh.getNormal(hd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,M=u[x],P=u[y],A=Mh[h[x]],O=Mh[h[y]],_=`${M}_${P}`,I=`${P}_${M}`;I in d&&d[I]?(hd.dot(d[I].normal)<=a&&(p.push(A.x,A.y,A.z),p.push(O.x,O.y,O.z)),d[I]=null):_ in d||(d[_]={index0:l[x],index1:l[y],normal:hd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];yh.fromBufferAttribute(o,v),_h.fromBufferAttribute(o,f),p.push(yh.x,yh.y,yh.z),p.push(_h.x,_h.y,_h.z)}this.setAttribute("position",new Ge(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Jl=class extends wo{constructor(e){super(e),this.uuid=$a(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new wo().fromJSON(r))}return this}},$2=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Em(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,h,u,d,p;if(i&&(a=(function(m,v,f,g){let x=[],y,M,P,A,O;for(y=0,M=v.length;y<M;y++)P=v[y]*g,A=y<M-1?v[y+1]*g:m.length,O=Em(m,P,A,g,!1),O===O.next&&(O.steiner=!0),x.push(nx(O));for(x.sort(Q2),y=0;y<x.length;y++)f=ex(x[y],f);return f})(n,e,a,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Ql(a,s,t,o,c,p,0),s};function Em(n,e,t,i,r){let a,s;if(r===(function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Cm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Cm(a,n[a],n[a+1],s);return s&&Cu(s,s.next)&&(tc(s),s=s.next),s}function _s(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Cu(i,i.next)&&fn(i.prev,i,i.next)!==0)i=i.next;else{if(tc(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ql(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=_d(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,x,y,M,P,A,O,_=1;do{for(g=v,v=null,M=null,P=0;g;){for(P++,x=g,A=0,f=0;f<_&&(A++,x=x.nextZ,x);f++);for(O=_;A>0||O>0&&x;)A!==0&&(O===0||!x||g.z<=x.z)?(y=g,g=g.nextZ,A--):(y=x,x=x.nextZ,O--),M?M.nextZ=y:v=y,y.prevZ=M,M=y;g=x}M.nextZ=null,_*=2}while(P>1)})(m)})(n,i,r,a);let o,c,l=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,a?Z2(n,i,r,a):Y2(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),tc(n),n=c.next,l=c.next;else if((n=c)===l){s?s===1?Ql(n=K2(_s(n),e,t),e,t,i,r,a,2):s===2&&J2(n,e,t,i,r,a):Ql(_s(n),e,t,i,r,a,1);break}}function Y2(n){let e=n.prev,t=n,i=n.next;if(fn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<c?o<l?o:l:c<l?c:l,d=r>a?r>s?r:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&uo(r,o,a,c,s,l,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Z2(n,e,t,i){let r=n.prev,a=n,s=n.next;if(fn(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,u=a.y,d=s.y,p=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,g=_d(p,m,e,t,i),x=_d(v,f,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&uo(o,h,c,u,l,d,y.x,y.y)&&fn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&uo(o,h,c,u,l,d,M.x,M.y)&&fn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&uo(o,h,c,u,l,d,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&uo(o,h,c,u,l,d,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function K2(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Cu(r,a)&&R1(r,i,i.next,a)&&ec(r,a)&&ec(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),tc(i),tc(i.next),i=n=a),i=i.next}while(i!==n);return _s(i)}function J2(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ix(s,o)){let c=L1(s,o);return s=_s(s,s.next),c=_s(c,c.next),Ql(s,e,t,i,r,a,0),void Ql(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Q2(n,e){return n.x-e.x}function ex(n,e){let t=(function(r,a){let s,o=a,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do l>=o.x&&o.x>=d&&l!==o.x&&uo(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),ec(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&tx(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=L1(t,n);return _s(i,i.next),_s(t,t.next)}function tx(n,e){return fn(n.prev,n,e.prev)<0&&fn(e.next,n,n.next)<0}function _d(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function nx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function uo(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ix(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&R1(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ec(n,e)&&ec(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(fn(n.prev,n,e.prev)||fn(n,e.prev,e))||Cu(n,e)&&fn(n.prev,n,n.next)>0&&fn(e.prev,e,e.next)>0)}function fn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cu(n,e){return n.x===e.x&&n.y===e.y}function R1(n,e,t,i){let r=Sh(fn(n,e,t)),a=Sh(fn(n,e,i)),s=Sh(fn(t,i,n)),o=Sh(fn(t,i,e));return r!==a&&s!==o||!(r!==0||!bh(n,t,e))||!(a!==0||!bh(n,i,e))||!(s!==0||!bh(t,n,i))||!(o!==0||!bh(t,e,i))}function bh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sh(n){return n>0?1:n<0?-1:0}function ec(n,e){return fn(n.prev,n,n.next)<0?fn(n,e,n.next)>=0&&fn(n,n.prev,e)>=0:fn(n,e,n.prev)<0||fn(n,n.next,e)<0}function L1(n,e){let t=new Md(n.i,n.x,n.y),i=new Md(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Cm(n,e,t,i){let r=new Md(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function tc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Md(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var oa=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Rm(e),Lm(i,e);let s=e.length;t.forEach(Rm);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Lm(i,t[c]);let o=$2(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Rm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Oh=class n extends pt{constructor(e=new Jl([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:rx,y,M,P,A,O,_=!1;g&&(y=g.getSpacedPoints(h),_=!0,d=!1,M=g.computeFrenetFrames(h,!1),P=new U,A=new U,O=new U),d||(f=0,p=0,m=0,v=0);let I=o.extractPoints(l),B=I.shape,C=I.holes;if(!oa.isClockWise(B)){B=B.reverse();for(let G=0,D=C.length;G<D;G++){let E=C[G];oa.isClockWise(E)&&(C[G]=E.reverse())}}let V=oa.triangulateShape(B,C),W=B;for(let G=0,D=C.length;G<D;G++){let E=C[G];B=B.concat(E)}function X(G,D,E){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(D,E)}let Y=B.length,J=V.length;function ce(G,D,E){let b,w,k,ae=G.x-D.x,H=G.y-D.y,S=E.x-G.x,R=E.y-G.y,j=ae*ae+H*H,ne=ae*R-H*S;if(Math.abs(ne)>Number.EPSILON){let Z=Math.sqrt(j),se=Math.sqrt(S*S+R*R),fe=D.x-H/Z,ge=D.y+ae/Z,be=((E.x-R/se-fe)*R-(E.y+S/se-ge)*S)/(ae*R-H*S);b=fe+ae*be-G.x,w=ge+H*be-G.y;let oe=b*b+w*w;if(oe<=2)return new Se(b,w);k=Math.sqrt(oe/2)}else{let Z=!1;ae>Number.EPSILON?S>Number.EPSILON&&(Z=!0):ae<-Number.EPSILON?S<-Number.EPSILON&&(Z=!0):Math.sign(H)===Math.sign(R)&&(Z=!0),Z?(b=-H,w=ae,k=Math.sqrt(j)):(b=ae,w=H,k=Math.sqrt(j/2))}return new Se(b/k,w/k)}let ee=[];for(let G=0,D=W.length,E=D-1,b=G+1;G<D;G++,E++,b++)E===D&&(E=0),b===D&&(b=0),ee[G]=ce(W[G],W[E],W[b]);let he=[],te,q=ee.concat();for(let G=0,D=C.length;G<D;G++){let E=C[G];te=[];for(let b=0,w=E.length,k=w-1,ae=b+1;b<w;b++,k++,ae++)k===w&&(k=0),ae===w&&(ae=0),te[b]=ce(E[b],E[k],E[ae]);he.push(te),q=q.concat(te)}for(let G=0;G<f;G++){let D=G/f,E=p*Math.cos(D*Math.PI/2),b=m*Math.sin(D*Math.PI/2)+v;for(let w=0,k=W.length;w<k;w++){let ae=X(W[w],ee[w],b);Q(ae.x,ae.y,-E)}for(let w=0,k=C.length;w<k;w++){let ae=C[w];te=he[w];for(let H=0,S=ae.length;H<S;H++){let R=X(ae[H],te[H],b);Q(R.x,R.y,-E)}}}let K=m+v;for(let G=0;G<Y;G++){let D=d?X(B[G],q[G],K):B[G];_?(A.copy(M.normals[0]).multiplyScalar(D.x),P.copy(M.binormals[0]).multiplyScalar(D.y),O.copy(y[0]).add(A).add(P),Q(O.x,O.y,O.z)):Q(D.x,D.y,0)}for(let G=1;G<=h;G++)for(let D=0;D<Y;D++){let E=d?X(B[D],q[D],K):B[D];_?(A.copy(M.normals[G]).multiplyScalar(E.x),P.copy(M.binormals[G]).multiplyScalar(E.y),O.copy(y[G]).add(A).add(P),Q(O.x,O.y,O.z)):Q(E.x,E.y,u/h*G)}for(let G=f-1;G>=0;G--){let D=G/f,E=p*Math.cos(D*Math.PI/2),b=m*Math.sin(D*Math.PI/2)+v;for(let w=0,k=W.length;w<k;w++){let ae=X(W[w],ee[w],b);Q(ae.x,ae.y,u+E)}for(let w=0,k=C.length;w<k;w++){let ae=C[w];te=he[w];for(let H=0,S=ae.length;H<S;H++){let R=X(ae[H],te[H],b);_?Q(R.x,R.y+y[h-1].y,y[h-1].x+E):Q(R.x,R.y,u+E)}}}function ue(G,D){let E=G.length;for(;--E>=0;){let b=E,w=E-1;w<0&&(w=G.length-1);for(let k=0,ae=h+2*f;k<ae;k++){let H=Y*k,S=Y*(k+1);L(D+b+H,D+w+H,D+w+S,D+b+S)}}}function Q(G,D,E){c.push(G),c.push(D),c.push(E)}function pe(G,D,E){T(G),T(D),T(E);let b=r.length/3,w=x.generateTopUV(i,r,b-3,b-2,b-1);F(w[0]),F(w[1]),F(w[2])}function L(G,D,E,b){T(G),T(D),T(b),T(D),T(E),T(b);let w=r.length/3,k=x.generateSideWallUV(i,r,w-6,w-3,w-2,w-1);F(k[0]),F(k[1]),F(k[3]),F(k[1]),F(k[2]),F(k[3])}function T(G){r.push(c[3*G+0]),r.push(c[3*G+1]),r.push(c[3*G+2])}function F(G){a.push(G.x),a.push(G.y)}(function(){let G=r.length/3;if(d){let D=0,E=Y*D;for(let b=0;b<J;b++){let w=V[b];pe(w[2]+E,w[1]+E,w[0]+E)}D=h+2*f,E=Y*D;for(let b=0;b<J;b++){let w=V[b];pe(w[0]+E,w[1]+E,w[2]+E)}}else{for(let D=0;D<J;D++){let E=V[D];pe(E[2],E[1],E[0])}for(let D=0;D<J;D++){let E=V[D];pe(E[0]+Y*h,E[1]+Y*h,E[2]+Y*h)}}i.addGroup(G,r.length/3-G,0)})(),(function(){let G=r.length/3,D=0;ue(W,D),D+=W.length;for(let E=0,b=C.length;E<b;E++){let w=C[E];ue(w,D),D+=w.length}i.addGroup(G,r.length/3-G,1)})()}this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Dh[r.type]().fromJSON(r)),new n(i,e.options)}},rx={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new Se(s,1-c),new Se(l,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(h,1-u),new Se(p,1-m),new Se(f,1-g)]}},kh=class n extends Ga{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vh=class n extends Ga{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qt=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let x=g*d-s;for(let y=0;y<l;y++){let M=y*u-a;m.push(M,-x,0),v.push(0,0,1),f.push(y/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let y=x+l*g,M=x+l*(g+1),P=x+1+l*(g+1),A=x+1+l*g;p.push(y,M,A),p.push(M,P,A)}this.setIndex(p),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ha=class n extends pt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new U,m=new Se;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let x=g+f,y=x,M=x+i+1,P=x+i+2,A=x+1;o.push(y,M,A),o.push(M,P,A)}}this.setIndex(o),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gh=class n extends pt{constructor(e=new Jl([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;oa.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let x=m[f];oa.isClockWise(x)===!0&&(m[f]=x.reverse())}let v=oa.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let x=m[f];p=p.concat(x)}for(let f=0,g=p.length;f<g;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let f=0,g=v.length;f<g;f++){let x=v[f],y=x[0]+u,M=x[1]+u,P=x[2]+u;i.push(y,M,P),c+=3}}this.setIndex(i),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},tr=class n extends pt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],u=new U,d=new U,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let x=[],y=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(r+A*a)*Math.sin(s+y*o),u.y=e*Math.cos(s+y*o),u.z=e*Math.sin(r+A*a)*Math.sin(s+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(A+M,1-y),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let y=h[g][x+1],M=h[g][x],P=h[g+1][x],A=h[g+1][x+1];(g!==0||s>0)&&p.push(y,M,A),(g!==i-1||c<Math.PI)&&p.push(M,P,A)}this.setIndex(p),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hh=class n extends Ga{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ao=class n extends pt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,x=(r+1)*p+m;s.push(v,f,x),s.push(f,g,x)}this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Wh=class n extends pt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new U,d=new U,p=new U,m=new U,v=new U,f=new U,g=new U;for(let y=0;y<=i;++y){let M=y/i*a*Math.PI*2;x(M,a,s,e,p),x(M+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let P=0;P<=r;++P){let A=P/r*Math.PI*2,O=-t*Math.cos(A),_=t*Math.sin(A);u.x=p.x+(O*g.x+_*v.x),u.y=p.y+(O*g.y+_*v.y),u.z=p.z+(O*g.z+_*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(y/i),h.push(P/r)}}for(let y=1;y<=i;y++)for(let M=1;M<=r;M++){let P=(r+1)*(y-1)+(M-1),A=(r+1)*y+(M-1),O=(r+1)*y+M,_=(r+1)*(y-1)+M;o.push(P,A,_),o.push(A,O,_)}function x(y,M,P,A,O){let _=Math.cos(y),I=Math.sin(y),B=P/M*y,C=Math.cos(B);O.x=A*(2+C)*.5*_,O.y=A*(2+C)*I*.5,O.z=A*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},qh=class n extends pt{constructor(e=new Zl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,c=new U,l=new Se,h=new U,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],x=s.binormals[f];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,P=Math.sin(M),A=-Math.cos(M);c.x=A*g.x+P*x.x,c.y=A*g.y+P*x.y,c.z=A*g.z+P*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let x=(r+1)*(f-1)+(g-1),y=(r+1)*f+(g-1),M=(r+1)*f+g,P=(r+1)*(f-1)+g;m.push(x,y,P),m.push(y,M,P)}})()})(),this.setIndex(m),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xh=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,a=new U;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),Pm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Pm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ge(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Pm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var o3=Object.freeze({__proto__:null,BoxGeometry:Ki,CapsuleGeometry:zh,CircleGeometry:To,ConeGeometry:Fh,CylinderGeometry:Mr,DodecahedronGeometry:Nh,EdgesGeometry:Bh,ExtrudeGeometry:Oh,IcosahedronGeometry:kh,LatheGeometry:ys,OctahedronGeometry:Vh,PlaneGeometry:qt,PolyhedronGeometry:Ga,RingGeometry:Ha,ShapeGeometry:Gh,SphereGeometry:tr,TetrahedronGeometry:Hh,TorusGeometry:Ao,TorusKnotGeometry:Wh,TubeGeometry:qh,WireframeGeometry:Xh});var Rt=class extends Va{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jh=class extends Va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends Va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wh(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ax(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ms=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends Ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case md:a=e,o=2*t-i;break;case gd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case md:s=e,c=2*i-t;break;case gd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*v+.5*m,M=p*f-p*v;for(let P=0;P!==o;++P)a[P]=g*s[h+P]+x*s[l+P]+y*s[c+P]+M*s[u+P];return a}},Zh=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[c+d]*h;return a}},Kh=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wh(t,this.TimeBufferType),this.values=wh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wh(e.times,Array),values:wh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fl:t=this.InterpolantFactoryMethodDiscrete;break;case Eh:t=this.InterpolantFactoryMethodLinear;break;case Th:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fl;case this.InterpolantFactoryMethodLinear:return Eh;case this.InterpolantFactoryMethodSmooth:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&ax(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Th,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yi.prototype.TimeBufferType=Float32Array,Yi.prototype.ValueBufferType=Float32Array,Yi.prototype.DefaultInterpolation=Eh;var Ba=class extends Yi{constructor(e,t,i){super(e,t,i)}};Ba.prototype.ValueTypeName="bool",Ba.prototype.ValueBufferType=Array,Ba.prototype.DefaultInterpolation=Fl,Ba.prototype.InterpolantFactoryMethodLinear=void 0,Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends Yi{};Jh.prototype.ValueTypeName="color";var Qh=class extends Yi{};Qh.prototype.ValueTypeName="number";var eu=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)dt.slerpFlat(a,0,s,l-o,s,l,c);return a}},nc=class extends Yi{InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};nc.prototype.ValueTypeName="quaternion",nc.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Yi{constructor(e,t,i){super(e,t,i)}};Oa.prototype.ValueTypeName="string",Oa.prototype.ValueBufferType=Array,Oa.prototype.DefaultInterpolation=Fl,Oa.prototype.InterpolantFactoryMethodLinear=void 0,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Yi{};tu.prototype.ValueTypeName="vector";var bd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},nu=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},P1=new nu,Eo=class{constructor(e){this.manager=e!==void 0?e:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var iu=class extends Eo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=bd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=xo("img");function c(){h(),bd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var bs=class extends Eo{constructor(e){super(e)}load(e,t,i,r){let a=new Kt,s=new iu(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},ic=class extends si{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rc=class extends ic{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ud=new Ne,Im=new U,Dm=new U,Sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Im.setFromMatrixPosition(e.matrixWorld),t.position.copy(Im),Dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dm),t.updateMatrixWorld(),ud.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var l3=new Ne,c3=new U,h3=new U;var ac=class extends Ji{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=class extends Sd{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new wd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ws=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var u3=new Ne,d3=new Ne,p3=new Ne;var ru=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var f3=new U,m3=new dt,g3=new U,v3=new U;var x3=new U,y3=new dt,_3=new U,M3=new U;var fp="\\[\\]\\.:\\/",sx=new RegExp("["+fp+"]","g"),dd="[^"+fp+"]",ox="[^"+fp.replace("\\.","")+"]",lx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dd)+/(WCOD+)?/.source.replace("WCOD",ox)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd)+"$"),cx=["material","materials","bones","map"],ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);cx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=class{constructor(n,e,t){let i=t||ln.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray],ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b3=new Float32Array(1);var S3=new Ne;var w3=new Se;var T3=new U,A3=new U;var E3=new U;var C3=new U,R3=new Ne,L3=new Ne;var P3=new U,I3=new Je,D3=new Je;var U3=new U,z3=new U,F3=new U;var N3=new U,B3=new Ji;var O3=new Ei;var k3=new U;function mp(n,e,t,i){let r=(function(a){switch(a){case br:case Pd:return{byteLength:1,components:1};case Lo:case Id:case Sn:return{byteLength:2,components:1};case _u:case Mu:return{byteLength:2,components:4};case ja:case yu:case vi:return{byteLength:4,components:1};case Dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case Io:case bu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case wn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function tg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ux(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var yt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Fe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},nr={basic:{uniforms:xi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:xi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:xi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:xi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:xi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:xi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:xi([Fe.points,Fe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:xi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:xi([Fe.common,Fe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:xi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:xi([Fe.sprite,Fe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:xi([Fe.common,Fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:xi([Fe.lights,Fe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};nr.physical={uniforms:xi([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Ru={r:0,b:0,g:0},Rs=new Un,dx=new Ne;function px(n,e,t,i,r,a,s){let o=new Je(0),c,l,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(Ru,dp(n)),i.buffers.color.setClear(Ru.r,Ru.g,Ru.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,x=m(f);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===cc)?(l===void 0&&(l=new je(new Ki(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Cs(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Rs.copy(g.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Rs)),l.material.toneMapped=Ft.getTransfer(x.colorSpace)!==jt,u===x&&d===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new je(new qt(2,2),new Vt({name:"BackgroundMaterial",uniforms:Cs(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Co,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(x.colorSpace)!==jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}}}function fx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let x=[],y=[],M=[];for(let P=0;P<t;P++)x[P]=0,y[P]=0,M[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let y=a.newAttributes,M=a.enabledAttributes,P=a.attributeDivisors;y[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),P[g]!==x&&(n.vertexAttribDivisor(g,x),P[g]=x)}function p(){let g=a.newAttributes,x=a.enabledAttributes;for(let y=0,M=x.length;y<M;y++)x[y]!==g[y]&&(n.disableVertexAttribArray(y),x[y]=0)}function m(g,x,y,M,P,A,O){O===!0?n.vertexAttribIPointer(g,x,y,P,A):n.vertexAttribPointer(g,x,y,M,P,A)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,y,M,P){let A=!1,O=(function(_,I,B){let C=B.wireframe===!0,V=i[_.id];V===void 0&&(V={},i[_.id]=V);let W=V[I.id];W===void 0&&(W={},V[I.id]=W);let X=W[C];return X===void 0&&(X=l(n.createVertexArray()),W[C]=X),X})(M,y,x);a!==O&&(a=O,o(a.object)),A=(function(_,I,B,C){let V=a.attributes,W=I.attributes,X=0,Y=B.getAttributes();for(let J in Y)if(Y[J].location>=0){let ce=V[J],ee=W[J];if(ee===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ce===void 0||ce.attribute!==ee||ee&&ce.data!==ee.data)return!0;X++}return a.attributesNum!==X||a.index!==C})(g,M,y,P),A&&(function(_,I,B,C){let V={},W=I.attributes,X=0,Y=B.getAttributes();for(let J in Y)if(Y[J].location>=0){let ce=W[J];ce===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor));let ee={};ee.attribute=ce,ce&&ce.data&&(ee.data=ce.data),V[J]=ee,X++}a.attributes=V,a.attributesNum=X,a.index=C})(g,M,y,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(_,I,B,C){h();let V=C.attributes,W=B.getAttributes(),X=I.defaultAttributeValues;for(let Y in W){let J=W[Y];if(J.location>=0){let ce=V[Y];if(ce===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),ce!==void 0){let ee=ce.normalized,he=ce.itemSize,te=e.get(ce);if(te===void 0)continue;let q=te.buffer,K=te.type,ue=te.bytesPerElement,Q=K===n.INT||K===n.UNSIGNED_INT||ce.gpuType===yu;if(ce.isInterleavedBufferAttribute){let pe=ce.data,L=pe.stride,T=ce.offset;if(pe.isInstancedInterleavedBuffer){for(let F=0;F<J.locationSize;F++)d(J.location+F,pe.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let F=0;F<J.locationSize;F++)u(J.location+F);n.bindBuffer(n.ARRAY_BUFFER,q);for(let F=0;F<J.locationSize;F++)m(J.location+F,he/J.locationSize,K,ee,L*ue,(T+he/J.locationSize*F)*ue,Q)}else{if(ce.isInstancedBufferAttribute){for(let pe=0;pe<J.locationSize;pe++)d(J.location+pe,ce.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let pe=0;pe<J.locationSize;pe++)u(J.location+pe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let pe=0;pe<J.locationSize;pe++)m(J.location+pe,he/J.locationSize,K,ee,he*ue,he/J.locationSize*pe*ue,Q)}}else if(X!==void 0){let ee=X[Y];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(J.location,ee);break;case 3:n.vertexAttrib3fv(J.location,ee);break;case 4:n.vertexAttrib4fv(J.location,ee);break;default:n.vertexAttrib1fv(J.location,ee)}}}}p()})(g,x,y,M),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let x=i[g];for(let y in x){let M=x[y];for(let P in M)c(M[P].object),delete M[P];delete x[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let y in x){let M=x[y];for(let P in M)c(M[P].object),delete M[P];delete x[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let y=i[x];if(y[g.id]===void 0)continue;let M=y[g.id];for(let P in M)c(M[P].object),delete M[P];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function mx(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*c[u];t.update(h,i,1)}}}function gx(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===wn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==br&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==vi&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function vx(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Nr,o=new rt,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,y=d;x!==m;++x,y+=4)s.copy(h[x]).applyMatrix4(g,o),s.normal.toArray(v,y),v[y+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,x=4*g,y=f.clippingState||null;c.value=y,y=l(p,u,x,d);for(let M=0;M!==x;++M)y[M]=t[M];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function xx(n){let e=new WeakMap;function t(r,a){return a===gu?r.mapping=Ts:a===vu&&(r.mapping=As),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===gu||a===vu){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Mo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var I1=[.125,.215,.35,.446,.526,.582],uc=20,gp=new ac,D1=new Je,vp=null,xp=0,yp=0,_p=!1,Ps=(1+Math.sqrt(5))/2,Do=1/Ps,U1=[new U(-Ps,Do,0),new U(Ps,Do,0),new U(-Do,0,Ps),new U(Do,0,Ps),new U(0,Ps,-Do),new U(0,Ps,Do),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){vp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vp,xp,yp),this._renderer.xr.enabled=_p,e.scissorTest=!1,Lu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Sn,format:wn,colorSpace:la,depthBuffer:!1},r=z1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z1(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,u=s-4+1+I1.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>s-4?m=I1[d-s+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,x=[f,f,g,f,g,g,f,f,g,g,f,g],y=6,M=6,P=3,A=2,O=1,_=new Float32Array(P*M*y),I=new Float32Array(A*M*y),B=new Float32Array(O*M*y);for(let V=0;V<y;V++){let W=V%3*2/3-1,X=V>2?0:-1,Y=[W,X,0,W+2/3,X,0,W+2/3,X+1,0,W,X,0,W+2/3,X+1,0,W,X+1,0];_.set(Y,P*M*V),I.set(x,A*M*V);let J=[V,V,V,V,V,V];B.set(J,O*M*V)}let C=new pt;C.setAttribute("position",new nt(_,P)),C.setAttribute("uv",new nt(I,A)),C.setAttribute("faceIndex",new nt(B,O)),o.push(C),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(uc),h=new U(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:uc,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Lp(),fragmentShader:`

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
		`,blending:Wa,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,gp)}_sceneToCubeUV(e,t,i,r){let a=new In(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(D1),c.toneMapping=pa,c.autoClear=!1;let u=new Ci({name:"PMREM.Background",side:Ri,depthWrite:!1,depthTest:!1}),d=new je(new Ki,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(D1),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;Lu(r,f*g,v>2?g:0,g,g),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ts||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=N1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F1());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Lu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,gp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=U1[(r-a-1)%U1.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new je(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):uc;v>uc&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<uc;++M){let P=M/m,A=Math.exp(-P*P/2);f.push(A),M===0?g+=A:M<v&&(g+=2*A)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[r];Lu(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,gp)}};function z1(n,e,t){let i=new Dn(n,e,t);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function F1(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lp(),fragmentShader:`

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
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function N1(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function Lp(){return`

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
	`}function yx(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===gu||a===vu,o=a===Ts||a===As;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Is(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Is(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function _x(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Mx(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let x=v[f+0],y=v[f+1],M=v[f+2];l.push(x,y,y,M,M,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let x=f+0,y=f+1,M=f+2;l.push(x,y,y,M,M,x)}}}let p=new(up(l)?Gl:Vl)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function bx(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function Sx(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function wx(n,e,t){let i=new WeakMap,r=new Ye;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let y=s.attributes.position.count*x,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*M*4*h),A=new ka(P,y,M,h);A.type=vi,A.needsUpdate=!0;let O=4*x;for(let I=0;I<h;I++){let B=v[I],C=f[I],V=g[I],W=y*M*4*I;for(let X=0;X<B.count;X++){let Y=X*O;d===!0&&(r.fromBufferAttribute(B,X),P[W+Y+0]=r.x,P[W+Y+1]=r.y,P[W+Y+2]=r.z,P[W+Y+3]=0),p===!0&&(r.fromBufferAttribute(C,X),P[W+Y+4]=r.x,P[W+Y+5]=r.y,P[W+Y+6]=r.z,P[W+Y+7]=0),m===!0&&(r.fromBufferAttribute(V,X),P[W+Y+8]=r.x,P[W+Y+9]=r.y,P[W+Y+10]=r.z,P[W+Y+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:A,size:new Se(y,M)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Tx(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var ng=new Kt,B1=new Xl(1,1),ig=new ka,rg=new yo,ag=new Hl,O1=[],k1=[],V1=new Float32Array(16),G1=new Float32Array(9),H1=new Float32Array(4);function zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=O1[r];if(a===void 0&&(a=new Float32Array(r),O1[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function $n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Du(n,e){let t=k1[e];t===void 0&&(t=new Int32Array(e),k1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ex(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2fv(this.addr,e),Yn(t,e)}}function Cx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($n(t,e))return;n.uniform3fv(this.addr,e),Yn(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4fv(this.addr,e),Yn(t,e)}}function Lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if($n(t,i))return;H1.set(i),n.uniformMatrix2fv(this.addr,!1,H1),Yn(t,i)}}function Px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if($n(t,i))return;G1.set(i),n.uniformMatrix3fv(this.addr,!1,G1),Yn(t,i)}}function Ix(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if($n(t,i))return;V1.set(i),n.uniformMatrix4fv(this.addr,!1,V1),Yn(t,i)}}function Dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ux(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2iv(this.addr,e),Yn(t,e)}}function zx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;n.uniform3iv(this.addr,e),Yn(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4iv(this.addr,e),Yn(t,e)}}function Nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2uiv(this.addr,e),Yn(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;n.uniform3uiv(this.addr,e),Yn(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4uiv(this.addr,e),Yn(t,e)}}function Vx(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(B1.compareFunction=lp,a=B1):a=ng,t.setTexture2D(e||a,r)}function Gx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rg,r)}function Hx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ag,r)}function Wx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ig,r)}function qx(n,e){n.uniform1fv(this.addr,e)}function Xx(n,e){let t=zo(e,this.size,2);n.uniform2fv(this.addr,t)}function jx(n,e){let t=zo(e,this.size,3);n.uniform3fv(this.addr,t)}function $x(n,e){let t=zo(e,this.size,4);n.uniform4fv(this.addr,t)}function Yx(n,e){let t=zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zx(n,e){let t=zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kx(n,e){let t=zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jx(n,e){n.uniform1iv(this.addr,e)}function Qx(n,e){n.uniform2iv(this.addr,e)}function ey(n,e){n.uniform3iv(this.addr,e)}function ty(n,e){n.uniform4iv(this.addr,e)}function ny(n,e){n.uniform1uiv(this.addr,e)}function iy(n,e){n.uniform2uiv(this.addr,e)}function ry(n,e){n.uniform3uiv(this.addr,e)}function ay(n,e){n.uniform4uiv(this.addr,e)}function sy(n,e,t){let i=this.cache,r=e.length,a=Du(t,r);$n(i,a)||(n.uniform1iv(this.addr,a),Yn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||ng,a[s])}function oy(n,e,t){let i=this.cache,r=e.length,a=Du(t,r);$n(i,a)||(n.uniform1iv(this.addr,a),Yn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||rg,a[s])}function ly(n,e,t){let i=this.cache,r=e.length,a=Du(t,r);$n(i,a)||(n.uniform1iv(this.addr,a),Yn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ag,a[s])}function cy(n,e,t){let i=this.cache,r=e.length,a=Du(t,r);$n(i,a)||(n.uniform1iv(this.addr,a),Yn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||ig,a[s])}var bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Lx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Dx;case 35667:case 35671:return Ux;case 35668:case 35672:return zx;case 35669:case 35673:return Fx;case 5125:return Nx;case 36294:return Bx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}})(t.type)}},Sp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return qx;case 35664:return Xx;case 35665:return jx;case 35666:return $x;case 35674:return Yx;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}})(t.type)}},wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Mp=/(\w+)(\])?(\[|\.)?/g;function W1(n,e){n.seq.push(e),n.map[e.id]=e}function hy(n,e,t){let i=n.name,r=i.length;for(Mp.lastIndex=0;;){let a=Mp.exec(i),s=Mp.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){W1(t,l===void 0?new bp(o,n,e):new Sp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new wp(o),W1(t,h)),t=h}}}var Uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);hy(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function q1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var uy=0,X1=new rt;function j1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function dy(n,e){let t=(function(i){Ft._getMatrix(X1,Ft.workingColorSpace,i);let r=`mat3( ${X1.elements.map((a=>a.toFixed(4)))} )`;switch(Ft.getTransfer(i)){case Nl:return[r,"LinearTransferOETF"];case jt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function py(n,e){let t;switch(e){case Qm:t="Linear";break;case e1:t="Reinhard";break;case t1:t="Cineon";break;case mu:t="ACESFilmic";break;case i1:t="AgX";break;case r1:t="Neutral";break;case n1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pu=new U;function fy(){return Ft.getLuminanceCoefficients(Pu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Pu.x.toFixed(4)}, ${Pu.y.toFixed(4)}, ${Pu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dc(n){return n!==""}function $1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Y1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tp(n){return n.replace(my,vy)}var gy=new Map;function vy(n,e){let t=yt[e];if(t===void 0){let i=gy.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Tp(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z1(n){return n.replace(xy,yy)}function yy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function K1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function _y(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(C){let V="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Ad?V="SHADOWMAP_TYPE_PCF":C.shadowMapType===au?V="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===kr&&(V="SHADOWMAP_TYPE_VSM"),V})(t),l=(function(C){let V="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case Ts:case As:V="ENVMAP_TYPE_CUBE";break;case cc:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(C){let V="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===As&&(V="ENVMAP_MODE_REFRACTION"),V})(t),u=(function(C){let V="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Zm:V="ENVMAP_BLENDING_MULTIPLY";break;case Km:V="ENVMAP_BLENDING_MIX";break;case Jm:V="ENVMAP_BLENDING_ADD"}return V})(t),d=(function(C){let V=C.envMapCubeUVHeight;if(V===null)return null;let W=Math.log2(V)-2,X=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:X,maxMip:W}})(t),p=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",C.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)})(t),m=(function(C){let V=[];for(let W in C){let X=C[W];X!==!1&&V.push("#define "+W+" "+X)}return V.join(`
`)})(a),v=r.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dc).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dc).join(`
`),g.length>0&&(g+=`
`)):(f=[K1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),g=[K1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pa?"#define TONE_MAPPING":"",t.toneMapping!==pa?yt.tonemapping_pars_fragment:"",t.toneMapping!==pa?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,dy("linearToOutputTexel",t.outputColorSpace),fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dc).join(`
`)),s=Tp(s),s=$1(s,t),s=Y1(s,t),o=Tp(o),o=$1(o,t),o=Y1(o,t),s=Z1(s),o=Z1(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+f+s,M=x+g+o,P=q1(r,r.VERTEX_SHADER,y),A=q1(r,r.FRAGMENT_SHADER,M);function O(C){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(v).trim(),W=r.getShaderInfoLog(P).trim(),X=r.getShaderInfoLog(A).trim(),Y=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,P,A);else{let ce=j1(r,P,"vertex"),ee=j1(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+ce+`
`+ee)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):W!==""&&X!==""||(J=!1);J&&(C.diagnostics={runnable:Y,programLog:V,vertexShader:{log:W,prefix:f},fragmentShader:{log:X,prefix:g}})}r.deleteShader(P),r.deleteShader(A),_=new Uo(r,v),I=(function(V,W){let X={},Y=V.getProgramParameter(W,V.ACTIVE_ATTRIBUTES);for(let J=0;J<Y;J++){let ce=V.getActiveAttrib(W,J),ee=ce.name,he=1;ce.type===V.FLOAT_MAT2&&(he=2),ce.type===V.FLOAT_MAT3&&(he=3),ce.type===V.FLOAT_MAT4&&(he=4),X[ee]={type:ce.type,location:V.getAttribLocation(W,ee),locationSize:he}}return X})(r,v)}let _,I;r.attachShader(v,P),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&O(this),_},this.getAttributes=function(){return I===void 0&&O(this),I};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var My=0,Ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ep(e),t.set(e,i)),i}},Ep=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function by(n,e,t,i,r,a,s){let o=new kl,c=new Ap,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,y,M){let P=y.fog,A=M.geometry,O=f.isMeshStandardMaterial?y.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||O),I=_&&_.mapping===cc?_.image.height:null,B=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let C=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,V=C!==void 0?C.length:0,W,X,Y,J,ce=0;if(A.morphAttributes.position!==void 0&&(ce=1),A.morphAttributes.normal!==void 0&&(ce=2),A.morphAttributes.color!==void 0&&(ce=3),B){let Bt=nr[B];W=Bt.vertexShader,X=Bt.fragmentShader}else W=f.vertexShader,X=f.fragmentShader,c.update(f),Y=c.getVertexShaderID(f),J=c.getFragmentShaderID(f);let ee=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),te=M.isInstancedMesh===!0,q=M.isBatchedMesh===!0,K=!!f.map,ue=!!f.matcap,Q=!!_,pe=!!f.aoMap,L=!!f.lightMap,T=!!f.bumpMap,F=!!f.normalMap,G=!!f.displacementMap,D=!!f.emissiveMap,E=!!f.metalnessMap,b=!!f.roughnessMap,w=f.anisotropy>0,k=f.clearcoat>0,ae=f.dispersion>0,H=f.iridescence>0,S=f.sheen>0,R=f.transmission>0,j=w&&!!f.anisotropyMap,ne=k&&!!f.clearcoatMap,Z=k&&!!f.clearcoatNormalMap,se=k&&!!f.clearcoatRoughnessMap,fe=H&&!!f.iridescenceMap,ge=H&&!!f.iridescenceThicknessMap,be=S&&!!f.sheenColorMap,oe=S&&!!f.sheenRoughnessMap,Ae=!!f.specularMap,Pe=!!f.specularColorMap,ye=!!f.specularIntensityMap,_e=R&&!!f.transmissionMap,Ce=R&&!!f.thicknessMap,Ue=!!f.gradientMap,Xe=!!f.alphaMap,it=f.alphaTest>0,We=!!f.alphaHash,st=!!f.extensions,ut=pa;f.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(ut=n.toneMapping));let $={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:W,fragmentShader:X,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:J,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:q,batchingColor:q&&M._colorsTexture!==null,instancing:te,instancingColor:te&&M.instanceColor!==null,instancingMorph:te&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:la,alphaToCoverage:!!f.alphaToCoverage,map:K,matcap:ue,envMap:Q,envMapMode:Q&&_.mapping,envMapCubeUVHeight:I,aoMap:pe,lightMap:L,bumpMap:T,normalMap:F,displacementMap:d&&G,emissiveMap:D,normalMapObjectSpace:F&&f.normalMapType===m1,normalMapTangentSpace:F&&f.normalMapType===f1,metalnessMap:E,roughnessMap:b,anisotropy:w,anisotropyMap:j,clearcoat:k,clearcoatMap:ne,clearcoatNormalMap:Z,clearcoatRoughnessMap:se,dispersion:ae,iridescence:H,iridescenceMap:fe,iridescenceThicknessMap:ge,sheen:S,sheenColorMap:be,sheenRoughnessMap:oe,specularMap:Ae,specularColorMap:Pe,specularIntensityMap:ye,transmission:R,transmissionMap:_e,thicknessMap:Ce,gradientMap:Ue,opaque:f.transparent===!1&&f.blending===sc&&f.alphaToCoverage===!1,alphaMap:Xe,alphaTest:it,alphaHash:We,combine:f.combine,mapUv:K&&v(f.map.channel),aoMapUv:pe&&v(f.aoMap.channel),lightMapUv:L&&v(f.lightMap.channel),bumpMapUv:T&&v(f.bumpMap.channel),normalMapUv:F&&v(f.normalMap.channel),displacementMapUv:G&&v(f.displacementMap.channel),emissiveMapUv:D&&v(f.emissiveMap.channel),metalnessMapUv:E&&v(f.metalnessMap.channel),roughnessMapUv:b&&v(f.roughnessMap.channel),anisotropyMapUv:j&&v(f.anisotropyMap.channel),clearcoatMapUv:ne&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:oe&&v(f.sheenRoughnessMap.channel),specularMapUv:Ae&&v(f.specularMap.channel),specularColorMapUv:Pe&&v(f.specularColorMap.channel),specularIntensityMapUv:ye&&v(f.specularIntensityMap.channel),transmissionMapUv:_e&&v(f.transmissionMap.channel),thicknessMapUv:Ce&&v(f.thicknessMap.channel),alphaMapUv:Xe&&v(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(F||w),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!A.attributes.uv&&(K||Xe),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:M.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ce,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:K&&f.map.isVideoTexture===!0&&Ft.getTransfer(f.map.colorSpace)===jt,decodeVideoTextureEmissive:D&&f.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(f.emissiveMap.colorSpace)===jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Xt,flipSided:f.side===Ri,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:st&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&f.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(g,f),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],x;if(g){let y=nr[g];x=C1.clone(y.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let y=0,M=h.length;y<M;y++){let P=h[y];if(P.cacheKey===g){x=P,++x.usedTimes;break}}return x===void 0&&(x=new _y(n,g,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Sy(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function wy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function J1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Q1(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||wy),i.length>1&&i.sort(o||J1),r.length>1&&r.sort(o||J1)}}}function Ty(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Q1,n.set(e,[r])):t>=i.length?(r=new Q1,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U}}return n[e.id]=t,t}}}var Ey=0;function Cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ry(n){let e=new Ay,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new U);let r=new U,a=new Ne,s=new Ne;return{setup:function(o){let c=0,l=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,x=0,y=0,M=0,P=0;o.sort(Cy);for(let O=0,_=o.length;O<_;O++){let I=o[O],B=I.color,C=I.intensity,V=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=B.r*C,l+=B.g*C,h+=B.b*C;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],C);P++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,J=t.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=I.shadow.matrix,f++}i.directional[u]=X,u++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(B).multiplyScalar(C),X.distance=V,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[p]=X;let Y=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,Y.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[p]=Y.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.spotShadow[p]=J,i.spotShadowMap[p]=W,x++}p++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(B).multiplyScalar(C),X.halfWidth.set(.5*I.width,0,0),X.halfHeight.set(0,.5*I.height,0),i.rectArea[m]=X,m++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Y=I.shadow,J=t.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=I.shadow.matrix,g++}i.point[d]=X,d++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(C),X.groundColor.copy(I.groundColor).multiplyScalar(C),i.hemi[v]=X,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===u&&A.pointLength===d&&A.spotLength===p&&A.rectAreaLength===m&&A.hemiLength===v&&A.numDirectionalShadows===f&&A.numPointShadows===g&&A.numSpotShadows===x&&A.numSpotMaps===y&&A.numLightProbes===P||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=P,A.directionalLength=u,A.pointLength=d,A.spotLength=p,A.rectAreaLength=m,A.hemiLength=v,A.numDirectionalShadows=f,A.numPointShadows=g,A.numSpotShadows=x,A.numSpotMaps=y,A.numLightProbes=P,i.version=Ey++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),l++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function eg(n){let e=new Ry(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Ly(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new eg(n),e.set(t,[a])):i>=r.length?(a=new eg(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function Py(n,e,t){let i=new ua,r=new Se,a=new Se,s=new Ye,o=new jh({depthPacking:p1}),c=new $h,l={},h=t.maxTextureSize,u={[Co]:Ri,[Ri]:Co,[Xt]:Xt},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ad;let g=this.type;function x(A,O){let _=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(O,null,_,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(O,null,_,p,v,null)}function y(A,O,_,I){let B=null,C=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)B=C;else if(B=_.isPointLight===!0?c:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let V=B.uuid,W=O.uuid,X=l[V];X===void 0&&(X={},l[V]=X);let Y=X[W];Y===void 0&&(Y=B.clone(),X[W]=Y,O.addEventListener("dispose",P)),B=Y}return B.visible=O.visible,B.wireframe=O.wireframe,B.side=I===kr?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:u[O.side],B.alphaMap=O.alphaMap,B.alphaTest=O.alphaTest,B.map=O.map,B.clipShadows=O.clipShadows,B.clippingPlanes=O.clippingPlanes,B.clipIntersection=O.clipIntersection,B.displacementMap=O.displacementMap,B.displacementScale=O.displacementScale,B.displacementBias=O.displacementBias,B.wireframeLinewidth=O.wireframeLinewidth,B.linewidth=O.linewidth,_.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=_),B}function M(A,O,_,I,B){if(A.visible===!1)return;if(A.layers.test(O.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===kr)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let V=e.update(A),W=A.material;if(Array.isArray(W)){let X=V.groups;for(let Y=0,J=X.length;Y<J;Y++){let ce=X[Y],ee=W[ce.materialIndex];if(ee&&ee.visible){let he=y(A,ee,I,B);A.onBeforeShadow(n,A,O,_,V,he,ce),n.renderBufferDirect(_,null,V,he,A,ce),A.onAfterShadow(n,A,O,_,V,he,ce)}}}else if(W.visible){let X=y(A,W,I,B);A.onBeforeShadow(n,A,O,_,V,X,null),n.renderBufferDirect(_,null,V,X,A,null),A.onAfterShadow(n,A,O,_,V,X,null)}}let C=A.children;for(let V=0,W=C.length;V<W;V++)M(C[V],O,_,I,B)}function P(A){A.target.removeEventListener("dispose",P);for(let O in l){let _=l[O],I=A.target.uuid;I in _&&(_[I].dispose(),delete _[I])}}this.render=function(A,O,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let I=n.getRenderTarget(),B=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Wa),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let W=g!==kr&&this.type===kr,X=g===kr&&this.type!==kr;for(let Y=0,J=A.length;Y<J;Y++){let ce=A[Y],ee=ce.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let he=ee.getFrameExtents();if(r.multiply(he),a.copy(ee.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/he.x),r.x=a.x*he.x,ee.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/he.y),r.y=a.y*he.y,ee.mapSize.y=a.y)),ee.map===null||W===!0||X===!0){let q=this.type!==kr?{minFilter:Zi,magFilter:Zi}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Dn(r.x,r.y,q),ee.map.texture.name=ce.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let te=ee.getViewportCount();for(let q=0;q<te;q++){let K=ee.getViewport(q);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),V.viewport(s),ee.updateMatrices(ce,q),i=ee.getFrustum(),M(O,_,ee.camera,ce,this.type)}ee.isPointLightShadow!==!0&&this.type===kr&&x(ee,_),ee.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(I,B,C)}}var Iy={[lu]:cu,[hu]:pu,[uu]:fu,[lc]:du,[cu]:lu,[pu]:hu,[fu]:uu,[du]:lc};function Dy(n,e){let t=new function(){let b=!1,w=new Ye,k=null,ae=new Ye(0,0,0,0);return{setMask:function(H){k===H||b||(n.colorMask(H,H,H,H),k=H)},setLocked:function(H){b=H},setClear:function(H,S,R,j,ne){ne===!0&&(H*=j,S*=j,R*=j),w.set(H,S,R,j),ae.equals(w)===!1&&(n.clearColor(H,S,R,j),ae.copy(w))},reset:function(){b=!1,k=null,ae.set(-1,0,0,0)}}},i=new function(){let b=!1,w=!1,k=null,ae=null,H=null;return{setReversed:function(S){if(w!==S){let R=e.get("EXT_clip_control");w?R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT):R.clipControlEXT(R.LOWER_LEFT_EXT,R.NEGATIVE_ONE_TO_ONE_EXT);let j=H;H=null,this.setClear(j)}w=S},getReversed:function(){return w},setTest:function(S){S?Q(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(S){k===S||b||(n.depthMask(S),k=S)},setFunc:function(S){if(w&&(S=Iy[S]),ae!==S){switch(S){case lu:n.depthFunc(n.NEVER);break;case cu:n.depthFunc(n.ALWAYS);break;case hu:n.depthFunc(n.LESS);break;case lc:n.depthFunc(n.LEQUAL);break;case uu:n.depthFunc(n.EQUAL);break;case du:n.depthFunc(n.GEQUAL);break;case pu:n.depthFunc(n.GREATER);break;case fu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=S}},setLocked:function(S){b=S},setClear:function(S){H!==S&&(w&&(S=1-S),n.clearDepth(S),H=S)},reset:function(){b=!1,k=null,ae=null,H=null,w=!1}}},r=new function(){let b=!1,w=null,k=null,ae=null,H=null,S=null,R=null,j=null,ne=null;return{setTest:function(Z){b||(Z?Q(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Z){w===Z||b||(n.stencilMask(Z),w=Z)},setFunc:function(Z,se,fe){k===Z&&ae===se&&H===fe||(n.stencilFunc(Z,se,fe),k=Z,ae=se,H=fe)},setOp:function(Z,se,fe){S===Z&&R===se&&j===fe||(n.stencilOp(Z,se,fe),S=Z,R=se,j=fe)},setLocked:function(Z){b=Z},setClear:function(Z){ne!==Z&&(n.clearStencil(Z),ne=Z)},reset:function(){b=!1,w=null,k=null,ae=null,H=null,S=null,R=null,j=null,ne=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,y=null,M=new Je(0,0,0),P=0,A=!1,O=null,_=null,I=null,B=null,C=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=X>=2);let J=null,ce={},ee=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),te=new Ye().fromArray(ee),q=new Ye().fromArray(he);function K(b,w,k,ae){let H=new Uint8Array(4),S=n.createTexture();n.bindTexture(b,S),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let R=0;R<k;R++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(w,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(w+R,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return S}let ue={};function Q(b){o[b]!==!0&&(n.enable(b),o[b]=!0)}function pe(b){o[b]!==!1&&(n.disable(b),o[b]=!1)}ue[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),Q(n.DEPTH_TEST),i.setFunc(lc),G(!1),D(Td),Q(n.CULL_FACE),F(Wa);let L={[Ro]:n.FUNC_ADD,[Fm]:n.FUNC_SUBTRACT,[Nm]:n.FUNC_REVERSE_SUBTRACT};L[Bm]=n.MIN,L[Om]=n.MAX;let T={[da]:n.ZERO,[Xa]:n.ONE,[su]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[qm]:n.SRC_ALPHA_SATURATE,[Hm]:n.DST_COLOR,[Vm]:n.DST_ALPHA,[km]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[Wm]:n.ONE_MINUS_DST_COLOR,[Gm]:n.ONE_MINUS_DST_ALPHA,[Xm]:n.CONSTANT_COLOR,[jm]:n.ONE_MINUS_CONSTANT_COLOR,[$m]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function F(b,w,k,ae,H,S,R,j,ne,Z){if(b!==Wa){if(d===!1&&(Q(n.BLEND),d=!0),b===qa)H=H||w,S=S||k,R=R||ae,w===m&&H===g||(n.blendEquationSeparate(L[w],L[H]),m=w,g=H),k===v&&ae===f&&S===x&&R===y||(n.blendFuncSeparate(T[k],T[ae],T[S],T[R]),v=k,f=ae,x=S,y=R),j.equals(M)!==!1&&ne===P||(n.blendColor(j.r,j.g,j.b,ne),M.copy(j),P=ne),p=b,A=!1;else if(b!==p||Z!==A){if(m===Ro&&g===Ro||(n.blendEquation(n.FUNC_ADD),m=Ro,g=Ro),Z)switch(b){case sc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ed:n.blendFunc(n.ONE,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ed:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,f=null,x=null,y=null,M.set(0,0,0),P=0,p=b,A=Z}}else d===!0&&(pe(n.BLEND),d=!1)}function G(b){O!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),O=b)}function D(b){b!==Um?(Q(n.CULL_FACE),b!==_&&(b===Td?n.cullFace(n.BACK):b===zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),_=b}function E(b,w,k){b?(Q(n.POLYGON_OFFSET_FILL),B===w&&C===k||(n.polygonOffset(w,k),B=w,C=k)):pe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:Q,disable:pe,bindFramebuffer:function(b,w){return c[b]!==w&&(n.bindFramebuffer(b,w),c[b]=w,b===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=w),b===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(b,w){let k=h,ae=!1;if(b){k=l.get(w),k===void 0&&(k=[],l.set(w,k));let H=b.textures;if(k.length!==H.length||k[0]!==n.COLOR_ATTACHMENT0){for(let S=0,R=H.length;S<R;S++)k[S]=n.COLOR_ATTACHMENT0+S;k.length=H.length,ae=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,ae=!0);ae&&n.drawBuffers(k)},useProgram:function(b){return u!==b&&(n.useProgram(b),u=b,!0)},setBlending:F,setMaterial:function(b,w){b.side===Xt?pe(n.CULL_FACE):Q(n.CULL_FACE);let k=b.side===Ri;w&&(k=!k),G(k),b.blending===sc&&b.transparent===!1?F(Wa):F(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let ae=b.stencilWrite;r.setTest(ae),ae&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),E(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:D,setLineWidth:function(b){b!==I&&(W&&n.lineWidth(b),I=b)},setPolygonOffset:E,setScissorTest:function(b){b?Q(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=n.TEXTURE0+V-1),J!==b&&(n.activeTexture(b),J=b)},bindTexture:function(b,w,k){k===void 0&&(k=J===null?n.TEXTURE0+V-1:J);let ae=ce[k];ae===void 0&&(ae={type:void 0,texture:void 0},ce[k]=ae),ae.type===b&&ae.texture===w||(J!==k&&(n.activeTexture(k),J=k),n.bindTexture(b,w||ue[b]),ae.type=b,ae.texture=w)},unbindTexture:function(){let b=ce[J];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,w){let k=s.get(w);k===void 0&&(k=new WeakMap,s.set(w,k));let ae=k.get(b);ae===void 0&&(ae=n.getUniformBlockIndex(w,b.name),k.set(b,ae))},uniformBlockBinding:function(b,w){let k=s.get(w).get(b);a.get(w)!==k&&(n.uniformBlockBinding(w,k,b.__bindingPointIndex),a.set(w,k))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){te.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),te.copy(b))},viewport:function(b){q.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),q.copy(b))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},J=null,ce={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,y=null,M=new Je(0,0,0),P=0,A=!1,O=null,_=null,I=null,B=null,C=null,te.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Uy(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return p?new OffscreenCanvas(L,T):xo("canvas")}function v(L,T,F){let G=1,D=pe(L);if((D.width>F||D.height>F)&&(G=F/Math.max(D.width,D.height)),G<1){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let E=Math.floor(G*D.width),b=Math.floor(G*D.height);u===void 0&&(u=m(E,b));let w=T?m(E,b):u;return w.width=E,w.height=b,w.getContext("2d").drawImage(L,0,0,E,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+E+"x"+b+")."),w}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),L}return L}function f(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,T,F,G,D=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let E=T;if(T===n.RED&&(F===n.FLOAT&&(E=n.R32F),F===n.HALF_FLOAT&&(E=n.R16F),F===n.UNSIGNED_BYTE&&(E=n.R8)),T===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(E=n.R8UI),F===n.UNSIGNED_SHORT&&(E=n.R16UI),F===n.UNSIGNED_INT&&(E=n.R32UI),F===n.BYTE&&(E=n.R8I),F===n.SHORT&&(E=n.R16I),F===n.INT&&(E=n.R32I)),T===n.RG&&(F===n.FLOAT&&(E=n.RG32F),F===n.HALF_FLOAT&&(E=n.RG16F),F===n.UNSIGNED_BYTE&&(E=n.RG8)),T===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(E=n.RG8UI),F===n.UNSIGNED_SHORT&&(E=n.RG16UI),F===n.UNSIGNED_INT&&(E=n.RG32UI),F===n.BYTE&&(E=n.RG8I),F===n.SHORT&&(E=n.RG16I),F===n.INT&&(E=n.RG32I)),T===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(E=n.RGB8UI),F===n.UNSIGNED_SHORT&&(E=n.RGB16UI),F===n.UNSIGNED_INT&&(E=n.RGB32UI),F===n.BYTE&&(E=n.RGB8I),F===n.SHORT&&(E=n.RGB16I),F===n.INT&&(E=n.RGB32I)),T===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(E=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(E=n.RGBA16UI),F===n.UNSIGNED_INT&&(E=n.RGBA32UI),F===n.BYTE&&(E=n.RGBA8I),F===n.SHORT&&(E=n.RGBA16I),F===n.INT&&(E=n.RGBA32I)),T===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(E=n.RGB9_E5),T===n.RGBA){let b=D?Nl:Ft.getTransfer(G);F===n.FLOAT&&(E=n.RGBA32F),F===n.HALF_FLOAT&&(E=n.RGBA16F),F===n.UNSIGNED_BYTE&&(E=b===jt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(E=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(E=n.RGB5_A1)}return E!==n.R16F&&E!==n.R32F&&E!==n.RG16F&&E!==n.RG32F&&E!==n.RGBA16F&&E!==n.RGBA32F||e.get("EXT_color_buffer_float"),E}function M(L,T){let F;return L?T===null||T===ja||T===Po?F=n.DEPTH24_STENCIL8:T===vi?F=n.DEPTH32F_STENCIL8:T===Lo&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ja||T===Po?F=n.DEPTH_COMPONENT24:T===vi?F=n.DEPTH_COMPONENT32F:T===Lo&&(F=n.DEPTH_COMPONENT16),F}function P(L,T){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zi&&L.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=L.target;T.removeEventListener("dispose",A),(function(F){let G=i.get(F);if(G.__webglInit===void 0)return;let D=F.source,E=d.get(D);if(E){let b=E[G.__cacheKey];b.usedTimes--,b.usedTimes===0&&_(F),Object.keys(E).length===0&&d.delete(D)}i.remove(F)})(T),T.isVideoTexture&&h.delete(T)}function O(L){let T=L.target;T.removeEventListener("dispose",O),(function(F){let G=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(G.__webglFramebuffer[E]))for(let b=0;b<G.__webglFramebuffer[E].length;b++)n.deleteFramebuffer(G.__webglFramebuffer[E][b]);else n.deleteFramebuffer(G.__webglFramebuffer[E]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[E])}else{if(Array.isArray(G.__webglFramebuffer))for(let E=0;E<G.__webglFramebuffer.length;E++)n.deleteFramebuffer(G.__webglFramebuffer[E]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let E=0;E<G.__webglColorRenderbuffer.length;E++)G.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[E]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let D=F.textures;for(let E=0,b=D.length;E<b;E++){let w=i.get(D[E]);w.__webglTexture&&(n.deleteTexture(w.__webglTexture),s.memory.textures--),i.remove(D[E])}i.remove(F)})(T)}function _(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let F=L.source;delete d.get(F)[T.__cacheKey],s.memory.textures--}let I=0;function B(L,T){let F=i.get(L);if(L.isVideoTexture&&(function(G){let D=s.render.frame;h.get(G)!==D&&(h.set(G,D),G.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){let G=L.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void J(F,L,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+T)}let C={[kn]:n.REPEAT,[mo]:n.CLAMP_TO_EDGE,[Ah]:n.MIRRORED_REPEAT},V={[Zi]:n.NEAREST,[s1]:n.NEAREST_MIPMAP_NEAREST,[hc]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[xu]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},W={[g1]:n.NEVER,[b1]:n.ALWAYS,[v1]:n.LESS,[lp]:n.LEQUAL,[x1]:n.EQUAL,[M1]:n.GEQUAL,[y1]:n.GREATER,[_1]:n.NOTEQUAL};function X(L,T){if(T.type!==vi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==dn&&T.magFilter!==xu&&T.magFilter!==hc&&T.magFilter!==jn&&T.minFilter!==dn&&T.minFilter!==xu&&T.minFilter!==hc&&T.minFilter!==jn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,C[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,C[T.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,C[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,V[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zi||T.minFilter!==hc&&T.minFilter!==jn||T.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Y(L,T){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A));let G=T.source,D=d.get(G);D===void 0&&(D={},d.set(G,D));let E=(function(b){let w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()})(T);if(E!==L.__cacheKey){D[E]===void 0&&(D[E]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,F=!0),D[E].usedTimes++;let b=D[L.__cacheKey];b!==void 0&&(D[L.__cacheKey].usedTimes--,b.usedTimes===0&&_(T)),L.__cacheKey=E,L.__webglTexture=D[E].texture}return F}function J(L,T,F){let G=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(G=n.TEXTURE_3D);let D=Y(L,T),E=T.source;t.bindTexture(G,L.__webglTexture,n.TEXTURE0+F);let b=i.get(E);if(E.version!==b.__version||D===!0){t.activeTexture(n.TEXTURE0+F);let w=Ft.getPrimaries(Ft.workingColorSpace),k=T.colorSpace===fa?null:Ft.getPrimaries(T.colorSpace),ae=T.colorSpace===fa||w===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let H=v(T.image,!1,r.maxTextureSize);H=Q(T,H);let S=a.convert(T.format,T.colorSpace),R=a.convert(T.type),j,ne=y(T.internalFormat,S,R,T.colorSpace,T.isVideoTexture);X(G,T);let Z=T.mipmaps,se=T.isVideoTexture!==!0,fe=b.__version===void 0||D===!0,ge=E.dataReady,be=P(T,H);if(T.isDepthTexture)ne=M(T.format===vs,T.type),fe&&(se?t.texStorage2D(n.TEXTURE_2D,1,ne,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,S,R,null));else if(T.isDataTexture)if(Z.length>0){se&&fe&&t.texStorage2D(n.TEXTURE_2D,be,ne,Z[0].width,Z[0].height);for(let oe=0,Ae=Z.length;oe<Ae;oe++)j=Z[oe],se?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,S,R,j.data):t.texImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,S,R,j.data);T.generateMipmaps=!1}else se?(fe&&t.texStorage2D(n.TEXTURE_2D,be,ne,H.width,H.height),ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H.width,H.height,S,R,H.data)):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,S,R,H.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){se&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,ne,Z[0].width,Z[0].height,H.depth);for(let oe=0,Ae=Z.length;oe<Ae;oe++)if(j=Z[oe],T.format!==wn)if(S!==null)if(se){if(ge)if(T.layerUpdates.size>0){let Pe=mp(j.width,j.height,T.format,T.type);for(let ye of T.layerUpdates){let _e=j.data.subarray(ye*Pe/j.data.BYTES_PER_ELEMENT,(ye+1)*Pe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,j.width,j.height,1,S,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,H.depth,S,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ne,j.width,j.height,H.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,H.depth,S,R,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ne,j.width,j.height,H.depth,0,S,R,j.data)}else{se&&fe&&t.texStorage2D(n.TEXTURE_2D,be,ne,Z[0].width,Z[0].height);for(let oe=0,Ae=Z.length;oe<Ae;oe++)j=Z[oe],T.format!==wn?S!==null?se?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,S,j.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,S,R,j.data):t.texImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,S,R,j.data)}else if(T.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,ne,H.width,H.height,H.depth),ge)if(T.layerUpdates.size>0){let oe=mp(H.width,H.height,T.format,T.type);for(let Ae of T.layerUpdates){let Pe=H.data.subarray(Ae*oe/H.data.BYTES_PER_ELEMENT,(Ae+1)*oe/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,H.width,H.height,1,S,R,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,S,R,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,H.width,H.height,H.depth,0,S,R,H.data);else if(T.isData3DTexture)se?(fe&&t.texStorage3D(n.TEXTURE_3D,be,ne,H.width,H.height,H.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,S,R,H.data)):t.texImage3D(n.TEXTURE_3D,0,ne,H.width,H.height,H.depth,0,S,R,H.data);else if(T.isFramebufferTexture){if(fe)if(se)t.texStorage2D(n.TEXTURE_2D,be,ne,H.width,H.height);else{let oe=H.width,Ae=H.height;for(let Pe=0;Pe<be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ne,oe,Ae,0,S,R,null),oe>>=1,Ae>>=1}}else if(Z.length>0){if(se&&fe){let oe=pe(Z[0]);t.texStorage2D(n.TEXTURE_2D,be,ne,oe.width,oe.height)}for(let oe=0,Ae=Z.length;oe<Ae;oe++)j=Z[oe],se?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,S,R,j):t.texImage2D(n.TEXTURE_2D,oe,ne,S,R,j);T.generateMipmaps=!1}else if(se){if(fe){let oe=pe(H);t.texStorage2D(n.TEXTURE_2D,be,ne,oe.width,oe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,S,R,H)}else t.texImage2D(n.TEXTURE_2D,0,ne,S,R,H);f(T)&&g(G),b.__version=E.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ce(L,T,F,G,D,E){let b=a.convert(F.format,F.colorSpace),w=a.convert(F.type),k=y(F.internalFormat,b,w,F.colorSpace),ae=i.get(T),H=i.get(F);if(H.__renderTarget=T,!ae.__hasExternalTextures){let S=Math.max(1,T.width>>E),R=Math.max(1,T.height>>E);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,E,k,S,R,T.depth,0,b,w,null):t.texImage2D(D,E,k,S,R,0,b,w,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,D,H.__webglTexture,0,K(T)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,D,H.__webglTexture,E),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(L,T,F){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let G=T.depthTexture,D=G&&G.isDepthTexture?G.type:null,E=M(T.stencilBuffer,D),b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=K(T);ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,w,E,T.width,T.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,w,E,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,E,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,L)}else{let G=T.textures;for(let D=0;D<G.length;D++){let E=G[D],b=a.convert(E.format,E.colorSpace),w=a.convert(E.type),k=y(E.internalFormat,b,w,E.colorSpace),ae=K(T);F&&ue(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,k,T.width,T.height):ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,k,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,k,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(L){let T=i.get(L),F=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let G=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),G){let D=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,G.removeEventListener("dispose",D)};G.addEventListener("dispose",D),T.__depthDisposeCallback=D}T.__boundDepthTexture=G}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,G),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=i.get(D.depthTexture);E.__renderTarget=D,E.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),B(D.depthTexture,0);let b=E.__webglTexture,w=K(D);if(D.depthTexture.format===go)ue(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0,w):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0);else{if(D.depthTexture.format!==vs)throw new Error("Unknown depthTexture format");ue(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0,w):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0)}})(T.__webglFramebuffer,L)}else if(F){T.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[G]),T.__webglDepthbuffer[G]===void 0)T.__webglDepthbuffer[G]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[G],L,!1);else{let D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=T.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,E),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,E)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,L,!1);else{let G=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let te=[],q=[];function K(L){return Math.min(r.maxSamples,L.samples)}function ue(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Q(L,T){let F=L.colorSpace,G=L.format,D=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==la&&F!==fa&&(Ft.getTransfer(F)===jt?G===wn&&D===br||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),T}function pe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=function(){let L=I;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),I+=1,L},this.resetTextureUnits=function(){I=0},this.setTexture2D=B,this.setTexture2DArray=function(L,T){let F=i.get(L);L.version>0&&F.__version!==L.version?J(F,L,T):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(L,T){let F=i.get(L);L.version>0&&F.__version!==L.version?J(F,L,T):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(L,T){let F=i.get(L);L.version>0&&F.__version!==L.version?(function(G,D,E){if(D.image.length!==6)return;let b=Y(G,D),w=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E);let k=i.get(w);if(w.version!==k.__version||b===!0){t.activeTexture(n.TEXTURE0+E);let ae=Ft.getPrimaries(Ft.workingColorSpace),H=D.colorSpace===fa?null:Ft.getPrimaries(D.colorSpace),S=D.colorSpace===fa||ae===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let R=D.isCompressedTexture||D.image[0].isCompressedTexture,j=D.image[0]&&D.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)ne[_e]=R||j?j?D.image[_e].image:D.image[_e]:v(D.image[_e],!0,r.maxCubemapSize),ne[_e]=Q(D,ne[_e]);let Z=ne[0],se=a.convert(D.format,D.colorSpace),fe=a.convert(D.type),ge=y(D.internalFormat,se,fe,D.colorSpace),be=D.isVideoTexture!==!0,oe=k.__version===void 0||b===!0,Ae=w.dataReady,Pe,ye=P(D,Z);if(X(n.TEXTURE_CUBE_MAP,D),R){be&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,ge,Z.width,Z.height);for(let _e=0;_e<6;_e++){Pe=ne[_e].mipmaps;for(let Ce=0;Ce<Pe.length;Ce++){let Ue=Pe[Ce];D.format!==wn?se!==null?be?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,Ue.width,Ue.height,se,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,ge,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,Ue.width,Ue.height,se,fe,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,ge,Ue.width,Ue.height,0,se,fe,Ue.data)}}}else{if(Pe=D.mipmaps,be&&oe){Pe.length>0&&ye++;let _e=pe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,ge,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(j){be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,se,fe,ne[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,ne[_e].width,ne[_e].height,0,se,fe,ne[_e].data);for(let Ce=0;Ce<Pe.length;Ce++){let Ue=Pe[Ce].image[_e].image;be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,Ue.width,Ue.height,se,fe,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,ge,Ue.width,Ue.height,0,se,fe,Ue.data)}}else{be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,se,fe,ne[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,se,fe,ne[_e]);for(let Ce=0;Ce<Pe.length;Ce++){let Ue=Pe[Ce];be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,se,fe,Ue.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,ge,se,fe,Ue.image[_e])}}}f(D)&&g(n.TEXTURE_CUBE_MAP),k.__version=w.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version})(F,L,T):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(L,T,F){let G=i.get(L);T!==void 0&&ce(G.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&he(L)},this.setupRenderTarget=function(L){let T=L.texture,F=i.get(L),G=i.get(T);L.addEventListener("dispose",O);let D=L.textures,E=L.isWebGLCubeRenderTarget===!0,b=D.length>1;if(b||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=T.version,s.memory.textures++),E){F.__webglFramebuffer=[];for(let w=0;w<6;w++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[w]=[];for(let k=0;k<T.mipmaps.length;k++)F.__webglFramebuffer[w][k]=n.createFramebuffer()}else F.__webglFramebuffer[w]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let w=0;w<T.mipmaps.length;w++)F.__webglFramebuffer[w]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(b)for(let w=0,k=D.length;w<k;w++){let ae=i.get(D[w]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),s.memory.textures++)}if(L.samples>0&&ue(L)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let w=0;w<D.length;w++){let k=D[w];F.__webglColorRenderbuffer[w]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[w]);let ae=a.convert(k.format,k.colorSpace),H=a.convert(k.type),S=y(k.internalFormat,ae,H,k.colorSpace,L.isXRRenderTarget===!0),R=K(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,R,S,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.RENDERBUFFER,F.__webglColorRenderbuffer[w])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(E){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),X(n.TEXTURE_CUBE_MAP,T);for(let w=0;w<6;w++)if(T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)ce(F.__webglFramebuffer[w][k],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,k);else ce(F.__webglFramebuffer[w],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);f(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let w=0,k=D.length;w<k;w++){let ae=D[w],H=i.get(ae);t.bindTexture(n.TEXTURE_2D,H.__webglTexture),X(n.TEXTURE_2D,ae),ce(F.__webglFramebuffer,L,ae,n.COLOR_ATTACHMENT0+w,n.TEXTURE_2D,0),f(ae)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let w=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(w=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(w,G.__webglTexture),X(w,T),T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)ce(F.__webglFramebuffer[k],L,T,n.COLOR_ATTACHMENT0,w,k);else ce(F.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,w,0);f(T)&&g(w),t.unbindTexture()}L.depthBuffer&&he(L)},this.updateRenderTargetMipmap=function(L){let T=L.textures;for(let F=0,G=T.length;F<G;F++){let D=T[F];if(f(D)){let E=x(L),b=i.get(D).__webglTexture;t.bindTexture(E,b),g(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(ue(L)===!1){let T=L.textures,F=L.width,G=L.height,D=n.COLOR_BUFFER_BIT,E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=i.get(L),w=T.length>1;if(w)for(let k=0;k<T.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let k=0;k<T.length;k++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),w){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let ae=i.get(T[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,F,G,0,0,F,G,D,n.NEAREST),c===!0&&(te.length=0,q.length=0,te.push(n.COLOR_ATTACHMENT0+k),L.depthBuffer&&L.resolveDepthBuffer===!1&&(te.push(E),q.push(E),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),w)for(let k=0;k<T.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let ae=i.get(T[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ue}function zy(n,e){return{convert:function(t,i=fa){let r,a=Ft.getTransfer(i);if(t===br)return n.UNSIGNED_BYTE;if(t===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Mu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Pd)return n.BYTE;if(t===Id)return n.SHORT;if(t===Lo)return n.UNSIGNED_SHORT;if(t===yu)return n.INT;if(t===ja)return n.UNSIGNED_INT;if(t===vi)return n.FLOAT;if(t===Sn)return n.HALF_FLOAT;if(t===o1)return n.ALPHA;if(t===l1)return n.RGB;if(t===wn)return n.RGBA;if(t===c1)return n.LUMINANCE;if(t===h1)return n.LUMINANCE_ALPHA;if(t===go)return n.DEPTH_COMPONENT;if(t===vs)return n.DEPTH_STENCIL;if(t===Io)return n.RED;if(t===bu)return n.RED_INTEGER;if(t===u1)return n.RG;if(t===Ud)return n.RG_INTEGER;if(t===zd)return n.RGBA_INTEGER;if(t===Su||t===wu||t===Tu||t===Au)if(a===jt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Su)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===wu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Au)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Su)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===wu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Au)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Fd||t===Nd||t===Bd||t===Od){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Fd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Nd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Bd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Od)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===kd||t===Vd||t===Gd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===kd||t===Vd)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Gd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Hd||t===Wd||t===qd||t===Xd||t===jd||t===$d||t===Yd||t===Zd||t===Kd||t===Jd||t===Qd||t===ep||t===tp||t===np){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Hd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Wd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Xd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===jd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===$d)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Yd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Zd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Kd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Jd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Qd)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ep)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===tp)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===np)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Eu||t===ip||t===rp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Eu)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ip)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===rp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===d1||t===ap||t===sp||t===op){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Eu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===ap)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===sp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===op)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Po?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Fy={type:"move"},pc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Kt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends ca{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new Cp,f=t.getContextAttributes(),g=null,x=null,y=[],M=[],P=new Se,A=null,O=new In;O.viewport=new Ye;let _=new In;_.viewport=new Ye;let I=[O,_],B=new ru,C=null,V=null;function W(q){let K=M.indexOf(q.inputSource);if(K===-1)return;let ue=y[K];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||s),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Y);for(let q=0;q<y.length;q++){let K=M[q];K!==null&&(M[q]=null,y[q].disconnect(K))}C=null,V=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,x=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function Y(q){for(let K=0;K<q.removed.length;K++){let ue=q.removed[K],Q=M.indexOf(ue);Q>=0&&(M[Q]=null,y[Q].disconnect(ue))}for(let K=0;K<q.added.length;K++){let ue=q.added[K],Q=M.indexOf(ue);if(Q===-1){for(let L=0;L<y.length;L++){if(L>=M.length){M.push(ue),Q=L;break}if(M[L]===null){M[L]=ue,Q=L;break}}if(Q===-1)break}let pe=y[Q];pe&&pe.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=y[q];return K===void 0&&(K=new pc,y[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=y[q];return K===void 0&&(K=new pc,y[q]=K),K.getGripSpace()},this.getHand=function(q){let K=y[q];return K===void 0&&(K=new pc,y[q]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Y),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let K=null,ue=null,Q=null;f.depth&&(Q=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=f.stencil?vs:go,ue=f.stencil?Po:ja);let pe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Dn(d.textureWidth,d.textureHeight,{format:wn,type:br,depthTexture:new Xl(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Dn(p.framebufferWidth,p.framebufferHeight,{format:wn,type:br,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let J=new U,ce=new U;function ee(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,ue=q.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),B.near=_.near=O.near=K,B.far=_.far=O.far=ue,C===B.near&&V===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,V=B.far),O.layers.mask=2|q.layers.mask,_.layers.mask=4|q.layers.mask,B.layers.mask=O.layers.mask|_.layers.mask;let Q=q.parent,pe=B.cameras;ee(B,Q);for(let L=0;L<pe.length;L++)ee(pe[L],Q);pe.length===2?(function(L,T,F){J.setFromMatrixPosition(T.matrixWorld),ce.setFromMatrixPosition(F.matrixWorld);let G=J.distanceTo(ce),D=T.projectionMatrix.elements,E=F.projectionMatrix.elements,b=D[14]/(D[10]-1),w=D[14]/(D[10]+1),k=(D[9]+1)/D[5],ae=(D[9]-1)/D[5],H=(D[8]-1)/D[0],S=(E[8]+1)/E[0],R=b*H,j=b*S,ne=G/(-H+S),Z=ne*-H;if(T.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Z),L.translateZ(ne),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),D[10]===-1)L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let se=b+ne,fe=w+ne,ge=R-Z,be=j+(G-Z),oe=k*w/fe*se,Ae=ae*w/fe*se;L.projectionMatrix.makePerspective(ge,be,oe,Ae,se,fe),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}})(B,O,_):B.projectionMatrix.copy(O.projectionMatrix),(function(L,T,F){F===null?L.matrix.copy(T.matrixWorld):(L.matrix.copy(F.matrixWorld),L.matrix.invert(),L.matrix.multiply(T.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*vo*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(q,B,Q)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)};let he=null,te=new tg;te.setAnimationLoop((function(q,K){if(h=K.getViewerPose(l||s),m=K,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Q=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,Q=!0);for(let L=0;L<ue.length;L++){let T=ue[L],F=null;if(p!==null)F=p.getViewport(T);else{let D=u.getViewSubImage(d,T);F=D.viewport,L===0&&(e.setRenderTargetTextures(x,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(x))}let G=I[L];G===void 0&&(G=new In,G.layers.enable(L),G.viewport=new Ye,I[L]=G),G.matrix.fromArray(T.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(T.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(F.x,F.y,F.width,F.height),L===0&&(B.matrix.copy(G.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Q===!0&&B.cameras.push(G)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let L=u.getDepthInformation(ue[0]);L&&L.isValid&&L.texture&&v.init(e,L,r.renderState)}}for(let ue=0;ue<y.length;ue++){let Q=M[ue],pe=y[ue];Q!==null&&pe!==void 0&&pe.update(Q,K,l||s)}he&&he(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null})),this.setAnimationLoop=function(q){he=q},this.dispose=function(){}}},Ls=new Un,Ny=new Ne;function By(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ri&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ri&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,Ls.copy(c),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),r.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(Ls)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,dp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ri&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Oy(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,x=0,y=16;for(let P=0,A=g.length;P<A;P++){let O=Array.isArray(g[P])?g[P]:[g[P]];for(let _=0,I=O.length;_<I;_++){let B=O[_],C=Array.isArray(B.value)?B.value:[B.value];for(let V=0,W=C.length;V<W;V++){let X=l(C[V]),Y=x%y,J=Y%X.boundary,ce=Y+J;x+=J,ce!==0&&y-ce<X.storage&&(x+=y-ce),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=X.storage}}}let M=x%y;M>0&&(x+=y-M),f.__size=x,f.__cache={}})(u),p=(function(f){let g=(function(){for(let P=0;P<o;P++)if(s.indexOf(P)===-1)return s.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=n.createBuffer(),y=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],x=f.uniforms,y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,P=x.length;M<P;M++){let A=Array.isArray(x[M])?x[M]:[x[M]];for(let O=0,_=A.length;O<_;O++){let I=A[O];if(c(I,M,O,y)===!0){let B=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],V=0;for(let W=0;W<C.length;W++){let X=C[W],Y=l(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,B+V,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Iu=class{constructor(e={}){let{canvas:t=S1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=pa,this.toneMappingExposure=1;let M=this,P=!1,A=0,O=0,_=null,I=-1,B=null,C=new Ye,V=new Ye,W=null,X=new Je(0),Y=0,J=t.width,ce=t.height,ee=1,he=null,te=null,q=new Ye(0,0,J,ce),K=new Ye(0,0,J,ce),ue=!1,Q=new ua,pe=!1,L=!1;this.transmissionResolutionScale=1;let T=new Ne,F=new Ne,G=new U,D=new Ye,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function w(){return _===null?ee:1}let k,ae,H,S,R,j,ne,Z,se,fe,ge,be,oe,Ae,Pe,ye,_e,Ce,Ue,Xe,it,We,st,ut,$=i;function Bt(z,le){return t.getContext(z,le)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",Ot,!1),t.addEventListener("webglcontextcreationerror",sn,!1),$===null){let le="webgl2";if($=Bt(le,z),$===null)throw Bt(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function an(){k=new _x($),k.init(),We=new zy($,k),ae=new gx($,k,e,We),H=new Dy($,k),ae.reverseDepthBuffer&&d&&H.buffers.depth.setReversed(!0),S=new Sx($),R=new Sy,j=new Uy($,k,H,R,ae,We,S),ne=new xx(M),Z=new yx(M),se=new ux($),st=new fx($,se),fe=new Mx($,se,S,st),ge=new Tx($,fe,se,S),Ue=new wx($,ae,j),ye=new vx(R),be=new by(M,ne,Z,k,ae,st,ye),oe=new By(M,R),Ae=new Ty,Pe=new Ly(k),Ce=new px(M,ne,Z,H,ge,p,c),_e=new Py(M,ge,ae),ut=new Oy($,S,ae,H),Xe=new mx($,k,S),it=new bx($,k,S),S.programs=be.programs,M.capabilities=ae,M.extensions=k,M.properties=R,M.renderLists=Ae,M.shadowMap=_e,M.state=H,M.info=S}an();let ot=new Rp(M,$);function Et(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let z=S.autoReset,le=_e.enabled,me=_e.autoUpdate,Te=_e.needsUpdate,ve=_e.type;an(),S.autoReset=z,_e.enabled=le,_e.autoUpdate=me,_e.needsUpdate=Te,_e.type=ve}function sn(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function yn(z){let le=z.target;le.removeEventListener("dispose",yn),(function(me){(function(Te){let ve=R.get(Te).programs;ve!==void 0&&(ve.forEach((function(Le){be.releaseProgram(Le)})),Te.isShaderMaterial&&be.releaseShaderCache(Te))})(me),R.remove(me)})(le)}function Qn(z,le,me){z.transparent===!0&&z.side===Xt&&z.forceSinglePass===!1?(z.side=Ri,z.needsUpdate=!0,Ee(z,le,me),z.side=Co,z.needsUpdate=!0,Ee(z,le,me),z.side=Xt):Ee(z,le,me)}this.xr=ot,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let z=k.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=k.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(z){z!==void 0&&(ee=z,this.setSize(J,ce,!1))},this.getSize=function(z){return z.set(J,ce)},this.setSize=function(z,le,me=!0){ot.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=z,ce=le,t.width=Math.floor(z*ee),t.height=Math.floor(le*ee),me===!0&&(t.style.width=z+"px",t.style.height=le+"px"),this.setViewport(0,0,z,le))},this.getDrawingBufferSize=function(z){return z.set(J*ee,ce*ee).floor()},this.setDrawingBufferSize=function(z,le,me){J=z,ce=le,ee=me,t.width=Math.floor(z*me),t.height=Math.floor(le*me),this.setViewport(0,0,z,le)},this.getCurrentViewport=function(z){return z.copy(C)},this.getViewport=function(z){return z.copy(q)},this.setViewport=function(z,le,me,Te){z.isVector4?q.set(z.x,z.y,z.z,z.w):q.set(z,le,me,Te),H.viewport(C.copy(q).multiplyScalar(ee).round())},this.getScissor=function(z){return z.copy(K)},this.setScissor=function(z,le,me,Te){z.isVector4?K.set(z.x,z.y,z.z,z.w):K.set(z,le,me,Te),H.scissor(V.copy(K).multiplyScalar(ee).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(z){H.setScissorTest(ue=z)},this.setOpaqueSort=function(z){he=z},this.setTransparentSort=function(z){te=z},this.getClearColor=function(z){return z.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(z=!0,le=!0,me=!0){let Te=0;if(z){let ve=!1;if(_!==null){let Le=_.texture.format;ve=Le===zd||Le===Ud||Le===bu}if(ve){let Le=_.texture.type,ke=Le===br||Le===ja||Le===Lo||Le===Po||Le===_u||Le===Mu,Ve=Ce.getClearColor(),et=Ce.getClearAlpha(),vt=Ve.r,ft=Ve.g,xt=Ve.b;ke?(m[0]=vt,m[1]=ft,m[2]=xt,m[3]=et,$.clearBufferuiv($.COLOR,0,m)):(v[0]=vt,v[1]=ft,v[2]=xt,v[3]=et,$.clearBufferiv($.COLOR,0,v))}else Te|=$.COLOR_BUFFER_BIT}le&&(Te|=$.DEPTH_BUFFER_BIT),me&&(Te|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",sn,!1),Ce.dispose(),Ae.dispose(),Pe.dispose(),R.dispose(),ne.dispose(),Z.dispose(),ge.dispose(),st.dispose(),ut.dispose(),be.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",di),ot.removeEventListener("sessionend",_n),N.stop()},this.renderBufferDirect=function(z,le,me,Te,ve,Le){le===null&&(le=E);let ke=ve.isMesh&&ve.matrixWorld.determinant()<0,Ve=(function(Zt,Ln,Ti,wt,mt){Ln.isScene!==!0&&(Ln=E),j.resetTextureUnits();let dr=Ln.fog,P0=wt.isMeshStandardMaterial?Ln.environment:null,Kc=_===null?M.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:la,La=(wt.isMeshStandardMaterial?Z:ne).get(wt.envMap||P0),zr=wt.vertexColors===!0&&!!Ti.attributes.color&&Ti.attributes.color.itemSize===4,Ys=!!Ti.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),Jr=!!Ti.morphAttributes.position,I0=!!Ti.morphAttributes.normal,Zs=!!Ti.morphAttributes.color,Gf=pa;wt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(Gf=M.toneMapping));let Hf=Ti.morphAttributes.position||Ti.morphAttributes.normal||Ti.morphAttributes.color,h2=Hf!==void 0?Hf.length:0,Ct=R.get(wt),u2=g.state.lights;if(pe===!0&&(L===!0||Zt!==B)){let ji=Zt===B&&wt.id===I;ye.setState(wt,Zt,ji)}let pr=!1;wt.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==u2.state.version||Ct.outputColorSpace!==Kc||mt.isBatchedMesh&&Ct.batching===!1?pr=!0:mt.isBatchedMesh||Ct.batching!==!0?mt.isBatchedMesh&&Ct.batchingColor===!0&&mt.colorTexture===null||mt.isBatchedMesh&&Ct.batchingColor===!1&&mt.colorTexture!==null||mt.isInstancedMesh&&Ct.instancing===!1?pr=!0:mt.isInstancedMesh||Ct.instancing!==!0?mt.isSkinnedMesh&&Ct.skinning===!1?pr=!0:mt.isSkinnedMesh||Ct.skinning!==!0?mt.isInstancedMesh&&Ct.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&Ct.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&Ct.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&Ct.instancingMorph===!1&&mt.morphTexture!==null||Ct.envMap!==La||wt.fog===!0&&Ct.fog!==dr?pr=!0:Ct.numClippingPlanes===void 0||Ct.numClippingPlanes===ye.numPlanes&&Ct.numIntersection===ye.numIntersection?(Ct.vertexAlphas!==zr||Ct.vertexTangents!==Ys||Ct.morphTargets!==Jr||Ct.morphNormals!==I0||Ct.morphColors!==Zs||Ct.toneMapping!==Gf||Ct.morphTargetsCount!==h2)&&(pr=!0):pr=!0:pr=!0:pr=!0:pr=!0:(pr=!0,Ct.__version=wt.version);let us=Ct.currentProgram;pr===!0&&(us=Ee(wt,Ln,mt));let Wf=!1,wl=!1,D0=!1,Pn=us.getUniforms(),Pa=Ct.uniforms;if(H.useProgram(us.program)&&(Wf=!0,wl=!0,D0=!0),wt.id!==I&&(I=wt.id,wl=!0),Wf||B!==Zt){H.buffers.depth.getReversed()?(T.copy(Zt.projectionMatrix),T1(T),A1(T),Pn.setValue($,"projectionMatrix",T)):Pn.setValue($,"projectionMatrix",Zt.projectionMatrix),Pn.setValue($,"viewMatrix",Zt.matrixWorldInverse);let ji=Pn.map.cameraPosition;ji!==void 0&&ji.setValue($,G.setFromMatrixPosition(Zt.matrixWorld)),ae.logarithmicDepthBuffer&&Pn.setValue($,"logDepthBufFC",2/(Math.log(Zt.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&Pn.setValue($,"isOrthographic",Zt.isOrthographicCamera===!0),B!==Zt&&(B=Zt,wl=!0,D0=!0)}if(mt.isSkinnedMesh){Pn.setOptional($,mt,"bindMatrix"),Pn.setOptional($,mt,"bindMatrixInverse");let ji=mt.skeleton;ji&&(ji.boneTexture===null&&ji.computeBoneTexture(),Pn.setValue($,"boneTexture",ji.boneTexture,j))}mt.isBatchedMesh&&(Pn.setOptional($,mt,"batchingTexture"),Pn.setValue($,"batchingTexture",mt._matricesTexture,j),Pn.setOptional($,mt,"batchingIdTexture"),Pn.setValue($,"batchingIdTexture",mt._indirectTexture,j),Pn.setOptional($,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Pn.setValue($,"batchingColorTexture",mt._colorsTexture,j));let U0=Ti.morphAttributes;U0.position===void 0&&U0.normal===void 0&&U0.color===void 0||Ue.update(mt,Ti,us),(wl||Ct.receiveShadow!==mt.receiveShadow)&&(Ct.receiveShadow=mt.receiveShadow,Pn.setValue($,"receiveShadow",mt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(Pa.envMap.value=La,Pa.flipEnvMap.value=La.isCubeTexture&&La.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&Ln.environment!==null&&(Pa.envMapIntensity.value=Ln.environmentIntensity),wl&&(Pn.setValue($,"toneMappingExposure",M.toneMappingExposure),Ct.needsLights&&(fr=D0,(Fr=Pa).ambientLightColor.needsUpdate=fr,Fr.lightProbe.needsUpdate=fr,Fr.directionalLights.needsUpdate=fr,Fr.directionalLightShadows.needsUpdate=fr,Fr.pointLights.needsUpdate=fr,Fr.pointLightShadows.needsUpdate=fr,Fr.spotLights.needsUpdate=fr,Fr.spotLightShadows.needsUpdate=fr,Fr.rectAreaLights.needsUpdate=fr,Fr.hemisphereLights.needsUpdate=fr),dr&&wt.fog===!0&&oe.refreshFogUniforms(Pa,dr),oe.refreshMaterialUniforms(Pa,wt,ee,ce,g.state.transmissionRenderTarget[Zt.id]),Uo.upload($,Ke(Ct),Pa,j));var Fr,fr;if(wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(Uo.upload($,Ke(Ct),Pa,j),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&Pn.setValue($,"center",mt.center),Pn.setValue($,"modelViewMatrix",mt.modelViewMatrix),Pn.setValue($,"normalMatrix",mt.normalMatrix),Pn.setValue($,"modelMatrix",mt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let ji=wt.uniformsGroups;for(let z0=0,d2=ji.length;z0<d2;z0++){let qf=ji[z0];ut.update(qf,us),ut.bind(qf,us)}}return us})(z,le,me,Te,ve);H.setMaterial(Te,ke);let et=me.index,vt=1;if(Te.wireframe===!0){if(et=fe.getWireframeAttribute(me),et===void 0)return;vt=2}let ft=me.drawRange,xt=me.attributes.position,Tt=ft.start*vt,nn=(ft.start+ft.count)*vt;Le!==null&&(Tt=Math.max(Tt,Le.start*vt),nn=Math.min(nn,(Le.start+Le.count)*vt)),et!==null?(Tt=Math.max(Tt,0),nn=Math.min(nn,et.count)):xt!=null&&(Tt=Math.max(Tt,0),nn=Math.min(nn,xt.count));let pi=nn-Tt;if(pi<0||pi===1/0)return;let on;st.setup(ve,Te,Ve,me,et);let un=Xe;if(et!==null&&(on=se.get(et),un=it,un.setIndex(on)),ve.isMesh)Te.wireframe===!0?(H.setLineWidth(Te.wireframeLinewidth*w()),un.setMode($.LINES)):un.setMode($.TRIANGLES);else if(ve.isLine){let Zt=Te.linewidth;Zt===void 0&&(Zt=1),H.setLineWidth(Zt*w()),ve.isLineSegments?un.setMode($.LINES):ve.isLineLoop?un.setMode($.LINE_LOOP):un.setMode($.LINE_STRIP)}else ve.isPoints?un.setMode($.POINTS):ve.isSprite&&un.setMode($.TRIANGLES);if(ve.isBatchedMesh)if(ve._multiDrawInstances!==null)un.renderMultiDrawInstances(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount,ve._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))un.renderMultiDraw(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount);else{let Zt=ve._multiDrawStarts,Ln=ve._multiDrawCounts,Ti=ve._multiDrawCount,wt=et?se.get(et).bytesPerElement:1,mt=R.get(Te).currentProgram.getUniforms();for(let dr=0;dr<Ti;dr++)mt.setValue($,"_gl_DrawID",dr),un.render(Zt[dr]/wt,Ln[dr])}else if(ve.isInstancedMesh)un.renderInstances(Tt,pi,ve.count);else if(me.isInstancedBufferGeometry){let Zt=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ln=Math.min(me.instanceCount,Zt);un.renderInstances(Tt,pi,Ln)}else un.render(Tt,pi)},this.compile=function(z,le,me=null){me===null&&(me=z),g=Pe.get(me),g.init(le),y.push(g),me.traverseVisible((function(ve){ve.isLight&&ve.layers.test(le.layers)&&(g.pushLight(ve),ve.castShadow&&g.pushShadow(ve))})),z!==me&&z.traverseVisible((function(ve){ve.isLight&&ve.layers.test(le.layers)&&(g.pushLight(ve),ve.castShadow&&g.pushShadow(ve))})),g.setupLights();let Te=new Set;return z.traverse((function(ve){if(!(ve.isMesh||ve.isPoints||ve.isLine||ve.isSprite))return;let Le=ve.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let Ve=Le[ke];Qn(Ve,me,ve),Te.add(Ve)}else Qn(Le,me,ve),Te.add(Le)})),y.pop(),g=null,Te},this.compileAsync=function(z,le,me=null){let Te=this.compile(z,le,me);return new Promise((ve=>{function Le(){Te.forEach((function(ke){R.get(ke).currentProgram.isReady()&&Te.delete(ke)})),Te.size!==0?setTimeout(Le,10):ve(z)}k.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)}))};let Fi=null;function di(){N.stop()}function _n(){N.start()}let N=new tg;function ie(z,le,me,Te){if(z.visible===!1)return;if(z.layers.test(le.layers)){if(z.isGroup)me=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(le);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Q.intersectsSprite(z)){Te&&D.setFromMatrixPosition(z.matrixWorld).applyMatrix4(F);let Le=ge.update(z),ke=z.material;ke.visible&&f.push(z,Le,ke,me,D.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Q.intersectsObject(z))){let Le=ge.update(z),ke=z.material;if(Te&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),D.copy(z.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),D.copy(Le.boundingSphere.center)),D.applyMatrix4(z.matrixWorld).applyMatrix4(F)),Array.isArray(ke)){let Ve=Le.groups;for(let et=0,vt=Ve.length;et<vt;et++){let ft=Ve[et],xt=ke[ft.materialIndex];xt&&xt.visible&&f.push(z,Le,xt,me,D.z,ft)}}else ke.visible&&f.push(z,Le,ke,me,D.z,null)}}let ve=z.children;for(let Le=0,ke=ve.length;Le<ke;Le++)ie(ve[Le],le,me,Te)}function xe(z,le,me,Te){let ve=z.opaque,Le=z.transmissive,ke=z.transparent;g.setupLightsView(me),pe===!0&&ye.setGlobalState(M.clippingPlanes,me),Te&&H.viewport(C.copy(Te)),ve.length>0&&we(ve,le,me),Le.length>0&&we(Le,le,me),ke.length>0&&we(ke,le,me),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function de(z,le,me,Te){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Te.id]===void 0&&(g.state.transmissionRenderTarget[Te.id]=new Dn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Sn:br,minFilter:jn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let ve=g.state.transmissionRenderTarget[Te.id],Le=Te.viewport||C;ve.setSize(Le.z*M.transmissionResolutionScale,Le.w*M.transmissionResolutionScale);let ke=M.getRenderTarget();M.setRenderTarget(ve),M.getClearColor(X),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),b&&Ce.render(me);let Ve=M.toneMapping;M.toneMapping=pa;let et=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),g.setupLightsView(Te),pe===!0&&ye.setGlobalState(M.clippingPlanes,Te),we(z,me,Te),j.updateMultisampleRenderTarget(ve),j.updateRenderTargetMipmap(ve),k.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let ft=0,xt=le.length;ft<xt;ft++){let Tt=le[ft],nn=Tt.object,pi=Tt.geometry,on=Tt.material,un=Tt.group;if(on.side===Xt&&nn.layers.test(Te.layers)){let Zt=on.side;on.side=Ri,on.needsUpdate=!0,Ie(nn,me,Te,pi,on,un),on.side=Zt,on.needsUpdate=!0,vt=!0}}vt===!0&&(j.updateMultisampleRenderTarget(ve),j.updateRenderTargetMipmap(ve))}M.setRenderTarget(ke),M.setClearColor(X,Y),et!==void 0&&(Te.viewport=et),M.toneMapping=Ve}function we(z,le,me){let Te=le.isScene===!0?le.overrideMaterial:null;for(let ve=0,Le=z.length;ve<Le;ve++){let ke=z[ve],Ve=ke.object,et=ke.geometry,vt=Te===null?ke.material:Te,ft=ke.group;Ve.layers.test(me.layers)&&Ie(Ve,le,me,et,vt,ft)}}function Ie(z,le,me,Te,ve,Le){z.onBeforeRender(M,le,me,Te,ve,Le),z.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ve.onBeforeRender(M,le,me,Te,z,Le),ve.transparent===!0&&ve.side===Xt&&ve.forceSinglePass===!1?(ve.side=Ri,ve.needsUpdate=!0,M.renderBufferDirect(me,le,Te,ve,z,Le),ve.side=Co,ve.needsUpdate=!0,M.renderBufferDirect(me,le,Te,ve,z,Le),ve.side=Xt):M.renderBufferDirect(me,le,Te,ve,z,Le),z.onAfterRender(M,le,me,Te,ve,Le)}function Ee(z,le,me){le.isScene!==!0&&(le=E);let Te=R.get(z),ve=g.state.lights,Le=g.state.shadowsArray,ke=ve.state.version,Ve=be.getParameters(z,ve.state,Le,le,me),et=be.getProgramCacheKey(Ve),vt=Te.programs;Te.environment=z.isMeshStandardMaterial?le.environment:null,Te.fog=le.fog,Te.envMap=(z.isMeshStandardMaterial?Z:ne).get(z.envMap||Te.environment),Te.envMapRotation=Te.environment!==null&&z.envMap===null?le.environmentRotation:z.envMapRotation,vt===void 0&&(z.addEventListener("dispose",yn),vt=new Map,Te.programs=vt);let ft=vt.get(et);if(ft!==void 0){if(Te.currentProgram===ft&&Te.lightsStateVersion===ke)return Yt(z,Ve),ft}else Ve.uniforms=be.getUniforms(z),z.onBeforeCompile(Ve,M),ft=be.acquireProgram(Ve,et),vt.set(et,ft),Te.uniforms=Ve.uniforms;let xt=Te.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(xt.clippingPlanes=ye.uniform),Yt(z,Ve),Te.needsLights=(function(Tt){return Tt.isMeshLambertMaterial||Tt.isMeshToonMaterial||Tt.isMeshPhongMaterial||Tt.isMeshStandardMaterial||Tt.isShadowMaterial||Tt.isShaderMaterial&&Tt.lights===!0})(z),Te.lightsStateVersion=ke,Te.needsLights&&(xt.ambientLightColor.value=ve.state.ambient,xt.lightProbe.value=ve.state.probe,xt.directionalLights.value=ve.state.directional,xt.directionalLightShadows.value=ve.state.directionalShadow,xt.spotLights.value=ve.state.spot,xt.spotLightShadows.value=ve.state.spotShadow,xt.rectAreaLights.value=ve.state.rectArea,xt.ltc_1.value=ve.state.rectAreaLTC1,xt.ltc_2.value=ve.state.rectAreaLTC2,xt.pointLights.value=ve.state.point,xt.pointLightShadows.value=ve.state.pointShadow,xt.hemisphereLights.value=ve.state.hemi,xt.directionalShadowMap.value=ve.state.directionalShadowMap,xt.directionalShadowMatrix.value=ve.state.directionalShadowMatrix,xt.spotShadowMap.value=ve.state.spotShadowMap,xt.spotLightMatrix.value=ve.state.spotLightMatrix,xt.spotLightMap.value=ve.state.spotLightMap,xt.pointShadowMap.value=ve.state.pointShadowMap,xt.pointShadowMatrix.value=ve.state.pointShadowMatrix),Te.currentProgram=ft,Te.uniformsList=null,ft}function Ke(z){if(z.uniformsList===null){let le=z.currentProgram.getUniforms();z.uniformsList=Uo.seqWithValue(le.seq,z.uniforms)}return z.uniformsList}function Yt(z,le){let me=R.get(z);me.outputColorSpace=le.outputColorSpace,me.batching=le.batching,me.batchingColor=le.batchingColor,me.instancing=le.instancing,me.instancingColor=le.instancingColor,me.instancingMorph=le.instancingMorph,me.skinning=le.skinning,me.morphTargets=le.morphTargets,me.morphNormals=le.morphNormals,me.morphColors=le.morphColors,me.morphTargetsCount=le.morphTargetsCount,me.numClippingPlanes=le.numClippingPlanes,me.numIntersection=le.numClipIntersection,me.vertexAlphas=le.vertexAlphas,me.vertexTangents=le.vertexTangents,me.toneMapping=le.toneMapping}N.setAnimationLoop((function(z){Fi&&Fi(z)})),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(z){Fi=z,ot.setAnimationLoop(z),z===null?N.stop():N.start()},ot.addEventListener("sessionstart",di),ot.addEventListener("sessionend",_n),this.render=function(z,le){if(le!==void 0&&le.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(P===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(le),le=ot.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,le,_),g=Pe.get(z,y.length),g.init(le),y.push(g),F.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Q.setFromProjectionMatrix(F),L=this.localClippingEnabled,pe=ye.init(this.clippingPlanes,L),f=Ae.get(z,x.length),f.init(),x.push(f),ot.enabled===!0&&ot.isPresenting===!0){let Le=M.xr.getDepthSensingMesh();Le!==null&&ie(Le,le,-1/0,M.sortObjects)}ie(z,le,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(he,te),b=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,b&&Ce.addToRenderList(f,z),this.info.render.frame++,pe===!0&&ye.beginShadows();let me=g.state.shadowsArray;_e.render(me,z,le),pe===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Te=f.opaque,ve=f.transmissive;if(g.setupLights(),le.isArrayCamera){let Le=le.cameras;if(ve.length>0)for(let ke=0,Ve=Le.length;ke<Ve;ke++)de(Te,ve,z,Le[ke]);b&&Ce.render(z);for(let ke=0,Ve=Le.length;ke<Ve;ke++){let et=Le[ke];xe(f,z,et,et.viewport)}}else ve.length>0&&de(Te,ve,z,le),b&&Ce.render(z),xe(f,z,le);_!==null&&O===0&&(j.updateMultisampleRenderTarget(_),j.updateRenderTargetMipmap(_)),z.isScene===!0&&z.onAfterRender(M,z,le),st.resetDefaultState(),I=-1,B=null,y.pop(),y.length>0?(g=y[y.length-1],pe===!0&&ye.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(z,le,me){R.get(z.texture).__webglTexture=le,R.get(z.depthTexture).__webglTexture=me;let Te=R.get(z);Te.__hasExternalTextures=!0,Te.__autoAllocateDepthBuffer=me===void 0,Te.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,le){let me=R.get(z);me.__webglFramebuffer=le,me.__useDefaultFramebuffer=le===void 0};let Nt=$.createFramebuffer();this.setRenderTarget=function(z,le=0,me=0){_=z,A=le,O=me;let Te=!0,ve=null,Le=!1,ke=!1;if(z){let Ve=R.get(z);if(Ve.__useDefaultFramebuffer!==void 0)H.bindFramebuffer($.FRAMEBUFFER,null),Te=!1;else if(Ve.__webglFramebuffer===void 0)j.setupRenderTarget(z);else if(Ve.__hasExternalTextures)j.rebindTextures(z,R.get(z.texture).__webglTexture,R.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let ft=z.depthTexture;if(Ve.__boundDepthTexture!==ft){if(ft!==null&&R.has(ft)&&(z.width!==ft.image.width||z.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(z)}}let et=z.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(ke=!0);let vt=R.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(ve=Array.isArray(vt[le])?vt[le][me]:vt[le],Le=!0):ve=z.samples>0&&j.useMultisampledRTT(z)===!1?R.get(z).__webglMultisampledFramebuffer:Array.isArray(vt)?vt[me]:vt,C.copy(z.viewport),V.copy(z.scissor),W=z.scissorTest}else C.copy(q).multiplyScalar(ee).floor(),V.copy(K).multiplyScalar(ee).floor(),W=ue;if(me!==0&&(ve=Nt),H.bindFramebuffer($.FRAMEBUFFER,ve)&&Te&&H.drawBuffers(z,ve),H.viewport(C),H.scissor(V),H.setScissorTest(W),Le){let Ve=R.get(z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve.__webglTexture,me)}else if(ke){let Ve=R.get(z.texture),et=le;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ve.__webglTexture,me,et)}else if(z!==null&&me!==0){let Ve=R.get(z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ve.__webglTexture,me)}I=-1},this.readRenderTargetPixels=function(z,le,me,Te,ve,Le,ke){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=R.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){H.bindFramebuffer($.FRAMEBUFFER,Ve);try{let et=z.texture,vt=et.format,ft=et.type;if(!ae.textureFormatReadable(vt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(ft))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");le>=0&&le<=z.width-Te&&me>=0&&me<=z.height-ve&&$.readPixels(le,me,Te,ve,We.convert(vt),We.convert(ft),Le)}finally{let et=_!==null?R.get(_).__webglFramebuffer:null;H.bindFramebuffer($.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(z,le,me,Te,ve,Le,ke){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=R.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){let et=z.texture,vt=et.format,ft=et.type;if(!ae.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=z.width-Te&&me>=0&&me<=z.height-ve){H.bindFramebuffer($.FRAMEBUFFER,Ve);let xt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,xt),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(le,me,Te,ve,We.convert(vt),We.convert(ft),0);let Tt=_!==null?R.get(_).__webglFramebuffer:null;H.bindFramebuffer($.FRAMEBUFFER,Tt);let nn=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await w1($,nn,4),$.bindBuffer($.PIXEL_PACK_BUFFER,xt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.deleteBuffer(xt),$.deleteSync(nn),Le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,le=null,me=0){z.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,z=arguments[1]);let Te=Math.pow(2,-me),ve=Math.floor(z.image.width*Te),Le=Math.floor(z.image.height*Te),ke=le!==null?le.x:0,Ve=le!==null?le.y:0;j.setTexture2D(z,0),$.copyTexSubImage2D($.TEXTURE_2D,me,0,0,ke,Ve,ve,Le),H.unbindTexture()};let ei=$.createFramebuffer(),Mn=$.createFramebuffer();this.copyTextureToTexture=function(z,le,me=null,Te=null,ve=0,Le=null){let ke,Ve,et,vt,ft,xt,Tt,nn,pi;z.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),Te=arguments[0]||null,z=arguments[1],le=arguments[2],Le=arguments[3]||0,me=null),Le===null&&(ve!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ve,ve=0):Le=0);let on=z.isCompressedTexture?z.mipmaps[Le]:z.image;if(me!==null)ke=me.max.x-me.min.x,Ve=me.max.y-me.min.y,et=me.isBox3?me.max.z-me.min.z:1,vt=me.min.x,ft=me.min.y,xt=me.isBox3?me.min.z:0;else{let zr=Math.pow(2,-ve);ke=Math.floor(on.width*zr),Ve=Math.floor(on.height*zr),et=z.isDataArrayTexture?on.depth:z.isData3DTexture?Math.floor(on.depth*zr):1,vt=0,ft=0,xt=0}Te!==null?(Tt=Te.x,nn=Te.y,pi=Te.z):(Tt=0,nn=0,pi=0);let un=We.convert(le.format),Zt=We.convert(le.type),Ln;le.isData3DTexture?(j.setTexture3D(le,0),Ln=$.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(j.setTexture2DArray(le,0),Ln=$.TEXTURE_2D_ARRAY):(j.setTexture2D(le,0),Ln=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,le.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,le.unpackAlignment);let Ti=$.getParameter($.UNPACK_ROW_LENGTH),wt=$.getParameter($.UNPACK_IMAGE_HEIGHT),mt=$.getParameter($.UNPACK_SKIP_PIXELS),dr=$.getParameter($.UNPACK_SKIP_ROWS),P0=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,on.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,on.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,vt),$.pixelStorei($.UNPACK_SKIP_ROWS,ft),$.pixelStorei($.UNPACK_SKIP_IMAGES,xt);let Kc=z.isDataArrayTexture||z.isData3DTexture,La=le.isDataArrayTexture||le.isData3DTexture;if(z.isDepthTexture){let zr=R.get(z),Ys=R.get(le),Jr=R.get(zr.__renderTarget),I0=R.get(Ys.__renderTarget);H.bindFramebuffer($.READ_FRAMEBUFFER,Jr.__webglFramebuffer),H.bindFramebuffer($.DRAW_FRAMEBUFFER,I0.__webglFramebuffer);for(let Zs=0;Zs<et;Zs++)Kc&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,R.get(z).__webglTexture,ve,xt+Zs),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,R.get(le).__webglTexture,Le,pi+Zs)),$.blitFramebuffer(vt,ft,ke,Ve,Tt,nn,ke,Ve,$.DEPTH_BUFFER_BIT,$.NEAREST);H.bindFramebuffer($.READ_FRAMEBUFFER,null),H.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ve!==0||z.isRenderTargetTexture||R.has(z)){let zr=R.get(z),Ys=R.get(le);H.bindFramebuffer($.READ_FRAMEBUFFER,ei),H.bindFramebuffer($.DRAW_FRAMEBUFFER,Mn);for(let Jr=0;Jr<et;Jr++)Kc?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,zr.__webglTexture,ve,xt+Jr):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,zr.__webglTexture,ve),La?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ys.__webglTexture,Le,pi+Jr):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ys.__webglTexture,Le),ve!==0?$.blitFramebuffer(vt,ft,ke,Ve,Tt,nn,ke,Ve,$.COLOR_BUFFER_BIT,$.NEAREST):La?$.copyTexSubImage3D(Ln,Le,Tt,nn,pi+Jr,vt,ft,ke,Ve):$.copyTexSubImage2D(Ln,Le,Tt,nn,vt,ft,ke,Ve);H.bindFramebuffer($.READ_FRAMEBUFFER,null),H.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else La?z.isDataTexture||z.isData3DTexture?$.texSubImage3D(Ln,Le,Tt,nn,pi,ke,Ve,et,un,Zt,on.data):le.isCompressedArrayTexture?$.compressedTexSubImage3D(Ln,Le,Tt,nn,pi,ke,Ve,et,un,on.data):$.texSubImage3D(Ln,Le,Tt,nn,pi,ke,Ve,et,un,Zt,on):z.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Tt,nn,ke,Ve,un,Zt,on.data):z.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Tt,nn,on.width,on.height,un,on.data):$.texSubImage2D($.TEXTURE_2D,Le,Tt,nn,ke,Ve,un,Zt,on);$.pixelStorei($.UNPACK_ROW_LENGTH,Ti),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt),$.pixelStorei($.UNPACK_SKIP_PIXELS,mt),$.pixelStorei($.UNPACK_SKIP_ROWS,dr),$.pixelStorei($.UNPACK_SKIP_IMAGES,P0),Le===0&&le.generateMipmaps&&$.generateMipmap(Ln),H.unbindTexture()},this.copyTextureToTexture3D=function(z,le,me=null,Te=null,ve=0){return z.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,Te=arguments[1]||null,z=arguments[2],le=arguments[3],ve=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,le,me,Te,ve)},this.initRenderTarget=function(z){R.get(z).__webglFramebuffer===void 0&&j.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?j.setTextureCube(z,0):z.isData3DTexture?j.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?j.setTexture2DArray(z,0):j.setTexture2D(z,0),H.unbindTexture()},this.resetState=function(){A=0,O=0,_=null,H.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var ky=-3.75,Fo={x:1,y:1,z:0,w:0},Uu={x:0,y:1,z:0},Vy={anello:{value:Fo},alba:{value:Uu}};for(let n of["standard","physical"])Object.assign(nr[n].uniforms,Vy);var fc=yt,Gy=`uniform vec4 anello;uniform vec3 alba;
float alSole(vec3 p){if(anello.w<.5)return 1.;float l=length(alba.xz);vec2 q=(p.xz-vec2(0.,${ky}))/anello.xy,d=alba.xz/l/anello.xy;float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.,t=(-b+sqrt(max(0.,b*b-a*c)))/a;return smoothstep(-.4,.4,p.y+t*alba.y/l-anello.z);}
`;fc.lights_pars_begin=Gy+fc.lights_pars_begin;var Pp="getDirectionalLightInfo( directionalLight, directLight );";fc.lights_fragment_begin.includes(Pp)||console.error("anello: luce direzionale non trovata");fc.lights_fragment_begin=fc.lights_fragment_begin.replace(Pp,Pp+`
		#if UNROLLED_LOOP_INDEX == 0
		if(anello.w>.5)directLight.color*=alSole((vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition);
		#endif`);function sg(n){Fo.w=n?.anello&&n.sole?1:0,Fo.w&&([Fo.x,Fo.y,Fo.z]=n.anello,[Uu.x,Uu.y,Uu.z]=n.sole)}var Hy=[.0091,.0097,.009,.0073];async function lg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=82").then(Jc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new bs,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?bn:fa,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[c,l,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:c,normal:l,rm:h}}var Ip=8,Dp=.043;function cg(n){let e=[],t=[],i=new U,r=new U,a=new U(0,1,0),s=new dt,o=new U;for(let l=0;l<Ip;l++)if(t.push(new Ne),l){let h=new ii;n.add(h),e.push(h)}function c(l,h){i.copy(l).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<Ip;u++){let d=u/Ip;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Dp*(1-d)*(1-d)).addScaledVector(a,Dp*d*d).addScaledVector(r,Dp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:c}}function hg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let l=0;l<t;l++)r[3*l]=n.nrm[4*l]/127,r[3*l+1]=n.nrm[4*l+1]/127,r[3*l+2]=n.nrm[4*l+2]/127,e<0&&(i[3*l]=-i[3*l],r[3*l]=-r[3*l]);for(let l=0;l<t*4;l++)a[l]=n.si[l],s[l]=n.sw[l]/255;if(e<0)for(let l=0;l<o.length;l+=3){let h=o[l+1];o[l+1]=o[l+2],o[l+2]=h}let c=new pt;return c.setAttribute("position",new nt(i,3)),c.setAttribute("normal",new nt(r,3)),c.setAttribute("uv",new nt(new Float32Array(n.uv),2)),c.setAttribute("skinIndex",new nt(a,4)),c.setAttribute("skinWeight",new nt(s,4)),c.setIndex(new nt(o,1)),c}function ug(n,e={}){let t=new Rt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Se(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Ye(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.vertexShader=`varying float vAlto;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAlto=position.y;`),i.fragmentShader=`uniform vec4 contactBall;varying float vAlto;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float nudo=1.-smoothstep(.196,.222,vAlto);{vec2 g=vMapUv*900.;float n=fract(sin(dot(floor(g),vec2(12.98,78.23)))*43758.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4714,.2162,.1125)*(.97+.06*n),nudo);}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,nudo));`),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.51,.25,.13);
   vec3 toBall=contactBall.xyz+vViewPosition;
   float gap=length(toBall)-contactBall.w;
   float facingBall=max(0.,dot(normal,toBall)/max(.001,length(toBall)));
   outgoingLight*=1.-(.16+.27*facingBall)*(1.-smoothstep(.0,.034,gap));
   #include <opaque_fragment>
  `),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(.49+.43*roughnessFactor,.52,.78),.70,nudo);`)},t}function og(n,e,t,i){let r=n.meta.rig,a=new U(0,1,0),s=[];return[...r.fingers.map(c=>({pts:c.pts})),{pts:r.thumb,thumb:!0}].forEach((c,l)=>{let h=c.pts.map(m=>new U(e*m[0],m[1]-r.wrist[1],m[2])),u=new dt,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new dt().setFromUnitVectors(a,v.clone().normalize()),x=new ii;x.quaternion.copy(u.clone().invert().multiply(g)),x.position.copy(m===0?h[0]:new U(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(x),d.push({bone:x,len:f}),i.push(x),u=g}let p=!!c.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][l],wide:(p?.0139:Hy[l])*.77,anchor:h[0].clone()})}),s}function dg(n,e,t,i,r,a,s){let o=new ii,c=new ii,l=new ii;o.add(c),c.position.copy(i.position),c.add(l),l.position.copy(r.position);let h=[o,c,l],u=new Br(new pt);u.add(o),og(n,e,l,h),u.bind(new Or(h));let d=[t,i,r],p=og(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Or(d,m),new Ne),p}var ht=(n=0,e=0,t=0)=>new U(n,e,t),ir=Math.PI/180,Vo=cn.clamp,Ds=(n,e,t)=>cn.smoothstep(t,n,e),Up=ht(1,0,0),Vr=ht(0,1,0),bS=ht(0,0,1);function at(n,e,t=20,i=0,r=.4,a=null){let s=ht(...n).normalize(),o=ht(...e).normalize(),c=s.angleTo(o)/ir,l=a?ht(...a):c>20?s.clone().cross(o):ht(-1,0,0);return l.addScaledVector(s,-l.dot(s)).normalize(),[s.x,s.y,s.z,l.x,l.y,l.z,c,t,i,r]}var It=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),No=[.035,7,0,0,0,.5,0,0,0],Bo=at([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),yi=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Oo=[-1,0,0],rr={dig:{keys:[It(-1,No,Bo),It(-.72,[.1,16,0,0,0,.5,0,0,0],at([.2,-.86,.46],[0,-.42,.91],28,4,.45)),It(-.44,[.25,32,0,0,0,.5,0,.02,.12],at([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Oo)),It(-.25,[.27,34,0,0,0,.5,0,.03,.82],at([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Oo)),It(-.11,[.245,28,0,0,0,.5,0,.04,1],at([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Oo)),It(0,[.185,20,0,0,0,.5,0,.06,1],at([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Oo)),It(.13,[.09,17,0,0,0,.5,0,.09,1],at([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Oo)),It(.3,[.05,12,0,0,0,.5,0,.07,.8],at([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Oo)),It(.52,[.04,9,0,0,0,.5,0,.02,.1],at([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),It(.95,No,Bo)],steps:[yi("L",-.74,-.52,.31,.1,8),yi("R",-.66,-.44,-.31,-.02,-8),yi("L",.34,.58,.17,.04),yi("R",.55,.78,-.17,0)]},set:{keys:[It(-1,No,Bo),It(-.78,[.045,5,0,0,0,.5,0,0,0],at([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),It(-.56,[.07,-1,0,0,0,.5,0,0,0],at([.34,-.3,.89],[-.56,.72,.41],40,18,.3)),It(-.34,[.13,-4,0,0,0,.5,0,.01,0],at([.4,-.16,.9],[-.6,.74,.31],42,28,.26)),It(-.1,[.165,-5,0,0,0,.5,0,.02,0],at([.4,-.07,.91],[-.56,.78,.28],38,36,.26)),It(0,[.13,-3,0,0,0,.5,0,.03,0],at([.33,.07,.94],[-.46,.84,.28],36,40,.26)),It(.07,[.06,0,0,0,0,.5,0,.05,0],at([.22,.31,.92],[-.34,.87,.35],42,24,.22)),It(.17,[-.02,2,0,0,0,.5,0,.07,0],at([.05,.44,.9],[-.22,.9,.37],46,6,.24)),It(.34,[0,4,0,0,0,.5,0,.07,0],at([.06,.12,.99],[-.26,.82,.5],46,2,.34)),It(.56,[.03,6,0,0,0,.5,0,.03,0],at([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),It(.95,No,Bo)],steps:[yi("L",-1.16,-1,.19,.02,0,.035),yi("R",-1.02,-.86,-.19,.03,0,.035),yi("L",-.8,-.58,.25,-.03,6),yi("R",-.6,-.38,-.25,.08,-4),yi("L",.42,.64,.17,.02),yi("R",.62,.82,-.17,0)]},spike:{keys:[It(-1.45,No,Bo),It(-1.18,[.05,6,0,0,0,.5,0,0,0],at([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),It(-.88,[.05,0,0,-4,-6,.58,0,0,0],at([.16,.2,.97],[-.1,.9,.42],65,8,.3),at([.26,.04,.96],[-.26,.94,.22],60,8,.3)),It(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],at([.08,.52,.85],[.02,.8,.6],72,4,.2),at([.8,.12,.35],[-.42,.7,.58],28,12,.3)),It(-.34,[.09,-10,0,-24,-30,.62,0,0,0],at([.05,.6,.8],[.03,.76,.65],75,0,.18),at([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),It(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],at([.1,.3,.95],[-.02,.55,.84],70,0,.25),at([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),It(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],at([.18,-.2,.96],[-.12,.3,.95],60,0,.4),at([.62,.74,.27],[.02,.9,-.43],6,30,.15)),It(0,[.03,8,-9,4,12,.2,0,.12,0],at([.22,-.62,.75],[-.24,.2,.95],45,0,.6),at([.44,.76,.47],[.05,.93,.36],4,8,.12)),It(.07,[.035,15,-8,9,22,.16,0,.14,0],at([.24,-.8,.55],[-.3,.12,.95],40,0,.7),at([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),It(.17,[.05,21,-5,12,30,.14,0,.15,0],at([.25,-.88,.4],[-.3,0,.95],40,0,.7),at([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),It(.32,[.06,20,-2,10,28,.22,0,.13,0],at([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),at([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),It(.62,[.045,11,0,4,8,.45,0,.04,0],at([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),at([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),It(1.05,No,Bo)],steps:[yi("R",-1.12,-.86,-.17,-.16,-14),yi("L",-.62,-.26,.13,.4,2,.07),yi("R",.13,.44,-.17,.3,0,.075),yi("L",.52,.76,.17,.1),yi("R",.78,1,-.17,0),yi("L",.98,1.18,.17,0)]}};rr.spikeIo={steps:rr.spike.steps,keys:rr.spike.keys.map(n=>({t:n.t,v:n.v.slice()}))};{let n=rr.spikeIo.keys,e=i=>n.find(r=>r.t===i).v,t=(i,r,a,s,o)=>{let c=e(i);c[3]=r,c[4]=a,s&&c.set(s,9),o&&c.set(o,19)};t(-.88,-1,-2,at([.2,.14,.97],[-.12,.9,.42],60,8,.3),at([.46,.02,.89],[-.32,.93,.2],45,10,.3)),t(-.6,-3,-4,at([.22,.4,.89],[-.06,.88,.47],66,4,.22),at([.52,.2,.83],[-.28,.95,.12],26,14,.3)),t(-.34,-4,-5,at([.22,.46,.86],[-.02,.86,.51],68,0,.2),at([.42,.42,.8],[-.14,.96,-.24],12,22,.25)),t(-.17,-3,-3,at([.2,.22,.95],[-.06,.62,.78],66,0,.25),at([.4,.58,.71],[-.02,.68,-.73],8,30,.2));for(let[i,r,a]of[[.07,12,14],[.17,12,15],[.32,12,13],[.62,9,5]]){let s=e(i);s[1]=r,s[4]=a}t(-.075,1,4,null,at([.43,.72,.54],[.02,.95,-.3],6,26,.15))}var Sr=29,Fu=9,mg=10;for(let n of Object.values(rr)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(Sr));for(let i=0;i<Sr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let c=e[a].t-e[a-1].t,l=e[a+1].t-e[a].t,h=2*l+c,u=l+2*c;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function vc(n,e,t){let i=rr[n],r=i.keys;e=Vo(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,c=o*o,l=c*o,h=2*l-3*c+1,u=l-2*c+o,d=-2*l+3*c,p=l-c;for(let m=0;m<Sr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var zp=class{constructor(e=!1){this.io=e,this.out=new Float64Array(Sr),this.off=new Float64Array(Sr),this.a=new Float64Array(Sr),this.b=new Float64Array(Sr),this.fresh=!0}raw(e,t,i,r){let a=c=>this.io&&c==="spike"?"spikeIo":c;vc(a(e),t,this.a),vc(a(i),-r,this.b);let s=rr[i],o=Ds(s.start,s.start+.3,-r);for(let c=0;c<Sr;c++)this.a[c]+=(this.b[c]-this.a[c])*o;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<Sr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),c=Math.exp(-e*(this.rate??22));for(let l=0;l<Sr;l++)this.off[l]*=c,this.out[l]=o[l]+this.off[l];return this.fresh=!1,this.out}},Gn=ht(),Za=ht(),ri=ht(),mc=new dt,Wy=new Ne,qy=()=>({u:ht(),h:ht(),f:ht(),g:ht(),n:ht(),shoulder:ht(),elbow:ht(),wrist:ht(),curl:.4,pron:0,ext:0});function Xy(n,e,t,i,r,a,s){let o=e>0?Fu:Fu+mg;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Vr,a),s.h.applyAxisAngle(Vr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*ir),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),gg(s,e),s}function gg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*ir),Gn.crossVectors(n.f,Za.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Gn,n.ext*ir),n.n.applyAxisAngle(Gn,n.ext*ir)}function Fp(n,e,t,i,r){Gn.copy(t).sub(n.shoulder);let a=Vo(Gn.length(),Math.abs(i-r)+.02,(i+r)*.9985);Gn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));ri.copy(n.h).addScaledVector(Gn,-n.h.dot(Gn)).normalize(),Za.crossVectors(Gn,ri).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Gn,s).addScaledVector(Za,o),n.wrist.copy(n.shoulder).addScaledVector(Gn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),ri.crossVectors(n.u,n.f),ri.lengthSq()>.004?(ri.normalize(),ri.dot(n.h)<0&&ri.negate(),n.h.copy(ri)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),gg(n,e)}function pg(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=ht(1,0,0).applyAxisAngle(Vr,a),c=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[l,h]of[[n,1],[e,-1]]){let u=l.wrist.clone().sub(l.shoulder),d=u.length(),p=Vo(c+h*.034-l.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));Fp(l,h,u.lerp(v,t).setLength(d).add(l.shoulder),i,r)}}function gc(n,e,t,i,r=ht()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Vr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Gn.set(0,i*.5,i*.42))}var Np=(n,e,t)=>n==="set"?Math.max(Ds(-.48,-.04,-t),0):n==="spike"?Ds(-.115,0,-t):Ds(-.17,-.01,-t),ko=(n,e,t)=>(Gn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Za.crossVectors(n,Gn),t.setFromRotationMatrix(Wy.makeBasis(n,Gn,Za))),zu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],fg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],xc=class{constructor(e,t,i,r=null){this.H=i,this.corrL=ht(),this.corrR=ht(),this.onStep=null;let a=t.joints,s=h=>ht(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),c=[ht(0,.52,-.012),ht(0,.585,-.012),ht(0,.69,-.018),ht(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];c.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];c.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=c,this.J=a,this.root=new zn,this.root.scale.setScalar(i),e.add(this.root),this.bones=zu.map(h=>{let u=new ii;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(c[u]);let d=fg[u];d>=0&&(h.position.sub(c[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Or(this.bones,c.map(h=>new Ne().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=zu.map(()=>new dt),this.P=zu.map(()=>ht()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let l=(h,u)=>ko(h,u,new dt).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),x=s(d.knee),y=s(d.ankle),M={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:x.clone().sub(g).normalize(),s:y.clone().sub(x).normalize()},P=ht(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(x)*i,ls:x.distanceTo(y)*i,iu:l(M.u,P),iff:l(M.f,P),ig:l(M.g,ht(-u,0,0)),it:l(M.t,Up),is:l(M.s,Up),du:M.u,arm:qy(),foot:{p:ht(u*.17,0,0),a:ht(u*.17,0,0),b:ht(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:y.x*i,rz:y.z*i}}this.mover=new zp(!!r),this.hip=ht(0,0,0),this.anchor=ht(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,c,l=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Vr,this.face).add(Za.set(c,0,l)),u=s>.95&&i>.3?1.35:1;for(let[f,g,x,y]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,P]of rr[f].steps.entries()){if(y!==P.t0<0||g<P.t0||g>P.t1)continue;let A=this.side[P.f].foot,O=x+":"+M;if(A.id===O)continue;A.id=O,A.goal={x:P.x,z:P.z,yaw:P.yaw*ir};let _=h(A.goal,ht()),I=A.p.distanceTo(_);this.begin(A,_,A.goal.yaw+this.face,Math.max(P.t1-g,.13+I*.22),Math.max(.022,Math.min(P.h,.03+I*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(x=>{let y=h(x.goal,ht()).sub(x.p);return y.y=0,y}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let x=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,y=[m,v][x],M=f[x].clampLength(0,this.run?1.05:.6),P=M.length();this.begin(y,M.add(y.p),y.goal.yaw+this.face,this.run?.115+P*.105:(.14+P*.25)*u,.02+P*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Vo(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,ri),1-Math.exp(-e*14));let x=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,x),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*x,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:c,H:l,side:h,base:u}=this,d=Object.fromEntries(zu.map((te,q)=>[te,q])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*ir,g=e[2]*ir,x=e[3]*ir+this.face,y=e[4]*ir,M=e[5],P=ht(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Vr,this.face),A=p.p.x+(m.p.x-p.p.x)*M+P.x,O=p.p.z+(m.p.z-p.p.z)*M+P.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(A-this.hip.x)*_,this.hip.z+=(O-this.hip.z)*_;let I=this.rest[0].y*l-v,B=new Un(0,0,0,"YXZ");o[0].setFromEuler(B.set(f*.35,x,g*.4)),o[1].setFromEuler(B.set(f*.7,x+y*.5,g*.7)),o[2].setFromEuler(B.set(f,x+y,g)),c[0].set(this.hip.x,I,this.hip.z);let C=(te,q)=>c[te].copy(u[te]).multiplyScalar(l).applyQuaternion(o[q]).add(c[q]);C(1,0),C(2,1),C(3,2),ri.copy(i).sub(c[3]);let V=this.face+Vo(Math.atan2(ri.x,Math.max(.15,ri.z))-this.face,-1,1),W=Vo(-Math.atan2(ri.y-.1,Math.hypot(ri.x,ri.z)),-.85,.55),X=t>=1?1:1-Math.exp(-t*11);this.headY+=(V-this.headY)*X,this.headP+=(W-this.headP)*X,o[3].setFromEuler(B.set(this.headP*.9,this.headY*.85,g*.3));let Y=x+y;for(let te of["L","R"]){let q=h[te],K=d["up"+te],ue=q.s>0?Fu:Fu+mg,Q=Ds(-.3,.8,e[ue+1]),pe=Ds(.3,1,e[ue+2]);s[K].position.copy(u[K]).add(ri.set(-q.s*(this.med*Q+.022*e[8]),.026*Q,.016*pe+.02*e[8])),c[K].copy(s[K].position).multiplyScalar(l).applyQuaternion(o[2]).add(c[2]),Xy(e,q.s,c[K],q.lu,q.lf,Y,q.arm)}let J=h.L.arm,ce=h.R.arm,ee=h.L.lu,he=h.L.lf;pg(J,ce,e[8],ee,he,Y);{let te=ht();r&&a>0&&te.copy(r.p).sub(gc(r.act,J,ce,r.r,ht())).clampLength(0,.4).multiplyScalar(a);let q=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let K=te.clone(),ue=te;if(r?.act==="spike"&&K.set(0,0,0),r?.act==="set"&&a>0)for(let[Q,pe,L]of[[J,1,K],[ce,-1,ue]])L.set(pe*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(Q.wrist).addScaledVector(Q.g,-.09).addScaledVector(Q.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ue,q),this.corrL.lerp(K,q);for(let[Q,pe,L]of[[J,1,this.corrL],[ce,-1,this.corrR]])if(L.lengthSq()>1e-7){let T=Q.wrist.clone().sub(Q.shoulder),F=T.length(),G=T.clone().add(L),D=G.length();Fp(Q,pe,G.setLength(D+(F-D)*Math.min(1,e[8])).add(Q.shoulder),ee,he)}if(r&&a>.6&&r.act!=="set")for(let Q=0;Q<4;Q++){let pe=r.p.clone().sub(gc(r.act,J,ce,r.r,ht())).clampLength(0,.25).multiplyScalar(Ds(.6,1,a));if(r.act==="dig"){let L=J.wrist.clone().add(ce.wrist).sub(J.shoulder).sub(ce.shoulder).normalize();pe.addScaledVector(L,-pe.dot(L))}if(pe.lengthSq()<1e-6)break;for(let[L,T]of r.act==="spike"?[[ce,-1]]:[[J,1],[ce,-1]]){let F=L.wrist.clone().sub(L.shoulder),G=F.length(),D=F.add(pe),E=D.length();Fp(L,T,D.setLength(E+(G-E)*Math.min(1,e[8])).add(L.shoulder),ee,he)}}e[8]>.01&&pg(J,ce,Math.min(1,e[8]),ee,he,Y,!0)}for(let te of["L","R"]){let q=h[te],K=q.arm,ue=d["up"+te],Q=ko(K.u,K.h,new dt).multiply(q.iu),pe=ht(q.s,0,0),L=new dt().setFromUnitVectors(pe,K.u).multiply(mc.setFromUnitVectors(q.du,pe));o[ue].copy(L).slerp(Q,.55),ri.copy(q.du).applyQuaternion(o[ue]),o[ue].premultiply(mc.setFromUnitVectors(ri,K.u)),o[ue+1].copy(Q);let T=ko(K.f,K.h,new dt).multiply(q.iff);o[ue+2].copy(T),o[ue+3].copy(mc.setFromAxisAngle(K.f,q.s*K.pron*ir*.6)).multiply(T),o[ue+4].copy(ko(K.g,K.n,new dt).multiply(q.ig))}for(let te of["L","R"]){let q=h[te],K=q.foot,ue=d["thigh"+te],Q=new dt().setFromAxisAngle(Vr,K.yaw),pe=.066*l,L=.047*l;c[ue].copy(u[ue]).multiplyScalar(l).applyQuaternion(o[0]).add(c[0]);let T=K.p.clone();this.air>0&&T.add(Za.set(0,this.air*(te==="R"?.24:.13),-this.air*(te==="R"?.36:.2)).applyAxisAngle(Vr,this.face));let F=K.lift,G=(q.lt+q.ls)*.993,D=ht();for(let j=0;j<56&&(D.set(0,L*Math.cos(F)+pe*Math.sin(F),pe+L*Math.sin(F)-pe*Math.cos(F)).applyQuaternion(Q).add(T),D.z+=q.rz*.4,!(D.distanceTo(c[ue])<=G));j++)F+=.02;let E=K.smooth??F;K.smooth=E+(F-E)*(t>=1?1:1-Math.exp(-t*26)),F=K.smooth+this.air*(te==="R"?.85:.6),D.set(0,L*Math.cos(F)+pe*Math.sin(F),pe+L*Math.sin(F)-pe*Math.cos(F)).applyQuaternion(Q).add(T),D.z+=q.rz*.4,Gn.copy(D).sub(c[ue]);let b=Math.min(Gn.length(),G);Gn.normalize();let w=Gn.clone(),k=(q.lt**2-q.ls**2+b*b)/(2*b),ae=Math.sqrt(Math.max(0,q.lt**2-k*k)),H=ht(q.s*.16,0,1).applyAxisAngle(Vr,(K.yaw+x)*.5);H.addScaledVector(w,-H.dot(w)).normalize();let S=c[ue].clone().addScaledVector(w,k).addScaledVector(H,ae),R=H.clone().cross(w).normalize();o[ue].copy(ko(S.clone().sub(c[ue]).normalize(),R,new dt).multiply(q.it)),o[ue+1].copy(ko(D.clone().sub(S).normalize(),R,new dt).multiply(q.is)),o[ue+2].copy(Q).multiply(mc.setFromAxisAngle(Up,F))}s[0].position.copy(c[0]).divideScalar(l);for(let te=0;te<s.length;te++){let q=fg[te];q<0?s[te].quaternion.copy(o[te]):s[te].quaternion.copy(mc.copy(o[q]).invert()).multiply(o[te])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),c=this.face;this.face=this.faceT;let l={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;l[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=rr[e].steps.filter(x=>x.f===v&&x.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Vr,this.face).add(Za.set(t,0,i)),f.yaw=g.yaw*ir+this.face,f.lift=0}let p=vc(e,0,new Float64Array(Sr));this.pose(p,1,ht(0,2,3),null,0);let m=gc(e,this.side.L.arm,this.side.R.arm,r);e==="spike"&&m.addScaledVector(Gn.copy(this.side.R.arm.shoulder).sub(m).normalize(),.045);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[l[v][1],l[v][2]],f.p.copy(l[v][0]),f.smooth=l[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=c,this.air=a,m}};var yc=(...n)=>({value:new U(...n)}),Hr={orSole:yc(1,1,1),orVetri:yc(1,1,1),orScena:yc(1,1,1),orCielo:yc(1,1,1),orMare:yc(1,1,1)},wr={arena:{alto:"3",basso:"2",sera:""},roma:{alto:"",basso:"3",sera:"2"},cervia:{alto:"",basso:"3",sera:"2"}},Gr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Go=Math.PI/180,Ho=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(Ho=n)}catch{}function jy(){if(!Ho)return new Date;if(/^\d+(\.\d+)?$/.test(Ho)){let e=new Date,t=+Ho;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(Ho);return isNaN(n)?new Date:n}var vg=9;function xg(n=jy()){let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,c=(o-12)*15*Go,l=-23.44*Go*Math.cos(2*Math.PI*(t+10)/365),h=42.5*Go;return vg=Math.acos(Math.max(-1,Math.min(1,-Math.tan(h)*Math.tan(l))))/Go/15-Math.abs(c)/Go/15,Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Go}var Bu=n=>{Ho=n==null?null:String(n)},ma=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),$y=()=>xg()<1.5,Bp=n=>wr[n]?wr[n][$y()?"sera":vg<2.5?"basso":"alto"]:"",Nu={el:40,sera:!1};function yg(n,e=""){let t=xg(),i=Hr,r=(l,h)=>i[l].value.set(...h),a=!!wr[n]&&wr[n].sera===e;Nu.el=t,Nu.sera=t<1.5;let s=Gr(-1,9,t),o=ma([1.05,.5,.2],[1,1,1],Gr(3,24,t));r("orSole",wr[n]?a?[0,0,0]:o:o.map(l=>l*s));let c=ma([.8,.45,.23],[1,1,1],Gr(4,19,t));if(c=ma([.16,.21,.4],c,Gr(-3,6,t)),c=ma([.006,.009,.02],c,Gr(-9,-3,t)),r("orVetri",c),!wr[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let l=ma([.05,.075,.105],[1,1,1],Gr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",l),r("orVetri",l),r("orMare",ma([.05,.06,.08],[.16,.2,.3],Gr(-11,-3,t)))}else{let l=ma([.98,.66,.42],[1,1,1],Gr(2,20,t));r("orScena",l),r("orVetri",ma([.96,.74,.58],[1,1,1],Gr(2,20,t)).map((h,u)=>h/l[u])),r("orCielo",ma([.96,.74,.58],[1,1,1],Gr(2,20,t))),r("orMare",l)}}var Us=21,Op=6,Yy=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],kp=(n,e,t,i=[0])=>i.flatMap(r=>Array.from({length:n},(a,s)=>[(s-(n-1)/2)*e,r,t])),Zy=[[50.13,0],[49.37,11.21],[47.11,22.09],[43.42,32.3],[38.42,41.53]],Ky=Zy.flatMap(([n,e])=>[[1,1],[1,-1],[-1,1],[-1,-1]].filter(([,t])=>e||t>0).map(([t,i])=>{let r=Math.hypot(n,25.75,.78*e);return[t*n,25.75,-3.75+i*e,-t*n/r,-25.75/r,-i*.78*e/r]})),Jy={arena:{q:[1.21,.31,.175,1.1],t:kp(3,.9,.31),f:[.62,.62],l:Ky},roma2:{q:[1.37,.76,.25,1.9],t:kp(4,.73,.24,[-.5,.5]),f:[.85,.46],l:[[-37.6,26.92,-18.6,.781,-.563,.27],[-37.6,26.92,11.1,.781,-.563,-.27],[26.9,26.92,-19.5,-.661,-.669,.34],[26.9,26.92,12.05,-.661,-.669,-.34]]},cervia2:{q:[.7,.17,.36,.42],t:kp(3,.5,.18),f:[1.25,.72],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},Qy={panini:[[-7.975,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23]],palaverde:[[-10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18]],barton:[[-7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25]],trento:[[-11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[-11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[-11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[-11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[-11.445,12.256,-21.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-14.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-7.55,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,.05,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,6.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,13.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[11.445,12.256,-21.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-14.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-7.55,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,.05,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,6.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,13.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[-5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17]],civitanova:[[-7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225]],dozza:[[13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26]],mandela:[[-11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[-22,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,8.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,16.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,24.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225]],fiume:[[8.186,7.416,-15.25,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-12.15,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-8.95,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-5.35,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-1.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,1.45,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,4.75,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,7.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[-8.186,7.376,-15.25,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-11.85,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-8.55,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-5.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-1.95,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,1.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,4.65,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,7.85,.732,-.682,0,-.682,-.732,0,.09,.135]]},e_={fiume:.42,barton:.3,palaverde:.24,panini:.18,trento:.24,civitanova:.22,dozza:.3,mandela:.24},_g={palestra:[0,6,1],panini:[2.9,7.3,1.5],civitanova:[7.2,7.2,1.25,[-26.5,9.15,.55,-33.75,5.45,1.9,11,.22,.88,-.4,.26]],trento:[3.4,8.6,1.4,[-24.3,10.6,1.2,-28.25,7,.85,7,.24,.9,-.36,.244]],fiume:[8.2,8.2,1.2,[8.6,6.42,.67,-15.65,6.02,1.75,4,.55,-.66,-.7,.27,1.1]],palaverde:[10.4,10.4,1.1],barton:[11.5,11.5,1.5],dozza:[8,12,1.5,[-35,12,.9,-28.75,5,1.2,10,.24,.88,-.4,.26]],mandela:[11.5,12.3,1.5]},t_=new U;function Mg(n,e,t){let i={type:Sn,samples:4},r=Array.from({length:6},()=>({rt:new Dn(16,16,i),cam:new In,q:new dt,b:[0,0,0,0],on:!1})),a=new Dn(16,16,i),s={velo:{value:0},...Object.fromEntries(r.map((te,q)=>["v"+q,{value:te.rt.texture}])),vR:{value:r.map(()=>new rt)},vB:{value:r.map(()=>new Ye)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Hr.orSole,macchia:{value:0},shaft:{value:new Ye(-11,6,.95,-20)},shaftB:{value:new Ye(3,1.15,10,1)},sunD:{value:new U(.575,-.78,.247)},lampB:{value:new Se(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new Ye)},fD:{value:Array.from({length:48},()=>new Ye)},fS:{value:Array.from({length:48},()=>new Ye)},esterno:{value:0},fQ:{value:new Ye(1,.3,.2,1)},zone:{value:0},lo:{value:new U(-11,0,-22)},hi:{value:new U(11,9.4,11)},lamps:{value:new Ye(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Se(1,1)},dofK:{value:1},keep:{value:new Ye},him:{value:new Ye(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Se(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Se},px:{value:new Se},hit:{value:0},rings:{value:Array.from({length:4},()=>new Ye)},eye:{value:new U},eye0:{value:new U},rot:{value:new rt},rot0:{value:new rt},shut:{value:0},pt:{value:Array.from({length:Op},()=>new Ye)}},o=new Vt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick,velo;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${Op}];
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
    if(nF>.5){ // il fascio di ogni proiettore vero, con la sua mira, le sue misure e la sua apertura
     if(esterno>.5){vec3 b3=(mix(vec3(lo.x-14.,0.,lo.z-14.),hi+vec3(14.,2.,14.),step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);L=clamp(min(b3.x,min(b3.y,b3.z)),0.,95.);}
     float s=0.,fine=esterno>.5?70.:32.;
     // ogni fascio \xE8 un tronco di piramide che nasce dal pannello: lo sguardo si taglia sui suoi piani e si campiona solo il tratto illuminato
     for(int k=0;k<48;k++){if(float(k)>=nF)break;vec3 o=eye-fP[k].xyz,A=fD[k].xyz,la=fS[k].xyz,up=cross(la,A);vec2 h=vec2(fP[k].w,fD[k].w);
      vec3 q0=vec3(dot(o,la),dot(o,up),dot(o,A)),qd=vec3(dot(d,la),dot(d,up),dot(d,A));float t0=0.,t1=L;
      #define TAGLIA(a,b) {float a_=a,b_=b;if(b_>1e-6)t1=min(t1,-a_/b_);else if(b_<-1e-6)t0=max(t0,-a_/b_);else if(a_>0.)t1=-1.;}
      TAGLIA(-q0.z,-qd.z) TAGLIA(q0.z-fine,qd.z)
      TAGLIA(q0.x-h.x-fQ.z*q0.z,qd.x-fQ.z*qd.z) TAGLIA(-q0.x-h.x-fQ.z*q0.z,-qd.x-fQ.z*qd.z) TAGLIA(q0.y-h.y-fQ.z*q0.z,qd.y-fQ.z*qd.z) TAGLIA(-q0.y-h.y-fQ.z*q0.z,-qd.y-fQ.z*qd.z)
      if(t1<=t0)continue;float e=0.;
      // passi pi\xF9 fitti vicino al faro, dove la luce \xE8 densa
      for(int i=0;i<7;i++){float f=(float(i)+j)/7.;vec3 q=q0+qd*mix(t0,t1,f);float w=max(q.z,0.);vec2 r=abs(q.xy)/(h+fQ.z*w);float m=mix(max(r.x,r.y),length(r),clamp(w/7.,0.,1.));
       e+=smoothstep(1.,1.-mix(.30,.95,clamp(w/14.,0.,1.)),m)*exp(-w*w*.0011)/(w*w*.30+w*2.2+3.);}
      s+=fQ.w*e*(t1-t0)/7.*(.75+.6*pow(max(0.,-dot(d,A)),2.));}
     if(esterno>.5){gl_FragColor=vec4(vec3(1.,.95,.86)*s,1.);return;}
     lamp=s;}
    if(nF<.5||air_.y>0.)for(int i=0;i<28;i++){float u=(float(i)+j)/28.,t=L*u;vec3 q=eye+d*t;
     vec2 a=vec2(min(abs(abs(q.x)-lamps.x),abs(abs(q.x)-lampB.x)),q.z-lamps.w-lamps.y*clamp(floor((q.z-lamps.w)/lamps.y+.5),0.,lampN));float h=lamps.z-q.y;
     if(h>0.&&nF<.5){vec2 w=vec2(.42,.20)+h*vec2(.30,.25);a/=w;lamp+=exp(-dot(a,a)*1.5)/(1.+h*h*.20);}
     float k=(q.x-shaft.x)/sunD.x;if(k>0.){vec2 g=vec2(q.y-sunD.y*k,q.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.026*k;
     sun+=smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*smoothstep(.02,.05+s,abs(g.y)+s*.6);}}
    float ph=.75+1.1*pow(max(0.,dot(d,-sunD)),3.);
    gl_FragColor=vec4(vec3(1.,.93,.80)*air_.x*(nF>.5?lamp:lamp*.055*L/28.)+vec3(1.,.86,.64)*orSole*sun*.098*ph*air_.y*L/28.,1.);return;}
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
    for(int i=0;i<${Us};i++){vec2 q=p-v*((float(i)+j)/${Us}.-.35);float w=float(i)/${Us-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${Us}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${Op};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${Us+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${Us+4}.-.42)),vec4(12.));s/=${Us+4}.;}
    else s=texture2D(arms,uv);
    c=c*(1.-clamp(s.a,0.,1.))+s.rgb;
   }
   c+=texture2D(bloom,vUv).rgb*.34;
   c+=velo*vec3(1.,.97,.93)*(1.-.8*zone); // velo dell'obiettivo: in una foto vera il nero pieno non esiste
   c*=(1.-.30*smoothstep(.72,1.42,length(n)))*(1.+.55*hit);
   // grading: contrasto attorno al grigio medio, ombre appena fredde, luci calde
   {float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.-.22*zone);c=pow(max(c,0.)/.20,vec3(1.10))*.20;c*=mix(vec3(.955,.985,1.06),vec3(1.025,1.0,.965),smoothstep(.03,.55,l));}
   c*=1.+(fract(sin(dot(gl_FragCoord.xy+tick*3.7,vec2(12.98,78.23)))*43758.5)-.5)*.045; // grana da sensore

   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),c=[0,1].map(()=>new Dn(16,16,{type:Sn,depthBuffer:!1})),l={src:{value:null},step:{value:new Se}},h=new Vn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new Dn(16,16,{type:Sn,depthBuffer:!1}),d=u.clone(),p=new Vt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Vt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new Vt({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new Qi,g=new je(new qt(2,2),o);g.frustumCulled=!1,f.add(g);for(let te of r)te.cam.matrixAutoUpdate=!1,te.cam.matrixWorldAutoUpdate=!1;let x=new Ne,y=new Ji,M=new In(60,1,.05,6);M.layers.set(1);let P={vmF:{value:new Se},vmOn:{value:0},vmPx:{value:new Se},vmRes:{value:new Se},vmHalf:{value:new Se},vmEye:{value:new U},vmRot:{value:new rt},vmBall:{value:new Ye(0,-9,0,.1)}},A=[2,3,0,1,4,5].map(te=>r[te]),O=new ua,_=new Ne,I=200,B=1,C=1,V=!0,W=!0,X=new U,Y=new Se,J=new U,ce=new rt,ee=[],he={finestre:s,get mezzo(){return 2*Math.atan(s.half_.value.x/2)},place(te,q,K=""){let ue=Jy[q+K],Q=Qy[q],pe=(ue?.l||Q||[]).filter(w=>!te?.accesi||Math.abs(w[2]+3.75)<te.accesi);he.fari=ue?.t?pe.flatMap(w=>{let k=Math.hypot(w[3],w[5])||1;return ue.t.map(([ae,H,S])=>[w[0]+ae*w[5]/k,w[1]+H,w[2]-ae*w[3]/k,w[3],w[4],w[5],S])}):pe,he.flare=ue?.f,s.velo.value=te?.velo||0,s.nF.value=pe.length,s.esterno.value=ue?1:0,ue?s.fQ.value.set(...ue.q):Q&&s.fQ.value.set(0,0,.27,e_[q]*(te?.aria??1)),pe.forEach((w,k)=>{let ae=t_.set(w[3],w[4],w[5]).normalize(),H=w.slice(9),S=w.slice(6,9);if(ue){let R=Math.hypot(ae.x,ae.z);S=[-ae.z/R,0,ae.x/R],H=ue.q}s.fP.value[k].set(w[0],w[1],w[2],H[0]),s.fD.value[k].set(ae.x,ae.y,ae.z,H[1]),s.fS.value[k].set(S[0],S[1],S[2],0)});let[L,T,F,G]=_g[q]||_g.palestra;s.lo.value.fromArray(te?te.box:[-11,0,-22]),s.hi.value.fromArray(te?te.box.slice(3):[11,9.4,11]);let D=te?.hz,E=!te||!!D?.[0];D&&D[0]?s.lamps.value.set(L,D[1],D[2],D[3]):s.lamps.value.set(L,3.4,7.5,-18.3),s.lampN.value=D&&D[0]?D[4]:8,s.lampB.value.set(T,F);let b=G||Yy;s.shaft.value.set(...b.slice(0,4)),s.shaftB.value.set(...b.slice(4,8)),s.sunD.value.set(...b.slice(8,11)).normalize(),s.air_.value.set(E?F:0,!te||G?b[7]:0),s.macchia.value=G?.[11]||0,s.dofK.value=te?.62:1},set zone(te){s.zone.value=te},set dof(te){s.dofK.value=te},get dof(){return s.dofK.value},get wide(){return V},set wide(te){V=te,W=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:P.vmF,focus:new Se,rig:null,cull:[],ball:P.vmBall.value,viewmodel(te,q,K=!1){let ue=te.onBeforeCompile;return te.onBeforeCompile=(Q,pe)=>{ue?.call(te,Q,pe),Object.assign(Q.uniforms,P,q),Q.vertexShader=`uniform float vmOn;uniform vec3 vmP;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(K?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Stessa ottica della scena, vertice per vertice: ogni segmento ha la lunghezza e lo spessore che avrebbe
      // davvero davanti all'obiettivo. Niente allungamenti: la spalla resta fuori quadro perch\xE9 l\xEC si trova.
      vec3 q=mvPosition.xyz;float r=length(q),w=r+.4;
      vec2 s=2.*q.xy/max(.04,r-q.z)*vmP.x*vmPx;
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/w)*w,w);}`),K&&(Q.fragmentShader=Q.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),Q.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+Q.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5&&dot(normalize(vTrue-vmEye),vmRot[2])>.55)discard; // ci\xF2 che sta dietro la testa non passa davanti all'obiettivo
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},te.customProgramCacheKey=()=>"vm"+te.type+K,te},resize(te){B=innerWidth,C=innerHeight;let q=B/C,K=Math.min(devicePixelRatio||1,te?1.5:1,Math.max(1,Math.sqrt(245e4/(B*C))));n.setPixelRatio(K),n.setSize(B,C),t.aspect=q,t.fov=q<.8?86:70,t.updateProjectionMatrix(),M.aspect=q,M.updateProjectionMatrix(),I=C*cn.lerp(.285,.36,cn.smoothstep(q,.7,1.35));let ue=q<.72;s.half_.value.set(B/2/I,C/2/I),s.px.value.set(1/(I*K),1/(I*K));let Q=B/2/I*1.27,pe=C/2/I*1.27,L=ue?9:Math.min(.9,Q*.4),T=I*K*(te?1.12:.85)*he.scale;s.split.value=L;let F=[],G=new U(1,0,0),D=new U(0,1,0),E=new U,b=new dt,w=(H,S)=>{let R=H*H+S*S;return E.set(4*H,4*S,R-4).multiplyScalar(1/(4+R))};r.forEach((H,S)=>{let R=S>>1,j=S%2?-1:1;if(H.on=!ue||R===1,!H.on)return;let ne=R===0?-Q:R===1?-Math.min(L,Q):L,Z=R===0?-L:R===1?Math.min(L,Q):Q,se=10,fe=10,ge=null;for(let oe=0;oe<(R===1?1:6);oe++)for(let Ae=0;Ae<7;Ae++){let Pe=R===1?0:(R===0?1:-1)*(.6+oe*.12),ye=j*(.22+Ae*.12),_e=new dt().setFromAxisAngle(D,Pe).multiply(new dt().setFromAxisAngle(G,ye));b.copy(_e).invert();let Ce=9,Ue=-9,Xe=9,it=-9,We=9,st=!0,ut=(an,ot)=>(w(an,ot).applyQuaternion(b),E.z>-.12&&(st=!1),[E.x/-E.z,E.y/-E.z]);for(let an=0;an<=se&&st;an++)for(let ot=0;ot<=fe&&st;ot++){let Et=ne+(Z-ne)*an/se,Ot=j*pe*ot/fe,[sn,yn]=ut(Et,Ot);if(Ce=Math.min(Ce,sn),Ue=Math.max(Ue,sn),Xe=Math.min(Xe,yn),it=Math.max(it,yn),Math.abs(Et)>B/2/I*1.02||Math.abs(Ot)>C/2/I*1.02)continue;let Qn=.004,Fi=ut(Et+Qn,Ot),di=ut(Et,Ot+Qn),_n=(Fi[0]-sn)/Qn,N=(di[0]-sn)/Qn,ie=(Fi[1]-yn)/Qn,xe=(di[1]-yn)/Qn,de=_n*_n+N*N+ie*ie+xe*xe,we=_n*xe-N*ie;We=Math.min(We,Math.sqrt(Math.max(0,(de-Math.sqrt(Math.max(0,de*de-4*we*we)))/2)))}if(!st)continue;let $=(Ue-Ce+.06)/We,Bt=(it-Xe+.06)/We;(!ge||$*Bt<ge.a)&&(ge={a:$*Bt,w:$,t:Bt,q:_e,b:[Ce-.03,Ue+.03,Xe-.03,it+.03],sv:We})}H.q.copy(ge.q),H.b=ge.b;let be=T*(ue||R===1?1:.8);H.w=Math.min(4096,Math.max(16,Math.round(ge.w*be))),H.h=Math.min(4096,Math.max(16,Math.round(ge.t*be)));{let oe=te&&R===1?4:2;H.rt.samples!==oe&&(H.rt.dispose(),H.rt.samples=oe)}H.rt.setSize(H.w,H.h);{b.copy(ge.q).invert();let oe=1.045,Ae=Math.max(ne,-B/2/I*oe),Pe=Math.min(Z,B/2/I*oe),ye=C/2/I*oe,_e=9,Ce=-9,Ue=9,Xe=-9;for(let Bt=0;Bt<=24;Bt++)for(let an=0;an<=24;an++){w(Ae+(Pe-Ae)*Bt/24,j*ye*an/24-j*.012).applyQuaternion(b);let ot=E.x/-E.z,Et=E.y/-E.z;_e=Math.min(_e,ot),Ce=Math.max(Ce,ot),Ue=Math.min(Ue,Et),Xe=Math.max(Xe,Et)}let it=H.b,We=H.w/(it[1]-it[0]),st=H.h/(it[3]-it[2]),ut=Math.max(0,Math.floor((_e-it[0])*We)-3),$=Math.max(0,Math.floor((Ue-it[2])*st)-3);H.cut=[ut,$,Math.min(H.w,Math.ceil((Ce-it[0])*We)+3)-ut,Math.min(H.h,Math.ceil((Xe-it[2])*st)+3)-$]}s.vR.value[S].setFromMatrix4(new Ne().makeRotationFromQuaternion(b.copy(ge.q).invert())),s.vB.value[S].set(ge.b[0],ge.b[2],1/(ge.b[1]-ge.b[0]),1/(ge.b[3]-ge.b[2]))});let k=H=>Math.min(4096,Math.max(16,Math.round(H)));for(let H of c)H.setSize(Math.max(16,Math.round(B/5)),Math.max(16,Math.round(C/5)));for(let H of[u,d])H.setSize(Math.max(16,Math.round(B/3)),Math.max(16,Math.round(C/3)));let ae=K*Math.max(.7,he.scale);a.setSize(k(B*ae),k(C*ae)),P.vmRes.value.set(a.width,a.height),W=!0},arms(te){let q=t.matrixWorldInverse.copy(t.matrixWorld).invert(),K=0;M.position.copy(t.position),M.quaternion.copy(t.quaternion),M.updateMatrixWorld(),P.vmPx.value.set(2/B,2/C);for(let ue of he.rig){let Q=I*he.kick,pe=he.toScreen(ue.wrist,new U),L=D=>{X.copy(D).applyMatrix4(q);let E=2*Q/Math.max(.04,X.length()-X.z);return[X.x*E,X.y*E]},T=L(ue.wrist),F=pe.x-B/2-T[0],G=C/2-pe.y-T[1];ue.u.vmP.value.x=Q,ue.u.vmA.value.set(F*2/B,G*2/C);for(let D of["tip","wrist","elbow"]){let E=L(ue[D]),b=(E[0]+F)/I,w=(E[1]+G)/I,k=ee[K]??={x:b,y:w,vx:0,vy:0};he.freeze?k.vx=k.vy=0:te>0&&(k.vx=W?0:(b-k.x)/te,k.vy=W?0:(w-k.y)/te),k.x=b,k.y=w,s.pt.value[K++].set(b,w,k.vx*he.shutterArms,k.vy*he.shutterArms)}}},shutterArms:.036,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(te=1/60){let q=he.rig?he.rig.flatMap(T=>T.mats):[];if(!V){P.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let K=t.near,ue=t.far;for(let T of q)T.colorWrite=!1,T.depthWrite=!1;P.vmOn.value=0;let Q=he.kick>.985&&he.rush<=0&&he.shutter<=0&&!he.freeze&&!he.rings.some(T=>T.w>0),pe=!0,L=he.rig?he.rig.flatMap(T=>T.meshes||[]):[];for(let T of A){if(!T.on)continue;let F=T.cam,G=T.b;if(F.matrixWorld.copy(t.matrixWorld).multiply(x.makeRotationFromQuaternion(T.q)),F.matrixWorldInverse.copy(F.matrixWorld).invert(),F.projectionMatrix.makePerspective(G[0]*K,G[1]*K,G[3]*K,G[2]*K,K,ue),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.near=K,F.far=ue,!pe&&!he.warm){O.setFromProjectionMatrix(_.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let D of he.cull)D.o.visible=O.intersectsSphere(D.s);for(let D of L)D.visible=!1}pe=!1,Q&&T.rt.scissor.set(...T.cut),T.rt.scissorTest=Q,n.setRenderTarget(T.rt),n.render(e,F),n.shadowMap.needsUpdate=!1}for(let T of he.cull)T.o.visible=!0;for(let T of L)T.visible=!0;for(let T of q)T.colorWrite=!0,T.depthWrite=!0;if(s.hasArms.value=he.rig?1:0,he.rig){he.arms(te),P.vmOn.value=1,P.vmHalf.value.copy(s.half_.value).divideScalar(he.kick),P.vmEye.value.copy(t.position),P.vmRot.value.setFromMatrix4(t.matrixWorld);let T=e.background,F=n.getClearAlpha(),G=n.getClearColor(new Je);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,M),e.background=T,n.setClearColor(G,F)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!he.freeze||W)&&(s.eye0.value.copy(W?t.position:J),s.rot0.value.copy(W?s.rot.value:ce),s.shut.value=te>0?he.shutter/Math.max(te,1/240):0),J.copy(t.position),ce.copy(s.rot.value),W=!1,s.kick.value=he.kick,s.rush.value=he.rush,s.hit.value=he.hit,s.cap.value=he.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(he.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,y),g.material=v;for(let[T,F,G,D]of[[u,d,.55,0],[d,u,0,.55]])l.src.value=T.texture,l.step.value.set(G/u.width,D/u.height),n.setRenderTarget(F),n.render(f,y);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(c[0]),n.render(f,y),g.material=v;for(let T of[1,2.6])for(let[F,G,D,E]of[[0,1,1,0],[1,0,0,1]])l.src.value=c[F].texture,l.step.value.set(D*T/c[0].width,E*T/c[0].height),n.setRenderTarget(c[G]),n.render(f,y);g.material=o,s.bloom.value=c[0].texture}n.setRenderTarget(null),n.render(f,y)},toScreen(te,q,K){if(t.updateMatrixWorld(),!V)return q.copy(te).project(t),q.set((q.x+1)/2*B,(1-q.y)/2*C,0);q.copy(te).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let ue=q.length(),Q=Math.acos(cn.clamp(-q.z/ue,-1,1)),pe=2*Math.tan(Math.min(Q,2.5)/2),L=Math.hypot(q.x,q.y)+1e-9,T=q.x/L*pe,F=q.y/L*pe;return K?.set(T,F),q.set(B/2+T*I*he.kick,C/2-F*I*he.kick,0)}};return he}var zs=8,ar=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),bg=new ka(new Uint8Array(4*zs).fill(128),1,1,zs);bg.needsUpdate=!0;var Jt={mic:{value:bg},relief:{value:0},ampio:{value:1},sole:{value:new Ye(0,1,0,0)},sab:{value:null},...Hr};Jt.sab.value=(()=>{let n=new Vn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var Vp=null,Sg=n=>Vp||(Vp=fetch("./sabbia.webp?v=82").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=ar(new Kt(e));t.flipY=!1,t.wrapS=t.wrapT=kn,t.minFilter=jn,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),Jt.sab.value=t}).catch(e=>{throw Vp=null,e})),Fs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
#ifndef OR_
#define OR_
uniform vec3 orSole,orVetri,orScena,orCielo,orMare;
#endif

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
`,Gp=null,_c=()=>Gp||(Gp=(async()=>{let n=await fetch("./micro.webp?v=82");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*zs;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*zs).data,s=new Uint8Array(t*t*zs*4),o=t-1;for(let l=0;l<zs;l++){let h=l*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,x=(a[(m+v)*4]-a[(p+v)*4])*1.5,y=f*4;s[y]=Math.max(0,Math.min(255,128+g)),s[y+1]=Math.max(0,Math.min(255,128+x)),s[y+2]=a[f*4],s[y+3]=255}}}i.width=i.height=1;let c=new ka(s,t,t,zs);c.format=wn,c.wrapS=c.wrapT=kn,c.minFilter=jn,c.magFilter=dn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,Jt.mic.value=c})().catch(n=>{throw Gp=null,n}));var Ka=-3.75,Ns=2.43,ga={netOn:{value:0},netCol:{value:new Je(.05,.04,.12)},netX:{value:1}};function wg(n,e){let t=new zn;t.visible=!1,t.position.z=Ka,n.add(t);let i={hitAt:{value:new U(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,I)=>(_.onBeforeCompile=B=>{Object.assign(B.uniforms,i),B.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(I?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${I?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+I,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:qa,blendSrc:ou,blendDst:oc,blendSrcAlpha:da,blendDstAlpha:oc}),_),s=e(256,256,(_,I,B)=>{_.clearRect(0,0,I,B),_.fillStyle="#fff";for(let C=0;C<4;C++)_.fillRect(C*64,0,5,B),_.fillRect(0,C*64,I,5);_.fillStyle="rgba(255,255,255,1)";for(let C=0;C<4;C++)for(let V=0;V<4;V++)_.beginPath(),_.arc(C*64+2.5,V*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=kn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new Rt({map:s,color:"#0c0d11",roughness:.7,side:Xt}),0)),c=e(128,128,(_,I,B)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,I,B);for(let C=0;C<I;C+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(C/4%2)})`,_.fillRect(C,0,2,B),_.fillRect(0,C,I,2)});c.wrapS=c.wrapT=kn,c.repeat.set(120,1);let l=r(new Rt({map:c,roughness:.75,side:Xt}),0),h=(_,I,B,C,V=0,W=120,X=2)=>{let Y=new je(new qt(I,B,W,X),_);return Y.position.set(0,C,V),t.add(Y),Y},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(l,9.5,.07,Ns-.035,_);let d=h(l,9.5,.05,1.43),p=new Rt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new Rt({color:"#2b1d78",roughness:.55}),v=new Rt({color:"#23262d",roughness:.5,metalness:.5}),f=(_,I,B,C,V)=>{let W=new je(new Mr(_,_,I,24),V);return W.position.set(B,C,0),W.castShadow=!0,t.add(W),W};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let B of[2.4,1.43]){let C=new je(new Mr(.006,.006,.42,8),v);C.rotation.z=Math.PI/2,C.position.set(_*4.95,B,0),t.add(C)}for(let B=0;B<18;B++){let C=new je(new Mr(.005,.005,.1,8),new Rt({color:B%2?"#f4f4f0":"#d3202c",roughness:.4}));C.position.set(_*4.5,1.48+B*.1,.02),t.add(C)}let I=new je(new qt(.05,1),l);I.position.set(_*4.5,1.93,.008),t.add(I)}let g=e(2048,512,(_,I,B)=>{let C=_.createLinearGradient(0,0,0,B);C.addColorStop(0,"#2a1d63"),C.addColorStop(1,"#150f36"),_.fillStyle=C,_.fillRect(0,0,I,B);for(let V=0;V<9e3;V++)_.fillStyle=`rgba(${V%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*I,Math.random()*B,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,I,5),_.fillRect(0,B-34,I,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",I/2,B/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let V of[-1,1])_.fillText("PALLA NASCOSTA",I/2+V*640,B/2+8)});g.anisotropy=16;let x=new qt(9.5,2.4,240,40),y=x.attributes.position;for(let _=0;_<y.count;_++){let I=y.getX(_),B=.5-y.getY(_)/2.4,C=Math.abs(Math.sin(I*Math.PI/.95));y.setZ(_,.05*B*Math.sin(I*4.1)+.03*(.2+B)*Math.sin(I*11.3+B*1.5)+.016*Math.sin(I*23+2*B)),y.setY(_,y.getY(_)-.03*C*(1-B)**2)}x.computeVertexNormals();let M=r(new Rt({map:g,roughness:.86,side:Xt}),1),P=new je(x,M);P.position.set(0,1.215,.03),P.castShadow=!0,t.add(P);let A={group:t,veil:P,set beach(_){t.scale.x=ga.netX.value=_?.895:1,l.color.set(_?.tape||"#ffffff"),O.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return ga.netOn.value},set mode(_){ga.netOn.value=_,t.visible=_>0,P.visible=_>1,u.visible=d.visible=_<2},hit(_,I){i.hitAt.value.copy(_),i.amp.value=I,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},O=new zn;O.visible=!1,t.add(O);{let _=[],I=(ee,he,te)=>{let q=new U(...ee),K=new U(...he).sub(q),ue=new Ki(te,K.length(),te);ue.applyQuaternion(new dt().setFromUnitVectors(new U(0,1,0),K.clone().normalize())),ue.translate(q.x+K.x/2,q.y+K.y/2,q.z+K.z/2),_.push(ue)};for(let ee of[-.42,.42]){for(let he of[-.42,.42])I([ee*1.15,-.05,he*1.15],[ee*.8,1.85,he*.8],.05),I([ee*1.05,1.85,he*1.05],[ee*1.05,2.75,he*1.05],.04);I([ee*.92,1.1,-.39],[ee*.92,1.1,.39],.04)}for(let ee=0;ee<6;ee++)I([.62-.05*ee,.28*(ee+1),-.26],[.62-.05*ee,.28*(ee+1),.26],.035);I([.66,0,-.28],[.36,1.85,-.28],.04),I([.66,0,.28],[.36,1.85,.28],.04);for(let ee of[2.35,2.75]){for(let he of[-.44,.44])I([-.44,ee,he],[.44,ee,he],.035);I([.44,ee,-.44],[.44,ee,.44],.035)}let B=0;for(let ee of _)B+=ee.attributes.position.count;let C=new Float32Array(B*3),V=new Float32Array(B*3),W=[],X=0;for(let ee of _){C.set(ee.attributes.position.array,X*3),V.set(ee.attributes.normal.array,X*3);for(let he of ee.index.array)W.push(he+X);X+=ee.attributes.position.count,ee.dispose()}let Y=new pt;Y.setAttribute("position",new nt(C,3)),Y.setAttribute("normal",new nt(V,3)),Y.setIndex(W);let J=new je(Y,new Rt({color:"#ecebe6",roughness:.45})),ce=new je(new Ki(.95,.06,.95),m);ce.position.y=1.85,J.castShadow=ce.castShadow=!0,O.add(J,ce),O.position.x=6.95}return A.mode=0,A}var Dt=-22,qr=11,qe=11,Wr=(Dt+qr)/2,Di=qr-Dt,Mc=9.6,Hn={feet:Array.from({length:4},()=>new Ye(0,-9,0,.16)),him:new Ye(0,0,-7.5,1.78),ball:new Ye(0,-9,0,.105)};function n_(){let t=new Uint16Array(49152),i=[];for(let o=Dt+3.7;o<qr;o+=3.4)for(let c of[-6,0,6])i.push([c,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let c=Dt+2;c<qr;c+=3)i.push([o*qe,6,c,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Dt,0,-.15,1,.74,.87,1,4.4]);let r=(o,c,l,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-c,g=m[2]-l,x=v*v+f*f+g*g+.5,y=Math.sqrt(x),M=Math.max(0,(v*h+f*u+g*d)/y),P=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/y),A=M*P/x*m[9];p[0]+=A*m[6],p[1]+=A*m[7],p[2]+=A*m[8]}return p},a=(o,c,l,h,u)=>{let d=(l*64*4+o*64+c)*4;for(let p=0;p<3;p++)t[d+p]=Ya.toHalfFloat(h[p]+u[p]);t[d+3]=Ya.toHalfFloat(1)};for(let o=0;o<48;o++)for(let c=0;c<64;c++){let l=(c+.5)/64,h=(o+.5)/48,u=-qe+2*qe*l,d=Dt+Di*h,p=Dt+Di*l,m=Mc*h,v=.17*(1-h)+.07;a(0,c,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,c,o,r(u,Mc-.3,d,0,-1,0),[.2,.18,.155]),a(2,c,o,r(-qe+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,c,o,r(u,m,Dt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Vn(t,256,48,wn,Sn);return s.minFilter=s.magFilter=dn,s.needsUpdate=!0,s}var va=.125,Hp=-11.25,Wp=-.25,qp=-22.25,Ou=180,ku=84,Xp=268;function i_(n){let e=new Uint8Array(Ou*ku*Xp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],c=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;c.push(m/2),o.push(p.map(v=>v/m))}let l=[0,1,2].map(d=>Math.abs(o[0][d])*c[0]+Math.abs(o[1][d])*c[1]+Math.abs(o[2][d])*c[2]+.78),h=[Math.max(0,Math.ceil((s[0]-l[0]-Hp)/va)),Math.max(0,Math.ceil((s[1]-l[1]-Wp)/va)),Math.max(0,Math.ceil((s[2]-l[2]-qp)/va))],u=[Math.min(Ou-1,Math.floor((s[0]+l[0]-Hp)/va)),Math.min(ku-1,Math.floor((s[1]+l[1]-Wp)/va)),Math.min(Xp-1,Math.floor((s[2]+l[2]-qp)/va))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=qp+d*va-s[2],v=Wp+p*va-s[1],f=(d*ku+p)*Ou+h[0];for(let g=h[0];g<=u[0];g++,f++){let x=Hp+g*va-s[0],y=0,M=-9;for(let O=0;O<3;O++){let _=Math.abs(x*o[O][0]+v*o[O][1]+m*o[O][2])-c[O];_>0&&(y+=_*_),_>M&&(M=_)}let P=M>0?Math.sqrt(y):M,A=(P+.2)*255;A<e[f]&&(e[f]=A<0?0:A)}}}let i=new yo(e,Ou,ku,Xp);return i.format=Io,i.type=br,i.minFilter=i.magFilter=dn,i.unpackAlignment=1,i.needsUpdate=!0,i}var jp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,r_=`
#ifndef OR_
#define OR_
uniform vec3 orSole,orVetri,orScena,orCielo,orMare;
#endif

 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(Dt+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-Dt-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${qe}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Dt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${qe}.)/${2*qe}.,z=(p.z+${-Dt}.)/${Di}.,y=p.y/${Mc};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${qe}.-abs(p.x),.50,n.x)*corner(p.z+${-Dt}.,.50,n.z)*corner(${qr}.-p.z,.5,n.z)*corner(${Mc}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${qe}.:-${qe}.)-o.x)/r.x,tz=((r.z>0.?${qr}.:${Dt}.)-o.z)/r.z,ty=(${Mc}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Dt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Dt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,Wo={ora:null};function Tg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:n_()},feet:{value:Hn.feet},him:{value:Hn.him},balls:{value:Hn.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...ga},r=(S,R=0,j=null,ne=[6,3,1,6][R],Z=!1)=>(S.userData={kind:R,cls:ne,surf:Z},S.onBeforeCompile=se=>{Object.assign(se.uniforms,i,Jt,{cls:{value:ne}}),j&&(se.uniforms.tint={value:new Je(j)}),se.vertexShader=(Z?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+se.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${Z?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),se.fragmentShader="uniform float zone;"+(Z?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+r_+Fs+(R===1?"uniform sampler2D planks,boards,wear;"+(j?"uniform vec3 tint;":""):"")+`
`+se.fragmentShader.replace("#include <roughnessmap_fragment>",Z?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",Z?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+jp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${j?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${qe}.)/${2*qe}.,(vW.z+${-Dt}.)/${Di}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${qe-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][R]).replace("#include <lights_fragment_begin>",`
#undef RE_Direct
#define RE_Direct(a,b,c,d,e,f,g)
#include <lights_fragment_begin>`).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${R===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${R===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular=vec3(0.);{vec3 V=normalize(cameraPosition-vW),R=reflect(-V,wn);float nv=max(0.,dot(wn,V)),g=1.-roughnessFactor,f=.036+(.05+.75*g*g)*pow(1.-nv,5.);reflectedLight.indirectSpecular=mix(vec3(.42,.42,.44),vec3(.95,.96,1.),smoothstep(-.5,.9,R.y))*f*ao*.8*dim;}"}}`)},S.customProgramCacheKey=()=>"gym"+R+!!j+Z,S),a=(S,R,j={},ne=0,Z)=>r(new Rt({color:S,roughness:R,...j}),ne,null,Z),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),c=a("#213a69",.55,{},3),l=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Xt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),x=new Ci({color:new Je("#cfe0ff").multiplyScalar(1.7)}),y=new Ci({color:new Je("#fff6e0").multiplyScalar(5)}),M=new Map,P=new Ne,A=new dt,O=new Un,_=(S,R,j,ne,Z,se,fe,ge=0,be=0,oe=!1)=>{let Ae=S.uuid+oe;M.has(Ae)||M.set(Ae,{mat:S,cast:oe,list:[]}),M.get(Ae).list.push(P.compose(new U(Z,se,fe),A.setFromEuler(O.set(be,0,ge)).clone(),new U(R,j,ne)).clone())},I,B=e(512,1024,(S,R,j)=>{I=S,S.fillStyle="rgb(128,128,90)",S.fillRect(0,0,R,j)},!1),C=e(1024,2048,(S,R,j)=>{for(let ne=0;ne<R;ne+=64)for(let Z=-600;Z<j;){let se=320+t()*620,fe=57+t()*11;S.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${fe}%)`,S.fillRect(ne,Z,64,se),I.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,I.fillRect(ne/2,Z/2,32,se/2),I.fillStyle="rgb(128,128,255)",I.fillRect(ne/2,Z/2,32,1),I.fillRect(ne/2,Z/2,1,se/2),S.fillStyle="rgba(70,38,14,.42)",S.fillRect(ne,Z,64,2.5),S.fillRect(ne,Z,2,se);for(let ge=0;ge<26;ge++)S.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,S.fillRect(ne+t()*62,Z+t()*se*.7,1+t(),se*(.15+t()*.5));Z+=se}});C.wrapS=C.wrapT=kn,C.anisotropy=16,B.wrapS=B.wrapT=kn,B.anisotropy=16,i.planks.value=C,i.boards.value=B,i.wear.value=e(1408,2112,(S,R,j)=>{S.fillStyle="#000",S.fillRect(0,0,R,j),S.globalCompositeOperation="lighter";let ne=R/(2*qe),Z=fe=>(fe+qe)*ne,se=fe=>(fe-Dt)*ne;S.lineCap="round";for(let fe=0;fe<520;fe++){let ge=t()<.7,be=ge?(t()+t()-1)*3.2:(t()-.5)*10,oe=ge?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Ae=t()*6.28,Pe=.05+t()*.32,ye=(t()-.5)*.25;S.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,S.lineWidth=1+t()*2.6,S.beginPath(),S.moveTo(Z(be),se(oe)),S.quadraticCurveTo(Z(be+Math.cos(Ae)*Pe/2-Math.sin(Ae)*ye),se(oe+Math.sin(Ae)*Pe/2+Math.cos(Ae)*ye),Z(be+Math.cos(Ae)*Pe),se(oe+Math.sin(Ae)*Pe)),S.stroke()}for(let fe=0;fe<46;fe++){let ge=Z((t()-.5)*9),be=se(-16+t()*22),oe=S.createRadialGradient(ge,be,0,ge,be,9);oe.addColorStop(0,"rgba(255,0,0,.13)"),oe.addColorStop(1,"rgba(255,0,0,0)"),S.fillStyle=oe,S.fillRect(ge-9,be-9,18,18)}S.fillStyle="#0f0";for(let[fe,ge,be]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])S.save(),S.translate(Z(fe),se(ge)),S.rotate(be),S.fillRect(-.16*ne,-.024*ne,.32*ne,.048*ne),S.restore()},!1);let V=new Map,W=(S,R,j,ne,Z)=>{S.rotateX(-Math.PI/2).translate(j,ne,Z),V.has(R)||V.set(R,[]),V.get(R).push(S)},X=S=>{let R=new pt,j=[],ne=0;for(let Z of S){for(let se of Z.index.array)j.push(se+ne);ne+=Z.attributes.position.count}for(let[Z,se]of[["position",3],["normal",3],["uv",2]]){let fe=new Float32Array(ne*se),ge=0;for(let be of S)fe.set(be.attributes[Z].array,ge),ge+=be.attributes[Z].array.length;R.setAttribute(Z,new nt(fe,se))}return R.setIndex(j),R};W(new qt(2*qe,Di),r(new Rt({roughness:1}),1),0,0,Wr);let Y=r(new Rt({roughness:1}),1,"#235089"),J=r(new Rt({roughness:1}),1,"#e9e6de");for(let S of[-1,1])W(new qt(qe-5.2,Di),Y,S*(5.2+(qe-5.2)/2),.0015,Wr);let ce=(S,R,j,ne)=>W(new qt(j,ne),J,S,.004,R);for(let S of[-4.5,4.5])ce(S,-4.5,.055,18);for(let S of[4.5,-1.5,-4.5,-7.5,-13.5])ce(0,S,9.05,.055);for(let S of[-1,1])ce(S*5.2,Wr,.05,Di);W(new To(1.8,72),Y,0,.0025,-7.5),W(new Ha(1.78,1.835,90),J,0,.0045,-7.5),W(new Ha(1.78,1.835,90),J,0,.0045,1.2),W(new Ha(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),J,0,.0045,-1.6),_(s,2*qe,9.5,.2,0,4.75,Dt-.1),_(s,2*qe,9.5,.2,0,4.75,qr+.1);for(let S of[-1,1]){_(s,.2,9.5,Di,S*(qe+.1),4.75,Wr),_(o,.05,1.5,Di,S*(qe-.01),2.55,Wr);for(let R=Dt+2;R<qr;R+=3)_(x,.06,1.9,2.3,S*(qe-.02),6,R),_(h,.1,2,.07,S*(qe-.05),6,R),_(h,.1,.07,2.4,S*(qe-.05),6.95,R),_(h,.1,.07,2.4,S*(qe-.05),5.05,R),_(d,.28,9.5,.34,S*(qe-.12),4.75,R+1.5)}_(o,2*qe,1.5,.05,0,2.55,Dt+.02);for(let S=-qe+.8;S<qe;S+=1.6)_(c,1.54,1.8,.16,S,.9,Dt+.1);for(let S=Dt+1;S<qr;S+=2)_(c,.14,1.8,1.93,-qe+.08,.9,S);for(let S=-8;S<=8;S+=4)_(x,2.6,1.3,.06,S,6.2,Dt+.03),_(h,.07,1.3,.1,S,6.2,Dt+.06);for(let S of[-7,-5.5,5.5,7]){for(let R of[-.45,.45])_(l,.07,3,.07,S+R,1.5,Dt+.26);for(let R=.3;R<3;R+=.2)_(l,.9,.045,.045,S,R,Dt+.29)}let ee=null,he=[],te=(S,R)=>{let j=new So([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(be=>new U(be[0],be[1],0))),ne=R.length-1,Z=[],se=[];for(let be of[0,1])for(let oe=0;oe<=S;oe++){let Ae=j.getPoint(oe/S),Pe=j.getTangent(oe/S),ye=-Pe.y,_e=Pe.x;for(let Ce=0;Ce<=ne;Ce++){let Ue=R[Ce],Xe=oe/S,it=.215*(1-.16*Math.pow(Math.abs(Xe*2-1),6)),We=.028*Ue*Ue,st=(be?-.013:.013)*(1-Math.pow(Math.abs(Ue),8))+We;Z.push(Ae.x+ye*st,Ae.y+_e*st,Ue*it)}}let fe=(be,oe,Ae)=>be*(S+1)*(ne+1)+oe*(ne+1)+Ae;for(let be=0;be<S;be++)for(let oe=0;oe<ne;oe++)se.push(fe(0,be,oe),fe(0,be,oe+1),fe(0,be+1,oe),fe(0,be,oe+1),fe(0,be+1,oe+1),fe(0,be+1,oe),fe(1,be,oe),fe(1,be+1,oe),fe(1,be,oe+1),fe(1,be,oe+1),fe(1,be+1,oe),fe(1,be+1,oe+1));let ge=new pt;return ge.setAttribute("position",new Ge(Z,3)),ge.setIndex(se),ge.computeVertexNormals(),ge},q=te(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),K=te(12,[-1,-.86,0,.86,1]),ue=null;for(let S=0;S<4;S++){_(d,.9,.42*(S+1),24,qe-.55-(3-S)*.9,.21*(S+1),-8);for(let R=-19.4;R<3.6;R+=.56)t()>.05&&he.push(P.makeTranslation(qe-.62-(3-S)*.9,.42*(S+1),R).clone())}{let S=ue=new er(K,m,he.length);he.forEach((R,j)=>S.setMatrixAt(j,R)),S.receiveShadow=!0,S.computeBoundingSphere(),n.add(S);for(let R of he){let j=new U().setFromMatrixPosition(R);_(h,.05,.24,.05,j.x,j.y+.12,j.z)}}for(let S=0;S<4;S++)_(h,.012,.05,24,qe-1.006-(3-S)*.9,.42*(S+1)-.03,-8);for(let S=-19.6;S<4;S+=2.4)_(u,.045,1,.045,7.36,.5,S);for(let S of[.55,1])_(u,.045,.045,23.9,7.36,S,-8);let Q=(S,R,j,ne,Z,se,fe,ge=0)=>{let be=e(1024,Math.round(1024*R/S),fe),oe=ge?new Ci({map:be,color:new Je(ge,ge,ge)}):r(new Rt({map:be,roughness:.7})),Ae=new je(new qt(S,R),oe);return Ae.position.set(j,ne,Z),Ae.rotation.y=se,n.add(Ae),Ae};_(h,3.3,1.5,.14,0,4.35,Dt+.12),Q(3.1,1.32,0,4.35,Dt+.2,0,(S,R,j)=>{S.fillStyle="#07090d",S.fillRect(0,0,R,j),S.textAlign="center",S.textBaseline="middle",S.fillStyle="#c9d2e2",S.font="700 58px system-ui,sans-serif",S.fillText("CASA",190,62),S.fillText("OSPITI",R-190,62),S.fillText("SET",R/2,62),S.fillStyle="#ff4a2e",S.font="800 210px ui-monospace,monospace",S.fillText("21",190,235),S.fillText("18",R-190,235),S.fillStyle="#ffc23a",S.font="800 120px ui-monospace,monospace",S.fillText("2",R/2,190),S.font="800 84px ui-monospace,monospace",S.fillText("12:47",R/2,330)},1.5);{let j=qe-.33,ne=4.05,Z=-8.5,se;se=e(4096,369,(oe,Ae,Pe)=>{let ye=oe.createLinearGradient(0,0,0,Pe);ye.addColorStop(0,"#14305f"),ye.addColorStop(1,"#0e2349"),oe.fillStyle=ye,oe.fillRect(0,0,Ae,Pe),oe.lineCap="round";for(let Ce=0;Ce<70;Ce++){let Ue=Ce<35,Xe=Ue?t()*430:Ae-430+t()*330,it=t()*Pe,We=60+t()*170;oe.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,oe.lineWidth=2+t()*9,oe.beginPath(),oe.moveTo(Xe,it),oe.quadraticCurveTo(Xe+We*.5,it-30-t()*30,Xe+We,it-40-t()*60),oe.stroke()}oe.fillStyle="#f4f3ee",oe.fillRect(0,14,Ae,8),oe.fillRect(0,Pe-22,Ae,8),oe.textAlign="center",oe.textBaseline="middle",oe.font='900 214px "Arial Black",Impact,system-ui,sans-serif',oe.fillText("PAPIRO VOLLEY",Ae/2,Pe/2-34),oe.font="800 78px system-ui,sans-serif",oe.fillText("F I U M E F R E D D O",Ae/2,Pe-66);let _e=new Image;_e.onload=()=>{let Ue=322*_e.width/_e.height;for(let Xe of[Ae/2-1215,Ae/2+1215])oe.save(),oe.shadowColor="rgba(0,0,0,.45)",oe.shadowBlur=14,oe.shadowOffsetY=5,oe.drawImage(_e,Xe-Ue/2,(Pe-322)/2,Ue,322),oe.restore();se.needsUpdate=!0},_e.src="./logo.webp"});let fe=new qt(15,1.35,180,8),ge=fe.attributes.position;for(let oe=0;oe<ge.count;oe++){let Ae=ge.getX(oe),Pe=ge.getY(oe),ye=.5-Pe/1.35,_e=Math.cos((Ae+Z*0)/3*6.283);ge.setZ(oe,.022*Math.sin(Ae*5.3+ye*1.2)*(.35+ye)+.03*ye*Math.sin(Ae*1.7)),ge.setY(oe,Pe-.035*(1+_e)*.5*(1-ye*.4))}fe.computeVertexNormals(),se.anisotropy=16;let be=new je(fe,r(new Rt({map:se,roughness:.72,side:Xt})));be.position.set(j,ne,Z),be.rotation.y=-Math.PI/2,n.add(be),_(u,.03,.03,15+.2,j-.005,ne+1.35/2-.01,Z),ee=[.05,1.35,15,j+.01,ne,Z]}for(let S of[-9.4,9.4]){_(h,1.9,2.25,.1,S,1.12,Dt+.22);for(let R of[-.44,.44])_(v,.84,2.08,.06,S+R,1.06,Dt+.27),_(u,.62,.05,.06,S+R,1.02,Dt+.33);Q(.62,.26,S,2.44,Dt+.24,0,(R,j,ne)=>{R.fillStyle="#0c8f4c",R.fillRect(0,0,j,ne),R.fillStyle="#fff",R.textAlign="center",R.textBaseline="middle",R.font="800 230px system-ui,sans-serif",R.fillText("USCITA",j/2,ne/2+12)},1.35)}let pe=r(new Rt({color:"#efeee8",roughness:.8}));for(let S of[-16,-3]){for(let se of[3.05,3.5])_(h,.012,.04,.63,-qe+.655,se,S);for(let se of[-.295,.295])_(h,.012,.45,.04,-qe+.655,3.275,S+se);_(g,.24,.1,.14,-qe+.75,3.02,S),_(f,.05,1.05,1.8,-qe+.62,3.35,S),_(h,.055,.05,1.84,-qe+.62,3.86,S),_(h,.055,.05,1.84,-qe+.62,2.84,S);for(let se of[-.6,.6])_(u,.6,.06,.06,-qe+.32,3.35,S+se);let R=new je(new Ao(.225,.012,8,28),g);R.rotation.x=Math.PI/2,R.position.set(-qe+.9,3.05,S),n.add(R);let j=[],ne=new U(0,1,0);for(let se=0;se<12;se++)for(let fe of[-1,1]){let ge=se*Math.PI/6,be=ge+fe*.7,oe=new U(.222*Math.cos(ge),0,.222*Math.sin(ge)),Ae=new U(.13*Math.cos(be),-.42,.13*Math.sin(be)),Pe=Ae.clone().sub(oe);j.push(new Ne().compose(oe.clone().add(Ae).multiplyScalar(.5),new dt().setFromUnitVectors(ne,Pe.clone().normalize()),new U(1,Pe.length(),1)))}let Z=new er(new Mr(.0042,.0042,1,5),pe,24);j.forEach((se,fe)=>Z.setMatrixAt(fe,se)),Z.position.set(-qe+.9,3.04,S),Z.computeBoundingSphere(),n.add(Z)}{for(let Z of[-.42,.42])for(let se of[-.3,.3])_(u,.03,.95,.03,-8.6+se,.55,-7.2+Z),_(h,.05,.07,.05,-8.6+se,.05,-7.2+Z);for(let Z of[.42,1.02])for(let se of[-.42,.42])_(u,.62,.025,.025,-8.6,Z,-7.2+se);for(let Z of[.42,1.02])for(let se of[-.3,.3])_(u,.025,.025,.86,-8.6+se,Z,-7.2);let j=[];for(let Z=0;Z<2;Z++)for(let se=0;se<3;se++)for(let fe=0;fe<4;fe++)j.push([-8.6-.2+se*.2+Z*.03,.52+Z*.19,-7.2-.31+fe*.207]);let ne=new er(new tr(.103,20,14),r(new Rt({map:e(256,128,(Z,se,fe)=>{Z.fillStyle="#e8a623",Z.fillRect(0,0,se,fe),Z.strokeStyle="#17206b",Z.lineWidth=26;for(let ge=0;ge<4;ge++)Z.beginPath(),Z.moveTo(ge*se/4,-10),Z.bezierCurveTo(ge*se/4+60,fe*.35,ge*se/4-20,fe*.65,ge*se/4+40,fe+10),Z.stroke()}),roughness:.5})),j.length);j.forEach((Z,se)=>ne.setMatrixAt(se,P.compose(new U(...Z),A.setFromEuler(O.set(se*1.7,se*2.3,se)).clone(),new U(1,1,1)))),ne.computeBoundingSphere(),n.add(ne)}let L=e(256,256,(S,R)=>{for(let j=0;j<R;j+=16){let ne=S.createLinearGradient(j,0,j+16,0);ne.addColorStop(0,"#868c96"),ne.addColorStop(.35,"#b2b8c0"),ne.addColorStop(.6,"#a2a8b0"),ne.addColorStop(1,"#848a94"),S.fillStyle=ne,S.fillRect(j,0,16,R)}S.fillStyle="rgba(30,34,40,.45)",S.fillRect(0,0,R,3)});L.wrapS=L.wrapT=kn,L.repeat.set(11,9);let T=r(new Rt({map:L,color:"#aeb6c2",roughness:.8}),0,null,4);for(let S of[-1,1]){let R=new je(new qt(qe+.4,Di),T);R.rotation.set(Math.PI/2,S*.13,0,"XYZ"),R.position.set(S*qe/2,9.35,Wr),n.add(R)}let F=S=>9.95-Math.abs(S)*.13,G=(S,R,j,ne,Z,se)=>_(u,Math.hypot(j-S,ne-R),se,se,(S+j)/2,(R+ne)/2,Z,Math.atan2(ne-R,j-S));for(let S=Dt+2;S<=qr;S+=3.4){G(-qe,F(qe),0,F(0),S,.13),G(0,F(0),qe,F(qe),S,.13),G(-qe,7.9,qe,7.9,S,.12);for(let R=-qe,j=0;R<qe-.1;R+=1.57,j++)G(R,j%2?F(R):7.9,Math.min(qe,R+1.57),j%2?7.9:F(Math.min(qe,R+1.57)),S,.055);for(let R of[-6,0,6])_(h,1.1,.08,.5,R,7.55,S+1.7),_(y,.95,.02,.38,R,7.5,S+1.7)}for(let S of[-7,-3,3,7])_(u,.09,.09,Di,S,8.6,Wr);_(p,.75,.6,Di,-4.6,8.35,Wr);for(let S of[-1,1])_(h,.07,.44,.3,-8.4+S,.22,-12,0,0,!0);_(l,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let D=new Ki(1,1,1);for(let[S,R]of V){let j=new je(X(R),S);j.receiveShadow=!0,n.add(j)}let E=new Map,b=new Ci,w=new Ci,k=0;Wo.ora=S=>{S&&(Wo.c=S);let R=Wo.c||{x:1,y:1,z:1};w.color.setRGB(R.x,R.y,R.z,la).multiplyScalar(1-.93*k)};for(let S of M.values()){let R=S.mat.userData,j=S.mat===x?"vetri":S.mat.isMeshBasicMaterial?"luci":R.kind+"/"+S.cast;E.has(j)||E.set(j,{cast:S.cast,kind:R.kind,luci:j==="luci"||j==="vetri",vetri:j==="vetri",L:[]}),E.get(j).L.push(S)}for(let S of E.values()){let R=S.L.reduce((fe,ge)=>fe+ge.list.length,0),j=D.clone(),ne=new Float32Array(R*3),Z=new er(j,S.vetri?w:S.luci?b:r(new Rt,S.kind,null,0,!0),R),se=0;for(let{mat:fe,list:ge}of S.L)for(let be of ge)Z.setMatrixAt(se,be),Z.setColorAt(se,fe.color),ne.set([fe.roughness||0,fe.metalness||0,fe.userData.cls||0],se*3),se++;S.luci||j.setAttribute("aS",new gi(ne,3)),Z.receiveShadow=!0,Z.castShadow=S.cast,Z.computeBoundingSphere(),n.add(Z)}let ae=[];for(let{list:S}of M.values())ae.push(...S);let H=(S,R,j,ne,Z,se,fe=0)=>ae.push(new Ne().compose(new U(ne,Z,se),new dt().setFromEuler(new Un(0,0,fe)),new U(S,R,j)));for(let S of he){let R=new U().setFromMatrixPosition(S);H(.4,.05,.42,R.x-.03,R.y+.245,R.z),H(.05,.32,.42,R.x+.215,R.y+.43,R.z)}H(.6,.42,.82,-8.6,.7,-7.2),H(...ee),H(2*qe+1,.4,Di+1,0,-.2,Wr);for(let S of[-1,1])H(qe+.6,.3,Di+1,S*qe/2,9.53,Wr,-S*.13);return i.field.value=i_(ae),{set vicino(S){ue.geometry=S?q:K},set fine(S){i.fine.value=S?1:0},set zone(S){i.zone.value=S,b.color.setScalar(1-.93*S),k=S,Wo.ora()}}}var _i={rifMap:{value:null},rifM:{value:new Ne},rifOn:{value:0},rifPass:{value:0},rifVero:{value:1},rifDue:{value:0},rifM2:{value:new Ne},rifLato:{value:new Se}};function Ag(n,e,t,i){let r=matchMedia("(pointer:coarse)").matches,a=!0,s=new Dn(r?512:1024,r?384:768,{type:Sn,generateMipmaps:!0,minFilter:jn,magFilter:dn}),o=new In(104,4/3,.05,160),c=new Un(0,0,0,"YXZ"),l=new U,h=new Ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);_i.rifMap.value=s.texture;let u=0,d=!1,p=r?512:1024,m=r?384:768;return{get on(){return u},set on(v){u=+v||0,_i.rifOn.value=u,a=u>=1,_i.rifVero.value=a?.6:0},render(v=.8){if(!u||!a)return;let f=v>1;f!==d&&(d=f,s.setSize(d?p*2:p,m)),_i.rifDue.value=d?1:0,t.updateMatrixWorld(),t.getWorldDirection(l);let g=i().filter(M=>M.visible);for(let M of g)M.visible=!1;let x=n.shadowMap.autoUpdate,y=n.shadowMap.needsUpdate;if(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,_i.rifPass.value=1,_i.rifMap.value=null,n.setRenderTarget(s),o.position.set(t.position.x,-t.position.y,t.position.z),d){let M=Math.atan2(-l.x,-l.z),P=.035,A=Math.min(1.13,Math.max(.8,(v+.1+P)/2+.02)),O=Math.tan(A)*.05;_i.rifLato.value.set(Math.cos(M),-Math.sin(M)),s.scissorTest=!0;for(let _=0;_<2;_++){c.set(0,M+(_?-1:1)*(A-P),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.projectionMatrix.makePerspective(-O,O,2.6*.05,-.14*.05,.05,160),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),(_?_i.rifM2:_i.rifM).value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),s.viewport.set(_*p,0,p,m),s.scissor.set(_*p,0,p,m),n.setRenderTarget(s),_||(s.scissorTest=!1,n.setRenderTarget(s),n.clear(),s.scissorTest=!0,n.setRenderTarget(s));let I=n.autoClear;n.autoClear=!1,s.texture.generateMipmaps=!!_,n.render(e,o),n.autoClear=I}s.scissorTest=!1,s.viewport.set(0,0,p*2,m)}else c.set(.62+Math.max(0,-Math.asin(l.y))*.45,Math.atan2(-l.x,-l.z),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.updateProjectionMatrix(),_i.rifM.value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),n.clear(),n.render(e,o);_i.rifMap.value=s.texture,_i.rifPass.value=0;for(let M of g)M.visible=!0;n.shadowMap.autoUpdate=x,n.shadowMap.needsUpdate=y}}}var a_=new Set(["civitanova","barton","fiume","trento","dozza","arena","roma","cervia"]),Rg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},Bs=-3.75,bc=1.72,Eg=12,Cg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function s_(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=l=>(l+9.6)*a,o=l=>(l+15)*a,c=n(i,r,l=>{l.fillStyle="#000",l.fillRect(0,0,i,r),l.globalCompositeOperation="lighter",l.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=l.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),l.fillStyle=m,l.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;l.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,l.lineWidth=.8+t()*2.4,l.beginPath(),l.moveTo(s(m),o(p)),l.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),l.stroke()}},!1);return c.flipY=!1,c}async function o_(n){let e=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,a=t.width,s=t.height,o=new Uint16Array(r.length),c=new Uint16Array(256);for(let u=0;u<256;u++){let d=(u/255)**2;c[u]=Ya.toHalfFloat(d/Math.max(.0045,1-d))}let l=Ya.toHalfFloat(1);for(let u=0;u<s;u++)for(let d=0;d<a*4;d++)o[u*a*4+d]=d%4===3?l:c[r[(s-1-u)*a*4+d]];let h=new Vn(o,a,s,wn,Sn);return h.minFilter=h.magFilter=dn,h.needsUpdate=!0,e.close(),h}function Lg(n,e){let t=new zn;t.visible=!1,n.add(t);let i=(C=[90,90,90,255])=>{let V=new Vn(new Uint8Array(C),1,1);return V.needsUpdate=!0,V},r=(()=>{let C=new Vn(new Float32Array(4).fill(1),1,1,wn,vi);return C.needsUpdate=!0,C})(),a=new Dn(1024,320,{type:Sn,depthBuffer:!1,generateMipmaps:!0,minFilter:jn,magFilter:dn,wrapS:kn}),s=new Vt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t,v;vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}void main(){vec3 c=vec3(0.);float f=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 e=min(hdr(textureLod(t,u+(vec2(float(i),float(j))-1.5)/vec2(4096.,1280.),0.).rgb),vec3(70.));float L=dot(e,vec3(.3,.6,.1));c+=e;f+=L*smoothstep(6.,14.,L);}gl_FragColor=vec4(c/16.,f/16.*(1.-textureLod(v,u,2.).r));}"}),o=new Qi,c=new Ji;{let C=new je(new qt(2,2),s);C.frustumCulled=!1,o.add(C)}let l={...Hr,..._i,pmap:{value:a.texture},vetri:{value:i()},macchia:{value:0},shaft:{value:new Ye},shaftB:{value:new Ye},sunD:{value:new U(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Se(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:s_(e)},lo:{value:new U(-30,0,-40)},hi:{value:new U(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:Hn.feet},him:{value:Hn.him},balls:{value:Hn.ball},...ga},h="mix(1.,.10,zone)",u=new Vt({uniforms:l,side:Xt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${Cg}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Bs.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${bc},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${h},1.);}`}),d={map:{value:i()},ora:l.ora,sole:Jt.sole,cieloq:l.cieloq,luce:{value:1.3},zone:l.zone},p=new Vt({uniforms:d,side:Xt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${h},1.);}`}),m=new ws;{let C=new qt(1,1,18,5);m.setIndex(C.index),m.setAttribute("position",C.attributes.position),m.setAttribute("uv",C.attributes.uv),m.setAttribute("posto",new gi(new Float32Array(80),4)),m.instanceCount=1}let v=new je(m,p);v.frustumCulled=!1,v.visible=!1,t.add(v);let f=null,g=new Rt({roughness:1});g.onBeforeCompile=C=>{Object.assign(C.uniforms,l,Jt),C.vertexShader=`varying vec3 vW;
`+C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),C.fragmentShader=`varying vec3 vW;${Fs}uniform sampler2D pano,pmap,irr,paint,wear,vetri;uniform float macchia,rifOn,rifVero,rifDue;uniform sampler2D rifMap;uniform mat4 rifM,rifM2;uniform vec2 rifLato;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${Cg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${bc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Bs.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
   // riflesso dal panorama, nitido: raggio corretto sul volume della sala, fari e tribune al loro posto; compagno, rete e palla come sopra
   vec3 sagoma(vec3 c,float g,float y,float s){float h=clamp(y/him.w,0.,1.2),r=mix(.13,.23,smoothstep(.30,.62,h));r=mix(r,.10,smoothstep(.80,.88,h));s+=.05+.10*h;
    vec3 k=mix(vec3(.36,.22,.15),mix(vec3(.05,.06,.12),vec3(.34,.35,.40),smoothstep(.50,.58,h)),smoothstep(.27,.33,h));k=mix(k,vec3(.30,.19,.13),smoothstep(.80,.88,h));
    return mix(c,k,smoothstep(r+s,r-s,g)*smoothstep(1.+s*.5,1.-s,h)*mix(.62,.80,wood)*(1.-.40*h));}
   float vs_=1.; // quanto sole arriva in questo punto del campo
   vec3 lucido(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+r*t,d=normalize(h-vec3(0.,${bc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);float q=sqrt(clamp(h.y/9.,0.,1.)),l=mix(2.5+1.1*q*q,.15+2.7*q*q,wood)+.2*max(ro,0.),st=mix(.012+.008*q*q,.003+.011*q*q,wood);vec3 c=vec3(0.);
    for(int i=0;i<5;i++){float k=float(i)-2.;c+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*st,.01,.985)),l).rgb*exp(-k*k*.42);}
    c*=0.372*mix(vec3(1.),orVetri,textureLod(vetri,uv,mix(5.8,2.,wood)).r);c=min(c,vec3(9.));
    if(wood<.5){ // gomma: restano le luci, come scie morbide, e ci\xF2 che sta a bordo campo. Finestre e tribune lontane non si leggono
     c=textureLod(pmap,uv,6.5).rgb*mix(vec3(1.),orVetri,textureLod(vetri,uv,6.5).r);float f=0.;for(int i=0;i<5;i++){float k=float(i)-2.;f+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*.016,.01,.985)),3.+.2*max(ro,0.)).a*exp(-k*k*.42);}c+=vec3(1.,.985,.95)*min(f*.39,6.);
     vec2 b2=(sign(r.xz)*half_-vec2(o.x,o.z-(${Bs.toFixed(2)})))/(r.xz+sign(r.xz+1e-9)*1e-6);float tb=min(b2.x,b2.y),hb=o.y+r.y*tb; // tabelloni: stanno sul bordo del tappeto, alti un metro
     if(tb>0.&&hb<1.3){vec3 d2=normalize(o+r*tb-vec3(0.,${bc},0.));vec2 w2=vec2(atan(d2.x,-d2.z)/6.28318+.5,(.5-asin(clamp(d2.y,-1.,1.))/3.14159)/vmax);c=mix(c,textureLod(pmap,w2,sole.w>.5?3.:2.2).rgb,smoothstep(1.15,.80,hb)*(sole.w>.5?mix(.10,.62,vs_):.85));}}
    if(netOn>.5&&netOn<1.5){float tn=((${Bs.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.){float dn=smoothstep(4.85*netX,4.65*netX,nx),pn=abs(nx-5.15*netX); // rete, nastro e pali
     c=mix(c,vec3(.10,.10,.12),dn*smoothstep(1.33,1.53,ny)*smoothstep(2.50,2.33,ny)*.35);c=mix(c,vec3(.62),dn*exp(-pow((ny-2.39)/.10,2.))*.55);c=mix(c,vec3(.10,.07,.26),smoothstep(.24,.06,pn)*smoothstep(2.15,1.85,ny)*.7);}}
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,s=mix(.17,.05,wood);
    if(netOn>1.5){float tn=((${Bs.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=sagoma(c,g,y,s);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);return c;}
   // riflesso vero: nitido dove l'oggetto tocca terra, sempre pi\xF9 sfocato e allungato con l'altezza
   vec3 specchio(vec3 o,vec3 N,vec3 c,float ro){vec2 p;float w,obl=0.;
    if(rifDue>.5){ // due riprese affiancate: la direzione del raggio, gi\xE0 piegata dalle ondulazioni, sceglie quella giusta
     vec3 E=vec3(cameraPosition.x,-cameraPosition.y,cameraPosition.z),D=normalize(o-E),R_=normalize(vec3(-D.z,0.,D.x));D+=R_*N.x*1.3+cross(R_,D)*N.z*1.3;float dx=step(0.,dot(D.xz,rifLato));
     vec4 q=(dx>.5?rifM2:rifM)*vec4(E+D*8.,1.);if(q.w<=0.)return c;p=q.xy/q.w;obl=log2(max(1.,8.*length(D)/q.w));
     float fuori=dx>.5?1.-p.x:p.x;w=smoothstep(0.,.05,fuori)*smoothstep(0.,.03,p.y)*smoothstep(1.,.86,p.y);if(w<=0.)return c;p.x=(clamp(p.x,0.,1.)+dx)*.5;}
    else{vec4 q=rifM*vec4(o,1.);if(q.w<=0.)return c;p=q.xy/q.w+N.xz*vec2(.55,.55);vec2 b=smoothstep(vec2(0.),vec2(.07),p)*smoothstep(vec2(1.),vec2(.93),p);w=b.x*b.y;if(w<=0.)return c;}
    
    float a0=textureLod(rifMap,p,2.).a,a1=textureLod(rifMap,p,3.2).a,a2=textureLod(rifMap,p,4.4).a,a=mix((a0+a1+a2)/3.,.6*a0+.4*a1,wood);a=mix(a,.07,mix((smoothstep(.95,.99,a0)+smoothstep(.93,.985,a1)+smoothstep(.91,.98,a2))/3.,smoothstep(.965,.99,a0),wood)); // la sfocatura sfuma da un oggetto all'altro, senza bordi strappati
    float l=1.3+4.2*sqrt(clamp(a,0.,1.))+.35*max(ro,0.)+.45*(1.-wood)+obl*1.1,st=(.004+.050*a)*(1.+.5*(1.-wood))*exp2(obl);vec3 s=vec3(0.);float k=0.;for(int i=-3;i<=3;i++){float x=float(i),g=exp(-x*x*.22);s+=min(textureLod(rifMap,p+vec2(0.,x*st),l).rgb,vec3(6.))*g;k+=g;}vec3 R=s/k;if(rifVero<.75){vec3 r=reflect(normalize(o-cameraPosition),N);vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,h=.05;if(tc>0.&&tc<40.){float gg=length(e+r.xz*tc);R=sagoma(R,gg,y,h);}}
    return mix(c,R,w);}
  `+C.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+jp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Bs.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
    float far_=length(vViewPosition),gr=(n2(vW.xz*210.)-.5)*exp(-far_*.75),use=n2(vW.xz*vec2(1.1,.7));pt=mix(vec3(dot(pt,vec3(.3,.55,.15))),pt,mix(.80,.94,wood));vec3 wr=texture2D(wear,vec2((c2.x+9.6)/19.2,(c2.y+15.)/30.)).rgb;
    // teli di gomma da 1,5 m saldati: giunta appena incisa, e ogni telo prende la luce in modo un po' diverso
    // parquet: ogni listello \xE8 inclinato di un soffio e lucida in modo diverso
    vec2 lk=vec2(floor((c2.x+half_.x)/.0715),0.);lk.y=floor(c2.y/.46+h21(lk.xx+9.));float pk=h21(lk),pj=h21(lk+17.);
    float roll=floor(c2.x/1.5+.5),sm=abs(fract(c2.x/1.5)-.5)*1.5,seam=smoothstep(.006+far_*.0011,.0,sm)/(1.+far_*.22)*(1.-wood),tint=mix(h21(vec2(roll,3.))-.5,pk-.5,wood);
    float scuff=wr.r*(1.-smoothstep(9.,20.,far_));
    pt*=1.+.030*tint;vec3 sb=vec3(0.);float nastro=0.;if(sand>.5){sb=sabbia(vW.xz);vec3 p0=texture2D(paint,c2/(2.*half_)+.5).rgb;nastro=smoothstep(.02,.16,p0.b-p0.r);float g2=(n2(vW.xz*330.)-.5)*exp(-far_*.55);diffuseColor.rgb=p0*(.90+.13*n2(vW.xz*.55)+.07*n2(vW.xz*3.1))*(1.+.30*g2*(1.-nastro));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.49,.31),nastro*smoothstep(.70,.86,n2(vW.xz*5.7))*.75);}
    else diffuseColor.rgb=pt*(1.-.34*seam)*(1.-.27*scuff)*(1.+.10*wr.g)*(.86+.08*use)*(1.+.22*gr);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {vs_=alSole(vW);vec3 E=texture2D(irr,vec2(c2.x,-c2.y)/span+.5).rgb*orScena;float macS=0.;if(macchia>0.){float k=(vW.x-shaft.x)/sunD.x;vec2 g=vec2(vW.y-sunD.y*k,vW.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.016*k;macS=macchia*smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*(1.-.75*smoothstep(.05+s,.0,abs(abs(g.y)-shaftB.y/3.)))*(1.-.6*smoothstep(.04+s,.0,abs(g.x-shaft.y)));}float sh=1.,ao=1.;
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
    else{E=(E*ao*mix(anello.w>.5?mix(1.,cieloq,vs_):.42,1.,sh)+macS*vec3(1.,.86,.64)*orSole*ao*mix(.5,1.,sh))*dim;reflectedLight.directDiffuse=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;
    vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((n2(vW.xz*vec2(2.1,1.3))-.5)*.012+tint*mix(.006,.020,wood),1.,(n2(vW.zx*vec2(1.7,1.2)+7.)-.5)*.012+(pj-.5)*.016*wood));
    if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/mix(.24,.6,wood),wood>.5?3.:0.));N=normalize(N+vec3((mt.y-.5)*.034*relief,0.,(mt.x-.5)*.034*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*mix(.13,.10,wood)*relief;}
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);float ro_=mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g;vec3 H_;if(rifOn>0.){H_=rifVero>.5?specchio(vW,N,lucido(vW,rr,ro_),ro_):lucido(vW,rr,ro_);F=min(1.,F*(1.+mix(.30,.7,wood)*rifOn));}else H_=hall(vW,rr,ro_);reflectedLight.indirectSpecular=H_*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone)*mix(.55,1.,vs_);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},g.customProgramCacheKey=()=>"campo";let x=new je(new qt(1,1),g);x.rotation.x=-Math.PI/2,x.position.z=Bs,x.receiveShadow=!0,t.add(x);let y=Array.from({length:Eg},()=>{let C=new je(new pt,u);return C.geometry.setAttribute("position",new Ge([0,0,-5,.1,0,-5,0,.1,-5],3)),C.geometry.setAttribute("uv",new Ge([0,0,0,0,0,0],2)),t.add(C),C});function M(C){let V=Math.min(144,4096/(2*C.FZ)),W=Math.round(2*C.FX*V),X=Math.round(2*C.FZ*V),Y=5,J=()=>(Y=Y*16807%2147483647)/2147483647,ce=e(W,X,ee=>{let he=.0715*V;for(let F=0,G=0;F<W;F+=he,G++)for(let D=-J()*.5*V;D<X;){let E=(.38+J()*.16)*V,b=J();ee.fillStyle=C.listelli?`hsl(${31+J()*3},${24+J()*4}%,${b<.08?62+J()*2:b>.92?68.5+J()*1.5:64+J()*3.2}%)`:`hsl(${29+J()*5},${29+J()*8}%,${b<.1?56+J()*4:b>.88?72+J()*3:63+J()*6}%)`,ee.fillRect(F,D,he+.6,E+.6);for(let w=0;w<4;w++)ee.fillStyle=`rgba(${J()<.6?"120,78,40":"255,236,205"},${.04+J()*.08})`,ee.fillRect(F+J()*he,D,1,E);ee.fillStyle=`rgba(74,44,20,${C.listelli?.19:.34})`,ee.fillRect(F,D,he,.8),ee.fillStyle=`rgba(74,44,20,${C.listelli?.12:.22})`,ee.fillRect(F,D,.7,E),D+=E}let te=F=>(F+C.FX)*V,q=F=>(F+C.FZ)*V,K=(F,G,...D)=>{ee.strokeStyle=F,ee.lineWidth=G*V,ee.beginPath(),D.forEach(([E,b],w)=>w?ee.lineTo(te(E),q(b)):ee.moveTo(te(E),q(b))),ee.stroke()},ue=(F,G,D,E,b,w,k)=>{ee.strokeStyle=F,ee.lineWidth=G*V,ee.beginPath(),ee.arc(te(D),q(E),b*V,w,k),ee.stroke()},Q="rgba(95,112,128,.38)",pe="rgba(100,140,178,.55)",L="#eeece4",T="#b02a33";for(let F of[-1.9,1.9])K(Q,.035,[F,-7.5],[F,7.5]);K(pe,.05,[-1,6.4],[-1,-3.2]),K(pe,.05,[1.1,5.9],[1.1,-3.8]),K(Q,.035,[-4.5,5.4],[4.4,5.4]),K(Q,.035,[-4.5,-5.4],[4.4,-5.4]),K(L,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),K(L,.05,[-7.25,0],[7.25,0]),ue(L,.05,0,0,1.8,0,7);for(let F of[-1,1]){let G=F*12.65,D=F*(12.65-5.8);K(L,.05,[-2.45,G],[-2.45,D],[2.45,D],[2.45,G]),ue(L,.05,0,D,1.8,F>0?Math.PI:0,F>0?2*Math.PI:Math.PI);let E=F*(12.65-1.575),b=6.75,w=Math.acos(6.6/6.75);K(L,.05,[-6.6,G],[-6.6,E-F*6.75*Math.sin(w)]),K(L,.05,[6.6,G],[6.6,E-F*6.75*Math.sin(w)]),F>0?ue(L,.05,0,E,b,Math.PI+w,2*Math.PI-w):ue(L,.05,0,E,b,w,Math.PI-w),ue(L,.05,0,E,1.25,F>0?Math.PI:0,F>0?2*Math.PI:Math.PI);for(let k of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])K(L,.05,[k*2.45,F*(12.65-S)],[k*2.6,F*(12.65-S)]);ee.fillStyle=L;let ae=k>0?2.45:-2.61,H=F>0?12.65-2.6:-12.65+2.2;ee.fillRect(te(ae),q(H),.16*V,.4*V),K(L,.05,[k*7.25,F*4.3],[k*7.4,F*4.3])}}K(T,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let F of[-1,1]){K(T,.055,[-4.5,F*3],[4.5,F*3]);for(let G of[-1,1])for(let D=0;D<5;D++)K(T,.055,[G*(4.7+D*.35),F*3],[G*(4.85+D*.35),F*3])}});return ce.flipY=!1,ce.anisotropy=16,ce}function P(C){let V=Math.min(110,4096/(2*C.FZ)),W=Math.round(2*C.FX*V),X=Math.round(2*C.FZ*V),Y=e(W,X,J=>{J.fillStyle=C.out,J.fillRect(0,0,W,X);let ce=q=>(q+C.FX)*V,ee=q=>(q+C.FZ)*V,he=.08;J.fillStyle=C.nastro||"#1f56b8";let te=(q,K,ue,Q)=>{let pe=Math.ceil(Math.hypot(ue-q,Q-K)/.5);J.beginPath();for(let L of[-1,1])for(let T=0;T<=pe;T++){let F=(L<0?T:pe-T)/pe,G=.012*Math.sin(F*pe*1.7+q*3+K)+L*he/2,D=Q===K?0:1,E=ce(q+(ue-q)*F+G*D),b=ee(K+(Q-K)*F+G*(1-D));J[L<0&&!T?"moveTo":"lineTo"](E,b)}J.fill()};te(-4,-8,4,-8),te(-4,8,4,8),te(-4,-8,-4,8),te(4,-8,4,8)});return Y.flipY=!1,Y.anisotropy=16,Y}function A(C){if(C.floor==="wood")return M(C);if(C.floor==="sand")return P(C);let V=Math.min(100,4096/(2*C.FZ))*(I<1?.6:1),W=Math.round(2*C.FX*V),X=Math.round(2*C.FZ*V),Y=e(W,X,J=>{let ce=(q,K,ue,Q,pe)=>{J.fillStyle=q,J.fillRect((K+C.FX)*V,(ue+C.FZ)*V,Q*V,pe*V)};ce(C.out,-C.FX,-C.FZ,2*C.FX,2*C.FZ),C.tri?C.tri.forEach((q,K)=>C.trasv?ce(q,-4.5,3-K*6,9,6.01):ce(q,-4.5+K*3,-9,3.01,18)):ce(C.inn,-4.5,-9,9,18),C.zona&&ce(C.zona,-4.5,-3,9,6);let ee=.05,he="#f6f6f2";for(let q of[-1,1]){ce(he,q*4.5-(q>0?ee:0),-9,ee,18),ce(he,-4.5,q*9-(q>0?ee:0),9,ee),ce(he,-4.5,q*3-(q>0?0:ee),9,ee);for(let K=0;K<5;K++)for(let ue of[-1,1])ce(he,ue>0?4.7+K*.35:-4.85-K*.35,q*3-(q>0?0:ee),.15,ee)}ce(he,-4.5,-ee/2,9,ee),J.textAlign="center",J.textBaseline="middle";let te=(q,K,ue,Q,pe)=>{J.save(),J.translate((ue+C.FX)*V,(Q+C.FZ)*V),J.rotate(pe),J.font=`italic 900 ${K*V}px "Sofia Extra",sans-serif`,J.fillStyle=C.ink,J.globalAlpha=.94,J.fillText(q,0,0),J.restore()};te(C.name,1.35,0,-(9+C.FZ)/2-.2,0),te(C.name,1.35,0,(9+C.FZ)/2+.2,Math.PI);for(let q of[-1,1])te("MIA!",1.5,q*(4.5+C.FX)/2+q*.35,-6.2,q*Math.PI/2),te("MIA!",1.5,q*(4.5+C.FX)/2+q*.35,6.2,q*Math.PI/2)});return Y.flipY=!1,Y.anisotropy=16,Y}let O=null,_=matchMedia("(pointer:coarse)").matches,I=1,B={set leggero(C){I=C?.5:1},scorta(){let C=["pano","vetri","irr","paint"],V=["mare","wood","sand","cieloq","span","vmax"],W=["half_","lo","hi"],X={};for(let q of[...C,...V])X[q]=l[q].value;for(let q of W)X[q]=l[q].value.clone();let Y=y.map(q=>q.geometry),J=Jt.sole.value.clone(),ce=B.c,ee=O,he=x.scale.clone(),te=[v.visible,m.attributes.posto.array.slice(),m.instanceCount,d.luce.value];for(let q of C)l[q].value=i();for(let q of y)q.geometry=q.geometry.clone();return O=null,q=>{for(let ue in X)W.includes(ue)?l[ue].value.copy(X[ue]):l[ue].value=X[ue];y.forEach((ue,Q)=>{ue.geometry=Y[Q]}),Jt.sole.value.copy(J),x.scale.copy(he),[v.visible,,m.instanceCount,d.luce.value]=te,m.attributes.posto.array.set(te[1]),m.attributes.posto.needsUpdate=!0;let K=q.getRenderTarget();return s.uniforms.t.value=X.pano,s.uniforms.v.value=X.vetri,q.setRenderTarget(a),q.render(o,c),q.setRenderTarget(K),O=ee,B.c=ce,ce}},pano:l.pano,campo:{paint:l.paint,irr:l.irr,span:l.span,lo:l.lo,hi:l.hi,vetri:l.vetri},tick(C){(l.mare.value||v.visible)&&(l.ora.value=(l.ora.value+C)%3600)},get ora(){return l.ora},flags:v,set walls(C){for(let V of y)V.visible=C},group:t,parts:[x,...y],get name(){return O},get cfg(){return B.c},async load(C,V,W=""){let X=C+W;if(X===O)return B.c;["roma","cervia"].includes(C)&&await Sg(V);let Y=async w=>{let k=await fetch(w);if(!k.ok)throw new Error(w+" "+k.status);return k},[J,ce,ee]=await Promise.all([Y(`./venues/${X}.bin?v=82`).then(w=>w.arrayBuffer()),Y(`./venues/${X}.webp?v=82`).then(w=>w.blob()),a_.has(C)?Y(`./venues/${X}_g.webp?v=82`).then(w=>w.blob()).then(w=>createImageBitmap(w,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),he=new DataView(J).getUint32(0,!0),te=JSON.parse(new TextDecoder().decode(new Uint8Array(J,4,he))),{gw:q,gh:K}=te,ue=q*(K+1),Q=new Uint16Array(J,4+he,ue),pe=new Float32Array(J.slice(4+he+2*(ue+ue%2))),L=await createImageBitmap(ce,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),T=Math.min(V.capabilities.maxTextureSize,_?4096*I:8192);if(L.width>T){let w=L;L=await createImageBitmap(w,{resizeWidth:T,resizeHeight:Math.round(w.height*T/w.width),resizeQuality:"high"}),w.close()}let F=ar(new Kt(L));if(F.flipY=!1,F.wrapS=kn,F.minFilter=jn,F.anisotropy=4,F.generateMipmaps=!0,F.needsUpdate=!0,V.initTexture(F),l.pano.value.dispose(),l.pano.value=F,l.vetri.value.dispose(),ee){let w=ar(new Kt(ee));w.flipY=!1,w.wrapS=kn,w.minFilter=jn,w.anisotropy=4,w.needsUpdate=!0,l.vetri.value=w,V.initTexture(w)}else l.vetri.value=i();{let w=V.getRenderTarget();s.uniforms.t.value=F,s.uniforms.v.value=l.vetri.value,V.setRenderTarget(a),V.render(o,c),V.setRenderTarget(w)}let G=new Float32Array(1024*4);for(let w=0;w<1024;w++)G[w*4]=pe[w*3],G[w*4+1]=pe[w*3+1],G[w*4+2]=pe[w*3+2],G[w*4+3]=1;for(let w=0;w<16;w++)for(let k=0;k<128;k++){let ae=w*128+k,H=(31-w)*128+k,S=G[ae];G[ae]=G[H],G[H]=S}let D=new Uint16Array(G.length);for(let w=0;w<G.length;w++)D[w]=Ya.toHalfFloat(Math.min(60,G[w]));let E=new Vn(D,32,32,wn,Sn);if(E.minFilter=E.magFilter=dn,E.needsUpdate=!0,te.luceAlta&&(E=await o_(await Y(`./venues/${X}_i.webp?v=82`).then(w=>w.blob()))),l.irr.value.dispose(),l.irr.value=E,l.paint.value.dispose(),l.paint.value=ar(A(te)),V.initTexture(l.paint.value),l.mare.value=te.mare||0,v.visible=!!te.bandiere,te.bandiere){m.attributes.posto.array.set(te.bandiere.flat().slice(0,80)),m.attributes.posto.needsUpdate=!0,m.instanceCount=Math.min(20,te.bandiere.length);let w=0;for(let k=0;k<1024;k++)w+=pe[k*3+1];d.luce.value=w/1024,f||(f=ar(new Kt(await Y("./bandiere.webp?v=82").then(k=>k.blob()).then(k=>createImageBitmap(k,{colorSpaceConversion:"none"})))),f.flipY=!1,f.anisotropy=4,f.minFilter=jn,f.needsUpdate=!0,d.map.value=f,V.initTexture(f))}l.half_.value.set(te.FX,te.FZ),l.wood.value=te.floor==="wood"?1:0,l.sand.value=te.floor==="sand"?1:0,l.cieloq.value=te.cieloq??.3,te.sole?Jt.sole.value.set(...te.sole,1):Jt.sole.value.set(0,1,0,0),l.span.value=te.span,l.vmax.value=te.vmax,l.lo.value.fromArray(te.box),l.hi.value.fromArray(te.box,3),x.scale.set(2*te.FX,2*te.FZ,1);let b=q/Eg;return y.forEach((w,k)=>{let ae=b+1,H=new Float32Array(ae*(K+1)*3),S=new Float32Array(ae*(K+1)*2),R=new Uint16Array(b*K*6),j=0,ne=0,Z=0;for(let fe=0;fe<=K;fe++)for(let ge=0;ge<ae;ge++){let be=(k*b+ge)/q,oe=fe/K,Ae=(.5-oe*te.vmax)*Math.PI,Pe=(be-.5)*2*Math.PI,ye=Q[fe*q+(k*b+ge)%q]/900,_e=Math.cos(Ae);H[j++]=Math.sin(Pe)*_e*ye,H[j++]=bc+Math.sin(Ae)*ye,H[j++]=-Math.cos(Pe)*_e*ye,S[ne++]=be,S[ne++]=oe}for(let fe=0;fe<K;fe++)for(let ge=0;ge<b;ge++){let be=fe*ae+ge;R[Z++]=be,R[Z++]=be+ae,R[Z++]=be+1,R[Z++]=be+1,R[Z++]=be+ae,R[Z++]=be+ae+1}w.geometry.dispose();let se=new pt;se.setAttribute("position",new nt(H,3)),se.setAttribute("uv",new nt(S,2)),se.setIndex(new nt(R,1)),se.computeBoundingSphere(),w.geometry=se}),O=X,B.c=te,te},sole(C,V){for(let W of["shaft","shaftB","sunD"])l[W].value.copy(C[W].value);l.macchia.value=V},set zone(C){l.zone.value=C}};return B}var Vu=96,l_=matchMedia("(pointer:coarse)").matches;function Pg(n,e){let t=new ws;t.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=new gi(new Float32Array(Vu*4),4),r=new gi(new Float32Array(Vu),1);r.setUsage(cp),t.setAttribute("posto",i),t.setAttribute("luce",r);let a=new gi(new Float32Array(Vu),1);t.setAttribute("semi",a),t.instanceCount=0;let s={img:{value:null},taglia:{value:1},forza:{value:1}},o=new Vt({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:qa,blendSrc:Xa,blendDst:Xa,blendSrcAlpha:da,blendDstAlpha:Xa,vertexShader:`uniform float taglia;attribute vec4 posto;attribute float luce,semi;varying vec2 p;varying float k,s;
   void main(){p=position.xy;k=luce;s=posto.w;vec3 d=posto.xyz-cameraPosition;float l=length(d);d/=l;vec3 r=normalize(cross(d,vec3(0.,1.,0.))),u=cross(r,d);
    float a=.115*taglia*l*(.55+.45*smoothstep(26.,7.,l))+semi*1.7;gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(posto.xyz+(r*p.x+u*p.y)*a,1.);}`,fragmentShader:"uniform float forza;uniform sampler2D img;varying vec2 p;varying float k,s;void main(){if(dot(p,p)>=1.)discard;float a=(fract(s*.618)-.5)*.9;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 c=texture2D(img,q*.5+.5).rgb;gl_FragColor=vec4(c*k*forza,0.);}"}),c=new Dn(256,256,{type:Sn,depthBuffer:!1,minFilter:jn,generateMipmaps:!0});s.img.value=c.texture;{let m=new je(new qt(2,2),new Vt({depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;const float s=3.;
   float h(float x){return fract(sin(x*127.1+s*31.7)*43758.5453);}
   float n(float a,float f){float x=a*f,i=floor(x),t=fract(x);t=t*t*(3.-2.*t);return mix(h(mod(i,f)+f),h(mod(i+1.,f)+f),t);}
   void main(){float r=length(p);if(r>=1.)discard;float a=atan(p.y,p.x)/6.2831853+.5,b=1.-smoothstep(.55,1.,r);
    float raggi=pow(n(a,46.),5.)*exp(-r*(5.+5.*n(a,17.)))*2.6+pow(n(a,19.),4.)*exp(-r*7.)*1.5;
    vec3 c=vec3(1.,.985,.96)*(5.*exp(-r*r*110.)+.95*exp(-r*7.5)+.13*exp(-r*2.7)+raggi);
    // sbavatura iridescente sulla diagonale dell'obiettivo
    vec2 q=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float e=exp(-pow((q.x-.27)/.17,2.)-pow(q.y/.11,2.)),o=exp(-pow((q.x+.27)/.13,2.)-pow(q.y/.04,2.));
    c+=mix(vec3(.62,.95,1.),.5+.5*cos(6.2831853*(q.x*2.6+vec3(.02,.30,.52))),.38)*(e*.30+o*.18)*(.7+.5*n(a,60.));
    gl_FragColor=vec4(c*b,1.);}`})),v=new Qi;m.frustumCulled=!1,v.add(m);let f=e.getRenderTarget();e.setRenderTarget(c),e.render(v,new Ji),e.setRenderTarget(f),m.geometry.dispose(),m.material.dispose()}let l=new je(t,o);l.frustumCulled=!1,l.renderOrder=30,l.visible=!1,n.add(l);let h=[],u=[],d=0,p=new U(0,-99,0);return{mesh:l,get stato(){return[h.length,u.reduce((m,v)=>m+v,0),Math.max(0,...r.array.slice(0,h.length))]},set(m,v){h=m.slice(0,Vu);{let f=h.length,g=f?Math.min(1.9,Math.max(1,h.reduce((x,y)=>x+y[1],0)/f/13.5)):1;s.taglia.value=(f<=8?1:Math.max(.37,Math.min(.5,Math.sqrt(10/f))))*g*g,s.forza.value=f<=8?1:Math.max(.54,(8/f)**.36),v&&(s.taglia.value=v[0],s.forza.value=v[1])}u=h.map(()=>0),h.forEach((f,g)=>{i.setXYZW(g,f[0],f[1],f[2],g+1),a.setX(g,f.length<8?.58+.42*(f[6]||0):Math.max(0,Math.min(1.2,Math.max(f[9]||0,f[10]||0))-.14))}),a.needsUpdate=!0,i.needsUpdate=!0,t.instanceCount=h.length,l.visible=!!h.length,d=0,p.y=-99},tick(m,v,f=1/60){if(!h.length)return;let g=p.distanceToSquared(m)>1;p.copy(m);for(let x=g?h.length:l_?1:Math.ceil(h.length/14);x>0;x--){let y=h[d];u[d]=!v||v(m,y)?1:0,d=(d+1)%h.length}h.forEach((x,y)=>{let M=m.x-x[0],P=m.y-x[1],A=m.z-x[2],O=Math.hypot(M,P,A)||1,_=(M*x[3]+P*x[4]+A*x[5])/O/(Math.hypot(x[3],x[4],x[5])||1),I=u[y]*Math.min(1,Math.max(0,(_+.05)/.45));r.array[y]+=(I-r.array[y])*(1-Math.exp(-f*14))}),r.needsUpdate=!0}}}var $p={panini:[[-8.7,12.35,-12.6,0,-1,0,.24],[-7.25,12.35,-12.6,0,-1,0,.24],[-5.8,12.35,-12.6,0,-1,0,.24],[-4.35,12.35,-12.6,0,-1,0,.24],[-2.9,12.35,-12.6,0,-1,0,.24],[-1.45,12.35,-12.6,0,-1,0,.24],[0,12.35,-12.6,0,-1,0,.24],[1.45,12.35,-12.6,0,-1,0,.24],[2.9,12.35,-12.6,0,-1,0,.24],[4.35,12.35,-12.6,0,-1,0,.24],[5.8,12.35,-12.6,0,-1,0,.24],[7.25,12.35,-12.6,0,-1,0,.24],[8.7,12.35,-12.6,0,-1,0,.24],[-8.7,12.35,-10.1,0,-1,0,.24],[-7.25,12.35,-10.1,0,-1,0,.24],[-5.8,12.35,-10.1,0,-1,0,.24],[-4.35,12.35,-10.1,0,-1,0,.24],[-2.9,12.35,-10.1,0,-1,0,.24],[-1.45,12.35,-10.1,0,-1,0,.24],[0,12.35,-10.1,0,-1,0,.24],[1.45,12.35,-10.1,0,-1,0,.24],[2.9,12.35,-10.1,0,-1,0,.24],[4.35,12.35,-10.1,0,-1,0,.24],[5.8,12.35,-10.1,0,-1,0,.24],[7.25,12.35,-10.1,0,-1,0,.24],[8.7,12.35,-10.1,0,-1,0,.24],[-8.7,12.35,2.6,0,-1,0,.24],[-7.25,12.35,2.6,0,-1,0,.24],[-5.8,12.35,2.6,0,-1,0,.24],[-4.35,12.35,2.6,0,-1,0,.24],[-2.9,12.35,2.6,0,-1,0,.24],[-1.45,12.35,2.6,0,-1,0,.24],[0,12.35,2.6,0,-1,0,.24],[1.45,12.35,2.6,0,-1,0,.24],[2.9,12.35,2.6,0,-1,0,.24],[4.35,12.35,2.6,0,-1,0,.24],[5.8,12.35,2.6,0,-1,0,.24],[7.25,12.35,2.6,0,-1,0,.24],[8.7,12.35,2.6,0,-1,0,.24],[-8.7,12.35,5.1,0,-1,0,.24],[-7.25,12.35,5.1,0,-1,0,.24],[-5.8,12.35,5.1,0,-1,0,.24],[-4.35,12.35,5.1,0,-1,0,.24],[-2.9,12.35,5.1,0,-1,0,.24],[-1.45,12.35,5.1,0,-1,0,.24],[0,12.35,5.1,0,-1,0,.24],[1.45,12.35,5.1,0,-1,0,.24],[2.9,12.35,5.1,0,-1,0,.24],[4.35,12.35,5.1,0,-1,0,.24],[5.8,12.35,5.1,0,-1,0,.24],[7.25,12.35,5.1,0,-1,0,.24],[8.7,12.35,5.1,0,-1,0,.24]],palaverde:[[-10.4,14.5,-18.75,0,-1,0,1.05],[-10.4,14.5,-16.45,0,-1,0,1.05],[-10.4,14.5,-14.15,0,-1,0,1.05],[-10.4,14.5,-11.85,0,-1,0,1.05],[-10.4,14.5,-9.55,0,-1,0,1.05],[-10.4,14.5,-7.25,0,-1,0,1.05],[-10.4,14.5,-4.95,0,-1,0,1.05],[-10.4,14.5,-2.65,0,-1,0,1.05],[-10.4,14.5,-.35,0,-1,0,1.05],[-10.4,14.5,1.95,0,-1,0,1.05],[-10.4,14.5,4.25,0,-1,0,1.05],[-10.4,14.5,6.55,0,-1,0,1.05],[-10.4,14.5,8.85,0,-1,0,1.05],[-10.4,14.5,11.15,0,-1,0,1.05],[10.4,14.5,-18.75,0,-1,0,1.05],[10.4,14.5,-16.45,0,-1,0,1.05],[10.4,14.5,-14.15,0,-1,0,1.05],[10.4,14.5,-11.85,0,-1,0,1.05],[10.4,14.5,-9.55,0,-1,0,1.05],[10.4,14.5,-7.25,0,-1,0,1.05],[10.4,14.5,-4.95,0,-1,0,1.05],[10.4,14.5,-2.65,0,-1,0,1.05],[10.4,14.5,-.35,0,-1,0,1.05],[10.4,14.5,1.95,0,-1,0,1.05],[10.4,14.5,4.25,0,-1,0,1.05],[10.4,14.5,6.55,0,-1,0,1.05],[10.4,14.5,8.85,0,-1,0,1.05],[10.4,14.5,11.15,0,-1,0,1.05]],barton:[[-7.6,12.45,-22.45,0,-1,0,.63],[-7.6,12.45,-19.05,0,-1,0,.63],[-7.6,12.45,-15.65,0,-1,0,.63],[-7.6,12.45,-12.25,0,-1,0,.63],[-7.6,12.45,-8.85,0,-1,0,.63],[-7.6,12.45,-5.45,0,-1,0,.63],[-7.6,12.45,-2.05,0,-1,0,.63],[-7.6,12.45,1.35,0,-1,0,.63],[-7.6,12.45,4.75,0,-1,0,.63],[-7.6,12.45,8.15,0,-1,0,.63],[-7.6,12.45,11.55,0,-1,0,.63],[-7.6,12.45,14.95,0,-1,0,.63],[7.6,12.45,-22.45,0,-1,0,.63],[7.6,12.45,-19.05,0,-1,0,.63],[7.6,12.45,-15.65,0,-1,0,.63],[7.6,12.45,-12.25,0,-1,0,.63],[7.6,12.45,-8.85,0,-1,0,.63],[7.6,12.45,-5.45,0,-1,0,.63],[7.6,12.45,-2.05,0,-1,0,.63],[7.6,12.45,1.35,0,-1,0,.63],[7.6,12.45,4.75,0,-1,0,.63],[7.6,12.45,8.15,0,-1,0,.63],[7.6,12.45,11.55,0,-1,0,.63],[7.6,12.45,14.95,0,-1,0,.63]],trento:[[-12.45,13.3,-26.75,0,-1,0,.28],[-12.45,13.3,-24.75,0,-1,0,.28],[-12.45,13.3,-22.75,0,-1,0,.28],[-12.45,13.3,-20.75,0,-1,0,.28],[-12.45,13.3,-18.75,0,-1,0,.28],[-12.45,13.3,-16.75,0,-1,0,.28],[-12.45,13.3,-14.75,0,-1,0,.28],[-12.45,13.3,-12.75,0,-1,0,.28],[-12.45,13.3,-10.75,0,-1,0,.28],[-12.45,13.3,-8.75,0,-1,0,.28],[-12.45,13.3,-6.75,0,-1,0,.28],[-12.45,13.3,-4.75,0,-1,0,.28],[-12.45,13.3,-2.75,0,-1,0,.28],[-12.45,13.3,-.75,0,-1,0,.28],[-12.45,13.3,1.25,0,-1,0,.28],[-12.45,13.3,3.25,0,-1,0,.28],[-12.45,13.3,5.25,0,-1,0,.28],[-12.45,13.3,7.25,0,-1,0,.28],[-12.45,13.3,9.25,0,-1,0,.28],[-12.45,13.3,11.25,0,-1,0,.28],[-12.45,13.3,13.25,0,-1,0,.28],[-12.45,13.3,15.25,0,-1,0,.28],[-12.45,13.3,17.25,0,-1,0,.28],[-12.45,13.3,19.25,0,-1,0,.28],[-11.44,12.27,-21.25,-.34,-.94,0,.5],[-11.44,12.27,-14.25,-.34,-.94,0,.5],[-11.44,12.27,-7.55,-.34,-.94,0,.5],[-11.44,12.27,.05,-.34,-.94,0,.5],[-11.44,12.27,6.75,-.34,-.94,0,.5],[-11.44,12.27,13.75,-.34,-.94,0,.5],[12.45,13.3,-26.75,0,-1,0,.28],[12.45,13.3,-24.75,0,-1,0,.28],[12.45,13.3,-22.75,0,-1,0,.28],[12.45,13.3,-20.75,0,-1,0,.28],[12.45,13.3,-18.75,0,-1,0,.28],[12.45,13.3,-16.75,0,-1,0,.28],[12.45,13.3,-14.75,0,-1,0,.28],[12.45,13.3,-12.75,0,-1,0,.28],[12.45,13.3,-10.75,0,-1,0,.28],[12.45,13.3,-8.75,0,-1,0,.28],[12.45,13.3,-6.75,0,-1,0,.28],[12.45,13.3,-4.75,0,-1,0,.28],[12.45,13.3,-2.75,0,-1,0,.28],[12.45,13.3,-.75,0,-1,0,.28],[12.45,13.3,1.25,0,-1,0,.28],[12.45,13.3,3.25,0,-1,0,.28],[12.45,13.3,5.25,0,-1,0,.28],[12.45,13.3,7.25,0,-1,0,.28],[12.45,13.3,9.25,0,-1,0,.28],[12.45,13.3,11.25,0,-1,0,.28],[12.45,13.3,13.25,0,-1,0,.28],[12.45,13.3,15.25,0,-1,0,.28],[12.45,13.3,17.25,0,-1,0,.28],[12.45,13.3,19.25,0,-1,0,.28],[11.44,12.27,-21.25,.34,-.94,0,.5],[11.44,12.27,-14.25,.34,-.94,0,.5],[11.44,12.27,-7.55,.34,-.94,0,.5],[11.44,12.27,.05,.34,-.94,0,.5],[11.44,12.27,6.75,.34,-.94,0,.5],[11.44,12.27,13.75,.34,-.94,0,.5],[-9.8,13.19,-28.25,0,-1,0,.24],[-5.2,13.19,-28.25,0,-1,0,.24],[5.2,13.19,-28.25,0,-1,0,.24],[9.8,13.19,-28.25,0,-1,0,.24],[-9.8,13.19,-21.25,0,-1,0,.24],[-5.2,13.19,-21.25,0,-1,0,.24],[5.2,13.19,-21.25,0,-1,0,.24],[9.8,13.19,-21.25,0,-1,0,.24],[-9.8,13.19,-14.25,0,-1,0,.24],[-5.2,13.19,-14.25,0,-1,0,.24],[5.2,13.19,-14.25,0,-1,0,.24],[9.8,13.19,-14.25,0,-1,0,.24],[-9.8,13.19,-7.25,0,-1,0,.24],[-5.2,13.19,-7.25,0,-1,0,.24],[5.2,13.19,-7.25,0,-1,0,.24],[9.8,13.19,-7.25,0,-1,0,.24],[-9.8,13.19,-.25,0,-1,0,.24],[-5.2,13.19,-.25,0,-1,0,.24],[5.2,13.19,-.25,0,-1,0,.24],[9.8,13.19,-.25,0,-1,0,.24],[-9.8,13.19,6.75,0,-1,0,.24],[-5.2,13.19,6.75,0,-1,0,.24],[5.2,13.19,6.75,0,-1,0,.24],[9.8,13.19,6.75,0,-1,0,.24],[-9.8,13.19,13.75,0,-1,0,.24],[-5.2,13.19,13.75,0,-1,0,.24],[5.2,13.19,13.75,0,-1,0,.24],[9.8,13.19,13.75,0,-1,0,.24],[-9.8,13.19,20.75,0,-1,0,.24],[-5.2,13.19,20.75,0,-1,0,.24],[5.2,13.19,20.75,0,-1,0,.24],[9.8,13.19,20.75,0,-1,0,.24]],civitanova:[[-7.2,10.6,-23.09,0,-1,0,.88],[-7.2,10.6,-18.65,0,-1,0,.88],[-7.2,10.6,-14.21,0,-1,0,.88],[-7.2,10.6,-9.77,0,-1,0,.88],[-7.2,10.6,-5.33,0,-1,0,.88],[-7.2,10.6,-.89,0,-1,0,.88],[-7.2,10.6,3.55,0,-1,0,.88],[-7.2,10.6,7.99,0,-1,0,.88],[-7.2,10.6,12.43,0,-1,0,.88],[-7.2,10.6,16.87,0,-1,0,.88],[7.2,10.6,-23.09,0,-1,0,.88],[7.2,10.6,-18.65,0,-1,0,.88],[7.2,10.6,-14.21,0,-1,0,.88],[7.2,10.6,-9.77,0,-1,0,.88],[7.2,10.6,-5.33,0,-1,0,.88],[7.2,10.6,-.89,0,-1,0,.88],[7.2,10.6,3.55,0,-1,0,.88],[7.2,10.6,7.99,0,-1,0,.88],[7.2,10.6,12.43,0,-1,0,.88],[7.2,10.6,16.87,0,-1,0,.88]],dozza:[[13.26,21.59,-1.84,0,-1,0,.31],[12.86,21.59,.03,0,-1,0,.31],[12.19,21.59,1.82,0,-1,0,.31],[11.27,21.59,3.49,0,-1,0,.31],[10.13,21.59,5.03,0,-1,0,.31],[8.78,21.59,6.38,0,-1,0,.31],[7.24,21.59,7.52,0,-1,0,.31],[5.57,21.59,8.44,0,-1,0,.31],[3.78,21.59,9.11,0,-1,0,.31],[1.91,21.59,9.51,0,-1,0,.31],[-1.91,21.59,9.51,0,-1,0,.31],[-3.78,21.59,9.11,0,-1,0,.31],[-5.57,21.59,8.44,0,-1,0,.31],[-7.24,21.59,7.52,0,-1,0,.31],[-8.78,21.59,6.38,0,-1,0,.31],[-10.13,21.59,5.03,0,-1,0,.31],[-11.27,21.59,3.49,0,-1,0,.31],[-12.19,21.59,1.82,0,-1,0,.31],[-12.86,21.59,.03,0,-1,0,.31],[-13.26,21.59,-1.84,0,-1,0,.31],[-13.26,21.59,-5.66,0,-1,0,.31],[-12.86,21.59,-7.53,0,-1,0,.31],[-12.19,21.59,-9.32,0,-1,0,.31],[-11.27,21.59,-10.99,0,-1,0,.31],[-10.13,21.59,-12.53,0,-1,0,.31],[-8.78,21.59,-13.88,0,-1,0,.31],[-7.24,21.59,-15.02,0,-1,0,.31],[-5.57,21.59,-15.94,0,-1,0,.31],[-3.78,21.59,-16.61,0,-1,0,.31],[-1.91,21.59,-17.01,0,-1,0,.31],[1.91,21.59,-17.01,0,-1,0,.31],[3.78,21.59,-16.61,0,-1,0,.31],[5.57,21.59,-15.94,0,-1,0,.31],[7.24,21.59,-15.02,0,-1,0,.31],[8.78,21.59,-13.88,0,-1,0,.31],[10.13,21.59,-12.53,0,-1,0,.31],[11.27,21.59,-10.99,0,-1,0,.31],[12.19,21.59,-9.32,0,-1,0,.31],[12.86,21.59,-7.53,0,-1,0,.31],[13.26,21.59,-5.66,0,-1,0,.31]],mandela:[[-11.9,14.05,-20.25,0,-1,0,.65],[-11.9,14.05,-17.25,0,-1,0,.65],[-11.9,14.05,-14.25,0,-1,0,.65],[-11.9,14.05,-11.25,0,-1,0,.65],[-11.9,14.05,-8.25,0,-1,0,.65],[-11.9,14.05,-5.25,0,-1,0,.65],[-11.9,14.05,-2.25,0,-1,0,.65],[-11.9,14.05,.75,0,-1,0,.65],[-11.9,14.05,3.75,0,-1,0,.65],[-11.9,14.05,6.75,0,-1,0,.65],[-11.9,14.05,9.75,0,-1,0,.65],[-11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,-22.25,0,-1,0,.25],[-4.5,14.05,-22.25,0,-1,0,.25],[-1.5,14.05,-22.25,0,-1,0,.25],[1.5,14.05,-22.25,0,-1,0,.25],[4.5,14.05,-22.25,0,-1,0,.25],[7.5,14.05,-22.25,0,-1,0,.25],[11.9,14.05,-20.25,0,-1,0,.65],[11.9,14.05,-17.25,0,-1,0,.65],[11.9,14.05,-14.25,0,-1,0,.65],[11.9,14.05,-11.25,0,-1,0,.65],[11.9,14.05,-8.25,0,-1,0,.65],[11.9,14.05,-5.25,0,-1,0,.65],[11.9,14.05,-2.25,0,-1,0,.65],[11.9,14.05,.75,0,-1,0,.65],[11.9,14.05,3.75,0,-1,0,.65],[11.9,14.05,6.75,0,-1,0,.65],[11.9,14.05,9.75,0,-1,0,.65],[11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,14.75,0,-1,0,.25],[-4.5,14.05,14.75,0,-1,0,.25],[-1.5,14.05,14.75,0,-1,0,.25],[1.5,14.05,14.75,0,-1,0,.25],[4.5,14.05,14.75,0,-1,0,.25],[7.5,14.05,14.75,0,-1,0,.25],[-22,14.2,-31.75,0,-1,0,.22],[-22,14.2,-23.75,0,-1,0,.22],[-22,14.2,-15.75,0,-1,0,.22],[-22,14.2,-7.75,0,-1,0,.22],[-22,14.2,.25,0,-1,0,.22],[-22,14.2,8.25,0,-1,0,.22],[-22,14.2,16.25,0,-1,0,.22],[-22,14.2,24.25,0,-1,0,.22],[-31,14.6,-31.75,0,-1,0,.22],[-31,14.6,-23.75,0,-1,0,.22],[-31,14.6,-15.75,0,-1,0,.22],[-31,14.6,-7.75,0,-1,0,.22],[-31,14.6,.25,0,-1,0,.22],[-31,14.6,8.25,0,-1,0,.22],[-31,14.6,16.25,0,-1,0,.22],[-31,14.6,24.25,0,-1,0,.22],[21,14.2,-31.75,0,-1,0,.22],[21,14.2,-23.75,0,-1,0,.22],[21,14.2,-15.75,0,-1,0,.22],[21,14.2,-7.75,0,-1,0,.22],[21,14.2,.25,0,-1,0,.22],[21,14.2,8.25,0,-1,0,.22],[21,14.2,16.25,0,-1,0,.22],[21,14.2,24.25,0,-1,0,.22]]};var c_=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Fn=1/450,Ig=null,Dg=null,Gu={value:32767/450},sr=-3.75,qo=1,Sc=1.68,h_=.62,Yp=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Ug(n,e,t){let i=new zn;i.visible=!1,n.add(i);let r=()=>{let E=new Vn(new Float32Array(768),64,3,wn,vi);return E.needsUpdate=!0,E},a=()=>{let E=new Vn(new Uint8Array([0,0,0,255]),1,1);return E.needsUpdate=!0,E},s={luce:{value:a()},luceOn:{value:0},rifPass:_i.rifPass,mats:{value:r()},pano:e,...t,vmax:{value:.625},half_:{value:new Se(9,15)},cieloq:{value:.3},...ga,...Jt,qs:Gu},o={map:{value:new Vn(new Uint8Array([200,200,200,255]),1,1)}};o.map.value.needsUpdate=!0;let c=new Vt({uniforms:s,side:Xt,vertexShader:`attribute vec3 la,lb;attribute vec2 lu;attribute float mi;varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;uniform vec2 half_;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vLu=lu;vec4 w=vec4(position*qs,1.);vW=w.xyz;if(abs(vK-8.)<.5&&w.y<.02&&abs(w.x)<half_.x-.02&&abs(w.z+3.75)<half_.y-.02)w.y-=.015;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri,luce;uniform float luceOn,rifPass;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${Yp}${Fs}
   void main(){vec3 N=cross(dFdx(vW),dFdy(vW));float orlo=abs(vK-8.)<.5?.1:0.;/* la sabbia passa sotto quella del campo: i due bordi curvano con passi diversi */if(vW.y<.045&&abs(vW.x)<half_.x-orlo&&abs(vW.z+3.75)<half_.y-orlo&&abs(N.y)>.7*length(N))discard;if(rifPass>.5&&vW.y<.006)discard;
    vec3 V=normalize(cameraPosition-vW);float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?(luceOn>.5&&vLu.x<.9999?texture2D(luce,vLu).rgb:vA):vB)*orScena;float d=length(cameraPosition-vW),k=vM.z;int cl=int(vK+.5);if(cl==8){vec3 q=sabbia(vW.xz);vec3 M=normalize(N+vec3(-q.x,0.,-q.y));float w=max(.15,sole.y);E*=mix(max(0.,dot(M,sole.xyz))/w*smoothstep(-.05,.14,dot(M,sole.xyz)),1.+.3*q.z,cieloq);N=M;}else if(cl==10){float f=exp(-d*.07),a=v3(vec3(vW.x*38.,0.,vW.z*38.)),b=v3(vec3(vW.x*95.,3.,vW.z*95.)),g=v3(vec3(vW.x*.9,5.,vW.z*.9));E*=mix(1.,.62+.76*mix(a,b,.5),f)*(.90+.20*g)*(1.+.05*sin(vW.z*3.7));}else if(cl==9){float f=exp(-d*.05),a=v3(vW*vec3(26.,19.,26.)),b=v3(vW*vec3(61.,47.,61.)+7.),g=v3(vW*3.1);float l=smoothstep(.22,.78,mix(.5,a*.6+b*.4,f));E*=mix(.28,1.5,l)*(.72+.56*g);}else if(relief>.0&&cl<11)E*=rilievo(vW,N,cl,d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // segni del tempo: colature sui muri, aloni di passaggio sui piani
    if(relief>0.&&cl<5&&vM.w<.01){vec3 q=abs(N.y)<.5?vec3(vW.x*1.9,vW.y*.24,vW.z*1.9):vec3(vW.x*.75,vW.y,vW.z*.75);float u=smoothstep(.44,.74,v3(q)*.6+v3(q*3.7+5.)*.4)*(cl==2?.24:cl==1?.15:cl==3?.14:.10);c*=1.-u*(1.-.5*luceOn)*vec3(.85,.97,1.12);}if(cl==11)c=vec3(.02);
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);
    // il raggio parte da dove si trova la superficie e incontra pareti e pavimento della sala, non un centro immaginario
    vec3 t3=(mix(lo,hi,step(0.,r))-vW)/(r+sign(r+1e-9)*1e-6);float tr=max(.05,min(abs(t3.x),min(abs(t3.y),abs(t3.z))));vec3 H=vW+r*tr,rd=normalize(H-vec3(0.,1.72,0.));vec2 uv=vec2(atan(rd.x,-rd.z)/6.28318+.5,(.5-asin(clamp(rd.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,min(uv.y,.98)),3.).r)*orScena;
    if(vM.y>.3&&r.y<0.){vec2 h=vec2(H.x,H.z+3.75);float sf=.12+1.1*ro,d=smoothstep(sf,-sf,abs(h.x)-half_.x)*smoothstep(sf,-sf,abs(h.y)-half_.y)*smoothstep(1.2,.0,H.y);
     if(d>0.){vec3 p=textureLod(paint,clamp(h/(2.*half_)+.5,.01,.99),2.+3.*ro).rgb*1.2*texture2D(irr,clamp(vec2(h.x,-h.y)/span+.5,0.,1.)).rgb*orScena;S=mix(S,p,d);}}
    S*=mix(vec3(1.),vC.rgb,vM.y);
    vec3 De=c*E;float De1=dot(De,vec3(.2126,.7152,.0722));if(De1>.55)De*=(.55+(De1-.55)/(1.+(De1-.55)*1.7))/De1; // i bianchi vicini alle lampade non si bruciano
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,mix(.25,.09,luceOn),dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,rifPass>.5?clamp(vW.y/8.,.02,.96):1.);}`}),l=new Vt({uniforms:o,side:Xt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),h=new Vt({uniforms:{...Jt,luceOn:s.luceOn},side:Xt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float luceOn;varying vec3 vT,vW,vP;${Fs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   // la seduta guarda i fari del campo, il retro dello schienale resta in ombra: \xE8 questo che d\xE0 volume alle file
   float vf=.42+.62*up;if(luceOn>.5){vec3 Lc=normalize(vec3(0.,11.,-3.75)-vW*vec3(.75,1.,.75));vf=.14+.80*pow(max(0.,dot(N,Lc)*.5+.5),1.9);o*=mix(.62,1.,smoothstep(.30,.60,vP.y+.25*(N.y-.2)));}
   vec3 K=vT*orScena*.88*R*vf*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),u={transparent:!0,depthWrite:!1,side:Xt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:qa,blendSrc:da,blendDst:su,blendSrcAlpha:da,blendDstAlpha:Xa},d=new Vt({...u,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),p=new Vt({...u,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),m={map:{value:o.map.value},orCielo:Jt.orCielo},v=new Vt({uniforms:m,side:Ri,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${Yp} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),f={map:m.map,ora:{value:0},sole:Jt.sole,orCielo:Jt.orCielo,orMare:Jt.orMare,orSole:Jt.orSole},g=new Vt({uniforms:f,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${Yp}
   float h1(vec2 p){return h3(vec3(p,7.));}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
   float onda(vec2 p){return n1(p*vec2(.62,.22)+vec2(ora*.42,ora*.05))*.55+n1(p*vec2(1.7,.8)+vec2(ora*.75,-ora*.2))*.28+n1(p*vec2(4.6,3.1)+vec2(ora*1.2,ora*.5))*.11;}
   vec3 cielo(vec3 d){vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,.01,1.)))/1.7104227,.001,.90));return hdr(texture2D(map,uv).rgb)*orCielo;}
   float riva(float z){return 30.5+.9*sin(z*.13)+.5*sin(z*.31+1.);}
   void main(){vec3 V=cameraPosition-vW;float d=length(V);V/=d;vec2 p=vW.xz;float f=1./(1.+d*.035),e=.05+d*.004,a=onda(p);vec3 N=normalize(vec3(-(onda(p+vec2(e,0.))-a)/e*.42*f,1.,-(onda(p+vec2(0.,e))-a)/e*.42*f));
    float F=.02+.98*pow(1.-max(.03,dot(N,V)),5.);vec3 r=reflect(-V,N);r.y=abs(r.y);float s=vW.x-riva(vW.z),k=clamp(s/70.,0.,1.);
    vec3 fondo=mix(vec3(.150,.40,.40),vec3(.040,.205,.265),smoothstep(0.,.4,k));fondo=mix(fondo,vec3(.020,.100,.175),smoothstep(.35,1.,k))*(.85+.4*a)*orMare;
    vec3 c=mix(fondo,cielo(r)*.8,min(F,.42));float g=pow(max(0.,dot(r,sole.xyz)),420.);c+=vec3(1.,.95,.85)*orSole*g*9.*f;
    // frangenti: la cresta corre verso riva, lascia una trina bianca e si ritira
    float t=ora*.115,sch=0.;for(int i=0;i<3;i++){float q=fract(t+float(i)/3.+.10*sin(vW.z*.045+float(i)*2.)),x=mix(13.,-1.6,pow(q,.8)),w=mix(.25,1.5,q)*(.6+.8*n1(vec2(vW.z*.35,float(i)*9.+floor(t+float(i)/3.))));float b=smoothstep(w,0.,abs(s-x-.5*n1(vec2(vW.z*.8,q*3.))))*smoothstep(0.,.35,q)*smoothstep(1.,.8,q);sch=max(sch,b*smoothstep(.30,.62,n1(p*vec2(3.2,2.1)+vec2(ora*.3,float(i)*5.))*.6+n1(p*9.)*.4+b*.22));}
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),x=()=>{let E=[28.4,31,35,42,55,80,130,260,600,1500,4e3],b=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],w=[],k=[];for(let S of E)for(let R of b)w.push(S,-.3,R);for(let S=0;S<E.length-1;S++)for(let R=0;R<b.length-1;R++){let j=S*b.length+R,ne=j+b.length;k.push(j,j+1,ne,ne,j+1,ne+1)}let ae=new pt;ae.setAttribute("position",new Ge(w,3)),ae.setIndex(k);let H=new je(ae,g);return H.frustumCulled=!1,H.renderOrder=2,H},y=E=>{let b=new je(new tr(1,32,20),E);return b.frustumCulled=!1,b.renderOrder=-5,b},M=(E,b)=>{let w=new pt;w.setAttribute("position",new Ge([0,0,-5,.1,0,-5,0,.1,-5],3)),w.setAttribute("uv",new Ge([0,0,0,0,0,0],2));for(let k of["la","lb"])w.setAttribute(k,new Ge([0,0,0,0,0,0,0,0,0],3));return w.setAttribute("mi",new Ge([0,0,0],1)),b&&w.setAttribute("tint",new gi(new Float32Array(3),3)),w.setAttribute("s",new Ge([0,0,0],1)),b?new er(w,E,1):new je(w,E)},P=new qt(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),A=[M(c),M(l),M(h,1),M(d,1),M(p),y(v),M(g)];i.add(...A);let O=null,_=null,I=null,B=9,C=15,V=null,W=null,X=(E,b)=>(Math.floor(E/qo)+200)*1e3+Math.floor(b/qo)+400,Y=[new U,new U,new U],J=new _r(...Y),ce=new ha,ee=new U,he=E=>{for(let b=0;b<3;b++){let w=W[E*3+b]*3;Y[b].set(V[w]*Fn,V[w+1]*Fn,V[w+2]*Fn)}},te=!1,q=(E,b)=>{if(b<-20||b>4||E<6.95)return 0;for(let w=3;w>=0;w--)if(E>10.45-.45-(3-w)*.9)return .42*(w+1);return E>7.3?.42:0};function K(E,b,w,k=h_){if(te)return q(E,b);let ae=Math.abs(E)<B&&Math.abs(b-sr)<C&&w+k>=0?0:-1e9,H=O.get(X(E,b));if(H)for(let S of H){he(S);let[R,j,ne]=Y,Z=(j.z-ne.z)*(R.x-ne.x)+(ne.x-j.x)*(R.z-ne.z);if(Math.abs(Z)<1e-6)continue;let se=((j.z-ne.z)*(E-ne.x)+(ne.x-j.x)*(b-ne.z))/Z,fe=((ne.z-R.z)*(E-ne.x)+(R.x-ne.x)*(b-ne.z))/Z;if(se<-.002||fe<-.002||se+fe>1.002)continue;let ge=se*R.y+fe*j.y+(1-se-fe)*ne.y;ge<=w+k&&ge>ae&&(ae=ge)}return ae}function ue(E,b,w,k,ae){if(te)return Math.abs(w)>10.55||k<-21.4||k>10.6?!0:G?!1:k>-20.2&&k<4.2&&E<7.42!=w<7.42||E>7.42&&(k<-19.8||k>3.8);let H=Math.hypot(w-E,k-b);if(H<1e-6)return!1;let S=(w-E)/H,R=(k-b)/H,j=H+.28,ne=new Set;for(let Z of[0,.5,1])for(let se of[-.2,.2]){let fe=O.get(X(E+S*j*Z-R*se,b+R*j*Z+S*se));if(fe)for(let ge of fe)ne.add(ge)}for(let Z of ne){he(Z);for(let se of[.7,1.15,1.6]){ce.origin.set(E,ae+se,b),ce.direction.set(S,0,R);let fe=ce.intersectTriangle(Y[0],Y[1],Y[2],!1,ee);if(fe&&fe.distanceTo(ce.origin)<j)return!0}}return!1}let Q=new U,pe={group:i,get parts(){return A},pos:Q,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(te)return Q.y<.1?"campo":"pietra";if(Math.abs(Q.x)<B&&Math.abs(Q.z-sr)<C&&Math.abs(Q.y)<.05)return"campo";let E=-1e9,b=null;for(let ae of O.get(X(Q.x,Q.z))||[]){he(ae);let[H,S,R]=Y,j=(S.z-R.z)*(H.x-R.x)+(R.x-S.x)*(H.z-R.z);if(Math.abs(j)<1e-6)continue;let ne=((S.z-R.z)*(Q.x-R.x)+(R.x-S.x)*(Q.z-R.z))/j,Z=((R.z-H.z)*(Q.x-R.x)+(H.x-R.x)*(Q.z-R.z))/j;if(ne<-.002||Z<-.002||ne+Z>1.002)continue;let se=ne*H.y+Z*S.y+(1-ne-Z)*R.y;se<=Q.y+.05&&se>E&&(E=se,b=Dg[Ig[W[ae*3]]])}if(!b)return"pietra";let w=b.t||0,k=b.c;return w===8?"sabbia":w===9||w===10?"erba":w===6?"tappeto":w===3?"legno":w===4?"metallo":w<=2&&k[0]>.2&&k[0]>2.6*k[1]?"terra":"pietra"},gym(){te=!0,i.visible=!1,pe.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},scorta(){let E=A,b=[o.map.value,m.map.value,s.luce.value,s.luceOn.value,s.mats.value.image.data.slice(),s.half_.value.clone(),s.vmax.value,s.cieloq.value,Gu.value],w=I;for(let k of E)i.remove(k);return A=[],o.map.value=a(),m.map.value=a(),s.luce.value=a(),I=null,O=_=V=W=null,()=>{for(let k of A)i.remove(k);A=E,i.add(...E),[o.map.value,m.map.value,s.luce.value,s.luceOn.value]=b,s.mats.value.image.data.set(b[4]),s.mats.value.needsUpdate=!0,s.half_.value.copy(b[5]),[s.vmax.value,s.cieloq.value,Gu.value]=[b[6],b[7],b[8]],I=w}},free(E){if(!(!I||I===E)){for(let b of A)i.remove(b),b.geometry.dispose(),b.dispose?.();A=[],o.map.value.dispose(),m.map.value.dispose(),O=_=V=W=null,I=null,pe.spots=[]}},async load(E,b,w=""){let k=E+w;if(te=!1,I===k)return;let[ae,H]=await Promise.all([fetch(`./venues/${k}_v.bin.gz?v=82`).then(c_),fetch(`./venues/${k}_c.webp?v=82`).then(ye=>{if(!ye.ok)throw new Error(k);return ye.blob()}).then(ye=>createImageBitmap(ye))]),S=new DataView(ae).getUint32(0,!0),R=JSON.parse(new TextDecoder().decode(new Uint8Array(ae,4,S))),j=4+S,ne=(ye,_e)=>{let Ce=new ye(ae,j,_e);return j+=Ce.byteLength,j+=(4-j%4)%4,Ce};Fn=1/(R.q||450),Gu.value=32767*Fn,W=ne(Uint32Array,R.nf*3),V=ne(Int16Array,R.nv*3);let Z=ne(Uint8Array,R.nv*3),se=ne(Uint8Array,R.nv*3),fe=ne(Uint8Array,R.nv);Ig=fe,Dg=R.mats;let ge=R.lm?ne(Uint16Array,R.nv*2):null;s.luce.value.dispose(),s.luceOn.value=ge?1:0,s.luce.value=ge?await fetch(`./venues/${k}_l.webp?v=82`).then(ye=>{if(!ye.ok)throw new Error(k);return ye.blob()}).then(ye=>createImageBitmap(ye,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(async ye=>{if(matchMedia("(pointer:coarse)").matches&&ye.height>2048){let Ce=ye;ye=await createImageBitmap(Ce,{resizeWidth:Math.round(Ce.width*(pe.leggero||.707)),resizeHeight:Math.round(Ce.height*(pe.leggero||.707)),resizeQuality:"high"}),Ce.close()}let _e=ar(new Kt(ye));return _e.flipY=!1,_e.generateMipmaps=!1,_e.minFilter=_e.magFilter=dn,_e.needsUpdate=!0,b.initTexture(_e),_e}):a();let be=new Float32Array(768);R.mats.forEach((ye,_e)=>{be.set([...ye.c,ye.a],_e*4),be.set([ye.r,ye.m,ye.n,Math.min(14,ye.e)],(64+_e)*4),be.set([...ye.ec,ye.t||0],(128+_e)*4)}),s.mats.value.image.data.set(be),s.mats.value.needsUpdate=!0;for(let ye of A)i.remove(ye),ye.geometry.dispose(),ye.dispose?.();A=[];let oe=14,Ae=new Map;for(let ye=0;ye<R.nf;ye++){let _e=W[ye*3]*3,Ce=(Math.floor(V[_e]*Fn/oe)+9)*100+Math.floor((V[_e+2]*Fn-sr)/oe)+9,Ue=Ae.get(Ce);Ue||Ae.set(Ce,Ue=[]),Ue.push(W[ye*3],W[ye*3+1],W[ye*3+2])}let Pe={position:new nt(V,3,!0),la:new nt(Z,3,!0),lb:new nt(se,3,!0),mi:new nt(fe,1),...ge?{lu:new nt(ge,2,!0)}:{}};for(let ye of Ae.values()){let _e=new pt;for(let Xe in Pe)_e.setAttribute(Xe,Pe[Xe]);_e.setIndex(new nt(new Uint32Array(ye),1));let Ce=new Ei;for(let Xe of ye)Ce.expandByPoint(Y[0].set(V[Xe*3]*Fn,V[Xe*3+1]*Fn,V[Xe*3+2]*Fn));_e.boundingSphere=Ce.getBoundingSphere(new ni);let Ue=new je(_e,c);A.push(Ue)}if(R.cards.length){let ye=[],_e=[],Ce=[],Ue=[];R.cards.forEach((st,ut)=>{ye.push(...st.p);let[$,Bt,an,ot]=st.u,Et=8e-4;if(_e.push($+Et,Bt+ot-Et,$+an-Et,Bt+ot-Et,$+an-Et,Bt+Et,$+Et,Bt+Et),st.l.length>3)Ce.push(...st.l);else for(let sn=0;sn<4;sn++)Ce.push(...st.l);let Ot=ut*4;Ue.push(Ot,Ot+1,Ot+2,Ot,Ot+2,Ot+3)});let Xe=new pt;Xe.setAttribute("position",new Ge(ye,3)),Xe.setAttribute("uv",new Ge(_e,2)),Xe.setAttribute("la",new Ge(Ce,3)),Xe.setIndex(Ue);let it=ar(new Kt(H));it.flipY=!1,it.colorSpace=bn,it.anisotropy=8,it.needsUpdate=!0,o.map.value.dispose(),o.map.value=it;let We=new je(Xe,l);We.frustumCulled=!1,A.push(We)}if(E==="cervia"&&A.push(x()),R.sky){let ye=await fetch(`./venues/${k}_s.webp?v=82`).then(Ce=>{if(!Ce.ok)throw new Error(k);return Ce.blob()}).then(Ce=>createImageBitmap(Ce,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),_e=ar(new Kt(ye));_e.flipY=!1,_e.wrapS=kn,_e.minFilter=_e.magFilter=dn,_e.generateMipmaps=!1,_e.needsUpdate=!0,m.map.value.dispose(),m.map.value=_e,b.initTexture(_e),A.push(y(v))}if(_=null,R.ni){let ye=ne(Int16Array,R.ni*3),_e=ne(Uint16Array,R.ni),Ce=ne(Uint8Array,R.ni*3),Ue=ne(Uint8Array,R.ni),Xe=new Map,it=new Ne;if(R.ni>2e3&&!R.sky){_=new Map;for(let We=0;We<R.ni;We++){let st=X(ye[We*3]*Fn,ye[We*3+2]*Fn),ut=_.get(st);ut||_.set(st,ut=[]),ut.push(ye[We*3+1]*Fn)}}for(let We=0;We<R.ni;We++){let st=Ue[We]+":"+Math.floor(ye[We*3]*Fn/oe)+":"+Math.floor(ye[We*3+2]*Fn/oe),ut=Xe.get(st);ut||Xe.set(st,ut=[]),ut.push(We)}for(let We of Xe.values()){let st=R.pro[Ue[We[0]]],ut=new pt;ut.setAttribute("position",new Ge(st.v.flat(),3)),ut.setIndex(st.f.flat());let $=new er(ut,h,We.length),Bt=new Float32Array(We.length*3),an=Et=>{let Ot=(Et/255)**2;return Ot/Math.max(.0045,1-Ot)};We.forEach((Et,Ot)=>{it.makeRotationY(_e[Et]/1e4-Math.PI).setPosition(ye[Et*3]*Fn,ye[Et*3+1]*Fn,ye[Et*3+2]*Fn),$.setMatrixAt(Ot,it);let sn=.9+.14*(Math.sin(Et*12.9898)*43758.5453%1+1)%1;for(let yn=0;yn<3;yn++)Bt[Ot*3+yn]=sn*an(Ce[Et*3+yn])*st.mat.c[yn]}),ut.setAttribute("tint",new gi(Bt,3)),$.computeBoundingSphere(),A.push($);let ot=new er(P,d,We.length);ot.instanceMatrix=$.instanceMatrix,ot.boundingSphere=$.boundingSphere,ot.renderOrder=1,R.lm||A.push(ot)}}if(R.nc){let ye=ne(Int16Array,R.nc*6),_e=ne(Int8Array,R.nc*3),Ce=new Map;for(let Ue=0;Ue<R.nc;Ue++){let Xe=Math.floor(ye[Ue*6]*Fn/oe)+":"+Math.floor(ye[Ue*6+2]*Fn/oe),it=Ce.get(Xe);it||Ce.set(Xe,it=[]),it.push(Ue)}for(let Ue of Ce.values()){let Xe=[],it=[],We=[];for(let $ of Ue){let[Bt,an,ot,Et,Ot,sn]=[0,1,2,3,4,5].map(ie=>ye[$*6+ie]*Fn),yn=_e[$*3]/127,Qn=_e[$*3+1]/127,Fi=Math.min(_e[$*3+2]/127,.34),di=.18+.55*Math.min(_e[$*3+2]/127,.6),_n=.006,N=Xe.length/3;Xe.push(Bt,an+_n,ot,Et,Ot+_n,sn,Et+yn*di,Ot+_n,sn+Qn*di,Bt+yn*di,an+_n,ot+Qn*di,Bt+yn*_n,an,ot+Qn*_n,Et+yn*_n,Ot,sn+Qn*_n,Et+yn*_n,Ot+Fi,sn+Qn*_n,Bt+yn*_n,an+Fi,ot+Qn*_n),it.push(1,1,0,0,.8,.8,0,0),We.push(N,N+1,N+2,N,N+2,N+3,N+4,N+5,N+6,N+4,N+6,N+7)}let st=new pt;st.setAttribute("position",new Ge(Xe,3)),st.setAttribute("s",new Ge(it,1)),st.setIndex(We);let ut=new je(st,p);ut.renderOrder=1,A.push(ut)}}i.add(...A),O=new Map;for(let ye=0;ye<R.nf;ye++){he(ye);let _e=Math.min(Y[0].x,Y[1].x,Y[2].x),Ce=Math.max(Y[0].x,Y[1].x,Y[2].x),Ue=Math.min(Y[0].z,Y[1].z,Y[2].z),Xe=Math.max(Y[0].z,Y[1].z,Y[2].z);if(!(Math.min(Y[0].y,Y[1].y,Y[2].y)>24))for(let it=Math.floor(_e/qo);it<=Math.floor(Ce/qo);it++)for(let We=Math.floor(Ue/qo);We<=Math.floor(Xe/qo);We++){let st=(it+200)*1e3+We+400,ut=O.get(st);ut||O.set(st,ut=[]),ut.push(ye)}}I=k},place(E){B=E.FX-.25,C=E.FZ-.25,s.half_.value.set(E.FX,E.FZ),s.vmax.value=E.vmax,s.cieloq.value=E.cieloq??.3;let b=(Z,se,fe)=>{let ge=0;for(let[be,oe]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])K(Z+be,se+oe,fe)>fe-.8&&ge++;return ge>=3},w=(Z,se,fe)=>{let ge=1e9,be=O.get(X(Z,se));if(be)for(let oe of be){he(oe);let[Ae,Pe,ye]=Y,_e=(Pe.z-ye.z)*(Ae.x-ye.x)+(ye.x-Pe.x)*(Ae.z-ye.z);if(Math.abs(_e)<1e-6)continue;let Ce=((Pe.z-ye.z)*(Z-ye.x)+(ye.x-Pe.x)*(se-ye.z))/_e,Ue=((ye.z-Ae.z)*(Z-ye.x)+(Ae.x-ye.x)*(se-ye.z))/_e;if(Ce<0||Ue<0||Ce+Ue>1)continue;let Xe=Ce*Ae.y+Ue*Pe.y+(1-Ce-Ue)*ye.y;Xe>fe&&Xe<ge&&(ge=Xe)}return ge},k=new U,ae=new U,H=(Z,se,fe,ge,be,oe)=>{k.set(Z,se,fe),ae.set(ge-Z,be-se,oe-fe);let Ae=ae.length();ae.divideScalar(Ae);let Pe=new Set;for(let ye=0;ye<Ae;ye+=.45){let _e=O.get(X(Z+ae.x*ye,fe+ae.z*ye));if(_e)for(let Ce of _e){if(Pe.has(Ce))continue;Pe.add(Ce),he(Ce),ce.origin.copy(k),ce.direction.copy(ae);let Ue=ce.intersectTriangle(Y[0],Y[1],Y[2],!1,ee);if(Ue&&Ue.distanceTo(k)<Ae-.3)return!1}}return!0},S=[];for(let Z=0;Z<48;Z++){let se=Z/48*6.2832,fe=Math.sin(se),ge=Math.cos(se);for(let be=5;be<66;be+=.4){let oe=fe*be,Ae=sr+ge*be;if(Math.abs(oe)<B+.8&&Math.abs(Ae-sr)<C+.8)continue;let Pe=K(oe,Ae,30,0);for(let ye=0;ye<8&&Pe>-1;ye++){if(Pe<(E.vista?.[1]??20)&&(!E.vista||Math.abs(oe)<E.vista[0]&&Math.abs(Ae-sr)<E.vista[2])&&(!_||[0,1,-1].some(_e=>[0,1,-1].some(Ce=>_.get(X(oe+_e,Ae+Ce))?.some(Ue=>Math.abs(Ue-Pe)<.75))))&&w(oe,Ae,Pe+.25)>Pe+2&&b(oe,Ae,Pe)&&H(oe,Pe+Sc,Ae,0,1.2,sr)&&H(oe,Pe+Sc,Ae,2.5,1.2,sr+5)&&H(oe,Pe+Sc,Ae,-2.5,1.2,sr-5)){S.push({p:[oe,Pe,Ae],w:se,r:be});break}Pe=K(oe,Ae,Pe-.9,0)}}}let R=Z=>Math.abs(Math.sin(Z.w)),j=(Z,se)=>{let fe=S.filter(ge=>ge.p[1]>.9&&!ne.some(be=>Math.hypot(be.p[0]-ge.p[0],be.p[2]-ge.p[2])<4)).sort((ge,be)=>se(be)-se(ge));fe.length&&ne.push({name:Z,p:fe[0].p})},ne=[{name:"Campo",p:[0,0,sr+6]}];j("Tribuna",Z=>R(Z)*8-Math.abs(Z.p[1]-3.2)),j("In alto",Z=>Z.p[1]+R(Z)*1.5-Math.abs(Z.p[2]-sr)*.12),j("Curva",Z=>-R(Z)*8+Math.min(Z.p[1],6)*.4),j("Di fronte",Z=>Z.p[0]*-Math.sign(ne[1]?.p[0]||1)*.3-Math.abs(Z.p[1]-4)),pe.spots=ne,pe.count=S.length},jump(){if(!G){if(D&&!L(Q.y+1.1)){Q.copy(D),T=Q.y;return}G=!0,F=4.9}},vede(E,b){if(!O)return!0;ce.origin.copy(E),ce.direction.set(b[0]-E.x,b[1]-E.y,b[2]-E.z);let w=ce.direction.length();ce.direction.divideScalar(w);let k=new Set;for(let ae=0;ae<w-.6;ae+=.45){let H=O.get(X(E.x+ce.direction.x*ae,E.z+ce.direction.z*ae));if(H)for(let S of H){if(k.has(S))continue;k.add(S),he(S);let R=ce.intersectTriangle(Y[0],Y[1],Y[2],!1,ee);if(R&&R.distanceTo(E)<w-.6)return!1}}return!0},metti(E,b,w){G=!1,Q.copy(E),T=E.y,pe.yaw=b,pe.pitch=w},go(E){G=!1,D=null;let b=pe.spots[E];if(!b)return;Q.set(b.p[0],b.p[1],b.p[2]);let w=-Q.x,k=sr-Q.z;pe.yaw=E?Math.atan2(-w,-k):0,pe.pitch=E?-Math.atan2(Q.y+Sc-.5,Math.hypot(w,k))*.75:.06,T=Q.y},update(E,b,w,k){f.ora.value=(f.ora.value+E)%3600;let ae=Math.hypot(b,w),H=(k?5.2:2.7)*Math.min(1,ae),S=0;if(ae>.05){let j=Math.sin(pe.yaw),ne=Math.cos(pe.yaw),Z=(b*ne-w*j)/ae,se=(-b*j-w*ne)/ae,fe=H*E;for(let[ge,be]of[[Z,se],[Z,0],[0,se]]){let oe=Q.x+ge*fe,Ae=Q.z+be*fe;if(Math.hypot(ge,be)<.05||ue(Q.x,Q.z,oe,Ae,Q.y))continue;let Pe=K(oe,Ae,Q.y);if(!(G?Pe<-1e8:Pe<Q.y-.75)){Q.set(oe,G?Q.y:Pe,Ae),S=fe*Math.hypot(ge,be);break}}}let R=!1;if(G){F-=10*E,Q.y+=F*E;let j=K(Q.x,Q.z,Q.y,.35);F<0&&j>-1e8&&Q.y<=j?(Q.y=j,G=!1,R=!0):Q.y<-3&&(G=!1,D&&Q.copy(D)),T=Q.y,S=0}else S&&L(Q.y)>=5&&(D??=new U).copy(Q);return R&&(pe.atterrato=!0),T+=(Q.y-T)*(1-Math.exp(-E*11)),pe.bob+=S,S},eye(E){return E.set(Q.x,T+Sc+Math.sin(pe.bob*4.6)*.012,Q.z)}};function L(E){let b=0;for(let w=0;w<8;w++){let k=w*.7854,ae=Q.x+Math.sin(k)*.3,H=Q.z+Math.cos(k)*.3;!ue(Q.x,Q.z,ae,H,E)&&K(ae,H,E)>-1e8&&b++}return b}let T=0,F=0,G=!1,D=null;return pe}var Ng=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],u_=Object.fromEntries(Ng.map(n=>[n,fetch(`./snd/${n}.wav?v=82`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Re=null,Ui,Ec,jo,Bg={},wc=0,Tc=null,Wu=null,Og=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function kg(n){let e=Re.sampleRate,t=n?Og(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Re.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[c,l,h,u,d]=n,p=2*(l-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let x=Math.round((v/343+a*g*6e-4)*e),y=f*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),P=0;for(let A=0;A<M&&x+A<i;A++)P+=(Math.random()*2-1-P)*Math.max(.12,.6-v*.004),s[x+A]+=P*y*(1-A/M)};d||m(2*(l-1.7),1.5,0),m(c*.94,d?.9:1.1,-1),m(c*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(c*1.35,.5,.6):(m(2*c,.45,1),m(2*Math.hypot(c/2,l),.7,-.6))}return r}var Li=null,$o=null,Cc=!0,Qp=.8,Ja=null,Yo=null,Zo=!1;var qu=!1,Ac=()=>Cc&&qu&&!Zo&&!Li?.1:0,Hu=(n,e=.1)=>{jo?.gain.setTargetAtTime(n,Re.currentTime,e);let t=Cc&&qu&&!Zo&&Li;$o?.brezza.gain.setTargetAtTime(t?Li==="mare"?.03:.045:0,Re.currentTime,e),$o?.mare.gain.setTargetAtTime(t&&Li==="mare"?.58:0,Re.currentTime,e),$o?.cicale.gain.setTargetAtTime(t&&Li==="brezza"?1:0,Re.currentTime,e)};function Vg(){let n=Re.sampleRate*9,e=Re.createBuffer(2,n,Re.sampleRate);for(let c=0;c<2;c++){let l=e.getChannelData(c),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,l[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;l[u]=l[u]*d+l[n-4e3+u]*(1-d)}}let t=(c,l)=>{let h=Re.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Re.sampleRate,h.playbackRate.value=c,h.start(0,Math.random()*6),h},i=(c,l,h)=>{let u=Re.createOscillator(),d=Re.createGain();u.frequency.value=l,d.gain.value=h,u.connect(d).connect(c),u.start()},r=Re.createGain(),a=Re.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Ja);let s=Re.createGain();s.gain.value=0,s.connect(Ja),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([c,l,h,u])=>{let d=Re.createGain(),p=Re.createBiquadFilter(),m=Re.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let O=0;O<v;O++){let _=O/(v-1),I=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[O]=l*Math.max(0,I)+.004,g[O]=h*(.55+.9*I)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let x=Math.ceil(c*Re.sampleRate),y=Re.createBuffer(1,x,Re.sampleRate),M=y.getChannelData(0),P=0;for(let O=0;O<x;O++){let _=O/x*(v-1),I=Math.min(v-2,_|0),B=f[I]+(f[I+1]-f[I])*(_-I),C=Math.min(.6,g[I]/Re.sampleRate*6.28);P+=(Math.random()*2-1-P)*C,M[O]=P*B*3.2}let A=Re.createBufferSource();A.buffer=y,A.loop=!0,d.gain.value=1,p.frequency.value=5200,A.connect(p).connect(d).connect(m).connect(s),A.start(0,Math.random()*c)});{let l=Math.ceil(6.7*Re.sampleRate),h=Re.createBuffer(1,l,Re.sampleRate),u=h.getChannelData(0),d=Re.createStereoPanner(),p=0,m=0,v=0,f=0;for(let x=0;x<l;x++)f--<=0&&(f=Math.round(Re.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[x]=(p-m)*v*.045*Math.min(1,x/3e3,(l-x)/3e3);let g=Re.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Re.createGain();return o.gain.value=0,o.connect(Ja),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([c,l,h,u])=>{let d=Math.ceil(c*Re.sampleRate),p=Re.createBuffer(1,d,Re.sampleRate),m=p.getChannelData(0),v=0;for(let M=0;M<d;M++){let P=M/Re.sampleRate,A=M/d,O=Math.sin(Math.PI*Math.min(1,A*1.25))**.6*(A<.8?1:0);v+=h*(1+.03*Math.sin(P*2.1))/Re.sampleRate;let _=v%1;m[M]=(Math.random()*2-1)*Math.exp(-_*4.2)*O*(.8+.2*Math.sin(P*5.3))}let f=Re.createBufferSource(),g=Re.createBiquadFilter(),x=Re.createGain(),y=Re.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=l,g.Q.value=5,x.gain.value=.02,y.pan.value=u,f.connect(g).connect(x).connect(y).connect(o),f.start(0,Math.random()*c)}),{brezza:r,mare:s,cicale:o}}var Lt={get on(){return Cc},set on(n){Cc=n,Hu(Ac())},set sand(n){Li=n||null,!(!Re||!Ui)&&(Li&&!$o&&($o=Vg()),Li&&Xu(["sabbia"]),Hu(Ac()))},get sand(){return Li},get room(){return jo?jo.gain.value:null},get state(){return Re?.state},set live(n){qu=n,Re&&(n&&Re.resume().catch(()=>{}),Hu(Ac(),n?.4:.18))},sleep(){Re?.suspend()},get vol(){return Qp},set vol(n){Qp=n,Ja?.gain.setTargetAtTime(n/.8,Re.currentTime,.03)},set space(n){Tc=n,wc=n?n[4]?n[5]??.7:.5:0,!(!Re||!Yo)&&(Wu.buffer=kg(n),Zo||Yo.gain.setTargetAtTime(wc,Re.currentTime,.1))},get space(){return Tc&&{size:Tc,rt:Og(Tc)}},set zone(n){Zo!==n&&(Zo=n,!(!Re||!Ui)&&(Hu(Ac(),n?.5:.25),Yo.gain.setTargetAtTime(n?Math.max(.55,wc*1.35):wc,Re.currentTime,.2)))}},d_=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Re?qu&&Re.state!=="running"&&Re.resume().catch(()=>{}):ks()},{capture:!0,passive:!0});function ks(){d_();try{Re=Re||new AudioContext,Re.resume().catch(()=>{})}catch{return}if(Ui)return;let n=Re.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Ja=Re.createGain(),Ja.gain.value=Qp/.8,n.connect(Ja).connect(Re.destination),Ui=Re.createGain(),Ui.connect(n),Ec=Re.createBuffer(1,Re.sampleRate,Re.sampleRate);let e=Ec.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Wu=Re.createConvolver(),Wu.buffer=kg(Tc),Yo=Re.createGain(),Yo.gain.value=Zo?.55:wc,Ui.connect(Yo).connect(Wu).connect(n),Li&&($o=Vg(),Xu(["sabbia"]));for(let t of Ng)u_[t].then(i=>i&&Re.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Bg[t]=i,t==="room")){let r=Re.createBufferSource();jo=Re.createGain(),jo.gain.value=Ac(),r.buffer=i,r.loop=!0,r.connect(jo).connect(Ja),r.start()}}).catch(()=>{})}var Xr=()=>Re&&Ui&&Cc,Gg={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},Hg={},Zp=new Set,zg=null;function Xu(n){if(Re){for(let e of n)if(!Zp.has(e)){Zp.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=82`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Re.decodeAudioData(i)).then(i=>(Hg[e]??=[]).push(i)).catch(()=>Zp.delete(e))}}}function p_(n,e){let t=n==="tappeto",i=t?"pietra":n,r=Hg[i];if(!r?.length){Xu([i]);return}let a=r[Math.random()*r.length|0];a===zg&&(a=r[(r.indexOf(a)+1)%r.length]),zg=a;let s=Re.createBufferSource(),o=Re.createGain(),c=Re.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*Gg[i]*(.85+Math.random()*.3)*(t?.7:1),c.pan.value=(Math.random()-.5)*.44;let l=s.connect(o);if(t){let h=Re.createBiquadFilter();h.type="lowpass",h.frequency.value=900,l=l.connect(h)}l.connect(c).connect(Ui),s.start()}var Kp={},f_=n=>{let e=Bg[n];if(!e||!Li)return e;if(Kp[n])return Kp[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let l=0;l+r<Math.min(i.length,t*.3);l+=r){let h=0;for(let u=0;u<r;u++)h+=i[l+u]*i[l+u];h>s&&(s=h,a=l)}let o=Math.min(i.length,a+Math.round(t*.42)),c=Re.createBuffer(e.numberOfChannels,o,t);for(let l=0;l<e.numberOfChannels;l++){let h=e.getChannelData(l),u=c.getChannelData(l),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return Kp[n]=c};function m_(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createBiquadFilter(),c=Re.createGain(),l=Re.createStereoPanner();a.buffer=Ec,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,l.pan.value=i,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)c.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(c).connect(l).connect(Ui),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function Os(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=f_(n);if(!s)return!1;let o=Re.createBufferSource(),c=Re.createGain(),l=Re.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),c.gain.value=e*(.92+Math.random()*.16),l.pan.value=i;let h=o.connect(c);if(r){let u=Re.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(l).connect(Ui),o.start(),!0}function Xo(n,e,t,i){let r=Re.currentTime,a=Re.createOscillator(),s=Re.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ui),a.start(r),a.stop(r+i+.05)}function Jp(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createGain();a.buffer=Ec,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ui),a.start(r),a.stop(r+i+.1)}function Fg(n){let e=Re.currentTime,t=Re.createBufferSource(),i=Re.createBiquadFilter(),r=Re.createGain();t.buffer=Ec,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ui),t.start(e),t.stop(e+.5)}var Gt={hit(n,e,t){if(!Xr())return;if(!t){Os(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(Li?.86:1),{cut:Li?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),c=s-o,l=n==="spike"?.95+.07*e:1;if(!r)Os("set",.55+.35*e);else{let u=.97+Math.random()*.06;c<.98&&Os(i[o],.84*Math.cos(c*Math.PI/2),{rate:l*u,fix:1}),c>.02&&Os(i[o+1],.84*Math.sin(c*Math.PI/2),{rate:l*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Xo(120,38,.42*h*h,.12+.16*h):n==="dig"&&Xo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Fg((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Xr()&&Li){Xo(90,42,.34*n,.1),m_(.2*n,1500,.16,0);return}Xr()&&Os("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Xr()){if(Li&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){p_(t,n*(e?1:.34));return}Xo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Os("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Xu(Object.keys(Gg))},note(n,e=.07){if(!Xr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Re.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,c])=>{let l=Re.createOscillator(),h=Re.createGain();l.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+c),l.connect(h).connect(Ui),l.start(a),l.stop(a+c+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Xr()&&(Xo(62,40,.3,.16),setTimeout(()=>Xr()&&Xo(54,38,.2,.16),190))},net(n){Xr()&&(Jp(1400,380,.3*n,.05),Fg(.26*n),Os("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Xr()&&Jp(500,1200,.12,.12)},rush(n){Xr()&&Jp(260,1500,.17,n)}};var Pi={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},es=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],g_={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Wg={A:"Attacco",E:"Alzata",D:"Difesa"},tf=6,Qt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Wg[n]} positiva al ${e}% (min. ${t})`,v:i=>Qa(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Qa(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Qa(t,"A")>=e?jg(t,"A"):0,n})},mn=[{name:"Under 17",goals:[Qt.rally(6),Qt.att(3),Qt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Qt.rally(12),Qt.shot("roll",2,"roll shot"),Qt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Qt.rally(15),Qt.shot("topspin",3,"topspin"),Qt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Qt.shot("cut",3,"diagonali strette"),Qt.combo("Cambio di ritmo",2),Qt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Qt.zone(1),Qt.combo("Repertorio completo",1),Qt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Qt.hard(5,48),Qt.combo("Giro perfetto",3),Qt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Qt.zone(12),Qt.eff(60,10),Qt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Qt.combo("Contrattacco",5),Qt.rally(50),Qt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Qt.zone(24),Qt.hard(10,56),Qt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],qg=n=>n/(mn.length-1);function Xg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Qa=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),jg=(n,e)=>{let t=Qa(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},ef=()=>({"#":0,"+":0,"-":0,"=":0}),$u=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:es[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:ef(),E:ef(),D:ef()},prev:null}),Rc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function $g(n,e){let t=Rc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=g_[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Pi[e.shot],o=n.last.slice(-4),c=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=c?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=c,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Pi[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=tf&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Rc(n),i}function Yg(n){n.kills++;let e=Rc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Zg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Kg(n){let e=["A","E","D"].reduce((l,h)=>l+Qa(n,h),0),t=["A","E","D"].reduce((l,h)=>l+n.tot[h]["#"],0),i=["A","E","D"].reduce((l,h)=>l+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((l,h)=>l+h,0)/12),o=Math.min(1,e/12),c=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(c*2)/2,rows:["A","E","D"].map(l=>({s:l,name:Wg[l],n:Qa(n,l),h:n.tot[l]["#"],pos:Qa(n,l)?Math.round(100*(n.tot[l]["#"]+n.tot[l]["+"])/Qa(n,l)):0,err:n.tot[l]["="],eff:jg(n,l)}))}}var nf=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",ju=n=>n>=100?3:n>=30?2:n>=8?1:0,Jg=[8,30,100],Qg="vp-carriera",v_=()=>({cat:0,sel:0,goals:mn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"}),Ko=typeof location<"u"&&new URLSearchParams(location.search).get("showcase")==="1";function ev(){let n=v_();if(Ko)return n;try{let e=JSON.parse(localStorage.getItem(Qg)||"null");e?n={...n,...e,goals:mn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function xa(n){if(!Ko)try{localStorage.setItem(Qg,JSON.stringify(n))}catch{}}function tv(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};mn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=ju(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],ju(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<mn.length-1&&(n.cat++,n.sel=n.cat,t.promo=mn[n.cat].name),xa(n),t}var oi={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var x_="MIA!";var rf="sites.smartlabdesign.it/mia",re=n=>document.getElementById(n),Gi=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Vs=(n,e,t)=>Math.max(e,Math.min(t,n)),Gs={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},nv={"#":"g","+":"p","-":"m","=":"e"},li=matchMedia("(pointer:coarse)").matches,iv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',rv={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},y_=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],av=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Hs=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&y_.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),sv=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"},{id:"riviera",name:"MIA! Riviera",sub:"Beach, dieci pannelli"},{id:"adria",name:"MIA! Adria",sub:"Beach, a girandola"},{id:"tramonto",name:"MIA! Tramonto",sub:"Beach, diciotto pannelli"}].map(n=>({...n,img:n.id+".webp",on:1})),__=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function ov({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:c,duel:l}){let h=re("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,x=0,y="",M=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};M(),addEventListener("resize",M);function P(N,ie,xe,de,we=0){u.strokeStyle=xe;for(let[Ie,Ee]of we?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=de*(Ie===1?1:Ee*we),u.lineWidth=ie*Ie,u.beginPath(),u.arc(0,0,N,0,6.2832),u.stroke();u.globalAlpha=1}let A=0;function O(N,ie){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let xe=!1,de=f*.5;if(N){xe=!0,h.style.transform=`translate(${N.x-f*2}px,${N.y-f*2}px)`,u.translate(f*2,f*2);let we=N.left,Ie=Math.abs(we)<=N.win,Ee=Ie?1:we>0?Vs(1-(we-N.win)/.34,0,1)**1.6*.75:0,Ke=!Ie&&we<0,Yt=(z,le,me)=>Math.round(z+(le-z)*me),Nt=Ke?Gs["-"]:`rgb(${Yt(255,61,Ee)},255,${Yt(255,160,Ee)})`,ei=1+Math.max(0,we)*2.2-(we<0?Math.min(.12,-we):0);if(Ie){let z=1-Math.abs(we)/N.win*.45,le=u.createRadialGradient(0,0,0,0,0,de*1.7);le.addColorStop(0,"rgba(61,255,160,0)"),le.addColorStop(.4,`rgba(61,255,160,${.05*z})`),le.addColorStop(.6,`rgba(61,255,160,${.38*z})`),le.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=le,u.beginPath(),u.arc(0,0,de*1.7,0,6.2832),u.fill()}P(de,Ie?5:2,Ie?Gs["#"]:"#fff",Ie?1:.62,Ie?1:.35),u.strokeStyle=Ie?Gs["#"]:"#fff",u.lineWidth=Ie?6:3,u.lineCap="round";let Mn=Ie?de*1.17:de*1.3-de*.1*Ee;u.globalAlpha=Ie?1:.35+.5*Ee;for(let z=0;z<4;z++){let le=z*1.5708+.7854;u.beginPath(),u.arc(0,0,Mn,le-.2,le+.2),u.stroke()}u.globalAlpha=1,(ei>1.01||Ke)&&P(de*ei,2.5+4*Ee,Nt,Vs((.8-we)*5,0,1),.5+.5*Ee),Ie&&(xe="go")}if(g){g.t+=ie;let we=g.t/.42;we>=1?g=null:N||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),xe=!0,P(de*(1+.75*(1-(1-we)**3)),7*(1-we)+1,g.c,(1-we)**1.5,g.g))}h.style.opacity=xe?1:0,A+=((xe==="go"?1:0)-A)*(1-Math.exp(-ie*(xe==="go"?40:7))),re("edge").style.opacity=A*.85,document.body.classList.toggle("now",xe==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-ie*11)),Math.abs(v-m)<3&&(m=v),re("pts").textContent=Gi(m)),x>0&&!ce&&(x-=ie)<=0&&re("judge").classList.remove("on")}let _=(N,ie)=>{N.classList.remove(ie),N.offsetWidth,N.classList.add(ie)};function I(){let N=Rc(p);re("mult").textContent="\xD7"+N,re("mult").className=N>1?"up":"",re("rally").textContent=p.rally,re("left").innerHTML=[0,1,2].map(we=>`<i class="${we<p.balls?"":"off"}">${iv}</i>`).join(""),re("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),re("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/tf));let ie=mn[p.cat].goals,xe=ie.findIndex((we,Ie)=>!n.goals[p.cat][Ie]&&we.v(p)<we.n),de=ie[xe];re("goal").hidden=!de,de&&(re("gname").textContent=de.t,re("gbar").style.transform=`scaleX(${Vs(de.v(p)/de.n,0,1)})`)}function B(N){let ie=re("strip"),xe=document.createElement("b");for(xe.className=nv[N[1]]+" in",xe.textContent=N,ie.append(xe);ie.children.length>(innerWidth<600?8:14);)ie.firstChild.remove()}let C=document.title,V=N=>N==="Avversario"?"Il tuo avversario":N,W=0;function X(N,ie){let xe=re("dpres");xe.hidden=!1,[N.seat,1-N.seat].forEach((de,we)=>{let Ie=xe.children[we],Ee=N.on[de],Ke=Ee&&N.ready[de];Ie.className=Ke?"ok":Ee?"on":"",Ie.children[1].textContent=ie[we],Ie.children[2].textContent=Ke?de?"Ha accettato":"Pronto":Ee?we?de?"Sta per accettare":"Fuori dalla pagina":de?"Tocca a te":"Ti preparo il campo":de?"Non ancora arrivato":"Fuori dalla pagina"})}let Y=[],J=["Tu","Avversario"],ce="",ee=null,he=N=>[Hs.find(ie=>ie.id===N.place)?.name,es[N.mode].name.toLowerCase(),N.tre?"tre tocchi":"un tocco a testa"].join(", ");function te(){let{mine:N,his:ie,names:xe}=ee,de=(Ee,Ke)=>{let Yt=Ee?+Ke(Ee):NaN;return Number.isFinite(Yt)?Gi(Math.max(0,Math.min(999,Yt))):"\u2013"},we=[["Attacchi perfetti",Ee=>Ee.tot?.A?.["#"]],["Alzate perfette",Ee=>Ee.tot?.E?.["#"]],["Difese perfette",Ee=>Ee.tot?.D?.["#"]],["Errori",Ee=>(Ee.tot?.A?.["="]||0)+(Ee.tot?.E?.["="]||0)+(Ee.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Ee=>Ee.top]];re("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+we.map(([Ee,Ke])=>`<tr><th>${Ee}</th><td>${de(N,Ke)}</td><td>${de(ie,Ke)}</td></tr>`).join("");let Ie=re("erows").querySelectorAll("tr:first-child th");Ie[1].textContent=xe[0],Ie[2].textContent=xe[1]}function q(){re("dmodi").innerHTML=es.map((ie,xe)=>`<button data-v="${xe}" aria-pressed="${n.mode===xe}">${ie.name}</button>`).join(""),re("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([ie,xe,de])=>`<button data-v="${ie}" aria-pressed="${String(+!!n.tre)===ie}"><b>${xe}</b><small>${de}</small></button>`).join(""),re("dv").textContent=`Si gioca in ${Hs.find(ie=>ie.id===n.place)?.name}, con ${sv.find(ie=>ie.id===n.ball)?.name}`;let N=(ie,xe)=>ie.parentNode.querySelectorAll("button").forEach(de=>de.setAttribute("aria-pressed",de===ie));re("dmodi").querySelectorAll("button").forEach(ie=>ie.onclick=async()=>{N(ie),await o("mode",+ie.dataset.v),re("modes").querySelectorAll("button").forEach(xe=>xe.setAttribute("aria-pressed",+xe.dataset.id===n.mode)),l.change()}),re("dtocchi").querySelectorAll("button").forEach(ie=>ie.onclick=()=>{N(ie),n.tre=ie.dataset.v==="1",l.change()})}let K="";async function ue(){if(li&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:K});return}catch(N){if(N.name==="AbortError")return}try{await navigator.clipboard.writeText(K),re("dok").textContent="Link copiato"}catch{re("dlink").select()}}re("davv").onclick=async()=>{let N="";try{N=await Notification.requestPermission()}catch{}re("davv").hidden=!0,N==="granted"&&(re("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},re("duel").onclick=()=>Q.duel({}),re("dx").onclick=()=>l.leave(),re("dnome").oninput=N=>{n.nome=N.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},re("dok").onclick=()=>{let N=re("sfida"),ie=N.dataset.st;if(ie==="arriva")N.dataset.st="pronto",re("dok").disabled=!0,re("dok").textContent="Preparo il campo\u2026",l.accept();else if(ie==="scegli"){if(!l.can){re("dn").textContent="Le sfide funzionano dal sito: "+rf;return}N.dataset.st="attesa",K=l.open({}),re("dlink").value=K,re("dt").textContent="Invito pronto",re("dok").textContent=li&&navigator.share?"Manda l'invito":"Copia il link",re("dn").textContent="Preparo la stanza\u2026",re("davv").hidden=li||window.Notification?.permission!=="default"}else ie==="attesa"&&ue()};let Q={play(N){di(),document.body.classList.remove("vs"),p=N,m=v=0,re("pts").textContent="0",re("strip").innerHTML="",re("rcat").textContent=mn[N.cat].name,Y=mn[N.cat].goals.map((ie,xe)=>!!n.goals[N.cat][xe]),document.body.className="play"+(N.vs?" vs":"")+(li&&n.runs<3?" guide":""),Q.clear(),I()},cue(N,ie=""){y!==N+ie&&(y=N+ie,re("act").innerHTML=N?`${N}${ie?` <span>${ie}</span>`:""}`:"")},clear(){re("judge").classList.remove("on"),x=0},say(N,ie,xe,de=1.15){let we=re("judge");we.style.setProperty("--c",Gs[N]||"#fff"),we.innerHTML=`<strong>${ie}</strong><small>${xe}</small>`,_(we,"on"),x=de},touch(N,ie,xe){xe.skill==="A"&&document.body.classList.remove("guide"),I(),B(xe.skill+xe.grade),v=N.pts,_(re("pts"),"hit");let de=xe.skill==="A"?Pi[xe.shot].name:{E:"Alzata",D:"Difesa"}[xe.skill],we=xe.clean?"pulita":xe.grade==="#"?"perfetta":xe.grade==="+"?xe.early?"in anticipo":"in ritardo":xe.early?"troppo presto":"troppo tardi",Ie=ie.zoneOn?"In trance":ie.tags.at(-1);Q.say(xe.grade,Ie&&!ie.zoneOn?Ie:`${de} ${xe.grade}`,`+${Gi(ie.pts)}${xe.kmh?` \xB7 ${xe.kmh} km/h`:""}${ie.same&&!Ie?" \xB7 colpo gi\xE0 letto":xe.grade==="#"?xe.clean?" \xB7 palla pulita":"":` \xB7 ${we}`}`,Ie?1.6:1.1),g={t:0,x:parseFloat(Q.x||innerWidth/2),y:parseFloat(Q.y||innerHeight/2),c:Gs[xe.grade],g:xe.grade==="#"?1:.4},ie.zoneOn&&(re("zt").textContent="In trance",_(re("zt"),"on")),document.body.classList.toggle("zone",!!N.zone),mn[N.cat].goals.forEach((Ee,Ke)=>{!Y[Ke]&&Ee.v(N)>=Ee.n&&!Ee.t.includes("%")&&(Y[Ke]=!0,re("toast").innerHTML=`<b>Obiettivo centrato</b> ${Ee.t}`,_(re("toast"),"on"))})},point(N,ie){I(),v=N.pts,_(re("pts"),"hit"),Q.say("#","Punto!",ie.back?`+${Gi(ie.pts)} \xB7 pallone recuperato`:N.balls<3?`+${Gi(ie.pts)} \xB7 ${ie.left===1?"ancora uno":"ancora "+ie.left} e recuperi un pallone`:`+${Gi(ie.pts)}`,1.9)},tape(){Q.say("-","Nastro!","la palla rallenta",.9)},miss(N){Q.say("=",N,"")},ground(N){I(),document.body.classList.remove("zone");let ie=N.code.at(-1);B(ie),Q.say("=",re("judge").querySelector("strong")?.textContent||"Palla a terra",N.balls?`Palla a terra \xB7 ${N.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(N,ie,xe){document.body.className="visit"+(li?" tch":""),re("spots").innerHTML=N.map((de,we)=>`<button data-i="${we}">${de}</button>`).join("")+(li?'<button id="vjump">Salta</button>':"")+'<button id="vout">Esci</button>',li&&(re("vjump").onclick=de=>{xe(),de.currentTarget.blur()}),re("vout").onclick=i,re("spots").querySelectorAll("[data-i]").forEach(de=>de.onclick=()=>{ie(+de.dataset.i),de.blur()}),re("vhelp").textContent=li?"Pollice sinistro per camminare, destro per guardare, Salta per scavalcare":"WASD per camminare, trascina per guardare, Maiusc per correre, Spazio per saltare, Esc per uscire",re("vname").textContent=Hs.find(de=>de.id===n.place)?.name||""},at(N,ie){Q.x=N,Q.y=ie},marker:O,stick(N,ie){let xe=re("stick");if(xe.style.opacity=N?1:0,!N)return;xe.style.transform=`translate(${N[0]}px,${N[1]}px)`;let de=ie[0]-N[0],we=ie[1]-N[1],Ie=Math.max(1,Math.hypot(de,we)/44);xe.firstElementChild.style.transform=`translate(${de/Ie}px,${we/Ie}px)`},end(N,ie){L(N,ie)},panel:()=>!re("sfida").hidden,titolo(N){document.title=N?`(1) ${N} \xB7 MIA!`:C},notifica(N,ie){try{if(window.Notification?.permission==="granted"){let xe=new Notification(N,{body:ie,icon:"favicon-64.png",tag:"mia-sfida"});xe.onclick=()=>{window.focus(),xe.close()}}}catch{}},contro(N,ie,xe){clearInterval(W);let de=re("contro");if(!N){de.hidden=!0;return}re("c1").textContent=N[0],re("c2").textContent=N[1],re("c3").textContent=he(ie),de.hidden=!1;let we=3,Ie=()=>{we>0?(re("c4").textContent=we,_(re("c4"),"on"),xe(we),we--):(clearInterval(W),de.hidden=!0,xe(0))};Ie(),W=setInterval(Ie,1e3)},hold(N){ce=N,re("attesa").textContent=N,re("attesa").hidden=!N},note(N){re("toast").textContent=N,_(re("toast"),"on")},score(N){let ie=N.seat,xe=1-ie;[[ie,"sa"],[xe,"sb"]].forEach(([de,we])=>{let Ie=re(we),Ee=Ie.children[1];Ie.classList.toggle("bt",N.serve===de),Ee.textContent!==String(N.score[de])&&(Ee.textContent=N.score[de],_(Ee,"hit"))}),re("sn").textContent=J[0],re("so").textContent=J[1],re("vsb").setAttribute("aria-label",`${J[0]} ${N.score[ie]}, ${J[1]} ${N.score[xe]}`)},tap(N,ie){document.body.classList.remove("guide"),re("rally").textContent=N.rally;let xe=ie.skill==="A"?Pi[ie.shot].name:{E:"Alzata",D:"Difesa"}[ie.skill],de=ie.grade==="#"?ie.clean?"pulita":"perfetta":ie.grade==="+"?ie.early?"in anticipo":"in ritardo":ie.early?"troppo presto":"troppo tardi";Q.say(ie.grade,`${xe} ${ie.grade}`,(ie.kmh?`${ie.kmh} km/h \xB7 `:"")+de,1),g={t:0,x:parseFloat(Q.x||innerWidth/2),y:parseFloat(Q.y||innerHeight/2),c:Gs[ie.grade],g:ie.grade==="#"?1:.4}},duel(N){let ie=re("sfida");if(!N){ie.hidden=!0;return}ie.hidden=!1,ie.dataset.st=N.dead?"no":N.guest?"arriva":"scegli",re("dt").textContent=N.dead?"Niente sfida":N.guest?"Sei stato sfidato":"Sfida un amico",re("dn").textContent=N.dead||(N.guest?"Cerco la sfida\u2026":""),re("dnome").value=n.nome||"",re("dpres").hidden=!0,re("davv").hidden=!0,re("dok").disabled=!1,re("dok").textContent=N.guest?"Accetta la sfida":"Crea l'invito",N.guest&&!N.dead&&(re("dok").disabled=!0,l.open(N)),q()},duelNote(N){re("dn").textContent=N},duelRoom(N,ie,xe){J=ie;let de=re("sfida");if(de.hidden)return;X(N,ie);let we=N.on[1-N.seat],Ie=de.dataset.st,Ee=N.cfg;xe?(we?re("dn").textContent=Ie==="pronto"?N.ready[1-N.seat]?"Si comincia":`Hai accettato. ${ie[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ie[1]} ti aspetta in campo: ${he(Ee)}`:re("dn").textContent=Ie==="pronto"?`Hai accettato. ${ie[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ie[1]} ti ha sfidato: ${he(Ee)}`,Ie==="arriva"?re("dok").disabled=!1:Ie==="pronto"&&N.ready[N.seat]&&(re("dok").textContent="Accettata"),re("dv").textContent=""):Ie==="attesa"&&(re("dn").textContent=we?N.ready[1-N.seat]?`${V(ie[1])} ha accettato, si comincia`:`${V(ie[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(N){document.body.className="end vsend",ee=N;let ie=N.score[N.seat]>N.score[1-N.seat];J=N.names,re("ehead").textContent=N.resa?`${N.names[1]} ha lasciato il campo`:ie?"Hai vinto":`Ha vinto ${N.names[1]}`,re("ehead").className=ie?"promo":"",re("evote").textContent=`${N.score[N.seat]}-${N.score[1-N.seat]}`,re("ecat").textContent=he(N.cfg),re("epts").innerHTML=`Scambio pi\xF9 lungo <b>${N.best}</b>`,re("erally").textContent=re("etop").textContent="";for(let xe of["ecode","egoals"])re(xe).innerHTML="";re("ecard").hidden=re("share").hidden=!0,re("again").textContent="Rivincita",re("again").disabled=!1,re("tomenu").textContent="Esci",re("enext").textContent="",te();{let xe=N.fluido,de=N.solo;re("eflu").hidden=!xe,xe&&(re("eflu").textContent=`Fluidit\xE0: ${xe.fps} fotogrammi al secondo, ${xe.salti} saltati al minuto${de?`. Da solo: ${de.fps} e ${de.salti}`:""}`)}},hisStats(N){ee&&(ee.his=N,te())},rematch(N,ie){let xe=!N||!N.on[1-N.seat];re("enext").textContent=xe?`${ie[1]} \xE8 uscito`:N.ready[1-N.seat]?`${ie[1]} vuole la rivincita`:N.ready[N.seat]?`Aspetto ${ie[1]}\u2026`:"",xe?re("again").disabled=!0:N.ready[N.seat]||(re("again").disabled=!1,re("again").textContent="Rivincita")},ready(){re("go").disabled=!1,re("go").textContent="Scendi in campo",Q.intro()},fail(N){di(),re("go").textContent=N},menu(N){document.body.className="menu",re("resume").hidden=!N,re("go").classList.toggle("ghost",N),re("go").textContent=N?"Ricomincia":"Scendi in campo",k(),N||an()}},pe=null;re("elogo").innerHTML=`<svg viewBox="${oi.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${oi.word}"/><path fill="#3dffa0" d="${oi.mark+oi.ball}"/></svg>`;function L(N,ie){let xe=Kg(N);pe={r:N,R:xe},ee=null,re("eflu").hidden=!0,re("share").hidden=!1,re("again").disabled=!1,re("again").textContent="Ancora",re("tomenu").textContent="Menu",document.body.className="end";let de=n.bestRally-N.bestRally,we=mn[N.cat].goals.map((Ee,Ke)=>({g:Ee,i:Ke,ok:n.goals[N.cat][Ke],v:Ee.v(N)})),Ie=we.filter(Ee=>!Ee.ok).sort((Ee,Ke)=>Ke.v/Ke.g.n-Ee.v/Ee.g.n)[0];re("ehead").innerHTML=ie.promo?`Promosso in ${ie.promo}`:nf(xe.vote),re("ehead").className=ie.promo?"promo":"",re("evote").textContent=String(xe.vote).replace(".",","),re("ecat").textContent=[mn[N.cat].name,T(N)].filter(Boolean).join(" \xB7 "),re("epts").innerHTML=`<b>${Gi(N.pts)}</b> punti${ie.record?" <em>record</em>":""}`,re("erally").innerHTML=`<b>${N.bestRally}</b> tocchi di fila${ie.rallyRecord?" <em>record</em>":""}`,re("etop").innerHTML=`<b>${N.top}</b> km/h`,re("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+xe.rows.map(Ee=>`<tr><th>${Ee.name}</th><td>${Ee.n}</td><td class="g">${Ee.h}</td><td>${Ee.err}</td><td>${Ee.pos}</td><td>${Ee.eff}</td></tr>`).join(""),re("ecode").innerHTML=N.code.slice(-36).map(Ee=>`<b class="${nv[Ee[1]]}">${Ee}</b>`).join(""),re("egoals").innerHTML=we.map(Ee=>`<li class="${Ee.ok?"ok":""}"><span>${Ee.g.t}</span><i>${Ee.ok?"fatto":`${Gi(Math.min(Ee.v,Ee.g.n))} su ${Gi(Ee.g.n)}`}</i></li>`).join(""),re("enext").textContent=ie.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":ie.stars.length?`${Pi[ie.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:de>0&&de<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${de===1?"un tocco":de+" tocchi"}.`:Ie?`Per salire di categoria manca: ${Ie.g.t}.`:"",re("ecard").hidden=!0,re("share").textContent="Condividi il tabellino"}let T=N=>[N.mode?es[N.mode].name:"",N.place!=="palestra"?Hs.find(ie=>ie.id===N.place)?.name:""].filter(Boolean).join(" \xB7 "),F=()=>{let{r:N,R:ie}=pe;return`${x_} ${mn[N.cat].name}${T(N)?", "+T(N):""}, voto ${String(ie.vote).replace(".",",")}
${Gi(N.pts)} punti, scambio di ${N.bestRally} tocchi
${N.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${rf}/`};function G(){let{r:N,R:ie}=pe,xe=document.createElement("canvas");xe.width=1080,xe.height=1350;let de=xe.getContext("2d"),we="italic 900 ",Ie='"Sofia Extra",sans-serif',Ee='"Sofia Text",sans-serif',Ke=de.createLinearGradient(0,0,500,1350);Ke.addColorStop(0,"#23184f"),Ke.addColorStop(.45,"#0d0c18"),Ke.addColorStop(1,"#07080c"),de.fillStyle=Ke,de.fillRect(0,0,1080,1350);let Yt=de.createRadialGradient(860,240,0,860,240,560);Yt.addColorStop(0,"#6d4cff88"),Yt.addColorStop(1,"#6d4cff00"),de.fillStyle=Yt,de.fillRect(0,0,1080,900);let Nt=(Mn,z,le,me,Te="#fff",ve="left")=>{de.font=me,de.fillStyle=Te,de.textAlign=ve,de.fillText(Mn,z,le)};de.save(),de.translate(66,62),de.scale(.352,.352),de.translate(-oi.box[0],-oi.box[1]),de.fillStyle="#fff",de.fill(new Path2D(oi.word),"evenodd"),de.fillStyle="#3dffa0",de.fill(new Path2D(oi.mark+oi.ball)),de.restore(),Nt(mn[N.cat].name,1008,398,"700 42px "+Ee,"#b9a8ff","right"),Nt(String(ie.vote).replace(".",","),1008,250,we+"270px "+Ie,"#3dffa0","right"),Nt(nf(ie.vote),1008,340,"700 42px "+Ee,"#fff","right"),Nt(Gi(N.pts),72,520,we+"190px "+Ie),Nt(`punti \xB7 scambio di ${N.bestRally} tocchi \xB7 ${N.top} km/h`,76,578,"700 42px "+Ee,"#d9d6ea"),T(N)&&Nt(T(N),76,630,"700 36px "+Ee,"#b9a8ff");let ei=690;["Tot","#","Err","Pos%","Eff%"].forEach((Mn,z)=>Nt(Mn,482+z*127,ei,"700 36px "+Ee,"#a9a4c4","right"));for(let Mn of ie.rows)ei+=86,de.fillStyle="#ffffff14",de.fillRect(72,ei-62,936,74),Nt(Mn.name,92,ei-10,"700 46px "+Ee),[Mn.n,Mn.h,Mn.err,Mn.pos,Mn.eff].forEach((z,le)=>Nt(String(z),482+le*127,ei-8,we+"60px "+Ie,le===1?"#3dffa0":"#fff","right"));return ei=1040,N.code.slice(-24).forEach((Mn,z)=>Nt(Mn,72+z%12*79,ei+Math.floor(z/12)*78,we+"58px "+Ie,Gs[Mn[1]])),Nt("La prossima \xE8 tua?",72,1242,we+"84px "+Ie),Nt(rf,76,1300,"700 38px "+Ee,"#b9a8ff"),xe}re("share").onclick=async()=>{let N=G(),ie=await new Promise(we=>N.toBlob(we,"image/png")),xe=new File([ie],"tabellino.png",{type:"image/png"});if(li&&navigator.canShare?.({files:[xe]}))try{await navigator.share({files:[xe],text:F()});return}catch(we){if(we.name==="AbortError")return}let de=!1;try{await navigator.clipboard.writeText(F()),de=!0}catch{}re("ecard").src=N.toDataURL("image/png"),re("ecard").hidden=!1,re("share").textContent=de?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",re("ecard").scrollIntoView({block:"center",behavior:"smooth"})},re("again").onclick=()=>{if(!ee){e();return}re("again").disabled=!0,re("again").textContent="Aspetto\u2026",l.again()},re("tomenu").onclick=()=>{ee?(ee=null,l.leave()):Q.menu(!1)};let D=n.sel,E=!1,b=null;function w(){let N=mn[D],ie=D<=n.cat;re("cgoals").innerHTML=N.goals.map((xe,de)=>`<li class="${n.goals[D][de]?"ok":""}">${xe.t}</li>`).join(""),re("cnote").textContent=ie?D===n.cat?D<mn.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${mn[D+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${mn[D-1].name}.`}function k(){D=n.sel,re("cats").innerHTML=mn.map((de,we)=>`<button data-c="${we}" aria-pressed="${we===D}" class="${we>n.cat?"lk":we<n.cat?"dn":""}">${de.name}</button>`).join(""),w(),re("cats").querySelectorAll("button").forEach(de=>de.onclick=()=>{D=+de.dataset.c,D<=n.cat&&(n.sel=D,s()),re("cats").querySelectorAll("button").forEach(we=>we.setAttribute("aria-pressed",we===de)),w()});let N=re("cats").querySelector("[aria-pressed=true]");N&&(re("cats").scrollLeft=N.offsetLeft-re("cats").clientWidth/2+N.offsetWidth/2),re("tour").hidden=!av.includes(n.place);let ie={sc:n.place,bl:n.ball},xe=(de,we)=>`<button class="card ${we}${ie[we]===de.id&&de.on?" on":""}" ${de.on?`data-id="${de.id}" aria-pressed="${ie[we]===de.id}"`:"disabled"}>${de.img?`<img src="${de.img}" alt="" decoding="sync">`:we==="sc"?__(de.beach):`<span class="ph">${iv}</span>`}<div><b>${de.name}</b><small>${de.sub}${de.tag?`<br>${de.tag}`:""}</small></div>${de.on?"":"<em>In arrivo</em>"}</button>`;re("scenes").innerHTML=Hs.map(de=>xe(de,"sc")).join(""),re("balls").innerHTML=sv.map(de=>xe(de,"bl")).join(""),re("modes").innerHTML=es.map((de,we)=>`<button data-id="${we}" aria-pressed="${n.mode===we}"><b>${de.name}${de.k>1?` <i>punti \xD7${String(de.k).replace(".",",")}</i>`:""}</b><small>${de.sub}</small></button>`).join("");for(let[de,we]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Ie=[...re(de).querySelectorAll("[data-id]")],Ee=Ke=>Ie.forEach(Yt=>{Yt.setAttribute("aria-pressed",Yt===Ke),we!=="mode"&&Yt.classList.toggle("on",Yt===Ke)});Ie.forEach(Ke=>Ke.onclick=async()=>{if(E){b=Ke;return}if(Ke.getAttribute("aria-pressed")==="true")return;E=!0;let Yt=Ie.find(me=>me.getAttribute("aria-pressed")==="true"),Nt=re("go"),ei=re("veil");Ee(Ke),re("resume").hidden||(re("resume").hidden=!0,Nt.classList.remove("ghost"),Nt.textContent="Scendi in campo");let Mn=Nt.textContent,z=setTimeout(()=>{Nt.disabled=!0,Nt.textContent=we==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",Ke.classList.add("ld")},350);we==="place"?(ei.classList.add("on"),await new Promise(me=>setTimeout(me,170))):await new Promise(me=>setTimeout(me,0));let le=!0;try{await o(we,we==="mode"?+Ke.dataset.id:Ke.dataset.id)}catch{le=!1}if(clearTimeout(z),Ke.classList.remove("ld"),Nt.disabled=!1,Nt.textContent=le?Mn:"Non si carica, riprova",le||Ee(Yt),re("tour").hidden=!av.includes(n.place),requestAnimationFrame(()=>ei.classList.remove("on")),E=!1,b){let me=b;b=null,me.click()}})}re("shots").innerHTML=Object.entries(Pi).map(([de,we])=>{let Ie=n.shots[de]||0,Ee=ju(Ie),Ke=Jg[Math.min(2,Ee)],Yt=Ee>=3?1:Ie/Ke;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${rv[de]}"/></svg><div><b>${we.name}</b><small>${li?we.how:we.key}</small><span class="st" style="--p:${Yt}">${Ee>=3?`${Ie} #, padronanza completa`:`${Ie} su ${Ke} #`}<i>${"\u2605".repeat(Ee)}${"\u2606".repeat(3-Ee)}</i></span></div></div>`}).join(""),re("tot").innerHTML=n.runs?`Record <b>${Gi(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Gi(n.total)}</b>`:""}re("tour").onclick=async()=>{if(E)return;E=!0;let N=re("tour"),ie=N.textContent;N.disabled=!0,N.textContent="Apro le porte\u2026",await new Promise(xe=>setTimeout(xe,30));try{di(),await c()}catch(xe){console.error(xe),N.textContent="Non si carica, riprova",N.disabled=!1,E=!1;return}N.textContent=ie,N.disabled=!1,E=!1};let ae=re("tut"),H=li?"Tocca":"Clic o spazio",S={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},R={drive:"Tieni premuto e rilascia, senza frustate",topspin:li?"Frusta il dito in gi\xF9 al rilascio":"Frusta in gi\xF9 o tieni \u2193",cut:li?"Frusta di lato al rilascio":"Frusta di lato o tieni \u2190 \u2192",roll:li?"Frusta in su al rilascio":"Frusta in su o tieni \u2191",tip:li?"Tocco secco, senza caricare":"Clic secco, senza caricare"},j=[["Varia i colpi: il terzo uguale di fila viene letto e vale la met\xE0.","Sei voti <b>#</b> di fila: entri in trance, punti doppi finch\xE9 non sbagli il tempo."],["Si attacca in salto. Forte e in ritardo finisce in rete: il topspin perdona di pi\xF9.","Bordata a piena carica, diagonale stretta o tocco morbido dopo due colpi forti, se puliti, chiudono il punto. Ogni tre punti recuperi un pallone."],["Un telo copre la rete: il compagno non lo vedi.","Ascolta il suo colpo e cerca la palla quando spunta da sopra il telo. In difesa hai un po' di margine in pi\xF9."]],ne=N=>`<svg class="rg${N?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${N?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function Z(){let N=es[n.mode]||es[0],ie=[["Schiacciata",n.mode?"in salto":"attacco","<b>Tieni premuto</b> per caricare, <b>rilascia</b> sul verde",1],["Palleggio","alzata",`<b>${H}</b> sul verde: alzi per il compagno`,0],["Bagher","difesa",`<b>${H}</b> sul verde quando attacca lui`,0]];ae.innerHTML=`<div class="pan"><p class="tk">Come si gioca</p><h2 id="th">${N.name}</h2><p class="ts">Il compagno ti alza la palla e cominci tu. Premi quando l'anello si chiude e diventa <em>verde</em>.</p>
   <ol class="tst">${ie.map(([xe,de,we,Ie],Ee)=>`<li>${ne(Ie)}<div><b>${xe}</b><i>${de}</i><p>${we}</p></div></li>`).join("")}</ol>
   <h3>Mosse aggiuntive <small>sulla schiacciata, al rilascio</small></h3>
   <ul class="tsh">${Object.entries(Pi).map(([xe,de])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${rv[xe]}"/></svg><b>${de.name}${S[xe]?`<kbd>${S[xe]}</kbd>`:""}</b><small>${R[xe]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${li?"<b>Muoviti</b> con il pollice sinistro, <b>colpisci</b> con il destro, anche insieme.":"<b>Muoviti</b> con WASD o trascinando, <b>Esc</b> per la pausa."}</li>${j[n.mode].map(xe=>`<li>${xe}</li>`).join("")}<li>Hai <b>tre palloni</b>. Voti: <b class="g">#</b> perfetto, <b>+</b> positivo, <b>-</b> sporco, <b class="r">=</b> errore.</li></ul>
   <div class="act"><button id="tgo" class="main">Gioca</button><button id="tback">Menu</button></div></div>`,ae.hidden=!1,ae.scrollTop=0,re("tgo").onclick=()=>{se(),e()},re("tback").onclick=se,li||re("tgo").focus({preventScroll:!0})}let se=()=>{ae.hidden=!0,ae.innerHTML=""},fe=()=>{if(!re("resume").hidden){e();return}ae.hidden&&Z()};addEventListener("keydown",N=>{ae.hidden||!["Space","Enter","Escape"].includes(N.code)||(N.stopImmediatePropagation(),N.preventDefault(),!N.repeat&&(N.code==="Escape"||document.activeElement?.id==="tback"&&N.code==="Enter"?se():(se(),e())))},!0),re("go").onclick=fe,re("resume").onclick=t,re("esc").onclick=i,re("vol").value=n.vol,re("vol").oninput=N=>r(+N.target.value);for(let[N,ie]of Object.entries(a))re(N).onclick=xe=>{xe.currentTarget.textContent=ie()};let[ge,be]=oi.c;re("logo").innerHTML=`<svg viewBox="${oi.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${oi.word}"/><g clip-path="url(#lc)"><path d="${oi.cut}"/></g><path d="${oi.leg}"/></g><path class="x" d="${oi.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${oi.ball}"/></svg>`;let oe=re("logo"),Ae=oe.querySelector(".w"),Pe=oe.querySelector("rect"),ye=Ae.children[1],_e=Ae.children[2],Ce=oe.querySelector(".x"),Ue=oe.querySelector("circle"),Xe=oe.querySelector(".b"),it=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ge,be]],We=.72,st=N=>{let ie=Vs(N,0,.99999)*(it.length-1),xe=Math.floor(ie),de=ie-xe,we=Ie=>it[Vs(Ie,0,it.length-1)];return[0,1].map(Ie=>{let Ee=we(xe-1)[Ie],Ke=we(xe)[Ie],Yt=we(xe+1)[Ie],Nt=we(xe+2)[Ie];return .5*(2*Ke+(Yt-Ee)*de+(2*Ee-5*Ke+4*Yt-Nt)*de*de+(3*Ke-Ee-3*Yt+Nt)*de*de*de)})};function ut(N){let ie=N<We,xe=Vs(N/We,0,1),de=1/(1+11*(1-xe)),we=((de-1/12)/(11/12))**.62,[Ie,Ee]=ie?st(we):[ge,be],Ke=N-We,Yt=(me,Te)=>ie?0:Math.exp(-Ke*Te)*Math.sin(Ke*me),Nt=58*Yt(19,5.6),ei=ie?0:.15*Math.exp(-Ke*7)*Math.cos(Ke*19),Mn=Yt(23,6.5);Xe.setAttribute("transform",`translate(${Ie+.31*Nt} ${Ee+.95*Nt}) rotate(70) scale(${de*(1-ei)} ${de*(1+ei*.7)}) rotate(${-70+(ie?-560*(1-we):0)}) translate(${-ge} ${-be})`),Ue.setAttribute("transform",`translate(${Ie} ${Ee}) scale(${de})`),Ue.style.display=ie?"":"none",_e.style.display=ie?"":"none",Pe.setAttribute("x",ie?Ie:1600),ye.style.display=ie?"":"none",Ae.setAttribute("transform",`translate(${22*Mn} ${15*Mn})`);let z=Vs(Ke/.13,0,1),le=(1-z)**2;return Ce.style.opacity=ie?0:Math.min(1,z*4),Ce.setAttribute("transform",`translate(${70*le+.31*Nt*.35} ${-250*le+.95*Nt*.35})`),N<We+1.15}let $=matchMedia("(prefers-reduced-motion: reduce)").matches,Bt=0;function an(N=.26){let ie=++Bt;return new Promise(xe=>{if($){ut(9),xe();return}let de=-N,we=0;ut(0);let Ie=Ee=>{if(ie!==Bt){xe();return}de+=we?Math.min(1/30,(Ee-we)/1e3):0,we=Ee,ut(Math.max(0,de))?requestAnimationFrame(Ie):(ut(9),xe())};requestAnimationFrame(Ie)})}let ot=re("intro"),Et=ot.firstElementChild,Ot=oe.firstElementChild,sn=!0,yn=re("av");ut(0),Ot.style.opacity=0,Et.append(Ot),Q.busy=!1;let Qn=()=>new Promise(requestAnimationFrame),Fi=N=>new Promise(ie=>setTimeout(ie,N));function di(){sn&&(sn=!1,Q.busy=!1,Bt++,ut(9),Ot.style.opacity="",oe.append(Ot),ot.remove())}Q.intro=async()=>{let N=0,ie=performance.now(),xe=ie;for(;N<4&&ie-xe<4e3;){let Ee=await Qn();N=Ee-ie<70?N+1:0,ie=Ee}let de=performance.now()-(window.avvioT||0);if(await Fi($?0:Math.max(620,1500-de)),!sn||(ot.classList.add("on","via"),await Fi($?0:430),!sn)||(Ot.style.opacity="",yn?.remove(),Q.busy=!0,await an(.05),!sn)||(await Fi($?500:380),!sn))return;let we=Et.getBoundingClientRect(),Ie=oe.getBoundingClientRect();ot.classList.add("up"),$||await Et.animate([{transform:"none"},{transform:`translate(${Ie.left-we.left}px,${Ie.top-we.top}px) scale(${Ie.width/we.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),di()};for(let N of["pointerdown","keydown"])addEventListener(N,ie=>{sn&&ot.classList.contains("on")&&(ie.stopImmediatePropagation(),ie.preventDefault(),di())},!0);let _n=0;re("logo").addEventListener("pointerdown",()=>{_n=setTimeout(()=>{n.cat=mn.length-1,s(),k()},3e3)});for(let N of["pointerup","pointerleave","pointercancel"])re("logo").addEventListener(N,()=>clearTimeout(_n));return Q.logoAt=ut,Q.fermaLogo=()=>{Bt++},Q.start=fe,k(),Q}async function lv(n,e){let t=n.gl,i=new Uint8Array(4),r=W=>new Promise(X=>setTimeout(X,W)),a=W=>W.sort((X,Y)=>X-Y)[W.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),c=document.createElement("pre"),l=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",c.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",l.textContent="Copia i risultati",l.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",l.hidden=!0,l.onclick=()=>navigator.clipboard.writeText(c.textContent).then(()=>{l.textContent="Copiati"}),s.append(o,c,l),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=0,p=0,m=()=>{document.hidden&&p++};n.gl.canvas.addEventListener("webglcontextlost",()=>d++),document.addEventListener("visibilitychange",m);let v=async()=>{for(;document.hidden;)await r(300)},f=()=>{let W=t.drawingBufferWidth,X=t.drawingBufferHeight,Y=new Uint8Array(4),J=0;for(let ce=1;ce<6;ce++)for(let ee=1;ee<6;ee++)t.readPixels(W*ce/6|0,X*ee/6|0,1,1,t.RGBA,t.UNSIGNED_BYTE,Y),J=Math.max(J,Y[0]+Y[1]+Y[2]);return J<6},g=W=>{let X=performance.now();for(let Y=0;Y<4;Y++)W();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-X)/4},x=+location.hash.split("=")[1]||12,y=async W=>{g(W),g(W);let X=[];for(let Y=0;Y<x;Y++)X.push(g(W)),await r(0);return a(X)},M=new Map(e.map(([W,X])=>[W,{nome:X,p:[],v:[]}])),P=W=>W.toFixed(1).padStart(8),A=W=>Math.min(...W),O=W=>Math.max(...W),_=W=>W.length>1&&O(W)>A(W)*1.12,I=()=>{c.textContent=`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  visita   giro disturbato
`+[...M.values()].filter(W=>W.p.length||W.v.length).map(W=>W.nome.slice(0,18).padEnd(19)+(W.p.length?P(A(W.p)):"       -")+(W.v.length?P(A(W.v)):"       -")+(_(W.p)||_(W.v)?"   "+[_(W.p)?"partita "+O(W.p).toFixed(1):"",_(W.v)?"visita "+O(W.v).toFixed(1):""].filter(Boolean).join(", "):"")).join(`
`)+(B.length?`

Scartati:
`+B.join(`
`):"")},B=[],C=async(W,X,Y,J)=>{for(;t.getError()&&!t.isContextLost(););let ce=d,ee=p,he=await y(Y);Y();let te=f(),q=t.getError();await r(0);let K=t.isContextLost()||d>ce?"grafica riavviata dal dispositivo":p>ee||document.hidden?"pagina non in primo piano":q?"errore grafico "+q:te?"immagine vuota":"";return K?B.push(`${W.nome}, ${X==="p"?"partita":"visita"}, giro ${J}: ${K}`):W[X].push(he),!K},V=async(W,X)=>{let Y=M.get(W);if(await v(),o.textContent=`Giro ${X}: ${Y.nome}\u2026`,await r(30),n.relief(1),await n.play(W),await C(Y,"p",n.playStep,X),n.stop(),await n.visit(W),await C(Y,"v",n.visitStep,X),n.leave(),I(),t.isContextLost()&&(await r(3e3),t.isContextLost()))throw new Error("grafica spenta dal dispositivo a "+Y.nome)};try{let W=[...M.keys()];for(let X of W)await V(X,1);for(let X of[...W].reverse())await V(X,2);for(let X of W){let Y=M.get(X);(_(Y.p)||_(Y.v)||!Y.p.length||!Y.v.length)&&await V(X,3)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo."+([...M.values()].some(X=>_(X.p)||_(X.v))?" Qualche giro \xE8 stato disturbato da altre app.":""),l.hidden=!1}catch(W){o.textContent="La prova si \xE8 fermata: "+W.message,l.hidden=!1}window.misura=c.textContent}var cv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),M_=cv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",b_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",af=cv||location.hostname==="sites.smartlabdesign.it",hv=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>b_[n%32]).join(""),uv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,dv=n=>location.href.split("#")[0]+"#sfida-"+n;function pv(n,e,t){let i=null,r=!1,a=0,s=0,o=0,c=0,l;try{l=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{l=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${M_}/s/${n}`);m.onopen=()=>{a=0,c=performance.now(),m.send(JSON.stringify({k:"hi",id:l,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(c=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-c>7e3){c=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var S_=n=>document.getElementById(n),gt=(n=0,e=0,t=0)=>new U(n,e,t),Dr=9.81,Bc=1.78,w_=1.66,ui=7.5,Rn=new Iu({antialias:!0,powerPreference:"high-performance"});Rn.outputColorSpace=bn;Rn.toneMapping=mu;Rn.toneMappingExposure=1.05;Rn.shadowMap.enabled=!0;Rn.shadowMap.type=au;document.body.prepend(Rn.domElement);var zt=new Qi;zt.background=new Je("#3a4048");zt.fog=new Wl("#a9a59c",20,90);var T_=matchMedia("(pointer:coarse)").matches,$t=new In(70,1,.03,160);$t.position.set(0,w_,0);$t.rotation.order="YXZ";zt.add($t);var ur=!0,Oe=Mg(Rn,zt,$t),dl=()=>Oe.resize(ur),Ii=n=>{Hc?.tick($t.position,De==="visit"?At.vede:null,n),g0?.render(Oe.mezzo),Oe.render(n)},g0=null,Hc=null;addEventListener("resize",dl);dl();var v0=n=>(n.layers.enable(1),zt.add(n),n);function Wc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new ql(r);return i&&(a.colorSpace=bn),a.anisotropy=8,a}var fv=7,Ma=()=>(fv=fv*16807%2147483647)/2147483647;{let n=new Qi;n.background=new Je("#30343f");let e=(t,i,r,a,s,o,c="#ffffff")=>{let l=new je(new qt(a,s),new Ci({color:new Je(c).multiplyScalar(o),side:Xt}));l.position.set(t,i,r),l.lookAt(0,0,0),n.add(l)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),zt.environment=new Is(Rn).fromScene(n,.03).texture,zt.environmentIntensity=.62}v0(new rc("#dfe8ff","#6b4a30",.75));var En=new Ss("#fff3e2",2.3);En.position.set(-3.5,9,-1);En.target.position.set(0,0,-3.6);En.castShadow=!0;En.shadow.mapSize.set(2048,2048);En.shadow.bias=-4e-4;En.shadow.normalBias=.02;Object.assign(En.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});En.shadow.radius=4;v0(En);zt.add(En.target);var al=new Ss("#ffdcae",1.5);al.position.set(-9,8,-10);v0(al);var pl=new Ss("#fff4e6",1.25);pl.position.set(2,4,6);pl.target.position.set(0,1,-6);v0(pl);zt.add(pl.target);var x0=new zn;zt.add(x0);var js=Tg(x0,Wc,Ma),qn=Lg(zt,Wc),Kn=wg(zt,Wc),At=Ug(zt,qn.pano,qn.campo);g0=Ag(Rn,zt,$t,()=>[qn.parts[0],fl,Hc.mesh,ss,os,qc,_l,...Vc]);Hc=Pg(zt,Rn);var Jo={},Yu={};function Bv(n){for(let a in Jo)a!=="palestra"&&a!==n&&!Ko&&(Yu[a].dispose(),delete Jo[a],delete Yu[a]);if(Jo[n])return Jo[n];let e=[];zt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==zt;)s=s.parent;s!==x0&&s!==qn.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new Mo(256,{type:Sn}),i=new _o(.1,120,t);i.position.set(0,1.7,-3.5),zt.add(i),i.update(Rn,zt),zt.remove(i);let r=new Is(Rn);Yu[n]=r.fromCubemap(t.texture),Jo[n]=Yu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Jo[n]}var vn="palestra",Oc=!1,as="",gf=null;function Ov(){if(yg(vn,as),document.documentElement.classList.toggle("chiaro",!!wr[vn]&&wr[vn].sera!==as),Wo.ora?.(Hr.orVetri.value),qn.sole(Oe.finestre,Oe.finestre.macchia.value),gf&&(En.color.set(gf.lsole),wr[vn]&&wr[vn].sera!==as)){let n=Hr.orScena.value;En.color.r*=n.x,En.color.g*=n.y,En.color.b*=n.z}}setInterval(()=>{De==="menu"&&Bp(vn)!==as?Ra(vn).catch(()=>{}):Ov()},2e4);async function Ra(n){let e=Bp(n);At.free(n+e);let t=Rg[n]?n:null;kv(t,t?await qn.load(t,Rn,e):null,e)}function kv(n,e,t){vn=n||"palestra",as=t,x0.visible=!n,qn.group.visible=!!n,Oe.place(e,vn,t),Kn.black=n==="fiume",En.position.set(...n==="arena"?[-5.5,9,-1]:n?[-1.6,10,-2.2]:[-3.5,9,-1]),En.color.set(n==="arena"?"#fff1dc":n?"#fff8ee":"#fff3e2"),En.intensity=n?1.75:2.3,al.intensity=n?1.15:1.5,al.color.set(n==="arena"?"#8ea8ff":n?"#fff0dc":"#ffdcae"),pl.intensity=n?.95:1.25,e?.sole&&(En.position.set(e.sole[0]*10.5,e.sole[1]*10.5,e.sole[2]*10.5-3.6),En.color.set(e.lsole),En.intensity=e.isole,al.color.set(e.lrim),al.intensity=e.irim,pl.intensity=e.ifill),gf=e?.sole?e:null,Oc=e?.floor==="sand",Wv(),sg(e);{let i=e?.sole&&e.sole[1]<.5,r=En.shadow.camera,a=i?7.4:4.6,s=i?4.6:7.4;r.right!==a&&(r.left=-a,r.right=a,r.top=s,r.bottom=-s,r.updateProjectionMatrix())}Ov(),Kn.beach=e?.rete||null,Lt.sand=Oc?vn==="cervia"?"mare":"brezza":null,g0.on=e?.riflesso||0,Hc.set($p[vn]||Oe.fari||[],$p[vn]?null:Oe.flare),zt.environment=Bv(vn+t),zt.environmentIntensity=n?1.1:1.25;{let i=e?.box;Lt.space=e?.eco===0?null:e?.eco||(i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],n==="arena"]:null)}}zt.environment=Bv("palestra");zt.environmentIntensity=1.25;var Vv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Wt=.105,ze=new je(new tr(Wt,24,16),new Rt({color:"#e8a623",roughness:.46})),t0=null;async function kc(n="v200w"){if(n===t0)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=82`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Kt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return ar(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=bn),v.needsUpdate=!0,v},[o,c,l]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new pt;h.setAttribute("position",new nt(a("pos",Float32Array),3)),h.setAttribute("normal",new nt(a("nor",Float32Array),3)),h.setAttribute("uv",new nt(a("uv",Float32Array),2)),h.setIndex(new nt(a("idx",Uint16Array),1));let u=t0&&[ze.geometry,ze.material];t0=n,ze.geometry=h,ze.material=Vv(new Rt({map:o,normalMap:c,roughnessMap:l,normalScale:n==="v200w"?new Se(1.5,-1.5):new Se(1,-1),roughness:1,envMapIntensity:1}));let d=new pt;d.setAttribute("position",new nt(a("gp",Float32Array),3)),d.setAttribute("color",new nt(a("gc",Float32Array),3)),d.setIndex(new nt(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Vc)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}ze.castShadow=!0;zt.add(ze);var Ir={v:0,dir:gt(0,0,1)},mv=new Ne,sf=new Ne,gv=new dt;ze.matrixAutoUpdate=!1;function Gv(){if(ze.updateMatrix(),Ir.v>.004){gv.setFromUnitVectors(gt(0,0,1),Ir.dir);let n=Ir.v;sf.makeRotationFromQuaternion(gv),mv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(sf).multiply(sf.clone().invert());let e=ze.position.clone();ze.matrix.setPosition(0,0,0).premultiply(mv).setPosition(e.x,e.y,e.z)}}var A_=new tr(Wt,22,14),Vc=Array.from({length:16},(n,e)=>{let t=new je(A_,ze.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,zt.add(t),t}),n0=gt();function E_(n){let e=ur&&n>9.5&&De==="play"&&Ut<=0&&bi<=0;Vc.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Vc.length;t.position.copy(ze.position).addScaledVector(n0,-r*Math.min(.046-.016*Ar,lt)),t.quaternion.copy(ze.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Ar)*Math.min(1,(n-9.5)/3)})}var fl=new je(new qt(.5,.5),new Ci({map:Wc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));fl.rotation.x=-Math.PI/2;zt.add(fl);var ss=new zn;ss.position.set(0,0,-ui);zt.add(ss);var St=null,ct=null,Hv=[],Wv=()=>{for(let[n,e]of Hv)e.visible=!!Oc,n.visible=!Oc},os=new zn;os.rotation.y=Math.PI;zt.add(os);async function C_(){let n=async(c,l)=>{let h=await fetch(c);if(!h.ok)throw new Error(c+" "+h.status);return h[l]()},e=new bs,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=82").then(Jc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let c of[r,a])c.colorSpace=bn,c.anisotropy=8;St=new xc(ss,t,Bc),ss.updateMatrixWorld(!0),ct=new xc(os,t,Bc,{lu:Xs,lf:o0,half:.18}),os.updateMatrixWorld(!0);let s=(c,l)=>(c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${l==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},c.customProgramCacheKey=()=>"soft"+l,c),o=[s(new Rt({map:r,roughness:.62}),"skin"),s(new Rt({map:a,roughness:.82,side:Xt}),"cloth"),s(new Rt({map:a,roughness:.76,side:Xt}),"cloth"),new Rt({color:"#ecebe6",roughness:.5}),new Rt({color:"#131c3c",roughness:.9})];o.forEach(Vv),t.groups.forEach((c,l)=>{let h=new pt,u=c.count,d=(P,A)=>new nt(new Float32Array(i,c[P],u*A),A);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new nt(new Uint8Array(i,c.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),c.ni&&h.setIndex(new nt(new Uint32Array(i,c.idx,c.ni),1));let p=new Br(h,o[l]);if(p.bind(St.skeleton,new Ne),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,St.root.add(p),l>2){let P=l===3?.007:.006,A=d("pos",3).array.slice(),O=d("nrm",3).array,_=new Map,I=W=>Math.round(A[3*W]*5e3)+","+Math.round(A[3*W+1]*5e3)+","+Math.round(A[3*W+2]*5e3),B=[];for(let W=0;W<u;W++){let X=B[W]=I(W),Y=_.get(X)||[0,0,0];for(let J=0;J<3;J++)Y[J]+=O[3*W+J];_.set(X,Y)}for(let W=0;W<u;W++){let X=_.get(B[W]),Y=Math.hypot(...X)||1;for(let J=0;J<3;J++)A[3*W+J]-=X[J]/Y*P}let C=h.clone();C.setAttribute("position",new nt(A,3));let V=new Br(C,o[0]);V.bind(St.skeleton,new Ne),V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,St.root.add(V),Hv.push([p,V])}let m=new Uint8Array(i,c.si,u*4),v=c.ni?new Uint32Array(i,c.idx,c.ni):null,f=v?c.ni:u,g=[],x=P=>{let A=m[P*4];return A>=3&&A<=13};for(let P=0;P<f;P+=3){let A=v?v[P]:P,O=v?v[P+1]:P+1,_=v?v[P+2]:P+2;!x(A)&&!x(O)&&!x(_)&&g.push(A,O,_)}let y=h.clone();y.setIndex(g);let M=new Br(y,o[l]);M.bind(ct.skeleton,new Ne),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,ct.root.add(M),M.material=o[l].clone(),M.material.colorWrite=M.material.depthWrite=!1}),Wv()}var qc=new zn;zt.add(qc);var vv=gt(0,1,0),R_=gt(1,0,0),Xs=.296,o0=.258,Zu=new dt,ls=[];function L_(n){let i=.636-(Xs+o0),r=s=>s>=.636?s-i:s>=.334?Xs+(s-.334)*o0/(.636-.334):s*Xs/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);{let s=n.pos,o=s.length/3,c=32,l=Array.from({length:c},()=>[0,0]),h=0,u=0,d=0;n.nrm=n.nrm.slice();for(let v=0;v<o;v++)s[3*v+1]>.215&&s[3*v+1]<.245&&(h+=s[3*v],u+=s[3*v+2],d++);h/=d,u/=d;let p=(v,f)=>(Math.atan2(f,v)/6.28318+1)%1*c;for(let v=0;v<o;v++)if(s[3*v+1]>.212&&s[3*v+1]<.25){let f=s[3*v]-h,g=s[3*v+2]-u,x=l[p(f,g)|0];x[0]+=Math.hypot(f,g),x[1]++}let m=l.map((v,f)=>{let g=0,x=0;for(let y=-3;y<=3;y++){let M=l[(f+y+c)%c];g+=M[0],x+=M[1]}return g/x});for(let v=0;v<o;v++){let f=s[3*v+1];if(f>=.216)continue;let g=1-Pt(f,.198,.216),x=s[3*v]-h,y=s[3*v+2]-u,M=Math.hypot(x,y)||1,P=p(x,y),A=P|0,O=(m[A]+(m[(A+1)%c]-m[A])*(P-A))*(1+Math.max(0,.216-f)*2.6),_=1+(O/M-1)*g;s[3*v]=h+x*_,s[3*v+2]=u+y*_,s[3*v+1]=f-(.216-f)*1.5;let I=[n.nrm[4*v],n.nrm[4*v+1],n.nrm[4*v+2]],B=[x/M*122,-16,y/M*122];for(let C=0;C<3;C++)n.nrm[4*v+C]=Math.round(I[C]+(B[C]-I[C])*g)}}let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function P_(){let n=L_(await lg(new URL("./arm/",location.href).href)),e=Wc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Ma()*i,o=r*(.25+Ma()*.7);for(let c=0;c<26;c++){t.strokeStyle=`rgba(16,36,76,${.25+Ma()*.7})`,t.lineWidth=1+Ma()*3.2;let l=c*2.1-26,h=50+Ma()*95;t.beginPath(),t.moveTo(s+l*.5,o+l),t.quadraticCurveTo(s+h*.5,o+l-16,s+h,o+l-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Ma()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Ma()*i,Ma()*r,1,3)},!0);for(let t of[-1,1]){let i=new ii,r=new ii,a=new ii;i.add(r),r.position.y=Xs,r.add(a),a.position.y=o0;let s={vmA:{value:new Se},vmP:{value:new U(1,0,0)}},o=Oe.viewmodel(ug(n),s),c=new Br(hg(n,t),o);c.layers.enable(1),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!0,qc.add(c),c.add(i);let l=cg(a),h=dg(n,t,i,r,a,c,l),u=I_(c,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.077],[.01,.076],[.025,.074],[.04,.072],[.054,.071],[.066,.072],[.068,.066],[.05,.06]].map(([g,x])=>new Se(x,g)),p=new ys(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let x=m.getX(g),y=m.getY(g),M=m.getZ(g),P=Math.atan2(M,x),A=1+.03*Math.sin(5*P+y*38)*Pt(y,-.03,.12)+.018*Math.sin(9*P-y*60)*Pt(y,-.02,.1);m.setXYZ(g,x*A,y,M*A*.96)}p.computeVertexNormals();let v=Oe.viewmodel(new Rt({map:e,roughness:.82,side:Xt}),s,!0),f=new je(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),ls.push({sign:t,meshes:[c,f],clavicle:i,hinge:r,wristBone:a,arc:l,digits:h,...u,u:s,mats:[o,v],shoulder:gt(),elbow:gt(),wrist:gt(),tip:gt()})}Oe.rig=ls}function Pt(n,e,t){return cn.smoothstep(n,e,t)}function I_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new ii,s=[0,1,2].map(()=>new ii);a.position.y=Xs,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],c=[...i.bones,a,...s],l=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let x=(g-Xs)/.085,y=Pt(-x,0,1),M=Pt(x,0,1),P=0;for(;P<2&&g>m[P+1];)P++;let A=Pt(g,m[P],m[P+1]),O=[[0,y],[r,1-y-M],[v[P],M*(1-A)],[v[P+1],M*A]];d.setXYZW(f,...O.map(_=>_[0])),p.setXYZW(f,...O.map(_=>_[1]))}return n.bind(new Or(c,l),new Ne),{mid:a,tw:s}}var _l=new je(new tr(.115,20,14),new Ci({colorWrite:!1,depthWrite:!1}));_l.castShadow=!0;_l.scale.set(.85,1.15,1);zt.add(_l);var l0=0,Mi=gt(),Si=n=>n.set(-n.x,n.y,-n.z);function D_(n,e){let t=new Un().setFromQuaternion(n.W[2],"YXZ");return Si(e.set(0,(.094-.034*l0)*Bc,(.07+.034*l0)*Bc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Ws=gt(),Qo=gt(),el=gt(),Ku=gt(),xv=gt(),Lc=gt(),ts=gt(),ya=gt(),Pc=new dt,yv=new dt,_v=new Ne,U_=.1,qs=new Ye(0,0,0,0),of=new dt,Ju=new dt,z_=gt();function F_(){let n=ct.side.L.arm,e=ct.side.R.arm;for(let t of ls){let i=t.sign<0?n:e;el.copy(i.shoulder),Ws.copy(i.elbow),Qo.copy(i.wrist),i.jolt&&(Ws.y+=i.jolt*.55,Qo.y+=i.jolt),Si(el),Si(Ws),Si(Qo),el.y+=Zn,Ws.y+=Zn,Qo.y+=Zn,t.shoulder.copy(el),t.elbow.copy(Ws),t.wrist.copy(Qo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),Si(t.tip),t.tip.y+=Zn,ts.copy(i.g),ya.copy(i.n).negate(),Si(ts),Si(ya),ya.addScaledVector(ts,-ya.dot(ts)).normalize(),Lc.crossVectors(ts,ya),Pc.setFromRotationMatrix(_v.makeBasis(Lc,ts,ya)),Ku.subVectors(Qo,Ws).normalize(),xv.subVectors(Ws,el).normalize(),ts.copy(vv).applyQuaternion(Pc),yv.setFromUnitVectors(ts,Ku).multiply(Pc),t.arc.update(Ku,Pc),ya.copy(i.h),Si(ya);let r=(s,o)=>(Lc.crossVectors(ya,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(_v.makeBasis(Lc,s,z_.crossVectors(Lc,s))));r(xv,of),r(Ku,Ju),t.clavicle.position.copy(el),t.clavicle.quaternion.copy(of),t.hinge.quaternion.copy(of).invert().multiply(Ju),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Zu.copy(Ju).invert().multiply(yv);let a=2*Math.atan2(Zu.y,Zu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(vv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Ju).invert().multiply(Pc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(c=>c.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((c,l)=>c.quaternion.copy(s.rest[l]).multiply(Zu.setFromAxisAngle(R_,-o*(l?1:.55))))}}}var y0=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],qv=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],Ze=y0,Me=null,ml=n=>{let e=Ze[n].who;do n=(n+1)%6;while(Ze[n].who!==e);return n},vf=1,xf=0,zc=.07,De="menu",$e=0,lt=0,He=1.5,Nn=gt(),rn=gt(),bt=gt(),gn=!1,hs=0,Af=0;var gl=0,is=0,hi=0,N_=0,i0=0,r0=0,Ut=0,Cn=0,Tn=0,Xn=0,Wn=0,bi=0,sl=0,c0=0,qi=0,Ef=0,ol=0,h0=0,ns=9,Cf=gt(),Rf=gt(),cr=null,ci=null,u0=0,en={act:"set",t:9,id:"h0"},Mt={act:"dig",t:9,id:"m0"},ll=()=>ct.mover,Qe=ev();Qe.tre??=!0;var tt=$u(Qe.sel),or="drive",Rr="drive",Xc=1,vl=1,Ar=0,yf=0,rs=null,Lr=null,Yr=!1,tn=gt(0,-Dr,0),Lf=()=>qg(tt.cat),B_=()=>cn.lerp(1.3,.72,Lf()),_f=()=>Math.min(1,tt.rally/45),O_=(n,e)=>e?(n==="set"?.2:.13)*cn.lerp(1,.78,Math.max(Lf(),_f()*.7))*(1-.38*Math.min(1,tt.rally/80)):(n==="set"?.078:.058)*B_()*(1-.28*_f()),Wi=.415,xl=.5*Dr*Wi*Wi,Mv=n=>Math.abs(n)<Wi?xl*(1-(n/Wi)**2):0,Xv=0,Zn=0,$r=0,pn=null,Xi=null,Ht=0,bv=(n,e,t)=>Ht?Math.max(n.act==="spike"?Mv(n.t):0,e==="spike"&&t<Wi?Mv(t):0):0,Sv=(n,e,t,i)=>{if(!Ht)return n;let r=t==="spike"?(1-Pt(i,Wi+.16,Wi+.46))*Pt(i,Wi-.1,Wi+.1):0,a=e.act==="spike"?Pt(e.t,Wi-.04,Wi+.07)*(1-Pt(e.t,Wi+.12,Wi+.42)):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},jv=()=>{if(Ht<2||ze.position.z>Ka)return!1;let n=$t.position,e=(Ka-n.z)/(ze.position.z-n.z);return n.y+(ze.position.y-n.y)*e<Ns},_0=()=>{let n=(Ka-Nn.z)/bt.z;return n>0&&n<He?{k:n,h:Nn.y+bt.y*n+.5*tn.y*n*n-Ns-Wt}:null},cl=(n,e)=>O_(n,e)*(Ht>1&&n==="dig"?1.35:1)*(Me?n==="dig"?Me.hard?.62:1:Me.q:1);function d0(n,e){let t=_0();if(!t||!e&&t.h>=n)return;let i=n-t.h;tn.y-=2*i/(t.k*(He-t.k)),bt.copy(rn).sub(Nn).divideScalar(He).addScaledVector(tn,-.5*He)}function jc(n,e){n.act=e,n.t=0,n.id="c"+ ++u0,(!Me||n===Mt)&&V_(n===Mt?"me":"him")}var Er=(n,e)=>n+Math.random()*(e-n),Bn=cn.clamp,k_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Pf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],M0=Pf[0],ai={me:[0,0],him:[0,0]},wi=[0,0],Fc=9;function V_(n){let[e,t,i]=M0[n],r=ai[n];if(!(n==="me"&&Fc<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=Er(.45,1.05),c=r[0]*.92+Math.cos(s)*o,l=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(c)<e&&l>t&&l<i){r[0]=c,r[1]=l;break}}}var cs=()=>{let n=Math.max(3,ui-Tn-Wn);St.faceT=Math.atan2(-Xn-Cn,n),ct.faceT=Math.atan2(-Cn-Xn,n)};function G_(n){Fc+=n;let e=De==="play"&&Ze[$e].who==="me",t=De==="play"&&Ze[$e].who==="him",i=1-Math.exp(-n*4.5);if(wi[0]||wi[1]){Fc=0;let[r,a,s]=M0.me,o=ai.me;o[0]=Bn(o[0]-wi[0]*2.1*n,-r,r),o[1]=Bn(o[1]+wi[1]*2.1*n,a,s)}!e&&(Mt.t>(Ht&&Mt.act==="spike"?.46:.28)||Fc<.1)&&(Xn+=(ai.me[0]-Xn)*i,Wn+=(ai.me[1]-Wn)*i),!t&&en.t>(Ht&&en.act==="spike"?.46:.28)&&De==="play"&&(Cn+=(ai.him[0]-Cn)*i,Tn+=(ai.him[1]-Tn)*i),cs()}function Qu(n,e,t,i){let[r,a,s]=k_[n];return[e+Er(-r,r)*i,t+Er(a,s)*i]}function $v(n,e,t=1){$e=n,lt=0,gn=!1,xn=null,pn=null;let i=Ze[n],r=Math.min(1,hs/18),a=.7+.3*r;He=cn.lerp(i.T,i.min,r)*t,Nn.copy(e);let s=Me?.free;Me&&(Me.free=!1),s&&i.act==="dig"&&(He=1.45);let o=i.act==="dig"&&!s?i.who==="him"?or:Rr:null,c=o&&Pi[o],l=o==="cut"?i.who==="him"?Xc:vl:0;if(i.who==="me"?(c&&(Wn=Bn(Wn+c.near,-1.6,1.7),Xn=Bn(Xn+l*.62,-2.2,2.2)),[Xn,Wn]=i.act==="dig"?Qu("dig",Xn,Wn,a):Qu(i.act,...ai.me,a),Ht&&(i.act==="spike"?(Wn=Er(1.95,2.2),Xn*=.75):i.act==="set"&&(Wn+=.45)),cs(),ci={act:i.act,p:ct.predict(i.act,Xn,Wn,Wt),r:Wt},rn.copy(Si(ci.p.clone())),Ht&&i.act==="spike"&&(rn.y+=xl)):([Cn,Tn]=i.act==="dig"?Qu("dig",Cn,Tn,a):Qu(i.act,...ai.him,a),c&&(Cn=Bn(Cn+(l?l*.95:gl*.55),-2.4,2.4),Tn=Bn(Tn+c.near,-1.8,1.8),gl=0),Ht&&(i.act==="spike"?(Tn=Er(1.8,2.1),Cn*=.75):i.act==="set"&&(Tn+=.45)),cs(),rn.copy(St.predict(i.act,Cn,Tn,Wt)),cr={act:i.act,p:rn.clone(),r:Wt},rn.z-=ui,Ht&&i.act==="spike"&&(rn.y+=xl),Xi&&rn.set(Bn(Cn+Xi.s*Er(1,1.5),-4.2,4.2),Wt,Math.min(-8.2,-ui+Tn-Er(.1,.9)))),o&&(He*=Bn(Math.hypot(rn.x-Nn.x,rn.z-Nn.z)/6.4,.85,1.3)*(i.who==="me"?cn.lerp(1.12,.84,Lf())*(1-.1*_f()):1)/(c.speed||1)),o&&i.who==="him"&&xf&&(He=Math.hypot(rn.x-Nn.x,rn.z-Nn.z)/(xf*(c.speed||1))),c?.time&&(He=c.time*Er(.96,1.06)),Me&&o&&(He=Math.max(.4,He)),tn.set(0,-Dr,0),c?(tn.y*=1+c.dip,tn.x=l*c.side,Ca=c.spin,Ta.set(-Math.sign(Nn.z-rn.z||1),0,0),l&&Ta.set(Ta.x*.55,-l*Math.sign(Nn.z-rn.z||1),0).normalize()):Ta.set(1,.2,0).normalize(),bt.copy(rn).sub(Nn).divideScalar(He).addScaledVector(tn,-.5*He),Ht&&i.act==="dig"&&i.who==="me"&&(d0(.05),tt.cat>1&&Math.random()<.05)){d0(-.02,!0);let h=_0();h&&(pn={k:h.k,kind:"tape",his:!0})}Ef=qi,qi=Math.round(bt.length()*3.6),i.who==="me"&&o&&!c.time&&Gt.rush(He),!Me&&i.who==="him"&&i.act==="spike"&&(Rr=Xg(mn[tt.cat].pool),vl=Math.random()<.5?-1:1),Be.cue(i.who==="me"?i.label:"",i.who==="me"&&c&&Rr!=="drive"&&tt.cat<4&&Ht<2?Pi[Rr].name:"")}function wv(n){let e=He-lt+(Ut>0?Ut:0),t=$e;for(;Ze[t].who!==n;)t=(t+1)%6,e+=cn.lerp(Ze[t].T,Ze[t].min,Math.min(1,hs/18));return[Ze[t].act,e]}function If(n,e,t){if(n!=="set"){$v(($e+1)%6,ze.position.clone(),t),Ir.v=n==="spike"?.24:.13,Ir.dir.copy(bt).normalize();return}Ut=zc,vf=t,Cf.copy(ze.position),Rf.copy(ze.position).add(gt(0,.085,e==="me"?-.045:.045))}function Yv(n,e){return e.copy(Nn).addScaledVector(bt,n).addScaledVector(tn,.5*n*n)}function Zv(){Ht=Qe.mode,Kn.mode=Ht,M0=Pf[Ht?1:0],ct.run=St.run=Ht>0,Xi=pn=null,hs=0,tt=$u(Qe.sel,Ht,vn),Be.play(tt),ai.me=[0,Ht?-.4:0],ai.him=[0,Ht?-.4:0],Xn=Wn=0,De="dead",hi=.45,Df()}var Cr=gt();function Df(){if(Me){K_();return}$e=5,lt=0,He=1,Ut=0,gn=!1,[Cn,Tn]=ai.him,cs(),cr={act:"set",p:St.predict("set",Cn,Tn,Wt),r:Wt},Cr.copy(cr.p),Cr.z-=ui,St.mover.cut(en.act,en.t,"set",1),Be.cue("")}var H_=.8,xn=null,yl=!1,Ea=0,wa=0,b0=()=>{if(De==="play"&&Ze[$e].who==="me"&&Ze[$e].act!=="spike"){w0(.5);return}yl=!0,Ea=0},Ur=()=>{yl=!1,Ea=0};function S0(){if(!yl)return;let n=Ea;if(Ur(),Ze[$e].act==="spike"){let e=fM();w0(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function w0(n=.65,e="drive",t=1){if(De!=="play"||gn||xn||Ut>0)return;let i=Ze[$e];if(i.who!=="me")return;let r=lt-He;if(r<-.45)return;let a=Math.abs(r)<=cl(i.act,1);if(or=e,Xc=t,!a){gn=!0,Be.miss(r<0?"Troppo presto":"Troppo tardi"),Gt.swing(),bt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),Nn.copy(ze.position),zf();return}if(r<-.01){xn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}Kv(n,r)}function Kv(n,e){let t=Ze[$e],i=Math.abs(e),r=cl(t.act,0),a=i<=r,s=a?"#":i<=r+(cl(t.act,1)-r)*.6?"+":"-",o=cM(),c=Pi[or];gn=!0,xn=null,N_=a?1:0,Me?(Ff(),Me.q={"#":1,"+":.88,"-":.74}[s]):hs++,ci={act:t.act,p:Si(ze.position.clone()),r:Wt},ci.p.y-=Zn,jc(Mt,t.act),ll().cut(Mt.act,0,Ze[ml($e)].act,2),ll().off.fill(0,19),t.act!=="spike"&&ll().off.fill(0,9),hl=1,ct.snap=!0,rs=t.act==="spike"?or:null,Gt.hit(rs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Bn(qi/60,.3,1):rs==="tip"?.3:rs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let l=i<=r*.42;if(Xi=Ht&&t.act==="spike"&&a&&(["drive","topspin"].includes(or)&&n>=.9&&l||or==="cut"&&n>=.6&&l||c.time&&tt.fast&&["drive","topspin"].includes(tt.last.at(-2)))?{s:or==="cut"?lM():Math.random()<.5?-1:1}:null,Me&&(Me.kill=!!Xi,Xi=null),If(t.act,"me",t.act==="spike"?(xf=cn.lerp(8.2,18.2,n)*(a?1:.93),1):cn.lerp(.84,1.26,n)),Ht&&t.act==="spike"){let d=_0();if(d){let p=Xv=d.h+(a?.12:-.04-.24*Bn((i-r)/(cl(t.act,1)-r),0,1));p<-.13&&!Xi?pn={k:d.k,kind:"net"}:p<0&&!Xi?(d0(-.02,!0),pn={k:d.k,kind:"tape"}):d0(.03)}}if(t.act==="spike"){let d=c.time?0:n;Av(c.time?.16:cn.lerp(.32,1.15,d)*(a?1:.8),"spike",Pt(d,.22,1)*(a?1:.85))}else t.act==="dig"?Av((a?1:.78)*cn.lerp(.6,1.05,n)*Bn(o/42,.8,1.15),"dig",.8*Pt(o,38,64)):(hn.y.v+=.22,hn.pitch.v+=.35);if(Me&&(t.act==="set"?$s({k:"c"}):t2(t.act)),pn?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(Me){tt.tot[h][s]++,t.act==="spike"&&(tt.top=Math.max(tt.top,qi)),a?Gt.note(Math.min(5,tt.hash++)):tt.hash=0,Be.tap(tt,{skill:h,grade:s,clean:l,shot:or,kmh:t.act==="spike"?qi:t.act==="dig"?o:0,early:e<0});return}let u=$g(tt,{skill:h,grade:s,clean:l,shot:or,p:n,kmh:qi,caught:o,his:Rr});Af=tt.pts,a&&Gt.note(tt.hash-1),u.zoneOn&&(Lt.zone=!0,yf=0),u.zoneOff&&(Lt.zone=!1),Be.touch(tt,u,{skill:h,grade:s,clean:l,shot:or,kmh:t.act==="spike"?qi:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Nc=[{x:0,v:0},{x:0,v:0}],_a=new Se,Tv=gt(),Mf=gt(),lf=gt(),Jv=gt(),Uf=0,Qv=1,Sa=0,e2=!1,p0=9;function Av(n,e,t=0){let i=e==="spike";bi=(i?.085:.075)*n,ol=(i?.2:.17)*n,c0=(i?1.75:1.35)*n,sl=(i?1.9:1.1)*n,h0=(i?1:.8)*n,ns=0,Mf.copy(ze.position),Jv.copy(bt),p0=0,e2=i,Sa=t,Uf=(i?t**2.4:.45*t**2)*Qv,Ir.v=(i?.4:.34)*n,i?(hn.pitch.v-=6.4*n,hn.roll.v+=3.2*n,hn.yaw.v+=2.9*n,hn.y.v-=1.3*n,hn.z.v-=1.8*n,Nc[1].v+=5*n):(hn.y.v-=2.9*n,hn.pitch.v-=4.2*n,hn.roll.v+=Er(-1.6,1.6),hn.z.v+=2.1*n,Nc[0].v-=6.5*n,Nc[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function zf(n){if(Me){Z_(n||{spike:"A",set:"E",dig:"D"}[Ze[$e].act]);return}Xi=pn=null,De="dead",hi=-.75,Ut=0,hs=0,tn.set(0,-Dr,0),Lt.zone=!1;let e=Zg(tt,n||{spike:"A",set:"E",dig:"D"}[Ze[$e].act]);Be.cue(""),Be.ground(tt),e||(T0=!0)}function W_(){Xi=null,De="dead",hi=-.95,Ut=0,bt.addScaledVector(tn,lt),bt.y=-bt.y*.55,bt.x*=.7,bt.z*=.7,tn.set(0,-Dr,0),Gt.bounce(1),Gt.crowd(1);let n=Yg(tt);Af=tt.pts,Be.cue(""),Be.point(tt,n)}function q_(){let n=pn;if(pn=null,Yv(n.k,ze.position),Me&&n.kind==="net"&&Ze[($e+5)%6].who==="him"){bt.set(bt.x*.1,-.4,-.55),ze.position.z=Ka-Wt*1.1,ze.position.y=Math.min(ze.position.y,Ns-.12),Kn.hit(ze.position,.34),Gt.net(1),De="dead",hi=-99,tn.set(0,-Dr,0);return}if(n.kind==="net"){bt.set(bt.x*.1,-.4,(ze.position.z>Ka,1*.55)),ze.position.z=Ka+Wt*1.1,ze.position.y=Math.min(ze.position.y,Ns-.12),Kn.hit(ze.position,.34),Gt.net(1),Be.miss("In rete"),zf("A");return}Kn.hit(ze.position,.13),Gt.net(.45),Be.tape(),Nn.copy(ze.position),Nn.y=Math.max(Nn.y,Ns+Wt),lt=0,He=n.d||Er(.72,.86),Me&&Ze[$e].who==="him"&&Nf(He+Me.w.rtt),tn.set(0,-Dr,0),bt.copy(rn).sub(Nn).divideScalar(He).addScaledVector(tn,-.5*He),Ca*=.3,qi=Math.round(bt.length()*3.6)}var T0=!1,hr=()=>performance.now()/1e3,jr=n=>Math.round(n*1e3)/1e3,Jn=null,Zr=null,Gc=!1,Ml=!1,Ic=null,cf=!1,$s=n=>Jn?.tx({n:Me?.n,...n}),Ev=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),zi=()=>{let n=Zr?.seat||0;return[Ev(Zr?.names[n])||"Tu",Ev(Zr?.names[1-n])||"Avversario"]},e0=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),X_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&e0(n.a,2,3)&&e0(n.c,3,900)&&e0(n.e,4,60)&&e0(n.w,2,3)&&(!n.shot||Object.hasOwn(Pi,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Ff=()=>{tt.rally++,tt.bestRally=Math.max(tt.bestRally,tt.rally),hs=tt.rally/2};function t2(n){let e=Ze[$e],t=e.who==="me",i=t?[Xn,Wn]:[Cn,Tn],r=Math.max(0,ol),a=t?Math.max(0,bi)*.97+.68*(r>.17?r-.085:r*r/.34):0;pn?.kind==="tape"&&(pn.d=Er(.72,.86)),$s({k:"h",act:n,i:($e+3)%6,d:jr(He),l:jr(a),a:i.map(jr),c:[-tn.x,tn.y,-tn.z].map(jr),e:[jr(Ca),-jr(Ta.x),jr(Ta.y),-jr(Ta.z)],shot:n==="spike"?or:0,cut:-Xc,w:ai.me.map(jr),net:pn?{k:jr(pn.k),kind:pn.kind,d:pn.d}:0,hard:n==="spike"&&Me.kill?1:0}),t||Nf(He+Me.w.rtt)}function j_(n,e){let t=He-lt;Me.rx.length&&!Me.visto&&(Me.visto=!0,Me.media+=(Bn(hr()-Me.nom,-.04,.16)-Me.media)*.3,Me.due=Math.min(Me.due,hr()+Math.max(.03,t/1.5)));let i=Me.due-hr();return bi>0?lt+e:i<=n?Math.min(He,lt+n*1.7):Math.min(He,lt+Bn(t*n/i,e*.4,n*1.7))}function Nf(n){Me.nom=hr()+n,Me.due=Me.nom+Bn(Me.media+.02,0,.13),Me.visto=!1,Me.asked=0}function Cv(n,e){De="play",Ff(),jc(en,n),St.mover.cut(n,0,Ze[ml($e)].act,2),Lr=n==="spike"?e:null,Gt.hit(Lr==="tip"?"set":n,Lr==="roll"?.45:Lr==="cut"?.75:.92,!1)}function $_(n){$e=n.i,lt=0,gn=!1,xn=null,Ut=0,Me.hard=!!n.hard,Ze[$e].act==="dig"&&(Me.q=1);let e=Ze[$e];He=n.d,Nn.copy(ze.position),[ai.him[0],ai.him[1]]=n.w,n.shot&&(Rr=n.shot,vl=n.cut),e.who==="me"?([Xn,Wn]=n.a,cs(),ci={act:e.act,p:ct.predict(e.act,Xn,Wn,Wt),r:Wt},rn.copy(Si(ci.p.clone()))):([Cn,Tn]=n.a,cs(),rn.copy(St.predict(e.act,Cn,Tn,Wt)),cr={act:e.act,p:rn.clone(),r:Wt},rn.z-=ui,Nf(n.d+n.l)),Ht&&e.act==="spike"&&(rn.y+=xl),tn.set(...n.c),Ca=n.e[0],Ta.set(n.e[1],n.e[2],n.e[3]),bt.copy(rn).sub(Nn).divideScalar(He).addScaledVector(tn,-.5*He),pn=n.net||null,Ef=qi,qi=Math.round(bt.length()*3.6);let t=e.act==="dig"&&n.shot&&Pi[n.shot];e.who==="me"&&t&&!t.time&&Gt.rush(He),n.act!=="set"&&(Ir.v=n.act==="spike"?.24:.13,Ir.dir.copy(bt).normalize()),Be.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Ht<2?t.name:"")}function Y_(){for(;;){let n=Me.rx[0];if(!n)return;if(n.n!==Me.n){Me.rx.shift();continue}let e=De==="play"?Ze[$e].who==="him"&&Ut<=0&&lt>=He-1e-4:De==="dead"&&hi>=.45&&Me.serve!==Me.seat&&lt>=He-.02;if(n.k==="c"){if(!e)return;Me.rx.shift(),Cv("set"),Ut=zc,Cf.copy(ze.position),Rf.copy(ze.position).add(gt(0,.085,.045))}else{if(n.act==="set"){if(!(De==="play"&&Ut>0&&Ut<=.001))return}else{if(!e)return;Cv(n.act,n.shot)}Me.rx.shift(),$_(n)}}}function Z_(n){De="dead",hi=-99,Ut=0,pn=null,xn=null,tn.set(0,-Dr,0),tt.tot[n]["="]++,tt.hash=0,Ur(),$s({k:"f",why:n}),Be.cue("")}function K_(){let n=Me.serve===Me.seat;$e=Me.tre?n?0:3:n?2:5,lt=0,He=1,Ut=0,gn=!0,pn=xn=null,Me.free=!0,Me.asked=0,Me.hard=!1,Me.q=1,tt.rally=0,hs=0,n?([Xn,Wn]=ai.me,cs(),ci={act:"set",p:ct.predict("set",Xn,Wn,Wt),r:Wt},Cr.copy(Si(ci.p.clone())),ll().cut(Mt.act,Mt.t,"set",1)):([Cn,Tn]=ai.him,cs(),cr={act:"set",p:St.predict("set",Cn,Tn,Wt),r:Wt},Cr.copy(cr.p),Cr.z-=ui,St.mover.cut(en.act,en.t,"set",1)),Be.cue("")}function J_(){De="play",ze.position.copy(Cr),Ca=2,Ff(),ci.p=Si(ze.position.clone()),jc(Mt,"set"),ll().cut("set",0,Ze[ml($e)].act,2),rs=null,hl=1,Gt.hit("set",.5,!0),$s({k:"c"}),If("set","me",1)}function bf(n){Be.contro(null),De="dead",hi=-1e9,Ut=0,pn=xn=null,Me.rx.length=0,Ur(),Be.cue(""),Be.clear(),Be.hold(n)}function n2(n){Me.n=n.n,Me.serve=n.serve,Me.score=n.score,Me.rx.length=0,Me.over=!1,De="dead",hi=-1.25,bt.set(0,0,0),tn.set(0,-Dr,0),Ut=0,pn=xn=Xi=null,Ur(),Be.hold(""),Be.score(Me),Be.say("+",n.serve===Me.seat?"Batti tu":`Batte ${zi()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function Q_(n){let e=Zr.cfg;Ht=e.mode,Kn.mode=Ht,M0=Pf[Ht?1:0],ct.run=St.run=Ht>0,Ze=e.tre?qv:y0,Me={w:Jn,tre:e.tre,seat:Zr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},Jn.active=!0,tt=$u(3,Ht,vn),tt.vs=!0,ks(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,Yr=!1,ct.onStep=A0,St.onStep=(t,i)=>Gt.step(i,!1),document.activeElement?.blur(),ai.me=[0,Ht?-.4:0],ai.him=[0,Ht?-.4:0],Xn=Wn=Cn=Tn=0,ze.position.set(0,Wt,-ui/2-.4),Be.duel(null),Be.titolo(""),(document.hidden||!document.hasFocus())&&Be.notifica(`${zi()[1]} ha accettato`,"La partita sta per cominciare."),Be.play(tt),n2(n),hi=-2.95,Be.clear(),Be.contro(zi(),e,t=>{Gt.note(t?4:9,t?.11:.14),t||Be.say("+",n.serve===Me?.seat?"Batti tu":`Batte ${zi()[1]}`,"Si va a 7, con due di scarto",1.6)})}function eM(n){let e=n.to===Me.seat;Me.n=n.n,Me.serve=n.serve,Me.score=n.score,Me.rx.length=0,De==="play"&&(bt.addScaledVector(tn,lt),tn.set(0,-Dr,0)),De="dead",hi=n.win?-1.9:-1.35,Ut=0,pn=xn=null,Ur(),Me.over=n.win,n.win&&$s({k:"s",tot:tt.tot,top:tt.top,best:tt.bestRally}),Be.cue(""),Be.score(Me);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Be.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${zi()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function i2(){De="over",Lt.zone=!1,Lt.live=!1,Jn.active=!1,Be.endVs({score:Me.score,seat:Me.seat,names:zi(),mine:{tot:tt.tot,top:tt.top},his:Me.his,best:tt.bestRally,cfg:Me.cfg,resa:Me.resa,fluido:c2(),solo:Qe.fluido}),Be.hold(""),!Me.resa&&Me.score[Me.seat]>Me.score[1-Me.seat]&&Gt.fanfare()}async function r2(n){if(n.place!==vn&&await Ra(n.place),await kc(n.ball),Ht=n.mode,Kn.mode=n.mode,De==="menu"||De==="over"){let e=Kn.mode;Kr(1/60),L0(),Ii(1/60),Kn.mode=e}}async function Bf(){if(cf=!0,!Ic){for(;cf;){cf=!1,Ic=r2(Zr.cfg);try{await Ic}catch(n){console.error(n),Be.duelNote("La sala non si carica, riprova"),Ic=null;return}Ic=null}Jn&&Ml&&!document.hidden&&Jn.tx({k:"ok"})}}function tM(n){if(n.k==="room"){let e=1-n.seat,t=Zr,i=n.on[e],r=i&&n.ready[e];Zr=n,!Me&&!Gc&&n.phase==="lobby"&&(r&&!t?.ready[e]?Rv(1):i&&!t?.on[e]?Rv(0):!i&&t?.on[e]&&Be.titolo("")),Be.duelRoom(n,zi(),Gc),Me&&De==="over"&&Be.rematch(n,zi()),Ml&&!n.ready[n.seat]&&(n.phase!=="end"||Me?.bis)&&Bf();return}if(n.k==="go"){if(!Zr)return;!Me||Me.over||De==="over"?Q_(n):n2(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];Jn=null,Me&&Of(),Be.duel({guest:!0,dead:e});return}if(n.k==="bye"){Me&&De==="over"&&Be.rematch(null,zi());return}if(!Me){n.k==="giu"&&Be.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?De!=="over"&&bf("Linea caduta, mi ricollego"):n.k==="wait"?De!=="over"&&bf(n.who===Me.seat?"Riprendo la partita":n.off?`${zi()[1]} si \xE8 scollegato, aspetto che torni`:`${zi()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?X_(n)&&Me.rx.length<12?Me.rx.push(n):window.SCARTO=n:n.k==="p"?eM(n):n.k==="via"?(De!=="over"&&(Me.resa=!0,i2()),Be.rematch(null,zi())):n.k==="s"&&(Me.his=n,De==="over"&&Be.hisStats(n))}function Rv(n){let e=zi()[1]==="Avversario"?"Il tuo avversario":zi()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>Gt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Be.titolo(t),(document.hidden||!document.hasFocus())&&Be.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function nM(){document.hidden?(Jn.tx({k:"away"}),Me&&De!=="over"&&bf("")):(Jn.nudge(),Me&&(Lt.live=De!=="over"),Ml&&(De!=="over"||Me?.bis)&&Bf())}function iM({code:n,guest:e,name:t,tre:i}){Gc=!!e,Ml=!e;let r=n||hv();return Jn?.close(),Jn=pv(r,()=>({n:Qe.nome||"",host:!Gc,cfg:{mode:Qe.mode,tre:Qe.tre,place:Qe.place,ball:Qe.ball}}),tM),dv(r)}function rM(){ks(),Ml=!0,Jn?.tx({k:"nome",n:Qe.nome||""}),Bf()}function aM(){xa(Qe),Jn&&!Gc&&!Me&&Jn.tx({k:"cfg",cfg:{mode:Qe.mode,tre:Qe.tre,place:Qe.place,ball:Qe.ball}})}function sM(){Me&&(Me.bis=!0,Jn?.tx({k:"ok"}))}async function Of(){let n=Me;Jn?.bye(),Jn=Zr=null,Ml=!1,Me=null,Be.contro(null),Be.titolo(""),Ze=y0,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Be.hold(""),Be.duel(null),(n||vn!==Qe.place||t0!==Qe.ball||Kn.mode!==Qe.mode)&&(De="menu",Lt.live=!1,Ur(),C0(),$c(),Be.menu(!1),Zn=$r=0,await r2(Qe).catch(()=>{}))}function oM(){T0=!1,De="over",Lt.zone=!1,Lt.live=!1;let n=tv(Qe,tt);Be.end(tt,n),n.promo&&Gt.fanfare()}var lM=()=>Xc,cM=()=>Ze[$e].act==="dig"?qi:Ef;function Lv(){let n=Ze[$e];jc(en,n.act),St.mover.cut(n.act,0,Ze[ml($e)].act,2),Lr=n.act==="spike"?Rr:null,Gt.hit(Lr==="tip"?"set":n.act,Lr==="roll"?.45:Lr==="cut"?.75:.92,!1),If(n.act,"him")}var Dc=gt();function hM(n){let e=Ze[$e],t=De==="play"&&e.who==="me"&&!gn&&!xn&&Ut<=0&&He-lt<.8&&!jv();t&&(Oe.toScreen(rn,Dc),Be.at(Dc.x,Dc.y)),Be.marker(t?{x:Dc.x,y:Dc.y,left:He-lt,win:cl(e.act,0)}:null,n)}var uM=()=>De!=="play",ba=gt(0,-9,0),Pv=gt(),Iv=gt(),a0=0,hf=gt(),Ta=gt(1,.2,0).normalize(),Uc=gt(),Ca=3,s0=0,hl=0,uf=0,tl=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),hn={y:tl(4.2,.72),pitch:tl(4.6,.7),roll:tl(4,.72),yaw:tl(4.4,.72),x:tl(3.6,.8),z:tl(3.4,.75)},Hi=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function A0(n,e){hn.y.v-=.14*e,hn.pitch.v-=.05*e,hn.roll.v+=n*.06*e,Gt.step(e,!0)}var nl=(n,e,t,i)=>Math.sin(is*n*.09+i)*.6+Math.sin(is*e*.09+i*2.1)*.4;function dM(n,e,t,i){let r=De==="play"&&Ze[$e].who==="me"&&t==="spike"&&!gn&&Ut<=0;yl&&r&&!xn&&(Ea=Math.min(1,Ea+e/H_));let a=r&&(yl||xn)?Pt(xn?xn.p:Ea,0,1):0;wa+=(a-wa)*(1-Math.exp(-e*(a>wa?14:9)));let s=wa*(1-Pt(-i,-.16,-.02));if(s<.002)return n;let o=(c,l,h,u)=>{let d=Math.hypot(n[c]+=l*s,n[c+1]+=h*s,n[c+2]+=u*s);n[c]/=d,n[c+1]/=d,n[c+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=1*s,n[4]-=2*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.05,.1,-.06),o(22,0,.04,-.16)),n}function Dv(n,e,t,i){let r=Pt(e,.4,.85)*Pt(t,.35,.95),a=i?1:.4,s=Math.sin(is*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(is*1.9+i),n[1]+=r*(3+.7*a*Math.sin(is*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(is*1.9+i+.5),n}function Uv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Pt(t.t,0,.07)*(1-Pt(t.t,.2,.5));return e==="topspin"?(n[27]-=34*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function pM(n,e,t){if(e!=="spike"||!Pi[Rr].time||t>.6)return n;let i=Pt(.6-t,0,.28)*(Rr==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var zv=(n,e,t)=>n+cn.clamp(e-n,-9*t,14*t);function Kr(n){let e=n;bi>0?(bi-=n,e=n*.03):ol>0&&(ol-=n,e=n*cn.lerp(1,.32,Bn(ol/.17,0,1)));let t=(_,I)=>_&&I<.34?_==="tip"?.45:_==="roll"?.72:1:1;Me&&Y_(),is+=e,en.t+=e*t(Lr,en.t),Mt.t+=e*t(rs,Mt.t);{let _=tt.zone&&De==="play"?1:0;Ar+=(_-Ar)*(1-Math.exp(-n*(_?2.2:5))),Ar<.002&&(Ar=0),js.zone=qn.zone=Oe.zone=Ar,_&&(yf-=n)<=0&&(yf=1.05,Gt.heart())}if(De==="play"&&Ut>0){Ut-=e;let _=1-Math.max(0,Ut)/zc;ze.position.lerpVectors(Cf,Rf,_*_),ze.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Ut<=0&&Me&&Ze[$e].who==="him"?Ut=5e-4:Ut<=0&&(Ca=.8,$v(($e+1)%6,ze.position.clone(),vf),vf=1,Me&&t2("set"))}else if(De==="play"){let _=Ze[$e],I=Me&&_.who==="him";I?lt=j_(n,e):lt+=e*(xn?xn.rate:1);let B=(_.act==="dig"?.045:.12)/Math.hypot(bt.x+tn.x*He,bt.y+tn.y*He,bt.z);Yv(I&&lt>=He?He+B*(1-Math.exp(-Math.max(0,hr()-Me.due)/B)):lt<=He?lt:_.who==="me"?He+B*(1-Math.exp((He-lt)/B)):He,hf),ze.position.copy(hf),pn&&lt>=pn.k?q_():(_.who==="me"&&!gn&&lt>He&&(ci.p.copy(Si(hf.clone())),ci.p.y-=Zn),xn&&lt>=He?(lt=He,ze.position.copy(rn),Kv(xn.p,xn.err)):I?hr()-Math.max(Me.due,Me.asked||0)>3.5&&(Me.asked=hr(),$s({k:"x"})):_.who==="him"&&lt>=He?(ze.position.copy(rn),Xi?W_():Lv()):_.who==="me"&&!gn&&lt>He+cl(_.act,1)&&(gn=!0,jc(Mt,_.act),Mt.t=lt-He,Be.miss("Non l'hai toccata"),Gt.swing(),Nn.copy(ze.position),bt.addScaledVector(tn,lt),lt=0,zf()))}else if(De==="dead")if(hi+=e,hi<.45&&hi-e<=.45)bt.y-=Dr*e,ze.position.addScaledVector(bt,e),ze.position.y<Wt&&(ze.position.y=Wt,bt.y<-.6&&Gt.bounce(Math.min(1,-bt.y/6)),Oc?(bt.y*=-.16,bt.x*=.35,bt.z*=.35):(bt.y*=-.62,bt.x*=.8,bt.z*=.8));else{if(Me?.over){i2();return}if(T0){oM();return}hi-e<.45&&(Be.clear(),Df()),lt+=e;let _=Math.min(1,lt/He),I=_<.35?0:(_-.35)/.65;ze.position.set(Cr.x,Cr.y,Cr.z);let B=1.08;_<.35?ze.position.y=B:ze.position.y=B+(Cr.y-B)*I+4*.55*I*(1-I);let C=Me&&Me.serve===Me.seat;ze.position.z+=(C?-.1:.1)*(1-I),Me?_>=1&&C?J_():lt>He+4&&hr()-(Me.asked||0)>4&&(Me.asked=hr(),$s({k:"x"})):_>=1&&(De="play",ze.position.copy(Cr),Ca=2,Lv())}else De==="menu"&&ze.position.set(0,1.05,-ui+.32);ze.rotateOnWorldAxis(Ta,e*Ca),Ir.v*=Math.exp(-e*26),Gv(),n0.copy(bt),De==="play"&&n0.addScaledVector(tn,lt),E_(n0.length()),fl.position.set(ze.position.x,.006,ze.position.z),fl.material.opacity=ur?0:cn.clamp(1-ze.position.y/4,.15,1),Kn.update(e),qn.tick(e),G_(e);let i="set",r=9,a="spike",s=9;if(De==="play"){if([i,r]=wv("him"),[a,s]=wv("me"),Ze[$e].who==="me"&&gn&&Ut>0)s=9;else if(Ze[$e].who==="me"&&!gn){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else De==="dead"&&hi>=.45&&(Me&&Me.serve===Me.seat?(a="set",s=Math.max(.001,He-lt)):r=Math.max(.001,He-lt));if(De==="play"&&Ut>0)if(Ze[$e].who==="him"){let _=ml($e);i=Ze[_].act,r=9}else a=Ze[ml($e)].act,s=9;St.feet(e,en.act,en.t,en.id,i,r,"n"+u0+i+(De==="dead"),Cn,Tn);{let _=bv(en,i,r),I=bv(Mt,a,s);Zn>.05&&I<=.05&&A0(1,1.5),$r>.05&&_<=.05&&Gt.step(1,!1),$r=_,Zn=I,ss.position.y=$r,os.position.y=Zn,St.air=Pt($r,.02,xl*.75),ct.air=Pt(Zn,.02,xl*.75)}Uc.copy(ze.position),Uc.z+=ui,Uc.y-=$r;let o=Math.max(cr&&i===cr.act&&r<9?Np(i,0,r):0,en.act&&en.t<.2?1-Pt(en.t,en.act==="set"?zc:0,en.act==="set"?.18:.11):0);s0=zv(s0,o,e);let c=cr?{...cr,p:en.t<.2&&Ut>0&&Ze[$e].who==="him"?Uc:cr.p}:null;St.pose(Sv(Uv(pM(Dv(St.mover.update(e,en.act,en.t,i,r),en.t,r,1.3),i,r),Lr,en,vl),en,i,r),e,Uc,c,s0);let l=Math.max(ci&&a===ci.act&&(!gn||De==="dead"&&Me&&hi>=.45)&&s<9?Np(a,0,s):0,Mt.t<.2?1-Pt(Mt.t,Mt.act==="set"?zc:0,Mt.act==="set"?.2:.11):0);hl=zv(hl,l,e),ct.feet(e,Mt.act,Mt.t,Mt.id,a,s,"m"+u0+a+(De==="dead"),Xn,Wn);let h=Dv(ll().update(e,Mt.act,Mt.t,a,s),Mt.t,s,0),u=Si(ze.position.clone());u.y-=Zn,dM(h,e,a,s),Uv(h,rs,Mt,Xc),Sv(h,Mt,a,s),ct.pose(h,e,u,ci?{...ci,p:Ut>0&&Ze[$e].who==="me"?u:ci.p}:null,hl);for(let[_,I]of[[0,"L"],[1,"R"]]){let B=Nc[_],C=n/4;for(let V=0;V<4;V++)B.v+=(-7100*B.x-58*B.v)*C*(bi>0?.12:1),B.x+=B.v*C*(bi>0?.12:1);ct.side[I].arm.jolt=B.x}F_(),D_(ct,Mi),Mi.y+=Zn;{let _=-Math.sin(ct.face),I=-Math.cos(ct.face),B=-9;for(let V of ls)B=Math.max(B,(V.shoulder.x-Mi.x)*_+(V.shoulder.z-Mi.z)*I+Math.max(0,V.shoulder.y-Mi.y+.17)*.6);B+=U_;let C=.5*(B+Math.sqrt(B*B+.0016));Mi.x+=_*C,Mi.z+=I*C}_l.position.set(Mi.x,Mi.y+.02,Mi.z+.17);for(let _ in hn){let I=hn[_],B=4,C=e/B;for(let V=0;V<B;V++)I.v+=(-I.k*I.x-I.c*I.v)*C,I.x+=I.v*C}let d=ze.position.x-Mi.x,p=ze.position.y-Mi.y,m=Math.max(.8,Mi.z-ze.position.z),v=De==="play"&&Ze[$e].who==="me",f=v&&Ze[$e].act==="dig"&&!gn?Pt(-(He-lt),-.45,-.12):Mt.act==="dig"&&Mt.t<.5?1-Pt(Mt.t,.25,.5):0,g=De==="menu"?-.03:Bn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let x=v&&Mt.act==="set"&&Ut>0||v&&Ze[$e].act==="set"&&!gn?Pt(-(He-lt),-.65,-.15):Mt.act==="set"&&Mt.t<.3?1-Pt(Mt.t,.1,.3):0;g+=(.16-g)*x;{let _=Me?.tre&&v&&!gn&&Ze[($e+5)%6].who==="me"&&Ut<=0?Pt(He-lt,.1,.34):0;uf+=(_-uf)*(1-Math.exp(-e*9)),g+=(Bn(Math.atan2(p,m)*.62,-.1,.62)-g)*uf}l0+=(f-l0)*(1-Math.exp(-e*9)),i0+=(g-i0)*(1-Math.exp(-e*8)),r0+=(Bn((-Math.atan2(d,m)-ct.face)*(v&&Ze[$e].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-r0)*(1-Math.exp(-e*8));let y=Pt(ct.hip.distanceTo(Pv)/Math.max(e,.001),.6,2.2);Pv.copy(ct.hip),a0+=(y-a0)*(1-Math.exp(-e*7));let M=Hi*(9e-4+.0016*a0),P=new Un().setFromQuaternion(ct.W[2],"YXZ");{let _=Math.max(1-Pt(Mt.t,.2,.45),v&&!gn?Pt(-(He-lt),-.4,-.15):0),I=ba.distanceTo(Mi)>.6,B=-ct.hip.x,C=-ct.hip.z;qs.w&&Math.hypot(B-qs.x,C-qs.z)<.5&&(ba.x+=B-qs.x,ba.z+=C-qs.z,ba.y+=Zn-qs.y),qs.set(B,Zn,C,1),ba.lerp(Mi,I?1:1-Math.exp(-e*cn.lerp(11,60,_)))}$t.position.set(ba.x+hn.x.x*Hi+nl(17,29,43,1)*M*.8,ba.y+hn.y.x*Hi+nl(19,31,47,2)*M*.9,ba.z+hn.z.x*Hi+nl(15,27,41,3)*M*.6),$t.rotation.set(i0+hn.pitch.x*Hi+nl(21,33,52,4)*M,ct.face+r0+hn.yaw.x*Hi+nl(18,31,49,5)*M,-P.z*.45*Hi+hn.roll.x*Hi+nl(16,28,45,6)*M*1.2),bi<=0&&(c0*=Math.exp(-n*6.2),sl*=Math.exp(-n*cn.lerp(9,4.6,Sa)),sl<.06&&(sl=0)),h0*=Math.exp(-n*(bi>0?1:9)),ns+=n,Oe.kick=1-Bn(.115*c0*Hi,0,.205)+.075*wa*Hi,Oe.hit=h0*Hi,Oe.freeze=bi>0;{let _=Uf*Hi,I=ns/.6;Oe.toScreen(Mf,Tv,_a),Oe.rings[0].set(_a.x,_a.y,.19+(.45+.85*_)*(1-Math.exp(-ns*4.2)),I<1?_*Pt(ns,0,.07)*(1-I)**1.4:0),bi<=0&&(p0+=e),[.035,.08,.14].forEach((B,C)=>{let V=p0-B,W=Oe.rings[C+1];if(!e2||_<=0||V<=0||V>.46){W.w=0;return}lf.copy(Mf).addScaledVector(Jv,B);let X=lf.distanceTo($t.position);Oe.toScreen(lf,Tv,_a),W.set(_a.x,_a.y,(Wt*1.35+.5*(1-Math.exp(-V*6)))/Math.max(.5,X),_*.95*Pt(V,0,.08)*(1-V/.46)**1.4)}),Oe.flutter.value.set(.0075*_*Math.exp(-ns*5.5),ns)}Oe.rush=(ur?1:.6)*Hi*(.045+.06*Sa)*sl,Oe.toScreen(ss.position.clone().setY(1.3),Iv,Oe.focus);let A=Mt.act!=="set"&&!uM()?(.45+1.05*Sa)*(1-Pt(Mt.t,.1+.08*Sa,.34+.16*Sa)):0,O=v&&!gn&&Ze[$e].act==="spike"?Pt(-(He-lt),-.15,-.03)*(.35+.95*wa):0;{let _=ze.position.distanceTo($t.position);Oe.toScreen(ze.position,Iv,_a),Oe.keep.set(_a.x,_a.y,Wt/Math.max(.3,_)*1.25,bi>0?1:0),Oe.him.copy(Hn.him)}Oe.shutter=.04*Math.max(A,O),Oe.cap=bi>0?.05+.09*Sa:O>A?.08+.12*wa:.07+.33*Sa,Oe.ball.set(ze.position.x,ze.position.y,ze.position.z,Wt*(1-Ir.v*.3)),[[St,1],[ct,-1]].forEach(([_,I],B)=>["L","R"].forEach((C,V)=>{let W=_.side[C].foot.p;Hn.feet[B*2+V].set(W.x*I,W.y+(_.side[C].foot.lift||0)+(B?$r:Zn)*1,W.z*I-(B?0:ui),.17)})),Oe.cull.length||Oe.cull.push({o:St.root,s:new ni(gt(),1.5)},{o:ct.root,s:new ni(gt(),.86)}),Oe.cull[0].s.center.set(St.hip.x,1.1+$r,St.hip.z-ui),Oe.cull[1].s.center.set(-ct.hip.x,.72+Zn,-ct.hip.z),Hn.him.set(St.hip.x,0,St.hip.z-ui,Bc),Hn.ball.set(ze.position.x,ze.position.y,ze.position.z,Wt),hM(n)}var Pr=null,Sf=0,E0=null,Aa=[],bl=new Set;function fM(){for(let o of["Down","Up","Left","Right"])if(bl.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=Aa.findIndex(o=>n-o[0]<140),t=Aa.at(-1),i=Aa[Math.max(0,e-1)];if(Aa=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var C0=()=>{Pr=null,wi=[0,0]},An=null,Fv=(n,e)=>{let t=n/(An?44:70),i=-e/(An?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},$c=()=>{An=null,wi=[0,0],Be.stick(null)};addEventListener("pointerdown",n=>{if(De==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!An&&n.clientX<innerWidth*.42){An={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(An.o,An.o);return}lr={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(De==="menu"||De==="over"||Yr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!An&&n.clientX<innerWidth*.42){An={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(An.o,An.o);return}Pr===null&&(E0=n.pointerId,Pr=n.clientX,Sf=n.clientY,Aa=[[performance.now(),Pr,Sf]],b0())}});addEventListener("pointermove",n=>{if(An&&n.pointerId===An.id){wi=Fv(n.clientX-An.o[0],n.clientY-An.o[1]),Be.stick(An.o,[n.clientX,n.clientY]);return}if(lr&&n.pointerId===lr.id){let e=2.6/Math.min(innerWidth,innerHeight);At.yaw-=(n.clientX-lr.x)*e,At.pitch=Bn(At.pitch-(n.clientY-lr.y)*e,-1.2,1.25),lr.x=n.clientX,lr.y=n.clientY;return}Pr===null||n.pointerId!==E0||(Aa.push([performance.now(),n.clientX,n.clientY]),Aa.length>40&&Aa.shift(),n.pointerType!=="touch"&&(wi=Fv(n.clientX-Pr,n.clientY-Sf)),Math.abs(n.clientX-Pr)>42&&(gl=Math.sign(n.clientX-Pr)))});addEventListener("pointerup",n=>{if(lr?.id===n.pointerId){lr=null;return}if(An&&n.pointerId===An.id){$c();return}n.pointerId===E0&&Pr!==null&&(Aa.push([performance.now(),n.clientX,n.clientY]),Pr=null,An||(wi=[0,0]),S0())});addEventListener("pointercancel",n=>{lr?.id===n.pointerId&&(lr=null),An&&n.pointerId===An.id?$c():n.pointerId===E0&&(Pr=null,An||(wi=[0,0]),Ur())});var Sl=new Set,wf={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},a2=()=>{let n=0,e=0;for(let i of Sl)n+=wf[i][0],e+=wf[i][1];let t=Math.hypot(n,e)||1;wi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{s2=e.shiftKey});addEventListener("keydown",n=>{wf[n.code]&&(Sl.add(n.code),a2())});addEventListener("keyup",n=>{Sl.delete(n.code)&&a2()});addEventListener("blur",()=>{Sl.clear(),bl.clear(),C0(),Ur()});addEventListener("keydown",n=>{if(n.code==="Space"&&De==="visit"){n.preventDefault(),n.repeat||At.jump();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((De==="menu"||De==="over")&&Yc&&!Yr&&!Me&&!Be.panel()&&n.target.tagName!=="INPUT"?De==="menu"?Be.start():R0():Yr||b0())),n.code.startsWith("Arrow")&&(bl.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(gl=-1),n.code==="ArrowRight"&&(gl=1),n.code==="Escape"&&!Be.panel()&&(Yr?l2():Zc())});addEventListener("keyup",n=>{n.code==="Space"&&S0(),bl.delete(n.code)});var Yc=!1;function R0(){Yc&&(ks(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,Yr=!1,ct.onStep=A0,St.onStep=(n,e)=>Gt.step(e,!1),document.activeElement?.blur(),Zv())}function mM(n){ur=n,En.castShadow=ur,js.fine=ur,dl(),S_("q").textContent="Qualit\xE0: "+(ur?"alta":"veloce")}var s2=!1,lr=null,df=0,f0=1,kf=n=>{for(let e of[ss,os,qc,ze,_l,fl])e.visible=!n;if(n)for(let e of Vc)e.visible=!1};async function Vf(){await _c().catch(()=>{}),Jt.relief.value=ur?1:0,Jt.ampio.value=matchMedia("(pointer:coarse)").matches&&(Qe.place==="panini"||Qe.place==="mandela")?0:1,js.vicino=!0,vn==="palestra"?At.gym():(await At.load(vn,Rn,as),At.place(qn.cfg),vn==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{At.spots[t]&&(At.spots[t].name=e)})),ks(),Gt.passi(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,De="visit",Yr=!1,kf(!0);let n=vn!=="palestra";At.group.visible=n,qn.walls=!n,Kn.mode=1,Ar=0,js.zone=qn.zone=Oe.zone=0,f0=Oe.dof,Oe.dof=0;for(let e of Hn.feet)e.set(0,-9,-900,.16);Hn.him.set(0,0,-900,1.78),Hn.ball.set(0,-9,-900,.1),Oe.him.copy(Hn.him),Oe.rig=null,Object.assign(Oe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Oe.rings)e.w=0;Oe.keep.w=0,At.go(0),Be.visit(At.spots.map(e=>e.name),e=>At.go(e),()=>At.jump()),document.activeElement?.blur()}function o2(){De="menu",js.vicino=!1,Jt.relief.value=0,Oe.kick=1,kf(!1),At.group.visible=!1,qn.walls=!0,Kn.mode=Qe.mode,Oe.dof=f0,Oe.rig=ls,Lt.live=!1,lr=null,wi=[0,0],Sl.clear(),$c(),Be.menu(!1),Kr(1/60)}function m0(n){Kn.update(n),qn.tick(n);let e=bl,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);At.yaw+=t*1.7*n,At.pitch=Bn(At.pitch+i*1.2*n,-1.2,1.25);let r=At.update(n,wi[0],wi[1],s2);df+=r,At.atterrato&&(At.atterrato=!1,Gt.step(1,!0,At.sotto())),df>.78&&(df=0,Gt.step(.7,!0,At.sotto())),At.eye($t.position),$t.rotation.set(At.pitch,At.yaw,0)}function Zc(){if(De==="visit"){o2();return}if(Me){hr()-(Me.esc||-9)<3?Of():(Me.esc=hr(),Be.note("Tocca di nuovo per abbandonare la sfida"));return}De!=="play"&&De!=="dead"||(Yr=!0,Ur(),C0(),$c(),Lt.zone=!1,Lt.live=!1,Be.menu(!0))}function l2(){Yr=!1,Lt.live=!0,document.activeElement?.blur(),document.body.className="play"+(tt.zone?" zone":""),Lt.zone=!!tt.zone}var Be=ov({save:Qe,go:R0,resume:l2,pause:Zc,onCat:()=>xa(Qe),onVisit:()=>Vf(),duel:{can:af,open:iM,accept:rM,change:aM,leave:()=>Of(),again:sM},onPick:async(n,e)=>{n==="mode"?(Qe.mode=e,xa(Qe),Kn.mode=e):n==="place"?(await Ra(e),Qe.place=e,xa(Qe)):(await kc(e),Qe.ball=e,xa(Qe)),Yc&&(Kr(1/60),n!=="mode"&&L0(),Ii(1/60))},audio:n=>{Qe.vol=n,xa(Qe),Lt.vol=n/100},toggles:{q:()=>(Oe.scale=1,rl=0,mM(!ur),"Qualit\xE0: "+(ur?"alta":"veloce")),lens:()=>(Oe.wide=!Oe.wide,dl(),"Ottica: "+(Oe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(!Ko){if(Jn){nM(),document.hidden&&Me&&Lt.sleep();return}document.hidden?(De==="visit"?(Sl.clear(),bl.clear(),wi=[0,0]):Zc(),Lt.sleep()):De==="visit"&&(Lt.live=!0)}});function L0(){let n=[];zt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Oe.warm=!0,Ii(1/60),Ii(1/60),Oe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var pf=performance.now(),ul=!1,rl=0,Nv=0,il=[],Tr={n:0,s:0,k:0,di:null},c2=()=>Tr.n>300?{fps:Math.round(Tr.n/Tr.s),salti:Math.round(Tr.k/Tr.s*60)}:null;function gM(n){let e=Me||"solo";if(Tr.di!==e){let t=Tr.di==="solo"&&c2();t&&(Qe.fluido=t),Object.assign(Tr,{n:0,s:0,k:0,di:e})}Tr.n++,Tr.s+=n,n>.025&&Tr.k++}function Tf(n){let e=(n-pf)/1e3,t=Math.min(.05,e);if(pf=n,(De==="menu"||De==="over")&&e<.08&&!ul){pf=n-e*1e3,requestAnimationFrame(Tf);return}if(De==="visit"&&!ul)m0(t),Ii(t);else if(!ul&&!Yr&&!Be.busy&&ls.length&&(De==="play"&&e<.5&&gM(e),Kr(t),Ii(t),De==="play"&&e<.25&&rl<3&&(il.push(e),il.length>=150&&Ze[$e].who==="him"&&Ze[$e].act!=="dig"))){il.sort((r,a)=>r-a);let i=il[il.length>>1];il.length=0,rl&&Math.abs(i-Nv)<.0012?(rl=9,Oe.scale=1,dl()):i>.025&&rl<2&&(rl++,Nv=i,Oe.scale*=.86,dl())}requestAnimationFrame(Tf)}var vM=async()=>{await kc(Qe.ball).catch(()=>(Qe.ball="v200w",kc())),Qe.place!=="palestra"&&await Ra(Qe.place).catch(()=>(Qe.place="palestra",Ra("palestra"))),Kn.mode=Qe.mode},ff=0,mf=n=>n.then(e=>(ff++,window.avvio?.(.42+ff*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][ff]),e));window.avvio?.(.42);Promise.all([mf(P_()),mf(C_()),mf(vM())]).then(async()=>{if(window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),Yc=!0,Kr(1/60),L0(),Ko){await(await import("./showcase.js?v=82")).showcase(xM());return}{let n=af&&uv();n&&Be.duel({guest:!0,code:n})}if(Be.ready(),requestAnimationFrame(Tf),location.hash.startsWith("#misura")){let n=Qe.place;ul=!0,lv({gl:Rn.getContext(),relief:e=>{Jt.relief.value=e},async play(e){await _c(),await Ra(e),Qe.place=e,R0();for(let t=0;t<30;t++)Kr(1/60);for(let t=0;t<4;t++)Ii(1/60)},playStep(){Kr(1/900),Ii(1/60)},stop(){De!=="menu"&&Zc()},async visit(e){await Vf(),At.go(2);for(let t=0;t<4;t++)m0(1/60),Ii(1/60)},visitStep(){At.yaw+=.012,m0(1/60),Ii(1/60)},leave(){o2(),Qe.place=n}},Hs.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Be.fail("Errore di caricamento")});Rn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(xa(Qe),location.reload()):(Zc(),Be.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});function xM(){ul=!0;let n=!1,e=null,t=new Map,i={alto:"2026-06-21T13:00",basso:"2026-06-21T18:40",sera:"2026-06-21T22:30"},r=(...s)=>{let o=[],c=new Set,l=(h,u)=>{if(!(!h||typeof h!="object"||c.has(h)||u>7||h.isObject3D||h.isSkeleton||h.isMaterial||h.isBufferGeometry||h.isTexture)){if(c.add(h),ArrayBuffer.isView(h)){h.length<4e3&&o.push([h,null,h.slice()]);return}if(!(Array.isArray(h)&&h.length>400))for(let d of Object.keys(h)){let p=h[d];p===null||["number","boolean","string","undefined"].includes(typeof p)?o.push([h,d,p]):typeof p=="object"&&(o.push([h,d,p]),l(p,u+1))}}};for(let h of s)l(h,0);return()=>{for(let[h,u,d]of o)if(u===null)h.set(d);else try{h[u]=d}catch{}}},a=()=>{for(let s in hn)hn[s].x=hn[s].v=0;for(let s of Nc)s.x=s.v=0};return T_&&(qn.leggero=!0,At.leggero=.354),{salva:Qe,ui:Be,lens:Oe,camera:$t,sfx:Gt,update:Kr,press:b0,letGo:S0,hit:w0,render:()=>Ii(1/60),palla:()=>ze.position.toArray().map(s=>+s.toFixed(4)),manuale:()=>n,ferma:s=>{n=s},aria:s=>{Qv=s},suona(){ks(),Lt.live=!0,Lt.vol=.8},scalda:L0,info:()=>({state:De,step:$e,left:He-lt,mio:Ze[$e].who==="me",act:Ze[$e].act,holdT:Ut,judged:gn,pend:!!xn,pressed:yl,colpita:gn}),async prepara(s,o,c){Bu(i[o]),await Ra(s);let l=null;if(c){await _c().catch(()=>{}),await At.load(vn,Rn,as),At.place(qn.cfg),this.giro(!0),$t.position.set(0,2.4,2),$t.rotation.set(0,0,0);let h=At.parts.map(u=>[u,u.frustumCulled]);for(let[u]of h)u.frustumCulled=!1;Ii(1/60);for(let[u,d]of h)u.frustumCulled=d;this.giro(!1),l=At.scorta()}else Ii(1/60);t.set(s+o,[qn.scorta(),l,as])},sala(s,o){Bu(i[o]);let[c,l,h]=t.get(s+o);kv(s,c(Rn),h),l?.()},giro(s){if(Jt.relief.value=s&&ur?1:0,js.vicino=s,kf(s),At.group.visible=s,qn.walls=!s,s){De="visit",document.body.className="visit",Kn.mode=1,Ar=0,js.zone=qn.zone=Oe.zone=0,Oe.dof&&(f0=Oe.dof),Oe.dof=0;for(let o of Hn.feet)o.set(0,-9,-900,.16);Hn.him.set(0,0,-900,1.78),Hn.ball.set(0,-9,-900,.1),Oe.him.copy(Hn.him),Oe.rig=null,Object.assign(Oe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let o of Oe.rings)o.w=0;Oe.keep.w=0}else Oe.kick=1,Oe.dof=f0,Oe.rig=ls,De="menu"},respira(s){Kn.update(s),qn.tick(s),At.update(s,0,0,!1)},menu(){De="menu",Ur(),Be.menu(!1)},scena({mode:s,tre:o}){e??=r(St,ct,en,Mt),e(),Me=null,Ur(),C0(),Ze=o?qv:y0,Qe.mode=s,Object.assign(en,{act:"set",t:9,id:"h0"}),Object.assign(Mt,{act:"dig",t:9,id:"m0"}),Cn=Tn=Xn=Wn=i0=r0=wa=Ea=bi=ol=c0=sl=h0=Uf=Sa=s0=hl=Ar=a0=is=u0=gl=Zn=$r=0,ns=p0=Fc=9,rs=Lr=null,cr=ci=null,xn=null,Ca=3,Ir.v=0,a(),ba.set(0,-9,0),T0=!1,ct.onStep=A0,St.onStep=(c,l)=>Gt.step(l,!1),Zv(),Df(),hi=.45,o&&($e=2);for(let c=0;c<40;c++)Kr(1/60*.001)}}}location.hash==="#test"&&(window.vp={lens:Oe,flare:Hc,get specchio(){return g0},scene:zt,disegna:()=>Ii(1/60),ora:async n=>(Bu(n),await Ra(vn),Nu.el),vs:()=>Me,filo:()=>Jn,judged:()=>gn,due:()=>Me&&Me.due-hr(),steps:()=>Ze[$e],setCharge:n=>{Ea=n},visit:At,micU:Jt,loadMicro:_c,gl:()=>Rn.getContext(),enter:Vf,stroll:(n,e=0,t=0)=>{wi=[e,t],m0(n)},audio:Lt,pickBall:kc,lastNet:()=>Xv,place:Ra,mode:n=>{Qe.mode=n},dbg:()=>({off:[+(-ct.hip.x+Xn).toFixed(2),+(ct.hip.z-Wn).toFixed(2)],hoff:[+(St.hip.x-Cn).toFixed(2),+(St.hip.z-Tn).toFixed(2)],jm:Zn,jh:$r,netAct:pn,killAt:Xi,kills:tt.kills,balls:tt.balls,cov:jv(),from:Nn.toArray(),to:rn.toArray(),on:_0()}),room:()=>[Lt.room,Lt.state],run:()=>tt,ui:()=>Be,save:()=>Qe,shots:()=>[or,Rr,vl],setHis:(n,e=1)=>{Rr=n,vl=e},ball:()=>ze.position.toArray(),zone:()=>Ar,over:()=>De==="over",look:(n,e,t)=>{let i=St;for(let c of["L","R"]){let l=i.side[c].foot;l.k=1,l.lift=0,l.p.set(c==="L"?.17:-.17,0,0),l.yaw=0;for(let h of rr[n].steps)if(h.f===c&&e>=h.t0){let u=l.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);l.p.lerpVectors(u,gt(h.x,0,h.z),p),l.p.y=Math.sin(Math.PI*d)*h.h,l.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,Wt),a=r.clone().add(gt(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));ze.position.copy(a),ze.position.z-=ui,Gv(),i.pose(vc(n,e,new Float64Array(29)),1,a,null,0);let s=$t.position.clone(),o=$t.fov;Oe.wide=!1,$t.fov=34,$t.aspect=innerWidth/innerHeight,$t.updateProjectionMatrix(),t?$t.position.set(4.2,1.15,-ui+.2):$t.position.set(0,1.25,-ui+4.4),$t.lookAt(0,1.1,-ui+.15),qc.visible=os.visible=!1,Rn.render(zt,$t)},start:()=>R0(),hit:w0,press:b0,letGo:S0,charge:()=>[Ea,wa],step:n=>Kr(n),cam:()=>[$t,Oe],gap:()=>{let n=gc(Mt.act,ct.side.L.arm,ct.side.R.arm,Wt),e=Si(ze.position.clone());return n.distanceTo(e)*100},pend:()=>xn,my:()=>Mt,arms:()=>($t.updateMatrixWorld(),Oe.arms(1/60),ls),draw:n=>Ii(n),manual:n=>ul=n,rig:()=>St,self:()=>ct,CLIPS:rr,probe:()=>{let n=(e,t)=>new U(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[St,ct])e.root.updateWorldMatrix(!0,!0);return{st:De,step:$e,kL:St.side.L.foot.k,kR:St.side.R.foot.k,sL:ct.side.L.foot.k,sR:ct.side.R.foot.k,fk:["L","R"].map(e=>n(St,e)),sk:["L","R"].map(e=>n(ct,e)),w:St.side.R.arm.wrist.toArray(),hip:St.P[0].toArray(),mhip:ct.P[0].toArray(),mw:ct.side.R.arm.wrist.toArray(),eye:Mi.toArray(),cam:$t.position.toArray().concat($t.rotation.toArray().slice(0,3)),b:ze.position.toArray(),kmh:qi,hs:bi}},info:()=>({hold:Ut,state:De,step:$e,left:He-lt,streak:hs,score:Af,ready:Yc,kmh:qi,tris:Rn.info.render.triangles,calls:Rn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
