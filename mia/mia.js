var Xn=Uint8Array,Qa=Uint16Array,bv=Int32Array,yf=new Xn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xf=new Xn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sv=new Xn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_f=function(n,e){for(var t=new Qa(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new bv(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Mf=_f(yf,2),bf=Mf.b,wv=Mf.r;bf[28]=258,wv[258]=28;var Sf=_f(xf,0),Tv=Sf.b,jx=Sf.r,vu=new Qa(32768);for(vt=0;vt<32768;++vt)Qi=(vt&43690)>>1|(vt&21845)<<1,Qi=(Qi&52428)>>2|(Qi&13107)<<2,Qi=(Qi&61680)>>4|(Qi&3855)<<4,vu[vt]=((Qi&65280)>>8|(Qi&255)<<8)>>1;var Qi,vt,po=(function(n,e,t){for(var i=n.length,r=0,a=new Qa(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Qa(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Qa(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[vu[u]>>l]=c}else for(o=new Qa(i),r=0;r<i;++r)n[r]&&(o[r]=vu[s[n[r]-1]++]>>15-n[r]);return o}),fo=new Xn(288);for(vt=0;vt<144;++vt)fo[vt]=8;var vt;for(vt=144;vt<256;++vt)fo[vt]=9;var vt;for(vt=256;vt<280;++vt)fo[vt]=7;var vt;for(vt=280;vt<288;++vt)fo[vt]=8;var vt,wf=new Xn(32);for(vt=0;vt<32;++vt)wf[vt]=5;var vt;var Av=po(fo,9,1);var Ev=po(wf,5,1),mu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},gi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},gu=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Cv=function(n){return(n+7)/8|0},Rv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xn(n.subarray(e,t))};var Lv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vi=function(n,e,t){var i=new Error(e||Lv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,vi),!t)throw i;return i},Pv=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,m=e.d,v=e.m,p=e.n;if(!r||h&&!f)return o?new Xn(0):t.subarray(0,e.b||0);o&&(t=new Xn(r*3));var g=function(C){var S=t.length;if(C>S){var P=new Xn(Math.max(S*2,C));P.set(t),t=P}};do{if(!f){h=gi(n,u,1);var x=gi(n,u+1,3);if(u+=3,x)if(x==1)f=Av,m=Ev,v=9,p=5;else if(x==2){var L=gi(n,u,31)+257,A=gi(n,u+10,15)+4,T=L+gi(n,u+5,31)+1;u+=14;for(var D=new Xn(T),z=new Xn(19),O=0;O<A;++O)z[Sv[O]]=gi(n,u+O*3,7);u+=A*3;for(var k=mu(z),te=(1<<k)-1,Q=po(z,k,1),O=0;O<T;){var j=Q[gi(n,u,te)];u+=j&15;var y=j>>4;if(y<16)D[O++]=y;else{var ee=0,q=0;for(y==16?(q=3+gi(n,u,3),u+=2,ee=D[O-1]):y==17?(q=3+gi(n,u,7),u+=3):y==18&&(q=11+gi(n,u,127),u+=7);q--;)D[O++]=ee}}var Z=D.subarray(0,L),K=D.subarray(L);v=mu(Z),p=mu(K),f=po(Z,v,1),m=po(K,p,1)}else vi(1);else{var y=Cv(u)+4,b=n[y-4]|n[y-3]<<8,R=y+b;if(R>r){l&&vi(0);break}c&&g(d+b),t.set(n.subarray(y,Math.min(R,y+t.length-d)),d),e.b=d+=b,e.p=u=R*8,e.f=h;continue}if(u>s){l&&vi(0);break}}c&&g(d+131072);for(var $=(1<<v)-1,G=(1<<p)-1,J=u;;J=u){var ee=f[gu(n,u)&$],ie=ee>>4;if(u+=ee&15,u>s){l&&vi(0);break}if(ee||vi(2),ie<256)t[d++]=ie;else if(ie==256){J=u,f=null;break}else{var he=ie-254;if(ie>264){var O=ie-257,re=yf[O];he=gi(n,u,(1<<re)-1)+bf[O],u+=re}var w=m[gu(n,u)&G],E=w>>4;w||vi(3),u+=w&15;var K=Tv[E];if(E>3){var re=xf[E];K+=gu(n,u)&(1<<re)-1,u+=re}if(u>s){l&&vi(0);break}c&&g(d+131072);var B=d+he;if(d<K){var M=a-K,_=Math.min(K,B);for(M+d<0&&vi(3);d<_;++d)t[d]=i[M+d]}for(;d<B;++d)t[d]=t[d-K]}}e.l=f,e.p=J,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=m,e.n=p)}while(!h&&(c||d<t.length));return d!=t.length&&o?Rv(t,0,d):t.subarray(0,d)};var Iv=new Xn(0);var Dv=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&vi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Uv=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Tf(n,e){var t=Dv(n),i=n.length-t-8,r=Uv(n);return(i<0||r>i*1032)&&vi(6,"invalid gzip data"),Pv(n.subarray(t,-8),{i:2},e&&e.out||new Xn(r),e&&e.dictionary)}var Nv=typeof TextDecoder<"u"&&new TextDecoder,Fv=0;try{Nv.decode(Iv,{stream:!0}),Fv=1}catch{}var kl=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Tf(e):e).slice().buffer};var sm=0,rd=1,om=2;var ad=1,jc=2,Bi=3,Rs=0,Jn=1,At=2,Wr=0,Yo=1,sd=2,od=3,ld=4,Yc=5,Ls=100,lm=101,cm=102,hm=103,um=104,$c=200,dm=201,pm=202,fm=203,Zc=204,$o=205,mm=206,gm=207,vm=208,ym=209,xm=210,_m=211,Mm=212,bm=213,Sm=214,Jc=0,Kc=1,Qc=2,Zo=3,eh=4,th=5,nh=6,ih=7,wm=0,Tm=1,Am=2,fr=0,Em=1,Cm=2,Rm=3,rh=4,Lm=5,Pm=6,Im=7,Xu="attached",Dm="detached",cd=300,Ma=301,ba=302,ah=303,sh=304,Jo=306,Un=1e3,gs=1001,fc=1002,oi=1003,Um=1004;var Ko=1005;var gn=1006,oh=1007;var bi=1008;var Si=1009,hd=1010,ud=1011,Ps=1012,lh=1013,qr=1014,An=1015,En=1016,ch=1017,hh=1018,Is=1020,dd=35902,Nm=1021,Fm=1022,$t=1023,zm=1024,Bm=1025,vs=1026,pa=1027,Ds=1028,uh=1029,Om=1030,pd=1031;var fd=1033,dh=33776,ph=33777,fh=33778,mh=33779,md=35840,gd=35841,vd=35842,yd=35843,xd=36196,_d=37492,Md=37496,bd=37808,Sd=37809,wd=37810,Td=37811,Ad=37812,Ed=37813,Cd=37814,Rd=37815,Ld=37816,Pd=37817,Id=37818,Dd=37819,Ud=37820,Nd=37821,gh=36492,Fd=36494,zd=36495,km=36283,Bd=36284,Od=36285,kd=36286;var wo=2300,mc=2301,pc=2302,ju=2400,Yu=2401,$u=2402;var Vm=3201;var Gm=0,Hm=1,mr="",Vt="srgb",fa="srgb-linear",To="linear",wt="srgb";var da=7680;var Wm=512,qm=513,Xm=514,Vd=515,jm=516,Ym=517,$m=518,Zm=519,Zu=35044;var Gd="300 es",ma=2e3,Ao=2001,lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,fs=Math.PI/180,ys=180/Math.PI;function Xr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(wn[255&n]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[255&e]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[63&t|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[255&i]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Ju(n,e){return(n%e+e)%e}function Mo(n,e,t){return(1-t)*n+t*e}function ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:fs,RAD2DEG:ys,generateUUID:Xr,clamp:$e,euclideanModulo:Ju,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Mo,damp:function(n,e,t,i){return Mo(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Ju(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Af=n);let e=Af+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*fs},radToDeg:function(n){return n*ys},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Dn,denormalize:ds},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=r[0],p=r[3],g=r[6],x=r[1],y=r[4],b=r[7],R=r[2],L=r[5],A=r[8];return a[0]=s*v+o*x+l*R,a[3]=s*p+o*y+l*L,a[6]=s*g+o*b+l*A,a[1]=c*v+h*x+u*R,a[4]=c*p+h*y+u*L,a[7]=c*g+h*b+u*A,a[2]=d*v+f*x+m*R,a[5]=d*p+f*y+m*L,a[8]=d*g+f*b+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yu.makeScale(e,t)),this}rotate(e){return this.premultiply(yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yu=new Fe;function Hd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jm(){let n=xs("canvas");return n.style.display="block",n}var Ef={};function Sa(n){n in Ef||(Ef[n]=!0,console.warn(n))}function Km(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function Qm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function e0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Cf=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zv(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===wt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===wt&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?To:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:e,whitePoint:i,transfer:To,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var dt=zv();function sr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ms(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var es,gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=xs("canvas")),es.width=e.width,es.height=e.height;let i=es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*sr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*sr(t[i]/255)):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bv=0,Eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(xu(r[s].image)):a.push(xu(r[s]))}else a=xu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ov=0,Gt=class n extends lr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Xr(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=cd,Gt.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,R=(g+1)/2,L=(h+d)/4,A=(u+v)/4,T=(m+p)/4;return y>b&&y>R?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=L/i,a=A/i):b>R?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=L/r,a=T/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=A/a,r=T/a),this.set(i,r,a,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends lr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Gt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _s=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let R=Math.sqrt(y),L=Math.atan2(R,g*x);p=Math.sin(p*L)/R,o=Math.sin(o*L)/R}let b=o*x;if(l=l*p+d*b,c=c*p+f*b,h=h*p+m*b,u=u*p+v*b,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _u.copy(this).projectOnVector(e),this.sub(_u)}reflect(e){return this.sub(_u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_u=new I,Lf=new Ye,Fn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,yi):yi.fromBufferAttribute(a,s),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vl.copy(i.boundingBox)),Vl.applyMatrix4(e.matrixWorld),this.union(Vl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Gl.subVectors(this.max,mo),ts.subVectors(e.a,mo),ns.subVectors(e.b,mo),is.subVectors(e.c,mo),Rr.subVectors(ns,ts),Lr.subVectors(is,ns),la.subVectors(ts,is);let t=[0,-Rr.z,Rr.y,0,-Lr.z,Lr.y,0,-la.z,la.y,Rr.z,0,-Rr.x,Lr.z,0,-Lr.x,la.z,0,-la.x,-Rr.y,Rr.x,0,-Lr.y,Lr.x,0,-la.y,la.x,0];return!!Mu(t,ts,ns,is,Gl)&&(t=[1,0,0,0,1,0,0,0,1],!!Mu(t,ts,ns,is,Gl)&&(Hl.crossVectors(Rr,Lr),t=[Hl.x,Hl.y,Hl.z],Mu(t,ts,ns,is,Gl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(yi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new I,new I,new I,new I,new I,new I,new I,new I],yi=new I,Vl=new Fn,ts=new I,ns=new I,is=new I,Rr=new I,Lr=new I,la=new I,mo=new I,Gl=new I,Hl=new I,ca=new I;function Mu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ca.fromArray(n,a);let o=r.x*Math.abs(ca.x)+r.y*Math.abs(ca.y)+r.z*Math.abs(ca.z),l=e.dot(ca),c=t.dot(ca),h=i.dot(ca);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kv=new Fn,go=new I,bu=new I,hn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(bu)),this.expandByPoint(go.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new I,Su=new I,Wl=new I,Pr=new I,wu=new I,ql=new I,Tu=new I,cr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Su.copy(e).add(t).multiplyScalar(.5),Wl.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Su);let a=.5*e.distanceTo(t),s=-this.direction.dot(Wl),o=Pr.dot(this.direction),l=-Pr.dot(Wl),c=Pr.lengthSq(),h=Math.abs(1-s*s),u,d,f,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Su).addScaledVector(Wl,d),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,a){wu.subVectors(t,e),ql.subVectors(i,e),Tu.crossVectors(wu,ql);let s,o=this.direction.dot(Tu);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Pr.subVectors(this.origin,e);let l=s*this.direction.dot(ql.crossVectors(Pr,ql));if(l<0)return null;let c=s*this.direction.dot(wu.cross(Pr));if(c<0||l+c>o)return null;let h=-s*Pr.dot(Tu);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),a=1/rs.setFromMatrixColumn(e,1).length(),s=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Gv)}lookAt(e,t,i){let r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ir.crossVectors(i,jn),Ir.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ir.crossVectors(i,jn)),Ir.normalize(),Xl.crossVectors(jn,Ir),r[0]=Ir.x,r[4]=Xl.x,r[8]=jn.x,r[1]=Ir.y,r[5]=Xl.y,r[9]=jn.y,r[2]=Ir.z,r[6]=Xl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],x=i[3],y=i[7],b=i[11],R=i[15],L=r[0],A=r[4],T=r[8],D=r[12],z=r[1],O=r[5],k=r[9],te=r[13],Q=r[2],j=r[6],ee=r[10],q=r[14],Z=r[3],K=r[7],$=r[11],G=r[15];return a[0]=s*L+o*z+l*Q+c*Z,a[4]=s*A+o*O+l*j+c*K,a[8]=s*T+o*k+l*ee+c*$,a[12]=s*D+o*te+l*q+c*G,a[1]=h*L+u*z+d*Q+f*Z,a[5]=h*A+u*O+d*j+f*K,a[9]=h*T+u*k+d*ee+f*$,a[13]=h*D+u*te+d*q+f*G,a[2]=m*L+v*z+p*Q+g*Z,a[6]=m*A+v*O+p*j+g*K,a[10]=m*T+v*k+p*ee+g*$,a[14]=m*D+v*te+p*q+g*G,a[3]=x*L+y*z+b*Q+R*Z,a[7]=x*A+y*O+b*j+R*K,a[11]=x*T+y*k+b*ee+R*$,a[15]=x*D+y*te+b*q+R*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],x=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,y=m*d*c-h*p*c-m*l*f+s*p*f+h*l*g-s*d*g,b=h*v*c-m*u*c+m*o*f-s*v*f-h*o*g+s*u*g,R=m*u*l-h*v*l-m*o*d+s*v*d+h*o*p-s*u*p,L=t*x+i*y+r*b+a*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/L;return e[0]=x*A,e[1]=(v*d*a-u*p*a-v*r*f+i*p*f+u*r*g-i*d*g)*A,e[2]=(o*p*a-v*l*a+v*r*c-i*p*c-o*r*g+i*l*g)*A,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*A,e[4]=y*A,e[5]=(h*p*a-m*d*a+m*r*f-t*p*f-h*r*g+t*d*g)*A,e[6]=(m*l*a-s*p*a-m*r*c+t*p*c+s*r*g-t*l*g)*A,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*A,e[8]=b*A,e[9]=(m*u*a-h*v*a-m*i*f+t*v*f+h*i*g-t*u*g)*A,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*A,e[12]=R*A,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*p+t*u*p)*A,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*p-t*o*p)*A,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,m=a*u,v=s*h,p=s*u,g=o*u,x=l*c,y=l*h,b=l*u,R=i.x,L=i.y,A=i.z;return r[0]=(1-(v+g))*R,r[1]=(f+b)*R,r[2]=(m-y)*R,r[3]=0,r[4]=(f-b)*L,r[5]=(1-(d+g))*L,r[6]=(p+x)*L,r[7]=0,r[8]=(m+y)*A,r[9]=(p-x)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=rs.set(r[0],r[1],r[2]).length(),s=rs.set(r[4],r[5],r[6]).length(),o=rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],xi.copy(this);let l=1/a,c=1/s,h=1/o;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===ma)f=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Ao)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,m,v;if(o===ma)m=(s+a)*u,v=-2*u;else{if(o!==Ao)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new I,xi=new we,Vv=new I(0,0,0),Gv=new I(1,1,1),Ir=new I,Xl=new I,jn=new I,Pf=new we,If=new Ye,rn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Hv=0,Df=new I,as=new Ye,nr=new we,jl=new I,vo=new I,Wv=new I,qv=new Ye,Uf=new I(1,0,0),Nf=new I(0,1,0),Ff=new I(0,0,1),zf={type:"added"},Xv={type:"removed"},ss={type:"childadded",child:null},Au={type:"childremoved",child:null},mn=class n extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new rn,i=new Ye,r=new I(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new Fe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jl.copy(e):jl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(vo,jl,this.up):nr.lookAt(jl,vo,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),as.setFromRotationMatrix(nr),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xv),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,qv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};mn.DEFAULT_UP=new I(0,1,0),mn.DEFAULT_MATRIX_AUTO_UPDATE=!0,mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new I,ir=new I,Eu=new I,rr=new I,os=new I,ls=new I,Bf=new I,Cu=new I,Ru=new I,Lu=new I,Pu=new Ze,Iu=new Ze,Du=new Ze,Mi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){_i.subVectors(r,t),ir.subVectors(i,t),Eu.subVectors(e,t);let s=_i.dot(_i),o=_i.dot(ir),l=_i.dot(Eu),c=ir.dot(ir),h=ir.dot(Eu),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)!==null&&rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,rr.x),l.addScaledVector(s,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Pu.setScalar(0),Iu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,i),Du.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Pu,a.x),s.addScaledVector(Iu,a.y),s.addScaledVector(Du,a.z),s}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),ir.subVectors(e,t),_i.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),.5*_i.cross(ir).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;os.subVectors(r,i),ls.subVectors(a,i),Cu.subVectors(e,i);let l=os.dot(Cu),c=ls.dot(Cu);if(l<=0&&c<=0)return t.copy(i);Ru.subVectors(e,r);let h=os.dot(Ru),u=ls.dot(Ru);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(os,s);Lu.subVectors(e,a);let f=os.dot(Lu),m=ls.dot(Lu);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ls,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Bf.subVectors(a,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Bf,o);let g=1/(p+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(os,s).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Ju(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Uu(s,a,e+1/3),this.g=Uu(s,a,e),this.b=Uu(s,a,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=t0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return dt.fromWorkingColorSpace(Tn.copy(this),e),65536*Math.round($e(255*Tn.r,0,255))+256*Math.round($e(255*Tn.g,0,255))+Math.round($e(255*Tn.b,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,r=Tn.g,a=Tn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Vt){dt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,r=Tn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Yl);let i=Mo(Dr.h,Yl.h,t),r=Mo(Dr.s,Yl.s,t),a=Mo(Dr.l,Yl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new De;De.NAMES=t0;var jv=0,Br=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==da&&(i.stencilFail=this.stencilFail),this.stencilZFail!==da&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==da&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$n=class extends Br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ar=Yv();function Yv(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function $v(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),ar.floatView[0]=n;let e=ar.uint32View[0],t=e>>23&511;return ar.baseTable[t]+((8388607&e)>>ar.shiftTable[t])}function Zv(n){let e=n>>10;return ar.uint32View[0]=ar.mantissaTable[ar.offsetTable[e]+(1023&n)]+ar.exponentTable[e],ar.floatView[0]}var Us={toHalfFloat:$v,fromHalfFloat:Zv},Kt=new I,$l=new pe,je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),i=Dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),i=Dn(i,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),i=Dn(i,this.array),r=Dn(r,this.array),a=Dn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zu&&(e.usage=this.usage),e}};var Ro=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lo=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Le=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jv=0,ai=new we,Nu=new mn,cs=new I,Yn=new Fn,yo=new Fn,cn=new I,tt=class n extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?Lo:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Fe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Yn.min,yo.min),Yn.expandByPoint(cn),cn.addVectors(Yn.max,yo.max),Yn.expandByPoint(cn)):(Yn.expandByPoint(yo.min),Yn.expandByPoint(yo.max))}Yn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)cn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(e,c),cn.add(cs)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,d=new pe,f=new pe,m=new pe,v=new I,p=new I;function g(T,D,z){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,z),d.fromBufferAttribute(a,T),f.fromBufferAttribute(a,D),m.fromBufferAttribute(a,z),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let O=1/(f.x*m.y-m.x*f.y);isFinite(O)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(O),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(O),o[T].add(v),o[D].add(v),o[z].add(v),l[T].add(p),l[D].add(p),l[z].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,D=x.length;T<D;++T){let z=x[T],O=z.start;for(let k=O,te=O+z.count;k<te;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new I,b=new I,R=new I,L=new I;function A(T){R.fromBufferAttribute(r,T),L.copy(R);let D=o[T];y.copy(D),y.sub(R.multiplyScalar(R.dot(D))).normalize(),b.crossVectors(L,D);let z=b.dot(l[T])<0?-1:1;s.setXYZW(T,y.x,y.y,y.z,z)}for(let T=0,D=x.length;T<D;++T){let z=x[T],O=z.start;for(let k=O,te=O+z.count;k<te;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new we,ha=new cr,Zl=new hn,kf=new I,Jl=new I,Kl=new I,Ql=new I,Fu=new I,ec=new I,Vf=new I,tc=new I,Oe=class extends mn{constructor(e=new tt,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ec.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Fu.fromBufferAttribute(u,e),s?ec.addScaledVector(Fu,h):ec.addScaledVector(Fu.sub(t),h))}t.add(ec)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(a),ha.copy(e.ray).recast(e.near),Zl.containsPoint(ha.origin)===!1&&(ha.intersectSphere(Zl,kf)===null||ha.origin.distanceToSquared(kf)>(e.far-e.near)**2))return;Of.copy(a).invert(),ha.copy(e.ray).applyMatrix4(Of),i.boundingBox!==null&&ha.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ha)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let x=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));x<y;x+=3)r=nc(this,g,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);m<v;m+=3)r=nc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));x<y;x+=3)r=nc(this,g,e,i,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);m<v;m+=3)r=nc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function nc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Jl),n.getVertexPosition(l,Kl),n.getVertexPosition(c,Ql);let h=(function(u,d,f,m,v,p,g,x){let y;if(y=d.side===1?m.intersectTriangle(g,p,v,!0,x):m.intersectTriangle(v,p,g,d.side===0,x),y===null)return null;tc.copy(x),tc.applyMatrix4(u.matrixWorld);let b=f.ray.origin.distanceTo(tc);return b<f.near||b>f.far?null:{distance:b,point:tc.clone(),object:u}})(n,e,t,i,Jl,Kl,Ql,Vf);if(h){let u=new I;Mi.getBarycoord(Vf,Jl,Kl,Ql,u),r&&(h.uv=Mi.getInterpolatedAttribute(r,o,l,c,u,new pe)),a&&(h.uv1=Mi.getInterpolatedAttribute(a,o,l,c,u,new pe)),s&&(h.normal=Mi.getInterpolatedAttribute(s,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Mi.getNormal(Jl,Kl,Ql,d.normal),h.face=d,h.barycoord=u}return h}var hr=class n extends tt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function m(v,p,g,x,y,b,R,L,A,T,D){let z=b/A,O=R/T,k=b/2,te=R/2,Q=L/2,j=A+1,ee=T+1,q=0,Z=0,K=new I;for(let $=0;$<ee;$++){let G=$*O-te;for(let J=0;J<j;J++){let ie=J*z-k;K[v]=ie*x,K[p]=G*y,K[g]=Q,c.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[g]=L>0?1:-1,h.push(K.x,K.y,K.z),u.push(J/A),u.push(1-$/T),q+=1}}for(let $=0;$<T;$++)for(let G=0;G<A;G++){let J=d+G+j*$,ie=d+G+j*($+1),he=d+(G+1)+j*($+1),re=d+(G+1)+j*$;l.push(J,ie,re),l.push(ie,he,re),Z+=6}o.addGroup(f,Z,D),f+=Z,d+=q}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=wa(n[t]);for(let r in i)e[r]=i[r]}return e}function Wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var n0={clone:wa,merge:Cn},Ht=class extends Br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Or=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ma}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ur=new I,Gf=new pe,Hf=new pe,nn=class extends Or{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ys*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*fs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ys*Math.atan(Math.tan(.5*fs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Hf),t.subVectors(Hf,Gf)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*fs*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,Ms=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(hs,1,e,t);r.layers=this.layers,this.add(r);let a=new nn(hs,1,e,t);a.layers=this.layers,this.add(a);let s=new nn(hs,1,e,t);s.layers=this.layers,this.add(s);let o=new nn(hs,1,e,t);o.layers=this.layers,this.add(o);let l=new nn(hs,1,e,t);l.layers=this.layers,this.add(l);let c=new nn(hs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ma)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ao)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Po=class extends Gt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ma,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Po(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hr(5,5,5),a=new Ht({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Oe(r,a),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=gn),new Ms(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Io=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jx=new I;var Kx=new I,Qx=new I,e_=new I,t_=new pe,n_=new pe,i_=new we,r_=new I,a_=new I,s_=new I,o_=new pe,l_=new pe,c_=new pe;var h_=new I,u_=new I;var Wf=new I,qf=new Ze,Xf=new Ze,Kv=new I,jf=new we,ic=new I,zu=new hn,Yf=new we,Bu=new cr,ur=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xu,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ic),this.boundingSphere.expandByPoint(ic)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(r),e.ray.intersectsSphere(zu)!==!1&&(Yf.copy(r).invert(),Bu.copy(e.ray).applyMatrix4(Yf),this.boundingBox!==null&&Bu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;qf.fromBufferAttribute(r.attributes.skinIndex,e),Xf.fromBufferAttribute(r.attributes.skinWeight,e),Wf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Xf.getComponent(a);if(s!==0){let o=qf.getComponent(a);jf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Kv.copy(Wf).applyMatrix4(jf),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},un=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends Gt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new we,Qv=new we,Ni=class n{constructor(e=[],t=[]){this.uuid=Xr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new we;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Qv;$f.multiplyMatrices(o,t[a]),$f.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Vn(t,e,e,$t,An);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new un),this.bones.push(s),this.boneInverses.push(new we().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Vr=class extends je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new we,Zf=new we,rc=[],Jf=new Fn,e1=new we,xo=new Oe,_o=new hn,Fi=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,e1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Jf.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),_o.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,us),Zf.multiplyMatrices(i,us),xo.matrixWorld=Zf,xo.raycast(e,rc);for(let s=0,o=rc.length;s<o;s++){let l=rc[s];l.instanceId=a,l.object=this,t.push(l)}rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(r*this.count),r,this.count,Ds,An));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Ou=new I,t1=new I,n1=new Fe,Ui=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ou.subVectors(i,t).cross(t1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ou),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n1.getNormalMatrix(e),r=this.coplanarPoint(Ou).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ua=new hn,ac=new I,dr=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,a=new Ui,s=new Ui){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],v=r[10],p=r[11],g=r[12],x=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-a,d-c,p-f,b-g).normalize(),i[1].setComponents(l+a,d+c,p+f,b+g).normalize(),i[2].setComponents(l+s,d+h,p+m,b+x).normalize(),i[3].setComponents(l-s,d-h,p-m,b-x).normalize(),i[4].setComponents(l-o,d-u,p-v,b-y).normalize(),t===ma)i[5].setComponents(l+o,d+u,p+v,b+y).normalize();else{if(t!==Ao)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ua.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ua.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ua)}intersectsSprite(e){return ua.center.set(0,0,0),ua.radius=.7071067811865476,ua.applyMatrix4(e.matrixWorld),this.intersectsSphere(ua)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ac.x=r.normal.x>0?e.max.x:e.min.x,ac.y=r.normal.y>0?e.max.y:e.min.y,ac.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ku=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},d_=new we,p_=new De(1,1,1),f_=new dr,m_=new Fn,g_=new hn,v_=new I,y_=new I,x_=new I,__=new Ku,M_=new Oe;var b_=new I,S_=new I,w_=new we,T_=new cr,A_=new hn,E_=new I,C_=new I;var R_=new I,L_=new I;var P_=new we,I_=new cr,D_=new hn,U_=new I;var Qt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Do=class extends Gt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends Gt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==vs&&h!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vs&&(i=qr),i===void 0&&h===pa&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new pe:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],a=[],s=[],o=new I,l=new we;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new I)}a[0]=new I,s[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos($e(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ss=class extends Zn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends Ss{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var sc=new I,ku=new qd,Vu=new qd,Gu=new qd,ws=class extends Zn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(sc.subVectors(r[0],r[1]).add(r[0]),o=sc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(sc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=sc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),ku.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,p),Vu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,p),Gu.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,p)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Vu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Gu.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ku.calc(h),Vu.calc(h),Gu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kf(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function bo(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function So(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var No=class extends Zn{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(So(e,r.x,a.x,s.x,o.x),So(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Zn{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(So(e,r.x,a.x,s.x,o.x),So(e,r.y,a.y,s.y,o.y),So(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Zn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Zn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Zn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bo(e,r.x,a.x,s.x),bo(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Zn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bo(e,r.x,a.x,s.x),bo(e,r.y,a.y,s.y),bo(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Kf(o,l.x,c.x,h.x,u.x),Kf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:ws,CubicBezierCurve:No,CubicBezierCurve3:xc,EllipseCurve:Ss,LineCurve:Fo,LineCurve3:_c,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Bo,SplineCurve:Oo}),bc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Mc[r.type]().fromJSON(r))}return this}},Ts=class extends bc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new zo(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new No(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ss(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class n extends tt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=$e(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new I,d=new pe,f=new I,m=new I,v=new I,p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-p,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-p,f.z=0*g,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,b=Math.sin(y),R=Math.cos(y);for(let L=0;L<=e.length-1;L++){u.x=e[L].x*b,u.y=e[L].y,u.z=e[L].x*R,s.push(u.x,u.y,u.z),d.x=x/t,d.y=L/(e.length-1),o.push(d.x,d.y);let A=l[3*L+0]*b,T=l[3*L+1],D=l[3*L+0]*R;c.push(A,T,D)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let b=y+x*e.length,R=b,L=b+e.length,A=b+e.length+1,T=b+1;a.push(R,L,T),a.push(A,T,L)}this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Sc=class n extends ga{constructor(e=1,t=1,i=4,r=8){let a=new Ts;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},As=class n extends tt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new I,h=new pe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pr=class n extends tt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;function x(y){let b=m,R=new pe,L=new I,A=0,T=y===!0?e:t,D=y===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),m++;let z=m;for(let O=0;O<=r;O++){let k=O/r*l+o,te=Math.cos(k),Q=Math.sin(k);L.x=T*Q,L.y=p*D,L.z=T*te,u.push(L.x,L.y,L.z),d.push(0,D,0),R.x=.5*te+.5,R.y=.5*Q*D+.5,f.push(R.x,R.y),m++}for(let O=0;O<r;O++){let k=b+O,te=z+O;y===!0?h.push(te,te+1,k):h.push(te+1,te,k),A+=3}c.addGroup(g,A,y===!0?1:2),g+=A}(function(){let y=new I,b=new I,R=0,L=(t-e)/i;for(let A=0;A<=a;A++){let T=[],D=A/a,z=D*(t-e)+e;for(let O=0;O<=r;O++){let k=O/r,te=k*l+o,Q=Math.sin(te),j=Math.cos(te);b.x=z*Q,b.y=-D*i+p,b.z=z*j,u.push(b.x,b.y,b.z),y.set(Q,L,j).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-D),T.push(m++)}v.push(T)}for(let A=0;A<r;A++)for(let T=0;T<a;T++){let D=v[T][A],z=v[T+1][A],O=v[T+1][A+1],k=v[T][A+1];(e>0||T!==0)&&(h.push(D,z,k),R+=3),(t>0||T!==a-1)&&(h.push(z,O,k),R+=3)}c.addGroup(g,R,0),g+=R})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wc=class n extends pr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gr=class n extends tt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,m,v){let p=v+1,g=[];for(let x=0;x<=p;x++){g[x]=[];let y=d.clone().lerp(m,x/p),b=f.clone().lerp(m,x/p),R=p-x;for(let L=0;L<=R;L++)g[x][L]=L===0&&x===p?y:y.clone().lerp(b,L/R)}for(let x=0;x<p;x++)for(let y=0;y<2*(p-x)-1;y++){let b=Math.floor(y/2);y%2==0?(l(g[x][b+1]),l(g[x+1][b]),l(g[x][b])):(l(g[x][b+1]),l(g[x+1][b+1]),l(g[x+1][b]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let m=3*d;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(d,f,m,v){v<0&&d.x===1&&(s[f]=d.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new I,m=new I,v=new I;for(let p=0;p<t.length;p+=3)c(t[p+0],f),c(t[p+1],m),c(t[p+2],v),o(f,m,v,d)})(r),(function(d){let f=new I;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(d),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(i),(function(){let d=new I;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,p=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-p)}var f;(function(){let m=new I,v=new I,p=new I,g=new I,x=new pe,y=new pe,b=new pe;for(let R=0,L=0;R<a.length;R+=9,L+=6){m.set(a[R+0],a[R+1],a[R+2]),v.set(a[R+3],a[R+4],a[R+5]),p.set(a[R+6],a[R+7],a[R+8]),x.set(s[L+0],s[L+1]),y.set(s[L+2],s[L+3]),b.set(s[L+4],s[L+5]),g.copy(m).add(v).add(p).divideScalar(3);let A=u(g);h(x,L+0,m,A),h(y,L+2,v,A),h(b,L+4,p,A)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],p=s[m+2],g=s[m+4],x=Math.max(v,p,g),y=Math.min(v,p,g);x>.9&&y<.1&&(v<.2&&(s[m+0]+=1),p<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(a.slice(),3)),this.setAttribute("uv",new Le(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Tc=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},oc=new I,lc=new I,Hu=new I,cc=new Mi,Ac=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(fs*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:p,c:g}=cc;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),cc.getNormal(Hu),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,b=u[x],R=u[y],L=cc[h[x]],A=cc[h[y]],T=`${b}_${R}`,D=`${R}_${b}`;D in d&&d[D]?(Hu.dot(d[D].normal)<=a&&(f.push(L.x,L.y,L.z),f.push(A.x,A.y,A.z)),d[D]=null):T in d||(d[T]={index0:c[x],index1:c[y],normal:Hu.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:p}=d[m];oc.fromBufferAttribute(o,v),lc.fromBufferAttribute(o,p),f.push(oc.x,oc.y,oc.z),f.push(lc.x,lc.y,lc.z)}this.setAttribute("position",new Le(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ko=class extends Ts{constructor(e){super(e),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ts().fromJSON(r))}return this}},i1=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Qf(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(m,v,p,g){let x=[],y,b,R,L,A;for(y=0,b=v.length;y<b;y++)R=v[y]*g,L=y<b-1?v[y+1]*g:m.length,A=Qf(m,R,L,g,!1),A===A.next&&(A.steiner=!0),x.push(u1(A));for(x.sort(l1),y=0;y<x.length;y++)p=c1(x[y],p);return p})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Vo(a,s,t,o,l,f,0),s};function Qf(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=em(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=em(a,n[a],n[a+1],s);return s&&vh(s,s.next)&&(Ho(s),s=s.next),s}function va(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!vh(i,i.next)&&Bt(i.prev,i,i.next)!==0)i=i.next;else{if(Ho(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Vo(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let m=h;do m.z===0&&(m.z=Qu(m.x,m.y,u,d,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let p,g,x,y,b,R,L,A,T=1;do{for(g=v,v=null,b=null,R=0;g;){for(R++,x=g,L=0,p=0;p<T&&(L++,x=x.nextZ,x);p++);for(A=T;L>0||A>0&&x;)L!==0&&(A===0||!x||g.z<=x.z)?(y=g,g=g.nextZ,L--):(y=x,x=x.nextZ,A--),b?b.nextZ=y:v=y,y.prevZ=b,b=y;g=x}b.nextZ=null,T*=2}while(R>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?a1(n,i,r,a):r1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ho(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Vo(n=s1(va(n),e,t),e,t,i,r,a,2):s===2&&o1(n,e,t,i,r,a):Vo(va(n),e,t,i,r,a,1);break}}function r1(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ps(r,o,a,l,s,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function a1(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Bt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=Qu(f,m,e,t,i),x=Qu(v,p,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==r&&y!==s&&ps(o,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==r&&b!==s&&ps(o,h,l,u,c,d,b.x,b.y)&&Bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==r&&y!==s&&ps(o,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==r&&b!==s&&ps(o,h,l,u,c,d,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function s1(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!vh(r,a)&&i0(r,i,i.next,a)&&Go(r,a)&&Go(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Ho(i),Ho(i.next),i=n=a),i=i.next}while(i!==n);return va(i)}function o1(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&d1(s,o)){let l=r0(s,o);return s=va(s,s.next),l=va(l,l.next),Vo(s,e,t,i,r,a,0),void Vo(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function l1(n,e){return n.x-e.x}function c1(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&ps(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Go(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&h1(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=r0(t,n);return va(i,i.next),va(t,t.next)}function h1(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function Qu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function u1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ps(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function d1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&i0(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Go(n,e)&&Go(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||vh(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vh(n,e){return n.x===e.x&&n.y===e.y}function i0(n,e,t,i){let r=uc(Bt(n,e,t)),a=uc(Bt(n,e,i)),s=uc(Bt(t,i,n)),o=uc(Bt(t,i,e));return r!==a&&s!==o||!(r!==0||!hc(n,t,e))||!(a!==0||!hc(n,i,e))||!(s!==0||!hc(t,n,i))||!(o!==0||!hc(t,e,i))}function hc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uc(n){return n>0?1:n<0?-1:0}function Go(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function r0(n,e){let t=new ed(n.i,n.x,n.y),i=new ed(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function em(n,e,t,i){let r=new ed(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ed(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var or=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];tm(e),nm(i,e);let s=e.length;t.forEach(tm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,nm(i,t[l]);let o=i1(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function tm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ec=class n extends tt{constructor(e=new ko([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:p1,y,b,R,L,A,T=!1;g&&(y=g.getSpacedPoints(h),T=!0,d=!1,b=g.computeFrenetFrames(h,!1),R=new I,L=new I,A=new I),d||(p=0,f=0,m=0,v=0);let D=o.extractPoints(c),z=D.shape,O=D.holes;if(!or.isClockWise(z)){z=z.reverse();for(let M=0,_=O.length;M<_;M++){let C=O[M];or.isClockWise(C)&&(O[M]=C.reverse())}}let k=or.triangulateShape(z,O),te=z;for(let M=0,_=O.length;M<_;M++){let C=O[M];z=z.concat(C)}function Q(M,_,C){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),M.clone().addScaledVector(_,C)}let j=z.length,ee=k.length;function q(M,_,C){let S,P,N,H=M.x-_.x,U=M.y-_.y,Y=C.x-M.x,X=C.y-M.y,ne=H*H+U*U,ve=H*X-U*Y;if(Math.abs(ve)>Number.EPSILON){let ye=Math.sqrt(ne),be=Math.sqrt(Y*Y+X*X),Me=_.x-U/ye,Ae=_.y+H/ye,Ce=((C.x-X/be-Me)*X-(C.y+Y/be-Ae)*Y)/(H*X-U*Y);S=Me+H*Ce-M.x,P=Ae+U*Ce-M.y;let W=S*S+P*P;if(W<=2)return new pe(S,P);N=Math.sqrt(W/2)}else{let ye=!1;H>Number.EPSILON?Y>Number.EPSILON&&(ye=!0):H<-Number.EPSILON?Y<-Number.EPSILON&&(ye=!0):Math.sign(U)===Math.sign(X)&&(ye=!0),ye?(S=-U,P=H,N=Math.sqrt(ne)):(S=H,P=U,N=Math.sqrt(ne/2))}return new pe(S/N,P/N)}let Z=[];for(let M=0,_=te.length,C=_-1,S=M+1;M<_;M++,C++,S++)C===_&&(C=0),S===_&&(S=0),Z[M]=q(te[M],te[C],te[S]);let K=[],$,G=Z.concat();for(let M=0,_=O.length;M<_;M++){let C=O[M];$=[];for(let S=0,P=C.length,N=P-1,H=S+1;S<P;S++,N++,H++)N===P&&(N=0),H===P&&(H=0),$[S]=q(C[S],C[N],C[H]);K.push($),G=G.concat($)}for(let M=0;M<p;M++){let _=M/p,C=f*Math.cos(_*Math.PI/2),S=m*Math.sin(_*Math.PI/2)+v;for(let P=0,N=te.length;P<N;P++){let H=Q(te[P],Z[P],S);he(H.x,H.y,-C)}for(let P=0,N=O.length;P<N;P++){let H=O[P];$=K[P];for(let U=0,Y=H.length;U<Y;U++){let X=Q(H[U],$[U],S);he(X.x,X.y,-C)}}}let J=m+v;for(let M=0;M<j;M++){let _=d?Q(z[M],G[M],J):z[M];T?(L.copy(b.normals[0]).multiplyScalar(_.x),R.copy(b.binormals[0]).multiplyScalar(_.y),A.copy(y[0]).add(L).add(R),he(A.x,A.y,A.z)):he(_.x,_.y,0)}for(let M=1;M<=h;M++)for(let _=0;_<j;_++){let C=d?Q(z[_],G[_],J):z[_];T?(L.copy(b.normals[M]).multiplyScalar(C.x),R.copy(b.binormals[M]).multiplyScalar(C.y),A.copy(y[M]).add(L).add(R),he(A.x,A.y,A.z)):he(C.x,C.y,u/h*M)}for(let M=p-1;M>=0;M--){let _=M/p,C=f*Math.cos(_*Math.PI/2),S=m*Math.sin(_*Math.PI/2)+v;for(let P=0,N=te.length;P<N;P++){let H=Q(te[P],Z[P],S);he(H.x,H.y,u+C)}for(let P=0,N=O.length;P<N;P++){let H=O[P];$=K[P];for(let U=0,Y=H.length;U<Y;U++){let X=Q(H[U],$[U],S);T?he(X.x,X.y+y[h-1].y,y[h-1].x+C):he(X.x,X.y,u+C)}}}function ie(M,_){let C=M.length;for(;--C>=0;){let S=C,P=C-1;P<0&&(P=M.length-1);for(let N=0,H=h+2*p;N<H;N++){let U=j*N,Y=j*(N+1);w(_+S+U,_+P+U,_+P+Y,_+S+Y)}}}function he(M,_,C){l.push(M),l.push(_),l.push(C)}function re(M,_,C){E(M),E(_),E(C);let S=r.length/3,P=x.generateTopUV(i,r,S-3,S-2,S-1);B(P[0]),B(P[1]),B(P[2])}function w(M,_,C,S){E(M),E(_),E(S),E(_),E(C),E(S);let P=r.length/3,N=x.generateSideWallUV(i,r,P-6,P-3,P-2,P-1);B(N[0]),B(N[1]),B(N[3]),B(N[1]),B(N[2]),B(N[3])}function E(M){r.push(l[3*M+0]),r.push(l[3*M+1]),r.push(l[3*M+2])}function B(M){a.push(M.x),a.push(M.y)}(function(){let M=r.length/3;if(d){let _=0,C=j*_;for(let S=0;S<ee;S++){let P=k[S];re(P[2]+C,P[1]+C,P[0]+C)}_=h+2*p,C=j*_;for(let S=0;S<ee;S++){let P=k[S];re(P[0]+C,P[1]+C,P[2]+C)}}else{for(let _=0;_<ee;_++){let C=k[_];re(C[2],C[1],C[0])}for(let _=0;_<ee;_++){let C=k[_];re(C[0]+j*h,C[1]+j*h,C[2]+j*h)}}i.addGroup(M,r.length/3-M,0)})(),(function(){let M=r.length/3,_=0;ie(te,_),_+=te.length;for(let C=0,S=O.length;C<S;C++){let P=O[C];ie(P,_),_+=P.length}i.addGroup(M,r.length/3-M,1)})()}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Mc[r.type]().fromJSON(r)),new n(i,e.options)}},p1={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new pe(a,s),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],m=e[3*r+2],v=e[3*a],p=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new pe(s,1-l),new pe(c,1-u),new pe(d,1-m),new pe(v,1-g)]:[new pe(o,1-l),new pe(h,1-u),new pe(f,1-m),new pe(p,1-g)]}},Cc=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rc=class n extends Gr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Nt=class n extends tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*d-s;for(let y=0;y<c;y++){let b=y*u-a;m.push(b,-x,0),v.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let y=x+c*g,b=x+c*(g+1),R=x+1+c*(g+1),L=x+1+c*g;f.push(y,b,L),f.push(b,R,L)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Hr=class n extends tt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new I,m=new pe;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let g=a+p/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let g=0;g<i;g++){let x=g+p,y=x,b=x+i+1,R=x+i+2,L=x+1;o.push(y,b,L),o.push(b,R,L)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Lc=class n extends tt{constructor(e=new ko([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;or.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];or.isClockWise(x)===!0&&(m[p]=x.reverse())}let v=or.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];f=f.concat(x)}for(let p=0,g=f.length;p<g;p++){let x=f[p];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let p=0,g=v.length;p<g;p++){let x=v[p],y=x[0]+u,b=x[1]+u,R=x[2]+u;i.push(y,b,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},zi=class n extends tt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let x=[],y=g/i,b=0;g===0&&s===0?b=.5/t:g===i&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let L=R/t;u.x=-e*Math.cos(r+L*a)*Math.sin(s+y*o),u.y=e*Math.cos(s+y*o),u.z=e*Math.sin(r+L*a)*Math.sin(s+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(L+b,1-y),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let y=h[g][x+1],b=h[g][x],R=h[g+1][x],L=h[g+1][x+1];(g!==0||s>0)&&f.push(y,b,L),(g!==i-1||l<Math.PI)&&f.push(b,R,L)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pc=class n extends Gr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Es=class n extends tt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let v=m/r*a,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,p=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,x=(r+1)*f+m;s.push(v,p,x),s.push(p,g,x)}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ic=class n extends tt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new I,d=new I,f=new I,m=new I,v=new I,p=new I,g=new I;for(let y=0;y<=i;++y){let b=y/i*a*Math.PI*2;x(b,a,s,e,f),x(b+.01,a,s,e,m),p.subVectors(m,f),g.addVectors(m,f),v.crossVectors(p,g),g.crossVectors(v,p),v.normalize(),g.normalize();for(let R=0;R<=r;++R){let L=R/r*Math.PI*2,A=-t*Math.cos(L),T=t*Math.sin(L);u.x=f.x+(A*g.x+T*v.x),u.y=f.y+(A*g.y+T*v.y),u.z=f.z+(A*g.z+T*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(y/i),h.push(R/r)}}for(let y=1;y<=i;y++)for(let b=1;b<=r;b++){let R=(r+1)*(y-1)+(b-1),L=(r+1)*y+(b-1),A=(r+1)*y+b,T=(r+1)*(y-1)+b;o.push(R,L,T),o.push(L,A,T)}function x(y,b,R,L,A){let T=Math.cos(y),D=Math.sin(y),z=R/b*y,O=Math.cos(z);A.x=L*(2+O)*.5*T,A.y=L*(2+O)*D*.5,A.z=L*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Dc=class n extends tt{constructor(e=new Bo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,c=new pe,h=new I,u=[],d=[],f=[],m=[];function v(p){h=e.getPointAt(p/t,h);let g=s.normals[p],x=s.binormals[p];for(let y=0;y<=r;y++){let b=y/r*Math.PI*2,R=Math.sin(b),L=-Math.cos(b);l.x=L*g.x+R*x.x,l.y=L*g.y+R*x.y,l.z=L*g.z+R*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)v(p);v(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let x=(r+1)*(p-1)+(g-1),y=(r+1)*p+(g-1),b=(r+1)*p+g,R=(r+1)*(p-1)+g;m.push(x,y,R),m.push(y,b,R)}})()})(),this.setIndex(m),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Uc=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,m=d+u.count;f<m;f+=3)for(let v=0;v<3;v++){let p=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,g),im(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),im(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function im(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var N_=Object.freeze({__proto__:null,BoxGeometry:hr,CapsuleGeometry:Sc,CircleGeometry:As,ConeGeometry:wc,CylinderGeometry:pr,DodecahedronGeometry:Tc,EdgesGeometry:Ac,ExtrudeGeometry:Ec,IcosahedronGeometry:Cc,LatheGeometry:ga,OctahedronGeometry:Rc,PlaneGeometry:Nt,PolyhedronGeometry:Gr,RingGeometry:Hr,ShapeGeometry:Lc,SphereGeometry:zi,TetrahedronGeometry:Pc,TorusGeometry:Es,TorusKnotGeometry:Ic,TubeGeometry:Dc,WireframeGeometry:Uc});var pt=class extends Br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nc=class extends Br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function f1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ya=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends ya{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ju,endingEnd:ju}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Yu:a=e,o=2*t-i;break;case $u:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yu:s=e,l=2*i-t;break;case $u:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-f)*p+(1.5+f)*v+.5*m,b=f*p-f*v;for(let R=0;R!==o;++R)a[R]=g*s[h+R]+x*s[c+R]+y*s[l+R]+b*s[u+R];return a}},Bc=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Oc=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&f1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===pc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array,si.prototype.ValueBufferType=Float32Array,si.prototype.DefaultInterpolation=mc;var Nr=class extends si{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="bool",Nr.prototype.ValueBufferType=Array,Nr.prototype.DefaultInterpolation=wo,Nr.prototype.InterpolantFactoryMethodLinear=void 0,Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends si{};kc.prototype.ValueTypeName="color";var Vc=class extends si{};Vc.prototype.ValueTypeName="number";var Gc=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(a,0,s,c-o,s,c,l);return a}},Wo=class extends si{InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};Wo.prototype.ValueTypeName="quaternion",Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends si{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="string",Fr.prototype.ValueBufferType=Array,Fr.prototype.DefaultInterpolation=wo,Fr.prototype.InterpolantFactoryMethodLinear=void 0,Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends si{};Hc.prototype.ValueTypeName="vector";var td={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Wc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},a0=new Wc,Cs=class{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var qc=class extends Cs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=td.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=xs("img");function l(){h(),td.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var xa=class extends Cs{constructor(e){super(e)}load(e,t,i,r){let a=new Gt,s=new qc(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},qo=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xo=class extends qo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wu=new we,rm=new I,am=new I,nd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var F_=new we,z_=new I,B_=new I;var jo=class extends Or{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends nd{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new id}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var O_=new we,k_=new we,V_=new we;var Xc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var G_=new I,H_=new Ye,W_=new I,q_=new I;var X_=new I,j_=new Ye,Y_=new I,$_=new I;var Xd="\\[\\]\\.:\\/",m1=new RegExp("["+Xd+"]","g"),qu="[^"+Xd+"]",g1="[^"+Xd.replace("\\.","")+"]",v1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",qu)+/(WCOD+)?/.source.replace("WCOD",g1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu)+"$"),y1=["material","materials","bones","map"],Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(e){let t=v1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);y1.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=class{constructor(n,e,t){let i=t||Dt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray],Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var J_=new we;var K_=new pe;var Q_=new I,eM=new I;var tM=new I;var nM=new I,iM=new we,rM=new we;var aM=new I,sM=new De,oM=new De;var lM=new I,cM=new I,hM=new I;var uM=new I,dM=new Or;var pM=new Fn;var fM=new I;function jd(n,e,t,i){let r=(function(a){switch(a){case Si:case hd:return{byteLength:1,components:1};case Ps:case ud:case En:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case qr:case lh:case An:return{byteLength:4,components:1};case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case Ds:case uh:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case $t:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function R0(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function _1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Se={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Oi={basic:{uniforms:Cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Cn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Cn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Cn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Cn([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Cn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Cn([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Cn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Cn([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Cn([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Cn([Se.lights,Se.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Oi.physical={uniforms:Cn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var yh={r:0,b:0,g:0},Ta=new rn,M1=new we;function b1(n,e,t,i,r,a,s){let o=new De(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function m(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function v(p,g){p.getRGB(yh,Wd(n)),i.buffers.color.setClear(yh.r,yh.g,yh.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let g=!1,x=m(p);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(p,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===Jo)?(c===void 0&&(c=new Oe(new hr(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:wa(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ta.copy(g.backgroundRotation),Ta.x*=-1,Ta.y*=-1,Ta.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ta.y*=-1,Ta.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(Ta)),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,u===x&&d===x.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new Nt(2,2),new Ht({name:"BackgroundMaterial",uniforms:wa(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function S1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let x=[],y=[],b=[];for(let R=0;R<t;R++)x[R]=0,y[R]=0,b[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let y=a.newAttributes,b=a.enabledAttributes,R=a.attributeDivisors;y[g]=1,b[g]===0&&(n.enableVertexAttribArray(g),b[g]=1),R[g]!==x&&(n.vertexAttribDivisor(g,x),R[g]=x)}function f(){let g=a.newAttributes,x=a.enabledAttributes;for(let y=0,b=x.length;y<b;y++)x[y]!==g[y]&&(n.disableVertexAttribArray(y),x[y]=0)}function m(g,x,y,b,R,L,A){A===!0?n.vertexAttribIPointer(g,x,y,R,L):n.vertexAttribPointer(g,x,y,b,R,L)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,y,b,R){let L=!1,A=(function(T,D,z){let O=z.wireframe===!0,k=i[T.id];k===void 0&&(k={},i[T.id]=k);let te=k[D.id];te===void 0&&(te={},k[D.id]=te);let Q=te[O];return Q===void 0&&(Q=c(n.createVertexArray()),te[O]=Q),Q})(b,y,x);a!==A&&(a=A,o(a.object)),L=(function(T,D,z,O){let k=a.attributes,te=D.attributes,Q=0,j=z.getAttributes();for(let ee in j)if(j[ee].location>=0){let q=k[ee],Z=te[ee];if(Z===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;Q++}return a.attributesNum!==Q||a.index!==O})(g,b,y,R),L&&(function(T,D,z,O){let k={},te=D.attributes,Q=0,j=z.getAttributes();for(let ee in j)if(j[ee].location>=0){let q=te[ee];q===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),k[ee]=Z,Q++}a.attributes=k,a.attributesNum=Q,a.index=O})(g,b,y,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(L||s)&&(s=!1,(function(T,D,z,O){h();let k=O.attributes,te=z.getAttributes(),Q=D.defaultAttributeValues;for(let j in te){let ee=te[j];if(ee.location>=0){let q=k[j];if(q===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let Z=q.normalized,K=q.itemSize,$=e.get(q);if($===void 0)continue;let G=$.buffer,J=$.type,ie=$.bytesPerElement,he=J===n.INT||J===n.UNSIGNED_INT||q.gpuType===lh;if(q.isInterleavedBufferAttribute){let re=q.data,w=re.stride,E=q.offset;if(re.isInstancedInterleavedBuffer){for(let B=0;B<ee.locationSize;B++)d(ee.location+B,re.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let B=0;B<ee.locationSize;B++)u(ee.location+B);n.bindBuffer(n.ARRAY_BUFFER,G);for(let B=0;B<ee.locationSize;B++)m(ee.location+B,K/ee.locationSize,J,Z,w*ie,(E+K/ee.locationSize*B)*ie,he)}else{if(q.isInstancedBufferAttribute){for(let re=0;re<ee.locationSize;re++)d(ee.location+re,q.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let re=0;re<ee.locationSize;re++)u(ee.location+re);n.bindBuffer(n.ARRAY_BUFFER,G);for(let re=0;re<ee.locationSize;re++)m(ee.location+re,K/ee.locationSize,J,Z,K*ie,K/ee.locationSize*re*ie,he)}}else if(Q!==void 0){let Z=Q[j];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(ee.location,Z);break;case 3:n.vertexAttrib3fv(ee.location,Z);break;case 4:n.vertexAttrib4fv(ee.location,Z);break;default:n.vertexAttrib1fv(ee.location,Z)}}}}f()})(g,x,y,b),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let g in i){let x=i[g];for(let y in x){let b=x[y];for(let R in b)l(b[R].object),delete b[R];delete x[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let y in x){let b=x[y];for(let R in b)l(b[R].object),delete b[R];delete x[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let y=i[x];if(y[g.id]===void 0)continue;let b=y[g.id];for(let R in b)l(b[R].object),delete b[R];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function w1(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function T1(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===$t||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Si&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==An&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function A1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ui,o=new Fe,l={value:null,needsUpdate:!1};function c(h,u,d,f){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,f!==!0||v===null){let p=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let x=0,y=d;x!==m;++x,y+=4)s.copy(h[x]).applyMatrix4(g,o),s.normal.toArray(v,y),v[y+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,x=4*g,y=p.clippingState||null;l.value=y,y=c(f,u,x,d);for(let b=0;b!==x;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function E1(n){let e=new WeakMap;function t(r,a){return a===ah?r.mapping=Ma:a===sh&&(r.mapping=ba),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===ah||a===sh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new bs(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var s0=[.125,.215,.35,.446,.526,.582],Qo=20,Yd=new jo,o0=new De,$d=null,Zd=0,Jd=0,Kd=!1,Ea=(1+Math.sqrt(5))/2,Ns=1/Ea,l0=[new I(-Ea,Ns,0),new I(Ea,Ns,0),new I(-Ns,0,Ea),new I(Ns,0,Ea),new I(0,Ea,-Ns),new I(0,Ea,Ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){$d=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($d,Zd,Jd),this._renderer.xr.enabled=Kd,e.scissorTest=!1,xh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ma||e.mapping===ba?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$d=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:En,format:$t,colorSpace:fa,depthBuffer:!1},r=c0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+s0.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let m=1/f;d>s-4?m=s0[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(f-2),p=-v,g=1+v,x=[p,p,g,p,g,g,p,p,g,g,p,g],y=6,b=6,R=3,L=2,A=1,T=new Float32Array(R*b*y),D=new Float32Array(L*b*y),z=new Float32Array(A*b*y);for(let k=0;k<y;k++){let te=k%3*2/3-1,Q=k>2?0:-1,j=[te,Q,0,te+2/3,Q,0,te+2/3,Q+1,0,te,Q,0,te+2/3,Q+1,0,te,Q+1,0];T.set(j,R*b*k),D.set(x,L*b*k);let ee=[k,k,k,k,k,k];z.set(ee,A*b*k)}let O=new tt;O.setAttribute("position",new je(T,R)),O.setAttribute("uv",new je(D,L)),O.setAttribute("faceIndex",new je(z,A)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Qo),h=new I(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Qo,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:lp(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Yd)}_sceneToCubeUV(e,t,i,r){let a=new nn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(o0),l.toneMapping=fr,l.autoClear=!1;let u=new $n({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),d=new Oe(new hr,u),f=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,f=!0):(u.color.copy(o0),f=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):p===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;xh(r,p*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ma||e.mapping===ba;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Oe(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;xh(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Yd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=l0[(r-a-1)%l0.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Oe(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/f,v=isFinite(a)?1+Math.floor(3*m):Qo;v>Qo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],g=0;for(let b=0;b<Qo;++b){let R=b/m,L=Math.exp(-R*R/2);p.push(L),b===0?g+=L:b<v&&(g+=2*L)}for(let b=0;b<p.length;b++)p[b]=p[b]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=f,u.mipInt.value=x-i;let y=this._sizeLods[r];xh(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Yd)}};function c0(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function h0(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lp(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function u0(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function lp(){return`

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
	`}function C1(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===ah||a===sh,o=a===Ma||a===ba;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Ca(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new Ca(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function R1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function L1(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let p=0,g=v.length;p<g;p+=3){let x=v[p+0],y=v[p+1],b=v[p+2];c.push(x,y,y,b,b,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let p=0,g=v.length/3-1;p<g;p+=3){let x=p+0,y=p+1,b=p+2;c.push(x,y,y,b,b,x)}}}let f=new(Hd(c)?Lo:Ro)(c,1);f.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function P1(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function I1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function D1(n,e,t){let i=new WeakMap,r=new Ze;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let T=function(){L.dispose(),i.delete(s),s.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;d===!0&&(x=1),f===!0&&(x=2),m===!0&&(x=3);let y=s.attributes.position.count*x,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*b*4*h),L=new zr(R,y,b,h);L.type=An,L.needsUpdate=!0;let A=4*x;for(let D=0;D<h;D++){let z=v[D],O=p[D],k=g[D],te=y*b*4*D;for(let Q=0;Q<z.count;Q++){let j=Q*A;d===!0&&(r.fromBufferAttribute(z,Q),R[te+j+0]=r.x,R[te+j+1]=r.y,R[te+j+2]=r.z,R[te+j+3]=0),f===!0&&(r.fromBufferAttribute(O,Q),R[te+j+4]=r.x,R[te+j+5]=r.y,R[te+j+6]=r.z,R[te+j+7]=0),m===!0&&(r.fromBufferAttribute(k,Q),R[te+j+8]=r.x,R[te+j+9]=r.y,R[te+j+10]=r.z,R[te+j+11]=k.itemSize===4?r.w:1)}}u={count:h,texture:L,size:new pe(y,b)},i.set(s,u),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function U1(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var L0=new Gt,d0=new Uo(1,1),P0=new zr,I0=new _s,D0=new Po,p0=[],f0=[],m0=new Float32Array(16),g0=new Float32Array(9),v0=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=p0[r];if(a===void 0&&(a=new Float32Array(r),p0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bh(n,e){let t=f0[e];t===void 0&&(t=new Int32Array(e),f0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function N1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function F1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function O1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;v0.set(i),n.uniformMatrix2fv(this.addr,!1,v0),sn(t,i)}}function k1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),sn(t,i)}}function V1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),sn(t,i)}}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function H1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function X1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function Y1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function $1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function Z1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=Vd,a=d0):a=L0,t.setTexture2D(e||a,r)}function J1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||I0,r)}function K1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||D0,r)}function Q1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||P0,r)}function ey(n,e){n.uniform1fv(this.addr,e)}function ty(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function ny(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function iy(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function ry(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ay(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sy(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oy(n,e){n.uniform1iv(this.addr,e)}function ly(n,e){n.uniform2iv(this.addr,e)}function cy(n,e){n.uniform3iv(this.addr,e)}function hy(n,e){n.uniform4iv(this.addr,e)}function uy(n,e){n.uniform1uiv(this.addr,e)}function dy(n,e){n.uniform2uiv(this.addr,e)}function py(n,e){n.uniform3uiv(this.addr,e)}function fy(n,e){n.uniform4uiv(this.addr,e)}function my(n,e,t){let i=this.cache,r=e.length,a=bh(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||L0,a[s])}function gy(n,e,t){let i=this.cache,r=e.length,a=bh(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||I0,a[s])}function vy(n,e,t){let i=this.cache,r=e.length,a=bh(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||D0,a[s])}function yy(n,e,t){let i=this.cache,r=e.length,a=bh(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||P0,a[s])}var ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return N1;case 35664:return F1;case 35665:return z1;case 35666:return B1;case 35674:return O1;case 35675:return k1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return H1;case 35668:case 35672:return W1;case 35669:case 35673:return q1;case 5125:return X1;case 36294:return j1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Q1}})(t.type)}},tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return ay;case 35676:return sy;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return py;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}})(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function y0(n,e){n.seq.push(e),n.map[e.id]=e}function xy(n,e,t){let i=n.name,r=i.length;for(Qd.lastIndex=0;;){let a=Qd.exec(i),s=Qd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){y0(t,c===void 0?new ep(o,n,e):new tp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new np(o),y0(t,h)),t=h}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);xy(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function x0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _y=0,_0=new Fe;function M0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let m=f+1;h.push(`${m===l?">":" "} ${m}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function My(n,e){let t=(function(i){dt._getMatrix(_0,dt.workingColorSpace,i);let r=`mat3( ${_0.elements.map((a=>a.toFixed(4)))} )`;switch(dt.getTransfer(i)){case To:return[r,"LinearTransferOETF"];case wt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function by(n,e){let t;switch(e){case Em:t="Linear";break;case Cm:t="Reinhard";break;case Rm:t="Cineon";break;case rh:t="ACESFilmic";break;case Pm:t="AgX";break;case Im:t="Neutral";break;case Lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new I;function Sy(){return dt.getLuminanceCoefficients(_h),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_h.x.toFixed(4)}, ${_h.y.toFixed(4)}, ${_h.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function el(n){return n!==""}function b0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(wy,Ay)}var Ty=new Map;function Ay(n,e){let t=Je[e];if(t===void 0){let i=Ty.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return ip(t)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(n){return n.replace(Ey,Cy)}function Cy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function T0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ry(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(O){let k="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===ad?k="SHADOWMAP_TYPE_PCF":O.shadowMapType===jc?k="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===Bi&&(k="SHADOWMAP_TYPE_VSM"),k})(t),c=(function(O){let k="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case Ma:case ba:k="ENVMAP_TYPE_CUBE";break;case Jo:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(O){let k="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===ba&&(k="ENVMAP_MODE_REFRACTION"),k})(t),u=(function(O){let k="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case wm:k="ENVMAP_BLENDING_MULTIPLY";break;case Tm:k="ENVMAP_BLENDING_MIX";break;case Am:k="ENVMAP_BLENDING_ADD"}return k})(t),d=(function(O){let k=O.envMapCubeUVHeight;if(k===null)return null;let te=Math.log2(k)-2,Q=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,te),112)),texelHeight:Q,maxMip:te}})(t),f=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)})(t),m=(function(O){let k=[];for(let te in O){let Q=O[te];Q!==!1&&k.push("#define "+te+" "+Q)}return k.join(`
`)})(a),v=r.createProgram(),p,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(el).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(el).join(`
`),g.length>0&&(g+=`
`)):(p=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),g=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?Je.tonemapping_pars_fragment:"",t.toneMapping!==fr?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),s=ip(s),s=b0(s,t),s=S0(s,t),o=ip(o),o=b0(o,t),o=S0(o,t),s=w0(s),o=w0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+p+s,b=x+g+o,R=x0(r,r.VERTEX_SHADER,y),L=x0(r,r.FRAGMENT_SHADER,b);function A(O){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(v).trim(),te=r.getShaderInfoLog(R).trim(),Q=r.getShaderInfoLog(L).trim(),j=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,L);else{let q=M0(r,R,"vertex"),Z=M0(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+k+`
`+q+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):te!==""&&Q!==""||(ee=!1);ee&&(O.diagnostics={runnable:j,programLog:k,vertexShader:{log:te,prefix:p},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(R),r.deleteShader(L),T=new Fs(r,v),D=(function(k,te){let Q={},j=k.getProgramParameter(te,k.ACTIVE_ATTRIBUTES);for(let ee=0;ee<j;ee++){let q=k.getActiveAttrib(te,ee),Z=q.name,K=1;q.type===k.FLOAT_MAT2&&(K=2),q.type===k.FLOAT_MAT3&&(K=3),q.type===k.FLOAT_MAT4&&(K=4),Q[Z]={type:q.type,location:k.getAttribLocation(te,Z),locationSize:K}}return Q})(r,v)}let T,D;r.attachShader(v,R),r.attachShader(v,L),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return T===void 0&&A(this),T},this.getAttributes=function(){return D===void 0&&A(this),D};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=L,this}var Ly=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ap(e),t.set(e,i)),i}},ap=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Py(n,e,t,i,r,a,s){let o=new Co,l=new rp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,x,y,b){let R=y.fog,L=b.geometry,A=p.isMeshStandardMaterial?y.environment:null,T=(p.isMeshStandardMaterial?t:e).get(p.envMap||A),D=T&&T.mapping===Jo?T.image.height:null,z=m[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=O!==void 0?O.length:0,te,Q,j,ee,q=0;if(L.morphAttributes.position!==void 0&&(q=1),L.morphAttributes.normal!==void 0&&(q=2),L.morphAttributes.color!==void 0&&(q=3),z){let lt=Oi[z];te=lt.vertexShader,Q=lt.fragmentShader}else te=p.vertexShader,Q=p.fragmentShader,l.update(p),j=l.getVertexShaderID(p),ee=l.getFragmentShaderID(p);let Z=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),$=b.isInstancedMesh===!0,G=b.isBatchedMesh===!0,J=!!p.map,ie=!!p.matcap,he=!!T,re=!!p.aoMap,w=!!p.lightMap,E=!!p.bumpMap,B=!!p.normalMap,M=!!p.displacementMap,_=!!p.emissiveMap,C=!!p.metalnessMap,S=!!p.roughnessMap,P=p.anisotropy>0,N=p.clearcoat>0,H=p.dispersion>0,U=p.iridescence>0,Y=p.sheen>0,X=p.transmission>0,ne=P&&!!p.anisotropyMap,ve=N&&!!p.clearcoatMap,ye=N&&!!p.clearcoatNormalMap,be=N&&!!p.clearcoatRoughnessMap,Me=U&&!!p.iridescenceMap,Ae=U&&!!p.iridescenceThicknessMap,Ce=Y&&!!p.sheenColorMap,W=Y&&!!p.sheenRoughnessMap,oe=!!p.specularMap,de=!!p.specularColorMap,le=!!p.specularIntensityMap,se=X&&!!p.transmissionMap,me=X&&!!p.thicknessMap,fe=!!p.gradientMap,Ie=!!p.alphaMap,gt=p.alphaTest>0,Ve=!!p.alphaHash,ot=!!p.extensions,it=fr;p.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(it=n.toneMapping));let V={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:te,fragmentShader:Q,defines:p.defines,customVertexShaderID:j,customFragmentShaderID:ee,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:G,batchingColor:G&&b._colorsTexture!==null,instancing:$,instancingColor:$&&b.instanceColor!==null,instancingMorph:$&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:fa,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:ie,envMap:he,envMapMode:he&&T.mapping,envMapCubeUVHeight:D,aoMap:re,lightMap:w,bumpMap:E,normalMap:B,displacementMap:d&&M,emissiveMap:_,normalMapObjectSpace:B&&p.normalMapType===Hm,normalMapTangentSpace:B&&p.normalMapType===Gm,metalnessMap:C,roughnessMap:S,anisotropy:P,anisotropyMap:ne,clearcoat:N,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:H,iridescence:U,iridescenceMap:Me,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:Ce,sheenRoughnessMap:W,specularMap:oe,specularColorMap:de,specularIntensityMap:le,transmission:X,transmissionMap:se,thicknessMap:me,gradientMap:fe,opaque:p.transparent===!1&&p.blending===Yo&&p.alphaToCoverage===!1,alphaMap:Ie,alphaTest:gt,alphaHash:Ve,combine:p.combine,mapUv:J&&v(p.map.channel),aoMapUv:re&&v(p.aoMap.channel),lightMapUv:w&&v(p.lightMap.channel),bumpMapUv:E&&v(p.bumpMap.channel),normalMapUv:B&&v(p.normalMap.channel),displacementMapUv:M&&v(p.displacementMap.channel),emissiveMapUv:_&&v(p.emissiveMap.channel),metalnessMapUv:C&&v(p.metalnessMap.channel),roughnessMapUv:S&&v(p.roughnessMap.channel),anisotropyMapUv:ne&&v(p.anisotropyMap.channel),clearcoatMapUv:ve&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:W&&v(p.sheenRoughnessMap.channel),specularMapUv:oe&&v(p.specularMap.channel),specularColorMapUv:de&&v(p.specularColorMap.channel),specularIntensityMapUv:le&&v(p.specularIntensityMap.channel),transmissionMapUv:se&&v(p.transmissionMap.channel),thicknessMapUv:me&&v(p.thicknessMap.channel),alphaMapUv:Ie&&v(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(B||P),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!L.attributes.uv&&(J||Ie),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:b.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===wt,decodeVideoTextureEmissive:_&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===wt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===At,flipSided:p.side===Jn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ot&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&p.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let x in p.defines)g.push(x),g.push(p.defines[x]);return p.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(g,p),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=m[p.type],x;if(g){let y=Oi[g];x=n0.clone(y.uniforms)}else x=p.uniforms;return x},acquireProgram:function(p,g){let x;for(let y=0,b=h.length;y<b;y++){let R=h[y];if(R.cacheKey===g){x=R,++x.usedTimes;break}}return x===void 0&&(x=new Ry(n,g,p,a),h.push(x)),x},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function Iy(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function A0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Dy),i.length>1&&i.sort(o||A0),r.length>1&&r.sort(o||A0)}}}function Uy(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new E0,n.set(e,[r])):t>=i.length?(r=new E0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I}}return n[e.id]=t,t}}}var Fy=0;function zy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function By(n){let e=new Ny,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new I);let r=new I,a=new we,s=new we;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,d=0,f=0,m=0,v=0,p=0,g=0,x=0,y=0,b=0,R=0;o.sort(zy);for(let A=0,T=o.length;A<T;A++){let D=o[A],z=D.color,O=D.intensity,k=D.distance,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=z.r*O,c+=z.g*O,h+=z.b*O;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],O);R++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.directionalShadow[u]=ee,i.directionalShadowMap[u]=te,i.directionalShadowMatrix[u]=D.shadow.matrix,p++}i.directional[u]=Q,u++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(z).multiplyScalar(O),Q.distance=k,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[f]=Q;let j=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,j.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[f]=j.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.spotShadow[f]=ee,i.spotShadowMap[f]=te,x++}f++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(z).multiplyScalar(O),Q.halfWidth.set(.5*D.width,0,0),Q.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=Q,m++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let j=D.shadow,ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,i.pointShadow[d]=ee,i.pointShadowMap[d]=te,i.pointShadowMatrix[d]=D.shadow.matrix,g++}i.point[d]=Q,d++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(O),Q.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[v]=Q,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let L=i.hash;L.directionalLength===u&&L.pointLength===d&&L.spotLength===f&&L.rectAreaLength===m&&L.hemiLength===v&&L.numDirectionalShadows===p&&L.numPointShadows===g&&L.numSpotShadows===x&&L.numSpotMaps===y&&L.numLightProbes===R||(i.directional.length=u,i.spot.length=f,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,L.directionalLength=u,L.pointLength=d,L.spotLength=f,L.rectAreaLength=m,L.hemiLength=v,L.numDirectionalShadows=p,L.numPointShadows=g,L.numSpotShadows=x,L.numSpotMaps=y,L.numLightProbes=R,i.version=Fy++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,m=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),c++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),f++}}},state:i}}function C0(n){let e=new By(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Oy(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new C0(n),e.set(t,[a])):i>=r.length?(a=new C0(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function ky(n,e,t){let i=new dr,r=new pe,a=new pe,s=new Ze,o=new Nc({depthPacking:Vm}),l=new Fc,c={},h=t.maxTextureSize,u={[Rs]:Jn,[Jn]:Rs,[At]:At},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let g=this.type;function x(L,A){let T=e.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Nn(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(A,null,T,d,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(A,null,T,f,v,null)}function y(L,A,T,D){let z=null,O=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)z=O;else if(z=T.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=z.uuid,te=A.uuid,Q=c[k];Q===void 0&&(Q={},c[k]=Q);let j=Q[te];j===void 0&&(j=z.clone(),Q[te]=j,A.addEventListener("dispose",R)),z=j}return z.visible=A.visible,z.wireframe=A.wireframe,z.side=D===Bi?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(n.properties.get(z).light=T),z}function b(L,A,T,D,z){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&z===Bi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);let k=e.update(L),te=L.material;if(Array.isArray(te)){let Q=k.groups;for(let j=0,ee=Q.length;j<ee;j++){let q=Q[j],Z=te[q.materialIndex];if(Z&&Z.visible){let K=y(L,Z,D,z);L.onBeforeShadow(n,L,A,T,k,K,q),n.renderBufferDirect(T,null,k,K,L,q),L.onAfterShadow(n,L,A,T,k,K,q)}}}else if(te.visible){let Q=y(L,te,D,z);L.onBeforeShadow(n,L,A,T,k,Q,null),n.renderBufferDirect(T,null,k,Q,L,null),L.onAfterShadow(n,L,A,T,k,Q,null)}}let O=L.children;for(let k=0,te=O.length;k<te;k++)b(O[k],A,T,D,z)}function R(L){L.target.removeEventListener("dispose",R);for(let A in c){let T=c[A],D=L.target.uuid;D in T&&(T[D].dispose(),delete T[D])}}this.render=function(L,A,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;let D=n.getRenderTarget(),z=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Wr),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let te=g!==Bi&&this.type===Bi,Q=g===Bi&&this.type!==Bi;for(let j=0,ee=L.length;j<ee;j++){let q=L[j],Z=q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let K=Z.getFrameExtents();if(r.multiply(K),a.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/K.x),r.x=a.x*K.x,Z.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/K.y),r.y=a.y*K.y,Z.mapSize.y=a.y)),Z.map===null||te===!0||Q===!0){let G=this.type!==Bi?{minFilter:oi,magFilter:oi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Nn(r.x,r.y,G),Z.map.texture.name=q.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let $=Z.getViewportCount();for(let G=0;G<$;G++){let J=Z.getViewport(G);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),k.viewport(s),Z.updateMatrices(q,G),i=Z.getFrustum(),b(A,T,Z.camera,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Bi&&x(Z,T),Z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(D,z,O)}}var Vy={[Jc]:Kc,[Qc]:nh,[eh]:ih,[Zo]:th,[Kc]:Jc,[nh]:Qc,[ih]:eh,[th]:Zo};function Gy(n,e){let t=new function(){let S=!1,P=new Ze,N=null,H=new Ze(0,0,0,0);return{setMask:function(U){N===U||S||(n.colorMask(U,U,U,U),N=U)},setLocked:function(U){S=U},setClear:function(U,Y,X,ne,ve){ve===!0&&(U*=ne,Y*=ne,X*=ne),P.set(U,Y,X,ne),H.equals(P)===!1&&(n.clearColor(U,Y,X,ne),H.copy(P))},reset:function(){S=!1,N=null,H.set(-1,0,0,0)}}},i=new function(){let S=!1,P=!1,N=null,H=null,U=null;return{setReversed:function(Y){if(P!==Y){let X=e.get("EXT_clip_control");P?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT);let ne=U;U=null,this.setClear(ne)}P=Y},getReversed:function(){return P},setTest:function(Y){Y?he(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(Y){N===Y||S||(n.depthMask(Y),N=Y)},setFunc:function(Y){if(P&&(Y=Vy[Y]),H!==Y){switch(Y){case Jc:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case Qc:n.depthFunc(n.LESS);break;case Zo:n.depthFunc(n.LEQUAL);break;case eh:n.depthFunc(n.EQUAL);break;case th:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=Y}},setLocked:function(Y){S=Y},setClear:function(Y){U!==Y&&(P&&(Y=1-Y),n.clearDepth(Y),U=Y)},reset:function(){S=!1,N=null,H=null,U=null,P=!1}}},r=new function(){let S=!1,P=null,N=null,H=null,U=null,Y=null,X=null,ne=null,ve=null;return{setTest:function(ye){S||(ye?he(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(ye){P===ye||S||(n.stencilMask(ye),P=ye)},setFunc:function(ye,be,Me){N===ye&&H===be&&U===Me||(n.stencilFunc(ye,be,Me),N=ye,H=be,U=Me)},setOp:function(ye,be,Me){Y===ye&&X===be&&ne===Me||(n.stencilOp(ye,be,Me),Y=ye,X=be,ne=Me)},setLocked:function(ye){S=ye},setClear:function(ye){ve!==ye&&(n.clearStencil(ye),ve=ye)},reset:function(){S=!1,P=null,N=null,H=null,U=null,Y=null,X=null,ne=null,ve=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,x=null,y=null,b=new De(0,0,0),R=0,L=!1,A=null,T=null,D=null,z=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,Q=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=Q>=2);let ee=null,q={},Z=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),$=new Ze().fromArray(Z),G=new Ze().fromArray(K);function J(S,P,N,H){let U=new Uint8Array(4),Y=n.createTexture();n.bindTexture(S,Y),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<N;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,U):n.texImage2D(P+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,U);return Y}let ie={};function he(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function re(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}ie[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),he(n.DEPTH_TEST),i.setFunc(Zo),M(!1),_(rd),he(n.CULL_FACE),B(Wr);let w={[Ls]:n.FUNC_ADD,[lm]:n.FUNC_SUBTRACT,[cm]:n.FUNC_REVERSE_SUBTRACT};w[hm]=n.MIN,w[um]=n.MAX;let E={[$c]:n.ZERO,[dm]:n.ONE,[pm]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[vm]:n.DST_COLOR,[mm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[ym]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[_m]:n.CONSTANT_COLOR,[Mm]:n.ONE_MINUS_CONSTANT_COLOR,[bm]:n.CONSTANT_ALPHA,[Sm]:n.ONE_MINUS_CONSTANT_ALPHA};function B(S,P,N,H,U,Y,X,ne,ve,ye){if(S!==Wr){if(d===!1&&(he(n.BLEND),d=!0),S===Yc)U=U||P,Y=Y||N,X=X||H,P===m&&U===g||(n.blendEquationSeparate(w[P],w[U]),m=P,g=U),N===v&&H===p&&Y===x&&X===y||(n.blendFuncSeparate(E[N],E[H],E[Y],E[X]),v=N,p=H,x=Y,y=X),ne.equals(b)!==!1&&ve===R||(n.blendColor(ne.r,ne.g,ne.b,ve),b.copy(ne),R=ve),f=S,L=!1;else if(S!==f||ye!==L){if(m===Ls&&g===Ls||(n.blendEquation(n.FUNC_ADD),m=Ls,g=Ls),ye)switch(S){case Yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sd:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case Yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,p=null,x=null,y=null,b.set(0,0,0),R=0,f=S,L=ye}}else d===!0&&(re(n.BLEND),d=!1)}function M(S){A!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),A=S)}function _(S){S!==sm?(he(n.CULL_FACE),S!==T&&(S===rd?n.cullFace(n.BACK):S===om?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),T=S}function C(S,P,N){S?(he(n.POLYGON_OFFSET_FILL),z===P&&O===N||(n.polygonOffset(P,N),z=P,O=N)):re(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:he,disable:re,bindFramebuffer:function(S,P){return l[S]!==P&&(n.bindFramebuffer(S,P),l[S]=P,S===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=P),S===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(S,P){let N=h,H=!1;if(S){N=c.get(P),N===void 0&&(N=[],c.set(P,N));let U=S.textures;if(N.length!==U.length||N[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,X=U.length;Y<X;Y++)N[Y]=n.COLOR_ATTACHMENT0+Y;N.length=U.length,H=!0}}else N[0]!==n.BACK&&(N[0]=n.BACK,H=!0);H&&n.drawBuffers(N)},useProgram:function(S){return u!==S&&(n.useProgram(S),u=S,!0)},setBlending:B,setMaterial:function(S,P){S.side===At?re(n.CULL_FACE):he(n.CULL_FACE);let N=S.side===Jn;P&&(N=!N),M(N),S.blending===Yo&&S.transparent===!1?B(Wr):B(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let H=S.stencilWrite;r.setTest(H),H&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),C(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:M,setCullFace:_,setLineWidth:function(S){S!==D&&(te&&n.lineWidth(S),D=S)},setPolygonOffset:C,setScissorTest:function(S){S?he(n.SCISSOR_TEST):re(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+k-1),ee!==S&&(n.activeTexture(S),ee=S)},bindTexture:function(S,P,N){N===void 0&&(N=ee===null?n.TEXTURE0+k-1:ee);let H=q[N];H===void 0&&(H={type:void 0,texture:void 0},q[N]=H),H.type===S&&H.texture===P||(ee!==N&&(n.activeTexture(N),ee=N),n.bindTexture(S,P||ie[S]),H.type=S,H.texture=P)},unbindTexture:function(){let S=q[ee];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,P){let N=s.get(P);N===void 0&&(N=new WeakMap,s.set(P,N));let H=N.get(S);H===void 0&&(H=n.getUniformBlockIndex(P,S.name),N.set(S,H))},uniformBlockBinding:function(S,P){let N=s.get(P).get(S);a.get(P)!==N&&(n.uniformBlockBinding(P,N,S.__bindingPointIndex),a.set(P,N))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){$.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),$.copy(S))},viewport:function(S){G.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),G.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ee=null,q={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,x=null,y=null,b=new De(0,0,0),R=0,L=!1,A=null,T=null,D=null,z=null,O=null,$.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Hy(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,E){return f?new OffscreenCanvas(w,E):xs("canvas")}function v(w,E,B){let M=1,_=re(w);if((_.width>B||_.height>B)&&(M=B/Math.max(_.width,_.height)),M<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let C=Math.floor(M*_.width),S=Math.floor(M*_.height);u===void 0&&(u=m(C,S));let P=E?m(C,S):u;return P.width=C,P.height=S,P.getContext("2d").drawImage(w,0,0,C,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+C+"x"+S+")."),P}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),w}return w}function p(w){return w.generateMipmaps}function g(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,E,B,M,_=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let C=E;if(E===n.RED&&(B===n.FLOAT&&(C=n.R32F),B===n.HALF_FLOAT&&(C=n.R16F),B===n.UNSIGNED_BYTE&&(C=n.R8)),E===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(C=n.R8UI),B===n.UNSIGNED_SHORT&&(C=n.R16UI),B===n.UNSIGNED_INT&&(C=n.R32UI),B===n.BYTE&&(C=n.R8I),B===n.SHORT&&(C=n.R16I),B===n.INT&&(C=n.R32I)),E===n.RG&&(B===n.FLOAT&&(C=n.RG32F),B===n.HALF_FLOAT&&(C=n.RG16F),B===n.UNSIGNED_BYTE&&(C=n.RG8)),E===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(C=n.RG8UI),B===n.UNSIGNED_SHORT&&(C=n.RG16UI),B===n.UNSIGNED_INT&&(C=n.RG32UI),B===n.BYTE&&(C=n.RG8I),B===n.SHORT&&(C=n.RG16I),B===n.INT&&(C=n.RG32I)),E===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(C=n.RGB8UI),B===n.UNSIGNED_SHORT&&(C=n.RGB16UI),B===n.UNSIGNED_INT&&(C=n.RGB32UI),B===n.BYTE&&(C=n.RGB8I),B===n.SHORT&&(C=n.RGB16I),B===n.INT&&(C=n.RGB32I)),E===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),B===n.UNSIGNED_INT&&(C=n.RGBA32UI),B===n.BYTE&&(C=n.RGBA8I),B===n.SHORT&&(C=n.RGBA16I),B===n.INT&&(C=n.RGBA32I)),E===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),E===n.RGBA){let S=_?To:dt.getTransfer(M);B===n.FLOAT&&(C=n.RGBA32F),B===n.HALF_FLOAT&&(C=n.RGBA16F),B===n.UNSIGNED_BYTE&&(C=S===wt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function b(w,E){let B;return w?E===null||E===qr||E===Is?B=n.DEPTH24_STENCIL8:E===An?B=n.DEPTH32F_STENCIL8:E===Ps&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qr||E===Is?B=n.DEPTH_COMPONENT24:E===An?B=n.DEPTH_COMPONENT32F:E===Ps&&(B=n.DEPTH_COMPONENT16),B}function R(w,E){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==oi&&w.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function L(w){let E=w.target;E.removeEventListener("dispose",L),(function(B){let M=i.get(B);if(M.__webglInit===void 0)return;let _=B.source,C=d.get(_);if(C){let S=C[M.__cacheKey];S.usedTimes--,S.usedTimes===0&&T(B),Object.keys(C).length===0&&d.delete(_)}i.remove(B)})(E),E.isVideoTexture&&h.delete(E)}function A(w){let E=w.target;E.removeEventListener("dispose",A),(function(B){let M=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(M.__webglFramebuffer[C]))for(let S=0;S<M.__webglFramebuffer[C].length;S++)n.deleteFramebuffer(M.__webglFramebuffer[C][S]);else n.deleteFramebuffer(M.__webglFramebuffer[C]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[C])}else{if(Array.isArray(M.__webglFramebuffer))for(let C=0;C<M.__webglFramebuffer.length;C++)n.deleteFramebuffer(M.__webglFramebuffer[C]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let C=0;C<M.__webglColorRenderbuffer.length;C++)M.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[C]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _=B.textures;for(let C=0,S=_.length;C<S;C++){let P=i.get(_[C]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),s.memory.textures--),i.remove(_[C])}i.remove(B)})(E)}function T(w){let E=i.get(w);n.deleteTexture(E.__webglTexture);let B=w.source;delete d.get(B)[E.__cacheKey],s.memory.textures--}let D=0;function z(w,E){let B=i.get(w);if(w.isVideoTexture&&(function(M){let _=s.render.frame;h.get(M)!==_&&(h.set(M,_),M.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let M=w.image;if(M===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(M.complete!==!1)return void ee(B,w,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+E)}let O={[Un]:n.REPEAT,[gs]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},k={[oi]:n.NEAREST,[Um]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[oh]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},te={[Wm]:n.NEVER,[Zm]:n.ALWAYS,[qm]:n.LESS,[Vd]:n.LEQUAL,[Xm]:n.EQUAL,[$m]:n.GEQUAL,[jm]:n.GREATER,[Ym]:n.NOTEQUAL};function Q(w,E){if(E.type!==An||e.has("OES_texture_float_linear")!==!1||E.magFilter!==gn&&E.magFilter!==oh&&E.magFilter!==Ko&&E.magFilter!==bi&&E.minFilter!==gn&&E.minFilter!==oh&&E.minFilter!==Ko&&E.minFilter!==bi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,O[E.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,O[E.wrapT]),w!==n.TEXTURE_3D&&w!==n.TEXTURE_2D_ARRAY||n.texParameteri(w,n.TEXTURE_WRAP_R,O[E.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,k[E.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,k[E.minFilter]),E.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===oi||E.minFilter!==Ko&&E.minFilter!==bi||E.type===An&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function j(w,E){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",L));let M=E.source,_=d.get(M);_===void 0&&(_={},d.set(M,_));let C=(function(S){let P=[];return P.push(S.wrapS),P.push(S.wrapT),P.push(S.wrapR||0),P.push(S.magFilter),P.push(S.minFilter),P.push(S.anisotropy),P.push(S.internalFormat),P.push(S.format),P.push(S.type),P.push(S.generateMipmaps),P.push(S.premultiplyAlpha),P.push(S.flipY),P.push(S.unpackAlignment),P.push(S.colorSpace),P.join()})(E);if(C!==w.__cacheKey){_[C]===void 0&&(_[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),_[C].usedTimes++;let S=_[w.__cacheKey];S!==void 0&&(_[w.__cacheKey].usedTimes--,S.usedTimes===0&&T(E)),w.__cacheKey=C,w.__webglTexture=_[C].texture}return B}function ee(w,E,B){let M=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(M=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(M=n.TEXTURE_3D);let _=j(w,E),C=E.source;t.bindTexture(M,w.__webglTexture,n.TEXTURE0+B);let S=i.get(C);if(C.version!==S.__version||_===!0){t.activeTexture(n.TEXTURE0+B);let P=dt.getPrimaries(dt.workingColorSpace),N=E.colorSpace===mr?null:dt.getPrimaries(E.colorSpace),H=E.colorSpace===mr||P===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let U=v(E.image,!1,r.maxTextureSize);U=he(E,U);let Y=a.convert(E.format,E.colorSpace),X=a.convert(E.type),ne,ve=y(E.internalFormat,Y,X,E.colorSpace,E.isVideoTexture);Q(M,E);let ye=E.mipmaps,be=E.isVideoTexture!==!0,Me=S.__version===void 0||_===!0,Ae=C.dataReady,Ce=R(E,U);if(E.isDepthTexture)ve=b(E.format===pa,E.type),Me&&(be?t.texStorage2D(n.TEXTURE_2D,1,ve,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,ve,U.width,U.height,0,Y,X,null));else if(E.isDataTexture)if(ye.length>0){be&&Me&&t.texStorage2D(n.TEXTURE_2D,Ce,ve,ye[0].width,ye[0].height);for(let W=0,oe=ye.length;W<oe;W++)ne=ye[W],be?Ae&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ne.width,ne.height,Y,X,ne.data):t.texImage2D(n.TEXTURE_2D,W,ve,ne.width,ne.height,0,Y,X,ne.data);E.generateMipmaps=!1}else be?(Me&&t.texStorage2D(n.TEXTURE_2D,Ce,ve,U.width,U.height),Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,Y,X,U.data)):t.texImage2D(n.TEXTURE_2D,0,ve,U.width,U.height,0,Y,X,U.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ve,ye[0].width,ye[0].height,U.depth);for(let W=0,oe=ye.length;W<oe;W++)if(ne=ye[W],E.format!==$t)if(Y!==null)if(be){if(Ae)if(E.layerUpdates.size>0){let de=jd(ne.width,ne.height,E.format,E.type);for(let le of E.layerUpdates){let se=ne.data.subarray(le*de/ne.data.BYTES_PER_ELEMENT,(le+1)*de/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,le,ne.width,ne.height,1,Y,se)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ne.width,ne.height,U.depth,Y,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,ve,ne.width,ne.height,U.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ne.width,ne.height,U.depth,Y,X,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,ve,ne.width,ne.height,U.depth,0,Y,X,ne.data)}else{be&&Me&&t.texStorage2D(n.TEXTURE_2D,Ce,ve,ye[0].width,ye[0].height);for(let W=0,oe=ye.length;W<oe;W++)ne=ye[W],E.format!==$t?Y!==null?be?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,ne.width,ne.height,Y,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,W,ve,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ae&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ne.width,ne.height,Y,X,ne.data):t.texImage2D(n.TEXTURE_2D,W,ve,ne.width,ne.height,0,Y,X,ne.data)}else if(E.isDataArrayTexture)if(be){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ve,U.width,U.height,U.depth),Ae)if(E.layerUpdates.size>0){let W=jd(U.width,U.height,E.format,E.type);for(let oe of E.layerUpdates){let de=U.data.subarray(oe*W/U.data.BYTES_PER_ELEMENT,(oe+1)*W/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,U.width,U.height,1,Y,X,de)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Y,X,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,U.width,U.height,U.depth,0,Y,X,U.data);else if(E.isData3DTexture)be?(Me&&t.texStorage3D(n.TEXTURE_3D,Ce,ve,U.width,U.height,U.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Y,X,U.data)):t.texImage3D(n.TEXTURE_3D,0,ve,U.width,U.height,U.depth,0,Y,X,U.data);else if(E.isFramebufferTexture){if(Me)if(be)t.texStorage2D(n.TEXTURE_2D,Ce,ve,U.width,U.height);else{let W=U.width,oe=U.height;for(let de=0;de<Ce;de++)t.texImage2D(n.TEXTURE_2D,de,ve,W,oe,0,Y,X,null),W>>=1,oe>>=1}}else if(ye.length>0){if(be&&Me){let W=re(ye[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ve,W.width,W.height)}for(let W=0,oe=ye.length;W<oe;W++)ne=ye[W],be?Ae&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Y,X,ne):t.texImage2D(n.TEXTURE_2D,W,ve,Y,X,ne);E.generateMipmaps=!1}else if(be){if(Me){let W=re(U);t.texStorage2D(n.TEXTURE_2D,Ce,ve,W.width,W.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y,X,U)}else t.texImage2D(n.TEXTURE_2D,0,ve,Y,X,U);p(E)&&g(M),S.__version=C.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function q(w,E,B,M,_,C){let S=a.convert(B.format,B.colorSpace),P=a.convert(B.type),N=y(B.internalFormat,S,P,B.colorSpace),H=i.get(E),U=i.get(B);if(U.__renderTarget=E,!H.__hasExternalTextures){let Y=Math.max(1,E.width>>C),X=Math.max(1,E.height>>C);_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?t.texImage3D(_,C,N,Y,X,E.depth,0,S,P,null):t.texImage2D(_,C,N,Y,X,0,S,P,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ie(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,M,_,U.__webglTexture,0,J(E)):(_===n.TEXTURE_2D||_>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,M,_,U.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(w,E,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),E.depthBuffer){let M=E.depthTexture,_=M&&M.isDepthTexture?M.type:null,C=b(E.stencilBuffer,_),S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=J(E);ie(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P,C,E.width,E.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,P,C,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,w)}else{let M=E.textures;for(let _=0;_<M.length;_++){let C=M[_],S=a.convert(C.format,C.colorSpace),P=a.convert(C.type),N=y(C.internalFormat,S,P,C.colorSpace),H=J(E);B&&ie(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,N,E.width,E.height):ie(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,N,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,N,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(w){let E=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){let M=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),M){let _=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,M.removeEventListener("dispose",_)};M.addEventListener("dispose",_),E.__depthDisposeCallback=_}E.__boundDepthTexture=M}if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,M),!_.depthTexture||!_.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=i.get(_.depthTexture);C.__renderTarget=_,C.__webglTexture&&_.depthTexture.image.width===_.width&&_.depthTexture.image.height===_.height||(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z(_.depthTexture,0);let S=C.__webglTexture,P=J(_);if(_.depthTexture.format===vs)ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0);else{if(_.depthTexture.format!==pa)throw new Error("Unknown depthTexture format");ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0)}})(E.__webglFramebuffer,w)}else if(B){E.__webglDepthbuffer=[];for(let M=0;M<6;M++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[M]),E.__webglDepthbuffer[M]===void 0)E.__webglDepthbuffer[M]=n.createRenderbuffer(),Z(E.__webglDepthbuffer[M],w,!1);else{let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=E.__webglDepthbuffer[M];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,C)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Z(E.__webglDepthbuffer,w,!1);else{let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,_)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let $=[],G=[];function J(w){return Math.min(r.maxSamples,w.samples)}function ie(w){let E=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function he(w,E){let B=w.colorSpace,M=w.format,_=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==fa&&B!==mr&&(dt.getTransfer(B)===wt?M===$t&&_===Si||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=D;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),D+=1,w},this.resetTextureUnits=function(){D=0},this.setTexture2D=z,this.setTexture2DArray=function(w,E){let B=i.get(w);w.version>0&&B.__version!==w.version?ee(B,w,E):t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=function(w,E){let B=i.get(w);w.version>0&&B.__version!==w.version?ee(B,w,E):t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=function(w,E){let B=i.get(w);w.version>0&&B.__version!==w.version?(function(M,_,C){if(_.image.length!==6)return;let S=j(M,_),P=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+C);let N=i.get(P);if(P.version!==N.__version||S===!0){t.activeTexture(n.TEXTURE0+C);let H=dt.getPrimaries(dt.workingColorSpace),U=_.colorSpace===mr?null:dt.getPrimaries(_.colorSpace),Y=_.colorSpace===mr||H===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let X=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ve=[];for(let se=0;se<6;se++)ve[se]=X||ne?ne?_.image[se].image:_.image[se]:v(_.image[se],!0,r.maxCubemapSize),ve[se]=he(_,ve[se]);let ye=ve[0],be=a.convert(_.format,_.colorSpace),Me=a.convert(_.type),Ae=y(_.internalFormat,be,Me,_.colorSpace),Ce=_.isVideoTexture!==!0,W=N.__version===void 0||S===!0,oe=P.dataReady,de,le=R(_,ye);if(Q(n.TEXTURE_CUBE_MAP,_),X){Ce&&W&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Ae,ye.width,ye.height);for(let se=0;se<6;se++){de=ve[se].mipmaps;for(let me=0;me<de.length;me++){let fe=de[me];_.format!==$t?be!==null?Ce?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me,0,0,fe.width,fe.height,be,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me,0,0,fe.width,fe.height,be,Me,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me,Ae,fe.width,fe.height,0,be,Me,fe.data)}}}else{if(de=_.mipmaps,Ce&&W){de.length>0&&le++;let se=re(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Ae,se.width,se.height)}for(let se=0;se<6;se++)if(ne){Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve[se].width,ve[se].height,be,Me,ve[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ae,ve[se].width,ve[se].height,0,be,Me,ve[se].data);for(let me=0;me<de.length;me++){let fe=de[me].image[se].image;Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me+1,0,0,fe.width,fe.height,be,Me,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me+1,Ae,fe.width,fe.height,0,be,Me,fe.data)}}else{Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be,Me,ve[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ae,be,Me,ve[se]);for(let me=0;me<de.length;me++){let fe=de[me];Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me+1,0,0,be,Me,fe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,me+1,Ae,be,Me,fe.image[se])}}}p(_)&&g(n.TEXTURE_CUBE_MAP),N.__version=P.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version})(B,w,E):t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=function(w,E,B){let M=i.get(w);E!==void 0&&q(M.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&K(w)},this.setupRenderTarget=function(w){let E=w.texture,B=i.get(w),M=i.get(E);w.addEventListener("dispose",A);let _=w.textures,C=w.isWebGLCubeRenderTarget===!0,S=_.length>1;if(S||(M.__webglTexture===void 0&&(M.__webglTexture=n.createTexture()),M.__version=E.version,s.memory.textures++),C){B.__webglFramebuffer=[];for(let P=0;P<6;P++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[P]=[];for(let N=0;N<E.mipmaps.length;N++)B.__webglFramebuffer[P][N]=n.createFramebuffer()}else B.__webglFramebuffer[P]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let P=0;P<E.mipmaps.length;P++)B.__webglFramebuffer[P]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(S)for(let P=0,N=_.length;P<N;P++){let H=i.get(_[P]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),s.memory.textures++)}if(w.samples>0&&ie(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let P=0;P<_.length;P++){let N=_[P];B.__webglColorRenderbuffer[P]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[P]);let H=a.convert(N.format,N.colorSpace),U=a.convert(N.type),Y=y(N.internalFormat,H,U,N.colorSpace,w.isXRRenderTarget===!0),X=J(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,Y,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.RENDERBUFFER,B.__webglColorRenderbuffer[P])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture),Q(n.TEXTURE_CUBE_MAP,E);for(let P=0;P<6;P++)if(E.mipmaps&&E.mipmaps.length>0)for(let N=0;N<E.mipmaps.length;N++)q(B.__webglFramebuffer[P][N],w,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N);else q(B.__webglFramebuffer[P],w,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);p(E)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let P=0,N=_.length;P<N;P++){let H=_[P],U=i.get(H);t.bindTexture(n.TEXTURE_2D,U.__webglTexture),Q(n.TEXTURE_2D,H),q(B.__webglFramebuffer,w,H,n.COLOR_ATTACHMENT0+P,n.TEXTURE_2D,0),p(H)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let P=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,M.__webglTexture),Q(P,E),E.mipmaps&&E.mipmaps.length>0)for(let N=0;N<E.mipmaps.length;N++)q(B.__webglFramebuffer[N],w,E,n.COLOR_ATTACHMENT0,P,N);else q(B.__webglFramebuffer,w,E,n.COLOR_ATTACHMENT0,P,0);p(E)&&g(P),t.unbindTexture()}w.depthBuffer&&K(w)},this.updateRenderTargetMipmap=function(w){let E=w.textures;for(let B=0,M=E.length;B<M;B++){let _=E[B];if(p(_)){let C=x(w),S=i.get(_).__webglTexture;t.bindTexture(C,S),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ie(w)===!1){let E=w.textures,B=w.width,M=w.height,_=n.COLOR_BUFFER_BIT,C=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=i.get(w),P=E.length>1;if(P)for(let N=0;N<E.length;N++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let N=0;N<E.length;N++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(_|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(_|=n.STENCIL_BUFFER_BIT)),P){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,S.__webglColorRenderbuffer[N]);let H=i.get(E[N]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,B,M,0,0,B,M,_,n.NEAREST),l===!0&&($.length=0,G.length=0,$.push(n.COLOR_ATTACHMENT0+N),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(C),G.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),P)for(let N=0;N<E.length;N++){t.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,S.__webglColorRenderbuffer[N]);let H=i.get(E[N]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let E=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ie}function Wy(n,e){return{convert:function(t,i=mr){let r,a=dt.getTransfer(i);if(t===Si)return n.UNSIGNED_BYTE;if(t===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(t===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===hd)return n.BYTE;if(t===ud)return n.SHORT;if(t===Ps)return n.UNSIGNED_SHORT;if(t===lh)return n.INT;if(t===qr)return n.UNSIGNED_INT;if(t===An)return n.FLOAT;if(t===En)return n.HALF_FLOAT;if(t===Nm)return n.ALPHA;if(t===Fm)return n.RGB;if(t===$t)return n.RGBA;if(t===zm)return n.LUMINANCE;if(t===Bm)return n.LUMINANCE_ALPHA;if(t===vs)return n.DEPTH_COMPONENT;if(t===pa)return n.DEPTH_STENCIL;if(t===Ds)return n.RED;if(t===uh)return n.RED_INTEGER;if(t===Om)return n.RG;if(t===pd)return n.RG_INTEGER;if(t===fd)return n.RGBA_INTEGER;if(t===dh||t===ph||t===fh||t===mh)if(a===wt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===dh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ph)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===fh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===mh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===dh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ph)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===fh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===mh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===md||t===gd||t===vd||t===yd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===md)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===gd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===vd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===yd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===xd||t===_d||t===Md){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===xd||t===_d)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Md)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===bd||t===Sd||t===wd||t===Td||t===Ad||t===Ed||t===Cd||t===Rd||t===Ld||t===Pd||t===Id||t===Dd||t===Ud||t===Nd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===bd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Sd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Td)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ad)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ed)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Cd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Rd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ld)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Pd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Id)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Dd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ud)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Nd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===gh||t===Fd||t===zd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===gh)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Fd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===zd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===km||t===Bd||t===Od||t===kd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===gh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Bd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Od)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===kd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Is?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var qy={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Gt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends lr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new sp,p=t.getContextAttributes(),g=null,x=null,y=[],b=[],R=new pe,L=null,A=new nn;A.viewport=new Ze;let T=new nn;T.viewport=new Ze;let D=[A,T],z=new Xc,O=null,k=null;function te(G){let J=b.indexOf(G.inputSource);if(J===-1)return;let ie=y[J];ie!==void 0&&(ie.update(G.inputSource,G.frame,c||s),ie.dispatchEvent({type:G.type,data:G.inputSource}))}function Q(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",j);for(let G=0;G<y.length;G++){let J=b[G];J!==null&&(b[G]=null,y[G].disconnect(J))}O=null,k=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,x=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function j(G){for(let J=0;J<G.removed.length;J++){let ie=G.removed[J],he=b.indexOf(ie);he>=0&&(b[he]=null,y[he].disconnect(ie))}for(let J=0;J<G.added.length;J++){let ie=G.added[J],he=b.indexOf(ie);if(he===-1){for(let w=0;w<y.length;w++){if(w>=b.length){b.push(ie),he=w;break}if(b[w]===null){b[w]=ie,he=w;break}}if(he===-1)break}let re=y[he];re&&re.connect(ie)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new tl,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new tl,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new tl,y[G]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let J=null,ie=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?pa:vs,ie=p.stencil?Is:qr);let re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Nn(d.textureWidth,d.textureHeight,{format:$t,type:Si,depthTexture:new Uo(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Nn(f.framebufferWidth,f.framebufferHeight,{format:$t,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ee=new I,q=new I;function Z(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let J=G.near,ie=G.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),z.near=T.near=A.near=J,z.far=T.far=A.far=ie,O===z.near&&k===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,k=z.far),A.layers.mask=2|G.layers.mask,T.layers.mask=4|G.layers.mask,z.layers.mask=A.layers.mask|T.layers.mask;let he=G.parent,re=z.cameras;Z(z,he);for(let w=0;w<re.length;w++)Z(re[w],he);re.length===2?(function(w,E,B){ee.setFromMatrixPosition(E.matrixWorld),q.setFromMatrixPosition(B.matrixWorld);let M=ee.distanceTo(q),_=E.projectionMatrix.elements,C=B.projectionMatrix.elements,S=_[14]/(_[10]-1),P=_[14]/(_[10]+1),N=(_[9]+1)/_[5],H=(_[9]-1)/_[5],U=(_[8]-1)/_[0],Y=(C[8]+1)/C[0],X=S*U,ne=S*Y,ve=M/(-U+Y),ye=ve*-U;if(E.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ye),w.translateZ(ve),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),_[10]===-1)w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let be=S+ve,Me=P+ve,Ae=X-ye,Ce=ne+(M-ye),W=N*P/Me*be,oe=H*P/Me*be;w.projectionMatrix.makePerspective(Ae,Ce,W,oe,be,Me),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(z,A,T):z.projectionMatrix.copy(A.projectionMatrix),(function(w,E,B){B===null?w.matrix.copy(E.matrixWorld):(w.matrix.copy(B.matrixWorld),w.matrix.invert(),w.matrix.multiply(E.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*ys*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(G,z,he)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let K=null,$=new R0;$.setAnimationLoop((function(G,J){if(h=J.getViewerPose(c||s),m=J,h!==null){let ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let he=!1;ie.length!==z.cameras.length&&(z.cameras.length=0,he=!0);for(let w=0;w<ie.length;w++){let E=ie[w],B=null;if(f!==null)B=f.getViewport(E);else{let _=u.getViewSubImage(d,E);B=_.viewport,w===0&&(e.setRenderTargetTextures(x,_.colorTexture,d.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(x))}let M=D[w];M===void 0&&(M=new nn,M.layers.enable(w),M.viewport=new Ze,D[w]=M),M.matrix.fromArray(E.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(E.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(B.x,B.y,B.width,B.height),w===0&&(z.matrix.copy(M.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),he===!0&&z.cameras.push(M)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")){let w=u.getDepthInformation(ie[0]);w&&w.isValid&&w.texture&&v.init(e,w,r.renderState)}}for(let ie=0;ie<y.length;ie++){let he=b[ie],re=y[ie];he!==null&&re!==void 0&&re.update(he,J,c||s)}K&&K(G,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null})),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}},Aa=new rn,Xy=new we;function jy(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Jn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Jn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Aa.copy(l),Aa.x*=-1,Aa.y*=-1,Aa.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Aa.y*=-1,Aa.z*=-1),r.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Aa)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Wd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Yy(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,m){let v=u.value,p=d+"_"+f;if(m[p]===void 0)return m[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[p];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[p]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(p){let g=p.uniforms,x=0,y=16;for(let R=0,L=g.length;R<L;R++){let A=Array.isArray(g[R])?g[R]:[g[R]];for(let T=0,D=A.length;T<D;T++){let z=A[T],O=Array.isArray(z.value)?z.value:[z.value];for(let k=0,te=O.length;k<te;k++){let Q=c(O[k]),j=x%y,ee=j%Q.boundary,q=j+ee;x+=ee,q!==0&&y-q<Q.storage&&(x+=y-q),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=Q.storage}}}let b=x%y;b>0&&(x+=y-b),p.__size=x,p.__cache={}})(u),f=(function(p){let g=(function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=g;let x=n.createBuffer(),y=p.__size,b=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=f,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(p){let g=r[p.id],x=p.uniforms,y=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,R=x.length;b<R;b++){let L=Array.isArray(x[b])?x[b]:[x[b]];for(let A=0,T=L.length;A<T;A++){let D=L[A];if(l(D,b,A,y)===!0){let z=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],k=0;for(let te=0;te<O.length;te++){let Q=O[te],j=c(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,z+k,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Mh=class{constructor(e={}){let{canvas:t=Jm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let m=new Uint32Array(4),v=new Int32Array(4),p=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=fr,this.toneMappingExposure=1;let b=this,R=!1,L=0,A=0,T=null,D=-1,z=null,O=new Ze,k=new Ze,te=null,Q=new De(0),j=0,ee=t.width,q=t.height,Z=1,K=null,$=null,G=new Ze(0,0,ee,q),J=new Ze(0,0,ee,q),ie=!1,he=new dr,re=!1,w=!1;this.transmissionResolutionScale=1;let E=new we,B=new we,M=new I,_=new Ze,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function P(){return T===null?Z:1}let N,H,U,Y,X,ne,ve,ye,be,Me,Ae,Ce,W,oe,de,le,se,me,fe,Ie,gt,Ve,ot,it,V=i;function lt(F,ae){return t.getContext(F,ae)}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Zi,!1),t.addEventListener("webglcontextrestored",ra,!1),t.addEventListener("webglcontextcreationerror",aa,!1),V===null){let ae="webgl2";if(V=lt(ae,F),V===null)throw lt(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function fn(){N=new R1(V),N.init(),Ve=new Wy(V,N),H=new T1(V,N,e,Ve),U=new Gy(V,N),H.reverseDepthBuffer&&d&&U.buffers.depth.setReversed(!0),Y=new I1(V),X=new Iy,ne=new Hy(V,N,U,X,H,Ve,Y),ve=new E1(b),ye=new C1(b),be=new _1(V),ot=new S1(V,be),Me=new L1(V,be,Y,ot),Ae=new U1(V,Me,be,Y),fe=new D1(V,H,ne),le=new A1(X),Ce=new Py(b,ve,ye,N,H,ot,le),W=new jy(b,X),oe=new Uy,de=new Oy(N),me=new b1(b,ve,ye,U,Ae,f,l),se=new ky(b,Ae,H),it=new Yy(V,Y,H,U),Ie=new w1(V,N,Y),gt=new P1(V,N,Y),Y.programs=Ce.programs,b.capabilities=H,b.extensions=N,b.properties=X,b.renderLists=oe,b.shadowMap=se,b.state=U,b.info=Y}fn();let _t=new op(b,V);function Zi(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ra(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let F=Y.autoReset,ae=se.enabled,ue=se.autoUpdate,ge=se.needsUpdate,ce=se.type;fn(),Y.autoReset=F,se.enabled=ae,se.autoUpdate=ue,se.needsUpdate=ge,se.type=ce}function aa(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ji(F){let ae=F.target;ae.removeEventListener("dispose",Ji),(function(ue){(function(ge){let ce=X.get(ge).programs;ce!==void 0&&(ce.forEach((function(xe){Ce.releaseProgram(xe)})),ge.isShaderMaterial&&Ce.releaseShaderCache(ge))})(ue),X.remove(ue)})(ae)}function co(F,ae,ue){F.transparent===!0&&F.side===At&&F.forceSinglePass===!1?(F.side=Jn,F.needsUpdate=!0,Bl(F,ae,ue),F.side=Rs,F.needsUpdate=!0,Bl(F,ae,ue),F.side=At):Bl(F,ae,ue)}this.xr=_t,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let F=N.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=N.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(F){F!==void 0&&(Z=F,this.setSize(ee,q,!1))},this.getSize=function(F){return F.set(ee,q)},this.setSize=function(F,ae,ue=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=F,q=ae,t.width=Math.floor(F*Z),t.height=Math.floor(ae*Z),ue===!0&&(t.style.width=F+"px",t.style.height=ae+"px"),this.setViewport(0,0,F,ae))},this.getDrawingBufferSize=function(F){return F.set(ee*Z,q*Z).floor()},this.setDrawingBufferSize=function(F,ae,ue){ee=F,q=ae,Z=ue,t.width=Math.floor(F*ue),t.height=Math.floor(ae*ue),this.setViewport(0,0,F,ae)},this.getCurrentViewport=function(F){return F.copy(O)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,ae,ue,ge){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,ae,ue,ge),U.viewport(O.copy(G).multiplyScalar(Z).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,ae,ue,ge){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,ae,ue,ge),U.scissor(k.copy(J).multiplyScalar(Z).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(F){U.setScissorTest(ie=F)},this.setOpaqueSort=function(F){K=F},this.setTransparentSort=function(F){$=F},this.getClearColor=function(F){return F.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(F=!0,ae=!0,ue=!0){let ge=0;if(F){let ce=!1;if(T!==null){let xe=T.texture.format;ce=xe===fd||xe===pd||xe===uh}if(ce){let xe=T.texture.type,Ee=xe===Si||xe===qr||xe===Ps||xe===Is||xe===ch||xe===hh,Re=me.getClearColor(),Ne=me.getClearAlpha(),qe=Re.r,He=Re.g,Xe=Re.b;Ee?(m[0]=qe,m[1]=He,m[2]=Xe,m[3]=Ne,V.clearBufferuiv(V.COLOR,0,m)):(v[0]=qe,v[1]=He,v[2]=Xe,v[3]=Ne,V.clearBufferiv(V.COLOR,0,v))}else ge|=V.COLOR_BUFFER_BIT}ae&&(ge|=V.DEPTH_BUFFER_BIT),ue&&(ge|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Zi,!1),t.removeEventListener("webglcontextrestored",ra,!1),t.removeEventListener("webglcontextcreationerror",aa,!1),me.dispose(),oe.dispose(),de.dispose(),X.dispose(),ve.dispose(),ye.dispose(),Ae.dispose(),ot.dispose(),it.dispose(),Ce.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ya),_t.removeEventListener("sessionend",$a),di.stop()},this.renderBufferDirect=function(F,ae,ue,ge,ce,xe){ae===null&&(ae=C);let Ee=ce.isMesh&&ce.matrixWorld.determinant()<0,Re=(function(Tt,jt,In,Ke,We){jt.isScene!==!0&&(jt=C),ne.resetTextureUnits();let pi=jt.fog,hu=Ke.isMeshStandardMaterial?jt.environment:null,Ol=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:fa,Er=(Ke.isMeshStandardMaterial?ye:ve).get(Ke.envMap||hu),Ii=Ke.vertexColors===!0&&!!In.attributes.color&&In.attributes.color.itemSize===4,Ja=!!In.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),Ki=!!In.morphAttributes.position,uu=!!In.morphAttributes.normal,Ka=!!In.morphAttributes.color,ff=fr;Ke.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(ff=b.toneMapping));let mf=In.morphAttributes.position||In.morphAttributes.normal||In.morphAttributes.color,xv=mf!==void 0?mf.length:0,rt=X.get(Ke),_v=g.state.lights;if(re===!0&&(w===!0||Tt!==z)){let ri=Tt===z&&Ke.id===D;le.setState(Ke,Tt,ri)}let fi=!1;Ke.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==_v.state.version||rt.outputColorSpace!==Ol||We.isBatchedMesh&&rt.batching===!1?fi=!0:We.isBatchedMesh||rt.batching!==!0?We.isBatchedMesh&&rt.batchingColor===!0&&We.colorTexture===null||We.isBatchedMesh&&rt.batchingColor===!1&&We.colorTexture!==null||We.isInstancedMesh&&rt.instancing===!1?fi=!0:We.isInstancedMesh||rt.instancing!==!0?We.isSkinnedMesh&&rt.skinning===!1?fi=!0:We.isSkinnedMesh||rt.skinning!==!0?We.isInstancedMesh&&rt.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&rt.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&rt.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&rt.instancingMorph===!1&&We.morphTexture!==null||rt.envMap!==Er||Ke.fog===!0&&rt.fog!==pi?fi=!0:rt.numClippingPlanes===void 0||rt.numClippingPlanes===le.numPlanes&&rt.numIntersection===le.numIntersection?(rt.vertexAlphas!==Ii||rt.vertexTangents!==Ja||rt.morphTargets!==Ki||rt.morphNormals!==uu||rt.morphColors!==Ka||rt.toneMapping!==ff||rt.morphTargetsCount!==xv)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,rt.__version=Ke.version);let oa=rt.currentProgram;fi===!0&&(oa=Bl(Ke,jt,We));let gf=!1,uo=!1,du=!1,Yt=oa.getUniforms(),Cr=rt.uniforms;if(U.useProgram(oa.program)&&(gf=!0,uo=!0,du=!0),Ke.id!==D&&(D=Ke.id,uo=!0),gf||z!==Tt){U.buffers.depth.getReversed()?(E.copy(Tt.projectionMatrix),Qm(E),e0(E),Yt.setValue(V,"projectionMatrix",E)):Yt.setValue(V,"projectionMatrix",Tt.projectionMatrix),Yt.setValue(V,"viewMatrix",Tt.matrixWorldInverse);let ri=Yt.map.cameraPosition;ri!==void 0&&ri.setValue(V,M.setFromMatrixPosition(Tt.matrixWorld)),H.logarithmicDepthBuffer&&Yt.setValue(V,"logDepthBufFC",2/(Math.log(Tt.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&Yt.setValue(V,"isOrthographic",Tt.isOrthographicCamera===!0),z!==Tt&&(z=Tt,uo=!0,du=!0)}if(We.isSkinnedMesh){Yt.setOptional(V,We,"bindMatrix"),Yt.setOptional(V,We,"bindMatrixInverse");let ri=We.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),Yt.setValue(V,"boneTexture",ri.boneTexture,ne))}We.isBatchedMesh&&(Yt.setOptional(V,We,"batchingTexture"),Yt.setValue(V,"batchingTexture",We._matricesTexture,ne),Yt.setOptional(V,We,"batchingIdTexture"),Yt.setValue(V,"batchingIdTexture",We._indirectTexture,ne),Yt.setOptional(V,We,"batchingColorTexture"),We._colorsTexture!==null&&Yt.setValue(V,"batchingColorTexture",We._colorsTexture,ne));let pu=In.morphAttributes;pu.position===void 0&&pu.normal===void 0&&pu.color===void 0||fe.update(We,In,oa),(uo||rt.receiveShadow!==We.receiveShadow)&&(rt.receiveShadow=We.receiveShadow,Yt.setValue(V,"receiveShadow",We.receiveShadow)),Ke.isMeshGouraudMaterial&&Ke.envMap!==null&&(Cr.envMap.value=Er,Cr.flipEnvMap.value=Er.isCubeTexture&&Er.isRenderTargetTexture===!1?-1:1),Ke.isMeshStandardMaterial&&Ke.envMap===null&&jt.environment!==null&&(Cr.envMapIntensity.value=jt.environmentIntensity),uo&&(Yt.setValue(V,"toneMappingExposure",b.toneMappingExposure),rt.needsLights&&(mi=du,(Di=Cr).ambientLightColor.needsUpdate=mi,Di.lightProbe.needsUpdate=mi,Di.directionalLights.needsUpdate=mi,Di.directionalLightShadows.needsUpdate=mi,Di.pointLights.needsUpdate=mi,Di.pointLightShadows.needsUpdate=mi,Di.spotLights.needsUpdate=mi,Di.spotLightShadows.needsUpdate=mi,Di.rectAreaLights.needsUpdate=mi,Di.hemisphereLights.needsUpdate=mi),pi&&Ke.fog===!0&&W.refreshFogUniforms(Cr,pi),W.refreshMaterialUniforms(Cr,Ke,Z,q,g.state.transmissionRenderTarget[Tt.id]),Fs.upload(V,df(rt),Cr,ne));var Di,mi;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(Fs.upload(V,df(rt),Cr,ne),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&Yt.setValue(V,"center",We.center),Yt.setValue(V,"modelViewMatrix",We.modelViewMatrix),Yt.setValue(V,"normalMatrix",We.normalMatrix),Yt.setValue(V,"modelMatrix",We.matrixWorld),Ke.isShaderMaterial||Ke.isRawShaderMaterial){let ri=Ke.uniformsGroups;for(let fu=0,Mv=ri.length;fu<Mv;fu++){let vf=ri[fu];it.update(vf,oa),it.bind(vf,oa)}}return oa})(F,ae,ue,ge,ce);U.setMaterial(ge,Ee);let Ne=ue.index,qe=1;if(ge.wireframe===!0){if(Ne=Me.getWireframeAttribute(ue),Ne===void 0)return;qe=2}let He=ue.drawRange,Xe=ue.attributes.position,et=He.start*qe,Lt=(He.start+He.count)*qe;xe!==null&&(et=Math.max(et,xe.start*qe),Lt=Math.min(Lt,(xe.start+xe.count)*qe)),Ne!==null?(et=Math.max(et,0),Lt=Math.min(Lt,Ne.count)):Xe!=null&&(et=Math.max(et,0),Lt=Math.min(Lt,Xe.count));let Sn=Lt-et;if(Sn<0||Sn===1/0)return;let It;ot.setup(ce,ge,Re,ue,Ne);let Ut=Ie;if(Ne!==null&&(It=be.get(Ne),Ut=gt,Ut.setIndex(It)),ce.isMesh)ge.wireframe===!0?(U.setLineWidth(ge.wireframeLinewidth*P()),Ut.setMode(V.LINES)):Ut.setMode(V.TRIANGLES);else if(ce.isLine){let Tt=ge.linewidth;Tt===void 0&&(Tt=1),U.setLineWidth(Tt*P()),ce.isLineSegments?Ut.setMode(V.LINES):ce.isLineLoop?Ut.setMode(V.LINE_LOOP):Ut.setMode(V.LINE_STRIP)}else ce.isPoints?Ut.setMode(V.POINTS):ce.isSprite&&Ut.setMode(V.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Ut.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Tt=ce._multiDrawStarts,jt=ce._multiDrawCounts,In=ce._multiDrawCount,Ke=Ne?be.get(Ne).bytesPerElement:1,We=X.get(ge).currentProgram.getUniforms();for(let pi=0;pi<In;pi++)We.setValue(V,"_gl_DrawID",pi),Ut.render(Tt[pi]/Ke,jt[pi])}else if(ce.isInstancedMesh)Ut.renderInstances(et,Sn,ce.count);else if(ue.isInstancedBufferGeometry){let Tt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,jt=Math.min(ue.instanceCount,Tt);Ut.renderInstances(et,Sn,jt)}else Ut.render(et,Sn)},this.compile=function(F,ae,ue=null){ue===null&&(ue=F),g=de.get(ue),g.init(ae),y.push(g),ue.traverseVisible((function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))})),F!==ue&&F.traverseVisible((function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))})),g.setupLights();let ge=new Set;return F.traverse((function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let xe=ce.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){let Re=xe[Ee];co(Re,ue,ce),ge.add(Re)}else co(xe,ue,ce),ge.add(xe)})),y.pop(),g=null,ge},this.compileAsync=function(F,ae,ue=null){let ge=this.compile(F,ae,ue);return new Promise((ce=>{function xe(){ge.forEach((function(Ee){X.get(Ee).currentProgram.isReady()&&ge.delete(Ee)})),ge.size!==0?setTimeout(xe,10):ce(F)}N.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let ja=null;function Ya(){di.stop()}function $a(){di.start()}let di=new R0;function sa(F,ae,ue,ge){if(F.visible===!1)return;if(F.layers.test(ae.layers)){if(F.isGroup)ue=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ae);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||he.intersectsSprite(F)){ge&&_.setFromMatrixPosition(F.matrixWorld).applyMatrix4(B);let xe=Ae.update(F),Ee=F.material;Ee.visible&&p.push(F,xe,Ee,ue,_.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||he.intersectsObject(F))){let xe=Ae.update(F),Ee=F.material;if(ge&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),_.copy(F.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),_.copy(xe.boundingSphere.center)),_.applyMatrix4(F.matrixWorld).applyMatrix4(B)),Array.isArray(Ee)){let Re=xe.groups;for(let Ne=0,qe=Re.length;Ne<qe;Ne++){let He=Re[Ne],Xe=Ee[He.materialIndex];Xe&&Xe.visible&&p.push(F,xe,Xe,ue,_.z,He)}}else Ee.visible&&p.push(F,xe,Ee,ue,_.z,null)}}let ce=F.children;for(let xe=0,Ee=ce.length;xe<Ee;xe++)sa(ce[xe],ae,ue,ge)}function Za(F,ae,ue,ge){let ce=F.opaque,xe=F.transmissive,Ee=F.transparent;g.setupLightsView(ue),re===!0&&le.setGlobalState(b.clippingPlanes,ue),ge&&U.viewport(O.copy(ge)),ce.length>0&&zl(ce,ae,ue),xe.length>0&&zl(xe,ae,ue),Ee.length>0&&zl(Ee,ae,ue),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function ho(F,ae,ue,ge){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ge.id]===void 0&&(g.state.transmissionRenderTarget[ge.id]=new Nn(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?En:Si,minFilter:bi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ce=g.state.transmissionRenderTarget[ge.id],xe=ge.viewport||O;ce.setSize(xe.z*b.transmissionResolutionScale,xe.w*b.transmissionResolutionScale);let Ee=b.getRenderTarget();b.setRenderTarget(ce),b.getClearColor(Q),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),S&&me.render(ue);let Re=b.toneMapping;b.toneMapping=fr;let Ne=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),g.setupLightsView(ge),re===!0&&le.setGlobalState(b.clippingPlanes,ge),zl(F,ue,ge),ne.updateMultisampleRenderTarget(ce),ne.updateRenderTargetMipmap(ce),N.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let He=0,Xe=ae.length;He<Xe;He++){let et=ae[He],Lt=et.object,Sn=et.geometry,It=et.material,Ut=et.group;if(It.side===At&&Lt.layers.test(ge.layers)){let Tt=It.side;It.side=Jn,It.needsUpdate=!0,uf(Lt,ue,ge,Sn,It,Ut),It.side=Tt,It.needsUpdate=!0,qe=!0}}qe===!0&&(ne.updateMultisampleRenderTarget(ce),ne.updateRenderTargetMipmap(ce))}b.setRenderTarget(Ee),b.setClearColor(Q,j),Ne!==void 0&&(ge.viewport=Ne),b.toneMapping=Re}function zl(F,ae,ue){let ge=ae.isScene===!0?ae.overrideMaterial:null;for(let ce=0,xe=F.length;ce<xe;ce++){let Ee=F[ce],Re=Ee.object,Ne=Ee.geometry,qe=ge===null?Ee.material:ge,He=Ee.group;Re.layers.test(ue.layers)&&uf(Re,ae,ue,Ne,qe,He)}}function uf(F,ae,ue,ge,ce,xe){F.onBeforeRender(b,ae,ue,ge,ce,xe),F.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ce.onBeforeRender(b,ae,ue,ge,F,xe),ce.transparent===!0&&ce.side===At&&ce.forceSinglePass===!1?(ce.side=Jn,ce.needsUpdate=!0,b.renderBufferDirect(ue,ae,ge,ce,F,xe),ce.side=Rs,ce.needsUpdate=!0,b.renderBufferDirect(ue,ae,ge,ce,F,xe),ce.side=At):b.renderBufferDirect(ue,ae,ge,ce,F,xe),F.onAfterRender(b,ae,ue,ge,ce,xe)}function Bl(F,ae,ue){ae.isScene!==!0&&(ae=C);let ge=X.get(F),ce=g.state.lights,xe=g.state.shadowsArray,Ee=ce.state.version,Re=Ce.getParameters(F,ce.state,xe,ae,ue),Ne=Ce.getProgramCacheKey(Re),qe=ge.programs;ge.environment=F.isMeshStandardMaterial?ae.environment:null,ge.fog=ae.fog,ge.envMap=(F.isMeshStandardMaterial?ye:ve).get(F.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&F.envMap===null?ae.environmentRotation:F.envMapRotation,qe===void 0&&(F.addEventListener("dispose",Ji),qe=new Map,ge.programs=qe);let He=qe.get(Ne);if(He!==void 0){if(ge.currentProgram===He&&ge.lightsStateVersion===Ee)return pf(F,Re),He}else Re.uniforms=Ce.getUniforms(F),F.onBeforeCompile(Re,b),He=Ce.acquireProgram(Re,Ne),qe.set(Ne,He),ge.uniforms=Re.uniforms;let Xe=ge.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(Xe.clippingPlanes=le.uniform),pf(F,Re),ge.needsLights=(function(et){return et.isMeshLambertMaterial||et.isMeshToonMaterial||et.isMeshPhongMaterial||et.isMeshStandardMaterial||et.isShadowMaterial||et.isShaderMaterial&&et.lights===!0})(F),ge.lightsStateVersion=Ee,ge.needsLights&&(Xe.ambientLightColor.value=ce.state.ambient,Xe.lightProbe.value=ce.state.probe,Xe.directionalLights.value=ce.state.directional,Xe.directionalLightShadows.value=ce.state.directionalShadow,Xe.spotLights.value=ce.state.spot,Xe.spotLightShadows.value=ce.state.spotShadow,Xe.rectAreaLights.value=ce.state.rectArea,Xe.ltc_1.value=ce.state.rectAreaLTC1,Xe.ltc_2.value=ce.state.rectAreaLTC2,Xe.pointLights.value=ce.state.point,Xe.pointLightShadows.value=ce.state.pointShadow,Xe.hemisphereLights.value=ce.state.hemi,Xe.directionalShadowMap.value=ce.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Xe.spotShadowMap.value=ce.state.spotShadowMap,Xe.spotLightMatrix.value=ce.state.spotLightMatrix,Xe.spotLightMap.value=ce.state.spotLightMap,Xe.pointShadowMap.value=ce.state.pointShadowMap,Xe.pointShadowMatrix.value=ce.state.pointShadowMatrix),ge.currentProgram=He,ge.uniformsList=null,He}function df(F){if(F.uniformsList===null){let ae=F.currentProgram.getUniforms();F.uniformsList=Fs.seqWithValue(ae.seq,F.uniforms)}return F.uniformsList}function pf(F,ae){let ue=X.get(F);ue.outputColorSpace=ae.outputColorSpace,ue.batching=ae.batching,ue.batchingColor=ae.batchingColor,ue.instancing=ae.instancing,ue.instancingColor=ae.instancingColor,ue.instancingMorph=ae.instancingMorph,ue.skinning=ae.skinning,ue.morphTargets=ae.morphTargets,ue.morphNormals=ae.morphNormals,ue.morphColors=ae.morphColors,ue.morphTargetsCount=ae.morphTargetsCount,ue.numClippingPlanes=ae.numClippingPlanes,ue.numIntersection=ae.numClipIntersection,ue.vertexAlphas=ae.vertexAlphas,ue.vertexTangents=ae.vertexTangents,ue.toneMapping=ae.toneMapping}di.setAnimationLoop((function(F){ja&&ja(F)})),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(F){ja=F,_t.setAnimationLoop(F),F===null?di.stop():di.start()},_t.addEventListener("sessionstart",Ya),_t.addEventListener("sessionend",$a),this.render=function(F,ae){if(ae!==void 0&&ae.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(ae),ae=_t.getCamera()),F.isScene===!0&&F.onBeforeRender(b,F,ae,T),g=de.get(F,y.length),g.init(ae),y.push(g),B.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),he.setFromProjectionMatrix(B),w=this.localClippingEnabled,re=le.init(this.clippingPlanes,w),p=oe.get(F,x.length),p.init(),x.push(p),_t.enabled===!0&&_t.isPresenting===!0){let xe=b.xr.getDepthSensingMesh();xe!==null&&sa(xe,ae,-1/0,b.sortObjects)}sa(F,ae,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(K,$),S=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,S&&me.addToRenderList(p,F),this.info.render.frame++,re===!0&&le.beginShadows();let ue=g.state.shadowsArray;se.render(ue,F,ae),re===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=p.opaque,ce=p.transmissive;if(g.setupLights(),ae.isArrayCamera){let xe=ae.cameras;if(ce.length>0)for(let Ee=0,Re=xe.length;Ee<Re;Ee++)ho(ge,ce,F,xe[Ee]);S&&me.render(F);for(let Ee=0,Re=xe.length;Ee<Re;Ee++){let Ne=xe[Ee];Za(p,F,Ne,Ne.viewport)}}else ce.length>0&&ho(ge,ce,F,ae),S&&me.render(F),Za(p,F,ae);T!==null&&A===0&&(ne.updateMultisampleRenderTarget(T),ne.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(b,F,ae),ot.resetDefaultState(),D=-1,z=null,y.pop(),y.length>0?(g=y[y.length-1],re===!0&&le.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,x.pop(),p=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,ae,ue){X.get(F.texture).__webglTexture=ae,X.get(F.depthTexture).__webglTexture=ue;let ge=X.get(F);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=ue===void 0,ge.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,ae){let ue=X.get(F);ue.__webglFramebuffer=ae,ue.__useDefaultFramebuffer=ae===void 0};let gv=V.createFramebuffer();this.setRenderTarget=function(F,ae=0,ue=0){T=F,L=ae,A=ue;let ge=!0,ce=null,xe=!1,Ee=!1;if(F){let Re=X.get(F);if(Re.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(V.FRAMEBUFFER,null),ge=!1;else if(Re.__webglFramebuffer===void 0)ne.setupRenderTarget(F);else if(Re.__hasExternalTextures)ne.rebindTextures(F,X.get(F.texture).__webglTexture,X.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let He=F.depthTexture;if(Re.__boundDepthTexture!==He){if(He!==null&&X.has(He)&&(F.width!==He.image.width||F.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(F)}}let Ne=F.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ee=!0);let qe=X.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(ce=Array.isArray(qe[ae])?qe[ae][ue]:qe[ae],xe=!0):ce=F.samples>0&&ne.useMultisampledRTT(F)===!1?X.get(F).__webglMultisampledFramebuffer:Array.isArray(qe)?qe[ue]:qe,O.copy(F.viewport),k.copy(F.scissor),te=F.scissorTest}else O.copy(G).multiplyScalar(Z).floor(),k.copy(J).multiplyScalar(Z).floor(),te=ie;if(ue!==0&&(ce=gv),U.bindFramebuffer(V.FRAMEBUFFER,ce)&&ge&&U.drawBuffers(F,ce),U.viewport(O),U.scissor(k),U.setScissorTest(te),xe){let Re=X.get(F.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re.__webglTexture,ue)}else if(Ee){let Re=X.get(F.texture),Ne=ae;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Re.__webglTexture,ue,Ne)}else if(F!==null&&ue!==0){let Re=X.get(F.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,ue)}D=-1},this.readRenderTargetPixels=function(F,ae,ue,ge,ce,xe,Ee){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=X.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){U.bindFramebuffer(V.FRAMEBUFFER,Re);try{let Ne=F.texture,qe=Ne.format,He=Ne.type;if(!H.textureFormatReadable(qe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(He))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ae>=0&&ae<=F.width-ge&&ue>=0&&ue<=F.height-ce&&V.readPixels(ae,ue,ge,ce,Ve.convert(qe),Ve.convert(He),xe)}finally{let Ne=T!==null?X.get(T).__webglFramebuffer:null;U.bindFramebuffer(V.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(F,ae,ue,ge,ce,xe,Ee){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=X.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){let Ne=F.texture,qe=Ne.format,He=Ne.type;if(!H.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=F.width-ge&&ue>=0&&ue<=F.height-ce){U.bindFramebuffer(V.FRAMEBUFFER,Re);let Xe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Xe),V.bufferData(V.PIXEL_PACK_BUFFER,xe.byteLength,V.STREAM_READ),V.readPixels(ae,ue,ge,ce,Ve.convert(qe),Ve.convert(He),0);let et=T!==null?X.get(T).__webglFramebuffer:null;U.bindFramebuffer(V.FRAMEBUFFER,et);let Lt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Km(V,Lt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Xe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,xe),V.deleteBuffer(Xe),V.deleteSync(Lt),xe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,ae=null,ue=0){F.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,F=arguments[1]);let ge=Math.pow(2,-ue),ce=Math.floor(F.image.width*ge),xe=Math.floor(F.image.height*ge),Ee=ae!==null?ae.x:0,Re=ae!==null?ae.y:0;ne.setTexture2D(F,0),V.copyTexSubImage2D(V.TEXTURE_2D,ue,0,0,Ee,Re,ce,xe),U.unbindTexture()};let vv=V.createFramebuffer(),yv=V.createFramebuffer();this.copyTextureToTexture=function(F,ae,ue=null,ge=null,ce=0,xe=null){let Ee,Re,Ne,qe,He,Xe,et,Lt,Sn;F.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,F=arguments[1],ae=arguments[2],xe=arguments[3]||0,ue=null),xe===null&&(ce!==0?(Sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=ce,ce=0):xe=0);let It=F.isCompressedTexture?F.mipmaps[xe]:F.image;if(ue!==null)Ee=ue.max.x-ue.min.x,Re=ue.max.y-ue.min.y,Ne=ue.isBox3?ue.max.z-ue.min.z:1,qe=ue.min.x,He=ue.min.y,Xe=ue.isBox3?ue.min.z:0;else{let Ii=Math.pow(2,-ce);Ee=Math.floor(It.width*Ii),Re=Math.floor(It.height*Ii),Ne=F.isDataArrayTexture?It.depth:F.isData3DTexture?Math.floor(It.depth*Ii):1,qe=0,He=0,Xe=0}ge!==null?(et=ge.x,Lt=ge.y,Sn=ge.z):(et=0,Lt=0,Sn=0);let Ut=Ve.convert(ae.format),Tt=Ve.convert(ae.type),jt;ae.isData3DTexture?(ne.setTexture3D(ae,0),jt=V.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(ne.setTexture2DArray(ae,0),jt=V.TEXTURE_2D_ARRAY):(ne.setTexture2D(ae,0),jt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ae.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ae.unpackAlignment);let In=V.getParameter(V.UNPACK_ROW_LENGTH),Ke=V.getParameter(V.UNPACK_IMAGE_HEIGHT),We=V.getParameter(V.UNPACK_SKIP_PIXELS),pi=V.getParameter(V.UNPACK_SKIP_ROWS),hu=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,It.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,He),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xe);let Ol=F.isDataArrayTexture||F.isData3DTexture,Er=ae.isDataArrayTexture||ae.isData3DTexture;if(F.isDepthTexture){let Ii=X.get(F),Ja=X.get(ae),Ki=X.get(Ii.__renderTarget),uu=X.get(Ja.__renderTarget);U.bindFramebuffer(V.READ_FRAMEBUFFER,Ki.__webglFramebuffer),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,uu.__webglFramebuffer);for(let Ka=0;Ka<Ne;Ka++)Ol&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,X.get(F).__webglTexture,ce,Xe+Ka),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,X.get(ae).__webglTexture,xe,Sn+Ka)),V.blitFramebuffer(qe,He,Ee,Re,et,Lt,Ee,Re,V.DEPTH_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ce!==0||F.isRenderTargetTexture||X.has(F)){let Ii=X.get(F),Ja=X.get(ae);U.bindFramebuffer(V.READ_FRAMEBUFFER,vv),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,yv);for(let Ki=0;Ki<Ne;Ki++)Ol?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ii.__webglTexture,ce,Xe+Ki):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ii.__webglTexture,ce),Er?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ja.__webglTexture,xe,Sn+Ki):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ja.__webglTexture,xe),ce!==0?V.blitFramebuffer(qe,He,Ee,Re,et,Lt,Ee,Re,V.COLOR_BUFFER_BIT,V.NEAREST):Er?V.copyTexSubImage3D(jt,xe,et,Lt,Sn+Ki,qe,He,Ee,Re):V.copyTexSubImage2D(jt,xe,et,Lt,qe,He,Ee,Re);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Er?F.isDataTexture||F.isData3DTexture?V.texSubImage3D(jt,xe,et,Lt,Sn,Ee,Re,Ne,Ut,Tt,It.data):ae.isCompressedArrayTexture?V.compressedTexSubImage3D(jt,xe,et,Lt,Sn,Ee,Re,Ne,Ut,It.data):V.texSubImage3D(jt,xe,et,Lt,Sn,Ee,Re,Ne,Ut,Tt,It):F.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xe,et,Lt,Ee,Re,Ut,Tt,It.data):F.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xe,et,Lt,It.width,It.height,Ut,It.data):V.texSubImage2D(V.TEXTURE_2D,xe,et,Lt,Ee,Re,Ut,Tt,It);V.pixelStorei(V.UNPACK_ROW_LENGTH,In),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ke),V.pixelStorei(V.UNPACK_SKIP_PIXELS,We),V.pixelStorei(V.UNPACK_SKIP_ROWS,pi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,hu),xe===0&&ae.generateMipmaps&&V.generateMipmap(jt),U.unbindTexture()},this.copyTextureToTexture3D=function(F,ae,ue=null,ge=null,ce=0){return F.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,ge=arguments[1]||null,F=arguments[2],ae=arguments[3],ce=arguments[4]||0),Sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,ae,ue,ge,ce)},this.initRenderTarget=function(F){X.get(F).__webglFramebuffer===void 0&&ne.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ne.setTextureCube(F,0):F.isData3DTexture?ne.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ne.setTexture2DArray(F,0):ne.setTexture2D(F,0),U.unbindTexture()},this.resetState=function(){L=0,A=0,T=null,U.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var $y=[.0091,.0097,.009,.0073];async function N0(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=22").then(kl)]),i=e.vertexCount,r=e.parts,a=(u,d,f)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*f),s=new xa,o=(u,d)=>new Promise((f,m)=>s.load(n+u,v=>{v.colorSpace=d?Vt:mr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>f(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var cp=8,hp=.043;function F0(n){let e=[],t=[],i=new I,r=new I,a=new I(0,1,0),s=new Ye,o=new I;for(let c=0;c<cp;c++)if(t.push(new we),c){let h=new un;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<cp;u++){let d=u/cp;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-hp*(1-d)*(1-d)).addScaledVector(a,hp*d*d).addScaledVector(r,hp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function z0(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new tt;return l.setAttribute("position",new je(i,3)),l.setAttribute("normal",new je(r,3)),l.setAttribute("uv",new je(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new je(a,4)),l.setAttribute("skinWeight",new je(s,4)),l.setIndex(new je(o,1)),l}function B0(n,e={}){let t=new pt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new pe(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Ze(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function U0(n,e,t,i){let r=n.meta.rig,a=new I(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new I(e*m[0],m[1]-r.wrist[1],m[2])),u=new Ye,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),p=v.length(),g=new Ye().setFromUnitVectors(a,v.clone().normalize()),x=new un;x.quaternion.copy(u.clone().invert().multiply(g)),x.position.copy(m===0?h[0]:new I(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(x),d.push({bone:x,len:p}),i.push(x),u=g}let f=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:f,spread:f?e*.68:e*[.111,.035,-.054,-.153][c],wide:(f?.0139:$y[c])*.77,anchor:h[0].clone()})}),s}function O0(n,e,t,i,r,a,s){let o=new un,l=new un,c=new un;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new ur(new tt);u.add(o),U0(n,e,c,h),u.bind(new Ni(h));let d=[t,i,r],f=U0(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Ni(d,m),new we),f}var ke=(n=0,e=0,t=0)=>new I(n,e,t),li=Math.PI/180,Gs=Pt.clamp,Hs=(n,e,t)=>Pt.smoothstep(t,n,e),up=ke(1,0,0),ki=ke(0,1,0),Jb=ke(0,0,1);function Qe(n,e,t=20,i=0,r=.4,a=null){let s=ke(...n).normalize(),o=ke(...e).normalize(),l=s.angleTo(o)/li,c=a?ke(...a):l>20?s.clone().cross(o):ke(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var ct=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Bs=[.035,7,0,0,0,.5,0,0,0],Os=Qe([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),Rn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),ks=[-1,0,0],Yr={dig:{keys:[ct(-1,Bs,Os),ct(-.72,[.1,16,0,0,0,.5,0,0,0],Qe([.2,-.86,.46],[0,-.42,.91],28,4,.45)),ct(-.44,[.25,32,0,0,0,.5,0,.02,.12],Qe([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,ks)),ct(-.25,[.27,34,0,0,0,.5,0,.03,.82],Qe([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,ks)),ct(-.11,[.245,28,0,0,0,.5,0,.04,1],Qe([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,ks)),ct(0,[.185,20,0,0,0,.5,0,.06,1],Qe([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,ks)),ct(.13,[.09,17,0,0,0,.5,0,.09,1],Qe([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,ks)),ct(.3,[.05,12,0,0,0,.5,0,.07,.8],Qe([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,ks)),ct(.52,[.04,9,0,0,0,.5,0,.02,.1],Qe([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),ct(.95,Bs,Os)],steps:[Rn("L",-.74,-.52,.31,.1,8),Rn("R",-.66,-.44,-.31,-.02,-8),Rn("L",.34,.58,.17,.04),Rn("R",.55,.78,-.17,0)]},set:{keys:[ct(-1,Bs,Os),ct(-.78,[.045,5,0,0,0,.5,0,0,0],Qe([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),ct(-.56,[.07,-1,0,0,0,.5,0,0,0],Qe([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),ct(-.34,[.13,-4,0,0,0,.5,0,.01,0],Qe([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),ct(-.1,[.165,-5,0,0,0,.5,0,.02,0],Qe([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),ct(0,[.13,-3,0,0,0,.5,0,.03,0],Qe([.11,.08,.99],[-.29,.91,.3],36,40,.26)),ct(.07,[.06,0,0,0,0,.5,0,.05,0],Qe([.08,.32,.94],[-.23,.91,.35],42,24,.22)),ct(.17,[-.02,2,0,0,0,.5,0,.07,0],Qe([.05,.44,.9],[-.22,.9,.37],46,6,.24)),ct(.34,[0,4,0,0,0,.5,0,.07,0],Qe([.06,.12,.99],[-.26,.82,.5],46,2,.34)),ct(.56,[.03,6,0,0,0,.5,0,.03,0],Qe([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),ct(.95,Bs,Os)],steps:[Rn("L",-1.16,-1,.19,.02,0,.035),Rn("R",-1.02,-.86,-.19,.03,0,.035),Rn("L",-.8,-.58,.25,-.03,6),Rn("R",-.6,-.38,-.25,.08,-4),Rn("L",.42,.64,.17,.02),Rn("R",.62,.82,-.17,0)]},spike:{keys:[ct(-1.45,Bs,Os),ct(-1.18,[.05,6,0,0,0,.5,0,0,0],Qe([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),ct(-.88,[.05,0,0,-4,-6,.58,0,0,0],Qe([.16,.2,.97],[-.1,.9,.42],65,8,.3),Qe([.26,.04,.96],[-.26,.94,.22],60,8,.3)),ct(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],Qe([.08,.52,.85],[.02,.8,.6],72,4,.2),Qe([.8,.12,.35],[-.42,.7,.58],28,12,.3)),ct(-.34,[.09,-10,0,-24,-30,.62,0,0,0],Qe([.05,.6,.8],[.03,.76,.65],75,0,.18),Qe([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),ct(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],Qe([.1,.3,.95],[-.02,.55,.84],70,0,.25),Qe([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),ct(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],Qe([.18,-.2,.96],[-.12,.3,.95],60,0,.4),Qe([.66,.72,.22],[.02,.66,-.75],6,34,.15)),ct(0,[.03,8,-9,4,12,.2,0,.12,0],Qe([.22,-.62,.75],[-.24,.2,.95],45,0,.6),Qe([.44,.76,.47],[.05,.93,.36],4,8,.12)),ct(.07,[.035,15,-8,9,22,.16,0,.14,0],Qe([.24,-.8,.55],[-.3,.12,.95],40,0,.7),Qe([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),ct(.17,[.05,21,-5,12,30,.14,0,.15,0],Qe([.25,-.88,.4],[-.3,0,.95],40,0,.7),Qe([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),ct(.32,[.06,20,-2,10,28,.22,0,.13,0],Qe([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),Qe([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),ct(.62,[.045,11,0,4,8,.45,0,.04,0],Qe([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),Qe([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),ct(1.05,Bs,Os)],steps:[Rn("R",-1.12,-.86,-.17,-.16,-14),Rn("L",-.62,-.26,.13,.4,2,.07),Rn("R",.13,.44,-.17,.3,0,.075),Rn("L",.52,.76,.17,.1),Rn("R",.78,1,-.17,0),Rn("L",.98,1.18,.17,0)]}},wi=29,wh=9,G0=10;for(let n of Object.values(Yr)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(wi));for(let i=0;i<wi;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function rl(n,e,t){let i=Yr[n],r=i.keys;e=Gs(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,f=c-l;for(let m=0;m<wi;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+f*s*i.m[a+1][m];return t}var dp=class{constructor(){this.out=new Float64Array(wi),this.off=new Float64Array(wi),this.a=new Float64Array(wi),this.b=new Float64Array(wi),this.fresh=!0}raw(e,t,i,r){rl(e,t,this.a),rl(i,-r,this.b);let a=Yr[i],s=Hs(a.start,a.start+.3,-r);for(let o=0;o<wi;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<wi;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<wi;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},on=ke(),jr=ke(),dn=ke(),nl=new Ye,Zy=new we,Jy=()=>({u:ke(),h:ke(),f:ke(),g:ke(),n:ke(),shoulder:ke(),elbow:ke(),wrist:ke(),curl:.4,pron:0,ext:0});function Ky(n,e,t,i,r,a,s){let o=e>0?wh:wh+G0;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(ki,a),s.h.applyAxisAngle(ki,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*li),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),H0(s,e),s}function H0(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*li),on.crossVectors(n.f,jr.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(on,n.ext*li),n.n.applyAxisAngle(on,n.ext*li)}function pp(n,e,t,i,r){on.copy(t).sub(n.shoulder);let a=Gs(on.length(),Math.abs(i-r)+.02,(i+r)*.9985);on.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));dn.copy(n.h).addScaledVector(on,-n.h.dot(on)).normalize(),jr.crossVectors(on,dn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(on,s).addScaledVector(jr,o),n.wrist.copy(n.shoulder).addScaledVector(on,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),dn.crossVectors(n.u,n.f),dn.lengthSq()>.004?(dn.normalize(),dn.dot(n.h)<0&&dn.negate(),n.h.copy(dn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),H0(n,e)}function k0(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=ke(1,0,0).applyAxisAngle(ki,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),f=Gs(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(f).addScaledVector(m,Math.sqrt(d*d-f*f));pp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function il(n,e,t,i,r=ke()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=ki.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(on.set(0,i*.5,i*.42))}var fp=(n,e,t)=>Math.max(n==="set"?Hs(-.48,-.04,-t):Hs(-.17,-.01,-t),0),Vs=(n,e,t)=>(on.copy(e).addScaledVector(n,-e.dot(n)).normalize(),jr.crossVectors(n,on),t.setFromRotationMatrix(Zy.makeBasis(n,on,jr))),Sh=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],V0=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],al=class{constructor(e,t,i,r=null){this.H=i,this.corrL=ke(),this.corrR=ke(),this.onStep=null;let a=t.joints,s=h=>ke(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[ke(0,.52,-.012),ke(0,.585,-.012),ke(0,.69,-.018),ke(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new Qt,this.root.scale.setScalar(i),e.add(this.root),this.bones=Sh.map(h=>{let u=new un;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=V0[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Ni(this.bones,l.map(h=>new we().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Sh.map(()=>new Ye),this.P=Sh.map(()=>ke()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>Vs(h,u,new Ye).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],f=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),p=s(d.hand),g=s(d.hip),x=s(d.knee),y=s(d.ankle),b={u:m.clone().sub(f).normalize(),f:v.clone().sub(m).normalize(),g:p.clone().sub(v).normalize(),t:x.clone().sub(g).normalize(),s:y.clone().sub(x).normalize()},R=ke(-1,0,0);this.side[h]={s:u,lu:r?r.lu:f.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(x)*i,ls:x.distanceTo(y)*i,iu:c(b.u,R),iff:c(b.f,R),ig:c(b.g,ke(-u,0,0)),it:c(b.t,up),is:c(b.s,up),du:b.u,arm:Jy(),foot:{p:ke(u*.17,0,0),a:ke(u*.17,0,0),b:ke(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:y.x*i,rz:y.z*i}}this.mover=new dp,this.hip=ke(0,0,0),this.anchor=ke(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(p,g)=>g.set(p.x,0,p.z).applyAxisAngle(ki,this.face).add(jr.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[p,g,x,y]of[[t,i,r,!1],[a,-s,o,!0]])for(let[b,R]of Yr[p].steps.entries()){if(y!==R.t0<0||g<R.t0||g>R.t1)continue;let L=this.side[R.f].foot,A=x+":"+b;if(L.id===A)continue;L.id=A,L.goal={x:R.x,z:R.z,yaw:R.yaw*li};let T=h(L.goal,ke()),D=L.p.distanceTo(T);this.begin(L,T,L.goal.yaw+this.face,Math.max(R.t1-g,.13+D*.22),Math.max(.022,Math.min(R.h,.03+D*.16)))}let{L:d,R:f}=this.side,m=d.foot,v=f.foot;if(m.k>=1&&v.k>=1){let p=[m,v].map(x=>{let y=h(x.goal,ke()).sub(x.p);return y.y=0,y}),g=p[0].clone().add(p[1]);if(Math.max(p[0].length(),p[1].length())>.085){let x=p[0].length()>p[1].length()+.05?0:p[1].length()>p[0].length()+.05?1:g.x>0?0:1,y=[m,v][x],b=p[x].clampLength(0,this.run?1.05:.6),R=b.length();this.begin(y,b.add(y.p),y.goal.yaw+this.face,this.run?.115+R*.105:(.14+R*.25)*u,.02+R*.07)}}for(let p of["L","R"]){let g=this.side[p].foot;if(g.k<1){g.tm+=e,g.k=Gs(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,dn),1-Math.exp(-e*14));let x=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,x),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*x,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(p==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(Sh.map(($,G)=>[$,G])),f=h.L.foot,m=h.R.foot,v=e[0],p=e[1]*li,g=e[2]*li,x=e[3]*li+this.face,y=e[4]*li,b=e[5],R=ke(e[6],0,e[7]-Math.sin(Math.max(0,p))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(ki,this.face),L=f.p.x+(m.p.x-f.p.x)*b+R.x,A=f.p.z+(m.p.z-f.p.z)*b+R.z,T=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(L-this.hip.x)*T,this.hip.z+=(A-this.hip.z)*T;let D=this.rest[0].y*c-v,z=new rn(0,0,0,"YXZ");o[0].setFromEuler(z.set(p*.35,x,g*.4)),o[1].setFromEuler(z.set(p*.7,x+y*.5,g*.7)),o[2].setFromEuler(z.set(p,x+y,g)),l[0].set(this.hip.x,D,this.hip.z);let O=($,G)=>l[$].copy(u[$]).multiplyScalar(c).applyQuaternion(o[G]).add(l[G]);O(1,0),O(2,1),O(3,2),dn.copy(i).sub(l[3]);let k=this.face+Gs(Math.atan2(dn.x,Math.max(.15,dn.z))-this.face,-1,1),te=Gs(-Math.atan2(dn.y-.1,Math.hypot(dn.x,dn.z)),-.85,.55),Q=t>=1?1:1-Math.exp(-t*11);this.headY+=(k-this.headY)*Q,this.headP+=(te-this.headP)*Q,o[3].setFromEuler(z.set(this.headP*.9,this.headY*.85,g*.3));let j=x+y;for(let $ of["L","R"]){let G=h[$],J=d["up"+$],ie=G.s>0?wh:wh+G0,he=Hs(-.3,.8,e[ie+1]),re=Hs(.3,1,e[ie+2]);s[J].position.copy(u[J]).add(dn.set(-G.s*(this.med*he+.022*e[8]),.026*he,.016*re+.02*e[8])),l[J].copy(s[J].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),Ky(e,G.s,l[J],G.lu,G.lf,j,G.arm)}let ee=h.L.arm,q=h.R.arm,Z=h.L.lu,K=h.L.lf;k0(ee,q,e[8],Z,K,j);{let $=ke();r&&a>0&&$.copy(r.p).sub(il(r.act,ee,q,r.r,ke())).clampLength(0,.4).multiplyScalar(a);let G=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let J=$.clone(),ie=$;if(r?.act==="spike"&&J.set(0,0,0),r?.act==="set"&&a>0)for(let[he,re,w]of[[ee,1,J],[q,-1,ie]])w.set(re*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(he.wrist).addScaledVector(he.g,-.09).addScaledVector(he.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ie,G),this.corrL.lerp(J,G);for(let[he,re,w]of[[ee,1,this.corrL],[q,-1,this.corrR]])if(w.lengthSq()>1e-7){let E=he.wrist.clone().sub(he.shoulder),B=E.length(),M=E.clone().add(w),_=M.length();pp(he,re,M.setLength(_+(B-_)*Math.min(1,e[8])).add(he.shoulder),Z,K)}if(r&&a>.6&&r.act!=="set")for(let he=0;he<4;he++){let re=r.p.clone().sub(il(r.act,ee,q,r.r,ke())).clampLength(0,.25).multiplyScalar(Hs(.6,1,a));if(r.act==="dig"){let w=ee.wrist.clone().add(q.wrist).sub(ee.shoulder).sub(q.shoulder).normalize();re.addScaledVector(w,-re.dot(w))}if(re.lengthSq()<1e-6)break;for(let[w,E]of r.act==="spike"?[[q,-1]]:[[ee,1],[q,-1]]){let B=w.wrist.clone().sub(w.shoulder),M=B.length(),_=B.add(re),C=_.length();pp(w,E,_.setLength(C+(M-C)*Math.min(1,e[8])).add(w.shoulder),Z,K)}}e[8]>.01&&k0(ee,q,Math.min(1,e[8]),Z,K,j,!0)}for(let $ of["L","R"]){let G=h[$],J=G.arm,ie=d["up"+$],he=Vs(J.u,J.h,new Ye).multiply(G.iu),re=ke(G.s,0,0),w=new Ye().setFromUnitVectors(re,J.u).multiply(nl.setFromUnitVectors(G.du,re));o[ie].copy(w).slerp(he,.55),dn.copy(G.du).applyQuaternion(o[ie]),o[ie].premultiply(nl.setFromUnitVectors(dn,J.u)),o[ie+1].copy(he);let E=Vs(J.f,J.h,new Ye).multiply(G.iff);o[ie+2].copy(E),o[ie+3].copy(nl.setFromAxisAngle(J.f,G.s*J.pron*li*.6)).multiply(E),o[ie+4].copy(Vs(J.g,J.n,new Ye).multiply(G.ig))}for(let $ of["L","R"]){let G=h[$],J=G.foot,ie=d["thigh"+$],he=new Ye().setFromAxisAngle(ki,J.yaw),re=.066*c,w=.047*c;l[ie].copy(u[ie]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let E=J.p.clone();this.air>0&&E.add(jr.set(0,this.air*($==="R"?.24:.13),-this.air*($==="R"?.36:.2)).applyAxisAngle(ki,this.face));let B=J.lift,M=(G.lt+G.ls)*.993,_=ke();for(let ne=0;ne<56&&(_.set(0,w*Math.cos(B)+re*Math.sin(B),re+w*Math.sin(B)-re*Math.cos(B)).applyQuaternion(he).add(E),_.z+=G.rz*.4,!(_.distanceTo(l[ie])<=M));ne++)B+=.02;let C=J.smooth??B;J.smooth=C+(B-C)*(t>=1?1:1-Math.exp(-t*26)),B=J.smooth+this.air*($==="R"?.85:.6),_.set(0,w*Math.cos(B)+re*Math.sin(B),re+w*Math.sin(B)-re*Math.cos(B)).applyQuaternion(he).add(E),_.z+=G.rz*.4,on.copy(_).sub(l[ie]);let S=Math.min(on.length(),M);on.normalize();let P=on.clone(),N=(G.lt**2-G.ls**2+S*S)/(2*S),H=Math.sqrt(Math.max(0,G.lt**2-N*N)),U=ke(G.s*.16,0,1).applyAxisAngle(ki,(J.yaw+x)*.5);U.addScaledVector(P,-U.dot(P)).normalize();let Y=l[ie].clone().addScaledVector(P,N).addScaledVector(U,H),X=U.clone().cross(P).normalize();o[ie].copy(Vs(Y.clone().sub(l[ie]).normalize(),X,new Ye).multiply(G.it)),o[ie+1].copy(Vs(_.clone().sub(Y).normalize(),X,new Ye).multiply(G.is)),o[ie+2].copy(he).multiply(nl.setFromAxisAngle(up,B))}s[0].position.copy(l[0]).divideScalar(c);for(let $=0;$<s.length;$++){let G=V0[$];G<0?s[$].quaternion.copy(o[$]):s[$].quaternion.copy(nl.copy(o[G]).invert()).multiply(o[$])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let p=this.side[v].foot;c[v]=[p.p.clone(),p.yaw,p.lift,p.smooth];let g=Yr[e].steps.filter(x=>x.f===v&&x.t0<0).pop();p.p.set(g.x,0,g.z).applyAxisAngle(ki,this.face).add(jr.set(t,0,i)),p.yaw=g.yaw*li+this.face,p.lift=0}let f=rl(e,0,new Float64Array(wi));this.pose(f,1,ke(0,2,3),null,0);let m=il(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let p=this.side[v].foot;[p.yaw,p.lift]=[c[v][1],c[v][2]],p.p.copy(c[v][0]),p.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var Ra=21,mp=6;function W0(n,e,t){let i={type:En,samples:4},r=Array.from({length:6},()=>({rt:new Nn(16,16,i),cam:new nn,q:new Ye,b:[0,0,0,0],on:!1})),a=new Nn(16,16,i),s={...Object.fromEntries(r.map((K,$)=>["v"+$,{value:K.rt.texture}])),vR:{value:r.map(()=>new Fe)},vB:{value:r.map(()=>new Ze)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new I(-11,0,-22)},hi:{value:new I(11,9.4,11)},lamps:{value:new Ze(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new pe(1,1)},dofK:{value:1},keep:{value:new Ze},him:{value:new Ze(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new pe(1,1)},kick:{value:1},rush:{value:0},focus:{value:new pe},px:{value:new pe},hit:{value:0},rings:{value:Array.from({length:4},()=>new Ze)},eye:{value:new I},eye0:{value:new I},rot:{value:new Fe},rot0:{value:new Fe},shut:{value:0},pt:{value:Array.from({length:mp},()=>new Ze)}},o=new Ht({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${mp}];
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
    for(int i=0;i<${Ra};i++){vec2 q=p-v*((float(i)+j)/${Ra}.-.35);float w=float(i)/${Ra-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${Ra}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${mp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${Ra+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${Ra+4}.-.42)),vec4(12.));s/=${Ra+4}.;}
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
  }`}),l=[0,1].map(()=>new Nn(16,16,{type:En,depthBuffer:!1})),c={src:{value:null},step:{value:new pe}},h=new Nn(16,16,{type:En,depthBuffer:!1}),u=h.clone(),d=new Ht({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),f=new Ht({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Ht({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new kr,p=new Oe(new Nt(2,2),o);p.frustumCulled=!1,v.add(p);for(let K of r)K.cam.matrixAutoUpdate=!1,K.cam.matrixWorldAutoUpdate=!1;let g=new we,x=new Or,y=new nn(60,1,.05,6);y.layers.set(1);let b={vmF:{value:new pe},vmOn:{value:0},vmPx:{value:new pe},vmRes:{value:new pe},vmHalf:{value:new pe},vmEye:{value:new I},vmRot:{value:new Fe},vmBall:{value:new Ze(0,-9,0,.1)}},R=[2,3,0,1,4,5].map(K=>r[K]),L=new dr,A=new we,T=200,D=1,z=1,O=!0,k=!0,te=new I,Q=new pe,j=new I,ee=new Fe,q=[],Z={place(K){s.lo.value.fromArray(K?K.box:[-11,0,-22]),s.hi.value.fromArray(K?K.box.slice(3):[11,9.4,11]);let $=K?.hz;$&&$[0]?s.lamps.value.set($[0],$[1],$[2],$[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=$&&$[0]?$[4]:8,s.air_.value.set(K?$[0]?.75:0:1,K?0:1),s.dofK.value=K?.62:1},set zone(K){s.zone.value=K},set dof(K){s.dofK.value=K},get dof(){return s.dofK.value},get wide(){return O},set wide(K){O=K,k=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:b.vmF,focus:new pe,rig:null,cull:[],ball:b.vmBall.value,viewmodel(K,$,G=!1){let J=K.onBeforeCompile;return K.onBeforeCompile=(ie,he)=>{J?.call(K,ie,he),Object.assign(ie.uniforms,b,$),ie.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(G?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),G&&(ie.fragmentShader=ie.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),ie.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+ie.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},K.customProgramCacheKey=()=>"vm"+K.type+G,K},resize(K){D=innerWidth,z=innerHeight;let $=D/z,G=Math.min(devicePixelRatio||1,K?1.5:1);n.setPixelRatio(G),n.setSize(D,z),t.aspect=$,t.fov=$<.8?86:70,t.updateProjectionMatrix(),y.aspect=$,y.updateProjectionMatrix(),T=z*Pt.lerp(.285,.36,Pt.smoothstep($,.7,1.35));let J=$<1;s.half_.value.set(D/2/T,z/2/T),s.px.value.set(1/(T*G),1/(T*G));let ie=D/2/T*1.27,he=z/2/T*1.27,re=J?9:Math.min(.9,ie*.4),w=T*G*(K?1.12:.85)*Z.scale;s.split.value=re;let E=[],B=new I(1,0,0),M=new I(0,1,0),_=new I,C=new Ye,S=(H,U)=>{let Y=H*H+U*U;return _.set(4*H,4*U,Y-4).multiplyScalar(1/(4+Y))};r.forEach((H,U)=>{let Y=U>>1,X=U%2?-1:1;if(H.on=!J||Y===1,!H.on)return;let ne=Y===0?-ie:Y===1?-Math.min(re,ie):re,ve=Y===0?-re:Y===1?Math.min(re,ie):ie,ye=10,be=10,Me=null;for(let Ce=0;Ce<(Y===1?1:6);Ce++)for(let W=0;W<7;W++){let oe=Y===1?0:(Y===0?1:-1)*(.6+Ce*.12),de=X*(.22+W*.12),le=new Ye().setFromAxisAngle(M,oe).multiply(new Ye().setFromAxisAngle(B,de));C.copy(le).invert();let se=9,me=-9,fe=9,Ie=-9,gt=9,Ve=!0,ot=(lt,fn)=>(S(lt,fn).applyQuaternion(C),_.z>-.12&&(Ve=!1),[_.x/-_.z,_.y/-_.z]);for(let lt=0;lt<=ye&&Ve;lt++)for(let fn=0;fn<=be&&Ve;fn++){let _t=ne+(ve-ne)*lt/ye,Zi=X*he*fn/be,[ra,aa]=ot(_t,Zi);if(se=Math.min(se,ra),me=Math.max(me,ra),fe=Math.min(fe,aa),Ie=Math.max(Ie,aa),Math.abs(_t)>D/2/T*1.02||Math.abs(Zi)>z/2/T*1.02)continue;let Ji=.004,co=ot(_t+Ji,Zi),ja=ot(_t,Zi+Ji),Ya=(co[0]-ra)/Ji,$a=(ja[0]-ra)/Ji,di=(co[1]-aa)/Ji,sa=(ja[1]-aa)/Ji,Za=Ya*Ya+$a*$a+di*di+sa*sa,ho=Ya*sa-$a*di;gt=Math.min(gt,Math.sqrt(Math.max(0,(Za-Math.sqrt(Math.max(0,Za*Za-4*ho*ho)))/2)))}if(!Ve)continue;let it=(me-se+.06)/gt,V=(Ie-fe+.06)/gt;(!Me||it*V<Me.a)&&(Me={a:it*V,w:it,t:V,q:le,b:[se-.03,me+.03,fe-.03,Ie+.03],sv:gt})}H.q.copy(Me.q),H.b=Me.b;let Ae=w*(J||Y===1?1:.8);H.w=Math.min(4096,Math.max(16,Math.round(Me.w*Ae))),H.h=Math.min(4096,Math.max(16,Math.round(Me.t*Ae)));{let Ce=K?4:2;H.rt.samples!==Ce&&(H.rt.dispose(),H.rt.samples=Ce)}H.rt.setSize(H.w,H.h);{C.copy(Me.q).invert();let Ce=1.045,W=Math.max(ne,-D/2/T*Ce),oe=Math.min(ve,D/2/T*Ce),de=z/2/T*Ce,le=9,se=-9,me=9,fe=-9;for(let V=0;V<=24;V++)for(let lt=0;lt<=24;lt++){S(W+(oe-W)*V/24,X*de*lt/24-X*.012).applyQuaternion(C);let fn=_.x/-_.z,_t=_.y/-_.z;le=Math.min(le,fn),se=Math.max(se,fn),me=Math.min(me,_t),fe=Math.max(fe,_t)}let Ie=H.b,gt=H.w/(Ie[1]-Ie[0]),Ve=H.h/(Ie[3]-Ie[2]),ot=Math.max(0,Math.floor((le-Ie[0])*gt)-3),it=Math.max(0,Math.floor((me-Ie[2])*Ve)-3);H.cut=[ot,it,Math.min(H.w,Math.ceil((se-Ie[0])*gt)+3)-ot,Math.min(H.h,Math.ceil((fe-Ie[2])*Ve)+3)-it]}s.vR.value[U].setFromMatrix4(new we().makeRotationFromQuaternion(C.copy(Me.q).invert())),s.vB.value[U].set(Me.b[0],Me.b[2],1/(Me.b[1]-Me.b[0]),1/(Me.b[3]-Me.b[2]))});let P=H=>Math.min(4096,Math.max(16,Math.round(H)));for(let H of l)H.setSize(Math.max(16,Math.round(D/5)),Math.max(16,Math.round(z/5)));for(let H of[h,u])H.setSize(Math.max(16,Math.round(D/3)),Math.max(16,Math.round(z/3)));let N=G*Math.max(.7,Z.scale);a.setSize(P(D*N),P(z*N)),b.vmRes.value.set(a.width,a.height),k=!0},arms(K){let $=t.matrixWorldInverse.copy(t.matrixWorld).invert(),G=Z.back,J=new I(0,0,-1),ie=new Ye,he=new we,re=0;y.position.copy(t.position),y.quaternion.copy(t.quaternion),y.updateMatrixWorld(),b.vmPx.value.set(2/D,2/z);for(let w of Z.rig){let E=w.wrist.clone().applyMatrix4($),B=E.length(),M=E.clone().divideScalar(B),_=Math.min(1.15,Math.acos(Pt.clamp(-M.z,-1,1)));ie.setFromUnitVectors(M,J);let C=T*Z.kick*(1+Math.tan(_/2)**2)/Math.max(.4,B),S=Z.toScreen(w.wrist,new I),P=S.x/D*2-1,N=1-S.y/z*2;w.u.vmR.value.setFromMatrix4(he.makeRotationFromQuaternion(ie)),w.u.vmP.value.set(C,G,B),w.u.vmA.value.set(P,N),w.u.vmE.value.copy(w.elbow).applyMatrix4($).applyQuaternion(ie),w.u.vmS.value.copy(w.shoulder).applyMatrix4($).applyQuaternion(ie);{let H=w.u.vmE.value,U=w.u.vmS.value,Y=Math.max(.12,G-H.z),X=C*(B+G)*2/D,ne=C*(B+G)*2/z,ve=.13*X/Y,ye=.13*ne/Y,be=.72,Me=()=>{let Ae=1/(Y*(1-be)),Ce=P+U.x*Ae*X,W=N+U.y*Ae*ne;return w.end=[Ce,W],Math.abs(Ce)>1.02+ve||Math.abs(W)>1.02+ye};for(;!Me()&&be<.985;)be+=.008;w.u.vmC.value=be,w.out=Me()}for(let H of["tip","wrist","elbow"]){te.copy(w[H]).applyMatrix4($).applyQuaternion(ie);let U=C*(B+G)/Math.max(.2,G-te.z),Y=(P*D/2+te.x*U)/T,X=(N*z/2+te.y*U)/T,ne=q[re]??={x:Y,y:X,vx:0,vy:0};Z.freeze?ne.vx=ne.vy=0:K>0&&(ne.vx=k?0:(Y-ne.x)/K,ne.vy=k?0:(X-ne.y)/K),ne.x=Y,ne.y=X,s.pt.value[re++].set(Y,X,ne.vx*Z.shutterArms,ne.vy*Z.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(K=1/60){let $=Z.rig?Z.rig.flatMap(w=>w.mats):[];if(!O){b.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let G=t.near,J=t.far;for(let w of $)w.colorWrite=!1,w.depthWrite=!1;b.vmOn.value=0;let ie=Z.kick>.985&&Z.rush<=0&&Z.shutter<=0&&!Z.freeze&&!Z.rings.some(w=>w.w>0),he=!0,re=Z.rig?Z.rig.flatMap(w=>w.meshes||[]):[];for(let w of R){if(!w.on)continue;let E=w.cam,B=w.b;if(E.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(w.q)),E.matrixWorldInverse.copy(E.matrixWorld).invert(),E.projectionMatrix.makePerspective(B[0]*G,B[1]*G,B[3]*G,B[2]*G,G,J),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.near=G,E.far=J,!he&&!Z.warm){L.setFromProjectionMatrix(A.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));for(let M of Z.cull)M.o.visible=L.intersectsSphere(M.s);for(let M of re)M.visible=!1}he=!1,ie&&w.rt.scissor.set(...w.cut),w.rt.scissorTest=ie,n.setRenderTarget(w.rt),n.render(e,E),n.shadowMap.needsUpdate=!1}for(let w of Z.cull)w.o.visible=!0;for(let w of re)w.visible=!0;for(let w of $)w.colorWrite=!0,w.depthWrite=!0;if(s.hasArms.value=Z.rig?1:0,Z.rig){Z.arms(K),b.vmOn.value=1,b.vmHalf.value.copy(s.half_.value).divideScalar(Z.kick),b.vmEye.value.copy(t.position),b.vmRot.value.setFromMatrix4(t.matrixWorld);let w=e.background,E=n.getClearAlpha(),B=n.getClearColor(new De);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,y),e.background=w,n.setClearColor(B,E)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!Z.freeze||k)&&(s.eye0.value.copy(k?t.position:j),s.rot0.value.copy(k?s.rot.value:ee),s.shut.value=K>0?Z.shutter/Math.max(K,1/240):0),j.copy(t.position),ee.copy(s.rot.value),k=!1,s.kick.value=Z.kick,s.rush.value=Z.rush,s.hit.value=Z.hit,s.cap.value=Z.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(Z.focus);{p.material=d,n.setRenderTarget(h),n.render(v,x),p.material=m;for(let[w,E,B,M]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=w.texture,c.step.value.set(B/h.width,M/h.height),n.setRenderTarget(E),n.render(v,x);s.haze.value=h.texture,p.material=f,n.setRenderTarget(l[0]),n.render(v,x),p.material=m;for(let w of[1,2.6])for(let[E,B,M,_]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[E].texture,c.step.value.set(M*w/l[0].width,_*w/l[0].height),n.setRenderTarget(l[B]),n.render(v,x);p.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,x)},toScreen(K,$,G){if(t.updateMatrixWorld(),!O)return $.copy(K).project(t),$.set(($.x+1)/2*D,(1-$.y)/2*z,0);$.copy(K).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let J=$.length(),ie=Math.acos(Pt.clamp(-$.z/J,-1,1)),he=2*Math.tan(Math.min(ie,2.5)/2),re=Math.hypot($.x,$.y)+1e-9,w=$.x/re*he,E=$.y/re*he;return G?.set(w,E),$.set(D/2+w*T*Z.kick,z/2-E*T*Z.kick,0)}};return Z}var La=8,q0=new zr(new Uint8Array(4*La).fill(128),1,1,La);q0.needsUpdate=!0;var Gn={mic:{value:q0},relief:{value:0},ampio:{value:1}},Pa=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform float relief,ampio;
 const vec3 LUX=vec3(0.,10.5,-3.75);
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=normalize(LUX-p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,gp=null,Th=()=>gp||(gp=(async()=>{let n=await fetch("./micro.webp?v=22");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*La;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let a=r.getImageData(0,0,t,t*La).data,s=new Uint8Array(t*t*La*4),o=t-1;for(let c=0;c<La;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,f=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let p=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,x=(a[(m+v)*4]-a[(f+v)*4])*1.5,y=p*4;s[y]=Math.max(0,Math.min(255,128+g)),s[y+1]=Math.max(0,Math.min(255,128+x)),s[y+2]=a[p*4],s[y+3]=255}}}let l=new zr(s,t,t,La);l.format=$t,l.wrapS=l.wrapT=Un,l.minFilter=bi,l.magFilter=gn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,Gn.mic.value=l})().catch(n=>{throw gp=null,n}));var Ia=-3.75,Ws=2.43,$r={netOn:{value:0},netCol:{value:new De(.05,.04,.12)}};function X0(n,e){let t=new Qt;t.visible=!1,t.position.z=Ia,n.add(t);let i={hitAt:{value:new I(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(A,T)=>(A.onBeforeCompile=D=>{Object.assign(D.uniforms,i),D.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(T?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${T?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},A.customProgramCacheKey=()=>"rete"+T,A),a=A=>(Object.assign(A,{transparent:!0,depthWrite:!1,blending:Yc,blendSrc:Zc,blendDst:$o,blendSrcAlpha:$c,blendDstAlpha:$o}),A),s=e(256,256,(A,T,D)=>{A.clearRect(0,0,T,D),A.fillStyle="#fff";for(let z=0;z<4;z++)A.fillRect(z*64,0,5,D),A.fillRect(0,z*64,T,5);A.fillStyle="rgba(255,255,255,1)";for(let z=0;z<4;z++)for(let O=0;O<4;O++)A.beginPath(),A.arc(z*64+2.5,O*64+2.5,5.5,0,7),A.fill()});s.wrapS=s.wrapT=Un,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new pt({map:s,color:"#0c0d11",roughness:.7,side:At}),0)),l=e(128,128,(A,T,D)=>{A.fillStyle="#f3f2ec",A.fillRect(0,0,T,D);for(let z=0;z<T;z+=4)A.fillStyle=`rgba(60,60,70,${.05+.05*(z/4%2)})`,A.fillRect(z,0,2,D),A.fillRect(0,z,T,2)});l.wrapS=l.wrapT=Un,l.repeat.set(120,1);let c=r(new pt({map:l,roughness:.75,side:At}),0),h=(A,T,D,z,O=0,k=120,te=2)=>{let Q=new Oe(new Nt(T,D,k,te),A);return Q.position.set(0,z,O),t.add(Q),Q},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let A of[-.006,.006])h(c,9.5,.07,Ws-.035,A);let d=h(c,9.5,.05,1.43),f=new pt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new pt({color:"#2b1d78",roughness:.55}),v=new pt({color:"#23262d",roughness:.5,metalness:.5}),p=(A,T,D,z,O)=>{let k=new Oe(new pr(A,A,T,24),O);return k.position.set(D,z,0),k.castShadow=!0,t.add(k),k};for(let A of[-1,1]){p(.045,2.55,A*5.15,1.275,f),p(.13,1.95,A*5.15,.98,m);for(let D of[2.4,1.43]){let z=new Oe(new pr(.006,.006,.42,8),v);z.rotation.z=Math.PI/2,z.position.set(A*4.95,D,0),t.add(z)}for(let D=0;D<18;D++){let z=new Oe(new pr(.005,.005,.1,8),new pt({color:D%2?"#f4f4f0":"#d3202c",roughness:.4}));z.position.set(A*4.5,1.48+D*.1,.02),t.add(z)}let T=new Oe(new Nt(.05,1),c);T.position.set(A*4.5,1.93,.008),t.add(T)}let g=e(2048,512,(A,T,D)=>{let z=A.createLinearGradient(0,0,0,D);z.addColorStop(0,"#2a1d63"),z.addColorStop(1,"#150f36"),A.fillStyle=z,A.fillRect(0,0,T,D);for(let O=0;O<9e3;O++)A.fillStyle=`rgba(${O%2?"255,255,255":"0,0,0"},.028)`,A.fillRect(Math.random()*T,Math.random()*D,2,1);A.fillStyle="#cbbdff",A.globalAlpha=.9,A.fillRect(0,26,T,5),A.fillRect(0,D-34,T,5),A.globalAlpha=1,A.textAlign="center",A.textBaseline="middle",A.fillStyle="#fff",A.font='italic 900 300px "Sofia Extra",sans-serif',A.fillText("MIA!",T/2,D/2+16),A.fillStyle="#3dffa0",A.font='italic 900 74px "Sofia Extra",sans-serif';for(let O of[-1,1])A.fillText("PALLA NASCOSTA",T/2+O*640,D/2+8)});g.anisotropy=16;let x=new Nt(9.5,2.4,240,40),y=x.attributes.position;for(let A=0;A<y.count;A++){let T=y.getX(A),D=.5-y.getY(A)/2.4,z=Math.abs(Math.sin(T*Math.PI/.95));y.setZ(A,.05*D*Math.sin(T*4.1)+.03*(.2+D)*Math.sin(T*11.3+D*1.5)+.016*Math.sin(T*23+2*D)),y.setY(A,y.getY(A)-.03*z*(1-D)**2)}x.computeVertexNormals();let b=r(new pt({map:g,roughness:.86,side:At}),1),R=new Oe(x,b);R.position.set(0,1.215,.03),R.castShadow=!0,t.add(R);let L={group:t,veil:R,set black(A){m.color.set(A?"#12141b":"#2b1d78")},get mode(){return $r.netOn.value},set mode(A){$r.netOn.value=A,t.visible=A>0,R.visible=A>1,u.visible=d.visible=A<2},hit(A,T){i.hitAt.value.copy(A),i.amp.value=T,i.tm.value=0},update(A){i.tm.value+=A,i.clock.value+=A}};return L.mode=0,L}var ht=-22,Gi=11,Pe=11,Vi=(ht+Gi)/2,Hn=Gi-ht,sl=9.6,Ln={feet:Array.from({length:4},()=>new Ze(0,-9,0,.16)),him:new Ze(0,0,-7.5,1.78),ball:new Ze(0,-9,0,.105)};function Qy(){let t=new Uint16Array(49152),i=[];for(let o=ht+3.7;o<Gi;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=ht+2;l<Gi;l+=3)i.push([o*Pe,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,ht,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let f=[0,0,0];for(let m of i){let v=m[0]-o,p=m[1]-l,g=m[2]-c,x=v*v+p*p+g*g+.5,y=Math.sqrt(x),b=Math.max(0,(v*h+p*u+g*d)/y),R=Math.max(0,-(v*m[3]+p*m[4]+g*m[5])/y),L=b*R/x*m[9];f[0]+=L*m[6],f[1]+=L*m[7],f[2]+=L*m[8]}return f},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let f=0;f<3;f++)t[d+f]=Us.toHalfFloat(h[f]+u[f]);t[d+3]=Us.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Pe+2*Pe*c,d=ht+Hn*h,f=ht+Hn*c,m=sl*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,sl-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Pe+.05,m,f,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,ht+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Vn(t,256,48,$t,En);return s.minFilter=s.magFilter=gn,s.needsUpdate=!0,s}var vr=.125,vp=-11.25,yp=-.25,xp=-22.25,Ah=180,Eh=84,_p=268;function ex(n){let e=new Uint8Array(Ah*Eh*_p).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let f=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...f)||1e-6;l.push(m/2),o.push(f.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-vp)/vr)),Math.max(0,Math.ceil((s[1]-c[1]-yp)/vr)),Math.max(0,Math.ceil((s[2]-c[2]-xp)/vr))],u=[Math.min(Ah-1,Math.floor((s[0]+c[0]-vp)/vr)),Math.min(Eh-1,Math.floor((s[1]+c[1]-yp)/vr)),Math.min(_p-1,Math.floor((s[2]+c[2]-xp)/vr))];for(let d=h[2];d<=u[2];d++)for(let f=h[1];f<=u[1];f++){let m=xp+d*vr-s[2],v=yp+f*vr-s[1],p=(d*Eh+f)*Ah+h[0];for(let g=h[0];g<=u[0];g++,p++){let x=vp+g*vr-s[0],y=0,b=-9;for(let A=0;A<3;A++){let T=Math.abs(x*o[A][0]+v*o[A][1]+m*o[A][2])-l[A];T>0&&(y+=T*T),T>b&&(b=T)}let R=b>0?Math.sqrt(y):b,L=(R+.2)*255;L<e[p]&&(e[p]=L<0?0:L)}}}let i=new _s(e,Ah,Eh,_p);return i.format=Ds,i.type=Si,i.minFilter=i.magFilter=gn,i.unpackAlignment=1,i.needsUpdate=!0,i}var Mp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,tx=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(ht+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-ht-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Pe}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-ht-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Pe}.)/${2*Pe}.,z=(p.z+${-ht}.)/${Hn}.,y=p.y/${sl};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Pe}.-abs(p.x),.50,n.x)*corner(p.z+${-ht}.,.50,n.z)*corner(${Gi}.-p.z,.5,n.z)*corner(${sl}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Pe}.:-${Pe}.)-o.x)/r.x,tz=((r.z>0.?${Gi}.:${ht}.)-o.z)/r.z,ty=(${sl}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-ht-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-ht-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function j0(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:Qy()},feet:{value:Ln.feet},him:{value:Ln.him},balls:{value:Ln.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...$r},r=(M,_=0,C=null,S=[6,3,1,6][_])=>(M.onBeforeCompile=P=>{Object.assign(P.uniforms,i,Gn,{cls:{value:S}}),C&&(P.uniforms.tint={value:new De(C)}),P.vertexShader=`varying vec3 vW;
`+P.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),P.fragmentShader=`uniform float zone;uniform int cls;
`+tx+Pa+(_===1?"uniform sampler2D planks,boards,wear;"+(C?"uniform vec3 tint;":""):"")+`
`+P.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Mp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${C?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Pe}.)/${2*Pe}.,(vW.z+${-ht}.)/${Hn}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Pe-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][_]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${_===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${_===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},M.customProgramCacheKey=()=>"gym"+_+!!C,M),a=(M,_,C={},S=0,P)=>r(new pt({color:M,roughness:_,...C}),S,null,P),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),f=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:At},0,6),v=a("#8c97a8",.5,{},0,0),p=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),x=new $n({color:new De("#cfe0ff").multiplyScalar(1.7)}),y=new $n({color:new De("#fff6e0").multiplyScalar(5)}),b=new Map,R=new we,L=new Ye,A=new rn,T=(M,_,C,S,P,N,H,U=0,Y=0,X=!1)=>{let ne=M.uuid+X;b.has(ne)||b.set(ne,{mat:M,cast:X,list:[]}),b.get(ne).list.push(R.compose(new I(P,N,H),L.setFromEuler(A.set(Y,0,U)).clone(),new I(_,C,S)).clone())},D,z=e(512,1024,(M,_,C)=>{D=M,M.fillStyle="rgb(128,128,90)",M.fillRect(0,0,_,C)},!1),O=e(1024,2048,(M,_,C)=>{for(let S=0;S<_;S+=64)for(let P=-600;P<C;){let N=320+t()*620,H=57+t()*11;M.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${H}%)`,M.fillRect(S,P,64,N),D.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,D.fillRect(S/2,P/2,32,N/2),D.fillStyle="rgb(128,128,255)",D.fillRect(S/2,P/2,32,1),D.fillRect(S/2,P/2,1,N/2),M.fillStyle="rgba(70,38,14,.42)",M.fillRect(S,P,64,2.5),M.fillRect(S,P,2,N);for(let U=0;U<26;U++)M.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,M.fillRect(S+t()*62,P+t()*N*.7,1+t(),N*(.15+t()*.5));P+=N}});O.wrapS=O.wrapT=Un,O.anisotropy=16,z.wrapS=z.wrapT=Un,z.anisotropy=16,i.planks.value=O,i.boards.value=z,i.wear.value=e(1408,2112,(M,_,C)=>{M.fillStyle="#000",M.fillRect(0,0,_,C),M.globalCompositeOperation="lighter";let S=_/(2*Pe),P=H=>(H+Pe)*S,N=H=>(H-ht)*S;M.lineCap="round";for(let H=0;H<520;H++){let U=t()<.7,Y=U?(t()+t()-1)*3.2:(t()-.5)*10,X=U?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,ne=t()*6.28,ve=.05+t()*.32,ye=(t()-.5)*.25;M.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,M.lineWidth=1+t()*2.6,M.beginPath(),M.moveTo(P(Y),N(X)),M.quadraticCurveTo(P(Y+Math.cos(ne)*ve/2-Math.sin(ne)*ye),N(X+Math.sin(ne)*ve/2+Math.cos(ne)*ye),P(Y+Math.cos(ne)*ve),N(X+Math.sin(ne)*ve)),M.stroke()}for(let H=0;H<46;H++){let U=P((t()-.5)*9),Y=N(-16+t()*22),X=M.createRadialGradient(U,Y,0,U,Y,9);X.addColorStop(0,"rgba(255,0,0,.13)"),X.addColorStop(1,"rgba(255,0,0,0)"),M.fillStyle=X,M.fillRect(U-9,Y-9,18,18)}M.fillStyle="#0f0";for(let[H,U,Y]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])M.save(),M.translate(P(H),N(U)),M.rotate(Y),M.fillRect(-.16*S,-.024*S,.32*S,.048*S),M.restore()},!1);let k=(M,_,C,S,P)=>{let N=new Oe(M,_);return N.rotation.x=-Math.PI/2,N.position.set(C,S,P),N.receiveShadow=!0,n.add(N),N};k(new Nt(2*Pe,Hn),r(new pt({roughness:1}),1),0,0,Vi);let te=r(new pt({roughness:1}),1,"#235089"),Q=r(new pt({roughness:1}),1,"#e9e6de");for(let M of[-1,1])k(new Nt(Pe-5.2,Hn),te,M*(5.2+(Pe-5.2)/2),.0015,Vi);let j=(M,_,C,S)=>k(new Nt(C,S),Q,M,.004,_);for(let M of[-4.5,4.5])j(M,-4.5,.055,18);for(let M of[4.5,-1.5,-4.5,-7.5,-13.5])j(0,M,9.05,.055);for(let M of[-1,1])j(M*5.2,Vi,.05,Hn);k(new As(1.8,72),te,0,.0025,-7.5),k(new Hr(1.78,1.835,90),Q,0,.0045,-7.5),k(new Hr(1.78,1.835,90),Q,0,.0045,1.2),k(new Hr(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),Q,0,.0045,-1.6),T(s,2*Pe,9.5,.2,0,4.75,ht-.1),T(s,2*Pe,9.5,.2,0,4.75,Gi+.1);for(let M of[-1,1]){T(s,.2,9.5,Hn,M*(Pe+.1),4.75,Vi),T(o,.05,1.5,Hn,M*(Pe-.01),2.55,Vi);for(let _=ht+2;_<Gi;_+=3)T(x,.06,1.9,2.3,M*(Pe-.02),6,_),T(h,.1,2,.07,M*(Pe-.05),6,_),T(h,.1,.07,2.4,M*(Pe-.05),6.95,_),T(h,.1,.07,2.4,M*(Pe-.05),5.05,_),T(d,.28,9.5,.34,M*(Pe-.12),4.75,_+1.5)}T(o,2*Pe,1.5,.05,0,2.55,ht+.02);for(let M=-Pe+.8;M<Pe;M+=1.6)T(l,1.54,1.8,.16,M,.9,ht+.1);for(let M=ht+1;M<Gi;M+=2)T(l,.14,1.8,1.93,-Pe+.08,.9,M);for(let M=-8;M<=8;M+=4)T(x,2.6,1.3,.06,M,6.2,ht+.03),T(h,.07,1.3,.1,M,6.2,ht+.06);for(let M of[-7,-5.5,5.5,7]){for(let _ of[-.45,.45])T(c,.07,3,.07,M+_,1.5,ht+.26);for(let _=.3;_<3;_+=.2)T(c,.9,.045,.045,M,_,ht+.29)}let ee=null,q=[],Z=(()=>{let M=new ws([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(U=>new I(U[0],U[1],0))),_=16,C=8,S=[],P=[];for(let U of[0,1])for(let Y=0;Y<=_;Y++){let X=M.getPoint(Y/_),ne=M.getTangent(Y/_),ve=-ne.y,ye=ne.x;for(let be=0;be<=C;be++){let Me=be/C*2-1,Ae=Y/_,Ce=.215*(1-.16*Math.pow(Math.abs(Ae*2-1),6)),W=.028*Me*Me,oe=(U?-.013:.013)*(1-Math.pow(Math.abs(Me),8))+W;S.push(X.x+ve*oe,X.y+ye*oe,Me*Ce)}}let N=(U,Y,X)=>U*(_+1)*(C+1)+Y*(C+1)+X;for(let U=0;U<_;U++)for(let Y=0;Y<C;Y++)P.push(N(0,U,Y),N(0,U,Y+1),N(0,U+1,Y),N(0,U,Y+1),N(0,U+1,Y+1),N(0,U+1,Y),N(1,U,Y),N(1,U+1,Y),N(1,U,Y+1),N(1,U,Y+1),N(1,U+1,Y),N(1,U+1,Y+1));let H=new tt;return H.setAttribute("position",new Le(S,3)),H.setIndex(P),H.computeVertexNormals(),H})();for(let M=0;M<4;M++){T(d,.9,.42*(M+1),24,Pe-.55-(3-M)*.9,.21*(M+1),-8);for(let _=-19.4;_<3.6;_+=.56)t()>.05&&q.push(R.makeTranslation(Pe-.62-(3-M)*.9,.42*(M+1),_).clone())}{let M=new Fi(Z,m,q.length);q.forEach((_,C)=>M.setMatrixAt(C,_)),M.receiveShadow=!0,M.computeBoundingSphere(),n.add(M);for(let _ of q){let C=new I().setFromMatrixPosition(_);T(h,.05,.24,.05,C.x,C.y+.12,C.z)}}for(let M=0;M<4;M++)T(h,.012,.05,24,Pe-1.006-(3-M)*.9,.42*(M+1)-.03,-8);for(let M=-19.6;M<4;M+=2.4)T(u,.045,1,.045,7.36,.5,M);for(let M of[.55,1])T(u,.045,.045,23.9,7.36,M,-8);let K=(M,_,C,S,P,N,H,U=0)=>{let Y=e(1024,Math.round(1024*_/M),H),X=U?new $n({map:Y,color:new De(U,U,U)}):r(new pt({map:Y,roughness:.7})),ne=new Oe(new Nt(M,_),X);return ne.position.set(C,S,P),ne.rotation.y=N,n.add(ne),ne};T(h,3.3,1.5,.14,0,4.35,ht+.12),K(3.1,1.32,0,4.35,ht+.2,0,(M,_,C)=>{M.fillStyle="#07090d",M.fillRect(0,0,_,C),M.textAlign="center",M.textBaseline="middle",M.fillStyle="#c9d2e2",M.font="700 58px system-ui,sans-serif",M.fillText("CASA",190,62),M.fillText("OSPITI",_-190,62),M.fillText("SET",_/2,62),M.fillStyle="#ff4a2e",M.font="800 210px ui-monospace,monospace",M.fillText("21",190,235),M.fillText("18",_-190,235),M.fillStyle="#ffc23a",M.font="800 120px ui-monospace,monospace",M.fillText("2",_/2,190),M.font="800 84px ui-monospace,monospace",M.fillText("12:47",_/2,330)},1.5);{let C=Pe-.33,S=4.05,P=-8.5,N;N=e(4096,369,(X,ne,ve)=>{let ye=X.createLinearGradient(0,0,0,ve);ye.addColorStop(0,"#14305f"),ye.addColorStop(1,"#0e2349"),X.fillStyle=ye,X.fillRect(0,0,ne,ve),X.lineCap="round";for(let Me=0;Me<70;Me++){let Ae=Me<35,Ce=Ae?t()*430:ne-430+t()*330,W=t()*ve,oe=60+t()*170;X.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,X.lineWidth=2+t()*9,X.beginPath(),X.moveTo(Ce,W),X.quadraticCurveTo(Ce+oe*.5,W-30-t()*30,Ce+oe,W-40-t()*60),X.stroke()}X.fillStyle="#f4f3ee",X.fillRect(0,14,ne,8),X.fillRect(0,ve-22,ne,8),X.textAlign="center",X.textBaseline="middle",X.font='900 214px "Arial Black",Impact,system-ui,sans-serif',X.fillText("PAPIRO VOLLEY",ne/2,ve/2-34),X.font="800 78px system-ui,sans-serif",X.fillText("F I U M E F R E D D O",ne/2,ve-66);let be=new Image;be.onload=()=>{let Ae=322*be.width/be.height;for(let Ce of[ne/2-1215,ne/2+1215])X.save(),X.shadowColor="rgba(0,0,0,.45)",X.shadowBlur=14,X.shadowOffsetY=5,X.drawImage(be,Ce-Ae/2,(ve-322)/2,Ae,322),X.restore();N.needsUpdate=!0},be.src="./logo.webp"});let H=new Nt(15,1.35,180,8),U=H.attributes.position;for(let X=0;X<U.count;X++){let ne=U.getX(X),ve=U.getY(X),ye=.5-ve/1.35,be=Math.cos((ne+P*0)/3*6.283);U.setZ(X,.022*Math.sin(ne*5.3+ye*1.2)*(.35+ye)+.03*ye*Math.sin(ne*1.7)),U.setY(X,ve-.035*(1+be)*.5*(1-ye*.4))}H.computeVertexNormals(),N.anisotropy=16;let Y=new Oe(H,r(new pt({map:N,roughness:.72,side:At})));Y.position.set(C,S,P),Y.rotation.y=-Math.PI/2,n.add(Y),T(u,.03,.03,15+.2,C-.005,S+1.35/2-.01,P),ee=[.05,1.35,15,C+.01,S,P]}for(let M of[-9.4,9.4]){T(h,1.9,2.25,.1,M,1.12,ht+.22);for(let _ of[-.44,.44])T(v,.84,2.08,.06,M+_,1.06,ht+.27),T(u,.62,.05,.06,M+_,1.02,ht+.33);K(.62,.26,M,2.44,ht+.24,0,(_,C,S)=>{_.fillStyle="#0c8f4c",_.fillRect(0,0,C,S),_.fillStyle="#fff",_.textAlign="center",_.textBaseline="middle",_.font="800 230px system-ui,sans-serif",_.fillText("USCITA",C/2,S/2+12)},1.35)}for(let M of[-16,-3]){T(p,.05,1.05,1.8,-Pe+.62,3.35,M),T(h,.055,.05,1.84,-Pe+.62,3.86,M),T(h,.055,.05,1.84,-Pe+.62,2.84,M);for(let C of[-.6,.6])T(u,.6,.06,.06,-Pe+.32,3.35,M+C);let _=new Oe(new Es(.225,.012,8,28),g);_.rotation.x=Math.PI/2,_.position.set(-Pe+.9,3.05,M),n.add(_)}{for(let P of[-.42,.42])for(let N of[-.3,.3])T(u,.03,.95,.03,-8.6+N,.55,-7.2+P),T(h,.05,.07,.05,-8.6+N,.05,-7.2+P);for(let P of[.42,1.02])for(let N of[-.42,.42])T(u,.62,.025,.025,-8.6,P,-7.2+N);for(let P of[.42,1.02])for(let N of[-.3,.3])T(u,.025,.025,.86,-8.6+N,P,-7.2);let C=[];for(let P=0;P<2;P++)for(let N=0;N<3;N++)for(let H=0;H<4;H++)C.push([-8.6-.2+N*.2+P*.03,.52+P*.19,-7.2-.31+H*.207]);let S=new Fi(new zi(.103,20,14),r(new pt({map:e(256,128,(P,N,H)=>{P.fillStyle="#e8a623",P.fillRect(0,0,N,H),P.strokeStyle="#17206b",P.lineWidth=26;for(let U=0;U<4;U++)P.beginPath(),P.moveTo(U*N/4,-10),P.bezierCurveTo(U*N/4+60,H*.35,U*N/4-20,H*.65,U*N/4+40,H+10),P.stroke()}),roughness:.5})),C.length);C.forEach((P,N)=>S.setMatrixAt(N,R.compose(new I(...P),L.setFromEuler(A.set(N*1.7,N*2.3,N)).clone(),new I(1,1,1)))),S.computeBoundingSphere(),n.add(S)}let $=e(256,256,(M,_)=>{for(let C=0;C<_;C+=16){let S=M.createLinearGradient(C,0,C+16,0);S.addColorStop(0,"#868c96"),S.addColorStop(.35,"#b2b8c0"),S.addColorStop(.6,"#a2a8b0"),S.addColorStop(1,"#848a94"),M.fillStyle=S,M.fillRect(C,0,16,_)}M.fillStyle="rgba(30,34,40,.45)",M.fillRect(0,0,_,3)});$.wrapS=$.wrapT=Un,$.repeat.set(11,9);let G=r(new pt({map:$,color:"#aeb6c2",roughness:.8}),0,null,4);for(let M of[-1,1]){let _=new Oe(new Nt(Pe+.4,Hn),G);_.rotation.set(Math.PI/2,M*.13,0,"XYZ"),_.position.set(M*Pe/2,9.35,Vi),n.add(_)}let J=M=>9.95-Math.abs(M)*.13,ie=(M,_,C,S,P,N)=>T(u,Math.hypot(C-M,S-_),N,N,(M+C)/2,(_+S)/2,P,Math.atan2(S-_,C-M));for(let M=ht+2;M<=Gi;M+=3.4){ie(-Pe,J(Pe),0,J(0),M,.13),ie(0,J(0),Pe,J(Pe),M,.13),ie(-Pe,7.9,Pe,7.9,M,.12);for(let _=-Pe,C=0;_<Pe-.1;_+=1.57,C++)ie(_,C%2?J(_):7.9,Math.min(Pe,_+1.57),C%2?7.9:J(Math.min(Pe,_+1.57)),M,.055);for(let _ of[-6,0,6])T(h,1.1,.08,.5,_,7.55,M+1.7),T(y,.95,.02,.38,_,7.5,M+1.7)}for(let M of[-7,-3,3,7])T(u,.09,.09,Hn,M,8.6,Vi);T(f,.75,.6,Hn,-4.6,8.35,Vi);for(let M of[-1,1])T(h,.07,.44,.3,-8.4+M,.22,-12,0,0,!0);T(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let he=new hr(1,1,1);for(let{mat:M,cast:_,list:C}of b.values()){let S=new Fi(he,M,C.length);C.forEach((P,N)=>S.setMatrixAt(N,P)),S.receiveShadow=!0,S.castShadow=_,S.computeBoundingSphere(),n.add(S)}let re=[];for(let{list:M}of b.values())re.push(...M);let w=(M,_,C,S,P,N,H=0)=>re.push(new we().compose(new I(S,P,N),new Ye().setFromEuler(new rn(0,0,H)),new I(M,_,C)));for(let M of q){let _=new I().setFromMatrixPosition(M);w(.4,.05,.42,_.x-.03,_.y+.245,_.z),w(.05,.32,.42,_.x+.215,_.y+.43,_.z)}w(.6,.42,.82,-8.6,.7,-7.2),w(...ee),w(2*Pe+1,.4,Hn+1,0,-.2,Vi);for(let M of[-1,1])w(Pe+.6,.3,Hn+1,M*Pe/2,9.53,Vi,-M*.13);i.field.value=ex(re);let E=y.color.clone(),B=x.color.clone();return{set fine(M){i.fine.value=M?1:0},set zone(M){i.zone.value=M,y.color.copy(E).multiplyScalar(1-.93*M),x.color.copy(B).multiplyScalar(1-.93*M)}}}var J0={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona"},Ch=-3.75,Y0=1.72,$0=12,Z0="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function nx(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),f=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,f),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-f,d-f,2*f,2*f)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,f=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,p=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(f)),c.quadraticCurveTo(s(m+Math.cos(v)*p/2-Math.sin(v)*g),o(f+Math.sin(v)*p/2+Math.cos(v)*g),s(m+Math.cos(v)*p),o(f+Math.sin(v)*p)),c.stroke()}},!1);return l.flipY=!1,l}function K0(n,e){let t=new Qt;t.visible=!1,n.add(t);let i=(p=[90,90,90,255])=>{let g=new Vn(new Uint8Array(p),1,1);return g.needsUpdate=!0,g},r=(()=>{let p=new Vn(new Float32Array(4).fill(1),1,1,$t,An);return p.needsUpdate=!0,p})(),a={pano:{value:i()},zone:{value:0},half_:{value:new pe(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:nx(e)},lo:{value:new I(-30,0,-40)},hi:{value:new I(30,14,32)},wood:{value:0},feet:{value:Ln.feet},him:{value:Ln.him},balls:{value:Ln.ball},...$r},s="mix(1.,.10,zone)",o=new Ht({uniforms:a,side:At,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone;${Z0}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Ch.toFixed(2)}))<half_.y)discard;
    gl_FragColor=vec4(hdr(texture2D(pano,vUv).rgb)*${s},1.);}`}),l=new pt({roughness:1});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a,Gn),p.vertexShader=`varying vec3 vW;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=`varying vec3 vW;${Pa}uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,zone,vmax,span,netOn;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${Z0}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Y0},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Ch.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+p.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Mp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Ch.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/mix(.24,.6,wood),wood>.5?3.:0.));N=normalize(N+vec3((mt.y-.5)*.034*relief,0.,(mt.x-.5)*.034*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*mix(.13,.10,wood)*relief;}
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}`)},l.customProgramCacheKey=()=>"campo";let c=new Oe(new Nt(1,1),l);c.rotation.x=-Math.PI/2,c.position.z=Ch,c.receiveShadow=!0,t.add(c);let h=Array.from({length:$0},()=>{let p=new Oe(new tt,o);return p.geometry.setAttribute("position",new Le([0,0,-5,.1,0,-5,0,.1,-5],3)),p.geometry.setAttribute("uv",new Le([0,0,0,0,0,0],2)),t.add(p),p});function u(p){let g=Math.min(144,4096/(2*p.FZ)),x=Math.round(2*p.FX*g),y=Math.round(2*p.FZ*g),b=5,R=()=>(b=b*16807%2147483647)/2147483647,L=e(x,y,A=>{let T=.0715*g;for(let q=0,Z=0;q<x;q+=T,Z++)for(let K=-R()*.5*g;K<y;){let $=(.38+R()*.16)*g,G=R();A.fillStyle=`hsl(${29+R()*5},${29+R()*8}%,${G<.1?56+R()*4:G>.88?72+R()*3:63+R()*6}%)`,A.fillRect(q,K,T+.6,$+.6);for(let J=0;J<4;J++)A.fillStyle=`rgba(${R()<.6?"120,78,40":"255,236,205"},${.04+R()*.08})`,A.fillRect(q+R()*T,K,1,$);A.fillStyle="rgba(74,44,20,.34)",A.fillRect(q,K,T,.8),A.fillStyle="rgba(74,44,20,.22)",A.fillRect(q,K,.7,$),K+=$}let D=q=>(q+p.FX)*g,z=q=>(q+p.FZ)*g,O=(q,Z,...K)=>{A.strokeStyle=q,A.lineWidth=Z*g,A.beginPath(),K.forEach(([$,G],J)=>J?A.lineTo(D($),z(G)):A.moveTo(D($),z(G))),A.stroke()},k=(q,Z,K,$,G,J,ie)=>{A.strokeStyle=q,A.lineWidth=Z*g,A.beginPath(),A.arc(D(K),z($),G*g,J,ie),A.stroke()},te="rgba(95,112,128,.38)",Q="rgba(100,140,178,.55)",j="#eeece4",ee="#b02a33";for(let q of[-1.9,1.9])O(te,.035,[q,-7.5],[q,7.5]);O(Q,.05,[-1,6.4],[-1,-3.2]),O(Q,.05,[1.1,5.9],[1.1,-3.8]),O(te,.035,[-4.5,5.4],[4.4,5.4]),O(te,.035,[-4.5,-5.4],[4.4,-5.4]),O(j,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),O(j,.05,[-7.25,0],[7.25,0]),k(j,.05,0,0,1.8,0,7);for(let q of[-1,1]){let Z=q*12.65,K=q*(12.65-5.8);O(j,.05,[-2.45,Z],[-2.45,K],[2.45,K],[2.45,Z]),k(j,.05,0,K,1.8,q>0?Math.PI:0,q>0?2*Math.PI:Math.PI);let $=q*(12.65-1.575),G=6.75,J=Math.acos(6.6/6.75);O(j,.05,[-6.6,Z],[-6.6,$-q*6.75*Math.sin(J)]),O(j,.05,[6.6,Z],[6.6,$-q*6.75*Math.sin(J)]),q>0?k(j,.05,0,$,G,Math.PI+J,2*Math.PI-J):k(j,.05,0,$,G,J,Math.PI-J),k(j,.05,0,$,1.25,q>0?Math.PI:0,q>0?2*Math.PI:Math.PI);for(let ie of[-1,1]){for(let w of[1.75,2.95,3.8,4.65])O(j,.05,[ie*2.45,q*(12.65-w)],[ie*2.6,q*(12.65-w)]);A.fillStyle=j;let he=ie>0?2.45:-2.61,re=q>0?12.65-2.6:-12.65+2.2;A.fillRect(D(he),z(re),.16*g,.4*g),O(j,.05,[ie*7.25,q*4.3],[ie*7.4,q*4.3])}}O(ee,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let q of[-1,1]){O(ee,.055,[-4.5,q*3],[4.5,q*3]);for(let Z of[-1,1])for(let K=0;K<5;K++)O(ee,.055,[Z*(4.7+K*.35),q*3],[Z*(4.85+K*.35),q*3])}});return L.flipY=!1,L.anisotropy=16,L}function d(p){if(p.floor==="wood")return u(p);let g=Math.min(100,4096/(2*p.FZ)),x=Math.round(2*p.FX*g),y=Math.round(2*p.FZ*g),b=e(x,y,R=>{let L=(z,O,k,te,Q)=>{R.fillStyle=z,R.fillRect((O+p.FX)*g,(k+p.FZ)*g,te*g,Q*g)};L(p.out,-p.FX,-p.FZ,2*p.FX,2*p.FZ),p.tri?p.tri.forEach((z,O)=>L(z,-4.5+O*3,-9,3.01,18)):L(p.inn,-4.5,-9,9,18);let A=.05,T="#f6f6f2";for(let z of[-1,1]){L(T,z*4.5-(z>0?A:0),-9,A,18),L(T,-4.5,z*9-(z>0?A:0),9,A),L(T,-4.5,z*3-(z>0?0:A),9,A);for(let O=0;O<5;O++)for(let k of[-1,1])L(T,k>0?4.7+O*.35:-4.85-O*.35,z*3-(z>0?0:A),.15,A)}L(T,-4.5,-A/2,9,A),R.textAlign="center",R.textBaseline="middle";let D=(z,O,k,te,Q)=>{R.save(),R.translate((k+p.FX)*g,(te+p.FZ)*g),R.rotate(Q),R.font=`italic 900 ${O*g}px "Sofia Extra",sans-serif`,R.fillStyle=p.ink,R.globalAlpha=.94,R.fillText(z,0,0),R.restore()};D(p.name,1.35,0,-(9+p.FZ)/2-.2,0),D(p.name,1.35,0,(9+p.FZ)/2+.2,Math.PI);for(let z of[-1,1])D("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,-6.2,z*Math.PI/2),D("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,6.2,z*Math.PI/2)});return b.flipY=!1,b.anisotropy=16,b}let f=null,m=matchMedia("(pointer:coarse)").matches,v={pano:a.pano,set walls(p){for(let g of h)g.visible=p},group:t,parts:[c,...h],get name(){return f},get cfg(){return v.c},async load(p,g){if(p===f)return v.c;let x=async K=>{let $=await fetch(K);if(!$.ok)throw new Error(K+" "+$.status);return $},[y,b]=await Promise.all([x(`./venues/${p}.bin?v=22`).then(K=>K.arrayBuffer()),x(`./venues/${p}.webp?v=22`).then(K=>K.blob())]),R=new DataView(y).getUint32(0,!0),L=JSON.parse(new TextDecoder().decode(new Uint8Array(y,4,R))),{gw:A,gh:T}=L,D=A*(T+1),z=new Uint16Array(y,4+R,D),O=new Float32Array(y.slice(4+R+2*(D+D%2))),k=await createImageBitmap(b,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),te=Math.min(g.capabilities.maxTextureSize,m?4096:8192);k.width>te&&(k=await createImageBitmap(k,{resizeWidth:te,resizeHeight:Math.round(k.height*te/k.width),resizeQuality:"high"}));let Q=new Gt(k);Q.flipY=!1,Q.wrapS=Un,Q.minFilter=bi,Q.anisotropy=4,Q.generateMipmaps=!0,Q.needsUpdate=!0,g.initTexture(Q),a.pano.value.dispose(),a.pano.value=Q;let j=new Float32Array(1024*4);for(let K=0;K<1024;K++)j[K*4]=O[K*3],j[K*4+1]=O[K*3+1],j[K*4+2]=O[K*3+2],j[K*4+3]=1;for(let K=0;K<16;K++)for(let $=0;$<128;$++){let G=K*128+$,J=(31-K)*128+$,ie=j[G];j[G]=j[J],j[J]=ie}let ee=new Uint16Array(j.length);for(let K=0;K<j.length;K++)ee[K]=Us.toHalfFloat(Math.min(60,j[K]));let q=new Vn(ee,32,32,$t,En);q.minFilter=q.magFilter=gn,q.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=q,a.paint.value.dispose(),a.paint.value=d(L),g.initTexture(a.paint.value),a.half_.value.set(L.FX,L.FZ),a.wood.value=L.floor==="wood"?1:0,a.span.value=L.span,a.vmax.value=L.vmax,a.lo.value.fromArray(L.box),a.hi.value.fromArray(L.box,3),c.scale.set(2*L.FX,2*L.FZ,1);let Z=A/$0;return h.forEach((K,$)=>{let G=Z+1,J=new Float32Array(G*(T+1)*3),ie=new Float32Array(G*(T+1)*2),he=new Uint16Array(Z*T*6),re=0,w=0,E=0;for(let M=0;M<=T;M++)for(let _=0;_<G;_++){let C=($*Z+_)/A,S=M/T,P=(.5-S*L.vmax)*Math.PI,N=(C-.5)*2*Math.PI,H=z[M*A+($*Z+_)%A]/900,U=Math.cos(P);J[re++]=Math.sin(N)*U*H,J[re++]=Y0+Math.sin(P)*H,J[re++]=-Math.cos(N)*U*H,ie[w++]=C,ie[w++]=S}for(let M=0;M<T;M++)for(let _=0;_<Z;_++){let C=M*G+_;he[E++]=C,he[E++]=C+G,he[E++]=C+1,he[E++]=C+1,he[E++]=C+G,he[E++]=C+G+1}K.geometry.dispose();let B=new tt;B.setAttribute("position",new je(J,3)),B.setAttribute("uv",new je(ie,2)),B.setIndex(new je(he,1)),B.computeBoundingSphere(),K.geometry=B}),f=p,v.c=L,L},set zone(p){a.zone.value=p}};return v}var ix=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Hi=-3.75,vn=1/450,qs=1,ol=1.68,rx=.62,ax=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Q0(n,e){let t=new Qt;t.visible=!1,n.add(t);let r={mats:{value:(()=>{let j=new Vn(new Float32Array(768),64,3,$t,An);return j.needsUpdate=!0,j})()},pano:e,vmax:{value:.625},half_:{value:new pe(9,15)},...$r,...Gn},a={map:{value:new Vn(new Uint8Array([200,200,200,255]),1,1)}};a.map.value.needsUpdate=!0;let s=new Ht({uniforms:r,side:At,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*${(32767*vn).toFixed(6)},1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano;uniform vec2 half_;uniform float vmax;${ax}${Pa}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB);float d=length(cameraPosition-vW),k=vM.z;if(relief>.0)E*=rilievo(vW,N,int(vK+.5),d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);vec2 uv=vec2(atan(r.x,-r.z)/6.28318+.5,(.5-asin(clamp(r.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w;float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),o=new Ht({uniforms:a,side:At,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),l=new Ht({uniforms:Gn,side:At,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${Pa} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=normalize(LUX-vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),c=(j,ee)=>{let q=new tt;q.setAttribute("position",new Le([0,0,-5,.1,0,-5,0,.1,-5],3)),q.setAttribute("uv",new Le([0,0,0,0,0,0],2));for(let Z of["la","lb"])q.setAttribute(Z,new Le([0,0,0,0,0,0,0,0,0],3));return q.setAttribute("mi",new Le([0,0,0],1)),ee&&q.setAttribute("tint",new Vr(new Float32Array(3),3)),ee?new Fi(q,j,1):new Oe(q,j)},h=[c(s),c(o),c(l,1)];t.add(...h);let u=null,d=null,f=null,m=9,v=15,p=null,g=null,x=(j,ee)=>(Math.floor(j/qs)+200)*1e3+Math.floor(ee/qs)+400,y=[new I,new I,new I],b=new Mi(...y),R=new cr,L=new I,A=j=>{for(let ee=0;ee<3;ee++){let q=g[j*3+ee]*3;y[ee].set(p[q]*vn,p[q+1]*vn,p[q+2]*vn)}},T=!1,D=(j,ee)=>{if(ee<-20||ee>4||j<6.95)return 0;for(let q=3;q>=0;q--)if(j>10.45-.45-(3-q)*.9)return .42*(q+1);return j>7.3?.42:0};function z(j,ee,q,Z=rx){if(T)return D(j,ee);let K=Math.abs(j)<m&&Math.abs(ee-Hi)<v&&q+Z>=0?0:-1e9,$=u.get(x(j,ee));if($)for(let G of $){A(G);let[J,ie,he]=y,re=(ie.z-he.z)*(J.x-he.x)+(he.x-ie.x)*(J.z-he.z);if(Math.abs(re)<1e-6)continue;let w=((ie.z-he.z)*(j-he.x)+(he.x-ie.x)*(ee-he.z))/re,E=((he.z-J.z)*(j-he.x)+(J.x-he.x)*(ee-he.z))/re;if(w<-.002||E<-.002||w+E>1.002)continue;let B=w*J.y+E*ie.y+(1-w-E)*he.y;B<=q+Z&&B>K&&(K=B)}return K}function O(j,ee,q,Z,K){if(T)return Math.abs(q)>10.55||Z<-21.4||Z>10.6?!0:Z>-20.2&&Z<4.2&&j<7.42!=q<7.42||j>7.42&&(Z<-19.8||Z>3.8);let $=Math.hypot(q-j,Z-ee);if($<1e-6)return!1;let G=(q-j)/$,J=(Z-ee)/$,ie=$+.28,he=new Set;for(let re of[0,.5,1])for(let w of[-.2,.2]){let E=u.get(x(j+G*ie*re-J*w,ee+J*ie*re+G*w));if(E)for(let B of E)he.add(B)}for(let re of he){A(re);for(let w of[.7,1.15,1.6]){R.origin.set(j,K+w,ee),R.direction.set(G,0,J);let E=R.intersectTriangle(y[0],y[1],y[2],!1,L);if(E&&E.distanceTo(R.origin)<ie)return!0}}return!1}let k=new I,te={group:t,get parts(){return h},pos:k,yaw:0,pitch:0,spots:[],on:!1,bob:0,gym(){T=!0,t.visible=!1,te.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},async load(j,ee){if(T=!1,f===j)return;let[q,Z]=await Promise.all([fetch(`./venues/${j}_v.bin.gz?v=22`).then(ix),fetch(`./venues/${j}_c.webp?v=22`).then(_=>{if(!_.ok)throw new Error(j);return _.blob()}).then(_=>createImageBitmap(_))]),K=new DataView(q).getUint32(0,!0),$=JSON.parse(new TextDecoder().decode(new Uint8Array(q,4,K))),G=4+K,J=(_,C)=>{let S=new _(q,G,C);return G+=S.byteLength,G+=(4-G%4)%4,S};g=J(Uint32Array,$.nf*3),p=J(Int16Array,$.nv*3);let ie=J(Uint8Array,$.nv*3),he=J(Uint8Array,$.nv*3),re=J(Uint8Array,$.nv),w=new Float32Array(768);$.mats.forEach((_,C)=>{w.set([..._.c,_.a],C*4),w.set([_.r,_.m,_.n,Math.min(14,_.e)],(64+C)*4),w.set([..._.ec,_.t||0],(128+C)*4)}),r.mats.value.image.data.set(w),r.mats.value.needsUpdate=!0;for(let _ of h)t.remove(_),_.geometry.dispose(),_.dispose?.();h=[];let E=14,B=new Map;for(let _=0;_<$.nf;_++){let C=g[_*3]*3,S=(Math.floor(p[C]*vn/E)+9)*100+Math.floor((p[C+2]*vn-Hi)/E)+9,P=B.get(S);P||B.set(S,P=[]),P.push(g[_*3],g[_*3+1],g[_*3+2])}let M={position:new je(p,3,!0),la:new je(ie,3,!0),lb:new je(he,3,!0),mi:new je(re,1)};for(let _ of B.values()){let C=new tt;for(let N in M)C.setAttribute(N,M[N]);C.setIndex(new je(new Uint32Array(_),1));let S=new Fn;for(let N of _)S.expandByPoint(y[0].set(p[N*3]*vn,p[N*3+1]*vn,p[N*3+2]*vn));C.boundingSphere=S.getBoundingSphere(new hn);let P=new Oe(C,s);h.push(P)}if($.cards.length){let _=[],C=[],S=[],P=[];$.cards.forEach((Y,X)=>{_.push(...Y.p);let[ne,ve,ye,be]=Y.u,Me=8e-4;C.push(ne+Me,ve+be-Me,ne+ye-Me,ve+be-Me,ne+ye-Me,ve+Me,ne+Me,ve+Me);for(let Ce=0;Ce<4;Ce++)S.push(...Y.l);let Ae=X*4;P.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)});let N=new tt;N.setAttribute("position",new Le(_,3)),N.setAttribute("uv",new Le(C,2)),N.setAttribute("la",new Le(S,3)),N.setIndex(P);let H=new Gt(Z);H.flipY=!1,H.colorSpace=Vt,H.anisotropy=8,H.needsUpdate=!0,a.map.value.dispose(),a.map.value=H;let U=new Oe(N,o);U.frustumCulled=!1,h.push(U)}if(d=null,$.ni){let _=J(Int16Array,$.ni*3),C=J(Uint16Array,$.ni),S=J(Uint8Array,$.ni*3),P=J(Uint8Array,$.ni),N=new Map,H=new we;if($.ni>2e3){d=new Map;for(let U=0;U<$.ni;U++){let Y=x(_[U*3]*vn,_[U*3+2]*vn),X=d.get(Y);X||d.set(Y,X=[]),X.push(_[U*3+1]*vn)}}for(let U=0;U<$.ni;U++){let Y=P[U]+":"+Math.floor(_[U*3]*vn/E)+":"+Math.floor(_[U*3+2]*vn/E),X=N.get(Y);X||N.set(Y,X=[]),X.push(U)}for(let U of N.values()){let Y=$.pro[P[U[0]]],X=new tt;X.setAttribute("position",new Le(Y.v.flat(),3)),X.setIndex(Y.f.flat());let ne=new Fi(X,l,U.length),ve=new Float32Array(U.length*3),ye=be=>{let Me=(be/255)**2;return Me/Math.max(.0045,1-Me)};U.forEach((be,Me)=>{H.makeRotationY(C[be]/1e4-Math.PI).setPosition(_[be*3]*vn,_[be*3+1]*vn,_[be*3+2]*vn),ne.setMatrixAt(Me,H);for(let Ae=0;Ae<3;Ae++)ve[Me*3+Ae]=ye(S[be*3+Ae])*Y.mat.c[Ae]}),X.setAttribute("tint",new Vr(ve,3)),ne.computeBoundingSphere(),h.push(ne)}}t.add(...h),u=new Map;for(let _=0;_<$.nf;_++){A(_);let C=Math.min(y[0].x,y[1].x,y[2].x),S=Math.max(y[0].x,y[1].x,y[2].x),P=Math.min(y[0].z,y[1].z,y[2].z),N=Math.max(y[0].z,y[1].z,y[2].z);if(!(Math.min(y[0].y,y[1].y,y[2].y)>24))for(let H=Math.floor(C/qs);H<=Math.floor(S/qs);H++)for(let U=Math.floor(P/qs);U<=Math.floor(N/qs);U++){let Y=(H+200)*1e3+U+400,X=u.get(Y);X||u.set(Y,X=[]),X.push(_)}}f=j},place(j){m=j.FX-.25,v=j.FZ-.25,r.half_.value.set(j.FX,j.FZ),r.vmax.value=j.vmax;let ee=(re,w,E)=>{let B=0;for(let[M,_]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])z(re+M,w+_,E)>E-.8&&B++;return B>=3},q=(re,w,E)=>{let B=1e9,M=u.get(x(re,w));if(M)for(let _ of M){A(_);let[C,S,P]=y,N=(S.z-P.z)*(C.x-P.x)+(P.x-S.x)*(C.z-P.z);if(Math.abs(N)<1e-6)continue;let H=((S.z-P.z)*(re-P.x)+(P.x-S.x)*(w-P.z))/N,U=((P.z-C.z)*(re-P.x)+(C.x-P.x)*(w-P.z))/N;if(H<0||U<0||H+U>1)continue;let Y=H*C.y+U*S.y+(1-H-U)*P.y;Y>E&&Y<B&&(B=Y)}return B},Z=new I,K=new I,$=(re,w,E,B,M,_)=>{Z.set(re,w,E),K.set(B-re,M-w,_-E);let C=K.length();K.divideScalar(C);let S=new Set;for(let P=0;P<C;P+=.45){let N=u.get(x(re+K.x*P,E+K.z*P));if(N)for(let H of N){if(S.has(H))continue;S.add(H),A(H),R.origin.copy(Z),R.direction.copy(K);let U=R.intersectTriangle(y[0],y[1],y[2],!1,L);if(U&&U.distanceTo(Z)<C-.3)return!1}}return!0},G=[];for(let re=0;re<48;re++){let w=re/48*6.2832,E=Math.sin(w),B=Math.cos(w);for(let M=5;M<66;M+=.4){let _=E*M,C=Hi+B*M;if(Math.abs(_)<m+.8&&Math.abs(C-Hi)<v+.8)continue;let S=z(_,C,30,0);for(let P=0;P<8&&S>-1;P++){if(S<20&&(!d||[0,1,-1].some(N=>[0,1,-1].some(H=>d.get(x(_+N,C+H))?.some(U=>Math.abs(U-S)<.75))))&&q(_,C,S+.25)>S+2&&ee(_,C,S)&&$(_,S+ol,C,0,1.2,Hi)&&$(_,S+ol,C,2.5,1.2,Hi+5)&&$(_,S+ol,C,-2.5,1.2,Hi-5)){G.push({p:[_,S,C],w,r:M});break}S=z(_,C,S-.9,0)}}}let J=re=>Math.abs(Math.sin(re.w)),ie=(re,w)=>{let E=G.filter(B=>B.p[1]>.9&&!he.some(M=>Math.hypot(M.p[0]-B.p[0],M.p[2]-B.p[2])<4)).sort((B,M)=>w(M)-w(B));E.length&&he.push({name:re,p:E[0].p})},he=[{name:"Campo",p:[0,0,Hi+6]}];ie("Tribuna",re=>J(re)*8-Math.abs(re.p[1]-3.2)),ie("In alto",re=>re.p[1]+J(re)*1.5-Math.abs(re.p[2]-Hi)*.12),ie("Curva",re=>-J(re)*8+Math.min(re.p[1],6)*.4),ie("Di fronte",re=>re.p[0]*-Math.sign(he[1]?.p[0]||1)*.3-Math.abs(re.p[1]-4)),te.spots=he,te.count=G.length},go(j){let ee=te.spots[j];if(!ee)return;k.set(ee.p[0],ee.p[1],ee.p[2]);let q=-k.x,Z=Hi-k.z;te.yaw=j?Math.atan2(-q,-Z):0,te.pitch=j?-Math.atan2(k.y+ol-.5,Math.hypot(q,Z))*.75:.06,Q=k.y},update(j,ee,q,Z){let K=Math.hypot(ee,q),$=(Z?5.2:2.7)*Math.min(1,K),G=0;if(K>.05){let J=Math.sin(te.yaw),ie=Math.cos(te.yaw),he=(ee*ie-q*J)/K,re=(-ee*J-q*ie)/K,w=$*j;for(let[E,B]of[[he,re],[he,0],[0,re]]){let M=k.x+E*w,_=k.z+B*w;if(Math.hypot(E,B)<.05||O(k.x,k.z,M,_,k.y))continue;let C=z(M,_,k.y);if(!(C<k.y-.75)){k.set(M,C,_),G=w*Math.hypot(E,B);break}}}return Q+=(k.y-Q)*(1-Math.exp(-j*11)),te.bob+=G,G},eye(j){return j.set(k.x,Q+ol+Math.sin(te.bob*4.6)*.012,k.z)}},Q=0;return te}var tg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],sx=Object.fromEntries(tg.map(n=>[n,fetch(`./snd/${n}.wav?v=22`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Be=null,Ti,Ph,Xs,ng={},cl=0,hl=null,Rh=null,ig=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function rg(n){let e=Be.sampleRate,t=n?ig(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Be.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let p=v/i;o+=(Math.random()*2-1-o)*(.55-.45*p),s[v]=o*(1-p)**3.2}continue}let[l,c,h,u,d]=n,f=2*(c-1.7)/343;for(let v=0;v<i;v++){let p=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-p*2.6/t)),!(p<(d?.09:f))&&(s[v]=o*Math.exp(-6.9*p/t)*(d?.1:.5)*Math.min(1,(p-(d?.09:f))*30+.15))}let m=(v,p,g)=>{let x=Math.round((v/343+a*g*6e-4)*e),y=p*(1+(a?1:-1)*g*.35),b=Math.round(e*(.004+v*12e-5)),R=0;for(let L=0;L<b&&x+L<i;L++)R+=(Math.random()*2-1-R)*Math.max(.12,.6-v*.004),s[x+L]+=R*y*(1-L/b)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var Ih=!0,wp=.8,ul=null,js=null,dl=!1;var ag=!1,Lh=()=>Ih&&ag&&!dl?.1:0,bp=(n,e=.1)=>Xs?.gain.setTargetAtTime(n,Be.currentTime,e),Ft={get on(){return Ih},set on(n){Ih=n,bp(Lh())},get room(){return Xs?Xs.gain.value:null},get state(){return Be?.state},set live(n){ag=n,Be&&(n&&Be.resume(),bp(Lh(),n?.4:.18))},sleep(){Be?.suspend()},get vol(){return wp},set vol(n){wp=n,ul?.gain.setTargetAtTime(n/.8,Be.currentTime,.03)},set space(n){hl=n,cl=n?n[4]?.7:.5:0,!(!Be||!js)&&(Rh.buffer=rg(n),dl||js.gain.setTargetAtTime(cl,Be.currentTime,.1))},get space(){return hl&&{size:hl,rt:ig(hl)}},set zone(n){dl!==n&&(dl=n,!(!Be||!Ti)&&(bp(Lh(),n?.5:.25),js.gain.setTargetAtTime(n?Math.max(.55,cl*1.35):cl,Be.currentTime,.2)))}};function Tp(){try{Be=Be||new AudioContext,Be.resume()}catch{return}if(Ti)return;let n=Be.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,ul=Be.createGain(),ul.gain.value=wp/.8,n.connect(ul).connect(Be.destination),Ti=Be.createGain(),Ti.connect(n),Ph=Be.createBuffer(1,Be.sampleRate,Be.sampleRate);let e=Ph.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Rh=Be.createConvolver(),Rh.buffer=rg(hl),js=Be.createGain(),js.gain.value=dl?.55:cl,Ti.connect(js).connect(Rh).connect(n);for(let t of tg)sx[t].then(i=>i&&Be.decodeAudioData(i.slice(0))).then(i=>{if(i&&(ng[t]=i,t==="room")){let r=Be.createBufferSource();Xs=Be.createGain(),Xs.gain.value=Lh(),r.buffer=i,r.loop=!0,r.connect(Xs).connect(ul),r.start()}}).catch(()=>{})}var yr=()=>Be&&Ti&&Ih;function Da(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=ng[n];if(!s)return!1;let o=Be.createBufferSource(),l=Be.createGain(),c=Be.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Be.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Ti),o.start(),!0}function ll(n,e,t,i){let r=Be.currentTime,a=Be.createOscillator(),s=Be.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ti),a.start(r),a.stop(r+i+.05)}function Sp(n,e,t,i){let r=Be.currentTime,a=Be.createBufferSource(),s=Be.createBiquadFilter(),o=Be.createGain();a.buffer=Ph,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ti),a.start(r),a.stop(r+i+.1)}function eg(n){let e=Be.currentTime,t=Be.createBufferSource(),i=Be.createBiquadFilter(),r=Be.createGain();t.buffer=Ph,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ti),t.start(e),t.stop(e+.5)}var pn={hit(n,e,t){if(!yr())return;if(!t){Da(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)Da("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&Da(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&Da(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?ll(120,38,.42*h*h,.12+.16*h):n==="dig"&&ll(100,40,.32*h*h,.22),n!=="set"&&e>.55&&eg((e-.55)*(n==="spike"?.6:.34))},bounce(n){yr()&&Da("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){yr()&&(ll(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Da("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!yr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Be.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Be.createOscillator(),h=Be.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Ti),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){yr()&&(ll(62,40,.3,.16),setTimeout(()=>yr()&&ll(54,38,.2,.16),190))},net(n){yr()&&(Sp(1400,380,.3*n,.05),eg(.26*n),Da("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){yr()&&Sp(500,1200,.12,.12)},rush(n){yr()&&Sp(260,1500,.17,n)}};var Ai={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Uh=[{name:"Pepper",k:1,sub:"Senza rete, il classico"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],ox={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},sg={A:"Attacco",E:"Alzata",D:"Difesa"},Ep=6,Et={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${sg[n]} positiva al ${e}% (min. ${t})`,v:i=>Zr(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Zr(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Zr(t,"A")>=e?cg(t,"A"):0,n})},Ot=[{name:"Under 17",goals:[Et.rally(6),Et.att(3),Et.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Et.rally(12),Et.shot("roll",2,"roll shot"),Et.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Et.rally(15),Et.shot("topspin",3,"topspin"),Et.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Et.shot("cut",3,"diagonali strette"),Et.combo("Cambio di ritmo",2),Et.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Et.zone(1),Et.combo("Repertorio completo",1),Et.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Et.hard(5,48),Et.combo("Giro perfetto",3),Et.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Et.zone(12),Et.eff(60,10),Et.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Et.combo("Contrattacco",5),Et.rally(50),Et.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Et.zone(24),Et.hard(10,56),Et.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],og=n=>n/(Ot.length-1);function lg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Zr=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),cg=(n,e)=>{let t=Zr(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Ap=()=>({"#":0,"+":0,"-":0,"=":0}),Cp=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Uh[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Ap(),E:Ap(),D:Ap()},prev:null}),pl=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function hg(n,e){let t=pl(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=ox[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Ai[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Ai[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Ep&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=pl(n),i}function ug(n){n.kills++;let e=pl(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function dg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function pg(n){let e=["A","E","D"].reduce((c,h)=>c+Zr(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:sg[c],n:Zr(n,c),h:n.tot[c]["#"],pos:Zr(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Zr(n,c)):0,err:n.tot[c]["="],eff:cg(n,c)}))}}var Rp=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Dh=n=>n>=100?3:n>=30?2:n>=8?1:0,fg=[8,30,100],mg="vp-carriera",lx=()=>({cat:0,sel:0,goals:Ot.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function gg(){let n=lx();try{let e=JSON.parse(localStorage.getItem(mg)||"null");e?n={...n,...e,goals:Ot.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function Ua(n){try{localStorage.setItem(mg,JSON.stringify(n))}catch{}}function vg(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};Ot[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Dh(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Dh(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<Ot.length-1&&(n.cat++,n.sel=n.cat,t.promo=Ot[n.cat].name),Ua(n),t}var yn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var cx="MIA!";var yg="sites.smartlabdesign.it/mia",_e=n=>document.getElementById(n),ci=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Na=(n,e,t)=>Math.max(e,Math.min(t,n)),Ys={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},xg={"#":"g","+":"p","-":"m","=":"e"},fl=matchMedia("(pointer:coarse)").matches,_g='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',hx={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},ux=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],dx=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],ml=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"Sotto le stelle",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}].map(n=>n.id!=="palestra"&&ux.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),px=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),fx=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function Mg({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l}){let c=_e("aim"),h=c.getContext("2d"),u=Math.min(2,devicePixelRatio||1),d=null,f=0,m=0,v=0,p=null,g=0,x="",y=()=>{v=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),c.width=c.height=v*4*u,c.style.width=c.style.height=v*4+"px"};y(),addEventListener("resize",y);function b(W,oe,de,le,se=0){h.strokeStyle=de;for(let[me,fe]of se?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])h.globalAlpha=le*(me===1?1:fe*se),h.lineWidth=oe*me,h.beginPath(),h.arc(0,0,W,0,6.2832),h.stroke();h.globalAlpha=1}let R=0;function L(W,oe){h.setTransform(u,0,0,u,0,0),h.clearRect(0,0,v*4,v*4);let de=!1,le=v*.5;if(W){de=!0,c.style.transform=`translate(${W.x-v*2}px,${W.y-v*2}px)`,h.translate(v*2,v*2);let se=W.left,me=Math.abs(se)<=W.win,fe=me?1:se>0?Na(1-(se-W.win)/.34,0,1)**1.6*.75:0,Ie=!me&&se<0,gt=(V,lt,fn)=>Math.round(V+(lt-V)*fn),Ve=Ie?Ys["-"]:`rgb(${gt(255,61,fe)},255,${gt(255,160,fe)})`,ot=1+Math.max(0,se)*2.2-(se<0?Math.min(.12,-se):0);if(me){let V=1-Math.abs(se)/W.win*.45,lt=h.createRadialGradient(0,0,0,0,0,le*1.7);lt.addColorStop(0,"rgba(61,255,160,0)"),lt.addColorStop(.4,`rgba(61,255,160,${.05*V})`),lt.addColorStop(.6,`rgba(61,255,160,${.38*V})`),lt.addColorStop(1,"rgba(61,255,160,0)"),h.fillStyle=lt,h.beginPath(),h.arc(0,0,le*1.7,0,6.2832),h.fill()}b(le,me?5:2,me?Ys["#"]:"#fff",me?1:.62,me?1:.35),h.strokeStyle=me?Ys["#"]:"#fff",h.lineWidth=me?6:3,h.lineCap="round";let it=me?le*1.17:le*1.3-le*.1*fe;h.globalAlpha=me?1:.35+.5*fe;for(let V=0;V<4;V++){let lt=V*1.5708+.7854;h.beginPath(),h.arc(0,0,it,lt-.2,lt+.2),h.stroke()}h.globalAlpha=1,(ot>1.01||Ie)&&b(le*ot,2.5+4*fe,Ve,Na((.8-se)*5,0,1),.5+.5*fe),me&&(de="go")}if(p){p.t+=oe;let se=p.t/.42;se>=1?p=null:W||(c.style.transform=`translate(${p.x-v*2}px,${p.y-v*2}px)`,h.translate(v*2,v*2),de=!0,b(le*(1+.75*(1-(1-se)**3)),7*(1-se)+1,p.c,(1-se)**1.5,p.g))}c.style.opacity=de?1:0,R+=((de==="go"?1:0)-R)*(1-Math.exp(-oe*(de==="go"?40:7))),_e("edge").style.opacity=R*.85,document.body.classList.toggle("now",de==="go"),f!==m&&(f+=(m-f)*(1-Math.exp(-oe*11)),Math.abs(m-f)<3&&(f=m),_e("pts").textContent=ci(f)),g>0&&(g-=oe)<=0&&_e("judge").classList.remove("on")}let A=(W,oe)=>{W.classList.remove(oe),W.offsetWidth,W.classList.add(oe)};function T(){let W=pl(d);_e("mult").textContent="\xD7"+W,_e("mult").className=W>1?"up":"",_e("rally").textContent=d.rally,_e("left").innerHTML=[0,1,2].map(se=>`<i class="${se<d.balls?"":"off"}">${_g}</i>`).join(""),_e("left").setAttribute("aria-label",`Palloni rimasti: ${d.balls}`),_e("flow").style.setProperty("--k",d.zone?1:Math.min(1,d.hash/Ep));let oe=Ot[d.cat].goals,de=oe.findIndex((se,me)=>!n.goals[d.cat][me]&&se.v(d)<se.n),le=oe[de];_e("goal").hidden=!le,le&&(_e("gname").textContent=le.t,_e("gbar").style.transform=`scaleX(${Na(le.v(d)/le.n,0,1)})`)}function D(W){let oe=_e("strip"),de=document.createElement("b");for(de.className=xg[W[1]]+" in",de.textContent=W,oe.append(de);oe.children.length>(innerWidth<600?8:14);)oe.firstChild.remove()}let z=[],O={play(W){Ae(),d=W,f=m=0,_e("pts").textContent="0",_e("strip").innerHTML="",_e("rcat").textContent=Ot[W.cat].name,z=Ot[W.cat].goals.map((oe,de)=>!!n.goals[W.cat][de]),document.body.className="play"+(fl&&n.runs<3?" guide":""),O.clear(),T()},cue(W,oe=""){x!==W+oe&&(x=W+oe,_e("act").innerHTML=W?`${W}${oe?` <span>${oe}</span>`:""}`:"")},clear(){_e("judge").classList.remove("on"),g=0},say(W,oe,de,le=1.15){let se=_e("judge");se.style.setProperty("--c",Ys[W]||"#fff"),se.innerHTML=`<strong>${oe}</strong><small>${de}</small>`,A(se,"on"),g=le},touch(W,oe,de){de.skill==="A"&&document.body.classList.remove("guide"),T(),D(de.skill+de.grade),m=W.pts,A(_e("pts"),"hit");let le=de.skill==="A"?Ai[de.shot].name:{E:"Alzata",D:"Difesa"}[de.skill],se=de.clean?"pulita":de.grade==="#"?"perfetta":de.grade==="+"?de.early?"in anticipo":"in ritardo":de.early?"troppo presto":"troppo tardi",me=oe.zoneOn?"In trance":oe.tags.at(-1);O.say(de.grade,me&&!oe.zoneOn?me:`${le} ${de.grade}`,`+${ci(oe.pts)}${de.kmh?` \xB7 ${de.kmh} km/h`:""}${oe.same&&!me?" \xB7 colpo gi\xE0 letto":de.grade==="#"?de.clean?" \xB7 palla pulita":"":` \xB7 ${se}`}`,me?1.6:1.1),p={t:0,x:parseFloat(O.x||innerWidth/2),y:parseFloat(O.y||innerHeight/2),c:Ys[de.grade],g:de.grade==="#"?1:.4},oe.zoneOn&&(_e("zt").textContent="In trance",A(_e("zt"),"on")),document.body.classList.toggle("zone",!!W.zone),Ot[W.cat].goals.forEach((fe,Ie)=>{!z[Ie]&&fe.v(W)>=fe.n&&!fe.t.includes("%")&&(z[Ie]=!0,_e("toast").innerHTML=`<b>Obiettivo centrato</b> ${fe.t}`,A(_e("toast"),"on"))})},point(W,oe){T(),m=W.pts,A(_e("pts"),"hit"),O.say("#","Punto!",oe.back?`+${ci(oe.pts)} \xB7 pallone recuperato`:W.balls<3?`+${ci(oe.pts)} \xB7 ${oe.left===1?"ancora uno":"ancora "+oe.left} e recuperi un pallone`:`+${ci(oe.pts)}`,1.9)},tape(){O.say("-","Nastro!","la palla rallenta",.9)},miss(W){O.say("=",W,"")},ground(W){T(),document.body.classList.remove("zone");let oe=W.code.at(-1);D(oe),O.say("=",_e("judge").querySelector("strong")?.textContent||"Palla a terra",W.balls?`Palla a terra \xB7 ${W.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(W,oe){document.body.className="visit"+(fl?" tch":""),_e("spots").innerHTML=W.map((de,le)=>`<button data-i="${le}">${de}</button>`).join("")+'<button id="vout">Esci</button>',_e("vout").onclick=i,_e("spots").querySelectorAll("[data-i]").forEach(de=>de.onclick=()=>{oe(+de.dataset.i),de.blur()}),_e("vhelp").textContent=fl?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",_e("vname").textContent=ml.find(de=>de.id===n.place)?.name||""},at(W,oe){O.x=W,O.y=oe},marker:L,stick(W,oe){let de=_e("stick");if(de.style.opacity=W?1:0,!W)return;de.style.transform=`translate(${W[0]}px,${W[1]}px)`;let le=oe[0]-W[0],se=oe[1]-W[1],me=Math.max(1,Math.hypot(le,se)/44);de.firstElementChild.style.transform=`translate(${le/me}px,${se/me}px)`},end(W,oe){te(W,oe)},ready(){_e("go").disabled=!1,_e("go").textContent="Scendi in campo",O.intro()},fail(W){Ae(),_e("go").textContent=W},menu(W){document.body.className="menu",_e("resume").hidden=!W,_e("go").classList.toggle("ghost",W),_e("go").textContent=W?"Ricomincia":"Scendi in campo",$(),W||Y()}},k=null;_e("elogo").innerHTML=`<svg viewBox="${yn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${yn.word}"/><path fill="#3dffa0" d="${yn.mark+yn.ball}"/></svg>`;function te(W,oe){let de=pg(W);k={r:W,R:de},document.body.className="end";let le=n.bestRally-W.bestRally,se=Ot[W.cat].goals.map((fe,Ie)=>({g:fe,i:Ie,ok:n.goals[W.cat][Ie],v:fe.v(W)})),me=se.filter(fe=>!fe.ok).sort((fe,Ie)=>Ie.v/Ie.g.n-fe.v/fe.g.n)[0];_e("ehead").innerHTML=oe.promo?`Promosso in ${oe.promo}`:Rp(de.vote),_e("ehead").className=oe.promo?"promo":"",_e("evote").textContent=String(de.vote).replace(".",","),_e("ecat").textContent=[Ot[W.cat].name,Q(W)].filter(Boolean).join(" \xB7 "),_e("epts").innerHTML=`<b>${ci(W.pts)}</b> punti${oe.record?" <em>record</em>":""}`,_e("erally").innerHTML=`<b>${W.bestRally}</b> tocchi di fila${oe.rallyRecord?" <em>record</em>":""}`,_e("etop").innerHTML=`<b>${W.top}</b> km/h`,_e("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+de.rows.map(fe=>`<tr><th>${fe.name}</th><td>${fe.n}</td><td class="g">${fe.h}</td><td>${fe.err}</td><td>${fe.pos}</td><td>${fe.eff}</td></tr>`).join(""),_e("ecode").innerHTML=W.code.slice(-36).map(fe=>`<b class="${xg[fe[1]]}">${fe}</b>`).join(""),_e("egoals").innerHTML=se.map(fe=>`<li class="${fe.ok?"ok":""}"><span>${fe.g.t}</span><i>${fe.ok?"fatto":`${ci(Math.min(fe.v,fe.g.n))} su ${ci(fe.g.n)}`}</i></li>`).join(""),_e("enext").textContent=oe.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":oe.stars.length?`${Ai[oe.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:le>0&&le<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${le===1?"un tocco":le+" tocchi"}.`:me?`Per salire di categoria manca: ${me.g.t}.`:"",_e("ecard").hidden=!0,_e("share").textContent="Condividi il tabellino"}let Q=W=>[W.mode?Uh[W.mode].name:"",W.place!=="palestra"?ml.find(oe=>oe.id===W.place)?.name:""].filter(Boolean).join(" \xB7 "),j=()=>{let{r:W,R:oe}=k;return`${cx} ${Ot[W.cat].name}${Q(W)?", "+Q(W):""}, voto ${String(oe.vote).replace(".",",")}
${ci(W.pts)} punti, scambio di ${W.bestRally} tocchi
${W.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${yg}/`};function ee(){let{r:W,R:oe}=k,de=document.createElement("canvas");de.width=1080,de.height=1350;let le=de.getContext("2d"),se="italic 900 ",me='"Sofia Extra",sans-serif',fe='"Sofia Text",sans-serif',Ie=le.createLinearGradient(0,0,500,1350);Ie.addColorStop(0,"#23184f"),Ie.addColorStop(.45,"#0d0c18"),Ie.addColorStop(1,"#07080c"),le.fillStyle=Ie,le.fillRect(0,0,1080,1350);let gt=le.createRadialGradient(860,240,0,860,240,560);gt.addColorStop(0,"#6d4cff88"),gt.addColorStop(1,"#6d4cff00"),le.fillStyle=gt,le.fillRect(0,0,1080,900);let Ve=(it,V,lt,fn,_t="#fff",Zi="left")=>{le.font=fn,le.fillStyle=_t,le.textAlign=Zi,le.fillText(it,V,lt)};le.save(),le.translate(66,62),le.scale(.352,.352),le.translate(-yn.box[0],-yn.box[1]),le.fillStyle="#fff",le.fill(new Path2D(yn.word),"evenodd"),le.fillStyle="#3dffa0",le.fill(new Path2D(yn.mark+yn.ball)),le.restore(),Ve(Ot[W.cat].name,1008,398,"700 42px "+fe,"#b9a8ff","right"),Ve(String(oe.vote).replace(".",","),1008,250,se+"270px "+me,"#3dffa0","right"),Ve(Rp(oe.vote),1008,340,"700 42px "+fe,"#fff","right"),Ve(ci(W.pts),72,520,se+"190px "+me),Ve(`punti \xB7 scambio di ${W.bestRally} tocchi \xB7 ${W.top} km/h`,76,578,"700 42px "+fe,"#d9d6ea"),Q(W)&&Ve(Q(W),76,630,"700 36px "+fe,"#b9a8ff");let ot=690;["Tot","#","Err","Pos%","Eff%"].forEach((it,V)=>Ve(it,482+V*127,ot,"700 36px "+fe,"#a9a4c4","right"));for(let it of oe.rows)ot+=86,le.fillStyle="#ffffff14",le.fillRect(72,ot-62,936,74),Ve(it.name,92,ot-10,"700 46px "+fe),[it.n,it.h,it.err,it.pos,it.eff].forEach((V,lt)=>Ve(String(V),482+lt*127,ot-8,se+"60px "+me,lt===1?"#3dffa0":"#fff","right"));return ot=1040,W.code.slice(-24).forEach((it,V)=>Ve(it,72+V%12*79,ot+Math.floor(V/12)*78,se+"58px "+me,Ys[it[1]])),Ve("La prossima \xE8 tua?",72,1242,se+"84px "+me),Ve(yg,76,1300,"700 38px "+fe,"#b9a8ff"),de}_e("share").onclick=async()=>{let W=ee(),oe=await new Promise(se=>W.toBlob(se,"image/png")),de=new File([oe],"tabellino.png",{type:"image/png"});if(fl&&navigator.canShare?.({files:[de]}))try{await navigator.share({files:[de],text:j()});return}catch(se){if(se.name==="AbortError")return}let le=!1;try{await navigator.clipboard.writeText(j()),le=!0}catch{}_e("ecard").src=W.toDataURL("image/png"),_e("ecard").hidden=!1,_e("share").textContent=le?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",_e("ecard").scrollIntoView({block:"center",behavior:"smooth"})},_e("again").onclick=e,_e("tomenu").onclick=()=>O.menu(!1);let q=n.sel,Z=!1;function K(){let W=Ot[q],oe=q<=n.cat;_e("cgoals").innerHTML=W.goals.map((de,le)=>`<li class="${n.goals[q][le]?"ok":""}">${de.t}</li>`).join(""),_e("cnote").textContent=oe?q===n.cat?q<Ot.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${Ot[q+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${Ot[q-1].name}.`}function $(){q=n.sel,_e("cats").innerHTML=Ot.map((le,se)=>`<button data-c="${se}" aria-pressed="${se===q}" class="${se>n.cat?"lk":se<n.cat?"dn":""}">${le.name}</button>`).join(""),K(),_e("cats").querySelectorAll("button").forEach(le=>le.onclick=()=>{q=+le.dataset.c,q<=n.cat&&(n.sel=q,s()),_e("cats").querySelectorAll("button").forEach(se=>se.setAttribute("aria-pressed",se===le)),K()});let W=_e("cats").querySelector("[aria-pressed=true]");W&&(_e("cats").scrollLeft=W.offsetLeft-_e("cats").clientWidth/2+W.offsetWidth/2),_e("tour").hidden=!dx.includes(n.place);let oe={sc:n.place,bl:n.ball},de=(le,se)=>`<button class="card ${se}${oe[se]===le.id&&le.on?" on":""}" ${le.on?`data-id="${le.id}" aria-pressed="${oe[se]===le.id}"`:"disabled"}>${le.img?`<img src="${le.img}" alt="" loading="lazy">`:se==="sc"?fx(le.beach):`<span class="ph">${_g}</span>`}<div><b>${le.name}</b><small>${le.sub}${le.tag?`<br>${le.tag}`:""}</small></div>${le.on?"":"<em>In arrivo</em>"}</button>`;_e("scenes").innerHTML=ml.map(le=>de(le,"sc")).join(""),_e("balls").innerHTML=px.map(le=>de(le,"bl")).join(""),_e("modes").innerHTML=Uh.map((le,se)=>`<button data-id="${se}" aria-pressed="${n.mode===se}"><b>${le.name}${le.k>1?` <i>punti \xD7${String(le.k).replace(".",",")}</i>`:""}</b><small>${le.sub}</small></button>`).join("");for(let[le,se]of[["scenes","place"],["balls","ball"],["modes","mode"]])_e(le).querySelectorAll("[data-id]").forEach(me=>me.onclick=async()=>{if(Z||me.getAttribute("aria-pressed")==="true")return;Z=!0;let fe=_e("go"),Ie=fe.textContent,gt=_e("scenes").scrollLeft,Ve=_e("balls").scrollLeft;me.classList.add("ld"),fe.disabled=!0,fe.textContent="Preparo la sala\u2026",se==="ball"&&(fe.textContent="Gonfio il pallone\u2026"),se==="mode"&&(fe.textContent="Monto la rete\u2026");let ot=!0;await new Promise(it=>setTimeout(it,30));try{await o(se,se==="mode"?+me.dataset.id:me.dataset.id)}catch{ot=!1}Z=!1,fe.disabled=!1,fe.textContent=Ie,_e("resume").hidden||(_e("resume").hidden=!0,fe.classList.remove("ghost"),fe.textContent="Scendi in campo"),$(),_e("scenes").scrollLeft=gt,_e("balls").scrollLeft=Ve,ot||(fe.textContent="Non si carica, riprova")});_e("shots").innerHTML=Object.entries(Ai).map(([le,se])=>{let me=n.shots[le]||0,fe=Dh(me),Ie=fg[Math.min(2,fe)],gt=fe>=3?1:me/Ie;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${hx[le]}"/></svg><div><b>${se.name}</b><small>${fl?se.how:se.key}</small><span class="st" style="--p:${gt}">${fe>=3?`${me} #, padronanza completa`:`${me} su ${Ie} #`}<i>${"\u2605".repeat(fe)}${"\u2606".repeat(3-fe)}</i></span></div></div>`}).join(""),_e("tot").innerHTML=n.runs?`Record <b>${ci(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${ci(n.total)}</b>`:""}_e("tour").onclick=async()=>{if(Z)return;Z=!0;let W=_e("tour"),oe=W.textContent;W.disabled=!0,W.textContent="Apro le porte\u2026",await new Promise(de=>setTimeout(de,30));try{Ae(),await l()}catch(de){console.error(de),W.textContent="Non si carica, riprova",W.disabled=!1,Z=!1;return}W.textContent=oe,W.disabled=!1,Z=!1},_e("go").onclick=e,_e("resume").onclick=t,_e("esc").onclick=i,_e("vol").value=n.vol,_e("vol").oninput=W=>r(+W.target.value);for(let[W,oe]of Object.entries(a))_e(W).onclick=de=>{de.currentTarget.textContent=oe()};let[G,J]=yn.c;_e("logo").innerHTML=`<svg viewBox="${yn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${yn.word}"/><g clip-path="url(#lc)"><path d="${yn.cut}"/></g><path d="${yn.leg}"/></g><path class="x" d="${yn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${yn.ball}"/></svg>`;let ie=_e("logo"),he=ie.querySelector(".w"),re=ie.querySelector("rect"),w=he.children[1],E=he.children[2],B=ie.querySelector(".x"),M=ie.querySelector("circle"),_=ie.querySelector(".b"),C=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[G,J]],S=.72,P=W=>{let oe=Na(W,0,.99999)*(C.length-1),de=Math.floor(oe),le=oe-de,se=me=>C[Na(me,0,C.length-1)];return[0,1].map(me=>{let fe=se(de-1)[me],Ie=se(de)[me],gt=se(de+1)[me],Ve=se(de+2)[me];return .5*(2*Ie+(gt-fe)*le+(2*fe-5*Ie+4*gt-Ve)*le*le+(3*Ie-fe-3*gt+Ve)*le*le*le)})};function N(W){let oe=W<S,de=Na(W/S,0,1),le=1/(1+11*(1-de)),se=((le-1/12)/(11/12))**.62,[me,fe]=oe?P(se):[G,J],Ie=W-S,gt=(fn,_t)=>oe?0:Math.exp(-Ie*_t)*Math.sin(Ie*fn),Ve=58*gt(19,5.6),ot=oe?0:.15*Math.exp(-Ie*7)*Math.cos(Ie*19),it=gt(23,6.5);_.setAttribute("transform",`translate(${me+.31*Ve} ${fe+.95*Ve}) rotate(70) scale(${le*(1-ot)} ${le*(1+ot*.7)}) rotate(${-70+(oe?-560*(1-se):0)}) translate(${-G} ${-J})`),M.setAttribute("transform",`translate(${me} ${fe}) scale(${le})`),M.style.display=oe?"":"none",E.style.display=oe?"":"none",re.setAttribute("x",oe?me:1600),w.style.display=oe?"":"none",he.setAttribute("transform",`translate(${22*it} ${15*it})`);let V=Na(Ie/.13,0,1),lt=(1-V)**2;return B.style.opacity=oe?0:Math.min(1,V*4),B.setAttribute("transform",`translate(${70*lt+.31*Ve*.35} ${-250*lt+.95*Ve*.35})`),W<S+1.15}let H=matchMedia("(prefers-reduced-motion: reduce)").matches,U=0;function Y(W=.26){let oe=++U;return new Promise(de=>{if(H){N(9),de();return}let le=-W,se=0;N(0);let me=fe=>{if(oe!==U){de();return}le+=se?Math.min(1/30,(fe-se)/1e3):0,se=fe,N(Math.max(0,le))?requestAnimationFrame(me):(N(9),de())};requestAnimationFrame(me)})}let X=_e("intro"),ne=X.firstElementChild,ve=ie.firstElementChild,ye=!0;ne.append(ve),N(0),O.busy=!1;let be=()=>new Promise(requestAnimationFrame),Me=W=>new Promise(oe=>setTimeout(oe,W));function Ae(){ye&&(ye=!1,O.busy=!1,U++,N(9),ie.append(ve),X.remove())}O.intro=async()=>{let W=0,oe=performance.now(),de=oe;for(;W<4&&oe-de<4e3;){let me=await be();W=me-oe<70?W+1:0,oe=me}if(!ye||(X.classList.add("on"),O.busy=!0,await Y(.35),!ye)||(await Me(H?500:380),!ye))return;let le=ne.getBoundingClientRect(),se=ie.getBoundingClientRect();X.classList.add("up"),H||await ne.animate([{transform:"none"},{transform:`translate(${se.left-le.left}px,${se.top-le.top}px) scale(${se.width/le.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),Ae()};for(let W of["pointerdown","keydown"])addEventListener(W,oe=>{ye&&X.classList.contains("on")&&(oe.stopImmediatePropagation(),oe.preventDefault(),Ae())},!0);let Ce=0;_e("logo").addEventListener("pointerdown",()=>{Ce=setTimeout(()=>{n.cat=Ot.length-1,s(),$()},3e3)});for(let W of["pointerup","pointerleave","pointercancel"])_e("logo").addEventListener(W,()=>clearTimeout(Ce));return O.logoAt=N,$(),O}async function bg(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(x=>setTimeout(x,g)),a=g=>g.sort((x,y)=>x-y)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let x=performance.now();for(let y=0;y<4;y++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-x)/4},f=async g=>{let x=[],y=[],b=+location.hash.split("=")[1]||6;for(let R=0;R<(b<6?1:4);R++)for(let L of R&1?[1,0]:[0,1]){n.relief(L),d(g);for(let A=0;A<b;A++)(L?y:x).push(d(g));await r(0)}return[a(x),a(y)]},m=g=>g.toFixed(2).padStart(6),v=[],p=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,x]of e){o.textContent=x+"\u2026",await r(30),await n.play(g);let y=await f(n.playStep);n.stop(),await n.visit(g);let b=await f(n.visitStep);n.leave(),v.push(x.slice(0,18).padEnd(19)+m(y[0])+m(y[1]).padStart(10)+m(b[0]).padStart(8)+m(b[1]).padStart(10)),l.textContent=p()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message}window.misura=l.textContent}var mx=n=>document.getElementById(n),Ge=(n=0,e=0,t=0)=>new I(n,e,t),Xa=9.81,Al=1.78,gx=1.66,Wn=7.5,Mn=new Mh({antialias:!0,powerPreference:"high-performance"});Mn.outputColorSpace=Vt;Mn.toneMapping=rh;Mn.toneMappingExposure=1.05;Mn.shadowMap.enabled=!0;Mn.shadowMap.type=jc;document.body.prepend(Mn.domElement);var xt=new kr;xt.background=new De("#3a4048");xt.fog=new Io("#a9a59c",20,90);var zt=new nn(70,1,.03,160);zt.position.set(0,gx,0);zt.rotation.order="YXZ";xt.add(zt);var Li=!0,Ue=W0(Mn,xt,zt),ro=()=>Ue.resize(Li),Xi=n=>Ue.render(n);addEventListener("resize",ro);ro();var eu=n=>(n.layers.enable(1),xt.add(n),n);function Dl(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Do(r);return i&&(a.colorSpace=Vt),a.anisotropy=8,a}var Sg=7,Mr=()=>(Sg=Sg*16807%2147483647)/2147483647;{let n=new kr;n.background=new De("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new Oe(new Nt(a,s),new $n({color:new De(l).multiplyScalar(o),side:At}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),xt.environment=new Ca(Mn).fromScene(n,.03).texture,xt.environmentIntensity=.62}eu(new Xo("#dfe8ff","#6b4a30",.75));var qn=new _a("#fff3e2",2.3);qn.position.set(-3.5,9,-1);qn.target.position.set(0,0,-3.6);qn.castShadow=!0;qn.shadow.mapSize.set(2048,2048);qn.shadow.bias=-4e-4;qn.shadow.normalBias=.02;Object.assign(qn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});qn.shadow.radius=4;eu(qn);xt.add(qn.target);var jh=new _a("#ffdcae",1.5);jh.position.set(-9,8,-10);eu(jh);var Ul=new _a("#fff4e6",1.25);Ul.position.set(2,4,6);Ul.target.position.set(0,1,-6);eu(Ul);xt.add(Ul.target);var tu=new Qt;xt.add(tu);var Qp=j0(tu,Dl,Mr),wr=K0(xt,Dl),$i=X0(xt,Dl),kt=Q0(xt,wr.pano),Nh={};function Wg(n){if(Nh[n])return Nh[n];let e=[];xt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==xt;)s=s.parent;s!==tu&&s!==wr.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new bs(256,{type:En}),i=new Ms(.1,120,t);i.position.set(0,1.7,-3.5),xt.add(i),i.update(Mn,xt),xt.remove(i);let r=new Ca(Mn);Nh[n]=r.fromCubemap(t.texture).texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Nh[n]}var Oa="palestra";async function El(n){let e=J0[n]?n:null,t=e?await wr.load(e,Mn):null;Oa=e||"palestra",tu.visible=!e,wr.group.visible=!!e,Ue.place(t),$i.black=e==="fiume",qn.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),qn.color.set(e==="arena"?"#f3f5ff":e?"#fff8ee":"#fff3e2"),qn.intensity=e?1.75:2.3,jh.intensity=e?1.15:1.5,jh.color.set(e?"#fff0dc":"#ffdcae"),Ul.intensity=e?.95:1.25,xt.environment=Wg(Oa),xt.environmentIntensity=e?1.1:1.25;{let i=t?.box;Ft.space=i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null}}xt.environment=Wg("palestra");xt.environmentIntensity=1.25;var qg=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Jt=.105,Te=new Oe(new zi(Jt,24,16),new pt({color:"#e8a623",roughness:.46})),Lp=null;async function Yh(n="v200w"){if(n===Lp)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=22`).then(f=>{if(!f.ok)throw new Error("pallone");return f.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(f,m)=>new m(e.slice(r+i[f][0],r+i[f][0]+i[f][1])),s=async(f,m)=>{let v=new Gt(await createImageBitmap(new Blob([a(f,Uint8Array)],{type:"image/webp"})));return v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=Vt),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new tt;h.setAttribute("position",new je(a("pos",Float32Array),3)),h.setAttribute("normal",new je(a("nor",Float32Array),3)),h.setAttribute("uv",new je(a("uv",Float32Array),2)),h.setIndex(new je(a("idx",Uint16Array),1));let u=Lp&&[Te.geometry,Te.material];Lp=n,Te.geometry=h,Te.material=qg(new pt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new pe(1.5,-1.5):new pe(1,-1),roughness:1,envMapIntensity:1}));let d=new tt;d.setAttribute("position",new je(a("gp",Float32Array),3)),d.setAttribute("color",new je(a("gc",Float32Array),3)),d.setIndex(new je(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let f of $h)f.geometry=d,f.material.map=null,f.material.color.set("#fff"),f.material.vertexColors=!0,f.material.roughness=.6,f.material.needsUpdate=!0;if(u){u[0].dispose();for(let f of["map","normalMap","roughnessMap"])u[1][f]?.dispose();u[1].dispose()}}Te.castShadow=!0;xt.add(Te);var ia={v:0,dir:Ge(0,0,1)},wg=new we,Pp=new we,Tg=new Ye;Te.matrixAutoUpdate=!1;function Xg(){if(Te.updateMatrix(),ia.v>.004){Tg.setFromUnitVectors(Ge(0,0,1),ia.dir);let n=ia.v;Pp.makeRotationFromQuaternion(Tg),wg.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Pp).multiply(Pp.clone().invert());let e=Te.position.clone();Te.matrix.setPosition(0,0,0).premultiply(wg).setPosition(e.x,e.y,e.z)}}var vx=new zi(Jt,22,14),$h=Array.from({length:16},(n,e)=>{let t=new Oe(vx,Te.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,xt.add(t),t}),kh=Ge();function yx(n){let e=Li&&n>9.5&&ze==="play"&&tn<=0&&Qn<=0;$h.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/$h.length;t.position.copy(Te.position).addScaledVector(kh,-r*Math.min(.046-.016*br,yt)),t.quaternion.copy(Te.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*br)*Math.min(1,(n-9.5)/3)})}var Cl=new Oe(new Nt(.5,.5),new $n({map:Dl(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Cl.rotation.x=-Math.PI/2;xt.add(Cl);var Wa=new Qt;Wa.position.set(0,0,-Wn);xt.add(Wa);var bt=null,at=null,qa=new Qt;qa.rotation.y=Math.PI;xt.add(qa);async function xx(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new xa,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=22").then(kl),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=Vt,l.anisotropy=8;bt=new al(Wa,t,Al),Wa.updateMatrixWorld(!0),at=new al(qa,t,Al,{lu:Va,lf:Zh,half:.18}),qa.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new pt({map:r,roughness:.62}),"skin"),s(new pt({map:a,roughness:.82,side:At}),"cloth"),s(new pt({map:a,roughness:.76,side:At}),"cloth"),new pt({color:"#ecebe6",roughness:.5}),new pt({color:"#131c3c",roughness:.9})];o.forEach(qg),t.groups.forEach((l,c)=>{let h=new tt,u=l.count,d=(R,L)=>new je(new Float32Array(i,l[R],u*L),L);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new je(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new je(new Uint32Array(i,l.idx,l.ni),1));let f=new ur(h,o[c]);f.bind(bt.skeleton,new we),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,bt.root.add(f);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,p=v?l.ni:u,g=[],x=R=>{let L=m[R*4];return L>=3&&L<=13};for(let R=0;R<p;R+=3){let L=v?v[R]:R,A=v?v[R+1]:R+1,T=v?v[R+2]:R+2;!x(L)&&!x(A)&&!x(T)&&g.push(L,A,T)}let y=h.clone();y.setIndex(g);let b=new ur(y,o[c]);b.bind(at.skeleton,new we),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,at.root.add(b),b.material=o[c].clone(),b.material.colorWrite=b.material.depthWrite=!1})}var nu=new Qt;xt.add(nu);var Ag=Ge(0,1,0),_x=Ge(1,0,0),Va=.296,Zh=.258,Fh=new Ye,ao=[];function Mx(n){let i=.636-(Va+Zh),r=s=>s>=.636?s-i:s>=.334?Va+(s-.334)*Zh/(.636-.334):s*Va/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function bx(){let n=Mx(await N0(new URL("./arm/",location.href).href)),e=Dl(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Mr()*i,o=r*(.25+Mr()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+Mr()*.7})`,t.lineWidth=1+Mr()*3.2;let c=l*2.1-26,h=50+Mr()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Mr()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Mr()*i,Mr()*r,1,3)},!0);for(let t of[-1,1]){let i=new un,r=new un,a=new un;i.add(r),r.position.y=Va,r.add(a),a.position.y=Zh;let s={vmA:{value:new pe},vmP:{value:new I(1,.5,1)},vmR:{value:new Fe},vmE:{value:Ge()},vmS:{value:Ge()},vmC:{value:.72}},o=Ue.viewmodel(B0(n),s),l=new ur(z0(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,nu.add(l),l.add(i);let c=F0(a),h=O0(n,t,i,r,a,l,c),u=Sx(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,x])=>new pe(x,g)),f=new ga(d,48),m=f.attributes.position;for(let g=0;g<m.count;g++){let x=m.getX(g),y=m.getY(g),b=m.getZ(g),R=Math.atan2(b,x),L=1+.03*Math.sin(5*R+y*38)*mt(y,-.03,.12)+.018*Math.sin(9*R-y*60)*mt(y,-.02,.1);m.setXYZ(g,x*L,y,b*L*.96)}f.computeVertexNormals();let v=Ue.viewmodel(new pt({map:e,roughness:.82,side:At}),s,!0),p=new Oe(f,v);p.layers.enable(1),p.frustumCulled=!1,p.castShadow=!0,i.add(p),ao.push({sign:t,meshes:[l,p],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:Ge(),elbow:Ge(),wrist:Ge(),tip:Ge()})}Ue.rig=ao}function mt(n,e,t){return Pt.smoothstep(n,e,t)}function Sx(n,e,t){let i=n.skeleton,r=i.bones.length,a=new un,s=[0,1,2].map(()=>new un);a.position.y=Va,e.add(a);for(let p of s)t.add(p);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(p=>p.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,f=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let p=0;p<u.count;p++){let g=u.getY(p);if(g>=m[3]){for(let T=0;T<4;T++)d.getComponent(p,T)===1&&d.setComponent(p,T,r+3);continue}let x=(g-Va)/.085,y=mt(-x,0,1),b=mt(x,0,1),R=0;for(;R<2&&g>m[R+1];)R++;let L=mt(g,m[R],m[R+1]),A=[[0,y],[r,1-y-b],[v[R],b*(1-L)],[v[R+1],b*L]];d.setXYZW(p,...A.map(T=>T[0])),f.setXYZW(p,...A.map(T=>T[1]))}return n.bind(new Ni(l,c),new we),{mid:a,tw:s}}var Nl=new Oe(new zi(.115,20,14),new $n({colorWrite:!1,depthWrite:!1}));Nl.castShadow=!0;Nl.scale.set(.85,1.15,1);xt.add(Nl);var Sl=0,Ei=Ge(),ti=n=>n.set(-n.x,n.y,-n.z);function wx(n,e){let t=new rn().setFromQuaternion(n.W[2],"YXZ");return ti(e.set(0,(.094-.034*Sl)*Al,(.07+.034*Sl)*Al).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Fa=Ge(),$s=Ge(),Zs=Ge(),zh=Ge(),Eg=Ge(),gl=Ge(),Jr=Ge(),xr=Ge(),vl=new Ye,Cg=new Ye,Rg=new we,Ip=new Ye,Bh=new Ye,Tx=Ge();function Ax(){let n=at.side.L.arm,e=at.side.R.arm;for(let t of ao){let i=t.sign<0?n:e;Zs.copy(i.shoulder),Fa.copy(i.elbow),$s.copy(i.wrist),i.jolt&&(Fa.y+=i.jolt*.55,$s.y+=i.jolt),ti(Zs),ti(Fa),ti($s),Zs.y+=zn,Fa.y+=zn,$s.y+=zn,t.shoulder.copy(Zs),t.elbow.copy(Fa),t.wrist.copy($s),t.tip.copy(i.wrist).addScaledVector(i.g,.15),ti(t.tip),t.tip.y+=zn,Jr.copy(i.g),xr.copy(i.n).negate(),ti(Jr),ti(xr),xr.addScaledVector(Jr,-xr.dot(Jr)).normalize(),gl.crossVectors(Jr,xr),vl.setFromRotationMatrix(Rg.makeBasis(gl,Jr,xr)),zh.subVectors($s,Fa).normalize(),Eg.subVectors(Fa,Zs).normalize(),Jr.copy(Ag).applyQuaternion(vl),Cg.setFromUnitVectors(Jr,zh).multiply(vl),t.arc.update(zh,vl),xr.copy(i.h),ti(xr);let r=(s,o)=>(gl.crossVectors(xr,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(Rg.makeBasis(gl,s,Tx.crossVectors(gl,s))));r(Eg,Ip),r(zh,Bh),t.clavicle.position.copy(Zs),t.clavicle.quaternion.copy(Ip),t.hinge.quaternion.copy(Ip).invert().multiply(Bh),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Fh.copy(Bh).invert().multiply(Cg);let a=2*Math.atan2(Fh.y,Fh.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(Ag,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Bh).invert().multiply(vl);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Fh.setFromAxisAngle(_x,-o*(c?1:.55))))}}}var ut=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],Vp=1,Gp=0,Vh=.07,ze="menu",st=0,yt=0,nt=1.5,ln=Ge(),en=Ge(),Mt=Ge(),xn=!1,so=0,ef=0;var Rl=0,ka=0,ea=0,Ex=0,Dp=0,Up=0,tn=0,On=0,Bn=0,ii=0,ni=0,Qn=0,Ml=0,Hp=0,Tr=0,jg=0,Gh=0,Wp=0,za=9,Yg=Ge(),$g=Ge(),ta=null,Ci=null,qp=0,Wt={act:"set",t:9,id:"h0"},ft={act:"dig",t:9,id:"m0"},Hh=()=>at.mover,St=gg(),Ct=Cp(St.sel),Wi="drive",ji="drive",iu=1,Ll=1,br=0,Xp=0,to=null,no=null,Ar=!1,bn=Ge(0,-Xa,0),tf=()=>og(Ct.cat),Cx=()=>Pt.lerp(1.3,.72,tf()),jp=()=>Math.min(1,Ct.rally/45),Rx=(n,e)=>e?(n==="set"?.2:.13)*Pt.lerp(1,.78,Math.max(tf(),jp()*.7))*(1-.38*Math.min(1,Ct.rally/80)):(n==="set"?.078:.058)*Cx()*(1-.28*jp()),ei=.415,Pl=.5*Xa*ei*ei,Lg=n=>Math.abs(n)<ei?Pl*(1-(n/ei)**2):0,Zg=0,zn=0,Kr=0,ui=null,Yi=null,Zt=0,Pg=(n,e,t)=>Zt?Math.max(n.act==="spike"?Lg(n.t):0,e==="spike"&&t<ei?Lg(t):0):0,Ig=(n,e,t,i)=>{if(!Zt)return n;let r=t==="spike"?mt(i,ei+.42,ei+.16)*mt(i,ei-.1,ei+.1):0,a=e.act==="spike"?mt(e.t,ei-.04,ei+.07)*mt(e.t,ei+.42,ei+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Jg=()=>{if(Zt<2||Te.position.z>Ia)return!1;let n=zt.position,e=(Ia-n.z)/(Te.position.z-n.z);return n.y+(Te.position.y-n.y)*e<Ws},ru=()=>{let n=(Ia-ln.z)/Mt.z;return n>0&&n<nt?{k:n,h:ln.y+Mt.y*n+.5*bn.y*n*n-Ws-Jt}:null},io=(n,e)=>Rx(n,e)*(Zt>1&&n==="dig"?1.35:1);function Jh(n,e){let t=ru();if(!t||!e&&t.h>=n)return;let i=n-t.h;bn.y-=2*i/(t.k*(nt-t.k)),Mt.copy(en).sub(ln).divideScalar(nt).addScaledVector(bn,-.5*nt)}function nf(n,e){n.act=e,n.t=0,n.id="c"+ ++qp,Px(n===ft?"me":"him")}var qi=(n,e)=>n+Math.random()*(e-n),_n=Pt.clamp,Lx={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Kg=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],rf=Kg[0],Ri={me:[0,0],him:[0,0]},Pn=[0,0],Wh=9;function Px(n){let[e,t,i]=rf[n],r=Ri[n];if(!(n==="me"&&Wh<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=qi(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Kh=()=>{let n=Math.max(3,Wn-Bn-ni);bt.faceT=Math.atan2(-ii-On,n),at.faceT=Math.atan2(-On-ii,n)};function Ix(n){Wh+=n;let e=ze==="play"&&ut[st].who==="me",t=ze==="play"&&ut[st].who==="him",i=1-Math.exp(-n*4.5);if(Pn[0]||Pn[1]){Wh=0;let[r,a,s]=rf.me,o=Ri.me;o[0]=_n(o[0]-Pn[0]*2.1*n,-r,r),o[1]=_n(o[1]+Pn[1]*2.1*n,a,s)}!e&&(ft.t>(Zt&&ft.act==="spike"?.46:.28)||Wh<.1)&&(ii+=(Ri.me[0]-ii)*i,ni+=(Ri.me[1]-ni)*i),!t&&Wt.t>(Zt&&Wt.act==="spike"?.46:.28)&&ze==="play"&&(On+=(Ri.him[0]-On)*i,Bn+=(Ri.him[1]-Bn)*i),Kh()}function Oh(n,e,t,i){let[r,a,s]=Lx[n];return[e+qi(-r,r)*i,t+qi(a,s)*i]}function Qg(n,e,t=1){st=n,yt=0,xn=!1,kn=null,ui=null;let i=ut[n],r=Math.min(1,so/18),a=.7+.3*r;nt=Pt.lerp(i.T,i.min,r)*t,ln.copy(e);let s=i.act==="dig"?i.who==="him"?Wi:ji:null,o=s&&Ai[s],l=s==="cut"?i.who==="him"?iu:Ll:0;if(i.who==="me"?(o&&(ni=_n(ni+o.near,-1.6,1.7),ii=_n(ii+l*.62,-2.2,2.2)),[ii,ni]=i.act==="dig"?Oh("dig",ii,ni,a):Oh(i.act,...Ri.me,a),Zt&&(i.act==="spike"?(ni=qi(1.95,2.2),ii*=.75):i.act==="set"&&(ni+=.45)),Kh(),Ci={act:i.act,p:at.predict(i.act,ii,ni,Jt),r:Jt},en.copy(ti(Ci.p.clone())),Zt&&i.act==="spike"&&(en.y+=Pl)):([On,Bn]=i.act==="dig"?Oh("dig",On,Bn,a):Oh(i.act,...Ri.him,a),o&&(On=_n(On+(l?l*.95:Rl*.55),-2.4,2.4),Bn=_n(Bn+o.near,-1.8,1.8),Rl=0),Zt&&(i.act==="spike"?(Bn=qi(1.8,2.1),On*=.75):i.act==="set"&&(Bn+=.45)),Kh(),en.copy(bt.predict(i.act,On,Bn,Jt)),ta={act:i.act,p:en.clone(),r:Jt},en.z-=Wn,Zt&&i.act==="spike"&&(en.y+=Pl),Yi&&en.set(_n(On+Yi.s*qi(1,1.5),-4.2,4.2),Jt,Math.min(-8.2,-Wn+Bn-qi(.1,.9)))),i.act==="dig"&&(nt*=_n(Math.hypot(en.x-ln.x,en.z-ln.z)/6.4,.85,1.3)*(i.who==="me"?Pt.lerp(1.12,.84,tf())*(1-.1*jp()):1)/(o.speed||1)),i.act==="dig"&&i.who==="him"&&Gp&&(nt=Math.hypot(en.x-ln.x,en.z-ln.z)/(Gp*(o.speed||1))),o?.time&&(nt=o.time*qi(.96,1.06)),bn.set(0,-Xa,0),o?(bn.y*=1+o.dip,bn.x=l*o.side,wl=o.spin,bl.set(-Math.sign(ln.z-en.z||1),0,0),l&&bl.set(bl.x*.55,-l*Math.sign(ln.z-en.z||1),0).normalize()):bl.set(1,.2,0).normalize(),Mt.copy(en).sub(ln).divideScalar(nt).addScaledVector(bn,-.5*nt),Zt&&i.act==="dig"&&i.who==="me"&&(Jh(.05),Ct.cat>1&&Math.random()<.05)){Jh(-.02,!0);let c=ru();c&&(ui={k:c.k,kind:"tape",his:!0})}jg=Tr,Tr=Math.round(Mt.length()*3.6),i.who==="me"&&i.act==="dig"&&!o.time&&pn.rush(nt),i.who==="him"&&i.act==="spike"&&(ji=lg(Ot[Ct.cat].pool),Ll=Math.random()<.5?-1:1),Rt.cue(i.who==="me"?i.label:"",i.who==="me"&&o&&ji!=="drive"&&Ct.cat<4&&Zt<2?Ai[ji].name:"")}function Dg(n){let e=nt-yt+(tn>0?tn:0),t=st;for(;ut[t].who!==n;)t=(t+1)%6,e+=Pt.lerp(ut[t].T,ut[t].min,Math.min(1,so/18));return[ut[t].act,e]}function ev(n,e,t){if(n!=="set"){Qg((st+1)%6,Te.position.clone(),t),ia.v=n==="spike"?.24:.13,ia.dir.copy(Mt).normalize();return}tn=Vh,Vp=t,Yg.copy(Te.position),$g.copy(Te.position).add(Ge(0,.085,e==="me"?-.045:.045))}function tv(n,e){return e.copy(ln).addScaledVector(Mt,n).addScaledVector(bn,.5*n*n)}function Dx(){Zt=St.mode,$i.mode=Zt,rf=Kg[Zt?1:0],at.run=bt.run=Zt>0,Yi=ui=null,so=0,Ct=Cp(St.sel,Zt,Oa),Rt.play(Ct),Ri.me=[0,Zt?-.4:0],Ri.him=[0,Zt?-.4:0],ii=ni=0,ze="dead",ea=.45,nv()}var Ba=Ge();function nv(){st=5,yt=0,nt=1,tn=0,xn=!1,[On,Bn]=Ri.him,Kh(),ta={act:"set",p:bt.predict("set",On,Bn,Jt),r:Jt},Ba.copy(ta.p),Ba.z-=Wn,bt.mover.cut(Wt.act,Wt.t,"set",1),Rt.cue("")}var Ux=.8,kn=null,Il=!1,Ga=0,na=0,af=()=>{if(ze==="play"&&ut[st].who==="me"&&ut[st].act!=="spike"){of(.5);return}Il=!0,Ga=0},au=()=>{Il=!1,Ga=0};function sf(){if(!Il)return;let n=Ga;if(au(),ut[st].act==="spike"){let e=Wx();of(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function of(n=.65,e="drive",t=1){if(ze!=="play"||xn||kn||tn>0)return;let i=ut[st];if(i.who!=="me")return;let r=yt-nt;if(r<-.45)return;let a=Math.abs(r)<=io(i.act,1);if(Wi=e,iu=t,!a){xn=!0,Rt.miss(r<0?"Troppo presto":"Troppo tardi"),pn.swing(),Mt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),ln.copy(Te.position),lf();return}if(r<-.01){kn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}iv(n,r)}function iv(n,e){let t=ut[st],i=Math.abs(e),r=io(t.act,0),a=i<=r,s=a?"#":i<=r+(io(t.act,1)-r)*.6?"+":"-",o=Ox(),l=Ai[Wi];xn=!0,kn=null,Ex=a?1:0,so++,Ci={act:t.act,p:ti(Te.position.clone()),r:Jt},Ci.p.y-=zn,nf(ft,t.act),Hh().cut(ft.act,0,ut[(st+2)%6].act,2),Hh().off.fill(0,19),t.act!=="spike"&&Hh().off.fill(0,9),Xh=1,at.snap=!0,to=t.act==="spike"?Wi:null,pn.hit(to==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?_n(Tr/60,.3,1):to==="tip"?.3:to==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Yi=Zt&&t.act==="spike"&&a&&(["drive","topspin"].includes(Wi)&&n>=.9&&c||Wi==="cut"&&n>=.6&&c||l.time&&Ct.fast&&["drive","topspin"].includes(Ct.last.at(-2)))?{s:Wi==="cut"?Bx():Math.random()<.5?-1:1}:null,ev(t.act,"me",t.act==="spike"?(Gp=Pt.lerp(8.2,18.2,n)*(a?1:.93),1):Pt.lerp(.84,1.26,n)),Zt&&t.act==="spike"){let d=ru();if(d){let f=Zg=d.h+(a?.12:-.04-.24*_n((i-r)/(io(t.act,1)-r),0,1));f<-.13&&!Yi?ui={k:d.k,kind:"net"}:f<0&&!Yi?(Jh(-.02,!0),ui={k:d.k,kind:"tape"}):Jh(.03)}}if(t.act==="spike"){let d=l.time?0:n;Ng(l.time?.16:Pt.lerp(.32,1.15,d)*(a?1:.8),"spike",mt(d,.22,1)*(a?1:.85))}else t.act==="dig"?Ng((a?1:.78)*Pt.lerp(.6,1.05,n)*_n(o/42,.8,1.15),"dig",.8*mt(o,38,64)):(qt.y.v+=.22,qt.pitch.v+=.35);if(ui?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act],u=hg(Ct,{skill:h,grade:s,clean:c,shot:Wi,p:n,kmh:Tr,caught:o,his:ji});ef=Ct.pts,a&&pn.note(Ct.hash-1),u.zoneOn&&(Ft.zone=!0,Xp=0),u.zoneOff&&(Ft.zone=!1),Rt.touch(Ct,u,{skill:h,grade:s,clean:c,shot:Wi,kmh:t.act==="spike"?Tr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var qh=[{x:0,v:0},{x:0,v:0}],_r=new pe,Ug=Ge(),Yp=Ge(),Np=Ge(),rv=Ge(),av=0,Qr=0,sv=!1,$p=9;function Ng(n,e,t=0){let i=e==="spike";Qn=(i?.085:.075)*n,Gh=(i?.2:.17)*n,Hp=(i?1.75:1.35)*n,Ml=(i?1.9:1.1)*n,Wp=(i?1:.8)*n,za=0,Yp.copy(Te.position),rv.copy(Mt),$p=0,sv=i,Qr=t,av=i?t**2.4:.45*t**2,ia.v=(i?.4:.34)*n,i?(qt.pitch.v-=6.4*n,qt.roll.v+=3.2*n,qt.yaw.v+=2.9*n,qt.y.v-=1.3*n,qt.z.v-=1.8*n,qh[1].v+=5*n):(qt.y.v-=2.9*n,qt.pitch.v-=4.2*n,qt.roll.v+=qi(-1.6,1.6),qt.z.v+=2.1*n,qh[0].v-=6.5*n,qh[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function lf(n){Yi=ui=null,ze="dead",ea=-.75,tn=0,so=0,bn.set(0,-Xa,0),Ft.zone=!1;let e=dg(Ct,n||{spike:"A",set:"E",dig:"D"}[ut[st].act]);Rt.cue(""),Rt.ground(Ct),e||(cf=!0)}function Nx(){Yi=null,ze="dead",ea=-.95,tn=0,Mt.addScaledVector(bn,yt),Mt.y=-Mt.y*.55,Mt.x*=.7,Mt.z*=.7,bn.set(0,-Xa,0),pn.bounce(1),pn.crowd(1);let n=ug(Ct);ef=Ct.pts,Rt.cue(""),Rt.point(Ct,n)}function Fx(){let n=ui;if(ui=null,tv(n.k,Te.position),n.kind==="net"){Mt.set(Mt.x*.1,-.4,(Te.position.z>Ia,1*.55)),Te.position.z=Ia+Jt*1.1,Te.position.y=Math.min(Te.position.y,Ws-.12),$i.hit(Te.position,.34),pn.net(1),Rt.miss("In rete"),lf("A");return}$i.hit(Te.position,.13),pn.net(.45),Rt.tape(),ln.copy(Te.position),ln.y=Math.max(ln.y,Ws+Jt),yt=0,nt=qi(.72,.86),bn.set(0,-Xa,0),Mt.copy(en).sub(ln).divideScalar(nt).addScaledVector(bn,-.5*nt),wl*=.3,Tr=Math.round(Mt.length()*3.6)}var cf=!1;function zx(){cf=!1,ze="over",Ft.zone=!1,Ft.live=!1;let n=vg(St,Ct);Rt.end(Ct,n),n.promo&&pn.fanfare()}var Bx=()=>iu,Ox=()=>ut[st].act==="dig"?Tr:jg;function Fg(){let n=ut[st];nf(Wt,n.act),bt.mover.cut(n.act,0,ut[(st+2)%6].act,2),no=n.act==="spike"?ji:null,pn.hit(no==="tip"?"set":n.act,no==="roll"?.45:no==="cut"?.75:.92,!1),ev(n.act,"him")}var yl=Ge();function kx(n){let e=ut[st],t=ze==="play"&&e.who==="me"&&!xn&&!kn&&tn<=0&&nt-yt<.8&&!Jg();t&&(Ue.toScreen(en,yl),Rt.at(yl.x,yl.y)),Rt.marker(t?{x:yl.x,y:yl.y,left:nt-yt,win:io(e.act,0)}:null,n)}var Vx=()=>ze!=="play",xl=Ge(0,-9,0),zg=Ge(),Bg=Ge(),Fp=0,zp=Ge(),bl=Ge(1,.2,0).normalize(),_l=Ge(),wl=3,Bp=0,Xh=0,Js=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),qt={y:Js(4.2,.72),pitch:Js(4.6,.7),roll:Js(4,.72),yaw:Js(4.4,.72),x:Js(3.6,.8),z:Js(3.4,.75)},Kn=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function ov(n,e){qt.y.v-=.14*e,qt.pitch.v-=.05*e,qt.roll.v+=n*.06*e,pn.step(e,!0)}var Ks=(n,e,t,i)=>Math.sin(ka*n*.09+i)*.6+Math.sin(ka*e*.09+i*2.1)*.4;function Gx(n,e,t,i){let r=ze==="play"&&ut[st].who==="me"&&t==="spike"&&!xn&&tn<=0;Il&&r&&!kn&&(Ga=Math.min(1,Ga+e/Ux));let a=r&&(Il||kn)?mt(kn?kn.p:Ga,0,1):0;na+=(a-na)*(1-Math.exp(-e*(a>na?14:9)));let s=na*(1-mt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Og(n,e,t,i){let r=mt(e,.4,.85)*mt(t,.35,.95),a=i?1:.4,s=Math.sin(ka*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(ka*1.9+i),n[1]+=r*(3+.7*a*Math.sin(ka*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(ka*1.9+i+.5),n}function kg(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=mt(t.t,0,.07)*(1-mt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function Hx(n,e,t){if(e!=="spike"||!Ai[ji].time||t>.6)return n;let i=mt(.6-t,0,.28)*(ji==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var Vg=(n,e,t)=>n+Pt.clamp(e-n,-9*t,14*t);function Ha(n){let e=n;Qn>0?(Qn-=n,e=n*.03):Gh>0&&(Gh-=n,e=n*Pt.lerp(1,.32,_n(Gh/.17,0,1)));let t=(T,D)=>T&&D<.34?T==="tip"?.45:T==="roll"?.72:1:1;ka+=e,Wt.t+=e*t(no,Wt.t),ft.t+=e*t(to,ft.t);{let T=Ct.zone&&ze==="play"?1:0;br+=(T-br)*(1-Math.exp(-n*(T?2.2:5))),br<.002&&(br=0),Qp.zone=wr.zone=Ue.zone=br,T&&(Xp-=n)<=0&&(Xp=1.05,pn.heart())}if(ze==="play"&&tn>0){tn-=e;let T=1-Math.max(0,tn)/Vh;Te.position.lerpVectors(Yg,$g,T*T),Te.position.y-=Math.sin(Math.min(1,T*2)*Math.PI)*.018,tn<=0&&(wl=.8,Qg((st+1)%6,Te.position.clone(),Vp),Vp=1)}else if(ze==="play"){yt+=e*(kn?kn.rate:1);let T=ut[st],D=(T.act==="dig"?.045:.12)/Math.hypot(Mt.x+bn.x*nt,Mt.y+bn.y*nt,Mt.z);tv(yt<=nt?yt:T.who==="me"?nt+D*(1-Math.exp((nt-yt)/D)):nt,zp),Te.position.copy(zp),ui&&yt>=ui.k?Fx():(T.who==="me"&&!xn&&yt>nt&&(Ci.p.copy(ti(zp.clone())),Ci.p.y-=zn),kn&&yt>=nt?(yt=nt,Te.position.copy(en),iv(kn.p,kn.err)):T.who==="him"&&yt>=nt?(Te.position.copy(en),Yi?Nx():Fg()):T.who==="me"&&!xn&&yt>nt+io(T.act,1)&&(xn=!0,nf(ft,T.act),ft.t=yt-nt,Rt.miss("Non l'hai toccata"),pn.swing(),ln.copy(Te.position),Mt.addScaledVector(bn,yt),yt=0,lf()))}else if(ze==="dead")if(ea+=e,ea<.45&&ea-e<=.45)Mt.y-=Xa*e,Te.position.addScaledVector(Mt,e),Te.position.y<Jt&&(Te.position.y=Jt,Mt.y<-.6&&pn.bounce(Math.min(1,-Mt.y/6)),Mt.y*=-.62,Mt.x*=.8,Mt.z*=.8);else{if(cf){zx();return}ea-e<.45&&(Rt.clear(),nv()),yt+=e;let T=Math.min(1,yt/nt),D=T<.35?0:(T-.35)/.65;Te.position.set(Ba.x,Ba.y,Ba.z);let z=1.08;T<.35?Te.position.y=z:Te.position.y=z+(Ba.y-z)*D+4*.55*D*(1-D),Te.position.z+=.1*(1-D),T>=1&&(ze="play",Te.position.copy(Ba),wl=2,Fg())}else ze==="menu"&&Te.position.set(0,1.05,-Wn+.32);Te.rotateOnWorldAxis(bl,e*wl),ia.v*=Math.exp(-e*26),Xg(),kh.copy(Mt),ze==="play"&&kh.addScaledVector(bn,yt),yx(kh.length()),Cl.position.set(Te.position.x,.006,Te.position.z),Cl.material.opacity=Li?0:Pt.clamp(1-Te.position.y/4,.15,1),$i.update(e),Ix(e);let i="set",r=9,a="spike",s=9;if(ze==="play"){if([i,r]=Dg("him"),[a,s]=Dg("me"),ut[st].who==="me"&&xn&&tn>0)s=9;else if(ut[st].who==="me"&&!xn){let T=a==="spike"?.035:.012;s<T&&(s=T*Math.exp((s-T)/T*.5))}}else ze==="dead"&&ea>=.45&&(r=nt-yt);if(ze==="play"&&tn>0)if(ut[st].who==="him"){let T=(st+2)%6;i=ut[T].act,r=9}else a=ut[(st+2)%6].act,s=9;bt.feet(e,Wt.act,Wt.t,Wt.id,i,r,"n"+qp+i+(ze==="dead"),On,Bn);{let T=Pg(Wt,i,r),D=Pg(ft,a,s);zn>.05&&D<=.05&&ov(1,1.5),Kr>.05&&T<=.05&&pn.step(1,!1),Kr=T,zn=D,Wa.position.y=Kr,qa.position.y=zn,bt.air=mt(Kr,.02,Pl*.75),at.air=mt(zn,.02,Pl*.75)}_l.copy(Te.position),_l.z+=Wn,_l.y-=Kr;let o=Math.max(ta&&i===ta.act?fp(i,0,r):0,Wt.act&&Wt.t<.2?1-mt(Wt.t,Wt.act==="set"?Vh:0,Wt.act==="set"?.18:.11):0);Bp=Vg(Bp,o,e);let l=ta?{...ta,p:Wt.t<.2&&tn>0&&ut[st].who==="him"?_l:ta.p}:null;bt.pose(Ig(kg(Hx(Og(bt.mover.update(e,Wt.act,Wt.t,i,r),Wt.t,r,1.3),i,r),no,Wt,Ll),Wt,i,r),e,_l,l,Bp);let c=Math.max(Ci&&a===Ci.act&&!xn?fp(a,0,s):0,ft.t<.2?1-mt(ft.t,ft.act==="set"?Vh:0,ft.act==="set"?.2:.11):0);Xh=Vg(Xh,c,e),at.feet(e,ft.act,ft.t,ft.id,a,s,"m"+qp+a+(ze==="dead"),ii,ni);let h=Og(Hh().update(e,ft.act,ft.t,a,s),ft.t,s,0),u=ti(Te.position.clone());u.y-=zn,Gx(h,e,a,s),kg(h,to,ft,iu),Ig(h,ft,a,s),at.pose(h,e,u,Ci?{...Ci,p:tn>0&&ut[st].who==="me"?u:Ci.p}:null,Xh);for(let[T,D]of[[0,"L"],[1,"R"]]){let z=qh[T],O=n/4;for(let k=0;k<4;k++)z.v+=(-7100*z.x-58*z.v)*O*(Qn>0?.12:1),z.x+=z.v*O*(Qn>0?.12:1);at.side[D].arm.jolt=z.x}Ax(),wx(at,Ei),Ei.y+=zn,Nl.position.set(Ei.x,Ei.y+.02,Ei.z+.17);for(let T in qt){let D=qt[T],z=4,O=e/z;for(let k=0;k<z;k++)D.v+=(-D.k*D.x-D.c*D.v)*O,D.x+=D.v*O}let d=Te.position.x-Ei.x,f=Te.position.y-Ei.y,m=Math.max(.8,Ei.z-Te.position.z),v=ze==="play"&&ut[st].who==="me",p=v&&ut[st].act==="dig"&&!xn?mt(-(nt-yt),-.45,-.12):ft.act==="dig"&&ft.t<.5?1-mt(ft.t,.25,.5):0,g=ze==="menu"?-.03:_n(Math.atan2(f,m)*.34-.05,-.26,.36);g+=(-.2-g)*p;let x=v&&ut[st].act==="set"&&(tn>0||!xn)?mt(-(nt-yt),-.65,-.15):ft.act==="set"&&ft.t<.3?1-mt(ft.t,.1,.3):0;g+=(.16-g)*x,Sl+=(p-Sl)*(1-Math.exp(-e*9)),Ue.back=.4-.33*Sl-.12*x,Dp+=(g-Dp)*(1-Math.exp(-e*8)),Up+=(_n((-Math.atan2(d,m)-at.face)*(v&&ut[st].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Up)*(1-Math.exp(-e*8));let y=mt(at.hip.distanceTo(zg)/Math.max(e,.001),.6,2.2);zg.copy(at.hip),Fp+=(y-Fp)*(1-Math.exp(-e*7));let b=Kn*(9e-4+.0016*Fp),R=new rn().setFromQuaternion(at.W[2],"YXZ");{let T=Math.max(1-mt(ft.t,.2,.45),v&&!xn?mt(-(nt-yt),-.4,-.15):0),D=xl.distanceTo(Ei)>.6;xl.lerp(Ei,D?1:1-Math.exp(-e*Pt.lerp(11,60,T)))}zt.position.set(xl.x+qt.x.x*Kn+Ks(17,29,43,1)*b*.8,xl.y+qt.y.x*Kn+Ks(19,31,47,2)*b*.9,xl.z+qt.z.x*Kn+Ks(15,27,41,3)*b*.6),zt.rotation.set(Dp+qt.pitch.x*Kn+Ks(21,33,52,4)*b,at.face+Up+qt.yaw.x*Kn+Ks(18,31,49,5)*b,-R.z*.45*Kn+qt.roll.x*Kn+Ks(16,28,45,6)*b*1.2),Qn<=0&&(Hp*=Math.exp(-n*6.2),Ml*=Math.exp(-n*Pt.lerp(9,4.6,Qr)),Ml<.06&&(Ml=0)),Wp*=Math.exp(-n*(Qn>0?1:9)),za+=n,Ue.kick=1-_n(.115*Hp*Kn,0,.205)+.075*na*Kn,Ue.hit=Wp*Kn,Ue.freeze=Qn>0;{let T=av*Kn,D=za/.6;Ue.toScreen(Yp,Ug,_r),Ue.rings[0].set(_r.x,_r.y,.19+(.45+.85*T)*(1-Math.exp(-za*4.2)),D<1?T*mt(za,0,.07)*(1-D)**1.4:0),Qn<=0&&($p+=e),[.035,.08,.14].forEach((z,O)=>{let k=$p-z,te=Ue.rings[O+1];if(!sv||T<=0||k<=0||k>.46){te.w=0;return}Np.copy(Yp).addScaledVector(rv,z);let Q=Np.distanceTo(zt.position);Ue.toScreen(Np,Ug,_r),te.set(_r.x,_r.y,(Jt*1.35+.5*(1-Math.exp(-k*6)))/Math.max(.5,Q),T*.95*mt(k,0,.08)*(1-k/.46)**1.4)}),Ue.flutter.value.set(.0075*T*Math.exp(-za*5.5),za)}Ue.rush=(Li?1:.6)*Kn*(.045+.06*Qr)*Ml,Ue.toScreen(Wa.position.clone().setY(1.3),Bg,Ue.focus);let L=ft.act!=="set"&&!Vx()?(.45+1.05*Qr)*(1-mt(ft.t,.1+.08*Qr,.34+.16*Qr)):0,A=v&&!xn&&ut[st].act==="spike"?mt(-(nt-yt),-.15,-.03)*(.35+.95*na):0;{let T=Te.position.distanceTo(zt.position);Ue.toScreen(Te.position,Bg,_r),Ue.keep.set(_r.x,_r.y,Jt/Math.max(.3,T)*1.25,Qn>0?1:0),Ue.him.copy(Ln.him)}Ue.shutter=.04*Math.max(L,A),Ue.cap=Qn>0?.05+.09*Qr:A>L?.08+.12*na:.07+.33*Qr,Ue.ball.set(Te.position.x,Te.position.y,Te.position.z,Jt*(1-ia.v*.3)),[[bt,1],[at,-1]].forEach(([T,D],z)=>["L","R"].forEach((O,k)=>{let te=T.side[O].foot.p;Ln.feet[z*2+k].set(te.x*D,te.y+(T.side[O].foot.lift||0)+(z?Kr:zn)*1,te.z*D-(z?0:Wn),.17)})),Ue.cull.length||Ue.cull.push({o:bt.root,s:new hn(Ge(),1.5)},{o:at.root,s:new hn(Ge(),.86)}),Ue.cull[0].s.center.set(bt.hip.x,1.1+Kr,bt.hip.z-Wn),Ue.cull[1].s.center.set(-at.hip.x,.72+zn,-at.hip.z),Ln.him.set(bt.hip.x,0,bt.hip.z-Wn,Al),Ln.ball.set(Te.position.x,Te.position.y,Te.position.z,Jt),kx(n)}var Pi=null,Zp=0,su=null,Sr=[],oo=new Set;function Wx(){for(let o of["Down","Up","Left","Right"])if(oo.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=Sr.findIndex(o=>n-o[0]<140),t=Sr.at(-1),i=Sr[Math.max(0,e-1)];if(Sr=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var lv=()=>{Pi=null,Pn=[0,0]},Xt=null,Gg=(n,e)=>{let t=n/(Xt?44:70),i=-e/(Xt?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},ou=()=>{Xt=null,Pn=[0,0],Rt.stick(null)};addEventListener("pointerdown",n=>{if(ze==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!Xt&&n.clientX<innerWidth*.42){Xt={id:n.pointerId,o:[n.clientX,n.clientY]},Rt.stick(Xt.o,Xt.o);return}hi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(ze==="menu"||ze==="over"||Ar||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!Xt&&n.clientX<innerWidth*.42){Xt={id:n.pointerId,o:[n.clientX,n.clientY]},Rt.stick(Xt.o,Xt.o);return}Pi===null&&(su=n.pointerId,Pi=n.clientX,Zp=n.clientY,Sr=[[performance.now(),Pi,Zp]],af())}});addEventListener("pointermove",n=>{if(Xt&&n.pointerId===Xt.id){Pn=Gg(n.clientX-Xt.o[0],n.clientY-Xt.o[1]),Rt.stick(Xt.o,[n.clientX,n.clientY]);return}if(hi&&n.pointerId===hi.id){let e=2.6/Math.min(innerWidth,innerHeight);kt.yaw+=(n.clientX-hi.x)*e,kt.pitch=_n(kt.pitch+(n.clientY-hi.y)*e,-1.2,1.25),hi.x=n.clientX,hi.y=n.clientY;return}Pi===null||n.pointerId!==su||(Sr.push([performance.now(),n.clientX,n.clientY]),Sr.length>40&&Sr.shift(),n.pointerType!=="touch"&&(Pn=Gg(n.clientX-Pi,n.clientY-Zp)),Math.abs(n.clientX-Pi)>42&&(Rl=Math.sign(n.clientX-Pi)))});addEventListener("pointerup",n=>{if(hi?.id===n.pointerId){hi=null;return}if(Xt&&n.pointerId===Xt.id){ou();return}n.pointerId===su&&Pi!==null&&(Sr.push([performance.now(),n.clientX,n.clientY]),Pi=null,Xt||(Pn=[0,0]),sf())});addEventListener("pointercancel",n=>{hi?.id===n.pointerId&&(hi=null),Xt&&n.pointerId===Xt.id?ou():n.pointerId===su&&(Pi=null,Xt||(Pn=[0,0]),au())});var lo=new Set,Jp={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},cv=()=>{let n=0,e=0;for(let i of lo)n+=Jp[i][0],e+=Jp[i][1];let t=Math.hypot(n,e)||1;Pn=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{hv=e.shiftKey});addEventListener("keydown",n=>{Jp[n.code]&&(lo.add(n.code),cv())});addEventListener("keyup",n=>{lo.delete(n.code)&&cv()});addEventListener("blur",()=>{lo.clear(),oo.clear(),lv(),au()});addEventListener("keydown",n=>{if(n.code==="Space"&&ze==="visit"){n.preventDefault();return}n.code==="Space"&&(n.preventDefault(),n.repeat||((ze==="menu"||ze==="over")&&Fl&&!Ar?lu():Ar||af())),n.code.startsWith("Arrow")&&(oo.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Rl=-1),n.code==="ArrowRight"&&(Rl=1),n.code==="Escape"&&(Ar?fv():cu())});addEventListener("keyup",n=>{n.code==="Space"&&sf(),oo.delete(n.code)});var Fl=!1;function lu(){Fl&&(Tp(),Ft.live=!0,Ft.vol=St.vol/100,Ft.zone=!1,Ar=!1,at.onStep=ov,bt.onStep=(n,e)=>pn.step(e,!1),document.activeElement?.blur(),Dx())}function qx(n){Li=n,qn.castShadow=Li,Qp.fine=Li,ro(),mx("q").textContent="Qualit\xE0: "+(Li?"alta":"veloce")}var hv=!1,hi=null,Op=0,uv=1,dv=n=>{for(let e of[Wa,qa,nu,Te,Nl,Cl])e.visible=!n;if(n)for(let e of $h)e.visible=!1};async function hf(){await Th().catch(()=>{}),Gn.relief.value=Li?1:0,Gn.ampio.value=matchMedia("(pointer:coarse)").matches&&(St.place==="panini"||St.place==="mandela")?0:1,Oa==="palestra"?kt.gym():(await kt.load(Oa,Mn),kt.place(wr.cfg),Oa==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{kt.spots[t]&&(kt.spots[t].name=e)})),Tp(),Ft.live=!0,Ft.vol=St.vol/100,Ft.zone=!1,ze="visit",Ar=!1,dv(!0);let n=Oa!=="palestra";kt.group.visible=n,wr.walls=!n,$i.mode=1,br=0,Qp.zone=wr.zone=Ue.zone=0,uv=Ue.dof,Ue.dof=0;for(let e of Ln.feet)e.set(0,-9,-900,.16);Ln.him.set(0,0,-900,1.78),Ln.ball.set(0,-9,-900,.1),Ue.him.copy(Ln.him),Ue.rig=null,Object.assign(Ue,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Ue.rings)e.w=0;Ue.keep.w=0,kt.go(0),Rt.visit(kt.spots.map(e=>e.name),e=>kt.go(e)),document.activeElement?.blur()}function pv(){ze="menu",Gn.relief.value=0,Ue.kick=1,dv(!1),kt.group.visible=!1,wr.walls=!0,$i.mode=St.mode,Ue.dof=uv,Ue.rig=ao,Ft.live=!1,hi=null,Pn=[0,0],lo.clear(),ou(),Rt.menu(!1),Ha(1/60)}function Qh(n){$i.update(n);let e=oo,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);kt.yaw+=t*1.7*n,kt.pitch=_n(kt.pitch+i*1.2*n,-1.2,1.25);let r=kt.update(n,Pn[0],Pn[1],hv);Op+=r,Op>.78&&(Op=0,pn.step(.7,!0)),kt.eye(zt.position),zt.rotation.set(kt.pitch,kt.yaw,0)}function cu(){if(ze==="visit"){pv();return}ze!=="play"&&ze!=="dead"||(Ar=!0,au(),lv(),ou(),Ft.zone=!1,Ft.live=!1,Rt.menu(!0))}function fv(){Ar=!1,Ft.live=!0,document.activeElement?.blur(),document.body.className="play"+(Ct.zone?" zone":""),Ft.zone=!!Ct.zone}var Rt=Mg({save:St,go:lu,resume:fv,pause:cu,onCat:()=>Ua(St),onVisit:()=>hf(),onPick:async(n,e)=>{n==="mode"?(St.mode=e,Ua(St),$i.mode=e):n==="place"?(await El(e),St.place=e,Ua(St)):(await Yh(e),St.ball=e,Ua(St)),Fl&&(Ha(1/60),mv(),Xi(1/60))},audio:n=>{St.vol=n,Ua(St),Ft.vol=n/100},toggles:{q:()=>(Ue.scale=1,eo=0,qx(!Li),"Qualit\xE0: "+(Li?"alta":"veloce")),lens:()=>(Ue.wide=!Ue.wide,ro(),"Ottica: "+(Ue.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{document.hidden?(ze==="visit"?(lo.clear(),oo.clear(),Pn=[0,0]):cu(),Ft.sleep()):ze==="visit"&&(Ft.live=!0)});function mv(){let n=[];xt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Ue.warm=!0,Xi(1/60),Xi(1/60),Ue.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var kp=performance.now(),Tl=!1,eo=0,Hg=0,Qs=[];function Kp(n){let e=(n-kp)/1e3,t=Math.min(.05,e);if(kp=n,(ze==="menu"||ze==="over")&&e<.08&&!Tl){kp=n-e*1e3,requestAnimationFrame(Kp);return}if(ze==="visit"&&!Tl)Qh(t),Xi(t);else if(!Tl&&!Ar&&!Rt.busy&&ao.length&&(Ha(t),Xi(t),ze==="play"&&e<.25&&eo<3&&(Qs.push(e),Qs.length>=150&&ut[st].who==="him"&&ut[st].act!=="dig"))){Qs.sort((r,a)=>r-a);let i=Qs[Qs.length>>1];Qs.length=0,eo&&Math.abs(i-Hg)<.0012?(eo=9,Ue.scale=1,ro()):i>.025&&eo<2&&(eo++,Hg=i,Ue.scale*=.86,ro())}requestAnimationFrame(Kp)}var Xx=async()=>{await Yh(St.ball).catch(()=>(St.ball="v200w",Yh())),St.place!=="palestra"&&await El(St.place).catch(()=>(St.place="palestra",El("palestra"))),$i.mode=St.mode};Promise.all([bx(),xx(),Xx()]).then(()=>{if(Fl=!0,Ha(1/60),mv(),Rt.ready(),requestAnimationFrame(Kp),location.hash.startsWith("#misura")){let n=St.place;Tl=!0,bg({gl:Mn.getContext(),relief:e=>{Gn.relief.value=e},async play(e){await Th(),await El(e),St.place=e,lu();for(let t=0;t<30;t++)Ha(1/60);for(let t=0;t<4;t++)Xi(1/60)},playStep(){Ha(1/900),Xi(1/60)},stop(){ze!=="menu"&&cu()},async visit(e){await hf(),kt.go(2);for(let t=0;t<4;t++)Qh(1/60),Xi(1/60)},visitStep(){kt.yaw+=.012,Qh(1/60),Xi(1/60)},leave(){pv(),St.place=n}},ml.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Rt.fail("Errore di caricamento")});location.hash==="#test"&&(window.vp={visit:kt,micU:Gn,loadMicro:Th,gl:()=>Mn.getContext(),enter:hf,stroll:(n,e=0,t=0)=>{Pn=[e,t],Qh(n)},audio:Ft,pickBall:Yh,lastNet:()=>Zg,place:El,mode:n=>{St.mode=n},dbg:()=>({off:[+(-at.hip.x+ii).toFixed(2),+(at.hip.z-ni).toFixed(2)],hoff:[+(bt.hip.x-On).toFixed(2),+(bt.hip.z-Bn).toFixed(2)],jm:zn,jh:Kr,netAct:ui,killAt:Yi,kills:Ct.kills,balls:Ct.balls,cov:Jg(),from:ln.toArray(),to:en.toArray(),on:ru()}),room:()=>[Ft.room,Ft.state],run:()=>Ct,ui:()=>Rt,save:()=>St,shots:()=>[Wi,ji,Ll],setHis:(n,e=1)=>{ji=n,Ll=e},ball:()=>Te.position.toArray(),zone:()=>br,over:()=>ze==="over",look:(n,e,t)=>{let i=bt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Yr[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),f=d*d*(3-2*d);c.p.lerpVectors(u,Ge(h.x,0,h.z),f),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*f}}let r=i.predict(n,0,0,Jt),a=r.clone().add(Ge(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Te.position.copy(a),Te.position.z-=Wn,Xg(),i.pose(rl(n,e,new Float64Array(29)),1,a,null,0);let s=zt.position.clone(),o=zt.fov;Ue.wide=!1,zt.fov=34,zt.aspect=innerWidth/innerHeight,zt.updateProjectionMatrix(),t?zt.position.set(4.2,1.15,-Wn+.2):zt.position.set(0,1.25,-Wn+4.4),zt.lookAt(0,1.1,-Wn+.15),nu.visible=qa.visible=!1,Mn.render(xt,zt)},start:()=>lu(),hit:of,press:af,letGo:sf,charge:()=>[Ga,na],step:n=>Ha(n),cam:()=>[zt,Ue],gap:()=>{let n=il(ft.act,at.side.L.arm,at.side.R.arm,Jt),e=ti(Te.position.clone());return n.distanceTo(e)*100},pend:()=>kn,my:()=>ft,arms:()=>(zt.updateMatrixWorld(),Ue.arms(1/60),ao),draw:n=>Xi(n),manual:n=>Tl=n,rig:()=>bt,self:()=>at,CLIPS:Yr,probe:()=>{let n=(e,t)=>new I(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[bt,at])e.root.updateWorldMatrix(!0,!0);return{st:ze,step:st,kL:bt.side.L.foot.k,kR:bt.side.R.foot.k,sL:at.side.L.foot.k,sR:at.side.R.foot.k,fk:["L","R"].map(e=>n(bt,e)),sk:["L","R"].map(e=>n(at,e)),w:bt.side.R.arm.wrist.toArray(),hip:bt.P[0].toArray(),mhip:at.P[0].toArray(),mw:at.side.R.arm.wrist.toArray(),eye:Ei.toArray(),cam:zt.position.toArray().concat(zt.rotation.toArray().slice(0,3)),b:Te.position.toArray(),kmh:Tr,hs:Qn}},info:()=>({hold:tn,state:ze,step:st,left:nt-yt,streak:so,score:ef,ready:Fl,kmh:Tr,tris:Mn.info.render.triangles,calls:Mn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
