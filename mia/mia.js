var zi=Uint8Array,Ws=Uint16Array,rx=Int32Array,Ff=new zi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nf=new zi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ax=new zi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Bf=function(n,e){for(var t=new Ws(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new rx(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Of=Bf(Ff,2),kf=Of.b,sx=Of.r;kf[28]=258,sx[258]=28;var Vf=Bf(Nf,0),ox=Vf.b,cM=Vf.r,g0=new Ws(32768);for(Bt=0;Bt<32768;++Bt)jr=(Bt&43690)>>1|(Bt&21845)<<1,jr=(jr&52428)>>2|(jr&13107)<<2,jr=(jr&61680)>>4|(jr&3855)<<4,g0[Bt]=((jr&65280)>>8|(jr&255)<<8)>>1;var jr,Bt,ml=(function(n,e,t){for(var i=n.length,r=0,a=new Ws(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Ws(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ws(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[g0[u]>>c]=l}else for(o=new Ws(i),r=0;r<i;++r)n[r]&&(o[r]=g0[s[n[r]-1]++]>>15-n[r]);return o}),gl=new zi(288);for(Bt=0;Bt<144;++Bt)gl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)gl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)gl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)gl[Bt]=8;var Bt,Gf=new zi(32);for(Bt=0;Bt<32;++Bt)Gf[Bt]=5;var Bt;var lx=ml(gl,9,1);var cx=ml(Gf,5,1),f0=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ur=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},m0=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},hx=function(n){return(n+7)/8|0},ux=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new zi(n.subarray(e,t))};var dx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],dr=function(n,e,t){var i=new Error(e||dx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,dr),!t)throw i;return i},px=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new zi(0):t.subarray(0,e.b||0);o&&(t=new zi(r*3));var g=function(E){var _=t.length;if(E>_){var L=new zi(Math.max(_*2,E));L.set(t),t=L}};do{if(!p){h=ur(n,u,1);var x=ur(n,u+1,3);if(u+=3,x)if(x==1)p=lx,m=cx,v=9,f=5;else if(x==2){var C=ur(n,u,31)+257,O=ur(n,u+10,15)+4,M=C+ur(n,u+5,31)+1;u+=14;for(var U=new zi(M),A=new zi(19),F=0;F<O;++F)A[ax[F]]=ur(n,u+F*3,7);u+=O*3;for(var j=f0(A),H=(1<<j)-1,$=ml(A,j,1),F=0;F<M;){var q=$[ur(n,u,H)];u+=q&15;var y=q>>4;if(y<16)U[F++]=y;else{var he=0,oe=0;for(y==16?(oe=3+ur(n,u,3),u+=2,he=U[F-1]):y==17?(oe=3+ur(n,u,7),u+=3):y==18&&(oe=11+ur(n,u,127),u+=7);oe--;)U[F++]=he}}var ce=U.subarray(0,C),se=U.subarray(C);v=f0(ce),f=f0(se),p=ml(ce,v,1),m=ml(se,f,1)}else dr(1);else{var y=hx(u)+4,b=n[y-4]|n[y-3]<<8,R=y+b;if(R>r){c&&dr(0);break}l&&g(d+b),t.set(n.subarray(y,Math.min(R,y+t.length-d)),d),e.b=d+=b,e.p=u=R*8,e.f=h;continue}if(u>s){c&&dr(0);break}}l&&g(d+131072);for(var ee=(1<<v)-1,X=(1<<f)-1,Q=u;;Q=u){var he=p[m0(n,u)&ee],ve=he>>4;if(u+=he&15,u>s){c&&dr(0);break}if(he||dr(2),ve<256)t[d++]=ve;else if(ve==256){Q=u,p=null;break}else{var J=ve-254;if(ve>264){var F=ve-257,pe=Ff[F];J=ur(n,u,(1<<pe)-1)+kf[F],u+=pe}var P=m[m0(n,u)&X],S=P>>4;P||dr(3),u+=P&15;var se=ox[S];if(S>3){var pe=Nf[S];se+=m0(n,u)&(1<<pe)-1,u+=pe}if(u>s){c&&dr(0);break}l&&g(d+131072);var B=d+J;if(d<se){var k=a-se,I=Math.min(se,B);for(k+d<0&&dr(3);d<I;++d)t[d]=i[k+d]}for(;d<B;++d)t[d]=t[d-se]}}e.l=p,e.p=Q,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(l||d<t.length));return d!=t.length&&o?ux(t,0,d):t.subarray(0,d)};var fx=new zi(0);var mx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&dr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},gx=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Hf(n,e){var t=mx(n),i=n.length-t-8,r=gx(n);return(i<0||r>i*1032)&&dr(6,"invalid gzip data"),px(n.subarray(t,-8),{i:2},e&&e.out||new zi(r),e&&e.dictionary)}var vx=typeof TextDecoder<"u"&&new TextDecoder,xx=0;try{vx.decode(fx,{stream:!0}),xx=1}catch{}var jc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Hf(e):e).slice().buffer};var wm=0,id=1,Tm=2;var rd=1,eu=2,Ur=3,Mo=0,Ai=1,qt=2,Fa=0,Zl=1,ad=2,sd=3,od=4,Na=5,bo=100,Am=101,Em=102,Cm=103,Rm=104,oa=200,Ba=201,tu=202,Lm=203,nu=204,Jl=205,Pm=206,Im=207,Dm=208,Um=209,zm=210,Fm=211,Nm=212,Bm=213,Om=214,iu=0,ru=1,au=2,Kl=3,su=4,ou=5,lu=6,cu=7,km=0,Vm=1,Gm=2,la=0,Hm=1,Wm=2,qm=3,hu=4,Xm=5,jm=6,$m=7,q0="attached",Ym="detached",ld=300,ys=301,_s=302,uu=303,du=304,Ql=306,On=1e3,oo=1001,Mh=1002,$i=1003,Zm=1004;var ec=1005;var hn=1006,pu=1007;var Gn=1008;var xr=1009,cd=1010,hd=1011,So=1012,fu=1013,Oa=1014,di=1015,yn=1016,mu=1017,gu=1018,wo=1020,ud=35902,Jm=1021,Km=1022,_n=1023,Qm=1024,e1=1025,lo=1026,us=1027,To=1028,vu=1029,t1=1030,dd=1031;var pd=1033,xu=33776,yu=33777,_u=33778,Mu=33779,fd=35840,md=35841,gd=35842,vd=35843,xd=36196,yd=37492,_d=37496,Md=37808,bd=37809,Sd=37810,wd=37811,Td=37812,Ad=37813,Ed=37814,Cd=37815,Rd=37816,Ld=37817,Pd=37818,Id=37819,Dd=37820,Ud=37821,bu=36492,zd=36494,Fd=36495,n1=36283,Nd=36284,Bd=36285,Od=36286;var Al=2300,bh=2301,_h=2302,X0=2400,j0=2401,$0=2402;var i1=3201;var r1=0,a1=1,ca="",xn="srgb",na="srgb-linear",El="linear",Xt="srgb";var hs=7680;var s1=512,o1=513,l1=514,kd=515,c1=516,h1=517,u1=518,d1=519,Y0=35044,Vd=35048;var Gd="300 es",ds=2e3,Cl=2001,ia=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,ao=Math.PI/180,co=180/Math.PI;function ka(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ci[255&n]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[255&e]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[63&t|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[255&i]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Z0(n,e){return(n%e+e)%e}function Sl(n,e,t){return(1-t)*n+t*e}function io(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var en={DEG2RAD:ao,RAD2DEG:co,generateUUID:ka,clamp:xt,euclideanModulo:Z0,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Sl,damp:function(n,e,t,i){return Sl(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Z0(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Wf=n);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ao},radToDeg:function(n){return n*co},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Si,denormalize:io},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],x=r[1],y=r[4],b=r[7],R=r[2],C=r[5],O=r[8];return a[0]=s*v+o*x+c*R,a[3]=s*f+o*y+c*C,a[6]=s*g+o*b+c*O,a[1]=l*v+h*x+u*R,a[4]=l*f+h*y+u*C,a[7]=l*g+h*b+u*O,a[2]=d*v+p*x+m*R,a[5]=d*f+p*y+m*C,a[8]=d*g+p*b+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,d=o*c-h*a,p=l*a-s*c,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(v0.makeScale(e,t)),this}rotate(e){return this.premultiply(v0.makeRotation(-e)),this}translate(e,t){return this.premultiply(v0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},v0=new Qe;function Hd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p1(){let n=ho("canvas");return n.style.display="block",n}var qf={};function Ms(n){n in qf||(qf[n]=!0,console.warn(n))}function f1(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function m1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function g1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Xf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Xt&&(r.r=ea(r.r),r.g=ea(r.g),r.b=ea(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Xt&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?El:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:El,toXYZ:Xf,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:Xf,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var Dt=yx();function ea(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function so(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var qs,Sh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=ho("canvas")),qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ea(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ea(t[i]/255)):t[i]=ea(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_x=0,Rl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(x0(r[s].image)):a.push(x0(r[s]))}else a=x0(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function x0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,Zt=class n extends ia{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ka(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case oo:e.x=e.x<0?0:1;break;case Mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case oo:e.y=e.y<0?0:1;break;case Mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=ld,Zt.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(p+1)/2,R=(g+1)/2,C=(h+d)/4,O=(u+v)/4,M=(m+f)/4;return y>b&&y>R?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=C/i,a=O/i):b>R?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=C/r,a=M/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=O/a,r=M/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wh=class extends ia{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Rl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends wh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$i,this.minFilter=$i,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$i,this.minFilter=$i,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let R=Math.sqrt(y),C=Math.atan2(R,g*x);f=Math.sin(f*C)/R,o=Math.sin(o*C)/R}let b=o*x;if(c=c*f+d*b,l=l*f+p*b,h=h*f+m*b,u=u*f+v*b,f===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(a/2),d=c(i/2),p=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*h,this.y=i+c*h+o*l-a*u,this.z=r+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return y0.copy(this).projectOnVector(e),this.sub(y0)}reflect(e){return this.sub(y0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},y0=new D,$f=new ot,wi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,pr):pr.fromBufferAttribute(a,s),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vl),Yc.subVectors(this.max,vl),Xs.subVectors(e.a,vl),js.subVectors(e.b,vl),$s.subVectors(e.c,vl),wa.subVectors(js,Xs),Ta.subVectors($s,js),ss.subVectors(Xs,$s);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-ss.z,ss.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,ss.z,0,-ss.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-ss.y,ss.x,0];return!!_0(t,Xs,js,$s,Yc)&&(t=[1,0,0,0,1,0,0,0,1],!!_0(t,Xs,js,$s,Yc)&&(Zc.crossVectors(wa,Ta),t=[Zc.x,Zc.y,Zc.z],_0(t,Xs,js,$s,Yc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(pr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($r)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$r=[new D,new D,new D,new D,new D,new D,new D,new D],pr=new D,$c=new wi,Xs=new D,js=new D,$s=new D,wa=new D,Ta=new D,ss=new D,vl=new D,Yc=new D,Zc=new D,os=new D;function _0(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){os.fromArray(n,a);let o=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bx=new wi,xl=new D,M0=new D,Kn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bx.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);let t=xl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(xl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(M0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(M0)),this.expandByPoint(xl.copy(e.center).sub(M0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yr=new D,b0=new D,Jc=new D,Aa=new D,S0=new D,Kc=new D,w0=new D,ra=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){b0.copy(e).add(t).multiplyScalar(.5),Jc.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(b0);let a=.5*e.distanceTo(t),s=-this.direction.dot(Jc),o=Aa.dot(this.direction),c=-Aa.dot(Jc),l=Aa.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*c-o,d=s*o-c,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*c)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(b0).addScaledVector(Jc,d),p}intersectSphere(e,t){Yr.subVectors(e.center,this.origin);let i=Yr.dot(this.direction),r=Yr.dot(Yr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,i,r,a){S0.subVectors(t,e),Kc.subVectors(i,e),w0.crossVectors(S0,Kc);let s,o=this.direction.dot(w0);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Aa.subVectors(this.origin,e);let c=s*this.direction.dot(Kc.crossVectors(Aa,Kc));if(c<0)return null;let l=s*this.direction.dot(S0.cross(Aa));if(l<0||c+l>o)return null;let h=-s*Aa.dot(w0);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),a=1/Ys.setFromMatrixColumn(e,1).length(),s=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,wx)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Ea.crossVectors(i,Fi),Ea.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Ea.crossVectors(i,Fi)),Ea.normalize(),Qc.crossVectors(Fi,Ea),r[0]=Ea.x,r[4]=Qc.x,r[8]=Fi.x,r[1]=Ea.y,r[5]=Qc.y,r[9]=Fi.y,r[2]=Ea.z,r[6]=Qc.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],x=i[3],y=i[7],b=i[11],R=i[15],C=r[0],O=r[4],M=r[8],U=r[12],A=r[1],F=r[5],j=r[9],H=r[13],$=r[2],q=r[6],he=r[10],oe=r[14],ce=r[3],se=r[7],ee=r[11],X=r[15];return a[0]=s*C+o*A+c*$+l*ce,a[4]=s*O+o*F+c*q+l*se,a[8]=s*M+o*j+c*he+l*ee,a[12]=s*U+o*H+c*oe+l*X,a[1]=h*C+u*A+d*$+p*ce,a[5]=h*O+u*F+d*q+p*se,a[9]=h*M+u*j+d*he+p*ee,a[13]=h*U+u*H+d*oe+p*X,a[2]=m*C+v*A+f*$+g*ce,a[6]=m*O+v*F+f*q+g*se,a[10]=m*M+v*j+f*he+g*ee,a[14]=m*U+v*H+f*oe+g*X,a[3]=x*C+y*A+b*$+R*ce,a[7]=x*O+y*F+b*q+R*se,a[11]=x*M+y*j+b*he+R*ee,a[15]=x*U+y*H+b*oe+R*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*c*u-r*l*u-a*o*d+i*l*d+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*u-t*o*p-a*s*u+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*s*u-i*s*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],x=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,y=m*d*l-h*f*l-m*c*p+s*f*p+h*c*g-s*d*g,b=h*v*l-m*u*l+m*o*p-s*v*p-h*o*g+s*u*g,R=m*u*c-h*v*c-m*o*d+s*v*d+h*o*f-s*u*f,C=t*x+i*y+r*b+a*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return e[0]=x*O,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*O,e[2]=(o*f*a-v*c*a+v*r*l-i*f*l-o*r*g+i*c*g)*O,e[3]=(u*c*a-o*d*a-u*r*l+i*d*l+o*r*p-i*c*p)*O,e[4]=y*O,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*O,e[6]=(m*c*a-s*f*a-m*r*l+t*f*l+s*r*g-t*c*g)*O,e[7]=(s*d*a-h*c*a+h*r*l-t*d*l-s*r*p+t*c*p)*O,e[8]=b*O,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*O,e[10]=(s*v*a-m*o*a+m*i*l-t*v*l-s*i*g+t*o*g)*O,e[11]=(h*o*a-s*u*a-h*i*l+t*u*l+s*i*p-t*o*p)*O,e[12]=R*O,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*O,e[14]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*f-t*o*f)*O,e[15]=(s*u*r-h*o*r+h*i*c-t*u*c-s*i*d+t*o*d)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,d=a*l,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,x=c*l,y=c*h,b=c*u,R=i.x,C=i.y,O=i.z;return r[0]=(1-(v+g))*R,r[1]=(p+b)*R,r[2]=(m-y)*R,r[3]=0,r[4]=(p-b)*C,r[5]=(1-(d+g))*C,r[6]=(f+x)*C,r[7]=0,r[8]=(m+y)*O,r[9]=(f-x)*O,r[10]=(1-(d+v))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ys.set(r[0],r[1],r[2]).length(),s=Ys.set(r[4],r[5],r[6]).length(),o=Ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],fr.copy(this);let c=1/a,l=1/s,h=1/o;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=h,fr.elements[9]*=h,fr.elements[10]*=h,t.setFromRotationMatrix(fr),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let c=this.elements,l=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===ds)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Cl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*l,p=(i+r)*h,m,v;if(o===ds)m=(s+a)*u,v=-2*u;else{if(o!==Cl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new D,fr=new Ne,Sx=new D(0,0,0),wx=new D(1,1,1),Ea=new D,Qc=new D,Fi=new D,Yf=new Ne,Zf=new ot,Cn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ll=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Tx=0,Jf=new D,Zs=new ot,Zr=new Ne,eh=new D,yl=new D,Ax=new D,Ex=new ot,Kf=new D(1,0,0),Qf=new D(0,1,0),em=new D(0,0,1),tm={type:"added"},Cx={type:"removed"},Js={type:"childadded",child:null},T0={type:"childremoved",child:null},ni=class n extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Cn,i=new ot,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Qe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?eh.copy(e):eh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(yl,eh,this.up):Zr.lookAt(eh,yl,this.up),this.quaternion.setFromRotationMatrix(Zr),r&&(Zr.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(Zr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cx),T0.child=e,this.dispatchEvent(T0),T0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,Ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ni.DEFAULT_UP=new D(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mr=new D,Jr=new D,A0=new D,Kr=new D,Ks=new D,Qs=new D,nm=new D,E0=new D,C0=new D,R0=new D,L0=new Ze,P0=new Ze,I0=new Ze,gr=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mr.subVectors(e,t),r.cross(mr);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){mr.subVectors(r,t),Jr.subVectors(i,t),A0.subVectors(e,t);let s=mr.dot(mr),o=mr.dot(Jr),c=mr.dot(A0),l=Jr.dot(Jr),h=Jr.dot(A0),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(s*h-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Kr)!==null&&Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Kr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Kr.x),c.addScaledVector(s,Kr.y),c.addScaledVector(o,Kr.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return L0.setScalar(0),P0.setScalar(0),I0.setScalar(0),L0.fromBufferAttribute(e,t),P0.fromBufferAttribute(e,i),I0.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(L0,a.x),s.addScaledVector(P0,a.y),s.addScaledVector(I0,a.z),s}static isFrontFacing(e,t,i,r){return mr.subVectors(i,t),Jr.subVectors(e,t),mr.cross(Jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mr.subVectors(this.c,this.b),Jr.subVectors(this.a,this.b),.5*mr.cross(Jr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ks.subVectors(r,i),Qs.subVectors(a,i),E0.subVectors(e,i);let c=Ks.dot(E0),l=Qs.dot(E0);if(c<=0&&l<=0)return t.copy(i);C0.subVectors(e,r);let h=Ks.dot(C0),u=Qs.dot(C0);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Ks,s);R0.subVectors(e,a);let p=Ks.dot(R0),m=Qs.dot(R0);if(m>=0&&p<=m)return t.copy(a);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Qs,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return nm.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(nm,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Ks,s).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},v1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ca={h:0,s:0,l:0},th={h:0,s:0,l:0};function D0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=Z0(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=D0(s,a,e+1/3),this.g=D0(s,a,e),this.b=D0(s,a,e-1/3)}return Dt.toWorkingColorSpace(this,r),this}setStyle(e,t=xn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=v1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Dt.fromWorkingColorSpace(hi.copy(this),e),65536*Math.round(xt(255*hi.r,0,255))+256*Math.round(xt(255*hi.g,0,255))+Math.round(xt(255*hi.b,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,a=hi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case i:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-i)/u+2;break;case a:c=(i-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=xn){Dt.fromWorkingColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(th);let i=Sl(Ca.h,th.h,t),r=Sl(Ca.s,th.s,t),a=Sl(Ca.l,th.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ye;Ye.NAMES=v1;var Rx=0,Da=class extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ti=class extends Da{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qr=Lx();function Lx(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Px(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=xt(n,-65504,65504),Qr.floatView[0]=n;let e=Qr.uint32View[0],t=e>>23&511;return Qr.baseTable[t]+((8388607&e)>>Qr.shiftTable[t])}function Ix(n){let e=n>>10;return Qr.uint32View[0]=Qr.mantissaTable[Qr.offsetTable[e]+(1023&n)]+Qr.exponentTable[e],Qr.floatView[0]}var Va={toHalfFloat:Px,fromHalfFloat:Ix},Bn=new D,nh=new Se,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Y0,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nh.fromBufferAttribute(this,t),nh.applyMatrix3(e),this.setXY(t,nh.x,nh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=io(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Si(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=io(t,this.array)),t}setX(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=io(t,this.array)),t}setY(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=io(t,this.array)),t}setW(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array),r=Si(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array),r=Si(r,this.array),a=Si(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Y0&&(e.usage=this.usage),e}};var Pl=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Il=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dx=0,Xi=new Ne,U0=new ni,eo=new D,Ni=new wi,_l=new wi,Jn=new D,dt=class n extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?Il:Pl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return U0.lookAt(e),U0.updateMatrix(),this.applyMatrix4(U0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(Jn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Jn),Jn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Jn)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];_l.setFromBufferAttribute(o),this.morphTargetsRelative?(Jn.addVectors(Ni.min,_l.min),Ni.expandByPoint(Jn),Jn.addVectors(Ni.max,_l.max),Ni.expandByPoint(Jn)):(Ni.expandByPoint(_l.min),Ni.expandByPoint(_l.max))}Ni.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Jn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Jn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Jn.fromBufferAttribute(o,l),c&&(eo.fromBufferAttribute(e,l),Jn.add(eo)),r=Math.max(r,i.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let M=0;M<i.count;M++)o[M]=new D,c[M]=new D;let l=new D,h=new D,u=new D,d=new Se,p=new Se,m=new Se,v=new D,f=new D;function g(M,U,A){l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,A),d.fromBufferAttribute(a,M),p.fromBufferAttribute(a,U),m.fromBufferAttribute(a,A),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let F=1/(p.x*m.y-m.x*p.y);isFinite(F)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(F),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(F),o[M].add(v),o[U].add(v),o[A].add(v),c[M].add(f),c[U].add(f),c[A].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,U=x.length;M<U;++M){let A=x[M],F=A.start;for(let j=F,H=F+A.count;j<H;j+=3)g(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let y=new D,b=new D,R=new D,C=new D;function O(M){R.fromBufferAttribute(r,M),C.copy(R);let U=o[M];y.copy(U),y.sub(R.multiplyScalar(R.dot(U))).normalize(),b.crossVectors(C,U);let A=b.dot(c[M])<0?-1:1;s.setXYZW(M,y.x,y.y,y.z,A)}for(let M=0,U=x.length;M<U;++M){let A=x[M],F=A.start;for(let j=F,H=F+A.count;j<H;j+=3)O(e.getX(j+0)),O(e.getX(j+1)),O(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},im=new Ne,ls=new ra,ih=new Kn,rm=new D,rh=new D,ah=new D,sh=new D,z0=new D,oh=new D,am=new D,lh=new D,je=class extends ni{constructor(e=new dt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){oh.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(z0.fromBufferAttribute(u,e),s?oh.addScaledVector(z0,h):oh.addScaledVector(z0.sub(t),h))}t.add(oh)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ih.copy(i.boundingSphere),ih.applyMatrix4(a),ls.copy(e.ray).recast(e.near),ih.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ih,rm)===null||ls.origin.distanceToSquared(rm)>(e.far-e.near)**2))return;im.copy(a).invert(),ls.copy(e.ray).applyMatrix4(im),i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ls)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=ch(this,g,e,i,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=ch(this,s,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=ch(this,g,e,i,l,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)r=ch(this,s,e,i,l,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function ch(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,rh),n.getVertexPosition(c,ah),n.getVertexPosition(l,sh);let h=(function(u,d,p,m,v,f,g,x){let y;if(y=d.side===1?m.intersectTriangle(g,f,v,!0,x):m.intersectTriangle(v,f,g,d.side===0,x),y===null)return null;lh.copy(x),lh.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(lh);return b<p.near||b>p.far?null:{distance:b,point:lh.clone(),object:u}})(n,e,t,i,rh,ah,sh,am);if(h){let u=new D;gr.getBarycoord(am,rh,ah,sh,u),r&&(h.uv=gr.getInterpolatedAttribute(r,o,c,l,u,new Se)),a&&(h.uv1=gr.getInterpolatedAttribute(a,o,c,l,u,new Se)),s&&(h.normal=gr.getInterpolatedAttribute(s,o,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};gr.getNormal(rh,ah,sh,d.normal),h.face=d,h.barycoord=u}return h}var Yi=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,x,y,b,R,C,O,M,U){let A=b/O,F=R/M,j=b/2,H=R/2,$=C/2,q=O+1,he=M+1,oe=0,ce=0,se=new D;for(let ee=0;ee<he;ee++){let X=ee*F-H;for(let Q=0;Q<q;Q++){let ve=Q*A-j;se[v]=ve*x,se[f]=X*y,se[g]=$,l.push(se.x,se.y,se.z),se[v]=0,se[f]=0,se[g]=C>0?1:-1,h.push(se.x,se.y,se.z),u.push(Q/O),u.push(1-ee/M),oe+=1}}for(let ee=0;ee<M;ee++)for(let X=0;X<O;X++){let Q=d+X+q*ee,ve=d+X+q*(ee+1),J=d+(X+1)+q*(ee+1),pe=d+(X+1)+q*ee;c.push(Q,ve,pe),c.push(ve,J,pe),ce+=6}o.addGroup(p,ce,U),p+=ce,d+=oe}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pi(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let r in i)e[r]=i[r]}return e}function Wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var x1={clone:bs,merge:pi},Ot=class extends Da{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zi=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ra=new D,sm=new Se,om=new Se,An=class extends Zi{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*co*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ao*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*co*Math.atan(Math.tan(.5*ao*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ra.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z),Ra.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z)}getViewSize(e,t){return this.getViewBounds(e,sm,om),t.subVectors(om,sm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ao*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=-90,po=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(to,1,e,t);r.layers=this.layers,this.add(r);let a=new An(to,1,e,t);a.layers=this.layers,this.add(a);let s=new An(to,1,e,t);s.layers=this.layers,this.add(s);let o=new An(to,1,e,t);o.layers=this.layers,this.add(o);let c=new An(to,1,e,t);c.layers=this.layers,this.add(c);let l=new An(to,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===ds)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Cl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Dl=class extends Zt{constructor(e,t,i,r,a,s,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ys,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Dl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yi(5,5,5),a=new Ot({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new je(r,a),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=hn),new po(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Ul=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pM=new D;var fM=new D,mM=new D,gM=new D,vM=new Se,xM=new Se,yM=new Ne,_M=new D,MM=new D,bM=new D,SM=new Se,wM=new Se,TM=new Se;var AM=new D,EM=new D;var lm=new D,cm=new Ze,hm=new Ze,Ux=new D,um=new Ne,hh=new D,F0=new Kn,dm=new Ne,N0=new ra,aa=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=q0,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hh),this.boundingBox.expandByPoint(hh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hh),this.boundingSphere.expandByPoint(hh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),F0.copy(this.boundingSphere),F0.applyMatrix4(r),e.ray.intersectsSphere(F0)!==!1&&(dm.copy(r).invert(),N0.copy(e.ray).applyMatrix4(dm),this.boundingBox!==null&&N0.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,N0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===q0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;cm.fromBufferAttribute(r.attributes.skinIndex,e),hm.fromBufferAttribute(r.attributes.skinWeight,e),lm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=hm.getComponent(a);if(s!==0){let o=cm.getComponent(a);um.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Ux.copy(lm).applyMatrix4(um),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qn=class extends ni{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends Zt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,u,d){super(null,s,o,c,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new Ne,zx=new Ne,Dr=class n{constructor(e=[],t=[]){this.uuid=ka(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:zx;pm.multiplyMatrices(o,t[a]),pm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new kn(t,e,e,_n,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Qn),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},ui=class extends rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new Ne,fm=new Ne,uh=[],mm=new wi,Fx=new Ne,Ml=new je,bl=new Kn,Ki=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),mm.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),bl.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(bl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),e.ray.intersectsSphere(bl)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,no),fm.multiplyMatrices(i,no),Ml.matrixWorld=fm,Ml.raycast(e,uh);for(let s=0,o=uh.length;s<o;s++){let c=uh[s];c.instanceId=a,c.object=this,t.push(c)}uh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(r*this.count),r,this.count,To,di));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},B0=new D,Nx=new D,Bx=new Qe,Ir=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=B0.subVectors(i,t).cross(Nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(B0),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bx.getNormalMatrix(e),r=this.coplanarPoint(B0).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Kn,dh=new D,sa=class{constructor(e=new Ir,t=new Ir,i=new Ir,r=new Ir,a=new Ir,s=new Ir){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],x=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-a,d-l,f-p,b-g).normalize(),i[1].setComponents(c+a,d+l,f+p,b+g).normalize(),i[2].setComponents(c+s,d+h,f+m,b+x).normalize(),i[3].setComponents(c-s,d-h,f-m,b-x).normalize(),i[4].setComponents(c-o,d-u,f-v,b-y).normalize(),t===ds)i[5].setComponents(c+o,d+u,f+v,b+y).normalize();else{if(t!==Cl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(dh.x=r.normal.x>0?e.max.x:e.min.x,dh.y=r.normal.y>0?e.max.y:e.min.y,dh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var J0=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},CM=new Ne,RM=new Ye(1,1,1),LM=new sa,PM=new wi,IM=new Kn,DM=new D,UM=new D,zM=new D,FM=new J0,NM=new je;var BM=new D,OM=new D,kM=new Ne,VM=new ra,GM=new Kn,HM=new D,WM=new D;var qM=new D,XM=new D;var jM=new Ne,$M=new ra,YM=new Kn,ZM=new D;var Rn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}};var zl=class extends Zt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fl=class extends Zt{constructor(e,t,i,r,a,s,o,c,l,h=1026){if(h!==lo&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===lo&&(i=Oa),i===void 0&&h===us&&(i=1020),super(null,r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$i,this.minFilter=c!==void 0?c:$i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Se:new D);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,c=new Ne;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(xt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends Bi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Th=class extends mo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ph=new D,O0=new qd,k0=new qd,V0=new qd,go=class extends Bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(ph.subVectors(r[0],r[1]).add(r[0]),o=ph);let u=r[l%a],d=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(ph.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),O0.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),k0.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),V0.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(O0.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),k0.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),V0.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(O0.calc(h),k0.calc(h),V0.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gm(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function wl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Tl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Nl=class extends Bi{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Tl(e,r.x,a.x,s.x,o.x),Tl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ah=class extends Bi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Tl(e,r.x,a.x,s.x,o.x),Tl(e,r.y,a.y,s.y,o.y),Tl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bl=class extends Bi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends Bi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Bi{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wl(e,r.x,a.x,s.x),wl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Bi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wl(e,r.x,a.x,s.x),wl(e,r.y,a.y,s.y),wl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(gm(o,c.x,l.x,h.x,u.x),gm(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:Th,CatmullRomCurve3:go,CubicBezierCurve:Nl,CubicBezierCurve3:Ah,EllipseCurve:mo,LineCurve:Bl,LineCurve3:Eh,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:kl,SplineCurve:Vl}),Rh=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ch[r.type]().fromJSON(r))}return this}},vo=class extends Rh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ol(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Nl(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new mo(e,t,i,r,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ps=class n extends dt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=xt(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,u=new D,d=new Se,p=new D,m=new D,v=new D,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,b=Math.sin(y),R=Math.cos(y);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*b,u.y=e[C].y,u.z=e[C].x*R,s.push(u.x,u.y,u.z),d.x=x/t,d.y=C/(e.length-1),o.push(d.x,d.y);let O=c[3*C+0]*b,M=c[3*C+1],U=c[3*C+0]*R;l.push(O,M,U)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let b=y+x*e.length,R=b,C=b+e.length,O=b+e.length+1,M=b+1;a.push(R,C,M),a.push(O,M,C)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Lh=class n extends ps{constructor(e=1,t=1,i=4,r=8){let a=new vo;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},xo=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new D,h=new Se;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vr=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function x(y){let b=m,R=new Se,C=new D,O=0,M=y===!0?e:t,U=y===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,f*U,0),d.push(0,U,0),p.push(.5,.5),m++;let A=m;for(let F=0;F<=r;F++){let j=F/r*c+o,H=Math.cos(j),$=Math.sin(j);C.x=M*$,C.y=f*U,C.z=M*H,u.push(C.x,C.y,C.z),d.push(0,U,0),R.x=.5*H+.5,R.y=.5*$*U+.5,p.push(R.x,R.y),m++}for(let F=0;F<r;F++){let j=b+F,H=A+F;y===!0?h.push(H,H+1,j):h.push(H+1,H,j),O+=3}l.addGroup(g,O,y===!0?1:2),g+=O}(function(){let y=new D,b=new D,R=0,C=(t-e)/i;for(let O=0;O<=a;O++){let M=[],U=O/a,A=U*(t-e)+e;for(let F=0;F<=r;F++){let j=F/r,H=j*c+o,$=Math.sin(H),q=Math.cos(H);b.x=A*$,b.y=-U*i+f,b.z=A*q,u.push(b.x,b.y,b.z),y.set($,C,q).normalize(),d.push(y.x,y.y,y.z),p.push(j,1-U),M.push(m++)}v.push(M)}for(let O=0;O<r;O++)for(let M=0;M<a;M++){let U=v[M][O],A=v[M+1][O],F=v[M+1][O+1],j=v[M][O+1];(e>0||M!==0)&&(h.push(U,A,j),R+=3),(t>0||M!==a-1)&&(h.push(A,F,j),R+=3)}l.addGroup(g,R,0),g+=R})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ph=class n extends vr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let x=0;x<=f;x++){g[x]=[];let y=d.clone().lerp(m,x/f),b=p.clone().lerp(m,x/f),R=f-x;for(let C=0;C<=R;C++)g[x][C]=C===0&&x===f?y:y.clone().lerp(b,C/R)}for(let x=0;x<f;x++)for(let y=0;y<2*(f-x)-1;y++){let b=Math.floor(y/2);y%2==0?(c(g[x][b+1]),c(g[x+1][b]),c(g[x][b])):(c(g[x][b+1]),c(g[x+1][b+1]),c(g[x+1][b]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new D,m=new D,v=new D;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new D;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new D,v=new D,f=new D,g=new D,x=new Se,y=new Se,b=new Se;for(let R=0,C=0;R<a.length;R+=9,C+=6){m.set(a[R+0],a[R+1],a[R+2]),v.set(a[R+3],a[R+4],a[R+5]),f.set(a[R+6],a[R+7],a[R+8]),x.set(s[C+0],s[C+1]),y.set(s[C+2],s[C+3]),b.set(s[C+4],s[C+5]),g.copy(m).add(v).add(f).divideScalar(3);let O=u(g);h(x,C+0,m,O),h(y,C+2,v,O),h(b,C+4,f,O)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],x=Math.max(v,f,g),y=Math.min(v,f,g);x>.9&&y<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ih=class n extends Ua{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fh=new D,mh=new D,G0=new D,gh=new gr,Dh=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ao*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=gh;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),gh.getNormal(G0),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,b=u[x],R=u[y],C=gh[h[x]],O=gh[h[y]],M=`${b}_${R}`,U=`${R}_${b}`;U in d&&d[U]?(G0.dot(d[U].normal)<=a&&(p.push(C.x,C.y,C.z),p.push(O.x,O.y,O.z)),d[U]=null):M in d||(d[M]={index0:l[x],index1:l[y],normal:G0.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];fh.fromBufferAttribute(o,v),mh.fromBufferAttribute(o,f),p.push(fh.x,fh.y,fh.z),p.push(mh.x,mh.y,mh.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gl=class extends vo{constructor(e){super(e),this.uuid=ka(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new vo().fromJSON(r))}return this}},Ox=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=vm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,h,u,d,p;if(i&&(a=(function(m,v,f,g){let x=[],y,b,R,C,O;for(y=0,b=v.length;y<b;y++)R=v[y]*g,C=y<b-1?v[y+1]*g:m.length,O=vm(m,R,C,g,!1),O===O.next&&(O.steiner=!0),x.push(jx(O));for(x.sort(Wx),y=0;y<x.length;y++)f=qx(x[y],f);return f})(n,e,a,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Hl(a,s,t,o,c,p,0),s};function vm(n,e,t,i,r){let a,s;if(r===(function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=xm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=xm(a,n[a],n[a+1],s);return s&&Su(s,s.next)&&(ql(s),s=s.next),s}function fs(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Su(i,i.next)&&pn(i.prev,i,i.next)!==0)i=i.next;else{if(ql(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Hl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=K0(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,x,y,b,R,C,O,M=1;do{for(g=v,v=null,b=null,R=0;g;){for(R++,x=g,C=0,f=0;f<M&&(C++,x=x.nextZ,x);f++);for(O=M;C>0||O>0&&x;)C!==0&&(O===0||!x||g.z<=x.z)?(y=g,g=g.nextZ,C--):(y=x,x=x.nextZ,O--),b?b.nextZ=y:v=y,y.prevZ=b,b=y;g=x}b.nextZ=null,M*=2}while(R>1)})(m)})(n,i,r,a);let o,c,l=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,a?Vx(n,i,r,a):kx(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ql(n),n=c.next,l=c.next;else if((n=c)===l){s?s===1?Hl(n=Gx(fs(n),e,t),e,t,i,r,a,2):s===2&&Hx(n,e,t,i,r,a):Hl(fs(n),e,t,i,r,a,1);break}}function kx(n){let e=n.prev,t=n,i=n.next;if(pn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<c?o<l?o:l:c<l?c:l,d=r>a?r>s?r:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ro(r,o,a,c,s,l,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vx(n,e,t,i){let r=n.prev,a=n,s=n.next;if(pn(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,u=a.y,d=s.y,p=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,g=K0(p,m,e,t,i),x=K0(v,f,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&ro(o,h,c,u,l,d,y.x,y.y)&&pn(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&ro(o,h,c,u,l,d,b.x,b.y)&&pn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&ro(o,h,c,u,l,d,y.x,y.y)&&pn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&ro(o,h,c,u,l,d,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gx(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Su(r,a)&&y1(r,i,i.next,a)&&Wl(r,a)&&Wl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ql(i),ql(i.next),i=n=a),i=i.next}while(i!==n);return fs(i)}function Hx(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&$x(s,o)){let c=_1(s,o);return s=fs(s,s.next),c=fs(c,c.next),Hl(s,e,t,i,r,a,0),void Hl(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Wx(n,e){return n.x-e.x}function qx(n,e){let t=(function(r,a){let s,o=a,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do l>=o.x&&o.x>=d&&l!==o.x&&ro(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),Wl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Xx(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=_1(t,n);return fs(i,i.next),fs(t,t.next)}function Xx(n,e){return pn(n.prev,n,e.prev)<0&&pn(e.next,n,n.next)<0}function K0(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function jx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ro(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function $x(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&y1(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Wl(n,e)&&Wl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(pn(n.prev,n,e.prev)||pn(n,e.prev,e))||Su(n,e)&&pn(n.prev,n,n.next)>0&&pn(e.prev,e,e.next)>0)}function pn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Su(n,e){return n.x===e.x&&n.y===e.y}function y1(n,e,t,i){let r=xh(pn(n,e,t)),a=xh(pn(n,e,i)),s=xh(pn(t,i,n)),o=xh(pn(t,i,e));return r!==a&&s!==o||!(r!==0||!vh(n,t,e))||!(a!==0||!vh(n,i,e))||!(s!==0||!vh(t,n,i))||!(o!==0||!vh(t,e,i))}function vh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xh(n){return n>0?1:n<0?-1:0}function Wl(n,e){return pn(n.prev,n,n.next)<0?pn(n,e,n.next)>=0&&pn(n,n.prev,e)>=0:pn(n,e,n.prev)<0||pn(n,n.next,e)<0}function _1(n,e){let t=new Q0(n.i,n.x,n.y),i=new Q0(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function xm(n,e,t,i){let r=new Q0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ql(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Q0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ta=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];ym(e),_m(i,e);let s=e.length;t.forEach(ym);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,_m(i,t[c]);let o=Ox(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function ym(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _m(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Uh=class n extends dt{constructor(e=new Gl([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Yx,y,b,R,C,O,M=!1;g&&(y=g.getSpacedPoints(h),M=!0,d=!1,b=g.computeFrenetFrames(h,!1),R=new D,C=new D,O=new D),d||(f=0,p=0,m=0,v=0);let U=o.extractPoints(l),A=U.shape,F=U.holes;if(!ta.isClockWise(A)){A=A.reverse();for(let k=0,I=F.length;k<I;k++){let E=F[k];ta.isClockWise(E)&&(F[k]=E.reverse())}}let j=ta.triangulateShape(A,F),H=A;for(let k=0,I=F.length;k<I;k++){let E=F[k];A=A.concat(E)}function $(k,I,E){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(I,E)}let q=A.length,he=j.length;function oe(k,I,E){let _,L,G,re=k.x-I.x,V=k.y-I.y,w=E.x-k.x,T=E.y-k.y,W=re*re+V*V,K=re*T-V*w;if(Math.abs(K)>Number.EPSILON){let Z=Math.sqrt(W),te=Math.sqrt(w*w+T*T),de=I.x-V/Z,me=I.y+re/Z,be=((E.x-T/te-de)*T-(E.y+w/te-me)*w)/(re*T-V*w);_=de+re*be-k.x,L=me+V*be-k.y;let ae=_*_+L*L;if(ae<=2)return new Se(_,L);G=Math.sqrt(ae/2)}else{let Z=!1;re>Number.EPSILON?w>Number.EPSILON&&(Z=!0):re<-Number.EPSILON?w<-Number.EPSILON&&(Z=!0):Math.sign(V)===Math.sign(T)&&(Z=!0),Z?(_=-V,L=re,G=Math.sqrt(W)):(_=re,L=V,G=Math.sqrt(W/2))}return new Se(_/G,L/G)}let ce=[];for(let k=0,I=H.length,E=I-1,_=k+1;k<I;k++,E++,_++)E===I&&(E=0),_===I&&(_=0),ce[k]=oe(H[k],H[E],H[_]);let se=[],ee,X=ce.concat();for(let k=0,I=F.length;k<I;k++){let E=F[k];ee=[];for(let _=0,L=E.length,G=L-1,re=_+1;_<L;_++,G++,re++)G===L&&(G=0),re===L&&(re=0),ee[_]=oe(E[_],E[G],E[re]);se.push(ee),X=X.concat(ee)}for(let k=0;k<f;k++){let I=k/f,E=p*Math.cos(I*Math.PI/2),_=m*Math.sin(I*Math.PI/2)+v;for(let L=0,G=H.length;L<G;L++){let re=$(H[L],ce[L],_);J(re.x,re.y,-E)}for(let L=0,G=F.length;L<G;L++){let re=F[L];ee=se[L];for(let V=0,w=re.length;V<w;V++){let T=$(re[V],ee[V],_);J(T.x,T.y,-E)}}}let Q=m+v;for(let k=0;k<q;k++){let I=d?$(A[k],X[k],Q):A[k];M?(C.copy(b.normals[0]).multiplyScalar(I.x),R.copy(b.binormals[0]).multiplyScalar(I.y),O.copy(y[0]).add(C).add(R),J(O.x,O.y,O.z)):J(I.x,I.y,0)}for(let k=1;k<=h;k++)for(let I=0;I<q;I++){let E=d?$(A[I],X[I],Q):A[I];M?(C.copy(b.normals[k]).multiplyScalar(E.x),R.copy(b.binormals[k]).multiplyScalar(E.y),O.copy(y[k]).add(C).add(R),J(O.x,O.y,O.z)):J(E.x,E.y,u/h*k)}for(let k=f-1;k>=0;k--){let I=k/f,E=p*Math.cos(I*Math.PI/2),_=m*Math.sin(I*Math.PI/2)+v;for(let L=0,G=H.length;L<G;L++){let re=$(H[L],ce[L],_);J(re.x,re.y,u+E)}for(let L=0,G=F.length;L<G;L++){let re=F[L];ee=se[L];for(let V=0,w=re.length;V<w;V++){let T=$(re[V],ee[V],_);M?J(T.x,T.y+y[h-1].y,y[h-1].x+E):J(T.x,T.y,u+E)}}}function ve(k,I){let E=k.length;for(;--E>=0;){let _=E,L=E-1;L<0&&(L=k.length-1);for(let G=0,re=h+2*f;G<re;G++){let V=q*G,w=q*(G+1);P(I+_+V,I+L+V,I+L+w,I+_+w)}}}function J(k,I,E){c.push(k),c.push(I),c.push(E)}function pe(k,I,E){S(k),S(I),S(E);let _=r.length/3,L=x.generateTopUV(i,r,_-3,_-2,_-1);B(L[0]),B(L[1]),B(L[2])}function P(k,I,E,_){S(k),S(I),S(_),S(I),S(E),S(_);let L=r.length/3,G=x.generateSideWallUV(i,r,L-6,L-3,L-2,L-1);B(G[0]),B(G[1]),B(G[3]),B(G[1]),B(G[2]),B(G[3])}function S(k){r.push(c[3*k+0]),r.push(c[3*k+1]),r.push(c[3*k+2])}function B(k){a.push(k.x),a.push(k.y)}(function(){let k=r.length/3;if(d){let I=0,E=q*I;for(let _=0;_<he;_++){let L=j[_];pe(L[2]+E,L[1]+E,L[0]+E)}I=h+2*f,E=q*I;for(let _=0;_<he;_++){let L=j[_];pe(L[0]+E,L[1]+E,L[2]+E)}}else{for(let I=0;I<he;I++){let E=j[I];pe(E[2],E[1],E[0])}for(let I=0;I<he;I++){let E=j[I];pe(E[0]+q*h,E[1]+q*h,E[2]+q*h)}}i.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,I=0;ve(H,I),I+=H.length;for(let E=0,_=F.length;E<_;E++){let L=F[E];ve(L,I),I+=L.length}i.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ch[r.type]().fromJSON(r)),new n(i,e.options)}},Yx={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new Se(s,1-c),new Se(l,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(h,1-u),new Se(p,1-m),new Se(f,1-g)]}},zh=class n extends Ua{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fh=class n extends Ua{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let x=g*d-s;for(let y=0;y<l;y++){let b=y*u-a;m.push(b,-x,0),v.push(0,0,1),f.push(y/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let y=x+l*g,b=x+l*(g+1),R=x+1+l*(g+1),C=x+1+l*g;p.push(y,b,C),p.push(b,R,C)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},za=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new D,m=new Se;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let x=g+f,y=x,b=x+i+1,R=x+i+2,C=x+1;o.push(y,b,C),o.push(b,R,C)}}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nh=class n extends dt{constructor(e=new Gl([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;ta.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let x=m[f];ta.isClockWise(x)===!0&&(m[f]=x.reverse())}let v=ta.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let x=m[f];p=p.concat(x)}for(let f=0,g=p.length;f<g;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let f=0,g=v.length;f<g;f++){let x=v[f],y=x[0]+u,b=x[1]+u,R=x[2]+u;i.push(y,b,R),c+=3}}this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Qi=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],u=new D,d=new D,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let x=[],y=g/i,b=0;g===0&&s===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(r+C*a)*Math.sin(s+y*o),u.y=e*Math.cos(s+y*o),u.z=e*Math.sin(r+C*a)*Math.sin(s+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(C+b,1-y),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let y=h[g][x+1],b=h[g][x],R=h[g+1][x],C=h[g+1][x+1];(g!==0||s>0)&&p.push(y,b,C),(g!==i-1||c<Math.PI)&&p.push(b,R,C)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bh=class n extends Ua{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yo=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,x=(r+1)*p+m;s.push(v,f,x),s.push(f,g,x)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Oh=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new D,d=new D,p=new D,m=new D,v=new D,f=new D,g=new D;for(let y=0;y<=i;++y){let b=y/i*a*Math.PI*2;x(b,a,s,e,p),x(b+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let R=0;R<=r;++R){let C=R/r*Math.PI*2,O=-t*Math.cos(C),M=t*Math.sin(C);u.x=p.x+(O*g.x+M*v.x),u.y=p.y+(O*g.y+M*v.y),u.z=p.z+(O*g.z+M*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(y/i),h.push(R/r)}}for(let y=1;y<=i;y++)for(let b=1;b<=r;b++){let R=(r+1)*(y-1)+(b-1),C=(r+1)*y+(b-1),O=(r+1)*y+b,M=(r+1)*(y-1)+b;o.push(R,C,M),o.push(C,O,M)}function x(y,b,R,C,O){let M=Math.cos(y),U=Math.sin(y),A=R/b*y,F=Math.cos(A);O.x=C*(2+F)*.5*M,O.y=C*(2+F)*U*.5,O.z=C*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},kh=class n extends dt{constructor(e=new kl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,c=new D,l=new Se,h=new D,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],x=s.binormals[f];for(let y=0;y<=r;y++){let b=y/r*Math.PI*2,R=Math.sin(b),C=-Math.cos(b);c.x=C*g.x+R*x.x,c.y=C*g.y+R*x.y,c.z=C*g.z+R*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let x=(r+1)*(f-1)+(g-1),y=(r+1)*f+(g-1),b=(r+1)*f+g,R=(r+1)*(f-1)+g;m.push(x,y,R),m.push(y,b,R)}})()})(),this.setIndex(m),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ch[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vh=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),Mm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Mm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var JM=Object.freeze({__proto__:null,BoxGeometry:Yi,CapsuleGeometry:Lh,CircleGeometry:xo,ConeGeometry:Ph,CylinderGeometry:vr,DodecahedronGeometry:Ih,EdgesGeometry:Dh,ExtrudeGeometry:Uh,IcosahedronGeometry:zh,LatheGeometry:ps,OctahedronGeometry:Fh,PlaneGeometry:Wt,PolyhedronGeometry:Ua,RingGeometry:za,ShapeGeometry:Nh,SphereGeometry:Qi,TetrahedronGeometry:Bh,TorusGeometry:yo,TorusKnotGeometry:Oh,TubeGeometry:kh,WireframeGeometry:Vh});var Et=class extends Da{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gh=class extends Da{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hh=class extends Da{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yh(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ms=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wh=class extends ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:X0,endingEnd:X0}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case j0:a=e,o=2*t-i;break;case $0:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case j0:s=e,c=2*i-t;break;case $0:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let R=0;R!==o;++R)a[R]=g*s[h+R]+x*s[l+R]+y*s[c+R]+b*s[u+R];return a}},qh=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[c+d]*h;return a}},Xh=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ji=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yh(t,this.TimeBufferType),this.values=yh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yh(e.times,Array),values:yh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Al:t=this.InterpolantFactoryMethodDiscrete;break;case bh:t=this.InterpolantFactoryMethodLinear;break;case _h:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Zx(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_h,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ji.prototype.TimeBufferType=Float32Array,ji.prototype.ValueBufferType=Float32Array,ji.prototype.DefaultInterpolation=bh;var La=class extends ji{constructor(e,t,i){super(e,t,i)}};La.prototype.ValueTypeName="bool",La.prototype.ValueBufferType=Array,La.prototype.DefaultInterpolation=Al,La.prototype.InterpolantFactoryMethodLinear=void 0,La.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends ji{};jh.prototype.ValueTypeName="color";var $h=class extends ji{};$h.prototype.ValueTypeName="number";var Yh=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)ot.slerpFlat(a,0,s,l-o,s,l,c);return a}},Xl=class extends ji{InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion",Xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends ji{constructor(e,t,i){super(e,t,i)}};Pa.prototype.ValueTypeName="string",Pa.prototype.ValueBufferType=Array,Pa.prototype.DefaultInterpolation=Al,Pa.prototype.InterpolantFactoryMethodLinear=void 0,Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends ji{};Zh.prototype.ValueTypeName="vector";var ed={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Jh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},M1=new Jh,_o=class{constructor(e){this.manager=e!==void 0?e:M1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kh=class extends _o{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ed.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=ho("img");function c(){h(),ed.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var gs=class extends _o{constructor(e){super(e)}load(e,t,i,r){let a=new Zt,s=new Kh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},jl=class extends ni{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},H0=new Ne,bm=new D,Sm=new D,td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),H0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(H0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var KM=new Ne,QM=new D,e3=new D;var Yl=class extends Zi{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends td{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xs=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var t3=new Ne,n3=new Ne,i3=new Ne;var Qh=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var r3=new D,a3=new ot,s3=new D,o3=new D;var l3=new D,c3=new ot,h3=new D,u3=new D;var Xd="\\[\\]\\.:\\/",Jx=new RegExp("["+Xd+"]","g"),W0="[^"+Xd+"]",Kx="[^"+Xd.replace("\\.","")+"]",Qx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",W0)+/(WCOD+)?/.source.replace("WCOD",Kx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",W0)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",W0)+"$"),e2=["material","materials","bones","map"],on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(e){let t=Qx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);e2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=class{constructor(n,e,t){let i=t||on.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray],on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d3=new Float32Array(1);var p3=new Ne;var f3=new Se;var m3=new D,g3=new D;var v3=new D;var x3=new D,y3=new Ne,_3=new Ne;var M3=new D,b3=new Ye,S3=new Ye;var w3=new D,T3=new D,A3=new D;var E3=new D,C3=new Zi;var R3=new wi;var L3=new D;function jd(n,e,t,i){let r=(function(a){switch(a){case xr:case cd:return{byteLength:1,components:1};case So:case hd:case yn:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case Oa:case fu:case di:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case To:case vu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case _n:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function q1(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function n2(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var vt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},er={basic:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:pi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:pi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:pi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:pi([Fe.points,Fe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:pi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:pi([Fe.common,Fe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:pi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:pi([Fe.sprite,Fe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:pi([Fe.common,Fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:pi([Fe.lights,Fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};er.physical={uniforms:pi([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var wu={r:0,b:0,g:0},Ss=new Cn,i2=new Ne;function r2(n,e,t,i,r,a,s){let o=new Ye(0),c,l,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(wu,Wd(n)),i.buffers.color.setClear(wu.r,wu.g,wu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,x=m(f);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===Ql)?(l===void 0&&(l=new je(new Yi(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:bs(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Ss.copy(g.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(Ss)),l.material.toneMapped=Dt.getTransfer(x.colorSpace)!==Xt,u===x&&d===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new je(new Wt(2,2),new Ot({name:"BackgroundMaterial",uniforms:bs(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Mo,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(x.colorSpace)!==Xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}}}function a2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let x=[],y=[],b=[];for(let R=0;R<t;R++)x[R]=0,y[R]=0,b[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let y=a.newAttributes,b=a.enabledAttributes,R=a.attributeDivisors;y[g]=1,b[g]===0&&(n.enableVertexAttribArray(g),b[g]=1),R[g]!==x&&(n.vertexAttribDivisor(g,x),R[g]=x)}function p(){let g=a.newAttributes,x=a.enabledAttributes;for(let y=0,b=x.length;y<b;y++)x[y]!==g[y]&&(n.disableVertexAttribArray(y),x[y]=0)}function m(g,x,y,b,R,C,O){O===!0?n.vertexAttribIPointer(g,x,y,R,C):n.vertexAttribPointer(g,x,y,b,R,C)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,y,b,R){let C=!1,O=(function(M,U,A){let F=A.wireframe===!0,j=i[M.id];j===void 0&&(j={},i[M.id]=j);let H=j[U.id];H===void 0&&(H={},j[U.id]=H);let $=H[F];return $===void 0&&($=l(n.createVertexArray()),H[F]=$),$})(b,y,x);a!==O&&(a=O,o(a.object)),C=(function(M,U,A,F){let j=a.attributes,H=U.attributes,$=0,q=A.getAttributes();for(let he in q)if(q[he].location>=0){let oe=j[he],ce=H[he];if(ce===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),oe===void 0||oe.attribute!==ce||ce&&oe.data!==ce.data)return!0;$++}return a.attributesNum!==$||a.index!==F})(g,b,y,R),C&&(function(M,U,A,F){let j={},H=U.attributes,$=0,q=A.getAttributes();for(let he in q)if(q[he].location>=0){let oe=H[he];oe===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));let ce={};ce.attribute=oe,oe&&oe.data&&(ce.data=oe.data),j[he]=ce,$++}a.attributes=j,a.attributesNum=$,a.index=F})(g,b,y,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(C||s)&&(s=!1,(function(M,U,A,F){h();let j=F.attributes,H=A.getAttributes(),$=U.defaultAttributeValues;for(let q in H){let he=H[q];if(he.location>=0){let oe=j[q];if(oe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let ce=oe.normalized,se=oe.itemSize,ee=e.get(oe);if(ee===void 0)continue;let X=ee.buffer,Q=ee.type,ve=ee.bytesPerElement,J=Q===n.INT||Q===n.UNSIGNED_INT||oe.gpuType===fu;if(oe.isInterleavedBufferAttribute){let pe=oe.data,P=pe.stride,S=oe.offset;if(pe.isInstancedInterleavedBuffer){for(let B=0;B<he.locationSize;B++)d(he.location+B,pe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let B=0;B<he.locationSize;B++)u(he.location+B);n.bindBuffer(n.ARRAY_BUFFER,X);for(let B=0;B<he.locationSize;B++)m(he.location+B,se/he.locationSize,Q,ce,P*ve,(S+se/he.locationSize*B)*ve,J)}else{if(oe.isInstancedBufferAttribute){for(let pe=0;pe<he.locationSize;pe++)d(he.location+pe,oe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let pe=0;pe<he.locationSize;pe++)u(he.location+pe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let pe=0;pe<he.locationSize;pe++)m(he.location+pe,se/he.locationSize,Q,ce,se*ve,se/he.locationSize*pe*ve,J)}}else if($!==void 0){let ce=$[q];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(he.location,ce);break;case 3:n.vertexAttrib3fv(he.location,ce);break;case 4:n.vertexAttrib4fv(he.location,ce);break;default:n.vertexAttrib1fv(he.location,ce)}}}}p()})(g,x,y,b),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let x=i[g];for(let y in x){let b=x[y];for(let R in b)c(b[R].object),delete b[R];delete x[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let y in x){let b=x[y];for(let R in b)c(b[R].object),delete b[R];delete x[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let y=i[x];if(y[g.id]===void 0)continue;let b=y[g.id];for(let R in b)c(b[R].object),delete b[R];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function s2(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*c[u];t.update(h,i,1)}}}function o2(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===_n||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==xr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==di&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function l2(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ir,o=new Qe,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,y=d;x!==m;++x,y+=4)s.copy(h[x]).applyMatrix4(g,o),s.normal.toArray(v,y),v[y+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,x=4*g,y=f.clippingState||null;c.value=y,y=l(p,u,x,d);for(let b=0;b!==x;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function c2(n){let e=new WeakMap;function t(r,a){return a===uu?r.mapping=ys:a===du&&(r.mapping=_s),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===uu||a===du){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new fo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var b1=[.125,.215,.35,.446,.526,.582],tc=20,$d=new Yl,S1=new Ye,Yd=null,Zd=0,Jd=0,Kd=!1,Ts=(1+Math.sqrt(5))/2,Ao=1/Ts,w1=[new D(-Ts,Ao,0),new D(Ts,Ao,0),new D(-Ao,0,Ts),new D(Ao,0,Ts),new D(0,Ts,-Ao),new D(0,Ts,Ao),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],As=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yd,Zd,Jd),this._renderer.xr.enabled=Kd,e.scissorTest=!1,Tu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:yn,format:_n,colorSpace:na,depthBuffer:!1},r=T1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T1(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,u=s-4+1+b1.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>s-4?m=b1[d-s+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,x=[f,f,g,f,g,g,f,f,g,g,f,g],y=6,b=6,R=3,C=2,O=1,M=new Float32Array(R*b*y),U=new Float32Array(C*b*y),A=new Float32Array(O*b*y);for(let j=0;j<y;j++){let H=j%3*2/3-1,$=j>2?0:-1,q=[H,$,0,H+2/3,$,0,H+2/3,$+1,0,H,$,0,H+2/3,$+1,0,H,$+1,0];M.set(q,R*b*j),U.set(x,C*b*j);let he=[j,j,j,j,j,j];A.set(he,O*b*j)}let F=new dt;F.setAttribute("position",new rt(M,R)),F.setAttribute("uv",new rt(U,C)),F.setAttribute("faceIndex",new rt(A,O)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(tc),h=new D(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:tc,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:lp(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,$d)}_sceneToCubeUV(e,t,i,r){let a=new An(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(S1),c.toneMapping=la,c.autoClear=!1;let u=new Ti({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),d=new je(new Yi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(S1),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;Tu(r,f*g,v>2?g:0,g,g),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ys||e.mapping===_s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=E1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A1());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Tu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,$d)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=w1[(r-a-1)%w1.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new je(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):tc;v>tc&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let b=0;b<tc;++b){let R=b/m,C=Math.exp(-R*R/2);f.push(C),b===0?g+=C:b<v&&(g+=2*C)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[r];Tu(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,$d)}};function T1(n,e,t){let i=new En(n,e,t);return i.texture.mapping=Ql,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function A1(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lp(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function E1(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function lp(){return`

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
	`}function h2(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===uu||a===du,o=a===ys||a===_s;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new As(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new As(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function u2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ms("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function d2(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let x=v[f+0],y=v[f+1],b=v[f+2];l.push(x,y,y,b,b,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let x=f+0,y=f+1,b=f+2;l.push(x,y,y,b,b,x)}}}let p=new(Hd(l)?Il:Pl)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function p2(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function f2(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function m2(n,e,t){let i=new WeakMap,r=new Ze;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(s);if(u===void 0||u.count!==h){let M=function(){C.dispose(),i.delete(s),s.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let y=s.attributes.position.count*x,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*b*4*h),C=new Ia(R,y,b,h);C.type=di,C.needsUpdate=!0;let O=4*x;for(let U=0;U<h;U++){let A=v[U],F=f[U],j=g[U],H=y*b*4*U;for(let $=0;$<A.count;$++){let q=$*O;d===!0&&(r.fromBufferAttribute(A,$),R[H+q+0]=r.x,R[H+q+1]=r.y,R[H+q+2]=r.z,R[H+q+3]=0),p===!0&&(r.fromBufferAttribute(F,$),R[H+q+4]=r.x,R[H+q+5]=r.y,R[H+q+6]=r.z,R[H+q+7]=0),m===!0&&(r.fromBufferAttribute(j,$),R[H+q+8]=r.x,R[H+q+9]=r.y,R[H+q+10]=r.z,R[H+q+11]=j.itemSize===4?r.w:1)}}u={count:h,texture:C,size:new Se(y,b)},i.set(s,u),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function g2(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var X1=new Zt,C1=new Fl(1,1),j1=new Ia,$1=new uo,Y1=new Dl,R1=[],L1=[],P1=new Float32Array(16),I1=new Float32Array(9),D1=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=R1[r];if(a===void 0&&(a=new Float32Array(r),R1[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cu(n,e){let t=L1[e];t===void 0&&(t=new Int32Array(e),L1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2fv(this.addr,e),Wn(t,e)}}function y2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;n.uniform3fv(this.addr,e),Wn(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4fv(this.addr,e),Wn(t,e)}}function M2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wn(t,e)}else{if(Hn(t,i))return;D1.set(i),n.uniformMatrix2fv(this.addr,!1,D1),Wn(t,i)}}function b2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wn(t,e)}else{if(Hn(t,i))return;I1.set(i),n.uniformMatrix3fv(this.addr,!1,I1),Wn(t,i)}}function S2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wn(t,e)}else{if(Hn(t,i))return;P1.set(i),n.uniformMatrix4fv(this.addr,!1,P1),Wn(t,i)}}function w2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function T2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2iv(this.addr,e),Wn(t,e)}}function A2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;n.uniform3iv(this.addr,e),Wn(t,e)}}function E2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4iv(this.addr,e),Wn(t,e)}}function C2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2uiv(this.addr,e),Wn(t,e)}}function L2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;n.uniform3uiv(this.addr,e),Wn(t,e)}}function P2(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4uiv(this.addr,e),Wn(t,e)}}function I2(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(C1.compareFunction=kd,a=C1):a=X1,t.setTexture2D(e||a,r)}function D2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$1,r)}function U2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Y1,r)}function z2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||j1,r)}function F2(n,e){n.uniform1fv(this.addr,e)}function N2(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function B2(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function O2(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function k2(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V2(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G2(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H2(n,e){n.uniform1iv(this.addr,e)}function W2(n,e){n.uniform2iv(this.addr,e)}function q2(n,e){n.uniform3iv(this.addr,e)}function X2(n,e){n.uniform4iv(this.addr,e)}function j2(n,e){n.uniform1uiv(this.addr,e)}function $2(n,e){n.uniform2uiv(this.addr,e)}function Y2(n,e){n.uniform3uiv(this.addr,e)}function Z2(n,e){n.uniform4uiv(this.addr,e)}function J2(n,e,t){let i=this.cache,r=e.length,a=Cu(t,r);Hn(i,a)||(n.uniform1iv(this.addr,a),Wn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||X1,a[s])}function K2(n,e,t){let i=this.cache,r=e.length,a=Cu(t,r);Hn(i,a)||(n.uniform1iv(this.addr,a),Wn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||$1,a[s])}function Q2(n,e,t){let i=this.cache,r=e.length,a=Cu(t,r);Hn(i,a)||(n.uniform1iv(this.addr,a),Wn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Y1,a[s])}function ey(n,e,t){let i=this.cache,r=e.length,a=Cu(t,r);Hn(i,a)||(n.uniform1iv(this.addr,a),Wn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||j1,a[s])}var ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return v2;case 35664:return x2;case 35665:return y2;case 35666:return _2;case 35674:return M2;case 35675:return b2;case 35676:return S2;case 5124:case 35670:return w2;case 35667:case 35671:return T2;case 35668:case 35672:return A2;case 35669:case 35673:return E2;case 5125:return C2;case 36294:return R2;case 36295:return L2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return z2}})(t.type)}},tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return F2;case 35664:return N2;case 35665:return B2;case 35666:return O2;case 35674:return k2;case 35675:return V2;case 35676:return G2;case 5124:case 35670:return H2;case 35667:case 35671:return W2;case 35668:case 35672:return q2;case 35669:case 35673:return X2;case 5125:return j2;case 36294:return $2;case 36295:return Y2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return K2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return ey}})(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function U1(n,e){n.seq.push(e),n.map[e.id]=e}function ty(n,e,t){let i=n.name,r=i.length;for(Qd.lastIndex=0;;){let a=Qd.exec(i),s=Qd.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){U1(t,l===void 0?new ep(o,n,e):new tp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new np(o),U1(t,h)),t=h}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);ty(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function z1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ny=0,F1=new Qe;function N1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function iy(n,e){let t=(function(i){Dt._getMatrix(F1,Dt.workingColorSpace,i);let r=`mat3( ${F1.elements.map((a=>a.toFixed(4)))} )`;switch(Dt.getTransfer(i)){case El:return[r,"LinearTransferOETF"];case Xt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ry(n,e){let t;switch(e){case Hm:t="Linear";break;case Wm:t="Reinhard";break;case qm:t="Cineon";break;case hu:t="ACESFilmic";break;case jm:t="AgX";break;case $m:t="Neutral";break;case Xm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new D;function ay(){return Dt.getLuminanceCoefficients(Au),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Au.x.toFixed(4)}, ${Au.y.toFixed(4)}, ${Au.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nc(n){return n!==""}function B1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(sy,ly)}var oy=new Map;function ly(n,e){let t=vt[e];if(t===void 0){let i=oy.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return ip(t)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k1(n){return n.replace(cy,hy)}function hy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function V1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uy(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(F){let j="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===rd?j="SHADOWMAP_TYPE_PCF":F.shadowMapType===eu?j="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===Ur&&(j="SHADOWMAP_TYPE_VSM"),j})(t),l=(function(F){let j="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case ys:case _s:j="ENVMAP_TYPE_CUBE";break;case Ql:j="ENVMAP_TYPE_CUBE_UV"}return j})(t),h=(function(F){let j="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===_s&&(j="ENVMAP_MODE_REFRACTION"),j})(t),u=(function(F){let j="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case km:j="ENVMAP_BLENDING_MULTIPLY";break;case Vm:j="ENVMAP_BLENDING_MIX";break;case Gm:j="ENVMAP_BLENDING_ADD"}return j})(t),d=(function(F){let j=F.envMapCubeUVHeight;if(j===null)return null;let H=Math.log2(j)-2,$=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:$,maxMip:H}})(t),p=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nc).join(`
`)})(t),m=(function(F){let j=[];for(let H in F){let $=F[H];$!==!1&&j.push("#define "+H+" "+$)}return j.join(`
`)})(a),v=r.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nc).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nc).join(`
`),g.length>0&&(g+=`
`)):(f=[V1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nc).join(`
`),g=[V1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==la?"#define TONE_MAPPING":"",t.toneMapping!==la?vt.tonemapping_pars_fragment:"",t.toneMapping!==la?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nc).join(`
`)),s=ip(s),s=B1(s,t),s=O1(s,t),o=ip(o),o=B1(o,t),o=O1(o,t),s=k1(s),o=k1(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+f+s,b=x+g+o,R=z1(r,r.VERTEX_SHADER,y),C=z1(r,r.FRAGMENT_SHADER,b);function O(F){if(n.debug.checkShaderErrors){let j=r.getProgramInfoLog(v).trim(),H=r.getShaderInfoLog(R).trim(),$=r.getShaderInfoLog(C).trim(),q=!0,he=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,C);else{let oe=N1(r,R,"vertex"),ce=N1(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+j+`
`+oe+`
`+ce)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):H!==""&&$!==""||(he=!1);he&&(F.diagnostics={runnable:q,programLog:j,vertexShader:{log:H,prefix:f},fragmentShader:{log:$,prefix:g}})}r.deleteShader(R),r.deleteShader(C),M=new Eo(r,v),U=(function(j,H){let $={},q=j.getProgramParameter(H,j.ACTIVE_ATTRIBUTES);for(let he=0;he<q;he++){let oe=j.getActiveAttrib(H,he),ce=oe.name,se=1;oe.type===j.FLOAT_MAT2&&(se=2),oe.type===j.FLOAT_MAT3&&(se=3),oe.type===j.FLOAT_MAT4&&(se=4),$[ce]={type:oe.type,location:j.getAttribLocation(H,ce),locationSize:se}}return $})(r,v)}let M,U;r.attachShader(v,R),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return M===void 0&&O(this),M},this.getAttributes=function(){return U===void 0&&O(this),U};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(v,37297)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}var dy=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ap(e),t.set(e,i)),i}},ap=class{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}};function py(n,e,t,i,r,a,s){let o=new Ll,c=new rp,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,y,b){let R=y.fog,C=b.geometry,O=f.isMeshStandardMaterial?y.environment:null,M=(f.isMeshStandardMaterial?t:e).get(f.envMap||O),U=M&&M.mapping===Ql?M.image.height:null,A=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let F=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=F!==void 0?F.length:0,H,$,q,he,oe=0;if(C.morphAttributes.position!==void 0&&(oe=1),C.morphAttributes.normal!==void 0&&(oe=2),C.morphAttributes.color!==void 0&&(oe=3),A){let Ht=er[A];H=Ht.vertexShader,$=Ht.fragmentShader}else H=f.vertexShader,$=f.fragmentShader,c.update(f),q=c.getVertexShaderID(f),he=c.getFragmentShaderID(f);let ce=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ee=b.isInstancedMesh===!0,X=b.isBatchedMesh===!0,Q=!!f.map,ve=!!f.matcap,J=!!M,pe=!!f.aoMap,P=!!f.lightMap,S=!!f.bumpMap,B=!!f.normalMap,k=!!f.displacementMap,I=!!f.emissiveMap,E=!!f.metalnessMap,_=!!f.roughnessMap,L=f.anisotropy>0,G=f.clearcoat>0,re=f.dispersion>0,V=f.iridescence>0,w=f.sheen>0,T=f.transmission>0,W=L&&!!f.anisotropyMap,K=G&&!!f.clearcoatMap,Z=G&&!!f.clearcoatNormalMap,te=G&&!!f.clearcoatRoughnessMap,de=V&&!!f.iridescenceMap,me=V&&!!f.iridescenceThicknessMap,be=w&&!!f.sheenColorMap,ae=w&&!!f.sheenRoughnessMap,we=!!f.specularMap,Pe=!!f.specularColorMap,ye=!!f.specularIntensityMap,Me=T&&!!f.transmissionMap,Ce=T&&!!f.thicknessMap,De=!!f.gradientMap,Xe=!!f.alphaMap,it=f.alphaTest>0,Ge=!!f.alphaHash,at=!!f.extensions,ut=la;f.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(ut=n.toneMapping));let Y={shaderID:A,shaderType:f.type,shaderName:f.name,vertexShader:H,fragmentShader:$,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:he,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:X,batchingColor:X&&b._colorsTexture!==null,instancing:ee,instancingColor:ee&&b.instanceColor!==null,instancingMorph:ee&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:na,alphaToCoverage:!!f.alphaToCoverage,map:Q,matcap:ve,envMap:J,envMapMode:J&&M.mapping,envMapCubeUVHeight:U,aoMap:pe,lightMap:P,bumpMap:S,normalMap:B,displacementMap:d&&k,emissiveMap:I,normalMapObjectSpace:B&&f.normalMapType===a1,normalMapTangentSpace:B&&f.normalMapType===r1,metalnessMap:E,roughnessMap:_,anisotropy:L,anisotropyMap:W,clearcoat:G,clearcoatMap:K,clearcoatNormalMap:Z,clearcoatRoughnessMap:te,dispersion:re,iridescence:V,iridescenceMap:de,iridescenceThicknessMap:me,sheen:w,sheenColorMap:be,sheenRoughnessMap:ae,specularMap:we,specularColorMap:Pe,specularIntensityMap:ye,transmission:T,transmissionMap:Me,thicknessMap:Ce,gradientMap:De,opaque:f.transparent===!1&&f.blending===Zl&&f.alphaToCoverage===!1,alphaMap:Xe,alphaTest:it,alphaHash:Ge,combine:f.combine,mapUv:Q&&v(f.map.channel),aoMapUv:pe&&v(f.aoMap.channel),lightMapUv:P&&v(f.lightMap.channel),bumpMapUv:S&&v(f.bumpMap.channel),normalMapUv:B&&v(f.normalMap.channel),displacementMapUv:k&&v(f.displacementMap.channel),emissiveMapUv:I&&v(f.emissiveMap.channel),metalnessMapUv:E&&v(f.metalnessMap.channel),roughnessMapUv:_&&v(f.roughnessMap.channel),anisotropyMapUv:W&&v(f.anisotropyMap.channel),clearcoatMapUv:K&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(f.sheenRoughnessMap.channel),specularMapUv:we&&v(f.specularMap.channel),specularColorMapUv:Pe&&v(f.specularColorMap.channel),specularIntensityMapUv:ye&&v(f.specularIntensityMap.channel),transmissionMapUv:Me&&v(f.transmissionMap.channel),thicknessMapUv:Ce&&v(f.thicknessMap.channel),alphaMapUv:Xe&&v(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(B||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!C.attributes.uv&&(Q||Xe),fog:!!R,useFog:f.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:se,skinning:b.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:oe,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Q&&f.map.isVideoTexture===!0&&Dt.getTransfer(f.map.colorSpace)===Xt,decodeVideoTextureEmissive:I&&f.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(f.emissiveMap.colorSpace)===Xt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===qt,flipSided:f.side===Ai,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:at&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&f.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(g,f),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],x;if(g){let y=er[g];x=x1.clone(y.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let y=0,b=h.length;y<b;y++){let R=h[y];if(R.cacheKey===g){x=R,++x.usedTimes;break}}return x===void 0&&(x=new uy(n,g,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function fy(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function H1(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||my),i.length>1&&i.sort(o||G1),r.length>1&&r.sort(o||G1)}}}function gy(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new H1,n.set(e,[r])):t>=i.length?(r=new H1,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var xy=0;function yy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _y(n){let e=new vy,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Ne,s=new Ne;return{setup:function(o){let c=0,l=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,x=0,y=0,b=0,R=0;o.sort(yy);for(let O=0,M=o.length;O<M;O++){let U=o[O],A=U.color,F=U.intensity,j=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=A.r*F,l+=A.g*F,h+=A.b*F;else if(U.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(U.sh.coefficients[$],F);R++}else if(U.isDirectionalLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,he=t.get(U);he.shadowIntensity=q.intensity,he.shadowBias=q.bias,he.shadowNormalBias=q.normalBias,he.shadowRadius=q.radius,he.shadowMapSize=q.mapSize,i.directionalShadow[u]=he,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=U.shadow.matrix,f++}i.directional[u]=$,u++}else if(U.isSpotLight){let $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(A).multiplyScalar(F),$.distance=j,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,i.spot[p]=$;let q=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,q.updateMatrices(U),U.castShadow&&b++),i.spotLightMatrix[p]=q.matrix,U.castShadow){let he=t.get(U);he.shadowIntensity=q.intensity,he.shadowBias=q.bias,he.shadowNormalBias=q.normalBias,he.shadowRadius=q.radius,he.shadowMapSize=q.mapSize,i.spotShadow[p]=he,i.spotShadowMap[p]=H,x++}p++}else if(U.isRectAreaLight){let $=e.get(U);$.color.copy(A).multiplyScalar(F),$.halfWidth.set(.5*U.width,0,0),$.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=$,m++}else if(U.isPointLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){let q=U.shadow,he=t.get(U);he.shadowIntensity=q.intensity,he.shadowBias=q.bias,he.shadowNormalBias=q.normalBias,he.shadowRadius=q.radius,he.shadowMapSize=q.mapSize,he.shadowCameraNear=q.camera.near,he.shadowCameraFar=q.camera.far,i.pointShadow[d]=he,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=U.shadow.matrix,g++}i.point[d]=$,d++}else if(U.isHemisphereLight){let $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(F),$.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[v]=$,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let C=i.hash;C.directionalLength===u&&C.pointLength===d&&C.spotLength===p&&C.rectAreaLength===m&&C.hemiLength===v&&C.numDirectionalShadows===f&&C.numPointShadows===g&&C.numSpotShadows===x&&C.numSpotMaps===y&&C.numLightProbes===R||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,C.directionalLength=u,C.pointLength=d,C.spotLength=p,C.rectAreaLength=m,C.hemiLength=v,C.numDirectionalShadows=f,C.numPointShadows=g,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=R,i.version=xy++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),l++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function W1(n){let e=new _y(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function My(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new W1(n),e.set(t,[a])):i>=r.length?(a=new W1(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function by(n,e,t){let i=new sa,r=new Se,a=new Se,s=new Ze,o=new Gh({depthPacking:i1}),c=new Hh,l={},h=t.maxTextureSize,u={[Mo]:Ai,[Ai]:Mo,[qt]:qt},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let g=this.type;function x(C,O){let M=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new En(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(O,null,M,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(O,null,M,p,v,null)}function y(C,O,M,U){let A=null,F=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)A=F;else if(A=M.isPointLight===!0?c:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let j=A.uuid,H=O.uuid,$=l[j];$===void 0&&($={},l[j]=$);let q=$[H];q===void 0&&(q=A.clone(),$[H]=q,O.addEventListener("dispose",R)),A=q}return A.visible=O.visible,A.wireframe=O.wireframe,A.side=U===Ur?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:u[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(n.properties.get(A).light=M),A}function b(C,O,M,U,A){if(C.visible===!1)return;if(C.layers.test(O.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===Ur)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let j=e.update(C),H=C.material;if(Array.isArray(H)){let $=j.groups;for(let q=0,he=$.length;q<he;q++){let oe=$[q],ce=H[oe.materialIndex];if(ce&&ce.visible){let se=y(C,ce,U,A);C.onBeforeShadow(n,C,O,M,j,se,oe),n.renderBufferDirect(M,null,j,se,C,oe),C.onAfterShadow(n,C,O,M,j,se,oe)}}}else if(H.visible){let $=y(C,H,U,A);C.onBeforeShadow(n,C,O,M,j,$,null),n.renderBufferDirect(M,null,j,$,C,null),C.onAfterShadow(n,C,O,M,j,$,null)}}let F=C.children;for(let j=0,H=F.length;j<H;j++)b(F[j],O,M,U,A)}function R(C){C.target.removeEventListener("dispose",R);for(let O in l){let M=l[O],U=C.target.uuid;U in M&&(M[U].dispose(),delete M[U])}}this.render=function(C,O,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;let U=n.getRenderTarget(),A=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),j=n.state;j.setBlending(Fa),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let H=g!==Ur&&this.type===Ur,$=g===Ur&&this.type!==Ur;for(let q=0,he=C.length;q<he;q++){let oe=C[q],ce=oe.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;r.copy(ce.mapSize);let se=ce.getFrameExtents();if(r.multiply(se),a.copy(ce.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/se.x),r.x=a.x*se.x,ce.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/se.y),r.y=a.y*se.y,ce.mapSize.y=a.y)),ce.map===null||H===!0||$===!0){let X=this.type!==Ur?{minFilter:$i,magFilter:$i}:{};ce.map!==null&&ce.map.dispose(),ce.map=new En(r.x,r.y,X),ce.map.texture.name=oe.name+".shadowMap",ce.camera.updateProjectionMatrix()}n.setRenderTarget(ce.map),n.clear();let ee=ce.getViewportCount();for(let X=0;X<ee;X++){let Q=ce.getViewport(X);s.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),j.viewport(s),ce.updateMatrices(oe,X),i=ce.getFrustum(),b(O,M,ce.camera,oe,this.type)}ce.isPointLightShadow!==!0&&this.type===Ur&&x(ce,M),ce.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(U,A,F)}}var Sy={[iu]:ru,[au]:lu,[su]:cu,[Kl]:ou,[ru]:iu,[lu]:au,[cu]:su,[ou]:Kl};function wy(n,e){let t=new function(){let _=!1,L=new Ze,G=null,re=new Ze(0,0,0,0);return{setMask:function(V){G===V||_||(n.colorMask(V,V,V,V),G=V)},setLocked:function(V){_=V},setClear:function(V,w,T,W,K){K===!0&&(V*=W,w*=W,T*=W),L.set(V,w,T,W),re.equals(L)===!1&&(n.clearColor(V,w,T,W),re.copy(L))},reset:function(){_=!1,G=null,re.set(-1,0,0,0)}}},i=new function(){let _=!1,L=!1,G=null,re=null,V=null;return{setReversed:function(w){if(L!==w){let T=e.get("EXT_clip_control");L?T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT):T.clipControlEXT(T.LOWER_LEFT_EXT,T.NEGATIVE_ONE_TO_ONE_EXT);let W=V;V=null,this.setClear(W)}L=w},getReversed:function(){return L},setTest:function(w){w?J(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(w){G===w||_||(n.depthMask(w),G=w)},setFunc:function(w){if(L&&(w=Sy[w]),re!==w){switch(w){case iu:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case Kl:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case lu:n.depthFunc(n.GREATER);break;case cu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=w}},setLocked:function(w){_=w},setClear:function(w){V!==w&&(L&&(w=1-w),n.clearDepth(w),V=w)},reset:function(){_=!1,G=null,re=null,V=null,L=!1}}},r=new function(){let _=!1,L=null,G=null,re=null,V=null,w=null,T=null,W=null,K=null;return{setTest:function(Z){_||(Z?J(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Z){L===Z||_||(n.stencilMask(Z),L=Z)},setFunc:function(Z,te,de){G===Z&&re===te&&V===de||(n.stencilFunc(Z,te,de),G=Z,re=te,V=de)},setOp:function(Z,te,de){w===Z&&T===te&&W===de||(n.stencilOp(Z,te,de),w=Z,T=te,W=de)},setLocked:function(Z){_=Z},setClear:function(Z){K!==Z&&(n.clearStencil(Z),K=Z)},reset:function(){_=!1,L=null,G=null,re=null,V=null,w=null,T=null,W=null,K=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,y=null,b=new Ye(0,0,0),R=0,C=!1,O=null,M=null,U=null,A=null,F=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=$>=2);let he=null,oe={},ce=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),ee=new Ze().fromArray(ce),X=new Ze().fromArray(se);function Q(_,L,G,re){let V=new Uint8Array(4),w=n.createTexture();n.bindTexture(_,w),n.texParameteri(_,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(_,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let T=0;T<G;T++)_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(L+T,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return w}let ve={};function J(_){o[_]!==!0&&(n.enable(_),o[_]=!0)}function pe(_){o[_]!==!1&&(n.disable(_),o[_]=!1)}ve[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),J(n.DEPTH_TEST),i.setFunc(Kl),k(!1),I(id),J(n.CULL_FACE),B(Fa);let P={[bo]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Em]:n.FUNC_REVERSE_SUBTRACT};P[Cm]=n.MIN,P[Rm]=n.MAX;let S={[oa]:n.ZERO,[Ba]:n.ONE,[tu]:n.SRC_COLOR,[nu]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[Dm]:n.DST_COLOR,[Pm]:n.DST_ALPHA,[Lm]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Im]:n.ONE_MINUS_DST_ALPHA,[Fm]:n.CONSTANT_COLOR,[Nm]:n.ONE_MINUS_CONSTANT_COLOR,[Bm]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function B(_,L,G,re,V,w,T,W,K,Z){if(_!==Fa){if(d===!1&&(J(n.BLEND),d=!0),_===Na)V=V||L,w=w||G,T=T||re,L===m&&V===g||(n.blendEquationSeparate(P[L],P[V]),m=L,g=V),G===v&&re===f&&w===x&&T===y||(n.blendFuncSeparate(S[G],S[re],S[w],S[T]),v=G,f=re,x=w,y=T),W.equals(b)!==!1&&K===R||(n.blendColor(W.r,W.g,W.b,K),b.copy(W),R=K),p=_,C=!1;else if(_!==p||Z!==C){if(m===bo&&g===bo||(n.blendEquation(n.FUNC_ADD),m=bo,g=bo),Z)switch(_){case Zl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}else switch(_){case Zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}v=null,f=null,x=null,y=null,b.set(0,0,0),R=0,p=_,C=Z}}else d===!0&&(pe(n.BLEND),d=!1)}function k(_){O!==_&&(_?n.frontFace(n.CW):n.frontFace(n.CCW),O=_)}function I(_){_!==wm?(J(n.CULL_FACE),_!==M&&(_===id?n.cullFace(n.BACK):_===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),M=_}function E(_,L,G){_?(J(n.POLYGON_OFFSET_FILL),A===L&&F===G||(n.polygonOffset(L,G),A=L,F=G)):pe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:J,disable:pe,bindFramebuffer:function(_,L){return c[_]!==L&&(n.bindFramebuffer(_,L),c[_]=L,_===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=L),_===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(_,L){let G=h,re=!1;if(_){G=l.get(L),G===void 0&&(G=[],l.set(L,G));let V=_.textures;if(G.length!==V.length||G[0]!==n.COLOR_ATTACHMENT0){for(let w=0,T=V.length;w<T;w++)G[w]=n.COLOR_ATTACHMENT0+w;G.length=V.length,re=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,re=!0);re&&n.drawBuffers(G)},useProgram:function(_){return u!==_&&(n.useProgram(_),u=_,!0)},setBlending:B,setMaterial:function(_,L){_.side===qt?pe(n.CULL_FACE):J(n.CULL_FACE);let G=_.side===Ai;L&&(G=!G),k(G),_.blending===Zl&&_.transparent===!1?B(Fa):B(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),i.setFunc(_.depthFunc),i.setTest(_.depthTest),i.setMask(_.depthWrite),t.setMask(_.colorWrite);let re=_.stencilWrite;r.setTest(re),re&&(r.setMask(_.stencilWriteMask),r.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),r.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),E(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:I,setLineWidth:function(_){_!==U&&(H&&n.lineWidth(_),U=_)},setPolygonOffset:E,setScissorTest:function(_){_?J(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)},activeTexture:function(_){_===void 0&&(_=n.TEXTURE0+j-1),he!==_&&(n.activeTexture(_),he=_)},bindTexture:function(_,L,G){G===void 0&&(G=he===null?n.TEXTURE0+j-1:he);let re=oe[G];re===void 0&&(re={type:void 0,texture:void 0},oe[G]=re),re.type===_&&re.texture===L||(he!==G&&(n.activeTexture(G),he=G),n.bindTexture(_,L||ve[_]),re.type=_,re.texture=L)},unbindTexture:function(){let _=oe[he];_!==void 0&&_.type!==void 0&&(n.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},updateUBOMapping:function(_,L){let G=s.get(L);G===void 0&&(G=new WeakMap,s.set(L,G));let re=G.get(_);re===void 0&&(re=n.getUniformBlockIndex(L,_.name),G.set(_,re))},uniformBlockBinding:function(_,L){let G=s.get(L).get(_);a.get(L)!==G&&(n.uniformBlockBinding(L,G,_.__bindingPointIndex),a.set(L,G))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},scissor:function(_){ee.equals(_)===!1&&(n.scissor(_.x,_.y,_.z,_.w),ee.copy(_))},viewport:function(_){X.equals(_)===!1&&(n.viewport(_.x,_.y,_.z,_.w),X.copy(_))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},he=null,oe={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,y=null,b=new Ye(0,0,0),R=0,C=!1,O=null,M=null,U=null,A=null,F=null,ee.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Ty(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return p?new OffscreenCanvas(P,S):ho("canvas")}function v(P,S,B){let k=1,I=pe(P);if((I.width>B||I.height>B)&&(k=B/Math.max(I.width,I.height)),k<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let E=Math.floor(k*I.width),_=Math.floor(k*I.height);u===void 0&&(u=m(E,_));let L=S?m(E,_):u;return L.width=E,L.height=_,L.getContext("2d").drawImage(P,0,0,E,_),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+E+"x"+_+")."),L}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),P}return P}function f(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,S,B,k,I=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let E=S;if(S===n.RED&&(B===n.FLOAT&&(E=n.R32F),B===n.HALF_FLOAT&&(E=n.R16F),B===n.UNSIGNED_BYTE&&(E=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(E=n.R8UI),B===n.UNSIGNED_SHORT&&(E=n.R16UI),B===n.UNSIGNED_INT&&(E=n.R32UI),B===n.BYTE&&(E=n.R8I),B===n.SHORT&&(E=n.R16I),B===n.INT&&(E=n.R32I)),S===n.RG&&(B===n.FLOAT&&(E=n.RG32F),B===n.HALF_FLOAT&&(E=n.RG16F),B===n.UNSIGNED_BYTE&&(E=n.RG8)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(E=n.RG8UI),B===n.UNSIGNED_SHORT&&(E=n.RG16UI),B===n.UNSIGNED_INT&&(E=n.RG32UI),B===n.BYTE&&(E=n.RG8I),B===n.SHORT&&(E=n.RG16I),B===n.INT&&(E=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(E=n.RGB8UI),B===n.UNSIGNED_SHORT&&(E=n.RGB16UI),B===n.UNSIGNED_INT&&(E=n.RGB32UI),B===n.BYTE&&(E=n.RGB8I),B===n.SHORT&&(E=n.RGB16I),B===n.INT&&(E=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(E=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(E=n.RGBA16UI),B===n.UNSIGNED_INT&&(E=n.RGBA32UI),B===n.BYTE&&(E=n.RGBA8I),B===n.SHORT&&(E=n.RGBA16I),B===n.INT&&(E=n.RGBA32I)),S===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(E=n.RGB9_E5),S===n.RGBA){let _=I?El:Dt.getTransfer(k);B===n.FLOAT&&(E=n.RGBA32F),B===n.HALF_FLOAT&&(E=n.RGBA16F),B===n.UNSIGNED_BYTE&&(E=_===Xt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(E=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(E=n.RGB5_A1)}return E!==n.R16F&&E!==n.R32F&&E!==n.RG16F&&E!==n.RG32F&&E!==n.RGBA16F&&E!==n.RGBA32F||e.get("EXT_color_buffer_float"),E}function b(P,S){let B;return P?S===null||S===Oa||S===wo?B=n.DEPTH24_STENCIL8:S===di?B=n.DEPTH32F_STENCIL8:S===So&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oa||S===wo?B=n.DEPTH_COMPONENT24:S===di?B=n.DEPTH_COMPONENT32F:S===So&&(B=n.DEPTH_COMPONENT16),B}function R(P,S){return f(P)===!0||P.isFramebufferTexture&&P.minFilter!==$i&&P.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=P.target;S.removeEventListener("dispose",C),(function(B){let k=i.get(B);if(k.__webglInit===void 0)return;let I=B.source,E=d.get(I);if(E){let _=E[k.__cacheKey];_.usedTimes--,_.usedTimes===0&&M(B),Object.keys(E).length===0&&d.delete(I)}i.remove(B)})(S),S.isVideoTexture&&h.delete(S)}function O(P){let S=P.target;S.removeEventListener("dispose",O),(function(B){let k=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(k.__webglFramebuffer[E]))for(let _=0;_<k.__webglFramebuffer[E].length;_++)n.deleteFramebuffer(k.__webglFramebuffer[E][_]);else n.deleteFramebuffer(k.__webglFramebuffer[E]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[E])}else{if(Array.isArray(k.__webglFramebuffer))for(let E=0;E<k.__webglFramebuffer.length;E++)n.deleteFramebuffer(k.__webglFramebuffer[E]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let E=0;E<k.__webglColorRenderbuffer.length;E++)k.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[E]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let I=B.textures;for(let E=0,_=I.length;E<_;E++){let L=i.get(I[E]);L.__webglTexture&&(n.deleteTexture(L.__webglTexture),s.memory.textures--),i.remove(I[E])}i.remove(B)})(S)}function M(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let B=P.source;delete d.get(B)[S.__cacheKey],s.memory.textures--}let U=0;function A(P,S){let B=i.get(P);if(P.isVideoTexture&&(function(k){let I=s.render.frame;h.get(k)!==I&&(h.set(k,I),k.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let k=P.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void he(B,P,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}let F={[On]:n.REPEAT,[oo]:n.CLAMP_TO_EDGE,[Mh]:n.MIRRORED_REPEAT},j={[$i]:n.NEAREST,[Zm]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[pu]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},H={[s1]:n.NEVER,[d1]:n.ALWAYS,[o1]:n.LESS,[kd]:n.LEQUAL,[l1]:n.EQUAL,[u1]:n.GEQUAL,[c1]:n.GREATER,[h1]:n.NOTEQUAL};function $(P,S){if(S.type!==di||e.has("OES_texture_float_linear")!==!1||S.magFilter!==hn&&S.magFilter!==pu&&S.magFilter!==ec&&S.magFilter!==Gn&&S.minFilter!==hn&&S.minFilter!==pu&&S.minFilter!==ec&&S.minFilter!==Gn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,F[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,F[S.wrapT]),P!==n.TEXTURE_3D&&P!==n.TEXTURE_2D_ARRAY||n.texParameteri(P,n.TEXTURE_WRAP_R,F[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,j[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,H[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$i||S.minFilter!==ec&&S.minFilter!==Gn||S.type===di&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function q(P,S){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));let k=S.source,I=d.get(k);I===void 0&&(I={},d.set(k,I));let E=(function(_){let L=[];return L.push(_.wrapS),L.push(_.wrapT),L.push(_.wrapR||0),L.push(_.magFilter),L.push(_.minFilter),L.push(_.anisotropy),L.push(_.internalFormat),L.push(_.format),L.push(_.type),L.push(_.generateMipmaps),L.push(_.premultiplyAlpha),L.push(_.flipY),L.push(_.unpackAlignment),L.push(_.colorSpace),L.join()})(S);if(E!==P.__cacheKey){I[E]===void 0&&(I[E]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),I[E].usedTimes++;let _=I[P.__cacheKey];_!==void 0&&(I[P.__cacheKey].usedTimes--,_.usedTimes===0&&M(S)),P.__cacheKey=E,P.__webglTexture=I[E].texture}return B}function he(P,S,B){let k=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(k=n.TEXTURE_3D);let I=q(P,S),E=S.source;t.bindTexture(k,P.__webglTexture,n.TEXTURE0+B);let _=i.get(E);if(E.version!==_.__version||I===!0){t.activeTexture(n.TEXTURE0+B);let L=Dt.getPrimaries(Dt.workingColorSpace),G=S.colorSpace===ca?null:Dt.getPrimaries(S.colorSpace),re=S.colorSpace===ca||L===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let V=v(S.image,!1,r.maxTextureSize);V=J(S,V);let w=a.convert(S.format,S.colorSpace),T=a.convert(S.type),W,K=y(S.internalFormat,w,T,S.colorSpace,S.isVideoTexture);$(k,S);let Z=S.mipmaps,te=S.isVideoTexture!==!0,de=_.__version===void 0||I===!0,me=E.dataReady,be=R(S,V);if(S.isDepthTexture)K=b(S.format===us,S.type),de&&(te?t.texStorage2D(n.TEXTURE_2D,1,K,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,K,V.width,V.height,0,w,T,null));else if(S.isDataTexture)if(Z.length>0){te&&de&&t.texStorage2D(n.TEXTURE_2D,be,K,Z[0].width,Z[0].height);for(let ae=0,we=Z.length;ae<we;ae++)W=Z[ae],te?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,w,T,W.data):t.texImage2D(n.TEXTURE_2D,ae,K,W.width,W.height,0,w,T,W.data);S.generateMipmaps=!1}else te?(de&&t.texStorage2D(n.TEXTURE_2D,be,K,V.width,V.height),me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,w,T,V.data)):t.texImage2D(n.TEXTURE_2D,0,K,V.width,V.height,0,w,T,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){te&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,K,Z[0].width,Z[0].height,V.depth);for(let ae=0,we=Z.length;ae<we;ae++)if(W=Z[ae],S.format!==_n)if(w!==null)if(te){if(me)if(S.layerUpdates.size>0){let Pe=jd(W.width,W.height,S.format,S.type);for(let ye of S.layerUpdates){let Me=W.data.subarray(ye*Pe/W.data.BYTES_PER_ELEMENT,(ye+1)*Pe/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ye,W.width,W.height,1,w,Me)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,V.depth,w,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,K,W.width,W.height,V.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,V.depth,w,T,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,K,W.width,W.height,V.depth,0,w,T,W.data)}else{te&&de&&t.texStorage2D(n.TEXTURE_2D,be,K,Z[0].width,Z[0].height);for(let ae=0,we=Z.length;ae<we;ae++)W=Z[ae],S.format!==_n?w!==null?te?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,w,W.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,K,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,w,T,W.data):t.texImage2D(n.TEXTURE_2D,ae,K,W.width,W.height,0,w,T,W.data)}else if(S.isDataArrayTexture)if(te){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,K,V.width,V.height,V.depth),me)if(S.layerUpdates.size>0){let ae=jd(V.width,V.height,S.format,S.type);for(let we of S.layerUpdates){let Pe=V.data.subarray(we*ae/V.data.BYTES_PER_ELEMENT,(we+1)*ae/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,V.width,V.height,1,w,T,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,w,T,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,V.width,V.height,V.depth,0,w,T,V.data);else if(S.isData3DTexture)te?(de&&t.texStorage3D(n.TEXTURE_3D,be,K,V.width,V.height,V.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,w,T,V.data)):t.texImage3D(n.TEXTURE_3D,0,K,V.width,V.height,V.depth,0,w,T,V.data);else if(S.isFramebufferTexture){if(de)if(te)t.texStorage2D(n.TEXTURE_2D,be,K,V.width,V.height);else{let ae=V.width,we=V.height;for(let Pe=0;Pe<be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,K,ae,we,0,w,T,null),ae>>=1,we>>=1}}else if(Z.length>0){if(te&&de){let ae=pe(Z[0]);t.texStorage2D(n.TEXTURE_2D,be,K,ae.width,ae.height)}for(let ae=0,we=Z.length;ae<we;ae++)W=Z[ae],te?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,w,T,W):t.texImage2D(n.TEXTURE_2D,ae,K,w,T,W);S.generateMipmaps=!1}else if(te){if(de){let ae=pe(V);t.texStorage2D(n.TEXTURE_2D,be,K,ae.width,ae.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,w,T,V)}else t.texImage2D(n.TEXTURE_2D,0,K,w,T,V);f(S)&&g(k),_.__version=E.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function oe(P,S,B,k,I,E){let _=a.convert(B.format,B.colorSpace),L=a.convert(B.type),G=y(B.internalFormat,_,L,B.colorSpace),re=i.get(S),V=i.get(B);if(V.__renderTarget=S,!re.__hasExternalTextures){let w=Math.max(1,S.width>>E),T=Math.max(1,S.height>>E);I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?t.texImage3D(I,E,G,w,T,S.depth,0,_,L,null):t.texImage2D(I,E,G,w,T,0,_,L,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,I,V.__webglTexture,0,Q(S)):(I===n.TEXTURE_2D||I>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,I,V.__webglTexture,E),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let k=S.depthTexture,I=k&&k.isDepthTexture?k.type:null,E=b(S.stencilBuffer,I),_=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=Q(S);ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,E,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,E,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,E,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,P)}else{let k=S.textures;for(let I=0;I<k.length;I++){let E=k[I],_=a.convert(E.format,E.colorSpace),L=a.convert(E.type),G=y(E.internalFormat,_,L,E.colorSpace),re=Q(S);B&&ve(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,G,S.width,S.height):ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,G,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,G,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(P){let S=i.get(P),B=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let k=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),k){let I=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,k.removeEventListener("dispose",I)};k.addEventListener("dispose",I),S.__depthDisposeCallback=I}S.__boundDepthTexture=k}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=i.get(I.depthTexture);E.__renderTarget=I,E.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),A(I.depthTexture,0);let _=E.__webglTexture,L=Q(I);if(I.depthTexture.format===lo)ve(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_,0);else{if(I.depthTexture.format!==us)throw new Error("Unknown depthTexture format");ve(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_,0)}})(S.__webglFramebuffer,P)}else if(B){S.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[k]),S.__webglDepthbuffer[k]===void 0)S.__webglDepthbuffer[k]=n.createRenderbuffer(),ce(S.__webglDepthbuffer[k],P,!1);else{let I=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=S.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,E),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,E)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ce(S.__webglDepthbuffer,P,!1);else{let k=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,I)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ee=[],X=[];function Q(P){return Math.min(r.maxSamples,P.samples)}function ve(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(P,S){let B=P.colorSpace,k=P.format,I=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==na&&B!==ca&&(Dt.getTransfer(B)===Xt?k===_n&&I===xr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=function(){let P=U;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),U+=1,P},this.resetTextureUnits=function(){U=0},this.setTexture2D=A,this.setTexture2DArray=function(P,S){let B=i.get(P);P.version>0&&B.__version!==P.version?he(B,P,S):t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)},this.setTexture3D=function(P,S){let B=i.get(P);P.version>0&&B.__version!==P.version?he(B,P,S):t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)},this.setTextureCube=function(P,S){let B=i.get(P);P.version>0&&B.__version!==P.version?(function(k,I,E){if(I.image.length!==6)return;let _=q(k,I),L=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+E);let G=i.get(L);if(L.version!==G.__version||_===!0){t.activeTexture(n.TEXTURE0+E);let re=Dt.getPrimaries(Dt.workingColorSpace),V=I.colorSpace===ca?null:Dt.getPrimaries(I.colorSpace),w=I.colorSpace===ca||re===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let T=I.isCompressedTexture||I.image[0].isCompressedTexture,W=I.image[0]&&I.image[0].isDataTexture,K=[];for(let Me=0;Me<6;Me++)K[Me]=T||W?W?I.image[Me].image:I.image[Me]:v(I.image[Me],!0,r.maxCubemapSize),K[Me]=J(I,K[Me]);let Z=K[0],te=a.convert(I.format,I.colorSpace),de=a.convert(I.type),me=y(I.internalFormat,te,de,I.colorSpace),be=I.isVideoTexture!==!0,ae=G.__version===void 0||_===!0,we=L.dataReady,Pe,ye=R(I,Z);if($(n.TEXTURE_CUBE_MAP,I),T){be&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,me,Z.width,Z.height);for(let Me=0;Me<6;Me++){Pe=K[Me].mipmaps;for(let Ce=0;Ce<Pe.length;Ce++){let De=Pe[Ce];I.format!==_n?te!==null?be?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,De.width,De.height,te,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,me,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,0,0,De.width,De.height,te,de,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce,me,De.width,De.height,0,te,de,De.data)}}}else{if(Pe=I.mipmaps,be&&ae){Pe.length>0&&ye++;let Me=pe(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,me,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(W){be?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,K[Me].width,K[Me].height,te,de,K[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,me,K[Me].width,K[Me].height,0,te,de,K[Me].data);for(let Ce=0;Ce<Pe.length;Ce++){let De=Pe[Ce].image[Me].image;be?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,De.width,De.height,te,de,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,me,De.width,De.height,0,te,de,De.data)}}else{be?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te,de,K[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,me,te,de,K[Me]);for(let Ce=0;Ce<Pe.length;Ce++){let De=Pe[Ce];be?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,0,0,te,de,De.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce+1,me,te,de,De.image[Me])}}}f(I)&&g(n.TEXTURE_CUBE_MAP),G.__version=L.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version})(B,P,S):t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)},this.rebindTextures=function(P,S,B){let k=i.get(P);S!==void 0&&oe(k.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&se(P)},this.setupRenderTarget=function(P){let S=P.texture,B=i.get(P),k=i.get(S);P.addEventListener("dispose",O);let I=P.textures,E=P.isWebGLCubeRenderTarget===!0,_=I.length>1;if(_||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=S.version,s.memory.textures++),E){B.__webglFramebuffer=[];for(let L=0;L<6;L++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[L]=[];for(let G=0;G<S.mipmaps.length;G++)B.__webglFramebuffer[L][G]=n.createFramebuffer()}else B.__webglFramebuffer[L]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let L=0;L<S.mipmaps.length;L++)B.__webglFramebuffer[L]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(_)for(let L=0,G=I.length;L<G;L++){let re=i.get(I[L]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),s.memory.textures++)}if(P.samples>0&&ve(P)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let L=0;L<I.length;L++){let G=I[L];B.__webglColorRenderbuffer[L]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[L]);let re=a.convert(G.format,G.colorSpace),V=a.convert(G.type),w=y(G.internalFormat,re,V,G.colorSpace,P.isXRRenderTarget===!0),T=Q(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,T,w,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,B.__webglColorRenderbuffer[L])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(E){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),$(n.TEXTURE_CUBE_MAP,S);for(let L=0;L<6;L++)if(S.mipmaps&&S.mipmaps.length>0)for(let G=0;G<S.mipmaps.length;G++)oe(B.__webglFramebuffer[L][G],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,G);else oe(B.__webglFramebuffer[L],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(S)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_){for(let L=0,G=I.length;L<G;L++){let re=I[L],V=i.get(re);t.bindTexture(n.TEXTURE_2D,V.__webglTexture),$(n.TEXTURE_2D,re),oe(B.__webglFramebuffer,P,re,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,0),f(re)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let L=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,k.__webglTexture),$(L,S),S.mipmaps&&S.mipmaps.length>0)for(let G=0;G<S.mipmaps.length;G++)oe(B.__webglFramebuffer[G],P,S,n.COLOR_ATTACHMENT0,L,G);else oe(B.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,L,0);f(S)&&g(L),t.unbindTexture()}P.depthBuffer&&se(P)},this.updateRenderTargetMipmap=function(P){let S=P.textures;for(let B=0,k=S.length;B<k;B++){let I=S[B];if(f(I)){let E=x(P),_=i.get(I).__webglTexture;t.bindTexture(E,_),g(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(ve(P)===!1){let S=P.textures,B=P.width,k=P.height,I=n.COLOR_BUFFER_BIT,E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=i.get(P),L=S.length>1;if(L)for(let G=0;G<S.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,_.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.__webglFramebuffer);for(let G=0;G<S.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(I|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(I|=n.STENCIL_BUFFER_BIT)),L){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_.__webglColorRenderbuffer[G]);let re=i.get(S[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,B,k,0,0,B,k,I,n.NEAREST),c===!0&&(ee.length=0,X.length=0,ee.push(n.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ee.push(E),X.push(E),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),L)for(let G=0;G<S.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,_.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,_.__webglColorRenderbuffer[G]);let re=i.get(S[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ve}function Ay(n,e){return{convert:function(t,i=ca){let r,a=Dt.getTransfer(i);if(t===xr)return n.UNSIGNED_BYTE;if(t===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===cd)return n.BYTE;if(t===hd)return n.SHORT;if(t===So)return n.UNSIGNED_SHORT;if(t===fu)return n.INT;if(t===Oa)return n.UNSIGNED_INT;if(t===di)return n.FLOAT;if(t===yn)return n.HALF_FLOAT;if(t===Jm)return n.ALPHA;if(t===Km)return n.RGB;if(t===_n)return n.RGBA;if(t===Qm)return n.LUMINANCE;if(t===e1)return n.LUMINANCE_ALPHA;if(t===lo)return n.DEPTH_COMPONENT;if(t===us)return n.DEPTH_STENCIL;if(t===To)return n.RED;if(t===vu)return n.RED_INTEGER;if(t===t1)return n.RG;if(t===dd)return n.RG_INTEGER;if(t===pd)return n.RGBA_INTEGER;if(t===xu||t===yu||t===_u||t===Mu)if(a===Xt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===xu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===_u)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Mu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===xu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===yu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===_u)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Mu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===fd||t===md||t===gd||t===vd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===fd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===md)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===gd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===xd||t===yd||t===_d){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===xd||t===yd)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===_d)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Md||t===bd||t===Sd||t===wd||t===Td||t===Ad||t===Ed||t===Cd||t===Rd||t===Ld||t===Pd||t===Id||t===Dd||t===Ud){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Md)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===bd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Sd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===wd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Td)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ad)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ed)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Cd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Rd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ld)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Pd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Id)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Dd)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ud)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===bu||t===zd||t===Fd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===bu)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===zd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Fd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===n1||t===Nd||t===Bd||t===Od){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===bu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Nd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Od)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===wo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Ey={type:"move"},ic=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ey)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Zt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ot({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends ia{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new sp,f=t.getContextAttributes(),g=null,x=null,y=[],b=[],R=new Se,C=null,O=new An;O.viewport=new Ze;let M=new An;M.viewport=new Ze;let U=[O,M],A=new Qh,F=null,j=null;function H(X){let Q=b.indexOf(X.inputSource);if(Q===-1)return;let ve=y[Q];ve!==void 0&&(ve.update(X.inputSource,X.frame,l||s),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function $(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",q);for(let X=0;X<y.length;X++){let Q=b[X];Q!==null&&(b[X]=null,y[X].disconnect(Q))}F=null,j=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,x=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function q(X){for(let Q=0;Q<X.removed.length;Q++){let ve=X.removed[Q],J=b.indexOf(ve);J>=0&&(b[J]=null,y[J].disconnect(ve))}for(let Q=0;Q<X.added.length;Q++){let ve=X.added[Q],J=b.indexOf(ve);if(J===-1){for(let P=0;P<y.length;P++){if(P>=b.length){b.push(ve),J=P;break}if(b[P]===null){b[P]=ve,J=P;break}}if(J===-1)break}let pe=y[J];pe&&pe.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=y[X];return Q===void 0&&(Q=new ic,y[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=y[X];return Q===void 0&&(Q=new ic,y[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=y[X];return Q===void 0&&(Q=new ic,y[X]=Q),Q.getHandSpace()},this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",$),r.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Q=null,ve=null,J=null;f.depth&&(J=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=f.stencil?us:lo,ve=f.stencil?wo:Oa);let pe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:_n,type:xr,depthTexture:new Fl(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new En(p.framebufferWidth,p.framebufferHeight,{format:_n,type:xr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let he=new D,oe=new D;function ce(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Q=X.near,ve=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),A.near=M.near=O.near=Q,A.far=M.far=O.far=ve,F===A.near&&j===A.far||(r.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,j=A.far),O.layers.mask=2|X.layers.mask,M.layers.mask=4|X.layers.mask,A.layers.mask=O.layers.mask|M.layers.mask;let J=X.parent,pe=A.cameras;ce(A,J);for(let P=0;P<pe.length;P++)ce(pe[P],J);pe.length===2?(function(P,S,B){he.setFromMatrixPosition(S.matrixWorld),oe.setFromMatrixPosition(B.matrixWorld);let k=he.distanceTo(oe),I=S.projectionMatrix.elements,E=B.projectionMatrix.elements,_=I[14]/(I[10]-1),L=I[14]/(I[10]+1),G=(I[9]+1)/I[5],re=(I[9]-1)/I[5],V=(I[8]-1)/I[0],w=(E[8]+1)/E[0],T=_*V,W=_*w,K=k/(-V+w),Z=K*-V;if(S.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Z),P.translateZ(K),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),I[10]===-1)P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let te=_+K,de=L+K,me=T-Z,be=W+(k-Z),ae=G*L/de*te,we=re*L/de*te;P.projectionMatrix.makePerspective(me,be,ae,we,te,de),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}})(A,O,M):A.projectionMatrix.copy(O.projectionMatrix),(function(P,S,B){B===null?P.matrix.copy(S.matrixWorld):(P.matrix.copy(B.matrixWorld),P.matrix.invert(),P.matrix.multiply(S.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*co*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})(X,A,J)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)};let se=null,ee=new q1;ee.setAnimationLoop((function(X,Q){if(h=Q.getViewerPose(l||s),m=Q,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let J=!1;ve.length!==A.cameras.length&&(A.cameras.length=0,J=!0);for(let P=0;P<ve.length;P++){let S=ve[P],B=null;if(p!==null)B=p.getViewport(S);else{let I=u.getViewSubImage(d,S);B=I.viewport,P===0&&(e.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(x))}let k=U[P];k===void 0&&(k=new An,k.layers.enable(P),k.viewport=new Ze,U[P]=k),k.matrix.fromArray(S.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(S.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(B.x,B.y,B.width,B.height),P===0&&(A.matrix.copy(k.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),J===!0&&A.cameras.push(k)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let P=u.getDepthInformation(ve[0]);P&&P.isValid&&P.texture&&v.init(e,P,r.renderState)}}for(let ve=0;ve<y.length;ve++){let J=b[ve],pe=y[ve];J!==null&&pe!==void 0&&pe.update(J,Q,l||s)}se&&se(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null})),this.setAnimationLoop=function(X){se=X},this.dispose=function(){}}},ws=new Cn,Cy=new Ne;function Ry(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ai&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ai&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,ws.copy(c),ws.x*=-1,ws.y*=-1,ws.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),r.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(ws)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Wd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ai&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Ly(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,x=0,y=16;for(let R=0,C=g.length;R<C;R++){let O=Array.isArray(g[R])?g[R]:[g[R]];for(let M=0,U=O.length;M<U;M++){let A=O[M],F=Array.isArray(A.value)?A.value:[A.value];for(let j=0,H=F.length;j<H;j++){let $=l(F[j]),q=x%y,he=q%$.boundary,oe=q+he;x+=he,oe!==0&&y-oe<$.storage&&(x+=y-oe),A.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=$.storage}}}let b=x%y;b>0&&(x+=y-b),f.__size=x,f.__cache={}})(u),p=(function(f){let g=(function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=n.createBuffer(),y=f.__size,b=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],x=f.uniforms,y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,R=x.length;b<R;b++){let C=Array.isArray(x[b])?x[b]:[x[b]];for(let O=0,M=C.length;O<M;O++){let U=C[O];if(c(U,b,O,y)===!0){let A=U.__offset,F=Array.isArray(U.value)?U.value:[U.value],j=0;for(let H=0;H<F.length;H++){let $=F[H],q=l($);typeof $=="number"||typeof $=="boolean"?(U.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,A+j,U.__data)):$.isMatrix3?(U.__data[0]=$.elements[0],U.__data[1]=$.elements[1],U.__data[2]=$.elements[2],U.__data[3]=0,U.__data[4]=$.elements[3],U.__data[5]=$.elements[4],U.__data[6]=$.elements[5],U.__data[7]=0,U.__data[8]=$.elements[6],U.__data[9]=$.elements[7],U.__data[10]=$.elements[8],U.__data[11]=0):($.toArray(U.__data,j),j+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Eu=class{constructor(e={}){let{canvas:t=p1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=la,this.toneMappingExposure=1;let b=this,R=!1,C=0,O=0,M=null,U=-1,A=null,F=new Ze,j=new Ze,H=null,$=new Ye(0),q=0,he=t.width,oe=t.height,ce=1,se=null,ee=null,X=new Ze(0,0,he,oe),Q=new Ze(0,0,he,oe),ve=!1,J=new sa,pe=!1,P=!1;this.transmissionResolutionScale=1;let S=new Ne,B=new Ne,k=new D,I=new Ze,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_=!1;function L(){return M===null?ce:1}let G,re,V,w,T,W,K,Z,te,de,me,be,ae,we,Pe,ye,Me,Ce,De,Xe,it,Ge,at,ut,Y=i;function Ht(z,le){return t.getContext(z,le)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",an,!1),Y===null){let le="webgl2";if(Y=Ht(le,z),Y===null)throw Ht(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function rn(){G=new u2(Y),G.init(),Ge=new Ay(Y,G),re=new o2(Y,G,e,Ge),V=new wy(Y,G),re.reverseDepthBuffer&&d&&V.buffers.depth.setReversed(!0),w=new f2(Y),T=new fy,W=new Ty(Y,G,V,T,re,Ge,w),K=new c2(b),Z=new h2(b),te=new n2(Y),at=new a2(Y,te),de=new d2(Y,te,w,at),me=new g2(Y,de,te,w),De=new m2(Y,re,W),ye=new l2(T),be=new py(b,K,Z,G,re,at,ye),ae=new Ry(b,T),we=new gy,Pe=new My(G),Ce=new r2(b,K,Z,V,me,p,c),Me=new by(b,me,re),ut=new Ly(Y,w,re,V),Xe=new s2(Y,G,w),it=new p2(Y,G,w),w.programs=be.programs,b.capabilities=re,b.extensions=G,b.properties=T,b.renderLists=we,b.shadowMap=Me,b.state=V,b.info=w}rn();let st=new op(b,Y);function Tt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let z=w.autoReset,le=Me.enabled,fe=Me.autoUpdate,Ae=Me.needsUpdate,ge=Me.type;rn(),w.autoReset=z,Me.enabled=le,Me.autoUpdate=fe,Me.needsUpdate=Ae,Me.type=ge}function an(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function mn(z){let le=z.target;le.removeEventListener("dispose",mn),(function(fe){(function(Ae){let ge=T.get(Ae).programs;ge!==void 0&&(ge.forEach((function(Le){be.releaseProgram(Le)})),Ae.isShaderMaterial&&be.releaseShaderCache(Ae))})(fe),T.remove(fe)})(le)}function Yn(z,le,fe){z.transparent===!0&&z.side===qt&&z.forceSinglePass===!1?(z.side=Ai,z.needsUpdate=!0,Ee(z,le,fe),z.side=Mo,z.needsUpdate=!0,Ee(z,le,fe),z.side=qt):Ee(z,le,fe)}this.xr=st,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let z=G.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=G.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(z){z!==void 0&&(ce=z,this.setSize(he,oe,!1))},this.getSize=function(z){return z.set(he,oe)},this.setSize=function(z,le,fe=!0){st.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(he=z,oe=le,t.width=Math.floor(z*ce),t.height=Math.floor(le*ce),fe===!0&&(t.style.width=z+"px",t.style.height=le+"px"),this.setViewport(0,0,z,le))},this.getDrawingBufferSize=function(z){return z.set(he*ce,oe*ce).floor()},this.setDrawingBufferSize=function(z,le,fe){he=z,oe=le,ce=fe,t.width=Math.floor(z*fe),t.height=Math.floor(le*fe),this.setViewport(0,0,z,le)},this.getCurrentViewport=function(z){return z.copy(F)},this.getViewport=function(z){return z.copy(X)},this.setViewport=function(z,le,fe,Ae){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,le,fe,Ae),V.viewport(F.copy(X).multiplyScalar(ce).round())},this.getScissor=function(z){return z.copy(Q)},this.setScissor=function(z,le,fe,Ae){z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,le,fe,Ae),V.scissor(j.copy(Q).multiplyScalar(ce).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(z){V.setScissorTest(ve=z)},this.setOpaqueSort=function(z){se=z},this.setTransparentSort=function(z){ee=z},this.getClearColor=function(z){return z.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(z=!0,le=!0,fe=!0){let Ae=0;if(z){let ge=!1;if(M!==null){let Le=M.texture.format;ge=Le===pd||Le===dd||Le===vu}if(ge){let Le=M.texture.type,Oe=Le===xr||Le===Oa||Le===So||Le===wo||Le===mu||Le===gu,ke=Ce.getClearColor(),Ke=Ce.getClearAlpha(),mt=ke.r,pt=ke.g,gt=ke.b;Oe?(m[0]=mt,m[1]=pt,m[2]=gt,m[3]=Ke,Y.clearBufferuiv(Y.COLOR,0,m)):(v[0]=mt,v[1]=pt,v[2]=gt,v[3]=Ke,Y.clearBufferiv(Y.COLOR,0,v))}else Ae|=Y.COLOR_BUFFER_BIT}le&&(Ae|=Y.DEPTH_BUFFER_BIT),fe&&(Ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Ce.dispose(),we.dispose(),Pe.dispose(),T.dispose(),K.dispose(),Z.dispose(),me.dispose(),at.dispose(),ut.dispose(),be.dispose(),st.dispose(),st.removeEventListener("sessionstart",oi),st.removeEventListener("sessionend",gn),N.stop()},this.renderBufferDirect=function(z,le,fe,Ae,ge,Le){le===null&&(le=E);let Oe=ge.isMesh&&ge.matrixWorld.determinant()<0,ke=(function(Yt,wn,bi,Mt,ft){wn.isScene!==!0&&(wn=E),W.resetTextureUnits();let lr=wn.fog,c0=Mt.isMeshStandardMaterial?wn.environment:null,Xc=M===null?b.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:na,ba=(Mt.isMeshStandardMaterial?Z:K).get(Mt.envMap||c0),Lr=Mt.vertexColors===!0&&!!bi.attributes.color&&bi.attributes.color.itemSize===4,Gs=!!bi.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Xr=!!bi.morphAttributes.position,h0=!!bi.morphAttributes.normal,Hs=!!bi.morphAttributes.color,If=la;Mt.toneMapped&&(M!==null&&M.isXRRenderTarget!==!0||(If=b.toneMapping));let Df=bi.morphAttributes.position||bi.morphAttributes.normal||bi.morphAttributes.color,tx=Df!==void 0?Df.length:0,At=T.get(Mt),nx=g.state.lights;if(pe===!0&&(P===!0||Yt!==A)){let qi=Yt===A&&Mt.id===U;ye.setState(Mt,Yt,qi)}let cr=!1;Mt.version===At.__version?At.needsLights&&At.lightsStateVersion!==nx.state.version||At.outputColorSpace!==Xc||ft.isBatchedMesh&&At.batching===!1?cr=!0:ft.isBatchedMesh||At.batching!==!0?ft.isBatchedMesh&&At.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&At.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&At.instancing===!1?cr=!0:ft.isInstancedMesh||At.instancing!==!0?ft.isSkinnedMesh&&At.skinning===!1?cr=!0:ft.isSkinnedMesh||At.skinning!==!0?ft.isInstancedMesh&&At.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&At.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&At.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&At.instancingMorph===!1&&ft.morphTexture!==null||At.envMap!==ba||Mt.fog===!0&&At.fog!==lr?cr=!0:At.numClippingPlanes===void 0||At.numClippingPlanes===ye.numPlanes&&At.numIntersection===ye.numIntersection?(At.vertexAlphas!==Lr||At.vertexTangents!==Gs||At.morphTargets!==Xr||At.morphNormals!==h0||At.morphColors!==Hs||At.toneMapping!==If||At.morphTargetsCount!==tx)&&(cr=!0):cr=!0:cr=!0:cr=!0:cr=!0:(cr=!0,At.__version=Mt.version);let as=At.currentProgram;cr===!0&&(as=Ee(Mt,wn,ft));let Uf=!1,fl=!1,u0=!1,Tn=as.getUniforms(),Sa=At.uniforms;if(V.useProgram(as.program)&&(Uf=!0,fl=!0,u0=!0),Mt.id!==U&&(U=Mt.id,fl=!0),Uf||A!==Yt){V.buffers.depth.getReversed()?(S.copy(Yt.projectionMatrix),m1(S),g1(S),Tn.setValue(Y,"projectionMatrix",S)):Tn.setValue(Y,"projectionMatrix",Yt.projectionMatrix),Tn.setValue(Y,"viewMatrix",Yt.matrixWorldInverse);let qi=Tn.map.cameraPosition;qi!==void 0&&qi.setValue(Y,k.setFromMatrixPosition(Yt.matrixWorld)),re.logarithmicDepthBuffer&&Tn.setValue(Y,"logDepthBufFC",2/(Math.log(Yt.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Tn.setValue(Y,"isOrthographic",Yt.isOrthographicCamera===!0),A!==Yt&&(A=Yt,fl=!0,u0=!0)}if(ft.isSkinnedMesh){Tn.setOptional(Y,ft,"bindMatrix"),Tn.setOptional(Y,ft,"bindMatrixInverse");let qi=ft.skeleton;qi&&(qi.boneTexture===null&&qi.computeBoneTexture(),Tn.setValue(Y,"boneTexture",qi.boneTexture,W))}ft.isBatchedMesh&&(Tn.setOptional(Y,ft,"batchingTexture"),Tn.setValue(Y,"batchingTexture",ft._matricesTexture,W),Tn.setOptional(Y,ft,"batchingIdTexture"),Tn.setValue(Y,"batchingIdTexture",ft._indirectTexture,W),Tn.setOptional(Y,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Tn.setValue(Y,"batchingColorTexture",ft._colorsTexture,W));let d0=bi.morphAttributes;d0.position===void 0&&d0.normal===void 0&&d0.color===void 0||De.update(ft,bi,as),(fl||At.receiveShadow!==ft.receiveShadow)&&(At.receiveShadow=ft.receiveShadow,Tn.setValue(Y,"receiveShadow",ft.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(Sa.envMap.value=ba,Sa.flipEnvMap.value=ba.isCubeTexture&&ba.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&wn.environment!==null&&(Sa.envMapIntensity.value=wn.environmentIntensity),fl&&(Tn.setValue(Y,"toneMappingExposure",b.toneMappingExposure),At.needsLights&&(hr=u0,(Pr=Sa).ambientLightColor.needsUpdate=hr,Pr.lightProbe.needsUpdate=hr,Pr.directionalLights.needsUpdate=hr,Pr.directionalLightShadows.needsUpdate=hr,Pr.pointLights.needsUpdate=hr,Pr.pointLightShadows.needsUpdate=hr,Pr.spotLights.needsUpdate=hr,Pr.spotLightShadows.needsUpdate=hr,Pr.rectAreaLights.needsUpdate=hr,Pr.hemisphereLights.needsUpdate=hr),lr&&Mt.fog===!0&&ae.refreshFogUniforms(Sa,lr),ae.refreshMaterialUniforms(Sa,Mt,ce,oe,g.state.transmissionRenderTarget[Yt.id]),Eo.upload(Y,$e(At),Sa,W));var Pr,hr;if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Eo.upload(Y,$e(At),Sa,W),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Tn.setValue(Y,"center",ft.center),Tn.setValue(Y,"modelViewMatrix",ft.modelViewMatrix),Tn.setValue(Y,"normalMatrix",ft.normalMatrix),Tn.setValue(Y,"modelMatrix",ft.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){let qi=Mt.uniformsGroups;for(let p0=0,ix=qi.length;p0<ix;p0++){let zf=qi[p0];ut.update(zf,as),ut.bind(zf,as)}}return as})(z,le,fe,Ae,ge);V.setMaterial(Ae,Oe);let Ke=fe.index,mt=1;if(Ae.wireframe===!0){if(Ke=de.getWireframeAttribute(fe),Ke===void 0)return;mt=2}let pt=fe.drawRange,gt=fe.attributes.position,St=pt.start*mt,Qt=(pt.start+pt.count)*mt;Le!==null&&(St=Math.max(St,Le.start*mt),Qt=Math.min(Qt,(Le.start+Le.count)*mt)),Ke!==null?(St=Math.max(St,0),Qt=Math.min(Qt,Ke.count)):gt!=null&&(St=Math.max(St,0),Qt=Math.min(Qt,gt.count));let li=Qt-St;if(li<0||li===1/0)return;let sn;at.setup(ge,Ae,ke,fe,Ke);let cn=Xe;if(Ke!==null&&(sn=te.get(Ke),cn=it,cn.setIndex(sn)),ge.isMesh)Ae.wireframe===!0?(V.setLineWidth(Ae.wireframeLinewidth*L()),cn.setMode(Y.LINES)):cn.setMode(Y.TRIANGLES);else if(ge.isLine){let Yt=Ae.linewidth;Yt===void 0&&(Yt=1),V.setLineWidth(Yt*L()),ge.isLineSegments?cn.setMode(Y.LINES):ge.isLineLoop?cn.setMode(Y.LINE_LOOP):cn.setMode(Y.LINE_STRIP)}else ge.isPoints?cn.setMode(Y.POINTS):ge.isSprite&&cn.setMode(Y.TRIANGLES);if(ge.isBatchedMesh)if(ge._multiDrawInstances!==null)cn.renderMultiDrawInstances(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount,ge._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))cn.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let Yt=ge._multiDrawStarts,wn=ge._multiDrawCounts,bi=ge._multiDrawCount,Mt=Ke?te.get(Ke).bytesPerElement:1,ft=T.get(Ae).currentProgram.getUniforms();for(let lr=0;lr<bi;lr++)ft.setValue(Y,"_gl_DrawID",lr),cn.render(Yt[lr]/Mt,wn[lr])}else if(ge.isInstancedMesh)cn.renderInstances(St,li,ge.count);else if(fe.isInstancedBufferGeometry){let Yt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,wn=Math.min(fe.instanceCount,Yt);cn.renderInstances(St,li,wn)}else cn.render(St,li)},this.compile=function(z,le,fe=null){fe===null&&(fe=z),g=Pe.get(fe),g.init(le),y.push(g),fe.traverseVisible((function(ge){ge.isLight&&ge.layers.test(le.layers)&&(g.pushLight(ge),ge.castShadow&&g.pushShadow(ge))})),z!==fe&&z.traverseVisible((function(ge){ge.isLight&&ge.layers.test(le.layers)&&(g.pushLight(ge),ge.castShadow&&g.pushShadow(ge))})),g.setupLights();let Ae=new Set;return z.traverse((function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let Le=ge.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let ke=Le[Oe];Yn(ke,fe,ge),Ae.add(ke)}else Yn(Le,fe,ge),Ae.add(Le)})),y.pop(),g=null,Ae},this.compileAsync=function(z,le,fe=null){let Ae=this.compile(z,le,fe);return new Promise((ge=>{function Le(){Ae.forEach((function(Oe){T.get(Oe).currentProgram.isReady()&&Ae.delete(Oe)})),Ae.size!==0?setTimeout(Le,10):ge(z)}G.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)}))};let Ui=null;function oi(){N.stop()}function gn(){N.start()}let N=new q1;function ne(z,le,fe,Ae){if(z.visible===!1)return;if(z.layers.test(le.layers)){if(z.isGroup)fe=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(le);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||J.intersectsSprite(z)){Ae&&I.setFromMatrixPosition(z.matrixWorld).applyMatrix4(B);let Le=me.update(z),Oe=z.material;Oe.visible&&f.push(z,Le,Oe,fe,I.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||J.intersectsObject(z))){let Le=me.update(z),Oe=z.material;if(Ae&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),I.copy(z.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),I.copy(Le.boundingSphere.center)),I.applyMatrix4(z.matrixWorld).applyMatrix4(B)),Array.isArray(Oe)){let ke=Le.groups;for(let Ke=0,mt=ke.length;Ke<mt;Ke++){let pt=ke[Ke],gt=Oe[pt.materialIndex];gt&&gt.visible&&f.push(z,Le,gt,fe,I.z,pt)}}else Oe.visible&&f.push(z,Le,Oe,fe,I.z,null)}}let ge=z.children;for(let Le=0,Oe=ge.length;Le<Oe;Le++)ne(ge[Le],le,fe,Ae)}function xe(z,le,fe,Ae){let ge=z.opaque,Le=z.transmissive,Oe=z.transparent;g.setupLightsView(fe),pe===!0&&ye.setGlobalState(b.clippingPlanes,fe),Ae&&V.viewport(F.copy(Ae)),ge.length>0&&Te(ge,le,fe),Le.length>0&&Te(Le,le,fe),Oe.length>0&&Te(Oe,le,fe),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ue(z,le,fe,Ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Ae.id]===void 0&&(g.state.transmissionRenderTarget[Ae.id]=new En(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?yn:xr,minFilter:Gn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let ge=g.state.transmissionRenderTarget[Ae.id],Le=Ae.viewport||F;ge.setSize(Le.z*b.transmissionResolutionScale,Le.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget();b.setRenderTarget(ge),b.getClearColor($),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),_&&Ce.render(fe);let ke=b.toneMapping;b.toneMapping=la;let Ke=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),g.setupLightsView(Ae),pe===!0&&ye.setGlobalState(b.clippingPlanes,Ae),Te(z,fe,Ae),W.updateMultisampleRenderTarget(ge),W.updateRenderTargetMipmap(ge),G.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let pt=0,gt=le.length;pt<gt;pt++){let St=le[pt],Qt=St.object,li=St.geometry,sn=St.material,cn=St.group;if(sn.side===qt&&Qt.layers.test(Ae.layers)){let Yt=sn.side;sn.side=Ai,sn.needsUpdate=!0,Ie(Qt,fe,Ae,li,sn,cn),sn.side=Yt,sn.needsUpdate=!0,mt=!0}}mt===!0&&(W.updateMultisampleRenderTarget(ge),W.updateRenderTargetMipmap(ge))}b.setRenderTarget(Oe),b.setClearColor($,q),Ke!==void 0&&(Ae.viewport=Ke),b.toneMapping=ke}function Te(z,le,fe){let Ae=le.isScene===!0?le.overrideMaterial:null;for(let ge=0,Le=z.length;ge<Le;ge++){let Oe=z[ge],ke=Oe.object,Ke=Oe.geometry,mt=Ae===null?Oe.material:Ae,pt=Oe.group;ke.layers.test(fe.layers)&&Ie(ke,le,fe,Ke,mt,pt)}}function Ie(z,le,fe,Ae,ge,Le){z.onBeforeRender(b,le,fe,Ae,ge,Le),z.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ge.onBeforeRender(b,le,fe,Ae,z,Le),ge.transparent===!0&&ge.side===qt&&ge.forceSinglePass===!1?(ge.side=Ai,ge.needsUpdate=!0,b.renderBufferDirect(fe,le,Ae,ge,z,Le),ge.side=Mo,ge.needsUpdate=!0,b.renderBufferDirect(fe,le,Ae,ge,z,Le),ge.side=qt):b.renderBufferDirect(fe,le,Ae,ge,z,Le),z.onAfterRender(b,le,fe,Ae,ge,Le)}function Ee(z,le,fe){le.isScene!==!0&&(le=E);let Ae=T.get(z),ge=g.state.lights,Le=g.state.shadowsArray,Oe=ge.state.version,ke=be.getParameters(z,ge.state,Le,le,fe),Ke=be.getProgramCacheKey(ke),mt=Ae.programs;Ae.environment=z.isMeshStandardMaterial?le.environment:null,Ae.fog=le.fog,Ae.envMap=(z.isMeshStandardMaterial?Z:K).get(z.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&z.envMap===null?le.environmentRotation:z.envMapRotation,mt===void 0&&(z.addEventListener("dispose",mn),mt=new Map,Ae.programs=mt);let pt=mt.get(Ke);if(pt!==void 0){if(Ae.currentProgram===pt&&Ae.lightsStateVersion===Oe)return $t(z,ke),pt}else ke.uniforms=be.getUniforms(z),z.onBeforeCompile(ke,b),pt=be.acquireProgram(ke,Ke),mt.set(Ke,pt),Ae.uniforms=ke.uniforms;let gt=Ae.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(gt.clippingPlanes=ye.uniform),$t(z,ke),Ae.needsLights=(function(St){return St.isMeshLambertMaterial||St.isMeshToonMaterial||St.isMeshPhongMaterial||St.isMeshStandardMaterial||St.isShadowMaterial||St.isShaderMaterial&&St.lights===!0})(z),Ae.lightsStateVersion=Oe,Ae.needsLights&&(gt.ambientLightColor.value=ge.state.ambient,gt.lightProbe.value=ge.state.probe,gt.directionalLights.value=ge.state.directional,gt.directionalLightShadows.value=ge.state.directionalShadow,gt.spotLights.value=ge.state.spot,gt.spotLightShadows.value=ge.state.spotShadow,gt.rectAreaLights.value=ge.state.rectArea,gt.ltc_1.value=ge.state.rectAreaLTC1,gt.ltc_2.value=ge.state.rectAreaLTC2,gt.pointLights.value=ge.state.point,gt.pointLightShadows.value=ge.state.pointShadow,gt.hemisphereLights.value=ge.state.hemi,gt.directionalShadowMap.value=ge.state.directionalShadowMap,gt.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,gt.spotShadowMap.value=ge.state.spotShadowMap,gt.spotLightMatrix.value=ge.state.spotLightMatrix,gt.spotLightMap.value=ge.state.spotLightMap,gt.pointShadowMap.value=ge.state.pointShadowMap,gt.pointShadowMatrix.value=ge.state.pointShadowMatrix),Ae.currentProgram=pt,Ae.uniformsList=null,pt}function $e(z){if(z.uniformsList===null){let le=z.currentProgram.getUniforms();z.uniformsList=Eo.seqWithValue(le.seq,z.uniforms)}return z.uniformsList}function $t(z,le){let fe=T.get(z);fe.outputColorSpace=le.outputColorSpace,fe.batching=le.batching,fe.batchingColor=le.batchingColor,fe.instancing=le.instancing,fe.instancingColor=le.instancingColor,fe.instancingMorph=le.instancingMorph,fe.skinning=le.skinning,fe.morphTargets=le.morphTargets,fe.morphNormals=le.morphNormals,fe.morphColors=le.morphColors,fe.morphTargetsCount=le.morphTargetsCount,fe.numClippingPlanes=le.numClippingPlanes,fe.numIntersection=le.numClipIntersection,fe.vertexAlphas=le.vertexAlphas,fe.vertexTangents=le.vertexTangents,fe.toneMapping=le.toneMapping}N.setAnimationLoop((function(z){Ui&&Ui(z)})),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(z){Ui=z,st.setAnimationLoop(z),z===null?N.stop():N.start()},st.addEventListener("sessionstart",oi),st.addEventListener("sessionend",gn),this.render=function(z,le){if(le!==void 0&&le.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(le),le=st.getCamera()),z.isScene===!0&&z.onBeforeRender(b,z,le,M),g=Pe.get(z,y.length),g.init(le),y.push(g),B.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),J.setFromProjectionMatrix(B),P=this.localClippingEnabled,pe=ye.init(this.clippingPlanes,P),f=we.get(z,x.length),f.init(),x.push(f),st.enabled===!0&&st.isPresenting===!0){let Le=b.xr.getDepthSensingMesh();Le!==null&&ne(Le,le,-1/0,b.sortObjects)}ne(z,le,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(se,ee),_=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,_&&Ce.addToRenderList(f,z),this.info.render.frame++,pe===!0&&ye.beginShadows();let fe=g.state.shadowsArray;Me.render(fe,z,le),pe===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ae=f.opaque,ge=f.transmissive;if(g.setupLights(),le.isArrayCamera){let Le=le.cameras;if(ge.length>0)for(let Oe=0,ke=Le.length;Oe<ke;Oe++)ue(Ae,ge,z,Le[Oe]);_&&Ce.render(z);for(let Oe=0,ke=Le.length;Oe<ke;Oe++){let Ke=Le[Oe];xe(f,z,Ke,Ke.viewport)}}else ge.length>0&&ue(Ae,ge,z,le),_&&Ce.render(z),xe(f,z,le);M!==null&&O===0&&(W.updateMultisampleRenderTarget(M),W.updateRenderTargetMipmap(M)),z.isScene===!0&&z.onAfterRender(b,z,le),at.resetDefaultState(),U=-1,A=null,y.pop(),y.length>0?(g=y[y.length-1],pe===!0&&ye.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(z,le,fe){T.get(z.texture).__webglTexture=le,T.get(z.depthTexture).__webglTexture=fe;let Ae=T.get(z);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=fe===void 0,Ae.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,le){let fe=T.get(z);fe.__webglFramebuffer=le,fe.__useDefaultFramebuffer=le===void 0};let Ft=Y.createFramebuffer();this.setRenderTarget=function(z,le=0,fe=0){M=z,C=le,O=fe;let Ae=!0,ge=null,Le=!1,Oe=!1;if(z){let ke=T.get(z);if(ke.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(Y.FRAMEBUFFER,null),Ae=!1;else if(ke.__webglFramebuffer===void 0)W.setupRenderTarget(z);else if(ke.__hasExternalTextures)W.rebindTextures(z,T.get(z.texture).__webglTexture,T.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let pt=z.depthTexture;if(ke.__boundDepthTexture!==pt){if(pt!==null&&T.has(pt)&&(z.width!==pt.image.width||z.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(z)}}let Ke=z.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Oe=!0);let mt=T.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(ge=Array.isArray(mt[le])?mt[le][fe]:mt[le],Le=!0):ge=z.samples>0&&W.useMultisampledRTT(z)===!1?T.get(z).__webglMultisampledFramebuffer:Array.isArray(mt)?mt[fe]:mt,F.copy(z.viewport),j.copy(z.scissor),H=z.scissorTest}else F.copy(X).multiplyScalar(ce).floor(),j.copy(Q).multiplyScalar(ce).floor(),H=ve;if(fe!==0&&(ge=Ft),V.bindFramebuffer(Y.FRAMEBUFFER,ge)&&Ae&&V.drawBuffers(z,ge),V.viewport(F),V.scissor(j),V.setScissorTest(H),Le){let ke=T.get(z.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke.__webglTexture,fe)}else if(Oe){let ke=T.get(z.texture),Ke=le;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ke.__webglTexture,fe,Ke)}else if(z!==null&&fe!==0){let ke=T.get(z.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ke.__webglTexture,fe)}U=-1},this.readRenderTargetPixels=function(z,le,fe,Ae,ge,Le,Oe){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=T.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){V.bindFramebuffer(Y.FRAMEBUFFER,ke);try{let Ke=z.texture,mt=Ke.format,pt=Ke.type;if(!re.textureFormatReadable(mt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(pt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");le>=0&&le<=z.width-Ae&&fe>=0&&fe<=z.height-ge&&Y.readPixels(le,fe,Ae,ge,Ge.convert(mt),Ge.convert(pt),Le)}finally{let Ke=M!==null?T.get(M).__webglFramebuffer:null;V.bindFramebuffer(Y.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(z,le,fe,Ae,ge,Le,Oe){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=T.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){let Ke=z.texture,mt=Ke.format,pt=Ke.type;if(!re.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=z.width-Ae&&fe>=0&&fe<=z.height-ge){V.bindFramebuffer(Y.FRAMEBUFFER,ke);let gt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Le.byteLength,Y.STREAM_READ),Y.readPixels(le,fe,Ae,ge,Ge.convert(mt),Ge.convert(pt),0);let St=M!==null?T.get(M).__webglFramebuffer:null;V.bindFramebuffer(Y.FRAMEBUFFER,St);let Qt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await f1(Y,Qt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Le),Y.deleteBuffer(gt),Y.deleteSync(Qt),Le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,le=null,fe=0){z.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,z=arguments[1]);let Ae=Math.pow(2,-fe),ge=Math.floor(z.image.width*Ae),Le=Math.floor(z.image.height*Ae),Oe=le!==null?le.x:0,ke=le!==null?le.y:0;W.setTexture2D(z,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,fe,0,0,Oe,ke,ge,Le),V.unbindTexture()};let Zn=Y.createFramebuffer(),vn=Y.createFramebuffer();this.copyTextureToTexture=function(z,le,fe=null,Ae=null,ge=0,Le=null){let Oe,ke,Ke,mt,pt,gt,St,Qt,li;z.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,z=arguments[1],le=arguments[2],Le=arguments[3]||0,fe=null),Le===null&&(ge!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ge,ge=0):Le=0);let sn=z.isCompressedTexture?z.mipmaps[Le]:z.image;if(fe!==null)Oe=fe.max.x-fe.min.x,ke=fe.max.y-fe.min.y,Ke=fe.isBox3?fe.max.z-fe.min.z:1,mt=fe.min.x,pt=fe.min.y,gt=fe.isBox3?fe.min.z:0;else{let Lr=Math.pow(2,-ge);Oe=Math.floor(sn.width*Lr),ke=Math.floor(sn.height*Lr),Ke=z.isDataArrayTexture?sn.depth:z.isData3DTexture?Math.floor(sn.depth*Lr):1,mt=0,pt=0,gt=0}Ae!==null?(St=Ae.x,Qt=Ae.y,li=Ae.z):(St=0,Qt=0,li=0);let cn=Ge.convert(le.format),Yt=Ge.convert(le.type),wn;le.isData3DTexture?(W.setTexture3D(le,0),wn=Y.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(W.setTexture2DArray(le,0),wn=Y.TEXTURE_2D_ARRAY):(W.setTexture2D(le,0),wn=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,le.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,le.unpackAlignment);let bi=Y.getParameter(Y.UNPACK_ROW_LENGTH),Mt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),ft=Y.getParameter(Y.UNPACK_SKIP_PIXELS),lr=Y.getParameter(Y.UNPACK_SKIP_ROWS),c0=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,sn.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,sn.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,mt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,pt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,gt);let Xc=z.isDataArrayTexture||z.isData3DTexture,ba=le.isDataArrayTexture||le.isData3DTexture;if(z.isDepthTexture){let Lr=T.get(z),Gs=T.get(le),Xr=T.get(Lr.__renderTarget),h0=T.get(Gs.__renderTarget);V.bindFramebuffer(Y.READ_FRAMEBUFFER,Xr.__webglFramebuffer),V.bindFramebuffer(Y.DRAW_FRAMEBUFFER,h0.__webglFramebuffer);for(let Hs=0;Hs<Ke;Hs++)Xc&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,T.get(z).__webglTexture,ge,gt+Hs),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,T.get(le).__webglTexture,Le,li+Hs)),Y.blitFramebuffer(mt,pt,Oe,ke,St,Qt,Oe,ke,Y.DEPTH_BUFFER_BIT,Y.NEAREST);V.bindFramebuffer(Y.READ_FRAMEBUFFER,null),V.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ge!==0||z.isRenderTargetTexture||T.has(z)){let Lr=T.get(z),Gs=T.get(le);V.bindFramebuffer(Y.READ_FRAMEBUFFER,Zn),V.bindFramebuffer(Y.DRAW_FRAMEBUFFER,vn);for(let Xr=0;Xr<Ke;Xr++)Xc?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Lr.__webglTexture,ge,gt+Xr):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Lr.__webglTexture,ge),ba?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Gs.__webglTexture,Le,li+Xr):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Gs.__webglTexture,Le),ge!==0?Y.blitFramebuffer(mt,pt,Oe,ke,St,Qt,Oe,ke,Y.COLOR_BUFFER_BIT,Y.NEAREST):ba?Y.copyTexSubImage3D(wn,Le,St,Qt,li+Xr,mt,pt,Oe,ke):Y.copyTexSubImage2D(wn,Le,St,Qt,mt,pt,Oe,ke);V.bindFramebuffer(Y.READ_FRAMEBUFFER,null),V.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ba?z.isDataTexture||z.isData3DTexture?Y.texSubImage3D(wn,Le,St,Qt,li,Oe,ke,Ke,cn,Yt,sn.data):le.isCompressedArrayTexture?Y.compressedTexSubImage3D(wn,Le,St,Qt,li,Oe,ke,Ke,cn,sn.data):Y.texSubImage3D(wn,Le,St,Qt,li,Oe,ke,Ke,cn,Yt,sn):z.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Le,St,Qt,Oe,ke,cn,Yt,sn.data):z.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Le,St,Qt,sn.width,sn.height,cn,sn.data):Y.texSubImage2D(Y.TEXTURE_2D,Le,St,Qt,Oe,ke,cn,Yt,sn);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,bi),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Mt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,ft),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,lr),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,c0),Le===0&&le.generateMipmaps&&Y.generateMipmap(wn),V.unbindTexture()},this.copyTextureToTexture3D=function(z,le,fe=null,Ae=null,ge=0){return z.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,Ae=arguments[1]||null,z=arguments[2],le=arguments[3],ge=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,le,fe,Ae,ge)},this.initRenderTarget=function(z){T.get(z).__webglFramebuffer===void 0&&W.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?W.setTextureCube(z,0):z.isData3DTexture?W.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?W.setTexture2DArray(z,0):W.setTexture2D(z,0),V.unbindTexture()},this.resetState=function(){C=0,O=0,M=null,V.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Py=-3.75,Ro={x:1,y:1,z:0,w:0},Ru={x:0,y:1,z:0},Iy={anello:{value:Ro},alba:{value:Ru}};for(let n of["standard","physical"])Object.assign(er[n].uniforms,Iy);var rc=vt,Dy=`uniform vec4 anello;uniform vec3 alba;
float alSole(vec3 p){if(anello.w<.5)return 1.;float l=length(alba.xz);vec2 q=(p.xz-vec2(0.,${Py}))/anello.xy,d=alba.xz/l/anello.xy;float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.,t=(-b+sqrt(max(0.,b*b-a*c)))/a;return smoothstep(-.4,.4,p.y+t*alba.y/l-anello.z);}
`;rc.lights_pars_begin=Dy+rc.lights_pars_begin;var cp="getDirectionalLightInfo( directionalLight, directLight );";rc.lights_fragment_begin.includes(cp)||console.error("anello: luce direzionale non trovata");rc.lights_fragment_begin=rc.lights_fragment_begin.replace(cp,cp+`
		#if UNROLLED_LOOP_INDEX == 0
		if(anello.w>.5)directLight.color*=alSole((vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition);
		#endif`);function Z1(n){Ro.w=n?.anello&&n.sole?1:0,Ro.w&&([Ro.x,Ro.y,Ro.z]=n.anello,[Ru.x,Ru.y,Ru.z]=n.sole)}var Uy=[.0091,.0097,.009,.0073];async function K1(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=73").then(jc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new gs,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?xn:ca,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[c,l,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:c,normal:l,rm:h}}var hp=8,up=.043;function Q1(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new ot,o=new D;for(let l=0;l<hp;l++)if(t.push(new Ne),l){let h=new Qn;n.add(h),e.push(h)}function c(l,h){i.copy(l).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<hp;u++){let d=u/hp;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-up*(1-d)*(1-d)).addScaledVector(a,up*d*d).addScaledVector(r,up*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:c}}function eg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let l=0;l<t;l++)r[3*l]=n.nrm[4*l]/127,r[3*l+1]=n.nrm[4*l+1]/127,r[3*l+2]=n.nrm[4*l+2]/127,e<0&&(i[3*l]=-i[3*l],r[3*l]=-r[3*l]);for(let l=0;l<t*4;l++)a[l]=n.si[l],s[l]=n.sw[l]/255;if(e<0)for(let l=0;l<o.length;l+=3){let h=o[l+1];o[l+1]=o[l+2],o[l+2]=h}let c=new dt;return c.setAttribute("position",new rt(i,3)),c.setAttribute("normal",new rt(r,3)),c.setAttribute("uv",new rt(new Float32Array(n.uv),2)),c.setAttribute("skinIndex",new rt(a,4)),c.setAttribute("skinWeight",new rt(s,4)),c.setIndex(new rt(o,1)),c}function tg(n,e={}){let t=new Et({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Se(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Ze(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function J1(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(c=>({pts:c.pts})),{pts:r.thumb,thumb:!0}].forEach((c,l)=>{let h=c.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new ot,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new ot().setFromUnitVectors(a,v.clone().normalize()),x=new Qn;x.quaternion.copy(u.clone().invert().multiply(g)),x.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(x),d.push({bone:x,len:f}),i.push(x),u=g}let p=!!c.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][l],wide:(p?.0139:Uy[l])*.77,anchor:h[0].clone()})}),s}function ng(n,e,t,i,r,a,s){let o=new Qn,c=new Qn,l=new Qn;o.add(c),c.position.copy(i.position),c.add(l),l.position.copy(r.position);let h=[o,c,l],u=new aa(new dt);u.add(o),J1(n,e,l,h),u.bind(new Dr(h));let d=[t,i,r],p=J1(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Dr(d,m),new Ne),p}var lt=(n=0,e=0,t=0)=>new D(n,e,t),tr=Math.PI/180,Uo=en.clamp,zo=(n,e,t)=>en.smoothstep(t,n,e),dp=lt(1,0,0),zr=lt(0,1,0),dS=lt(0,0,1);function bt(n,e,t=20,i=0,r=.4,a=null){let s=lt(...n).normalize(),o=lt(...e).normalize(),c=s.angleTo(o)/tr,l=a?lt(...a):c>20?s.clone().cross(o):lt(-1,0,0);return l.addScaledVector(s,-l.dot(s)).normalize(),[s.x,s.y,s.z,l.x,l.y,l.z,c,t,i,r]}var Rt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Lo=[.035,7,0,0,0,.5,0,0,0],Po=bt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),fi=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Io=[-1,0,0],Ha={dig:{keys:[Rt(-1,Lo,Po),Rt(-.72,[.1,16,0,0,0,.5,0,0,0],bt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),Rt(-.44,[.25,32,0,0,0,.5,0,.02,.12],bt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Io)),Rt(-.25,[.27,34,0,0,0,.5,0,.03,.82],bt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Io)),Rt(-.11,[.245,28,0,0,0,.5,0,.04,1],bt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Io)),Rt(0,[.185,20,0,0,0,.5,0,.06,1],bt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Io)),Rt(.13,[.09,17,0,0,0,.5,0,.09,1],bt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Io)),Rt(.3,[.05,12,0,0,0,.5,0,.07,.8],bt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Io)),Rt(.52,[.04,9,0,0,0,.5,0,.02,.1],bt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),Rt(.95,Lo,Po)],steps:[fi("L",-.74,-.52,.31,.1,8),fi("R",-.66,-.44,-.31,-.02,-8),fi("L",.34,.58,.17,.04),fi("R",.55,.78,-.17,0)]},set:{keys:[Rt(-1,Lo,Po),Rt(-.78,[.045,5,0,0,0,.5,0,0,0],bt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),Rt(-.56,[.07,-1,0,0,0,.5,0,0,0],bt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),Rt(-.34,[.13,-4,0,0,0,.5,0,.01,0],bt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),Rt(-.1,[.165,-5,0,0,0,.5,0,.02,0],bt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),Rt(0,[.13,-3,0,0,0,.5,0,.03,0],bt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),Rt(.07,[.06,0,0,0,0,.5,0,.05,0],bt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),Rt(.17,[-.02,2,0,0,0,.5,0,.07,0],bt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),Rt(.34,[0,4,0,0,0,.5,0,.07,0],bt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),Rt(.56,[.03,6,0,0,0,.5,0,.03,0],bt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),Rt(.95,Lo,Po)],steps:[fi("L",-1.16,-1,.19,.02,0,.035),fi("R",-1.02,-.86,-.19,.03,0,.035),fi("L",-.8,-.58,.25,-.03,6),fi("R",-.6,-.38,-.25,.08,-4),fi("L",.42,.64,.17,.02),fi("R",.62,.82,-.17,0)]},spike:{keys:[Rt(-1.45,Lo,Po),Rt(-1.18,[.05,6,0,0,0,.5,0,0,0],bt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),Rt(-.88,[.05,0,0,-4,-6,.58,0,0,0],bt([.16,.2,.97],[-.1,.9,.42],65,8,.3),bt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),Rt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],bt([.08,.52,.85],[.02,.8,.6],72,4,.2),bt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),Rt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],bt([.05,.6,.8],[.03,.76,.65],75,0,.18),bt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),Rt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],bt([.1,.3,.95],[-.02,.55,.84],70,0,.25),bt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),Rt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],bt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),bt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),Rt(0,[.03,8,-9,4,12,.2,0,.12,0],bt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),bt([.44,.76,.47],[.05,.93,.36],4,8,.12)),Rt(.07,[.035,15,-8,9,22,.16,0,.14,0],bt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),bt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),Rt(.17,[.05,21,-5,12,30,.14,0,.15,0],bt([.25,-.88,.4],[-.3,0,.95],40,0,.7),bt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),Rt(.32,[.06,20,-2,10,28,.22,0,.13,0],bt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),bt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),Rt(.62,[.045,11,0,4,8,.45,0,.04,0],bt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),bt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),Rt(1.05,Lo,Po)],steps:[fi("R",-1.12,-.86,-.17,-.16,-14),fi("L",-.62,-.26,.13,.4,2,.07),fi("R",.13,.44,-.17,.3,0,.075),fi("L",.52,.76,.17,.1),fi("R",.78,1,-.17,0),fi("L",.98,1.18,.17,0)]}},yr=29,Pu=9,ag=10;for(let n of Object.values(Ha)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(yr));for(let i=0;i<yr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let c=e[a].t-e[a-1].t,l=e[a+1].t-e[a].t,h=2*l+c,u=l+2*c;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function oc(n,e,t){let i=Ha[n],r=i.keys;e=Uo(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,c=o*o,l=c*o,h=2*l-3*c+1,u=l-2*c+o,d=-2*l+3*c,p=l-c;for(let m=0;m<yr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var pp=class{constructor(){this.out=new Float64Array(yr),this.off=new Float64Array(yr),this.a=new Float64Array(yr),this.b=new Float64Array(yr),this.fresh=!0}raw(e,t,i,r){oc(e,t,this.a),oc(i,-r,this.b);let a=Ha[i],s=zo(a.start,a.start+.3,-r);for(let o=0;o<yr;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<yr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),c=Math.exp(-e*(this.rate??22));for(let l=0;l<yr;l++)this.off[l]*=c,this.out[l]=o[l]+this.off[l];return this.fresh=!1,this.out}},qn=lt(),Ga=lt(),ei=lt(),ac=new ot,zy=new Ne,Fy=()=>({u:lt(),h:lt(),f:lt(),g:lt(),n:lt(),shoulder:lt(),elbow:lt(),wrist:lt(),curl:.4,pron:0,ext:0});function Ny(n,e,t,i,r,a,s){let o=e>0?Pu:Pu+ag;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(zr,a),s.h.applyAxisAngle(zr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*tr),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),sg(s,e),s}function sg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*tr),qn.crossVectors(n.f,Ga.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(qn,n.ext*tr),n.n.applyAxisAngle(qn,n.ext*tr)}function fp(n,e,t,i,r){qn.copy(t).sub(n.shoulder);let a=Uo(qn.length(),Math.abs(i-r)+.02,(i+r)*.9985);qn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));ei.copy(n.h).addScaledVector(qn,-n.h.dot(qn)).normalize(),Ga.crossVectors(qn,ei).normalize(),n.elbow.copy(n.shoulder).addScaledVector(qn,s).addScaledVector(Ga,o),n.wrist.copy(n.shoulder).addScaledVector(qn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),ei.crossVectors(n.u,n.f),ei.lengthSq()>.004?(ei.normalize(),ei.dot(n.h)<0&&ei.negate(),n.h.copy(ei)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),sg(n,e)}function ig(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=lt(1,0,0).applyAxisAngle(zr,a),c=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[l,h]of[[n,1],[e,-1]]){let u=l.wrist.clone().sub(l.shoulder),d=u.length(),p=Uo(c+h*.034-l.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));fp(l,h,u.lerp(v,t).setLength(d).add(l.shoulder),i,r)}}function sc(n,e,t,i,r=lt()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=zr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(qn.set(0,i*.5,i*.42))}var mp=(n,e,t)=>Math.max(n==="set"?zo(-.48,-.04,-t):zo(-.17,-.01,-t),0),Do=(n,e,t)=>(qn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Ga.crossVectors(n,qn),t.setFromRotationMatrix(zy.makeBasis(n,qn,Ga))),Lu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],rg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],lc=class{constructor(e,t,i,r=null){this.H=i,this.corrL=lt(),this.corrR=lt(),this.onStep=null;let a=t.joints,s=h=>lt(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),c=[lt(0,.52,-.012),lt(0,.585,-.012),lt(0,.69,-.018),lt(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];c.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];c.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=c,this.J=a,this.root=new Rn,this.root.scale.setScalar(i),e.add(this.root),this.bones=Lu.map(h=>{let u=new Qn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(c[u]);let d=rg[u];d>=0&&(h.position.sub(c[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Dr(this.bones,c.map(h=>new Ne().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Lu.map(()=>new ot),this.P=Lu.map(()=>lt()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let l=(h,u)=>Do(h,u,new ot).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),x=s(d.knee),y=s(d.ankle),b={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:x.clone().sub(g).normalize(),s:y.clone().sub(x).normalize()},R=lt(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(x)*i,ls:x.distanceTo(y)*i,iu:l(b.u,R),iff:l(b.f,R),ig:l(b.g,lt(-u,0,0)),it:l(b.t,dp),is:l(b.s,dp),du:b.u,arm:Fy(),foot:{p:lt(u*.17,0,0),a:lt(u*.17,0,0),b:lt(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:y.x*i,rz:y.z*i}}this.mover=new pp,this.hip=lt(0,0,0),this.anchor=lt(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,c,l=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(zr,this.face).add(Ga.set(c,0,l)),u=s>.95&&i>.3?1.35:1;for(let[f,g,x,y]of[[t,i,r,!1],[a,-s,o,!0]])for(let[b,R]of Ha[f].steps.entries()){if(y!==R.t0<0||g<R.t0||g>R.t1)continue;let C=this.side[R.f].foot,O=x+":"+b;if(C.id===O)continue;C.id=O,C.goal={x:R.x,z:R.z,yaw:R.yaw*tr};let M=h(C.goal,lt()),U=C.p.distanceTo(M);this.begin(C,M,C.goal.yaw+this.face,Math.max(R.t1-g,.13+U*.22),Math.max(.022,Math.min(R.h,.03+U*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(x=>{let y=h(x.goal,lt()).sub(x.p);return y.y=0,y}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let x=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,y=[m,v][x],b=f[x].clampLength(0,this.run?1.05:.6),R=b.length();this.begin(y,b.add(y.p),y.goal.yaw+this.face,this.run?.115+R*.105:(.14+R*.25)*u,.02+R*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Uo(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,ei),1-Math.exp(-e*14));let x=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,x),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*x,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:c,H:l,side:h,base:u}=this,d=Object.fromEntries(Lu.map((ee,X)=>[ee,X])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*tr,g=e[2]*tr,x=e[3]*tr+this.face,y=e[4]*tr,b=e[5],R=lt(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(zr,this.face),C=p.p.x+(m.p.x-p.p.x)*b+R.x,O=p.p.z+(m.p.z-p.p.z)*b+R.z,M=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(C-this.hip.x)*M,this.hip.z+=(O-this.hip.z)*M;let U=this.rest[0].y*l-v,A=new Cn(0,0,0,"YXZ");o[0].setFromEuler(A.set(f*.35,x,g*.4)),o[1].setFromEuler(A.set(f*.7,x+y*.5,g*.7)),o[2].setFromEuler(A.set(f,x+y,g)),c[0].set(this.hip.x,U,this.hip.z);let F=(ee,X)=>c[ee].copy(u[ee]).multiplyScalar(l).applyQuaternion(o[X]).add(c[X]);F(1,0),F(2,1),F(3,2),ei.copy(i).sub(c[3]);let j=this.face+Uo(Math.atan2(ei.x,Math.max(.15,ei.z))-this.face,-1,1),H=Uo(-Math.atan2(ei.y-.1,Math.hypot(ei.x,ei.z)),-.85,.55),$=t>=1?1:1-Math.exp(-t*11);this.headY+=(j-this.headY)*$,this.headP+=(H-this.headP)*$,o[3].setFromEuler(A.set(this.headP*.9,this.headY*.85,g*.3));let q=x+y;for(let ee of["L","R"]){let X=h[ee],Q=d["up"+ee],ve=X.s>0?Pu:Pu+ag,J=zo(-.3,.8,e[ve+1]),pe=zo(.3,1,e[ve+2]);s[Q].position.copy(u[Q]).add(ei.set(-X.s*(this.med*J+.022*e[8]),.026*J,.016*pe+.02*e[8])),c[Q].copy(s[Q].position).multiplyScalar(l).applyQuaternion(o[2]).add(c[2]),Ny(e,X.s,c[Q],X.lu,X.lf,q,X.arm)}let he=h.L.arm,oe=h.R.arm,ce=h.L.lu,se=h.L.lf;ig(he,oe,e[8],ce,se,q);{let ee=lt();r&&a>0&&ee.copy(r.p).sub(sc(r.act,he,oe,r.r,lt())).clampLength(0,.4).multiplyScalar(a);let X=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let Q=ee.clone(),ve=ee;if(r?.act==="spike"&&Q.set(0,0,0),r?.act==="set"&&a>0)for(let[J,pe,P]of[[he,1,Q],[oe,-1,ve]])P.set(pe*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(J.wrist).addScaledVector(J.g,-.09).addScaledVector(J.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ve,X),this.corrL.lerp(Q,X);for(let[J,pe,P]of[[he,1,this.corrL],[oe,-1,this.corrR]])if(P.lengthSq()>1e-7){let S=J.wrist.clone().sub(J.shoulder),B=S.length(),k=S.clone().add(P),I=k.length();fp(J,pe,k.setLength(I+(B-I)*Math.min(1,e[8])).add(J.shoulder),ce,se)}if(r&&a>.6&&r.act!=="set")for(let J=0;J<4;J++){let pe=r.p.clone().sub(sc(r.act,he,oe,r.r,lt())).clampLength(0,.25).multiplyScalar(zo(.6,1,a));if(r.act==="dig"){let P=he.wrist.clone().add(oe.wrist).sub(he.shoulder).sub(oe.shoulder).normalize();pe.addScaledVector(P,-pe.dot(P))}if(pe.lengthSq()<1e-6)break;for(let[P,S]of r.act==="spike"?[[oe,-1]]:[[he,1],[oe,-1]]){let B=P.wrist.clone().sub(P.shoulder),k=B.length(),I=B.add(pe),E=I.length();fp(P,S,I.setLength(E+(k-E)*Math.min(1,e[8])).add(P.shoulder),ce,se)}}e[8]>.01&&ig(he,oe,Math.min(1,e[8]),ce,se,q,!0)}for(let ee of["L","R"]){let X=h[ee],Q=X.arm,ve=d["up"+ee],J=Do(Q.u,Q.h,new ot).multiply(X.iu),pe=lt(X.s,0,0),P=new ot().setFromUnitVectors(pe,Q.u).multiply(ac.setFromUnitVectors(X.du,pe));o[ve].copy(P).slerp(J,.55),ei.copy(X.du).applyQuaternion(o[ve]),o[ve].premultiply(ac.setFromUnitVectors(ei,Q.u)),o[ve+1].copy(J);let S=Do(Q.f,Q.h,new ot).multiply(X.iff);o[ve+2].copy(S),o[ve+3].copy(ac.setFromAxisAngle(Q.f,X.s*Q.pron*tr*.6)).multiply(S),o[ve+4].copy(Do(Q.g,Q.n,new ot).multiply(X.ig))}for(let ee of["L","R"]){let X=h[ee],Q=X.foot,ve=d["thigh"+ee],J=new ot().setFromAxisAngle(zr,Q.yaw),pe=.066*l,P=.047*l;c[ve].copy(u[ve]).multiplyScalar(l).applyQuaternion(o[0]).add(c[0]);let S=Q.p.clone();this.air>0&&S.add(Ga.set(0,this.air*(ee==="R"?.24:.13),-this.air*(ee==="R"?.36:.2)).applyAxisAngle(zr,this.face));let B=Q.lift,k=(X.lt+X.ls)*.993,I=lt();for(let W=0;W<56&&(I.set(0,P*Math.cos(B)+pe*Math.sin(B),pe+P*Math.sin(B)-pe*Math.cos(B)).applyQuaternion(J).add(S),I.z+=X.rz*.4,!(I.distanceTo(c[ve])<=k));W++)B+=.02;let E=Q.smooth??B;Q.smooth=E+(B-E)*(t>=1?1:1-Math.exp(-t*26)),B=Q.smooth+this.air*(ee==="R"?.85:.6),I.set(0,P*Math.cos(B)+pe*Math.sin(B),pe+P*Math.sin(B)-pe*Math.cos(B)).applyQuaternion(J).add(S),I.z+=X.rz*.4,qn.copy(I).sub(c[ve]);let _=Math.min(qn.length(),k);qn.normalize();let L=qn.clone(),G=(X.lt**2-X.ls**2+_*_)/(2*_),re=Math.sqrt(Math.max(0,X.lt**2-G*G)),V=lt(X.s*.16,0,1).applyAxisAngle(zr,(Q.yaw+x)*.5);V.addScaledVector(L,-V.dot(L)).normalize();let w=c[ve].clone().addScaledVector(L,G).addScaledVector(V,re),T=V.clone().cross(L).normalize();o[ve].copy(Do(w.clone().sub(c[ve]).normalize(),T,new ot).multiply(X.it)),o[ve+1].copy(Do(I.clone().sub(w).normalize(),T,new ot).multiply(X.is)),o[ve+2].copy(J).multiply(ac.setFromAxisAngle(dp,B))}s[0].position.copy(c[0]).divideScalar(l);for(let ee=0;ee<s.length;ee++){let X=rg[ee];X<0?s[ee].quaternion.copy(o[ee]):s[ee].quaternion.copy(ac.copy(o[X]).invert()).multiply(o[ee])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),c=this.face;this.face=this.faceT;let l={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;l[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Ha[e].steps.filter(x=>x.f===v&&x.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(zr,this.face).add(Ga.set(t,0,i)),f.yaw=g.yaw*tr+this.face,f.lift=0}let p=oc(e,0,new Float64Array(yr));this.pose(p,1,lt(0,2,3),null,0);let m=sc(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[l[v][1],l[v][2]],f.p.copy(l[v][0]),f.smooth=l[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=c,this.air=a,m}};var cc=(...n)=>({value:new D(...n)}),Nr={orSole:cc(1,1,1),orVetri:cc(1,1,1),orScena:cc(1,1,1),orCielo:cc(1,1,1),orMare:cc(1,1,1)},_r={arena:{alto:"3",basso:"2",sera:""},roma:{alto:"",basso:"",sera:"2"},cervia:{alto:"",basso:"",sera:"2"}},Fr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Fo=Math.PI/180,No=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(No=n)}catch{}function By(){if(!No)return new Date;if(/^\d+(\.\d+)?$/.test(No)){let e=new Date,t=+No;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(No);return isNaN(n)?new Date:n}var og=9;function lg(n=By()){let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,c=(o-12)*15*Fo,l=-23.44*Fo*Math.cos(2*Math.PI*(t+10)/365),h=42.5*Fo;return og=Math.acos(Math.max(-1,Math.min(1,-Math.tan(h)*Math.tan(l))))/Fo/15-Math.abs(c)/Fo/15,Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Fo}var cg=n=>{No=n==null?null:String(n)},ha=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),Oy=()=>lg()<1.5,gp=n=>_r[n]?_r[n][Oy()?"sera":og<2.5?"basso":"alto"]:"",Iu={el:40,sera:!1};function hg(n,e=""){let t=lg(),i=Nr,r=(l,h)=>i[l].value.set(...h),a=!!_r[n]&&_r[n].sera===e;Iu.el=t,Iu.sera=t<1.5;let s=Fr(-1,9,t),o=ha([1.05,.5,.2],[1,1,1],Fr(3,24,t));r("orSole",_r[n]?a?[0,0,0]:o:o.map(l=>l*s));let c=ha([.8,.45,.23],[1,1,1],Fr(4,19,t));if(c=ha([.16,.21,.4],c,Fr(-3,6,t)),c=ha([.006,.009,.02],c,Fr(-9,-3,t)),r("orVetri",c),!_r[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let l=ha([.05,.075,.105],[1,1,1],Fr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",l),r("orVetri",l),r("orMare",ha([.05,.06,.08],[.16,.2,.3],Fr(-11,-3,t)))}else{let l=ha([.98,.66,.42],[1,1,1],Fr(2,20,t));r("orScena",l),r("orVetri",ha([.96,.74,.58],[1,1,1],Fr(2,20,t)).map((h,u)=>h/l[u])),r("orCielo",ha([.96,.74,.58],[1,1,1],Fr(2,20,t))),r("orMare",l)}}var Es=21,vp=6,ky=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],Vy=[[50.13,0],[49.37,11.21],[47.11,22.09],[43.42,32.3],[38.42,41.53]],Gy=Vy.flatMap(([n,e])=>[[1,1],[1,-1],[-1,1],[-1,-1]].filter(([,t])=>e||t>0).map(([t,i])=>{let r=Math.hypot(n,25.75,.78*e);return[t*n,25.75,-3.75+i*e,-t*n/r,-25.75/r,-i*.78*e/r]})),Hy={arena:{q:[1.21,.31,.175,1.1],l:Gy},roma2:{q:[1.37,.76,.25,1.9],l:[[-37.6,26.92,-18.6,.781,-.563,.27],[-37.6,26.92,11.1,.781,-.563,-.27],[26.9,26.92,-19.5,-.661,-.669,.34],[26.9,26.92,12.05,-.661,-.669,-.34]]},cervia2:{q:[.7,.17,.36,.42],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},Wy={panini:[[-7.975,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23]],palaverde:[[-10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18]],barton:[[-7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25]],trento:[[-11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[-11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[-11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[-11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[-11.445,12.256,-21.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-14.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-7.55,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,.05,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,6.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,13.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[11.445,12.256,-21.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-14.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-7.55,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,.05,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,6.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,13.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[-5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17]],civitanova:[[-7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225]],dozza:[[13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26]],mandela:[[-11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[-22,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,8.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,16.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,24.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225]],fiume:[[8.186,7.416,-15.25,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-12.15,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-8.95,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-5.35,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-1.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,1.45,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,4.75,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,7.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[-8.186,7.376,-15.25,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-11.85,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-8.55,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-5.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-1.95,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,1.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,4.65,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,7.85,.732,-.682,0,-.682,-.732,0,.09,.135]]},qy={fiume:.42,barton:.3,palaverde:.24,panini:.18,trento:.24,civitanova:.22,dozza:.3,mandela:.24},ug={palestra:[0,6,1],panini:[2.9,7.3,1.5],civitanova:[7.2,7.2,1.25,[-26.5,9.15,.55,-33.75,5.45,1.9,11,.22,.88,-.4,.26]],trento:[3.4,8.6,1.4,[-24.3,10.6,1.2,-28.25,7,.85,7,.24,.9,-.36,.244]],fiume:[8.2,8.2,1.2,[8.6,6.42,.67,-15.65,6.02,1.75,4,.55,-.66,-.7,.27,1.1]],palaverde:[10.4,10.4,1.1],barton:[11.5,11.5,1.5],dozza:[8,12,1.5,[-35,12,.9,-28.75,5,1.2,10,.24,.88,-.4,.26]],mandela:[11.5,12.3,1.5]},Xy=new D;function dg(n,e,t){let i={type:yn,samples:4},r=Array.from({length:6},()=>({rt:new En(16,16,i),cam:new An,q:new ot,b:[0,0,0,0],on:!1})),a=new En(16,16,i),s={velo:{value:0},...Object.fromEntries(r.map((ee,X)=>["v"+X,{value:ee.rt.texture}])),vR:{value:r.map(()=>new Qe)},vB:{value:r.map(()=>new Ze)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Nr.orSole,macchia:{value:0},shaft:{value:new Ze(-11,6,.95,-20)},shaftB:{value:new Ze(3,1.15,10,1)},sunD:{value:new D(.575,-.78,.247)},lampB:{value:new Se(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new Ze)},fD:{value:Array.from({length:48},()=>new Ze)},fS:{value:Array.from({length:48},()=>new Ze)},esterno:{value:0},fQ:{value:new Ze(1,.3,.2,1)},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new Ze(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Se(1,1)},dofK:{value:1},keep:{value:new Ze},him:{value:new Ze(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Se(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Se},px:{value:new Se},hit:{value:0},rings:{value:Array.from({length:4},()=>new Ze)},eye:{value:new D},eye0:{value:new D},rot:{value:new Qe},rot0:{value:new Qe},shut:{value:0},pt:{value:Array.from({length:vp},()=>new Ze)}},o=new Ot({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick,velo;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${vp}];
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
    for(int i=0;i<${Es};i++){vec2 q=p-v*((float(i)+j)/${Es}.-.35);float w=float(i)/${Es-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${Es}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${vp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${Es+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${Es+4}.-.42)),vec4(12.));s/=${Es+4}.;}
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
  }`}),c=[0,1].map(()=>new En(16,16,{type:yn,depthBuffer:!1})),l={src:{value:null},step:{value:new Se}},h=new kn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new En(16,16,{type:yn,depthBuffer:!1}),d=u.clone(),p=new Ot({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Ot({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new Ot({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new Ji,g=new je(new Wt(2,2),o);g.frustumCulled=!1,f.add(g);for(let ee of r)ee.cam.matrixAutoUpdate=!1,ee.cam.matrixWorldAutoUpdate=!1;let x=new Ne,y=new Zi,b=new An(60,1,.05,6);b.layers.set(1);let R={vmF:{value:new Se},vmOn:{value:0},vmPx:{value:new Se},vmRes:{value:new Se},vmHalf:{value:new Se},vmEye:{value:new D},vmRot:{value:new Qe},vmBall:{value:new Ze(0,-9,0,.1)}},C=[2,3,0,1,4,5].map(ee=>r[ee]),O=new sa,M=new Ne,U=200,A=1,F=1,j=!0,H=!0,$=new D,q=new Se,he=new D,oe=new Qe,ce=[],se={finestre:s,get mezzo(){return 2*Math.atan(s.half_.value.x/2)},place(ee,X,Q=""){let ve=Hy[X+Q],J=Wy[X],pe=(ve?.l||J||[]).filter(L=>!ee?.accesi||Math.abs(L[2]+3.75)<ee.accesi);se.fari=pe,s.velo.value=ee?.velo||0,s.nF.value=pe.length,s.esterno.value=ve?1:0,ve?s.fQ.value.set(...ve.q):J&&s.fQ.value.set(0,0,.27,qy[X]*(ee?.aria??1)),pe.forEach((L,G)=>{let re=Xy.set(L[3],L[4],L[5]).normalize(),V=L.slice(9),w=L.slice(6,9);if(ve){let T=Math.hypot(re.x,re.z);w=[-re.z/T,0,re.x/T],V=ve.q}s.fP.value[G].set(L[0],L[1],L[2],V[0]),s.fD.value[G].set(re.x,re.y,re.z,V[1]),s.fS.value[G].set(w[0],w[1],w[2],0)});let[P,S,B,k]=ug[X]||ug.palestra;s.lo.value.fromArray(ee?ee.box:[-11,0,-22]),s.hi.value.fromArray(ee?ee.box.slice(3):[11,9.4,11]);let I=ee?.hz,E=!ee||!!I?.[0];I&&I[0]?s.lamps.value.set(P,I[1],I[2],I[3]):s.lamps.value.set(P,3.4,7.5,-18.3),s.lampN.value=I&&I[0]?I[4]:8,s.lampB.value.set(S,B);let _=k||ky;s.shaft.value.set(..._.slice(0,4)),s.shaftB.value.set(..._.slice(4,8)),s.sunD.value.set(..._.slice(8,11)).normalize(),s.air_.value.set(E?B:0,!ee||k?_[7]:0),s.macchia.value=k?.[11]||0,s.dofK.value=ee?.62:1},set zone(ee){s.zone.value=ee},set dof(ee){s.dofK.value=ee},get dof(){return s.dofK.value},get wide(){return j},set wide(ee){j=ee,H=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:R.vmF,focus:new Se,rig:null,cull:[],ball:R.vmBall.value,viewmodel(ee,X,Q=!1){let ve=ee.onBeforeCompile;return ee.onBeforeCompile=(J,pe)=>{ve?.call(ee,J,pe),Object.assign(J.uniforms,R,X),J.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(Q?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),Q&&(J.fragmentShader=J.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),J.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+J.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},ee.customProgramCacheKey=()=>"vm"+ee.type+Q,ee},resize(ee){A=innerWidth,F=innerHeight;let X=A/F,Q=Math.min(devicePixelRatio||1,ee?1.5:1,Math.max(1,Math.sqrt(245e4/(A*F))));n.setPixelRatio(Q),n.setSize(A,F),t.aspect=X,t.fov=X<.8?86:70,t.updateProjectionMatrix(),b.aspect=X,b.updateProjectionMatrix(),U=F*en.lerp(.285,.36,en.smoothstep(X,.7,1.35));let ve=X<1;s.half_.value.set(A/2/U,F/2/U),s.px.value.set(1/(U*Q),1/(U*Q));let J=A/2/U*1.27,pe=F/2/U*1.27,P=ve?9:Math.min(.9,J*.4),S=U*Q*(ee?1.12:.85)*se.scale;s.split.value=P;let B=[],k=new D(1,0,0),I=new D(0,1,0),E=new D,_=new ot,L=(V,w)=>{let T=V*V+w*w;return E.set(4*V,4*w,T-4).multiplyScalar(1/(4+T))};r.forEach((V,w)=>{let T=w>>1,W=w%2?-1:1;if(V.on=!ve||T===1,!V.on)return;let K=T===0?-J:T===1?-Math.min(P,J):P,Z=T===0?-P:T===1?Math.min(P,J):J,te=10,de=10,me=null;for(let ae=0;ae<(T===1?1:6);ae++)for(let we=0;we<7;we++){let Pe=T===1?0:(T===0?1:-1)*(.6+ae*.12),ye=W*(.22+we*.12),Me=new ot().setFromAxisAngle(I,Pe).multiply(new ot().setFromAxisAngle(k,ye));_.copy(Me).invert();let Ce=9,De=-9,Xe=9,it=-9,Ge=9,at=!0,ut=(rn,st)=>(L(rn,st).applyQuaternion(_),E.z>-.12&&(at=!1),[E.x/-E.z,E.y/-E.z]);for(let rn=0;rn<=te&&at;rn++)for(let st=0;st<=de&&at;st++){let Tt=K+(Z-K)*rn/te,Nt=W*pe*st/de,[an,mn]=ut(Tt,Nt);if(Ce=Math.min(Ce,an),De=Math.max(De,an),Xe=Math.min(Xe,mn),it=Math.max(it,mn),Math.abs(Tt)>A/2/U*1.02||Math.abs(Nt)>F/2/U*1.02)continue;let Yn=.004,Ui=ut(Tt+Yn,Nt),oi=ut(Tt,Nt+Yn),gn=(Ui[0]-an)/Yn,N=(oi[0]-an)/Yn,ne=(Ui[1]-mn)/Yn,xe=(oi[1]-mn)/Yn,ue=gn*gn+N*N+ne*ne+xe*xe,Te=gn*xe-N*ne;Ge=Math.min(Ge,Math.sqrt(Math.max(0,(ue-Math.sqrt(Math.max(0,ue*ue-4*Te*Te)))/2)))}if(!at)continue;let Y=(De-Ce+.06)/Ge,Ht=(it-Xe+.06)/Ge;(!me||Y*Ht<me.a)&&(me={a:Y*Ht,w:Y,t:Ht,q:Me,b:[Ce-.03,De+.03,Xe-.03,it+.03],sv:Ge})}V.q.copy(me.q),V.b=me.b;let be=S*(ve||T===1?1:.8);V.w=Math.min(4096,Math.max(16,Math.round(me.w*be))),V.h=Math.min(4096,Math.max(16,Math.round(me.t*be)));{let ae=ee&&T===1?4:2;V.rt.samples!==ae&&(V.rt.dispose(),V.rt.samples=ae)}V.rt.setSize(V.w,V.h);{_.copy(me.q).invert();let ae=1.045,we=Math.max(K,-A/2/U*ae),Pe=Math.min(Z,A/2/U*ae),ye=F/2/U*ae,Me=9,Ce=-9,De=9,Xe=-9;for(let Ht=0;Ht<=24;Ht++)for(let rn=0;rn<=24;rn++){L(we+(Pe-we)*Ht/24,W*ye*rn/24-W*.012).applyQuaternion(_);let st=E.x/-E.z,Tt=E.y/-E.z;Me=Math.min(Me,st),Ce=Math.max(Ce,st),De=Math.min(De,Tt),Xe=Math.max(Xe,Tt)}let it=V.b,Ge=V.w/(it[1]-it[0]),at=V.h/(it[3]-it[2]),ut=Math.max(0,Math.floor((Me-it[0])*Ge)-3),Y=Math.max(0,Math.floor((De-it[2])*at)-3);V.cut=[ut,Y,Math.min(V.w,Math.ceil((Ce-it[0])*Ge)+3)-ut,Math.min(V.h,Math.ceil((Xe-it[2])*at)+3)-Y]}s.vR.value[w].setFromMatrix4(new Ne().makeRotationFromQuaternion(_.copy(me.q).invert())),s.vB.value[w].set(me.b[0],me.b[2],1/(me.b[1]-me.b[0]),1/(me.b[3]-me.b[2]))});let G=V=>Math.min(4096,Math.max(16,Math.round(V)));for(let V of c)V.setSize(Math.max(16,Math.round(A/5)),Math.max(16,Math.round(F/5)));for(let V of[u,d])V.setSize(Math.max(16,Math.round(A/3)),Math.max(16,Math.round(F/3)));let re=Q*Math.max(.7,se.scale);a.setSize(G(A*re),G(F*re)),R.vmRes.value.set(a.width,a.height),H=!0},arms(ee){let X=t.matrixWorldInverse.copy(t.matrixWorld).invert(),Q=se.back,ve=new D(0,0,-1),J=new ot,pe=new Ne,P=0;b.position.copy(t.position),b.quaternion.copy(t.quaternion),b.updateMatrixWorld(),R.vmPx.value.set(2/A,2/F);for(let S of se.rig){let B=S.wrist.clone().applyMatrix4(X),k=B.length(),I=B.clone().divideScalar(k),E=Math.min(1.15,Math.acos(en.clamp(-I.z,-1,1)));J.setFromUnitVectors(I,ve);let _=U*se.kick*(1+Math.tan(E/2)**2)/Math.max(.4,k),L=se.toScreen(S.wrist,new D),G=L.x/A*2-1,re=1-L.y/F*2;S.u.vmR.value.setFromMatrix4(pe.makeRotationFromQuaternion(J)),S.u.vmP.value.set(_,Q,k),S.u.vmA.value.set(G,re),S.u.vmE.value.copy(S.elbow).applyMatrix4(X).applyQuaternion(J),S.u.vmS.value.copy(S.shoulder).applyMatrix4(X).applyQuaternion(J);{let V=S.u.vmE.value,w=S.u.vmS.value,T=Math.max(.12,Q-V.z),W=_*(k+Q)*2/A,K=_*(k+Q)*2/F,Z=.13*W/T,te=.13*K/T,de=.72,me=()=>{let be=1/(T*(1-de)),ae=G+w.x*be*W,we=re+w.y*be*K;return S.end=[ae,we],Math.abs(ae)>1.02+Z||Math.abs(we)>1.02+te};for(;!me()&&de<.985;)de+=.008;S.u.vmC.value=de,S.out=me()}for(let V of["tip","wrist","elbow"]){$.copy(S[V]).applyMatrix4(X).applyQuaternion(J);let w=_*(k+Q)/Math.max(.2,Q-$.z),T=(G*A/2+$.x*w)/U,W=(re*F/2+$.y*w)/U,K=ce[P]??={x:T,y:W,vx:0,vy:0};se.freeze?K.vx=K.vy=0:ee>0&&(K.vx=H?0:(T-K.x)/ee,K.vy=H?0:(W-K.y)/ee),K.x=T,K.y=W,s.pt.value[P++].set(T,W,K.vx*se.shutterArms,K.vy*se.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(ee=1/60){let X=se.rig?se.rig.flatMap(S=>S.mats):[];if(!j){R.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let Q=t.near,ve=t.far;for(let S of X)S.colorWrite=!1,S.depthWrite=!1;R.vmOn.value=0;let J=se.kick>.985&&se.rush<=0&&se.shutter<=0&&!se.freeze&&!se.rings.some(S=>S.w>0),pe=!0,P=se.rig?se.rig.flatMap(S=>S.meshes||[]):[];for(let S of C){if(!S.on)continue;let B=S.cam,k=S.b;if(B.matrixWorld.copy(t.matrixWorld).multiply(x.makeRotationFromQuaternion(S.q)),B.matrixWorldInverse.copy(B.matrixWorld).invert(),B.projectionMatrix.makePerspective(k[0]*Q,k[1]*Q,k[3]*Q,k[2]*Q,Q,ve),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.near=Q,B.far=ve,!pe&&!se.warm){O.setFromProjectionMatrix(M.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse));for(let I of se.cull)I.o.visible=O.intersectsSphere(I.s);for(let I of P)I.visible=!1}pe=!1,J&&S.rt.scissor.set(...S.cut),S.rt.scissorTest=J,n.setRenderTarget(S.rt),n.render(e,B),n.shadowMap.needsUpdate=!1}for(let S of se.cull)S.o.visible=!0;for(let S of P)S.visible=!0;for(let S of X)S.colorWrite=!0,S.depthWrite=!0;if(s.hasArms.value=se.rig?1:0,se.rig){se.arms(ee),R.vmOn.value=1,R.vmHalf.value.copy(s.half_.value).divideScalar(se.kick),R.vmEye.value.copy(t.position),R.vmRot.value.setFromMatrix4(t.matrixWorld);let S=e.background,B=n.getClearAlpha(),k=n.getClearColor(new Ye);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,b),e.background=S,n.setClearColor(k,B)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!se.freeze||H)&&(s.eye0.value.copy(H?t.position:he),s.rot0.value.copy(H?s.rot.value:oe),s.shut.value=ee>0?se.shutter/Math.max(ee,1/240):0),he.copy(t.position),oe.copy(s.rot.value),H=!1,s.kick.value=se.kick,s.rush.value=se.rush,s.hit.value=se.hit,s.cap.value=se.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(se.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,y),g.material=v;for(let[S,B,k,I]of[[u,d,.55,0],[d,u,0,.55]])l.src.value=S.texture,l.step.value.set(k/u.width,I/u.height),n.setRenderTarget(B),n.render(f,y);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(c[0]),n.render(f,y),g.material=v;for(let S of[1,2.6])for(let[B,k,I,E]of[[0,1,1,0],[1,0,0,1]])l.src.value=c[B].texture,l.step.value.set(I*S/c[0].width,E*S/c[0].height),n.setRenderTarget(c[k]),n.render(f,y);g.material=o,s.bloom.value=c[0].texture}n.setRenderTarget(null),n.render(f,y)},toScreen(ee,X,Q){if(t.updateMatrixWorld(),!j)return X.copy(ee).project(t),X.set((X.x+1)/2*A,(1-X.y)/2*F,0);X.copy(ee).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let ve=X.length(),J=Math.acos(en.clamp(-X.z/ve,-1,1)),pe=2*Math.tan(Math.min(J,2.5)/2),P=Math.hypot(X.x,X.y)+1e-9,S=X.x/P*pe,B=X.y/P*pe;return Q?.set(S,B),X.set(A/2+S*U*se.kick,F/2-B*U*se.kick,0)}};return se}var Cs=8,nr=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),pg=new Ia(new Uint8Array(4*Cs).fill(128),1,1,Cs);pg.needsUpdate=!0;var un={mic:{value:pg},relief:{value:0},ampio:{value:1},sole:{value:new Ze(0,1,0,0)},sab:{value:null},...Nr};un.sab.value=(()=>{let n=new kn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var xp=null,fg=n=>xp||(xp=fetch("./sabbia.webp?v=73").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=nr(new Zt(e));t.flipY=!1,t.wrapS=t.wrapT=On,t.minFilter=Gn,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),un.sab.value=t}).catch(e=>{throw xp=null,e})),Rs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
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
`,yp=null,Du=()=>yp||(yp=(async()=>{let n=await fetch("./micro.webp?v=73");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*Cs;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*Cs).data,s=new Uint8Array(t*t*Cs*4),o=t-1;for(let l=0;l<Cs;l++){let h=l*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,x=(a[(m+v)*4]-a[(p+v)*4])*1.5,y=f*4;s[y]=Math.max(0,Math.min(255,128+g)),s[y+1]=Math.max(0,Math.min(255,128+x)),s[y+2]=a[f*4],s[y+3]=255}}}i.width=i.height=1;let c=new Ia(s,t,t,Cs);c.format=_n,c.wrapS=c.wrapT=On,c.minFilter=Gn,c.magFilter=hn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,un.mic.value=c})().catch(n=>{throw yp=null,n}));var Wa=-3.75,Ls=2.43,ua={netOn:{value:0},netCol:{value:new Ye(.05,.04,.12)},netX:{value:1}};function mg(n,e){let t=new Rn;t.visible=!1,t.position.z=Wa,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(M,U)=>(M.onBeforeCompile=A=>{Object.assign(A.uniforms,i),A.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(U?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${U?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},M.customProgramCacheKey=()=>"rete"+U,M),a=M=>(Object.assign(M,{transparent:!0,depthWrite:!1,blending:Na,blendSrc:nu,blendDst:Jl,blendSrcAlpha:oa,blendDstAlpha:Jl}),M),s=e(256,256,(M,U,A)=>{M.clearRect(0,0,U,A),M.fillStyle="#fff";for(let F=0;F<4;F++)M.fillRect(F*64,0,5,A),M.fillRect(0,F*64,U,5);M.fillStyle="rgba(255,255,255,1)";for(let F=0;F<4;F++)for(let j=0;j<4;j++)M.beginPath(),M.arc(F*64+2.5,j*64+2.5,5.5,0,7),M.fill()});s.wrapS=s.wrapT=On,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new Et({map:s,color:"#0c0d11",roughness:.7,side:qt}),0)),c=e(128,128,(M,U,A)=>{M.fillStyle="#f3f2ec",M.fillRect(0,0,U,A);for(let F=0;F<U;F+=4)M.fillStyle=`rgba(60,60,70,${.05+.05*(F/4%2)})`,M.fillRect(F,0,2,A),M.fillRect(0,F,U,2)});c.wrapS=c.wrapT=On,c.repeat.set(120,1);let l=r(new Et({map:c,roughness:.75,side:qt}),0),h=(M,U,A,F,j=0,H=120,$=2)=>{let q=new je(new Wt(U,A,H,$),M);return q.position.set(0,F,j),t.add(q),q},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let M of[-.006,.006])h(l,9.5,.07,Ls-.035,M);let d=h(l,9.5,.05,1.43),p=new Et({color:"#c9ced6",metalness:.75,roughness:.32}),m=new Et({color:"#2b1d78",roughness:.55}),v=new Et({color:"#23262d",roughness:.5,metalness:.5}),f=(M,U,A,F,j)=>{let H=new je(new vr(M,M,U,24),j);return H.position.set(A,F,0),H.castShadow=!0,t.add(H),H};for(let M of[-1,1]){f(.045,2.55,M*5.15,1.275,p),f(.13,1.95,M*5.15,.98,m);for(let A of[2.4,1.43]){let F=new je(new vr(.006,.006,.42,8),v);F.rotation.z=Math.PI/2,F.position.set(M*4.95,A,0),t.add(F)}for(let A=0;A<18;A++){let F=new je(new vr(.005,.005,.1,8),new Et({color:A%2?"#f4f4f0":"#d3202c",roughness:.4}));F.position.set(M*4.5,1.48+A*.1,.02),t.add(F)}let U=new je(new Wt(.05,1),l);U.position.set(M*4.5,1.93,.008),t.add(U)}let g=e(2048,512,(M,U,A)=>{let F=M.createLinearGradient(0,0,0,A);F.addColorStop(0,"#2a1d63"),F.addColorStop(1,"#150f36"),M.fillStyle=F,M.fillRect(0,0,U,A);for(let j=0;j<9e3;j++)M.fillStyle=`rgba(${j%2?"255,255,255":"0,0,0"},.028)`,M.fillRect(Math.random()*U,Math.random()*A,2,1);M.fillStyle="#cbbdff",M.globalAlpha=.9,M.fillRect(0,26,U,5),M.fillRect(0,A-34,U,5),M.globalAlpha=1,M.textAlign="center",M.textBaseline="middle",M.fillStyle="#fff",M.font='italic 900 300px "Sofia Extra",sans-serif',M.fillText("MIA!",U/2,A/2+16),M.fillStyle="#3dffa0",M.font='italic 900 74px "Sofia Extra",sans-serif';for(let j of[-1,1])M.fillText("PALLA NASCOSTA",U/2+j*640,A/2+8)});g.anisotropy=16;let x=new Wt(9.5,2.4,240,40),y=x.attributes.position;for(let M=0;M<y.count;M++){let U=y.getX(M),A=.5-y.getY(M)/2.4,F=Math.abs(Math.sin(U*Math.PI/.95));y.setZ(M,.05*A*Math.sin(U*4.1)+.03*(.2+A)*Math.sin(U*11.3+A*1.5)+.016*Math.sin(U*23+2*A)),y.setY(M,y.getY(M)-.03*F*(1-A)**2)}x.computeVertexNormals();let b=r(new Et({map:g,roughness:.86,side:qt}),1),R=new je(x,b);R.position.set(0,1.215,.03),R.castShadow=!0,t.add(R);let C={group:t,veil:R,set beach(M){t.scale.x=ua.netX.value=M?.895:1,l.color.set(M?.tape||"#ffffff"),O.visible=!!M,M&&m.color.set(M.pad)},set black(M){m.color.set(M?"#12141b":"#2b1d78")},get mode(){return ua.netOn.value},set mode(M){ua.netOn.value=M,t.visible=M>0,R.visible=M>1,u.visible=d.visible=M<2},hit(M,U){i.hitAt.value.copy(M),i.amp.value=U,i.tm.value=0},update(M){i.tm.value+=M,i.clock.value+=M}},O=new Rn;O.visible=!1,t.add(O);{let M=[],U=(ce,se,ee)=>{let X=new D(...ce),Q=new D(...se).sub(X),ve=new Yi(ee,Q.length(),ee);ve.applyQuaternion(new ot().setFromUnitVectors(new D(0,1,0),Q.clone().normalize())),ve.translate(X.x+Q.x/2,X.y+Q.y/2,X.z+Q.z/2),M.push(ve)};for(let ce of[-.42,.42]){for(let se of[-.42,.42])U([ce*1.15,-.05,se*1.15],[ce*.8,1.85,se*.8],.05),U([ce*1.05,1.85,se*1.05],[ce*1.05,2.75,se*1.05],.04);U([ce*.92,1.1,-.39],[ce*.92,1.1,.39],.04)}for(let ce=0;ce<6;ce++)U([.62-.05*ce,.28*(ce+1),-.26],[.62-.05*ce,.28*(ce+1),.26],.035);U([.66,0,-.28],[.36,1.85,-.28],.04),U([.66,0,.28],[.36,1.85,.28],.04);for(let ce of[2.35,2.75]){for(let se of[-.44,.44])U([-.44,ce,se],[.44,ce,se],.035);U([.44,ce,-.44],[.44,ce,.44],.035)}let A=0;for(let ce of M)A+=ce.attributes.position.count;let F=new Float32Array(A*3),j=new Float32Array(A*3),H=[],$=0;for(let ce of M){F.set(ce.attributes.position.array,$*3),j.set(ce.attributes.normal.array,$*3);for(let se of ce.index.array)H.push(se+$);$+=ce.attributes.position.count,ce.dispose()}let q=new dt;q.setAttribute("position",new rt(F,3)),q.setAttribute("normal",new rt(j,3)),q.setIndex(H);let he=new je(q,new Et({color:"#ecebe6",roughness:.45})),oe=new je(new Yi(.95,.06,.95),m);oe.position.y=1.85,he.castShadow=oe.castShadow=!0,O.add(he,oe),O.position.x=6.95}return C.mode=0,C}var Lt=-22,Or=11,He=11,Br=(Lt+Or)/2,Li=Or-Lt,hc=9.6,mi={feet:Array.from({length:4},()=>new Ze(0,-9,0,.16)),him:new Ze(0,0,-7.5,1.78),ball:new Ze(0,-9,0,.105)};function jy(){let t=new Uint16Array(49152),i=[];for(let o=Lt+3.7;o<Or;o+=3.4)for(let c of[-6,0,6])i.push([c,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let c=Lt+2;c<Or;c+=3)i.push([o*He,6,c,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Lt,0,-.15,1,.74,.87,1,4.4]);let r=(o,c,l,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-c,g=m[2]-l,x=v*v+f*f+g*g+.5,y=Math.sqrt(x),b=Math.max(0,(v*h+f*u+g*d)/y),R=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/y),C=b*R/x*m[9];p[0]+=C*m[6],p[1]+=C*m[7],p[2]+=C*m[8]}return p},a=(o,c,l,h,u)=>{let d=(l*64*4+o*64+c)*4;for(let p=0;p<3;p++)t[d+p]=Va.toHalfFloat(h[p]+u[p]);t[d+3]=Va.toHalfFloat(1)};for(let o=0;o<48;o++)for(let c=0;c<64;c++){let l=(c+.5)/64,h=(o+.5)/48,u=-He+2*He*l,d=Lt+Li*h,p=Lt+Li*l,m=hc*h,v=.17*(1-h)+.07;a(0,c,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,c,o,r(u,hc-.3,d,0,-1,0),[.2,.18,.155]),a(2,c,o,r(-He+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,c,o,r(u,m,Lt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new kn(t,256,48,_n,yn);return s.minFilter=s.magFilter=hn,s.needsUpdate=!0,s}var da=.125,_p=-11.25,Mp=-.25,bp=-22.25,Uu=180,zu=84,Sp=268;function $y(n){let e=new Uint8Array(Uu*zu*Sp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],c=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;c.push(m/2),o.push(p.map(v=>v/m))}let l=[0,1,2].map(d=>Math.abs(o[0][d])*c[0]+Math.abs(o[1][d])*c[1]+Math.abs(o[2][d])*c[2]+.78),h=[Math.max(0,Math.ceil((s[0]-l[0]-_p)/da)),Math.max(0,Math.ceil((s[1]-l[1]-Mp)/da)),Math.max(0,Math.ceil((s[2]-l[2]-bp)/da))],u=[Math.min(Uu-1,Math.floor((s[0]+l[0]-_p)/da)),Math.min(zu-1,Math.floor((s[1]+l[1]-Mp)/da)),Math.min(Sp-1,Math.floor((s[2]+l[2]-bp)/da))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=bp+d*da-s[2],v=Mp+p*da-s[1],f=(d*zu+p)*Uu+h[0];for(let g=h[0];g<=u[0];g++,f++){let x=_p+g*da-s[0],y=0,b=-9;for(let O=0;O<3;O++){let M=Math.abs(x*o[O][0]+v*o[O][1]+m*o[O][2])-c[O];M>0&&(y+=M*M),M>b&&(b=M)}let R=b>0?Math.sqrt(y):b,C=(R+.2)*255;C<e[f]&&(e[f]=C<0?0:C)}}}let i=new uo(e,Uu,zu,Sp);return i.format=To,i.type=xr,i.minFilter=i.magFilter=hn,i.unpackAlignment=1,i.needsUpdate=!0,i}var wp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,Yy=`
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
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(Lt+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-Lt-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${He}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Lt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${He}.)/${2*He}.,z=(p.z+${-Lt}.)/${Li}.,y=p.y/${hc};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${He}.-abs(p.x),.50,n.x)*corner(p.z+${-Lt}.,.50,n.z)*corner(${Or}.-p.z,.5,n.z)*corner(${hc}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${He}.:-${He}.)-o.x)/r.x,tz=((r.z>0.?${Or}.:${Lt}.)-o.z)/r.z,ty=(${hc}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Lt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Lt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,Bo={ora:null};function gg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:jy()},feet:{value:mi.feet},him:{value:mi.him},balls:{value:mi.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...ua},r=(w,T=0,W=null,K=[6,3,1,6][T],Z=!1)=>(w.userData={kind:T,cls:K,surf:Z},w.onBeforeCompile=te=>{Object.assign(te.uniforms,i,un,{cls:{value:K}}),W&&(te.uniforms.tint={value:new Ye(W)}),te.vertexShader=(Z?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+te.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${Z?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),te.fragmentShader="uniform float zone;"+(Z?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+Yy+Rs+(T===1?"uniform sampler2D planks,boards,wear;"+(W?"uniform vec3 tint;":""):"")+`
`+te.fragmentShader.replace("#include <roughnessmap_fragment>",Z?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",Z?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+wp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${W?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${He}.)/${2*He}.,(vW.z+${-Lt}.)/${Li}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${He-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][T]).replace("#include <lights_fragment_begin>",`
#undef RE_Direct
#define RE_Direct(a,b,c,d,e,f,g)
#include <lights_fragment_begin>`).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${T===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${T===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular=vec3(0.);{vec3 V=normalize(cameraPosition-vW),R=reflect(-V,wn);float nv=max(0.,dot(wn,V)),g=1.-roughnessFactor,f=.036+(.05+.75*g*g)*pow(1.-nv,5.);reflectedLight.indirectSpecular=mix(vec3(.42,.42,.44),vec3(.95,.96,1.),smoothstep(-.5,.9,R.y))*f*ao*.8*dim;}"}}`)},w.customProgramCacheKey=()=>"gym"+T+!!W+Z,w),a=(w,T,W={},K=0,Z)=>r(new Et({color:w,roughness:T,...W}),K,null,Z),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),c=a("#213a69",.55,{},3),l=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:qt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),x=new Ti({color:new Ye("#cfe0ff").multiplyScalar(1.7)}),y=new Ti({color:new Ye("#fff6e0").multiplyScalar(5)}),b=new Map,R=new Ne,C=new ot,O=new Cn,M=(w,T,W,K,Z,te,de,me=0,be=0,ae=!1)=>{let we=w.uuid+ae;b.has(we)||b.set(we,{mat:w,cast:ae,list:[]}),b.get(we).list.push(R.compose(new D(Z,te,de),C.setFromEuler(O.set(be,0,me)).clone(),new D(T,W,K)).clone())},U,A=e(512,1024,(w,T,W)=>{U=w,w.fillStyle="rgb(128,128,90)",w.fillRect(0,0,T,W)},!1),F=e(1024,2048,(w,T,W)=>{for(let K=0;K<T;K+=64)for(let Z=-600;Z<W;){let te=320+t()*620,de=57+t()*11;w.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${de}%)`,w.fillRect(K,Z,64,te),U.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,U.fillRect(K/2,Z/2,32,te/2),U.fillStyle="rgb(128,128,255)",U.fillRect(K/2,Z/2,32,1),U.fillRect(K/2,Z/2,1,te/2),w.fillStyle="rgba(70,38,14,.42)",w.fillRect(K,Z,64,2.5),w.fillRect(K,Z,2,te);for(let me=0;me<26;me++)w.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,w.fillRect(K+t()*62,Z+t()*te*.7,1+t(),te*(.15+t()*.5));Z+=te}});F.wrapS=F.wrapT=On,F.anisotropy=16,A.wrapS=A.wrapT=On,A.anisotropy=16,i.planks.value=F,i.boards.value=A,i.wear.value=e(1408,2112,(w,T,W)=>{w.fillStyle="#000",w.fillRect(0,0,T,W),w.globalCompositeOperation="lighter";let K=T/(2*He),Z=de=>(de+He)*K,te=de=>(de-Lt)*K;w.lineCap="round";for(let de=0;de<520;de++){let me=t()<.7,be=me?(t()+t()-1)*3.2:(t()-.5)*10,ae=me?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,we=t()*6.28,Pe=.05+t()*.32,ye=(t()-.5)*.25;w.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,w.lineWidth=1+t()*2.6,w.beginPath(),w.moveTo(Z(be),te(ae)),w.quadraticCurveTo(Z(be+Math.cos(we)*Pe/2-Math.sin(we)*ye),te(ae+Math.sin(we)*Pe/2+Math.cos(we)*ye),Z(be+Math.cos(we)*Pe),te(ae+Math.sin(we)*Pe)),w.stroke()}for(let de=0;de<46;de++){let me=Z((t()-.5)*9),be=te(-16+t()*22),ae=w.createRadialGradient(me,be,0,me,be,9);ae.addColorStop(0,"rgba(255,0,0,.13)"),ae.addColorStop(1,"rgba(255,0,0,0)"),w.fillStyle=ae,w.fillRect(me-9,be-9,18,18)}w.fillStyle="#0f0";for(let[de,me,be]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])w.save(),w.translate(Z(de),te(me)),w.rotate(be),w.fillRect(-.16*K,-.024*K,.32*K,.048*K),w.restore()},!1);let j=new Map,H=(w,T,W,K,Z)=>{w.rotateX(-Math.PI/2).translate(W,K,Z),j.has(T)||j.set(T,[]),j.get(T).push(w)},$=w=>{let T=new dt,W=[],K=0;for(let Z of w){for(let te of Z.index.array)W.push(te+K);K+=Z.attributes.position.count}for(let[Z,te]of[["position",3],["normal",3],["uv",2]]){let de=new Float32Array(K*te),me=0;for(let be of w)de.set(be.attributes[Z].array,me),me+=be.attributes[Z].array.length;T.setAttribute(Z,new rt(de,te))}return T.setIndex(W),T};H(new Wt(2*He,Li),r(new Et({roughness:1}),1),0,0,Br);let q=r(new Et({roughness:1}),1,"#235089"),he=r(new Et({roughness:1}),1,"#e9e6de");for(let w of[-1,1])H(new Wt(He-5.2,Li),q,w*(5.2+(He-5.2)/2),.0015,Br);let oe=(w,T,W,K)=>H(new Wt(W,K),he,w,.004,T);for(let w of[-4.5,4.5])oe(w,-4.5,.055,18);for(let w of[4.5,-1.5,-4.5,-7.5,-13.5])oe(0,w,9.05,.055);for(let w of[-1,1])oe(w*5.2,Br,.05,Li);H(new xo(1.8,72),q,0,.0025,-7.5),H(new za(1.78,1.835,90),he,0,.0045,-7.5),H(new za(1.78,1.835,90),he,0,.0045,1.2),H(new za(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),he,0,.0045,-1.6),M(s,2*He,9.5,.2,0,4.75,Lt-.1),M(s,2*He,9.5,.2,0,4.75,Or+.1);for(let w of[-1,1]){M(s,.2,9.5,Li,w*(He+.1),4.75,Br),M(o,.05,1.5,Li,w*(He-.01),2.55,Br);for(let T=Lt+2;T<Or;T+=3)M(x,.06,1.9,2.3,w*(He-.02),6,T),M(h,.1,2,.07,w*(He-.05),6,T),M(h,.1,.07,2.4,w*(He-.05),6.95,T),M(h,.1,.07,2.4,w*(He-.05),5.05,T),M(d,.28,9.5,.34,w*(He-.12),4.75,T+1.5)}M(o,2*He,1.5,.05,0,2.55,Lt+.02);for(let w=-He+.8;w<He;w+=1.6)M(c,1.54,1.8,.16,w,.9,Lt+.1);for(let w=Lt+1;w<Or;w+=2)M(c,.14,1.8,1.93,-He+.08,.9,w);for(let w=-8;w<=8;w+=4)M(x,2.6,1.3,.06,w,6.2,Lt+.03),M(h,.07,1.3,.1,w,6.2,Lt+.06);for(let w of[-7,-5.5,5.5,7]){for(let T of[-.45,.45])M(l,.07,3,.07,w+T,1.5,Lt+.26);for(let T=.3;T<3;T+=.2)M(l,.9,.045,.045,w,T,Lt+.29)}let ce=null,se=[],ee=(w,T)=>{let W=new go([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(be=>new D(be[0],be[1],0))),K=T.length-1,Z=[],te=[];for(let be of[0,1])for(let ae=0;ae<=w;ae++){let we=W.getPoint(ae/w),Pe=W.getTangent(ae/w),ye=-Pe.y,Me=Pe.x;for(let Ce=0;Ce<=K;Ce++){let De=T[Ce],Xe=ae/w,it=.215*(1-.16*Math.pow(Math.abs(Xe*2-1),6)),Ge=.028*De*De,at=(be?-.013:.013)*(1-Math.pow(Math.abs(De),8))+Ge;Z.push(we.x+ye*at,we.y+Me*at,De*it)}}let de=(be,ae,we)=>be*(w+1)*(K+1)+ae*(K+1)+we;for(let be=0;be<w;be++)for(let ae=0;ae<K;ae++)te.push(de(0,be,ae),de(0,be,ae+1),de(0,be+1,ae),de(0,be,ae+1),de(0,be+1,ae+1),de(0,be+1,ae),de(1,be,ae),de(1,be+1,ae),de(1,be,ae+1),de(1,be,ae+1),de(1,be+1,ae),de(1,be+1,ae+1));let me=new dt;return me.setAttribute("position",new Ve(Z,3)),me.setIndex(te),me.computeVertexNormals(),me},X=ee(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),Q=ee(12,[-1,-.86,0,.86,1]),ve=null;for(let w=0;w<4;w++){M(d,.9,.42*(w+1),24,He-.55-(3-w)*.9,.21*(w+1),-8);for(let T=-19.4;T<3.6;T+=.56)t()>.05&&se.push(R.makeTranslation(He-.62-(3-w)*.9,.42*(w+1),T).clone())}{let w=ve=new Ki(Q,m,se.length);se.forEach((T,W)=>w.setMatrixAt(W,T)),w.receiveShadow=!0,w.computeBoundingSphere(),n.add(w);for(let T of se){let W=new D().setFromMatrixPosition(T);M(h,.05,.24,.05,W.x,W.y+.12,W.z)}}for(let w=0;w<4;w++)M(h,.012,.05,24,He-1.006-(3-w)*.9,.42*(w+1)-.03,-8);for(let w=-19.6;w<4;w+=2.4)M(u,.045,1,.045,7.36,.5,w);for(let w of[.55,1])M(u,.045,.045,23.9,7.36,w,-8);let J=(w,T,W,K,Z,te,de,me=0)=>{let be=e(1024,Math.round(1024*T/w),de),ae=me?new Ti({map:be,color:new Ye(me,me,me)}):r(new Et({map:be,roughness:.7})),we=new je(new Wt(w,T),ae);return we.position.set(W,K,Z),we.rotation.y=te,n.add(we),we};M(h,3.3,1.5,.14,0,4.35,Lt+.12),J(3.1,1.32,0,4.35,Lt+.2,0,(w,T,W)=>{w.fillStyle="#07090d",w.fillRect(0,0,T,W),w.textAlign="center",w.textBaseline="middle",w.fillStyle="#c9d2e2",w.font="700 58px system-ui,sans-serif",w.fillText("CASA",190,62),w.fillText("OSPITI",T-190,62),w.fillText("SET",T/2,62),w.fillStyle="#ff4a2e",w.font="800 210px ui-monospace,monospace",w.fillText("21",190,235),w.fillText("18",T-190,235),w.fillStyle="#ffc23a",w.font="800 120px ui-monospace,monospace",w.fillText("2",T/2,190),w.font="800 84px ui-monospace,monospace",w.fillText("12:47",T/2,330)},1.5);{let W=He-.33,K=4.05,Z=-8.5,te;te=e(4096,369,(ae,we,Pe)=>{let ye=ae.createLinearGradient(0,0,0,Pe);ye.addColorStop(0,"#14305f"),ye.addColorStop(1,"#0e2349"),ae.fillStyle=ye,ae.fillRect(0,0,we,Pe),ae.lineCap="round";for(let Ce=0;Ce<70;Ce++){let De=Ce<35,Xe=De?t()*430:we-430+t()*330,it=t()*Pe,Ge=60+t()*170;ae.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,ae.lineWidth=2+t()*9,ae.beginPath(),ae.moveTo(Xe,it),ae.quadraticCurveTo(Xe+Ge*.5,it-30-t()*30,Xe+Ge,it-40-t()*60),ae.stroke()}ae.fillStyle="#f4f3ee",ae.fillRect(0,14,we,8),ae.fillRect(0,Pe-22,we,8),ae.textAlign="center",ae.textBaseline="middle",ae.font='900 214px "Arial Black",Impact,system-ui,sans-serif',ae.fillText("PAPIRO VOLLEY",we/2,Pe/2-34),ae.font="800 78px system-ui,sans-serif",ae.fillText("F I U M E F R E D D O",we/2,Pe-66);let Me=new Image;Me.onload=()=>{let De=322*Me.width/Me.height;for(let Xe of[we/2-1215,we/2+1215])ae.save(),ae.shadowColor="rgba(0,0,0,.45)",ae.shadowBlur=14,ae.shadowOffsetY=5,ae.drawImage(Me,Xe-De/2,(Pe-322)/2,De,322),ae.restore();te.needsUpdate=!0},Me.src="./logo.webp"});let de=new Wt(15,1.35,180,8),me=de.attributes.position;for(let ae=0;ae<me.count;ae++){let we=me.getX(ae),Pe=me.getY(ae),ye=.5-Pe/1.35,Me=Math.cos((we+Z*0)/3*6.283);me.setZ(ae,.022*Math.sin(we*5.3+ye*1.2)*(.35+ye)+.03*ye*Math.sin(we*1.7)),me.setY(ae,Pe-.035*(1+Me)*.5*(1-ye*.4))}de.computeVertexNormals(),te.anisotropy=16;let be=new je(de,r(new Et({map:te,roughness:.72,side:qt})));be.position.set(W,K,Z),be.rotation.y=-Math.PI/2,n.add(be),M(u,.03,.03,15+.2,W-.005,K+1.35/2-.01,Z),ce=[.05,1.35,15,W+.01,K,Z]}for(let w of[-9.4,9.4]){M(h,1.9,2.25,.1,w,1.12,Lt+.22);for(let T of[-.44,.44])M(v,.84,2.08,.06,w+T,1.06,Lt+.27),M(u,.62,.05,.06,w+T,1.02,Lt+.33);J(.62,.26,w,2.44,Lt+.24,0,(T,W,K)=>{T.fillStyle="#0c8f4c",T.fillRect(0,0,W,K),T.fillStyle="#fff",T.textAlign="center",T.textBaseline="middle",T.font="800 230px system-ui,sans-serif",T.fillText("USCITA",W/2,K/2+12)},1.35)}let pe=r(new Et({color:"#efeee8",roughness:.8}));for(let w of[-16,-3]){for(let te of[3.05,3.5])M(h,.012,.04,.63,-He+.655,te,w);for(let te of[-.295,.295])M(h,.012,.45,.04,-He+.655,3.275,w+te);M(g,.24,.1,.14,-He+.75,3.02,w),M(f,.05,1.05,1.8,-He+.62,3.35,w),M(h,.055,.05,1.84,-He+.62,3.86,w),M(h,.055,.05,1.84,-He+.62,2.84,w);for(let te of[-.6,.6])M(u,.6,.06,.06,-He+.32,3.35,w+te);let T=new je(new yo(.225,.012,8,28),g);T.rotation.x=Math.PI/2,T.position.set(-He+.9,3.05,w),n.add(T);let W=[],K=new D(0,1,0);for(let te=0;te<12;te++)for(let de of[-1,1]){let me=te*Math.PI/6,be=me+de*.7,ae=new D(.222*Math.cos(me),0,.222*Math.sin(me)),we=new D(.13*Math.cos(be),-.42,.13*Math.sin(be)),Pe=we.clone().sub(ae);W.push(new Ne().compose(ae.clone().add(we).multiplyScalar(.5),new ot().setFromUnitVectors(K,Pe.clone().normalize()),new D(1,Pe.length(),1)))}let Z=new Ki(new vr(.0042,.0042,1,5),pe,24);W.forEach((te,de)=>Z.setMatrixAt(de,te)),Z.position.set(-He+.9,3.04,w),Z.computeBoundingSphere(),n.add(Z)}{for(let Z of[-.42,.42])for(let te of[-.3,.3])M(u,.03,.95,.03,-8.6+te,.55,-7.2+Z),M(h,.05,.07,.05,-8.6+te,.05,-7.2+Z);for(let Z of[.42,1.02])for(let te of[-.42,.42])M(u,.62,.025,.025,-8.6,Z,-7.2+te);for(let Z of[.42,1.02])for(let te of[-.3,.3])M(u,.025,.025,.86,-8.6+te,Z,-7.2);let W=[];for(let Z=0;Z<2;Z++)for(let te=0;te<3;te++)for(let de=0;de<4;de++)W.push([-8.6-.2+te*.2+Z*.03,.52+Z*.19,-7.2-.31+de*.207]);let K=new Ki(new Qi(.103,20,14),r(new Et({map:e(256,128,(Z,te,de)=>{Z.fillStyle="#e8a623",Z.fillRect(0,0,te,de),Z.strokeStyle="#17206b",Z.lineWidth=26;for(let me=0;me<4;me++)Z.beginPath(),Z.moveTo(me*te/4,-10),Z.bezierCurveTo(me*te/4+60,de*.35,me*te/4-20,de*.65,me*te/4+40,de+10),Z.stroke()}),roughness:.5})),W.length);W.forEach((Z,te)=>K.setMatrixAt(te,R.compose(new D(...Z),C.setFromEuler(O.set(te*1.7,te*2.3,te)).clone(),new D(1,1,1)))),K.computeBoundingSphere(),n.add(K)}let P=e(256,256,(w,T)=>{for(let W=0;W<T;W+=16){let K=w.createLinearGradient(W,0,W+16,0);K.addColorStop(0,"#868c96"),K.addColorStop(.35,"#b2b8c0"),K.addColorStop(.6,"#a2a8b0"),K.addColorStop(1,"#848a94"),w.fillStyle=K,w.fillRect(W,0,16,T)}w.fillStyle="rgba(30,34,40,.45)",w.fillRect(0,0,T,3)});P.wrapS=P.wrapT=On,P.repeat.set(11,9);let S=r(new Et({map:P,color:"#aeb6c2",roughness:.8}),0,null,4);for(let w of[-1,1]){let T=new je(new Wt(He+.4,Li),S);T.rotation.set(Math.PI/2,w*.13,0,"XYZ"),T.position.set(w*He/2,9.35,Br),n.add(T)}let B=w=>9.95-Math.abs(w)*.13,k=(w,T,W,K,Z,te)=>M(u,Math.hypot(W-w,K-T),te,te,(w+W)/2,(T+K)/2,Z,Math.atan2(K-T,W-w));for(let w=Lt+2;w<=Or;w+=3.4){k(-He,B(He),0,B(0),w,.13),k(0,B(0),He,B(He),w,.13),k(-He,7.9,He,7.9,w,.12);for(let T=-He,W=0;T<He-.1;T+=1.57,W++)k(T,W%2?B(T):7.9,Math.min(He,T+1.57),W%2?7.9:B(Math.min(He,T+1.57)),w,.055);for(let T of[-6,0,6])M(h,1.1,.08,.5,T,7.55,w+1.7),M(y,.95,.02,.38,T,7.5,w+1.7)}for(let w of[-7,-3,3,7])M(u,.09,.09,Li,w,8.6,Br);M(p,.75,.6,Li,-4.6,8.35,Br);for(let w of[-1,1])M(h,.07,.44,.3,-8.4+w,.22,-12,0,0,!0);M(l,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let I=new Yi(1,1,1);for(let[w,T]of j){let W=new je($(T),w);W.receiveShadow=!0,n.add(W)}let E=new Map,_=new Ti,L=new Ti,G=0;Bo.ora=w=>{w&&(Bo.c=w);let T=Bo.c||{x:1,y:1,z:1};L.color.setRGB(T.x,T.y,T.z,na).multiplyScalar(1-.93*G)};for(let w of b.values()){let T=w.mat.userData,W=w.mat===x?"vetri":w.mat.isMeshBasicMaterial?"luci":T.kind+"/"+w.cast;E.has(W)||E.set(W,{cast:w.cast,kind:T.kind,luci:W==="luci"||W==="vetri",vetri:W==="vetri",L:[]}),E.get(W).L.push(w)}for(let w of E.values()){let T=w.L.reduce((de,me)=>de+me.list.length,0),W=I.clone(),K=new Float32Array(T*3),Z=new Ki(W,w.vetri?L:w.luci?_:r(new Et,w.kind,null,0,!0),T),te=0;for(let{mat:de,list:me}of w.L)for(let be of me)Z.setMatrixAt(te,be),Z.setColorAt(te,de.color),K.set([de.roughness||0,de.metalness||0,de.userData.cls||0],te*3),te++;w.luci||W.setAttribute("aS",new ui(K,3)),Z.receiveShadow=!0,Z.castShadow=w.cast,Z.computeBoundingSphere(),n.add(Z)}let re=[];for(let{list:w}of b.values())re.push(...w);let V=(w,T,W,K,Z,te,de=0)=>re.push(new Ne().compose(new D(K,Z,te),new ot().setFromEuler(new Cn(0,0,de)),new D(w,T,W)));for(let w of se){let T=new D().setFromMatrixPosition(w);V(.4,.05,.42,T.x-.03,T.y+.245,T.z),V(.05,.32,.42,T.x+.215,T.y+.43,T.z)}V(.6,.42,.82,-8.6,.7,-7.2),V(...ce),V(2*He+1,.4,Li+1,0,-.2,Br);for(let w of[-1,1])V(He+.6,.3,Li+1,w*He/2,9.53,Br,-w*.13);return i.field.value=$y(re),{set vicino(w){ve.geometry=w?X:Q},set fine(w){i.fine.value=w?1:0},set zone(w){i.zone.value=w,_.color.setScalar(1-.93*w),G=w,Bo.ora()}}}var gi={rifMap:{value:null},rifM:{value:new Ne},rifOn:{value:0},rifPass:{value:0},rifVero:{value:1},rifDue:{value:0},rifM2:{value:new Ne},rifLato:{value:new Se}};function vg(n,e,t,i){let r=matchMedia("(pointer:coarse)").matches,a=!0,s=new En(r?512:1024,r?384:768,{type:yn,generateMipmaps:!0,minFilter:Gn,magFilter:hn}),o=new An(104,4/3,.05,160),c=new Cn(0,0,0,"YXZ"),l=new D,h=new Ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);gi.rifMap.value=s.texture;let u=0,d=!1,p=r?512:1024,m=r?384:768;return{get on(){return u},set on(v){u=+v||0,gi.rifOn.value=u,a=u>=1,gi.rifVero.value=a?.6:0},render(v=.8){if(!u||!a)return;let f=v>1;f!==d&&(d=f,s.setSize(d?p*2:p,m)),gi.rifDue.value=d?1:0,t.updateMatrixWorld(),t.getWorldDirection(l);let g=i().filter(b=>b.visible);for(let b of g)b.visible=!1;let x=n.shadowMap.autoUpdate,y=n.shadowMap.needsUpdate;if(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,gi.rifPass.value=1,gi.rifMap.value=null,n.setRenderTarget(s),o.position.set(t.position.x,-t.position.y,t.position.z),d){let b=Math.atan2(-l.x,-l.z),R=.035,C=Math.min(1.13,Math.max(.8,(v+.1+R)/2+.02)),O=Math.tan(C)*.05;gi.rifLato.value.set(Math.cos(b),-Math.sin(b)),s.scissorTest=!0;for(let M=0;M<2;M++){c.set(0,b+(M?-1:1)*(C-R),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.projectionMatrix.makePerspective(-O,O,2.6*.05,-.14*.05,.05,160),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),(M?gi.rifM2:gi.rifM).value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),s.viewport.set(M*p,0,p,m),s.scissor.set(M*p,0,p,m),n.setRenderTarget(s),M||(s.scissorTest=!1,n.setRenderTarget(s),n.clear(),s.scissorTest=!0,n.setRenderTarget(s));let U=n.autoClear;n.autoClear=!1,s.texture.generateMipmaps=!!M,n.render(e,o),n.autoClear=U}s.scissorTest=!1,s.viewport.set(0,0,p*2,m)}else c.set(.62+Math.max(0,-Math.asin(l.y))*.45,Math.atan2(-l.x,-l.z),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.updateProjectionMatrix(),gi.rifM.value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),n.clear(),n.render(e,o);gi.rifMap.value=s.texture,gi.rifPass.value=0;for(let b of g)b.visible=!0;n.shadowMap.autoUpdate=x,n.shadowMap.needsUpdate=y}}}var Zy=new Set(["civitanova","barton","fiume","trento","dozza","arena","roma","cervia"]),_g={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},Ps=-3.75,uc=1.72,xg=12,yg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Jy(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=l=>(l+9.6)*a,o=l=>(l+15)*a,c=n(i,r,l=>{l.fillStyle="#000",l.fillRect(0,0,i,r),l.globalCompositeOperation="lighter",l.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=l.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),l.fillStyle=m,l.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;l.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,l.lineWidth=.8+t()*2.4,l.beginPath(),l.moveTo(s(m),o(p)),l.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),l.stroke()}},!1);return c.flipY=!1,c}async function Ky(n){let e=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,a=t.width,s=t.height,o=new Uint16Array(r.length),c=new Uint16Array(256);for(let u=0;u<256;u++){let d=(u/255)**2;c[u]=Va.toHalfFloat(d/Math.max(.0045,1-d))}let l=Va.toHalfFloat(1);for(let u=0;u<s;u++)for(let d=0;d<a*4;d++)o[u*a*4+d]=d%4===3?l:c[r[(s-1-u)*a*4+d]];let h=new kn(o,a,s,_n,yn);return h.minFilter=h.magFilter=hn,h.needsUpdate=!0,e.close(),h}function Mg(n,e){let t=new Rn;t.visible=!1,n.add(t);let i=(A=[90,90,90,255])=>{let F=new kn(new Uint8Array(A),1,1);return F.needsUpdate=!0,F},r=(()=>{let A=new kn(new Float32Array(4).fill(1),1,1,_n,di);return A.needsUpdate=!0,A})(),a=new En(1024,320,{type:yn,depthBuffer:!1,generateMipmaps:!0,minFilter:Gn,magFilter:hn,wrapS:On}),s=new Ot({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t,v;vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}void main(){vec3 c=vec3(0.);float f=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 e=min(hdr(textureLod(t,u+(vec2(float(i),float(j))-1.5)/vec2(4096.,1280.),0.).rgb),vec3(70.));float L=dot(e,vec3(.3,.6,.1));c+=e;f+=L*smoothstep(6.,14.,L);}gl_FragColor=vec4(c/16.,f/16.*(1.-textureLod(v,u,2.).r));}"}),o=new Ji,c=new Zi;{let A=new je(new Wt(2,2),s);A.frustumCulled=!1,o.add(A)}let l={...Nr,...gi,pmap:{value:a.texture},vetri:{value:i()},macchia:{value:0},shaft:{value:new Ze},shaftB:{value:new Ze},sunD:{value:new D(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Se(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Jy(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:mi.feet},him:{value:mi.him},balls:{value:mi.ball},...ua},h="mix(1.,.10,zone)",u=new Ot({uniforms:l,side:qt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${yg}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Ps.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${uc},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${h},1.);}`}),d={map:{value:i()},ora:l.ora,sole:un.sole,cieloq:l.cieloq,luce:{value:1.3},zone:l.zone},p=new Ot({uniforms:d,side:qt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${h},1.);}`}),m=new xs;{let A=new Wt(1,1,18,5);m.setIndex(A.index),m.setAttribute("position",A.attributes.position),m.setAttribute("uv",A.attributes.uv),m.setAttribute("posto",new ui(new Float32Array(80),4)),m.instanceCount=1}let v=new je(m,p);v.frustumCulled=!1,v.visible=!1,t.add(v);let f=null,g=new Et({roughness:1});g.onBeforeCompile=A=>{Object.assign(A.uniforms,l,un),A.vertexShader=`varying vec3 vW;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),A.fragmentShader=`varying vec3 vW;${Rs}uniform sampler2D pano,pmap,irr,paint,wear,vetri;uniform float macchia,rifOn,rifVero,rifDue;uniform sampler2D rifMap;uniform mat4 rifM,rifM2;uniform vec2 rifLato;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${yg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${uc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Ps.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
   // riflesso dal panorama, nitido: raggio corretto sul volume della sala, fari e tribune al loro posto; compagno, rete e palla come sopra
   vec3 sagoma(vec3 c,float g,float y,float s){float h=clamp(y/him.w,0.,1.2),r=mix(.13,.23,smoothstep(.30,.62,h));r=mix(r,.10,smoothstep(.80,.88,h));s+=.05+.10*h;
    vec3 k=mix(vec3(.36,.22,.15),mix(vec3(.05,.06,.12),vec3(.34,.35,.40),smoothstep(.50,.58,h)),smoothstep(.27,.33,h));k=mix(k,vec3(.30,.19,.13),smoothstep(.80,.88,h));
    return mix(c,k,smoothstep(r+s,r-s,g)*smoothstep(1.+s*.5,1.-s,h)*mix(.62,.80,wood)*(1.-.40*h));}
   float vs_=1.; // quanto sole arriva in questo punto del campo
   vec3 lucido(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+r*t,d=normalize(h-vec3(0.,${uc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);float q=sqrt(clamp(h.y/9.,0.,1.)),l=mix(2.5+1.1*q*q,.15+2.7*q*q,wood)+.2*max(ro,0.),st=mix(.012+.008*q*q,.003+.011*q*q,wood);vec3 c=vec3(0.);
    for(int i=0;i<5;i++){float k=float(i)-2.;c+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*st,.01,.985)),l).rgb*exp(-k*k*.42);}
    c*=0.372*mix(vec3(1.),orVetri,textureLod(vetri,uv,mix(5.8,2.,wood)).r);c=min(c,vec3(9.));
    if(wood<.5){ // gomma: restano le luci, come scie morbide, e ci\xF2 che sta a bordo campo. Finestre e tribune lontane non si leggono
     c=textureLod(pmap,uv,6.5).rgb*mix(vec3(1.),orVetri,textureLod(vetri,uv,6.5).r);float f=0.;for(int i=0;i<5;i++){float k=float(i)-2.;f+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*.016,.01,.985)),3.+.2*max(ro,0.)).a*exp(-k*k*.42);}c+=vec3(1.,.985,.95)*min(f*.39,6.);
     vec2 b2=(sign(r.xz)*half_-vec2(o.x,o.z-(${Ps.toFixed(2)})))/(r.xz+sign(r.xz+1e-9)*1e-6);float tb=min(b2.x,b2.y),hb=o.y+r.y*tb; // tabelloni: stanno sul bordo del tappeto, alti un metro
     if(tb>0.&&hb<1.3){vec3 d2=normalize(o+r*tb-vec3(0.,${uc},0.));vec2 w2=vec2(atan(d2.x,-d2.z)/6.28318+.5,(.5-asin(clamp(d2.y,-1.,1.))/3.14159)/vmax);c=mix(c,textureLod(pmap,w2,sole.w>.5?3.:2.2).rgb,smoothstep(1.15,.80,hb)*(sole.w>.5?mix(.10,.62,vs_):.85));}}
    if(netOn>.5&&netOn<1.5){float tn=((${Ps.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.){float dn=smoothstep(4.85*netX,4.65*netX,nx),pn=abs(nx-5.15*netX); // rete, nastro e pali
     c=mix(c,vec3(.10,.10,.12),dn*smoothstep(1.33,1.53,ny)*smoothstep(2.50,2.33,ny)*.35);c=mix(c,vec3(.62),dn*exp(-pow((ny-2.39)/.10,2.))*.55);c=mix(c,vec3(.10,.07,.26),smoothstep(.24,.06,pn)*smoothstep(2.15,1.85,ny)*.7);}}
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,s=mix(.17,.05,wood);
    if(netOn>1.5){float tn=((${Ps.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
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
  `+A.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+wp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Ps.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);float ro_=mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g;vec3 H_;if(rifOn>0.){H_=rifVero>.5?specchio(vW,N,lucido(vW,rr,ro_),ro_):lucido(vW,rr,ro_);F=min(1.,F*(1.+mix(.30,.7,wood)*rifOn));}else H_=hall(vW,rr,ro_);reflectedLight.indirectSpecular=H_*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone)*mix(.55,1.,vs_);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},g.customProgramCacheKey=()=>"campo";let x=new je(new Wt(1,1),g);x.rotation.x=-Math.PI/2,x.position.z=Ps,x.receiveShadow=!0,t.add(x);let y=Array.from({length:xg},()=>{let A=new je(new dt,u);return A.geometry.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),A.geometry.setAttribute("uv",new Ve([0,0,0,0,0,0],2)),t.add(A),A});function b(A){let F=Math.min(144,4096/(2*A.FZ)),j=Math.round(2*A.FX*F),H=Math.round(2*A.FZ*F),$=5,q=()=>($=$*16807%2147483647)/2147483647,he=e(j,H,oe=>{let ce=.0715*F;for(let S=0,B=0;S<j;S+=ce,B++)for(let k=-q()*.5*F;k<H;){let I=(.38+q()*.16)*F,E=q();oe.fillStyle=A.listelli?`hsl(${31+q()*3},${24+q()*4}%,${E<.08?62+q()*2:E>.92?68.5+q()*1.5:64+q()*3.2}%)`:`hsl(${29+q()*5},${29+q()*8}%,${E<.1?56+q()*4:E>.88?72+q()*3:63+q()*6}%)`,oe.fillRect(S,k,ce+.6,I+.6);for(let _=0;_<4;_++)oe.fillStyle=`rgba(${q()<.6?"120,78,40":"255,236,205"},${.04+q()*.08})`,oe.fillRect(S+q()*ce,k,1,I);oe.fillStyle=`rgba(74,44,20,${A.listelli?.19:.34})`,oe.fillRect(S,k,ce,.8),oe.fillStyle=`rgba(74,44,20,${A.listelli?.12:.22})`,oe.fillRect(S,k,.7,I),k+=I}let se=S=>(S+A.FX)*F,ee=S=>(S+A.FZ)*F,X=(S,B,...k)=>{oe.strokeStyle=S,oe.lineWidth=B*F,oe.beginPath(),k.forEach(([I,E],_)=>_?oe.lineTo(se(I),ee(E)):oe.moveTo(se(I),ee(E))),oe.stroke()},Q=(S,B,k,I,E,_,L)=>{oe.strokeStyle=S,oe.lineWidth=B*F,oe.beginPath(),oe.arc(se(k),ee(I),E*F,_,L),oe.stroke()},ve="rgba(95,112,128,.38)",J="rgba(100,140,178,.55)",pe="#eeece4",P="#b02a33";for(let S of[-1.9,1.9])X(ve,.035,[S,-7.5],[S,7.5]);X(J,.05,[-1,6.4],[-1,-3.2]),X(J,.05,[1.1,5.9],[1.1,-3.8]),X(ve,.035,[-4.5,5.4],[4.4,5.4]),X(ve,.035,[-4.5,-5.4],[4.4,-5.4]),X(pe,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),X(pe,.05,[-7.25,0],[7.25,0]),Q(pe,.05,0,0,1.8,0,7);for(let S of[-1,1]){let B=S*12.65,k=S*(12.65-5.8);X(pe,.05,[-2.45,B],[-2.45,k],[2.45,k],[2.45,B]),Q(pe,.05,0,k,1.8,S>0?Math.PI:0,S>0?2*Math.PI:Math.PI);let I=S*(12.65-1.575),E=6.75,_=Math.acos(6.6/6.75);X(pe,.05,[-6.6,B],[-6.6,I-S*6.75*Math.sin(_)]),X(pe,.05,[6.6,B],[6.6,I-S*6.75*Math.sin(_)]),S>0?Q(pe,.05,0,I,E,Math.PI+_,2*Math.PI-_):Q(pe,.05,0,I,E,_,Math.PI-_),Q(pe,.05,0,I,1.25,S>0?Math.PI:0,S>0?2*Math.PI:Math.PI);for(let L of[-1,1]){for(let V of[1.75,2.95,3.8,4.65])X(pe,.05,[L*2.45,S*(12.65-V)],[L*2.6,S*(12.65-V)]);oe.fillStyle=pe;let G=L>0?2.45:-2.61,re=S>0?12.65-2.6:-12.65+2.2;oe.fillRect(se(G),ee(re),.16*F,.4*F),X(pe,.05,[L*7.25,S*4.3],[L*7.4,S*4.3])}}X(P,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let S of[-1,1]){X(P,.055,[-4.5,S*3],[4.5,S*3]);for(let B of[-1,1])for(let k=0;k<5;k++)X(P,.055,[B*(4.7+k*.35),S*3],[B*(4.85+k*.35),S*3])}});return he.flipY=!1,he.anisotropy=16,he}function R(A){let F=Math.min(110,4096/(2*A.FZ)),j=Math.round(2*A.FX*F),H=Math.round(2*A.FZ*F),$=e(j,H,q=>{q.fillStyle=A.out,q.fillRect(0,0,j,H);let he=ee=>(ee+A.FX)*F,oe=ee=>(ee+A.FZ)*F,ce=.08;q.fillStyle=A.nastro||"#1f56b8";let se=(ee,X,Q,ve)=>{let J=Math.ceil(Math.hypot(Q-ee,ve-X)/.5);q.beginPath();for(let pe of[-1,1])for(let P=0;P<=J;P++){let S=(pe<0?P:J-P)/J,B=.012*Math.sin(S*J*1.7+ee*3+X)+pe*ce/2,k=ve===X?0:1,I=he(ee+(Q-ee)*S+B*k),E=oe(X+(ve-X)*S+B*(1-k));q[pe<0&&!P?"moveTo":"lineTo"](I,E)}q.fill()};se(-4,-8,4,-8),se(-4,8,4,8),se(-4,-8,-4,8),se(4,-8,4,8)});return $.flipY=!1,$.anisotropy=16,$}function C(A){if(A.floor==="wood")return b(A);if(A.floor==="sand")return R(A);let F=Math.min(100,4096/(2*A.FZ)),j=Math.round(2*A.FX*F),H=Math.round(2*A.FZ*F),$=e(j,H,q=>{let he=(ee,X,Q,ve,J)=>{q.fillStyle=ee,q.fillRect((X+A.FX)*F,(Q+A.FZ)*F,ve*F,J*F)};he(A.out,-A.FX,-A.FZ,2*A.FX,2*A.FZ),A.tri?A.tri.forEach((ee,X)=>A.trasv?he(ee,-4.5,3-X*6,9,6.01):he(ee,-4.5+X*3,-9,3.01,18)):he(A.inn,-4.5,-9,9,18),A.zona&&he(A.zona,-4.5,-3,9,6);let oe=.05,ce="#f6f6f2";for(let ee of[-1,1]){he(ce,ee*4.5-(ee>0?oe:0),-9,oe,18),he(ce,-4.5,ee*9-(ee>0?oe:0),9,oe),he(ce,-4.5,ee*3-(ee>0?0:oe),9,oe);for(let X=0;X<5;X++)for(let Q of[-1,1])he(ce,Q>0?4.7+X*.35:-4.85-X*.35,ee*3-(ee>0?0:oe),.15,oe)}he(ce,-4.5,-oe/2,9,oe),q.textAlign="center",q.textBaseline="middle";let se=(ee,X,Q,ve,J)=>{q.save(),q.translate((Q+A.FX)*F,(ve+A.FZ)*F),q.rotate(J),q.font=`italic 900 ${X*F}px "Sofia Extra",sans-serif`,q.fillStyle=A.ink,q.globalAlpha=.94,q.fillText(ee,0,0),q.restore()};se(A.name,1.35,0,-(9+A.FZ)/2-.2,0),se(A.name,1.35,0,(9+A.FZ)/2+.2,Math.PI);for(let ee of[-1,1])se("MIA!",1.5,ee*(4.5+A.FX)/2+ee*.35,-6.2,ee*Math.PI/2),se("MIA!",1.5,ee*(4.5+A.FX)/2+ee*.35,6.2,ee*Math.PI/2)});return $.flipY=!1,$.anisotropy=16,$}let O=null,M=matchMedia("(pointer:coarse)").matches,U={pano:l.pano,campo:{paint:l.paint,irr:l.irr,span:l.span,lo:l.lo,hi:l.hi,vetri:l.vetri},tick(A){(l.mare.value||v.visible)&&(l.ora.value=(l.ora.value+A)%3600)},get ora(){return l.ora},flags:v,set walls(A){for(let F of y)F.visible=A},group:t,parts:[x,...y],get name(){return O},get cfg(){return U.c},async load(A,F,j=""){let H=A+j;if(H===O)return U.c;["roma","cervia"].includes(A)&&await fg(F);let $=async _=>{let L=await fetch(_);if(!L.ok)throw new Error(_+" "+L.status);return L},[q,he,oe]=await Promise.all([$(`./venues/${H}.bin?v=73`).then(_=>_.arrayBuffer()),$(`./venues/${H}.webp?v=73`).then(_=>_.blob()),Zy.has(A)?$(`./venues/${H}_g.webp?v=73`).then(_=>_.blob()).then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),ce=new DataView(q).getUint32(0,!0),se=JSON.parse(new TextDecoder().decode(new Uint8Array(q,4,ce))),{gw:ee,gh:X}=se,Q=ee*(X+1),ve=new Uint16Array(q,4+ce,Q),J=new Float32Array(q.slice(4+ce+2*(Q+Q%2))),pe=await createImageBitmap(he,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),P=Math.min(F.capabilities.maxTextureSize,M?4096:8192);if(pe.width>P){let _=pe;pe=await createImageBitmap(_,{resizeWidth:P,resizeHeight:Math.round(_.height*P/_.width),resizeQuality:"high"}),_.close()}let S=nr(new Zt(pe));if(S.flipY=!1,S.wrapS=On,S.minFilter=Gn,S.anisotropy=4,S.generateMipmaps=!0,S.needsUpdate=!0,F.initTexture(S),l.pano.value.dispose(),l.pano.value=S,l.vetri.value.dispose(),oe){let _=nr(new Zt(oe));_.flipY=!1,_.wrapS=On,_.minFilter=Gn,_.anisotropy=4,_.needsUpdate=!0,l.vetri.value=_,F.initTexture(_)}else l.vetri.value=i();{let _=F.getRenderTarget();s.uniforms.t.value=S,s.uniforms.v.value=l.vetri.value,F.setRenderTarget(a),F.render(o,c),F.setRenderTarget(_)}let B=new Float32Array(1024*4);for(let _=0;_<1024;_++)B[_*4]=J[_*3],B[_*4+1]=J[_*3+1],B[_*4+2]=J[_*3+2],B[_*4+3]=1;for(let _=0;_<16;_++)for(let L=0;L<128;L++){let G=_*128+L,re=(31-_)*128+L,V=B[G];B[G]=B[re],B[re]=V}let k=new Uint16Array(B.length);for(let _=0;_<B.length;_++)k[_]=Va.toHalfFloat(Math.min(60,B[_]));let I=new kn(k,32,32,_n,yn);if(I.minFilter=I.magFilter=hn,I.needsUpdate=!0,se.luceAlta&&(I=await Ky(await $(`./venues/${H}_i.webp?v=73`).then(_=>_.blob()))),l.irr.value.dispose(),l.irr.value=I,l.paint.value.dispose(),l.paint.value=nr(C(se)),F.initTexture(l.paint.value),l.mare.value=se.mare||0,v.visible=!!se.bandiere,se.bandiere){m.attributes.posto.array.set(se.bandiere.flat().slice(0,80)),m.attributes.posto.needsUpdate=!0,m.instanceCount=Math.min(20,se.bandiere.length);let _=0;for(let L=0;L<1024;L++)_+=J[L*3+1];d.luce.value=_/1024,f||(f=nr(new Zt(await $("./bandiere.webp?v=73").then(L=>L.blob()).then(L=>createImageBitmap(L,{colorSpaceConversion:"none"})))),f.flipY=!1,f.anisotropy=4,f.minFilter=Gn,f.needsUpdate=!0,d.map.value=f,F.initTexture(f))}l.half_.value.set(se.FX,se.FZ),l.wood.value=se.floor==="wood"?1:0,l.sand.value=se.floor==="sand"?1:0,l.cieloq.value=se.cieloq??.3,se.sole?un.sole.value.set(...se.sole,1):un.sole.value.set(0,1,0,0),l.span.value=se.span,l.vmax.value=se.vmax,l.lo.value.fromArray(se.box),l.hi.value.fromArray(se.box,3),x.scale.set(2*se.FX,2*se.FZ,1);let E=ee/xg;return y.forEach((_,L)=>{let G=E+1,re=new Float32Array(G*(X+1)*3),V=new Float32Array(G*(X+1)*2),w=new Uint16Array(E*X*6),T=0,W=0,K=0;for(let te=0;te<=X;te++)for(let de=0;de<G;de++){let me=(L*E+de)/ee,be=te/X,ae=(.5-be*se.vmax)*Math.PI,we=(me-.5)*2*Math.PI,Pe=ve[te*ee+(L*E+de)%ee]/900,ye=Math.cos(ae);re[T++]=Math.sin(we)*ye*Pe,re[T++]=uc+Math.sin(ae)*Pe,re[T++]=-Math.cos(we)*ye*Pe,V[W++]=me,V[W++]=be}for(let te=0;te<X;te++)for(let de=0;de<E;de++){let me=te*G+de;w[K++]=me,w[K++]=me+G,w[K++]=me+1,w[K++]=me+1,w[K++]=me+G,w[K++]=me+G+1}_.geometry.dispose();let Z=new dt;Z.setAttribute("position",new rt(re,3)),Z.setAttribute("uv",new rt(V,2)),Z.setIndex(new rt(w,1)),Z.computeBoundingSphere(),_.geometry=Z}),O=H,U.c=se,se},sole(A,F){for(let j of["shaft","shaftB","sunD"])l[j].value.copy(A[j].value);l.macchia.value=F},set zone(A){l.zone.value=A}};return U}var Fu=96,Qy=matchMedia("(pointer:coarse)").matches;function bg(n,e){let t=new xs;t.setAttribute("position",new Ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=new ui(new Float32Array(Fu*4),4),r=new ui(new Float32Array(Fu),1);r.setUsage(Vd),t.setAttribute("posto",i),t.setAttribute("luce",r);let a=new ui(new Float32Array(Fu),1);t.setAttribute("semi",a),t.instanceCount=0;let s={img:{value:null},taglia:{value:1},forza:{value:1}},o=new Ot({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Na,blendSrc:Ba,blendDst:Ba,blendSrcAlpha:oa,blendDstAlpha:Ba,vertexShader:`uniform float taglia;attribute vec4 posto;attribute float luce,semi;varying vec2 p;varying float k,s;
   void main(){p=position.xy;k=luce;s=posto.w;vec3 d=posto.xyz-cameraPosition;float l=length(d);d/=l;vec3 r=normalize(cross(d,vec3(0.,1.,0.))),u=cross(r,d);
    float a=.115*taglia*l*(.55+.45*smoothstep(26.,7.,l))+semi*1.7;gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(posto.xyz+(r*p.x+u*p.y)*a,1.);}`,fragmentShader:"uniform float forza;uniform sampler2D img;varying vec2 p;varying float k,s;void main(){if(dot(p,p)>=1.)discard;float a=(fract(s*.618)-.5)*.9;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 c=texture2D(img,q*.5+.5).rgb;gl_FragColor=vec4(c*k*forza,0.);}"}),c=new En(256,256,{type:yn,depthBuffer:!1,minFilter:Gn,generateMipmaps:!0});s.img.value=c.texture;{let m=new je(new Wt(2,2),new Ot({depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;const float s=3.;
   float h(float x){return fract(sin(x*127.1+s*31.7)*43758.5453);}
   float n(float a,float f){float x=a*f,i=floor(x),t=fract(x);t=t*t*(3.-2.*t);return mix(h(mod(i,f)+f),h(mod(i+1.,f)+f),t);}
   void main(){float r=length(p);if(r>=1.)discard;float a=atan(p.y,p.x)/6.2831853+.5,b=1.-smoothstep(.55,1.,r);
    float raggi=pow(n(a,46.),5.)*exp(-r*(5.+5.*n(a,17.)))*2.6+pow(n(a,19.),4.)*exp(-r*7.)*1.5;
    vec3 c=vec3(1.,.985,.96)*(5.*exp(-r*r*110.)+.95*exp(-r*7.5)+.13*exp(-r*2.7)+raggi);
    // sbavatura iridescente sulla diagonale dell'obiettivo
    vec2 q=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float e=exp(-pow((q.x-.27)/.17,2.)-pow(q.y/.11,2.)),o=exp(-pow((q.x+.27)/.13,2.)-pow(q.y/.04,2.));
    c+=mix(vec3(.62,.95,1.),.5+.5*cos(6.2831853*(q.x*2.6+vec3(.02,.30,.52))),.38)*(e*.30+o*.18)*(.7+.5*n(a,60.));
    gl_FragColor=vec4(c*b,1.);}`})),v=new Ji;m.frustumCulled=!1,v.add(m);let f=e.getRenderTarget();e.setRenderTarget(c),e.render(v,new Zi),e.setRenderTarget(f),m.geometry.dispose(),m.material.dispose()}let l=new je(t,o);l.frustumCulled=!1,l.renderOrder=30,l.visible=!1,n.add(l);let h=[],u=[],d=0,p=new D(0,-99,0);return{mesh:l,get stato(){return[h.length,u.reduce((m,v)=>m+v,0),Math.max(0,...r.array.slice(0,h.length))]},set(m){h=m.slice(0,Fu);{let v=h.length,f=v?Math.min(1.9,Math.max(1,h.reduce((g,x)=>g+x[1],0)/v/13.5)):1;s.taglia.value=(v<=8?1:Math.max(.37,Math.min(.5,Math.sqrt(10/v))))*f*f,s.forza.value=v<=8?1:Math.max(.54,(8/v)**.36)}u=h.map(()=>0),h.forEach((v,f)=>{i.setXYZW(f,v[0],v[1],v[2],f+1),a.setX(f,v.length<8?.58+.42*v[6]:Math.max(0,Math.min(1.2,Math.max(v[9]||0,v[10]||0))-.14))}),a.needsUpdate=!0,i.needsUpdate=!0,t.instanceCount=h.length,l.visible=!!h.length,d=0,p.y=-99},tick(m,v,f=1/60){if(!h.length)return;let g=p.distanceToSquared(m)>1;p.copy(m);for(let x=g?h.length:Qy?1:Math.ceil(h.length/14);x>0;x--){let y=h[d];u[d]=!v||v(m,y)?1:0,d=(d+1)%h.length}h.forEach((x,y)=>{let b=m.x-x[0],R=m.y-x[1],C=m.z-x[2],O=Math.hypot(b,R,C)||1,M=(b*x[3]+R*x[4]+C*x[5])/O/(Math.hypot(x[3],x[4],x[5])||1),U=u[y]*Math.min(1,Math.max(0,(M+.05)/.45));r.array[y]+=(U-r.array[y])*(1-Math.exp(-f*14))}),r.needsUpdate=!0}}}var Sg={panini:[[-8.7,12.35,-12.6,0,-1,0,.24],[-7.25,12.35,-12.6,0,-1,0,.24],[-5.8,12.35,-12.6,0,-1,0,.24],[-4.35,12.35,-12.6,0,-1,0,.24],[-2.9,12.35,-12.6,0,-1,0,.24],[-1.45,12.35,-12.6,0,-1,0,.24],[0,12.35,-12.6,0,-1,0,.24],[1.45,12.35,-12.6,0,-1,0,.24],[2.9,12.35,-12.6,0,-1,0,.24],[4.35,12.35,-12.6,0,-1,0,.24],[5.8,12.35,-12.6,0,-1,0,.24],[7.25,12.35,-12.6,0,-1,0,.24],[8.7,12.35,-12.6,0,-1,0,.24],[-8.7,12.35,-10.1,0,-1,0,.24],[-7.25,12.35,-10.1,0,-1,0,.24],[-5.8,12.35,-10.1,0,-1,0,.24],[-4.35,12.35,-10.1,0,-1,0,.24],[-2.9,12.35,-10.1,0,-1,0,.24],[-1.45,12.35,-10.1,0,-1,0,.24],[0,12.35,-10.1,0,-1,0,.24],[1.45,12.35,-10.1,0,-1,0,.24],[2.9,12.35,-10.1,0,-1,0,.24],[4.35,12.35,-10.1,0,-1,0,.24],[5.8,12.35,-10.1,0,-1,0,.24],[7.25,12.35,-10.1,0,-1,0,.24],[8.7,12.35,-10.1,0,-1,0,.24],[-8.7,12.35,2.6,0,-1,0,.24],[-7.25,12.35,2.6,0,-1,0,.24],[-5.8,12.35,2.6,0,-1,0,.24],[-4.35,12.35,2.6,0,-1,0,.24],[-2.9,12.35,2.6,0,-1,0,.24],[-1.45,12.35,2.6,0,-1,0,.24],[0,12.35,2.6,0,-1,0,.24],[1.45,12.35,2.6,0,-1,0,.24],[2.9,12.35,2.6,0,-1,0,.24],[4.35,12.35,2.6,0,-1,0,.24],[5.8,12.35,2.6,0,-1,0,.24],[7.25,12.35,2.6,0,-1,0,.24],[8.7,12.35,2.6,0,-1,0,.24],[-8.7,12.35,5.1,0,-1,0,.24],[-7.25,12.35,5.1,0,-1,0,.24],[-5.8,12.35,5.1,0,-1,0,.24],[-4.35,12.35,5.1,0,-1,0,.24],[-2.9,12.35,5.1,0,-1,0,.24],[-1.45,12.35,5.1,0,-1,0,.24],[0,12.35,5.1,0,-1,0,.24],[1.45,12.35,5.1,0,-1,0,.24],[2.9,12.35,5.1,0,-1,0,.24],[4.35,12.35,5.1,0,-1,0,.24],[5.8,12.35,5.1,0,-1,0,.24],[7.25,12.35,5.1,0,-1,0,.24],[8.7,12.35,5.1,0,-1,0,.24]],palaverde:[[-10.4,14.5,-18.75,0,-1,0,1.05],[-10.4,14.5,-16.45,0,-1,0,1.05],[-10.4,14.5,-14.15,0,-1,0,1.05],[-10.4,14.5,-11.85,0,-1,0,1.05],[-10.4,14.5,-9.55,0,-1,0,1.05],[-10.4,14.5,-7.25,0,-1,0,1.05],[-10.4,14.5,-4.95,0,-1,0,1.05],[-10.4,14.5,-2.65,0,-1,0,1.05],[-10.4,14.5,-.35,0,-1,0,1.05],[-10.4,14.5,1.95,0,-1,0,1.05],[-10.4,14.5,4.25,0,-1,0,1.05],[-10.4,14.5,6.55,0,-1,0,1.05],[-10.4,14.5,8.85,0,-1,0,1.05],[-10.4,14.5,11.15,0,-1,0,1.05],[10.4,14.5,-18.75,0,-1,0,1.05],[10.4,14.5,-16.45,0,-1,0,1.05],[10.4,14.5,-14.15,0,-1,0,1.05],[10.4,14.5,-11.85,0,-1,0,1.05],[10.4,14.5,-9.55,0,-1,0,1.05],[10.4,14.5,-7.25,0,-1,0,1.05],[10.4,14.5,-4.95,0,-1,0,1.05],[10.4,14.5,-2.65,0,-1,0,1.05],[10.4,14.5,-.35,0,-1,0,1.05],[10.4,14.5,1.95,0,-1,0,1.05],[10.4,14.5,4.25,0,-1,0,1.05],[10.4,14.5,6.55,0,-1,0,1.05],[10.4,14.5,8.85,0,-1,0,1.05],[10.4,14.5,11.15,0,-1,0,1.05]],barton:[[-7.6,12.45,-22.45,0,-1,0,.63],[-7.6,12.45,-19.05,0,-1,0,.63],[-7.6,12.45,-15.65,0,-1,0,.63],[-7.6,12.45,-12.25,0,-1,0,.63],[-7.6,12.45,-8.85,0,-1,0,.63],[-7.6,12.45,-5.45,0,-1,0,.63],[-7.6,12.45,-2.05,0,-1,0,.63],[-7.6,12.45,1.35,0,-1,0,.63],[-7.6,12.45,4.75,0,-1,0,.63],[-7.6,12.45,8.15,0,-1,0,.63],[-7.6,12.45,11.55,0,-1,0,.63],[-7.6,12.45,14.95,0,-1,0,.63],[7.6,12.45,-22.45,0,-1,0,.63],[7.6,12.45,-19.05,0,-1,0,.63],[7.6,12.45,-15.65,0,-1,0,.63],[7.6,12.45,-12.25,0,-1,0,.63],[7.6,12.45,-8.85,0,-1,0,.63],[7.6,12.45,-5.45,0,-1,0,.63],[7.6,12.45,-2.05,0,-1,0,.63],[7.6,12.45,1.35,0,-1,0,.63],[7.6,12.45,4.75,0,-1,0,.63],[7.6,12.45,8.15,0,-1,0,.63],[7.6,12.45,11.55,0,-1,0,.63],[7.6,12.45,14.95,0,-1,0,.63]],trento:[[-12.45,13.3,-26.75,0,-1,0,.28],[-12.45,13.3,-24.75,0,-1,0,.28],[-12.45,13.3,-22.75,0,-1,0,.28],[-12.45,13.3,-20.75,0,-1,0,.28],[-12.45,13.3,-18.75,0,-1,0,.28],[-12.45,13.3,-16.75,0,-1,0,.28],[-12.45,13.3,-14.75,0,-1,0,.28],[-12.45,13.3,-12.75,0,-1,0,.28],[-12.45,13.3,-10.75,0,-1,0,.28],[-12.45,13.3,-8.75,0,-1,0,.28],[-12.45,13.3,-6.75,0,-1,0,.28],[-12.45,13.3,-4.75,0,-1,0,.28],[-12.45,13.3,-2.75,0,-1,0,.28],[-12.45,13.3,-.75,0,-1,0,.28],[-12.45,13.3,1.25,0,-1,0,.28],[-12.45,13.3,3.25,0,-1,0,.28],[-12.45,13.3,5.25,0,-1,0,.28],[-12.45,13.3,7.25,0,-1,0,.28],[-12.45,13.3,9.25,0,-1,0,.28],[-12.45,13.3,11.25,0,-1,0,.28],[-12.45,13.3,13.25,0,-1,0,.28],[-12.45,13.3,15.25,0,-1,0,.28],[-12.45,13.3,17.25,0,-1,0,.28],[-12.45,13.3,19.25,0,-1,0,.28],[-11.44,12.27,-21.25,-.34,-.94,0,.5],[-11.44,12.27,-14.25,-.34,-.94,0,.5],[-11.44,12.27,-7.55,-.34,-.94,0,.5],[-11.44,12.27,.05,-.34,-.94,0,.5],[-11.44,12.27,6.75,-.34,-.94,0,.5],[-11.44,12.27,13.75,-.34,-.94,0,.5],[12.45,13.3,-26.75,0,-1,0,.28],[12.45,13.3,-24.75,0,-1,0,.28],[12.45,13.3,-22.75,0,-1,0,.28],[12.45,13.3,-20.75,0,-1,0,.28],[12.45,13.3,-18.75,0,-1,0,.28],[12.45,13.3,-16.75,0,-1,0,.28],[12.45,13.3,-14.75,0,-1,0,.28],[12.45,13.3,-12.75,0,-1,0,.28],[12.45,13.3,-10.75,0,-1,0,.28],[12.45,13.3,-8.75,0,-1,0,.28],[12.45,13.3,-6.75,0,-1,0,.28],[12.45,13.3,-4.75,0,-1,0,.28],[12.45,13.3,-2.75,0,-1,0,.28],[12.45,13.3,-.75,0,-1,0,.28],[12.45,13.3,1.25,0,-1,0,.28],[12.45,13.3,3.25,0,-1,0,.28],[12.45,13.3,5.25,0,-1,0,.28],[12.45,13.3,7.25,0,-1,0,.28],[12.45,13.3,9.25,0,-1,0,.28],[12.45,13.3,11.25,0,-1,0,.28],[12.45,13.3,13.25,0,-1,0,.28],[12.45,13.3,15.25,0,-1,0,.28],[12.45,13.3,17.25,0,-1,0,.28],[12.45,13.3,19.25,0,-1,0,.28],[11.44,12.27,-21.25,.34,-.94,0,.5],[11.44,12.27,-14.25,.34,-.94,0,.5],[11.44,12.27,-7.55,.34,-.94,0,.5],[11.44,12.27,.05,.34,-.94,0,.5],[11.44,12.27,6.75,.34,-.94,0,.5],[11.44,12.27,13.75,.34,-.94,0,.5],[-9.8,13.19,-28.25,0,-1,0,.24],[-5.2,13.19,-28.25,0,-1,0,.24],[5.2,13.19,-28.25,0,-1,0,.24],[9.8,13.19,-28.25,0,-1,0,.24],[-9.8,13.19,-21.25,0,-1,0,.24],[-5.2,13.19,-21.25,0,-1,0,.24],[5.2,13.19,-21.25,0,-1,0,.24],[9.8,13.19,-21.25,0,-1,0,.24],[-9.8,13.19,-14.25,0,-1,0,.24],[-5.2,13.19,-14.25,0,-1,0,.24],[5.2,13.19,-14.25,0,-1,0,.24],[9.8,13.19,-14.25,0,-1,0,.24],[-9.8,13.19,-7.25,0,-1,0,.24],[-5.2,13.19,-7.25,0,-1,0,.24],[5.2,13.19,-7.25,0,-1,0,.24],[9.8,13.19,-7.25,0,-1,0,.24],[-9.8,13.19,-.25,0,-1,0,.24],[-5.2,13.19,-.25,0,-1,0,.24],[5.2,13.19,-.25,0,-1,0,.24],[9.8,13.19,-.25,0,-1,0,.24],[-9.8,13.19,6.75,0,-1,0,.24],[-5.2,13.19,6.75,0,-1,0,.24],[5.2,13.19,6.75,0,-1,0,.24],[9.8,13.19,6.75,0,-1,0,.24],[-9.8,13.19,13.75,0,-1,0,.24],[-5.2,13.19,13.75,0,-1,0,.24],[5.2,13.19,13.75,0,-1,0,.24],[9.8,13.19,13.75,0,-1,0,.24],[-9.8,13.19,20.75,0,-1,0,.24],[-5.2,13.19,20.75,0,-1,0,.24],[5.2,13.19,20.75,0,-1,0,.24],[9.8,13.19,20.75,0,-1,0,.24]],civitanova:[[-7.2,10.6,-23.09,0,-1,0,.88],[-7.2,10.6,-18.65,0,-1,0,.88],[-7.2,10.6,-14.21,0,-1,0,.88],[-7.2,10.6,-9.77,0,-1,0,.88],[-7.2,10.6,-5.33,0,-1,0,.88],[-7.2,10.6,-.89,0,-1,0,.88],[-7.2,10.6,3.55,0,-1,0,.88],[-7.2,10.6,7.99,0,-1,0,.88],[-7.2,10.6,12.43,0,-1,0,.88],[-7.2,10.6,16.87,0,-1,0,.88],[7.2,10.6,-23.09,0,-1,0,.88],[7.2,10.6,-18.65,0,-1,0,.88],[7.2,10.6,-14.21,0,-1,0,.88],[7.2,10.6,-9.77,0,-1,0,.88],[7.2,10.6,-5.33,0,-1,0,.88],[7.2,10.6,-.89,0,-1,0,.88],[7.2,10.6,3.55,0,-1,0,.88],[7.2,10.6,7.99,0,-1,0,.88],[7.2,10.6,12.43,0,-1,0,.88],[7.2,10.6,16.87,0,-1,0,.88]],dozza:[[13.26,21.59,-1.84,0,-1,0,.31],[12.86,21.59,.03,0,-1,0,.31],[12.19,21.59,1.82,0,-1,0,.31],[11.27,21.59,3.49,0,-1,0,.31],[10.13,21.59,5.03,0,-1,0,.31],[8.78,21.59,6.38,0,-1,0,.31],[7.24,21.59,7.52,0,-1,0,.31],[5.57,21.59,8.44,0,-1,0,.31],[3.78,21.59,9.11,0,-1,0,.31],[1.91,21.59,9.51,0,-1,0,.31],[-1.91,21.59,9.51,0,-1,0,.31],[-3.78,21.59,9.11,0,-1,0,.31],[-5.57,21.59,8.44,0,-1,0,.31],[-7.24,21.59,7.52,0,-1,0,.31],[-8.78,21.59,6.38,0,-1,0,.31],[-10.13,21.59,5.03,0,-1,0,.31],[-11.27,21.59,3.49,0,-1,0,.31],[-12.19,21.59,1.82,0,-1,0,.31],[-12.86,21.59,.03,0,-1,0,.31],[-13.26,21.59,-1.84,0,-1,0,.31],[-13.26,21.59,-5.66,0,-1,0,.31],[-12.86,21.59,-7.53,0,-1,0,.31],[-12.19,21.59,-9.32,0,-1,0,.31],[-11.27,21.59,-10.99,0,-1,0,.31],[-10.13,21.59,-12.53,0,-1,0,.31],[-8.78,21.59,-13.88,0,-1,0,.31],[-7.24,21.59,-15.02,0,-1,0,.31],[-5.57,21.59,-15.94,0,-1,0,.31],[-3.78,21.59,-16.61,0,-1,0,.31],[-1.91,21.59,-17.01,0,-1,0,.31],[1.91,21.59,-17.01,0,-1,0,.31],[3.78,21.59,-16.61,0,-1,0,.31],[5.57,21.59,-15.94,0,-1,0,.31],[7.24,21.59,-15.02,0,-1,0,.31],[8.78,21.59,-13.88,0,-1,0,.31],[10.13,21.59,-12.53,0,-1,0,.31],[11.27,21.59,-10.99,0,-1,0,.31],[12.19,21.59,-9.32,0,-1,0,.31],[12.86,21.59,-7.53,0,-1,0,.31],[13.26,21.59,-5.66,0,-1,0,.31]],mandela:[[-11.9,14.05,-20.25,0,-1,0,.65],[-11.9,14.05,-17.25,0,-1,0,.65],[-11.9,14.05,-14.25,0,-1,0,.65],[-11.9,14.05,-11.25,0,-1,0,.65],[-11.9,14.05,-8.25,0,-1,0,.65],[-11.9,14.05,-5.25,0,-1,0,.65],[-11.9,14.05,-2.25,0,-1,0,.65],[-11.9,14.05,.75,0,-1,0,.65],[-11.9,14.05,3.75,0,-1,0,.65],[-11.9,14.05,6.75,0,-1,0,.65],[-11.9,14.05,9.75,0,-1,0,.65],[-11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,-22.25,0,-1,0,.25],[-4.5,14.05,-22.25,0,-1,0,.25],[-1.5,14.05,-22.25,0,-1,0,.25],[1.5,14.05,-22.25,0,-1,0,.25],[4.5,14.05,-22.25,0,-1,0,.25],[7.5,14.05,-22.25,0,-1,0,.25],[11.9,14.05,-20.25,0,-1,0,.65],[11.9,14.05,-17.25,0,-1,0,.65],[11.9,14.05,-14.25,0,-1,0,.65],[11.9,14.05,-11.25,0,-1,0,.65],[11.9,14.05,-8.25,0,-1,0,.65],[11.9,14.05,-5.25,0,-1,0,.65],[11.9,14.05,-2.25,0,-1,0,.65],[11.9,14.05,.75,0,-1,0,.65],[11.9,14.05,3.75,0,-1,0,.65],[11.9,14.05,6.75,0,-1,0,.65],[11.9,14.05,9.75,0,-1,0,.65],[11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,14.75,0,-1,0,.25],[-4.5,14.05,14.75,0,-1,0,.25],[-1.5,14.05,14.75,0,-1,0,.25],[1.5,14.05,14.75,0,-1,0,.25],[4.5,14.05,14.75,0,-1,0,.25],[7.5,14.05,14.75,0,-1,0,.25],[-22,14.2,-31.75,0,-1,0,.22],[-22,14.2,-23.75,0,-1,0,.22],[-22,14.2,-15.75,0,-1,0,.22],[-22,14.2,-7.75,0,-1,0,.22],[-22,14.2,.25,0,-1,0,.22],[-22,14.2,8.25,0,-1,0,.22],[-22,14.2,16.25,0,-1,0,.22],[-22,14.2,24.25,0,-1,0,.22],[-31,14.6,-31.75,0,-1,0,.22],[-31,14.6,-23.75,0,-1,0,.22],[-31,14.6,-15.75,0,-1,0,.22],[-31,14.6,-7.75,0,-1,0,.22],[-31,14.6,.25,0,-1,0,.22],[-31,14.6,8.25,0,-1,0,.22],[-31,14.6,16.25,0,-1,0,.22],[-31,14.6,24.25,0,-1,0,.22],[21,14.2,-31.75,0,-1,0,.22],[21,14.2,-23.75,0,-1,0,.22],[21,14.2,-15.75,0,-1,0,.22],[21,14.2,-7.75,0,-1,0,.22],[21,14.2,.25,0,-1,0,.22],[21,14.2,8.25,0,-1,0,.22],[21,14.2,16.25,0,-1,0,.22],[21,14.2,24.25,0,-1,0,.22]]};var e_=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Ln=1/450,wg=null,Tg=null,Ag={value:32767/450},ir=-3.75,Oo=1,dc=1.68,t_=.62,Tp=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Eg(n,e,t){let i=new Rn;i.visible=!1,n.add(i);let r=()=>{let E=new kn(new Float32Array(768),64,3,_n,di);return E.needsUpdate=!0,E},a=()=>{let E=new kn(new Uint8Array([0,0,0,255]),1,1);return E.needsUpdate=!0,E},s={luce:{value:a()},luceOn:{value:0},rifPass:gi.rifPass,mats:{value:r()},pano:e,...t,vmax:{value:.625},half_:{value:new Se(9,15)},cieloq:{value:.3},...ua,...un,qs:Ag},o={map:{value:new kn(new Uint8Array([200,200,200,255]),1,1)}};o.map.value.needsUpdate=!0;let c=new Ot({uniforms:s,side:qt,vertexShader:`attribute vec3 la,lb;attribute vec2 lu;attribute float mi;varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vLu=lu;vec4 w=vec4(position*qs,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri,luce;uniform float luceOn,rifPass;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${Tp}${Rs}
   void main(){vec3 N=cross(dFdx(vW),dFdy(vW));if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y&&abs(N.y)>.7*length(N))discard;if(rifPass>.5&&vW.y<.006)discard;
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
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,mix(.25,.09,luceOn),dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,rifPass>.5?clamp(vW.y/8.,.02,.96):1.);}`}),l=new Ot({uniforms:o,side:qt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),h=new Ot({uniforms:{...un,luceOn:s.luceOn},side:qt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float luceOn;varying vec3 vT,vW,vP;${Rs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   // la seduta guarda i fari del campo, il retro dello schienale resta in ombra: \xE8 questo che d\xE0 volume alle file
   float vf=.42+.62*up;if(luceOn>.5){vec3 Lc=normalize(vec3(0.,11.,-3.75)-vW*vec3(.75,1.,.75));vf=.14+.80*pow(max(0.,dot(N,Lc)*.5+.5),1.9);o*=mix(.62,1.,smoothstep(.30,.60,vP.y+.25*(N.y-.2)));}
   vec3 K=vT*orScena*.88*R*vf*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),u={transparent:!0,depthWrite:!1,side:qt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:Na,blendSrc:oa,blendDst:tu,blendSrcAlpha:oa,blendDstAlpha:Ba},d=new Ot({...u,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),p=new Ot({...u,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),m={map:{value:o.map.value},orCielo:un.orCielo},v=new Ot({uniforms:m,side:Ai,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${Tp} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),f={map:m.map,ora:{value:0},sole:un.sole,orCielo:un.orCielo,orMare:un.orMare,orSole:un.orSole},g=new Ot({uniforms:f,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${Tp}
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
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),x=()=>{let E=[28.4,31,35,42,55,80,130,260,600,1500,4e3],_=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],L=[],G=[];for(let w of E)for(let T of _)L.push(w,-.3,T);for(let w=0;w<E.length-1;w++)for(let T=0;T<_.length-1;T++){let W=w*_.length+T,K=W+_.length;G.push(W,W+1,K,K,W+1,K+1)}let re=new dt;re.setAttribute("position",new Ve(L,3)),re.setIndex(G);let V=new je(re,g);return V.frustumCulled=!1,V.renderOrder=2,V},y=E=>{let _=new je(new Qi(1,32,20),E);return _.frustumCulled=!1,_.renderOrder=-5,_},b=(E,_)=>{let L=new dt;L.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),L.setAttribute("uv",new Ve([0,0,0,0,0,0],2));for(let G of["la","lb"])L.setAttribute(G,new Ve([0,0,0,0,0,0,0,0,0],3));return L.setAttribute("mi",new Ve([0,0,0],1)),_&&L.setAttribute("tint",new ui(new Float32Array(3),3)),L.setAttribute("s",new Ve([0,0,0],1)),_?new Ki(L,E,1):new je(L,E)},R=new Wt(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),C=[b(c),b(l),b(h,1),b(d,1),b(p),y(v),b(g)];i.add(...C);let O=null,M=null,U=null,A=9,F=15,j=null,H=null,$=(E,_)=>(Math.floor(E/Oo)+200)*1e3+Math.floor(_/Oo)+400,q=[new D,new D,new D],he=new gr(...q),oe=new ra,ce=new D,se=E=>{for(let _=0;_<3;_++){let L=H[E*3+_]*3;q[_].set(j[L]*Ln,j[L+1]*Ln,j[L+2]*Ln)}},ee=!1,X=(E,_)=>{if(_<-20||_>4||E<6.95)return 0;for(let L=3;L>=0;L--)if(E>10.45-.45-(3-L)*.9)return .42*(L+1);return E>7.3?.42:0};function Q(E,_,L,G=t_){if(ee)return X(E,_);let re=Math.abs(E)<A&&Math.abs(_-ir)<F&&L+G>=0?0:-1e9,V=O.get($(E,_));if(V)for(let w of V){se(w);let[T,W,K]=q,Z=(W.z-K.z)*(T.x-K.x)+(K.x-W.x)*(T.z-K.z);if(Math.abs(Z)<1e-6)continue;let te=((W.z-K.z)*(E-K.x)+(K.x-W.x)*(_-K.z))/Z,de=((K.z-T.z)*(E-K.x)+(T.x-K.x)*(_-K.z))/Z;if(te<-.002||de<-.002||te+de>1.002)continue;let me=te*T.y+de*W.y+(1-te-de)*K.y;me<=L+G&&me>re&&(re=me)}return re}function ve(E,_,L,G,re){if(ee)return Math.abs(L)>10.55||G<-21.4||G>10.6?!0:k?!1:G>-20.2&&G<4.2&&E<7.42!=L<7.42||E>7.42&&(G<-19.8||G>3.8);let V=Math.hypot(L-E,G-_);if(V<1e-6)return!1;let w=(L-E)/V,T=(G-_)/V,W=V+.28,K=new Set;for(let Z of[0,.5,1])for(let te of[-.2,.2]){let de=O.get($(E+w*W*Z-T*te,_+T*W*Z+w*te));if(de)for(let me of de)K.add(me)}for(let Z of K){se(Z);for(let te of[.7,1.15,1.6]){oe.origin.set(E,re+te,_),oe.direction.set(w,0,T);let de=oe.intersectTriangle(q[0],q[1],q[2],!1,ce);if(de&&de.distanceTo(oe.origin)<W)return!0}}return!1}let J=new D,pe={group:i,get parts(){return C},pos:J,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(ee)return J.y<.1?"campo":"pietra";if(Math.abs(J.x)<A&&Math.abs(J.z-ir)<F&&Math.abs(J.y)<.05)return"campo";let E=-1e9,_=null;for(let re of O.get($(J.x,J.z))||[]){se(re);let[V,w,T]=q,W=(w.z-T.z)*(V.x-T.x)+(T.x-w.x)*(V.z-T.z);if(Math.abs(W)<1e-6)continue;let K=((w.z-T.z)*(J.x-T.x)+(T.x-w.x)*(J.z-T.z))/W,Z=((T.z-V.z)*(J.x-T.x)+(V.x-T.x)*(J.z-T.z))/W;if(K<-.002||Z<-.002||K+Z>1.002)continue;let te=K*V.y+Z*w.y+(1-K-Z)*T.y;te<=J.y+.05&&te>E&&(E=te,_=Tg[wg[H[re*3]]])}if(!_)return"pietra";let L=_.t||0,G=_.c;return L===8?"sabbia":L===9||L===10?"erba":L===6?"tappeto":L===3?"legno":L===4?"metallo":L<=2&&G[0]>.2&&G[0]>2.6*G[1]?"terra":"pietra"},gym(){ee=!0,i.visible=!1,pe.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(E){if(!(!U||U===E)){for(let _ of C)i.remove(_),_.geometry.dispose(),_.dispose?.();C=[],o.map.value.dispose(),m.map.value.dispose(),O=M=j=H=null,U=null,pe.spots=[]}},async load(E,_,L=""){let G=E+L;if(ee=!1,U===G)return;let[re,V]=await Promise.all([fetch(`./venues/${G}_v.bin.gz?v=73`).then(e_),fetch(`./venues/${G}_c.webp?v=73`).then(ye=>{if(!ye.ok)throw new Error(G);return ye.blob()}).then(ye=>createImageBitmap(ye))]),w=new DataView(re).getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(new Uint8Array(re,4,w))),W=4+w,K=(ye,Me)=>{let Ce=new ye(re,W,Me);return W+=Ce.byteLength,W+=(4-W%4)%4,Ce};Ln=1/(T.q||450),Ag.value=32767*Ln,H=K(Uint32Array,T.nf*3),j=K(Int16Array,T.nv*3);let Z=K(Uint8Array,T.nv*3),te=K(Uint8Array,T.nv*3),de=K(Uint8Array,T.nv);wg=de,Tg=T.mats;let me=T.lm?K(Uint16Array,T.nv*2):null;s.luce.value.dispose(),s.luceOn.value=me?1:0,s.luce.value=me?await fetch(`./venues/${G}_l.webp?v=73`).then(ye=>{if(!ye.ok)throw new Error(G);return ye.blob()}).then(ye=>createImageBitmap(ye,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(async ye=>{if(matchMedia("(pointer:coarse)").matches&&ye.height>2048){let Ce=ye;ye=await createImageBitmap(Ce,{resizeWidth:Math.round(Ce.width*.707),resizeHeight:Math.round(Ce.height*.707),resizeQuality:"high"}),Ce.close()}let Me=nr(new Zt(ye));return Me.flipY=!1,Me.generateMipmaps=!1,Me.minFilter=Me.magFilter=hn,Me.needsUpdate=!0,_.initTexture(Me),Me}):a();let be=new Float32Array(768);T.mats.forEach((ye,Me)=>{be.set([...ye.c,ye.a],Me*4),be.set([ye.r,ye.m,ye.n,Math.min(14,ye.e)],(64+Me)*4),be.set([...ye.ec,ye.t||0],(128+Me)*4)}),s.mats.value.image.data.set(be),s.mats.value.needsUpdate=!0;for(let ye of C)i.remove(ye),ye.geometry.dispose(),ye.dispose?.();C=[];let ae=14,we=new Map;for(let ye=0;ye<T.nf;ye++){let Me=H[ye*3]*3,Ce=(Math.floor(j[Me]*Ln/ae)+9)*100+Math.floor((j[Me+2]*Ln-ir)/ae)+9,De=we.get(Ce);De||we.set(Ce,De=[]),De.push(H[ye*3],H[ye*3+1],H[ye*3+2])}let Pe={position:new rt(j,3,!0),la:new rt(Z,3,!0),lb:new rt(te,3,!0),mi:new rt(de,1),...me?{lu:new rt(me,2,!0)}:{}};for(let ye of we.values()){let Me=new dt;for(let Xe in Pe)Me.setAttribute(Xe,Pe[Xe]);Me.setIndex(new rt(new Uint32Array(ye),1));let Ce=new wi;for(let Xe of ye)Ce.expandByPoint(q[0].set(j[Xe*3]*Ln,j[Xe*3+1]*Ln,j[Xe*3+2]*Ln));Me.boundingSphere=Ce.getBoundingSphere(new Kn);let De=new je(Me,c);C.push(De)}if(T.cards.length){let ye=[],Me=[],Ce=[],De=[];T.cards.forEach((at,ut)=>{ye.push(...at.p);let[Y,Ht,rn,st]=at.u,Tt=8e-4;if(Me.push(Y+Tt,Ht+st-Tt,Y+rn-Tt,Ht+st-Tt,Y+rn-Tt,Ht+Tt,Y+Tt,Ht+Tt),at.l.length>3)Ce.push(...at.l);else for(let an=0;an<4;an++)Ce.push(...at.l);let Nt=ut*4;De.push(Nt,Nt+1,Nt+2,Nt,Nt+2,Nt+3)});let Xe=new dt;Xe.setAttribute("position",new Ve(ye,3)),Xe.setAttribute("uv",new Ve(Me,2)),Xe.setAttribute("la",new Ve(Ce,3)),Xe.setIndex(De);let it=nr(new Zt(V));it.flipY=!1,it.colorSpace=xn,it.anisotropy=8,it.needsUpdate=!0,o.map.value.dispose(),o.map.value=it;let Ge=new je(Xe,l);Ge.frustumCulled=!1,C.push(Ge)}if(E==="cervia"&&C.push(x()),T.sky){let ye=await fetch(`./venues/${G}_s.webp?v=73`).then(Ce=>{if(!Ce.ok)throw new Error(G);return Ce.blob()}).then(Ce=>createImageBitmap(Ce,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),Me=nr(new Zt(ye));Me.flipY=!1,Me.wrapS=On,Me.minFilter=Me.magFilter=hn,Me.generateMipmaps=!1,Me.needsUpdate=!0,m.map.value.dispose(),m.map.value=Me,_.initTexture(Me),C.push(y(v))}if(M=null,T.ni){let ye=K(Int16Array,T.ni*3),Me=K(Uint16Array,T.ni),Ce=K(Uint8Array,T.ni*3),De=K(Uint8Array,T.ni),Xe=new Map,it=new Ne;if(T.ni>2e3&&!T.sky){M=new Map;for(let Ge=0;Ge<T.ni;Ge++){let at=$(ye[Ge*3]*Ln,ye[Ge*3+2]*Ln),ut=M.get(at);ut||M.set(at,ut=[]),ut.push(ye[Ge*3+1]*Ln)}}for(let Ge=0;Ge<T.ni;Ge++){let at=De[Ge]+":"+Math.floor(ye[Ge*3]*Ln/ae)+":"+Math.floor(ye[Ge*3+2]*Ln/ae),ut=Xe.get(at);ut||Xe.set(at,ut=[]),ut.push(Ge)}for(let Ge of Xe.values()){let at=T.pro[De[Ge[0]]],ut=new dt;ut.setAttribute("position",new Ve(at.v.flat(),3)),ut.setIndex(at.f.flat());let Y=new Ki(ut,h,Ge.length),Ht=new Float32Array(Ge.length*3),rn=Tt=>{let Nt=(Tt/255)**2;return Nt/Math.max(.0045,1-Nt)};Ge.forEach((Tt,Nt)=>{it.makeRotationY(Me[Tt]/1e4-Math.PI).setPosition(ye[Tt*3]*Ln,ye[Tt*3+1]*Ln,ye[Tt*3+2]*Ln),Y.setMatrixAt(Nt,it);let an=.9+.14*(Math.sin(Tt*12.9898)*43758.5453%1+1)%1;for(let mn=0;mn<3;mn++)Ht[Nt*3+mn]=an*rn(Ce[Tt*3+mn])*at.mat.c[mn]}),ut.setAttribute("tint",new ui(Ht,3)),Y.computeBoundingSphere(),C.push(Y);let st=new Ki(R,d,Ge.length);st.instanceMatrix=Y.instanceMatrix,st.boundingSphere=Y.boundingSphere,st.renderOrder=1,T.lm||C.push(st)}}if(T.nc){let ye=K(Int16Array,T.nc*6),Me=K(Int8Array,T.nc*3),Ce=new Map;for(let De=0;De<T.nc;De++){let Xe=Math.floor(ye[De*6]*Ln/ae)+":"+Math.floor(ye[De*6+2]*Ln/ae),it=Ce.get(Xe);it||Ce.set(Xe,it=[]),it.push(De)}for(let De of Ce.values()){let Xe=[],it=[],Ge=[];for(let Y of De){let[Ht,rn,st,Tt,Nt,an]=[0,1,2,3,4,5].map(ne=>ye[Y*6+ne]*Ln),mn=Me[Y*3]/127,Yn=Me[Y*3+1]/127,Ui=Math.min(Me[Y*3+2]/127,.34),oi=.18+.55*Math.min(Me[Y*3+2]/127,.6),gn=.006,N=Xe.length/3;Xe.push(Ht,rn+gn,st,Tt,Nt+gn,an,Tt+mn*oi,Nt+gn,an+Yn*oi,Ht+mn*oi,rn+gn,st+Yn*oi,Ht+mn*gn,rn,st+Yn*gn,Tt+mn*gn,Nt,an+Yn*gn,Tt+mn*gn,Nt+Ui,an+Yn*gn,Ht+mn*gn,rn+Ui,st+Yn*gn),it.push(1,1,0,0,.8,.8,0,0),Ge.push(N,N+1,N+2,N,N+2,N+3,N+4,N+5,N+6,N+4,N+6,N+7)}let at=new dt;at.setAttribute("position",new Ve(Xe,3)),at.setAttribute("s",new Ve(it,1)),at.setIndex(Ge);let ut=new je(at,p);ut.renderOrder=1,C.push(ut)}}i.add(...C),O=new Map;for(let ye=0;ye<T.nf;ye++){se(ye);let Me=Math.min(q[0].x,q[1].x,q[2].x),Ce=Math.max(q[0].x,q[1].x,q[2].x),De=Math.min(q[0].z,q[1].z,q[2].z),Xe=Math.max(q[0].z,q[1].z,q[2].z);if(!(Math.min(q[0].y,q[1].y,q[2].y)>24))for(let it=Math.floor(Me/Oo);it<=Math.floor(Ce/Oo);it++)for(let Ge=Math.floor(De/Oo);Ge<=Math.floor(Xe/Oo);Ge++){let at=(it+200)*1e3+Ge+400,ut=O.get(at);ut||O.set(at,ut=[]),ut.push(ye)}}U=G},place(E){A=E.FX-.25,F=E.FZ-.25,s.half_.value.set(E.FX,E.FZ),s.vmax.value=E.vmax,s.cieloq.value=E.cieloq??.3;let _=(Z,te,de)=>{let me=0;for(let[be,ae]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])Q(Z+be,te+ae,de)>de-.8&&me++;return me>=3},L=(Z,te,de)=>{let me=1e9,be=O.get($(Z,te));if(be)for(let ae of be){se(ae);let[we,Pe,ye]=q,Me=(Pe.z-ye.z)*(we.x-ye.x)+(ye.x-Pe.x)*(we.z-ye.z);if(Math.abs(Me)<1e-6)continue;let Ce=((Pe.z-ye.z)*(Z-ye.x)+(ye.x-Pe.x)*(te-ye.z))/Me,De=((ye.z-we.z)*(Z-ye.x)+(we.x-ye.x)*(te-ye.z))/Me;if(Ce<0||De<0||Ce+De>1)continue;let Xe=Ce*we.y+De*Pe.y+(1-Ce-De)*ye.y;Xe>de&&Xe<me&&(me=Xe)}return me},G=new D,re=new D,V=(Z,te,de,me,be,ae)=>{G.set(Z,te,de),re.set(me-Z,be-te,ae-de);let we=re.length();re.divideScalar(we);let Pe=new Set;for(let ye=0;ye<we;ye+=.45){let Me=O.get($(Z+re.x*ye,de+re.z*ye));if(Me)for(let Ce of Me){if(Pe.has(Ce))continue;Pe.add(Ce),se(Ce),oe.origin.copy(G),oe.direction.copy(re);let De=oe.intersectTriangle(q[0],q[1],q[2],!1,ce);if(De&&De.distanceTo(G)<we-.3)return!1}}return!0},w=[];for(let Z=0;Z<48;Z++){let te=Z/48*6.2832,de=Math.sin(te),me=Math.cos(te);for(let be=5;be<66;be+=.4){let ae=de*be,we=ir+me*be;if(Math.abs(ae)<A+.8&&Math.abs(we-ir)<F+.8)continue;let Pe=Q(ae,we,30,0);for(let ye=0;ye<8&&Pe>-1;ye++){if(Pe<(E.vista?.[1]??20)&&(!E.vista||Math.abs(ae)<E.vista[0]&&Math.abs(we-ir)<E.vista[2])&&(!M||[0,1,-1].some(Me=>[0,1,-1].some(Ce=>M.get($(ae+Me,we+Ce))?.some(De=>Math.abs(De-Pe)<.75))))&&L(ae,we,Pe+.25)>Pe+2&&_(ae,we,Pe)&&V(ae,Pe+dc,we,0,1.2,ir)&&V(ae,Pe+dc,we,2.5,1.2,ir+5)&&V(ae,Pe+dc,we,-2.5,1.2,ir-5)){w.push({p:[ae,Pe,we],w:te,r:be});break}Pe=Q(ae,we,Pe-.9,0)}}}let T=Z=>Math.abs(Math.sin(Z.w)),W=(Z,te)=>{let de=w.filter(me=>me.p[1]>.9&&!K.some(be=>Math.hypot(be.p[0]-me.p[0],be.p[2]-me.p[2])<4)).sort((me,be)=>te(be)-te(me));de.length&&K.push({name:Z,p:de[0].p})},K=[{name:"Campo",p:[0,0,ir+6]}];W("Tribuna",Z=>T(Z)*8-Math.abs(Z.p[1]-3.2)),W("In alto",Z=>Z.p[1]+T(Z)*1.5-Math.abs(Z.p[2]-ir)*.12),W("Curva",Z=>-T(Z)*8+Math.min(Z.p[1],6)*.4),W("Di fronte",Z=>Z.p[0]*-Math.sign(K[1]?.p[0]||1)*.3-Math.abs(Z.p[1]-4)),pe.spots=K,pe.count=w.length},jump(){if(!k){if(I&&!P(J.y+1.1)){J.copy(I),S=J.y;return}k=!0,B=4.9}},vede(E,_){if(!O)return!0;oe.origin.copy(E),oe.direction.set(_[0]-E.x,_[1]-E.y,_[2]-E.z);let L=oe.direction.length();oe.direction.divideScalar(L);let G=new Set;for(let re=0;re<L-.6;re+=.45){let V=O.get($(E.x+oe.direction.x*re,E.z+oe.direction.z*re));if(V)for(let w of V){if(G.has(w))continue;G.add(w),se(w);let T=oe.intersectTriangle(q[0],q[1],q[2],!1,ce);if(T&&T.distanceTo(E)<L-.6)return!1}}return!0},metti(E,_,L){k=!1,J.copy(E),S=E.y,pe.yaw=_,pe.pitch=L},go(E){k=!1,I=null;let _=pe.spots[E];if(!_)return;J.set(_.p[0],_.p[1],_.p[2]);let L=-J.x,G=ir-J.z;pe.yaw=E?Math.atan2(-L,-G):0,pe.pitch=E?-Math.atan2(J.y+dc-.5,Math.hypot(L,G))*.75:.06,S=J.y},update(E,_,L,G){f.ora.value=(f.ora.value+E)%3600;let re=Math.hypot(_,L),V=(G?5.2:2.7)*Math.min(1,re),w=0;if(re>.05){let W=Math.sin(pe.yaw),K=Math.cos(pe.yaw),Z=(_*K-L*W)/re,te=(-_*W-L*K)/re,de=V*E;for(let[me,be]of[[Z,te],[Z,0],[0,te]]){let ae=J.x+me*de,we=J.z+be*de;if(Math.hypot(me,be)<.05||ve(J.x,J.z,ae,we,J.y))continue;let Pe=Q(ae,we,J.y);if(!(k?Pe<-1e8:Pe<J.y-.75)){J.set(ae,k?J.y:Pe,we),w=de*Math.hypot(me,be);break}}}let T=!1;if(k){B-=10*E,J.y+=B*E;let W=Q(J.x,J.z,J.y,.35);B<0&&W>-1e8&&J.y<=W?(J.y=W,k=!1,T=!0):J.y<-3&&(k=!1,I&&J.copy(I)),S=J.y,w=0}else w&&P(J.y)>=5&&(I??=new D).copy(J);return T&&(pe.atterrato=!0),S+=(J.y-S)*(1-Math.exp(-E*11)),pe.bob+=w,w},eye(E){return E.set(J.x,S+dc+Math.sin(pe.bob*4.6)*.012,J.z)}};function P(E){let _=0;for(let L=0;L<8;L++){let G=L*.7854,re=J.x+Math.sin(G)*.3,V=J.z+Math.cos(G)*.3;!ve(J.x,J.z,re,V,E)&&Q(re,V,E)>-1e8&&_++}return _}let S=0,B=0,k=!1,I=null;return pe}var Lg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],n_=Object.fromEntries(Lg.map(n=>[n,fetch(`./snd/${n}.wav?v=73`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Re=null,Pi,gc,Vo,Pg={},pc=0,fc=null,Bu=null,Ig=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Dg(n){let e=Re.sampleRate,t=n?Ig(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Re.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[c,l,h,u,d]=n,p=2*(l-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let x=Math.round((v/343+a*g*6e-4)*e),y=f*(1+(a?1:-1)*g*.35),b=Math.round(e*(.004+v*12e-5)),R=0;for(let C=0;C<b&&x+C<i;C++)R+=(Math.random()*2-1-R)*Math.max(.12,.6-v*.004),s[x+C]+=R*y*(1-C/b)};d||m(2*(l-1.7),1.5,0),m(c*.94,d?.9:1.1,-1),m(c*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(c*1.35,.5,.6):(m(2*c,.45,1),m(2*Math.hypot(c/2,l),.7,-.6))}return r}var Ei=null,Go=null,vc=!0,Rp=.8,qa=null,Ho=null,Wo=!1;var Ou=!1,mc=()=>vc&&Ou&&!Wo&&!Ei?.1:0,Nu=(n,e=.1)=>{Vo?.gain.setTargetAtTime(n,Re.currentTime,e);let t=vc&&Ou&&!Wo&&Ei;Go?.brezza.gain.setTargetAtTime(t?Ei==="mare"?.03:.045:0,Re.currentTime,e),Go?.mare.gain.setTargetAtTime(t&&Ei==="mare"?.58:0,Re.currentTime,e),Go?.cicale.gain.setTargetAtTime(t&&Ei==="brezza"?1:0,Re.currentTime,e)};function Ug(){let n=Re.sampleRate*9,e=Re.createBuffer(2,n,Re.sampleRate);for(let c=0;c<2;c++){let l=e.getChannelData(c),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,l[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;l[u]=l[u]*d+l[n-4e3+u]*(1-d)}}let t=(c,l)=>{let h=Re.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Re.sampleRate,h.playbackRate.value=c,h.start(0,Math.random()*6),h},i=(c,l,h)=>{let u=Re.createOscillator(),d=Re.createGain();u.frequency.value=l,d.gain.value=h,u.connect(d).connect(c),u.start()},r=Re.createGain(),a=Re.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(qa);let s=Re.createGain();s.gain.value=0,s.connect(qa),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([c,l,h,u])=>{let d=Re.createGain(),p=Re.createBiquadFilter(),m=Re.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let O=0;O<v;O++){let M=O/(v-1),U=M<.38?(M/.38)**2.4:Math.exp(-(M-.38)*4.6)*(1-Math.max(0,M-.9)*10);f[O]=l*Math.max(0,U)+.004,g[O]=h*(.55+.9*U)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let x=Math.ceil(c*Re.sampleRate),y=Re.createBuffer(1,x,Re.sampleRate),b=y.getChannelData(0),R=0;for(let O=0;O<x;O++){let M=O/x*(v-1),U=Math.min(v-2,M|0),A=f[U]+(f[U+1]-f[U])*(M-U),F=Math.min(.6,g[U]/Re.sampleRate*6.28);R+=(Math.random()*2-1-R)*F,b[O]=R*A*3.2}let C=Re.createBufferSource();C.buffer=y,C.loop=!0,d.gain.value=1,p.frequency.value=5200,C.connect(p).connect(d).connect(m).connect(s),C.start(0,Math.random()*c)});{let l=Math.ceil(6.7*Re.sampleRate),h=Re.createBuffer(1,l,Re.sampleRate),u=h.getChannelData(0),d=Re.createStereoPanner(),p=0,m=0,v=0,f=0;for(let x=0;x<l;x++)f--<=0&&(f=Math.round(Re.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[x]=(p-m)*v*.045*Math.min(1,x/3e3,(l-x)/3e3);let g=Re.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Re.createGain();return o.gain.value=0,o.connect(qa),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([c,l,h,u])=>{let d=Math.ceil(c*Re.sampleRate),p=Re.createBuffer(1,d,Re.sampleRate),m=p.getChannelData(0),v=0;for(let b=0;b<d;b++){let R=b/Re.sampleRate,C=b/d,O=Math.sin(Math.PI*Math.min(1,C*1.25))**.6*(C<.8?1:0);v+=h*(1+.03*Math.sin(R*2.1))/Re.sampleRate;let M=v%1;m[b]=(Math.random()*2-1)*Math.exp(-M*4.2)*O*(.8+.2*Math.sin(R*5.3))}let f=Re.createBufferSource(),g=Re.createBiquadFilter(),x=Re.createGain(),y=Re.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=l,g.Q.value=5,x.gain.value=.02,y.pan.value=u,f.connect(g).connect(x).connect(y).connect(o),f.start(0,Math.random()*c)}),{brezza:r,mare:s,cicale:o}}var Ut={get on(){return vc},set on(n){vc=n,Nu(mc())},set sand(n){Ei=n||null,!(!Re||!Pi)&&(Ei&&!Go&&(Go=Ug()),Ei&&ku(["sabbia"]),Nu(mc()))},get sand(){return Ei},get room(){return Vo?Vo.gain.value:null},get state(){return Re?.state},set live(n){Ou=n,Re&&(n&&Re.resume().catch(()=>{}),Nu(mc(),n?.4:.18))},sleep(){Re?.suspend()},get vol(){return Rp},set vol(n){Rp=n,qa?.gain.setTargetAtTime(n/.8,Re.currentTime,.03)},set space(n){fc=n,pc=n?n[4]?n[5]??.7:.5:0,!(!Re||!Ho)&&(Bu.buffer=Dg(n),Wo||Ho.gain.setTargetAtTime(pc,Re.currentTime,.1))},get space(){return fc&&{size:fc,rt:Ig(fc)}},set zone(n){Wo!==n&&(Wo=n,!(!Re||!Pi)&&(Nu(mc(),n?.5:.25),Ho.gain.setTargetAtTime(n?Math.max(.55,pc*1.35):pc,Re.currentTime,.2)))}},i_=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Re?Ou&&Re.state!=="running"&&Re.resume().catch(()=>{}):qo()},{capture:!0,passive:!0});function qo(){i_();try{Re=Re||new AudioContext,Re.resume().catch(()=>{})}catch{return}if(Pi)return;let n=Re.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,qa=Re.createGain(),qa.gain.value=Rp/.8,n.connect(qa).connect(Re.destination),Pi=Re.createGain(),Pi.connect(n),gc=Re.createBuffer(1,Re.sampleRate,Re.sampleRate);let e=gc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Bu=Re.createConvolver(),Bu.buffer=Dg(fc),Ho=Re.createGain(),Ho.gain.value=Wo?.55:pc,Pi.connect(Ho).connect(Bu).connect(n),Ei&&(Go=Ug(),ku(["sabbia"]));for(let t of Lg)n_[t].then(i=>i&&Re.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Pg[t]=i,t==="room")){let r=Re.createBufferSource();Vo=Re.createGain(),Vo.gain.value=mc(),r.buffer=i,r.loop=!0,r.connect(Vo).connect(qa),r.start()}}).catch(()=>{})}var kr=()=>Re&&Pi&&vc,zg={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},Fg={},Ap=new Set,Cg=null;function ku(n){if(Re){for(let e of n)if(!Ap.has(e)){Ap.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=73`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Re.decodeAudioData(i)).then(i=>(Fg[e]??=[]).push(i)).catch(()=>Ap.delete(e))}}}function r_(n,e){let t=n==="tappeto",i=t?"pietra":n,r=Fg[i];if(!r?.length){ku([i]);return}let a=r[Math.random()*r.length|0];a===Cg&&(a=r[(r.indexOf(a)+1)%r.length]),Cg=a;let s=Re.createBufferSource(),o=Re.createGain(),c=Re.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*zg[i]*(.85+Math.random()*.3)*(t?.7:1),c.pan.value=(Math.random()-.5)*.44;let l=s.connect(o);if(t){let h=Re.createBiquadFilter();h.type="lowpass",h.frequency.value=900,l=l.connect(h)}l.connect(c).connect(Pi),s.start()}var Ep={},a_=n=>{let e=Pg[n];if(!e||!Ei)return e;if(Ep[n])return Ep[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let l=0;l+r<Math.min(i.length,t*.3);l+=r){let h=0;for(let u=0;u<r;u++)h+=i[l+u]*i[l+u];h>s&&(s=h,a=l)}let o=Math.min(i.length,a+Math.round(t*.42)),c=Re.createBuffer(e.numberOfChannels,o,t);for(let l=0;l<e.numberOfChannels;l++){let h=e.getChannelData(l),u=c.getChannelData(l),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return Ep[n]=c};function s_(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createBiquadFilter(),c=Re.createGain(),l=Re.createStereoPanner();a.buffer=gc,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,l.pan.value=i,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)c.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(c).connect(l).connect(Pi),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function Is(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=a_(n);if(!s)return!1;let o=Re.createBufferSource(),c=Re.createGain(),l=Re.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),c.gain.value=e*(.92+Math.random()*.16),l.pan.value=i;let h=o.connect(c);if(r){let u=Re.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(l).connect(Pi),o.start(),!0}function ko(n,e,t,i){let r=Re.currentTime,a=Re.createOscillator(),s=Re.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Pi),a.start(r),a.stop(r+i+.05)}function Cp(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createGain();a.buffer=gc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Pi),a.start(r),a.stop(r+i+.1)}function Rg(n){let e=Re.currentTime,t=Re.createBufferSource(),i=Re.createBiquadFilter(),r=Re.createGain();t.buffer=gc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Pi),t.start(e),t.stop(e+.5)}var jt={hit(n,e,t){if(!kr())return;if(!t){Is(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(Ei?.86:1),{cut:Ei?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),c=s-o,l=n==="spike"?.95+.07*e:1;if(!r)Is("set",.55+.35*e);else{let u=.97+Math.random()*.06;c<.98&&Is(i[o],.84*Math.cos(c*Math.PI/2),{rate:l*u,fix:1}),c>.02&&Is(i[o+1],.84*Math.sin(c*Math.PI/2),{rate:l*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?ko(120,38,.42*h*h,.12+.16*h):n==="dig"&&ko(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Rg((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(kr()&&Ei){ko(90,42,.34*n,.1),s_(.2*n,1500,.16,0);return}kr()&&Is("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(kr()){if(Ei&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){r_(t,n*(e?1:.34));return}ko(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Is("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){ku(Object.keys(zg))},note(n,e=.07){if(!kr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Re.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,c])=>{let l=Re.createOscillator(),h=Re.createGain();l.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+c),l.connect(h).connect(Pi),l.start(a),l.stop(a+c+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){kr()&&(ko(62,40,.3,.16),setTimeout(()=>kr()&&ko(54,38,.2,.16),190))},net(n){kr()&&(Cp(1400,380,.3*n,.05),Rg(.26*n),Is("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){kr()&&Cp(500,1200,.12,.12)},rush(n){kr()&&Cp(260,1500,.17,n)}};var Ci={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},ja=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],o_={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Ng={A:"Attacco",E:"Alzata",D:"Difesa"},Pp=6,Jt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Ng[n]} positiva al ${e}% (min. ${t})`,v:i=>Xa(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Xa(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Xa(t,"A")>=e?kg(t,"A"):0,n})},fn=[{name:"Under 17",goals:[Jt.rally(6),Jt.att(3),Jt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Jt.rally(12),Jt.shot("roll",2,"roll shot"),Jt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Jt.rally(15),Jt.shot("topspin",3,"topspin"),Jt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Jt.shot("cut",3,"diagonali strette"),Jt.combo("Cambio di ritmo",2),Jt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Jt.zone(1),Jt.combo("Repertorio completo",1),Jt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Jt.hard(5,48),Jt.combo("Giro perfetto",3),Jt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Jt.zone(12),Jt.eff(60,10),Jt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Jt.combo("Contrattacco",5),Jt.rally(50),Jt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Jt.zone(24),Jt.hard(10,56),Jt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Bg=n=>n/(fn.length-1);function Og(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Xa=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),kg=(n,e)=>{let t=Xa(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Lp=()=>({"#":0,"+":0,"-":0,"=":0}),Gu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:ja[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Lp(),E:Lp(),D:Lp()},prev:null}),xc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function Vg(n,e){let t=xc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=o_[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Ci[e.shot],o=n.last.slice(-4),c=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=c?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=c,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Ci[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Pp&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=xc(n),i}function Gg(n){n.kills++;let e=xc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Hg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Wg(n){let e=["A","E","D"].reduce((l,h)=>l+Xa(n,h),0),t=["A","E","D"].reduce((l,h)=>l+n.tot[h]["#"],0),i=["A","E","D"].reduce((l,h)=>l+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((l,h)=>l+h,0)/12),o=Math.min(1,e/12),c=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(c*2)/2,rows:["A","E","D"].map(l=>({s:l,name:Ng[l],n:Xa(n,l),h:n.tot[l]["#"],pos:Xa(n,l)?Math.round(100*(n.tot[l]["#"]+n.tot[l]["+"])/Xa(n,l)):0,err:n.tot[l]["="],eff:kg(n,l)}))}}var Ip=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Vu=n=>n>=100?3:n>=30?2:n>=8?1:0,qg=[8,30,100],Xg="vp-carriera",l_=()=>({cat:0,sel:0,goals:fn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function jg(){let n=l_();try{let e=JSON.parse(localStorage.getItem(Xg)||"null");e?n={...n,...e,goals:fn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function pa(n){try{localStorage.setItem(Xg,JSON.stringify(n))}catch{}}function $g(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};fn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Vu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Vu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<fn.length-1&&(n.cat++,n.sel=n.cat,t.promo=fn[n.cat].name),pa(n),t}var ii={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var c_="MIA!";var Dp="sites.smartlabdesign.it/mia",ie=n=>document.getElementById(n),ki=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Ds=(n,e,t)=>Math.max(e,Math.min(t,n)),Us={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Yg={"#":"g","+":"p","-":"m","=":"e"},ri=matchMedia("(pointer:coarse)").matches,Zg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Jg={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},h_=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Kg=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],zs=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&h_.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),Qg=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),u_=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function ev({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:c,duel:l}){let h=ie("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,x=0,y="",b=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};b(),addEventListener("resize",b);function R(N,ne,xe,ue,Te=0){u.strokeStyle=xe;for(let[Ie,Ee]of Te?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=ue*(Ie===1?1:Ee*Te),u.lineWidth=ne*Ie,u.beginPath(),u.arc(0,0,N,0,6.2832),u.stroke();u.globalAlpha=1}let C=0;function O(N,ne){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let xe=!1,ue=f*.5;if(N){xe=!0,h.style.transform=`translate(${N.x-f*2}px,${N.y-f*2}px)`,u.translate(f*2,f*2);let Te=N.left,Ie=Math.abs(Te)<=N.win,Ee=Ie?1:Te>0?Ds(1-(Te-N.win)/.34,0,1)**1.6*.75:0,$e=!Ie&&Te<0,$t=(z,le,fe)=>Math.round(z+(le-z)*fe),Ft=$e?Us["-"]:`rgb(${$t(255,61,Ee)},255,${$t(255,160,Ee)})`,Zn=1+Math.max(0,Te)*2.2-(Te<0?Math.min(.12,-Te):0);if(Ie){let z=1-Math.abs(Te)/N.win*.45,le=u.createRadialGradient(0,0,0,0,0,ue*1.7);le.addColorStop(0,"rgba(61,255,160,0)"),le.addColorStop(.4,`rgba(61,255,160,${.05*z})`),le.addColorStop(.6,`rgba(61,255,160,${.38*z})`),le.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=le,u.beginPath(),u.arc(0,0,ue*1.7,0,6.2832),u.fill()}R(ue,Ie?5:2,Ie?Us["#"]:"#fff",Ie?1:.62,Ie?1:.35),u.strokeStyle=Ie?Us["#"]:"#fff",u.lineWidth=Ie?6:3,u.lineCap="round";let vn=Ie?ue*1.17:ue*1.3-ue*.1*Ee;u.globalAlpha=Ie?1:.35+.5*Ee;for(let z=0;z<4;z++){let le=z*1.5708+.7854;u.beginPath(),u.arc(0,0,vn,le-.2,le+.2),u.stroke()}u.globalAlpha=1,(Zn>1.01||$e)&&R(ue*Zn,2.5+4*Ee,Ft,Ds((.8-Te)*5,0,1),.5+.5*Ee),Ie&&(xe="go")}if(g){g.t+=ne;let Te=g.t/.42;Te>=1?g=null:N||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),xe=!0,R(ue*(1+.75*(1-(1-Te)**3)),7*(1-Te)+1,g.c,(1-Te)**1.5,g.g))}h.style.opacity=xe?1:0,C+=((xe==="go"?1:0)-C)*(1-Math.exp(-ne*(xe==="go"?40:7))),ie("edge").style.opacity=C*.85,document.body.classList.toggle("now",xe==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-ne*11)),Math.abs(v-m)<3&&(m=v),ie("pts").textContent=ki(m)),x>0&&!oe&&(x-=ne)<=0&&ie("judge").classList.remove("on")}let M=(N,ne)=>{N.classList.remove(ne),N.offsetWidth,N.classList.add(ne)};function U(){let N=xc(p);ie("mult").textContent="\xD7"+N,ie("mult").className=N>1?"up":"",ie("rally").textContent=p.rally,ie("left").innerHTML=[0,1,2].map(Te=>`<i class="${Te<p.balls?"":"off"}">${Zg}</i>`).join(""),ie("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),ie("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/Pp));let ne=fn[p.cat].goals,xe=ne.findIndex((Te,Ie)=>!n.goals[p.cat][Ie]&&Te.v(p)<Te.n),ue=ne[xe];ie("goal").hidden=!ue,ue&&(ie("gname").textContent=ue.t,ie("gbar").style.transform=`scaleX(${Ds(ue.v(p)/ue.n,0,1)})`)}function A(N){let ne=ie("strip"),xe=document.createElement("b");for(xe.className=Yg[N[1]]+" in",xe.textContent=N,ne.append(xe);ne.children.length>(innerWidth<600?8:14);)ne.firstChild.remove()}let F=document.title,j=N=>N==="Avversario"?"Il tuo avversario":N,H=0;function $(N,ne){let xe=ie("dpres");xe.hidden=!1,[N.seat,1-N.seat].forEach((ue,Te)=>{let Ie=xe.children[Te],Ee=N.on[ue],$e=Ee&&N.ready[ue];Ie.className=$e?"ok":Ee?"on":"",Ie.children[1].textContent=ne[Te],Ie.children[2].textContent=$e?ue?"Ha accettato":"Pronto":Ee?Te?ue?"Sta per accettare":"Fuori dalla pagina":ue?"Tocca a te":"Ti preparo il campo":ue?"Non ancora arrivato":"Fuori dalla pagina"})}let q=[],he=["Tu","Avversario"],oe="",ce=null,se=N=>[zs.find(ne=>ne.id===N.place)?.name,ja[N.mode].name.toLowerCase(),N.tre?"tre tocchi":"un tocco a testa"].join(", ");function ee(){let{mine:N,his:ne,names:xe}=ce,ue=(Ee,$e)=>{let $t=Ee?+$e(Ee):NaN;return Number.isFinite($t)?ki(Math.max(0,Math.min(999,$t))):"\u2013"},Te=[["Attacchi perfetti",Ee=>Ee.tot?.A?.["#"]],["Alzate perfette",Ee=>Ee.tot?.E?.["#"]],["Difese perfette",Ee=>Ee.tot?.D?.["#"]],["Errori",Ee=>(Ee.tot?.A?.["="]||0)+(Ee.tot?.E?.["="]||0)+(Ee.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Ee=>Ee.top]];ie("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+Te.map(([Ee,$e])=>`<tr><th>${Ee}</th><td>${ue(N,$e)}</td><td>${ue(ne,$e)}</td></tr>`).join("");let Ie=ie("erows").querySelectorAll("tr:first-child th");Ie[1].textContent=xe[0],Ie[2].textContent=xe[1]}function X(){ie("dmodi").innerHTML=ja.map((ne,xe)=>`<button data-v="${xe}" aria-pressed="${n.mode===xe}">${ne.name}</button>`).join(""),ie("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([ne,xe,ue])=>`<button data-v="${ne}" aria-pressed="${String(+!!n.tre)===ne}"><b>${xe}</b><small>${ue}</small></button>`).join(""),ie("dv").textContent=`Si gioca in ${zs.find(ne=>ne.id===n.place)?.name}, con ${Qg.find(ne=>ne.id===n.ball)?.name}`;let N=(ne,xe)=>ne.parentNode.querySelectorAll("button").forEach(ue=>ue.setAttribute("aria-pressed",ue===ne));ie("dmodi").querySelectorAll("button").forEach(ne=>ne.onclick=async()=>{N(ne),await o("mode",+ne.dataset.v),ie("modes").querySelectorAll("button").forEach(xe=>xe.setAttribute("aria-pressed",+xe.dataset.id===n.mode)),l.change()}),ie("dtocchi").querySelectorAll("button").forEach(ne=>ne.onclick=()=>{N(ne),n.tre=ne.dataset.v==="1",l.change()})}let Q="";async function ve(){if(ri&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:Q});return}catch(N){if(N.name==="AbortError")return}try{await navigator.clipboard.writeText(Q),ie("dok").textContent="Link copiato"}catch{ie("dlink").select()}}ie("davv").onclick=async()=>{let N="";try{N=await Notification.requestPermission()}catch{}ie("davv").hidden=!0,N==="granted"&&(ie("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},ie("duel").onclick=()=>J.duel({}),ie("dx").onclick=()=>l.leave(),ie("dnome").oninput=N=>{n.nome=N.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ie("dok").onclick=()=>{let N=ie("sfida"),ne=N.dataset.st;if(ne==="arriva")N.dataset.st="pronto",ie("dok").disabled=!0,ie("dok").textContent="Preparo il campo\u2026",l.accept();else if(ne==="scegli"){if(!l.can){ie("dn").textContent="Le sfide funzionano dal sito: "+Dp;return}N.dataset.st="attesa",Q=l.open({}),ie("dlink").value=Q,ie("dt").textContent="Invito pronto",ie("dok").textContent=ri&&navigator.share?"Manda l'invito":"Copia il link",ie("dn").textContent="Preparo la stanza\u2026",ie("davv").hidden=ri||window.Notification?.permission!=="default"}else ne==="attesa"&&ve()};let J={play(N){oi(),document.body.classList.remove("vs"),p=N,m=v=0,ie("pts").textContent="0",ie("strip").innerHTML="",ie("rcat").textContent=fn[N.cat].name,q=fn[N.cat].goals.map((ne,xe)=>!!n.goals[N.cat][xe]),document.body.className="play"+(N.vs?" vs":"")+(ri&&n.runs<3?" guide":""),J.clear(),U()},cue(N,ne=""){y!==N+ne&&(y=N+ne,ie("act").innerHTML=N?`${N}${ne?` <span>${ne}</span>`:""}`:"")},clear(){ie("judge").classList.remove("on"),x=0},say(N,ne,xe,ue=1.15){let Te=ie("judge");Te.style.setProperty("--c",Us[N]||"#fff"),Te.innerHTML=`<strong>${ne}</strong><small>${xe}</small>`,M(Te,"on"),x=ue},touch(N,ne,xe){xe.skill==="A"&&document.body.classList.remove("guide"),U(),A(xe.skill+xe.grade),v=N.pts,M(ie("pts"),"hit");let ue=xe.skill==="A"?Ci[xe.shot].name:{E:"Alzata",D:"Difesa"}[xe.skill],Te=xe.clean?"pulita":xe.grade==="#"?"perfetta":xe.grade==="+"?xe.early?"in anticipo":"in ritardo":xe.early?"troppo presto":"troppo tardi",Ie=ne.zoneOn?"In trance":ne.tags.at(-1);J.say(xe.grade,Ie&&!ne.zoneOn?Ie:`${ue} ${xe.grade}`,`+${ki(ne.pts)}${xe.kmh?` \xB7 ${xe.kmh} km/h`:""}${ne.same&&!Ie?" \xB7 colpo gi\xE0 letto":xe.grade==="#"?xe.clean?" \xB7 palla pulita":"":` \xB7 ${Te}`}`,Ie?1.6:1.1),g={t:0,x:parseFloat(J.x||innerWidth/2),y:parseFloat(J.y||innerHeight/2),c:Us[xe.grade],g:xe.grade==="#"?1:.4},ne.zoneOn&&(ie("zt").textContent="In trance",M(ie("zt"),"on")),document.body.classList.toggle("zone",!!N.zone),fn[N.cat].goals.forEach((Ee,$e)=>{!q[$e]&&Ee.v(N)>=Ee.n&&!Ee.t.includes("%")&&(q[$e]=!0,ie("toast").innerHTML=`<b>Obiettivo centrato</b> ${Ee.t}`,M(ie("toast"),"on"))})},point(N,ne){U(),v=N.pts,M(ie("pts"),"hit"),J.say("#","Punto!",ne.back?`+${ki(ne.pts)} \xB7 pallone recuperato`:N.balls<3?`+${ki(ne.pts)} \xB7 ${ne.left===1?"ancora uno":"ancora "+ne.left} e recuperi un pallone`:`+${ki(ne.pts)}`,1.9)},tape(){J.say("-","Nastro!","la palla rallenta",.9)},miss(N){J.say("=",N,"")},ground(N){U(),document.body.classList.remove("zone");let ne=N.code.at(-1);A(ne),J.say("=",ie("judge").querySelector("strong")?.textContent||"Palla a terra",N.balls?`Palla a terra \xB7 ${N.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(N,ne,xe){document.body.className="visit"+(ri?" tch":""),ie("spots").innerHTML=N.map((ue,Te)=>`<button data-i="${Te}">${ue}</button>`).join("")+(ri?'<button id="vjump">Salta</button>':"")+'<button id="vout">Esci</button>',ri&&(ie("vjump").onclick=ue=>{xe(),ue.currentTarget.blur()}),ie("vout").onclick=i,ie("spots").querySelectorAll("[data-i]").forEach(ue=>ue.onclick=()=>{ne(+ue.dataset.i),ue.blur()}),ie("vhelp").textContent=ri?"Pollice sinistro per camminare, destro per guardare, Salta per scavalcare":"WASD per camminare, trascina per guardare, Maiusc per correre, Spazio per saltare, Esc per uscire",ie("vname").textContent=zs.find(ue=>ue.id===n.place)?.name||""},at(N,ne){J.x=N,J.y=ne},marker:O,stick(N,ne){let xe=ie("stick");if(xe.style.opacity=N?1:0,!N)return;xe.style.transform=`translate(${N[0]}px,${N[1]}px)`;let ue=ne[0]-N[0],Te=ne[1]-N[1],Ie=Math.max(1,Math.hypot(ue,Te)/44);xe.firstElementChild.style.transform=`translate(${ue/Ie}px,${Te/Ie}px)`},end(N,ne){P(N,ne)},panel:()=>!ie("sfida").hidden,titolo(N){document.title=N?`(1) ${N} \xB7 MIA!`:F},notifica(N,ne){try{if(window.Notification?.permission==="granted"){let xe=new Notification(N,{body:ne,icon:"favicon-64.png",tag:"mia-sfida"});xe.onclick=()=>{window.focus(),xe.close()}}}catch{}},contro(N,ne,xe){clearInterval(H);let ue=ie("contro");if(!N){ue.hidden=!0;return}ie("c1").textContent=N[0],ie("c2").textContent=N[1],ie("c3").textContent=se(ne),ue.hidden=!1;let Te=3,Ie=()=>{Te>0?(ie("c4").textContent=Te,M(ie("c4"),"on"),xe(Te),Te--):(clearInterval(H),ue.hidden=!0,xe(0))};Ie(),H=setInterval(Ie,1e3)},hold(N){oe=N,ie("attesa").textContent=N,ie("attesa").hidden=!N},note(N){ie("toast").textContent=N,M(ie("toast"),"on")},score(N){let ne=N.seat,xe=1-ne;[[ne,"sa"],[xe,"sb"]].forEach(([ue,Te])=>{let Ie=ie(Te),Ee=Ie.children[1];Ie.classList.toggle("bt",N.serve===ue),Ee.textContent!==String(N.score[ue])&&(Ee.textContent=N.score[ue],M(Ee,"hit"))}),ie("sn").textContent=he[0],ie("so").textContent=he[1],ie("vsb").setAttribute("aria-label",`${he[0]} ${N.score[ne]}, ${he[1]} ${N.score[xe]}`)},tap(N,ne){document.body.classList.remove("guide"),ie("rally").textContent=N.rally;let xe=ne.skill==="A"?Ci[ne.shot].name:{E:"Alzata",D:"Difesa"}[ne.skill],ue=ne.grade==="#"?ne.clean?"pulita":"perfetta":ne.grade==="+"?ne.early?"in anticipo":"in ritardo":ne.early?"troppo presto":"troppo tardi";J.say(ne.grade,`${xe} ${ne.grade}`,(ne.kmh?`${ne.kmh} km/h \xB7 `:"")+ue,1),g={t:0,x:parseFloat(J.x||innerWidth/2),y:parseFloat(J.y||innerHeight/2),c:Us[ne.grade],g:ne.grade==="#"?1:.4}},duel(N){let ne=ie("sfida");if(!N){ne.hidden=!0;return}ne.hidden=!1,ne.dataset.st=N.dead?"no":N.guest?"arriva":"scegli",ie("dt").textContent=N.dead?"Niente sfida":N.guest?"Sei stato sfidato":"Sfida un amico",ie("dn").textContent=N.dead||(N.guest?"Cerco la sfida\u2026":""),ie("dnome").value=n.nome||"",ie("dpres").hidden=!0,ie("davv").hidden=!0,ie("dok").disabled=!1,ie("dok").textContent=N.guest?"Accetta la sfida":"Crea l'invito",N.guest&&!N.dead&&(ie("dok").disabled=!0,l.open(N)),X()},duelNote(N){ie("dn").textContent=N},duelRoom(N,ne,xe){he=ne;let ue=ie("sfida");if(ue.hidden)return;$(N,ne);let Te=N.on[1-N.seat],Ie=ue.dataset.st,Ee=N.cfg;xe?(Te?ie("dn").textContent=Ie==="pronto"?N.ready[1-N.seat]?"Si comincia":`Hai accettato. ${ne[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ne[1]} ti aspetta in campo: ${se(Ee)}`:ie("dn").textContent=Ie==="pronto"?`Hai accettato. ${ne[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ne[1]} ti ha sfidato: ${se(Ee)}`,Ie==="arriva"?ie("dok").disabled=!1:Ie==="pronto"&&N.ready[N.seat]&&(ie("dok").textContent="Accettata"),ie("dv").textContent=""):Ie==="attesa"&&(ie("dn").textContent=Te?N.ready[1-N.seat]?`${j(ne[1])} ha accettato, si comincia`:`${j(ne[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(N){document.body.className="end vsend",ce=N;let ne=N.score[N.seat]>N.score[1-N.seat];he=N.names,ie("ehead").textContent=N.resa?`${N.names[1]} ha lasciato il campo`:ne?"Hai vinto":`Ha vinto ${N.names[1]}`,ie("ehead").className=ne?"promo":"",ie("evote").textContent=`${N.score[N.seat]}-${N.score[1-N.seat]}`,ie("ecat").textContent=se(N.cfg),ie("epts").innerHTML=`Scambio pi\xF9 lungo <b>${N.best}</b>`,ie("erally").textContent=ie("etop").textContent="";for(let xe of["ecode","egoals"])ie(xe).innerHTML="";ie("ecard").hidden=ie("share").hidden=!0,ie("again").textContent="Rivincita",ie("again").disabled=!1,ie("tomenu").textContent="Esci",ie("enext").textContent="",ee();{let xe=N.fluido,ue=N.solo;ie("eflu").hidden=!xe,xe&&(ie("eflu").textContent=`Fluidit\xE0: ${xe.fps} fotogrammi al secondo, ${xe.salti} saltati al minuto${ue?`. Da solo: ${ue.fps} e ${ue.salti}`:""}`)}},hisStats(N){ce&&(ce.his=N,ee())},rematch(N,ne){let xe=!N||!N.on[1-N.seat];ie("enext").textContent=xe?`${ne[1]} \xE8 uscito`:N.ready[1-N.seat]?`${ne[1]} vuole la rivincita`:N.ready[N.seat]?`Aspetto ${ne[1]}\u2026`:"",xe?ie("again").disabled=!0:N.ready[N.seat]||(ie("again").disabled=!1,ie("again").textContent="Rivincita")},ready(){ie("go").disabled=!1,ie("go").textContent="Scendi in campo",J.intro()},fail(N){oi(),ie("go").textContent=N},menu(N){document.body.className="menu",ie("resume").hidden=!N,ie("go").classList.toggle("ghost",N),ie("go").textContent=N?"Ricomincia":"Scendi in campo",G(),N||rn()}},pe=null;ie("elogo").innerHTML=`<svg viewBox="${ii.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${ii.word}"/><path fill="#3dffa0" d="${ii.mark+ii.ball}"/></svg>`;function P(N,ne){let xe=Wg(N);pe={r:N,R:xe},ce=null,ie("eflu").hidden=!0,ie("share").hidden=!1,ie("again").disabled=!1,ie("again").textContent="Ancora",ie("tomenu").textContent="Menu",document.body.className="end";let ue=n.bestRally-N.bestRally,Te=fn[N.cat].goals.map((Ee,$e)=>({g:Ee,i:$e,ok:n.goals[N.cat][$e],v:Ee.v(N)})),Ie=Te.filter(Ee=>!Ee.ok).sort((Ee,$e)=>$e.v/$e.g.n-Ee.v/Ee.g.n)[0];ie("ehead").innerHTML=ne.promo?`Promosso in ${ne.promo}`:Ip(xe.vote),ie("ehead").className=ne.promo?"promo":"",ie("evote").textContent=String(xe.vote).replace(".",","),ie("ecat").textContent=[fn[N.cat].name,S(N)].filter(Boolean).join(" \xB7 "),ie("epts").innerHTML=`<b>${ki(N.pts)}</b> punti${ne.record?" <em>record</em>":""}`,ie("erally").innerHTML=`<b>${N.bestRally}</b> tocchi di fila${ne.rallyRecord?" <em>record</em>":""}`,ie("etop").innerHTML=`<b>${N.top}</b> km/h`,ie("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+xe.rows.map(Ee=>`<tr><th>${Ee.name}</th><td>${Ee.n}</td><td class="g">${Ee.h}</td><td>${Ee.err}</td><td>${Ee.pos}</td><td>${Ee.eff}</td></tr>`).join(""),ie("ecode").innerHTML=N.code.slice(-36).map(Ee=>`<b class="${Yg[Ee[1]]}">${Ee}</b>`).join(""),ie("egoals").innerHTML=Te.map(Ee=>`<li class="${Ee.ok?"ok":""}"><span>${Ee.g.t}</span><i>${Ee.ok?"fatto":`${ki(Math.min(Ee.v,Ee.g.n))} su ${ki(Ee.g.n)}`}</i></li>`).join(""),ie("enext").textContent=ne.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":ne.stars.length?`${Ci[ne.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:ue>0&&ue<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${ue===1?"un tocco":ue+" tocchi"}.`:Ie?`Per salire di categoria manca: ${Ie.g.t}.`:"",ie("ecard").hidden=!0,ie("share").textContent="Condividi il tabellino"}let S=N=>[N.mode?ja[N.mode].name:"",N.place!=="palestra"?zs.find(ne=>ne.id===N.place)?.name:""].filter(Boolean).join(" \xB7 "),B=()=>{let{r:N,R:ne}=pe;return`${c_} ${fn[N.cat].name}${S(N)?", "+S(N):""}, voto ${String(ne.vote).replace(".",",")}
${ki(N.pts)} punti, scambio di ${N.bestRally} tocchi
${N.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${Dp}/`};function k(){let{r:N,R:ne}=pe,xe=document.createElement("canvas");xe.width=1080,xe.height=1350;let ue=xe.getContext("2d"),Te="italic 900 ",Ie='"Sofia Extra",sans-serif',Ee='"Sofia Text",sans-serif',$e=ue.createLinearGradient(0,0,500,1350);$e.addColorStop(0,"#23184f"),$e.addColorStop(.45,"#0d0c18"),$e.addColorStop(1,"#07080c"),ue.fillStyle=$e,ue.fillRect(0,0,1080,1350);let $t=ue.createRadialGradient(860,240,0,860,240,560);$t.addColorStop(0,"#6d4cff88"),$t.addColorStop(1,"#6d4cff00"),ue.fillStyle=$t,ue.fillRect(0,0,1080,900);let Ft=(vn,z,le,fe,Ae="#fff",ge="left")=>{ue.font=fe,ue.fillStyle=Ae,ue.textAlign=ge,ue.fillText(vn,z,le)};ue.save(),ue.translate(66,62),ue.scale(.352,.352),ue.translate(-ii.box[0],-ii.box[1]),ue.fillStyle="#fff",ue.fill(new Path2D(ii.word),"evenodd"),ue.fillStyle="#3dffa0",ue.fill(new Path2D(ii.mark+ii.ball)),ue.restore(),Ft(fn[N.cat].name,1008,398,"700 42px "+Ee,"#b9a8ff","right"),Ft(String(ne.vote).replace(".",","),1008,250,Te+"270px "+Ie,"#3dffa0","right"),Ft(Ip(ne.vote),1008,340,"700 42px "+Ee,"#fff","right"),Ft(ki(N.pts),72,520,Te+"190px "+Ie),Ft(`punti \xB7 scambio di ${N.bestRally} tocchi \xB7 ${N.top} km/h`,76,578,"700 42px "+Ee,"#d9d6ea"),S(N)&&Ft(S(N),76,630,"700 36px "+Ee,"#b9a8ff");let Zn=690;["Tot","#","Err","Pos%","Eff%"].forEach((vn,z)=>Ft(vn,482+z*127,Zn,"700 36px "+Ee,"#a9a4c4","right"));for(let vn of ne.rows)Zn+=86,ue.fillStyle="#ffffff14",ue.fillRect(72,Zn-62,936,74),Ft(vn.name,92,Zn-10,"700 46px "+Ee),[vn.n,vn.h,vn.err,vn.pos,vn.eff].forEach((z,le)=>Ft(String(z),482+le*127,Zn-8,Te+"60px "+Ie,le===1?"#3dffa0":"#fff","right"));return Zn=1040,N.code.slice(-24).forEach((vn,z)=>Ft(vn,72+z%12*79,Zn+Math.floor(z/12)*78,Te+"58px "+Ie,Us[vn[1]])),Ft("La prossima \xE8 tua?",72,1242,Te+"84px "+Ie),Ft(Dp,76,1300,"700 38px "+Ee,"#b9a8ff"),xe}ie("share").onclick=async()=>{let N=k(),ne=await new Promise(Te=>N.toBlob(Te,"image/png")),xe=new File([ne],"tabellino.png",{type:"image/png"});if(ri&&navigator.canShare?.({files:[xe]}))try{await navigator.share({files:[xe],text:B()});return}catch(Te){if(Te.name==="AbortError")return}let ue=!1;try{await navigator.clipboard.writeText(B()),ue=!0}catch{}ie("ecard").src=N.toDataURL("image/png"),ie("ecard").hidden=!1,ie("share").textContent=ue?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",ie("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ie("again").onclick=()=>{if(!ce){e();return}ie("again").disabled=!0,ie("again").textContent="Aspetto\u2026",l.again()},ie("tomenu").onclick=()=>{ce?(ce=null,l.leave()):J.menu(!1)};let I=n.sel,E=!1,_=null;function L(){let N=fn[I],ne=I<=n.cat;ie("cgoals").innerHTML=N.goals.map((xe,ue)=>`<li class="${n.goals[I][ue]?"ok":""}">${xe.t}</li>`).join(""),ie("cnote").textContent=ne?I===n.cat?I<fn.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${fn[I+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${fn[I-1].name}.`}function G(){I=n.sel,ie("cats").innerHTML=fn.map((ue,Te)=>`<button data-c="${Te}" aria-pressed="${Te===I}" class="${Te>n.cat?"lk":Te<n.cat?"dn":""}">${ue.name}</button>`).join(""),L(),ie("cats").querySelectorAll("button").forEach(ue=>ue.onclick=()=>{I=+ue.dataset.c,I<=n.cat&&(n.sel=I,s()),ie("cats").querySelectorAll("button").forEach(Te=>Te.setAttribute("aria-pressed",Te===ue)),L()});let N=ie("cats").querySelector("[aria-pressed=true]");N&&(ie("cats").scrollLeft=N.offsetLeft-ie("cats").clientWidth/2+N.offsetWidth/2),ie("tour").hidden=!Kg.includes(n.place);let ne={sc:n.place,bl:n.ball},xe=(ue,Te)=>`<button class="card ${Te}${ne[Te]===ue.id&&ue.on?" on":""}" ${ue.on?`data-id="${ue.id}" aria-pressed="${ne[Te]===ue.id}"`:"disabled"}>${ue.img?`<img src="${ue.img}" alt="" decoding="sync">`:Te==="sc"?u_(ue.beach):`<span class="ph">${Zg}</span>`}<div><b>${ue.name}</b><small>${ue.sub}${ue.tag?`<br>${ue.tag}`:""}</small></div>${ue.on?"":"<em>In arrivo</em>"}</button>`;ie("scenes").innerHTML=zs.map(ue=>xe(ue,"sc")).join(""),ie("balls").innerHTML=Qg.map(ue=>xe(ue,"bl")).join(""),ie("modes").innerHTML=ja.map((ue,Te)=>`<button data-id="${Te}" aria-pressed="${n.mode===Te}"><b>${ue.name}${ue.k>1?` <i>punti \xD7${String(ue.k).replace(".",",")}</i>`:""}</b><small>${ue.sub}</small></button>`).join("");for(let[ue,Te]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Ie=[...ie(ue).querySelectorAll("[data-id]")],Ee=$e=>Ie.forEach($t=>{$t.setAttribute("aria-pressed",$t===$e),Te!=="mode"&&$t.classList.toggle("on",$t===$e)});Ie.forEach($e=>$e.onclick=async()=>{if(E){_=$e;return}if($e.getAttribute("aria-pressed")==="true")return;E=!0;let $t=Ie.find(fe=>fe.getAttribute("aria-pressed")==="true"),Ft=ie("go"),Zn=ie("veil");Ee($e),ie("resume").hidden||(ie("resume").hidden=!0,Ft.classList.remove("ghost"),Ft.textContent="Scendi in campo");let vn=Ft.textContent,z=setTimeout(()=>{Ft.disabled=!0,Ft.textContent=Te==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",$e.classList.add("ld")},350);Te==="place"?(Zn.classList.add("on"),await new Promise(fe=>setTimeout(fe,170))):await new Promise(fe=>setTimeout(fe,0));let le=!0;try{await o(Te,Te==="mode"?+$e.dataset.id:$e.dataset.id)}catch{le=!1}if(clearTimeout(z),$e.classList.remove("ld"),Ft.disabled=!1,Ft.textContent=le?vn:"Non si carica, riprova",le||Ee($t),ie("tour").hidden=!Kg.includes(n.place),requestAnimationFrame(()=>Zn.classList.remove("on")),E=!1,_){let fe=_;_=null,fe.click()}})}ie("shots").innerHTML=Object.entries(Ci).map(([ue,Te])=>{let Ie=n.shots[ue]||0,Ee=Vu(Ie),$e=qg[Math.min(2,Ee)],$t=Ee>=3?1:Ie/$e;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Jg[ue]}"/></svg><div><b>${Te.name}</b><small>${ri?Te.how:Te.key}</small><span class="st" style="--p:${$t}">${Ee>=3?`${Ie} #, padronanza completa`:`${Ie} su ${$e} #`}<i>${"\u2605".repeat(Ee)}${"\u2606".repeat(3-Ee)}</i></span></div></div>`}).join(""),ie("tot").innerHTML=n.runs?`Record <b>${ki(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${ki(n.total)}</b>`:""}ie("tour").onclick=async()=>{if(E)return;E=!0;let N=ie("tour"),ne=N.textContent;N.disabled=!0,N.textContent="Apro le porte\u2026",await new Promise(xe=>setTimeout(xe,30));try{oi(),await c()}catch(xe){console.error(xe),N.textContent="Non si carica, riprova",N.disabled=!1,E=!1;return}N.textContent=ne,N.disabled=!1,E=!1};let re=ie("tut"),V=ri?"Tocca":"Clic o spazio",w={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},T={drive:"Tieni premuto e rilascia, senza frustate",topspin:ri?"Frusta il dito in gi\xF9 al rilascio":"Frusta in gi\xF9 o tieni \u2193",cut:ri?"Frusta di lato al rilascio":"Frusta di lato o tieni \u2190 \u2192",roll:ri?"Frusta in su al rilascio":"Frusta in su o tieni \u2191",tip:ri?"Tocco secco, senza caricare":"Clic secco, senza caricare"},W=[["Varia i colpi: il terzo uguale di fila viene letto e vale la met\xE0.","Sei voti <b>#</b> di fila: entri in trance, punti doppi finch\xE9 non sbagli il tempo."],["Si attacca in salto. Forte e in ritardo finisce in rete: il topspin perdona di pi\xF9.","Bordata a piena carica, diagonale stretta o tocco morbido dopo due colpi forti, se puliti, chiudono il punto. Ogni tre punti recuperi un pallone."],["Un telo copre la rete: il compagno non lo vedi.","Ascolta il suo colpo e cerca la palla quando spunta da sopra il telo. In difesa hai un po' di margine in pi\xF9."]],K=N=>`<svg class="rg${N?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${N?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function Z(){let N=ja[n.mode]||ja[0],ne=[["Schiacciata",n.mode?"in salto":"attacco","<b>Tieni premuto</b> per caricare, <b>rilascia</b> sul verde",1],["Palleggio","alzata",`<b>${V}</b> sul verde: alzi per il compagno`,0],["Bagher","difesa",`<b>${V}</b> sul verde quando attacca lui`,0]];re.innerHTML=`<div class="pan"><p class="tk">Come si gioca</p><h2 id="th">${N.name}</h2><p class="ts">Il compagno ti alza la palla e cominci tu. Premi quando l'anello si chiude e diventa <em>verde</em>.</p>
   <ol class="tst">${ne.map(([xe,ue,Te,Ie],Ee)=>`<li>${K(Ie)}<div><b>${xe}</b><i>${ue}</i><p>${Te}</p></div></li>`).join("")}</ol>
   <h3>Mosse aggiuntive <small>sulla schiacciata, al rilascio</small></h3>
   <ul class="tsh">${Object.entries(Ci).map(([xe,ue])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Jg[xe]}"/></svg><b>${ue.name}${w[xe]?`<kbd>${w[xe]}</kbd>`:""}</b><small>${T[xe]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${ri?"<b>Muoviti</b> con il pollice sinistro, <b>colpisci</b> con il destro, anche insieme.":"<b>Muoviti</b> con WASD o trascinando, <b>Esc</b> per la pausa."}</li>${W[n.mode].map(xe=>`<li>${xe}</li>`).join("")}<li>Hai <b>tre palloni</b>. Voti: <b class="g">#</b> perfetto, <b>+</b> positivo, <b>-</b> sporco, <b class="r">=</b> errore.</li></ul>
   <div class="act"><button id="tgo" class="main">Gioca</button><button id="tback">Menu</button></div></div>`,re.hidden=!1,re.scrollTop=0,ie("tgo").onclick=()=>{te(),e()},ie("tback").onclick=te,ri||ie("tgo").focus({preventScroll:!0})}let te=()=>{re.hidden=!0,re.innerHTML=""},de=()=>{if(!ie("resume").hidden){e();return}re.hidden&&Z()};addEventListener("keydown",N=>{re.hidden||!["Space","Enter","Escape"].includes(N.code)||(N.stopImmediatePropagation(),N.preventDefault(),!N.repeat&&(N.code==="Escape"||document.activeElement?.id==="tback"&&N.code==="Enter"?te():(te(),e())))},!0),ie("go").onclick=de,ie("resume").onclick=t,ie("esc").onclick=i,ie("vol").value=n.vol,ie("vol").oninput=N=>r(+N.target.value);for(let[N,ne]of Object.entries(a))ie(N).onclick=xe=>{xe.currentTarget.textContent=ne()};let[me,be]=ii.c;ie("logo").innerHTML=`<svg viewBox="${ii.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${ii.word}"/><g clip-path="url(#lc)"><path d="${ii.cut}"/></g><path d="${ii.leg}"/></g><path class="x" d="${ii.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${ii.ball}"/></svg>`;let ae=ie("logo"),we=ae.querySelector(".w"),Pe=ae.querySelector("rect"),ye=we.children[1],Me=we.children[2],Ce=ae.querySelector(".x"),De=ae.querySelector("circle"),Xe=ae.querySelector(".b"),it=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[me,be]],Ge=.72,at=N=>{let ne=Ds(N,0,.99999)*(it.length-1),xe=Math.floor(ne),ue=ne-xe,Te=Ie=>it[Ds(Ie,0,it.length-1)];return[0,1].map(Ie=>{let Ee=Te(xe-1)[Ie],$e=Te(xe)[Ie],$t=Te(xe+1)[Ie],Ft=Te(xe+2)[Ie];return .5*(2*$e+($t-Ee)*ue+(2*Ee-5*$e+4*$t-Ft)*ue*ue+(3*$e-Ee-3*$t+Ft)*ue*ue*ue)})};function ut(N){let ne=N<Ge,xe=Ds(N/Ge,0,1),ue=1/(1+11*(1-xe)),Te=((ue-1/12)/(11/12))**.62,[Ie,Ee]=ne?at(Te):[me,be],$e=N-Ge,$t=(fe,Ae)=>ne?0:Math.exp(-$e*Ae)*Math.sin($e*fe),Ft=58*$t(19,5.6),Zn=ne?0:.15*Math.exp(-$e*7)*Math.cos($e*19),vn=$t(23,6.5);Xe.setAttribute("transform",`translate(${Ie+.31*Ft} ${Ee+.95*Ft}) rotate(70) scale(${ue*(1-Zn)} ${ue*(1+Zn*.7)}) rotate(${-70+(ne?-560*(1-Te):0)}) translate(${-me} ${-be})`),De.setAttribute("transform",`translate(${Ie} ${Ee}) scale(${ue})`),De.style.display=ne?"":"none",Me.style.display=ne?"":"none",Pe.setAttribute("x",ne?Ie:1600),ye.style.display=ne?"":"none",we.setAttribute("transform",`translate(${22*vn} ${15*vn})`);let z=Ds($e/.13,0,1),le=(1-z)**2;return Ce.style.opacity=ne?0:Math.min(1,z*4),Ce.setAttribute("transform",`translate(${70*le+.31*Ft*.35} ${-250*le+.95*Ft*.35})`),N<Ge+1.15}let Y=matchMedia("(prefers-reduced-motion: reduce)").matches,Ht=0;function rn(N=.26){let ne=++Ht;return new Promise(xe=>{if(Y){ut(9),xe();return}let ue=-N,Te=0;ut(0);let Ie=Ee=>{if(ne!==Ht){xe();return}ue+=Te?Math.min(1/30,(Ee-Te)/1e3):0,Te=Ee,ut(Math.max(0,ue))?requestAnimationFrame(Ie):(ut(9),xe())};requestAnimationFrame(Ie)})}let st=ie("intro"),Tt=st.firstElementChild,Nt=ae.firstElementChild,an=!0,mn=ie("av");ut(0),Nt.style.opacity=0,Tt.append(Nt),J.busy=!1;let Yn=()=>new Promise(requestAnimationFrame),Ui=N=>new Promise(ne=>setTimeout(ne,N));function oi(){an&&(an=!1,J.busy=!1,Ht++,ut(9),Nt.style.opacity="",ae.append(Nt),st.remove())}J.intro=async()=>{let N=0,ne=performance.now(),xe=ne;for(;N<4&&ne-xe<4e3;){let Ee=await Yn();N=Ee-ne<70?N+1:0,ne=Ee}let ue=performance.now()-(window.avvioT||0);if(await Ui(Y?0:Math.max(620,1500-ue)),!an||(st.classList.add("on","via"),await Ui(Y?0:430),!an)||(Nt.style.opacity="",mn?.remove(),J.busy=!0,await rn(.05),!an)||(await Ui(Y?500:380),!an))return;let Te=Tt.getBoundingClientRect(),Ie=ae.getBoundingClientRect();st.classList.add("up"),Y||await Tt.animate([{transform:"none"},{transform:`translate(${Ie.left-Te.left}px,${Ie.top-Te.top}px) scale(${Ie.width/Te.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),oi()};for(let N of["pointerdown","keydown"])addEventListener(N,ne=>{an&&st.classList.contains("on")&&(ne.stopImmediatePropagation(),ne.preventDefault(),oi())},!0);let gn=0;ie("logo").addEventListener("pointerdown",()=>{gn=setTimeout(()=>{n.cat=fn.length-1,s(),G()},3e3)});for(let N of["pointerup","pointerleave","pointercancel"])ie("logo").addEventListener(N,()=>clearTimeout(gn));return J.logoAt=ut,J.start=de,G(),J}async function tv(n,e){let t=n.gl,i=new Uint8Array(4),r=H=>new Promise($=>setTimeout($,H)),a=H=>H.sort(($,q)=>$-q)[H.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),c=document.createElement("pre"),l=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",c.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",l.textContent="Copia i risultati",l.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",l.hidden=!0,l.onclick=()=>navigator.clipboard.writeText(c.textContent).then(()=>{l.textContent="Copiati"}),s.append(o,c,l),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=0,p=0,m=()=>{document.hidden&&p++};n.gl.canvas.addEventListener("webglcontextlost",()=>d++),document.addEventListener("visibilitychange",m);let v=async()=>{for(;document.hidden;)await r(300)},f=()=>{let H=t.drawingBufferWidth,$=t.drawingBufferHeight,q=new Uint8Array(4),he=0;for(let oe=1;oe<6;oe++)for(let ce=1;ce<6;ce++)t.readPixels(H*oe/6|0,$*ce/6|0,1,1,t.RGBA,t.UNSIGNED_BYTE,q),he=Math.max(he,q[0]+q[1]+q[2]);return he<6},g=H=>{let $=performance.now();for(let q=0;q<4;q++)H();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-$)/4},x=+location.hash.split("=")[1]||12,y=async H=>{g(H),g(H);let $=[];for(let q=0;q<x;q++)$.push(g(H)),await r(0);return a($)},b=new Map(e.map(([H,$])=>[H,{nome:$,p:[],v:[]}])),R=H=>H.toFixed(1).padStart(8),C=H=>Math.min(...H),O=H=>Math.max(...H),M=H=>H.length>1&&O(H)>C(H)*1.12,U=()=>{c.textContent=`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  visita   giro disturbato
`+[...b.values()].filter(H=>H.p.length||H.v.length).map(H=>H.nome.slice(0,18).padEnd(19)+(H.p.length?R(C(H.p)):"       -")+(H.v.length?R(C(H.v)):"       -")+(M(H.p)||M(H.v)?"   "+[M(H.p)?"partita "+O(H.p).toFixed(1):"",M(H.v)?"visita "+O(H.v).toFixed(1):""].filter(Boolean).join(", "):"")).join(`
`)+(A.length?`

Scartati:
`+A.join(`
`):"")},A=[],F=async(H,$,q,he)=>{for(;t.getError()&&!t.isContextLost(););let oe=d,ce=p,se=await y(q);q();let ee=f(),X=t.getError();await r(0);let Q=t.isContextLost()||d>oe?"grafica riavviata dal dispositivo":p>ce||document.hidden?"pagina non in primo piano":X?"errore grafico "+X:ee?"immagine vuota":"";return Q?A.push(`${H.nome}, ${$==="p"?"partita":"visita"}, giro ${he}: ${Q}`):H[$].push(se),!Q},j=async(H,$)=>{let q=b.get(H);if(await v(),o.textContent=`Giro ${$}: ${q.nome}\u2026`,await r(30),n.relief(1),await n.play(H),await F(q,"p",n.playStep,$),n.stop(),await n.visit(H),await F(q,"v",n.visitStep,$),n.leave(),U(),t.isContextLost()&&(await r(3e3),t.isContextLost()))throw new Error("grafica spenta dal dispositivo a "+q.nome)};try{let H=[...b.keys()];for(let $ of H)await j($,1);for(let $ of[...H].reverse())await j($,2);for(let $ of H){let q=b.get($);(M(q.p)||M(q.v)||!q.p.length||!q.v.length)&&await j($,3)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo."+([...b.values()].some($=>M($.p)||M($.v))?" Qualche giro \xE8 stato disturbato da altre app.":""),l.hidden=!1}catch(H){o.textContent="La prova si \xE8 fermata: "+H.message,l.hidden=!1}window.misura=c.textContent}var nv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),d_=nv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",p_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Up=nv||location.hostname==="sites.smartlabdesign.it",iv=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>p_[n%32]).join(""),rv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,av=n=>location.href.split("#")[0]+"#sfida-"+n;function sv(n,e,t){let i=null,r=!1,a=0,s=0,o=0,c=0,l;try{l=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{l=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${d_}/s/${n}`);m.onopen=()=>{a=0,c=performance.now(),m.send(JSON.stringify({k:"hi",id:l,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(c=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-c>7e3){c=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var f_=n=>document.getElementById(n),ht=(n=0,e=0,t=0)=>new D(n,e,t),Rr=9.81,Pc=1.78,m_=1.66,ai=7.5,Vn=new Eu({antialias:!0,powerPreference:"high-performance"});Vn.outputColorSpace=xn;Vn.toneMapping=hu;Vn.toneMappingExposure=1.05;Vn.shadowMap.enabled=!0;Vn.shadowMap.type=eu;document.body.prepend(Vn.domElement);var It=new Ji;It.background=new Ye("#3a4048");It.fog=new Ul("#a9a59c",20,90);var gw=matchMedia("(pointer:coarse)").matches,nn=new An(70,1,.03,160);nn.position.set(0,m_,0);nn.rotation.order="YXZ";It.add(nn);var Ar=!0,qe=dg(Vn,It,nn),il=()=>qe.resize(Ar),or=n=>{Bc?.tick(nn.position,ze==="visit"?kt.vede:null,n),n0?.render(qe.mezzo),qe.render(n)},n0=null,Bc=null;addEventListener("resize",il);il();var i0=n=>(n.layers.enable(1),It.add(n),n);function Oc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new zl(r);return i&&(a.colorSpace=xn),a.anisotropy=8,a}var ov=7,ga=()=>(ov=ov*16807%2147483647)/2147483647;{let n=new Ji;n.background=new Ye("#30343f");let e=(t,i,r,a,s,o,c="#ffffff")=>{let l=new je(new Wt(a,s),new Ti({color:new Ye(c).multiplyScalar(o),side:qt}));l.position.set(t,i,r),l.lookAt(0,0,0),n.add(l)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),It.environment=new As(Vn).fromScene(n,.03).texture,It.environmentIntensity=.62}i0(new $l("#dfe8ff","#6b4a30",.75));var Sn=new vs("#fff3e2",2.3);Sn.position.set(-3.5,9,-1);Sn.target.position.set(0,0,-3.6);Sn.castShadow=!0;Sn.shadow.mapSize.set(2048,2048);Sn.shadow.bias=-4e-4;Sn.shadow.normalBias=.02;Object.assign(Sn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});Sn.shadow.radius=4;i0(Sn);It.add(Sn.target);var Qo=new vs("#ffdcae",1.5);Qo.position.set(-9,8,-10);i0(Qo);var rl=new vs("#fff4e6",1.25);rl.position.set(2,4,6);rl.target.position.set(0,1,-6);i0(rl);It.add(rl.target);var r0=new Rn;It.add(r0);var Ic=gg(r0,Oc,ga),Di=Mg(It,Oc),si=mg(It,Oc),kt=Eg(It,Di.pano,Di.campo);n0=vg(Vn,It,nn,()=>[Di.parts[0],al,Bc.mesh,ts,ns,kc,hl,...Uc]);Bc=bg(It,Vn);var Xo={},Hu={};function Pv(n){for(let a in Xo)a!=="palestra"&&a!==n&&(Hu[a].dispose(),delete Xo[a],delete Hu[a]);if(Xo[n])return Xo[n];let e=[];It.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==It;)s=s.parent;s!==r0&&s!==Di.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new fo(256,{type:yn}),i=new po(.1,120,t);i.position.set(0,1.7,-3.5),It.add(i),i.update(Vn,It),It.remove(i);let r=new As(Vn);Hu[n]=r.fromCubemap(t.texture),Xo[n]=Hu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Xo[n]}var Fn="palestra",Yp=!1,el="",Zp=null;function Iv(){if(hg(Fn,el),document.documentElement.classList.toggle("chiaro",!!_r[Fn]&&_r[Fn].sera!==el),Bo.ora?.(Nr.orVetri.value),Di.sole(qe.finestre,qe.finestre.macchia.value),Zp&&(Sn.color.set(Zp.lsole),_r[Fn]&&_r[Fn].sera!==el)){let n=Nr.orScena.value;Sn.color.r*=n.x,Sn.color.g*=n.y,Sn.color.b*=n.z}}setInterval(()=>{ze==="menu"&&gp(Fn)!==el?es(Fn).catch(()=>{}):Iv()},2e4);async function es(n){let e=gp(n);kt.free(n+e);let t=_g[n]?n:null,i=t?await Di.load(t,Vn,e):null;Fn=t||"palestra",el=e,r0.visible=!t,Di.group.visible=!!t,qe.place(i,Fn,e),si.black=t==="fiume",Sn.position.set(...t==="arena"?[-5.5,9,-1]:t?[-1.6,10,-2.2]:[-3.5,9,-1]),Sn.color.set(t==="arena"?"#fff1dc":t?"#fff8ee":"#fff3e2"),Sn.intensity=t?1.75:2.3,Qo.intensity=t?1.15:1.5,Qo.color.set(t==="arena"?"#8ea8ff":t?"#fff0dc":"#ffdcae"),rl.intensity=t?.95:1.25,i?.sole&&(Sn.position.set(i.sole[0]*10.5,i.sole[1]*10.5,i.sole[2]*10.5-3.6),Sn.color.set(i.lsole),Sn.intensity=i.isole,Qo.color.set(i.lrim),Qo.intensity=i.irim,rl.intensity=i.ifill),Zp=i?.sole?i:null,Yp=i?.floor==="sand",Z1(i);{let r=i?.sole&&i.sole[1]<.5,a=Sn.shadow.camera,s=r?7.4:4.6,o=r?4.6:7.4;a.right!==s&&(a.left=-s,a.right=s,a.top=o,a.bottom=-o,a.updateProjectionMatrix())}Iv(),si.beach=i?.rete||null,Ut.sand=Yp?Fn==="cervia"?"mare":"brezza":null,n0.on=i?.riflesso||0,Bc.set(Sg[Fn]||qe.fari||[]),It.environment=Pv(Fn),It.environmentIntensity=t?1.1:1.25;{let r=i?.box;Ut.space=i?.eco===0?null:i?.eco||(r?[r[3]-r[0],r[4],r[5]-r[2],-r[2],t==="arena"]:null)}}It.environment=Pv("palestra");It.environmentIntensity=1.25;var Dv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Gt=.105,Ue=new je(new Qi(Gt,24,16),new Et({color:"#e8a623",roughness:.46})),Yu=null;async function Dc(n="v200w"){if(n===Yu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=73`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Zt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return nr(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=xn),v.needsUpdate=!0,v},[o,c,l]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new dt;h.setAttribute("position",new rt(a("pos",Float32Array),3)),h.setAttribute("normal",new rt(a("nor",Float32Array),3)),h.setAttribute("uv",new rt(a("uv",Float32Array),2)),h.setIndex(new rt(a("idx",Uint16Array),1));let u=Yu&&[Ue.geometry,Ue.material];Yu=n,Ue.geometry=h,Ue.material=Dv(new Et({map:o,normalMap:c,roughnessMap:l,normalScale:n==="v200w"?new Se(1.5,-1.5):new Se(1,-1),roughness:1,envMapIntensity:1}));let d=new dt;d.setAttribute("position",new rt(a("gp",Float32Array),3)),d.setAttribute("color",new rt(a("gc",Float32Array),3)),d.setIndex(new rt(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Uc)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Ue.castShadow=!0;It.add(Ue);var Hr={v:0,dir:ht(0,0,1)},lv=new Ne,zp=new Ne,cv=new ot;Ue.matrixAutoUpdate=!1;function Uv(){if(Ue.updateMatrix(),Hr.v>.004){cv.setFromUnitVectors(ht(0,0,1),Hr.dir);let n=Hr.v;zp.makeRotationFromQuaternion(cv),lv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(zp).multiply(zp.clone().invert());let e=Ue.position.clone();Ue.matrix.setPosition(0,0,0).premultiply(lv).setPosition(e.x,e.y,e.z)}}var g_=new Qi(Gt,22,14),Uc=Array.from({length:16},(n,e)=>{let t=new je(g_,Ue.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,It.add(t),t}),Zu=ht();function v_(n){let e=Ar&&n>9.5&&ze==="play"&&zt<=0&&Ri<=0;Uc.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Uc.length;t.position.copy(Ue.position).addScaledVector(Zu,-r*Math.min(.046-.016*xa,ct)),t.quaternion.copy(Ue.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*xa)*Math.min(1,(n-9.5)/3)})}var al=new je(new Wt(.5,.5),new Ti({map:Oc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));al.rotation.x=-Math.PI/2;It.add(al);var ts=new Rn;ts.position.set(0,0,-ai);It.add(ts);var Ct=null,_t=null,ns=new Rn;ns.rotation.y=Math.PI;It.add(ns);async function x_(){let n=async(c,l)=>{let h=await fetch(c);if(!h.ok)throw new Error(c+" "+h.status);return h[l]()},e=new gs,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=73").then(jc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let c of[r,a])c.colorSpace=xn,c.anisotropy=8;Ct=new lc(ts,t,Pc),ts.updateMatrixWorld(!0),_t=new lc(ns,t,Pc,{lu:ks,lf:Qu,half:.18}),ns.updateMatrixWorld(!0);let s=(c,l)=>(c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${l==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},c.customProgramCacheKey=()=>"soft"+l,c),o=[s(new Et({map:r,roughness:.62}),"skin"),s(new Et({map:a,roughness:.82,side:qt}),"cloth"),s(new Et({map:a,roughness:.76,side:qt}),"cloth"),new Et({color:"#ecebe6",roughness:.5}),new Et({color:"#131c3c",roughness:.9})];o.forEach(Dv),t.groups.forEach((c,l)=>{let h=new dt,u=c.count,d=(R,C)=>new rt(new Float32Array(i,c[R],u*C),C);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new rt(new Uint8Array(i,c.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),c.ni&&h.setIndex(new rt(new Uint32Array(i,c.idx,c.ni),1));let p=new aa(h,o[l]);p.bind(Ct.skeleton,new Ne),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Ct.root.add(p);let m=new Uint8Array(i,c.si,u*4),v=c.ni?new Uint32Array(i,c.idx,c.ni):null,f=v?c.ni:u,g=[],x=R=>{let C=m[R*4];return C>=3&&C<=13};for(let R=0;R<f;R+=3){let C=v?v[R]:R,O=v?v[R+1]:R+1,M=v?v[R+2]:R+2;!x(C)&&!x(O)&&!x(M)&&g.push(C,O,M)}let y=h.clone();y.setIndex(g);let b=new aa(y,o[l]);b.bind(_t.skeleton,new Ne),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,_t.root.add(b),b.material=o[l].clone(),b.material.colorWrite=b.material.depthWrite=!1})}var kc=new Rn;It.add(kc);var hv=ht(0,1,0),y_=ht(1,0,0),ks=.296,Qu=.258,Wu=new ot,sl=[];function __(n){let i=.636-(ks+Qu),r=s=>s>=.636?s-i:s>=.334?ks+(s-.334)*Qu/(.636-.334):s*ks/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function M_(){let n=__(await K1(new URL("./arm/",location.href).href)),e=Oc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=ga()*i,o=r*(.25+ga()*.7);for(let c=0;c<26;c++){t.strokeStyle=`rgba(16,36,76,${.25+ga()*.7})`,t.lineWidth=1+ga()*3.2;let l=c*2.1-26,h=50+ga()*95;t.beginPath(),t.moveTo(s+l*.5,o+l),t.quadraticCurveTo(s+h*.5,o+l-16,s+h,o+l-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${ga()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(ga()*i,ga()*r,1,3)},!0);for(let t of[-1,1]){let i=new Qn,r=new Qn,a=new Qn;i.add(r),r.position.y=ks,r.add(a),a.position.y=Qu;let s={vmA:{value:new Se},vmP:{value:new D(1,.5,1)},vmR:{value:new Qe},vmE:{value:ht()},vmS:{value:ht()},vmC:{value:.72}},o=qe.viewmodel(tg(n),s),c=new aa(eg(n,t),o);c.layers.enable(1),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!0,kc.add(c),c.add(i);let l=Q1(a),h=ng(n,t,i,r,a,c,l),u=b_(c,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,x])=>new Se(x,g)),p=new ps(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let x=m.getX(g),y=m.getY(g),b=m.getZ(g),R=Math.atan2(b,x),C=1+.03*Math.sin(5*R+y*38)*Pt(y,-.03,.12)+.018*Math.sin(9*R-y*60)*Pt(y,-.02,.1);m.setXYZ(g,x*C,y,b*C*.96)}p.computeVertexNormals();let v=qe.viewmodel(new Et({map:e,roughness:.82,side:qt}),s,!0),f=new je(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),sl.push({sign:t,meshes:[c,f],clavicle:i,hinge:r,wristBone:a,arc:l,digits:h,...u,u:s,mats:[o,v],shoulder:ht(),elbow:ht(),wrist:ht(),tip:ht()})}qe.rig=sl}function Pt(n,e,t){return en.smoothstep(n,e,t)}function b_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Qn,s=[0,1,2].map(()=>new Qn);a.position.y=ks,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],c=[...i.bones,a,...s],l=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let M=0;M<4;M++)d.getComponent(f,M)===1&&d.setComponent(f,M,r+3);continue}let x=(g-ks)/.085,y=Pt(-x,0,1),b=Pt(x,0,1),R=0;for(;R<2&&g>m[R+1];)R++;let C=Pt(g,m[R],m[R+1]),O=[[0,y],[r,1-y-b],[v[R],b*(1-C)],[v[R+1],b*C]];d.setXYZW(f,...O.map(M=>M[0])),p.setXYZW(f,...O.map(M=>M[1]))}return n.bind(new Dr(c,l),new Ne),{mid:a,tw:s}}var hl=new je(new Qi(.115,20,14),new Ti({colorWrite:!1,depthWrite:!1}));hl.castShadow=!0;hl.scale.set(.85,1.15,1);It.add(hl);var Ac=0,Mr=ht(),xi=n=>n.set(-n.x,n.y,-n.z);function S_(n,e){let t=new Cn().setFromQuaternion(n.W[2],"YXZ");return xi(e.set(0,(.094-.034*Ac)*Pc,(.07+.034*Ac)*Pc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Fs=ht(),jo=ht(),$o=ht(),qu=ht(),uv=ht(),yc=ht(),$a=ht(),fa=ht(),_c=new ot,dv=new ot,pv=new Ne,Fp=new ot,Xu=new ot,w_=ht();function T_(){let n=_t.side.L.arm,e=_t.side.R.arm;for(let t of sl){let i=t.sign<0?n:e;$o.copy(i.shoulder),Fs.copy(i.elbow),jo.copy(i.wrist),i.jolt&&(Fs.y+=i.jolt*.55,jo.y+=i.jolt),xi($o),xi(Fs),xi(jo),$o.y+=vi,Fs.y+=vi,jo.y+=vi,t.shoulder.copy($o),t.elbow.copy(Fs),t.wrist.copy(jo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),xi(t.tip),t.tip.y+=vi,$a.copy(i.g),fa.copy(i.n).negate(),xi($a),xi(fa),fa.addScaledVector($a,-fa.dot($a)).normalize(),yc.crossVectors($a,fa),_c.setFromRotationMatrix(pv.makeBasis(yc,$a,fa)),qu.subVectors(jo,Fs).normalize(),uv.subVectors(Fs,$o).normalize(),$a.copy(hv).applyQuaternion(_c),dv.setFromUnitVectors($a,qu).multiply(_c),t.arc.update(qu,_c),fa.copy(i.h),xi(fa);let r=(s,o)=>(yc.crossVectors(fa,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(pv.makeBasis(yc,s,w_.crossVectors(yc,s))));r(uv,Fp),r(qu,Xu),t.clavicle.position.copy($o),t.clavicle.quaternion.copy(Fp),t.hinge.quaternion.copy(Fp).invert().multiply(Xu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Wu.copy(Xu).invert().multiply(dv);let a=2*Math.atan2(Wu.y,Wu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(hv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Xu).invert().multiply(_c);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(c=>c.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((c,l)=>c.quaternion.copy(s.rest[l]).multiply(Wu.setFromAxisAngle(y_,-o*(l?1:.55))))}}}var uf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],A_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],et=uf,_e=null,ol=n=>{let e=et[n].who;do n=(n+1)%6;while(et[n].who!==e);return n},Jp=1,Kp=0,Ec=.07,ze="menu",Je=0,ct=0,We=1.5,In=ht(),tn=ht(),yt=ht(),Pn=!1,rs=0,df=0;var zc=0,Bs=0,_i=0,E_=0,Np=0,Bp=0,zt=0,Un=0,Dn=0,jn=0,Xn=0,Ri=0,Tc=0,Qp=0,Hi=0,pf=0,Cc=0,ef=0,Ns=9,ff=ht(),mf=ht(),Sr=null,yi=null,tf=0,ln={act:"set",t:9,id:"h0"},wt={act:"dig",t:9,id:"m0"},tl=()=>_t.mover,nt=jg();nt.tre??=!0;var tt=Gu(nt.sel),rr="drive",Er="drive",Vc=1,ll=1,xa=0,nf=0,Os=null,Gr=null,Wr=!1,Kt=ht(0,-Rr,0),gf=()=>Bg(tt.cat),C_=()=>en.lerp(1.3,.72,gf()),rf=()=>Math.min(1,tt.rally/45),R_=(n,e)=>e?(n==="set"?.2:.13)*en.lerp(1,.78,Math.max(gf(),rf()*.7))*(1-.38*Math.min(1,tt.rally/80)):(n==="set"?.078:.058)*C_()*(1-.28*rf()),Gi=.415,cl=.5*Rr*Gi*Gi,fv=n=>Math.abs(n)<Gi?cl*(1-(n/Gi)**2):0,zv=0,vi=0,va=0,dn=null,Wi=null,Vt=0,mv=(n,e,t)=>Vt?Math.max(n.act==="spike"?fv(n.t):0,e==="spike"&&t<Gi?fv(t):0):0,gv=(n,e,t,i)=>{if(!Vt)return n;let r=t==="spike"?Pt(i,Gi+.42,Gi+.16)*Pt(i,Gi-.1,Gi+.1):0,a=e.act==="spike"?Pt(e.t,Gi-.04,Gi+.07)*Pt(e.t,Gi+.42,Gi+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Fv=()=>{if(Vt<2||Ue.position.z>Wa)return!1;let n=nn.position,e=(Wa-n.z)/(Ue.position.z-n.z);return n.y+(Ue.position.y-n.y)*e<Ls},a0=()=>{let n=(Wa-In.z)/yt.z;return n>0&&n<We?{k:n,h:In.y+yt.y*n+.5*Kt.y*n*n-Ls-Gt}:null},nl=(n,e)=>R_(n,e)*(Vt>1&&n==="dig"?1.35:1)*(_e?n==="dig"?_e.hard?.62:1:_e.q:1);function e0(n,e){let t=a0();if(!t||!e&&t.h>=n)return;let i=n-t.h;Kt.y-=2*i/(t.k*(We-t.k)),yt.copy(tn).sub(In).divideScalar(We).addScaledVector(Kt,-.5*We)}function Gc(n,e){n.act=e,n.t=0,n.id="c"+ ++tf,(!_e||n===wt)&&P_(n===wt?"me":"him")}var wr=(n,e)=>n+Math.random()*(e-n),zn=en.clamp,L_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},vf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],s0=vf[0],ti={me:[0,0],him:[0,0]},Mi=[0,0],Ju=9;function P_(n){let[e,t,i]=s0[n],r=ti[n];if(!(n==="me"&&Ju<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=wr(.45,1.05),c=r[0]*.92+Math.cos(s)*o,l=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(c)<e&&l>t&&l<i){r[0]=c,r[1]=l;break}}}var is=()=>{let n=Math.max(3,ai-Dn-Xn);Ct.faceT=Math.atan2(-jn-Un,n),_t.faceT=Math.atan2(-Un-jn,n)};function I_(n){Ju+=n;let e=ze==="play"&&et[Je].who==="me",t=ze==="play"&&et[Je].who==="him",i=1-Math.exp(-n*4.5);if(Mi[0]||Mi[1]){Ju=0;let[r,a,s]=s0.me,o=ti.me;o[0]=zn(o[0]-Mi[0]*2.1*n,-r,r),o[1]=zn(o[1]+Mi[1]*2.1*n,a,s)}!e&&(wt.t>(Vt&&wt.act==="spike"?.46:.28)||Ju<.1)&&(jn+=(ti.me[0]-jn)*i,Xn+=(ti.me[1]-Xn)*i),!t&&ln.t>(Vt&&ln.act==="spike"?.46:.28)&&ze==="play"&&(Un+=(ti.him[0]-Un)*i,Dn+=(ti.him[1]-Dn)*i),is()}function ju(n,e,t,i){let[r,a,s]=L_[n];return[e+wr(-r,r)*i,t+wr(a,s)*i]}function Nv(n,e,t=1){Je=n,ct=0,Pn=!1,Nn=null,dn=null;let i=et[n],r=Math.min(1,rs/18),a=.7+.3*r;We=en.lerp(i.T,i.min,r)*t,In.copy(e);let s=_e?.free;_e&&(_e.free=!1),s&&i.act==="dig"&&(We=1.45);let o=i.act==="dig"&&!s?i.who==="him"?rr:Er:null,c=o&&Ci[o],l=o==="cut"?i.who==="him"?Vc:ll:0;if(i.who==="me"?(c&&(Xn=zn(Xn+c.near,-1.6,1.7),jn=zn(jn+l*.62,-2.2,2.2)),[jn,Xn]=i.act==="dig"?ju("dig",jn,Xn,a):ju(i.act,...ti.me,a),Vt&&(i.act==="spike"?(Xn=wr(1.95,2.2),jn*=.75):i.act==="set"&&(Xn+=.45)),is(),yi={act:i.act,p:_t.predict(i.act,jn,Xn,Gt),r:Gt},tn.copy(xi(yi.p.clone())),Vt&&i.act==="spike"&&(tn.y+=cl)):([Un,Dn]=i.act==="dig"?ju("dig",Un,Dn,a):ju(i.act,...ti.him,a),c&&(Un=zn(Un+(l?l*.95:zc*.55),-2.4,2.4),Dn=zn(Dn+c.near,-1.8,1.8),zc=0),Vt&&(i.act==="spike"?(Dn=wr(1.8,2.1),Un*=.75):i.act==="set"&&(Dn+=.45)),is(),tn.copy(Ct.predict(i.act,Un,Dn,Gt)),Sr={act:i.act,p:tn.clone(),r:Gt},tn.z-=ai,Vt&&i.act==="spike"&&(tn.y+=cl),Wi&&tn.set(zn(Un+Wi.s*wr(1,1.5),-4.2,4.2),Gt,Math.min(-8.2,-ai+Dn-wr(.1,.9)))),o&&(We*=zn(Math.hypot(tn.x-In.x,tn.z-In.z)/6.4,.85,1.3)*(i.who==="me"?en.lerp(1.12,.84,gf())*(1-.1*rf()):1)/(c.speed||1)),o&&i.who==="him"&&Kp&&(We=Math.hypot(tn.x-In.x,tn.z-In.z)/(Kp*(c.speed||1))),c?.time&&(We=c.time*wr(.96,1.06)),_e&&o&&(We=Math.max(.4,We)),Kt.set(0,-Rr,0),c?(Kt.y*=1+c.dip,Kt.x=l*c.side,Ka=c.spin,ya.set(-Math.sign(In.z-tn.z||1),0,0),l&&ya.set(ya.x*.55,-l*Math.sign(In.z-tn.z||1),0).normalize()):ya.set(1,.2,0).normalize(),yt.copy(tn).sub(In).divideScalar(We).addScaledVector(Kt,-.5*We),Vt&&i.act==="dig"&&i.who==="me"&&(e0(.05),tt.cat>1&&Math.random()<.05)){e0(-.02,!0);let h=a0();h&&(dn={k:h.k,kind:"tape",his:!0})}pf=Hi,Hi=Math.round(yt.length()*3.6),i.who==="me"&&o&&!c.time&&jt.rush(We),!_e&&i.who==="him"&&i.act==="spike"&&(Er=Og(fn[tt.cat].pool),ll=Math.random()<.5?-1:1),Be.cue(i.who==="me"?i.label:"",i.who==="me"&&c&&Er!=="drive"&&tt.cat<4&&Vt<2?Ci[Er].name:"")}function vv(n){let e=We-ct+(zt>0?zt:0),t=Je;for(;et[t].who!==n;)t=(t+1)%6,e+=en.lerp(et[t].T,et[t].min,Math.min(1,rs/18));return[et[t].act,e]}function xf(n,e,t){if(n!=="set"){Nv((Je+1)%6,Ue.position.clone(),t),Hr.v=n==="spike"?.24:.13,Hr.dir.copy(yt).normalize();return}zt=Ec,Jp=t,ff.copy(Ue.position),mf.copy(Ue.position).add(ht(0,.085,e==="me"?-.045:.045))}function Bv(n,e){return e.copy(In).addScaledVector(yt,n).addScaledVector(Kt,.5*n*n)}function D_(){Vt=nt.mode,si.mode=Vt,s0=vf[Vt?1:0],_t.run=Ct.run=Vt>0,Wi=dn=null,rs=0,tt=Gu(nt.sel,Vt,Fn),Be.play(tt),ti.me=[0,Vt?-.4:0],ti.him=[0,Vt?-.4:0],jn=Xn=0,ze="dead",_i=.45,Ov()}var Tr=ht();function Ov(){if(_e){G_();return}Je=5,ct=0,We=1,zt=0,Pn=!1,[Un,Dn]=ti.him,is(),Sr={act:"set",p:Ct.predict("set",Un,Dn,Gt),r:Gt},Tr.copy(Sr.p),Tr.z-=ai,Ct.mover.cut(ln.act,ln.t,"set",1),Be.cue("")}var U_=.8,Nn=null,Fc=!1,Ja=0,Za=0,yf=()=>{if(ze==="play"&&et[Je].who==="me"&&et[Je].act!=="spike"){Mf(.5);return}Fc=!0,Ja=0},Ma=()=>{Fc=!1,Ja=0};function _f(){if(!Fc)return;let n=Ja;if(Ma(),et[Je].act==="spike"){let e=aM();Mf(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function Mf(n=.65,e="drive",t=1){if(ze!=="play"||Pn||Nn||zt>0)return;let i=et[Je];if(i.who!=="me")return;let r=ct-We;if(r<-.45)return;let a=Math.abs(r)<=nl(i.act,1);if(rr=e,Vc=t,!a){Pn=!0,Be.miss(r<0?"Troppo presto":"Troppo tardi"),jt.swing(),yt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),In.copy(Ue.position),bf();return}if(r<-.01){Nn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}kv(n,r)}function kv(n,e){let t=et[Je],i=Math.abs(e),r=nl(t.act,0),a=i<=r,s=a?"#":i<=r+(nl(t.act,1)-r)*.6?"+":"-",o=eM(),c=Ci[rr];Pn=!0,Nn=null,E_=a?1:0,_e?(wf(),_e.q={"#":1,"+":.88,"-":.74}[s]):rs++,yi={act:t.act,p:xi(Ue.position.clone()),r:Gt},yi.p.y-=vi,Gc(wt,t.act),tl().cut(wt.act,0,et[ol(Je)].act,2),tl().off.fill(0,19),t.act!=="spike"&&tl().off.fill(0,9),Rc=1,_t.snap=!0,Os=t.act==="spike"?rr:null,jt.hit(Os==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?zn(Hi/60,.3,1):Os==="tip"?.3:Os==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let l=i<=r*.42;if(Wi=Vt&&t.act==="spike"&&a&&(["drive","topspin"].includes(rr)&&n>=.9&&l||rr==="cut"&&n>=.6&&l||c.time&&tt.fast&&["drive","topspin"].includes(tt.last.at(-2)))?{s:rr==="cut"?Q_():Math.random()<.5?-1:1}:null,_e&&(_e.kill=!!Wi,Wi=null),xf(t.act,"me",t.act==="spike"?(Kp=en.lerp(8.2,18.2,n)*(a?1:.93),1):en.lerp(.84,1.26,n)),Vt&&t.act==="spike"){let d=a0();if(d){let p=zv=d.h+(a?.12:-.04-.24*zn((i-r)/(nl(t.act,1)-r),0,1));p<-.13&&!Wi?dn={k:d.k,kind:"net"}:p<0&&!Wi?(e0(-.02,!0),dn={k:d.k,kind:"tape"}):e0(.03)}}if(t.act==="spike"){let d=c.time?0:n;yv(c.time?.16:en.lerp(.32,1.15,d)*(a?1:.8),"spike",Pt(d,.22,1)*(a?1:.85))}else t.act==="dig"?yv((a?1:.78)*en.lerp(.6,1.05,n)*zn(o/42,.8,1.15),"dig",.8*Pt(o,38,64)):(Mn.y.v+=.22,Mn.pitch.v+=.35);if(_e&&(t.act==="set"?Vs({k:"c"}):Wv(t.act)),dn?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(_e){tt.tot[h][s]++,t.act==="spike"&&(tt.top=Math.max(tt.top,Hi)),a?jt.note(Math.min(5,tt.hash++)):tt.hash=0,Be.tap(tt,{skill:h,grade:s,clean:l,shot:rr,kmh:t.act==="spike"?Hi:t.act==="dig"?o:0,early:e<0});return}let u=Vg(tt,{skill:h,grade:s,clean:l,shot:rr,p:n,kmh:Hi,caught:o,his:Er});df=tt.pts,a&&jt.note(tt.hash-1),u.zoneOn&&(Ut.zone=!0,nf=0),u.zoneOff&&(Ut.zone=!1),Be.touch(tt,u,{skill:h,grade:s,clean:l,shot:rr,kmh:t.act==="spike"?Hi:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Ku=[{x:0,v:0},{x:0,v:0}],ma=new Se,xv=ht(),af=ht(),Op=ht(),Vv=ht(),Gv=0,Ya=0,Hv=!1,sf=9;function yv(n,e,t=0){let i=e==="spike";Ri=(i?.085:.075)*n,Cc=(i?.2:.17)*n,Qp=(i?1.75:1.35)*n,Tc=(i?1.9:1.1)*n,ef=(i?1:.8)*n,Ns=0,af.copy(Ue.position),Vv.copy(yt),sf=0,Hv=i,Ya=t,Gv=i?t**2.4:.45*t**2,Hr.v=(i?.4:.34)*n,i?(Mn.pitch.v-=6.4*n,Mn.roll.v+=3.2*n,Mn.yaw.v+=2.9*n,Mn.y.v-=1.3*n,Mn.z.v-=1.8*n,Ku[1].v+=5*n):(Mn.y.v-=2.9*n,Mn.pitch.v-=4.2*n,Mn.roll.v+=wr(-1.6,1.6),Mn.z.v+=2.1*n,Ku[0].v-=6.5*n,Ku[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function bf(n){if(_e){V_(n||{spike:"A",set:"E",dig:"D"}[et[Je].act]);return}Wi=dn=null,ze="dead",_i=-.75,zt=0,rs=0,Kt.set(0,-Rr,0),Ut.zone=!1;let e=Hg(tt,n||{spike:"A",set:"E",dig:"D"}[et[Je].act]);Be.cue(""),Be.ground(tt),e||(Sf=!0)}function z_(){Wi=null,ze="dead",_i=-.95,zt=0,yt.addScaledVector(Kt,ct),yt.y=-yt.y*.55,yt.x*=.7,yt.z*=.7,Kt.set(0,-Rr,0),jt.bounce(1),jt.crowd(1);let n=Gg(tt);df=tt.pts,Be.cue(""),Be.point(tt,n)}function F_(){let n=dn;if(dn=null,Bv(n.k,Ue.position),_e&&n.kind==="net"&&et[(Je+5)%6].who==="him"){yt.set(yt.x*.1,-.4,-.55),Ue.position.z=Wa-Gt*1.1,Ue.position.y=Math.min(Ue.position.y,Ls-.12),si.hit(Ue.position,.34),jt.net(1),ze="dead",_i=-99,Kt.set(0,-Rr,0);return}if(n.kind==="net"){yt.set(yt.x*.1,-.4,(Ue.position.z>Wa,1*.55)),Ue.position.z=Wa+Gt*1.1,Ue.position.y=Math.min(Ue.position.y,Ls-.12),si.hit(Ue.position,.34),jt.net(1),Be.miss("In rete"),bf("A");return}si.hit(Ue.position,.13),jt.net(.45),Be.tape(),In.copy(Ue.position),In.y=Math.max(In.y,Ls+Gt),ct=0,We=n.d||wr(.72,.86),_e&&et[Je].who==="him"&&Tf(We+_e.w.rtt),Kt.set(0,-Rr,0),yt.copy(tn).sub(In).divideScalar(We).addScaledVector(Kt,-.5*We),Ka*=.3,Hi=Math.round(yt.length()*3.6)}var Sf=!1,sr=()=>performance.now()/1e3,Vr=n=>Math.round(n*1e3)/1e3,$n=null,qr=null,Nc=!1,ul=!1,Mc=null,kp=!1,Vs=n=>$n?.tx({n:_e?.n,...n}),_v=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),Ii=()=>{let n=qr?.seat||0;return[_v(qr?.names[n])||"Tu",_v(qr?.names[1-n])||"Avversario"]},$u=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),N_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&$u(n.a,2,3)&&$u(n.c,3,900)&&$u(n.e,4,60)&&$u(n.w,2,3)&&(!n.shot||Object.hasOwn(Ci,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),wf=()=>{tt.rally++,tt.bestRally=Math.max(tt.bestRally,tt.rally),rs=tt.rally/2};function Wv(n){let e=et[Je],t=e.who==="me",i=t?[jn,Xn]:[Un,Dn],r=Math.max(0,Cc),a=t?Math.max(0,Ri)*.97+.68*(r>.17?r-.085:r*r/.34):0;dn?.kind==="tape"&&(dn.d=wr(.72,.86)),Vs({k:"h",act:n,i:(Je+3)%6,d:Vr(We),l:Vr(a),a:i.map(Vr),c:[-Kt.x,Kt.y,-Kt.z].map(Vr),e:[Vr(Ka),-Vr(ya.x),Vr(ya.y),-Vr(ya.z)],shot:n==="spike"?rr:0,cut:-Vc,w:ti.me.map(Vr),net:dn?{k:Vr(dn.k),kind:dn.kind,d:dn.d}:0,hard:n==="spike"&&_e.kill?1:0}),t||Tf(We+_e.w.rtt)}function B_(n,e){let t=We-ct;_e.rx.length&&!_e.visto&&(_e.visto=!0,_e.media+=(zn(sr()-_e.nom,-.04,.16)-_e.media)*.3,_e.due=Math.min(_e.due,sr()+Math.max(.03,t/1.5)));let i=_e.due-sr();return Ri>0?ct+e:i<=n?Math.min(We,ct+n*1.7):Math.min(We,ct+zn(t*n/i,e*.4,n*1.7))}function Tf(n){_e.nom=sr()+n,_e.due=_e.nom+zn(_e.media+.02,0,.13),_e.visto=!1,_e.asked=0}function Mv(n,e){ze="play",wf(),Gc(ln,n),Ct.mover.cut(n,0,et[ol(Je)].act,2),Gr=n==="spike"?e:null,jt.hit(Gr==="tip"?"set":n,Gr==="roll"?.45:Gr==="cut"?.75:.92,!1)}function O_(n){Je=n.i,ct=0,Pn=!1,Nn=null,zt=0,_e.hard=!!n.hard,et[Je].act==="dig"&&(_e.q=1);let e=et[Je];We=n.d,In.copy(Ue.position),[ti.him[0],ti.him[1]]=n.w,n.shot&&(Er=n.shot,ll=n.cut),e.who==="me"?([jn,Xn]=n.a,is(),yi={act:e.act,p:_t.predict(e.act,jn,Xn,Gt),r:Gt},tn.copy(xi(yi.p.clone()))):([Un,Dn]=n.a,is(),tn.copy(Ct.predict(e.act,Un,Dn,Gt)),Sr={act:e.act,p:tn.clone(),r:Gt},tn.z-=ai,Tf(n.d+n.l)),Vt&&e.act==="spike"&&(tn.y+=cl),Kt.set(...n.c),Ka=n.e[0],ya.set(n.e[1],n.e[2],n.e[3]),yt.copy(tn).sub(In).divideScalar(We).addScaledVector(Kt,-.5*We),dn=n.net||null,pf=Hi,Hi=Math.round(yt.length()*3.6);let t=e.act==="dig"&&n.shot&&Ci[n.shot];e.who==="me"&&t&&!t.time&&jt.rush(We),n.act!=="set"&&(Hr.v=n.act==="spike"?.24:.13,Hr.dir.copy(yt).normalize()),Be.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Vt<2?t.name:"")}function k_(){for(;;){let n=_e.rx[0];if(!n)return;if(n.n!==_e.n){_e.rx.shift();continue}let e=ze==="play"?et[Je].who==="him"&&zt<=0&&ct>=We-1e-4:ze==="dead"&&_i>=.45&&_e.serve!==_e.seat&&ct>=We-.02;if(n.k==="c"){if(!e)return;_e.rx.shift(),Mv("set"),zt=Ec,ff.copy(Ue.position),mf.copy(Ue.position).add(ht(0,.085,.045))}else{if(n.act==="set"){if(!(ze==="play"&&zt>0&&zt<=.001))return}else{if(!e)return;Mv(n.act,n.shot)}_e.rx.shift(),O_(n)}}}function V_(n){ze="dead",_i=-99,zt=0,dn=null,Nn=null,Kt.set(0,-Rr,0),tt.tot[n]["="]++,tt.hash=0,Ma(),Vs({k:"f",why:n}),Be.cue("")}function G_(){let n=_e.serve===_e.seat;Je=_e.tre?n?0:3:n?2:5,ct=0,We=1,zt=0,Pn=!0,dn=Nn=null,_e.free=!0,_e.asked=0,_e.hard=!1,_e.q=1,tt.rally=0,rs=0,n?([jn,Xn]=ti.me,is(),yi={act:"set",p:_t.predict("set",jn,Xn,Gt),r:Gt},Tr.copy(xi(yi.p.clone())),tl().cut(wt.act,wt.t,"set",1)):([Un,Dn]=ti.him,is(),Sr={act:"set",p:Ct.predict("set",Un,Dn,Gt),r:Gt},Tr.copy(Sr.p),Tr.z-=ai,Ct.mover.cut(ln.act,ln.t,"set",1)),Be.cue("")}function H_(){ze="play",Ue.position.copy(Tr),Ka=2,wf(),yi.p=xi(Ue.position.clone()),Gc(wt,"set"),tl().cut("set",0,et[ol(Je)].act,2),Os=null,Rc=1,jt.hit("set",.5,!0),Vs({k:"c"}),xf("set","me",1)}function of(n){Be.contro(null),ze="dead",_i=-1e9,zt=0,dn=Nn=null,_e.rx.length=0,Ma(),Be.cue(""),Be.clear(),Be.hold(n)}function qv(n){_e.n=n.n,_e.serve=n.serve,_e.score=n.score,_e.rx.length=0,_e.over=!1,ze="dead",_i=-1.25,yt.set(0,0,0),Kt.set(0,-Rr,0),zt=0,dn=Nn=Wi=null,Ma(),Be.hold(""),Be.score(_e),Be.say("+",n.serve===_e.seat?"Batti tu":`Batte ${Ii()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function W_(n){let e=qr.cfg;Vt=e.mode,si.mode=Vt,s0=vf[Vt?1:0],_t.run=Ct.run=Vt>0,et=e.tre?A_:uf,_e={w:$n,tre:e.tre,seat:qr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},$n.active=!0,tt=Gu(3,Vt,Fn),tt.vs=!0,qo(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,Wr=!1,_t.onStep=Cf,Ct.onStep=(t,i)=>jt.step(i,!1),document.activeElement?.blur(),ti.me=[0,Vt?-.4:0],ti.him=[0,Vt?-.4:0],jn=Xn=Un=Dn=0,Ue.position.set(0,Gt,-ai/2-.4),Be.duel(null),Be.titolo(""),(document.hidden||!document.hasFocus())&&Be.notifica(`${Ii()[1]} ha accettato`,"La partita sta per cominciare."),Be.play(tt),qv(n),_i=-2.95,Be.clear(),Be.contro(Ii(),e,t=>{jt.note(t?4:9,t?.11:.14),t||Be.say("+",n.serve===_e?.seat?"Batti tu":`Batte ${Ii()[1]}`,"Si va a 7, con due di scarto",1.6)})}function q_(n){let e=n.to===_e.seat;_e.n=n.n,_e.serve=n.serve,_e.score=n.score,_e.rx.length=0,ze==="play"&&(yt.addScaledVector(Kt,ct),Kt.set(0,-Rr,0)),ze="dead",_i=n.win?-1.9:-1.35,zt=0,dn=Nn=null,Ma(),_e.over=n.win,n.win&&Vs({k:"s",tot:tt.tot,top:tt.top,best:tt.bestRally}),Be.cue(""),Be.score(_e);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Be.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${Ii()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function Xv(){ze="over",Ut.zone=!1,Ut.live=!1,$n.active=!1,Be.endVs({score:_e.score,seat:_e.seat,names:Ii(),mine:{tot:tt.tot,top:tt.top},his:_e.his,best:tt.bestRally,cfg:_e.cfg,resa:_e.resa,fluido:ex(),solo:nt.fluido}),Be.hold(""),!_e.resa&&_e.score[_e.seat]>_e.score[1-_e.seat]&&jt.fanfare()}async function jv(n){if(n.place!==Fn&&await es(n.place),await Dc(n.ball),Vt=n.mode,si.mode=n.mode,ze==="menu"||ze==="over"){let e=si.mode;Qa(1/60),Pf(),or(1/60),si.mode=e}}async function Af(){if(kp=!0,!Mc){for(;kp;){kp=!1,Mc=jv(qr.cfg);try{await Mc}catch(n){console.error(n),Be.duelNote("La sala non si carica, riprova"),Mc=null;return}Mc=null}$n&&ul&&!document.hidden&&$n.tx({k:"ok"})}}function X_(n){if(n.k==="room"){let e=1-n.seat,t=qr,i=n.on[e],r=i&&n.ready[e];qr=n,!_e&&!Nc&&n.phase==="lobby"&&(r&&!t?.ready[e]?bv(1):i&&!t?.on[e]?bv(0):!i&&t?.on[e]&&Be.titolo("")),Be.duelRoom(n,Ii(),Nc),_e&&ze==="over"&&Be.rematch(n,Ii()),ul&&!n.ready[n.seat]&&(n.phase!=="end"||_e?.bis)&&Af();return}if(n.k==="go"){if(!qr)return;!_e||_e.over||ze==="over"?W_(n):qv(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];$n=null,_e&&Ef(),Be.duel({guest:!0,dead:e});return}if(n.k==="bye"){_e&&ze==="over"&&Be.rematch(null,Ii());return}if(!_e){n.k==="giu"&&Be.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?ze!=="over"&&of("Linea caduta, mi ricollego"):n.k==="wait"?ze!=="over"&&of(n.who===_e.seat?"Riprendo la partita":n.off?`${Ii()[1]} si \xE8 scollegato, aspetto che torni`:`${Ii()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?N_(n)&&_e.rx.length<12?_e.rx.push(n):window.SCARTO=n:n.k==="p"?q_(n):n.k==="via"?(ze!=="over"&&(_e.resa=!0,Xv()),Be.rematch(null,Ii())):n.k==="s"&&(_e.his=n,ze==="over"&&Be.hisStats(n))}function bv(n){let e=Ii()[1]==="Avversario"?"Il tuo avversario":Ii()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>jt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Be.titolo(t),(document.hidden||!document.hasFocus())&&Be.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function j_(){document.hidden?($n.tx({k:"away"}),_e&&ze!=="over"&&of("")):($n.nudge(),_e&&(Ut.live=ze!=="over"),ul&&(ze!=="over"||_e?.bis)&&Af())}function $_({code:n,guest:e,name:t,tre:i}){Nc=!!e,ul=!e;let r=n||iv();return $n?.close(),$n=sv(r,()=>({n:nt.nome||"",host:!Nc,cfg:{mode:nt.mode,tre:nt.tre,place:nt.place,ball:nt.ball}}),X_),av(r)}function Y_(){qo(),ul=!0,$n?.tx({k:"nome",n:nt.nome||""}),Af()}function Z_(){pa(nt),$n&&!Nc&&!_e&&$n.tx({k:"cfg",cfg:{mode:nt.mode,tre:nt.tre,place:nt.place,ball:nt.ball}})}function J_(){_e&&(_e.bis=!0,$n?.tx({k:"ok"}))}async function Ef(){let n=_e;$n?.bye(),$n=qr=null,ul=!1,_e=null,Be.contro(null),Be.titolo(""),et=uf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Be.hold(""),Be.duel(null),(n||Fn!==nt.place||Yu!==nt.ball||si.mode!==nt.mode)&&(ze="menu",Ut.live=!1,Ma(),Rf(),Hc(),Be.menu(!1),vi=va=0,await jv(nt).catch(()=>{}))}function K_(){Sf=!1,ze="over",Ut.zone=!1,Ut.live=!1;let n=$g(nt,tt);Be.end(tt,n),n.promo&&jt.fanfare()}var Q_=()=>Vc,eM=()=>et[Je].act==="dig"?Hi:pf;function Sv(){let n=et[Je];Gc(ln,n.act),Ct.mover.cut(n.act,0,et[ol(Je)].act,2),Gr=n.act==="spike"?Er:null,jt.hit(Gr==="tip"?"set":n.act,Gr==="roll"?.45:Gr==="cut"?.75:.92,!1),xf(n.act,"him")}var bc=ht();function tM(n){let e=et[Je],t=ze==="play"&&e.who==="me"&&!Pn&&!Nn&&zt<=0&&We-ct<.8&&!Fv();t&&(qe.toScreen(tn,bc),Be.at(bc.x,bc.y)),Be.marker(t?{x:bc.x,y:bc.y,left:We-ct,win:nl(e.act,0)}:null,n)}var nM=()=>ze!=="play",Sc=ht(0,-9,0),wv=ht(),Tv=ht(),Vp=0,Gp=ht(),ya=ht(1,.2,0).normalize(),wc=ht(),Ka=3,Hp=0,Rc=0,Wp=0,Yo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),Mn={y:Yo(4.2,.72),pitch:Yo(4.6,.7),roll:Yo(4,.72),yaw:Yo(4.4,.72),x:Yo(3.6,.8),z:Yo(3.4,.75)},Vi=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Cf(n,e){Mn.y.v-=.14*e,Mn.pitch.v-=.05*e,Mn.roll.v+=n*.06*e,jt.step(e,!0)}var Zo=(n,e,t,i)=>Math.sin(Bs*n*.09+i)*.6+Math.sin(Bs*e*.09+i*2.1)*.4;function iM(n,e,t,i){let r=ze==="play"&&et[Je].who==="me"&&t==="spike"&&!Pn&&zt<=0;Fc&&r&&!Nn&&(Ja=Math.min(1,Ja+e/U_));let a=r&&(Fc||Nn)?Pt(Nn?Nn.p:Ja,0,1):0;Za+=(a-Za)*(1-Math.exp(-e*(a>Za?14:9)));let s=Za*(1-Pt(-i,-.16,-.02));if(s<.002)return n;let o=(c,l,h,u)=>{let d=Math.hypot(n[c]+=l*s,n[c+1]+=h*s,n[c+2]+=u*s);n[c]/=d,n[c+1]/=d,n[c+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Av(n,e,t,i){let r=Pt(e,.4,.85)*Pt(t,.35,.95),a=i?1:.4,s=Math.sin(Bs*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Bs*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Bs*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Bs*1.9+i+.5),n}function Ev(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Pt(t.t,0,.07)*(1-Pt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function rM(n,e,t){if(e!=="spike"||!Ci[Er].time||t>.6)return n;let i=Pt(.6-t,0,.28)*(Er==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var Cv=(n,e,t)=>n+en.clamp(e-n,-9*t,14*t);function Qa(n){let e=n;Ri>0?(Ri-=n,e=n*.03):Cc>0&&(Cc-=n,e=n*en.lerp(1,.32,zn(Cc/.17,0,1)));let t=(M,U)=>M&&U<.34?M==="tip"?.45:M==="roll"?.72:1:1;_e&&k_(),Bs+=e,ln.t+=e*t(Gr,ln.t),wt.t+=e*t(Os,wt.t);{let M=tt.zone&&ze==="play"?1:0;xa+=(M-xa)*(1-Math.exp(-n*(M?2.2:5))),xa<.002&&(xa=0),Ic.zone=Di.zone=qe.zone=xa,M&&(nf-=n)<=0&&(nf=1.05,jt.heart())}if(ze==="play"&&zt>0){zt-=e;let M=1-Math.max(0,zt)/Ec;Ue.position.lerpVectors(ff,mf,M*M),Ue.position.y-=Math.sin(Math.min(1,M*2)*Math.PI)*.018,zt<=0&&_e&&et[Je].who==="him"?zt=5e-4:zt<=0&&(Ka=.8,Nv((Je+1)%6,Ue.position.clone(),Jp),Jp=1,_e&&Wv("set"))}else if(ze==="play"){let M=et[Je],U=_e&&M.who==="him";U?ct=B_(n,e):ct+=e*(Nn?Nn.rate:1);let A=(M.act==="dig"?.045:.12)/Math.hypot(yt.x+Kt.x*We,yt.y+Kt.y*We,yt.z);Bv(U&&ct>=We?We+A*(1-Math.exp(-Math.max(0,sr()-_e.due)/A)):ct<=We?ct:M.who==="me"?We+A*(1-Math.exp((We-ct)/A)):We,Gp),Ue.position.copy(Gp),dn&&ct>=dn.k?F_():(M.who==="me"&&!Pn&&ct>We&&(yi.p.copy(xi(Gp.clone())),yi.p.y-=vi),Nn&&ct>=We?(ct=We,Ue.position.copy(tn),kv(Nn.p,Nn.err)):U?sr()-Math.max(_e.due,_e.asked||0)>3.5&&(_e.asked=sr(),Vs({k:"x"})):M.who==="him"&&ct>=We?(Ue.position.copy(tn),Wi?z_():Sv()):M.who==="me"&&!Pn&&ct>We+nl(M.act,1)&&(Pn=!0,Gc(wt,M.act),wt.t=ct-We,Be.miss("Non l'hai toccata"),jt.swing(),In.copy(Ue.position),yt.addScaledVector(Kt,ct),ct=0,bf()))}else if(ze==="dead")if(_i+=e,_i<.45&&_i-e<=.45)yt.y-=Rr*e,Ue.position.addScaledVector(yt,e),Ue.position.y<Gt&&(Ue.position.y=Gt,yt.y<-.6&&jt.bounce(Math.min(1,-yt.y/6)),Yp?(yt.y*=-.16,yt.x*=.35,yt.z*=.35):(yt.y*=-.62,yt.x*=.8,yt.z*=.8));else{if(_e?.over){Xv();return}if(Sf){K_();return}_i-e<.45&&(Be.clear(),Ov()),ct+=e;let M=Math.min(1,ct/We),U=M<.35?0:(M-.35)/.65;Ue.position.set(Tr.x,Tr.y,Tr.z);let A=1.08;M<.35?Ue.position.y=A:Ue.position.y=A+(Tr.y-A)*U+4*.55*U*(1-U);let F=_e&&_e.serve===_e.seat;Ue.position.z+=(F?-.1:.1)*(1-U),_e?M>=1&&F?H_():ct>We+4&&sr()-(_e.asked||0)>4&&(_e.asked=sr(),Vs({k:"x"})):M>=1&&(ze="play",Ue.position.copy(Tr),Ka=2,Sv())}else ze==="menu"&&Ue.position.set(0,1.05,-ai+.32);Ue.rotateOnWorldAxis(ya,e*Ka),Hr.v*=Math.exp(-e*26),Uv(),Zu.copy(yt),ze==="play"&&Zu.addScaledVector(Kt,ct),v_(Zu.length()),al.position.set(Ue.position.x,.006,Ue.position.z),al.material.opacity=Ar?0:en.clamp(1-Ue.position.y/4,.15,1),si.update(e),Di.tick(e),I_(e);let i="set",r=9,a="spike",s=9;if(ze==="play"){if([i,r]=vv("him"),[a,s]=vv("me"),et[Je].who==="me"&&Pn&&zt>0)s=9;else if(et[Je].who==="me"&&!Pn){let M=a==="spike"?.035:.012;s<M&&(s=M*Math.exp((s-M)/M*.5))}}else ze==="dead"&&_i>=.45&&(_e&&_e.serve===_e.seat?(a="set",s=Math.max(.001,We-ct)):r=Math.max(.001,We-ct));if(ze==="play"&&zt>0)if(et[Je].who==="him"){let M=ol(Je);i=et[M].act,r=9}else a=et[ol(Je)].act,s=9;Ct.feet(e,ln.act,ln.t,ln.id,i,r,"n"+tf+i+(ze==="dead"),Un,Dn);{let M=mv(ln,i,r),U=mv(wt,a,s);vi>.05&&U<=.05&&Cf(1,1.5),va>.05&&M<=.05&&jt.step(1,!1),va=M,vi=U,ts.position.y=va,ns.position.y=vi,Ct.air=Pt(va,.02,cl*.75),_t.air=Pt(vi,.02,cl*.75)}wc.copy(Ue.position),wc.z+=ai,wc.y-=va;let o=Math.max(Sr&&i===Sr.act&&r<9?mp(i,0,r):0,ln.act&&ln.t<.2?1-Pt(ln.t,ln.act==="set"?Ec:0,ln.act==="set"?.18:.11):0);Hp=Cv(Hp,o,e);let c=Sr?{...Sr,p:ln.t<.2&&zt>0&&et[Je].who==="him"?wc:Sr.p}:null;Ct.pose(gv(Ev(rM(Av(Ct.mover.update(e,ln.act,ln.t,i,r),ln.t,r,1.3),i,r),Gr,ln,ll),ln,i,r),e,wc,c,Hp);let l=Math.max(yi&&a===yi.act&&(!Pn||ze==="dead"&&_e&&_i>=.45)&&s<9?mp(a,0,s):0,wt.t<.2?1-Pt(wt.t,wt.act==="set"?Ec:0,wt.act==="set"?.2:.11):0);Rc=Cv(Rc,l,e),_t.feet(e,wt.act,wt.t,wt.id,a,s,"m"+tf+a+(ze==="dead"),jn,Xn);let h=Av(tl().update(e,wt.act,wt.t,a,s),wt.t,s,0),u=xi(Ue.position.clone());u.y-=vi,iM(h,e,a,s),Ev(h,Os,wt,Vc),gv(h,wt,a,s),_t.pose(h,e,u,yi?{...yi,p:zt>0&&et[Je].who==="me"?u:yi.p}:null,Rc);for(let[M,U]of[[0,"L"],[1,"R"]]){let A=Ku[M],F=n/4;for(let j=0;j<4;j++)A.v+=(-7100*A.x-58*A.v)*F*(Ri>0?.12:1),A.x+=A.v*F*(Ri>0?.12:1);_t.side[U].arm.jolt=A.x}T_(),S_(_t,Mr),Mr.y+=vi,hl.position.set(Mr.x,Mr.y+.02,Mr.z+.17);for(let M in Mn){let U=Mn[M],A=4,F=e/A;for(let j=0;j<A;j++)U.v+=(-U.k*U.x-U.c*U.v)*F,U.x+=U.v*F}let d=Ue.position.x-Mr.x,p=Ue.position.y-Mr.y,m=Math.max(.8,Mr.z-Ue.position.z),v=ze==="play"&&et[Je].who==="me",f=v&&et[Je].act==="dig"&&!Pn?Pt(-(We-ct),-.45,-.12):wt.act==="dig"&&wt.t<.5?1-Pt(wt.t,.25,.5):0,g=ze==="menu"?-.03:zn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let x=v&&wt.act==="set"&&zt>0||v&&et[Je].act==="set"&&!Pn?Pt(-(We-ct),-.65,-.15):wt.act==="set"&&wt.t<.3?1-Pt(wt.t,.1,.3):0;g+=(.16-g)*x;{let M=_e?.tre&&v&&!Pn&&et[(Je+5)%6].who==="me"&&zt<=0?Pt(We-ct,.1,.34):0;Wp+=(M-Wp)*(1-Math.exp(-e*9)),g+=(zn(Math.atan2(p,m)*.62,-.1,.62)-g)*Wp}Ac+=(f-Ac)*(1-Math.exp(-e*9)),qe.back=.4-.33*Ac-.12*x,Np+=(g-Np)*(1-Math.exp(-e*8)),Bp+=(zn((-Math.atan2(d,m)-_t.face)*(v&&et[Je].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Bp)*(1-Math.exp(-e*8));let y=Pt(_t.hip.distanceTo(wv)/Math.max(e,.001),.6,2.2);wv.copy(_t.hip),Vp+=(y-Vp)*(1-Math.exp(-e*7));let b=Vi*(9e-4+.0016*Vp),R=new Cn().setFromQuaternion(_t.W[2],"YXZ");{let M=Math.max(1-Pt(wt.t,.2,.45),v&&!Pn?Pt(-(We-ct),-.4,-.15):0),U=Sc.distanceTo(Mr)>.6;Sc.lerp(Mr,U?1:1-Math.exp(-e*en.lerp(11,60,M)))}nn.position.set(Sc.x+Mn.x.x*Vi+Zo(17,29,43,1)*b*.8,Sc.y+Mn.y.x*Vi+Zo(19,31,47,2)*b*.9,Sc.z+Mn.z.x*Vi+Zo(15,27,41,3)*b*.6),nn.rotation.set(Np+Mn.pitch.x*Vi+Zo(21,33,52,4)*b,_t.face+Bp+Mn.yaw.x*Vi+Zo(18,31,49,5)*b,-R.z*.45*Vi+Mn.roll.x*Vi+Zo(16,28,45,6)*b*1.2),Ri<=0&&(Qp*=Math.exp(-n*6.2),Tc*=Math.exp(-n*en.lerp(9,4.6,Ya)),Tc<.06&&(Tc=0)),ef*=Math.exp(-n*(Ri>0?1:9)),Ns+=n,qe.kick=1-zn(.115*Qp*Vi,0,.205)+.075*Za*Vi,qe.hit=ef*Vi,qe.freeze=Ri>0;{let M=Gv*Vi,U=Ns/.6;qe.toScreen(af,xv,ma),qe.rings[0].set(ma.x,ma.y,.19+(.45+.85*M)*(1-Math.exp(-Ns*4.2)),U<1?M*Pt(Ns,0,.07)*(1-U)**1.4:0),Ri<=0&&(sf+=e),[.035,.08,.14].forEach((A,F)=>{let j=sf-A,H=qe.rings[F+1];if(!Hv||M<=0||j<=0||j>.46){H.w=0;return}Op.copy(af).addScaledVector(Vv,A);let $=Op.distanceTo(nn.position);qe.toScreen(Op,xv,ma),H.set(ma.x,ma.y,(Gt*1.35+.5*(1-Math.exp(-j*6)))/Math.max(.5,$),M*.95*Pt(j,0,.08)*(1-j/.46)**1.4)}),qe.flutter.value.set(.0075*M*Math.exp(-Ns*5.5),Ns)}qe.rush=(Ar?1:.6)*Vi*(.045+.06*Ya)*Tc,qe.toScreen(ts.position.clone().setY(1.3),Tv,qe.focus);let C=wt.act!=="set"&&!nM()?(.45+1.05*Ya)*(1-Pt(wt.t,.1+.08*Ya,.34+.16*Ya)):0,O=v&&!Pn&&et[Je].act==="spike"?Pt(-(We-ct),-.15,-.03)*(.35+.95*Za):0;{let M=Ue.position.distanceTo(nn.position);qe.toScreen(Ue.position,Tv,ma),qe.keep.set(ma.x,ma.y,Gt/Math.max(.3,M)*1.25,Ri>0?1:0),qe.him.copy(mi.him)}qe.shutter=.04*Math.max(C,O),qe.cap=Ri>0?.05+.09*Ya:O>C?.08+.12*Za:.07+.33*Ya,qe.ball.set(Ue.position.x,Ue.position.y,Ue.position.z,Gt*(1-Hr.v*.3)),[[Ct,1],[_t,-1]].forEach(([M,U],A)=>["L","R"].forEach((F,j)=>{let H=M.side[F].foot.p;mi.feet[A*2+j].set(H.x*U,H.y+(M.side[F].foot.lift||0)+(A?va:vi)*1,H.z*U-(A?0:ai),.17)})),qe.cull.length||qe.cull.push({o:Ct.root,s:new Kn(ht(),1.5)},{o:_t.root,s:new Kn(ht(),.86)}),qe.cull[0].s.center.set(Ct.hip.x,1.1+va,Ct.hip.z-ai),qe.cull[1].s.center.set(-_t.hip.x,.72+vi,-_t.hip.z),mi.him.set(Ct.hip.x,0,Ct.hip.z-ai,Pc),mi.ball.set(Ue.position.x,Ue.position.y,Ue.position.z,Gt),tM(n)}var Cr=null,lf=0,o0=null,_a=[],dl=new Set;function aM(){for(let o of["Down","Up","Left","Right"])if(dl.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=_a.findIndex(o=>n-o[0]<140),t=_a.at(-1),i=_a[Math.max(0,e-1)];if(_a=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Rf=()=>{Cr=null,Mi=[0,0]},bn=null,Rv=(n,e)=>{let t=n/(bn?44:70),i=-e/(bn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Hc=()=>{bn=null,Mi=[0,0],Be.stick(null)};addEventListener("pointerdown",n=>{if(ze==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!bn&&n.clientX<innerWidth*.42){bn={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(bn.o,bn.o);return}ar={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(ze==="menu"||ze==="over"||Wr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!bn&&n.clientX<innerWidth*.42){bn={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(bn.o,bn.o);return}Cr===null&&(o0=n.pointerId,Cr=n.clientX,lf=n.clientY,_a=[[performance.now(),Cr,lf]],yf())}});addEventListener("pointermove",n=>{if(bn&&n.pointerId===bn.id){Mi=Rv(n.clientX-bn.o[0],n.clientY-bn.o[1]),Be.stick(bn.o,[n.clientX,n.clientY]);return}if(ar&&n.pointerId===ar.id){let e=2.6/Math.min(innerWidth,innerHeight);kt.yaw-=(n.clientX-ar.x)*e,kt.pitch=zn(kt.pitch-(n.clientY-ar.y)*e,-1.2,1.25),ar.x=n.clientX,ar.y=n.clientY;return}Cr===null||n.pointerId!==o0||(_a.push([performance.now(),n.clientX,n.clientY]),_a.length>40&&_a.shift(),n.pointerType!=="touch"&&(Mi=Rv(n.clientX-Cr,n.clientY-lf)),Math.abs(n.clientX-Cr)>42&&(zc=Math.sign(n.clientX-Cr)))});addEventListener("pointerup",n=>{if(ar?.id===n.pointerId){ar=null;return}if(bn&&n.pointerId===bn.id){Hc();return}n.pointerId===o0&&Cr!==null&&(_a.push([performance.now(),n.clientX,n.clientY]),Cr=null,bn||(Mi=[0,0]),_f())});addEventListener("pointercancel",n=>{ar?.id===n.pointerId&&(ar=null),bn&&n.pointerId===bn.id?Hc():n.pointerId===o0&&(Cr=null,bn||(Mi=[0,0]),Ma())});var pl=new Set,cf={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},$v=()=>{let n=0,e=0;for(let i of pl)n+=cf[i][0],e+=cf[i][1];let t=Math.hypot(n,e)||1;Mi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{Yv=e.shiftKey});addEventListener("keydown",n=>{cf[n.code]&&(pl.add(n.code),$v())});addEventListener("keyup",n=>{pl.delete(n.code)&&$v()});addEventListener("blur",()=>{pl.clear(),dl.clear(),Rf(),Ma()});addEventListener("keydown",n=>{if(n.code==="Space"&&ze==="visit"){n.preventDefault(),n.repeat||kt.jump();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((ze==="menu"||ze==="over")&&Wc&&!Wr&&!_e&&!Be.panel()&&n.target.tagName!=="INPUT"?ze==="menu"?Be.start():l0():Wr||yf())),n.code.startsWith("Arrow")&&(dl.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(zc=-1),n.code==="ArrowRight"&&(zc=1),n.code==="Escape"&&!Be.panel()&&(Wr?Qv():qc())});addEventListener("keyup",n=>{n.code==="Space"&&_f(),dl.delete(n.code)});var Wc=!1;function l0(){Wc&&(qo(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,Wr=!1,_t.onStep=Cf,Ct.onStep=(n,e)=>jt.step(e,!1),document.activeElement?.blur(),D_())}function sM(n){Ar=n,Sn.castShadow=Ar,Ic.fine=Ar,il(),f_("q").textContent="Qualit\xE0: "+(Ar?"alta":"veloce")}var Yv=!1,ar=null,qp=0,Zv=1,Jv=n=>{for(let e of[ts,ns,kc,Ue,hl,al])e.visible=!n;if(n)for(let e of Uc)e.visible=!1};async function Lf(){await Du().catch(()=>{}),un.relief.value=Ar?1:0,un.ampio.value=matchMedia("(pointer:coarse)").matches&&(nt.place==="panini"||nt.place==="mandela")?0:1,Ic.vicino=!0,Fn==="palestra"?kt.gym():(await kt.load(Fn,Vn,el),kt.place(Di.cfg),Fn==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{kt.spots[t]&&(kt.spots[t].name=e)})),qo(),jt.passi(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,ze="visit",Wr=!1,Jv(!0);let n=Fn!=="palestra";kt.group.visible=n,Di.walls=!n,si.mode=1,xa=0,Ic.zone=Di.zone=qe.zone=0,Zv=qe.dof,qe.dof=0;for(let e of mi.feet)e.set(0,-9,-900,.16);mi.him.set(0,0,-900,1.78),mi.ball.set(0,-9,-900,.1),qe.him.copy(mi.him),qe.rig=null,Object.assign(qe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of qe.rings)e.w=0;qe.keep.w=0,kt.go(0),Be.visit(kt.spots.map(e=>e.name),e=>kt.go(e),()=>kt.jump()),document.activeElement?.blur()}function Kv(){ze="menu",Ic.vicino=!1,un.relief.value=0,qe.kick=1,Jv(!1),kt.group.visible=!1,Di.walls=!0,si.mode=nt.mode,qe.dof=Zv,qe.rig=sl,Ut.live=!1,ar=null,Mi=[0,0],pl.clear(),Hc(),Be.menu(!1),Qa(1/60)}function t0(n){si.update(n),Di.tick(n);let e=dl,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);kt.yaw+=t*1.7*n,kt.pitch=zn(kt.pitch+i*1.2*n,-1.2,1.25);let r=kt.update(n,Mi[0],Mi[1],Yv);qp+=r,kt.atterrato&&(kt.atterrato=!1,jt.step(1,!0,kt.sotto())),qp>.78&&(qp=0,jt.step(.7,!0,kt.sotto())),kt.eye(nn.position),nn.rotation.set(kt.pitch,kt.yaw,0)}function qc(){if(ze==="visit"){Kv();return}if(_e){sr()-(_e.esc||-9)<3?Ef():(_e.esc=sr(),Be.note("Tocca di nuovo per abbandonare la sfida"));return}ze!=="play"&&ze!=="dead"||(Wr=!0,Ma(),Rf(),Hc(),Ut.zone=!1,Ut.live=!1,Be.menu(!0))}function Qv(){Wr=!1,Ut.live=!0,document.activeElement?.blur(),document.body.className="play"+(tt.zone?" zone":""),Ut.zone=!!tt.zone}var Be=ev({save:nt,go:l0,resume:Qv,pause:qc,onCat:()=>pa(nt),onVisit:()=>Lf(),duel:{can:Up,open:$_,accept:Y_,change:Z_,leave:()=>Ef(),again:J_},onPick:async(n,e)=>{n==="mode"?(nt.mode=e,pa(nt),si.mode=e):n==="place"?(await es(e),nt.place=e,pa(nt)):(await Dc(e),nt.ball=e,pa(nt)),Wc&&(Qa(1/60),n!=="mode"&&Pf(),or(1/60))},audio:n=>{nt.vol=n,pa(nt),Ut.vol=n/100},toggles:{q:()=>(qe.scale=1,Ko=0,sM(!Ar),"Qualit\xE0: "+(Ar?"alta":"veloce")),lens:()=>(qe.wide=!qe.wide,il(),"Ottica: "+(qe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if($n){j_(),document.hidden&&_e&&Ut.sleep();return}document.hidden?(ze==="visit"?(pl.clear(),dl.clear(),Mi=[0,0]):qc(),Ut.sleep()):ze==="visit"&&(Ut.live=!0)});function Pf(){let n=[];It.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),qe.warm=!0,or(1/60),or(1/60),qe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Xp=performance.now(),Lc=!1,Ko=0,Lv=0,Jo=[],br={n:0,s:0,k:0,di:null},ex=()=>br.n>300?{fps:Math.round(br.n/br.s),salti:Math.round(br.k/br.s*60)}:null;function oM(n){let e=_e||"solo";if(br.di!==e){let t=br.di==="solo"&&ex();t&&(nt.fluido=t),Object.assign(br,{n:0,s:0,k:0,di:e})}br.n++,br.s+=n,n>.025&&br.k++}function hf(n){let e=(n-Xp)/1e3,t=Math.min(.05,e);if(Xp=n,(ze==="menu"||ze==="over")&&e<.08&&!Lc){Xp=n-e*1e3,requestAnimationFrame(hf);return}if(ze==="visit"&&!Lc)t0(t),or(t);else if(!Lc&&!Wr&&!Be.busy&&sl.length&&(ze==="play"&&e<.5&&oM(e),Qa(t),or(t),ze==="play"&&e<.25&&Ko<3&&(Jo.push(e),Jo.length>=150&&et[Je].who==="him"&&et[Je].act!=="dig"))){Jo.sort((r,a)=>r-a);let i=Jo[Jo.length>>1];Jo.length=0,Ko&&Math.abs(i-Lv)<.0012?(Ko=9,qe.scale=1,il()):i>.025&&Ko<2&&(Ko++,Lv=i,qe.scale*=.86,il())}requestAnimationFrame(hf)}var lM=async()=>{await Dc(nt.ball).catch(()=>(nt.ball="v200w",Dc())),nt.place!=="palestra"&&await es(nt.place).catch(()=>(nt.place="palestra",es("palestra"))),si.mode=nt.mode},jp=0,$p=n=>n.then(e=>(jp++,window.avvio?.(.42+jp*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][jp]),e));window.avvio?.(.42);Promise.all([$p(M_()),$p(x_()),$p(lM())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),Wc=!0,Qa(1/60),Pf();{let n=Up&&rv();n&&Be.duel({guest:!0,code:n})}if(Be.ready(),requestAnimationFrame(hf),location.hash.startsWith("#misura")){let n=nt.place;Lc=!0,tv({gl:Vn.getContext(),relief:e=>{un.relief.value=e},async play(e){await Du(),await es(e),nt.place=e,l0();for(let t=0;t<30;t++)Qa(1/60);for(let t=0;t<4;t++)or(1/60)},playStep(){Qa(1/900),or(1/60)},stop(){ze!=="menu"&&qc()},async visit(e){await Lf(),kt.go(2);for(let t=0;t<4;t++)t0(1/60),or(1/60)},visitStep(){kt.yaw+=.012,t0(1/60),or(1/60)},leave(){Kv(),nt.place=n}},zs.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Be.fail("Errore di caricamento")});Vn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(pa(nt),location.reload()):(qc(),Be.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={flare:Bc,get specchio(){return n0},scene:It,disegna:()=>or(1/60),ora:async n=>(cg(n),await es(Fn),Iu.el),vs:()=>_e,filo:()=>$n,judged:()=>Pn,due:()=>_e&&_e.due-sr(),steps:()=>et[Je],setCharge:n=>{Ja=n},visit:kt,micU:un,loadMicro:Du,gl:()=>Vn.getContext(),enter:Lf,stroll:(n,e=0,t=0)=>{Mi=[e,t],t0(n)},audio:Ut,pickBall:Dc,lastNet:()=>zv,place:es,mode:n=>{nt.mode=n},dbg:()=>({off:[+(-_t.hip.x+jn).toFixed(2),+(_t.hip.z-Xn).toFixed(2)],hoff:[+(Ct.hip.x-Un).toFixed(2),+(Ct.hip.z-Dn).toFixed(2)],jm:vi,jh:va,netAct:dn,killAt:Wi,kills:tt.kills,balls:tt.balls,cov:Fv(),from:In.toArray(),to:tn.toArray(),on:a0()}),room:()=>[Ut.room,Ut.state],run:()=>tt,ui:()=>Be,save:()=>nt,shots:()=>[rr,Er,ll],setHis:(n,e=1)=>{Er=n,ll=e},ball:()=>Ue.position.toArray(),zone:()=>xa,over:()=>ze==="over",look:(n,e,t)=>{let i=Ct;for(let c of["L","R"]){let l=i.side[c].foot;l.k=1,l.lift=0,l.p.set(c==="L"?.17:-.17,0,0),l.yaw=0;for(let h of Ha[n].steps)if(h.f===c&&e>=h.t0){let u=l.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);l.p.lerpVectors(u,ht(h.x,0,h.z),p),l.p.y=Math.sin(Math.PI*d)*h.h,l.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,Gt),a=r.clone().add(ht(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Ue.position.copy(a),Ue.position.z-=ai,Uv(),i.pose(oc(n,e,new Float64Array(29)),1,a,null,0);let s=nn.position.clone(),o=nn.fov;qe.wide=!1,nn.fov=34,nn.aspect=innerWidth/innerHeight,nn.updateProjectionMatrix(),t?nn.position.set(4.2,1.15,-ai+.2):nn.position.set(0,1.25,-ai+4.4),nn.lookAt(0,1.1,-ai+.15),kc.visible=ns.visible=!1,Vn.render(It,nn)},start:()=>l0(),hit:Mf,press:yf,letGo:_f,charge:()=>[Ja,Za],step:n=>Qa(n),cam:()=>[nn,qe],gap:()=>{let n=sc(wt.act,_t.side.L.arm,_t.side.R.arm,Gt),e=xi(Ue.position.clone());return n.distanceTo(e)*100},pend:()=>Nn,my:()=>wt,arms:()=>(nn.updateMatrixWorld(),qe.arms(1/60),sl),draw:n=>or(n),manual:n=>Lc=n,rig:()=>Ct,self:()=>_t,CLIPS:Ha,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Ct,_t])e.root.updateWorldMatrix(!0,!0);return{st:ze,step:Je,kL:Ct.side.L.foot.k,kR:Ct.side.R.foot.k,sL:_t.side.L.foot.k,sR:_t.side.R.foot.k,fk:["L","R"].map(e=>n(Ct,e)),sk:["L","R"].map(e=>n(_t,e)),w:Ct.side.R.arm.wrist.toArray(),hip:Ct.P[0].toArray(),mhip:_t.P[0].toArray(),mw:_t.side.R.arm.wrist.toArray(),eye:Mr.toArray(),cam:nn.position.toArray().concat(nn.rotation.toArray().slice(0,3)),b:Ue.position.toArray(),kmh:Hi,hs:Ri}},info:()=>({hold:zt,state:ze,step:Je,left:We-ct,streak:rs,score:df,ready:Wc,kmh:Hi,tris:Vn.info.render.triangles,calls:Vn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
