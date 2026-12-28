var Ti=Uint8Array,Ps=Uint16Array,H1=Int32Array,bm=new Ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sm=new Ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),W1=new Ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wm=function(n,e){for(var t=new Ps(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new H1(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Tm=wm(bm,2),Am=Tm.b,q1=Tm.r;Am[28]=258,q1[258]=28;var Em=wm(Sm,0),X1=Em.b,kM=Em.r,id=new Ps(32768);for(Dt=0;Dt<32768;++Dt)Nr=(Dt&43690)>>1|(Dt&21845)<<1,Nr=(Nr&52428)>>2|(Nr&13107)<<2,Nr=(Nr&61680)>>4|(Nr&3855)<<4,id[Dt]=((Nr&65280)>>8|(Nr&255)<<8)>>1;var Nr,Dt,el=(function(n,e,t){for(var i=n.length,r=0,a=new Ps(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Ps(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ps(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[id[u]>>l]=c}else for(o=new Ps(i),r=0;r<i;++r)n[r]&&(o[r]=id[s[n[r]-1]++]>>15-n[r]);return o}),tl=new Ti(288);for(Dt=0;Dt<144;++Dt)tl[Dt]=8;var Dt;for(Dt=144;Dt<256;++Dt)tl[Dt]=9;var Dt;for(Dt=256;Dt<280;++Dt)tl[Dt]=7;var Dt;for(Dt=280;Dt<288;++Dt)tl[Dt]=8;var Dt,Cm=new Ti(32);for(Dt=0;Dt<32;++Dt)Cm[Dt]=5;var Dt;var j1=el(tl,9,1);var Y1=el(Cm,5,1),td=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Zi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},nd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},$1=function(n){return(n+7)/8|0},Z1=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ti(n.subarray(e,t))};var J1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ji=function(n,e,t){var i=new Error(e||J1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ji),!t)throw i;return i},K1=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Ti(0):t.subarray(0,e.b||0);o&&(t=new Ti(r*3));var g=function(F){var T=t.length;if(F>T){var V=new Ti(Math.max(T*2,F));V.set(t),t=V}};do{if(!p){h=Zi(n,u,1);var y=Zi(n,u+1,3);if(u+=3,y)if(y==1)p=j1,m=Y1,v=9,f=5;else if(y==2){var b=Zi(n,u,31)+257,U=Zi(n,u+10,15)+4,_=b+Zi(n,u+5,31)+1;u+=14;for(var P=new Ti(_),N=new Ti(19),k=0;k<U;++k)N[W1[k]]=Zi(n,u+k*3,7);u+=U*3;for(var W=td(N),Z=(1<<W)-1,Q=el(N,W,1),k=0;k<_;){var ne=Q[Zi(n,u,Z)];u+=ne&15;var x=ne>>4;if(x<16)P[k++]=x;else{var ee=0,oe=0;for(x==16?(oe=3+Zi(n,u,3),u+=2,ee=P[k-1]):x==17?(oe=3+Zi(n,u,7),u+=3):x==18&&(oe=11+Zi(n,u,127),u+=7);oe--;)P[k++]=ee}}var le=P.subarray(0,b),ae=P.subarray(b);v=td(le),f=td(ae),p=el(le,v,1),m=el(ae,f,1)}else Ji(1);else{var x=$1(u)+4,M=n[x-4]|n[x-3]<<8,C=x+M;if(C>r){l&&Ji(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(C,x+t.length-d)),d),e.b=d+=M,e.p=u=C*8,e.f=h;continue}if(u>s){l&&Ji(0);break}}c&&g(d+131072);for(var ce=(1<<v)-1,Y=(1<<f)-1,H=u;;H=u){var ee=p[nd(n,u)&ce],q=ee>>4;if(u+=ee&15,u>s){l&&Ji(0);break}if(ee||Ji(2),q<256)t[d++]=q;else if(q==256){H=u,p=null;break}else{var j=q-254;if(q>264){var k=q-257,re=bm[k];j=Zi(n,u,(1<<re)-1)+Am[k],u+=re}var A=m[nd(n,u)&Y],S=A>>4;A||Ji(3),u+=A&15;var ae=X1[S];if(S>3){var re=Sm[S];ae+=nd(n,u)&(1<<re)-1,u+=re}if(u>s){l&&Ji(0);break}c&&g(d+131072);var E=d+j;if(d<ae){var L=a-ae,R=Math.min(ae,E);for(L+d<0&&Ji(3);d<R;++d)t[d]=i[L+d]}for(;d<E;++d)t[d]=t[d-ae]}}e.l=p,e.p=H,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?Z1(t,0,d):t.subarray(0,d)};var Q1=new Ti(0);var ey=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Ji(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},ty=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Rm(n,e){var t=ey(n),i=n.length-t-8,r=ty(n);return(i<0||r>i*1032)&&Ji(6,"invalid gzip data"),K1(n.subarray(t,-8),{i:2},e&&e.out||new Ti(r),e&&e.dictionary)}var ny=typeof TextDecoder<"u"&&new TextDecoder,iy=0;try{ny.decode(Q1,{stream:!0}),iy=1}catch{}var Pc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Rm(e):e).slice().buffer};var h0=0,Wd=1,u0=2;var qd=1,Bh=2,Mr=3,oo=0,vi=1,kt=2,Ea=0,Nl=1,Xd=2,jd=3,Yd=4,Oh=5,lo=100,d0=101,p0=102,f0=103,m0=104,kh=200,g0=201,v0=202,y0=203,Vh=204,zl=205,x0=206,_0=207,M0=208,b0=209,S0=210,w0=211,T0=212,A0=213,E0=214,Gh=0,Hh=1,Wh=2,Bl=3,qh=4,Xh=5,jh=6,Yh=7,C0=0,R0=1,L0=2,Zr=0,P0=1,I0=2,D0=3,$h=4,U0=5,F0=6,N0=7,Id="attached",z0="detached",$d=300,rs=301,as=302,Zh=303,Jh=304,Ol=306,Cn=1e3,Ys=1001,ah=1002,Bi=1003,B0=1004;var kl=1005;var Rn=1006,Kh=1007;var _i=1008;var rr=1009,Zd=1010,Jd=1011,co=1012,Qh=1013,Ca=1014,ti=1015,ni=1016,eu=1017,tu=1018,ho=1020,Kd=35902,O0=1021,k0=1022,vn=1023,V0=1024,G0=1025,$s=1026,Ja=1027,uo=1028,nu=1029,H0=1030,Qd=1031;var ep=1033,iu=33776,ru=33777,au=33778,su=33779,tp=35840,np=35841,ip=35842,rp=35843,ap=36196,sp=37492,op=37496,lp=37808,cp=37809,hp=37810,up=37811,dp=37812,pp=37813,fp=37814,mp=37815,gp=37816,vp=37817,yp=37818,xp=37819,_p=37820,Mp=37821,ou=36492,bp=36494,Sp=36495,W0=36283,wp=36284,Tp=36285,Ap=36286;var ul=2300,sh=2301,rh=2302,Dd=2400,Ud=2401,Fd=2402;var q0=3201;var X0=0,j0=1,Jr="",un="srgb",qr="srgb-linear",dl="linear",Ot="srgb";var Za=7680;var Y0=512,$0=513,Z0=514,Ep=515,J0=516,K0=517,Q0=518,eg=519,Nd=35044;var Cp="300 es",Ka=2e3,pl=2001,Xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lm=1234567,Xs=Math.PI/180,Zs=180/Math.PI;function Ra(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Qn[255&n]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[255&e]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[63&t|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[255&i]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function zd(n,e){return(n%e+e)%e}function ll(n,e,t){return(1-t)*n+t*e}function Ws(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Yt={DEG2RAD:Xs,RAD2DEG:Zs,generateUUID:Ra,clamp:pt,euclideanModulo:zd,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:ll,damp:function(n,e,t,i){return ll(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(zd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Lm=n);let e=Lm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Xs},radToDeg:function(n){return n*Zs},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:pi,denormalize:Ws},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],M=r[7],C=r[2],b=r[5],U=r[8];return a[0]=s*v+o*y+l*C,a[3]=s*f+o*x+l*b,a[6]=s*g+o*M+l*U,a[1]=c*v+h*y+u*C,a[4]=c*f+h*x+u*b,a[7]=c*g+h*M+u*U,a[2]=d*v+p*y+m*C,a[5]=d*f+p*x+m*b,a[8]=d*g+p*M+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rd.makeScale(e,t)),this}rotate(e){return this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rd=new $e;function Rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tg(){let n=Js("canvas");return n.style.display="block",n}var Pm={};function ss(n){n in Pm||(Pm[n]=!0,console.warn(n))}function ng(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function ig(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Im=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ry(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Ot&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ot&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?dl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:dl,toXYZ:Im,fromXYZ:Dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:Im,fromXYZ:Dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Rt=ry();function Hr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function js(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Is,oh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=Js("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Hr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Hr(t[i]/255)):t[i]=Hr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ay=0,fl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Ra(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ad(r[s].image)):a.push(ad(r[s]))}else a=ad(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ad(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sy=0,Wt=class n extends Xr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Ra(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case Ys:e.x=e.x<0?0:1;break;case ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case Ys:e.y=e.y<0?0:1;break;case ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=$d,Wt.DEFAULT_ANISOTROPY=1;var et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,C=(g+1)/2,b=(h+d)/4,U=(u+v)/4,_=(m+f)/4;return x>M&&x>C?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=b/i,a=U/i):M>C?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=b/r,a=_/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=U/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends Xr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Wt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ma=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ks=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),b=Math.atan2(C,g*y);f=Math.sin(f*b)/C,o=Math.sin(o*b)/C}let M=o*y;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+v*M,f===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new D,Um=new nt,mi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Ki):Ki.fromBufferAttribute(a,s),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ic.copy(i.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nl),Dc.subVectors(this.max,nl),Ds.subVectors(e.a,nl),Us.subVectors(e.b,nl),Fs.subVectors(e.c,nl),pa.subVectors(Us,Ds),fa.subVectors(Fs,Us),Xa.subVectors(Ds,Fs);let t=[0,-pa.z,pa.y,0,-fa.z,fa.y,0,-Xa.z,Xa.y,pa.z,0,-pa.x,fa.z,0,-fa.x,Xa.z,0,-Xa.x,-pa.y,pa.x,0,-fa.y,fa.x,0,-Xa.y,Xa.x,0];return!!od(t,Ds,Us,Fs,Dc)&&(t=[1,0,0,0,1,0,0,0,1],!!od(t,Ds,Us,Fs,Dc)&&(Uc.crossVectors(pa,fa),t=[Uc.x,Uc.y,Uc.z],od(t,Ds,Us,Fs,Dc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ki).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zr=[new D,new D,new D,new D,new D,new D,new D,new D],Ki=new D,Ic=new mi,Ds=new D,Us=new D,Fs=new D,pa=new D,fa=new D,Xa=new D,nl=new D,Dc=new D,Uc=new D,ja=new D;function od(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ja.fromArray(n,a);let o=r.x*Math.abs(ja.x)+r.y*Math.abs(ja.y)+r.z*Math.abs(ja.z),l=e.dot(ja),c=t.dot(ja),h=i.dot(ja);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var oy=new mi,il=new D,ld=new D,Bn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):oy.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;il.subVectors(e,this.center);let t=il.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(il,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(il.copy(e.center).add(ld)),this.expandByPoint(il.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Br=new D,cd=new D,Fc=new D,ma=new D,hd=new D,Nc=new D,ud=new D,jr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cd.copy(e).add(t).multiplyScalar(.5),Fc.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(cd);let a=.5*e.distanceTo(t),s=-this.direction.dot(Fc),o=ma.dot(this.direction),l=-ma.dot(Fc),c=ma.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cd).addScaledVector(Fc,d),p}intersectSphere(e,t){Br.subVectors(e.center,this.origin);let i=Br.dot(this.direction),r=Br.dot(Br)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,i,r,a){hd.subVectors(t,e),Nc.subVectors(i,e),ud.crossVectors(hd,Nc);let s,o=this.direction.dot(ud);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ma.subVectors(this.origin,e);let l=s*this.direction.dot(Nc.crossVectors(ma,Nc));if(l<0)return null;let c=s*this.direction.dot(hd.cross(ma));if(c<0||l+c>o)return null;let h=-s*ma.dot(ud);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),a=1/Ns.setFromMatrixColumn(e,1).length(),s=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ly,e,cy)}lookAt(e,t,i){let r=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),ga.crossVectors(i,Ai),ga.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),ga.crossVectors(i,Ai)),ga.normalize(),zc.crossVectors(Ai,ga),r[0]=ga.x,r[4]=zc.x,r[8]=Ai.x,r[1]=ga.y,r[5]=zc.y,r[9]=Ai.y,r[2]=ga.z,r[6]=zc.z,r[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],M=i[11],C=i[15],b=r[0],U=r[4],_=r[8],P=r[12],N=r[1],k=r[5],W=r[9],Z=r[13],Q=r[2],ne=r[6],ee=r[10],oe=r[14],le=r[3],ae=r[7],ce=r[11],Y=r[15];return a[0]=s*b+o*N+l*Q+c*le,a[4]=s*U+o*k+l*ne+c*ae,a[8]=s*_+o*W+l*ee+c*ce,a[12]=s*P+o*Z+l*oe+c*Y,a[1]=h*b+u*N+d*Q+p*le,a[5]=h*U+u*k+d*ne+p*ae,a[9]=h*_+u*W+d*ee+p*ce,a[13]=h*P+u*Z+d*oe+p*Y,a[2]=m*b+v*N+f*Q+g*le,a[6]=m*U+v*k+f*ne+g*ae,a[10]=m*_+v*W+f*ee+g*ce,a[14]=m*P+v*Z+f*oe+g*Y,a[3]=y*b+x*N+M*Q+C*le,a[7]=y*U+x*k+M*ne+C*ae,a[11]=y*_+x*W+M*ee+C*ce,a[15]=y*P+x*Z+M*oe+C*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*c-v*d*c+v*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*p-s*v*p-h*o*g+s*u*g,C=m*u*l-h*v*l-m*o*d+s*v*d+h*o*f-s*u*f,b=t*y+i*x+r*M+a*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/b;return e[0]=y*U,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*U,e[2]=(o*f*a-v*l*a+v*r*c-i*f*c-o*r*g+i*l*g)*U,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*U,e[4]=x*U,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*U,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*U,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*U,e[8]=M*U,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*U,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*U,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*U,e[12]=C*U,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*U,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*f-t*o*f)*U,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=l*c,x=l*h,M=l*u,C=i.x,b=i.y,U=i.z;return r[0]=(1-(v+g))*C,r[1]=(p+M)*C,r[2]=(m-x)*C,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(d+g))*b,r[6]=(f+y)*b,r[7]=0,r[8]=(m+x)*U,r[9]=(f-y)*U,r[10]=(1-(d+v))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ns.set(r[0],r[1],r[2]).length(),s=Ns.set(r[4],r[5],r[6]).length(),o=Ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Qi.copy(this);let l=1/a,c=1/s,h=1/o;return Qi.elements[0]*=l,Qi.elements[1]*=l,Qi.elements[2]*=l,Qi.elements[4]*=c,Qi.elements[5]*=c,Qi.elements[6]*=c,Qi.elements[8]*=h,Qi.elements[9]*=h,Qi.elements[10]*=h,t.setFromRotationMatrix(Qi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Ka)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==pl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,v;if(o===Ka)m=(s+a)*u,v=-2*u;else{if(o!==pl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new D,Qi=new Ue,ly=new D(0,0,0),cy=new D(1,1,1),ga=new D,zc=new D,Ai=new D,Fm=new Ue,Nm=new nt,Ln=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ml=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},hy=0,zm=new D,zs=new nt,Or=new Ue,Bc=new D,rl=new D,uy=new D,dy=new nt,Bm=new D(1,0,0),Om=new D(0,1,0),km=new D(0,0,1),Vm={type:"added"},py={type:"removed"},Bs={type:"childadded",child:null},dd={type:"childremoved",child:null},jn=class n extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ln,i=new nt,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new $e}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(km,e)}translateOnAxis(e,t){return zm.copy(e).applyQuaternion(this.quaternion),this.position.add(zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bc.copy(e):Bc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(rl,Bc,this.up):Or.lookAt(Bc,rl,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),zs.setFromRotationMatrix(Or),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vm),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(py),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vm),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,e,uy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,dy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jn.DEFAULT_UP=new D(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var er=new D,kr=new D,pd=new D,Vr=new D,Os=new D,ks=new D,Gm=new D,fd=new D,md=new D,gd=new D,vd=new et,yd=new et,xd=new et,tr=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),er.subVectors(e,t),r.cross(er);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){er.subVectors(r,t),kr.subVectors(i,t),pd.subVectors(e,t);let s=er.dot(er),o=er.dot(kr),l=er.dot(pd),c=kr.dot(kr),h=kr.dot(pd),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vr)!==null&&Vr.x>=0&&Vr.y>=0&&Vr.x+Vr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Vr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Vr.x),l.addScaledVector(s,Vr.y),l.addScaledVector(o,Vr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return vd.setScalar(0),yd.setScalar(0),xd.setScalar(0),vd.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(vd,a.x),s.addScaledVector(yd,a.y),s.addScaledVector(xd,a.z),s}static isFrontFacing(e,t,i,r){return er.subVectors(i,t),kr.subVectors(e,t),er.cross(kr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),kr.subVectors(this.a,this.b),.5*er.cross(kr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Os.subVectors(r,i),ks.subVectors(a,i),fd.subVectors(e,i);let l=Os.dot(fd),c=ks.dot(fd);if(l<=0&&c<=0)return t.copy(i);md.subVectors(e,r);let h=Os.dot(md),u=ks.dot(md);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Os,s);gd.subVectors(e,a);let p=Os.dot(gd),m=ks.dot(gd);if(m>=0&&p<=m)return t.copy(a);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ks,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Gm.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Gm,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Os,s).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},va={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function _d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=zd(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=_d(s,a,e+1/3),this.g=_d(s,a,e),this.b=_d(s,a,e-1/3)}return Rt.toWorkingColorSpace(this,r),this}setStyle(e,t=un){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=ag[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Rt.fromWorkingColorSpace(ei.copy(this),e),65536*Math.round(pt(255*ei.r,0,255))+256*Math.round(pt(255*ei.g,0,255))+Math.round(pt(255*ei.b,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(ei.copy(this),t);let i=ei.r,r=ei.g,a=ei.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=un){Rt.fromWorkingColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,r=ei.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(va),this.setHSL(va.h+e,va.s+t,va.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(va),e.getHSL(Oc);let i=ll(va.h,Oc.h,t),r=ll(va.s,Oc.s,t),a=ll(va.l,Oc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Xe;Xe.NAMES=ag;var fy=0,ba=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Za&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Za&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Za&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gi=class extends ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gr=my();function my(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function gy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=pt(n,-65504,65504),Gr.floatView[0]=n;let e=Gr.uint32View[0],t=e>>23&511;return Gr.baseTable[t]+((8388607&e)>>Gr.shiftTable[t])}function vy(n){let e=n>>10;return Gr.uint32View[0]=Gr.mantissaTable[Gr.offsetTable[e]+(1023&n)]+Gr.exponentTable[e],Gr.floatView[0]}var po={toHalfFloat:gy,fromHalfFloat:vy},Tn=new D,kc=new Me,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array),r=pi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array),r=pi(r,this.array),a=pi(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nd&&(e.usage=this.usage),e}};var gl=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vl=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ke=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},yy=0,Ni=new Ue,Md=new jn,Vs=new D,Ei=new mi,al=new mi,zn=new D,lt=class n extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?vl:gl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new $e().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Md.lookAt(e),Md.updateMatrix(),this.applyMatrix4(Md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ei.setFromBufferAttribute(a),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];al.setFromBufferAttribute(o),this.morphTargetsRelative?(zn.addVectors(Ei.min,al.min),Ei.expandByPoint(zn),zn.addVectors(Ei.max,al.max),Ei.expandByPoint(zn)):(Ei.expandByPoint(al.min),Ei.expandByPoint(al.max))}Ei.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)zn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(zn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),zn.add(Vs)),r=Math.max(r,i.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new D,l[_]=new D;let c=new D,h=new D,u=new D,d=new Me,p=new Me,m=new Me,v=new D,f=new D;function g(_,P,N){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,N),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,P),m.fromBufferAttribute(a,N),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let k=1/(p.x*m.y-m.x*p.y);isFinite(k)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(k),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(k),o[_].add(v),o[P].add(v),o[N].add(v),l[_].add(f),l[P].add(f),l[N].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,P=y.length;_<P;++_){let N=y[_],k=N.start;for(let W=k,Z=k+N.count;W<Z;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let x=new D,M=new D,C=new D,b=new D;function U(_){C.fromBufferAttribute(r,_),b.copy(C);let P=o[_];x.copy(P),x.sub(C.multiplyScalar(C.dot(P))).normalize(),M.crossVectors(b,P);let N=M.dot(l[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,N)}for(let _=0,P=y.length;_<P;++_){let N=y[_],k=N.start;for(let W=k,Z=k+N.count;W<Z;W+=3)U(e.getX(W+0)),U(e.getX(W+1)),U(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hm=new Ue,Ya=new jr,Vc=new Bn,Wm=new D,Gc=new D,Hc=new D,Wc=new D,bd=new D,qc=new D,qm=new D,Xc=new D,Ze=class extends jn{constructor(e=new lt,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){qc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(bd.fromBufferAttribute(u,e),s?qc.addScaledVector(bd,h):qc.addScaledVector(bd.sub(t),h))}t.add(qc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(a),Ya.copy(e.ray).recast(e.near),Vc.containsPoint(Ya.origin)===!1&&(Ya.intersectSphere(Vc,Wm)===null||Ya.origin.distanceToSquared(Wm)>(e.far-e.near)**2))return;Hm.copy(a).invert(),Ya.copy(e.ray).applyMatrix4(Hm),i.boundingBox!==null&&Ya.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ya)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=jc(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=jc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=jc(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)r=jc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function jc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Gc),n.getVertexPosition(l,Hc),n.getVertexPosition(c,Wc);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;Xc.copy(y),Xc.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(Xc);return M<p.near||M>p.far?null:{distance:M,point:Xc.clone(),object:u}})(n,e,t,i,Gc,Hc,Wc,qm);if(h){let u=new D;tr.getBarycoord(qm,Gc,Hc,Wc,u),r&&(h.uv=tr.getInterpolatedAttribute(r,o,l,c,u,new Me)),a&&(h.uv1=tr.getInterpolatedAttribute(a,o,l,c,u,new Me)),s&&(h.normal=tr.getInterpolatedAttribute(s,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};tr.getNormal(Gc,Hc,Wc,d.normal),h.face=d,h.barycoord=u}return h}var Oi=class n extends lt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,M,C,b,U,_,P){let N=M/U,k=C/_,W=M/2,Z=C/2,Q=b/2,ne=U+1,ee=_+1,oe=0,le=0,ae=new D;for(let ce=0;ce<ee;ce++){let Y=ce*k-Z;for(let H=0;H<ne;H++){let q=H*N-W;ae[v]=q*y,ae[f]=Y*x,ae[g]=Q,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[f]=0,ae[g]=b>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(H/U),u.push(1-ce/_),oe+=1}}for(let ce=0;ce<_;ce++)for(let Y=0;Y<U;Y++){let H=d+Y+ne*ce,q=d+Y+ne*(ce+1),j=d+(Y+1)+ne*(ce+1),re=d+(Y+1)+ne*ce;l.push(H,q,re),l.push(q,j,re),le+=6}o.addGroup(p,le,P),p+=le,d+=oe}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let r in i)e[r]=i[r]}return e}function Lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var sg={clone:os,merge:ii},Kt=class extends ba{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sa=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ka}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ya=new D,Xm=new Me,jm=new Me,En=class extends Sa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Zs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Xs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Zs*Math.atan(Math.tan(.5*Xs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ya.x,ya.y).multiplyScalar(-e/ya.z),ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ya.x,ya.y).multiplyScalar(-e/ya.z)}getViewSize(e,t){return this.getViewBounds(e,Xm,jm),t.subVectors(jm,Xm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Xs*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Qs=class extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new En(Gs,1,e,t);r.layers=this.layers,this.add(r);let a=new En(Gs,1,e,t);a.layers=this.layers,this.add(a);let s=new En(Gs,1,e,t);s.layers=this.layers,this.add(s);let o=new En(Gs,1,e,t);o.layers=this.layers,this.add(o);let l=new En(Gs,1,e,t);l.layers=this.layers,this.add(l);let c=new En(Gs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ka)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==pl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},yl=class extends Wt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:rs,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),a=new Kt({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ze(r,a),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Rn),new Qs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var xl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wa=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var WM=new D;var qM=new D,XM=new D,jM=new D,YM=new Me,$M=new Me,ZM=new Ue,JM=new D,KM=new D,QM=new D,e2=new Me,t2=new Me,n2=new Me;var i2=new D,r2=new D;var Ym=new D,$m=new et,Zm=new et,xy=new D,Jm=new Ue,Yc=new D,Sd=new Bn,Km=new Ue,wd=new jr,Yr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Id,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Yc),this.boundingBox.expandByPoint(Yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Yc),this.boundingSphere.expandByPoint(Yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(r),e.ray.intersectsSphere(Sd)!==!1&&(Km.copy(r).invert(),wd.copy(e.ray).applyMatrix4(Km),this.boundingBox!==null&&wd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,wd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;$m.fromBufferAttribute(r.attributes.skinIndex,e),Zm.fromBufferAttribute(r.attributes.skinWeight,e),Ym.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Zm.getComponent(a);if(s!==0){let o=$m.getComponent(a);Jm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(xy.copy(Ym).applyMatrix4(Jm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},On=class extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends Wt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qm=new Ue,_y=new Ue,_r=class n{constructor(e=[],t=[]){this.uuid=Ra(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:_y;Qm.multiplyMatrices(o,t[a]),Qm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new kn(t,e,e,vn,ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new On),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},ki=class extends tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new Ue,e0=new Ue,$c=[],t0=new mi,My=new Ue,sl=new Ze,ol=new Bn,nr=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,My)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),t0.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(t0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),ol.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(i),e.ray.intersectsSphere(ol)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Hs),e0.multiplyMatrices(i,Hs),sl.matrixWorld=e0,sl.raycast(e,$c);for(let s=0,o=$c.length;s<o;s++){let l=$c[s];l.instanceId=a,l.object=this,t.push(l)}$c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(r*this.count),r,this.count,uo,ti));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Td=new D,by=new D,Sy=new $e,xr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Td.subVectors(i,t).cross(by.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Td),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sy.getNormalMatrix(e),r=this.coplanarPoint(Td).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$a=new Bn,Zc=new D,$r=class{constructor(e=new xr,t=new xr,i=new xr,r=new xr,a=new xr,s=new xr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,f-p,M-g).normalize(),i[1].setComponents(l+a,d+c,f+p,M+g).normalize(),i[2].setComponents(l+s,d+h,f+m,M+y).normalize(),i[3].setComponents(l-s,d-h,f-m,M-y).normalize(),i[4].setComponents(l-o,d-u,f-v,M-x).normalize(),t===Ka)i[5].setComponents(l+o,d+u,f+v,M+x).normalize();else{if(t!==pl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($a)}intersectsSprite(e){return $a.center.set(0,0,0),$a.radius=.7071067811865476,$a.applyMatrix4(e.matrixWorld),this.intersectsSphere($a)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Zc.x=r.normal.x>0?e.max.x:e.min.x,Zc.y=r.normal.y>0?e.max.y:e.min.y,Zc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},a2=new Ue,s2=new Xe(1,1,1),o2=new $r,l2=new mi,c2=new Bn,h2=new D,u2=new D,d2=new D,p2=new Bd,f2=new Ze;var m2=new D,g2=new D,v2=new Ue,y2=new jr,x2=new Bn,_2=new D,M2=new D;var b2=new D,S2=new D;var w2=new Ue,T2=new jr,A2=new Bn,E2=new D;var gn=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _l=class extends Wt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ml=class extends Wt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==$s&&h!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=Ca),i===void 0&&h===Ja&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bi,this.minFilter=l!==void 0?l:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Me:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new Ue;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(pt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends Ci{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends to{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Pp(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Jc=new D,Ad=new Pp,Ed=new Pp,Cd=new Pp,no=class extends Ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Jc.subVectors(r[0],r[1]).add(r[0]),o=Jc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Jc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Ad.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,f),Ed.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,f),Cd.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,f)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ed.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Cd.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Ad.calc(h),Ed.calc(h),Cd.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n0(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function cl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function hl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var bl=class extends Ci{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(hl(e,r.x,a.x,s.x,o.x),hl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends Ci{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(hl(e,r.x,a.x,s.x,o.x),hl(e,r.y,a.y,s.y,o.y),hl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Ci{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends Ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Ci{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(cl(e,r.x,a.x,s.x),cl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Ci{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(cl(e,r.x,a.x,s.x),cl(e,r.y,a.y,s.y),cl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(n0(o,l.x,c.x,h.x,u.x),n0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:no,CubicBezierCurve:bl,CubicBezierCurve3:hh,EllipseCurve:to,LineCurve:Sl,LineCurve3:uh,QuadraticBezierCurve:wl,QuadraticBezierCurve3:Tl,SplineCurve:Al}),ph=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new dh[r.type]().fromJSON(r))}return this}},io=class extends ph{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Sl(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new wl(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new bl(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new to(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qa=class n extends lt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=pt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new D,d=new Me,p=new D,m=new D,v=new D,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),C=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*M,u.y=e[b].y,u.z=e[b].x*C,s.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let U=l[3*b+0]*M,_=l[3*b+1],P=l[3*b+0]*C;c.push(U,_,P)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,C=M,b=M+e.length,U=M+e.length+1,_=M+1;a.push(C,b,_),a.push(U,_,b)}this.setIndex(a),this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fh=class n extends Qa{constructor(e=1,t=1,i=4,r=8){let a=new io;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ro=class n extends lt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new Me;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ir=class n extends lt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let M=m,C=new Me,b=new D,U=0,_=x===!0?e:t,P=x===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let N=m;for(let k=0;k<=r;k++){let W=k/r*l+o,Z=Math.cos(W),Q=Math.sin(W);b.x=_*Q,b.y=f*P,b.z=_*Z,u.push(b.x,b.y,b.z),d.push(0,P,0),C.x=.5*Z+.5,C.y=.5*Q*P+.5,p.push(C.x,C.y),m++}for(let k=0;k<r;k++){let W=M+k,Z=N+k;x===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),U+=3}c.addGroup(g,U,x===!0?1:2),g+=U}(function(){let x=new D,M=new D,C=0,b=(t-e)/i;for(let U=0;U<=a;U++){let _=[],P=U/a,N=P*(t-e)+e;for(let k=0;k<=r;k++){let W=k/r,Z=W*l+o,Q=Math.sin(Z),ne=Math.cos(Z);M.x=N*Q,M.y=-P*i+f,M.z=N*ne,u.push(M.x,M.y,M.z),x.set(Q,b,ne).normalize(),d.push(x.x,x.y,x.z),p.push(W,1-P),_.push(m++)}v.push(_)}for(let U=0;U<r;U++)for(let _=0;_<a;_++){let P=v[_][U],N=v[_+1][U],k=v[_+1][U+1],W=v[_][U+1];(e>0||_!==0)&&(h.push(P,N,W),C+=3),(t>0||_!==a-1)&&(h.push(N,k,W),C+=3)}c.addGroup(g,C,0),g+=C})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mh=class n extends ir{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ta=class n extends lt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),M=p.clone().lerp(m,y/f),C=f-y;for(let b=0;b<=C;b++)g[y][b]=b===0&&y===f?x:x.clone().lerp(M,b/C)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new D,m=new D,v=new D;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new D;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new D,v=new D,f=new D,g=new D,y=new Me,x=new Me,M=new Me;for(let C=0,b=0;C<a.length;C+=9,b+=6){m.set(a[C+0],a[C+1],a[C+2]),v.set(a[C+3],a[C+4],a[C+5]),f.set(a[C+6],a[C+7],a[C+8]),y.set(s[b+0],s[b+1]),x.set(s[b+2],s[b+3]),M.set(s[b+4],s[b+5]),g.copy(m).add(v).add(f).divideScalar(3);let U=u(g);h(y,b+0,m,U),h(x,b+2,v,U),h(M,b+4,f,U)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(a.slice(),3)),this.setAttribute("uv",new ke(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},gh=class n extends Ta{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Kc=new D,Qc=new D,Rd=new D,eh=new tr,vh=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Xs*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:f,c:g}=eh;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),eh.getNormal(Rd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],C=u[x],b=eh[h[y]],U=eh[h[x]],_=`${M}_${C}`,P=`${C}_${M}`;P in d&&d[P]?(Rd.dot(d[P].normal)<=a&&(p.push(b.x,b.y,b.z),p.push(U.x,U.y,U.z)),d[P]=null):_ in d||(d[_]={index0:c[y],index1:c[x],normal:Rd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];Kc.fromBufferAttribute(o,v),Qc.fromBufferAttribute(o,f),p.push(Kc.x,Kc.y,Kc.z),p.push(Qc.x,Qc.y,Qc.z)}this.setAttribute("position",new ke(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},El=class extends io{constructor(e){super(e),this.uuid=Ra(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new io().fromJSON(r))}return this}},wy=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=i0(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,M,C,b,U;for(x=0,M=v.length;x<M;x++)C=v[x]*g,b=x<M-1?v[x+1]*g:m.length,U=i0(m,C,b,g,!1),U===U.next&&(U.steiner=!0),y.push(Iy(U));for(y.sort(Ry),x=0;x<y.length;x++)f=Ly(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Cl(a,s,t,o,l,p,0),s};function i0(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=r0(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=r0(a,n[a],n[a+1],s);return s&&lu(s,s.next)&&(Ll(s),s=s.next),s}function es(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!lu(i,i.next)&&cn(i.prev,i,i.next)!==0)i=i.next;else{if(Ll(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Cl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Od(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,M,C,b,U,_=1;do{for(g=v,v=null,M=null,C=0;g;){for(C++,y=g,b=0,f=0;f<_&&(b++,y=y.nextZ,y);f++);for(U=_;b>0||U>0&&y;)b!==0&&(U===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,b--):(x=y,y=y.nextZ,U--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,_*=2}while(C>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Ay(n,i,r,a):Ty(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ll(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Cl(n=Ey(es(n),e,t),e,t,i,r,a,2):s===2&&Cy(n,e,t,i,r,a):Cl(es(n),e,t,i,r,a,1);break}}function Ty(n){let e=n.prev,t=n,i=n.next;if(cn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&qs(r,o,a,l,s,c,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ay(n,e,t,i){let r=n.prev,a=n,s=n.next;if(cn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=Od(p,m,e,t,i),y=Od(v,f,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&qs(o,h,l,u,c,d,x.x,x.y)&&cn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&qs(o,h,l,u,c,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&qs(o,h,l,u,c,d,x.x,x.y)&&cn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&qs(o,h,l,u,c,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ey(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!lu(r,a)&&og(r,i,i.next,a)&&Rl(r,a)&&Rl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Ll(i),Ll(i.next),i=n=a),i=i.next}while(i!==n);return es(i)}function Cy(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Dy(s,o)){let l=lg(s,o);return s=es(s,s.next),l=es(l,l.next),Cl(s,e,t,i,r,a,0),void Cl(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Ry(n,e){return n.x-e.x}function Ly(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&qs(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Rl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Py(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=lg(t,n);return es(i,i.next),es(t,t.next)}function Py(n,e){return cn(n.prev,n,e.prev)<0&&cn(e.next,n,n.next)<0}function Od(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Iy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qs(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Dy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&og(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Rl(n,e)&&Rl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(cn(n.prev,n,e.prev)||cn(n,e.prev,e))||lu(n,e)&&cn(n.prev,n,n.next)>0&&cn(e.prev,e,e.next)>0)}function cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lu(n,e){return n.x===e.x&&n.y===e.y}function og(n,e,t,i){let r=nh(cn(n,e,t)),a=nh(cn(n,e,i)),s=nh(cn(t,i,n)),o=nh(cn(t,i,e));return r!==a&&s!==o||!(r!==0||!th(n,t,e))||!(a!==0||!th(n,i,e))||!(s!==0||!th(t,n,i))||!(o!==0||!th(t,e,i))}function th(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nh(n){return n>0?1:n<0?-1:0}function Rl(n,e){return cn(n.prev,n,n.next)<0?cn(n,e,n.next)>=0&&cn(n,n.prev,e)>=0:cn(n,e,n.prev)<0||cn(n,n.next,e)<0}function lg(n,e){let t=new kd(n.i,n.x,n.y),i=new kd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function r0(n,e,t,i){let r=new kd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];a0(e),s0(i,e);let s=e.length;t.forEach(a0);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,s0(i,t[l]);let o=wy(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function a0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function s0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yh=class n extends lt{constructor(e=new El([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Uy,x,M,C,b,U,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,M=g.computeFrenetFrames(h,!1),C=new D,b=new D,U=new D),d||(f=0,p=0,m=0,v=0);let P=o.extractPoints(c),N=P.shape,k=P.holes;if(!Wr.isClockWise(N)){N=N.reverse();for(let L=0,R=k.length;L<R;L++){let F=k[L];Wr.isClockWise(F)&&(k[L]=F.reverse())}}let W=Wr.triangulateShape(N,k),Z=N;for(let L=0,R=k.length;L<R;L++){let F=k[L];N=N.concat(F)}function Q(L,R,F){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(R,F)}let ne=N.length,ee=W.length;function oe(L,R,F){let T,V,X,ue=L.x-R.x,G=L.y-R.y,w=F.x-L.x,I=F.y-L.y,B=ue*ue+G*G,$=ue*I-G*w;if(Math.abs($)>Number.EPSILON){let K=Math.sqrt(B),se=Math.sqrt(w*w+I*I),fe=R.x-G/K,xe=R.y+ue/K,_e=((F.x-I/se-fe)*I-(F.y+w/se-xe)*w)/(ue*I-G*w);T=fe+ue*_e-L.x,V=xe+G*_e-L.y;let he=T*T+V*V;if(he<=2)return new Me(T,V);X=Math.sqrt(he/2)}else{let K=!1;ue>Number.EPSILON?w>Number.EPSILON&&(K=!0):ue<-Number.EPSILON?w<-Number.EPSILON&&(K=!0):Math.sign(G)===Math.sign(I)&&(K=!0),K?(T=-G,V=ue,X=Math.sqrt(B)):(T=ue,V=G,X=Math.sqrt(B/2))}return new Me(T/X,V/X)}let le=[];for(let L=0,R=Z.length,F=R-1,T=L+1;L<R;L++,F++,T++)F===R&&(F=0),T===R&&(T=0),le[L]=oe(Z[L],Z[F],Z[T]);let ae=[],ce,Y=le.concat();for(let L=0,R=k.length;L<R;L++){let F=k[L];ce=[];for(let T=0,V=F.length,X=V-1,ue=T+1;T<V;T++,X++,ue++)X===V&&(X=0),ue===V&&(ue=0),ce[T]=oe(F[T],F[X],F[ue]);ae.push(ce),Y=Y.concat(ce)}for(let L=0;L<f;L++){let R=L/f,F=p*Math.cos(R*Math.PI/2),T=m*Math.sin(R*Math.PI/2)+v;for(let V=0,X=Z.length;V<X;V++){let ue=Q(Z[V],le[V],T);j(ue.x,ue.y,-F)}for(let V=0,X=k.length;V<X;V++){let ue=k[V];ce=ae[V];for(let G=0,w=ue.length;G<w;G++){let I=Q(ue[G],ce[G],T);j(I.x,I.y,-F)}}}let H=m+v;for(let L=0;L<ne;L++){let R=d?Q(N[L],Y[L],H):N[L];_?(b.copy(M.normals[0]).multiplyScalar(R.x),C.copy(M.binormals[0]).multiplyScalar(R.y),U.copy(x[0]).add(b).add(C),j(U.x,U.y,U.z)):j(R.x,R.y,0)}for(let L=1;L<=h;L++)for(let R=0;R<ne;R++){let F=d?Q(N[R],Y[R],H):N[R];_?(b.copy(M.normals[L]).multiplyScalar(F.x),C.copy(M.binormals[L]).multiplyScalar(F.y),U.copy(x[L]).add(b).add(C),j(U.x,U.y,U.z)):j(F.x,F.y,u/h*L)}for(let L=f-1;L>=0;L--){let R=L/f,F=p*Math.cos(R*Math.PI/2),T=m*Math.sin(R*Math.PI/2)+v;for(let V=0,X=Z.length;V<X;V++){let ue=Q(Z[V],le[V],T);j(ue.x,ue.y,u+F)}for(let V=0,X=k.length;V<X;V++){let ue=k[V];ce=ae[V];for(let G=0,w=ue.length;G<w;G++){let I=Q(ue[G],ce[G],T);_?j(I.x,I.y+x[h-1].y,x[h-1].x+F):j(I.x,I.y,u+F)}}}function q(L,R){let F=L.length;for(;--F>=0;){let T=F,V=F-1;V<0&&(V=L.length-1);for(let X=0,ue=h+2*f;X<ue;X++){let G=ne*X,w=ne*(X+1);A(R+T+G,R+V+G,R+V+w,R+T+w)}}}function j(L,R,F){l.push(L),l.push(R),l.push(F)}function re(L,R,F){S(L),S(R),S(F);let T=r.length/3,V=y.generateTopUV(i,r,T-3,T-2,T-1);E(V[0]),E(V[1]),E(V[2])}function A(L,R,F,T){S(L),S(R),S(T),S(R),S(F),S(T);let V=r.length/3,X=y.generateSideWallUV(i,r,V-6,V-3,V-2,V-1);E(X[0]),E(X[1]),E(X[3]),E(X[1]),E(X[2]),E(X[3])}function S(L){r.push(l[3*L+0]),r.push(l[3*L+1]),r.push(l[3*L+2])}function E(L){a.push(L.x),a.push(L.y)}(function(){let L=r.length/3;if(d){let R=0,F=ne*R;for(let T=0;T<ee;T++){let V=W[T];re(V[2]+F,V[1]+F,V[0]+F)}R=h+2*f,F=ne*R;for(let T=0;T<ee;T++){let V=W[T];re(V[0]+F,V[1]+F,V[2]+F)}}else{for(let R=0;R<ee;R++){let F=W[R];re(F[2],F[1],F[0])}for(let R=0;R<ee;R++){let F=W[R];re(F[0]+ne*h,F[1]+ne*h,F[2]+ne*h)}}i.addGroup(L,r.length/3-L,0)})(),(function(){let L=r.length/3,R=0;q(Z,R),R+=Z.length;for(let F=0,T=k.length;F<T;F++){let V=k[F];q(V,R),R+=V.length}i.addGroup(L,r.length/3-L,1)})()}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new dh[r.type]().fromJSON(r)),new n(i,e.options)}},Uy={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Me(a,s),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Me(s,1-l),new Me(c,1-u),new Me(d,1-m),new Me(v,1-g)]:[new Me(o,1-l),new Me(h,1-u),new Me(p,1-m),new Me(f,1-g)]}},xh=class n extends Ta{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_h=class n extends Ta{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qt=class n extends lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),b=y+1+c*g;p.push(x,M,b),p.push(M,C,b)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class n extends lt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new D,m=new Me;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,M=y+i+1,C=y+i+2,b=y+1;o.push(x,M,b),o.push(M,C,b)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mh=class n extends lt{constructor(e=new El([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Wr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Wr.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=Wr.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,M=y[1]+u,C=y[2]+u;i.push(x,M,C),l+=3}}this.setIndex(i),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Vi=class n extends lt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new D,d=new D,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(r+b*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+b*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],C=h[g+1][y],b=h[g+1][y+1];(g!==0||s>0)&&p.push(x,M,b),(g!==i-1||l<Math.PI)&&p.push(M,C,b)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bh=class n extends Ta{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ao=class n extends lt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Sh=class n extends lt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,p=new D,m=new D,v=new D,f=new D,g=new D;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,p),y(M+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let C=0;C<=r;++C){let b=C/r*Math.PI*2,U=-t*Math.cos(b),_=t*Math.sin(b);u.x=p.x+(U*g.x+_*v.x),u.y=p.y+(U*g.y+_*v.y),u.z=p.z+(U*g.z+_*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(C/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let C=(r+1)*(x-1)+(M-1),b=(r+1)*x+(M-1),U=(r+1)*x+M,_=(r+1)*(x-1)+M;o.push(C,b,_),o.push(b,U,_)}function y(x,M,C,b,U){let _=Math.cos(x),P=Math.sin(x),N=C/M*x,k=Math.cos(N);U.x=b*(2+k)*.5*_,U.y=b*(2+k)*P*.5,U.z=b*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},wh=class n extends lt{constructor(e=new Tl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new Me,h=new D,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,C=Math.sin(M),b=-Math.cos(M);l.x=b*g.x+C*y.x,l.y=b*g.y+C*y.y,l.z=b*g.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),M=(r+1)*f+g,C=(r+1)*(f-1)+g;m.push(y,x,C),m.push(x,M,C)}})()})(),this.setIndex(m),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Th=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),o0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),o0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function o0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var C2=Object.freeze({__proto__:null,BoxGeometry:Oi,CapsuleGeometry:fh,CircleGeometry:ro,ConeGeometry:mh,CylinderGeometry:ir,DodecahedronGeometry:gh,EdgesGeometry:vh,ExtrudeGeometry:yh,IcosahedronGeometry:xh,LatheGeometry:Qa,OctahedronGeometry:_h,PlaneGeometry:Qt,PolyhedronGeometry:Ta,RingGeometry:Aa,ShapeGeometry:Mh,SphereGeometry:Vi,TetrahedronGeometry:bh,TorusGeometry:ao,TorusKnotGeometry:Sh,TubeGeometry:wh,WireframeGeometry:Th});var bt=class extends ba{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ah=class extends ba{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eh=class extends ba{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ih(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ud:a=e,o=2*t-i;break;case Fd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:s=e,l=2*i-t;break;case Fd:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,M=p*f-p*v;for(let C=0;C!==o;++C)a[C]=g*s[h+C]+y*s[c+C]+x*s[l+C]+M*s[u+C];return a}},Rh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Lh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ih(t,this.TimeBufferType),this.values=ih(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ih(e.times,Array),values:ih(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ul:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case rh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Fy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===rh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zi.prototype.TimeBufferType=Float32Array,zi.prototype.ValueBufferType=Float32Array,zi.prototype.DefaultInterpolation=sh;var xa=class extends zi{constructor(e,t,i){super(e,t,i)}};xa.prototype.ValueTypeName="bool",xa.prototype.ValueBufferType=Array,xa.prototype.DefaultInterpolation=ul,xa.prototype.InterpolantFactoryMethodLinear=void 0,xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends zi{};Ph.prototype.ValueTypeName="color";var Ih=class extends zi{};Ih.prototype.ValueTypeName="number";var Dh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)nt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Pl=class extends zi{InterpolantFactoryMethodLinear(e){return new Dh(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName="quaternion",Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends zi{constructor(e,t,i){super(e,t,i)}};_a.prototype.ValueTypeName="string",_a.prototype.ValueBufferType=Array,_a.prototype.DefaultInterpolation=ul,_a.prototype.InterpolantFactoryMethodLinear=void 0,_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends zi{};Uh.prototype.ValueTypeName="vector";var Vd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},cg=new Fh,so=class{constructor(e){this.manager=e!==void 0?e:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nh=class extends so{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Vd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=Js("img");function l(){h(),Vd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var ns=class extends so{constructor(e){super(e)}load(e,t,i,r){let a=new Wt,s=new Nh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Il=class extends jn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dl=class extends Il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ld=new Ue,l0=new D,c0=new D,Gd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;l0.setFromMatrixPosition(e.matrixWorld),t.position.copy(l0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),Ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var R2=new Ue,L2=new D,P2=new D;var Ul=class extends Sa{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hd=class extends Gd{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new Hd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fl=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var I2=new Ue,D2=new Ue,U2=new Ue;var zh=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var F2=new D,N2=new nt,z2=new D,B2=new D;var O2=new D,k2=new nt,V2=new D,G2=new D;var Ip="\\[\\]\\.:\\/",Ny=new RegExp("["+Ip+"]","g"),Pd="[^"+Ip+"]",zy="[^"+Ip.replace("\\.","")+"]",By=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Pd)+/(WCOD+)?/.source.replace("WCOD",zy)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd)+"$"),Oy=["material","materials","bones","map"],Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(e){let t=By.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Oy.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=class{constructor(n,e,t){let i=t||Jt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray],Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H2=new Float32Array(1);var W2=new Ue;var q2=new Me;var X2=new D,j2=new D;var Y2=new D;var $2=new D,Z2=new Ue,J2=new Ue;var K2=new D,Q2=new Xe,eb=new Xe;var tb=new D,nb=new D,ib=new D;var rb=new D,ab=new Sa;var sb=new mi;var ob=new D;function Dp(n,e,t,i){let r=(function(a){switch(a){case rr:case Zd:return{byteLength:1,components:1};case co:case Jd:case ni:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case Ca:case Qh:case ti:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case uo:case nu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case vn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Dg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Vy(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ft={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},br={basic:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:ii([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:ii([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:ii([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:ii([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:ii([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:ii([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:ii([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:ii([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:ii([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:ii([Ie.lights,Ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};br.physical={uniforms:ii([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var cu={r:0,b:0,g:0},ls=new Ln,Gy=new Ue;function Hy(n,e,t,i,r,a,s){let o=new Xe(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(cu,Lp(n)),i.buffers.color.setClear(cu.r,cu.g,cu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Ol)?(c===void 0&&(c=new Ze(new Oi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:os(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ls.copy(g.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(ls)),c.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Ot,u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ze(new Qt(2,2),new Kt({name:"BackgroundMaterial",uniforms:os(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function Wy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let C=0;C<t;C++)y[C]=0,x[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,C=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),C[g]!==y&&(n.vertexAttribDivisor(g,y),C[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,C,b,U){U===!0?n.vertexAttribIPointer(g,y,x,C,b):n.vertexAttribPointer(g,y,x,M,C,b)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,C){let b=!1,U=(function(_,P,N){let k=N.wireframe===!0,W=i[_.id];W===void 0&&(W={},i[_.id]=W);let Z=W[P.id];Z===void 0&&(Z={},W[P.id]=Z);let Q=Z[k];return Q===void 0&&(Q=c(n.createVertexArray()),Z[k]=Q),Q})(M,x,y);a!==U&&(a=U,o(a.object)),b=(function(_,P,N,k){let W=a.attributes,Z=P.attributes,Q=0,ne=N.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let oe=W[ee],le=Z[ee];if(le===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;Q++}return a.attributesNum!==Q||a.index!==k})(g,M,x,C),b&&(function(_,P,N,k){let W={},Z=P.attributes,Q=0,ne=N.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let oe=Z[ee];oe===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),W[ee]=le,Q++}a.attributes=W,a.attributesNum=Q,a.index=k})(g,M,x,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(b||s)&&(s=!1,(function(_,P,N,k){h();let W=k.attributes,Z=N.getAttributes(),Q=P.defaultAttributeValues;for(let ne in Z){let ee=Z[ne];if(ee.location>=0){let oe=W[ne];if(oe===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),oe!==void 0){let le=oe.normalized,ae=oe.itemSize,ce=e.get(oe);if(ce===void 0)continue;let Y=ce.buffer,H=ce.type,q=ce.bytesPerElement,j=H===n.INT||H===n.UNSIGNED_INT||oe.gpuType===Qh;if(oe.isInterleavedBufferAttribute){let re=oe.data,A=re.stride,S=oe.offset;if(re.isInstancedInterleavedBuffer){for(let E=0;E<ee.locationSize;E++)d(ee.location+E,re.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let E=0;E<ee.locationSize;E++)u(ee.location+E);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let E=0;E<ee.locationSize;E++)m(ee.location+E,ae/ee.locationSize,H,le,A*q,(S+ae/ee.locationSize*E)*q,j)}else{if(oe.isInstancedBufferAttribute){for(let re=0;re<ee.locationSize;re++)d(ee.location+re,oe.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<ee.locationSize;re++)u(ee.location+re);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let re=0;re<ee.locationSize;re++)m(ee.location+re,ae/ee.locationSize,H,le,ae*q,ae/ee.locationSize*re*q,j)}}else if(Q!==void 0){let le=Q[ne];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(ee.location,le);break;case 3:n.vertexAttrib3fv(ee.location,le);break;case 4:n.vertexAttrib4fv(ee.location,le);break;default:n.vertexAttrib1fv(ee.location,le)}}}}p()})(g,y,x,M),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let C in M)l(M[C].object),delete M[C];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function qy(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function Xy(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===vn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==rr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ti&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function jy(n){let e=this,t=null,i=0,r=!1,a=!1,s=new xr,o=new $e,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Yy(n){let e=new WeakMap;function t(r,a){return a===Zh?r.mapping=rs:a===Jh&&(r.mapping=as),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Zh||a===Jh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new eo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var hg=[.125,.215,.35,.446,.526,.582],Vl=20,Up=new Ul,ug=new Xe,Fp=null,Np=0,zp=0,Bp=!1,hs=(1+Math.sqrt(5))/2,fo=1/hs,dg=[new D(-hs,fo,0),new D(hs,fo,0),new D(-fo,0,hs),new D(fo,0,hs),new D(0,hs,-fo),new D(0,hs,fo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Fp=this._renderer.getRenderTarget(),Np=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fp,Np,zp),this._renderer.xr.enabled=Bp,e.scissorTest=!1,hu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fp=this._renderer.getRenderTarget(),Np=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:ni,format:vn,colorSpace:qr,depthBuffer:!1},r=pg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pg(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+hg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=hg[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,M=6,C=3,b=2,U=1,_=new Float32Array(C*M*x),P=new Float32Array(b*M*x),N=new Float32Array(U*M*x);for(let W=0;W<x;W++){let Z=W%3*2/3-1,Q=W>2?0:-1,ne=[Z,Q,0,Z+2/3,Q,0,Z+2/3,Q+1,0,Z,Q,0,Z+2/3,Q+1,0,Z,Q+1,0];_.set(ne,C*M*W),P.set(y,b*M*W);let ee=[W,W,W,W,W,W];N.set(ee,U*M*W)}let k=new lt;k.setAttribute("position",new tt(_,C)),k.setAttribute("uv",new tt(P,b)),k.setAttribute("faceIndex",new tt(N,U)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Vl),h=new D(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Vl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yp(),fragmentShader:`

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
		`,blending:Ea,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Up)}_sceneToCubeUV(e,t,i,r){let a=new En(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ug),l.toneMapping=Zr,l.autoClear=!1;let u=new gi({name:"PMREM.Background",side:vi,depthWrite:!1,depthTest:!1}),d=new Ze(new Oi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(ug),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;hu(r,f*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===rs||e.mapping===as;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fg());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ze(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;hu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Up)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=dg[(r-a-1)%dg.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ze(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):Vl;v>Vl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<Vl;++M){let C=M/m,b=Math.exp(-C*C/2);f.push(b),M===0?g+=b:M<v&&(g+=2*b)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];hu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Up)}};function pg(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fg(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yp(),fragmentShader:`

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
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function mg(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ea,depthTest:!1,depthWrite:!1})}function Yp(){return`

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
	`}function $y(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Zh||a===Jh,o=a===rs||a===as;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new us(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new us(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Zy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jy(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],M=v[f+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,M=f+2;c.push(y,x,x,M,M,y)}}}let p=new(Rp(c)?vl:gl)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Ky(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function Qy(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ex(n,e,t){let i=new WeakMap,r=new et;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*M*4*h),b=new Ma(C,x,M,h);b.type=ti,b.needsUpdate=!0;let U=4*y;for(let P=0;P<h;P++){let N=v[P],k=f[P],W=g[P],Z=x*M*4*P;for(let Q=0;Q<N.count;Q++){let ne=Q*U;d===!0&&(r.fromBufferAttribute(N,Q),C[Z+ne+0]=r.x,C[Z+ne+1]=r.y,C[Z+ne+2]=r.z,C[Z+ne+3]=0),p===!0&&(r.fromBufferAttribute(k,Q),C[Z+ne+4]=r.x,C[Z+ne+5]=r.y,C[Z+ne+6]=r.z,C[Z+ne+7]=0),m===!0&&(r.fromBufferAttribute(W,Q),C[Z+ne+8]=r.x,C[Z+ne+9]=r.y,C[Z+ne+10]=r.z,C[Z+ne+11]=W.itemSize===4?r.w:1)}}u={count:h,texture:b,size:new Me(x,M)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function tx(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Ug=new Wt,gg=new Ml(1,1),Fg=new Ma,Ng=new Ks,zg=new yl,vg=[],yg=[],xg=new Float32Array(16),_g=new Float32Array(9),Mg=new Float32Array(4);function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=vg[r];if(a===void 0&&(a=new Float32Array(r),vg[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pu(n,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function sx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),In(t,i)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;_g.set(i),n.uniformMatrix3fv(this.addr,!1,_g),In(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),In(t,i)}}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function vx(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(gg.compareFunction=Ep,a=gg):a=Ug,t.setTexture2D(e||a,r)}function yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ng,r)}function xx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||zg,r)}function _x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fg,r)}function Mx(n,e){n.uniform1fv(this.addr,e)}function bx(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function Sx(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function wx(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function Tx(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ex(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cx(n,e){n.uniform1iv(this.addr,e)}function Rx(n,e){n.uniform2iv(this.addr,e)}function Lx(n,e){n.uniform3iv(this.addr,e)}function Px(n,e){n.uniform4iv(this.addr,e)}function Ix(n,e){n.uniform1uiv(this.addr,e)}function Dx(n,e){n.uniform2uiv(this.addr,e)}function Ux(n,e){n.uniform3uiv(this.addr,e)}function Fx(n,e){n.uniform4uiv(this.addr,e)}function Nx(n,e,t){let i=this.cache,r=e.length,a=pu(t,r);Pn(i,a)||(n.uniform1iv(this.addr,a),In(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Ug,a[s])}function zx(n,e,t){let i=this.cache,r=e.length,a=pu(t,r);Pn(i,a)||(n.uniform1iv(this.addr,a),In(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ng,a[s])}function Bx(n,e,t){let i=this.cache,r=e.length,a=pu(t,r);Pn(i,a)||(n.uniform1iv(this.addr,a),In(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||zg,a[s])}function Ox(n,e,t){let i=this.cache,r=e.length,a=pu(t,r);Pn(i,a)||(n.uniform1iv(this.addr,a),In(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Fg,a[s])}var kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return ax;case 35674:return sx;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return px;case 36294:return fx;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}})(t.type)}},Vp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Lx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Dx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Ox}})(t.type)}},Gp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Op=/(\w+)(\])?(\[|\.)?/g;function bg(n,e){n.seq.push(e),n.map[e.id]=e}function kx(n,e,t){let i=n.name,r=i.length;for(Op.lastIndex=0;;){let a=Op.exec(i),s=Op.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){bg(t,c===void 0?new kp(o,n,e):new Vp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Gp(o),bg(t,h)),t=h}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);kx(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Sg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vx=0,wg=new $e;function Tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Gx(n,e){let t=(function(i){Rt._getMatrix(wg,Rt.workingColorSpace,i);let r=`mat3( ${wg.elements.map((a=>a.toFixed(4)))} )`;switch(Rt.getTransfer(i)){case dl:return[r,"LinearTransferOETF"];case Ot:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hx(n,e){let t;switch(e){case P0:t="Linear";break;case I0:t="Reinhard";break;case D0:t="Cineon";break;case $h:t="ACESFilmic";break;case F0:t="AgX";break;case N0:t="Neutral";break;case U0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new D;function Wx(){return Rt.getLuminanceCoefficients(uu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${uu.x.toFixed(4)}, ${uu.y.toFixed(4)}, ${uu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gl(n){return n!==""}function Ag(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(n){return n.replace(qx,jx)}var Xx=new Map;function jx(n,e){let t=ft[e];if(t===void 0){let i=Xx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Hp(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(n){return n.replace(Yx,$x)}function $x(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Rg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Zx(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(k){let W="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===qd?W="SHADOWMAP_TYPE_PCF":k.shadowMapType===Bh?W="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Mr&&(W="SHADOWMAP_TYPE_VSM"),W})(t),c=(function(k){let W="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case rs:case as:W="ENVMAP_TYPE_CUBE";break;case Ol:W="ENVMAP_TYPE_CUBE_UV"}return W})(t),h=(function(k){let W="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===as&&(W="ENVMAP_MODE_REFRACTION"),W})(t),u=(function(k){let W="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case C0:W="ENVMAP_BLENDING_MULTIPLY";break;case R0:W="ENVMAP_BLENDING_MIX";break;case L0:W="ENVMAP_BLENDING_ADD"}return W})(t),d=(function(k){let W=k.envMapCubeUVHeight;if(W===null)return null;let Z=Math.log2(W)-2,Q=1/W;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:Q,maxMip:Z}})(t),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)})(t),m=(function(k){let W=[];for(let Z in k){let Q=k[Z];Q!==!1&&W.push("#define "+Z+" "+Q)}return W.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gl).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gl).join(`
`),g.length>0&&(g+=`
`)):(f=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),g=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?ft.tonemapping_pars_fragment:"",t.toneMapping!==Zr?Hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Gx("linearToOutputTexel",t.outputColorSpace),Wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gl).join(`
`)),s=Hp(s),s=Ag(s,t),s=Eg(s,t),o=Hp(o),o=Ag(o,t),o=Eg(o,t),s=Cg(s),o=Cg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,M=y+g+o,C=Sg(r,r.VERTEX_SHADER,x),b=Sg(r,r.FRAGMENT_SHADER,M);function U(k){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(v).trim(),Z=r.getShaderInfoLog(C).trim(),Q=r.getShaderInfoLog(b).trim(),ne=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,b);else{let oe=Tg(r,C,"vertex"),le=Tg(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+W+`
`+oe+`
`+le)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):Z!==""&&Q!==""||(ee=!1);ee&&(k.diagnostics={runnable:ne,programLog:W,vertexShader:{log:Z,prefix:f},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(C),r.deleteShader(b),_=new mo(r,v),P=(function(W,Z){let Q={},ne=W.getProgramParameter(Z,W.ACTIVE_ATTRIBUTES);for(let ee=0;ee<ne;ee++){let oe=W.getActiveAttrib(Z,ee),le=oe.name,ae=1;oe.type===W.FLOAT_MAT2&&(ae=2),oe.type===W.FLOAT_MAT3&&(ae=3),oe.type===W.FLOAT_MAT4&&(ae=4),Q[le]={type:oe.type,location:W.getAttribLocation(Z,le),locationSize:ae}}return Q})(r,v)}let _,P;r.attachShader(v,C),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&U(this),_},this.getAttributes=function(){return P===void 0&&U(this),P};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,37297)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=b,this}var Jx=0,Wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qp(e),t.set(e,i)),i}},qp=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function Kx(n,e,t,i,r,a,s){let o=new ml,l=new Wp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,M){let C=x.fog,b=M.geometry,U=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||U),P=_&&_.mapping===Ol?_.image.height:null,N=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,W=k!==void 0?k.length:0,Z,Q,ne,ee,oe=0;if(b.morphAttributes.position!==void 0&&(oe=1),b.morphAttributes.normal!==void 0&&(oe=2),b.morphAttributes.color!==void 0&&(oe=3),N){let An=br[N];Z=An.vertexShader,Q=An.fragmentShader}else Z=f.vertexShader,Q=f.fragmentShader,l.update(f),ne=l.getVertexShaderID(f),ee=l.getFragmentShaderID(f);let le=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ce=M.isInstancedMesh===!0,Y=M.isBatchedMesh===!0,H=!!f.map,q=!!f.matcap,j=!!_,re=!!f.aoMap,A=!!f.lightMap,S=!!f.bumpMap,E=!!f.normalMap,L=!!f.displacementMap,R=!!f.emissiveMap,F=!!f.metalnessMap,T=!!f.roughnessMap,V=f.anisotropy>0,X=f.clearcoat>0,ue=f.dispersion>0,G=f.iridescence>0,w=f.sheen>0,I=f.transmission>0,B=V&&!!f.anisotropyMap,$=X&&!!f.clearcoatMap,K=X&&!!f.clearcoatNormalMap,se=X&&!!f.clearcoatRoughnessMap,fe=G&&!!f.iridescenceMap,xe=G&&!!f.iridescenceThicknessMap,_e=w&&!!f.sheenColorMap,he=w&&!!f.sheenRoughnessMap,Ae=!!f.specularMap,Fe=!!f.specularColorMap,He=!!f.specularIntensityMap,Re=I&&!!f.transmissionMap,Ne=I&&!!f.thicknessMap,ze=!!f.gradientMap,dt=!!f.alphaMap,Et=f.alphaTest>0,Ct=!!f.alphaHash,ln=!!f.extensions,Jn=Zr;f.toneMapped&&(le!==null&&le.isXRRenderTarget!==!0||(Jn=n.toneMapping));let J={shaderID:N,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:Q,defines:f.defines,customVertexShaderID:ne,customFragmentShaderID:ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Y,batchingColor:Y&&M._colorsTexture!==null,instancing:ce,instancingColor:ce&&M.instanceColor!==null,instancingMorph:ce&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:qr,alphaToCoverage:!!f.alphaToCoverage,map:H,matcap:q,envMap:j,envMapMode:j&&_.mapping,envMapCubeUVHeight:P,aoMap:re,lightMap:A,bumpMap:S,normalMap:E,displacementMap:d&&L,emissiveMap:R,normalMapObjectSpace:E&&f.normalMapType===j0,normalMapTangentSpace:E&&f.normalMapType===X0,metalnessMap:F,roughnessMap:T,anisotropy:V,anisotropyMap:B,clearcoat:X,clearcoatMap:$,clearcoatNormalMap:K,clearcoatRoughnessMap:se,dispersion:ue,iridescence:G,iridescenceMap:fe,iridescenceThicknessMap:xe,sheen:w,sheenColorMap:_e,sheenRoughnessMap:he,specularMap:Ae,specularColorMap:Fe,specularIntensityMap:He,transmission:I,transmissionMap:Re,thicknessMap:Ne,gradientMap:ze,opaque:f.transparent===!1&&f.blending===Nl&&f.alphaToCoverage===!1,alphaMap:dt,alphaTest:Et,alphaHash:Ct,combine:f.combine,mapUv:H&&v(f.map.channel),aoMapUv:re&&v(f.aoMap.channel),lightMapUv:A&&v(f.lightMap.channel),bumpMapUv:S&&v(f.bumpMap.channel),normalMapUv:E&&v(f.normalMap.channel),displacementMapUv:L&&v(f.displacementMap.channel),emissiveMapUv:R&&v(f.emissiveMap.channel),metalnessMapUv:F&&v(f.metalnessMap.channel),roughnessMapUv:T&&v(f.roughnessMap.channel),anisotropyMapUv:B&&v(f.anisotropyMap.channel),clearcoatMapUv:$&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:K&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:he&&v(f.sheenRoughnessMap.channel),specularMapUv:Ae&&v(f.specularMap.channel),specularColorMapUv:Fe&&v(f.specularColorMap.channel),specularIntensityMapUv:He&&v(f.specularIntensityMap.channel),transmissionMapUv:Re&&v(f.transmissionMap.channel),thicknessMapUv:Ne&&v(f.thicknessMap.channel),alphaMapUv:dt&&v(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(E||V),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!b.attributes.uv&&(H||dt),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:M.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:oe,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jn,decodeVideoTexture:H&&f.map.isVideoTexture===!0&&Rt.getTransfer(f.map.colorSpace)===Ot,decodeVideoTextureEmissive:R&&f.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(f.emissiveMap.colorSpace)===Ot,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kt,flipSided:f.side===vi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ln&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&f.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=br[g];y=sg.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,M=h.length;x<M;x++){let C=h[x];if(C.cacheKey===g){y=C,++y.usedTimes;break}}return y===void 0&&(y=new Zx(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Qx(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pg(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||e_),i.length>1&&i.sort(o||Lg),r.length>1&&r.sort(o||Lg)}}}function t_(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Pg,n.set(e,[r])):t>=i.length?(r=new Pg,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function n_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Xe};break;case"SpotLight":t={position:new D,direction:new D,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var i_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a_(n){let e=new n_,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Ue,s=new Ue;return{setup:function(o){let l=0,c=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,M=0,C=0;o.sort(r_);for(let U=0,_=o.length;U<_;U++){let P=o[U],N=P.color,k=P.intensity,W=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=N.r*k,c+=N.g*k,h+=N.b*k;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(P.sh.coefficients[Q],k);C++}else if(P.isDirectionalLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,ee=t.get(P);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,i.directionalShadow[u]=ee,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=P.shadow.matrix,f++}i.directional[u]=Q,u++}else if(P.isSpotLight){let Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(N).multiplyScalar(k),Q.distance=W,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,i.spot[p]=Q;let ne=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,ne.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[p]=ne.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,i.spotShadow[p]=ee,i.spotShadowMap[p]=Z,y++}p++}else if(P.isRectAreaLight){let Q=e.get(P);Q.color.copy(N).multiplyScalar(k),Q.halfWidth.set(.5*P.width,0,0),Q.halfHeight.set(0,.5*P.height,0),i.rectArea[m]=Q,m++}else if(P.isPointLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let ne=P.shadow,ee=t.get(P);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,ee.shadowCameraNear=ne.camera.near,ee.shadowCameraFar=ne.camera.far,i.pointShadow[d]=ee,i.pointShadowMap[d]=Z,i.pointShadowMatrix[d]=P.shadow.matrix,g++}i.point[d]=Q,d++}else if(P.isHemisphereLight){let Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(k),Q.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[v]=Q,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===v&&b.numDirectionalShadows===f&&b.numPointShadows===g&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===C||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=v,b.numDirectionalShadows=f,b.numPointShadows=g,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=C,i.version=i_++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function Ig(n){let e=new a_(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function s_(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Ig(n),e.set(t,[a])):i>=r.length?(a=new Ig(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function o_(n,e,t){let i=new $r,r=new Me,a=new Me,s=new et,o=new Ah({depthPacking:q0}),l=new Eh,c={},h=t.maxTextureSize,u={[oo]:vi,[vi]:oo,[kt]:kt},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let g=this.type;function y(b,U){let _=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fi(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(U,null,_,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(U,null,_,p,v,null)}function x(b,U,_,P){let N=null,k=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)N=k;else if(N=_.isPointLight===!0?l:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let W=N.uuid,Z=U.uuid,Q=c[W];Q===void 0&&(Q={},c[W]=Q);let ne=Q[Z];ne===void 0&&(ne=N.clone(),Q[Z]=ne,U.addEventListener("dispose",C)),N=ne}return N.visible=U.visible,N.wireframe=U.wireframe,N.side=P===Mr?U.shadowSide!==null?U.shadowSide:U.side:U.shadowSide!==null?U.shadowSide:u[U.side],N.alphaMap=U.alphaMap,N.alphaTest=U.alphaTest,N.map=U.map,N.clipShadows=U.clipShadows,N.clippingPlanes=U.clippingPlanes,N.clipIntersection=U.clipIntersection,N.displacementMap=U.displacementMap,N.displacementScale=U.displacementScale,N.displacementBias=U.displacementBias,N.wireframeLinewidth=U.wireframeLinewidth,N.linewidth=U.linewidth,_.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(n.properties.get(N).light=_),N}function M(b,U,_,P,N){if(b.visible===!1)return;if(b.layers.test(U.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Mr)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let W=e.update(b),Z=b.material;if(Array.isArray(Z)){let Q=W.groups;for(let ne=0,ee=Q.length;ne<ee;ne++){let oe=Q[ne],le=Z[oe.materialIndex];if(le&&le.visible){let ae=x(b,le,P,N);b.onBeforeShadow(n,b,U,_,W,ae,oe),n.renderBufferDirect(_,null,W,ae,b,oe),b.onAfterShadow(n,b,U,_,W,ae,oe)}}}else if(Z.visible){let Q=x(b,Z,P,N);b.onBeforeShadow(n,b,U,_,W,Q,null),n.renderBufferDirect(_,null,W,Q,b,null),b.onAfterShadow(n,b,U,_,W,Q,null)}}let k=b.children;for(let W=0,Z=k.length;W<Z;W++)M(k[W],U,_,P,N)}function C(b){b.target.removeEventListener("dispose",C);for(let U in c){let _=c[U],P=b.target.uuid;P in _&&(_[P].dispose(),delete _[P])}}this.render=function(b,U,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let P=n.getRenderTarget(),N=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ea),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=g!==Mr&&this.type===Mr,Q=g===Mr&&this.type!==Mr;for(let ne=0,ee=b.length;ne<ee;ne++){let oe=b[ne],le=oe.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;r.copy(le.mapSize);let ae=le.getFrameExtents();if(r.multiply(ae),a.copy(le.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ae.x),r.x=a.x*ae.x,le.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ae.y),r.y=a.y*ae.y,le.mapSize.y=a.y)),le.map===null||Z===!0||Q===!0){let Y=this.type!==Mr?{minFilter:Bi,magFilter:Bi}:{};le.map!==null&&le.map.dispose(),le.map=new fi(r.x,r.y,Y),le.map.texture.name=oe.name+".shadowMap",le.camera.updateProjectionMatrix()}n.setRenderTarget(le.map),n.clear();let ce=le.getViewportCount();for(let Y=0;Y<ce;Y++){let H=le.getViewport(Y);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),W.viewport(s),le.updateMatrices(oe,Y),i=le.getFrustum(),M(U,_,le.camera,oe,this.type)}le.isPointLightShadow!==!0&&this.type===Mr&&y(le,_),le.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(P,N,k)}}var l_={[Gh]:Hh,[Wh]:jh,[qh]:Yh,[Bl]:Xh,[Hh]:Gh,[jh]:Wh,[Yh]:qh,[Xh]:Bl};function c_(n,e){let t=new function(){let T=!1,V=new et,X=null,ue=new et(0,0,0,0);return{setMask:function(G){X===G||T||(n.colorMask(G,G,G,G),X=G)},setLocked:function(G){T=G},setClear:function(G,w,I,B,$){$===!0&&(G*=B,w*=B,I*=B),V.set(G,w,I,B),ue.equals(V)===!1&&(n.clearColor(G,w,I,B),ue.copy(V))},reset:function(){T=!1,X=null,ue.set(-1,0,0,0)}}},i=new function(){let T=!1,V=!1,X=null,ue=null,G=null;return{setReversed:function(w){if(V!==w){let I=e.get("EXT_clip_control");V?I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT):I.clipControlEXT(I.LOWER_LEFT_EXT,I.NEGATIVE_ONE_TO_ONE_EXT);let B=G;G=null,this.setClear(B)}V=w},getReversed:function(){return V},setTest:function(w){w?j(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(w){X===w||T||(n.depthMask(w),X=w)},setFunc:function(w){if(V&&(w=l_[w]),ue!==w){switch(w){case Gh:n.depthFunc(n.NEVER);break;case Hh:n.depthFunc(n.ALWAYS);break;case Wh:n.depthFunc(n.LESS);break;case Bl:n.depthFunc(n.LEQUAL);break;case qh:n.depthFunc(n.EQUAL);break;case Xh:n.depthFunc(n.GEQUAL);break;case jh:n.depthFunc(n.GREATER);break;case Yh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=w}},setLocked:function(w){T=w},setClear:function(w){G!==w&&(V&&(w=1-w),n.clearDepth(w),G=w)},reset:function(){T=!1,X=null,ue=null,G=null,V=!1}}},r=new function(){let T=!1,V=null,X=null,ue=null,G=null,w=null,I=null,B=null,$=null;return{setTest:function(K){T||(K?j(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(K){V===K||T||(n.stencilMask(K),V=K)},setFunc:function(K,se,fe){X===K&&ue===se&&G===fe||(n.stencilFunc(K,se,fe),X=K,ue=se,G=fe)},setOp:function(K,se,fe){w===K&&I===se&&B===fe||(n.stencilOp(K,se,fe),w=K,I=se,B=fe)},setLocked:function(K){T=K},setClear:function(K){$!==K&&(n.clearStencil(K),$=K)},reset:function(){T=!1,V=null,X=null,ue=null,G=null,w=null,I=null,B=null,$=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,M=new Xe(0,0,0),C=0,b=!1,U=null,_=null,P=null,N=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Q=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=Q>=1):ne.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=Q>=2);let ee=null,oe={},le=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ce=new et().fromArray(le),Y=new et().fromArray(ae);function H(T,V,X,ue){let G=new Uint8Array(4),w=n.createTexture();n.bindTexture(T,w),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let I=0;I<X;I++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(V+I,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return w}let q={};function j(T){o[T]!==!0&&(n.enable(T),o[T]=!0)}function re(T){o[T]!==!1&&(n.disable(T),o[T]=!1)}q[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),j(n.DEPTH_TEST),i.setFunc(Bl),L(!1),R(Wd),j(n.CULL_FACE),E(Ea);let A={[lo]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};A[f0]=n.MIN,A[m0]=n.MAX;let S={[kh]:n.ZERO,[g0]:n.ONE,[v0]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[S0]:n.SRC_ALPHA_SATURATE,[M0]:n.DST_COLOR,[x0]:n.DST_ALPHA,[y0]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[b0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[w0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[E0]:n.ONE_MINUS_CONSTANT_ALPHA};function E(T,V,X,ue,G,w,I,B,$,K){if(T!==Ea){if(d===!1&&(j(n.BLEND),d=!0),T===Oh)G=G||V,w=w||X,I=I||ue,V===m&&G===g||(n.blendEquationSeparate(A[V],A[G]),m=V,g=G),X===v&&ue===f&&w===y&&I===x||(n.blendFuncSeparate(S[X],S[ue],S[w],S[I]),v=X,f=ue,y=w,x=I),B.equals(M)!==!1&&$===C||(n.blendColor(B.r,B.g,B.b,$),M.copy(B),C=$),p=T,b=!1;else if(T!==p||K!==b){if(m===lo&&g===lo||(n.blendEquation(n.FUNC_ADD),m=lo,g=lo),K)switch(T){case Nl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xd:n.blendFunc(n.ONE,n.ONE);break;case jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case Nl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}v=null,f=null,y=null,x=null,M.set(0,0,0),C=0,p=T,b=K}}else d===!0&&(re(n.BLEND),d=!1)}function L(T){U!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),U=T)}function R(T){T!==h0?(j(n.CULL_FACE),T!==_&&(T===Wd?n.cullFace(n.BACK):T===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),_=T}function F(T,V,X){T?(j(n.POLYGON_OFFSET_FILL),N===V&&k===X||(n.polygonOffset(V,X),N=V,k=X)):re(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:j,disable:re,bindFramebuffer:function(T,V){return l[T]!==V&&(n.bindFramebuffer(T,V),l[T]=V,T===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=V),T===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=V),!0)},drawBuffers:function(T,V){let X=h,ue=!1;if(T){X=c.get(V),X===void 0&&(X=[],c.set(V,X));let G=T.textures;if(X.length!==G.length||X[0]!==n.COLOR_ATTACHMENT0){for(let w=0,I=G.length;w<I;w++)X[w]=n.COLOR_ATTACHMENT0+w;X.length=G.length,ue=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ue=!0);ue&&n.drawBuffers(X)},useProgram:function(T){return u!==T&&(n.useProgram(T),u=T,!0)},setBlending:E,setMaterial:function(T,V){T.side===kt?re(n.CULL_FACE):j(n.CULL_FACE);let X=T.side===vi;V&&(X=!X),L(X),T.blending===Nl&&T.transparent===!1?E(Ea):E(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),i.setFunc(T.depthFunc),i.setTest(T.depthTest),i.setMask(T.depthWrite),t.setMask(T.colorWrite);let ue=T.stencilWrite;r.setTest(ue),ue&&(r.setMask(T.stencilWriteMask),r.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),r.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),F(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:R,setLineWidth:function(T){T!==P&&(Z&&n.lineWidth(T),P=T)},setPolygonOffset:F,setScissorTest:function(T){T?j(n.SCISSOR_TEST):re(n.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=n.TEXTURE0+W-1),ee!==T&&(n.activeTexture(T),ee=T)},bindTexture:function(T,V,X){X===void 0&&(X=ee===null?n.TEXTURE0+W-1:ee);let ue=oe[X];ue===void 0&&(ue={type:void 0,texture:void 0},oe[X]=ue),ue.type===T&&ue.texture===V||(ee!==X&&(n.activeTexture(X),ee=X),n.bindTexture(T,V||q[T]),ue.type=T,ue.texture=V)},unbindTexture:function(){let T=oe[ee];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,V){let X=s.get(V);X===void 0&&(X=new WeakMap,s.set(V,X));let ue=X.get(T);ue===void 0&&(ue=n.getUniformBlockIndex(V,T.name),X.set(T,ue))},uniformBlockBinding:function(T,V){let X=s.get(V).get(T);a.get(V)!==X&&(n.uniformBlockBinding(V,X,T.__bindingPointIndex),a.set(V,X))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){ce.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),ce.copy(T))},viewport:function(T){Y.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),Y.copy(T))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ee=null,oe={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,M=new Xe(0,0,0),C=0,b=!1,U=null,_=null,P=null,N=null,k=null,ce.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function h_(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):Js("canvas")}function v(A,S,E){let L=1,R=re(A);if((R.width>E||R.height>E)&&(L=E/Math.max(R.width,R.height)),L<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let F=Math.floor(L*R.width),T=Math.floor(L*R.height);u===void 0&&(u=m(F,T));let V=S?m(F,T):u;return V.width=F,V.height=T,V.getContext("2d").drawImage(A,0,0,F,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+F+"x"+T+")."),V}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),A}return A}function f(A){return A.generateMipmaps}function g(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,S,E,L,R=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let F=S;if(S===n.RED&&(E===n.FLOAT&&(F=n.R32F),E===n.HALF_FLOAT&&(F=n.R16F),E===n.UNSIGNED_BYTE&&(F=n.R8)),S===n.RED_INTEGER&&(E===n.UNSIGNED_BYTE&&(F=n.R8UI),E===n.UNSIGNED_SHORT&&(F=n.R16UI),E===n.UNSIGNED_INT&&(F=n.R32UI),E===n.BYTE&&(F=n.R8I),E===n.SHORT&&(F=n.R16I),E===n.INT&&(F=n.R32I)),S===n.RG&&(E===n.FLOAT&&(F=n.RG32F),E===n.HALF_FLOAT&&(F=n.RG16F),E===n.UNSIGNED_BYTE&&(F=n.RG8)),S===n.RG_INTEGER&&(E===n.UNSIGNED_BYTE&&(F=n.RG8UI),E===n.UNSIGNED_SHORT&&(F=n.RG16UI),E===n.UNSIGNED_INT&&(F=n.RG32UI),E===n.BYTE&&(F=n.RG8I),E===n.SHORT&&(F=n.RG16I),E===n.INT&&(F=n.RG32I)),S===n.RGB_INTEGER&&(E===n.UNSIGNED_BYTE&&(F=n.RGB8UI),E===n.UNSIGNED_SHORT&&(F=n.RGB16UI),E===n.UNSIGNED_INT&&(F=n.RGB32UI),E===n.BYTE&&(F=n.RGB8I),E===n.SHORT&&(F=n.RGB16I),E===n.INT&&(F=n.RGB32I)),S===n.RGBA_INTEGER&&(E===n.UNSIGNED_BYTE&&(F=n.RGBA8UI),E===n.UNSIGNED_SHORT&&(F=n.RGBA16UI),E===n.UNSIGNED_INT&&(F=n.RGBA32UI),E===n.BYTE&&(F=n.RGBA8I),E===n.SHORT&&(F=n.RGBA16I),E===n.INT&&(F=n.RGBA32I)),S===n.RGB&&E===n.UNSIGNED_INT_5_9_9_9_REV&&(F=n.RGB9_E5),S===n.RGBA){let T=R?dl:Rt.getTransfer(L);E===n.FLOAT&&(F=n.RGBA32F),E===n.HALF_FLOAT&&(F=n.RGBA16F),E===n.UNSIGNED_BYTE&&(F=T===Ot?n.SRGB8_ALPHA8:n.RGBA8),E===n.UNSIGNED_SHORT_4_4_4_4&&(F=n.RGBA4),E===n.UNSIGNED_SHORT_5_5_5_1&&(F=n.RGB5_A1)}return F!==n.R16F&&F!==n.R32F&&F!==n.RG16F&&F!==n.RG32F&&F!==n.RGBA16F&&F!==n.RGBA32F||e.get("EXT_color_buffer_float"),F}function M(A,S){let E;return A?S===null||S===Ca||S===ho?E=n.DEPTH24_STENCIL8:S===ti?E=n.DEPTH32F_STENCIL8:S===co&&(E=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ca||S===ho?E=n.DEPTH_COMPONENT24:S===ti?E=n.DEPTH_COMPONENT32F:S===co&&(E=n.DEPTH_COMPONENT16),E}function C(A,S){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==Bi&&A.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function b(A){let S=A.target;S.removeEventListener("dispose",b),(function(E){let L=i.get(E);if(L.__webglInit===void 0)return;let R=E.source,F=d.get(R);if(F){let T=F[L.__cacheKey];T.usedTimes--,T.usedTimes===0&&_(E),Object.keys(F).length===0&&d.delete(R)}i.remove(E)})(S),S.isVideoTexture&&h.delete(S)}function U(A){let S=A.target;S.removeEventListener("dispose",U),(function(E){let L=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(L.__webglFramebuffer[F]))for(let T=0;T<L.__webglFramebuffer[F].length;T++)n.deleteFramebuffer(L.__webglFramebuffer[F][T]);else n.deleteFramebuffer(L.__webglFramebuffer[F]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[F])}else{if(Array.isArray(L.__webglFramebuffer))for(let F=0;F<L.__webglFramebuffer.length;F++)n.deleteFramebuffer(L.__webglFramebuffer[F]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let F=0;F<L.__webglColorRenderbuffer.length;F++)L.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[F]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let R=E.textures;for(let F=0,T=R.length;F<T;F++){let V=i.get(R[F]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),s.memory.textures--),i.remove(R[F])}i.remove(E)})(S)}function _(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let E=A.source;delete d.get(E)[S.__cacheKey],s.memory.textures--}let P=0;function N(A,S){let E=i.get(A);if(A.isVideoTexture&&(function(L){let R=s.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&E.__version!==A.version){let L=A.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void ee(E,A,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,E.__webglTexture,n.TEXTURE0+S)}let k={[Cn]:n.REPEAT,[Ys]:n.CLAMP_TO_EDGE,[ah]:n.MIRRORED_REPEAT},W={[Bi]:n.NEAREST,[B0]:n.NEAREST_MIPMAP_NEAREST,[kl]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Kh]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},Z={[Y0]:n.NEVER,[eg]:n.ALWAYS,[$0]:n.LESS,[Ep]:n.LEQUAL,[Z0]:n.EQUAL,[Q0]:n.GEQUAL,[J0]:n.GREATER,[K0]:n.NOTEQUAL};function Q(A,S){if(S.type!==ti||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Rn&&S.magFilter!==Kh&&S.magFilter!==kl&&S.magFilter!==_i&&S.minFilter!==Rn&&S.minFilter!==Kh&&S.minFilter!==kl&&S.minFilter!==_i||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,k[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,k[S.wrapT]),A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY||n.texParameteri(A,n.TEXTURE_WRAP_R,k[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,W[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bi||S.minFilter!==kl&&S.minFilter!==_i||S.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let E=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ne(A,S){let E=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",b));let L=S.source,R=d.get(L);R===void 0&&(R={},d.set(L,R));let F=(function(T){let V=[];return V.push(T.wrapS),V.push(T.wrapT),V.push(T.wrapR||0),V.push(T.magFilter),V.push(T.minFilter),V.push(T.anisotropy),V.push(T.internalFormat),V.push(T.format),V.push(T.type),V.push(T.generateMipmaps),V.push(T.premultiplyAlpha),V.push(T.flipY),V.push(T.unpackAlignment),V.push(T.colorSpace),V.join()})(S);if(F!==A.__cacheKey){R[F]===void 0&&(R[F]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,E=!0),R[F].usedTimes++;let T=R[A.__cacheKey];T!==void 0&&(R[A.__cacheKey].usedTimes--,T.usedTimes===0&&_(S)),A.__cacheKey=F,A.__webglTexture=R[F].texture}return E}function ee(A,S,E){let L=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=n.TEXTURE_3D);let R=ne(A,S),F=S.source;t.bindTexture(L,A.__webglTexture,n.TEXTURE0+E);let T=i.get(F);if(F.version!==T.__version||R===!0){t.activeTexture(n.TEXTURE0+E);let V=Rt.getPrimaries(Rt.workingColorSpace),X=S.colorSpace===Jr?null:Rt.getPrimaries(S.colorSpace),ue=S.colorSpace===Jr||V===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let G=v(S.image,!1,r.maxTextureSize);G=j(S,G);let w=a.convert(S.format,S.colorSpace),I=a.convert(S.type),B,$=x(S.internalFormat,w,I,S.colorSpace,S.isVideoTexture);Q(L,S);let K=S.mipmaps,se=S.isVideoTexture!==!0,fe=T.__version===void 0||R===!0,xe=F.dataReady,_e=C(S,G);if(S.isDepthTexture)$=M(S.format===Ja,S.type),fe&&(se?t.texStorage2D(n.TEXTURE_2D,1,$,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,$,G.width,G.height,0,w,I,null));else if(S.isDataTexture)if(K.length>0){se&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,$,K[0].width,K[0].height);for(let he=0,Ae=K.length;he<Ae;he++)B=K[he],se?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,B.width,B.height,w,I,B.data):t.texImage2D(n.TEXTURE_2D,he,$,B.width,B.height,0,w,I,B.data);S.generateMipmaps=!1}else se?(fe&&t.texStorage2D(n.TEXTURE_2D,_e,$,G.width,G.height),xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,w,I,G.data)):t.texImage2D(n.TEXTURE_2D,0,$,G.width,G.height,0,w,I,G.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){se&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,$,K[0].width,K[0].height,G.depth);for(let he=0,Ae=K.length;he<Ae;he++)if(B=K[he],S.format!==vn)if(w!==null)if(se){if(xe)if(S.layerUpdates.size>0){let Fe=Dp(B.width,B.height,S.format,S.type);for(let He of S.layerUpdates){let Re=B.data.subarray(He*Fe/B.data.BYTES_PER_ELEMENT,(He+1)*Fe/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,He,B.width,B.height,1,w,Re)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,B.width,B.height,G.depth,w,B.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,$,B.width,B.height,G.depth,0,B.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,B.width,B.height,G.depth,w,I,B.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,$,B.width,B.height,G.depth,0,w,I,B.data)}else{se&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,$,K[0].width,K[0].height);for(let he=0,Ae=K.length;he<Ae;he++)B=K[he],S.format!==vn?w!==null?se?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,B.width,B.height,w,B.data):t.compressedTexImage2D(n.TEXTURE_2D,he,$,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,B.width,B.height,w,I,B.data):t.texImage2D(n.TEXTURE_2D,he,$,B.width,B.height,0,w,I,B.data)}else if(S.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,$,G.width,G.height,G.depth),xe)if(S.layerUpdates.size>0){let he=Dp(G.width,G.height,S.format,S.type);for(let Ae of S.layerUpdates){let Fe=G.data.subarray(Ae*he/G.data.BYTES_PER_ELEMENT,(Ae+1)*he/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,G.width,G.height,1,w,I,Fe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,w,I,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,G.width,G.height,G.depth,0,w,I,G.data);else if(S.isData3DTexture)se?(fe&&t.texStorage3D(n.TEXTURE_3D,_e,$,G.width,G.height,G.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,w,I,G.data)):t.texImage3D(n.TEXTURE_3D,0,$,G.width,G.height,G.depth,0,w,I,G.data);else if(S.isFramebufferTexture){if(fe)if(se)t.texStorage2D(n.TEXTURE_2D,_e,$,G.width,G.height);else{let he=G.width,Ae=G.height;for(let Fe=0;Fe<_e;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,$,he,Ae,0,w,I,null),he>>=1,Ae>>=1}}else if(K.length>0){if(se&&fe){let he=re(K[0]);t.texStorage2D(n.TEXTURE_2D,_e,$,he.width,he.height)}for(let he=0,Ae=K.length;he<Ae;he++)B=K[he],se?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,w,I,B):t.texImage2D(n.TEXTURE_2D,he,$,w,I,B);S.generateMipmaps=!1}else if(se){if(fe){let he=re(G);t.texStorage2D(n.TEXTURE_2D,_e,$,he.width,he.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,w,I,G)}else t.texImage2D(n.TEXTURE_2D,0,$,w,I,G);f(S)&&g(L),T.__version=F.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function oe(A,S,E,L,R,F){let T=a.convert(E.format,E.colorSpace),V=a.convert(E.type),X=x(E.internalFormat,T,V,E.colorSpace),ue=i.get(S),G=i.get(E);if(G.__renderTarget=S,!ue.__hasExternalTextures){let w=Math.max(1,S.width>>F),I=Math.max(1,S.height>>F);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,F,X,w,I,S.depth,0,T,V,null):t.texImage2D(R,F,X,w,I,0,T,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),q(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,R,G.__webglTexture,0,H(S)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,R,G.__webglTexture,F),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(A,S,E){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let L=S.depthTexture,R=L&&L.isDepthTexture?L.type:null,F=M(S.stencilBuffer,R),T=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=H(S);q(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V,F,S.width,S.height):E?n.renderbufferStorageMultisample(n.RENDERBUFFER,V,F,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,F,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,A)}else{let L=S.textures;for(let R=0;R<L.length;R++){let F=L[R],T=a.convert(F.format,F.colorSpace),V=a.convert(F.type),X=x(F.internalFormat,T,V,F.colorSpace),ue=H(S);E&&q(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,X,S.width,S.height):q(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,X,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,X,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(A){let S=i.get(A),E=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let L=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let R=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",R)};L.addEventListener("dispose",R),S.__depthDisposeCallback=R}S.__boundDepthTexture=L}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(E)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(R.depthTexture);F.__renderTarget=R,F.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let T=F.__webglTexture,V=H(R);if(R.depthTexture.format===$s)q(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0);else{if(R.depthTexture.format!==Ja)throw new Error("Unknown depthTexture format");q(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0)}})(S.__webglFramebuffer,A)}else if(E){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=n.createRenderbuffer(),le(S.__webglDepthbuffer[L],A,!1);else{let R=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=S.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,F)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),le(S.__webglDepthbuffer,A,!1);else{let L=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ce=[],Y=[];function H(A){return Math.min(r.maxSamples,A.samples)}function q(A){let S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function j(A,S){let E=A.colorSpace,L=A.format,R=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||E!==qr&&E!==Jr&&(Rt.getTransfer(E)===Ot?L===vn&&R===rr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",E)),S}function re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=N,this.setTexture2DArray=function(A,S){let E=i.get(A);A.version>0&&E.__version!==A.version?ee(E,A,S):t.bindTexture(n.TEXTURE_2D_ARRAY,E.__webglTexture,n.TEXTURE0+S)},this.setTexture3D=function(A,S){let E=i.get(A);A.version>0&&E.__version!==A.version?ee(E,A,S):t.bindTexture(n.TEXTURE_3D,E.__webglTexture,n.TEXTURE0+S)},this.setTextureCube=function(A,S){let E=i.get(A);A.version>0&&E.__version!==A.version?(function(L,R,F){if(R.image.length!==6)return;let T=ne(L,R),V=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+F);let X=i.get(V);if(V.version!==X.__version||T===!0){t.activeTexture(n.TEXTURE0+F);let ue=Rt.getPrimaries(Rt.workingColorSpace),G=R.colorSpace===Jr?null:Rt.getPrimaries(R.colorSpace),w=R.colorSpace===Jr||ue===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let I=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,$=[];for(let Re=0;Re<6;Re++)$[Re]=I||B?B?R.image[Re].image:R.image[Re]:v(R.image[Re],!0,r.maxCubemapSize),$[Re]=j(R,$[Re]);let K=$[0],se=a.convert(R.format,R.colorSpace),fe=a.convert(R.type),xe=x(R.internalFormat,se,fe,R.colorSpace),_e=R.isVideoTexture!==!0,he=X.__version===void 0||T===!0,Ae=V.dataReady,Fe,He=C(R,K);if(Q(n.TEXTURE_CUBE_MAP,R),I){_e&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,xe,K.width,K.height);for(let Re=0;Re<6;Re++){Fe=$[Re].mipmaps;for(let Ne=0;Ne<Fe.length;Ne++){let ze=Fe[Ne];R.format!==vn?se!==null?_e?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne,0,0,ze.width,ze.height,se,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne,xe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne,0,0,ze.width,ze.height,se,fe,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne,xe,ze.width,ze.height,0,se,fe,ze.data)}}}else{if(Fe=R.mipmaps,_e&&he){Fe.length>0&&He++;let Re=re($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,xe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(B){_e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,$[Re].width,$[Re].height,se,fe,$[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,xe,$[Re].width,$[Re].height,0,se,fe,$[Re].data);for(let Ne=0;Ne<Fe.length;Ne++){let ze=Fe[Ne].image[Re].image;_e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne+1,0,0,ze.width,ze.height,se,fe,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne+1,xe,ze.width,ze.height,0,se,fe,ze.data)}}else{_e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se,fe,$[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,xe,se,fe,$[Re]);for(let Ne=0;Ne<Fe.length;Ne++){let ze=Fe[Ne];_e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne+1,0,0,se,fe,ze.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne+1,xe,se,fe,ze.image[Re])}}}f(R)&&g(n.TEXTURE_CUBE_MAP),X.__version=V.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version})(E,A,S):t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+S)},this.rebindTextures=function(A,S,E){let L=i.get(A);S!==void 0&&oe(L.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),E!==void 0&&ae(A)},this.setupRenderTarget=function(A){let S=A.texture,E=i.get(A),L=i.get(S);A.addEventListener("dispose",U);let R=A.textures,F=A.isWebGLCubeRenderTarget===!0,T=R.length>1;if(T||(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=S.version,s.memory.textures++),F){E.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0){E.__webglFramebuffer[V]=[];for(let X=0;X<S.mipmaps.length;X++)E.__webglFramebuffer[V][X]=n.createFramebuffer()}else E.__webglFramebuffer[V]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){E.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)E.__webglFramebuffer[V]=n.createFramebuffer()}else E.__webglFramebuffer=n.createFramebuffer();if(T)for(let V=0,X=R.length;V<X;V++){let ue=i.get(R[V]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&q(A)===!1){E.__webglMultisampledFramebuffer=n.createFramebuffer(),E.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let V=0;V<R.length;V++){let X=R[V];E.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,E.__webglColorRenderbuffer[V]);let ue=a.convert(X.format,X.colorSpace),G=a.convert(X.type),w=x(X.internalFormat,ue,G,X.colorSpace,A.isXRRenderTarget===!0),I=H(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,I,w,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,E.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(E.__webglDepthRenderbuffer=n.createRenderbuffer(),le(E.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(F){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),Q(n.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)oe(E.__webglFramebuffer[V][X],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,X);else oe(E.__webglFramebuffer[V],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);f(S)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let V=0,X=R.length;V<X;V++){let ue=R[V],G=i.get(ue);t.bindTexture(n.TEXTURE_2D,G.__webglTexture),Q(n.TEXTURE_2D,ue),oe(E.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,0),f(ue)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(V=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,L.__webglTexture),Q(V,S),S.mipmaps&&S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)oe(E.__webglFramebuffer[X],A,S,n.COLOR_ATTACHMENT0,V,X);else oe(E.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,V,0);f(S)&&g(V),t.unbindTexture()}A.depthBuffer&&ae(A)},this.updateRenderTargetMipmap=function(A){let S=A.textures;for(let E=0,L=S.length;E<L;E++){let R=S[E];if(f(R)){let F=y(A),T=i.get(R).__webglTexture;t.bindTexture(F,T),g(F),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(q(A)===!1){let S=A.textures,E=A.width,L=A.height,R=n.COLOR_BUFFER_BIT,F=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=i.get(A),V=S.length>1;if(V)for(let X=0;X<S.length;X++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let X=0;X<S.length;X++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,T.__webglColorRenderbuffer[X]);let ue=i.get(S[X]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,E,L,0,0,E,L,R,n.NEAREST),l===!0&&(ce.length=0,Y.length=0,ce.push(n.COLOR_ATTACHMENT0+X),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(F),Y.push(F),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let X=0;X<S.length;X++){t.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,T.__webglColorRenderbuffer[X]);let ue=i.get(S[X]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=q}function u_(n,e){return{convert:function(t,i=Jr){let r,a=Rt.getTransfer(i);if(t===rr)return n.UNSIGNED_BYTE;if(t===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Zd)return n.BYTE;if(t===Jd)return n.SHORT;if(t===co)return n.UNSIGNED_SHORT;if(t===Qh)return n.INT;if(t===Ca)return n.UNSIGNED_INT;if(t===ti)return n.FLOAT;if(t===ni)return n.HALF_FLOAT;if(t===O0)return n.ALPHA;if(t===k0)return n.RGB;if(t===vn)return n.RGBA;if(t===V0)return n.LUMINANCE;if(t===G0)return n.LUMINANCE_ALPHA;if(t===$s)return n.DEPTH_COMPONENT;if(t===Ja)return n.DEPTH_STENCIL;if(t===uo)return n.RED;if(t===nu)return n.RED_INTEGER;if(t===H0)return n.RG;if(t===Qd)return n.RG_INTEGER;if(t===ep)return n.RGBA_INTEGER;if(t===iu||t===ru||t===au||t===su)if(a===Ot){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===iu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ru)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===au)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===iu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ru)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===au)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===su)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===tp||t===np||t===ip||t===rp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===tp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===np)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ip)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===rp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ap||t===sp||t===op){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===ap||t===sp)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===op)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===lp||t===cp||t===hp||t===up||t===dp||t===pp||t===fp||t===mp||t===gp||t===vp||t===yp||t===xp||t===_p||t===Mp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===lp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===cp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===hp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===up)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===dp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===pp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===fp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===mp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===gp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===vp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===yp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===xp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===_p)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Mp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ou||t===bp||t===Sp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===ou)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===bp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Sp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===W0||t===wp||t===Tp||t===Ap){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(t===wp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Tp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ap)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ho?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var d_={type:"move"},Hl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Wt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jp=class extends Xr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new Xp,f=t.getContextAttributes(),g=null,y=null,x=[],M=[],C=new Me,b=null,U=new En;U.viewport=new et;let _=new En;_.viewport=new et;let P=[U,_],N=new zh,k=null,W=null;function Z(Y){let H=M.indexOf(Y.inputSource);if(H===-1)return;let q=x[H];q!==void 0&&(q.update(Y.inputSource,Y.frame,c||s),q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Q(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<x.length;Y++){let H=M[Y];H!==null&&(M[Y]=null,x[Y].disconnect(H))}k=null,W=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function ne(Y){for(let H=0;H<Y.removed.length;H++){let q=Y.removed[H],j=M.indexOf(q);j>=0&&(M[j]=null,x[j].disconnect(q))}for(let H=0;H<Y.added.length;H++){let q=Y.added[H],j=M.indexOf(q);if(j===-1){for(let A=0;A<x.length;A++){if(A>=M.length){M.push(q),j=A;break}if(M[A]===null){M[A]=q,j=A;break}}if(j===-1)break}let re=x[j];re&&re.connect(q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let H=x[Y];return H===void 0&&(H=new Hl,x[Y]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Y){let H=x[Y];return H===void 0&&(H=new Hl,x[Y]=H),H.getGripSpace()},this.getHand=function(Y){let H=x[Y];return H===void 0&&(H=new Hl,x[Y]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",ne),f.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let H=null,q=null,j=null;f.depth&&(j=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=f.stencil?Ja:$s,q=f.stencil?ho:Ca);let re={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fi(d.textureWidth,d.textureHeight,{format:vn,type:rr,depthTexture:new Ml(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fi(p.framebufferWidth,p.framebufferHeight,{format:vn,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ee=new D,oe=new D;function le(Y,H){H===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(H.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let H=Y.near,q=Y.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(q=v.depthFar)),N.near=_.near=U.near=H,N.far=_.far=U.far=q,k===N.near&&W===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,W=N.far),U.layers.mask=2|Y.layers.mask,_.layers.mask=4|Y.layers.mask,N.layers.mask=U.layers.mask|_.layers.mask;let j=Y.parent,re=N.cameras;le(N,j);for(let A=0;A<re.length;A++)le(re[A],j);re.length===2?(function(A,S,E){ee.setFromMatrixPosition(S.matrixWorld),oe.setFromMatrixPosition(E.matrixWorld);let L=ee.distanceTo(oe),R=S.projectionMatrix.elements,F=E.projectionMatrix.elements,T=R[14]/(R[10]-1),V=R[14]/(R[10]+1),X=(R[9]+1)/R[5],ue=(R[9]-1)/R[5],G=(R[8]-1)/R[0],w=(F[8]+1)/F[0],I=T*G,B=T*w,$=L/(-G+w),K=$*-G;if(S.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(K),A.translateZ($),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),R[10]===-1)A.projectionMatrix.copy(S.projectionMatrix),A.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let se=T+$,fe=V+$,xe=I-K,_e=B+(L-K),he=X*V/fe*se,Ae=ue*V/fe*se;A.projectionMatrix.makePerspective(xe,_e,he,Ae,se,fe),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(N,U,_):N.projectionMatrix.copy(U.projectionMatrix),(function(A,S,E){E===null?A.matrix.copy(S.matrixWorld):(A.matrix.copy(E.matrixWorld),A.matrix.invert(),A.matrix.multiply(S.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(S.projectionMatrix),A.projectionMatrixInverse.copy(S.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Zs*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(Y,N,j)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)};let ae=null,ce=new Dg;ce.setAnimationLoop((function(Y,H){if(h=H.getViewerPose(c||s),m=H,h!==null){let q=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let j=!1;q.length!==N.cameras.length&&(N.cameras.length=0,j=!0);for(let A=0;A<q.length;A++){let S=q[A],E=null;if(p!==null)E=p.getViewport(S);else{let R=u.getViewSubImage(d,S);E=R.viewport,A===0&&(e.setRenderTargetTextures(y,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(y))}let L=P[A];L===void 0&&(L=new En,L.layers.enable(A),L.viewport=new et,P[A]=L),L.matrix.fromArray(S.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(S.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(E.x,E.y,E.width,E.height),A===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),j===!0&&N.cameras.push(L)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")){let A=u.getDepthInformation(q[0]);A&&A.isValid&&A.texture&&v.init(e,A,r.renderState)}}for(let q=0;q<x.length;q++){let j=M[q],re=x[q];j!==null&&re!==void 0&&re.update(j,H,c||s)}ae&&ae(Y,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),m=null})),this.setAnimationLoop=function(Y){ae=Y},this.dispose=function(){}}},cs=new Ln,p_=new Ue;function f_(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===vi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===vi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,cs.copy(l),cs.x*=-1,cs.y*=-1,cs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),r.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(cs)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Lp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vi&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function m_(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let C=0,b=g.length;C<b;C++){let U=Array.isArray(g[C])?g[C]:[g[C]];for(let _=0,P=U.length;_<P;_++){let N=U[_],k=Array.isArray(N.value)?N.value:[N.value];for(let W=0,Z=k.length;W<Z;W++){let Q=c(k[W]),ne=y%x,ee=ne%Q.boundary,oe=ne+ee;y+=ee,oe!==0&&x-oe<Q.storage&&(y+=x-oe),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Q.storage}}}let M=y%x;M>0&&(y+=x-M),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,C=y.length;M<C;M++){let b=Array.isArray(y[M])?y[M]:[y[M]];for(let U=0,_=b.length;U<_;U++){let P=b[U];if(l(P,M,U,x)===!0){let N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],W=0;for(let Z=0;Z<k.length;Z++){let Q=k[Z],ne=c(Q);typeof Q=="number"||typeof Q=="boolean"?(P.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,N+W,P.__data)):Q.isMatrix3?(P.__data[0]=Q.elements[0],P.__data[1]=Q.elements[1],P.__data[2]=Q.elements[2],P.__data[3]=0,P.__data[4]=Q.elements[3],P.__data[5]=Q.elements[4],P.__data[6]=Q.elements[5],P.__data[7]=0,P.__data[8]=Q.elements[6],P.__data[9]=Q.elements[7],P.__data[10]=Q.elements[8],P.__data[11]=0):(Q.toArray(P.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var du=class{constructor(e={}){let{canvas:t=tg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Zr,this.toneMappingExposure=1;let M=this,C=!1,b=0,U=0,_=null,P=-1,N=null,k=new et,W=new et,Z=null,Q=new Xe(0),ne=0,ee=t.width,oe=t.height,le=1,ae=null,ce=null,Y=new et(0,0,ee,oe),H=new et(0,0,ee,oe),q=!1,j=new $r,re=!1,A=!1;this.transmissionResolutionScale=1;let S=new Ue,E=new Ue,L=new D,R=new et,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function V(){return _===null?le:1}let X,ue,G,w,I,B,$,K,se,fe,xe,_e,he,Ae,Fe,He,Re,Ne,ze,dt,Et,Ct,ln,Jn,J=i;function An(z,de){return t.getContext(z,de)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),J===null){let de="webgl2";if(J=An(de,z),J===null)throw An(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function ui(){X=new Zy(J),X.init(),Ct=new u_(J,X),ue=new Xy(J,X,e,Ct),G=new c_(J,X),ue.reverseDepthBuffer&&d&&G.buffers.depth.setReversed(!0),w=new Qy(J),I=new Qx,B=new h_(J,X,G,I,ue,Ct,w),$=new Yy(M),K=new $y(M),se=new Vy(J),ln=new Wy(J,se),fe=new Jy(J,se,w,ln),xe=new tx(J,fe,se,w),ze=new ex(J,ue,B),He=new jy(I),_e=new Kx(M,$,K,X,ue,ln,He),he=new f_(M,I),Ae=new t_,Fe=new s_(X),Ne=new Hy(M,$,K,G,xe,p,l),Re=new o_(M,xe,ue),Jn=new m_(J,w,ue,G),dt=new qy(J,X,w),Et=new Ky(J,X,w),w.programs=_e.programs,M.capabilities=ue,M.extensions=X,M.properties=I,M.renderLists=Ae,M.shadowMap=Re,M.state=G,M.info=w}ui();let O=new jp(M,J);function te(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let z=w.autoReset,de=Re.enabled,ve=Re.autoUpdate,Se=Re.needsUpdate,me=Re.type;ui(),w.autoReset=z,Re.enabled=de,Re.autoUpdate=ve,Re.needsUpdate=Se,Re.type=me}function pe(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function be(z){let de=z.target;de.removeEventListener("dispose",be),(function(ve){(function(Se){let me=I.get(Se).programs;me!==void 0&&(me.forEach((function(Ee){_e.releaseProgram(Ee)})),Se.isShaderMaterial&&_e.releaseShaderCache(Se))})(ve),I.remove(ve)})(de)}function Ce(z,de,ve){z.transparent===!0&&z.side===kt&&z.forceSinglePass===!1?(z.side=vi,z.needsUpdate=!0,ha(z,de,ve),z.side=oo,z.needsUpdate=!0,ha(z,de,ve),z.side=kt):ha(z,de,ve)}this.xr=O,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let z=X.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=X.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(z){z!==void 0&&(le=z,this.setSize(ee,oe,!1))},this.getSize=function(z){return z.set(ee,oe)},this.setSize=function(z,de,ve=!0){O.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=z,oe=de,t.width=Math.floor(z*le),t.height=Math.floor(de*le),ve===!0&&(t.style.width=z+"px",t.style.height=de+"px"),this.setViewport(0,0,z,de))},this.getDrawingBufferSize=function(z){return z.set(ee*le,oe*le).floor()},this.setDrawingBufferSize=function(z,de,ve){ee=z,oe=de,le=ve,t.width=Math.floor(z*ve),t.height=Math.floor(de*ve),this.setViewport(0,0,z,de)},this.getCurrentViewport=function(z){return z.copy(k)},this.getViewport=function(z){return z.copy(Y)},this.setViewport=function(z,de,ve,Se){z.isVector4?Y.set(z.x,z.y,z.z,z.w):Y.set(z,de,ve,Se),G.viewport(k.copy(Y).multiplyScalar(le).round())},this.getScissor=function(z){return z.copy(H)},this.setScissor=function(z,de,ve,Se){z.isVector4?H.set(z.x,z.y,z.z,z.w):H.set(z,de,ve,Se),G.scissor(W.copy(H).multiplyScalar(le).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(z){G.setScissorTest(q=z)},this.setOpaqueSort=function(z){ae=z},this.setTransparentSort=function(z){ce=z},this.getClearColor=function(z){return z.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(z=!0,de=!0,ve=!0){let Se=0;if(z){let me=!1;if(_!==null){let Ee=_.texture.format;me=Ee===ep||Ee===Qd||Ee===nu}if(me){let Ee=_.texture.type,Be=Ee===rr||Ee===Ca||Ee===co||Ee===ho||Ee===eu||Ee===tu,Oe=Ne.getClearColor(),Ye=Ne.getClearAlpha(),ht=Oe.r,st=Oe.g,ut=Oe.b;Be?(m[0]=ht,m[1]=st,m[2]=ut,m[3]=Ye,J.clearBufferuiv(J.COLOR,0,m)):(v[0]=ht,v[1]=st,v[2]=ut,v[3]=Ye,J.clearBufferiv(J.COLOR,0,v))}else Se|=J.COLOR_BUFFER_BIT}de&&(Se|=J.DEPTH_BUFFER_BIT),ve&&(Se|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne.dispose(),Ae.dispose(),Fe.dispose(),I.dispose(),$.dispose(),K.dispose(),xe.dispose(),ln.dispose(),Jn.dispose(),_e.dispose(),O.dispose(),O.removeEventListener("sessionstart",We),O.removeEventListener("sessionend",It),ct.stop()},this.renderBufferDirect=function(z,de,ve,Se,me,Ee){de===null&&(de=F);let Be=me.isMesh&&me.matrixWorld.determinant()<0,Oe=(function(Vt,fn,di,vt,ot){fn.isScene!==!0&&(fn=F),B.resetTextureUnits();let ji=fn.fog,Zu=vt.isMeshStandardMaterial?fn.environment:null,Lc=_===null?M.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:qr,ua=(vt.isMeshStandardMaterial?K:$).get(vt.envMap||Zu),vr=vt.vertexColors===!0&&!!di.attributes.color&&di.attributes.color.itemSize===4,Rs=!!di.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),Fr=!!di.morphAttributes.position,Ju=!!di.morphAttributes.normal,Ls=!!di.morphAttributes.color,ym=Zr;vt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(ym=M.toneMapping));let xm=di.morphAttributes.position||di.morphAttributes.normal||di.morphAttributes.color,k1=xm!==void 0?xm.length:0,Mt=I.get(vt),V1=g.state.lights;if(re===!0&&(A===!0||Vt!==N)){let Fi=Vt===N&&vt.id===P;He.setState(vt,Vt,Fi)}let Yi=!1;vt.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==V1.state.version||Mt.outputColorSpace!==Lc||ot.isBatchedMesh&&Mt.batching===!1?Yi=!0:ot.isBatchedMesh||Mt.batching!==!0?ot.isBatchedMesh&&Mt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Mt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Mt.instancing===!1?Yi=!0:ot.isInstancedMesh||Mt.instancing!==!0?ot.isSkinnedMesh&&Mt.skinning===!1?Yi=!0:ot.isSkinnedMesh||Mt.skinning!==!0?ot.isInstancedMesh&&Mt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Mt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Mt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Mt.instancingMorph===!1&&ot.morphTexture!==null||Mt.envMap!==ua||vt.fog===!0&&Mt.fog!==ji?Yi=!0:Mt.numClippingPlanes===void 0||Mt.numClippingPlanes===He.numPlanes&&Mt.numIntersection===He.numIntersection?(Mt.vertexAlphas!==vr||Mt.vertexTangents!==Rs||Mt.morphTargets!==Fr||Mt.morphNormals!==Ju||Mt.morphColors!==Ls||Mt.toneMapping!==ym||Mt.morphTargetsCount!==k1)&&(Yi=!0):Yi=!0:Yi=!0:Yi=!0:Yi=!0:(Yi=!0,Mt.__version=vt.version);let qa=Mt.currentProgram;Yi===!0&&(qa=ha(vt,fn,ot));let _m=!1,Qo=!1,Ku=!1,mn=qa.getUniforms(),da=Mt.uniforms;if(G.useProgram(qa.program)&&(_m=!0,Qo=!0,Ku=!0),vt.id!==P&&(P=vt.id,Qo=!0),_m||N!==Vt){G.buffers.depth.getReversed()?(S.copy(Vt.projectionMatrix),ig(S),rg(S),mn.setValue(J,"projectionMatrix",S)):mn.setValue(J,"projectionMatrix",Vt.projectionMatrix),mn.setValue(J,"viewMatrix",Vt.matrixWorldInverse);let Fi=mn.map.cameraPosition;Fi!==void 0&&Fi.setValue(J,L.setFromMatrixPosition(Vt.matrixWorld)),ue.logarithmicDepthBuffer&&mn.setValue(J,"logDepthBufFC",2/(Math.log(Vt.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&mn.setValue(J,"isOrthographic",Vt.isOrthographicCamera===!0),N!==Vt&&(N=Vt,Qo=!0,Ku=!0)}if(ot.isSkinnedMesh){mn.setOptional(J,ot,"bindMatrix"),mn.setOptional(J,ot,"bindMatrixInverse");let Fi=ot.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),mn.setValue(J,"boneTexture",Fi.boneTexture,B))}ot.isBatchedMesh&&(mn.setOptional(J,ot,"batchingTexture"),mn.setValue(J,"batchingTexture",ot._matricesTexture,B),mn.setOptional(J,ot,"batchingIdTexture"),mn.setValue(J,"batchingIdTexture",ot._indirectTexture,B),mn.setOptional(J,ot,"batchingColorTexture"),ot._colorsTexture!==null&&mn.setValue(J,"batchingColorTexture",ot._colorsTexture,B));let Qu=di.morphAttributes;Qu.position===void 0&&Qu.normal===void 0&&Qu.color===void 0||ze.update(ot,di,qa),(Qo||Mt.receiveShadow!==ot.receiveShadow)&&(Mt.receiveShadow=ot.receiveShadow,mn.setValue(J,"receiveShadow",ot.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(da.envMap.value=ua,da.flipEnvMap.value=ua.isCubeTexture&&ua.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&fn.environment!==null&&(da.envMapIntensity.value=fn.environmentIntensity),Qo&&(mn.setValue(J,"toneMappingExposure",M.toneMappingExposure),Mt.needsLights&&($i=Ku,(yr=da).ambientLightColor.needsUpdate=$i,yr.lightProbe.needsUpdate=$i,yr.directionalLights.needsUpdate=$i,yr.directionalLightShadows.needsUpdate=$i,yr.pointLights.needsUpdate=$i,yr.pointLightShadows.needsUpdate=$i,yr.spotLights.needsUpdate=$i,yr.spotLightShadows.needsUpdate=$i,yr.rectAreaLights.needsUpdate=$i,yr.hemisphereLights.needsUpdate=$i),ji&&vt.fog===!0&&he.refreshFogUniforms(da,ji),he.refreshMaterialUniforms(da,vt,le,oe,g.state.transmissionRenderTarget[Vt.id]),mo.upload(J,Rc(Mt),da,B));var yr,$i;if(vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(mo.upload(J,Rc(Mt),da,B),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&mn.setValue(J,"center",ot.center),mn.setValue(J,"modelViewMatrix",ot.modelViewMatrix),mn.setValue(J,"normalMatrix",ot.normalMatrix),mn.setValue(J,"modelMatrix",ot.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let Fi=vt.uniformsGroups;for(let ed=0,G1=Fi.length;ed<G1;ed++){let Mm=Fi[ed];Jn.update(Mm,qa),Jn.bind(Mm,qa)}}return qa})(z,de,ve,Se,me);G.setMaterial(Se,Be);let Ye=ve.index,ht=1;if(Se.wireframe===!0){if(Ye=fe.getWireframeAttribute(ve),Ye===void 0)return;ht=2}let st=ve.drawRange,ut=ve.attributes.position,xt=st.start*ht,jt=(st.start+st.count)*ht;Ee!==null&&(xt=Math.max(xt,Ee.start*ht),jt=Math.min(jt,(Ee.start+Ee.count)*ht)),Ye!==null?(xt=Math.max(xt,0),jt=Math.min(jt,Ye.count)):ut!=null&&(xt=Math.max(xt,0),jt=Math.min(jt,ut.count));let Kn=jt-xt;if(Kn<0||Kn===1/0)return;let Zt;ln.setup(me,Se,Oe,ve,Ye);let rn=dt;if(Ye!==null&&(Zt=se.get(Ye),rn=Et,rn.setIndex(Zt)),me.isMesh)Se.wireframe===!0?(G.setLineWidth(Se.wireframeLinewidth*V()),rn.setMode(J.LINES)):rn.setMode(J.TRIANGLES);else if(me.isLine){let Vt=Se.linewidth;Vt===void 0&&(Vt=1),G.setLineWidth(Vt*V()),me.isLineSegments?rn.setMode(J.LINES):me.isLineLoop?rn.setMode(J.LINE_LOOP):rn.setMode(J.LINE_STRIP)}else me.isPoints?rn.setMode(J.POINTS):me.isSprite&&rn.setMode(J.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)rn.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))rn.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Vt=me._multiDrawStarts,fn=me._multiDrawCounts,di=me._multiDrawCount,vt=Ye?se.get(Ye).bytesPerElement:1,ot=I.get(Se).currentProgram.getUniforms();for(let ji=0;ji<di;ji++)ot.setValue(J,"_gl_DrawID",ji),rn.render(Vt[ji]/vt,fn[ji])}else if(me.isInstancedMesh)rn.renderInstances(xt,Kn,me.count);else if(ve.isInstancedBufferGeometry){let Vt=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,fn=Math.min(ve.instanceCount,Vt);rn.renderInstances(xt,Kn,fn)}else rn.render(xt,Kn)},this.compile=function(z,de,ve=null){ve===null&&(ve=z),g=Fe.get(ve),g.init(de),x.push(g),ve.traverseVisible((function(me){me.isLight&&me.layers.test(de.layers)&&(g.pushLight(me),me.castShadow&&g.pushShadow(me))})),z!==ve&&z.traverseVisible((function(me){me.isLight&&me.layers.test(de.layers)&&(g.pushLight(me),me.castShadow&&g.pushShadow(me))})),g.setupLights();let Se=new Set;return z.traverse((function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Ee=me.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Oe=Ee[Be];Ce(Oe,ve,me),Se.add(Oe)}else Ce(Ee,ve,me),Se.add(Ee)})),x.pop(),g=null,Se},this.compileAsync=function(z,de,ve=null){let Se=this.compile(z,de,ve);return new Promise((me=>{function Ee(){Se.forEach((function(Be){I.get(Be).currentProgram.isReady()&&Se.delete(Be)})),Se.size!==0?setTimeout(Ee,10):me(z)}X.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)}))};let we=null;function We(){ct.stop()}function It(){ct.start()}let ct=new Dg;function nn(z,de,ve,Se){if(z.visible===!1)return;if(z.layers.test(de.layers)){if(z.isGroup)ve=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(de);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||j.intersectsSprite(z)){Se&&R.setFromMatrixPosition(z.matrixWorld).applyMatrix4(E);let Ee=xe.update(z),Be=z.material;Be.visible&&f.push(z,Ee,Be,ve,R.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||j.intersectsObject(z))){let Ee=xe.update(z),Be=z.material;if(Se&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),R.copy(z.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),R.copy(Ee.boundingSphere.center)),R.applyMatrix4(z.matrixWorld).applyMatrix4(E)),Array.isArray(Be)){let Oe=Ee.groups;for(let Ye=0,ht=Oe.length;Ye<ht;Ye++){let st=Oe[Ye],ut=Be[st.materialIndex];ut&&ut.visible&&f.push(z,Ee,ut,ve,R.z,st)}}else Be.visible&&f.push(z,Ee,Be,ve,R.z,null)}}let me=z.children;for(let Ee=0,Be=me.length;Ee<Be;Ee++)nn(me[Ee],de,ve,Se)}function Ht(z,de,ve,Se){let me=z.opaque,Ee=z.transmissive,Be=z.transparent;g.setupLightsView(ve),re===!0&&He.setGlobalState(M.clippingPlanes,ve),Se&&G.viewport(k.copy(Se)),me.length>0&&Bt(me,de,ve),Ee.length>0&&Bt(Ee,de,ve),Be.length>0&&Bt(Be,de,ve),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function zt(z,de,ve,Se){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Se.id]===void 0&&(g.state.transmissionRenderTarget[Se.id]=new fi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?ni:rr,minFilter:_i,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let me=g.state.transmissionRenderTarget[Se.id],Ee=Se.viewport||k;me.setSize(Ee.z*M.transmissionResolutionScale,Ee.w*M.transmissionResolutionScale);let Be=M.getRenderTarget();M.setRenderTarget(me),M.getClearColor(Q),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),T&&Ne.render(ve);let Oe=M.toneMapping;M.toneMapping=Zr;let Ye=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),g.setupLightsView(Se),re===!0&&He.setGlobalState(M.clippingPlanes,Se),Bt(z,ve,Se),B.updateMultisampleRenderTarget(me),B.updateRenderTargetMipmap(me),X.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let st=0,ut=de.length;st<ut;st++){let xt=de[st],jt=xt.object,Kn=xt.geometry,Zt=xt.material,rn=xt.group;if(Zt.side===kt&&jt.layers.test(Se.layers)){let Vt=Zt.side;Zt.side=vi,Zt.needsUpdate=!0,Xn(jt,ve,Se,Kn,Zt,rn),Zt.side=Vt,Zt.needsUpdate=!0,ht=!0}}ht===!0&&(B.updateMultisampleRenderTarget(me),B.updateRenderTargetMipmap(me))}M.setRenderTarget(Be),M.setClearColor(Q,ne),Ye!==void 0&&(Se.viewport=Ye),M.toneMapping=Oe}function Bt(z,de,ve){let Se=de.isScene===!0?de.overrideMaterial:null;for(let me=0,Ee=z.length;me<Ee;me++){let Be=z[me],Oe=Be.object,Ye=Be.geometry,ht=Se===null?Be.material:Se,st=Be.group;Oe.layers.test(ve.layers)&&Xn(Oe,de,ve,Ye,ht,st)}}function Xn(z,de,ve,Se,me,Ee){z.onBeforeRender(M,de,ve,Se,me,Ee),z.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),me.onBeforeRender(M,de,ve,Se,z,Ee),me.transparent===!0&&me.side===kt&&me.forceSinglePass===!1?(me.side=vi,me.needsUpdate=!0,M.renderBufferDirect(ve,de,Se,me,z,Ee),me.side=oo,me.needsUpdate=!0,M.renderBufferDirect(ve,de,Se,me,z,Ee),me.side=kt):M.renderBufferDirect(ve,de,Se,me,z,Ee),z.onAfterRender(M,de,ve,Se,me,Ee)}function ha(z,de,ve){de.isScene!==!0&&(de=F);let Se=I.get(z),me=g.state.lights,Ee=g.state.shadowsArray,Be=me.state.version,Oe=_e.getParameters(z,me.state,Ee,de,ve),Ye=_e.getProgramCacheKey(Oe),ht=Se.programs;Se.environment=z.isMeshStandardMaterial?de.environment:null,Se.fog=de.fog,Se.envMap=(z.isMeshStandardMaterial?K:$).get(z.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&z.envMap===null?de.environmentRotation:z.envMapRotation,ht===void 0&&(z.addEventListener("dispose",be),ht=new Map,Se.programs=ht);let st=ht.get(Ye);if(st!==void 0){if(Se.currentProgram===st&&Se.lightsStateVersion===Be)return vm(z,Oe),st}else Oe.uniforms=_e.getUniforms(z),z.onBeforeCompile(Oe,M),st=_e.acquireProgram(Oe,Ye),ht.set(Ye,st),Se.uniforms=Oe.uniforms;let ut=Se.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(ut.clippingPlanes=He.uniform),vm(z,Oe),Se.needsLights=(function(xt){return xt.isMeshLambertMaterial||xt.isMeshToonMaterial||xt.isMeshPhongMaterial||xt.isMeshStandardMaterial||xt.isShadowMaterial||xt.isShaderMaterial&&xt.lights===!0})(z),Se.lightsStateVersion=Be,Se.needsLights&&(ut.ambientLightColor.value=me.state.ambient,ut.lightProbe.value=me.state.probe,ut.directionalLights.value=me.state.directional,ut.directionalLightShadows.value=me.state.directionalShadow,ut.spotLights.value=me.state.spot,ut.spotLightShadows.value=me.state.spotShadow,ut.rectAreaLights.value=me.state.rectArea,ut.ltc_1.value=me.state.rectAreaLTC1,ut.ltc_2.value=me.state.rectAreaLTC2,ut.pointLights.value=me.state.point,ut.pointLightShadows.value=me.state.pointShadow,ut.hemisphereLights.value=me.state.hemi,ut.directionalShadowMap.value=me.state.directionalShadowMap,ut.directionalShadowMatrix.value=me.state.directionalShadowMatrix,ut.spotShadowMap.value=me.state.spotShadowMap,ut.spotLightMatrix.value=me.state.spotLightMatrix,ut.spotLightMap.value=me.state.spotLightMap,ut.pointShadowMap.value=me.state.pointShadowMap,ut.pointShadowMatrix.value=me.state.pointShadowMatrix),Se.currentProgram=st,Se.uniformsList=null,st}function Rc(z){if(z.uniformsList===null){let de=z.currentProgram.getUniforms();z.uniformsList=mo.seqWithValue(de.seq,z.uniforms)}return z.uniformsList}function vm(z,de){let ve=I.get(z);ve.outputColorSpace=de.outputColorSpace,ve.batching=de.batching,ve.batchingColor=de.batchingColor,ve.instancing=de.instancing,ve.instancingColor=de.instancingColor,ve.instancingMorph=de.instancingMorph,ve.skinning=de.skinning,ve.morphTargets=de.morphTargets,ve.morphNormals=de.morphNormals,ve.morphColors=de.morphColors,ve.morphTargetsCount=de.morphTargetsCount,ve.numClippingPlanes=de.numClippingPlanes,ve.numIntersection=de.numClipIntersection,ve.vertexAlphas=de.vertexAlphas,ve.vertexTangents=de.vertexTangents,ve.toneMapping=de.toneMapping}ct.setAnimationLoop((function(z){we&&we(z)})),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(z){we=z,O.setAnimationLoop(z),z===null?ct.stop():ct.start()},O.addEventListener("sessionstart",We),O.addEventListener("sessionend",It),this.render=function(z,de){if(de!==void 0&&de.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(de),de=O.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,de,_),g=Fe.get(z,x.length),g.init(de),x.push(g),E.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),j.setFromProjectionMatrix(E),A=this.localClippingEnabled,re=He.init(this.clippingPlanes,A),f=Ae.get(z,y.length),f.init(),y.push(f),O.enabled===!0&&O.isPresenting===!0){let Ee=M.xr.getDepthSensingMesh();Ee!==null&&nn(Ee,de,-1/0,M.sortObjects)}nn(z,de,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(ae,ce),T=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,T&&Ne.addToRenderList(f,z),this.info.render.frame++,re===!0&&He.beginShadows();let ve=g.state.shadowsArray;Re.render(ve,z,de),re===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let Se=f.opaque,me=f.transmissive;if(g.setupLights(),de.isArrayCamera){let Ee=de.cameras;if(me.length>0)for(let Be=0,Oe=Ee.length;Be<Oe;Be++)zt(Se,me,z,Ee[Be]);T&&Ne.render(z);for(let Be=0,Oe=Ee.length;Be<Oe;Be++){let Ye=Ee[Be];Ht(f,z,Ye,Ye.viewport)}}else me.length>0&&zt(Se,me,z,de),T&&Ne.render(z),Ht(f,z,de);_!==null&&U===0&&(B.updateMultisampleRenderTarget(_),B.updateRenderTargetMipmap(_)),z.isScene===!0&&z.onAfterRender(M,z,de),ln.resetDefaultState(),P=-1,N=null,x.pop(),x.length>0?(g=x[x.length-1],re===!0&&He.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(z,de,ve){I.get(z.texture).__webglTexture=de,I.get(z.depthTexture).__webglTexture=ve;let Se=I.get(z);Se.__hasExternalTextures=!0,Se.__autoAllocateDepthBuffer=ve===void 0,Se.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,de){let ve=I.get(z);ve.__webglFramebuffer=de,ve.__useDefaultFramebuffer=de===void 0};let z1=J.createFramebuffer();this.setRenderTarget=function(z,de=0,ve=0){_=z,b=de,U=ve;let Se=!0,me=null,Ee=!1,Be=!1;if(z){let Oe=I.get(z);if(Oe.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(J.FRAMEBUFFER,null),Se=!1;else if(Oe.__webglFramebuffer===void 0)B.setupRenderTarget(z);else if(Oe.__hasExternalTextures)B.rebindTextures(z,I.get(z.texture).__webglTexture,I.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let st=z.depthTexture;if(Oe.__boundDepthTexture!==st){if(st!==null&&I.has(st)&&(z.width!==st.image.width||z.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(z)}}let Ye=z.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Be=!0);let ht=I.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(me=Array.isArray(ht[de])?ht[de][ve]:ht[de],Ee=!0):me=z.samples>0&&B.useMultisampledRTT(z)===!1?I.get(z).__webglMultisampledFramebuffer:Array.isArray(ht)?ht[ve]:ht,k.copy(z.viewport),W.copy(z.scissor),Z=z.scissorTest}else k.copy(Y).multiplyScalar(le).floor(),W.copy(H).multiplyScalar(le).floor(),Z=q;if(ve!==0&&(me=z1),G.bindFramebuffer(J.FRAMEBUFFER,me)&&Se&&G.drawBuffers(z,me),G.viewport(k),G.scissor(W),G.setScissorTest(Z),Ee){let Oe=I.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe.__webglTexture,ve)}else if(Be){let Oe=I.get(z.texture),Ye=de;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Oe.__webglTexture,ve,Ye)}else if(z!==null&&ve!==0){let Oe=I.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Oe.__webglTexture,ve)}P=-1},this.readRenderTargetPixels=function(z,de,ve,Se,me,Ee,Be){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe){G.bindFramebuffer(J.FRAMEBUFFER,Oe);try{let Ye=z.texture,ht=Ye.format,st=Ye.type;if(!ue.textureFormatReadable(ht))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(st))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");de>=0&&de<=z.width-Se&&ve>=0&&ve<=z.height-me&&J.readPixels(de,ve,Se,me,Ct.convert(ht),Ct.convert(st),Ee)}finally{let Ye=_!==null?I.get(_).__webglFramebuffer:null;G.bindFramebuffer(J.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(z,de,ve,Se,me,Ee,Be){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe){let Ye=z.texture,ht=Ye.format,st=Ye.type;if(!ue.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(de>=0&&de<=z.width-Se&&ve>=0&&ve<=z.height-me){G.bindFramebuffer(J.FRAMEBUFFER,Oe);let ut=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ut),J.bufferData(J.PIXEL_PACK_BUFFER,Ee.byteLength,J.STREAM_READ),J.readPixels(de,ve,Se,me,Ct.convert(ht),Ct.convert(st),0);let xt=_!==null?I.get(_).__webglFramebuffer:null;G.bindFramebuffer(J.FRAMEBUFFER,xt);let jt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await ng(J,jt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ut),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ee),J.deleteBuffer(ut),J.deleteSync(jt),Ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,de=null,ve=0){z.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),de=arguments[0]||null,z=arguments[1]);let Se=Math.pow(2,-ve),me=Math.floor(z.image.width*Se),Ee=Math.floor(z.image.height*Se),Be=de!==null?de.x:0,Oe=de!==null?de.y:0;B.setTexture2D(z,0),J.copyTexSubImage2D(J.TEXTURE_2D,ve,0,0,Be,Oe,me,Ee),G.unbindTexture()};let B1=J.createFramebuffer(),O1=J.createFramebuffer();this.copyTextureToTexture=function(z,de,ve=null,Se=null,me=0,Ee=null){let Be,Oe,Ye,ht,st,ut,xt,jt,Kn;z.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),Se=arguments[0]||null,z=arguments[1],de=arguments[2],Ee=arguments[3]||0,ve=null),Ee===null&&(me!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=me,me=0):Ee=0);let Zt=z.isCompressedTexture?z.mipmaps[Ee]:z.image;if(ve!==null)Be=ve.max.x-ve.min.x,Oe=ve.max.y-ve.min.y,Ye=ve.isBox3?ve.max.z-ve.min.z:1,ht=ve.min.x,st=ve.min.y,ut=ve.isBox3?ve.min.z:0;else{let vr=Math.pow(2,-me);Be=Math.floor(Zt.width*vr),Oe=Math.floor(Zt.height*vr),Ye=z.isDataArrayTexture?Zt.depth:z.isData3DTexture?Math.floor(Zt.depth*vr):1,ht=0,st=0,ut=0}Se!==null?(xt=Se.x,jt=Se.y,Kn=Se.z):(xt=0,jt=0,Kn=0);let rn=Ct.convert(de.format),Vt=Ct.convert(de.type),fn;de.isData3DTexture?(B.setTexture3D(de,0),fn=J.TEXTURE_3D):de.isDataArrayTexture||de.isCompressedArrayTexture?(B.setTexture2DArray(de,0),fn=J.TEXTURE_2D_ARRAY):(B.setTexture2D(de,0),fn=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,de.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,de.unpackAlignment);let di=J.getParameter(J.UNPACK_ROW_LENGTH),vt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),ot=J.getParameter(J.UNPACK_SKIP_PIXELS),ji=J.getParameter(J.UNPACK_SKIP_ROWS),Zu=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Zt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Zt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,ht),J.pixelStorei(J.UNPACK_SKIP_ROWS,st),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ut);let Lc=z.isDataArrayTexture||z.isData3DTexture,ua=de.isDataArrayTexture||de.isData3DTexture;if(z.isDepthTexture){let vr=I.get(z),Rs=I.get(de),Fr=I.get(vr.__renderTarget),Ju=I.get(Rs.__renderTarget);G.bindFramebuffer(J.READ_FRAMEBUFFER,Fr.__webglFramebuffer),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ju.__webglFramebuffer);for(let Ls=0;Ls<Ye;Ls++)Lc&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,I.get(z).__webglTexture,me,ut+Ls),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,I.get(de).__webglTexture,Ee,Kn+Ls)),J.blitFramebuffer(ht,st,Be,Oe,xt,jt,Be,Oe,J.DEPTH_BUFFER_BIT,J.NEAREST);G.bindFramebuffer(J.READ_FRAMEBUFFER,null),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(me!==0||z.isRenderTargetTexture||I.has(z)){let vr=I.get(z),Rs=I.get(de);G.bindFramebuffer(J.READ_FRAMEBUFFER,B1),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,O1);for(let Fr=0;Fr<Ye;Fr++)Lc?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,vr.__webglTexture,me,ut+Fr):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,vr.__webglTexture,me),ua?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Rs.__webglTexture,Ee,Kn+Fr):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Rs.__webglTexture,Ee),me!==0?J.blitFramebuffer(ht,st,Be,Oe,xt,jt,Be,Oe,J.COLOR_BUFFER_BIT,J.NEAREST):ua?J.copyTexSubImage3D(fn,Ee,xt,jt,Kn+Fr,ht,st,Be,Oe):J.copyTexSubImage2D(fn,Ee,xt,jt,ht,st,Be,Oe);G.bindFramebuffer(J.READ_FRAMEBUFFER,null),G.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ua?z.isDataTexture||z.isData3DTexture?J.texSubImage3D(fn,Ee,xt,jt,Kn,Be,Oe,Ye,rn,Vt,Zt.data):de.isCompressedArrayTexture?J.compressedTexSubImage3D(fn,Ee,xt,jt,Kn,Be,Oe,Ye,rn,Zt.data):J.texSubImage3D(fn,Ee,xt,jt,Kn,Be,Oe,Ye,rn,Vt,Zt):z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ee,xt,jt,Be,Oe,rn,Vt,Zt.data):z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ee,xt,jt,Zt.width,Zt.height,rn,Zt.data):J.texSubImage2D(J.TEXTURE_2D,Ee,xt,jt,Be,Oe,rn,Vt,Zt);J.pixelStorei(J.UNPACK_ROW_LENGTH,di),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,vt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,ot),J.pixelStorei(J.UNPACK_SKIP_ROWS,ji),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Zu),Ee===0&&de.generateMipmaps&&J.generateMipmap(fn),G.unbindTexture()},this.copyTextureToTexture3D=function(z,de,ve=null,Se=null,me=0){return z.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,Se=arguments[1]||null,z=arguments[2],de=arguments[3],me=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,de,ve,Se,me)},this.initRenderTarget=function(z){I.get(z).__webglFramebuffer===void 0&&B.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?B.setTextureCube(z,0):z.isData3DTexture?B.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?B.setTexture2DArray(z,0):B.setTexture2D(z,0),G.unbindTexture()},this.resetState=function(){b=0,U=0,_=null,G.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ka}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var g_=[.0091,.0097,.009,.0073];async function Og(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=49").then(Pc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new ns,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?un:Jr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var $p=8,Zp=.043;function kg(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new nt,o=new D;for(let c=0;c<$p;c++)if(t.push(new Ue),c){let h=new On;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<$p;u++){let d=u/$p;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Zp*(1-d)*(1-d)).addScaledVector(a,Zp*d*d).addScaledVector(r,Zp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function Vg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new lt;return l.setAttribute("position",new tt(i,3)),l.setAttribute("normal",new tt(r,3)),l.setAttribute("uv",new tt(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new tt(a,4)),l.setAttribute("skinWeight",new tt(s,4)),l.setIndex(new tt(o,1)),l}function Gg(n,e={}){let t=new bt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Me(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new et(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function Bg(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new nt,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new nt().setFromUnitVectors(a,v.clone().normalize()),y=new On;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:g_[c])*.77,anchor:h[0].clone()})}),s}function Hg(n,e,t,i,r,a,s){let o=new On,l=new On,c=new On;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new Yr(new lt);u.add(o),Bg(n,e,c,h),u.bind(new _r(h));let d=[t,i,r],p=Bg(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new _r(d,m),new Ue),p}var it=(n=0,e=0,t=0)=>new D(n,e,t),Gi=Math.PI/180,Mo=Yt.clamp,bo=(n,e,t)=>Yt.smoothstep(t,n,e),Jp=it(1,0,0),wr=it(0,1,0),Hw=it(0,0,1);function yt(n,e,t=20,i=0,r=.4,a=null){let s=it(...n).normalize(),o=it(...e).normalize(),l=s.angleTo(o)/Gi,c=a?it(...a):l>20?s.clone().cross(o):it(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var wt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),vo=[.035,7,0,0,0,.5,0,0,0],yo=yt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),ri=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),xo=[-1,0,0],Pa={dig:{keys:[wt(-1,vo,yo),wt(-.72,[.1,16,0,0,0,.5,0,0,0],yt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),wt(-.44,[.25,32,0,0,0,.5,0,.02,.12],yt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,xo)),wt(-.25,[.27,34,0,0,0,.5,0,.03,.82],yt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,xo)),wt(-.11,[.245,28,0,0,0,.5,0,.04,1],yt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,xo)),wt(0,[.185,20,0,0,0,.5,0,.06,1],yt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,xo)),wt(.13,[.09,17,0,0,0,.5,0,.09,1],yt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,xo)),wt(.3,[.05,12,0,0,0,.5,0,.07,.8],yt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,xo)),wt(.52,[.04,9,0,0,0,.5,0,.02,.1],yt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),wt(.95,vo,yo)],steps:[ri("L",-.74,-.52,.31,.1,8),ri("R",-.66,-.44,-.31,-.02,-8),ri("L",.34,.58,.17,.04),ri("R",.55,.78,-.17,0)]},set:{keys:[wt(-1,vo,yo),wt(-.78,[.045,5,0,0,0,.5,0,0,0],yt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),wt(-.56,[.07,-1,0,0,0,.5,0,0,0],yt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),wt(-.34,[.13,-4,0,0,0,.5,0,.01,0],yt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),wt(-.1,[.165,-5,0,0,0,.5,0,.02,0],yt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),wt(0,[.13,-3,0,0,0,.5,0,.03,0],yt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),wt(.07,[.06,0,0,0,0,.5,0,.05,0],yt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),wt(.17,[-.02,2,0,0,0,.5,0,.07,0],yt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),wt(.34,[0,4,0,0,0,.5,0,.07,0],yt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),wt(.56,[.03,6,0,0,0,.5,0,.03,0],yt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),wt(.95,vo,yo)],steps:[ri("L",-1.16,-1,.19,.02,0,.035),ri("R",-1.02,-.86,-.19,.03,0,.035),ri("L",-.8,-.58,.25,-.03,6),ri("R",-.6,-.38,-.25,.08,-4),ri("L",.42,.64,.17,.02),ri("R",.62,.82,-.17,0)]},spike:{keys:[wt(-1.45,vo,yo),wt(-1.18,[.05,6,0,0,0,.5,0,0,0],yt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),wt(-.88,[.05,0,0,-4,-6,.58,0,0,0],yt([.16,.2,.97],[-.1,.9,.42],65,8,.3),yt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),wt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],yt([.08,.52,.85],[.02,.8,.6],72,4,.2),yt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),wt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],yt([.05,.6,.8],[.03,.76,.65],75,0,.18),yt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),wt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],yt([.1,.3,.95],[-.02,.55,.84],70,0,.25),yt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),wt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],yt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),yt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),wt(0,[.03,8,-9,4,12,.2,0,.12,0],yt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),yt([.44,.76,.47],[.05,.93,.36],4,8,.12)),wt(.07,[.035,15,-8,9,22,.16,0,.14,0],yt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),yt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),wt(.17,[.05,21,-5,12,30,.14,0,.15,0],yt([.25,-.88,.4],[-.3,0,.95],40,0,.7),yt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),wt(.32,[.06,20,-2,10,28,.22,0,.13,0],yt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),yt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),wt(.62,[.045,11,0,4,8,.45,0,.04,0],yt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),yt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),wt(1.05,vo,yo)],steps:[ri("R",-1.12,-.86,-.17,-.16,-14),ri("L",-.62,-.26,.13,.4,2,.07),ri("R",.13,.44,-.17,.3,0,.075),ri("L",.52,.76,.17,.1),ri("R",.78,1,-.17,0),ri("L",.98,1.18,.17,0)]}},ar=29,mu=9,Xg=10;for(let n of Object.values(Pa)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(ar));for(let i=0;i<ar;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function Xl(n,e,t){let i=Pa[n],r=i.keys;e=Mo(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<ar;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var Kp=class{constructor(){this.out=new Float64Array(ar),this.off=new Float64Array(ar),this.a=new Float64Array(ar),this.b=new Float64Array(ar),this.fresh=!0}raw(e,t,i,r){Xl(e,t,this.a),Xl(i,-r,this.b);let a=Pa[i],s=bo(a.start,a.start+.3,-r);for(let o=0;o<ar;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<ar;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<ar;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Dn=it(),La=it(),Vn=it(),Wl=new nt,v_=new Ue,y_=()=>({u:it(),h:it(),f:it(),g:it(),n:it(),shoulder:it(),elbow:it(),wrist:it(),curl:.4,pron:0,ext:0});function x_(n,e,t,i,r,a,s){let o=e>0?mu:mu+Xg;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(wr,a),s.h.applyAxisAngle(wr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Gi),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),jg(s,e),s}function jg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Gi),Dn.crossVectors(n.f,La.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Dn,n.ext*Gi),n.n.applyAxisAngle(Dn,n.ext*Gi)}function Qp(n,e,t,i,r){Dn.copy(t).sub(n.shoulder);let a=Mo(Dn.length(),Math.abs(i-r)+.02,(i+r)*.9985);Dn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));Vn.copy(n.h).addScaledVector(Dn,-n.h.dot(Dn)).normalize(),La.crossVectors(Dn,Vn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Dn,s).addScaledVector(La,o),n.wrist.copy(n.shoulder).addScaledVector(Dn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),Vn.crossVectors(n.u,n.f),Vn.lengthSq()>.004?(Vn.normalize(),Vn.dot(n.h)<0&&Vn.negate(),n.h.copy(Vn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),jg(n,e)}function Wg(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=it(1,0,0).applyAxisAngle(wr,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=Mo(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));Qp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function ql(n,e,t,i,r=it()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=wr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Dn.set(0,i*.5,i*.42))}var ef=(n,e,t)=>Math.max(n==="set"?bo(-.48,-.04,-t):bo(-.17,-.01,-t),0),_o=(n,e,t)=>(Dn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),La.crossVectors(n,Dn),t.setFromRotationMatrix(v_.makeBasis(n,Dn,La))),fu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],qg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],jl=class{constructor(e,t,i,r=null){this.H=i,this.corrL=it(),this.corrR=it(),this.onStep=null;let a=t.joints,s=h=>it(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[it(0,.52,-.012),it(0,.585,-.012),it(0,.69,-.018),it(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new gn,this.root.scale.setScalar(i),e.add(this.root),this.bones=fu.map(h=>{let u=new On;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=qg[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new _r(this.bones,l.map(h=>new Ue().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=fu.map(()=>new nt),this.P=fu.map(()=>it()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>_o(h,u,new nt).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},C=it(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,C),iff:c(M.f,C),ig:c(M.g,it(-u,0,0)),it:c(M.t,Jp),is:c(M.s,Jp),du:M.u,arm:y_(),foot:{p:it(u*.17,0,0),a:it(u*.17,0,0),b:it(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new Kp,this.hip=it(0,0,0),this.anchor=it(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(wr,this.face).add(La.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,C]of Pa[f].steps.entries()){if(x!==C.t0<0||g<C.t0||g>C.t1)continue;let b=this.side[C.f].foot,U=y+":"+M;if(b.id===U)continue;b.id=U,b.goal={x:C.x,z:C.z,yaw:C.yaw*Gi};let _=h(b.goal,it()),P=b.p.distanceTo(_);this.begin(b,_,b.goal.yaw+this.face,Math.max(C.t1-g,.13+P*.22),Math.max(.022,Math.min(C.h,.03+P*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,it()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=f[y].clampLength(0,this.run?1.05:.6),C=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+C*.105:(.14+C*.25)*u,.02+C*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Mo(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,Vn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(fu.map((ce,Y)=>[ce,Y])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*Gi,g=e[2]*Gi,y=e[3]*Gi+this.face,x=e[4]*Gi,M=e[5],C=it(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(wr,this.face),b=p.p.x+(m.p.x-p.p.x)*M+C.x,U=p.p.z+(m.p.z-p.p.z)*M+C.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(b-this.hip.x)*_,this.hip.z+=(U-this.hip.z)*_;let P=this.rest[0].y*c-v,N=new Ln(0,0,0,"YXZ");o[0].setFromEuler(N.set(f*.35,y,g*.4)),o[1].setFromEuler(N.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(N.set(f,y+x,g)),l[0].set(this.hip.x,P,this.hip.z);let k=(ce,Y)=>l[ce].copy(u[ce]).multiplyScalar(c).applyQuaternion(o[Y]).add(l[Y]);k(1,0),k(2,1),k(3,2),Vn.copy(i).sub(l[3]);let W=this.face+Mo(Math.atan2(Vn.x,Math.max(.15,Vn.z))-this.face,-1,1),Z=Mo(-Math.atan2(Vn.y-.1,Math.hypot(Vn.x,Vn.z)),-.85,.55),Q=t>=1?1:1-Math.exp(-t*11);this.headY+=(W-this.headY)*Q,this.headP+=(Z-this.headP)*Q,o[3].setFromEuler(N.set(this.headP*.9,this.headY*.85,g*.3));let ne=y+x;for(let ce of["L","R"]){let Y=h[ce],H=d["up"+ce],q=Y.s>0?mu:mu+Xg,j=bo(-.3,.8,e[q+1]),re=bo(.3,1,e[q+2]);s[H].position.copy(u[H]).add(Vn.set(-Y.s*(this.med*j+.022*e[8]),.026*j,.016*re+.02*e[8])),l[H].copy(s[H].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),x_(e,Y.s,l[H],Y.lu,Y.lf,ne,Y.arm)}let ee=h.L.arm,oe=h.R.arm,le=h.L.lu,ae=h.L.lf;Wg(ee,oe,e[8],le,ae,ne);{let ce=it();r&&a>0&&ce.copy(r.p).sub(ql(r.act,ee,oe,r.r,it())).clampLength(0,.4).multiplyScalar(a);let Y=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let H=ce.clone(),q=ce;if(r?.act==="spike"&&H.set(0,0,0),r?.act==="set"&&a>0)for(let[j,re,A]of[[ee,1,H],[oe,-1,q]])A.set(re*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(j.wrist).addScaledVector(j.g,-.09).addScaledVector(j.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(q,Y),this.corrL.lerp(H,Y);for(let[j,re,A]of[[ee,1,this.corrL],[oe,-1,this.corrR]])if(A.lengthSq()>1e-7){let S=j.wrist.clone().sub(j.shoulder),E=S.length(),L=S.clone().add(A),R=L.length();Qp(j,re,L.setLength(R+(E-R)*Math.min(1,e[8])).add(j.shoulder),le,ae)}if(r&&a>.6&&r.act!=="set")for(let j=0;j<4;j++){let re=r.p.clone().sub(ql(r.act,ee,oe,r.r,it())).clampLength(0,.25).multiplyScalar(bo(.6,1,a));if(r.act==="dig"){let A=ee.wrist.clone().add(oe.wrist).sub(ee.shoulder).sub(oe.shoulder).normalize();re.addScaledVector(A,-re.dot(A))}if(re.lengthSq()<1e-6)break;for(let[A,S]of r.act==="spike"?[[oe,-1]]:[[ee,1],[oe,-1]]){let E=A.wrist.clone().sub(A.shoulder),L=E.length(),R=E.add(re),F=R.length();Qp(A,S,R.setLength(F+(L-F)*Math.min(1,e[8])).add(A.shoulder),le,ae)}}e[8]>.01&&Wg(ee,oe,Math.min(1,e[8]),le,ae,ne,!0)}for(let ce of["L","R"]){let Y=h[ce],H=Y.arm,q=d["up"+ce],j=_o(H.u,H.h,new nt).multiply(Y.iu),re=it(Y.s,0,0),A=new nt().setFromUnitVectors(re,H.u).multiply(Wl.setFromUnitVectors(Y.du,re));o[q].copy(A).slerp(j,.55),Vn.copy(Y.du).applyQuaternion(o[q]),o[q].premultiply(Wl.setFromUnitVectors(Vn,H.u)),o[q+1].copy(j);let S=_o(H.f,H.h,new nt).multiply(Y.iff);o[q+2].copy(S),o[q+3].copy(Wl.setFromAxisAngle(H.f,Y.s*H.pron*Gi*.6)).multiply(S),o[q+4].copy(_o(H.g,H.n,new nt).multiply(Y.ig))}for(let ce of["L","R"]){let Y=h[ce],H=Y.foot,q=d["thigh"+ce],j=new nt().setFromAxisAngle(wr,H.yaw),re=.066*c,A=.047*c;l[q].copy(u[q]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let S=H.p.clone();this.air>0&&S.add(La.set(0,this.air*(ce==="R"?.24:.13),-this.air*(ce==="R"?.36:.2)).applyAxisAngle(wr,this.face));let E=H.lift,L=(Y.lt+Y.ls)*.993,R=it();for(let B=0;B<56&&(R.set(0,A*Math.cos(E)+re*Math.sin(E),re+A*Math.sin(E)-re*Math.cos(E)).applyQuaternion(j).add(S),R.z+=Y.rz*.4,!(R.distanceTo(l[q])<=L));B++)E+=.02;let F=H.smooth??E;H.smooth=F+(E-F)*(t>=1?1:1-Math.exp(-t*26)),E=H.smooth+this.air*(ce==="R"?.85:.6),R.set(0,A*Math.cos(E)+re*Math.sin(E),re+A*Math.sin(E)-re*Math.cos(E)).applyQuaternion(j).add(S),R.z+=Y.rz*.4,Dn.copy(R).sub(l[q]);let T=Math.min(Dn.length(),L);Dn.normalize();let V=Dn.clone(),X=(Y.lt**2-Y.ls**2+T*T)/(2*T),ue=Math.sqrt(Math.max(0,Y.lt**2-X*X)),G=it(Y.s*.16,0,1).applyAxisAngle(wr,(H.yaw+y)*.5);G.addScaledVector(V,-G.dot(V)).normalize();let w=l[q].clone().addScaledVector(V,X).addScaledVector(G,ue),I=G.clone().cross(V).normalize();o[q].copy(_o(w.clone().sub(l[q]).normalize(),I,new nt).multiply(Y.it)),o[q+1].copy(_o(R.clone().sub(w).normalize(),I,new nt).multiply(Y.is)),o[q+2].copy(j).multiply(Wl.setFromAxisAngle(Jp,E))}s[0].position.copy(l[0]).divideScalar(c);for(let ce=0;ce<s.length;ce++){let Y=qg[ce];Y<0?s[ce].quaternion.copy(o[ce]):s[ce].quaternion.copy(Wl.copy(o[Y]).invert()).multiply(o[ce])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;c[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Pa[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(wr,this.face).add(La.set(t,0,i)),f.yaw=g.yaw*Gi+this.face,f.lift=0}let p=Xl(e,0,new Float64Array(ar));this.pose(p,1,it(0,2,3),null,0);let m=ql(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[c[v][1],c[v][2]],f.p.copy(c[v][0]),f.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var Yl=(...n)=>({value:new D(...n)}),Ar={orSole:Yl(1,1,1),orVetri:Yl(1,1,1),orScena:Yl(1,1,1),orCielo:Yl(1,1,1),orMare:Yl(1,1,1)},So={arena:"giorno",roma:"sera",cervia:"sera"},Tr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),gu=Math.PI/180,wo=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(wo=n)}catch{}function __(){if(!wo)return new Date;if(/^\d+(\.\d+)?$/.test(wo)){let e=new Date,t=+wo;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(wo);return isNaN(n)?new Date:n}function Yg(n=__()){let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,l=(o-12)*15*gu,c=-23.44*gu*Math.cos(2*Math.PI*(t+10)/365),h=42.5*gu;return Math.asin(Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(l))/gu}var $g=n=>{wo=n==null?null:String(n)},Kr=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),M_=()=>Yg()<1.5,tf=n=>So[n]&&So[n]==="sera"===M_()?"2":"",vu={el:40,sera:!1};function Zg(n,e=""){let t=Yg(),i=Ar,r=(c,h)=>i[c].value.set(...h),a=!!So[n]&&So[n]==="sera"==(e==="2");vu.el=t,vu.sera=t<1.5;let s=Tr(-1,9,t),o=Kr([1.05,.5,.2],[1,1,1],Tr(3,24,t));r("orSole",So[n]?a?[0,0,0]:o:o.map(c=>c*s));let l=Kr([.8,.45,.23],[1,1,1],Tr(4,19,t));if(l=Kr([.16,.21,.4],l,Tr(-3,6,t)),l=Kr([.006,.009,.02],l,Tr(-9,-3,t)),r("orVetri",l),!So[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let c=Kr([.05,.075,.105],[1,1,1],Tr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",c),r("orVetri",c),r("orMare",Kr([.05,.06,.08],[.16,.2,.3],Tr(-11,-3,t)))}else{let c=Kr([.98,.66,.42],[1,1,1],Tr(2,20,t));r("orScena",c),r("orVetri",Kr([.96,.74,.58],[1,1,1],Tr(2,20,t)).map((h,u)=>h/c[u])),r("orCielo",Kr([.96,.74,.58],[1,1,1],Tr(2,20,t))),r("orMare",c)}}var ds=21,nf=6,b_=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],S_=(n,e,t,i,r,a,s,o,l,c)=>[[-n,t,i,a,s,o,l,c],[-n,t,r,a,s,-o,l,c],[e,t,i,-a,s,o,l,c],[e,t,r,-a,s,-o,l,c]],w_={arena:[[49.7,-3.75,-.888,0],[47.3,16.1,-.844,-.276],[47.3,-23.6,-.844,.276],[40.2,34,-.717,-.525],[40.2,-41.5,-.717,.525]].flatMap(([n,e,t,i])=>[[n,25.7,e,t,-.459,i,.985,1.7],[-n,25.7,e,-t,-.459,i,.985,1.7]]),roma2:[[-37.3,26.9,-18.5,.781,-.563,.27,.962,1.5],[-37.3,26.9,11,.781,-.563,-.27,.962,1.5],[26.5,26.9,-19.3,-.661,-.669,.34,.962,1.5],[26.5,26.9,11.8,-.661,-.669,-.34,.962,1.5]],cervia2:S_(9.3,9.3,8.6,-17.1,9.6,.603,-.523,.603,.925,.36)},Jg={palestra:[0,6,1],panini:[2.9,7.3,1.5],civitanova:[7.2,7.2,1.25,[-26.5,9.15,.55,-33.75,5.45,1.9,11,.22,.88,-.4,.26]],trento:[3.4,8.6,1.4,[-24.3,10.6,1.2,-28.25,7,.85,7,.24,.9,-.36,.244]],fiume:[8.2,8.2,1.2,[8.6,6.42,.67,-15.65,6.02,1.75,4,.55,-.66,-.7,.27,1.1]],palaverde:[10.4,10.4,1.1],barton:[11.5,11.5,1.5],dozza:[8,12,1.5,[-35,12,.9,-28.75,5,1.2,10,.24,.88,-.4,.26]],mandela:[11.5,12.3,1.5]};function Kg(n,e,t){let i={type:ni,samples:4},r=Array.from({length:6},()=>({rt:new fi(16,16,i),cam:new En,q:new nt,b:[0,0,0,0],on:!1})),a=new fi(16,16,i),s={...Object.fromEntries(r.map((ce,Y)=>["v"+Y,{value:ce.rt.texture}])),vR:{value:r.map(()=>new $e)},vB:{value:r.map(()=>new et)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Ar.orSole,macchia:{value:0},shaft:{value:new et(-11,6,.95,-20)},shaftB:{value:new et(3,1.15,10,1)},sunD:{value:new D(.575,-.78,.247)},lampB:{value:new Me(6,1)},nF:{value:0},fP:{value:Array.from({length:10},()=>new et)},fD:{value:Array.from({length:10},()=>new et(0,-1,0,.9))},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new et(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Me(1,1)},dofK:{value:1},keep:{value:new et},him:{value:new et(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Me(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Me},px:{value:new Me},hit:{value:0},rings:{value:Array.from({length:4},()=>new et)},eye:{value:new D},eye0:{value:new D},rot:{value:new $e},rot0:{value:new $e},shut:{value:0},pt:{value:Array.from({length:nf},()=>new et)}},o=new Kt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[10],fD[10];uniform float nF;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${nf}];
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
    if(nF>.5){ // all'aperto di sera: il fascio di ogni torre faro, con la sua mira e la sua apertura
     vec3 b3=(mix(vec3(lo.x-14.,0.,lo.z-14.),hi+vec3(14.,2.,14.),step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);L=clamp(min(b3.x,min(b3.y,b3.z)),0.,95.);float s=0.;
     for(int i=0;i<40;i++){vec3 q=eye+d*(L*(float(i)+j)/40.);for(int k=0;k<10;k++){if(float(k)>=nF)break;vec3 v=q-fP[k].xyz;float l2=dot(v,v),il=inversesqrt(l2),c=dot(v,fD[k].xyz)*il,w=fD[k].w;
      s+=fP[k].w*smoothstep(w,mix(w,1.,.38),c)*(.75+.6*pow(max(0.,-dot(v,d)*il),2.))*exp(-l2*.0011)/(l2*.35+sqrt(l2)*2.6+3.);}}
     gl_FragColor=vec4(vec3(1.,.95,.86)*max(0.,s*L/40.-.016),1.);return;}
    for(int i=0;i<28;i++){float u=(float(i)+j)/28.,t=L*u;vec3 q=eye+d*t;
     vec2 a=vec2(min(abs(abs(q.x)-lamps.x),abs(abs(q.x)-lampB.x)),q.z-lamps.w-lamps.y*clamp(floor((q.z-lamps.w)/lamps.y+.5),0.,lampN));float h=lamps.z-q.y;
     if(h>0.){vec2 w=vec2(.42,.20)+h*vec2(.30,.25);a/=w;lamp+=exp(-dot(a,a)*1.5)/(1.+h*h*.20);}
     float k=(q.x-shaft.x)/sunD.x;if(k>0.){vec2 g=vec2(q.y-sunD.y*k,q.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.026*k;
     sun+=smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*smoothstep(.02,.05+s,abs(g.y)+s*.6);}}
    float ph=.75+1.1*pow(max(0.,dot(d,-sunD)),3.);
    gl_FragColor=vec4((vec3(1.,.93,.80)*lamp*.055*air_.x+vec3(1.,.86,.64)*orSole*sun*.098*ph*air_.y)*L/28.,1.);return;}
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
    for(int i=0;i<${ds};i++){vec2 q=p-v*((float(i)+j)/${ds}.-.35);float w=float(i)/${ds-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ds}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${nf};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ds+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ds+4}.-.42)),vec4(12.));s/=${ds+4}.;}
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
  }`}),l=[0,1].map(()=>new fi(16,16,{type:ni,depthBuffer:!1})),c={src:{value:null},step:{value:new Me}},h=new kn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new fi(16,16,{type:ni,depthBuffer:!1}),d=u.clone(),p=new Kt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Kt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new Kt({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new wa,g=new Ze(new Qt(2,2),o);g.frustumCulled=!1,f.add(g);for(let ce of r)ce.cam.matrixAutoUpdate=!1,ce.cam.matrixWorldAutoUpdate=!1;let y=new Ue,x=new Sa,M=new En(60,1,.05,6);M.layers.set(1);let C={vmF:{value:new Me},vmOn:{value:0},vmPx:{value:new Me},vmRes:{value:new Me},vmHalf:{value:new Me},vmEye:{value:new D},vmRot:{value:new $e},vmBall:{value:new et(0,-9,0,.1)}},b=[2,3,0,1,4,5].map(ce=>r[ce]),U=new $r,_=new Ue,P=200,N=1,k=1,W=!0,Z=!0,Q=new D,ne=new Me,ee=new D,oe=new $e,le=[],ae={finestre:s,place(ce,Y,H=""){let q=w_[Y+H]||[];s.nF.value=q.length,q.forEach((F,T)=>{s.fP.value[T].set(F[0],F[1],F[2],F[7]),s.fD.value[T].set(F[3],F[4],F[5],F[6])});let[j,re,A,S]=Jg[Y]||Jg.palestra;s.lo.value.fromArray(ce?ce.box:[-11,0,-22]),s.hi.value.fromArray(ce?ce.box.slice(3):[11,9.4,11]);let E=ce?.hz,L=!ce||!!E?.[0];E&&E[0]?s.lamps.value.set(j,E[1],E[2],E[3]):s.lamps.value.set(j,3.4,7.5,-18.3),s.lampN.value=E&&E[0]?E[4]:8,s.lampB.value.set(re,A);let R=S||b_;s.shaft.value.set(...R.slice(0,4)),s.shaftB.value.set(...R.slice(4,8)),s.sunD.value.set(...R.slice(8,11)).normalize(),s.air_.value.set(L?A:0,!ce||S?R[7]:0),s.macchia.value=S?.[11]||0,s.dofK.value=ce?.62:1},set zone(ce){s.zone.value=ce},set dof(ce){s.dofK.value=ce},get dof(){return s.dofK.value},get wide(){return W},set wide(ce){W=ce,Z=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:C.vmF,focus:new Me,rig:null,cull:[],ball:C.vmBall.value,viewmodel(ce,Y,H=!1){let q=ce.onBeforeCompile;return ce.onBeforeCompile=(j,re)=>{q?.call(ce,j,re),Object.assign(j.uniforms,C,Y),j.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(H?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),H&&(j.fragmentShader=j.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),j.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+j.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},ce.customProgramCacheKey=()=>"vm"+ce.type+H,ce},resize(ce){N=innerWidth,k=innerHeight;let Y=N/k,H=Math.min(devicePixelRatio||1,ce?1.5:1);n.setPixelRatio(H),n.setSize(N,k),t.aspect=Y,t.fov=Y<.8?86:70,t.updateProjectionMatrix(),M.aspect=Y,M.updateProjectionMatrix(),P=k*Yt.lerp(.285,.36,Yt.smoothstep(Y,.7,1.35));let q=Y<1;s.half_.value.set(N/2/P,k/2/P),s.px.value.set(1/(P*H),1/(P*H));let j=N/2/P*1.27,re=k/2/P*1.27,A=q?9:Math.min(.9,j*.4),S=P*H*(ce?1.12:.85)*ae.scale;s.split.value=A;let E=[],L=new D(1,0,0),R=new D(0,1,0),F=new D,T=new nt,V=(G,w)=>{let I=G*G+w*w;return F.set(4*G,4*w,I-4).multiplyScalar(1/(4+I))};r.forEach((G,w)=>{let I=w>>1,B=w%2?-1:1;if(G.on=!q||I===1,!G.on)return;let $=I===0?-j:I===1?-Math.min(A,j):A,K=I===0?-A:I===1?Math.min(A,j):j,se=10,fe=10,xe=null;for(let he=0;he<(I===1?1:6);he++)for(let Ae=0;Ae<7;Ae++){let Fe=I===1?0:(I===0?1:-1)*(.6+he*.12),He=B*(.22+Ae*.12),Re=new nt().setFromAxisAngle(R,Fe).multiply(new nt().setFromAxisAngle(L,He));T.copy(Re).invert();let Ne=9,ze=-9,dt=9,Et=-9,Ct=9,ln=!0,Jn=(ui,O)=>(V(ui,O).applyQuaternion(T),F.z>-.12&&(ln=!1),[F.x/-F.z,F.y/-F.z]);for(let ui=0;ui<=se&&ln;ui++)for(let O=0;O<=fe&&ln;O++){let te=$+(K-$)*ui/se,ge=B*re*O/fe,[pe,be]=Jn(te,ge);if(Ne=Math.min(Ne,pe),ze=Math.max(ze,pe),dt=Math.min(dt,be),Et=Math.max(Et,be),Math.abs(te)>N/2/P*1.02||Math.abs(ge)>k/2/P*1.02)continue;let Ce=.004,we=Jn(te+Ce,ge),We=Jn(te,ge+Ce),It=(we[0]-pe)/Ce,ct=(We[0]-pe)/Ce,nn=(we[1]-be)/Ce,Ht=(We[1]-be)/Ce,zt=It*It+ct*ct+nn*nn+Ht*Ht,Bt=It*Ht-ct*nn;Ct=Math.min(Ct,Math.sqrt(Math.max(0,(zt-Math.sqrt(Math.max(0,zt*zt-4*Bt*Bt)))/2)))}if(!ln)continue;let J=(ze-Ne+.06)/Ct,An=(Et-dt+.06)/Ct;(!xe||J*An<xe.a)&&(xe={a:J*An,w:J,t:An,q:Re,b:[Ne-.03,ze+.03,dt-.03,Et+.03],sv:Ct})}G.q.copy(xe.q),G.b=xe.b;let _e=S*(q||I===1?1:.8);G.w=Math.min(4096,Math.max(16,Math.round(xe.w*_e))),G.h=Math.min(4096,Math.max(16,Math.round(xe.t*_e)));{let he=ce?4:2;G.rt.samples!==he&&(G.rt.dispose(),G.rt.samples=he)}G.rt.setSize(G.w,G.h);{T.copy(xe.q).invert();let he=1.045,Ae=Math.max($,-N/2/P*he),Fe=Math.min(K,N/2/P*he),He=k/2/P*he,Re=9,Ne=-9,ze=9,dt=-9;for(let An=0;An<=24;An++)for(let ui=0;ui<=24;ui++){V(Ae+(Fe-Ae)*An/24,B*He*ui/24-B*.012).applyQuaternion(T);let O=F.x/-F.z,te=F.y/-F.z;Re=Math.min(Re,O),Ne=Math.max(Ne,O),ze=Math.min(ze,te),dt=Math.max(dt,te)}let Et=G.b,Ct=G.w/(Et[1]-Et[0]),ln=G.h/(Et[3]-Et[2]),Jn=Math.max(0,Math.floor((Re-Et[0])*Ct)-3),J=Math.max(0,Math.floor((ze-Et[2])*ln)-3);G.cut=[Jn,J,Math.min(G.w,Math.ceil((Ne-Et[0])*Ct)+3)-Jn,Math.min(G.h,Math.ceil((dt-Et[2])*ln)+3)-J]}s.vR.value[w].setFromMatrix4(new Ue().makeRotationFromQuaternion(T.copy(xe.q).invert())),s.vB.value[w].set(xe.b[0],xe.b[2],1/(xe.b[1]-xe.b[0]),1/(xe.b[3]-xe.b[2]))});let X=G=>Math.min(4096,Math.max(16,Math.round(G)));for(let G of l)G.setSize(Math.max(16,Math.round(N/5)),Math.max(16,Math.round(k/5)));for(let G of[u,d])G.setSize(Math.max(16,Math.round(N/3)),Math.max(16,Math.round(k/3)));let ue=H*Math.max(.7,ae.scale);a.setSize(X(N*ue),X(k*ue)),C.vmRes.value.set(a.width,a.height),Z=!0},arms(ce){let Y=t.matrixWorldInverse.copy(t.matrixWorld).invert(),H=ae.back,q=new D(0,0,-1),j=new nt,re=new Ue,A=0;M.position.copy(t.position),M.quaternion.copy(t.quaternion),M.updateMatrixWorld(),C.vmPx.value.set(2/N,2/k);for(let S of ae.rig){let E=S.wrist.clone().applyMatrix4(Y),L=E.length(),R=E.clone().divideScalar(L),F=Math.min(1.15,Math.acos(Yt.clamp(-R.z,-1,1)));j.setFromUnitVectors(R,q);let T=P*ae.kick*(1+Math.tan(F/2)**2)/Math.max(.4,L),V=ae.toScreen(S.wrist,new D),X=V.x/N*2-1,ue=1-V.y/k*2;S.u.vmR.value.setFromMatrix4(re.makeRotationFromQuaternion(j)),S.u.vmP.value.set(T,H,L),S.u.vmA.value.set(X,ue),S.u.vmE.value.copy(S.elbow).applyMatrix4(Y).applyQuaternion(j),S.u.vmS.value.copy(S.shoulder).applyMatrix4(Y).applyQuaternion(j);{let G=S.u.vmE.value,w=S.u.vmS.value,I=Math.max(.12,H-G.z),B=T*(L+H)*2/N,$=T*(L+H)*2/k,K=.13*B/I,se=.13*$/I,fe=.72,xe=()=>{let _e=1/(I*(1-fe)),he=X+w.x*_e*B,Ae=ue+w.y*_e*$;return S.end=[he,Ae],Math.abs(he)>1.02+K||Math.abs(Ae)>1.02+se};for(;!xe()&&fe<.985;)fe+=.008;S.u.vmC.value=fe,S.out=xe()}for(let G of["tip","wrist","elbow"]){Q.copy(S[G]).applyMatrix4(Y).applyQuaternion(j);let w=T*(L+H)/Math.max(.2,H-Q.z),I=(X*N/2+Q.x*w)/P,B=(ue*k/2+Q.y*w)/P,$=le[A]??={x:I,y:B,vx:0,vy:0};ae.freeze?$.vx=$.vy=0:ce>0&&($.vx=Z?0:(I-$.x)/ce,$.vy=Z?0:(B-$.y)/ce),$.x=I,$.y=B,s.pt.value[A++].set(I,B,$.vx*ae.shutterArms,$.vy*ae.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(ce=1/60){let Y=ae.rig?ae.rig.flatMap(S=>S.mats):[];if(!W){C.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let H=t.near,q=t.far;for(let S of Y)S.colorWrite=!1,S.depthWrite=!1;C.vmOn.value=0;let j=ae.kick>.985&&ae.rush<=0&&ae.shutter<=0&&!ae.freeze&&!ae.rings.some(S=>S.w>0),re=!0,A=ae.rig?ae.rig.flatMap(S=>S.meshes||[]):[];for(let S of b){if(!S.on)continue;let E=S.cam,L=S.b;if(E.matrixWorld.copy(t.matrixWorld).multiply(y.makeRotationFromQuaternion(S.q)),E.matrixWorldInverse.copy(E.matrixWorld).invert(),E.projectionMatrix.makePerspective(L[0]*H,L[1]*H,L[3]*H,L[2]*H,H,q),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.near=H,E.far=q,!re&&!ae.warm){U.setFromProjectionMatrix(_.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));for(let R of ae.cull)R.o.visible=U.intersectsSphere(R.s);for(let R of A)R.visible=!1}re=!1,j&&S.rt.scissor.set(...S.cut),S.rt.scissorTest=j,n.setRenderTarget(S.rt),n.render(e,E),n.shadowMap.needsUpdate=!1}for(let S of ae.cull)S.o.visible=!0;for(let S of A)S.visible=!0;for(let S of Y)S.colorWrite=!0,S.depthWrite=!0;if(s.hasArms.value=ae.rig?1:0,ae.rig){ae.arms(ce),C.vmOn.value=1,C.vmHalf.value.copy(s.half_.value).divideScalar(ae.kick),C.vmEye.value.copy(t.position),C.vmRot.value.setFromMatrix4(t.matrixWorld);let S=e.background,E=n.getClearAlpha(),L=n.getClearColor(new Xe);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,M),e.background=S,n.setClearColor(L,E)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!ae.freeze||Z)&&(s.eye0.value.copy(Z?t.position:ee),s.rot0.value.copy(Z?s.rot.value:oe),s.shut.value=ce>0?ae.shutter/Math.max(ce,1/240):0),ee.copy(t.position),oe.copy(s.rot.value),Z=!1,s.kick.value=ae.kick,s.rush.value=ae.rush,s.hit.value=ae.hit,s.cap.value=ae.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(ae.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,x),g.material=v;for(let[S,E,L,R]of[[u,d,.55,0],[d,u,0,.55]])c.src.value=S.texture,c.step.value.set(L/u.width,R/u.height),n.setRenderTarget(E),n.render(f,x);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(l[0]),n.render(f,x),g.material=v;for(let S of[1,2.6])for(let[E,L,R,F]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[E].texture,c.step.value.set(R*S/l[0].width,F*S/l[0].height),n.setRenderTarget(l[L]),n.render(f,x);g.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(f,x)},toScreen(ce,Y,H){if(t.updateMatrixWorld(),!W)return Y.copy(ce).project(t),Y.set((Y.x+1)/2*N,(1-Y.y)/2*k,0);Y.copy(ce).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let q=Y.length(),j=Math.acos(Yt.clamp(-Y.z/q,-1,1)),re=2*Math.tan(Math.min(j,2.5)/2),A=Math.hypot(Y.x,Y.y)+1e-9,S=Y.x/A*re,E=Y.y/A*re;return H?.set(S,E),Y.set(N/2+S*P*ae.kick,k/2-E*P*ae.kick,0)}};return ae}var ps=8,sr=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),Qg=new Ma(new Uint8Array(4*ps).fill(128),1,1,ps);Qg.needsUpdate=!0;var an={mic:{value:Qg},relief:{value:0},ampio:{value:1},sole:{value:new et(0,1,0,0)},sab:{value:null},...Ar};an.sab.value=(()=>{let n=new kn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var rf=null,ev=n=>rf||(rf=fetch("./sabbia.webp?v=49").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=sr(new Wt(e));t.flipY=!1,t.wrapS=t.wrapT=Cn,t.minFilter=_i,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),an.sab.value=t}).catch(e=>{throw rf=null,e})),fs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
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
`,af=null,yu=()=>af||(af=(async()=>{let n=await fetch("./micro.webp?v=49");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*ps;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*ps).data,s=new Uint8Array(t*t*ps*4),o=t-1;for(let c=0;c<ps;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let l=new Ma(s,t,t,ps);l.format=vn,l.wrapS=l.wrapT=Cn,l.minFilter=_i,l.magFilter=Rn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,an.mic.value=l})().catch(n=>{throw af=null,n}));var Ia=-3.75,ms=2.43,Qr={netOn:{value:0},netCol:{value:new Xe(.05,.04,.12)},netX:{value:1}};function tv(n,e){let t=new gn;t.visible=!1,t.position.z=Ia,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,P)=>(_.onBeforeCompile=N=>{Object.assign(N.uniforms,i),N.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(P?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${P?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+P,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:Oh,blendSrc:Vh,blendDst:zl,blendSrcAlpha:kh,blendDstAlpha:zl}),_),s=e(256,256,(_,P,N)=>{_.clearRect(0,0,P,N),_.fillStyle="#fff";for(let k=0;k<4;k++)_.fillRect(k*64,0,5,N),_.fillRect(0,k*64,P,5);_.fillStyle="rgba(255,255,255,1)";for(let k=0;k<4;k++)for(let W=0;W<4;W++)_.beginPath(),_.arc(k*64+2.5,W*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=Cn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new bt({map:s,color:"#0c0d11",roughness:.7,side:kt}),0)),l=e(128,128,(_,P,N)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,P,N);for(let k=0;k<P;k+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(k/4%2)})`,_.fillRect(k,0,2,N),_.fillRect(0,k,P,2)});l.wrapS=l.wrapT=Cn,l.repeat.set(120,1);let c=r(new bt({map:l,roughness:.75,side:kt}),0),h=(_,P,N,k,W=0,Z=120,Q=2)=>{let ne=new Ze(new Qt(P,N,Z,Q),_);return ne.position.set(0,k,W),t.add(ne),ne},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(c,9.5,.07,ms-.035,_);let d=h(c,9.5,.05,1.43),p=new bt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new bt({color:"#2b1d78",roughness:.55}),v=new bt({color:"#23262d",roughness:.5,metalness:.5}),f=(_,P,N,k,W)=>{let Z=new Ze(new ir(_,_,P,24),W);return Z.position.set(N,k,0),Z.castShadow=!0,t.add(Z),Z};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let N of[2.4,1.43]){let k=new Ze(new ir(.006,.006,.42,8),v);k.rotation.z=Math.PI/2,k.position.set(_*4.95,N,0),t.add(k)}for(let N=0;N<18;N++){let k=new Ze(new ir(.005,.005,.1,8),new bt({color:N%2?"#f4f4f0":"#d3202c",roughness:.4}));k.position.set(_*4.5,1.48+N*.1,.02),t.add(k)}let P=new Ze(new Qt(.05,1),c);P.position.set(_*4.5,1.93,.008),t.add(P)}let g=e(2048,512,(_,P,N)=>{let k=_.createLinearGradient(0,0,0,N);k.addColorStop(0,"#2a1d63"),k.addColorStop(1,"#150f36"),_.fillStyle=k,_.fillRect(0,0,P,N);for(let W=0;W<9e3;W++)_.fillStyle=`rgba(${W%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*P,Math.random()*N,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,P,5),_.fillRect(0,N-34,P,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",P/2,N/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let W of[-1,1])_.fillText("PALLA NASCOSTA",P/2+W*640,N/2+8)});g.anisotropy=16;let y=new Qt(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let P=x.getX(_),N=.5-x.getY(_)/2.4,k=Math.abs(Math.sin(P*Math.PI/.95));x.setZ(_,.05*N*Math.sin(P*4.1)+.03*(.2+N)*Math.sin(P*11.3+N*1.5)+.016*Math.sin(P*23+2*N)),x.setY(_,x.getY(_)-.03*k*(1-N)**2)}y.computeVertexNormals();let M=r(new bt({map:g,roughness:.86,side:kt}),1),C=new Ze(y,M);C.position.set(0,1.215,.03),C.castShadow=!0,t.add(C);let b={group:t,veil:C,set beach(_){t.scale.x=Qr.netX.value=_?.895:1,c.color.set(_?.tape||"#ffffff"),U.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return Qr.netOn.value},set mode(_){Qr.netOn.value=_,t.visible=_>0,C.visible=_>1,u.visible=d.visible=_<2},hit(_,P){i.hitAt.value.copy(_),i.amp.value=P,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},U=new gn;U.visible=!1,t.add(U);{let _=[],P=(le,ae,ce)=>{let Y=new D(...le),H=new D(...ae).sub(Y),q=new Oi(ce,H.length(),ce);q.applyQuaternion(new nt().setFromUnitVectors(new D(0,1,0),H.clone().normalize())),q.translate(Y.x+H.x/2,Y.y+H.y/2,Y.z+H.z/2),_.push(q)};for(let le of[-.42,.42]){for(let ae of[-.42,.42])P([le*1.15,-.05,ae*1.15],[le*.8,1.85,ae*.8],.05),P([le*1.05,1.85,ae*1.05],[le*1.05,2.75,ae*1.05],.04);P([le*.92,1.1,-.39],[le*.92,1.1,.39],.04)}for(let le=0;le<6;le++)P([.62-.05*le,.28*(le+1),-.26],[.62-.05*le,.28*(le+1),.26],.035);P([.66,0,-.28],[.36,1.85,-.28],.04),P([.66,0,.28],[.36,1.85,.28],.04);for(let le of[2.35,2.75]){for(let ae of[-.44,.44])P([-.44,le,ae],[.44,le,ae],.035);P([.44,le,-.44],[.44,le,.44],.035)}let N=0;for(let le of _)N+=le.attributes.position.count;let k=new Float32Array(N*3),W=new Float32Array(N*3),Z=[],Q=0;for(let le of _){k.set(le.attributes.position.array,Q*3),W.set(le.attributes.normal.array,Q*3);for(let ae of le.index.array)Z.push(ae+Q);Q+=le.attributes.position.count,le.dispose()}let ne=new lt;ne.setAttribute("position",new tt(k,3)),ne.setAttribute("normal",new tt(W,3)),ne.setIndex(Z);let ee=new Ze(ne,new bt({color:"#ecebe6",roughness:.45})),oe=new Ze(new Oi(.95,.06,.95),m);oe.position.y=1.85,ee.castShadow=oe.castShadow=!0,U.add(ee,oe),U.position.x=6.95}return b.mode=0,b}var Tt=-22,Cr=11,Ve=11,Er=(Tt+Cr)/2,Mi=Cr-Tt,$l=9.6,ai={feet:Array.from({length:4},()=>new et(0,-9,0,.16)),him:new et(0,0,-7.5,1.78),ball:new et(0,-9,0,.105)};function T_(){let t=new Uint16Array(49152),i=[];for(let o=Tt+3.7;o<Cr;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=Tt+2;l<Cr;l+=3)i.push([o*Ve,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Tt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-l,g=m[2]-c,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+f*u+g*d)/x),C=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),b=M*C/y*m[9];p[0]+=b*m[6],p[1]+=b*m[7],p[2]+=b*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=po.toHalfFloat(h[p]+u[p]);t[d+3]=po.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ve+2*Ve*c,d=Tt+Mi*h,p=Tt+Mi*c,m=$l*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,$l-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ve+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,Tt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new kn(t,256,48,vn,ni);return s.minFilter=s.magFilter=Rn,s.needsUpdate=!0,s}var ea=.125,sf=-11.25,of=-.25,lf=-22.25,xu=180,_u=84,cf=268;function A_(n){let e=new Uint8Array(xu*_u*cf).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-sf)/ea)),Math.max(0,Math.ceil((s[1]-c[1]-of)/ea)),Math.max(0,Math.ceil((s[2]-c[2]-lf)/ea))],u=[Math.min(xu-1,Math.floor((s[0]+c[0]-sf)/ea)),Math.min(_u-1,Math.floor((s[1]+c[1]-of)/ea)),Math.min(cf-1,Math.floor((s[2]+c[2]-lf)/ea))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=lf+d*ea-s[2],v=of+p*ea-s[1],f=(d*_u+p)*xu+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=sf+g*ea-s[0],x=0,M=-9;for(let U=0;U<3;U++){let _=Math.abs(y*o[U][0]+v*o[U][1]+m*o[U][2])-l[U];_>0&&(x+=_*_),_>M&&(M=_)}let C=M>0?Math.sqrt(x):M,b=(C+.2)*255;b<e[f]&&(e[f]=b<0?0:b)}}}let i=new Ks(e,xu,_u,cf);return i.format=uo,i.type=rr,i.minFilter=i.magFilter=Rn,i.unpackAlignment=1,i.needsUpdate=!0,i}var hf=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,E_=`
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
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(Tt+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-Tt-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ve}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Tt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ve}.)/${2*Ve}.,z=(p.z+${-Tt}.)/${Mi}.,y=p.y/${$l};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ve}.-abs(p.x),.50,n.x)*corner(p.z+${-Tt}.,.50,n.z)*corner(${Cr}.-p.z,.5,n.z)*corner(${$l}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ve}.:-${Ve}.)-o.x)/r.x,tz=((r.z>0.?${Cr}.:${Tt}.)-o.z)/r.z,ty=(${$l}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Tt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Tt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,To={ora:null};function nv(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:T_()},feet:{value:ai.feet},him:{value:ai.him},balls:{value:ai.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...Qr},r=(w,I=0,B=null,$=[6,3,1,6][I],K=!1)=>(w.userData={kind:I,cls:$,surf:K},w.onBeforeCompile=se=>{Object.assign(se.uniforms,i,an,{cls:{value:$}}),B&&(se.uniforms.tint={value:new Xe(B)}),se.vertexShader=(K?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+se.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${K?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),se.fragmentShader="uniform float zone;"+(K?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+E_+fs+(I===1?"uniform sampler2D planks,boards,wear;"+(B?"uniform vec3 tint;":""):"")+`
`+se.fragmentShader.replace("#include <roughnessmap_fragment>",K?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",K?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+hf).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${B?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ve}.)/${2*Ve}.,(vW.z+${-Tt}.)/${Mi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ve-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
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
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${I===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},w.customProgramCacheKey=()=>"gym"+I+!!B+K,w),a=(w,I,B={},$=0,K)=>r(new bt({color:w,roughness:I,...B}),$,null,K),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:kt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new gi({color:new Xe("#cfe0ff").multiplyScalar(1.7)}),x=new gi({color:new Xe("#fff6e0").multiplyScalar(5)}),M=new Map,C=new Ue,b=new nt,U=new Ln,_=(w,I,B,$,K,se,fe,xe=0,_e=0,he=!1)=>{let Ae=w.uuid+he;M.has(Ae)||M.set(Ae,{mat:w,cast:he,list:[]}),M.get(Ae).list.push(C.compose(new D(K,se,fe),b.setFromEuler(U.set(_e,0,xe)).clone(),new D(I,B,$)).clone())},P,N=e(512,1024,(w,I,B)=>{P=w,w.fillStyle="rgb(128,128,90)",w.fillRect(0,0,I,B)},!1),k=e(1024,2048,(w,I,B)=>{for(let $=0;$<I;$+=64)for(let K=-600;K<B;){let se=320+t()*620,fe=57+t()*11;w.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${fe}%)`,w.fillRect($,K,64,se),P.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,P.fillRect($/2,K/2,32,se/2),P.fillStyle="rgb(128,128,255)",P.fillRect($/2,K/2,32,1),P.fillRect($/2,K/2,1,se/2),w.fillStyle="rgba(70,38,14,.42)",w.fillRect($,K,64,2.5),w.fillRect($,K,2,se);for(let xe=0;xe<26;xe++)w.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,w.fillRect($+t()*62,K+t()*se*.7,1+t(),se*(.15+t()*.5));K+=se}});k.wrapS=k.wrapT=Cn,k.anisotropy=16,N.wrapS=N.wrapT=Cn,N.anisotropy=16,i.planks.value=k,i.boards.value=N,i.wear.value=e(1408,2112,(w,I,B)=>{w.fillStyle="#000",w.fillRect(0,0,I,B),w.globalCompositeOperation="lighter";let $=I/(2*Ve),K=fe=>(fe+Ve)*$,se=fe=>(fe-Tt)*$;w.lineCap="round";for(let fe=0;fe<520;fe++){let xe=t()<.7,_e=xe?(t()+t()-1)*3.2:(t()-.5)*10,he=xe?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Ae=t()*6.28,Fe=.05+t()*.32,He=(t()-.5)*.25;w.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,w.lineWidth=1+t()*2.6,w.beginPath(),w.moveTo(K(_e),se(he)),w.quadraticCurveTo(K(_e+Math.cos(Ae)*Fe/2-Math.sin(Ae)*He),se(he+Math.sin(Ae)*Fe/2+Math.cos(Ae)*He),K(_e+Math.cos(Ae)*Fe),se(he+Math.sin(Ae)*Fe)),w.stroke()}for(let fe=0;fe<46;fe++){let xe=K((t()-.5)*9),_e=se(-16+t()*22),he=w.createRadialGradient(xe,_e,0,xe,_e,9);he.addColorStop(0,"rgba(255,0,0,.13)"),he.addColorStop(1,"rgba(255,0,0,0)"),w.fillStyle=he,w.fillRect(xe-9,_e-9,18,18)}w.fillStyle="#0f0";for(let[fe,xe,_e]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])w.save(),w.translate(K(fe),se(xe)),w.rotate(_e),w.fillRect(-.16*$,-.024*$,.32*$,.048*$),w.restore()},!1);let W=new Map,Z=(w,I,B,$,K)=>{w.rotateX(-Math.PI/2).translate(B,$,K),W.has(I)||W.set(I,[]),W.get(I).push(w)},Q=w=>{let I=new lt,B=[],$=0;for(let K of w){for(let se of K.index.array)B.push(se+$);$+=K.attributes.position.count}for(let[K,se]of[["position",3],["normal",3],["uv",2]]){let fe=new Float32Array($*se),xe=0;for(let _e of w)fe.set(_e.attributes[K].array,xe),xe+=_e.attributes[K].array.length;I.setAttribute(K,new tt(fe,se))}return I.setIndex(B),I};Z(new Qt(2*Ve,Mi),r(new bt({roughness:1}),1),0,0,Er);let ne=r(new bt({roughness:1}),1,"#235089"),ee=r(new bt({roughness:1}),1,"#e9e6de");for(let w of[-1,1])Z(new Qt(Ve-5.2,Mi),ne,w*(5.2+(Ve-5.2)/2),.0015,Er);let oe=(w,I,B,$)=>Z(new Qt(B,$),ee,w,.004,I);for(let w of[-4.5,4.5])oe(w,-4.5,.055,18);for(let w of[4.5,-1.5,-4.5,-7.5,-13.5])oe(0,w,9.05,.055);for(let w of[-1,1])oe(w*5.2,Er,.05,Mi);Z(new ro(1.8,72),ne,0,.0025,-7.5),Z(new Aa(1.78,1.835,90),ee,0,.0045,-7.5),Z(new Aa(1.78,1.835,90),ee,0,.0045,1.2),Z(new Aa(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),ee,0,.0045,-1.6),_(s,2*Ve,9.5,.2,0,4.75,Tt-.1),_(s,2*Ve,9.5,.2,0,4.75,Cr+.1);for(let w of[-1,1]){_(s,.2,9.5,Mi,w*(Ve+.1),4.75,Er),_(o,.05,1.5,Mi,w*(Ve-.01),2.55,Er);for(let I=Tt+2;I<Cr;I+=3)_(y,.06,1.9,2.3,w*(Ve-.02),6,I),_(h,.1,2,.07,w*(Ve-.05),6,I),_(h,.1,.07,2.4,w*(Ve-.05),6.95,I),_(h,.1,.07,2.4,w*(Ve-.05),5.05,I),_(d,.28,9.5,.34,w*(Ve-.12),4.75,I+1.5)}_(o,2*Ve,1.5,.05,0,2.55,Tt+.02);for(let w=-Ve+.8;w<Ve;w+=1.6)_(l,1.54,1.8,.16,w,.9,Tt+.1);for(let w=Tt+1;w<Cr;w+=2)_(l,.14,1.8,1.93,-Ve+.08,.9,w);for(let w=-8;w<=8;w+=4)_(y,2.6,1.3,.06,w,6.2,Tt+.03),_(h,.07,1.3,.1,w,6.2,Tt+.06);for(let w of[-7,-5.5,5.5,7]){for(let I of[-.45,.45])_(c,.07,3,.07,w+I,1.5,Tt+.26);for(let I=.3;I<3;I+=.2)_(c,.9,.045,.045,w,I,Tt+.29)}let le=null,ae=[],ce=(w,I)=>{let B=new no([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(_e=>new D(_e[0],_e[1],0))),$=I.length-1,K=[],se=[];for(let _e of[0,1])for(let he=0;he<=w;he++){let Ae=B.getPoint(he/w),Fe=B.getTangent(he/w),He=-Fe.y,Re=Fe.x;for(let Ne=0;Ne<=$;Ne++){let ze=I[Ne],dt=he/w,Et=.215*(1-.16*Math.pow(Math.abs(dt*2-1),6)),Ct=.028*ze*ze,ln=(_e?-.013:.013)*(1-Math.pow(Math.abs(ze),8))+Ct;K.push(Ae.x+He*ln,Ae.y+Re*ln,ze*Et)}}let fe=(_e,he,Ae)=>_e*(w+1)*($+1)+he*($+1)+Ae;for(let _e=0;_e<w;_e++)for(let he=0;he<$;he++)se.push(fe(0,_e,he),fe(0,_e,he+1),fe(0,_e+1,he),fe(0,_e,he+1),fe(0,_e+1,he+1),fe(0,_e+1,he),fe(1,_e,he),fe(1,_e+1,he),fe(1,_e,he+1),fe(1,_e,he+1),fe(1,_e+1,he),fe(1,_e+1,he+1));let xe=new lt;return xe.setAttribute("position",new ke(K,3)),xe.setIndex(se),xe.computeVertexNormals(),xe},Y=ce(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),H=ce(12,[-1,-.86,0,.86,1]),q=null;for(let w=0;w<4;w++){_(d,.9,.42*(w+1),24,Ve-.55-(3-w)*.9,.21*(w+1),-8);for(let I=-19.4;I<3.6;I+=.56)t()>.05&&ae.push(C.makeTranslation(Ve-.62-(3-w)*.9,.42*(w+1),I).clone())}{let w=q=new nr(H,m,ae.length);ae.forEach((I,B)=>w.setMatrixAt(B,I)),w.receiveShadow=!0,w.computeBoundingSphere(),n.add(w);for(let I of ae){let B=new D().setFromMatrixPosition(I);_(h,.05,.24,.05,B.x,B.y+.12,B.z)}}for(let w=0;w<4;w++)_(h,.012,.05,24,Ve-1.006-(3-w)*.9,.42*(w+1)-.03,-8);for(let w=-19.6;w<4;w+=2.4)_(u,.045,1,.045,7.36,.5,w);for(let w of[.55,1])_(u,.045,.045,23.9,7.36,w,-8);let j=(w,I,B,$,K,se,fe,xe=0)=>{let _e=e(1024,Math.round(1024*I/w),fe),he=xe?new gi({map:_e,color:new Xe(xe,xe,xe)}):r(new bt({map:_e,roughness:.7})),Ae=new Ze(new Qt(w,I),he);return Ae.position.set(B,$,K),Ae.rotation.y=se,n.add(Ae),Ae};_(h,3.3,1.5,.14,0,4.35,Tt+.12),j(3.1,1.32,0,4.35,Tt+.2,0,(w,I,B)=>{w.fillStyle="#07090d",w.fillRect(0,0,I,B),w.textAlign="center",w.textBaseline="middle",w.fillStyle="#c9d2e2",w.font="700 58px system-ui,sans-serif",w.fillText("CASA",190,62),w.fillText("OSPITI",I-190,62),w.fillText("SET",I/2,62),w.fillStyle="#ff4a2e",w.font="800 210px ui-monospace,monospace",w.fillText("21",190,235),w.fillText("18",I-190,235),w.fillStyle="#ffc23a",w.font="800 120px ui-monospace,monospace",w.fillText("2",I/2,190),w.font="800 84px ui-monospace,monospace",w.fillText("12:47",I/2,330)},1.5);{let B=Ve-.33,$=4.05,K=-8.5,se;se=e(4096,369,(he,Ae,Fe)=>{let He=he.createLinearGradient(0,0,0,Fe);He.addColorStop(0,"#14305f"),He.addColorStop(1,"#0e2349"),he.fillStyle=He,he.fillRect(0,0,Ae,Fe),he.lineCap="round";for(let Ne=0;Ne<70;Ne++){let ze=Ne<35,dt=ze?t()*430:Ae-430+t()*330,Et=t()*Fe,Ct=60+t()*170;he.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,he.lineWidth=2+t()*9,he.beginPath(),he.moveTo(dt,Et),he.quadraticCurveTo(dt+Ct*.5,Et-30-t()*30,dt+Ct,Et-40-t()*60),he.stroke()}he.fillStyle="#f4f3ee",he.fillRect(0,14,Ae,8),he.fillRect(0,Fe-22,Ae,8),he.textAlign="center",he.textBaseline="middle",he.font='900 214px "Arial Black",Impact,system-ui,sans-serif',he.fillText("PAPIRO VOLLEY",Ae/2,Fe/2-34),he.font="800 78px system-ui,sans-serif",he.fillText("F I U M E F R E D D O",Ae/2,Fe-66);let Re=new Image;Re.onload=()=>{let ze=322*Re.width/Re.height;for(let dt of[Ae/2-1215,Ae/2+1215])he.save(),he.shadowColor="rgba(0,0,0,.45)",he.shadowBlur=14,he.shadowOffsetY=5,he.drawImage(Re,dt-ze/2,(Fe-322)/2,ze,322),he.restore();se.needsUpdate=!0},Re.src="./logo.webp"});let fe=new Qt(15,1.35,180,8),xe=fe.attributes.position;for(let he=0;he<xe.count;he++){let Ae=xe.getX(he),Fe=xe.getY(he),He=.5-Fe/1.35,Re=Math.cos((Ae+K*0)/3*6.283);xe.setZ(he,.022*Math.sin(Ae*5.3+He*1.2)*(.35+He)+.03*He*Math.sin(Ae*1.7)),xe.setY(he,Fe-.035*(1+Re)*.5*(1-He*.4))}fe.computeVertexNormals(),se.anisotropy=16;let _e=new Ze(fe,r(new bt({map:se,roughness:.72,side:kt})));_e.position.set(B,$,K),_e.rotation.y=-Math.PI/2,n.add(_e),_(u,.03,.03,15+.2,B-.005,$+1.35/2-.01,K),le=[.05,1.35,15,B+.01,$,K]}for(let w of[-9.4,9.4]){_(h,1.9,2.25,.1,w,1.12,Tt+.22);for(let I of[-.44,.44])_(v,.84,2.08,.06,w+I,1.06,Tt+.27),_(u,.62,.05,.06,w+I,1.02,Tt+.33);j(.62,.26,w,2.44,Tt+.24,0,(I,B,$)=>{I.fillStyle="#0c8f4c",I.fillRect(0,0,B,$),I.fillStyle="#fff",I.textAlign="center",I.textBaseline="middle",I.font="800 230px system-ui,sans-serif",I.fillText("USCITA",B/2,$/2+12)},1.35)}let re=r(new bt({color:"#efeee8",roughness:.8}));for(let w of[-16,-3]){for(let se of[3.05,3.5])_(h,.012,.04,.63,-Ve+.655,se,w);for(let se of[-.295,.295])_(h,.012,.45,.04,-Ve+.655,3.275,w+se);_(g,.24,.1,.14,-Ve+.75,3.02,w),_(f,.05,1.05,1.8,-Ve+.62,3.35,w),_(h,.055,.05,1.84,-Ve+.62,3.86,w),_(h,.055,.05,1.84,-Ve+.62,2.84,w);for(let se of[-.6,.6])_(u,.6,.06,.06,-Ve+.32,3.35,w+se);let I=new Ze(new ao(.225,.012,8,28),g);I.rotation.x=Math.PI/2,I.position.set(-Ve+.9,3.05,w),n.add(I);let B=[],$=new D(0,1,0);for(let se=0;se<12;se++)for(let fe of[-1,1]){let xe=se*Math.PI/6,_e=xe+fe*.7,he=new D(.222*Math.cos(xe),0,.222*Math.sin(xe)),Ae=new D(.13*Math.cos(_e),-.42,.13*Math.sin(_e)),Fe=Ae.clone().sub(he);B.push(new Ue().compose(he.clone().add(Ae).multiplyScalar(.5),new nt().setFromUnitVectors($,Fe.clone().normalize()),new D(1,Fe.length(),1)))}let K=new nr(new ir(.0042,.0042,1,5),re,24);B.forEach((se,fe)=>K.setMatrixAt(fe,se)),K.position.set(-Ve+.9,3.04,w),K.computeBoundingSphere(),n.add(K)}{for(let K of[-.42,.42])for(let se of[-.3,.3])_(u,.03,.95,.03,-8.6+se,.55,-7.2+K),_(h,.05,.07,.05,-8.6+se,.05,-7.2+K);for(let K of[.42,1.02])for(let se of[-.42,.42])_(u,.62,.025,.025,-8.6,K,-7.2+se);for(let K of[.42,1.02])for(let se of[-.3,.3])_(u,.025,.025,.86,-8.6+se,K,-7.2);let B=[];for(let K=0;K<2;K++)for(let se=0;se<3;se++)for(let fe=0;fe<4;fe++)B.push([-8.6-.2+se*.2+K*.03,.52+K*.19,-7.2-.31+fe*.207]);let $=new nr(new Vi(.103,20,14),r(new bt({map:e(256,128,(K,se,fe)=>{K.fillStyle="#e8a623",K.fillRect(0,0,se,fe),K.strokeStyle="#17206b",K.lineWidth=26;for(let xe=0;xe<4;xe++)K.beginPath(),K.moveTo(xe*se/4,-10),K.bezierCurveTo(xe*se/4+60,fe*.35,xe*se/4-20,fe*.65,xe*se/4+40,fe+10),K.stroke()}),roughness:.5})),B.length);B.forEach((K,se)=>$.setMatrixAt(se,C.compose(new D(...K),b.setFromEuler(U.set(se*1.7,se*2.3,se)).clone(),new D(1,1,1)))),$.computeBoundingSphere(),n.add($)}let A=e(256,256,(w,I)=>{for(let B=0;B<I;B+=16){let $=w.createLinearGradient(B,0,B+16,0);$.addColorStop(0,"#868c96"),$.addColorStop(.35,"#b2b8c0"),$.addColorStop(.6,"#a2a8b0"),$.addColorStop(1,"#848a94"),w.fillStyle=$,w.fillRect(B,0,16,I)}w.fillStyle="rgba(30,34,40,.45)",w.fillRect(0,0,I,3)});A.wrapS=A.wrapT=Cn,A.repeat.set(11,9);let S=r(new bt({map:A,color:"#aeb6c2",roughness:.8}),0,null,4);for(let w of[-1,1]){let I=new Ze(new Qt(Ve+.4,Mi),S);I.rotation.set(Math.PI/2,w*.13,0,"XYZ"),I.position.set(w*Ve/2,9.35,Er),n.add(I)}let E=w=>9.95-Math.abs(w)*.13,L=(w,I,B,$,K,se)=>_(u,Math.hypot(B-w,$-I),se,se,(w+B)/2,(I+$)/2,K,Math.atan2($-I,B-w));for(let w=Tt+2;w<=Cr;w+=3.4){L(-Ve,E(Ve),0,E(0),w,.13),L(0,E(0),Ve,E(Ve),w,.13),L(-Ve,7.9,Ve,7.9,w,.12);for(let I=-Ve,B=0;I<Ve-.1;I+=1.57,B++)L(I,B%2?E(I):7.9,Math.min(Ve,I+1.57),B%2?7.9:E(Math.min(Ve,I+1.57)),w,.055);for(let I of[-6,0,6])_(h,1.1,.08,.5,I,7.55,w+1.7),_(x,.95,.02,.38,I,7.5,w+1.7)}for(let w of[-7,-3,3,7])_(u,.09,.09,Mi,w,8.6,Er);_(p,.75,.6,Mi,-4.6,8.35,Er);for(let w of[-1,1])_(h,.07,.44,.3,-8.4+w,.22,-12,0,0,!0);_(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let R=new Oi(1,1,1);for(let[w,I]of W){let B=new Ze(Q(I),w);B.receiveShadow=!0,n.add(B)}let F=new Map,T=new gi,V=new gi,X=0;To.ora=w=>{w&&(To.c=w);let I=To.c||{x:1,y:1,z:1};V.color.setRGB(I.x,I.y,I.z,qr).multiplyScalar(1-.93*X)};for(let w of M.values()){let I=w.mat.userData,B=w.mat===y?"vetri":w.mat.isMeshBasicMaterial?"luci":I.kind+"/"+w.cast;F.has(B)||F.set(B,{cast:w.cast,kind:I.kind,luci:B==="luci"||B==="vetri",vetri:B==="vetri",L:[]}),F.get(B).L.push(w)}for(let w of F.values()){let I=w.L.reduce((fe,xe)=>fe+xe.list.length,0),B=R.clone(),$=new Float32Array(I*3),K=new nr(B,w.vetri?V:w.luci?T:r(new bt,w.kind,null,0,!0),I),se=0;for(let{mat:fe,list:xe}of w.L)for(let _e of xe)K.setMatrixAt(se,_e),K.setColorAt(se,fe.color),$.set([fe.roughness||0,fe.metalness||0,fe.userData.cls||0],se*3),se++;w.luci||B.setAttribute("aS",new ki($,3)),K.receiveShadow=!0,K.castShadow=w.cast,K.computeBoundingSphere(),n.add(K)}let ue=[];for(let{list:w}of M.values())ue.push(...w);let G=(w,I,B,$,K,se,fe=0)=>ue.push(new Ue().compose(new D($,K,se),new nt().setFromEuler(new Ln(0,0,fe)),new D(w,I,B)));for(let w of ae){let I=new D().setFromMatrixPosition(w);G(.4,.05,.42,I.x-.03,I.y+.245,I.z),G(.05,.32,.42,I.x+.215,I.y+.43,I.z)}G(.6,.42,.82,-8.6,.7,-7.2),G(...le),G(2*Ve+1,.4,Mi+1,0,-.2,Er);for(let w of[-1,1])G(Ve+.6,.3,Mi+1,w*Ve/2,9.53,Er,-w*.13);return i.field.value=A_(ue),{set vicino(w){q.geometry=w?Y:H},set fine(w){i.fine.value=w?1:0},set zone(w){i.zone.value=w,T.color.setScalar(1-.93*w),X=w,To.ora()}}}var C_=new Set(["civitanova","barton","fiume","trento","dozza","arena","roma","cervia"]),av={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},Mu=-3.75,uf=1.72,iv=12,rv="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function R_(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(p)),c.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),c.stroke()}},!1);return l.flipY=!1,l}function sv(n,e){let t=new gn;t.visible=!1,n.add(t);let i=(b=[90,90,90,255])=>{let U=new kn(new Uint8Array(b),1,1);return U.needsUpdate=!0,U},r=(()=>{let b=new kn(new Float32Array(4).fill(1),1,1,vn,ti);return b.needsUpdate=!0,b})(),a={...Ar,vetri:{value:i()},macchia:{value:0},shaft:{value:new et},shaftB:{value:new et},sunD:{value:new D(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Me(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:R_(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:ai.feet},him:{value:ai.him},balls:{value:ai.ball},...Qr},s="mix(1.,.10,zone)",o=new Kt({uniforms:a,side:kt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${rv}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Mu.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${uf},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${s},1.);}`}),l={map:{value:i()},ora:a.ora,sole:an.sole,cieloq:a.cieloq,luce:{value:1.3},zone:a.zone},c=new Kt({uniforms:l,side:kt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${s},1.);}`}),h=new Fl;{let b=new Qt(1,1,18,5);h.setIndex(b.index),h.setAttribute("position",b.attributes.position),h.setAttribute("uv",b.attributes.uv),h.setAttribute("posto",new ki(new Float32Array(80),4)),h.instanceCount=1}let u=new Ze(h,c);u.frustumCulled=!1,u.visible=!1,t.add(u);let d=null,p=new bt({roughness:1});p.onBeforeCompile=b=>{Object.assign(b.uniforms,a,an),b.vertexShader=`varying vec3 vW;
`+b.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),b.fragmentShader=`varying vec3 vW;${fs}uniform sampler2D pano,irr,paint,wear,vetri;uniform float macchia;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${rv}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${uf},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Mu.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+b.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+hf).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Mu.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
    float far_=length(vViewPosition),gr=(n2(vW.xz*210.)-.5)*exp(-far_*.75),use=n2(vW.xz*vec2(1.1,.7));pt=mix(vec3(dot(pt,vec3(.3,.55,.15))),pt,mix(.80,.94,wood));vec3 wr=texture2D(wear,vec2((c2.x+9.6)/19.2,(c2.y+15.)/30.)).rgb;
    // teli di gomma da 1,5 m saldati: giunta appena incisa, e ogni telo prende la luce in modo un po' diverso
    // parquet: ogni listello \xE8 inclinato di un soffio e lucida in modo diverso
    vec2 lk=vec2(floor((c2.x+half_.x)/.0715),0.);lk.y=floor(c2.y/.46+h21(lk.xx+9.));float pk=h21(lk),pj=h21(lk+17.);
    float roll=floor(c2.x/1.5+.5),sm=abs(fract(c2.x/1.5)-.5)*1.5,seam=smoothstep(.006+far_*.0011,.0,sm)/(1.+far_*.22)*(1.-wood),tint=mix(h21(vec2(roll,3.))-.5,pk-.5,wood);
    float scuff=wr.r*(1.-smoothstep(9.,20.,far_));
    pt*=1.+.030*tint;vec3 sb=vec3(0.);float nastro=0.;if(sand>.5){sb=sabbia(vW.xz);vec3 p0=texture2D(paint,c2/(2.*half_)+.5).rgb;nastro=smoothstep(.02,.16,p0.b-p0.r);float g2=(n2(vW.xz*330.)-.5)*exp(-far_*.55);diffuseColor.rgb=p0*(.90+.13*n2(vW.xz*.55)+.07*n2(vW.xz*3.1))*(1.+.30*g2*(1.-nastro));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.49,.31),nastro*smoothstep(.70,.86,n2(vW.xz*5.7))*.75);}
    else diffuseColor.rgb=pt*(1.-.34*seam)*(1.-.27*scuff)*(1.+.10*wr.g)*(.86+.08*use)*(1.+.22*gr);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {vec3 E=texture2D(irr,vec2(c2.x,-c2.y)/span+.5).rgb*orScena;float macS=0.;if(macchia>0.){float k=(vW.x-shaft.x)/sunD.x;vec2 g=vec2(vW.y-sunD.y*k,vW.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.016*k;macS=macchia*smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*(1.-.75*smoothstep(.05+s,.0,abs(abs(g.y)-shaftB.y/3.)))*(1.-.6*smoothstep(.04+s,.0,abs(g.x-shaft.y)));}float sh=1.,ao=1.;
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
    else{E=(E*ao*mix(.42,1.,sh)+macS*vec3(1.,.86,.64)*orSole*ao*mix(.5,1.,sh))*dim;reflectedLight.directDiffuse=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;
    vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((n2(vW.xz*vec2(2.1,1.3))-.5)*.012+tint*mix(.006,.020,wood),1.,(n2(vW.zx*vec2(1.7,1.2)+7.)-.5)*.012+(pj-.5)*.016*wood));
    if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/mix(.24,.6,wood),wood>.5?3.:0.));N=normalize(N+vec3((mt.y-.5)*.034*relief,0.,(mt.x-.5)*.034*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*mix(.13,.10,wood)*relief;}
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},p.customProgramCacheKey=()=>"campo";let m=new Ze(new Qt(1,1),p);m.rotation.x=-Math.PI/2,m.position.z=Mu,m.receiveShadow=!0,t.add(m);let v=Array.from({length:iv},()=>{let b=new Ze(new lt,o);return b.geometry.setAttribute("position",new ke([0,0,-5,.1,0,-5,0,.1,-5],3)),b.geometry.setAttribute("uv",new ke([0,0,0,0,0,0],2)),t.add(b),b});function f(b){let U=Math.min(144,4096/(2*b.FZ)),_=Math.round(2*b.FX*U),P=Math.round(2*b.FZ*U),N=5,k=()=>(N=N*16807%2147483647)/2147483647,W=e(_,P,Z=>{let Q=.0715*U;for(let q=0,j=0;q<_;q+=Q,j++)for(let re=-k()*.5*U;re<P;){let A=(.38+k()*.16)*U,S=k();Z.fillStyle=`hsl(${29+k()*5},${29+k()*8}%,${S<.1?56+k()*4:S>.88?72+k()*3:63+k()*6}%)`,Z.fillRect(q,re,Q+.6,A+.6);for(let E=0;E<4;E++)Z.fillStyle=`rgba(${k()<.6?"120,78,40":"255,236,205"},${.04+k()*.08})`,Z.fillRect(q+k()*Q,re,1,A);Z.fillStyle="rgba(74,44,20,.34)",Z.fillRect(q,re,Q,.8),Z.fillStyle="rgba(74,44,20,.22)",Z.fillRect(q,re,.7,A),re+=A}let ne=q=>(q+b.FX)*U,ee=q=>(q+b.FZ)*U,oe=(q,j,...re)=>{Z.strokeStyle=q,Z.lineWidth=j*U,Z.beginPath(),re.forEach(([A,S],E)=>E?Z.lineTo(ne(A),ee(S)):Z.moveTo(ne(A),ee(S))),Z.stroke()},le=(q,j,re,A,S,E,L)=>{Z.strokeStyle=q,Z.lineWidth=j*U,Z.beginPath(),Z.arc(ne(re),ee(A),S*U,E,L),Z.stroke()},ae="rgba(95,112,128,.38)",ce="rgba(100,140,178,.55)",Y="#eeece4",H="#b02a33";for(let q of[-1.9,1.9])oe(ae,.035,[q,-7.5],[q,7.5]);oe(ce,.05,[-1,6.4],[-1,-3.2]),oe(ce,.05,[1.1,5.9],[1.1,-3.8]),oe(ae,.035,[-4.5,5.4],[4.4,5.4]),oe(ae,.035,[-4.5,-5.4],[4.4,-5.4]),oe(Y,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),oe(Y,.05,[-7.25,0],[7.25,0]),le(Y,.05,0,0,1.8,0,7);for(let q of[-1,1]){let j=q*12.65,re=q*(12.65-5.8);oe(Y,.05,[-2.45,j],[-2.45,re],[2.45,re],[2.45,j]),le(Y,.05,0,re,1.8,q>0?Math.PI:0,q>0?2*Math.PI:Math.PI);let A=q*(12.65-1.575),S=6.75,E=Math.acos(6.6/6.75);oe(Y,.05,[-6.6,j],[-6.6,A-q*6.75*Math.sin(E)]),oe(Y,.05,[6.6,j],[6.6,A-q*6.75*Math.sin(E)]),q>0?le(Y,.05,0,A,S,Math.PI+E,2*Math.PI-E):le(Y,.05,0,A,S,E,Math.PI-E),le(Y,.05,0,A,1.25,q>0?Math.PI:0,q>0?2*Math.PI:Math.PI);for(let L of[-1,1]){for(let T of[1.75,2.95,3.8,4.65])oe(Y,.05,[L*2.45,q*(12.65-T)],[L*2.6,q*(12.65-T)]);Z.fillStyle=Y;let R=L>0?2.45:-2.61,F=q>0?12.65-2.6:-12.65+2.2;Z.fillRect(ne(R),ee(F),.16*U,.4*U),oe(Y,.05,[L*7.25,q*4.3],[L*7.4,q*4.3])}}oe(H,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let q of[-1,1]){oe(H,.055,[-4.5,q*3],[4.5,q*3]);for(let j of[-1,1])for(let re=0;re<5;re++)oe(H,.055,[j*(4.7+re*.35),q*3],[j*(4.85+re*.35),q*3])}});return W.flipY=!1,W.anisotropy=16,W}function g(b){let U=Math.min(110,4096/(2*b.FZ)),_=Math.round(2*b.FX*U),P=Math.round(2*b.FZ*U),N=e(_,P,k=>{k.fillStyle=b.out,k.fillRect(0,0,_,P);let W=ee=>(ee+b.FX)*U,Z=ee=>(ee+b.FZ)*U,Q=.08;k.fillStyle=b.nastro||"#1f56b8";let ne=(ee,oe,le,ae)=>{let ce=Math.ceil(Math.hypot(le-ee,ae-oe)/.5);k.beginPath();for(let Y of[-1,1])for(let H=0;H<=ce;H++){let q=(Y<0?H:ce-H)/ce,j=.012*Math.sin(q*ce*1.7+ee*3+oe)+Y*Q/2,re=ae===oe?0:1,A=W(ee+(le-ee)*q+j*re),S=Z(oe+(ae-oe)*q+j*(1-re));k[Y<0&&!H?"moveTo":"lineTo"](A,S)}k.fill()};ne(-4,-8,4,-8),ne(-4,8,4,8),ne(-4,-8,-4,8),ne(4,-8,4,8)});return N.flipY=!1,N.anisotropy=16,N}function y(b){if(b.floor==="wood")return f(b);if(b.floor==="sand")return g(b);let U=Math.min(100,4096/(2*b.FZ)),_=Math.round(2*b.FX*U),P=Math.round(2*b.FZ*U),N=e(_,P,k=>{let W=(ee,oe,le,ae,ce)=>{k.fillStyle=ee,k.fillRect((oe+b.FX)*U,(le+b.FZ)*U,ae*U,ce*U)};W(b.out,-b.FX,-b.FZ,2*b.FX,2*b.FZ),b.tri?b.tri.forEach((ee,oe)=>b.trasv?W(ee,-4.5,3-oe*6,9,6.01):W(ee,-4.5+oe*3,-9,3.01,18)):W(b.inn,-4.5,-9,9,18),b.zona&&W(b.zona,-4.5,-3,9,6);let Z=.05,Q="#f6f6f2";for(let ee of[-1,1]){W(Q,ee*4.5-(ee>0?Z:0),-9,Z,18),W(Q,-4.5,ee*9-(ee>0?Z:0),9,Z),W(Q,-4.5,ee*3-(ee>0?0:Z),9,Z);for(let oe=0;oe<5;oe++)for(let le of[-1,1])W(Q,le>0?4.7+oe*.35:-4.85-oe*.35,ee*3-(ee>0?0:Z),.15,Z)}W(Q,-4.5,-Z/2,9,Z),k.textAlign="center",k.textBaseline="middle";let ne=(ee,oe,le,ae,ce)=>{k.save(),k.translate((le+b.FX)*U,(ae+b.FZ)*U),k.rotate(ce),k.font=`italic 900 ${oe*U}px "Sofia Extra",sans-serif`,k.fillStyle=b.ink,k.globalAlpha=.94,k.fillText(ee,0,0),k.restore()};ne(b.name,1.35,0,-(9+b.FZ)/2-.2,0),ne(b.name,1.35,0,(9+b.FZ)/2+.2,Math.PI);for(let ee of[-1,1])ne("MIA!",1.5,ee*(4.5+b.FX)/2+ee*.35,-6.2,ee*Math.PI/2),ne("MIA!",1.5,ee*(4.5+b.FX)/2+ee*.35,6.2,ee*Math.PI/2)});return N.flipY=!1,N.anisotropy=16,N}let x=null,M=matchMedia("(pointer:coarse)").matches,C={pano:a.pano,campo:{paint:a.paint,irr:a.irr,span:a.span,lo:a.lo,hi:a.hi,vetri:a.vetri},tick(b){(a.mare.value||u.visible)&&(a.ora.value=(a.ora.value+b)%3600)},get ora(){return a.ora},flags:u,set walls(b){for(let U of v)U.visible=b},group:t,parts:[m,...v],get name(){return x},get cfg(){return C.c},async load(b,U,_=""){let P=b+_;if(P===x)return C.c;["roma","cervia"].includes(b)&&await ev(U);let N=async E=>{let L=await fetch(E);if(!L.ok)throw new Error(E+" "+L.status);return L},[k,W,Z]=await Promise.all([N(`./venues/${P}.bin?v=49`).then(E=>E.arrayBuffer()),N(`./venues/${P}.webp?v=49`).then(E=>E.blob()),C_.has(b)?N(`./venues/${P}_g.webp?v=49`).then(E=>E.blob()).then(E=>createImageBitmap(E,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),Q=new DataView(k).getUint32(0,!0),ne=JSON.parse(new TextDecoder().decode(new Uint8Array(k,4,Q))),{gw:ee,gh:oe}=ne,le=ee*(oe+1),ae=new Uint16Array(k,4+Q,le),ce=new Float32Array(k.slice(4+Q+2*(le+le%2))),Y=await createImageBitmap(W,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),H=Math.min(U.capabilities.maxTextureSize,M?4096:8192);if(Y.width>H){let E=Y;Y=await createImageBitmap(E,{resizeWidth:H,resizeHeight:Math.round(E.height*H/E.width),resizeQuality:"high"}),E.close()}let q=sr(new Wt(Y));if(q.flipY=!1,q.wrapS=Cn,q.minFilter=_i,q.anisotropy=4,q.generateMipmaps=!0,q.needsUpdate=!0,U.initTexture(q),a.pano.value.dispose(),a.pano.value=q,a.vetri.value.dispose(),Z){let E=sr(new Wt(Z));E.flipY=!1,E.wrapS=Cn,E.minFilter=_i,E.anisotropy=4,E.needsUpdate=!0,a.vetri.value=E,U.initTexture(E)}else a.vetri.value=i();let j=new Float32Array(1024*4);for(let E=0;E<1024;E++)j[E*4]=ce[E*3],j[E*4+1]=ce[E*3+1],j[E*4+2]=ce[E*3+2],j[E*4+3]=1;for(let E=0;E<16;E++)for(let L=0;L<128;L++){let R=E*128+L,F=(31-E)*128+L,T=j[R];j[R]=j[F],j[F]=T}let re=new Uint16Array(j.length);for(let E=0;E<j.length;E++)re[E]=po.toHalfFloat(Math.min(60,j[E]));let A=new kn(re,32,32,vn,ni);if(A.minFilter=A.magFilter=Rn,A.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=A,a.paint.value.dispose(),a.paint.value=sr(y(ne)),U.initTexture(a.paint.value),a.mare.value=ne.mare||0,u.visible=!!ne.bandiere,ne.bandiere){h.attributes.posto.array.set(ne.bandiere.flat().slice(0,80)),h.attributes.posto.needsUpdate=!0,h.instanceCount=Math.min(20,ne.bandiere.length);let E=0;for(let L=0;L<1024;L++)E+=ce[L*3+1];l.luce.value=E/1024,d||(d=sr(new Wt(await N("./bandiere.webp?v=49").then(L=>L.blob()).then(L=>createImageBitmap(L,{colorSpaceConversion:"none"})))),d.flipY=!1,d.anisotropy=4,d.minFilter=_i,d.needsUpdate=!0,l.map.value=d,U.initTexture(d))}a.half_.value.set(ne.FX,ne.FZ),a.wood.value=ne.floor==="wood"?1:0,a.sand.value=ne.floor==="sand"?1:0,a.cieloq.value=ne.cieloq??.3,ne.sole?an.sole.value.set(...ne.sole,1):an.sole.value.set(0,1,0,0),a.span.value=ne.span,a.vmax.value=ne.vmax,a.lo.value.fromArray(ne.box),a.hi.value.fromArray(ne.box,3),m.scale.set(2*ne.FX,2*ne.FZ,1);let S=ee/iv;return v.forEach((E,L)=>{let R=S+1,F=new Float32Array(R*(oe+1)*3),T=new Float32Array(R*(oe+1)*2),V=new Uint16Array(S*oe*6),X=0,ue=0,G=0;for(let I=0;I<=oe;I++)for(let B=0;B<R;B++){let $=(L*S+B)/ee,K=I/oe,se=(.5-K*ne.vmax)*Math.PI,fe=($-.5)*2*Math.PI,xe=ae[I*ee+(L*S+B)%ee]/900,_e=Math.cos(se);F[X++]=Math.sin(fe)*_e*xe,F[X++]=uf+Math.sin(se)*xe,F[X++]=-Math.cos(fe)*_e*xe,T[ue++]=$,T[ue++]=K}for(let I=0;I<oe;I++)for(let B=0;B<S;B++){let $=I*R+B;V[G++]=$,V[G++]=$+R,V[G++]=$+1,V[G++]=$+1,V[G++]=$+R,V[G++]=$+R+1}E.geometry.dispose();let w=new lt;w.setAttribute("position",new tt(F,3)),w.setAttribute("uv",new tt(T,2)),w.setIndex(new tt(V,1)),w.computeBoundingSphere(),E.geometry=w}),x=P,C.c=ne,ne},sole(b,U){for(let _ of["shaft","shaftB","sunD"])a[_].value.copy(b[_].value);a.macchia.value=U},set zone(b){a.zone.value=b}};return C}var L_=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Gn=1/450,ov=null,lv=null,cv={value:32767/450},Hi=-3.75,Ao=1,Zl=1.68,P_=.62,df=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function hv(n,e,t){let i=new gn;i.visible=!1,n.add(i);let a={mats:{value:(()=>{let H=new kn(new Float32Array(768),64,3,vn,ti);return H.needsUpdate=!0,H})()},pano:e,...t,vmax:{value:.625},half_:{value:new Me(9,15)},cieloq:{value:.3},...Qr,...an,qs:cv},s={map:{value:new kn(new Uint8Array([200,200,200,255]),1,1)}};s.map.value.needsUpdate=!0;let o=new Kt({uniforms:a,side:kt,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*qs,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${df}${fs}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB)*orScena;float d=length(cameraPosition-vW),k=vM.z;int cl=int(vK+.5);if(cl==8){vec3 q=sabbia(vW.xz);vec3 M=normalize(N+vec3(-q.x,0.,-q.y));float w=max(.15,sole.y);E*=mix(max(0.,dot(M,sole.xyz))/w*smoothstep(-.05,.14,dot(M,sole.xyz)),1.+.3*q.z,cieloq);N=M;}else if(cl==10){float f=exp(-d*.07),a=v3(vec3(vW.x*38.,0.,vW.z*38.)),b=v3(vec3(vW.x*95.,3.,vW.z*95.)),g=v3(vec3(vW.x*.9,5.,vW.z*.9));E*=mix(1.,.62+.76*mix(a,b,.5),f)*(.90+.20*g)*(1.+.05*sin(vW.z*3.7));}else if(cl==9){float f=exp(-d*.05),a=v3(vW*vec3(26.,19.,26.)),b=v3(vW*vec3(61.,47.,61.)+7.),g=v3(vW*3.1);float l=smoothstep(.22,.78,mix(.5,a*.6+b*.4,f));E*=mix(.28,1.5,l)*(.72+.56*g);}else if(relief>.0&&cl<11)E*=rilievo(vW,N,cl,d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));if(cl==11)c=vec3(.02);
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);
    // il raggio parte da dove si trova la superficie e incontra pareti e pavimento della sala, non un centro immaginario
    vec3 t3=(mix(lo,hi,step(0.,r))-vW)/(r+sign(r+1e-9)*1e-6);float tr=max(.05,min(abs(t3.x),min(abs(t3.y),abs(t3.z))));vec3 H=vW+r*tr,rd=normalize(H-vec3(0.,1.72,0.));vec2 uv=vec2(atan(rd.x,-rd.z)/6.28318+.5,(.5-asin(clamp(rd.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,min(uv.y,.98)),3.).r)*orScena;
    if(vM.y>.3&&r.y<0.){vec2 h=vec2(H.x,H.z+3.75);float sf=.12+1.1*ro,d=smoothstep(sf,-sf,abs(h.x)-half_.x)*smoothstep(sf,-sf,abs(h.y)-half_.y)*smoothstep(1.2,.0,H.y);
     if(d>0.){vec3 p=textureLod(paint,clamp(h/(2.*half_)+.5,.01,.99),2.+3.*ro).rgb*1.2*texture2D(irr,clamp(vec2(h.x,-h.y)/span+.5,0.,1.)).rgb*orScena;S=mix(S,p,d);}}
    S*=mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),l=new Kt({uniforms:s,side:kt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),c=new Kt({uniforms:an,side:kt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${fs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*orScena*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),h={map:{value:s.map.value},orCielo:an.orCielo},u=new Kt({uniforms:h,side:vi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${df} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),d={map:h.map,ora:{value:0},sole:an.sole,orCielo:an.orCielo,orMare:an.orMare,orSole:an.orSole},p=new Kt({uniforms:d,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${df}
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
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),m=()=>{let H=[28.4,31,35,42,55,80,130,260,600,1500,4e3],q=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],j=[],re=[];for(let E of H)for(let L of q)j.push(E,-.3,L);for(let E=0;E<H.length-1;E++)for(let L=0;L<q.length-1;L++){let R=E*q.length+L,F=R+q.length;re.push(R,R+1,F,F,R+1,F+1)}let A=new lt;A.setAttribute("position",new ke(j,3)),A.setIndex(re);let S=new Ze(A,p);return S.frustumCulled=!1,S.renderOrder=2,S},v=H=>{let q=new Ze(new Vi(1,32,20),H);return q.frustumCulled=!1,q.renderOrder=-5,q},f=(H,q)=>{let j=new lt;j.setAttribute("position",new ke([0,0,-5,.1,0,-5,0,.1,-5],3)),j.setAttribute("uv",new ke([0,0,0,0,0,0],2));for(let re of["la","lb"])j.setAttribute(re,new ke([0,0,0,0,0,0,0,0,0],3));return j.setAttribute("mi",new ke([0,0,0],1)),q&&j.setAttribute("tint",new ki(new Float32Array(3),3)),q?new nr(j,H,1):new Ze(j,H)},g=[f(o),f(l),f(c,1),v(u),f(p)];i.add(...g);let y=null,x=null,M=null,C=9,b=15,U=null,_=null,P=(H,q)=>(Math.floor(H/Ao)+200)*1e3+Math.floor(q/Ao)+400,N=[new D,new D,new D],k=new tr(...N),W=new jr,Z=new D,Q=H=>{for(let q=0;q<3;q++){let j=_[H*3+q]*3;N[q].set(U[j]*Gn,U[j+1]*Gn,U[j+2]*Gn)}},ne=!1,ee=(H,q)=>{if(q<-20||q>4||H<6.95)return 0;for(let j=3;j>=0;j--)if(H>10.45-.45-(3-j)*.9)return .42*(j+1);return H>7.3?.42:0};function oe(H,q,j,re=P_){if(ne)return ee(H,q);let A=Math.abs(H)<C&&Math.abs(q-Hi)<b&&j+re>=0?0:-1e9,S=y.get(P(H,q));if(S)for(let E of S){Q(E);let[L,R,F]=N,T=(R.z-F.z)*(L.x-F.x)+(F.x-R.x)*(L.z-F.z);if(Math.abs(T)<1e-6)continue;let V=((R.z-F.z)*(H-F.x)+(F.x-R.x)*(q-F.z))/T,X=((F.z-L.z)*(H-F.x)+(L.x-F.x)*(q-F.z))/T;if(V<-.002||X<-.002||V+X>1.002)continue;let ue=V*L.y+X*R.y+(1-V-X)*F.y;ue<=j+re&&ue>A&&(A=ue)}return A}function le(H,q,j,re,A){if(ne)return Math.abs(j)>10.55||re<-21.4||re>10.6?!0:re>-20.2&&re<4.2&&H<7.42!=j<7.42||H>7.42&&(re<-19.8||re>3.8);let S=Math.hypot(j-H,re-q);if(S<1e-6)return!1;let E=(j-H)/S,L=(re-q)/S,R=S+.28,F=new Set;for(let T of[0,.5,1])for(let V of[-.2,.2]){let X=y.get(P(H+E*R*T-L*V,q+L*R*T+E*V));if(X)for(let ue of X)F.add(ue)}for(let T of F){Q(T);for(let V of[.7,1.15,1.6]){W.origin.set(H,A+V,q),W.direction.set(E,0,L);let X=W.intersectTriangle(N[0],N[1],N[2],!1,Z);if(X&&X.distanceTo(W.origin)<R)return!0}}return!1}let ae=new D,ce={group:i,get parts(){return g},pos:ae,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(ne)return ae.y<.1?"campo":"pietra";if(Math.abs(ae.x)<C&&Math.abs(ae.z-Hi)<b&&Math.abs(ae.y)<.05)return"campo";let H=-1e9,q=null;for(let A of y.get(P(ae.x,ae.z))||[]){Q(A);let[S,E,L]=N,R=(E.z-L.z)*(S.x-L.x)+(L.x-E.x)*(S.z-L.z);if(Math.abs(R)<1e-6)continue;let F=((E.z-L.z)*(ae.x-L.x)+(L.x-E.x)*(ae.z-L.z))/R,T=((L.z-S.z)*(ae.x-L.x)+(S.x-L.x)*(ae.z-L.z))/R;if(F<-.002||T<-.002||F+T>1.002)continue;let V=F*S.y+T*E.y+(1-F-T)*L.y;V<=ae.y+.05&&V>H&&(H=V,q=lv[ov[_[A*3]]])}if(!q)return"pietra";let j=q.t||0,re=q.c;return j===8?"sabbia":j===9||j===10?"erba":j===6?"tappeto":j===3?"legno":j===4?"metallo":j<=2&&re[0]>.2&&re[0]>2.6*re[1]?"terra":"pietra"},gym(){ne=!0,i.visible=!1,ce.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(H){if(!(!M||M===H)){for(let q of g)i.remove(q),q.geometry.dispose(),q.dispose?.();g=[],s.map.value.dispose(),h.map.value.dispose(),y=x=U=_=null,M=null,ce.spots=[]}},async load(H,q,j=""){let re=H+j;if(ne=!1,M===re)return;let[A,S]=await Promise.all([fetch(`./venues/${re}_v.bin.gz?v=49`).then(L_),fetch(`./venues/${re}_c.webp?v=49`).then(B=>{if(!B.ok)throw new Error(re);return B.blob()}).then(B=>createImageBitmap(B))]),E=new DataView(A).getUint32(0,!0),L=JSON.parse(new TextDecoder().decode(new Uint8Array(A,4,E))),R=4+E,F=(B,$)=>{let K=new B(A,R,$);return R+=K.byteLength,R+=(4-R%4)%4,K};Gn=1/(L.q||450),cv.value=32767*Gn,_=F(Uint32Array,L.nf*3),U=F(Int16Array,L.nv*3);let T=F(Uint8Array,L.nv*3),V=F(Uint8Array,L.nv*3),X=F(Uint8Array,L.nv);ov=X,lv=L.mats;let ue=new Float32Array(768);L.mats.forEach((B,$)=>{ue.set([...B.c,B.a],$*4),ue.set([B.r,B.m,B.n,Math.min(14,B.e)],(64+$)*4),ue.set([...B.ec,B.t||0],(128+$)*4)}),a.mats.value.image.data.set(ue),a.mats.value.needsUpdate=!0;for(let B of g)i.remove(B),B.geometry.dispose(),B.dispose?.();g=[];let G=14,w=new Map;for(let B=0;B<L.nf;B++){let $=_[B*3]*3,K=(Math.floor(U[$]*Gn/G)+9)*100+Math.floor((U[$+2]*Gn-Hi)/G)+9,se=w.get(K);se||w.set(K,se=[]),se.push(_[B*3],_[B*3+1],_[B*3+2])}let I={position:new tt(U,3,!0),la:new tt(T,3,!0),lb:new tt(V,3,!0),mi:new tt(X,1)};for(let B of w.values()){let $=new lt;for(let fe in I)$.setAttribute(fe,I[fe]);$.setIndex(new tt(new Uint32Array(B),1));let K=new mi;for(let fe of B)K.expandByPoint(N[0].set(U[fe*3]*Gn,U[fe*3+1]*Gn,U[fe*3+2]*Gn));$.boundingSphere=K.getBoundingSphere(new Bn);let se=new Ze($,o);g.push(se)}if(L.cards.length){let B=[],$=[],K=[],se=[];L.cards.forEach((he,Ae)=>{B.push(...he.p);let[Fe,He,Re,Ne]=he.u,ze=8e-4;$.push(Fe+ze,He+Ne-ze,Fe+Re-ze,He+Ne-ze,Fe+Re-ze,He+ze,Fe+ze,He+ze);for(let Et=0;Et<4;Et++)K.push(...he.l);let dt=Ae*4;se.push(dt,dt+1,dt+2,dt,dt+2,dt+3)});let fe=new lt;fe.setAttribute("position",new ke(B,3)),fe.setAttribute("uv",new ke($,2)),fe.setAttribute("la",new ke(K,3)),fe.setIndex(se);let xe=sr(new Wt(S));xe.flipY=!1,xe.colorSpace=un,xe.anisotropy=8,xe.needsUpdate=!0,s.map.value.dispose(),s.map.value=xe;let _e=new Ze(fe,l);_e.frustumCulled=!1,g.push(_e)}if(H==="cervia"&&g.push(m()),L.sky){let B=await fetch(`./venues/${re}_s.webp?v=49`).then(K=>{if(!K.ok)throw new Error(re);return K.blob()}).then(K=>createImageBitmap(K,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),$=sr(new Wt(B));$.flipY=!1,$.wrapS=Cn,$.minFilter=$.magFilter=Rn,$.generateMipmaps=!1,$.needsUpdate=!0,h.map.value.dispose(),h.map.value=$,q.initTexture($),g.push(v(u))}if(x=null,L.ni){let B=F(Int16Array,L.ni*3),$=F(Uint16Array,L.ni),K=F(Uint8Array,L.ni*3),se=F(Uint8Array,L.ni),fe=new Map,xe=new Ue;if(L.ni>2e3&&!L.sky){x=new Map;for(let _e=0;_e<L.ni;_e++){let he=P(B[_e*3]*Gn,B[_e*3+2]*Gn),Ae=x.get(he);Ae||x.set(he,Ae=[]),Ae.push(B[_e*3+1]*Gn)}}for(let _e=0;_e<L.ni;_e++){let he=se[_e]+":"+Math.floor(B[_e*3]*Gn/G)+":"+Math.floor(B[_e*3+2]*Gn/G),Ae=fe.get(he);Ae||fe.set(he,Ae=[]),Ae.push(_e)}for(let _e of fe.values()){let he=L.pro[se[_e[0]]],Ae=new lt;Ae.setAttribute("position",new ke(he.v.flat(),3)),Ae.setIndex(he.f.flat());let Fe=new nr(Ae,c,_e.length),He=new Float32Array(_e.length*3),Re=Ne=>{let ze=(Ne/255)**2;return ze/Math.max(.0045,1-ze)};_e.forEach((Ne,ze)=>{xe.makeRotationY($[Ne]/1e4-Math.PI).setPosition(B[Ne*3]*Gn,B[Ne*3+1]*Gn,B[Ne*3+2]*Gn),Fe.setMatrixAt(ze,xe);for(let dt=0;dt<3;dt++)He[ze*3+dt]=Re(K[Ne*3+dt])*he.mat.c[dt]}),Ae.setAttribute("tint",new ki(He,3)),Fe.computeBoundingSphere(),g.push(Fe)}}i.add(...g),y=new Map;for(let B=0;B<L.nf;B++){Q(B);let $=Math.min(N[0].x,N[1].x,N[2].x),K=Math.max(N[0].x,N[1].x,N[2].x),se=Math.min(N[0].z,N[1].z,N[2].z),fe=Math.max(N[0].z,N[1].z,N[2].z);if(!(Math.min(N[0].y,N[1].y,N[2].y)>24))for(let xe=Math.floor($/Ao);xe<=Math.floor(K/Ao);xe++)for(let _e=Math.floor(se/Ao);_e<=Math.floor(fe/Ao);_e++){let he=(xe+200)*1e3+_e+400,Ae=y.get(he);Ae||y.set(he,Ae=[]),Ae.push(B)}}M=re},place(H){C=H.FX-.25,b=H.FZ-.25,a.half_.value.set(H.FX,H.FZ),a.vmax.value=H.vmax,a.cieloq.value=H.cieloq??.3;let q=(T,V,X)=>{let ue=0;for(let[G,w]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])oe(T+G,V+w,X)>X-.8&&ue++;return ue>=3},j=(T,V,X)=>{let ue=1e9,G=y.get(P(T,V));if(G)for(let w of G){Q(w);let[I,B,$]=N,K=(B.z-$.z)*(I.x-$.x)+($.x-B.x)*(I.z-$.z);if(Math.abs(K)<1e-6)continue;let se=((B.z-$.z)*(T-$.x)+($.x-B.x)*(V-$.z))/K,fe=(($.z-I.z)*(T-$.x)+(I.x-$.x)*(V-$.z))/K;if(se<0||fe<0||se+fe>1)continue;let xe=se*I.y+fe*B.y+(1-se-fe)*$.y;xe>X&&xe<ue&&(ue=xe)}return ue},re=new D,A=new D,S=(T,V,X,ue,G,w)=>{re.set(T,V,X),A.set(ue-T,G-V,w-X);let I=A.length();A.divideScalar(I);let B=new Set;for(let $=0;$<I;$+=.45){let K=y.get(P(T+A.x*$,X+A.z*$));if(K)for(let se of K){if(B.has(se))continue;B.add(se),Q(se),W.origin.copy(re),W.direction.copy(A);let fe=W.intersectTriangle(N[0],N[1],N[2],!1,Z);if(fe&&fe.distanceTo(re)<I-.3)return!1}}return!0},E=[];for(let T=0;T<48;T++){let V=T/48*6.2832,X=Math.sin(V),ue=Math.cos(V);for(let G=5;G<66;G+=.4){let w=X*G,I=Hi+ue*G;if(Math.abs(w)<C+.8&&Math.abs(I-Hi)<b+.8)continue;let B=oe(w,I,30,0);for(let $=0;$<8&&B>-1;$++){if(B<(H.vista?.[1]??20)&&(!H.vista||Math.abs(w)<H.vista[0]&&Math.abs(I-Hi)<H.vista[2])&&(!x||[0,1,-1].some(K=>[0,1,-1].some(se=>x.get(P(w+K,I+se))?.some(fe=>Math.abs(fe-B)<.75))))&&j(w,I,B+.25)>B+2&&q(w,I,B)&&S(w,B+Zl,I,0,1.2,Hi)&&S(w,B+Zl,I,2.5,1.2,Hi+5)&&S(w,B+Zl,I,-2.5,1.2,Hi-5)){E.push({p:[w,B,I],w:V,r:G});break}B=oe(w,I,B-.9,0)}}}let L=T=>Math.abs(Math.sin(T.w)),R=(T,V)=>{let X=E.filter(ue=>ue.p[1]>.9&&!F.some(G=>Math.hypot(G.p[0]-ue.p[0],G.p[2]-ue.p[2])<4)).sort((ue,G)=>V(G)-V(ue));X.length&&F.push({name:T,p:X[0].p})},F=[{name:"Campo",p:[0,0,Hi+6]}];R("Tribuna",T=>L(T)*8-Math.abs(T.p[1]-3.2)),R("In alto",T=>T.p[1]+L(T)*1.5-Math.abs(T.p[2]-Hi)*.12),R("Curva",T=>-L(T)*8+Math.min(T.p[1],6)*.4),R("Di fronte",T=>T.p[0]*-Math.sign(F[1]?.p[0]||1)*.3-Math.abs(T.p[1]-4)),ce.spots=F,ce.count=E.length},go(H){let q=ce.spots[H];if(!q)return;ae.set(q.p[0],q.p[1],q.p[2]);let j=-ae.x,re=Hi-ae.z;ce.yaw=H?Math.atan2(-j,-re):0,ce.pitch=H?-Math.atan2(ae.y+Zl-.5,Math.hypot(j,re))*.75:.06,Y=ae.y},update(H,q,j,re){d.ora.value=(d.ora.value+H)%3600;let A=Math.hypot(q,j),S=(re?5.2:2.7)*Math.min(1,A),E=0;if(A>.05){let L=Math.sin(ce.yaw),R=Math.cos(ce.yaw),F=(q*R-j*L)/A,T=(-q*L-j*R)/A,V=S*H;for(let[X,ue]of[[F,T],[F,0],[0,T]]){let G=ae.x+X*V,w=ae.z+ue*V;if(Math.hypot(X,ue)<.05||le(ae.x,ae.z,G,w,ae.y))continue;let I=oe(G,w,ae.y);if(!(I<ae.y-.75)){ae.set(G,I,w),E=V*Math.hypot(X,ue);break}}}return Y+=(ae.y-Y)*(1-Math.exp(-H*11)),ce.bob+=E,E},eye(H){return H.set(ae.x,Y+Zl+Math.sin(ce.bob*4.6)*.012,ae.z)}},Y=0;return ce}var pv=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],I_=Object.fromEntries(pv.map(n=>[n,fetch(`./snd/${n}.wav?v=49`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Te=null,bi,ec,Co,fv={},Jl=0,Kl=null,Su=null,mv=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function gv(n){let e=Te.sampleRate,t=n?mv(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Te.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[l,c,h,u,d]=n,p=2*(c-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),C=0;for(let b=0;b<M&&y+b<i;b++)C+=(Math.random()*2-1-C)*Math.max(.12,.6-v*.004),s[y+b]+=C*x*(1-b/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var yi=null,Ro=null,tc=!0,gf=.8,Da=null,Lo=null,Po=!1;var wu=!1,Ql=()=>tc&&wu&&!Po&&!yi?.1:0,bu=(n,e=.1)=>{Co?.gain.setTargetAtTime(n,Te.currentTime,e);let t=tc&&wu&&!Po&&yi;Ro?.brezza.gain.setTargetAtTime(t?yi==="mare"?.03:.045:0,Te.currentTime,e),Ro?.mare.gain.setTargetAtTime(t&&yi==="mare"?.58:0,Te.currentTime,e),Ro?.cicale.gain.setTargetAtTime(t&&yi==="brezza"?1:0,Te.currentTime,e)};function vv(){let n=Te.sampleRate*9,e=Te.createBuffer(2,n,Te.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,c[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;c[u]=c[u]*d+c[n-4e3+u]*(1-d)}}let t=(l,c)=>{let h=Te.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Te.sampleRate,h.playbackRate.value=l,h.start(0,Math.random()*6),h},i=(l,c,h)=>{let u=Te.createOscillator(),d=Te.createGain();u.frequency.value=c,d.gain.value=h,u.connect(d).connect(l),u.start()},r=Te.createGain(),a=Te.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Da);let s=Te.createGain();s.gain.value=0,s.connect(Da),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([l,c,h,u])=>{let d=Te.createGain(),p=Te.createBiquadFilter(),m=Te.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let U=0;U<v;U++){let _=U/(v-1),P=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[U]=c*Math.max(0,P)+.004,g[U]=h*(.55+.9*P)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(l*Te.sampleRate),x=Te.createBuffer(1,y,Te.sampleRate),M=x.getChannelData(0),C=0;for(let U=0;U<y;U++){let _=U/y*(v-1),P=Math.min(v-2,_|0),N=f[P]+(f[P+1]-f[P])*(_-P),k=Math.min(.6,g[P]/Te.sampleRate*6.28);C+=(Math.random()*2-1-C)*k,M[U]=C*N*3.2}let b=Te.createBufferSource();b.buffer=x,b.loop=!0,d.gain.value=1,p.frequency.value=5200,b.connect(p).connect(d).connect(m).connect(s),b.start(0,Math.random()*l)});{let c=Math.ceil(6.7*Te.sampleRate),h=Te.createBuffer(1,c,Te.sampleRate),u=h.getChannelData(0),d=Te.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<c;y++)f--<=0&&(f=Math.round(Te.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(c-y)/3e3);let g=Te.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Te.createGain();return o.gain.value=0,o.connect(Da),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([l,c,h,u])=>{let d=Math.ceil(l*Te.sampleRate),p=Te.createBuffer(1,d,Te.sampleRate),m=p.getChannelData(0),v=0;for(let M=0;M<d;M++){let C=M/Te.sampleRate,b=M/d,U=Math.sin(Math.PI*Math.min(1,b*1.25))**.6*(b<.8?1:0);v+=h*(1+.03*Math.sin(C*2.1))/Te.sampleRate;let _=v%1;m[M]=(Math.random()*2-1)*Math.exp(-_*4.2)*U*(.8+.2*Math.sin(C*5.3))}let f=Te.createBufferSource(),g=Te.createBiquadFilter(),y=Te.createGain(),x=Te.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=c,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*l)}),{brezza:r,mare:s,cicale:o}}var Lt={get on(){return tc},set on(n){tc=n,bu(Ql())},set sand(n){yi=n||null,!(!Te||!bi)&&(yi&&!Ro&&(Ro=vv()),yi&&Tu(["sabbia"]),bu(Ql()))},get sand(){return yi},get room(){return Co?Co.gain.value:null},get state(){return Te?.state},set live(n){wu=n,Te&&(n&&Te.resume().catch(()=>{}),bu(Ql(),n?.4:.18))},sleep(){Te?.suspend()},get vol(){return gf},set vol(n){gf=n,Da?.gain.setTargetAtTime(n/.8,Te.currentTime,.03)},set space(n){Kl=n,Jl=n?n[4]?n[5]??.7:.5:0,!(!Te||!Lo)&&(Su.buffer=gv(n),Po||Lo.gain.setTargetAtTime(Jl,Te.currentTime,.1))},get space(){return Kl&&{size:Kl,rt:mv(Kl)}},set zone(n){Po!==n&&(Po=n,!(!Te||!bi)&&(bu(Ql(),n?.5:.25),Lo.gain.setTargetAtTime(n?Math.max(.55,Jl*1.35):Jl,Te.currentTime,.2)))}},D_=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Te?wu&&Te.state!=="running"&&Te.resume().catch(()=>{}):Io()},{capture:!0,passive:!0});function Io(){D_();try{Te=Te||new AudioContext,Te.resume().catch(()=>{})}catch{return}if(bi)return;let n=Te.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Da=Te.createGain(),Da.gain.value=gf/.8,n.connect(Da).connect(Te.destination),bi=Te.createGain(),bi.connect(n),ec=Te.createBuffer(1,Te.sampleRate,Te.sampleRate);let e=ec.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Su=Te.createConvolver(),Su.buffer=gv(Kl),Lo=Te.createGain(),Lo.gain.value=Po?.55:Jl,bi.connect(Lo).connect(Su).connect(n),yi&&(Ro=vv(),Tu(["sabbia"]));for(let t of pv)I_[t].then(i=>i&&Te.decodeAudioData(i.slice(0))).then(i=>{if(i&&(fv[t]=i,t==="room")){let r=Te.createBufferSource();Co=Te.createGain(),Co.gain.value=Ql(),r.buffer=i,r.loop=!0,r.connect(Co).connect(Da),r.start()}}).catch(()=>{})}var Rr=()=>Te&&bi&&tc,yv={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},xv={},pf=new Set,uv=null;function Tu(n){if(Te){for(let e of n)if(!pf.has(e)){pf.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=49`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Te.decodeAudioData(i)).then(i=>(xv[e]??=[]).push(i)).catch(()=>pf.delete(e))}}}function U_(n,e){let t=n==="tappeto",i=t?"pietra":n,r=xv[i];if(!r?.length){Tu([i]);return}let a=r[Math.random()*r.length|0];a===uv&&(a=r[(r.indexOf(a)+1)%r.length]),uv=a;let s=Te.createBufferSource(),o=Te.createGain(),l=Te.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*yv[i]*(.85+Math.random()*.3)*(t?.7:1),l.pan.value=(Math.random()-.5)*.44;let c=s.connect(o);if(t){let h=Te.createBiquadFilter();h.type="lowpass",h.frequency.value=900,c=c.connect(h)}c.connect(l).connect(bi),s.start()}var ff={},F_=n=>{let e=fv[n];if(!e||!yi)return e;if(ff[n])return ff[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let c=0;c+r<Math.min(i.length,t*.3);c+=r){let h=0;for(let u=0;u<r;u++)h+=i[c+u]*i[c+u];h>s&&(s=h,a=c)}let o=Math.min(i.length,a+Math.round(t*.42)),l=Te.createBuffer(e.numberOfChannels,o,t);for(let c=0;c<e.numberOfChannels;c++){let h=e.getChannelData(c),u=l.getChannelData(c),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return ff[n]=l};function N_(n,e,t,i){let r=Te.currentTime,a=Te.createBufferSource(),s=Te.createBiquadFilter(),o=Te.createBiquadFilter(),l=Te.createGain(),c=Te.createStereoPanner();a.buffer=ec,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,c.pan.value=i,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)l.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(l).connect(c).connect(bi),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function gs(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=F_(n);if(!s)return!1;let o=Te.createBufferSource(),l=Te.createGain(),c=Te.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Te.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(bi),o.start(),!0}function Eo(n,e,t,i){let r=Te.currentTime,a=Te.createOscillator(),s=Te.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(bi),a.start(r),a.stop(r+i+.05)}function mf(n,e,t,i){let r=Te.currentTime,a=Te.createBufferSource(),s=Te.createBiquadFilter(),o=Te.createGain();a.buffer=ec,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(bi),a.start(r),a.stop(r+i+.1)}function dv(n){let e=Te.currentTime,t=Te.createBufferSource(),i=Te.createBiquadFilter(),r=Te.createGain();t.buffer=ec,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(bi),t.start(e),t.stop(e+.5)}var Gt={hit(n,e,t){if(!Rr())return;if(!t){gs(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(yi?.86:1),{cut:yi?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)gs("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&gs(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&gs(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Eo(120,38,.42*h*h,.12+.16*h):n==="dig"&&Eo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&dv((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Rr()&&yi){Eo(90,42,.34*n,.1),N_(.2*n,1500,.16,0);return}Rr()&&gs("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Rr()){if(yi&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){U_(t,n*(e?1:.34));return}Eo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&gs("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Tu(Object.keys(yv))},note(n,e=.07){if(!Rr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Te.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Te.createOscillator(),h=Te.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(bi),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Rr()&&(Eo(62,40,.3,.16),setTimeout(()=>Rr()&&Eo(54,38,.2,.16),190))},net(n){Rr()&&(mf(1400,380,.3*n,.05),dv(.26*n),gs("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Rr()&&mf(500,1200,.12,.12)},rush(n){Rr()&&mf(260,1500,.17,n)}};var Si={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Do=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],z_={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},_v={A:"Attacco",E:"Alzata",D:"Difesa"},yf=6,qt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${_v[n]} positiva al ${e}% (min. ${t})`,v:i=>Ua(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Ua(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Ua(t,"A")>=e?Sv(t,"A"):0,n})},hn=[{name:"Under 17",goals:[qt.rally(6),qt.att(3),qt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[qt.rally(12),qt.shot("roll",2,"roll shot"),qt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[qt.rally(15),qt.shot("topspin",3,"topspin"),qt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[qt.shot("cut",3,"diagonali strette"),qt.combo("Cambio di ritmo",2),qt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[qt.zone(1),qt.combo("Repertorio completo",1),qt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[qt.hard(5,48),qt.combo("Giro perfetto",3),qt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[qt.zone(12),qt.eff(60,10),qt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[qt.combo("Contrattacco",5),qt.rally(50),qt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[qt.zone(24),qt.hard(10,56),qt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Mv=n=>n/(hn.length-1);function bv(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Ua=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Sv=(n,e)=>{let t=Ua(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},vf=()=>({"#":0,"+":0,"-":0,"=":0}),Eu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Do[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:vf(),E:vf(),D:vf()},prev:null}),nc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function wv(n,e){let t=nc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=z_[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Si[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Si[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=yf&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=nc(n),i}function Tv(n){n.kills++;let e=nc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Av(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Ev(n){let e=["A","E","D"].reduce((c,h)=>c+Ua(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:_v[c],n:Ua(n,c),h:n.tot[c]["#"],pos:Ua(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Ua(n,c)):0,err:n.tot[c]["="],eff:Sv(n,c)}))}}var xf=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Au=n=>n>=100?3:n>=30?2:n>=8?1:0,Cv=[8,30,100],Rv="vp-carriera",B_=()=>({cat:0,sel:0,goals:hn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Lv(){let n=B_();try{let e=JSON.parse(localStorage.getItem(Rv)||"null");e?n={...n,...e,goals:hn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function ta(n){try{localStorage.setItem(Rv,JSON.stringify(n))}catch{}}function Pv(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};hn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Au(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Au(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<hn.length-1&&(n.cat++,n.sel=n.cat,t.promo=hn[n.cat].name),ta(n),t}var Yn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var O_="MIA!";var _f="sites.smartlabdesign.it/mia",ie=n=>document.getElementById(n),Ri=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),vs=(n,e,t)=>Math.max(e,Math.min(t,n)),ys={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Iv={"#":"g","+":"p","-":"m","=":"e"},Fa=matchMedia("(pointer:coarse)").matches,Dv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',k_={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},V_=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Uv=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],xs=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&V_.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),Fv=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),G_=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function Nv({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=ie("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",M=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};M(),addEventListener("resize",M);function C(O,te,ge,pe,be=0){u.strokeStyle=ge;for(let[Ce,we]of be?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=pe*(Ce===1?1:we*be),u.lineWidth=te*Ce,u.beginPath(),u.arc(0,0,O,0,6.2832),u.stroke();u.globalAlpha=1}let b=0;function U(O,te){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let ge=!1,pe=f*.5;if(O){ge=!0,h.style.transform=`translate(${O.x-f*2}px,${O.y-f*2}px)`,u.translate(f*2,f*2);let be=O.left,Ce=Math.abs(be)<=O.win,we=Ce?1:be>0?vs(1-(be-O.win)/.34,0,1)**1.6*.75:0,We=!Ce&&be<0,It=(zt,Bt,Xn)=>Math.round(zt+(Bt-zt)*Xn),ct=We?ys["-"]:`rgb(${It(255,61,we)},255,${It(255,160,we)})`,nn=1+Math.max(0,be)*2.2-(be<0?Math.min(.12,-be):0);if(Ce){let zt=1-Math.abs(be)/O.win*.45,Bt=u.createRadialGradient(0,0,0,0,0,pe*1.7);Bt.addColorStop(0,"rgba(61,255,160,0)"),Bt.addColorStop(.4,`rgba(61,255,160,${.05*zt})`),Bt.addColorStop(.6,`rgba(61,255,160,${.38*zt})`),Bt.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=Bt,u.beginPath(),u.arc(0,0,pe*1.7,0,6.2832),u.fill()}C(pe,Ce?5:2,Ce?ys["#"]:"#fff",Ce?1:.62,Ce?1:.35),u.strokeStyle=Ce?ys["#"]:"#fff",u.lineWidth=Ce?6:3,u.lineCap="round";let Ht=Ce?pe*1.17:pe*1.3-pe*.1*we;u.globalAlpha=Ce?1:.35+.5*we;for(let zt=0;zt<4;zt++){let Bt=zt*1.5708+.7854;u.beginPath(),u.arc(0,0,Ht,Bt-.2,Bt+.2),u.stroke()}u.globalAlpha=1,(nn>1.01||We)&&C(pe*nn,2.5+4*we,ct,vs((.8-be)*5,0,1),.5+.5*we),Ce&&(ge="go")}if(g){g.t+=te;let be=g.t/.42;be>=1?g=null:O||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),ge=!0,C(pe*(1+.75*(1-(1-be)**3)),7*(1-be)+1,g.c,(1-be)**1.5,g.g))}h.style.opacity=ge?1:0,b+=((ge==="go"?1:0)-b)*(1-Math.exp(-te*(ge==="go"?40:7))),ie("edge").style.opacity=b*.85,document.body.classList.toggle("now",ge==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-te*11)),Math.abs(v-m)<3&&(m=v),ie("pts").textContent=Ri(m)),y>0&&!oe&&(y-=te)<=0&&ie("judge").classList.remove("on")}let _=(O,te)=>{O.classList.remove(te),O.offsetWidth,O.classList.add(te)};function P(){let O=nc(p);ie("mult").textContent="\xD7"+O,ie("mult").className=O>1?"up":"",ie("rally").textContent=p.rally,ie("left").innerHTML=[0,1,2].map(be=>`<i class="${be<p.balls?"":"off"}">${Dv}</i>`).join(""),ie("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),ie("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/yf));let te=hn[p.cat].goals,ge=te.findIndex((be,Ce)=>!n.goals[p.cat][Ce]&&be.v(p)<be.n),pe=te[ge];ie("goal").hidden=!pe,pe&&(ie("gname").textContent=pe.t,ie("gbar").style.transform=`scaleX(${vs(pe.v(p)/pe.n,0,1)})`)}function N(O){let te=ie("strip"),ge=document.createElement("b");for(ge.className=Iv[O[1]]+" in",ge.textContent=O,te.append(ge);te.children.length>(innerWidth<600?8:14);)te.firstChild.remove()}let k=document.title,W=O=>O==="Avversario"?"Il tuo avversario":O,Z=0;function Q(O,te){let ge=ie("dpres");ge.hidden=!1,[O.seat,1-O.seat].forEach((pe,be)=>{let Ce=ge.children[be],we=O.on[pe],We=we&&O.ready[pe];Ce.className=We?"ok":we?"on":"",Ce.children[1].textContent=te[be],Ce.children[2].textContent=We?pe?"Ha accettato":"Pronto":we?be?pe?"Sta per accettare":"Fuori dalla pagina":pe?"Tocca a te":"Ti preparo il campo":pe?"Non ancora arrivato":"Fuori dalla pagina"})}let ne=[],ee=["Tu","Avversario"],oe="",le=null,ae=O=>[xs.find(te=>te.id===O.place)?.name,Do[O.mode].name.toLowerCase(),O.tre?"tre tocchi":"un tocco a testa"].join(", ");function ce(){let{mine:O,his:te,names:ge}=le,pe=(we,We)=>{let It=we?+We(we):NaN;return Number.isFinite(It)?Ri(Math.max(0,Math.min(999,It))):"\u2013"},be=[["Attacchi perfetti",we=>we.tot?.A?.["#"]],["Alzate perfette",we=>we.tot?.E?.["#"]],["Difese perfette",we=>we.tot?.D?.["#"]],["Errori",we=>(we.tot?.A?.["="]||0)+(we.tot?.E?.["="]||0)+(we.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",we=>we.top]];ie("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+be.map(([we,We])=>`<tr><th>${we}</th><td>${pe(O,We)}</td><td>${pe(te,We)}</td></tr>`).join("");let Ce=ie("erows").querySelectorAll("tr:first-child th");Ce[1].textContent=ge[0],Ce[2].textContent=ge[1]}function Y(){ie("dmodi").innerHTML=Do.map((te,ge)=>`<button data-v="${ge}" aria-pressed="${n.mode===ge}">${te.name}</button>`).join(""),ie("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([te,ge,pe])=>`<button data-v="${te}" aria-pressed="${String(+!!n.tre)===te}"><b>${ge}</b><small>${pe}</small></button>`).join(""),ie("dv").textContent=`Si gioca in ${xs.find(te=>te.id===n.place)?.name}, con ${Fv.find(te=>te.id===n.ball)?.name}`;let O=(te,ge)=>te.parentNode.querySelectorAll("button").forEach(pe=>pe.setAttribute("aria-pressed",pe===te));ie("dmodi").querySelectorAll("button").forEach(te=>te.onclick=async()=>{O(te),await o("mode",+te.dataset.v),ie("modes").querySelectorAll("button").forEach(ge=>ge.setAttribute("aria-pressed",+ge.dataset.id===n.mode)),c.change()}),ie("dtocchi").querySelectorAll("button").forEach(te=>te.onclick=()=>{O(te),n.tre=te.dataset.v==="1",c.change()})}let H="";async function q(){if(Fa&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:H});return}catch(O){if(O.name==="AbortError")return}try{await navigator.clipboard.writeText(H),ie("dok").textContent="Link copiato"}catch{ie("dlink").select()}}ie("davv").onclick=async()=>{let O="";try{O=await Notification.requestPermission()}catch{}ie("davv").hidden=!0,O==="granted"&&(ie("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},ie("duel").onclick=()=>j.duel({}),ie("dx").onclick=()=>c.leave(),ie("dnome").oninput=O=>{n.nome=O.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ie("dok").onclick=()=>{let O=ie("sfida"),te=O.dataset.st;if(te==="arriva")O.dataset.st="pronto",ie("dok").disabled=!0,ie("dok").textContent="Preparo il campo\u2026",c.accept();else if(te==="scegli"){if(!c.can){ie("dn").textContent="Le sfide funzionano dal sito: "+_f;return}O.dataset.st="attesa",H=c.open({}),ie("dlink").value=H,ie("dt").textContent="Invito pronto",ie("dok").textContent=Fa&&navigator.share?"Manda l'invito":"Copia il link",ie("dn").textContent="Preparo la stanza\u2026",ie("davv").hidden=Fa||window.Notification?.permission!=="default"}else te==="attesa"&&q()};let j={play(O){An(),document.body.classList.remove("vs"),p=O,m=v=0,ie("pts").textContent="0",ie("strip").innerHTML="",ie("rcat").textContent=hn[O.cat].name,ne=hn[O.cat].goals.map((te,ge)=>!!n.goals[O.cat][ge]),document.body.className="play"+(O.vs?" vs":"")+(Fa&&n.runs<3?" guide":""),j.clear(),P()},cue(O,te=""){x!==O+te&&(x=O+te,ie("act").innerHTML=O?`${O}${te?` <span>${te}</span>`:""}`:"")},clear(){ie("judge").classList.remove("on"),y=0},say(O,te,ge,pe=1.15){let be=ie("judge");be.style.setProperty("--c",ys[O]||"#fff"),be.innerHTML=`<strong>${te}</strong><small>${ge}</small>`,_(be,"on"),y=pe},touch(O,te,ge){ge.skill==="A"&&document.body.classList.remove("guide"),P(),N(ge.skill+ge.grade),v=O.pts,_(ie("pts"),"hit");let pe=ge.skill==="A"?Si[ge.shot].name:{E:"Alzata",D:"Difesa"}[ge.skill],be=ge.clean?"pulita":ge.grade==="#"?"perfetta":ge.grade==="+"?ge.early?"in anticipo":"in ritardo":ge.early?"troppo presto":"troppo tardi",Ce=te.zoneOn?"In trance":te.tags.at(-1);j.say(ge.grade,Ce&&!te.zoneOn?Ce:`${pe} ${ge.grade}`,`+${Ri(te.pts)}${ge.kmh?` \xB7 ${ge.kmh} km/h`:""}${te.same&&!Ce?" \xB7 colpo gi\xE0 letto":ge.grade==="#"?ge.clean?" \xB7 palla pulita":"":` \xB7 ${be}`}`,Ce?1.6:1.1),g={t:0,x:parseFloat(j.x||innerWidth/2),y:parseFloat(j.y||innerHeight/2),c:ys[ge.grade],g:ge.grade==="#"?1:.4},te.zoneOn&&(ie("zt").textContent="In trance",_(ie("zt"),"on")),document.body.classList.toggle("zone",!!O.zone),hn[O.cat].goals.forEach((we,We)=>{!ne[We]&&we.v(O)>=we.n&&!we.t.includes("%")&&(ne[We]=!0,ie("toast").innerHTML=`<b>Obiettivo centrato</b> ${we.t}`,_(ie("toast"),"on"))})},point(O,te){P(),v=O.pts,_(ie("pts"),"hit"),j.say("#","Punto!",te.back?`+${Ri(te.pts)} \xB7 pallone recuperato`:O.balls<3?`+${Ri(te.pts)} \xB7 ${te.left===1?"ancora uno":"ancora "+te.left} e recuperi un pallone`:`+${Ri(te.pts)}`,1.9)},tape(){j.say("-","Nastro!","la palla rallenta",.9)},miss(O){j.say("=",O,"")},ground(O){P(),document.body.classList.remove("zone");let te=O.code.at(-1);N(te),j.say("=",ie("judge").querySelector("strong")?.textContent||"Palla a terra",O.balls?`Palla a terra \xB7 ${O.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(O,te){document.body.className="visit"+(Fa?" tch":""),ie("spots").innerHTML=O.map((ge,pe)=>`<button data-i="${pe}">${ge}</button>`).join("")+'<button id="vout">Esci</button>',ie("vout").onclick=i,ie("spots").querySelectorAll("[data-i]").forEach(ge=>ge.onclick=()=>{te(+ge.dataset.i),ge.blur()}),ie("vhelp").textContent=Fa?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",ie("vname").textContent=xs.find(ge=>ge.id===n.place)?.name||""},at(O,te){j.x=O,j.y=te},marker:U,stick(O,te){let ge=ie("stick");if(ge.style.opacity=O?1:0,!O)return;ge.style.transform=`translate(${O[0]}px,${O[1]}px)`;let pe=te[0]-O[0],be=te[1]-O[1],Ce=Math.max(1,Math.hypot(pe,be)/44);ge.firstElementChild.style.transform=`translate(${pe/Ce}px,${be/Ce}px)`},end(O,te){A(O,te)},panel:()=>!ie("sfida").hidden,titolo(O){document.title=O?`(1) ${O} \xB7 MIA!`:k},notifica(O,te){try{if(window.Notification?.permission==="granted"){let ge=new Notification(O,{body:te,icon:"favicon-64.png",tag:"mia-sfida"});ge.onclick=()=>{window.focus(),ge.close()}}}catch{}},contro(O,te,ge){clearInterval(Z);let pe=ie("contro");if(!O){pe.hidden=!0;return}ie("c1").textContent=O[0],ie("c2").textContent=O[1],ie("c3").textContent=ae(te),pe.hidden=!1;let be=3,Ce=()=>{be>0?(ie("c4").textContent=be,_(ie("c4"),"on"),ge(be),be--):(clearInterval(Z),pe.hidden=!0,ge(0))};Ce(),Z=setInterval(Ce,1e3)},hold(O){oe=O,ie("attesa").textContent=O,ie("attesa").hidden=!O},note(O){ie("toast").textContent=O,_(ie("toast"),"on")},score(O){let te=O.seat,ge=1-te;[[te,"sa"],[ge,"sb"]].forEach(([pe,be])=>{let Ce=ie(be),we=Ce.children[1];Ce.classList.toggle("bt",O.serve===pe),we.textContent!==String(O.score[pe])&&(we.textContent=O.score[pe],_(we,"hit"))}),ie("sn").textContent=ee[0],ie("so").textContent=ee[1],ie("vsb").setAttribute("aria-label",`${ee[0]} ${O.score[te]}, ${ee[1]} ${O.score[ge]}`)},tap(O,te){document.body.classList.remove("guide"),ie("rally").textContent=O.rally;let ge=te.skill==="A"?Si[te.shot].name:{E:"Alzata",D:"Difesa"}[te.skill],pe=te.grade==="#"?te.clean?"pulita":"perfetta":te.grade==="+"?te.early?"in anticipo":"in ritardo":te.early?"troppo presto":"troppo tardi";j.say(te.grade,`${ge} ${te.grade}`,(te.kmh?`${te.kmh} km/h \xB7 `:"")+pe,1),g={t:0,x:parseFloat(j.x||innerWidth/2),y:parseFloat(j.y||innerHeight/2),c:ys[te.grade],g:te.grade==="#"?1:.4}},duel(O){let te=ie("sfida");if(!O){te.hidden=!0;return}te.hidden=!1,te.dataset.st=O.dead?"no":O.guest?"arriva":"scegli",ie("dt").textContent=O.dead?"Niente sfida":O.guest?"Sei stato sfidato":"Sfida un amico",ie("dn").textContent=O.dead||(O.guest?"Cerco la sfida\u2026":""),ie("dnome").value=n.nome||"",ie("dpres").hidden=!0,ie("davv").hidden=!0,ie("dok").disabled=!1,ie("dok").textContent=O.guest?"Accetta la sfida":"Crea l'invito",O.guest&&!O.dead&&(ie("dok").disabled=!0,c.open(O)),Y()},duelNote(O){ie("dn").textContent=O},duelRoom(O,te,ge){ee=te;let pe=ie("sfida");if(pe.hidden)return;Q(O,te);let be=O.on[1-O.seat],Ce=pe.dataset.st,we=O.cfg;ge?(be?ie("dn").textContent=Ce==="pronto"?O.ready[1-O.seat]?"Si comincia":`Hai accettato. ${te[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${te[1]} ti aspetta in campo: ${ae(we)}`:ie("dn").textContent=Ce==="pronto"?`Hai accettato. ${te[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${te[1]} ti ha sfidato: ${ae(we)}`,Ce==="arriva"?ie("dok").disabled=!1:Ce==="pronto"&&O.ready[O.seat]&&(ie("dok").textContent="Accettata"),ie("dv").textContent=""):Ce==="attesa"&&(ie("dn").textContent=be?O.ready[1-O.seat]?`${W(te[1])} ha accettato, si comincia`:`${W(te[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(O){document.body.className="end vsend",le=O;let te=O.score[O.seat]>O.score[1-O.seat];ee=O.names,ie("ehead").textContent=O.resa?`${O.names[1]} ha lasciato il campo`:te?"Hai vinto":`Ha vinto ${O.names[1]}`,ie("ehead").className=te?"promo":"",ie("evote").textContent=`${O.score[O.seat]}-${O.score[1-O.seat]}`,ie("ecat").textContent=ae(O.cfg),ie("epts").innerHTML=`Scambio pi\xF9 lungo <b>${O.best}</b>`,ie("erally").textContent=ie("etop").textContent="";for(let ge of["ecode","egoals"])ie(ge).innerHTML="";ie("ecard").hidden=ie("share").hidden=!0,ie("again").textContent="Rivincita",ie("again").disabled=!1,ie("tomenu").textContent="Esci",ie("enext").textContent="",ce();{let ge=O.fluido,pe=O.solo;ie("eflu").hidden=!ge,ge&&(ie("eflu").textContent=`Fluidit\xE0: ${ge.fps} fotogrammi al secondo, ${ge.salti} saltati al minuto${pe?`. Da solo: ${pe.fps} e ${pe.salti}`:""}`)}},hisStats(O){le&&(le.his=O,ce())},rematch(O,te){let ge=!O||!O.on[1-O.seat];ie("enext").textContent=ge?`${te[1]} \xE8 uscito`:O.ready[1-O.seat]?`${te[1]} vuole la rivincita`:O.ready[O.seat]?`Aspetto ${te[1]}\u2026`:"",ge?ie("again").disabled=!0:O.ready[O.seat]||(ie("again").disabled=!1,ie("again").textContent="Rivincita")},ready(){ie("go").disabled=!1,ie("go").textContent="Scendi in campo",j.intro()},fail(O){An(),ie("go").textContent=O},menu(O){document.body.className="menu",ie("resume").hidden=!O,ie("go").classList.toggle("ghost",O),ie("go").textContent=O?"Ricomincia":"Scendi in campo",X(),O||Ne()}},re=null;ie("elogo").innerHTML=`<svg viewBox="${Yn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${Yn.word}"/><path fill="#3dffa0" d="${Yn.mark+Yn.ball}"/></svg>`;function A(O,te){let ge=Ev(O);re={r:O,R:ge},le=null,ie("eflu").hidden=!0,ie("share").hidden=!1,ie("again").disabled=!1,ie("again").textContent="Ancora",ie("tomenu").textContent="Menu",document.body.className="end";let pe=n.bestRally-O.bestRally,be=hn[O.cat].goals.map((we,We)=>({g:we,i:We,ok:n.goals[O.cat][We],v:we.v(O)})),Ce=be.filter(we=>!we.ok).sort((we,We)=>We.v/We.g.n-we.v/we.g.n)[0];ie("ehead").innerHTML=te.promo?`Promosso in ${te.promo}`:xf(ge.vote),ie("ehead").className=te.promo?"promo":"",ie("evote").textContent=String(ge.vote).replace(".",","),ie("ecat").textContent=[hn[O.cat].name,S(O)].filter(Boolean).join(" \xB7 "),ie("epts").innerHTML=`<b>${Ri(O.pts)}</b> punti${te.record?" <em>record</em>":""}`,ie("erally").innerHTML=`<b>${O.bestRally}</b> tocchi di fila${te.rallyRecord?" <em>record</em>":""}`,ie("etop").innerHTML=`<b>${O.top}</b> km/h`,ie("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ge.rows.map(we=>`<tr><th>${we.name}</th><td>${we.n}</td><td class="g">${we.h}</td><td>${we.err}</td><td>${we.pos}</td><td>${we.eff}</td></tr>`).join(""),ie("ecode").innerHTML=O.code.slice(-36).map(we=>`<b class="${Iv[we[1]]}">${we}</b>`).join(""),ie("egoals").innerHTML=be.map(we=>`<li class="${we.ok?"ok":""}"><span>${we.g.t}</span><i>${we.ok?"fatto":`${Ri(Math.min(we.v,we.g.n))} su ${Ri(we.g.n)}`}</i></li>`).join(""),ie("enext").textContent=te.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":te.stars.length?`${Si[te.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:pe>0&&pe<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${pe===1?"un tocco":pe+" tocchi"}.`:Ce?`Per salire di categoria manca: ${Ce.g.t}.`:"",ie("ecard").hidden=!0,ie("share").textContent="Condividi il tabellino"}let S=O=>[O.mode?Do[O.mode].name:"",O.place!=="palestra"?xs.find(te=>te.id===O.place)?.name:""].filter(Boolean).join(" \xB7 "),E=()=>{let{r:O,R:te}=re;return`${O_} ${hn[O.cat].name}${S(O)?", "+S(O):""}, voto ${String(te.vote).replace(".",",")}
${Ri(O.pts)} punti, scambio di ${O.bestRally} tocchi
${O.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${_f}/`};function L(){let{r:O,R:te}=re,ge=document.createElement("canvas");ge.width=1080,ge.height=1350;let pe=ge.getContext("2d"),be="italic 900 ",Ce='"Sofia Extra",sans-serif',we='"Sofia Text",sans-serif',We=pe.createLinearGradient(0,0,500,1350);We.addColorStop(0,"#23184f"),We.addColorStop(.45,"#0d0c18"),We.addColorStop(1,"#07080c"),pe.fillStyle=We,pe.fillRect(0,0,1080,1350);let It=pe.createRadialGradient(860,240,0,860,240,560);It.addColorStop(0,"#6d4cff88"),It.addColorStop(1,"#6d4cff00"),pe.fillStyle=It,pe.fillRect(0,0,1080,900);let ct=(Ht,zt,Bt,Xn,ha="#fff",Rc="left")=>{pe.font=Xn,pe.fillStyle=ha,pe.textAlign=Rc,pe.fillText(Ht,zt,Bt)};pe.save(),pe.translate(66,62),pe.scale(.352,.352),pe.translate(-Yn.box[0],-Yn.box[1]),pe.fillStyle="#fff",pe.fill(new Path2D(Yn.word),"evenodd"),pe.fillStyle="#3dffa0",pe.fill(new Path2D(Yn.mark+Yn.ball)),pe.restore(),ct(hn[O.cat].name,1008,398,"700 42px "+we,"#b9a8ff","right"),ct(String(te.vote).replace(".",","),1008,250,be+"270px "+Ce,"#3dffa0","right"),ct(xf(te.vote),1008,340,"700 42px "+we,"#fff","right"),ct(Ri(O.pts),72,520,be+"190px "+Ce),ct(`punti \xB7 scambio di ${O.bestRally} tocchi \xB7 ${O.top} km/h`,76,578,"700 42px "+we,"#d9d6ea"),S(O)&&ct(S(O),76,630,"700 36px "+we,"#b9a8ff");let nn=690;["Tot","#","Err","Pos%","Eff%"].forEach((Ht,zt)=>ct(Ht,482+zt*127,nn,"700 36px "+we,"#a9a4c4","right"));for(let Ht of te.rows)nn+=86,pe.fillStyle="#ffffff14",pe.fillRect(72,nn-62,936,74),ct(Ht.name,92,nn-10,"700 46px "+we),[Ht.n,Ht.h,Ht.err,Ht.pos,Ht.eff].forEach((zt,Bt)=>ct(String(zt),482+Bt*127,nn-8,be+"60px "+Ce,Bt===1?"#3dffa0":"#fff","right"));return nn=1040,O.code.slice(-24).forEach((Ht,zt)=>ct(Ht,72+zt%12*79,nn+Math.floor(zt/12)*78,be+"58px "+Ce,ys[Ht[1]])),ct("La prossima \xE8 tua?",72,1242,be+"84px "+Ce),ct(_f,76,1300,"700 38px "+we,"#b9a8ff"),ge}ie("share").onclick=async()=>{let O=L(),te=await new Promise(be=>O.toBlob(be,"image/png")),ge=new File([te],"tabellino.png",{type:"image/png"});if(Fa&&navigator.canShare?.({files:[ge]}))try{await navigator.share({files:[ge],text:E()});return}catch(be){if(be.name==="AbortError")return}let pe=!1;try{await navigator.clipboard.writeText(E()),pe=!0}catch{}ie("ecard").src=O.toDataURL("image/png"),ie("ecard").hidden=!1,ie("share").textContent=pe?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",ie("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ie("again").onclick=()=>{if(!le){e();return}ie("again").disabled=!0,ie("again").textContent="Aspetto\u2026",c.again()},ie("tomenu").onclick=()=>{le?(le=null,c.leave()):j.menu(!1)};let R=n.sel,F=!1,T=null;function V(){let O=hn[R],te=R<=n.cat;ie("cgoals").innerHTML=O.goals.map((ge,pe)=>`<li class="${n.goals[R][pe]?"ok":""}">${ge.t}</li>`).join(""),ie("cnote").textContent=te?R===n.cat?R<hn.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${hn[R+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${hn[R-1].name}.`}function X(){R=n.sel,ie("cats").innerHTML=hn.map((pe,be)=>`<button data-c="${be}" aria-pressed="${be===R}" class="${be>n.cat?"lk":be<n.cat?"dn":""}">${pe.name}</button>`).join(""),V(),ie("cats").querySelectorAll("button").forEach(pe=>pe.onclick=()=>{R=+pe.dataset.c,R<=n.cat&&(n.sel=R,s()),ie("cats").querySelectorAll("button").forEach(be=>be.setAttribute("aria-pressed",be===pe)),V()});let O=ie("cats").querySelector("[aria-pressed=true]");O&&(ie("cats").scrollLeft=O.offsetLeft-ie("cats").clientWidth/2+O.offsetWidth/2),ie("tour").hidden=!Uv.includes(n.place);let te={sc:n.place,bl:n.ball},ge=(pe,be)=>`<button class="card ${be}${te[be]===pe.id&&pe.on?" on":""}" ${pe.on?`data-id="${pe.id}" aria-pressed="${te[be]===pe.id}"`:"disabled"}>${pe.img?`<img src="${pe.img}" alt="" decoding="sync">`:be==="sc"?G_(pe.beach):`<span class="ph">${Dv}</span>`}<div><b>${pe.name}</b><small>${pe.sub}${pe.tag?`<br>${pe.tag}`:""}</small></div>${pe.on?"":"<em>In arrivo</em>"}</button>`;ie("scenes").innerHTML=xs.map(pe=>ge(pe,"sc")).join(""),ie("balls").innerHTML=Fv.map(pe=>ge(pe,"bl")).join(""),ie("modes").innerHTML=Do.map((pe,be)=>`<button data-id="${be}" aria-pressed="${n.mode===be}"><b>${pe.name}${pe.k>1?` <i>punti \xD7${String(pe.k).replace(".",",")}</i>`:""}</b><small>${pe.sub}</small></button>`).join("");for(let[pe,be]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Ce=[...ie(pe).querySelectorAll("[data-id]")],we=We=>Ce.forEach(It=>{It.setAttribute("aria-pressed",It===We),be!=="mode"&&It.classList.toggle("on",It===We)});Ce.forEach(We=>We.onclick=async()=>{if(F){T=We;return}if(We.getAttribute("aria-pressed")==="true")return;F=!0;let It=Ce.find(Xn=>Xn.getAttribute("aria-pressed")==="true"),ct=ie("go"),nn=ie("veil");we(We),ie("resume").hidden||(ie("resume").hidden=!0,ct.classList.remove("ghost"),ct.textContent="Scendi in campo");let Ht=ct.textContent,zt=setTimeout(()=>{ct.disabled=!0,ct.textContent=be==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",We.classList.add("ld")},350);be==="place"?(nn.classList.add("on"),await new Promise(Xn=>setTimeout(Xn,170))):await new Promise(Xn=>setTimeout(Xn,0));let Bt=!0;try{await o(be,be==="mode"?+We.dataset.id:We.dataset.id)}catch{Bt=!1}if(clearTimeout(zt),We.classList.remove("ld"),ct.disabled=!1,ct.textContent=Bt?Ht:"Non si carica, riprova",Bt||we(It),ie("tour").hidden=!Uv.includes(n.place),requestAnimationFrame(()=>nn.classList.remove("on")),F=!1,T){let Xn=T;T=null,Xn.click()}})}ie("shots").innerHTML=Object.entries(Si).map(([pe,be])=>{let Ce=n.shots[pe]||0,we=Au(Ce),We=Cv[Math.min(2,we)],It=we>=3?1:Ce/We;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${k_[pe]}"/></svg><div><b>${be.name}</b><small>${Fa?be.how:be.key}</small><span class="st" style="--p:${It}">${we>=3?`${Ce} #, padronanza completa`:`${Ce} su ${We} #`}<i>${"\u2605".repeat(we)}${"\u2606".repeat(3-we)}</i></span></div></div>`}).join(""),ie("tot").innerHTML=n.runs?`Record <b>${Ri(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Ri(n.total)}</b>`:""}ie("tour").onclick=async()=>{if(F)return;F=!0;let O=ie("tour"),te=O.textContent;O.disabled=!0,O.textContent="Apro le porte\u2026",await new Promise(ge=>setTimeout(ge,30));try{An(),await l()}catch(ge){console.error(ge),O.textContent="Non si carica, riprova",O.disabled=!1,F=!1;return}O.textContent=te,O.disabled=!1,F=!1},ie("go").onclick=e,ie("resume").onclick=t,ie("esc").onclick=i,ie("vol").value=n.vol,ie("vol").oninput=O=>r(+O.target.value);for(let[O,te]of Object.entries(a))ie(O).onclick=ge=>{ge.currentTarget.textContent=te()};let[ue,G]=Yn.c;ie("logo").innerHTML=`<svg viewBox="${Yn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Yn.word}"/><g clip-path="url(#lc)"><path d="${Yn.cut}"/></g><path d="${Yn.leg}"/></g><path class="x" d="${Yn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Yn.ball}"/></svg>`;let w=ie("logo"),I=w.querySelector(".w"),B=w.querySelector("rect"),$=I.children[1],K=I.children[2],se=w.querySelector(".x"),fe=w.querySelector("circle"),xe=w.querySelector(".b"),_e=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ue,G]],he=.72,Ae=O=>{let te=vs(O,0,.99999)*(_e.length-1),ge=Math.floor(te),pe=te-ge,be=Ce=>_e[vs(Ce,0,_e.length-1)];return[0,1].map(Ce=>{let we=be(ge-1)[Ce],We=be(ge)[Ce],It=be(ge+1)[Ce],ct=be(ge+2)[Ce];return .5*(2*We+(It-we)*pe+(2*we-5*We+4*It-ct)*pe*pe+(3*We-we-3*It+ct)*pe*pe*pe)})};function Fe(O){let te=O<he,ge=vs(O/he,0,1),pe=1/(1+11*(1-ge)),be=((pe-1/12)/(11/12))**.62,[Ce,we]=te?Ae(be):[ue,G],We=O-he,It=(Xn,ha)=>te?0:Math.exp(-We*ha)*Math.sin(We*Xn),ct=58*It(19,5.6),nn=te?0:.15*Math.exp(-We*7)*Math.cos(We*19),Ht=It(23,6.5);xe.setAttribute("transform",`translate(${Ce+.31*ct} ${we+.95*ct}) rotate(70) scale(${pe*(1-nn)} ${pe*(1+nn*.7)}) rotate(${-70+(te?-560*(1-be):0)}) translate(${-ue} ${-G})`),fe.setAttribute("transform",`translate(${Ce} ${we}) scale(${pe})`),fe.style.display=te?"":"none",K.style.display=te?"":"none",B.setAttribute("x",te?Ce:1600),$.style.display=te?"":"none",I.setAttribute("transform",`translate(${22*Ht} ${15*Ht})`);let zt=vs(We/.13,0,1),Bt=(1-zt)**2;return se.style.opacity=te?0:Math.min(1,zt*4),se.setAttribute("transform",`translate(${70*Bt+.31*ct*.35} ${-250*Bt+.95*ct*.35})`),O<he+1.15}let He=matchMedia("(prefers-reduced-motion: reduce)").matches,Re=0;function Ne(O=.26){let te=++Re;return new Promise(ge=>{if(He){Fe(9),ge();return}let pe=-O,be=0;Fe(0);let Ce=we=>{if(te!==Re){ge();return}pe+=be?Math.min(1/30,(we-be)/1e3):0,be=we,Fe(Math.max(0,pe))?requestAnimationFrame(Ce):(Fe(9),ge())};requestAnimationFrame(Ce)})}let ze=ie("intro"),dt=ze.firstElementChild,Et=w.firstElementChild,Ct=!0,ln=ie("av");Fe(0),Et.style.opacity=0,dt.append(Et),j.busy=!1;let Jn=()=>new Promise(requestAnimationFrame),J=O=>new Promise(te=>setTimeout(te,O));function An(){Ct&&(Ct=!1,j.busy=!1,Re++,Fe(9),Et.style.opacity="",w.append(Et),ze.remove())}j.intro=async()=>{let O=0,te=performance.now(),ge=te;for(;O<4&&te-ge<4e3;){let we=await Jn();O=we-te<70?O+1:0,te=we}let pe=performance.now()-(window.avvioT||0);if(await J(He?0:Math.max(620,1500-pe)),!Ct||(ze.classList.add("on","via"),await J(He?0:430),!Ct)||(Et.style.opacity="",ln?.remove(),j.busy=!0,await Ne(.05),!Ct)||(await J(He?500:380),!Ct))return;let be=dt.getBoundingClientRect(),Ce=w.getBoundingClientRect();ze.classList.add("up"),He||await dt.animate([{transform:"none"},{transform:`translate(${Ce.left-be.left}px,${Ce.top-be.top}px) scale(${Ce.width/be.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),An()};for(let O of["pointerdown","keydown"])addEventListener(O,te=>{Ct&&ze.classList.contains("on")&&(te.stopImmediatePropagation(),te.preventDefault(),An())},!0);let ui=0;ie("logo").addEventListener("pointerdown",()=>{ui=setTimeout(()=>{n.cat=hn.length-1,s(),X()},3e3)});for(let O of["pointerup","pointerleave","pointercancel"])ie("logo").addEventListener(O,()=>clearTimeout(ui));return j.logoAt=Fe,X(),j}async function zv(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},p=async g=>{let y=[],x=[],M=+location.hash.split("=")[1]||6;for(let C=0;C<(M<6?1:4);C++)for(let b of C&1?[1,0]:[0,1]){n.relief(b),d(g);for(let U=0;U<M;U++)(b?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],f=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await p(n.playStep);n.stop(),await n.visit(g);let M=await p(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=f()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(M[0]).padStart(8)+m(M[1]).padStart(10)),l.textContent=f()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var Bv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),H_=Bv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",W_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Mf=Bv||location.hostname==="sites.smartlabdesign.it",Ov=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>W_[n%32]).join(""),kv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,Vv=n=>location.href.split("#")[0]+"#sfida-"+n;function Gv(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${H_}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(l=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var q_=n=>document.getElementById(n),at=(n=0,e=0,t=0)=>new D(n,e,t),gr=9.81,mc=1.78,X_=1.66,$n=7.5,Wn=new du({antialias:!0,powerPreference:"high-performance"});Wn.outputColorSpace=un;Wn.toneMapping=$h;Wn.toneMappingExposure=1.05;Wn.shadowMap.enabled=!0;Wn.shadowMap.type=Bh;document.body.prepend(Wn.domElement);var Nt=new wa;Nt.background=new Xe("#3a4048");Nt.fog=new xl("#a9a59c",20,90);var sn=new En(70,1,.03,160);sn.position.set(0,X_,0);sn.rotation.order="YXZ";Nt.add(sn);var dr=!0,qe=Kg(Wn,Nt,sn),Wo=()=>qe.resize(dr),pr=n=>qe.render(n);addEventListener("resize",Wo);Wo();var Hu=n=>(n.layers.enable(1),Nt.add(n),n);function bc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new _l(r);return i&&(a.colorSpace=un),a.anisotropy=8,a}var Hv=7,ra=()=>(Hv=Hv*16807%2147483647)/2147483647;{let n=new wa;n.background=new Xe("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new Ze(new Qt(a,s),new gi({color:new Xe(l).multiplyScalar(o),side:kt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Nt.environment=new us(Wn).fromScene(n,.03).texture,Nt.environmentIntensity=.62}Hu(new Dl("#dfe8ff","#6b4a30",.75));var bn=new is("#fff3e2",2.3);bn.position.set(-3.5,9,-1);bn.target.position.set(0,0,-3.6);bn.castShadow=!0;bn.shadow.mapSize.set(2048,2048);bn.shadow.bias=-4e-4;bn.shadow.normalBias=.02;Object.assign(bn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});bn.shadow.radius=4;Hu(bn);Nt.add(bn.target);var Vo=new is("#ffdcae",1.5);Vo.position.set(-9,8,-10);Hu(Vo);var qo=new is("#fff4e6",1.25);qo.position.set(2,4,6);qo.target.position.set(0,1,-6);Hu(qo);Nt.add(qo.target);var Wu=new gn;Nt.add(Wu);var gc=nv(Wu,bc,ra),Ui=sv(Nt,bc),Zn=tv(Nt,bc),tn=hv(Nt,Ui.pano,Ui.campo),Uo={},Cu={};function p1(n){for(let a in Uo)a!=="palestra"&&a!==n&&(Cu[a].dispose(),delete Uo[a],delete Cu[a]);if(Uo[n])return Uo[n];let e=[];Nt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Nt;)s=s.parent;s!==Wu&&s!==Ui.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new eo(256,{type:ni}),i=new Qs(.1,120,t);i.position.set(0,1.7,-3.5),Nt.add(i),i.update(Wn,Nt),Nt.remove(i);let r=new us(Wn);Cu[n]=r.fromCubemap(t.texture),Uo[n]=Cu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Uo[n]}var qn="palestra",Bu=!1,bs="",Nf=null;function f1(){if(Zg(qn,bs),document.documentElement.classList.toggle("chiaro",qn==="arena"?bs==="2":Bu&&!bs),To.ora?.(Ar.orVetri.value),Ui.sole(qe.finestre,qe.finestre.macchia.value),Nf&&(bn.color.set(Nf.lsole),!bs==(qn!=="arena"))){let n=Ar.orScena.value;bn.color.r*=n.x,bn.color.g*=n.y,bn.color.b*=n.z}}setInterval(()=>{Pe==="menu"&&tf(qn)!==bs?Ga(qn).catch(()=>{}):f1()},2e4);async function Ga(n){let e=tf(n);tn.free(n+e);let t=av[n]?n:null,i=t?await Ui.load(t,Wn,e):null;qn=t||"palestra",bs=e,Wu.visible=!t,Ui.group.visible=!!t,qe.place(i,qn,e),Zn.black=t==="fiume",bn.position.set(...t==="arena"?[-5.5,9,-1]:t?[-1.6,10,-2.2]:[-3.5,9,-1]),bn.color.set(t==="arena"?"#fff1dc":t?"#fff8ee":"#fff3e2"),bn.intensity=t?1.75:2.3,Vo.intensity=t?1.15:1.5,Vo.color.set(t==="arena"?"#8ea8ff":t?"#fff0dc":"#ffdcae"),qo.intensity=t?.95:1.25,i?.sole&&(bn.position.set(i.sole[0]*10.5,i.sole[1]*10.5,i.sole[2]*10.5-3.6),bn.color.set(i.lsole),bn.intensity=i.isole,Vo.color.set(i.lrim),Vo.intensity=i.irim,qo.intensity=i.ifill),Nf=i?.sole?i:null,Bu=i?.floor==="sand",f1(),Zn.beach=i?.rete||null,Lt.sand=Bu?qn==="cervia"?"mare":"brezza":null,Nt.environment=p1(qn),Nt.environmentIntensity=t?1.1:1.25;{let r=i?.box;Lt.space=i?.eco===0?null:i?.eco||(r?[r[3]-r[0],r[4],r[5]-r[2],-r[2],t==="arena"]:null)}}Nt.environment=p1("palestra");Nt.environmentIntensity=1.25;var m1=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Ft=.105,Le=new Ze(new Vi(Ft,24,16),new bt({color:"#e8a623",roughness:.46})),Uu=null;async function vc(n="v200w"){if(n===Uu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=49`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Wt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return sr(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=un),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new lt;h.setAttribute("position",new tt(a("pos",Float32Array),3)),h.setAttribute("normal",new tt(a("nor",Float32Array),3)),h.setAttribute("uv",new tt(a("uv",Float32Array),2)),h.setIndex(new tt(a("idx",Uint16Array),1));let u=Uu&&[Le.geometry,Le.material];Uu=n,Le.geometry=h,Le.material=m1(new bt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new Me(1.5,-1.5):new Me(1,-1),roughness:1,envMapIntensity:1}));let d=new lt;d.setAttribute("position",new tt(a("gp",Float32Array),3)),d.setAttribute("color",new tt(a("gc",Float32Array),3)),d.setIndex(new tt(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Ou)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Le.castShadow=!0;Nt.add(Le);var Ir={v:0,dir:at(0,0,1)},Wv=new Ue,bf=new Ue,qv=new nt;Le.matrixAutoUpdate=!1;function g1(){if(Le.updateMatrix(),Ir.v>.004){qv.setFromUnitVectors(at(0,0,1),Ir.dir);let n=Ir.v;bf.makeRotationFromQuaternion(qv),Wv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(bf).multiply(bf.clone().invert());let e=Le.position.clone();Le.matrix.setPosition(0,0,0).premultiply(Wv).setPosition(e.x,e.y,e.z)}}var j_=new Vi(Ft,22,14),Ou=Array.from({length:16},(n,e)=>{let t=new Ze(j_,Le.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Nt.add(t),t}),Fu=at();function Y_(n){let e=dr&&n>9.5&&Pe==="play"&&Pt<=0&&xi<=0;Ou.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Ou.length;t.position.copy(Le.position).addScaledVector(Fu,-r*Math.min(.046-.016*sa,rt)),t.quaternion.copy(Le.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*sa)*Math.min(1,(n-9.5)/3)})}var yc=new Ze(new Qt(.5,.5),new gi({map:bc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));yc.rotation.x=-Math.PI/2;Nt.add(yc);var As=new gn;As.position.set(0,0,-$n);Nt.add(As);var St=null,gt=null,Es=new gn;Es.rotation.y=Math.PI;Nt.add(Es);async function $_(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new ns,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=49").then(Pc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=un,l.anisotropy=8;St=new jl(As,t,mc),As.updateMatrixWorld(!0),gt=new jl(Es,t,mc,{lu:Ts,lf:ku,half:.18}),Es.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new bt({map:r,roughness:.62}),"skin"),s(new bt({map:a,roughness:.82,side:kt}),"cloth"),s(new bt({map:a,roughness:.76,side:kt}),"cloth"),new bt({color:"#ecebe6",roughness:.5}),new bt({color:"#131c3c",roughness:.9})];o.forEach(m1),t.groups.forEach((l,c)=>{let h=new lt,u=l.count,d=(C,b)=>new tt(new Float32Array(i,l[C],u*b),b);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new tt(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new tt(new Uint32Array(i,l.idx,l.ni),1));let p=new Yr(h,o[c]);p.bind(St.skeleton,new Ue),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,St.root.add(p);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=v?l.ni:u,g=[],y=C=>{let b=m[C*4];return b>=3&&b<=13};for(let C=0;C<f;C+=3){let b=v?v[C]:C,U=v?v[C+1]:C+1,_=v?v[C+2]:C+2;!y(b)&&!y(U)&&!y(_)&&g.push(b,U,_)}let x=h.clone();x.setIndex(g);let M=new Yr(x,o[c]);M.bind(gt.skeleton,new Ue),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,gt.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var qu=new gn;Nt.add(qu);var Xv=at(0,1,0),Z_=at(1,0,0),Ts=.296,ku=.258,Ru=new nt,Xo=[];function J_(n){let i=.636-(Ts+ku),r=s=>s>=.636?s-i:s>=.334?Ts+(s-.334)*ku/(.636-.334):s*Ts/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function K_(){let n=J_(await Og(new URL("./arm/",location.href).href)),e=bc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=ra()*i,o=r*(.25+ra()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+ra()*.7})`,t.lineWidth=1+ra()*3.2;let c=l*2.1-26,h=50+ra()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${ra()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(ra()*i,ra()*r,1,3)},!0);for(let t of[-1,1]){let i=new On,r=new On,a=new On;i.add(r),r.position.y=Ts,r.add(a),a.position.y=ku;let s={vmA:{value:new Me},vmP:{value:new D(1,.5,1)},vmR:{value:new $e},vmE:{value:at()},vmS:{value:at()},vmC:{value:.72}},o=qe.viewmodel(Gg(n),s),l=new Yr(Vg(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,qu.add(l),l.add(i);let c=kg(a),h=Hg(n,t,i,r,a,l,c),u=Q_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new Me(y,g)),p=new Qa(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),C=Math.atan2(M,y),b=1+.03*Math.sin(5*C+x*38)*At(x,-.03,.12)+.018*Math.sin(9*C-x*60)*At(x,-.02,.1);m.setXYZ(g,y*b,x,M*b*.96)}p.computeVertexNormals();let v=qe.viewmodel(new bt({map:e,roughness:.82,side:kt}),s,!0),f=new Ze(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Xo.push({sign:t,meshes:[l,f],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:at(),elbow:at(),wrist:at(),tip:at()})}qe.rig=Xo}function At(n,e,t){return Yt.smoothstep(n,e,t)}function Q_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new On,s=[0,1,2].map(()=>new On);a.position.y=Ts,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-Ts)/.085,x=At(-y,0,1),M=At(y,0,1),C=0;for(;C<2&&g>m[C+1];)C++;let b=At(g,m[C],m[C+1]),U=[[0,x],[r,1-x-M],[v[C],M*(1-b)],[v[C+1],M*b]];d.setXYZW(f,...U.map(_=>_[0])),p.setXYZW(f,...U.map(_=>_[1]))}return n.bind(new _r(l,c),new Ue),{mid:a,tw:s}}var Sc=new Ze(new Vi(.115,20,14),new gi({colorWrite:!1,depthWrite:!1}));Sc.castShadow=!0;Sc.scale.set(.85,1.15,1);Nt.add(Sc);var hc=0,or=at(),oi=n=>n.set(-n.x,n.y,-n.z);function eM(n,e){let t=new Ln().setFromQuaternion(n.W[2],"YXZ");return oi(e.set(0,(.094-.034*hc)*mc,(.07+.034*hc)*mc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var _s=at(),Fo=at(),No=at(),Lu=at(),jv=at(),ic=at(),Na=at(),na=at(),rc=new nt,Yv=new nt,$v=new Ue,Sf=new nt,Pu=new nt,tM=at();function nM(){let n=gt.side.L.arm,e=gt.side.R.arm;for(let t of Xo){let i=t.sign<0?n:e;No.copy(i.shoulder),_s.copy(i.elbow),Fo.copy(i.wrist),i.jolt&&(_s.y+=i.jolt*.55,Fo.y+=i.jolt),oi(No),oi(_s),oi(Fo),No.y+=si,_s.y+=si,Fo.y+=si,t.shoulder.copy(No),t.elbow.copy(_s),t.wrist.copy(Fo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),oi(t.tip),t.tip.y+=si,Na.copy(i.g),na.copy(i.n).negate(),oi(Na),oi(na),na.addScaledVector(Na,-na.dot(Na)).normalize(),ic.crossVectors(Na,na),rc.setFromRotationMatrix($v.makeBasis(ic,Na,na)),Lu.subVectors(Fo,_s).normalize(),jv.subVectors(_s,No).normalize(),Na.copy(Xv).applyQuaternion(rc),Yv.setFromUnitVectors(Na,Lu).multiply(rc),t.arc.update(Lu,rc),na.copy(i.h),oi(na);let r=(s,o)=>(ic.crossVectors(na,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix($v.makeBasis(ic,s,tM.crossVectors(ic,s))));r(jv,Sf),r(Lu,Pu),t.clavicle.position.copy(No),t.clavicle.quaternion.copy(Sf),t.hinge.quaternion.copy(Sf).invert().multiply(Pu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Ru.copy(Pu).invert().multiply(Yv);let a=2*Math.atan2(Ru.y,Ru.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(Xv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Pu).invert().multiply(rc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Ru.setFromAxisAngle(Z_,-o*(c?1:.55))))}}}var Zf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],iM=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],Je=Zf,ye=null,jo=n=>{let e=Je[n].who;do n=(n+1)%6;while(Je[n].who!==e);return n},zf=1,Bf=0,uc=.07,Pe="menu",je=0,rt=0,Ge=1.5,xn=at(),$t=at(),mt=at(),yn=!1,Wa=0,Jf=0;var xc=0,Ss=0,ci=0,rM=0,wf=0,Tf=0,Pt=0,Mn=0,_n=0,Fn=0,Un=0,xi=0,cc=0,Of=0,Ii=0,Kf=0,dc=0,kf=0,Ms=9,Qf=at(),em=at(),cr=null,li=null,Vf=0,en={act:"set",t:9,id:"h0"},_t={act:"dig",t:9,id:"m0"},Go=()=>gt.mover,Qe=Lv();Qe.tre??=!0;var Ke=Eu(Qe.sel),Wi="drive",fr="drive",wc=1,Yo=1,sa=0,Gf=0,ws=null,Pr=null,Dr=!1,Xt=at(0,-gr,0),tm=()=>Mv(Ke.cat),aM=()=>Yt.lerp(1.3,.72,tm()),Hf=()=>Math.min(1,Ke.rally/45),sM=(n,e)=>e?(n==="set"?.2:.13)*Yt.lerp(1,.78,Math.max(tm(),Hf()*.7))*(1-.38*Math.min(1,Ke.rally/80)):(n==="set"?.078:.058)*aM()*(1-.28*Hf()),Pi=.415,$o=.5*gr*Pi*Pi,Zv=n=>Math.abs(n)<Pi?$o*(1-(n/Pi)**2):0,v1=0,si=0,aa=0,on=null,Di=null,Ut=0,Jv=(n,e,t)=>Ut?Math.max(n.act==="spike"?Zv(n.t):0,e==="spike"&&t<Pi?Zv(t):0):0,Kv=(n,e,t,i)=>{if(!Ut)return n;let r=t==="spike"?At(i,Pi+.42,Pi+.16)*At(i,Pi-.1,Pi+.1):0,a=e.act==="spike"?At(e.t,Pi-.04,Pi+.07)*At(e.t,Pi+.42,Pi+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},y1=()=>{if(Ut<2||Le.position.z>Ia)return!1;let n=sn.position,e=(Ia-n.z)/(Le.position.z-n.z);return n.y+(Le.position.y-n.y)*e<ms},Xu=()=>{let n=(Ia-xn.z)/mt.z;return n>0&&n<Ge?{k:n,h:xn.y+mt.y*n+.5*Xt.y*n*n-ms-Ft}:null},Ho=(n,e)=>sM(n,e)*(Ut>1&&n==="dig"?1.35:1)*(ye?n==="dig"?ye.hard?.62:1:ye.q:1);function Vu(n,e){let t=Xu();if(!t||!e&&t.h>=n)return;let i=n-t.h;Xt.y-=2*i/(t.k*(Ge-t.k)),mt.copy($t).sub(xn).divideScalar(Ge).addScaledVector(Xt,-.5*Ge)}function Tc(n,e){n.act=e,n.t=0,n.id="c"+ ++Vf,(!ye||n===_t)&&lM(n===_t?"me":"him")}var hr=(n,e)=>n+Math.random()*(e-n),Sn=Yt.clamp,oM={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},nm=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],ju=nm[0],Hn={me:[0,0],him:[0,0]},hi=[0,0],Nu=9;function lM(n){let[e,t,i]=ju[n],r=Hn[n];if(!(n==="me"&&Nu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=hr(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Ha=()=>{let n=Math.max(3,$n-_n-Un);St.faceT=Math.atan2(-Fn-Mn,n),gt.faceT=Math.atan2(-Mn-Fn,n)};function cM(n){Nu+=n;let e=Pe==="play"&&Je[je].who==="me",t=Pe==="play"&&Je[je].who==="him",i=1-Math.exp(-n*4.5);if(hi[0]||hi[1]){Nu=0;let[r,a,s]=ju.me,o=Hn.me;o[0]=Sn(o[0]-hi[0]*2.1*n,-r,r),o[1]=Sn(o[1]+hi[1]*2.1*n,a,s)}!e&&(_t.t>(Ut&&_t.act==="spike"?.46:.28)||Nu<.1)&&(Fn+=(Hn.me[0]-Fn)*i,Un+=(Hn.me[1]-Un)*i),!t&&en.t>(Ut&&en.act==="spike"?.46:.28)&&Pe==="play"&&(Mn+=(Hn.him[0]-Mn)*i,_n+=(Hn.him[1]-_n)*i),Ha()}function Iu(n,e,t,i){let[r,a,s]=oM[n];return[e+hr(-r,r)*i,t+hr(a,s)*i]}function x1(n,e,t=1){je=n,rt=0,yn=!1,wn=null,on=null;let i=Je[n],r=Math.min(1,Wa/18),a=.7+.3*r;Ge=Yt.lerp(i.T,i.min,r)*t,xn.copy(e);let s=ye?.free;ye&&(ye.free=!1),s&&i.act==="dig"&&(Ge=1.45);let o=i.act==="dig"&&!s?i.who==="him"?Wi:fr:null,l=o&&Si[o],c=o==="cut"?i.who==="him"?wc:Yo:0;if(i.who==="me"?(l&&(Un=Sn(Un+l.near,-1.6,1.7),Fn=Sn(Fn+c*.62,-2.2,2.2)),[Fn,Un]=i.act==="dig"?Iu("dig",Fn,Un,a):Iu(i.act,...Hn.me,a),Ut&&(i.act==="spike"?(Un=hr(1.95,2.2),Fn*=.75):i.act==="set"&&(Un+=.45)),Ha(),li={act:i.act,p:gt.predict(i.act,Fn,Un,Ft),r:Ft},$t.copy(oi(li.p.clone())),Ut&&i.act==="spike"&&($t.y+=$o)):([Mn,_n]=i.act==="dig"?Iu("dig",Mn,_n,a):Iu(i.act,...Hn.him,a),l&&(Mn=Sn(Mn+(c?c*.95:xc*.55),-2.4,2.4),_n=Sn(_n+l.near,-1.8,1.8),xc=0),Ut&&(i.act==="spike"?(_n=hr(1.8,2.1),Mn*=.75):i.act==="set"&&(_n+=.45)),Ha(),$t.copy(St.predict(i.act,Mn,_n,Ft)),cr={act:i.act,p:$t.clone(),r:Ft},$t.z-=$n,Ut&&i.act==="spike"&&($t.y+=$o),Di&&$t.set(Sn(Mn+Di.s*hr(1,1.5),-4.2,4.2),Ft,Math.min(-8.2,-$n+_n-hr(.1,.9)))),o&&(Ge*=Sn(Math.hypot($t.x-xn.x,$t.z-xn.z)/6.4,.85,1.3)*(i.who==="me"?Yt.lerp(1.12,.84,tm())*(1-.1*Hf()):1)/(l.speed||1)),o&&i.who==="him"&&Bf&&(Ge=Math.hypot($t.x-xn.x,$t.z-xn.z)/(Bf*(l.speed||1))),l?.time&&(Ge=l.time*hr(.96,1.06)),ye&&o&&(Ge=Math.max(.4,Ge)),Xt.set(0,-gr,0),l?(Xt.y*=1+l.dip,Xt.x=c*l.side,ka=l.spin,oa.set(-Math.sign(xn.z-$t.z||1),0,0),c&&oa.set(oa.x*.55,-c*Math.sign(xn.z-$t.z||1),0).normalize()):oa.set(1,.2,0).normalize(),mt.copy($t).sub(xn).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),Ut&&i.act==="dig"&&i.who==="me"&&(Vu(.05),Ke.cat>1&&Math.random()<.05)){Vu(-.02,!0);let h=Xu();h&&(on={k:h.k,kind:"tape",his:!0})}Kf=Ii,Ii=Math.round(mt.length()*3.6),i.who==="me"&&o&&!l.time&&Gt.rush(Ge),!ye&&i.who==="him"&&i.act==="spike"&&(fr=bv(hn[Ke.cat].pool),Yo=Math.random()<.5?-1:1),De.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&fr!=="drive"&&Ke.cat<4&&Ut<2?Si[fr].name:"")}function Qv(n){let e=Ge-rt+(Pt>0?Pt:0),t=je;for(;Je[t].who!==n;)t=(t+1)%6,e+=Yt.lerp(Je[t].T,Je[t].min,Math.min(1,Wa/18));return[Je[t].act,e]}function im(n,e,t){if(n!=="set"){x1((je+1)%6,Le.position.clone(),t),Ir.v=n==="spike"?.24:.13,Ir.dir.copy(mt).normalize();return}Pt=uc,zf=t,Qf.copy(Le.position),em.copy(Le.position).add(at(0,.085,e==="me"?-.045:.045))}function _1(n,e){return e.copy(xn).addScaledVector(mt,n).addScaledVector(Xt,.5*n*n)}function hM(){Ut=Qe.mode,Zn.mode=Ut,ju=nm[Ut?1:0],gt.run=St.run=Ut>0,Di=on=null,Wa=0,Ke=Eu(Qe.sel,Ut,qn),De.play(Ke),Hn.me=[0,Ut?-.4:0],Hn.him=[0,Ut?-.4:0],Fn=Un=0,Pe="dead",ci=.45,M1()}var ur=at();function M1(){if(ye){xM();return}je=5,rt=0,Ge=1,Pt=0,yn=!1,[Mn,_n]=Hn.him,Ha(),cr={act:"set",p:St.predict("set",Mn,_n,Ft),r:Ft},ur.copy(cr.p),ur.z-=$n,St.mover.cut(en.act,en.t,"set",1),De.cue("")}var uM=.8,wn=null,_c=!1,Oa=0,Ba=0,rm=()=>{if(Pe==="play"&&Je[je].who==="me"&&Je[je].act!=="spike"){sm(.5);return}_c=!0,Oa=0},ca=()=>{_c=!1,Oa=0};function am(){if(!_c)return;let n=Oa;if(ca(),Je[je].act==="spike"){let e=NM();sm(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function sm(n=.65,e="drive",t=1){if(Pe!=="play"||yn||wn||Pt>0)return;let i=Je[je];if(i.who!=="me")return;let r=rt-Ge;if(r<-.45)return;let a=Math.abs(r)<=Ho(i.act,1);if(Wi=e,wc=t,!a){yn=!0,De.miss(r<0?"Troppo presto":"Troppo tardi"),Gt.swing(),mt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),xn.copy(Le.position),om();return}if(r<-.01){wn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}b1(n,r)}function b1(n,e){let t=Je[je],i=Math.abs(e),r=Ho(t.act,0),a=i<=r,s=a?"#":i<=r+(Ho(t.act,1)-r)*.6?"+":"-",o=PM(),l=Si[Wi];yn=!0,wn=null,rM=a?1:0,ye?(cm(),ye.q={"#":1,"+":.88,"-":.74}[s]):Wa++,li={act:t.act,p:oi(Le.position.clone()),r:Ft},li.p.y-=si,Tc(_t,t.act),Go().cut(_t.act,0,Je[jo(je)].act,2),Go().off.fill(0,19),t.act!=="spike"&&Go().off.fill(0,9),pc=1,gt.snap=!0,ws=t.act==="spike"?Wi:null,Gt.hit(ws==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Sn(Ii/60,.3,1):ws==="tip"?.3:ws==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Di=Ut&&t.act==="spike"&&a&&(["drive","topspin"].includes(Wi)&&n>=.9&&c||Wi==="cut"&&n>=.6&&c||l.time&&Ke.fast&&["drive","topspin"].includes(Ke.last.at(-2)))?{s:Wi==="cut"?LM():Math.random()<.5?-1:1}:null,ye&&(ye.kill=!!Di,Di=null),im(t.act,"me",t.act==="spike"?(Bf=Yt.lerp(8.2,18.2,n)*(a?1:.93),1):Yt.lerp(.84,1.26,n)),Ut&&t.act==="spike"){let d=Xu();if(d){let p=v1=d.h+(a?.12:-.04-.24*Sn((i-r)/(Ho(t.act,1)-r),0,1));p<-.13&&!Di?on={k:d.k,kind:"net"}:p<0&&!Di?(Vu(-.02,!0),on={k:d.k,kind:"tape"}):Vu(.03)}}if(t.act==="spike"){let d=l.time?0:n;t1(l.time?.16:Yt.lerp(.32,1.15,d)*(a?1:.8),"spike",At(d,.22,1)*(a?1:.85))}else t.act==="dig"?t1((a?1:.78)*Yt.lerp(.6,1.05,n)*Sn(o/42,.8,1.15),"dig",.8*At(o,38,64)):(dn.y.v+=.22,dn.pitch.v+=.35);if(ye&&(t.act==="set"?Cs({k:"c"}):A1(t.act)),on?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(ye){Ke.tot[h][s]++,t.act==="spike"&&(Ke.top=Math.max(Ke.top,Ii)),a?Gt.note(Math.min(5,Ke.hash++)):Ke.hash=0,De.tap(Ke,{skill:h,grade:s,clean:c,shot:Wi,kmh:t.act==="spike"?Ii:t.act==="dig"?o:0,early:e<0});return}let u=wv(Ke,{skill:h,grade:s,clean:c,shot:Wi,p:n,kmh:Ii,caught:o,his:fr});Jf=Ke.pts,a&&Gt.note(Ke.hash-1),u.zoneOn&&(Lt.zone=!0,Gf=0),u.zoneOff&&(Lt.zone=!1),De.touch(Ke,u,{skill:h,grade:s,clean:c,shot:Wi,kmh:t.act==="spike"?Ii:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var zu=[{x:0,v:0},{x:0,v:0}],ia=new Me,e1=at(),Wf=at(),Af=at(),S1=at(),w1=0,za=0,T1=!1,qf=9;function t1(n,e,t=0){let i=e==="spike";xi=(i?.085:.075)*n,dc=(i?.2:.17)*n,Of=(i?1.75:1.35)*n,cc=(i?1.9:1.1)*n,kf=(i?1:.8)*n,Ms=0,Wf.copy(Le.position),S1.copy(mt),qf=0,T1=i,za=t,w1=i?t**2.4:.45*t**2,Ir.v=(i?.4:.34)*n,i?(dn.pitch.v-=6.4*n,dn.roll.v+=3.2*n,dn.yaw.v+=2.9*n,dn.y.v-=1.3*n,dn.z.v-=1.8*n,zu[1].v+=5*n):(dn.y.v-=2.9*n,dn.pitch.v-=4.2*n,dn.roll.v+=hr(-1.6,1.6),dn.z.v+=2.1*n,zu[0].v-=6.5*n,zu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function om(n){if(ye){yM(n||{spike:"A",set:"E",dig:"D"}[Je[je].act]);return}Di=on=null,Pe="dead",ci=-.75,Pt=0,Wa=0,Xt.set(0,-gr,0),Lt.zone=!1;let e=Av(Ke,n||{spike:"A",set:"E",dig:"D"}[Je[je].act]);De.cue(""),De.ground(Ke),e||(lm=!0)}function dM(){Di=null,Pe="dead",ci=-.95,Pt=0,mt.addScaledVector(Xt,rt),mt.y=-mt.y*.55,mt.x*=.7,mt.z*=.7,Xt.set(0,-gr,0),Gt.bounce(1),Gt.crowd(1);let n=Tv(Ke);Jf=Ke.pts,De.cue(""),De.point(Ke,n)}function pM(){let n=on;if(on=null,_1(n.k,Le.position),ye&&n.kind==="net"&&Je[(je+5)%6].who==="him"){mt.set(mt.x*.1,-.4,-.55),Le.position.z=Ia-Ft*1.1,Le.position.y=Math.min(Le.position.y,ms-.12),Zn.hit(Le.position,.34),Gt.net(1),Pe="dead",ci=-99,Xt.set(0,-gr,0);return}if(n.kind==="net"){mt.set(mt.x*.1,-.4,(Le.position.z>Ia,1*.55)),Le.position.z=Ia+Ft*1.1,Le.position.y=Math.min(Le.position.y,ms-.12),Zn.hit(Le.position,.34),Gt.net(1),De.miss("In rete"),om("A");return}Zn.hit(Le.position,.13),Gt.net(.45),De.tape(),xn.copy(Le.position),xn.y=Math.max(xn.y,ms+Ft),rt=0,Ge=n.d||hr(.72,.86),ye&&Je[je].who==="him"&&hm(Ge+ye.w.rtt),Xt.set(0,-gr,0),mt.copy($t).sub(xn).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),ka*=.3,Ii=Math.round(mt.length()*3.6)}var lm=!1,Xi=()=>performance.now()/1e3,Lr=n=>Math.round(n*1e3)/1e3,Nn=null,Ur=null,Mc=!1,Zo=!1,ac=null,Ef=!1,Cs=n=>Nn?.tx({n:ye?.n,...n}),n1=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),wi=()=>{let n=Ur?.seat||0;return[n1(Ur?.names[n])||"Tu",n1(Ur?.names[1-n])||"Avversario"]},Du=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),fM=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&Du(n.a,2,3)&&Du(n.c,3,900)&&Du(n.e,4,60)&&Du(n.w,2,3)&&(!n.shot||Object.hasOwn(Si,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),cm=()=>{Ke.rally++,Ke.bestRally=Math.max(Ke.bestRally,Ke.rally),Wa=Ke.rally/2};function A1(n){let e=Je[je],t=e.who==="me",i=t?[Fn,Un]:[Mn,_n],r=Math.max(0,dc),a=t?Math.max(0,xi)*.97+.68*(r>.17?r-.085:r*r/.34):0;on?.kind==="tape"&&(on.d=hr(.72,.86)),Cs({k:"h",act:n,i:(je+3)%6,d:Lr(Ge),l:Lr(a),a:i.map(Lr),c:[-Xt.x,Xt.y,-Xt.z].map(Lr),e:[Lr(ka),-Lr(oa.x),Lr(oa.y),-Lr(oa.z)],shot:n==="spike"?Wi:0,cut:-wc,w:Hn.me.map(Lr),net:on?{k:Lr(on.k),kind:on.kind,d:on.d}:0,hard:n==="spike"&&ye.kill?1:0}),t||hm(Ge+ye.w.rtt)}function mM(n,e){let t=Ge-rt;ye.rx.length&&!ye.visto&&(ye.visto=!0,ye.media+=(Sn(Xi()-ye.nom,-.04,.16)-ye.media)*.3,ye.due=Math.min(ye.due,Xi()+Math.max(.03,t/1.5)));let i=ye.due-Xi();return xi>0?rt+e:i<=n?Math.min(Ge,rt+n*1.7):Math.min(Ge,rt+Sn(t*n/i,e*.4,n*1.7))}function hm(n){ye.nom=Xi()+n,ye.due=ye.nom+Sn(ye.media+.02,0,.13),ye.visto=!1,ye.asked=0}function i1(n,e){Pe="play",cm(),Tc(en,n),St.mover.cut(n,0,Je[jo(je)].act,2),Pr=n==="spike"?e:null,Gt.hit(Pr==="tip"?"set":n,Pr==="roll"?.45:Pr==="cut"?.75:.92,!1)}function gM(n){je=n.i,rt=0,yn=!1,wn=null,Pt=0,ye.hard=!!n.hard,Je[je].act==="dig"&&(ye.q=1);let e=Je[je];Ge=n.d,xn.copy(Le.position),[Hn.him[0],Hn.him[1]]=n.w,n.shot&&(fr=n.shot,Yo=n.cut),e.who==="me"?([Fn,Un]=n.a,Ha(),li={act:e.act,p:gt.predict(e.act,Fn,Un,Ft),r:Ft},$t.copy(oi(li.p.clone()))):([Mn,_n]=n.a,Ha(),$t.copy(St.predict(e.act,Mn,_n,Ft)),cr={act:e.act,p:$t.clone(),r:Ft},$t.z-=$n,hm(n.d+n.l)),Ut&&e.act==="spike"&&($t.y+=$o),Xt.set(...n.c),ka=n.e[0],oa.set(n.e[1],n.e[2],n.e[3]),mt.copy($t).sub(xn).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),on=n.net||null,Kf=Ii,Ii=Math.round(mt.length()*3.6);let t=e.act==="dig"&&n.shot&&Si[n.shot];e.who==="me"&&t&&!t.time&&Gt.rush(Ge),n.act!=="set"&&(Ir.v=n.act==="spike"?.24:.13,Ir.dir.copy(mt).normalize()),De.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Ut<2?t.name:"")}function vM(){for(;;){let n=ye.rx[0];if(!n)return;if(n.n!==ye.n){ye.rx.shift();continue}let e=Pe==="play"?Je[je].who==="him"&&Pt<=0&&rt>=Ge-1e-4:Pe==="dead"&&ci>=.45&&ye.serve!==ye.seat&&rt>=Ge-.02;if(n.k==="c"){if(!e)return;ye.rx.shift(),i1("set"),Pt=uc,Qf.copy(Le.position),em.copy(Le.position).add(at(0,.085,.045))}else{if(n.act==="set"){if(!(Pe==="play"&&Pt>0&&Pt<=.001))return}else{if(!e)return;i1(n.act,n.shot)}ye.rx.shift(),gM(n)}}}function yM(n){Pe="dead",ci=-99,Pt=0,on=null,wn=null,Xt.set(0,-gr,0),Ke.tot[n]["="]++,Ke.hash=0,ca(),Cs({k:"f",why:n}),De.cue("")}function xM(){let n=ye.serve===ye.seat;je=ye.tre?n?0:3:n?2:5,rt=0,Ge=1,Pt=0,yn=!0,on=wn=null,ye.free=!0,ye.asked=0,ye.hard=!1,ye.q=1,Ke.rally=0,Wa=0,n?([Fn,Un]=Hn.me,Ha(),li={act:"set",p:gt.predict("set",Fn,Un,Ft),r:Ft},ur.copy(oi(li.p.clone())),Go().cut(_t.act,_t.t,"set",1)):([Mn,_n]=Hn.him,Ha(),cr={act:"set",p:St.predict("set",Mn,_n,Ft),r:Ft},ur.copy(cr.p),ur.z-=$n,St.mover.cut(en.act,en.t,"set",1)),De.cue("")}function _M(){Pe="play",Le.position.copy(ur),ka=2,cm(),li.p=oi(Le.position.clone()),Tc(_t,"set"),Go().cut("set",0,Je[jo(je)].act,2),ws=null,pc=1,Gt.hit("set",.5,!0),Cs({k:"c"}),im("set","me",1)}function Xf(n){De.contro(null),Pe="dead",ci=-1e9,Pt=0,on=wn=null,ye.rx.length=0,ca(),De.cue(""),De.clear(),De.hold(n)}function E1(n){ye.n=n.n,ye.serve=n.serve,ye.score=n.score,ye.rx.length=0,ye.over=!1,Pe="dead",ci=-1.25,mt.set(0,0,0),Xt.set(0,-gr,0),Pt=0,on=wn=Di=null,ca(),De.hold(""),De.score(ye),De.say("+",n.serve===ye.seat?"Batti tu":`Batte ${wi()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function MM(n){let e=Ur.cfg;Ut=e.mode,Zn.mode=Ut,ju=nm[Ut?1:0],gt.run=St.run=Ut>0,Je=e.tre?iM:Zf,ye={w:Nn,tre:e.tre,seat:Ur.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},Nn.active=!0,Ke=Eu(3,Ut,qn),Ke.vs=!0,Io(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,Dr=!1,gt.onStep=pm,St.onStep=(t,i)=>Gt.step(i,!1),document.activeElement?.blur(),Hn.me=[0,Ut?-.4:0],Hn.him=[0,Ut?-.4:0],Fn=Un=Mn=_n=0,Le.position.set(0,Ft,-$n/2-.4),De.duel(null),De.titolo(""),(document.hidden||!document.hasFocus())&&De.notifica(`${wi()[1]} ha accettato`,"La partita sta per cominciare."),De.play(Ke),E1(n),ci=-2.95,De.clear(),De.contro(wi(),e,t=>{Gt.note(t?4:9,t?.11:.14),t||De.say("+",n.serve===ye?.seat?"Batti tu":`Batte ${wi()[1]}`,"Si va a 7, con due di scarto",1.6)})}function bM(n){let e=n.to===ye.seat;ye.n=n.n,ye.serve=n.serve,ye.score=n.score,ye.rx.length=0,Pe==="play"&&(mt.addScaledVector(Xt,rt),Xt.set(0,-gr,0)),Pe="dead",ci=n.win?-1.9:-1.35,Pt=0,on=wn=null,ca(),ye.over=n.win,n.win&&Cs({k:"s",tot:Ke.tot,top:Ke.top,best:Ke.bestRally}),De.cue(""),De.score(ye);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";De.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${wi()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function C1(){Pe="over",Lt.zone=!1,Lt.live=!1,Nn.active=!1,De.endVs({score:ye.score,seat:ye.seat,names:wi(),mine:{tot:Ke.tot,top:Ke.top},his:ye.his,best:Ke.bestRally,cfg:ye.cfg,resa:ye.resa,fluido:N1(),solo:Qe.fluido}),De.hold(""),!ye.resa&&ye.score[ye.seat]>ye.score[1-ye.seat]&&Gt.fanfare()}async function R1(n){if(n.place!==qn&&await Ga(n.place),await vc(n.ball),Ut=n.mode,Zn.mode=n.mode,Pe==="menu"||Pe==="over"){let e=Zn.mode;Va(1/60),gm(),pr(1/60),Zn.mode=e}}async function um(){if(Ef=!0,!ac){for(;Ef;){Ef=!1,ac=R1(Ur.cfg);try{await ac}catch(n){console.error(n),De.duelNote("La sala non si carica, riprova"),ac=null;return}ac=null}Nn&&Zo&&!document.hidden&&Nn.tx({k:"ok"})}}function SM(n){if(n.k==="room"){let e=1-n.seat,t=Ur,i=n.on[e],r=i&&n.ready[e];Ur=n,!ye&&!Mc&&n.phase==="lobby"&&(r&&!t?.ready[e]?r1(1):i&&!t?.on[e]?r1(0):!i&&t?.on[e]&&De.titolo("")),De.duelRoom(n,wi(),Mc),ye&&Pe==="over"&&De.rematch(n,wi()),Zo&&!n.ready[n.seat]&&(n.phase!=="end"||ye?.bis)&&um();return}if(n.k==="go"){if(!Ur)return;!ye||ye.over||Pe==="over"?MM(n):E1(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];Nn=null,ye&&dm(),De.duel({guest:!0,dead:e});return}if(n.k==="bye"){ye&&Pe==="over"&&De.rematch(null,wi());return}if(!ye){n.k==="giu"&&De.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?Pe!=="over"&&Xf("Linea caduta, mi ricollego"):n.k==="wait"?Pe!=="over"&&Xf(n.who===ye.seat?"Riprendo la partita":n.off?`${wi()[1]} si \xE8 scollegato, aspetto che torni`:`${wi()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?fM(n)&&ye.rx.length<12?ye.rx.push(n):window.SCARTO=n:n.k==="p"?bM(n):n.k==="via"?(Pe!=="over"&&(ye.resa=!0,C1()),De.rematch(null,wi())):n.k==="s"&&(ye.his=n,Pe==="over"&&De.hisStats(n))}function r1(n){let e=wi()[1]==="Avversario"?"Il tuo avversario":wi()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>Gt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}De.titolo(t),(document.hidden||!document.hasFocus())&&De.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function wM(){document.hidden?(Nn.tx({k:"away"}),ye&&Pe!=="over"&&Xf("")):(Nn.nudge(),ye&&(Lt.live=Pe!=="over"),Zo&&(Pe!=="over"||ye?.bis)&&um())}function TM({code:n,guest:e,name:t,tre:i}){Mc=!!e,Zo=!e;let r=n||Ov();return Nn?.close(),Nn=Gv(r,()=>({n:Qe.nome||"",host:!Mc,cfg:{mode:Qe.mode,tre:Qe.tre,place:Qe.place,ball:Qe.ball}}),SM),Vv(r)}function AM(){Io(),Zo=!0,Nn?.tx({k:"nome",n:Qe.nome||""}),um()}function EM(){ta(Qe),Nn&&!Mc&&!ye&&Nn.tx({k:"cfg",cfg:{mode:Qe.mode,tre:Qe.tre,place:Qe.place,ball:Qe.ball}})}function CM(){ye&&(ye.bis=!0,Nn?.tx({k:"ok"}))}async function dm(){let n=ye;Nn?.bye(),Nn=Ur=null,Zo=!1,ye=null,De.contro(null),De.titolo(""),Je=Zf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),De.hold(""),De.duel(null),(n||qn!==Qe.place||Uu!==Qe.ball||Zn.mode!==Qe.mode)&&(Pe="menu",Lt.live=!1,ca(),fm(),Ac(),De.menu(!1),si=aa=0,await R1(Qe).catch(()=>{}))}function RM(){lm=!1,Pe="over",Lt.zone=!1,Lt.live=!1;let n=Pv(Qe,Ke);De.end(Ke,n),n.promo&&Gt.fanfare()}var LM=()=>wc,PM=()=>Je[je].act==="dig"?Ii:Kf;function a1(){let n=Je[je];Tc(en,n.act),St.mover.cut(n.act,0,Je[jo(je)].act,2),Pr=n.act==="spike"?fr:null,Gt.hit(Pr==="tip"?"set":n.act,Pr==="roll"?.45:Pr==="cut"?.75:.92,!1),im(n.act,"him")}var sc=at();function IM(n){let e=Je[je],t=Pe==="play"&&e.who==="me"&&!yn&&!wn&&Pt<=0&&Ge-rt<.8&&!y1();t&&(qe.toScreen($t,sc),De.at(sc.x,sc.y)),De.marker(t?{x:sc.x,y:sc.y,left:Ge-rt,win:Ho(e.act,0)}:null,n)}var DM=()=>Pe!=="play",oc=at(0,-9,0),s1=at(),o1=at(),Cf=0,Rf=at(),oa=at(1,.2,0).normalize(),lc=at(),ka=3,Lf=0,pc=0,Pf=0,zo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),dn={y:zo(4.2,.72),pitch:zo(4.6,.7),roll:zo(4,.72),yaw:zo(4.4,.72),x:zo(3.6,.8),z:zo(3.4,.75)},Li=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function pm(n,e){dn.y.v-=.14*e,dn.pitch.v-=.05*e,dn.roll.v+=n*.06*e,Gt.step(e,!0)}var Bo=(n,e,t,i)=>Math.sin(Ss*n*.09+i)*.6+Math.sin(Ss*e*.09+i*2.1)*.4;function UM(n,e,t,i){let r=Pe==="play"&&Je[je].who==="me"&&t==="spike"&&!yn&&Pt<=0;_c&&r&&!wn&&(Oa=Math.min(1,Oa+e/uM));let a=r&&(_c||wn)?At(wn?wn.p:Oa,0,1):0;Ba+=(a-Ba)*(1-Math.exp(-e*(a>Ba?14:9)));let s=Ba*(1-At(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function l1(n,e,t,i){let r=At(e,.4,.85)*At(t,.35,.95),a=i?1:.4,s=Math.sin(Ss*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Ss*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Ss*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Ss*1.9+i+.5),n}function c1(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=At(t.t,0,.07)*(1-At(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function FM(n,e,t){if(e!=="spike"||!Si[fr].time||t>.6)return n;let i=At(.6-t,0,.28)*(fr==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var h1=(n,e,t)=>n+Yt.clamp(e-n,-9*t,14*t);function Va(n){let e=n;xi>0?(xi-=n,e=n*.03):dc>0&&(dc-=n,e=n*Yt.lerp(1,.32,Sn(dc/.17,0,1)));let t=(_,P)=>_&&P<.34?_==="tip"?.45:_==="roll"?.72:1:1;ye&&vM(),Ss+=e,en.t+=e*t(Pr,en.t),_t.t+=e*t(ws,_t.t);{let _=Ke.zone&&Pe==="play"?1:0;sa+=(_-sa)*(1-Math.exp(-n*(_?2.2:5))),sa<.002&&(sa=0),gc.zone=Ui.zone=qe.zone=sa,_&&(Gf-=n)<=0&&(Gf=1.05,Gt.heart())}if(Pe==="play"&&Pt>0){Pt-=e;let _=1-Math.max(0,Pt)/uc;Le.position.lerpVectors(Qf,em,_*_),Le.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Pt<=0&&ye&&Je[je].who==="him"?Pt=5e-4:Pt<=0&&(ka=.8,x1((je+1)%6,Le.position.clone(),zf),zf=1,ye&&A1("set"))}else if(Pe==="play"){let _=Je[je],P=ye&&_.who==="him";P?rt=mM(n,e):rt+=e*(wn?wn.rate:1);let N=(_.act==="dig"?.045:.12)/Math.hypot(mt.x+Xt.x*Ge,mt.y+Xt.y*Ge,mt.z);_1(P&&rt>=Ge?Ge+N*(1-Math.exp(-Math.max(0,Xi()-ye.due)/N)):rt<=Ge?rt:_.who==="me"?Ge+N*(1-Math.exp((Ge-rt)/N)):Ge,Rf),Le.position.copy(Rf),on&&rt>=on.k?pM():(_.who==="me"&&!yn&&rt>Ge&&(li.p.copy(oi(Rf.clone())),li.p.y-=si),wn&&rt>=Ge?(rt=Ge,Le.position.copy($t),b1(wn.p,wn.err)):P?Xi()-Math.max(ye.due,ye.asked||0)>3.5&&(ye.asked=Xi(),Cs({k:"x"})):_.who==="him"&&rt>=Ge?(Le.position.copy($t),Di?dM():a1()):_.who==="me"&&!yn&&rt>Ge+Ho(_.act,1)&&(yn=!0,Tc(_t,_.act),_t.t=rt-Ge,De.miss("Non l'hai toccata"),Gt.swing(),xn.copy(Le.position),mt.addScaledVector(Xt,rt),rt=0,om()))}else if(Pe==="dead")if(ci+=e,ci<.45&&ci-e<=.45)mt.y-=gr*e,Le.position.addScaledVector(mt,e),Le.position.y<Ft&&(Le.position.y=Ft,mt.y<-.6&&Gt.bounce(Math.min(1,-mt.y/6)),Bu?(mt.y*=-.16,mt.x*=.35,mt.z*=.35):(mt.y*=-.62,mt.x*=.8,mt.z*=.8));else{if(ye?.over){C1();return}if(lm){RM();return}ci-e<.45&&(De.clear(),M1()),rt+=e;let _=Math.min(1,rt/Ge),P=_<.35?0:(_-.35)/.65;Le.position.set(ur.x,ur.y,ur.z);let N=1.08;_<.35?Le.position.y=N:Le.position.y=N+(ur.y-N)*P+4*.55*P*(1-P);let k=ye&&ye.serve===ye.seat;Le.position.z+=(k?-.1:.1)*(1-P),ye?_>=1&&k?_M():rt>Ge+4&&Xi()-(ye.asked||0)>4&&(ye.asked=Xi(),Cs({k:"x"})):_>=1&&(Pe="play",Le.position.copy(ur),ka=2,a1())}else Pe==="menu"&&Le.position.set(0,1.05,-$n+.32);Le.rotateOnWorldAxis(oa,e*ka),Ir.v*=Math.exp(-e*26),g1(),Fu.copy(mt),Pe==="play"&&Fu.addScaledVector(Xt,rt),Y_(Fu.length()),yc.position.set(Le.position.x,.006,Le.position.z),yc.material.opacity=dr?0:Yt.clamp(1-Le.position.y/4,.15,1),Zn.update(e),Ui.tick(e),cM(e);let i="set",r=9,a="spike",s=9;if(Pe==="play"){if([i,r]=Qv("him"),[a,s]=Qv("me"),Je[je].who==="me"&&yn&&Pt>0)s=9;else if(Je[je].who==="me"&&!yn){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else Pe==="dead"&&ci>=.45&&(ye&&ye.serve===ye.seat?(a="set",s=Math.max(.001,Ge-rt)):r=Math.max(.001,Ge-rt));if(Pe==="play"&&Pt>0)if(Je[je].who==="him"){let _=jo(je);i=Je[_].act,r=9}else a=Je[jo(je)].act,s=9;St.feet(e,en.act,en.t,en.id,i,r,"n"+Vf+i+(Pe==="dead"),Mn,_n);{let _=Jv(en,i,r),P=Jv(_t,a,s);si>.05&&P<=.05&&pm(1,1.5),aa>.05&&_<=.05&&Gt.step(1,!1),aa=_,si=P,As.position.y=aa,Es.position.y=si,St.air=At(aa,.02,$o*.75),gt.air=At(si,.02,$o*.75)}lc.copy(Le.position),lc.z+=$n,lc.y-=aa;let o=Math.max(cr&&i===cr.act&&r<9?ef(i,0,r):0,en.act&&en.t<.2?1-At(en.t,en.act==="set"?uc:0,en.act==="set"?.18:.11):0);Lf=h1(Lf,o,e);let l=cr?{...cr,p:en.t<.2&&Pt>0&&Je[je].who==="him"?lc:cr.p}:null;St.pose(Kv(c1(FM(l1(St.mover.update(e,en.act,en.t,i,r),en.t,r,1.3),i,r),Pr,en,Yo),en,i,r),e,lc,l,Lf);let c=Math.max(li&&a===li.act&&(!yn||Pe==="dead"&&ye&&ci>=.45)&&s<9?ef(a,0,s):0,_t.t<.2?1-At(_t.t,_t.act==="set"?uc:0,_t.act==="set"?.2:.11):0);pc=h1(pc,c,e),gt.feet(e,_t.act,_t.t,_t.id,a,s,"m"+Vf+a+(Pe==="dead"),Fn,Un);let h=l1(Go().update(e,_t.act,_t.t,a,s),_t.t,s,0),u=oi(Le.position.clone());u.y-=si,UM(h,e,a,s),c1(h,ws,_t,wc),Kv(h,_t,a,s),gt.pose(h,e,u,li?{...li,p:Pt>0&&Je[je].who==="me"?u:li.p}:null,pc);for(let[_,P]of[[0,"L"],[1,"R"]]){let N=zu[_],k=n/4;for(let W=0;W<4;W++)N.v+=(-7100*N.x-58*N.v)*k*(xi>0?.12:1),N.x+=N.v*k*(xi>0?.12:1);gt.side[P].arm.jolt=N.x}nM(),eM(gt,or),or.y+=si,Sc.position.set(or.x,or.y+.02,or.z+.17);for(let _ in dn){let P=dn[_],N=4,k=e/N;for(let W=0;W<N;W++)P.v+=(-P.k*P.x-P.c*P.v)*k,P.x+=P.v*k}let d=Le.position.x-or.x,p=Le.position.y-or.y,m=Math.max(.8,or.z-Le.position.z),v=Pe==="play"&&Je[je].who==="me",f=v&&Je[je].act==="dig"&&!yn?At(-(Ge-rt),-.45,-.12):_t.act==="dig"&&_t.t<.5?1-At(_t.t,.25,.5):0,g=Pe==="menu"?-.03:Sn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&_t.act==="set"&&Pt>0||v&&Je[je].act==="set"&&!yn?At(-(Ge-rt),-.65,-.15):_t.act==="set"&&_t.t<.3?1-At(_t.t,.1,.3):0;g+=(.16-g)*y;{let _=ye?.tre&&v&&!yn&&Je[(je+5)%6].who==="me"&&Pt<=0?At(Ge-rt,.1,.34):0;Pf+=(_-Pf)*(1-Math.exp(-e*9)),g+=(Sn(Math.atan2(p,m)*.62,-.1,.62)-g)*Pf}hc+=(f-hc)*(1-Math.exp(-e*9)),qe.back=.4-.33*hc-.12*y,wf+=(g-wf)*(1-Math.exp(-e*8)),Tf+=(Sn((-Math.atan2(d,m)-gt.face)*(v&&Je[je].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Tf)*(1-Math.exp(-e*8));let x=At(gt.hip.distanceTo(s1)/Math.max(e,.001),.6,2.2);s1.copy(gt.hip),Cf+=(x-Cf)*(1-Math.exp(-e*7));let M=Li*(9e-4+.0016*Cf),C=new Ln().setFromQuaternion(gt.W[2],"YXZ");{let _=Math.max(1-At(_t.t,.2,.45),v&&!yn?At(-(Ge-rt),-.4,-.15):0),P=oc.distanceTo(or)>.6;oc.lerp(or,P?1:1-Math.exp(-e*Yt.lerp(11,60,_)))}sn.position.set(oc.x+dn.x.x*Li+Bo(17,29,43,1)*M*.8,oc.y+dn.y.x*Li+Bo(19,31,47,2)*M*.9,oc.z+dn.z.x*Li+Bo(15,27,41,3)*M*.6),sn.rotation.set(wf+dn.pitch.x*Li+Bo(21,33,52,4)*M,gt.face+Tf+dn.yaw.x*Li+Bo(18,31,49,5)*M,-C.z*.45*Li+dn.roll.x*Li+Bo(16,28,45,6)*M*1.2),xi<=0&&(Of*=Math.exp(-n*6.2),cc*=Math.exp(-n*Yt.lerp(9,4.6,za)),cc<.06&&(cc=0)),kf*=Math.exp(-n*(xi>0?1:9)),Ms+=n,qe.kick=1-Sn(.115*Of*Li,0,.205)+.075*Ba*Li,qe.hit=kf*Li,qe.freeze=xi>0;{let _=w1*Li,P=Ms/.6;qe.toScreen(Wf,e1,ia),qe.rings[0].set(ia.x,ia.y,.19+(.45+.85*_)*(1-Math.exp(-Ms*4.2)),P<1?_*At(Ms,0,.07)*(1-P)**1.4:0),xi<=0&&(qf+=e),[.035,.08,.14].forEach((N,k)=>{let W=qf-N,Z=qe.rings[k+1];if(!T1||_<=0||W<=0||W>.46){Z.w=0;return}Af.copy(Wf).addScaledVector(S1,N);let Q=Af.distanceTo(sn.position);qe.toScreen(Af,e1,ia),Z.set(ia.x,ia.y,(Ft*1.35+.5*(1-Math.exp(-W*6)))/Math.max(.5,Q),_*.95*At(W,0,.08)*(1-W/.46)**1.4)}),qe.flutter.value.set(.0075*_*Math.exp(-Ms*5.5),Ms)}qe.rush=(dr?1:.6)*Li*(.045+.06*za)*cc,qe.toScreen(As.position.clone().setY(1.3),o1,qe.focus);let b=_t.act!=="set"&&!DM()?(.45+1.05*za)*(1-At(_t.t,.1+.08*za,.34+.16*za)):0,U=v&&!yn&&Je[je].act==="spike"?At(-(Ge-rt),-.15,-.03)*(.35+.95*Ba):0;{let _=Le.position.distanceTo(sn.position);qe.toScreen(Le.position,o1,ia),qe.keep.set(ia.x,ia.y,Ft/Math.max(.3,_)*1.25,xi>0?1:0),qe.him.copy(ai.him)}qe.shutter=.04*Math.max(b,U),qe.cap=xi>0?.05+.09*za:U>b?.08+.12*Ba:.07+.33*za,qe.ball.set(Le.position.x,Le.position.y,Le.position.z,Ft*(1-Ir.v*.3)),[[St,1],[gt,-1]].forEach(([_,P],N)=>["L","R"].forEach((k,W)=>{let Z=_.side[k].foot.p;ai.feet[N*2+W].set(Z.x*P,Z.y+(_.side[k].foot.lift||0)+(N?aa:si)*1,Z.z*P-(N?0:$n),.17)})),qe.cull.length||qe.cull.push({o:St.root,s:new Bn(at(),1.5)},{o:gt.root,s:new Bn(at(),.86)}),qe.cull[0].s.center.set(St.hip.x,1.1+aa,St.hip.z-$n),qe.cull[1].s.center.set(-gt.hip.x,.72+si,-gt.hip.z),ai.him.set(St.hip.x,0,St.hip.z-$n,mc),ai.ball.set(Le.position.x,Le.position.y,Le.position.z,Ft),IM(n)}var mr=null,jf=0,Yu=null,la=[],Jo=new Set;function NM(){for(let o of["Down","Up","Left","Right"])if(Jo.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=la.findIndex(o=>n-o[0]<140),t=la.at(-1),i=la[Math.max(0,e-1)];if(la=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var fm=()=>{mr=null,hi=[0,0]},pn=null,u1=(n,e)=>{let t=n/(pn?44:70),i=-e/(pn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Ac=()=>{pn=null,hi=[0,0],De.stick(null)};addEventListener("pointerdown",n=>{if(Pe==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!pn&&n.clientX<innerWidth*.42){pn={id:n.pointerId,o:[n.clientX,n.clientY]},De.stick(pn.o,pn.o);return}qi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(Pe==="menu"||Pe==="over"||Dr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!pn&&n.clientX<innerWidth*.42){pn={id:n.pointerId,o:[n.clientX,n.clientY]},De.stick(pn.o,pn.o);return}mr===null&&(Yu=n.pointerId,mr=n.clientX,jf=n.clientY,la=[[performance.now(),mr,jf]],rm())}});addEventListener("pointermove",n=>{if(pn&&n.pointerId===pn.id){hi=u1(n.clientX-pn.o[0],n.clientY-pn.o[1]),De.stick(pn.o,[n.clientX,n.clientY]);return}if(qi&&n.pointerId===qi.id){let e=2.6/Math.min(innerWidth,innerHeight);tn.yaw-=(n.clientX-qi.x)*e,tn.pitch=Sn(tn.pitch-(n.clientY-qi.y)*e,-1.2,1.25),qi.x=n.clientX,qi.y=n.clientY;return}mr===null||n.pointerId!==Yu||(la.push([performance.now(),n.clientX,n.clientY]),la.length>40&&la.shift(),n.pointerType!=="touch"&&(hi=u1(n.clientX-mr,n.clientY-jf)),Math.abs(n.clientX-mr)>42&&(xc=Math.sign(n.clientX-mr)))});addEventListener("pointerup",n=>{if(qi?.id===n.pointerId){qi=null;return}if(pn&&n.pointerId===pn.id){Ac();return}n.pointerId===Yu&&mr!==null&&(la.push([performance.now(),n.clientX,n.clientY]),mr=null,pn||(hi=[0,0]),am())});addEventListener("pointercancel",n=>{qi?.id===n.pointerId&&(qi=null),pn&&n.pointerId===pn.id?Ac():n.pointerId===Yu&&(mr=null,pn||(hi=[0,0]),ca())});var Ko=new Set,Yf={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},L1=()=>{let n=0,e=0;for(let i of Ko)n+=Yf[i][0],e+=Yf[i][1];let t=Math.hypot(n,e)||1;hi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{P1=e.shiftKey});addEventListener("keydown",n=>{Yf[n.code]&&(Ko.add(n.code),L1())});addEventListener("keyup",n=>{Ko.delete(n.code)&&L1()});addEventListener("blur",()=>{Ko.clear(),Jo.clear(),fm(),ca()});addEventListener("keydown",n=>{if(n.code==="Space"&&Pe==="visit"){n.preventDefault();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((Pe==="menu"||Pe==="over")&&Ec&&!Dr&&!ye&&!De.panel()&&n.target.tagName!=="INPUT"?$u():Dr||rm())),n.code.startsWith("Arrow")&&(Jo.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(xc=-1),n.code==="ArrowRight"&&(xc=1),n.code==="Escape"&&!De.panel()&&(Dr?F1():Cc())});addEventListener("keyup",n=>{n.code==="Space"&&am(),Jo.delete(n.code)});var Ec=!1;function $u(){Ec&&(Io(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,Dr=!1,gt.onStep=pm,St.onStep=(n,e)=>Gt.step(e,!1),document.activeElement?.blur(),hM())}function zM(n){dr=n,bn.castShadow=dr,gc.fine=dr,Wo(),q_("q").textContent="Qualit\xE0: "+(dr?"alta":"veloce")}var P1=!1,qi=null,If=0,I1=1,D1=n=>{for(let e of[As,Es,qu,Le,Sc,yc])e.visible=!n;if(n)for(let e of Ou)e.visible=!1};async function mm(){await yu().catch(()=>{}),an.relief.value=dr?1:0,an.ampio.value=matchMedia("(pointer:coarse)").matches&&(Qe.place==="panini"||Qe.place==="mandela")?0:1,gc.vicino=!0,qn==="palestra"?tn.gym():(await tn.load(qn,Wn,bs),tn.place(Ui.cfg),qn==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{tn.spots[t]&&(tn.spots[t].name=e)})),Io(),Gt.passi(),Lt.live=!0,Lt.vol=Qe.vol/100,Lt.zone=!1,Pe="visit",Dr=!1,D1(!0);let n=qn!=="palestra";tn.group.visible=n,Ui.walls=!n,Zn.mode=1,sa=0,gc.zone=Ui.zone=qe.zone=0,I1=qe.dof,qe.dof=0;for(let e of ai.feet)e.set(0,-9,-900,.16);ai.him.set(0,0,-900,1.78),ai.ball.set(0,-9,-900,.1),qe.him.copy(ai.him),qe.rig=null,Object.assign(qe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of qe.rings)e.w=0;qe.keep.w=0,tn.go(0),De.visit(tn.spots.map(e=>e.name),e=>tn.go(e)),document.activeElement?.blur()}function U1(){Pe="menu",gc.vicino=!1,an.relief.value=0,qe.kick=1,D1(!1),tn.group.visible=!1,Ui.walls=!0,Zn.mode=Qe.mode,qe.dof=I1,qe.rig=Xo,Lt.live=!1,qi=null,hi=[0,0],Ko.clear(),Ac(),De.menu(!1),Va(1/60)}function Gu(n){Zn.update(n),Ui.tick(n);let e=Jo,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);tn.yaw+=t*1.7*n,tn.pitch=Sn(tn.pitch+i*1.2*n,-1.2,1.25);let r=tn.update(n,hi[0],hi[1],P1);If+=r,If>.78&&(If=0,Gt.step(.7,!0,tn.sotto())),tn.eye(sn.position),sn.rotation.set(tn.pitch,tn.yaw,0)}function Cc(){if(Pe==="visit"){U1();return}if(ye){Xi()-(ye.esc||-9)<3?dm():(ye.esc=Xi(),De.note("Tocca di nuovo per abbandonare la sfida"));return}Pe!=="play"&&Pe!=="dead"||(Dr=!0,ca(),fm(),Ac(),Lt.zone=!1,Lt.live=!1,De.menu(!0))}function F1(){Dr=!1,Lt.live=!0,document.activeElement?.blur(),document.body.className="play"+(Ke.zone?" zone":""),Lt.zone=!!Ke.zone}var De=Nv({save:Qe,go:$u,resume:F1,pause:Cc,onCat:()=>ta(Qe),onVisit:()=>mm(),duel:{can:Mf,open:TM,accept:AM,change:EM,leave:()=>dm(),again:CM},onPick:async(n,e)=>{n==="mode"?(Qe.mode=e,ta(Qe),Zn.mode=e):n==="place"?(await Ga(e),Qe.place=e,ta(Qe)):(await vc(e),Qe.ball=e,ta(Qe)),Ec&&(Va(1/60),n!=="mode"&&gm(),pr(1/60))},audio:n=>{Qe.vol=n,ta(Qe),Lt.vol=n/100},toggles:{q:()=>(qe.scale=1,ko=0,zM(!dr),"Qualit\xE0: "+(dr?"alta":"veloce")),lens:()=>(qe.wide=!qe.wide,Wo(),"Ottica: "+(qe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(Nn){wM(),document.hidden&&ye&&Lt.sleep();return}document.hidden?(Pe==="visit"?(Ko.clear(),Jo.clear(),hi=[0,0]):Cc(),Lt.sleep()):Pe==="visit"&&(Lt.live=!0)});function gm(){let n=[];Nt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),qe.warm=!0,pr(1/60),pr(1/60),qe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Df=performance.now(),fc=!1,ko=0,d1=0,Oo=[],lr={n:0,s:0,k:0,di:null},N1=()=>lr.n>300?{fps:Math.round(lr.n/lr.s),salti:Math.round(lr.k/lr.s*60)}:null;function BM(n){let e=ye||"solo";if(lr.di!==e){let t=lr.di==="solo"&&N1();t&&(Qe.fluido=t),Object.assign(lr,{n:0,s:0,k:0,di:e})}lr.n++,lr.s+=n,n>.025&&lr.k++}function $f(n){let e=(n-Df)/1e3,t=Math.min(.05,e);if(Df=n,(Pe==="menu"||Pe==="over")&&e<.08&&!fc){Df=n-e*1e3,requestAnimationFrame($f);return}if(Pe==="visit"&&!fc)Gu(t),pr(t);else if(!fc&&!Dr&&!De.busy&&Xo.length&&(Pe==="play"&&e<.5&&BM(e),Va(t),pr(t),Pe==="play"&&e<.25&&ko<3&&(Oo.push(e),Oo.length>=150&&Je[je].who==="him"&&Je[je].act!=="dig"))){Oo.sort((r,a)=>r-a);let i=Oo[Oo.length>>1];Oo.length=0,ko&&Math.abs(i-d1)<.0012?(ko=9,qe.scale=1,Wo()):i>.025&&ko<2&&(ko++,d1=i,qe.scale*=.86,Wo())}requestAnimationFrame($f)}var OM=async()=>{await vc(Qe.ball).catch(()=>(Qe.ball="v200w",vc())),Qe.place!=="palestra"&&await Ga(Qe.place).catch(()=>(Qe.place="palestra",Ga("palestra"))),Zn.mode=Qe.mode},Uf=0,Ff=n=>n.then(e=>(Uf++,window.avvio?.(.42+Uf*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][Uf]),e));window.avvio?.(.42);Promise.all([Ff(K_()),Ff($_()),Ff(OM())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),Ec=!0,Va(1/60),gm();{let n=Mf&&kv();n&&De.duel({guest:!0,code:n})}if(De.ready(),requestAnimationFrame($f),location.hash.startsWith("#misura")){let n=Qe.place;fc=!0,zv({gl:Wn.getContext(),relief:e=>{an.relief.value=e},async play(e){await yu(),await Ga(e),Qe.place=e,$u();for(let t=0;t<30;t++)Va(1/60);for(let t=0;t<4;t++)pr(1/60)},playStep(){Va(1/900),pr(1/60)},stop(){Pe!=="menu"&&Cc()},async visit(e){await mm(),tn.go(2);for(let t=0;t<4;t++)Gu(1/60),pr(1/60)},visitStep(){tn.yaw+=.012,Gu(1/60),pr(1/60)},leave(){U1(),Qe.place=n}},xs.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),De.fail("Errore di caricamento")});Wn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(ta(Qe),location.reload()):(Cc(),De.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={ora:async n=>($g(n),await Ga(qn),vu.el),vs:()=>ye,filo:()=>Nn,judged:()=>yn,due:()=>ye&&ye.due-Xi(),steps:()=>Je[je],setCharge:n=>{Oa=n},visit:tn,micU:an,loadMicro:yu,gl:()=>Wn.getContext(),enter:mm,stroll:(n,e=0,t=0)=>{hi=[e,t],Gu(n)},audio:Lt,pickBall:vc,lastNet:()=>v1,place:Ga,mode:n=>{Qe.mode=n},dbg:()=>({off:[+(-gt.hip.x+Fn).toFixed(2),+(gt.hip.z-Un).toFixed(2)],hoff:[+(St.hip.x-Mn).toFixed(2),+(St.hip.z-_n).toFixed(2)],jm:si,jh:aa,netAct:on,killAt:Di,kills:Ke.kills,balls:Ke.balls,cov:y1(),from:xn.toArray(),to:$t.toArray(),on:Xu()}),room:()=>[Lt.room,Lt.state],run:()=>Ke,ui:()=>De,save:()=>Qe,shots:()=>[Wi,fr,Yo],setHis:(n,e=1)=>{fr=n,Yo=e},ball:()=>Le.position.toArray(),zone:()=>sa,over:()=>Pe==="over",look:(n,e,t)=>{let i=St;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Pa[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,at(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,Ft),a=r.clone().add(at(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Le.position.copy(a),Le.position.z-=$n,g1(),i.pose(Xl(n,e,new Float64Array(29)),1,a,null,0);let s=sn.position.clone(),o=sn.fov;qe.wide=!1,sn.fov=34,sn.aspect=innerWidth/innerHeight,sn.updateProjectionMatrix(),t?sn.position.set(4.2,1.15,-$n+.2):sn.position.set(0,1.25,-$n+4.4),sn.lookAt(0,1.1,-$n+.15),qu.visible=Es.visible=!1,Wn.render(Nt,sn)},start:()=>$u(),hit:sm,press:rm,letGo:am,charge:()=>[Oa,Ba],step:n=>Va(n),cam:()=>[sn,qe],gap:()=>{let n=ql(_t.act,gt.side.L.arm,gt.side.R.arm,Ft),e=oi(Le.position.clone());return n.distanceTo(e)*100},pend:()=>wn,my:()=>_t,arms:()=>(sn.updateMatrixWorld(),qe.arms(1/60),Xo),draw:n=>pr(n),manual:n=>fc=n,rig:()=>St,self:()=>gt,CLIPS:Pa,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[St,gt])e.root.updateWorldMatrix(!0,!0);return{st:Pe,step:je,kL:St.side.L.foot.k,kR:St.side.R.foot.k,sL:gt.side.L.foot.k,sR:gt.side.R.foot.k,fk:["L","R"].map(e=>n(St,e)),sk:["L","R"].map(e=>n(gt,e)),w:St.side.R.arm.wrist.toArray(),hip:St.P[0].toArray(),mhip:gt.P[0].toArray(),mw:gt.side.R.arm.wrist.toArray(),eye:or.toArray(),cam:sn.position.toArray().concat(sn.rotation.toArray().slice(0,3)),b:Le.position.toArray(),kmh:Ii,hs:xi}},info:()=>({hold:Pt,state:Pe,step:je,left:Ge-rt,streak:Wa,score:Jf,ready:Ec,kmh:Ii,tris:Wn.info.render.triangles,calls:Wn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
