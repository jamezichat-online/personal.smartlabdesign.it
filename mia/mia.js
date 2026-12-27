var gi=Uint8Array,_s=Uint16Array,s1=Int32Array,Kf=new gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qf=new gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o1=new gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),em=function(n,e){for(var t=new _s(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new s1(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},tm=em(Kf,2),nm=tm.b,l1=tm.r;nm[28]=258,l1[258]=28;var im=em(Qf,0),c1=im.b,j_=im.r,zu=new _s(32768);for(Lt=0;Lt<32768;++Lt)Mr=(Lt&43690)>>1|(Lt&21845)<<1,Mr=(Mr&52428)>>2|(Mr&13107)<<2,Mr=(Mr&61680)>>4|(Mr&3855)<<4,zu[Lt]=((Mr&65280)>>8|(Mr&255)<<8)>>1;var Mr,Lt,Fo=(function(n,e,t){for(var i=n.length,r=0,a=new _s(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new _s(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new _s(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[zu[u]>>l]=c}else for(o=new _s(i),r=0;r<i;++r)n[r]&&(o[r]=zu[s[n[r]-1]++]>>15-n[r]);return o}),zo=new gi(288);for(Lt=0;Lt<144;++Lt)zo[Lt]=8;var Lt;for(Lt=144;Lt<256;++Lt)zo[Lt]=9;var Lt;for(Lt=256;Lt<280;++Lt)zo[Lt]=7;var Lt;for(Lt=280;Lt<288;++Lt)zo[Lt]=8;var Lt,rm=new gi(32);for(Lt=0;Lt<32;++Lt)rm[Lt]=5;var Lt;var h1=Fo(zo,9,1);var u1=Fo(rm,5,1),Nu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},zi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Fu=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},d1=function(n){return(n+7)/8|0},p1=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new gi(n.subarray(e,t))};var f1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Bi=function(n,e,t){var i=new Error(e||f1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Bi),!t)throw i;return i},m1=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,m=e.d,v=e.m,p=e.n;if(!r||h&&!f)return o?new gi(0):t.subarray(0,e.b||0);o&&(t=new gi(r*3));var g=function(O){var R=t.length;if(O>R){var L=new gi(Math.max(R*2,O));L.set(t),t=L}};do{if(!f){h=zi(n,u,1);var y=zi(n,u+1,3);if(u+=3,y)if(y==1)f=h1,m=u1,v=9,p=5;else if(y==2){var T=zi(n,u,31)+257,E=zi(n,u+10,15)+4,b=T+zi(n,u+5,31)+1;u+=14;for(var N=new gi(b),B=new gi(19),G=0;G<E;++G)B[o1[G]]=zi(n,u+G*3,7);u+=E*3;for(var Z=Nu(B),ee=(1<<Z)-1,J=Fo(B,Z,1),G=0;G<b;){var te=J[zi(n,u,ee)];u+=te&15;var x=te>>4;if(x<16)N[G++]=x;else{var re=0,ne=0;for(x==16?(ne=3+zi(n,u,3),u+=2,re=N[G-1]):x==17?(ne=3+zi(n,u,7),u+=3):x==18&&(ne=11+zi(n,u,127),u+=7);ne--;)N[G++]=re}}var j=N.subarray(0,T),X=N.subarray(T);v=Nu(j),p=Nu(X),f=Fo(j,v,1),m=Fo(X,p,1)}else Bi(1);else{var x=d1(u)+4,M=n[x-4]|n[x-3]<<8,C=x+M;if(C>r){l&&Bi(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(C,x+t.length-d)),d),e.b=d+=M,e.p=u=C*8,e.f=h;continue}if(u>s){l&&Bi(0);break}}c&&g(d+131072);for(var $=(1<<v)-1,Y=(1<<p)-1,K=u;;K=u){var re=f[Fu(n,u)&$],Q=re>>4;if(u+=re&15,u>s){l&&Bi(0);break}if(re||Bi(2),Q<256)t[d++]=Q;else if(Q==256){K=u,f=null;break}else{var pe=Q-254;if(Q>264){var G=Q-257,se=Kf[G];pe=zi(n,u,(1<<se)-1)+nm[G],u+=se}var S=m[Fu(n,u)&Y],A=S>>4;S||Bi(3),u+=S&15;var X=c1[A];if(A>3){var se=Qf[A];X+=Fu(n,u)&(1<<se)-1,u+=se}if(u>s){l&&Bi(0);break}c&&g(d+131072);var F=d+pe;if(d<X){var k=a-X,D=Math.min(X,F);for(k+d<0&&Bi(3);d<D;++d)t[d]=i[k+d]}for(;d<F;++d)t[d]=t[d-X]}}e.l=f,e.p=K,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=m,e.n=p)}while(!h&&(c||d<t.length));return d!=t.length&&o?p1(t,0,d):t.subarray(0,d)};var g1=new gi(0);var v1=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Bi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},y1=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function am(n,e){var t=v1(n),i=n.length-t-8,r=y1(n);return(i<0||r>i*1032)&&Bi(6,"invalid gzip data"),m1(n.subarray(t,-8),{i:2},e&&e.out||new gi(r),e&&e.dictionary)}var x1=typeof TextDecoder<"u"&&new TextDecoder,_1=0;try{x1.decode(g1,{stream:!0}),_1=1}catch{}var dc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?am(e):e).slice().buffer};var km=0,wd=1,Vm=2;var Td=1,xh=2,cr=3,Zs=0,oi=1,zt=2,ma=0,vl=1,Ad=2,Ed=3,Cd=4,_h=5,Js=100,Gm=101,Hm=102,Wm=103,qm=104,Mh=200,Xm=201,jm=202,Ym=203,bh=204,yl=205,$m=206,Zm=207,Jm=208,Km=209,Qm=210,e0=211,t0=212,n0=213,i0=214,Sh=0,wh=1,Th=2,xl=3,Ah=4,Eh=5,Ch=6,Rh=7,r0=0,a0=1,s0=2,Fr=0,o0=1,l0=2,c0=3,Lh=4,h0=5,u0=6,d0=7,dd="attached",p0="detached",Rd=300,ja=301,Ya=302,Ph=303,Ih=304,_l=306,kn=1e3,zs=1001,kc=1002,Ri=1003,f0=1004;var Ml=1005;var Sn=1006,Dh=1007;var Hi=1008;var Wi=1009,Ld=1010,Pd=1011,Ks=1012,Uh=1013,ga=1014,jn=1015,Yn=1016,Nh=1017,Fh=1018,Qs=1020,Id=35902,m0=1021,g0=1022,pn=1023,v0=1024,y0=1025,Bs=1026,Oa=1027,eo=1028,zh=1029,x0=1030,Dd=1031;var Ud=1033,Bh=33776,Oh=33777,kh=33778,Vh=33779,Nd=35840,Fd=35841,zd=35842,Bd=35843,Od=36196,kd=37492,Vd=37496,Gd=37808,Hd=37809,Wd=37810,qd=37811,Xd=37812,jd=37813,Yd=37814,$d=37815,Zd=37816,Jd=37817,Kd=37818,Qd=37819,ep=37820,tp=37821,Gh=36492,np=36494,ip=36495,_0=36283,rp=36284,ap=36285,sp=36286;var jo=2300,Vc=2301,Oc=2302,pd=2400,fd=2401,md=2402;var M0=3201;var b0=0,S0=1,zr="",ln="srgb",ka="srgb-linear",Yo="linear",Nt="srgb";var Ba=7680;var w0=512,T0=513,A0=514,op=515,E0=516,C0=517,R0=518,L0=519,gd=35044;var lp="300 es",Va=2e3,$o=2001,Lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sm=1234567,Ns=Math.PI/180,Os=180/Math.PI;function va(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(qn[255&n]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[255&e]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[63&t|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[255&i]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function vd(n,e){return(n%e+e)%e}function Wo(n,e,t){return(1-t)*n+t*e}function Ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Gt={DEG2RAD:Ns,RAD2DEG:Os,generateUUID:va,clamp:lt,euclideanModulo:vd,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Wo,damp:function(n,e,t,i){return Wo(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(vd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(sm=n);let e=sm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ns},radToDeg:function(n){return n*Os},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:ri,denormalize:Ds},ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=r[0],p=r[3],g=r[6],y=r[1],x=r[4],M=r[7],C=r[2],T=r[5],E=r[8];return a[0]=s*v+o*y+l*C,a[3]=s*p+o*x+l*T,a[6]=s*g+o*M+l*E,a[1]=c*v+h*y+u*C,a[4]=c*p+h*x+u*T,a[7]=c*g+h*M+u*E,a[2]=d*v+f*y+m*C,a[5]=d*p+f*x+m*T,a[8]=d*g+f*M+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new We;function cp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P0(){let n=ks("canvas");return n.style.display="block",n}var om={};function $a(n){n in om||(om[n]=!0,console.warn(n))}function I0(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function D0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function U0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var lm=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cm=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M1(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Nt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(r.r=Fs(r.r),r.g=Fs(r.g),r.b=Fs(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Yo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Et=M1();function Cr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Fs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Ms,Gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=ks("canvas")),Ms.width=e.width,Ms.height=e.height;let i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Cr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Cr(t[i]/255)):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b1=0,Zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ou(r[s].image)):a.push(Ou(r[s]))}else a=Ou(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S1=0,rn=class n extends Lr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=va(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case zs:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case zs:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=Rd,rn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(f+1)/2,C=(g+1)/2,T=(h+d)/4,E=(u+v)/4,b=(m+p)/4;return x>M&&x>C?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=T/i,a=E/i):M>C?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=T/r,a=b/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=E/a,r=b/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends Lr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new rn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ca=class extends rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vs=class extends rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),T=Math.atan2(C,g*y);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}let M=o*y;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+v*M,p===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new U,hm=new ot,si=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Oi):Oi.fromBufferAttribute(a,s),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pc.copy(i.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),fc.subVectors(this.max,Bo),bs.subVectors(e.a,Bo),Ss.subVectors(e.b,Bo),ws.subVectors(e.c,Bo),ta.subVectors(Ss,bs),na.subVectors(ws,Ss),Ua.subVectors(bs,ws);let t=[0,-ta.z,ta.y,0,-na.z,na.y,0,-Ua.z,Ua.y,ta.z,0,-ta.x,na.z,0,-na.x,Ua.z,0,-Ua.x,-ta.y,ta.x,0,-na.y,na.x,0,-Ua.y,Ua.x,0];return!!Vu(t,bs,Ss,ws,fc)&&(t=[1,0,0,0,1,0,0,0,1],!!Vu(t,bs,Ss,ws,fc)&&(mc.crossVectors(ta,na),t=[mc.x,mc.y,mc.z],Vu(t,bs,Ss,ws,fc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Oi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},br=[new U,new U,new U,new U,new U,new U,new U,new U],Oi=new U,pc=new si,bs=new U,Ss=new U,ws=new U,ta=new U,na=new U,Ua=new U,Bo=new U,fc=new U,mc=new U,Na=new U;function Vu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Na.fromArray(n,a);let o=r.x*Math.abs(Na.x)+r.y*Math.abs(Na.y)+r.z*Math.abs(Na.z),l=e.dot(Na),c=t.dot(Na),h=i.dot(Na);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var w1=new si,Oo=new U,Gu=new U,Dn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w1.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(Gu)),this.expandByPoint(Oo.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Sr=new U,Hu=new U,gc=new U,ia=new U,Wu=new U,vc=new U,qu=new U,Pr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sr.copy(this.origin).addScaledVector(this.direction,t),Sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Hu.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(Hu);let a=.5*e.distanceTo(t),s=-this.direction.dot(gc),o=ia.dot(this.direction),l=-ia.dot(gc),c=ia.lengthSq(),h=Math.abs(1-s*s),u,d,f,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hu).addScaledVector(gc,d),f}intersectSphere(e,t){Sr.subVectors(e.center,this.origin);let i=Sr.dot(this.direction),r=Sr.dot(Sr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Sr)!==null}intersectTriangle(e,t,i,r,a){Wu.subVectors(t,e),vc.subVectors(i,e),qu.crossVectors(Wu,vc);let s,o=this.direction.dot(qu);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ia.subVectors(this.origin,e);let l=s*this.direction.dot(vc.crossVectors(ia,vc));if(l<0)return null;let c=s*this.direction.dot(Wu.cross(ia));if(c<0||l+c>o)return null;let h=-s*ia.dot(qu);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),a=1/Ts.setFromMatrixColumn(e,1).length(),s=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T1,e,A1)}lookAt(e,t,i){let r=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ra.crossVectors(i,vi),ra.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ra.crossVectors(i,vi)),ra.normalize(),yc.crossVectors(vi,ra),r[0]=ra.x,r[4]=yc.x,r[8]=vi.x,r[1]=ra.y,r[5]=yc.y,r[9]=vi.y,r[2]=ra.z,r[6]=yc.z,r[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],x=i[7],M=i[11],C=i[15],T=r[0],E=r[4],b=r[8],N=r[12],B=r[1],G=r[5],Z=r[9],ee=r[13],J=r[2],te=r[6],re=r[10],ne=r[14],j=r[3],X=r[7],$=r[11],Y=r[15];return a[0]=s*T+o*B+l*J+c*j,a[4]=s*E+o*G+l*te+c*X,a[8]=s*b+o*Z+l*re+c*$,a[12]=s*N+o*ee+l*ne+c*Y,a[1]=h*T+u*B+d*J+f*j,a[5]=h*E+u*G+d*te+f*X,a[9]=h*b+u*Z+d*re+f*$,a[13]=h*N+u*ee+d*ne+f*Y,a[2]=m*T+v*B+p*J+g*j,a[6]=m*E+v*G+p*te+g*X,a[10]=m*b+v*Z+p*re+g*$,a[14]=m*N+v*ee+p*ne+g*Y,a[3]=y*T+x*B+M*J+C*j,a[7]=y*E+x*G+M*te+C*X,a[11]=y*b+x*Z+M*re+C*$,a[15]=y*N+x*ee+M*ne+C*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,x=m*d*c-h*p*c-m*l*f+s*p*f+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*f-s*v*f-h*o*g+s*u*g,C=m*u*l-h*v*l-m*o*d+s*v*d+h*o*p-s*u*p,T=t*y+i*x+r*M+a*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(v*d*a-u*p*a-v*r*f+i*p*f+u*r*g-i*d*g)*E,e[2]=(o*p*a-v*l*a+v*r*c-i*p*c-o*r*g+i*l*g)*E,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*E,e[4]=x*E,e[5]=(h*p*a-m*d*a+m*r*f-t*p*f-h*r*g+t*d*g)*E,e[6]=(m*l*a-s*p*a-m*r*c+t*p*c+s*r*g-t*l*g)*E,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*E,e[8]=M*E,e[9]=(m*u*a-h*v*a-m*i*f+t*v*f+h*i*g-t*u*g)*E,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*E,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*E,e[12]=C*E,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*p+t*u*p)*E,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*p-t*o*p)*E,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,m=a*u,v=s*h,p=s*u,g=o*u,y=l*c,x=l*h,M=l*u,C=i.x,T=i.y,E=i.z;return r[0]=(1-(v+g))*C,r[1]=(f+M)*C,r[2]=(m-x)*C,r[3]=0,r[4]=(f-M)*T,r[5]=(1-(d+g))*T,r[6]=(p+y)*T,r[7]=0,r[8]=(m+x)*E,r[9]=(p-y)*E,r[10]=(1-(d+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ts.set(r[0],r[1],r[2]).length(),s=Ts.set(r[4],r[5],r[6]).length(),o=Ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ki.copy(this);let l=1/a,c=1/s,h=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=c,ki.elements[5]*=c,ki.elements[6]*=c,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===Va)f=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==$o)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,m,v;if(o===Va)m=(s+a)*u,v=-2*u;else{if(o!==$o)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new U,ki=new Le,T1=new U(0,0,0),A1=new U(1,1,1),ra=new U,yc=new U,vi=new U,um=new Le,dm=new ot,wn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(um,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dm.setFromEuler(this),this.setFromQuaternion(dm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},E1=0,pm=new U,As=new ot,wr=new Le,xc=new U,ko=new U,C1=new U,R1=new ot,fm=new U(1,0,0),mm=new U(0,1,0),gm=new U(0,0,1),vm={type:"added"},L1={type:"removed"},Es={type:"childadded",child:null},Xu={type:"childremoved",child:null},On=class n extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new wn,i=new ot,r=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new We}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(fm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,t){return pm.copy(e).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xc.copy(e):xc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(ko,xc,this.up):wr.lookAt(xc,ko,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),As.setFromRotationMatrix(wr),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L1),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,C1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,R1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};On.DEFAULT_UP=new U(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new U,Tr=new U,ju=new U,Ar=new U,Cs=new U,Rs=new U,ym=new U,Yu=new U,$u=new U,Zu=new U,Ju=new ct,Ku=new ct,Qu=new ct,Gi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vi.subVectors(e,t),r.cross(Vi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Vi.subVectors(r,t),Tr.subVectors(i,t),ju.subVectors(e,t);let s=Vi.dot(Vi),o=Vi.dot(Tr),l=Vi.dot(ju),c=Tr.dot(Tr),h=Tr.dot(ju),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ar)!==null&&Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ar.x),l.addScaledVector(s,Ar.y),l.addScaledVector(o,Ar.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Ju.setScalar(0),Ku.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ju,a.x),s.addScaledVector(Ku,a.y),s.addScaledVector(Qu,a.z),s}static isFrontFacing(e,t,i,r){return Vi.subVectors(i,t),Tr.subVectors(e,t),Vi.cross(Tr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),.5*Vi.cross(Tr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Cs.subVectors(r,i),Rs.subVectors(a,i),Yu.subVectors(e,i);let l=Cs.dot(Yu),c=Rs.dot(Yu);if(l<=0&&c<=0)return t.copy(i);$u.subVectors(e,r);let h=Cs.dot($u),u=Rs.dot($u);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Cs,s);Zu.subVectors(e,a);let f=Cs.dot(Zu),m=Rs.dot(Zu);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Rs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return ym.subVectors(a,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(ym,o);let g=1/(p+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Cs,s).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},aa={h:0,s:0,l:0},_c={h:0,s:0,l:0};function ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=vd(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=ed(s,a,e+1/3),this.g=ed(s,a,e),this.b=ed(s,a,e-1/3)}return Et.toWorkingColorSpace(this,r),this}setStyle(e,t=ln){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=N0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Et.fromWorkingColorSpace(Xn.copy(this),e),65536*Math.round(lt(255*Xn.r,0,255))+256*Math.round(lt(255*Xn.g,0,255))+Math.round(lt(255*Xn.b,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(Xn.copy(this),t);let i=Xn.r,r=Xn.g,a=Xn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ln){Et.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,r=Xn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(_c);let i=Wo(aa.h,_c.h,t),r=Wo(aa.s,_c.s,t),a=Wo(aa.l,_c.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ke;ke.NAMES=N0;var P1=0,ha=class extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=va(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ba&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ba&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ba&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hi=class extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Er=I1();function I1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function D1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=lt(n,-65504,65504),Er.floatView[0]=n;let e=Er.uint32View[0],t=e>>23&511;return Er.baseTable[t]+((8388607&e)>>Er.shiftTable[t])}function U1(n){let e=n>>10;return Er.uint32View[0]=Er.mantissaTable[Er.offsetTable[e]+(1023&n)]+Er.exponentTable[e],Er.floatView[0]}var to={toHalfFloat:D1,fromHalfFloat:U1},_n=new U,Mc=new ye,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gd,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),r=ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),r=ri(r,this.array),a=ri(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gd&&(e.usage=this.usage),e}};var Ko=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},N1=0,Ei=new Le,td=new On,Ls=new U,yi=new si,Vo=new si,In=new U,pt=class n extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?Qo:Ko)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new We().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];yi.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Vo.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(yi.min,Vo.min),yi.expandByPoint(In),In.addVectors(yi.max,Vo.max),yi.expandByPoint(In)):(yi.expandByPoint(Vo.min),yi.expandByPoint(Vo.max))}yi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)In.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(In));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),In.add(Ls)),r=Math.max(r,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new U,l[b]=new U;let c=new U,h=new U,u=new U,d=new ye,f=new ye,m=new ye,v=new U,p=new U;function g(b,N,B){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,B),d.fromBufferAttribute(a,b),f.fromBufferAttribute(a,N),m.fromBufferAttribute(a,B),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let G=1/(f.x*m.y-m.x*f.y);isFinite(G)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(G),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(G),o[b].add(v),o[N].add(v),o[B].add(v),l[b].add(p),l[N].add(p),l[B].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,N=y.length;b<N;++b){let B=y[b],G=B.start;for(let Z=G,ee=G+B.count;Z<ee;Z+=3)g(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let x=new U,M=new U,C=new U,T=new U;function E(b){C.fromBufferAttribute(r,b),T.copy(C);let N=o[b];x.copy(N),x.sub(C.multiplyScalar(C.dot(N))).normalize(),M.crossVectors(T,N);let B=M.dot(l[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,B)}for(let b=0,N=y.length;b<N;++b){let B=y[b],G=B.start;for(let Z=G,ee=G+B.count;Z<ee;Z+=3)E(e.getX(Z+0)),E(e.getX(Z+1)),E(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new U,a=new U,s=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xm=new Le,Fa=new Pr,bc=new Dn,_m=new U,Sc=new U,wc=new U,Tc=new U,nd=new U,Ac=new U,Mm=new U,Ec=new U,Ze=class extends On{constructor(e=new pt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ac.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(nd.fromBufferAttribute(u,e),s?Ac.addScaledVector(nd,h):Ac.addScaledVector(nd.sub(t),h))}t.add(Ac)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(a),Fa.copy(e.ray).recast(e.near),bc.containsPoint(Fa.origin)===!1&&(Fa.intersectSphere(bc,_m)===null||Fa.origin.distanceToSquared(_m)>(e.far-e.near)**2))return;xm.copy(a).invert(),Fa.copy(e.ray).applyMatrix4(xm),i.boundingBox!==null&&Fa.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Fa)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Cc(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);m<v;m+=3)r=Cc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Cc(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);m<v;m+=3)r=Cc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Cc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Sc),n.getVertexPosition(l,wc),n.getVertexPosition(c,Tc);let h=(function(u,d,f,m,v,p,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,p,v,!0,y):m.intersectTriangle(v,p,g,d.side===0,y),x===null)return null;Ec.copy(y),Ec.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Ec);return M<f.near||M>f.far?null:{distance:M,point:Ec.clone(),object:u}})(n,e,t,i,Sc,wc,Tc,Mm);if(h){let u=new U;Gi.getBarycoord(Mm,Sc,wc,Tc,u),r&&(h.uv=Gi.getInterpolatedAttribute(r,o,l,c,u,new ye)),a&&(h.uv1=Gi.getInterpolatedAttribute(a,o,l,c,u,new ye)),s&&(h.normal=Gi.getInterpolatedAttribute(s,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Gi.getNormal(Sc,wc,Tc,d.normal),h.face=d,h.barycoord=u}return h}var Ir=class n extends pt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function m(v,p,g,y,x,M,C,T,E,b,N){let B=M/E,G=C/b,Z=M/2,ee=C/2,J=T/2,te=E+1,re=b+1,ne=0,j=0,X=new U;for(let $=0;$<re;$++){let Y=$*G-ee;for(let K=0;K<te;K++){let Q=K*B-Z;X[v]=Q*y,X[p]=Y*x,X[g]=J,c.push(X.x,X.y,X.z),X[v]=0,X[p]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(K/E),u.push(1-$/b),ne+=1}}for(let $=0;$<b;$++)for(let Y=0;Y<E;Y++){let K=d+Y+te*$,Q=d+Y+te*($+1),pe=d+(Y+1)+te*($+1),se=d+(Y+1)+te*$;l.push(K,Q,se),l.push(Q,pe,se),j+=6}o.addGroup(f,j,N),f+=j,d+=ne}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Za(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=Za(n[t]);for(let r in i)e[r]=i[r]}return e}function hp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var F0={clone:Za,merge:$n},an=class extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Za(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ua=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Va}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sa=new U,bm=new ye,Sm=new ye,bn=class extends ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Os*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ns*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Os*Math.atan(Math.tan(.5*Ns*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sa.x,sa.y).multiplyScalar(-e/sa.z),sa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sa.x,sa.y).multiplyScalar(-e/sa.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Sm),t.subVectors(Sm,bm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ns*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Gs=class extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(Ps,1,e,t);r.layers=this.layers,this.add(r);let a=new bn(Ps,1,e,t);a.layers=this.layers,this.add(a);let s=new bn(Ps,1,e,t);s.layers=this.layers,this.add(s);let o=new bn(Ps,1,e,t);o.layers=this.layers,this.add(o);let l=new bn(Ps,1,e,t);l.layers=this.layers,this.add(l);let c=new bn(Ps,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Va)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==$o)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},el=class extends rn{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ja,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new el(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ir(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:Za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ze(r,a),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Sn),new Gs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var tl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},da=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var J_=new U;var K_=new U,Q_=new U,eM=new U,tM=new ye,nM=new ye,iM=new Le,rM=new U,aM=new U,sM=new U,oM=new ye,lM=new ye,cM=new ye;var hM=new U,uM=new U;var wm=new U,Tm=new ct,Am=new ct,F1=new U,Em=new Le,Rc=new U,id=new Dn,Cm=new Le,rd=new Pr,Dr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dd,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),id.copy(this.boundingSphere),id.applyMatrix4(r),e.ray.intersectsSphere(id)!==!1&&(Cm.copy(r).invert(),rd.copy(e.ray).applyMatrix4(Cm),this.boundingBox!==null&&rd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,rd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Tm.fromBufferAttribute(r.attributes.skinIndex,e),Am.fromBufferAttribute(r.attributes.skinWeight,e),wm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Am.getComponent(a);if(s!==0){let o=Tm.getComponent(a);Em.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(F1.copy(wm).applyMatrix4(Em),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Un=class extends On{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends rn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rm=new Le,z1=new Le,sr=class n{constructor(e=[],t=[]){this.uuid=va(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Le;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:z1;Rm.multiplyMatrices(o,t[a]),Rm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ui(t,e,e,pn,jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Un),this.bones.push(s),this.boneInverses.push(new Le().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},or=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new Le,Lm=new Le,Lc=[],Pm=new si,B1=new Le,Go=new Ze,Ho=new Dn,lr=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Pm.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Ho.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Is),Lm.multiplyMatrices(i,Is),Go.matrixWorld=Lm,Go.raycast(e,Lc);for(let s=0,o=Lc.length;s<o;s++){let l=Lc[s];l.instanceId=a,l.object=this,t.push(l)}Lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(r*this.count),r,this.count,eo,jn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ad=new U,O1=new U,k1=new We,ar=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ad.subVectors(i,t).cross(O1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ad),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||k1.getNormalMatrix(e),r=this.coplanarPoint(ad).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},za=new Dn,Pc=new U,Ur=class{constructor(e=new ar,t=new ar,i=new ar,r=new ar,a=new ar,s=new ar){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],v=r[10],p=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,p-f,M-g).normalize(),i[1].setComponents(l+a,d+c,p+f,M+g).normalize(),i[2].setComponents(l+s,d+h,p+m,M+y).normalize(),i[3].setComponents(l-s,d-h,p-m,M-y).normalize(),i[4].setComponents(l-o,d-u,p-v,M-x).normalize(),t===Va)i[5].setComponents(l+o,d+u,p+v,M+x).normalize();else{if(t!==$o)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),za.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(za)}intersectsSprite(e){return za.center.set(0,0,0),za.radius=.7071067811865476,za.applyMatrix4(e.matrixWorld),this.intersectsSphere(za)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Pc.x=r.normal.x>0?e.max.x:e.min.x,Pc.y=r.normal.y>0?e.max.y:e.min.y,Pc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},dM=new Le,pM=new ke(1,1,1),fM=new Ur,mM=new si,gM=new Dn,vM=new U,yM=new U,xM=new U,_M=new yd,MM=new Ze;var bM=new U,SM=new U,wM=new Le,TM=new Pr,AM=new Dn,EM=new U,CM=new U;var RM=new U,LM=new U;var PM=new Le,IM=new Pr,DM=new Dn,UM=new U;var Mn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}};var nl=class extends rn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},il=class extends rn{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==Bs&&h!==Oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bs&&(i=ga),i===void 0&&h===Oa&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ri,this.minFilter=l!==void 0?l:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ye:new U);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],s=[],o=new U,l=new Le;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new U)}a[0]=new U,s[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(lt(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ws=class extends xi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wc=class extends Ws{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function up(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Ic=new U,sd=new up,od=new up,ld=new up,qs=class extends xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Ic.subVectors(r[0],r[1]).add(r[0]),o=Ic);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Ic.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),sd.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,p),od.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,p),ld.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,p)}else this.curveType==="catmullrom"&&(sd.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),od.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),ld.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(sd.calc(h),od.calc(h),ld.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Im(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function qo(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Xo(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var rl=class extends xi{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Xo(e,r.x,a.x,s.x,o.x),Xo(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends xi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Xo(e,r.x,a.x,s.x,o.x),Xo(e,r.y,a.y,s.y,o.y),Xo(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends xi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends xi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends xi{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(qo(e,r.x,a.x,s.x),qo(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends xi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(qo(e,r.x,a.x,s.x),qo(e,r.y,a.y,s.y),qo(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Im(o,l.x,c.x,h.x,u.x),Im(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:qs,CubicBezierCurve:rl,CubicBezierCurve3:qc,EllipseCurve:Ws,LineCurve:al,LineCurve3:Xc,QuadraticBezierCurve:sl,QuadraticBezierCurve3:ol,SplineCurve:ll}),Yc=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new jc[r.type]().fromJSON(r))}return this}},Xs=class extends Yc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new al(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new sl(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new rl(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ll(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ws(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ga=class n extends pt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new U,d=new ye,f=new U,m=new U,v=new U,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),C=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*C,s.push(u.x,u.y,u.z),d.x=y/t,d.y=T/(e.length-1),o.push(d.x,d.y);let E=l[3*T+0]*M,b=l[3*T+1],N=l[3*T+0]*C;c.push(E,b,N)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,C=M,T=M+e.length,E=M+e.length+1,b=M+1;a.push(C,T,b),a.push(E,b,T)}this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},$c=class n extends Ga{constructor(e=1,t=1,i=4,r=8){let a=new Xs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},js=class n extends pt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new U,h=new ye;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nr=class n extends pt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;function y(x){let M=m,C=new ye,T=new U,E=0,b=x===!0?e:t,N=x===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,p*N,0),d.push(0,N,0),f.push(.5,.5),m++;let B=m;for(let G=0;G<=r;G++){let Z=G/r*l+o,ee=Math.cos(Z),J=Math.sin(Z);T.x=b*J,T.y=p*N,T.z=b*ee,u.push(T.x,T.y,T.z),d.push(0,N,0),C.x=.5*ee+.5,C.y=.5*J*N+.5,f.push(C.x,C.y),m++}for(let G=0;G<r;G++){let Z=M+G,ee=B+G;x===!0?h.push(ee,ee+1,Z):h.push(ee+1,ee,Z),E+=3}c.addGroup(g,E,x===!0?1:2),g+=E}(function(){let x=new U,M=new U,C=0,T=(t-e)/i;for(let E=0;E<=a;E++){let b=[],N=E/a,B=N*(t-e)+e;for(let G=0;G<=r;G++){let Z=G/r,ee=Z*l+o,J=Math.sin(ee),te=Math.cos(ee);M.x=B*J,M.y=-N*i+p,M.z=B*te,u.push(M.x,M.y,M.z),x.set(J,T,te).normalize(),d.push(x.x,x.y,x.z),f.push(Z,1-N),b.push(m++)}v.push(b)}for(let E=0;E<r;E++)for(let b=0;b<a;b++){let N=v[b][E],B=v[b+1][E],G=v[b+1][E+1],Z=v[b][E+1];(e>0||b!==0)&&(h.push(N,B,Z),C+=3),(t>0||b!==a-1)&&(h.push(B,G,Z),C+=3)}c.addGroup(g,C,0),g+=C})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zc=class n extends Nr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pa=class n extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,m,v){let p=v+1,g=[];for(let y=0;y<=p;y++){g[y]=[];let x=d.clone().lerp(m,y/p),M=f.clone().lerp(m,y/p),C=p-y;for(let T=0;T<=C;T++)g[y][T]=T===0&&y===p?x:x.clone().lerp(M,T/C)}for(let y=0;y<p;y++)for(let x=0;x<2*(p-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let m=3*d;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(d,f,m,v){v<0&&d.x===1&&(s[f]=d.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new U,m=new U,v=new U;for(let p=0;p<t.length;p+=3)c(t[p+0],f),c(t[p+1],m),c(t[p+2],v),o(f,m,v,d)})(r),(function(d){let f=new U;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(d),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(i),(function(){let d=new U;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,p=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-p)}var f;(function(){let m=new U,v=new U,p=new U,g=new U,y=new ye,x=new ye,M=new ye;for(let C=0,T=0;C<a.length;C+=9,T+=6){m.set(a[C+0],a[C+1],a[C+2]),v.set(a[C+3],a[C+4],a[C+5]),p.set(a[C+6],a[C+7],a[C+8]),y.set(s[T+0],s[T+1]),x.set(s[T+2],s[T+3]),M.set(s[T+4],s[T+5]),g.copy(m).add(v).add(p).divideScalar(3);let E=u(g);h(y,T+0,m,E),h(x,T+2,v,E),h(M,T+4,p,E)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],p=s[m+2],g=s[m+4],y=Math.max(v,p,g),x=Math.min(v,p,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),p<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(a.slice(),3)),this.setAttribute("uv",new Fe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Jc=class n extends pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Dc=new U,Uc=new U,cd=new U,Nc=new Gi,Kc=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ns*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:p,c:g}=Nc;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Nc.getNormal(cd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],C=u[x],T=Nc[h[y]],E=Nc[h[x]],b=`${M}_${C}`,N=`${C}_${M}`;N in d&&d[N]?(cd.dot(d[N].normal)<=a&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),d[N]=null):b in d||(d[b]={index0:c[y],index1:c[x],normal:cd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:p}=d[m];Dc.fromBufferAttribute(o,v),Uc.fromBufferAttribute(o,p),f.push(Dc.x,Dc.y,Dc.z),f.push(Uc.x,Uc.y,Uc.z)}this.setAttribute("position",new Fe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},cl=class extends Xs{constructor(e){super(e),this.uuid=va(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Xs().fromJSON(r))}return this}},V1=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Dm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(m,v,p,g){let y=[],x,M,C,T,E;for(x=0,M=v.length;x<M;x++)C=v[x]*g,T=x<M-1?v[x+1]*g:m.length,E=Dm(m,C,T,g,!1),E===E.next&&(E.steiner=!0),y.push($1(E));for(y.sort(X1),x=0;x<y.length;x++)p=j1(y[x],p);return p})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return hl(a,s,t,o,l,f,0),s};function Dm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Um(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Um(a,n[a],n[a+1],s);return s&&Hh(s,s.next)&&(dl(s),s=s.next),s}function Ha(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Hh(i,i.next)&&nn(i.prev,i,i.next)!==0)i=i.next;else{if(dl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function hl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let m=h;do m.z===0&&(m.z=xd(m.x,m.y,u,d,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let p,g,y,x,M,C,T,E,b=1;do{for(g=v,v=null,M=null,C=0;g;){for(C++,y=g,T=0,p=0;p<b&&(T++,y=y.nextZ,y);p++);for(E=b;T>0||E>0&&y;)T!==0&&(E===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,T--):(x=y,y=y.nextZ,E--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,b*=2}while(C>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?H1(n,i,r,a):G1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),dl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?hl(n=W1(Ha(n),e,t),e,t,i,r,a,2):s===2&&q1(n,e,t,i,r,a):hl(Ha(n),e,t,i,r,a,1);break}}function G1(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Us(r,o,a,l,s,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function H1(n,e,t,i){let r=n.prev,a=n,s=n.next;if(nn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=xd(f,m,e,t,i),y=xd(v,p,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Us(o,h,l,u,c,d,x.x,x.y)&&nn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Us(o,h,l,u,c,d,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Us(o,h,l,u,c,d,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Us(o,h,l,u,c,d,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function W1(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Hh(r,a)&&z0(r,i,i.next,a)&&ul(r,a)&&ul(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),dl(i),dl(i.next),i=n=a),i=i.next}while(i!==n);return Ha(i)}function q1(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Z1(s,o)){let l=B0(s,o);return s=Ha(s,s.next),l=Ha(l,l.next),hl(s,e,t,i,r,a,0),void hl(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function X1(n,e){return n.x-e.x}function j1(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Us(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),ul(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Y1(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=B0(t,n);return Ha(i,i.next),Ha(t,t.next)}function Y1(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function xd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Us(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Z1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&z0(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ul(n,e)&&ul(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||Hh(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Hh(n,e){return n.x===e.x&&n.y===e.y}function z0(n,e,t,i){let r=zc(nn(n,e,t)),a=zc(nn(n,e,i)),s=zc(nn(t,i,n)),o=zc(nn(t,i,e));return r!==a&&s!==o||!(r!==0||!Fc(n,t,e))||!(a!==0||!Fc(n,i,e))||!(s!==0||!Fc(t,n,i))||!(o!==0||!Fc(t,e,i))}function Fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zc(n){return n>0?1:n<0?-1:0}function ul(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function B0(n,e){let t=new _d(n.i,n.x,n.y),i=new _d(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Um(n,e,t,i){let r=new _d(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function dl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _d(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Rr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Nm(e),Fm(i,e);let s=e.length;t.forEach(Nm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Fm(i,t[l]);let o=V1(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Nm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Qc=class n extends pt{constructor(e=new cl([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:J1,x,M,C,T,E,b=!1;g&&(x=g.getSpacedPoints(h),b=!0,d=!1,M=g.computeFrenetFrames(h,!1),C=new U,T=new U,E=new U),d||(p=0,f=0,m=0,v=0);let N=o.extractPoints(c),B=N.shape,G=N.holes;if(!Rr.isClockWise(B)){B=B.reverse();for(let k=0,D=G.length;k<D;k++){let O=G[k];Rr.isClockWise(O)&&(G[k]=O.reverse())}}let Z=Rr.triangulateShape(B,G),ee=B;for(let k=0,D=G.length;k<D;k++){let O=G[k];B=B.concat(O)}function J(k,D,O){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(D,O)}let te=B.length,re=Z.length;function ne(k,D,O){let R,L,_,P=k.x-D.x,I=k.y-D.y,W=O.x-k.x,V=O.y-k.y,q=P*P+I*I,oe=P*V-I*W;if(Math.abs(oe)>Number.EPSILON){let he=Math.sqrt(q),me=Math.sqrt(W*W+V*V),le=D.x-I/he,Se=D.y+P/he,we=((O.x-V/me-le)*V-(O.y+W/me-Se)*W)/(P*V-I*W);R=le+P*we-k.x,L=Se+I*we-k.y;let Me=R*R+L*L;if(Me<=2)return new ye(R,L);_=Math.sqrt(Me/2)}else{let he=!1;P>Number.EPSILON?W>Number.EPSILON&&(he=!0):P<-Number.EPSILON?W<-Number.EPSILON&&(he=!0):Math.sign(I)===Math.sign(V)&&(he=!0),he?(R=-I,L=P,_=Math.sqrt(q)):(R=P,L=I,_=Math.sqrt(q/2))}return new ye(R/_,L/_)}let j=[];for(let k=0,D=ee.length,O=D-1,R=k+1;k<D;k++,O++,R++)O===D&&(O=0),R===D&&(R=0),j[k]=ne(ee[k],ee[O],ee[R]);let X=[],$,Y=j.concat();for(let k=0,D=G.length;k<D;k++){let O=G[k];$=[];for(let R=0,L=O.length,_=L-1,P=R+1;R<L;R++,_++,P++)_===L&&(_=0),P===L&&(P=0),$[R]=ne(O[R],O[_],O[P]);X.push($),Y=Y.concat($)}for(let k=0;k<p;k++){let D=k/p,O=f*Math.cos(D*Math.PI/2),R=m*Math.sin(D*Math.PI/2)+v;for(let L=0,_=ee.length;L<_;L++){let P=J(ee[L],j[L],R);pe(P.x,P.y,-O)}for(let L=0,_=G.length;L<_;L++){let P=G[L];$=X[L];for(let I=0,W=P.length;I<W;I++){let V=J(P[I],$[I],R);pe(V.x,V.y,-O)}}}let K=m+v;for(let k=0;k<te;k++){let D=d?J(B[k],Y[k],K):B[k];b?(T.copy(M.normals[0]).multiplyScalar(D.x),C.copy(M.binormals[0]).multiplyScalar(D.y),E.copy(x[0]).add(T).add(C),pe(E.x,E.y,E.z)):pe(D.x,D.y,0)}for(let k=1;k<=h;k++)for(let D=0;D<te;D++){let O=d?J(B[D],Y[D],K):B[D];b?(T.copy(M.normals[k]).multiplyScalar(O.x),C.copy(M.binormals[k]).multiplyScalar(O.y),E.copy(x[k]).add(T).add(C),pe(E.x,E.y,E.z)):pe(O.x,O.y,u/h*k)}for(let k=p-1;k>=0;k--){let D=k/p,O=f*Math.cos(D*Math.PI/2),R=m*Math.sin(D*Math.PI/2)+v;for(let L=0,_=ee.length;L<_;L++){let P=J(ee[L],j[L],R);pe(P.x,P.y,u+O)}for(let L=0,_=G.length;L<_;L++){let P=G[L];$=X[L];for(let I=0,W=P.length;I<W;I++){let V=J(P[I],$[I],R);b?pe(V.x,V.y+x[h-1].y,x[h-1].x+O):pe(V.x,V.y,u+O)}}}function Q(k,D){let O=k.length;for(;--O>=0;){let R=O,L=O-1;L<0&&(L=k.length-1);for(let _=0,P=h+2*p;_<P;_++){let I=te*_,W=te*(_+1);S(D+R+I,D+L+I,D+L+W,D+R+W)}}}function pe(k,D,O){l.push(k),l.push(D),l.push(O)}function se(k,D,O){A(k),A(D),A(O);let R=r.length/3,L=y.generateTopUV(i,r,R-3,R-2,R-1);F(L[0]),F(L[1]),F(L[2])}function S(k,D,O,R){A(k),A(D),A(R),A(D),A(O),A(R);let L=r.length/3,_=y.generateSideWallUV(i,r,L-6,L-3,L-2,L-1);F(_[0]),F(_[1]),F(_[3]),F(_[1]),F(_[2]),F(_[3])}function A(k){r.push(l[3*k+0]),r.push(l[3*k+1]),r.push(l[3*k+2])}function F(k){a.push(k.x),a.push(k.y)}(function(){let k=r.length/3;if(d){let D=0,O=te*D;for(let R=0;R<re;R++){let L=Z[R];se(L[2]+O,L[1]+O,L[0]+O)}D=h+2*p,O=te*D;for(let R=0;R<re;R++){let L=Z[R];se(L[0]+O,L[1]+O,L[2]+O)}}else{for(let D=0;D<re;D++){let O=Z[D];se(O[2],O[1],O[0])}for(let D=0;D<re;D++){let O=Z[D];se(O[0]+te*h,O[1]+te*h,O[2]+te*h)}}i.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,D=0;Q(ee,D),D+=ee.length;for(let O=0,R=G.length;O<R;O++){let L=G[O];Q(L,D),D+=L.length}i.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jc[r.type]().fromJSON(r)),new n(i,e.options)}},J1={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ye(a,s),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],m=e[3*r+2],v=e[3*a],p=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ye(s,1-l),new ye(c,1-u),new ye(d,1-m),new ye(v,1-g)]:[new ye(o,1-l),new ye(h,1-u),new ye(f,1-m),new ye(p,1-g)]}},eh=class n extends pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},th=class n extends pa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jt=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),T=y+1+c*g;f.push(x,M,T),f.push(M,C,T)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fa=class n extends pt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new U,m=new ye;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let g=a+p/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let g=0;g<i;g++){let y=g+p,x=y,M=y+i+1,C=y+i+2,T=y+1;o.push(x,M,T),o.push(M,C,T)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},nh=class n extends pt{constructor(e=new cl([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Rr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Rr.isClockWise(y)===!0&&(m[p]=y.reverse())}let v=Rr.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],x=y[0]+u,M=y[1]+u,C=y[2]+u;i.push(x,M,C),l+=3}}this.setIndex(i),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Li=class n extends pt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let T=C/t;u.x=-e*Math.cos(r+T*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+T*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(T+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],C=h[g+1][y],T=h[g+1][y+1];(g!==0||s>0)&&f.push(x,M,T),(g!==i-1||l<Math.PI)&&f.push(M,C,T)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ih=class n extends pa{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ys=class n extends pt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let v=m/r*a,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,p=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,y=(r+1)*f+m;s.push(v,p,y),s.push(p,g,y)}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},rh=class n extends pt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,d=new U,f=new U,m=new U,v=new U,p=new U,g=new U;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,f),y(M+.01,a,s,e,m),p.subVectors(m,f),g.addVectors(m,f),v.crossVectors(p,g),g.crossVectors(v,p),v.normalize(),g.normalize();for(let C=0;C<=r;++C){let T=C/r*Math.PI*2,E=-t*Math.cos(T),b=t*Math.sin(T);u.x=f.x+(E*g.x+b*v.x),u.y=f.y+(E*g.y+b*v.y),u.z=f.z+(E*g.z+b*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(C/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let C=(r+1)*(x-1)+(M-1),T=(r+1)*x+(M-1),E=(r+1)*x+M,b=(r+1)*(x-1)+M;o.push(C,T,b),o.push(T,E,b)}function y(x,M,C,T,E){let b=Math.cos(x),N=Math.sin(x),B=C/M*x,G=Math.cos(B);E.x=T*(2+G)*.5*b,E.y=T*(2+G)*N*.5,E.z=T*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ah=class n extends pt{constructor(e=new ol(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,c=new ye,h=new U,u=[],d=[],f=[],m=[];function v(p){h=e.getPointAt(p/t,h);let g=s.normals[p],y=s.binormals[p];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,C=Math.sin(M),T=-Math.cos(M);l.x=T*g.x+C*y.x,l.y=T*g.y+C*y.y,l.z=T*g.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)v(p);v(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let y=(r+1)*(p-1)+(g-1),x=(r+1)*p+(g-1),M=(r+1)*p+g,C=(r+1)*(p-1)+g;m.push(y,x,C),m.push(x,M,C)}})()})(),this.setIndex(m),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sh=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,a=new U;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,m=d+u.count;f<m;f+=3)for(let v=0;v<3;v++){let p=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,g),zm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),zm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function zm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var NM=Object.freeze({__proto__:null,BoxGeometry:Ir,CapsuleGeometry:$c,CircleGeometry:js,ConeGeometry:Zc,CylinderGeometry:Nr,DodecahedronGeometry:Jc,EdgesGeometry:Kc,ExtrudeGeometry:Qc,IcosahedronGeometry:eh,LatheGeometry:Ga,OctahedronGeometry:th,PlaneGeometry:Jt,PolyhedronGeometry:pa,RingGeometry:fa,ShapeGeometry:nh,SphereGeometry:Li,TetrahedronGeometry:ih,TorusGeometry:Ys,TorusKnotGeometry:rh,TubeGeometry:ah,WireframeGeometry:sh});var St=class extends ha{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oh=class extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends Wa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case fd:a=e,o=2*t-i;break;case md:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fd:s=e,l=2*i-t;break;case md:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let C=0;C!==o;++C)a[C]=g*s[h+C]+y*s[c+C]+x*s[l+C]+M*s[u+C];return a}},hh=class extends Wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},uh=class extends Wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bc(t,this.TimeBufferType),this.values=Bc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bc(e.times,Array),values:Bc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Vc:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&K1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ci.prototype.TimeBufferType=Float32Array,Ci.prototype.ValueBufferType=Float32Array,Ci.prototype.DefaultInterpolation=Vc;var oa=class extends Ci{constructor(e,t,i){super(e,t,i)}};oa.prototype.ValueTypeName="bool",oa.prototype.ValueBufferType=Array,oa.prototype.DefaultInterpolation=jo,oa.prototype.InterpolantFactoryMethodLinear=void 0,oa.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Ci{};dh.prototype.ValueTypeName="color";var ph=class extends Ci{};ph.prototype.ValueTypeName="number";var fh=class extends Wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ot.slerpFlat(a,0,s,c-o,s,c,l);return a}},pl=class extends Ci{InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion",pl.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Ci{constructor(e,t,i){super(e,t,i)}};la.prototype.ValueTypeName="string",la.prototype.ValueBufferType=Array,la.prototype.DefaultInterpolation=jo,la.prototype.InterpolantFactoryMethodLinear=void 0,la.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Ci{};mh.prototype.ValueTypeName="vector";var Md={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},gh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},O0=new gh,$s=class{constructor(e){this.manager=e!==void 0?e:O0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var vh=class extends $s{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Md.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=ks("img");function l(){h(),Md.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var qa=class extends $s{constructor(e){super(e)}load(e,t,i,r){let a=new rn,s=new vh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},fl=class extends On{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ml=class extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hd=new Le,Bm=new U,Om=new U,bd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),Om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Om),t.updateMatrixWorld(),hd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var FM=new Le,zM=new U,BM=new U;var gl=class extends ua{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sd=class extends bd{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Sd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var OM=new Le,kM=new Le,VM=new Le;var yh=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var GM=new U,HM=new ot,WM=new U,qM=new U;var XM=new U,jM=new ot,YM=new U,$M=new U;var dp="\\[\\]\\.:\\/",Q1=new RegExp("["+dp+"]","g"),ud="[^"+dp+"]",ey="[^"+dp.replace("\\.","")+"]",ty=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ud)+/(WCOD+)?/.source.replace("WCOD",ey)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud)+"$"),ny=["material","materials","bones","map"],jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=ty.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ny.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=class{constructor(n,e,t){let i=t||jt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray],jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var JM=new Le;var KM=new ye;var QM=new U,e2=new U;var t2=new U;var n2=new U,i2=new Le,r2=new Le;var a2=new U,s2=new ke,o2=new ke;var l2=new U,c2=new U,h2=new U;var u2=new U,d2=new ua;var p2=new si;var f2=new U;function pp(n,e,t,i){let r=(function(a){switch(a){case Wi:case Ld:return{byteLength:1,components:1};case Ks:case Pd:case Yn:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case ga:case Uh:case jn:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case eo:case zh:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case pn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function cg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ry(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ht={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ce={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hr={basic:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:$n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:$n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:$n([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:$n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:$n([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:$n([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:$n([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:$n([Ce.lights,Ce.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};hr.physical={uniforms:$n([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Wh={r:0,b:0,g:0},Ja=new wn,ay=new Le;function sy(n,e,t,i,r,a,s){let o=new ke(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function m(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function v(p,g){p.getRGB(Wh,hp(n)),i.buffers.color.setClear(Wh.r,Wh.g,Wh.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let g=!1,y=m(p);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(p,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===_l)?(c===void 0&&(c=new Ze(new Ir(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Za(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ja.copy(g.backgroundRotation),Ja.x*=-1,Ja.y*=-1,Ja.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ja.y*=-1,Ja.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(Ja)),c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Nt,u===y&&d===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ze(new Jt(2,2),new an({name:"BackgroundMaterial",uniforms:Za(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Et.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let C=0;C<t;C++)y[C]=0,x[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,C=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),C[g]!==y&&(n.vertexAttribDivisor(g,y),C[g]=y)}function f(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,C,T,E){E===!0?n.vertexAttribIPointer(g,y,x,C,T):n.vertexAttribPointer(g,y,x,M,C,T)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,C){let T=!1,E=(function(b,N,B){let G=B.wireframe===!0,Z=i[b.id];Z===void 0&&(Z={},i[b.id]=Z);let ee=Z[N.id];ee===void 0&&(ee={},Z[N.id]=ee);let J=ee[G];return J===void 0&&(J=c(n.createVertexArray()),ee[G]=J),J})(M,x,y);a!==E&&(a=E,o(a.object)),T=(function(b,N,B,G){let Z=a.attributes,ee=N.attributes,J=0,te=B.getAttributes();for(let re in te)if(te[re].location>=0){let ne=Z[re],j=ee[re];if(j===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),ne===void 0||ne.attribute!==j||j&&ne.data!==j.data)return!0;J++}return a.attributesNum!==J||a.index!==G})(g,M,x,C),T&&(function(b,N,B,G){let Z={},ee=N.attributes,J=0,te=B.getAttributes();for(let re in te)if(te[re].location>=0){let ne=ee[re];ne===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let j={};j.attribute=ne,ne&&ne.data&&(j.data=ne.data),Z[re]=j,J++}a.attributes=Z,a.attributesNum=J,a.index=G})(g,M,x,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(T||s)&&(s=!1,(function(b,N,B,G){h();let Z=G.attributes,ee=B.getAttributes(),J=N.defaultAttributeValues;for(let te in ee){let re=ee[te];if(re.location>=0){let ne=Z[te];if(ne===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let j=ne.normalized,X=ne.itemSize,$=e.get(ne);if($===void 0)continue;let Y=$.buffer,K=$.type,Q=$.bytesPerElement,pe=K===n.INT||K===n.UNSIGNED_INT||ne.gpuType===Uh;if(ne.isInterleavedBufferAttribute){let se=ne.data,S=se.stride,A=ne.offset;if(se.isInstancedInterleavedBuffer){for(let F=0;F<re.locationSize;F++)d(re.location+F,se.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let F=0;F<re.locationSize;F++)u(re.location+F);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let F=0;F<re.locationSize;F++)m(re.location+F,X/re.locationSize,K,j,S*Q,(A+X/re.locationSize*F)*Q,pe)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<re.locationSize;se++)d(re.location+se,ne.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<re.locationSize;se++)u(re.location+se);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let se=0;se<re.locationSize;se++)m(re.location+se,X/re.locationSize,K,j,X*Q,X/re.locationSize*se*Q,pe)}}else if(J!==void 0){let j=J[te];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(re.location,j);break;case 3:n.vertexAttrib3fv(re.location,j);break;case 4:n.vertexAttrib4fv(re.location,j);break;default:n.vertexAttrib1fv(re.location,j)}}}}f()})(g,y,x,M),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let C in M)l(M[C].object),delete M[C];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function ly(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function cy(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===pn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Wi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==jn&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function hy(n){let e=this,t=null,i=0,r=!1,a=!1,s=new ar,o=new We,l={value:null,needsUpdate:!1};function c(h,u,d,f){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,f!==!0||v===null){let p=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=p.clippingState||null;l.value=x,x=c(f,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function uy(n){let e=new WeakMap;function t(r,a){return a===Ph?r.mapping=ja:a===Ih&&(r.mapping=Ya),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Ph||a===Ih){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Hs(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var k0=[.125,.215,.35,.446,.526,.582],bl=20,fp=new gl,V0=new ke,mp=null,gp=0,vp=0,yp=!1,Qa=(1+Math.sqrt(5))/2,no=1/Qa,G0=[new U(-Qa,no,0),new U(Qa,no,0),new U(-no,0,Qa),new U(no,0,Qa),new U(0,Qa,-no),new U(0,Qa,no),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mp,gp,vp),this._renderer.xr.enabled=yp,e.scissorTest=!1,qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ja||e.mapping===Ya?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Yn,format:pn,colorSpace:ka,depthBuffer:!1},r=H0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+k0.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let m=1/f;d>s-4?m=k0[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(f-2),p=-v,g=1+v,y=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,C=3,T=2,E=1,b=new Float32Array(C*M*x),N=new Float32Array(T*M*x),B=new Float32Array(E*M*x);for(let Z=0;Z<x;Z++){let ee=Z%3*2/3-1,J=Z>2?0:-1,te=[ee,J,0,ee+2/3,J,0,ee+2/3,J+1,0,ee,J,0,ee+2/3,J+1,0,ee,J+1,0];b.set(te,C*M*Z),N.set(y,T*M*Z);let re=[Z,Z,Z,Z,Z,Z];B.set(re,E*M*Z)}let G=new pt;G.setAttribute("position",new et(b,C)),G.setAttribute("uv",new et(N,T)),G.setAttribute("faceIndex",new et(B,E)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(bl),h=new U(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:bl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Cp(),fragmentShader:`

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
		`,blending:ma,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,fp)}_sceneToCubeUV(e,t,i,r){let a=new bn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(V0),l.toneMapping=Fr,l.autoClear=!1;let u=new hi({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1}),d=new Ze(new Ir,u),f=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,f=!0):(u.color.copy(V0),f=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):p===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;qh(r,p*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ja||e.mapping===Ya;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ze(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;qh(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,fp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=G0[(r-a-1)%G0.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ze(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/f,v=isFinite(a)?1+Math.floor(3*m):bl;v>bl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],g=0;for(let M=0;M<bl;++M){let C=M/m,T=Math.exp(-C*C/2);p.push(T),M===0?g+=T:M<v&&(g+=2*T)}for(let M=0;M<p.length;M++)p[M]=p[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-i;let x=this._sizeLods[r];qh(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,fp)}};function H0(n,e,t){let i=new ai(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function W0(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cp(),fragmentShader:`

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
		`,blending:ma,depthTest:!1,depthWrite:!1})}function q0(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ma,depthTest:!1,depthWrite:!1})}function Cp(){return`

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
	`}function dy(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Ph||a===Ih,o=a===ja||a===Ya;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new es(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new es(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function py(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&$a("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fy(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let p=0,g=v.length;p<g;p+=3){let y=v[p+0],x=v[p+1],M=v[p+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let p=0,g=v.length/3-1;p<g;p+=3){let y=p+0,x=p+1,M=p+2;c.push(y,x,x,M,M,y)}}}let f=new(cp(c)?Qo:Ko)(c,1);f.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function my(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function gy(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function vy(n,e,t){let i=new WeakMap,r=new ct;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let b=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),f===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*M*4*h),T=new ca(C,x,M,h);T.type=jn,T.needsUpdate=!0;let E=4*y;for(let N=0;N<h;N++){let B=v[N],G=p[N],Z=g[N],ee=x*M*4*N;for(let J=0;J<B.count;J++){let te=J*E;d===!0&&(r.fromBufferAttribute(B,J),C[ee+te+0]=r.x,C[ee+te+1]=r.y,C[ee+te+2]=r.z,C[ee+te+3]=0),f===!0&&(r.fromBufferAttribute(G,J),C[ee+te+4]=r.x,C[ee+te+5]=r.y,C[ee+te+6]=r.z,C[ee+te+7]=0),m===!0&&(r.fromBufferAttribute(Z,J),C[ee+te+8]=r.x,C[ee+te+9]=r.y,C[ee+te+10]=r.z,C[ee+te+11]=Z.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new ye(x,M)},i.set(s,u),s.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function yy(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var hg=new rn,X0=new il(1,1),ug=new ca,dg=new Vs,pg=new el,j0=[],Y0=[],$0=new Float32Array(16),Z0=new Float32Array(9),J0=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=j0[r];if(a===void 0&&(a=new Float32Array(r),j0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yh(n,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function Sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;J0.set(i),n.uniformMatrix2fv(this.addr,!1,J0),An(t,i)}}function wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;Z0.set(i),n.uniformMatrix3fv(this.addr,!1,Z0),An(t,i)}}function Ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;$0.set(i),n.uniformMatrix4fv(this.addr,!1,$0),An(t,i)}}function Ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ey(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Py(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function Uy(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(X0.compareFunction=op,a=X0):a=hg,t.setTexture2D(e||a,r)}function Ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||dg,r)}function Fy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pg,r)}function zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ug,r)}function By(n,e){n.uniform1fv(this.addr,e)}function Oy(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function ky(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function Vy(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function Gy(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hy(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wy(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qy(n,e){n.uniform1iv(this.addr,e)}function Xy(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function Yy(n,e){n.uniform4iv(this.addr,e)}function $y(n,e){n.uniform1uiv(this.addr,e)}function Zy(n,e){n.uniform2uiv(this.addr,e)}function Jy(n,e){n.uniform3uiv(this.addr,e)}function Ky(n,e){n.uniform4uiv(this.addr,e)}function Qy(n,e,t){let i=this.cache,r=e.length,a=Yh(t,r);Tn(i,a)||(n.uniform1iv(this.addr,a),An(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||hg,a[s])}function ex(n,e,t){let i=this.cache,r=e.length,a=Yh(t,r);Tn(i,a)||(n.uniform1iv(this.addr,a),An(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||dg,a[s])}function tx(n,e,t){let i=this.cache,r=e.length,a=Yh(t,r);Tn(i,a)||(n.uniform1iv(this.addr,a),An(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||pg,a[s])}function nx(n,e,t){let i=this.cache,r=e.length,a=Yh(t,r);Tn(i,a)||(n.uniform1iv(this.addr,a),An(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||ug,a[s])}var _p=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return xy;case 35664:return _y;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Ly;case 36294:return Py;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return zy}})(t.type)}},Mp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return By;case 35664:return Oy;case 35665:return ky;case 35666:return Vy;case 35674:return Gy;case 35675:return Hy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return jy;case 35669:case 35673:return Yy;case 5125:return $y;case 36294:return Zy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}})(t.type)}},bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},xp=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function ix(n,e,t){let i=n.name,r=i.length;for(xp.lastIndex=0;;){let a=xp.exec(i),s=xp.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){K0(t,c===void 0?new _p(o,n,e):new Mp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new bp(o),K0(t,h)),t=h}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);ix(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Q0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rx=0,eg=new We;function tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let m=f+1;h.push(`${m===l?">":" "} ${m}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function ax(n,e){let t=(function(i){Et._getMatrix(eg,Et.workingColorSpace,i);let r=`mat3( ${eg.elements.map((a=>a.toFixed(4)))} )`;switch(Et.getTransfer(i)){case Yo:return[r,"LinearTransferOETF"];case Nt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sx(n,e){let t;switch(e){case o0:t="Linear";break;case l0:t="Reinhard";break;case c0:t="Cineon";break;case Lh:t="ACESFilmic";break;case u0:t="AgX";break;case d0:t="Neutral";break;case h0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xh=new U;function ox(){return Et.getLuminanceCoefficients(Xh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Xh.x.toFixed(4)}, ${Xh.y.toFixed(4)}, ${Xh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sl(n){return n!==""}function ng(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ig(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(n){return n.replace(lx,hx)}var cx=new Map;function hx(n,e){let t=ht[e];if(t===void 0){let i=cx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Sp(t)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(n){return n.replace(ux,dx)}function dx(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ag(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function px(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(G){let Z="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===Td?Z="SHADOWMAP_TYPE_PCF":G.shadowMapType===xh?Z="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===cr&&(Z="SHADOWMAP_TYPE_VSM"),Z})(t),c=(function(G){let Z="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case ja:case Ya:Z="ENVMAP_TYPE_CUBE";break;case _l:Z="ENVMAP_TYPE_CUBE_UV"}return Z})(t),h=(function(G){let Z="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Ya&&(Z="ENVMAP_MODE_REFRACTION"),Z})(t),u=(function(G){let Z="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case r0:Z="ENVMAP_BLENDING_MULTIPLY";break;case a0:Z="ENVMAP_BLENDING_MIX";break;case s0:Z="ENVMAP_BLENDING_ADD"}return Z})(t),d=(function(G){let Z=G.envMapCubeUVHeight;if(Z===null)return null;let ee=Math.log2(Z)-2,J=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,ee),112)),texelHeight:J,maxMip:ee}})(t),f=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)})(t),m=(function(G){let Z=[];for(let ee in G){let J=G[ee];J!==!1&&Z.push("#define "+ee+" "+J)}return Z.join(`
`)})(a),v=r.createProgram(),p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sl).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sl).join(`
`),g.length>0&&(g+=`
`)):(p=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),g=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Fr?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sl).join(`
`)),s=Sp(s),s=ng(s,t),s=ig(s,t),o=Sp(o),o=ng(o,t),o=ig(o,t),s=rg(s),o=rg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+p+s,M=y+g+o,C=Q0(r,r.VERTEX_SHADER,x),T=Q0(r,r.FRAGMENT_SHADER,M);function E(G){if(n.debug.checkShaderErrors){let Z=r.getProgramInfoLog(v).trim(),ee=r.getShaderInfoLog(C).trim(),J=r.getShaderInfoLog(T).trim(),te=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,T);else{let ne=tg(r,C,"vertex"),j=tg(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+Z+`
`+ne+`
`+j)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):ee!==""&&J!==""||(re=!1);re&&(G.diagnostics={runnable:te,programLog:Z,vertexShader:{log:ee,prefix:p},fragmentShader:{log:J,prefix:g}})}r.deleteShader(C),r.deleteShader(T),b=new io(r,v),N=(function(Z,ee){let J={},te=Z.getProgramParameter(ee,Z.ACTIVE_ATTRIBUTES);for(let re=0;re<te;re++){let ne=Z.getActiveAttrib(ee,re),j=ne.name,X=1;ne.type===Z.FLOAT_MAT2&&(X=2),ne.type===Z.FLOAT_MAT3&&(X=3),ne.type===Z.FLOAT_MAT4&&(X=4),J[j]={type:ne.type,location:Z.getAttribLocation(ee,j),locationSize:X}}return J})(r,v)}let b,N;r.attachShader(v,C),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return b===void 0&&E(this),b},this.getAttributes=function(){return N===void 0&&E(this),N};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}var fx=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tp(e),t.set(e,i)),i}},Tp=class{constructor(e){this.id=fx++,this.code=e,this.usedTimes=0}};function mx(n,e,t,i,r,a,s){let o=new Jo,l=new wp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,y,x,M){let C=x.fog,T=M.geometry,E=p.isMeshStandardMaterial?x.environment:null,b=(p.isMeshStandardMaterial?t:e).get(p.envMap||E),N=b&&b.mapping===_l?b.image.height:null,B=m[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=G!==void 0?G.length:0,ee,J,te,re,ne=0;if(T.morphAttributes.position!==void 0&&(ne=1),T.morphAttributes.normal!==void 0&&(ne=2),T.morphAttributes.color!==void 0&&(ne=3),B){let fe=hr[B];ee=fe.vertexShader,J=fe.fragmentShader}else ee=p.vertexShader,J=p.fragmentShader,l.update(p),te=l.getVertexShaderID(p),re=l.getFragmentShaderID(p);let j=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),$=M.isInstancedMesh===!0,Y=M.isBatchedMesh===!0,K=!!p.map,Q=!!p.matcap,pe=!!b,se=!!p.aoMap,S=!!p.lightMap,A=!!p.bumpMap,F=!!p.normalMap,k=!!p.displacementMap,D=!!p.emissiveMap,O=!!p.metalnessMap,R=!!p.roughnessMap,L=p.anisotropy>0,_=p.clearcoat>0,P=p.dispersion>0,I=p.iridescence>0,W=p.sheen>0,V=p.transmission>0,q=L&&!!p.anisotropyMap,oe=_&&!!p.clearcoatMap,he=_&&!!p.clearcoatNormalMap,me=_&&!!p.clearcoatRoughnessMap,le=I&&!!p.iridescenceMap,Se=I&&!!p.iridescenceThicknessMap,we=W&&!!p.sheenColorMap,Me=W&&!!p.sheenRoughnessMap,De=!!p.specularMap,Ye=!!p.specularColorMap,Qe=!!p.specularIntensityMap,Te=V&&!!p.transmissionMap,Ue=V&&!!p.thicknessMap,nt=!!p.gradientMap,Wt=!!p.alphaMap,Bn=p.alphaTest>0,qt=!!p.alphaHash,xn=!!p.extensions,H=Fr;p.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(H=n.toneMapping));let w={shaderID:B,shaderType:p.type,shaderName:p.name,vertexShader:ee,fragmentShader:J,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:Y,batchingColor:Y&&M._colorsTexture!==null,instancing:$,instancingColor:$&&M.instanceColor!==null,instancingMorph:$&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ka,alphaToCoverage:!!p.alphaToCoverage,map:K,matcap:Q,envMap:pe,envMapMode:pe&&b.mapping,envMapCubeUVHeight:N,aoMap:se,lightMap:S,bumpMap:A,normalMap:F,displacementMap:d&&k,emissiveMap:D,normalMapObjectSpace:F&&p.normalMapType===S0,normalMapTangentSpace:F&&p.normalMapType===b0,metalnessMap:O,roughnessMap:R,anisotropy:L,anisotropyMap:q,clearcoat:_,clearcoatMap:oe,clearcoatNormalMap:he,clearcoatRoughnessMap:me,dispersion:P,iridescence:I,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:W,sheenColorMap:we,sheenRoughnessMap:Me,specularMap:De,specularColorMap:Ye,specularIntensityMap:Qe,transmission:V,transmissionMap:Te,thicknessMap:Ue,gradientMap:nt,opaque:p.transparent===!1&&p.blending===vl&&p.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Bn,alphaHash:qt,combine:p.combine,mapUv:K&&v(p.map.channel),aoMapUv:se&&v(p.aoMap.channel),lightMapUv:S&&v(p.lightMap.channel),bumpMapUv:A&&v(p.bumpMap.channel),normalMapUv:F&&v(p.normalMap.channel),displacementMapUv:k&&v(p.displacementMap.channel),emissiveMapUv:D&&v(p.emissiveMap.channel),metalnessMapUv:O&&v(p.metalnessMap.channel),roughnessMapUv:R&&v(p.roughnessMap.channel),anisotropyMapUv:q&&v(p.anisotropyMap.channel),clearcoatMapUv:oe&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(p.sheenRoughnessMap.channel),specularMapUv:De&&v(p.specularMap.channel),specularColorMapUv:Ye&&v(p.specularColorMap.channel),specularIntensityMapUv:Qe&&v(p.specularIntensityMap.channel),transmissionMapUv:Te&&v(p.transmissionMap.channel),thicknessMapUv:Ue&&v(p.thicknessMap.channel),alphaMapUv:Wt&&v(p.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(F||L),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!T.attributes.uv&&(K||Wt),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:X,skinning:M.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ne,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:H,decodeVideoTexture:K&&p.map.isVideoTexture===!0&&Et.getTransfer(p.map.colorSpace)===Nt,decodeVideoTextureEmissive:D&&p.emissiveMap.isVideoTexture===!0&&Et.getTransfer(p.emissiveMap.colorSpace)===Nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===zt,flipSided:p.side===oi,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:xn&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xn&&p.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return w.vertexUv1s=c.has(1),w.vertexUv2s=c.has(2),w.vertexUv3s=c.has(3),c.clear(),w},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)g.push(y),g.push(p.defines[y]);return p.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,p),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=m[p.type],y;if(g){let x=hr[g];y=F0.clone(x.uniforms)}else y=p.uniforms;return y},acquireProgram:function(p,g){let y;for(let x=0,M=h.length;x<M;x++){let C=h[x];if(C.cacheKey===g){y=C,++y.usedTimes;break}}return y===void 0&&(y=new px(n,g,p,a),h.push(y)),y},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function gx(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function og(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||vx),i.length>1&&i.sort(o||sg),r.length>1&&r.sort(o||sg)}}}function yx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new og,n.set(e,[r])):t>=i.length?(r=new og,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U}}return n[e.id]=t,t}}}var _x=0;function Mx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bx(n){let e=new xx,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new U);let r=new U,a=new Le,s=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let u=0,d=0,f=0,m=0,v=0,p=0,g=0,y=0,x=0,M=0,C=0;o.sort(Mx);for(let E=0,b=o.length;E<b;E++){let N=o[E],B=N.color,G=N.intensity,Z=N.distance,ee=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=B.r*G,c+=B.g*G,h+=B.b*G;else if(N.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(N.sh.coefficients[J],G);C++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,re=t.get(N);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.directionalShadow[u]=re,i.directionalShadowMap[u]=ee,i.directionalShadowMatrix[u]=N.shadow.matrix,p++}i.directional[u]=J,u++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(B).multiplyScalar(G),J.distance=Z,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[f]=J;let te=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,te.updateMatrices(N),N.castShadow&&M++),i.spotLightMatrix[f]=te.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.spotShadow[f]=re,i.spotShadowMap[f]=ee,y++}f++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(B).multiplyScalar(G),J.halfWidth.set(.5*N.width,0,0),J.halfHeight.set(0,.5*N.height,0),i.rectArea[m]=J,m++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let te=N.shadow,re=t.get(N);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,re.shadowCameraNear=te.camera.near,re.shadowCameraFar=te.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=ee,i.pointShadowMatrix[d]=N.shadow.matrix,g++}i.point[d]=J,d++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(G),J.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[v]=J,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let T=i.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===f&&T.rectAreaLength===m&&T.hemiLength===v&&T.numDirectionalShadows===p&&T.numPointShadows===g&&T.numSpotShadows===y&&T.numSpotMaps===x&&T.numLightProbes===C||(i.directional.length=u,i.spot.length=f,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,T.directionalLength=u,T.pointLength=d,T.spotLength=f,T.rectAreaLength=m,T.hemiLength=v,T.numDirectionalShadows=p,T.numPointShadows=g,T.numSpotShadows=y,T.numSpotMaps=x,T.numLightProbes=C,i.version=_x++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,m=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),f++}}},state:i}}function lg(n){let e=new bx(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Sx(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new lg(n),e.set(t,[a])):i>=r.length?(a=new lg(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function wx(n,e,t){let i=new Ur,r=new ye,a=new ye,s=new ct,o=new oh({depthPacking:M0}),l=new lh,c={},h=t.maxTextureSize,u={[Zs]:oi,[oi]:Zs,[zt]:zt},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Td;let g=this.type;function y(T,E){let b=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,b,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,b,f,v,null)}function x(T,E,b,N){let B=null,G=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)B=G;else if(B=b.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Z=B.uuid,ee=E.uuid,J=c[Z];J===void 0&&(J={},c[Z]=J);let te=J[ee];te===void 0&&(te=B.clone(),J[ee]=te,E.addEventListener("dispose",C)),B=te}return B.visible=E.visible,B.wireframe=E.wireframe,B.side=N===cr?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,b.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=b),B}function M(T,E,b,N,B){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===cr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let Z=e.update(T),ee=T.material;if(Array.isArray(ee)){let J=Z.groups;for(let te=0,re=J.length;te<re;te++){let ne=J[te],j=ee[ne.materialIndex];if(j&&j.visible){let X=x(T,j,N,B);T.onBeforeShadow(n,T,E,b,Z,X,ne),n.renderBufferDirect(b,null,Z,X,T,ne),T.onAfterShadow(n,T,E,b,Z,X,ne)}}}else if(ee.visible){let J=x(T,ee,N,B);T.onBeforeShadow(n,T,E,b,Z,J,null),n.renderBufferDirect(b,null,Z,J,T,null),T.onAfterShadow(n,T,E,b,Z,J,null)}}let G=T.children;for(let Z=0,ee=G.length;Z<ee;Z++)M(G[Z],E,b,N,B)}function C(T){T.target.removeEventListener("dispose",C);for(let E in c){let b=c[E],N=T.target.uuid;N in b&&(b[N].dispose(),delete b[N])}}this.render=function(T,E,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let N=n.getRenderTarget(),B=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(ma),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let ee=g!==cr&&this.type===cr,J=g===cr&&this.type!==cr;for(let te=0,re=T.length;te<re;te++){let ne=T[te],j=ne.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let X=j.getFrameExtents();if(r.multiply(X),a.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/X.x),r.x=a.x*X.x,j.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/X.y),r.y=a.y*X.y,j.mapSize.y=a.y)),j.map===null||ee===!0||J===!0){let Y=this.type!==cr?{minFilter:Ri,magFilter:Ri}:{};j.map!==null&&j.map.dispose(),j.map=new ai(r.x,r.y,Y),j.map.texture.name=ne.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let $=j.getViewportCount();for(let Y=0;Y<$;Y++){let K=j.getViewport(Y);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),Z.viewport(s),j.updateMatrices(ne,Y),i=j.getFrustum(),M(E,b,j.camera,ne,this.type)}j.isPointLightShadow!==!0&&this.type===cr&&y(j,b),j.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(N,B,G)}}var Tx={[Sh]:wh,[Th]:Ch,[Ah]:Rh,[xl]:Eh,[wh]:Sh,[Ch]:Th,[Rh]:Ah,[Eh]:xl};function Ax(n,e){let t=new function(){let R=!1,L=new ct,_=null,P=new ct(0,0,0,0);return{setMask:function(I){_===I||R||(n.colorMask(I,I,I,I),_=I)},setLocked:function(I){R=I},setClear:function(I,W,V,q,oe){oe===!0&&(I*=q,W*=q,V*=q),L.set(I,W,V,q),P.equals(L)===!1&&(n.clearColor(I,W,V,q),P.copy(L))},reset:function(){R=!1,_=null,P.set(-1,0,0,0)}}},i=new function(){let R=!1,L=!1,_=null,P=null,I=null;return{setReversed:function(W){if(L!==W){let V=e.get("EXT_clip_control");L?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let q=I;I=null,this.setClear(q)}L=W},getReversed:function(){return L},setTest:function(W){W?pe(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(W){_===W||R||(n.depthMask(W),_=W)},setFunc:function(W){if(L&&(W=Tx[W]),P!==W){switch(W){case Sh:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case xl:n.depthFunc(n.LEQUAL);break;case Ah:n.depthFunc(n.EQUAL);break;case Eh:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=W}},setLocked:function(W){R=W},setClear:function(W){I!==W&&(L&&(W=1-W),n.clearDepth(W),I=W)},reset:function(){R=!1,_=null,P=null,I=null,L=!1}}},r=new function(){let R=!1,L=null,_=null,P=null,I=null,W=null,V=null,q=null,oe=null;return{setTest:function(he){R||(he?pe(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(he){L===he||R||(n.stencilMask(he),L=he)},setFunc:function(he,me,le){_===he&&P===me&&I===le||(n.stencilFunc(he,me,le),_=he,P=me,I=le)},setOp:function(he,me,le){W===he&&V===me&&q===le||(n.stencilOp(he,me,le),W=he,V=me,q=le)},setLocked:function(he){R=he},setClear:function(he){oe!==he&&(n.clearStencil(he),oe=he)},reset:function(){R=!1,L=null,_=null,P=null,I=null,W=null,V=null,q=null,oe=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new ke(0,0,0),C=0,T=!1,E=null,b=null,N=null,B=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,J=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=J>=1):te.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=J>=2);let re=null,ne={},j=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),$=new ct().fromArray(j),Y=new ct().fromArray(X);function K(R,L,_,P){let I=new Uint8Array(4),W=n.createTexture();n.bindTexture(R,W),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<_;V++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,P,0,n.RGBA,n.UNSIGNED_BYTE,I):n.texImage2D(L+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,I);return W}let Q={};function pe(R){o[R]!==!0&&(n.enable(R),o[R]=!0)}function se(R){o[R]!==!1&&(n.disable(R),o[R]=!1)}Q[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),pe(n.DEPTH_TEST),i.setFunc(xl),k(!1),D(wd),pe(n.CULL_FACE),F(ma);let S={[Js]:n.FUNC_ADD,[Gm]:n.FUNC_SUBTRACT,[Hm]:n.FUNC_REVERSE_SUBTRACT};S[Wm]=n.MIN,S[qm]=n.MAX;let A={[Mh]:n.ZERO,[Xm]:n.ONE,[jm]:n.SRC_COLOR,[bh]:n.SRC_ALPHA,[Qm]:n.SRC_ALPHA_SATURATE,[Jm]:n.DST_COLOR,[$m]:n.DST_ALPHA,[Ym]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[Km]:n.ONE_MINUS_DST_COLOR,[Zm]:n.ONE_MINUS_DST_ALPHA,[e0]:n.CONSTANT_COLOR,[t0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function F(R,L,_,P,I,W,V,q,oe,he){if(R!==ma){if(d===!1&&(pe(n.BLEND),d=!0),R===_h)I=I||L,W=W||_,V=V||P,L===m&&I===g||(n.blendEquationSeparate(S[L],S[I]),m=L,g=I),_===v&&P===p&&W===y&&V===x||(n.blendFuncSeparate(A[_],A[P],A[W],A[V]),v=_,p=P,y=W,x=V),q.equals(M)!==!1&&oe===C||(n.blendColor(q.r,q.g,q.b,oe),M.copy(q),C=oe),f=R,T=!1;else if(R!==f||he!==T){if(m===Js&&g===Js||(n.blendEquation(n.FUNC_ADD),m=Js,g=Js),he)switch(R){case vl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ad:n.blendFunc(n.ONE,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}else switch(R){case vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ad:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}v=null,p=null,y=null,x=null,M.set(0,0,0),C=0,f=R,T=he}}else d===!0&&(se(n.BLEND),d=!1)}function k(R){E!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),E=R)}function D(R){R!==km?(pe(n.CULL_FACE),R!==b&&(R===wd?n.cullFace(n.BACK):R===Vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),b=R}function O(R,L,_){R?(pe(n.POLYGON_OFFSET_FILL),B===L&&G===_||(n.polygonOffset(L,_),B=L,G=_)):se(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:pe,disable:se,bindFramebuffer:function(R,L){return l[R]!==L&&(n.bindFramebuffer(R,L),l[R]=L,R===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=L),R===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(R,L){let _=h,P=!1;if(R){_=c.get(L),_===void 0&&(_=[],c.set(L,_));let I=R.textures;if(_.length!==I.length||_[0]!==n.COLOR_ATTACHMENT0){for(let W=0,V=I.length;W<V;W++)_[W]=n.COLOR_ATTACHMENT0+W;_.length=I.length,P=!0}}else _[0]!==n.BACK&&(_[0]=n.BACK,P=!0);P&&n.drawBuffers(_)},useProgram:function(R){return u!==R&&(n.useProgram(R),u=R,!0)},setBlending:F,setMaterial:function(R,L){R.side===zt?se(n.CULL_FACE):pe(n.CULL_FACE);let _=R.side===oi;L&&(_=!_),k(_),R.blending===vl&&R.transparent===!1?F(ma):F(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),i.setFunc(R.depthFunc),i.setTest(R.depthTest),i.setMask(R.depthWrite),t.setMask(R.colorWrite);let P=R.stencilWrite;r.setTest(P),P&&(r.setMask(R.stencilWriteMask),r.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),r.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),O(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:D,setLineWidth:function(R){R!==N&&(ee&&n.lineWidth(R),N=R)},setPolygonOffset:O,setScissorTest:function(R){R?pe(n.SCISSOR_TEST):se(n.SCISSOR_TEST)},activeTexture:function(R){R===void 0&&(R=n.TEXTURE0+Z-1),re!==R&&(n.activeTexture(R),re=R)},bindTexture:function(R,L,_){_===void 0&&(_=re===null?n.TEXTURE0+Z-1:re);let P=ne[_];P===void 0&&(P={type:void 0,texture:void 0},ne[_]=P),P.type===R&&P.texture===L||(re!==_&&(n.activeTexture(_),re=_),n.bindTexture(R,L||Q[R]),P.type=R,P.texture=L)},unbindTexture:function(){let R=ne[re];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},updateUBOMapping:function(R,L){let _=s.get(L);_===void 0&&(_=new WeakMap,s.set(L,_));let P=_.get(R);P===void 0&&(P=n.getUniformBlockIndex(L,R.name),_.set(R,P))},uniformBlockBinding:function(R,L){let _=s.get(L).get(R);a.get(L)!==_&&(n.uniformBlockBinding(L,_,R.__bindingPointIndex),a.set(L,_))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},scissor:function(R){$.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),$.copy(R))},viewport:function(R){Y.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Y.copy(R))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},re=null,ne={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new ke(0,0,0),C=0,T=!1,E=null,b=null,N=null,B=null,G=null,$.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Ex(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,A){return f?new OffscreenCanvas(S,A):ks("canvas")}function v(S,A,F){let k=1,D=se(S);if((D.width>F||D.height>F)&&(k=F/Math.max(D.width,D.height)),k<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let O=Math.floor(k*D.width),R=Math.floor(k*D.height);u===void 0&&(u=m(O,R));let L=A?m(O,R):u;return L.width=O,L.height=R,L.getContext("2d").drawImage(S,0,0,O,R),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+O+"x"+R+")."),L}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),S}return S}function p(S){return S.generateMipmaps}function g(S){n.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(S,A,F,k,D=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let O=A;if(A===n.RED&&(F===n.FLOAT&&(O=n.R32F),F===n.HALF_FLOAT&&(O=n.R16F),F===n.UNSIGNED_BYTE&&(O=n.R8)),A===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(O=n.R8UI),F===n.UNSIGNED_SHORT&&(O=n.R16UI),F===n.UNSIGNED_INT&&(O=n.R32UI),F===n.BYTE&&(O=n.R8I),F===n.SHORT&&(O=n.R16I),F===n.INT&&(O=n.R32I)),A===n.RG&&(F===n.FLOAT&&(O=n.RG32F),F===n.HALF_FLOAT&&(O=n.RG16F),F===n.UNSIGNED_BYTE&&(O=n.RG8)),A===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(O=n.RG8UI),F===n.UNSIGNED_SHORT&&(O=n.RG16UI),F===n.UNSIGNED_INT&&(O=n.RG32UI),F===n.BYTE&&(O=n.RG8I),F===n.SHORT&&(O=n.RG16I),F===n.INT&&(O=n.RG32I)),A===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(O=n.RGB8UI),F===n.UNSIGNED_SHORT&&(O=n.RGB16UI),F===n.UNSIGNED_INT&&(O=n.RGB32UI),F===n.BYTE&&(O=n.RGB8I),F===n.SHORT&&(O=n.RGB16I),F===n.INT&&(O=n.RGB32I)),A===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),F===n.UNSIGNED_INT&&(O=n.RGBA32UI),F===n.BYTE&&(O=n.RGBA8I),F===n.SHORT&&(O=n.RGBA16I),F===n.INT&&(O=n.RGBA32I)),A===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),A===n.RGBA){let R=D?Yo:Et.getTransfer(k);F===n.FLOAT&&(O=n.RGBA32F),F===n.HALF_FLOAT&&(O=n.RGBA16F),F===n.UNSIGNED_BYTE&&(O=R===Nt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_buffer_float"),O}function M(S,A){let F;return S?A===null||A===ga||A===Qs?F=n.DEPTH24_STENCIL8:A===jn?F=n.DEPTH32F_STENCIL8:A===Ks&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ga||A===Qs?F=n.DEPTH_COMPONENT24:A===jn?F=n.DEPTH_COMPONENT32F:A===Ks&&(F=n.DEPTH_COMPONENT16),F}function C(S,A){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ri&&S.minFilter!==Sn?Math.log2(Math.max(A.width,A.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?A.mipmaps.length:1}function T(S){let A=S.target;A.removeEventListener("dispose",T),(function(F){let k=i.get(F);if(k.__webglInit===void 0)return;let D=F.source,O=d.get(D);if(O){let R=O[k.__cacheKey];R.usedTimes--,R.usedTimes===0&&b(F),Object.keys(O).length===0&&d.delete(D)}i.remove(F)})(A),A.isVideoTexture&&h.delete(A)}function E(S){let A=S.target;A.removeEventListener("dispose",E),(function(F){let k=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(k.__webglFramebuffer[O]))for(let R=0;R<k.__webglFramebuffer[O].length;R++)n.deleteFramebuffer(k.__webglFramebuffer[O][R]);else n.deleteFramebuffer(k.__webglFramebuffer[O]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[O])}else{if(Array.isArray(k.__webglFramebuffer))for(let O=0;O<k.__webglFramebuffer.length;O++)n.deleteFramebuffer(k.__webglFramebuffer[O]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let O=0;O<k.__webglColorRenderbuffer.length;O++)k.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[O]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let D=F.textures;for(let O=0,R=D.length;O<R;O++){let L=i.get(D[O]);L.__webglTexture&&(n.deleteTexture(L.__webglTexture),s.memory.textures--),i.remove(D[O])}i.remove(F)})(A)}function b(S){let A=i.get(S);n.deleteTexture(A.__webglTexture);let F=S.source;delete d.get(F)[A.__cacheKey],s.memory.textures--}let N=0;function B(S,A){let F=i.get(S);if(S.isVideoTexture&&(function(k){let D=s.render.frame;h.get(k)!==D&&(h.set(k,D),k.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){let k=S.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void re(F,S,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+A)}let G={[kn]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},Z={[Ri]:n.NEAREST,[f0]:n.NEAREST_MIPMAP_NEAREST,[Ml]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[Dh]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},ee={[w0]:n.NEVER,[L0]:n.ALWAYS,[T0]:n.LESS,[op]:n.LEQUAL,[A0]:n.EQUAL,[R0]:n.GEQUAL,[E0]:n.GREATER,[C0]:n.NOTEQUAL};function J(S,A){if(A.type!==jn||e.has("OES_texture_float_linear")!==!1||A.magFilter!==Sn&&A.magFilter!==Dh&&A.magFilter!==Ml&&A.magFilter!==Hi&&A.minFilter!==Sn&&A.minFilter!==Dh&&A.minFilter!==Ml&&A.minFilter!==Hi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,G[A.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,G[A.wrapT]),S!==n.TEXTURE_3D&&S!==n.TEXTURE_2D_ARRAY||n.texParameteri(S,n.TEXTURE_WRAP_R,G[A.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Z[A.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,ee[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ri||A.minFilter!==Ml&&A.minFilter!==Hi||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function te(S,A){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,A.addEventListener("dispose",T));let k=A.source,D=d.get(k);D===void 0&&(D={},d.set(k,D));let O=(function(R){let L=[];return L.push(R.wrapS),L.push(R.wrapT),L.push(R.wrapR||0),L.push(R.magFilter),L.push(R.minFilter),L.push(R.anisotropy),L.push(R.internalFormat),L.push(R.format),L.push(R.type),L.push(R.generateMipmaps),L.push(R.premultiplyAlpha),L.push(R.flipY),L.push(R.unpackAlignment),L.push(R.colorSpace),L.join()})(A);if(O!==S.__cacheKey){D[O]===void 0&&(D[O]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,F=!0),D[O].usedTimes++;let R=D[S.__cacheKey];R!==void 0&&(D[S.__cacheKey].usedTimes--,R.usedTimes===0&&b(A)),S.__cacheKey=O,S.__webglTexture=D[O].texture}return F}function re(S,A,F){let k=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(k=n.TEXTURE_3D);let D=te(S,A),O=A.source;t.bindTexture(k,S.__webglTexture,n.TEXTURE0+F);let R=i.get(O);if(O.version!==R.__version||D===!0){t.activeTexture(n.TEXTURE0+F);let L=Et.getPrimaries(Et.workingColorSpace),_=A.colorSpace===zr?null:Et.getPrimaries(A.colorSpace),P=A.colorSpace===zr||L===_?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let I=v(A.image,!1,r.maxTextureSize);I=pe(A,I);let W=a.convert(A.format,A.colorSpace),V=a.convert(A.type),q,oe=x(A.internalFormat,W,V,A.colorSpace,A.isVideoTexture);J(k,A);let he=A.mipmaps,me=A.isVideoTexture!==!0,le=R.__version===void 0||D===!0,Se=O.dataReady,we=C(A,I);if(A.isDepthTexture)oe=M(A.format===Oa,A.type),le&&(me?t.texStorage2D(n.TEXTURE_2D,1,oe,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,oe,I.width,I.height,0,W,V,null));else if(A.isDataTexture)if(he.length>0){me&&le&&t.texStorage2D(n.TEXTURE_2D,we,oe,he[0].width,he[0].height);for(let Me=0,De=he.length;Me<De;Me++)q=he[Me],me?Se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,q.width,q.height,W,V,q.data):t.texImage2D(n.TEXTURE_2D,Me,oe,q.width,q.height,0,W,V,q.data);A.generateMipmaps=!1}else me?(le&&t.texStorage2D(n.TEXTURE_2D,we,oe,I.width,I.height),Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,W,V,I.data)):t.texImage2D(n.TEXTURE_2D,0,oe,I.width,I.height,0,W,V,I.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,oe,he[0].width,he[0].height,I.depth);for(let Me=0,De=he.length;Me<De;Me++)if(q=he[Me],A.format!==pn)if(W!==null)if(me){if(Se)if(A.layerUpdates.size>0){let Ye=pp(q.width,q.height,A.format,A.type);for(let Qe of A.layerUpdates){let Te=q.data.subarray(Qe*Ye/q.data.BYTES_PER_ELEMENT,(Qe+1)*Ye/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Qe,q.width,q.height,1,W,Te)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,q.width,q.height,I.depth,W,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,oe,q.width,q.height,I.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,q.width,q.height,I.depth,W,V,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,oe,q.width,q.height,I.depth,0,W,V,q.data)}else{me&&le&&t.texStorage2D(n.TEXTURE_2D,we,oe,he[0].width,he[0].height);for(let Me=0,De=he.length;Me<De;Me++)q=he[Me],A.format!==pn?W!==null?me?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,q.width,q.height,W,q.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,oe,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,q.width,q.height,W,V,q.data):t.texImage2D(n.TEXTURE_2D,Me,oe,q.width,q.height,0,W,V,q.data)}else if(A.isDataArrayTexture)if(me){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,oe,I.width,I.height,I.depth),Se)if(A.layerUpdates.size>0){let Me=pp(I.width,I.height,A.format,A.type);for(let De of A.layerUpdates){let Ye=I.data.subarray(De*Me/I.data.BYTES_PER_ELEMENT,(De+1)*Me/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,I.width,I.height,1,W,V,Ye)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,W,V,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,I.width,I.height,I.depth,0,W,V,I.data);else if(A.isData3DTexture)me?(le&&t.texStorage3D(n.TEXTURE_3D,we,oe,I.width,I.height,I.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,W,V,I.data)):t.texImage3D(n.TEXTURE_3D,0,oe,I.width,I.height,I.depth,0,W,V,I.data);else if(A.isFramebufferTexture){if(le)if(me)t.texStorage2D(n.TEXTURE_2D,we,oe,I.width,I.height);else{let Me=I.width,De=I.height;for(let Ye=0;Ye<we;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,oe,Me,De,0,W,V,null),Me>>=1,De>>=1}}else if(he.length>0){if(me&&le){let Me=se(he[0]);t.texStorage2D(n.TEXTURE_2D,we,oe,Me.width,Me.height)}for(let Me=0,De=he.length;Me<De;Me++)q=he[Me],me?Se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,W,V,q):t.texImage2D(n.TEXTURE_2D,Me,oe,W,V,q);A.generateMipmaps=!1}else if(me){if(le){let Me=se(I);t.texStorage2D(n.TEXTURE_2D,we,oe,Me.width,Me.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,V,I)}else t.texImage2D(n.TEXTURE_2D,0,oe,W,V,I);p(A)&&g(k),R.__version=O.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function ne(S,A,F,k,D,O){let R=a.convert(F.format,F.colorSpace),L=a.convert(F.type),_=x(F.internalFormat,R,L,F.colorSpace),P=i.get(A),I=i.get(F);if(I.__renderTarget=A,!P.__hasExternalTextures){let W=Math.max(1,A.width>>O),V=Math.max(1,A.height>>O);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,O,_,W,V,A.depth,0,R,L,null):t.texImage2D(D,O,_,W,V,0,R,L,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Q(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,D,I.__webglTexture,0,K(A)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,D,I.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(S,A,F){if(n.bindRenderbuffer(n.RENDERBUFFER,S),A.depthBuffer){let k=A.depthTexture,D=k&&k.isDepthTexture?k.type:null,O=M(A.stencilBuffer,D),R=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=K(A);Q(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,O,A.width,A.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,O,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,O,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,S)}else{let k=A.textures;for(let D=0;D<k.length;D++){let O=k[D],R=a.convert(O.format,O.colorSpace),L=a.convert(O.type),_=x(O.internalFormat,R,L,O.colorSpace),P=K(A);F&&Q(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,P,_,A.width,A.height):Q(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P,_,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(S){let A=i.get(S),F=S.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==S.depthTexture){let k=S.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),k){let D=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,k.removeEventListener("dispose",D)};k.addEventListener("dispose",D),A.__depthDisposeCallback=D}A.__boundDepthTexture=k}if(S.depthTexture&&!A.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(D.depthTexture);O.__renderTarget=D,O.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),B(D.depthTexture,0);let R=O.__webglTexture,L=K(D);if(D.depthTexture.format===Bs)Q(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0);else{if(D.depthTexture.format!==Oa)throw new Error("Unknown depthTexture format");Q(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0)}})(A.__webglFramebuffer,S)}else if(F){A.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[k]),A.__webglDepthbuffer[k]===void 0)A.__webglDepthbuffer[k]=n.createRenderbuffer(),j(A.__webglDepthbuffer[k],S,!1);else{let D=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=A.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),j(A.__webglDepthbuffer,S,!1);else{let k=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let $=[],Y=[];function K(S){return Math.min(r.maxSamples,S.samples)}function Q(S){let A=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(S,A){let F=S.colorSpace,k=S.format,D=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==ka&&F!==zr&&(Et.getTransfer(F)===Nt?k===pn&&D===Wi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),A}function se(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=N;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),N+=1,S},this.resetTextureUnits=function(){N=0},this.setTexture2D=B,this.setTexture2DArray=function(S,A){let F=i.get(S);S.version>0&&F.__version!==S.version?re(F,S,A):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+A)},this.setTexture3D=function(S,A){let F=i.get(S);S.version>0&&F.__version!==S.version?re(F,S,A):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+A)},this.setTextureCube=function(S,A){let F=i.get(S);S.version>0&&F.__version!==S.version?(function(k,D,O){if(D.image.length!==6)return;let R=te(k,D),L=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+O);let _=i.get(L);if(L.version!==_.__version||R===!0){t.activeTexture(n.TEXTURE0+O);let P=Et.getPrimaries(Et.workingColorSpace),I=D.colorSpace===zr?null:Et.getPrimaries(D.colorSpace),W=D.colorSpace===zr||P===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let V=D.isCompressedTexture||D.image[0].isCompressedTexture,q=D.image[0]&&D.image[0].isDataTexture,oe=[];for(let Te=0;Te<6;Te++)oe[Te]=V||q?q?D.image[Te].image:D.image[Te]:v(D.image[Te],!0,r.maxCubemapSize),oe[Te]=pe(D,oe[Te]);let he=oe[0],me=a.convert(D.format,D.colorSpace),le=a.convert(D.type),Se=x(D.internalFormat,me,le,D.colorSpace),we=D.isVideoTexture!==!0,Me=_.__version===void 0||R===!0,De=L.dataReady,Ye,Qe=C(D,he);if(J(n.TEXTURE_CUBE_MAP,D),V){we&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Se,he.width,he.height);for(let Te=0;Te<6;Te++){Ye=oe[Te].mipmaps;for(let Ue=0;Ue<Ye.length;Ue++){let nt=Ye[Ue];D.format!==pn?me!==null?we?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue,0,0,nt.width,nt.height,me,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue,Se,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue,0,0,nt.width,nt.height,me,le,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue,Se,nt.width,nt.height,0,me,le,nt.data)}}}else{if(Ye=D.mipmaps,we&&Me){Ye.length>0&&Qe++;let Te=se(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(q){we?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe[Te].width,oe[Te].height,me,le,oe[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,oe[Te].width,oe[Te].height,0,me,le,oe[Te].data);for(let Ue=0;Ue<Ye.length;Ue++){let nt=Ye[Ue].image[Te].image;we?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue+1,0,0,nt.width,nt.height,me,le,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue+1,Se,nt.width,nt.height,0,me,le,nt.data)}}else{we?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,me,le,oe[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,me,le,oe[Te]);for(let Ue=0;Ue<Ye.length;Ue++){let nt=Ye[Ue];we?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue+1,0,0,me,le,nt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue+1,Se,me,le,nt.image[Te])}}}p(D)&&g(n.TEXTURE_CUBE_MAP),_.__version=L.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version})(F,S,A):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+A)},this.rebindTextures=function(S,A,F){let k=i.get(S);A!==void 0&&ne(k.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&X(S)},this.setupRenderTarget=function(S){let A=S.texture,F=i.get(S),k=i.get(A);S.addEventListener("dispose",E);let D=S.textures,O=S.isWebGLCubeRenderTarget===!0,R=D.length>1;if(R||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=A.version,s.memory.textures++),O){F.__webglFramebuffer=[];for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer[L]=[];for(let _=0;_<A.mipmaps.length;_++)F.__webglFramebuffer[L][_]=n.createFramebuffer()}else F.__webglFramebuffer[L]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer=[];for(let L=0;L<A.mipmaps.length;L++)F.__webglFramebuffer[L]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(R)for(let L=0,_=D.length;L<_;L++){let P=i.get(D[L]);P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture(),s.memory.textures++)}if(S.samples>0&&Q(S)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let L=0;L<D.length;L++){let _=D[L];F.__webglColorRenderbuffer[L]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[L]);let P=a.convert(_.format,_.colorSpace),I=a.convert(_.type),W=x(_.internalFormat,P,I,_.colorSpace,S.isXRRenderTarget===!0),V=K(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,W,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,F.__webglColorRenderbuffer[L])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),j(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),J(n.TEXTURE_CUBE_MAP,A);for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0)for(let _=0;_<A.mipmaps.length;_++)ne(F.__webglFramebuffer[L][_],S,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_);else ne(F.__webglFramebuffer[L],S,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);p(A)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(R){for(let L=0,_=D.length;L<_;L++){let P=D[L],I=i.get(P);t.bindTexture(n.TEXTURE_2D,I.__webglTexture),J(n.TEXTURE_2D,P),ne(F.__webglFramebuffer,S,P,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,0),p(P)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let L=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(L=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,k.__webglTexture),J(L,A),A.mipmaps&&A.mipmaps.length>0)for(let _=0;_<A.mipmaps.length;_++)ne(F.__webglFramebuffer[_],S,A,n.COLOR_ATTACHMENT0,L,_);else ne(F.__webglFramebuffer,S,A,n.COLOR_ATTACHMENT0,L,0);p(A)&&g(L),t.unbindTexture()}S.depthBuffer&&X(S)},this.updateRenderTargetMipmap=function(S){let A=S.textures;for(let F=0,k=A.length;F<k;F++){let D=A[F];if(p(D)){let O=y(S),R=i.get(D).__webglTexture;t.bindTexture(O,R),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(Q(S)===!1){let A=S.textures,F=S.width,k=S.height,D=n.COLOR_BUFFER_BIT,O=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=i.get(S),L=A.length>1;if(L)for(let _=0;_<A.length;_++)t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,R.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,R.__webglFramebuffer);for(let _=0;_<A.length;_++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),L){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,R.__webglColorRenderbuffer[_]);let P=i.get(A[_]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,F,k,0,0,F,k,D,n.NEAREST),l===!0&&($.length=0,Y.length=0,$.push(n.COLOR_ATTACHMENT0+_),S.depthBuffer&&S.resolveDepthBuffer===!1&&($.push(O),Y.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),L)for(let _=0;_<A.length;_++){t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,R.__webglColorRenderbuffer[_]);let P=i.get(A[_]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,R.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let A=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Q}function Cx(n,e){return{convert:function(t,i=zr){let r,a=Et.getTransfer(i);if(t===Wi)return n.UNSIGNED_BYTE;if(t===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Ld)return n.BYTE;if(t===Pd)return n.SHORT;if(t===Ks)return n.UNSIGNED_SHORT;if(t===Uh)return n.INT;if(t===ga)return n.UNSIGNED_INT;if(t===jn)return n.FLOAT;if(t===Yn)return n.HALF_FLOAT;if(t===m0)return n.ALPHA;if(t===g0)return n.RGB;if(t===pn)return n.RGBA;if(t===v0)return n.LUMINANCE;if(t===y0)return n.LUMINANCE_ALPHA;if(t===Bs)return n.DEPTH_COMPONENT;if(t===Oa)return n.DEPTH_STENCIL;if(t===eo)return n.RED;if(t===zh)return n.RED_INTEGER;if(t===x0)return n.RG;if(t===Dd)return n.RG_INTEGER;if(t===Ud)return n.RGBA_INTEGER;if(t===Bh||t===Oh||t===kh||t===Vh)if(a===Nt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Bh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Oh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===kh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Vh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Bh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Oh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===kh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Vh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Nd||t===Fd||t===zd||t===Bd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Nd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Fd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===zd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Bd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Od||t===kd||t===Vd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Od||t===kd)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Vd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Gd||t===Hd||t===Wd||t===qd||t===Xd||t===jd||t===Yd||t===$d||t===Zd||t===Jd||t===Kd||t===Qd||t===ep||t===tp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Gd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Hd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Wd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Xd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===jd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Yd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$d)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Zd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Jd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Kd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Qd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ep)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===tp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Gh||t===np||t===ip){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Gh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===np)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ip)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===_0||t===rp||t===ap||t===sp){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===rp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ap)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===sp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Qs?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Rx={type:"move"},wl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new rn;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends Lr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new Ap,p=t.getContextAttributes(),g=null,y=null,x=[],M=[],C=new ye,T=null,E=new bn;E.viewport=new ct;let b=new bn;b.viewport=new ct;let N=[E,b],B=new yh,G=null,Z=null;function ee(Y){let K=M.indexOf(Y.inputSource);if(K===-1)return;let Q=x[K];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,c||s),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",te);for(let Y=0;Y<x.length;Y++){let K=M[Y];K!==null&&(M[Y]=null,x[Y].disconnect(K))}G=null,Z=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,y=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function te(Y){for(let K=0;K<Y.removed.length;K++){let Q=Y.removed[K],pe=M.indexOf(Q);pe>=0&&(M[pe]=null,x[pe].disconnect(Q))}for(let K=0;K<Y.added.length;K++){let Q=Y.added[K],pe=M.indexOf(Q);if(pe===-1){for(let S=0;S<x.length;S++){if(S>=M.length){M.push(Q),pe=S;break}if(M[S]===null){M[S]=Q,pe=S;break}}if(pe===-1)break}let se=x[pe];se&&se.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=x[Y];return K===void 0&&(K=new wl,x[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=x[Y];return K===void 0&&(K=new wl,x[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=x[Y];return K===void 0&&(K=new wl,x[Y]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",J),r.addEventListener("inputsourceschange",te),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let K=null,Q=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?Oa:Bs,Q=p.stencil?Qs:ga);let se={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(se),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:pn,type:Wi,depthTexture:new il(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ai(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let re=new U,ne=new U;function j(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,Q=Y.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),B.near=b.near=E.near=K,B.far=b.far=E.far=Q,G===B.near&&Z===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,Z=B.far),E.layers.mask=2|Y.layers.mask,b.layers.mask=4|Y.layers.mask,B.layers.mask=E.layers.mask|b.layers.mask;let pe=Y.parent,se=B.cameras;j(B,pe);for(let S=0;S<se.length;S++)j(se[S],pe);se.length===2?(function(S,A,F){re.setFromMatrixPosition(A.matrixWorld),ne.setFromMatrixPosition(F.matrixWorld);let k=re.distanceTo(ne),D=A.projectionMatrix.elements,O=F.projectionMatrix.elements,R=D[14]/(D[10]-1),L=D[14]/(D[10]+1),_=(D[9]+1)/D[5],P=(D[9]-1)/D[5],I=(D[8]-1)/D[0],W=(O[8]+1)/O[0],V=R*I,q=R*W,oe=k/(-I+W),he=oe*-I;if(A.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(he),S.translateZ(oe),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),D[10]===-1)S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let me=R+oe,le=L+oe,Se=V-he,we=q+(k-he),Me=_*L/le*me,De=P*L/le*me;S.projectionMatrix.makePerspective(Se,we,Me,De,me,le),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(B,E,b):B.projectionMatrix.copy(E.projectionMatrix),(function(S,A,F){F===null?S.matrix.copy(A.matrixWorld):(S.matrix.copy(F.matrixWorld),S.matrix.invert(),S.matrix.multiply(A.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrixInverse.copy(A.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Os*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(Y,B,pe)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)};let X=null,$=new cg;$.setAnimationLoop((function(Y,K){if(h=K.getViewerPose(c||s),m=K,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let pe=!1;Q.length!==B.cameras.length&&(B.cameras.length=0,pe=!0);for(let S=0;S<Q.length;S++){let A=Q[S],F=null;if(f!==null)F=f.getViewport(A);else{let D=u.getViewSubImage(d,A);F=D.viewport,S===0&&(e.setRenderTargetTextures(y,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let k=N[S];k===void 0&&(k=new bn,k.layers.enable(S),k.viewport=new ct,N[S]=k),k.matrix.fromArray(A.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(A.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(F.x,F.y,F.width,F.height),S===0&&(B.matrix.copy(k.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pe===!0&&B.cameras.push(k)}let se=r.enabledFeatures;if(se&&se.includes("depth-sensing")){let S=u.getDepthInformation(Q[0]);S&&S.isValid&&S.texture&&v.init(e,S,r.renderState)}}for(let Q=0;Q<x.length;Q++){let pe=M[Q],se=x[Q];pe!==null&&se!==void 0&&se.update(pe,K,c||s)}X&&X(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null})),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}},Ka=new wn,Lx=new Le;function Px(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===oi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===oi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Ka.copy(l),Ka.x*=-1,Ka.y*=-1,Ka.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ka.y*=-1,Ka.z*=-1),r.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Ka)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,hp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===oi&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Ix(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,m){let v=u.value,p=d+"_"+f;if(m[p]===void 0)return m[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[p];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[p]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(p){let g=p.uniforms,y=0,x=16;for(let C=0,T=g.length;C<T;C++){let E=Array.isArray(g[C])?g[C]:[g[C]];for(let b=0,N=E.length;b<N;b++){let B=E[b],G=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,ee=G.length;Z<ee;Z++){let J=c(G[Z]),te=y%x,re=te%J.boundary,ne=te+re;y+=re,ne!==0&&x-ne<J.storage&&(y+=x-ne),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=J.storage}}}let M=y%x;M>0&&(y+=x-M),p.__size=y,p.__cache={}})(u),f=(function(p){let g=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=g;let y=n.createBuffer(),x=p.__size,M=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=f,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(p){let g=r[p.id],y=p.uniforms,x=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,C=y.length;M<C;M++){let T=Array.isArray(y[M])?y[M]:[y[M]];for(let E=0,b=T.length;E<b;E++){let N=T[E];if(l(N,M,E,x)===!0){let B=N.__offset,G=Array.isArray(N.value)?N.value:[N.value],Z=0;for(let ee=0;ee<G.length;ee++){let J=G[ee],te=c(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,B+Z,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var jh=class{constructor(e={}){let{canvas:t=P0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let m=new Uint32Array(4),v=new Int32Array(4),p=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Fr,this.toneMappingExposure=1;let M=this,C=!1,T=0,E=0,b=null,N=-1,B=null,G=new ct,Z=new ct,ee=null,J=new ke(0),te=0,re=t.width,ne=t.height,j=1,X=null,$=null,Y=new ct(0,0,re,ne),K=new ct(0,0,re,ne),Q=!1,pe=new Ur,se=!1,S=!1;this.transmissionResolutionScale=1;let A=new Le,F=new Le,k=new U,D=new ct,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},R=!1;function L(){return b===null?j:1}let _,P,I,W,V,q,oe,he,me,le,Se,we,Me,De,Ye,Qe,Te,Ue,nt,Wt,Bn,qt,xn,H,w=i;function fe(z,ae){return t.getContext(z,ae)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),w===null){let ae="webgl2";if(w=fe(ae,z),w===null)throw fe(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function ue(){_=new py(w),_.init(),qt=new Cx(w,_),P=new cy(w,_,e,qt),I=new Ax(w,_),P.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),W=new gy(w),V=new gx,q=new Ex(w,_,I,V,P,qt,W),oe=new uy(M),he=new dy(M),me=new ry(w),xn=new oy(w,me),le=new fy(w,me,W,xn),Se=new yy(w,le,me,W),nt=new vy(w,P,q),Qe=new hy(V),we=new mx(M,oe,he,_,P,xn,Qe),Me=new Px(M,V),De=new yx,Ye=new Sx(_),Ue=new sy(M,oe,he,I,Se,f,l),Te=new wx(M,Se,P),H=new Ix(w,W,P,I),Wt=new ly(w,_,W),Bn=new my(w,_,W),W.programs=we.programs,M.capabilities=P,M.extensions=_,M.properties=V,M.renderLists=De,M.shadowMap=Te,M.state=I,M.info=W}ue();let ve=new Ep(M,w);function Ae(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let z=W.autoReset,ae=Te.enabled,de=Te.autoUpdate,xe=Te.needsUpdate,ce=Te.type;ue(),W.autoReset=z,Te.enabled=ae,Te.autoUpdate=de,Te.needsUpdate=xe,Te.type=ce}function Oe(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Mt(z){let ae=z.target;ae.removeEventListener("dispose",Mt),(function(de){(function(xe){let ce=V.get(xe).programs;ce!==void 0&&(ce.forEach((function(be){we.releaseProgram(be)})),xe.isShaderMaterial&&we.releaseShaderCache(xe))})(de),V.remove(de)})(ae)}function yt(z,ae,de){z.transparent===!0&&z.side===zt&&z.forceSinglePass===!1?(z.side=oi,z.needsUpdate=!0,hc(z,ae,de),z.side=Zs,z.needsUpdate=!0,hc(z,ae,de),z.side=zt):hc(z,ae,de)}this.xr=ve,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let z=_.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=_.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(z){z!==void 0&&(j=z,this.setSize(re,ne,!1))},this.getSize=function(z){return z.set(re,ne)},this.setSize=function(z,ae,de=!0){ve.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(re=z,ne=ae,t.width=Math.floor(z*j),t.height=Math.floor(ae*j),de===!0&&(t.style.width=z+"px",t.style.height=ae+"px"),this.setViewport(0,0,z,ae))},this.getDrawingBufferSize=function(z){return z.set(re*j,ne*j).floor()},this.setDrawingBufferSize=function(z,ae,de){re=z,ne=ae,j=de,t.width=Math.floor(z*de),t.height=Math.floor(ae*de),this.setViewport(0,0,z,ae)},this.getCurrentViewport=function(z){return z.copy(G)},this.getViewport=function(z){return z.copy(Y)},this.setViewport=function(z,ae,de,xe){z.isVector4?Y.set(z.x,z.y,z.z,z.w):Y.set(z,ae,de,xe),I.viewport(G.copy(Y).multiplyScalar(j).round())},this.getScissor=function(z){return z.copy(K)},this.setScissor=function(z,ae,de,xe){z.isVector4?K.set(z.x,z.y,z.z,z.w):K.set(z,ae,de,xe),I.scissor(Z.copy(K).multiplyScalar(j).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(z){I.setScissorTest(Q=z)},this.setOpaqueSort=function(z){X=z},this.setTransparentSort=function(z){$=z},this.getClearColor=function(z){return z.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(z=!0,ae=!0,de=!0){let xe=0;if(z){let ce=!1;if(b!==null){let be=b.texture.format;ce=be===Ud||be===Dd||be===zh}if(ce){let be=b.texture.type,Pe=be===Wi||be===ga||be===Ks||be===Qs||be===Nh||be===Fh,Ie=Ue.getClearColor(),He=Ue.getClearAlpha(),at=Ie.r,it=Ie.g,st=Ie.b;Pe?(m[0]=at,m[1]=it,m[2]=st,m[3]=He,w.clearBufferuiv(w.COLOR,0,m)):(v[0]=at,v[1]=it,v[2]=st,v[3]=He,w.clearBufferiv(w.COLOR,0,v))}else xe|=w.COLOR_BUFFER_BIT}ae&&(xe|=w.DEPTH_BUFFER_BIT),de&&(xe|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ue.dispose(),De.dispose(),Ye.dispose(),V.dispose(),oe.dispose(),he.dispose(),Se.dispose(),xn.dispose(),H.dispose(),we.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Bt),ve.removeEventListener("sessionend",Ut),bt.stop()},this.renderBufferDirect=function(z,ae,de,xe,ce,be){ae===null&&(ae=O);let Pe=ce.isMesh&&ce.matrixWorld.determinant()<0,Ie=(function(Ft,un,ii,dt,rt){un.isScene!==!0&&(un=O),q.resetTextureUnits();let Ui=un.fog,Lu=dt.isMeshStandardMaterial?un.environment:null,uc=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:ka,Qr=(dt.isMeshStandardMaterial?he:oe).get(dt.envMap||Lu),ir=dt.vertexColors===!0&&!!ii.attributes.color&&ii.attributes.color.itemSize===4,ys=!!ii.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),_r=!!ii.morphAttributes.position,Pu=!!ii.morphAttributes.normal,xs=!!ii.morphAttributes.color,Yf=Fr;dt.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Yf=M.toneMapping));let $f=ii.morphAttributes.position||ii.morphAttributes.normal||ii.morphAttributes.color,i1=$f!==void 0?$f.length:0,xt=V.get(dt),r1=g.state.lights;if(se===!0&&(S===!0||Ft!==B)){let Ai=Ft===B&&dt.id===N;Qe.setState(dt,Ft,Ai)}let Ni=!1;dt.version===xt.__version?xt.needsLights&&xt.lightsStateVersion!==r1.state.version||xt.outputColorSpace!==uc||rt.isBatchedMesh&&xt.batching===!1?Ni=!0:rt.isBatchedMesh||xt.batching!==!0?rt.isBatchedMesh&&xt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&xt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&xt.instancing===!1?Ni=!0:rt.isInstancedMesh||xt.instancing!==!0?rt.isSkinnedMesh&&xt.skinning===!1?Ni=!0:rt.isSkinnedMesh||xt.skinning!==!0?rt.isInstancedMesh&&xt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&xt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&xt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&xt.instancingMorph===!1&&rt.morphTexture!==null||xt.envMap!==Qr||dt.fog===!0&&xt.fog!==Ui?Ni=!0:xt.numClippingPlanes===void 0||xt.numClippingPlanes===Qe.numPlanes&&xt.numIntersection===Qe.numIntersection?(xt.vertexAlphas!==ir||xt.vertexTangents!==ys||xt.morphTargets!==_r||xt.morphNormals!==Pu||xt.morphColors!==xs||xt.toneMapping!==Yf||xt.morphTargetsCount!==i1)&&(Ni=!0):Ni=!0:Ni=!0:Ni=!0:Ni=!0:(Ni=!0,xt.__version=dt.version);let Da=xt.currentProgram;Ni===!0&&(Da=hc(dt,un,rt));let Zf=!1,No=!1,Iu=!1,dn=Da.getUniforms(),ea=xt.uniforms;if(I.useProgram(Da.program)&&(Zf=!0,No=!0,Iu=!0),dt.id!==N&&(N=dt.id,No=!0),Zf||B!==Ft){I.buffers.depth.getReversed()?(A.copy(Ft.projectionMatrix),D0(A),U0(A),dn.setValue(w,"projectionMatrix",A)):dn.setValue(w,"projectionMatrix",Ft.projectionMatrix),dn.setValue(w,"viewMatrix",Ft.matrixWorldInverse);let Ai=dn.map.cameraPosition;Ai!==void 0&&Ai.setValue(w,k.setFromMatrixPosition(Ft.matrixWorld)),P.logarithmicDepthBuffer&&dn.setValue(w,"logDepthBufFC",2/(Math.log(Ft.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&dn.setValue(w,"isOrthographic",Ft.isOrthographicCamera===!0),B!==Ft&&(B=Ft,No=!0,Iu=!0)}if(rt.isSkinnedMesh){dn.setOptional(w,rt,"bindMatrix"),dn.setOptional(w,rt,"bindMatrixInverse");let Ai=rt.skeleton;Ai&&(Ai.boneTexture===null&&Ai.computeBoneTexture(),dn.setValue(w,"boneTexture",Ai.boneTexture,q))}rt.isBatchedMesh&&(dn.setOptional(w,rt,"batchingTexture"),dn.setValue(w,"batchingTexture",rt._matricesTexture,q),dn.setOptional(w,rt,"batchingIdTexture"),dn.setValue(w,"batchingIdTexture",rt._indirectTexture,q),dn.setOptional(w,rt,"batchingColorTexture"),rt._colorsTexture!==null&&dn.setValue(w,"batchingColorTexture",rt._colorsTexture,q));let Du=ii.morphAttributes;Du.position===void 0&&Du.normal===void 0&&Du.color===void 0||nt.update(rt,ii,Da),(No||xt.receiveShadow!==rt.receiveShadow)&&(xt.receiveShadow=rt.receiveShadow,dn.setValue(w,"receiveShadow",rt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(ea.envMap.value=Qr,ea.flipEnvMap.value=Qr.isCubeTexture&&Qr.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&un.environment!==null&&(ea.envMapIntensity.value=un.environmentIntensity),No&&(dn.setValue(w,"toneMappingExposure",M.toneMappingExposure),xt.needsLights&&(Fi=Iu,(rr=ea).ambientLightColor.needsUpdate=Fi,rr.lightProbe.needsUpdate=Fi,rr.directionalLights.needsUpdate=Fi,rr.directionalLightShadows.needsUpdate=Fi,rr.pointLights.needsUpdate=Fi,rr.pointLightShadows.needsUpdate=Fi,rr.spotLights.needsUpdate=Fi,rr.spotLightShadows.needsUpdate=Fi,rr.rectAreaLights.needsUpdate=Fi,rr.hemisphereLights.needsUpdate=Fi),Ui&&dt.fog===!0&&Me.refreshFogUniforms(ea,Ui),Me.refreshMaterialUniforms(ea,dt,j,ne,g.state.transmissionRenderTarget[Ft.id]),io.upload(w,Xf(xt),ea,q));var rr,Fi;if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(io.upload(w,Xf(xt),ea,q),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&dn.setValue(w,"center",rt.center),dn.setValue(w,"modelViewMatrix",rt.modelViewMatrix),dn.setValue(w,"normalMatrix",rt.normalMatrix),dn.setValue(w,"modelMatrix",rt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Ai=dt.uniformsGroups;for(let Uu=0,a1=Ai.length;Uu<a1;Uu++){let Jf=Ai[Uu];H.update(Jf,Da),H.bind(Jf,Da)}}return Da})(z,ae,de,xe,ce);I.setMaterial(xe,Pe);let He=de.index,at=1;if(xe.wireframe===!0){if(He=le.getWireframeAttribute(de),He===void 0)return;at=2}let it=de.drawRange,st=de.attributes.position,mt=it.start*at,Vt=(it.start+it.count)*at;be!==null&&(mt=Math.max(mt,be.start*at),Vt=Math.min(Vt,(be.start+be.count)*at)),He!==null?(mt=Math.max(mt,0),Vt=Math.min(Vt,He.count)):st!=null&&(mt=Math.max(mt,0),Vt=Math.min(Vt,st.count));let Wn=Vt-mt;if(Wn<0||Wn===1/0)return;let Xt;xn.setup(ce,xe,Ie,de,He);let Zt=Wt;if(He!==null&&(Xt=me.get(He),Zt=Bn,Zt.setIndex(Xt)),ce.isMesh)xe.wireframe===!0?(I.setLineWidth(xe.wireframeLinewidth*L()),Zt.setMode(w.LINES)):Zt.setMode(w.TRIANGLES);else if(ce.isLine){let Ft=xe.linewidth;Ft===void 0&&(Ft=1),I.setLineWidth(Ft*L()),ce.isLineSegments?Zt.setMode(w.LINES):ce.isLineLoop?Zt.setMode(w.LINE_LOOP):Zt.setMode(w.LINE_STRIP)}else ce.isPoints?Zt.setMode(w.POINTS):ce.isSprite&&Zt.setMode(w.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Zt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(_.get("WEBGL_multi_draw"))Zt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Ft=ce._multiDrawStarts,un=ce._multiDrawCounts,ii=ce._multiDrawCount,dt=He?me.get(He).bytesPerElement:1,rt=V.get(xe).currentProgram.getUniforms();for(let Ui=0;Ui<ii;Ui++)rt.setValue(w,"_gl_DrawID",Ui),Zt.render(Ft[Ui]/dt,un[Ui])}else if(ce.isInstancedMesh)Zt.renderInstances(mt,Wn,ce.count);else if(de.isInstancedBufferGeometry){let Ft=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,un=Math.min(de.instanceCount,Ft);Zt.renderInstances(mt,Wn,un)}else Zt.render(mt,Wn)},this.compile=function(z,ae,de=null){de===null&&(de=z),g=Ye.get(de),g.init(ae),x.push(g),de.traverseVisible((function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))})),z!==de&&z.traverseVisible((function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))})),g.setupLights();let xe=new Set;return z.traverse((function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let be=ce.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let Ie=be[Pe];yt(Ie,de,ce),xe.add(Ie)}else yt(be,de,ce),xe.add(be)})),x.pop(),g=null,xe},this.compileAsync=function(z,ae,de=null){let xe=this.compile(z,ae,de);return new Promise((ce=>{function be(){xe.forEach((function(Pe){V.get(Pe).currentProgram.isReady()&&xe.delete(Pe)})),xe.size!==0?setTimeout(be,10):ce(z)}_.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)}))};let tn=null;function Bt(){bt.stop()}function Ut(){bt.start()}let bt=new cg;function on(z,ae,de,xe){if(z.visible===!1)return;if(z.layers.test(ae.layers)){if(z.isGroup)de=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ae);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||pe.intersectsSprite(z)){xe&&D.setFromMatrixPosition(z.matrixWorld).applyMatrix4(F);let be=Se.update(z),Pe=z.material;Pe.visible&&p.push(z,be,Pe,de,D.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||pe.intersectsObject(z))){let be=Se.update(z),Pe=z.material;if(xe&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),D.copy(z.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),D.copy(be.boundingSphere.center)),D.applyMatrix4(z.matrixWorld).applyMatrix4(F)),Array.isArray(Pe)){let Ie=be.groups;for(let He=0,at=Ie.length;He<at;He++){let it=Ie[He],st=Pe[it.materialIndex];st&&st.visible&&p.push(z,be,st,de,D.z,it)}}else Pe.visible&&p.push(z,be,Pe,de,D.z,null)}}let ce=z.children;for(let be=0,Pe=ce.length;be<Pe;be++)on(ce[be],ae,de,xe)}function nr(z,ae,de,xe){let ce=z.opaque,be=z.transmissive,Pe=z.transparent;g.setupLightsView(de),se===!0&&Qe.setGlobalState(M.clippingPlanes,de),xe&&I.viewport(G.copy(xe)),ce.length>0&&cc(ce,ae,de),be.length>0&&cc(be,ae,de),Pe.length>0&&cc(Pe,ae,de),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ia(z,ae,de,xe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[xe.id]===void 0&&(g.state.transmissionRenderTarget[xe.id]=new ai(1,1,{generateMipmaps:!0,type:_.has("EXT_color_buffer_half_float")||_.has("EXT_color_buffer_float")?Yn:Wi,minFilter:Hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ce=g.state.transmissionRenderTarget[xe.id],be=xe.viewport||G;ce.setSize(be.z*M.transmissionResolutionScale,be.w*M.transmissionResolutionScale);let Pe=M.getRenderTarget();M.setRenderTarget(ce),M.getClearColor(J),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),R&&Ue.render(de);let Ie=M.toneMapping;M.toneMapping=Fr;let He=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),g.setupLightsView(xe),se===!0&&Qe.setGlobalState(M.clippingPlanes,xe),cc(z,de,xe),q.updateMultisampleRenderTarget(ce),q.updateRenderTargetMipmap(ce),_.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let it=0,st=ae.length;it<st;it++){let mt=ae[it],Vt=mt.object,Wn=mt.geometry,Xt=mt.material,Zt=mt.group;if(Xt.side===zt&&Vt.layers.test(xe.layers)){let Ft=Xt.side;Xt.side=oi,Xt.needsUpdate=!0,qf(Vt,de,xe,Wn,Xt,Zt),Xt.side=Ft,Xt.needsUpdate=!0,at=!0}}at===!0&&(q.updateMultisampleRenderTarget(ce),q.updateRenderTargetMipmap(ce))}M.setRenderTarget(Pe),M.setClearColor(J,te),He!==void 0&&(xe.viewport=He),M.toneMapping=Ie}function cc(z,ae,de){let xe=ae.isScene===!0?ae.overrideMaterial:null;for(let ce=0,be=z.length;ce<be;ce++){let Pe=z[ce],Ie=Pe.object,He=Pe.geometry,at=xe===null?Pe.material:xe,it=Pe.group;Ie.layers.test(de.layers)&&qf(Ie,ae,de,He,at,it)}}function qf(z,ae,de,xe,ce,be){z.onBeforeRender(M,ae,de,xe,ce,be),z.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ce.onBeforeRender(M,ae,de,xe,z,be),ce.transparent===!0&&ce.side===zt&&ce.forceSinglePass===!1?(ce.side=oi,ce.needsUpdate=!0,M.renderBufferDirect(de,ae,xe,ce,z,be),ce.side=Zs,ce.needsUpdate=!0,M.renderBufferDirect(de,ae,xe,ce,z,be),ce.side=zt):M.renderBufferDirect(de,ae,xe,ce,z,be),z.onAfterRender(M,ae,de,xe,ce,be)}function hc(z,ae,de){ae.isScene!==!0&&(ae=O);let xe=V.get(z),ce=g.state.lights,be=g.state.shadowsArray,Pe=ce.state.version,Ie=we.getParameters(z,ce.state,be,ae,de),He=we.getProgramCacheKey(Ie),at=xe.programs;xe.environment=z.isMeshStandardMaterial?ae.environment:null,xe.fog=ae.fog,xe.envMap=(z.isMeshStandardMaterial?he:oe).get(z.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&z.envMap===null?ae.environmentRotation:z.envMapRotation,at===void 0&&(z.addEventListener("dispose",Mt),at=new Map,xe.programs=at);let it=at.get(He);if(it!==void 0){if(xe.currentProgram===it&&xe.lightsStateVersion===Pe)return jf(z,Ie),it}else Ie.uniforms=we.getUniforms(z),z.onBeforeCompile(Ie,M),it=we.acquireProgram(Ie,He),at.set(He,it),xe.uniforms=Ie.uniforms;let st=xe.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(st.clippingPlanes=Qe.uniform),jf(z,Ie),xe.needsLights=(function(mt){return mt.isMeshLambertMaterial||mt.isMeshToonMaterial||mt.isMeshPhongMaterial||mt.isMeshStandardMaterial||mt.isShadowMaterial||mt.isShaderMaterial&&mt.lights===!0})(z),xe.lightsStateVersion=Pe,xe.needsLights&&(st.ambientLightColor.value=ce.state.ambient,st.lightProbe.value=ce.state.probe,st.directionalLights.value=ce.state.directional,st.directionalLightShadows.value=ce.state.directionalShadow,st.spotLights.value=ce.state.spot,st.spotLightShadows.value=ce.state.spotShadow,st.rectAreaLights.value=ce.state.rectArea,st.ltc_1.value=ce.state.rectAreaLTC1,st.ltc_2.value=ce.state.rectAreaLTC2,st.pointLights.value=ce.state.point,st.pointLightShadows.value=ce.state.pointShadow,st.hemisphereLights.value=ce.state.hemi,st.directionalShadowMap.value=ce.state.directionalShadowMap,st.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,st.spotShadowMap.value=ce.state.spotShadowMap,st.spotLightMatrix.value=ce.state.spotLightMatrix,st.spotLightMap.value=ce.state.spotLightMap,st.pointShadowMap.value=ce.state.pointShadowMap,st.pointShadowMatrix.value=ce.state.pointShadowMatrix),xe.currentProgram=it,xe.uniformsList=null,it}function Xf(z){if(z.uniformsList===null){let ae=z.currentProgram.getUniforms();z.uniformsList=io.seqWithValue(ae.seq,z.uniforms)}return z.uniformsList}function jf(z,ae){let de=V.get(z);de.outputColorSpace=ae.outputColorSpace,de.batching=ae.batching,de.batchingColor=ae.batchingColor,de.instancing=ae.instancing,de.instancingColor=ae.instancingColor,de.instancingMorph=ae.instancingMorph,de.skinning=ae.skinning,de.morphTargets=ae.morphTargets,de.morphNormals=ae.morphNormals,de.morphColors=ae.morphColors,de.morphTargetsCount=ae.morphTargetsCount,de.numClippingPlanes=ae.numClippingPlanes,de.numIntersection=ae.numClipIntersection,de.vertexAlphas=ae.vertexAlphas,de.vertexTangents=ae.vertexTangents,de.toneMapping=ae.toneMapping}bt.setAnimationLoop((function(z){tn&&tn(z)})),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(z){tn=z,ve.setAnimationLoop(z),z===null?bt.stop():bt.start()},ve.addEventListener("sessionstart",Bt),ve.addEventListener("sessionend",Ut),this.render=function(z,ae){if(ae!==void 0&&ae.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(ae),ae=ve.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,ae,b),g=Ye.get(z,x.length),g.init(ae),x.push(g),F.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),pe.setFromProjectionMatrix(F),S=this.localClippingEnabled,se=Qe.init(this.clippingPlanes,S),p=De.get(z,y.length),p.init(),y.push(p),ve.enabled===!0&&ve.isPresenting===!0){let be=M.xr.getDepthSensingMesh();be!==null&&on(be,ae,-1/0,M.sortObjects)}on(z,ae,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,$),R=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,R&&Ue.addToRenderList(p,z),this.info.render.frame++,se===!0&&Qe.beginShadows();let de=g.state.shadowsArray;Te.render(de,z,ae),se===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=p.opaque,ce=p.transmissive;if(g.setupLights(),ae.isArrayCamera){let be=ae.cameras;if(ce.length>0)for(let Pe=0,Ie=be.length;Pe<Ie;Pe++)Ia(xe,ce,z,be[Pe]);R&&Ue.render(z);for(let Pe=0,Ie=be.length;Pe<Ie;Pe++){let He=be[Pe];nr(p,z,He,He.viewport)}}else ce.length>0&&Ia(xe,ce,z,ae),R&&Ue.render(z),nr(p,z,ae);b!==null&&E===0&&(q.updateMultisampleRenderTarget(b),q.updateRenderTargetMipmap(b)),z.isScene===!0&&z.onAfterRender(M,z,ae),xn.resetDefaultState(),N=-1,B=null,x.pop(),x.length>0?(g=x[x.length-1],se===!0&&Qe.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),p=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(z,ae,de){V.get(z.texture).__webglTexture=ae,V.get(z.depthTexture).__webglTexture=de;let xe=V.get(z);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=de===void 0,xe.__autoAllocateDepthBuffer||_.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,ae){let de=V.get(z);de.__webglFramebuffer=ae,de.__useDefaultFramebuffer=ae===void 0};let e1=w.createFramebuffer();this.setRenderTarget=function(z,ae=0,de=0){b=z,T=ae,E=de;let xe=!0,ce=null,be=!1,Pe=!1;if(z){let Ie=V.get(z);if(Ie.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(w.FRAMEBUFFER,null),xe=!1;else if(Ie.__webglFramebuffer===void 0)q.setupRenderTarget(z);else if(Ie.__hasExternalTextures)q.rebindTextures(z,V.get(z.texture).__webglTexture,V.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let it=z.depthTexture;if(Ie.__boundDepthTexture!==it){if(it!==null&&V.has(it)&&(z.width!==it.image.width||z.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(z)}}let He=z.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Pe=!0);let at=V.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(ce=Array.isArray(at[ae])?at[ae][de]:at[ae],be=!0):ce=z.samples>0&&q.useMultisampledRTT(z)===!1?V.get(z).__webglMultisampledFramebuffer:Array.isArray(at)?at[de]:at,G.copy(z.viewport),Z.copy(z.scissor),ee=z.scissorTest}else G.copy(Y).multiplyScalar(j).floor(),Z.copy(K).multiplyScalar(j).floor(),ee=Q;if(de!==0&&(ce=e1),I.bindFramebuffer(w.FRAMEBUFFER,ce)&&xe&&I.drawBuffers(z,ce),I.viewport(G),I.scissor(Z),I.setScissorTest(ee),be){let Ie=V.get(z.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie.__webglTexture,de)}else if(Pe){let Ie=V.get(z.texture),He=ae;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ie.__webglTexture,de,He)}else if(z!==null&&de!==0){let Ie=V.get(z.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ie.__webglTexture,de)}N=-1},this.readRenderTargetPixels=function(z,ae,de,xe,ce,be,Pe){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=V.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Ie){I.bindFramebuffer(w.FRAMEBUFFER,Ie);try{let He=z.texture,at=He.format,it=He.type;if(!P.textureFormatReadable(at))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(it))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ae>=0&&ae<=z.width-xe&&de>=0&&de<=z.height-ce&&w.readPixels(ae,de,xe,ce,qt.convert(at),qt.convert(it),be)}finally{let He=b!==null?V.get(b).__webglFramebuffer:null;I.bindFramebuffer(w.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(z,ae,de,xe,ce,be,Pe){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=V.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Ie){let He=z.texture,at=He.format,it=He.type;if(!P.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=z.width-xe&&de>=0&&de<=z.height-ce){I.bindFramebuffer(w.FRAMEBUFFER,Ie);let st=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,st),w.bufferData(w.PIXEL_PACK_BUFFER,be.byteLength,w.STREAM_READ),w.readPixels(ae,de,xe,ce,qt.convert(at),qt.convert(it),0);let mt=b!==null?V.get(b).__webglFramebuffer:null;I.bindFramebuffer(w.FRAMEBUFFER,mt);let Vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await I0(w,Vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,st),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,be),w.deleteBuffer(st),w.deleteSync(Vt),be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,ae=null,de=0){z.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,z=arguments[1]);let xe=Math.pow(2,-de),ce=Math.floor(z.image.width*xe),be=Math.floor(z.image.height*xe),Pe=ae!==null?ae.x:0,Ie=ae!==null?ae.y:0;q.setTexture2D(z,0),w.copyTexSubImage2D(w.TEXTURE_2D,de,0,0,Pe,Ie,ce,be),I.unbindTexture()};let t1=w.createFramebuffer(),n1=w.createFramebuffer();this.copyTextureToTexture=function(z,ae,de=null,xe=null,ce=0,be=null){let Pe,Ie,He,at,it,st,mt,Vt,Wn;z.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,z=arguments[1],ae=arguments[2],be=arguments[3]||0,de=null),be===null&&(ce!==0?($a("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=ce,ce=0):be=0);let Xt=z.isCompressedTexture?z.mipmaps[be]:z.image;if(de!==null)Pe=de.max.x-de.min.x,Ie=de.max.y-de.min.y,He=de.isBox3?de.max.z-de.min.z:1,at=de.min.x,it=de.min.y,st=de.isBox3?de.min.z:0;else{let ir=Math.pow(2,-ce);Pe=Math.floor(Xt.width*ir),Ie=Math.floor(Xt.height*ir),He=z.isDataArrayTexture?Xt.depth:z.isData3DTexture?Math.floor(Xt.depth*ir):1,at=0,it=0,st=0}xe!==null?(mt=xe.x,Vt=xe.y,Wn=xe.z):(mt=0,Vt=0,Wn=0);let Zt=qt.convert(ae.format),Ft=qt.convert(ae.type),un;ae.isData3DTexture?(q.setTexture3D(ae,0),un=w.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(q.setTexture2DArray(ae,0),un=w.TEXTURE_2D_ARRAY):(q.setTexture2D(ae,0),un=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,ae.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,ae.unpackAlignment);let ii=w.getParameter(w.UNPACK_ROW_LENGTH),dt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),rt=w.getParameter(w.UNPACK_SKIP_PIXELS),Ui=w.getParameter(w.UNPACK_SKIP_ROWS),Lu=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Xt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Xt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,at),w.pixelStorei(w.UNPACK_SKIP_ROWS,it),w.pixelStorei(w.UNPACK_SKIP_IMAGES,st);let uc=z.isDataArrayTexture||z.isData3DTexture,Qr=ae.isDataArrayTexture||ae.isData3DTexture;if(z.isDepthTexture){let ir=V.get(z),ys=V.get(ae),_r=V.get(ir.__renderTarget),Pu=V.get(ys.__renderTarget);I.bindFramebuffer(w.READ_FRAMEBUFFER,_r.__webglFramebuffer),I.bindFramebuffer(w.DRAW_FRAMEBUFFER,Pu.__webglFramebuffer);for(let xs=0;xs<He;xs++)uc&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get(z).__webglTexture,ce,st+xs),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get(ae).__webglTexture,be,Wn+xs)),w.blitFramebuffer(at,it,Pe,Ie,mt,Vt,Pe,Ie,w.DEPTH_BUFFER_BIT,w.NEAREST);I.bindFramebuffer(w.READ_FRAMEBUFFER,null),I.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(ce!==0||z.isRenderTargetTexture||V.has(z)){let ir=V.get(z),ys=V.get(ae);I.bindFramebuffer(w.READ_FRAMEBUFFER,t1),I.bindFramebuffer(w.DRAW_FRAMEBUFFER,n1);for(let _r=0;_r<He;_r++)uc?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ir.__webglTexture,ce,st+_r):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ir.__webglTexture,ce),Qr?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ys.__webglTexture,be,Wn+_r):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ys.__webglTexture,be),ce!==0?w.blitFramebuffer(at,it,Pe,Ie,mt,Vt,Pe,Ie,w.COLOR_BUFFER_BIT,w.NEAREST):Qr?w.copyTexSubImage3D(un,be,mt,Vt,Wn+_r,at,it,Pe,Ie):w.copyTexSubImage2D(un,be,mt,Vt,at,it,Pe,Ie);I.bindFramebuffer(w.READ_FRAMEBUFFER,null),I.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Qr?z.isDataTexture||z.isData3DTexture?w.texSubImage3D(un,be,mt,Vt,Wn,Pe,Ie,He,Zt,Ft,Xt.data):ae.isCompressedArrayTexture?w.compressedTexSubImage3D(un,be,mt,Vt,Wn,Pe,Ie,He,Zt,Xt.data):w.texSubImage3D(un,be,mt,Vt,Wn,Pe,Ie,He,Zt,Ft,Xt):z.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,be,mt,Vt,Pe,Ie,Zt,Ft,Xt.data):z.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,be,mt,Vt,Xt.width,Xt.height,Zt,Xt.data):w.texSubImage2D(w.TEXTURE_2D,be,mt,Vt,Pe,Ie,Zt,Ft,Xt);w.pixelStorei(w.UNPACK_ROW_LENGTH,ii),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,dt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,rt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ui),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Lu),be===0&&ae.generateMipmaps&&w.generateMipmap(un),I.unbindTexture()},this.copyTextureToTexture3D=function(z,ae,de=null,xe=null,ce=0){return z.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,xe=arguments[1]||null,z=arguments[2],ae=arguments[3],ce=arguments[4]||0),$a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,ae,de,xe,ce)},this.initRenderTarget=function(z){V.get(z).__webglFramebuffer===void 0&&q.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?q.setTextureCube(z,0):z.isData3DTexture?q.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?q.setTexture2DArray(z,0):q.setTexture2D(z,0),I.unbindTexture()},this.resetState=function(){T=0,E=0,b=null,I.reset(),xn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Dx=[.0091,.0097,.009,.0073];async function mg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=33").then(dc)]),i=e.vertexCount,r=e.parts,a=(u,d,f)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*f),s=new qa,o=(u,d)=>new Promise((f,m)=>s.load(n+u,v=>{v.colorSpace=d?ln:zr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>f(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var Rp=8,Lp=.043;function gg(n){let e=[],t=[],i=new U,r=new U,a=new U(0,1,0),s=new ot,o=new U;for(let c=0;c<Rp;c++)if(t.push(new Le),c){let h=new Un;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<Rp;u++){let d=u/Rp;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Lp*(1-d)*(1-d)).addScaledVector(a,Lp*d*d).addScaledVector(r,Lp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function vg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new pt;return l.setAttribute("position",new et(i,3)),l.setAttribute("normal",new et(r,3)),l.setAttribute("uv",new et(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new et(a,4)),l.setAttribute("skinWeight",new et(s,4)),l.setIndex(new et(o,1)),l}function yg(n,e={}){let t=new St({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new ye(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new ct(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function fg(n,e,t,i){let r=n.meta.rig,a=new U(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new U(e*m[0],m[1]-r.wrist[1],m[2])),u=new ot,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),p=v.length(),g=new ot().setFromUnitVectors(a,v.clone().normalize()),y=new Un;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new U(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:p}),i.push(y),u=g}let f=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:f,spread:f?e*.68:e*[.111,.035,-.054,-.153][c],wide:(f?.0139:Dx[c])*.77,anchor:h[0].clone()})}),s}function xg(n,e,t,i,r,a,s){let o=new Un,l=new Un,c=new Un;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new Dr(new pt);u.add(o),fg(n,e,c,h),u.bind(new sr(h));let d=[t,i,r],f=fg(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new sr(d,m),new Le),f}var Je=(n=0,e=0,t=0)=>new U(n,e,t),Pi=Math.PI/180,co=Gt.clamp,ho=(n,e,t)=>Gt.smoothstep(t,n,e),Pp=Je(1,0,0),ur=Je(0,1,0),JS=Je(0,0,1);function ft(n,e,t=20,i=0,r=.4,a=null){let s=Je(...n).normalize(),o=Je(...e).normalize(),l=s.angleTo(o)/Pi,c=a?Je(...a):l>20?s.clone().cross(o):Je(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var wt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),ao=[.035,7,0,0,0,.5,0,0,0],so=ft([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),Zn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),oo=[-1,0,0],xa={dig:{keys:[wt(-1,ao,so),wt(-.72,[.1,16,0,0,0,.5,0,0,0],ft([.2,-.86,.46],[0,-.42,.91],28,4,.45)),wt(-.44,[.25,32,0,0,0,.5,0,.02,.12],ft([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,oo)),wt(-.25,[.27,34,0,0,0,.5,0,.03,.82],ft([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,oo)),wt(-.11,[.245,28,0,0,0,.5,0,.04,1],ft([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,oo)),wt(0,[.185,20,0,0,0,.5,0,.06,1],ft([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,oo)),wt(.13,[.09,17,0,0,0,.5,0,.09,1],ft([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,oo)),wt(.3,[.05,12,0,0,0,.5,0,.07,.8],ft([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,oo)),wt(.52,[.04,9,0,0,0,.5,0,.02,.1],ft([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),wt(.95,ao,so)],steps:[Zn("L",-.74,-.52,.31,.1,8),Zn("R",-.66,-.44,-.31,-.02,-8),Zn("L",.34,.58,.17,.04),Zn("R",.55,.78,-.17,0)]},set:{keys:[wt(-1,ao,so),wt(-.78,[.045,5,0,0,0,.5,0,0,0],ft([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),wt(-.56,[.07,-1,0,0,0,.5,0,0,0],ft([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),wt(-.34,[.13,-4,0,0,0,.5,0,.01,0],ft([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),wt(-.1,[.165,-5,0,0,0,.5,0,.02,0],ft([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),wt(0,[.13,-3,0,0,0,.5,0,.03,0],ft([.11,.08,.99],[-.29,.91,.3],36,40,.26)),wt(.07,[.06,0,0,0,0,.5,0,.05,0],ft([.08,.32,.94],[-.23,.91,.35],42,24,.22)),wt(.17,[-.02,2,0,0,0,.5,0,.07,0],ft([.05,.44,.9],[-.22,.9,.37],46,6,.24)),wt(.34,[0,4,0,0,0,.5,0,.07,0],ft([.06,.12,.99],[-.26,.82,.5],46,2,.34)),wt(.56,[.03,6,0,0,0,.5,0,.03,0],ft([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),wt(.95,ao,so)],steps:[Zn("L",-1.16,-1,.19,.02,0,.035),Zn("R",-1.02,-.86,-.19,.03,0,.035),Zn("L",-.8,-.58,.25,-.03,6),Zn("R",-.6,-.38,-.25,.08,-4),Zn("L",.42,.64,.17,.02),Zn("R",.62,.82,-.17,0)]},spike:{keys:[wt(-1.45,ao,so),wt(-1.18,[.05,6,0,0,0,.5,0,0,0],ft([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),wt(-.88,[.05,0,0,-4,-6,.58,0,0,0],ft([.16,.2,.97],[-.1,.9,.42],65,8,.3),ft([.26,.04,.96],[-.26,.94,.22],60,8,.3)),wt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],ft([.08,.52,.85],[.02,.8,.6],72,4,.2),ft([.8,.12,.35],[-.42,.7,.58],28,12,.3)),wt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],ft([.05,.6,.8],[.03,.76,.65],75,0,.18),ft([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),wt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],ft([.1,.3,.95],[-.02,.55,.84],70,0,.25),ft([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),wt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],ft([.18,-.2,.96],[-.12,.3,.95],60,0,.4),ft([.66,.72,.22],[.02,.66,-.75],6,34,.15)),wt(0,[.03,8,-9,4,12,.2,0,.12,0],ft([.22,-.62,.75],[-.24,.2,.95],45,0,.6),ft([.44,.76,.47],[.05,.93,.36],4,8,.12)),wt(.07,[.035,15,-8,9,22,.16,0,.14,0],ft([.24,-.8,.55],[-.3,.12,.95],40,0,.7),ft([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),wt(.17,[.05,21,-5,12,30,.14,0,.15,0],ft([.25,-.88,.4],[-.3,0,.95],40,0,.7),ft([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),wt(.32,[.06,20,-2,10,28,.22,0,.13,0],ft([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),ft([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),wt(.62,[.045,11,0,4,8,.45,0,.04,0],ft([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),ft([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),wt(1.05,ao,so)],steps:[Zn("R",-1.12,-.86,-.17,-.16,-14),Zn("L",-.62,-.26,.13,.4,2,.07),Zn("R",.13,.44,-.17,.3,0,.075),Zn("L",.52,.76,.17,.1),Zn("R",.78,1,-.17,0),Zn("L",.98,1.18,.17,0)]}},qi=29,Zh=9,bg=10;for(let n of Object.values(xa)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(qi));for(let i=0;i<qi;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function El(n,e,t){let i=xa[n],r=i.keys;e=co(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,f=c-l;for(let m=0;m<qi;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+f*s*i.m[a+1][m];return t}var Ip=class{constructor(){this.out=new Float64Array(qi),this.off=new Float64Array(qi),this.a=new Float64Array(qi),this.b=new Float64Array(qi),this.fresh=!0}raw(e,t,i,r){El(e,t,this.a),El(i,-r,this.b);let a=xa[i],s=ho(a.start,a.start+.3,-r);for(let o=0;o<qi;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<qi;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<qi;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},En=Je(),ya=Je(),Nn=Je(),Tl=new ot,Ux=new Le,Nx=()=>({u:Je(),h:Je(),f:Je(),g:Je(),n:Je(),shoulder:Je(),elbow:Je(),wrist:Je(),curl:.4,pron:0,ext:0});function Fx(n,e,t,i,r,a,s){let o=e>0?Zh:Zh+bg;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(ur,a),s.h.applyAxisAngle(ur,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Pi),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Sg(s,e),s}function Sg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Pi),En.crossVectors(n.f,ya.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(En,n.ext*Pi),n.n.applyAxisAngle(En,n.ext*Pi)}function Dp(n,e,t,i,r){En.copy(t).sub(n.shoulder);let a=co(En.length(),Math.abs(i-r)+.02,(i+r)*.9985);En.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));Nn.copy(n.h).addScaledVector(En,-n.h.dot(En)).normalize(),ya.crossVectors(En,Nn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(En,s).addScaledVector(ya,o),n.wrist.copy(n.shoulder).addScaledVector(En,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),Nn.crossVectors(n.u,n.f),Nn.lengthSq()>.004?(Nn.normalize(),Nn.dot(n.h)<0&&Nn.negate(),n.h.copy(Nn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Sg(n,e)}function _g(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=Je(1,0,0).applyAxisAngle(ur,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),f=co(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(f).addScaledVector(m,Math.sqrt(d*d-f*f));Dp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function Al(n,e,t,i,r=Je()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=ur.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(En.set(0,i*.5,i*.42))}var Up=(n,e,t)=>Math.max(n==="set"?ho(-.48,-.04,-t):ho(-.17,-.01,-t),0),lo=(n,e,t)=>(En.copy(e).addScaledVector(n,-e.dot(n)).normalize(),ya.crossVectors(n,En),t.setFromRotationMatrix(Ux.makeBasis(n,En,ya))),$h=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],Mg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],Cl=class{constructor(e,t,i,r=null){this.H=i,this.corrL=Je(),this.corrR=Je(),this.onStep=null;let a=t.joints,s=h=>Je(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[Je(0,.52,-.012),Je(0,.585,-.012),Je(0,.69,-.018),Je(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new Mn,this.root.scale.setScalar(i),e.add(this.root),this.bones=$h.map(h=>{let u=new Un;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=Mg[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new sr(this.bones,l.map(h=>new Le().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=$h.map(()=>new ot),this.P=$h.map(()=>Je()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>lo(h,u,new ot).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],f=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),p=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(f).normalize(),f:v.clone().sub(m).normalize(),g:p.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},C=Je(-1,0,0);this.side[h]={s:u,lu:r?r.lu:f.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,C),iff:c(M.f,C),ig:c(M.g,Je(-u,0,0)),it:c(M.t,Pp),is:c(M.s,Pp),du:M.u,arm:Nx(),foot:{p:Je(u*.17,0,0),a:Je(u*.17,0,0),b:Je(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new Ip,this.hip=Je(0,0,0),this.anchor=Je(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(p,g)=>g.set(p.x,0,p.z).applyAxisAngle(ur,this.face).add(ya.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[p,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,C]of xa[p].steps.entries()){if(x!==C.t0<0||g<C.t0||g>C.t1)continue;let T=this.side[C.f].foot,E=y+":"+M;if(T.id===E)continue;T.id=E,T.goal={x:C.x,z:C.z,yaw:C.yaw*Pi};let b=h(T.goal,Je()),N=T.p.distanceTo(b);this.begin(T,b,T.goal.yaw+this.face,Math.max(C.t1-g,.13+N*.22),Math.max(.022,Math.min(C.h,.03+N*.16)))}let{L:d,R:f}=this.side,m=d.foot,v=f.foot;if(m.k>=1&&v.k>=1){let p=[m,v].map(y=>{let x=h(y.goal,Je()).sub(y.p);return x.y=0,x}),g=p[0].clone().add(p[1]);if(Math.max(p[0].length(),p[1].length())>.085){let y=p[0].length()>p[1].length()+.05?0:p[1].length()>p[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=p[y].clampLength(0,this.run?1.05:.6),C=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+C*.105:(.14+C*.25)*u,.02+C*.07)}}for(let p of["L","R"]){let g=this.side[p].foot;if(g.k<1){g.tm+=e,g.k=co(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,Nn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(p==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries($h.map(($,Y)=>[$,Y])),f=h.L.foot,m=h.R.foot,v=e[0],p=e[1]*Pi,g=e[2]*Pi,y=e[3]*Pi+this.face,x=e[4]*Pi,M=e[5],C=Je(e[6],0,e[7]-Math.sin(Math.max(0,p))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(ur,this.face),T=f.p.x+(m.p.x-f.p.x)*M+C.x,E=f.p.z+(m.p.z-f.p.z)*M+C.z,b=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(T-this.hip.x)*b,this.hip.z+=(E-this.hip.z)*b;let N=this.rest[0].y*c-v,B=new wn(0,0,0,"YXZ");o[0].setFromEuler(B.set(p*.35,y,g*.4)),o[1].setFromEuler(B.set(p*.7,y+x*.5,g*.7)),o[2].setFromEuler(B.set(p,y+x,g)),l[0].set(this.hip.x,N,this.hip.z);let G=($,Y)=>l[$].copy(u[$]).multiplyScalar(c).applyQuaternion(o[Y]).add(l[Y]);G(1,0),G(2,1),G(3,2),Nn.copy(i).sub(l[3]);let Z=this.face+co(Math.atan2(Nn.x,Math.max(.15,Nn.z))-this.face,-1,1),ee=co(-Math.atan2(Nn.y-.1,Math.hypot(Nn.x,Nn.z)),-.85,.55),J=t>=1?1:1-Math.exp(-t*11);this.headY+=(Z-this.headY)*J,this.headP+=(ee-this.headP)*J,o[3].setFromEuler(B.set(this.headP*.9,this.headY*.85,g*.3));let te=y+x;for(let $ of["L","R"]){let Y=h[$],K=d["up"+$],Q=Y.s>0?Zh:Zh+bg,pe=ho(-.3,.8,e[Q+1]),se=ho(.3,1,e[Q+2]);s[K].position.copy(u[K]).add(Nn.set(-Y.s*(this.med*pe+.022*e[8]),.026*pe,.016*se+.02*e[8])),l[K].copy(s[K].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),Fx(e,Y.s,l[K],Y.lu,Y.lf,te,Y.arm)}let re=h.L.arm,ne=h.R.arm,j=h.L.lu,X=h.L.lf;_g(re,ne,e[8],j,X,te);{let $=Je();r&&a>0&&$.copy(r.p).sub(Al(r.act,re,ne,r.r,Je())).clampLength(0,.4).multiplyScalar(a);let Y=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let K=$.clone(),Q=$;if(r?.act==="spike"&&K.set(0,0,0),r?.act==="set"&&a>0)for(let[pe,se,S]of[[re,1,K],[ne,-1,Q]])S.set(se*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(pe.wrist).addScaledVector(pe.g,-.09).addScaledVector(pe.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(Q,Y),this.corrL.lerp(K,Y);for(let[pe,se,S]of[[re,1,this.corrL],[ne,-1,this.corrR]])if(S.lengthSq()>1e-7){let A=pe.wrist.clone().sub(pe.shoulder),F=A.length(),k=A.clone().add(S),D=k.length();Dp(pe,se,k.setLength(D+(F-D)*Math.min(1,e[8])).add(pe.shoulder),j,X)}if(r&&a>.6&&r.act!=="set")for(let pe=0;pe<4;pe++){let se=r.p.clone().sub(Al(r.act,re,ne,r.r,Je())).clampLength(0,.25).multiplyScalar(ho(.6,1,a));if(r.act==="dig"){let S=re.wrist.clone().add(ne.wrist).sub(re.shoulder).sub(ne.shoulder).normalize();se.addScaledVector(S,-se.dot(S))}if(se.lengthSq()<1e-6)break;for(let[S,A]of r.act==="spike"?[[ne,-1]]:[[re,1],[ne,-1]]){let F=S.wrist.clone().sub(S.shoulder),k=F.length(),D=F.add(se),O=D.length();Dp(S,A,D.setLength(O+(k-O)*Math.min(1,e[8])).add(S.shoulder),j,X)}}e[8]>.01&&_g(re,ne,Math.min(1,e[8]),j,X,te,!0)}for(let $ of["L","R"]){let Y=h[$],K=Y.arm,Q=d["up"+$],pe=lo(K.u,K.h,new ot).multiply(Y.iu),se=Je(Y.s,0,0),S=new ot().setFromUnitVectors(se,K.u).multiply(Tl.setFromUnitVectors(Y.du,se));o[Q].copy(S).slerp(pe,.55),Nn.copy(Y.du).applyQuaternion(o[Q]),o[Q].premultiply(Tl.setFromUnitVectors(Nn,K.u)),o[Q+1].copy(pe);let A=lo(K.f,K.h,new ot).multiply(Y.iff);o[Q+2].copy(A),o[Q+3].copy(Tl.setFromAxisAngle(K.f,Y.s*K.pron*Pi*.6)).multiply(A),o[Q+4].copy(lo(K.g,K.n,new ot).multiply(Y.ig))}for(let $ of["L","R"]){let Y=h[$],K=Y.foot,Q=d["thigh"+$],pe=new ot().setFromAxisAngle(ur,K.yaw),se=.066*c,S=.047*c;l[Q].copy(u[Q]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let A=K.p.clone();this.air>0&&A.add(ya.set(0,this.air*($==="R"?.24:.13),-this.air*($==="R"?.36:.2)).applyAxisAngle(ur,this.face));let F=K.lift,k=(Y.lt+Y.ls)*.993,D=Je();for(let q=0;q<56&&(D.set(0,S*Math.cos(F)+se*Math.sin(F),se+S*Math.sin(F)-se*Math.cos(F)).applyQuaternion(pe).add(A),D.z+=Y.rz*.4,!(D.distanceTo(l[Q])<=k));q++)F+=.02;let O=K.smooth??F;K.smooth=O+(F-O)*(t>=1?1:1-Math.exp(-t*26)),F=K.smooth+this.air*($==="R"?.85:.6),D.set(0,S*Math.cos(F)+se*Math.sin(F),se+S*Math.sin(F)-se*Math.cos(F)).applyQuaternion(pe).add(A),D.z+=Y.rz*.4,En.copy(D).sub(l[Q]);let R=Math.min(En.length(),k);En.normalize();let L=En.clone(),_=(Y.lt**2-Y.ls**2+R*R)/(2*R),P=Math.sqrt(Math.max(0,Y.lt**2-_*_)),I=Je(Y.s*.16,0,1).applyAxisAngle(ur,(K.yaw+y)*.5);I.addScaledVector(L,-I.dot(L)).normalize();let W=l[Q].clone().addScaledVector(L,_).addScaledVector(I,P),V=I.clone().cross(L).normalize();o[Q].copy(lo(W.clone().sub(l[Q]).normalize(),V,new ot).multiply(Y.it)),o[Q+1].copy(lo(D.clone().sub(W).normalize(),V,new ot).multiply(Y.is)),o[Q+2].copy(pe).multiply(Tl.setFromAxisAngle(Pp,F))}s[0].position.copy(l[0]).divideScalar(c);for(let $=0;$<s.length;$++){let Y=Mg[$];Y<0?s[$].quaternion.copy(o[$]):s[$].quaternion.copy(Tl.copy(o[Y]).invert()).multiply(o[$])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let p=this.side[v].foot;c[v]=[p.p.clone(),p.yaw,p.lift,p.smooth];let g=xa[e].steps.filter(y=>y.f===v&&y.t0<0).pop();p.p.set(g.x,0,g.z).applyAxisAngle(ur,this.face).add(ya.set(t,0,i)),p.yaw=g.yaw*Pi+this.face,p.lift=0}let f=El(e,0,new Float64Array(qi));this.pose(f,1,Je(0,2,3),null,0);let m=Al(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let p=this.side[v].foot;[p.yaw,p.lift]=[c[v][1],c[v][2]],p.p.copy(c[v][0]),p.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var ts=21,Np=6;function wg(n,e,t){let i={type:Yn,samples:4},r=Array.from({length:6},()=>({rt:new ai(16,16,i),cam:new bn,q:new ot,b:[0,0,0,0],on:!1})),a=new ai(16,16,i),s={...Object.fromEntries(r.map((X,$)=>["v"+$,{value:X.rt.texture}])),vR:{value:r.map(()=>new We)},vB:{value:r.map(()=>new ct)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new U(-11,0,-22)},hi:{value:new U(11,9.4,11)},lamps:{value:new ct(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new ye(1,1)},dofK:{value:1},keep:{value:new ct},him:{value:new ct(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new ye(1,1)},kick:{value:1},rush:{value:0},focus:{value:new ye},px:{value:new ye},hit:{value:0},rings:{value:Array.from({length:4},()=>new ct)},eye:{value:new U},eye0:{value:new U},rot:{value:new We},rot0:{value:new We},shut:{value:0},pt:{value:Array.from({length:Np},()=>new ct)}},o=new an({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${Np}];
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
    for(int i=0;i<${ts};i++){vec2 q=p-v*((float(i)+j)/${ts}.-.35);float w=float(i)/${ts-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ts}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${Np};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ts+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ts+4}.-.42)),vec4(12.));s/=${ts+4}.;}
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
  }`}),l=[0,1].map(()=>new ai(16,16,{type:Yn,depthBuffer:!1})),c={src:{value:null},step:{value:new ye}},h=new ai(16,16,{type:Yn,depthBuffer:!1}),u=h.clone(),d=new an({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),f=new an({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new an({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new da,p=new Ze(new Jt(2,2),o);p.frustumCulled=!1,v.add(p);for(let X of r)X.cam.matrixAutoUpdate=!1,X.cam.matrixWorldAutoUpdate=!1;let g=new Le,y=new ua,x=new bn(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new ye},vmOn:{value:0},vmPx:{value:new ye},vmRes:{value:new ye},vmHalf:{value:new ye},vmEye:{value:new U},vmRot:{value:new We},vmBall:{value:new ct(0,-9,0,.1)}},C=[2,3,0,1,4,5].map(X=>r[X]),T=new Ur,E=new Le,b=200,N=1,B=1,G=!0,Z=!0,ee=new U,J=new ye,te=new U,re=new We,ne=[],j={place(X){s.lo.value.fromArray(X?X.box:[-11,0,-22]),s.hi.value.fromArray(X?X.box.slice(3):[11,9.4,11]);let $=X?.hz;$&&$[0]?s.lamps.value.set($[0],$[1],$[2],$[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=$&&$[0]?$[4]:8,s.air_.value.set(X?$[0]?.75:0:1,X?0:1),s.dofK.value=X?.62:1},set zone(X){s.zone.value=X},set dof(X){s.dofK.value=X},get dof(){return s.dofK.value},get wide(){return G},set wide(X){G=X,Z=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new ye,rig:null,cull:[],ball:M.vmBall.value,viewmodel(X,$,Y=!1){let K=X.onBeforeCompile;return X.onBeforeCompile=(Q,pe)=>{K?.call(X,Q,pe),Object.assign(Q.uniforms,M,$),Q.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(Y?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),Y&&(Q.fragmentShader=Q.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),Q.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+Q.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},X.customProgramCacheKey=()=>"vm"+X.type+Y,X},resize(X){N=innerWidth,B=innerHeight;let $=N/B,Y=Math.min(devicePixelRatio||1,X?1.5:1);n.setPixelRatio(Y),n.setSize(N,B),t.aspect=$,t.fov=$<.8?86:70,t.updateProjectionMatrix(),x.aspect=$,x.updateProjectionMatrix(),b=B*Gt.lerp(.285,.36,Gt.smoothstep($,.7,1.35));let K=$<1;s.half_.value.set(N/2/b,B/2/b),s.px.value.set(1/(b*Y),1/(b*Y));let Q=N/2/b*1.27,pe=B/2/b*1.27,se=K?9:Math.min(.9,Q*.4),S=b*Y*(X?1.12:.85)*j.scale;s.split.value=se;let A=[],F=new U(1,0,0),k=new U(0,1,0),D=new U,O=new ot,R=(P,I)=>{let W=P*P+I*I;return D.set(4*P,4*I,W-4).multiplyScalar(1/(4+W))};r.forEach((P,I)=>{let W=I>>1,V=I%2?-1:1;if(P.on=!K||W===1,!P.on)return;let q=W===0?-Q:W===1?-Math.min(se,Q):se,oe=W===0?-se:W===1?Math.min(se,Q):Q,he=10,me=10,le=null;for(let we=0;we<(W===1?1:6);we++)for(let Me=0;Me<7;Me++){let De=W===1?0:(W===0?1:-1)*(.6+we*.12),Ye=V*(.22+Me*.12),Qe=new ot().setFromAxisAngle(k,De).multiply(new ot().setFromAxisAngle(F,Ye));O.copy(Qe).invert();let Te=9,Ue=-9,nt=9,Wt=-9,Bn=9,qt=!0,xn=(fe,ue)=>(R(fe,ue).applyQuaternion(O),D.z>-.12&&(qt=!1),[D.x/-D.z,D.y/-D.z]);for(let fe=0;fe<=he&&qt;fe++)for(let ue=0;ue<=me&&qt;ue++){let ve=q+(oe-q)*fe/he,Ae=V*pe*ue/me,[_e,Oe]=xn(ve,Ae);if(Te=Math.min(Te,_e),Ue=Math.max(Ue,_e),nt=Math.min(nt,Oe),Wt=Math.max(Wt,Oe),Math.abs(ve)>N/2/b*1.02||Math.abs(Ae)>B/2/b*1.02)continue;let Mt=.004,yt=xn(ve+Mt,Ae),tn=xn(ve,Ae+Mt),Bt=(yt[0]-_e)/Mt,Ut=(tn[0]-_e)/Mt,bt=(yt[1]-Oe)/Mt,on=(tn[1]-Oe)/Mt,nr=Bt*Bt+Ut*Ut+bt*bt+on*on,Ia=Bt*on-Ut*bt;Bn=Math.min(Bn,Math.sqrt(Math.max(0,(nr-Math.sqrt(Math.max(0,nr*nr-4*Ia*Ia)))/2)))}if(!qt)continue;let H=(Ue-Te+.06)/Bn,w=(Wt-nt+.06)/Bn;(!le||H*w<le.a)&&(le={a:H*w,w:H,t:w,q:Qe,b:[Te-.03,Ue+.03,nt-.03,Wt+.03],sv:Bn})}P.q.copy(le.q),P.b=le.b;let Se=S*(K||W===1?1:.8);P.w=Math.min(4096,Math.max(16,Math.round(le.w*Se))),P.h=Math.min(4096,Math.max(16,Math.round(le.t*Se)));{let we=X?4:2;P.rt.samples!==we&&(P.rt.dispose(),P.rt.samples=we)}P.rt.setSize(P.w,P.h);{O.copy(le.q).invert();let we=1.045,Me=Math.max(q,-N/2/b*we),De=Math.min(oe,N/2/b*we),Ye=B/2/b*we,Qe=9,Te=-9,Ue=9,nt=-9;for(let w=0;w<=24;w++)for(let fe=0;fe<=24;fe++){R(Me+(De-Me)*w/24,V*Ye*fe/24-V*.012).applyQuaternion(O);let ue=D.x/-D.z,ve=D.y/-D.z;Qe=Math.min(Qe,ue),Te=Math.max(Te,ue),Ue=Math.min(Ue,ve),nt=Math.max(nt,ve)}let Wt=P.b,Bn=P.w/(Wt[1]-Wt[0]),qt=P.h/(Wt[3]-Wt[2]),xn=Math.max(0,Math.floor((Qe-Wt[0])*Bn)-3),H=Math.max(0,Math.floor((Ue-Wt[2])*qt)-3);P.cut=[xn,H,Math.min(P.w,Math.ceil((Te-Wt[0])*Bn)+3)-xn,Math.min(P.h,Math.ceil((nt-Wt[2])*qt)+3)-H]}s.vR.value[I].setFromMatrix4(new Le().makeRotationFromQuaternion(O.copy(le.q).invert())),s.vB.value[I].set(le.b[0],le.b[2],1/(le.b[1]-le.b[0]),1/(le.b[3]-le.b[2]))});let L=P=>Math.min(4096,Math.max(16,Math.round(P)));for(let P of l)P.setSize(Math.max(16,Math.round(N/5)),Math.max(16,Math.round(B/5)));for(let P of[h,u])P.setSize(Math.max(16,Math.round(N/3)),Math.max(16,Math.round(B/3)));let _=Y*Math.max(.7,j.scale);a.setSize(L(N*_),L(B*_)),M.vmRes.value.set(a.width,a.height),Z=!0},arms(X){let $=t.matrixWorldInverse.copy(t.matrixWorld).invert(),Y=j.back,K=new U(0,0,-1),Q=new ot,pe=new Le,se=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/N,2/B);for(let S of j.rig){let A=S.wrist.clone().applyMatrix4($),F=A.length(),k=A.clone().divideScalar(F),D=Math.min(1.15,Math.acos(Gt.clamp(-k.z,-1,1)));Q.setFromUnitVectors(k,K);let O=b*j.kick*(1+Math.tan(D/2)**2)/Math.max(.4,F),R=j.toScreen(S.wrist,new U),L=R.x/N*2-1,_=1-R.y/B*2;S.u.vmR.value.setFromMatrix4(pe.makeRotationFromQuaternion(Q)),S.u.vmP.value.set(O,Y,F),S.u.vmA.value.set(L,_),S.u.vmE.value.copy(S.elbow).applyMatrix4($).applyQuaternion(Q),S.u.vmS.value.copy(S.shoulder).applyMatrix4($).applyQuaternion(Q);{let P=S.u.vmE.value,I=S.u.vmS.value,W=Math.max(.12,Y-P.z),V=O*(F+Y)*2/N,q=O*(F+Y)*2/B,oe=.13*V/W,he=.13*q/W,me=.72,le=()=>{let Se=1/(W*(1-me)),we=L+I.x*Se*V,Me=_+I.y*Se*q;return S.end=[we,Me],Math.abs(we)>1.02+oe||Math.abs(Me)>1.02+he};for(;!le()&&me<.985;)me+=.008;S.u.vmC.value=me,S.out=le()}for(let P of["tip","wrist","elbow"]){ee.copy(S[P]).applyMatrix4($).applyQuaternion(Q);let I=O*(F+Y)/Math.max(.2,Y-ee.z),W=(L*N/2+ee.x*I)/b,V=(_*B/2+ee.y*I)/b,q=ne[se]??={x:W,y:V,vx:0,vy:0};j.freeze?q.vx=q.vy=0:X>0&&(q.vx=Z?0:(W-q.x)/X,q.vy=Z?0:(V-q.y)/X),q.x=W,q.y=V,s.pt.value[se++].set(W,V,q.vx*j.shutterArms,q.vy*j.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(X=1/60){let $=j.rig?j.rig.flatMap(S=>S.mats):[];if(!G){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let Y=t.near,K=t.far;for(let S of $)S.colorWrite=!1,S.depthWrite=!1;M.vmOn.value=0;let Q=j.kick>.985&&j.rush<=0&&j.shutter<=0&&!j.freeze&&!j.rings.some(S=>S.w>0),pe=!0,se=j.rig?j.rig.flatMap(S=>S.meshes||[]):[];for(let S of C){if(!S.on)continue;let A=S.cam,F=S.b;if(A.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(S.q)),A.matrixWorldInverse.copy(A.matrixWorld).invert(),A.projectionMatrix.makePerspective(F[0]*Y,F[1]*Y,F[3]*Y,F[2]*Y,Y,K),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.near=Y,A.far=K,!pe&&!j.warm){T.setFromProjectionMatrix(E.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));for(let k of j.cull)k.o.visible=T.intersectsSphere(k.s);for(let k of se)k.visible=!1}pe=!1,Q&&S.rt.scissor.set(...S.cut),S.rt.scissorTest=Q,n.setRenderTarget(S.rt),n.render(e,A),n.shadowMap.needsUpdate=!1}for(let S of j.cull)S.o.visible=!0;for(let S of se)S.visible=!0;for(let S of $)S.colorWrite=!0,S.depthWrite=!0;if(s.hasArms.value=j.rig?1:0,j.rig){j.arms(X),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(j.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let S=e.background,A=n.getClearAlpha(),F=n.getClearColor(new ke);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=S,n.setClearColor(F,A)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!j.freeze||Z)&&(s.eye0.value.copy(Z?t.position:te),s.rot0.value.copy(Z?s.rot.value:re),s.shut.value=X>0?j.shutter/Math.max(X,1/240):0),te.copy(t.position),re.copy(s.rot.value),Z=!1,s.kick.value=j.kick,s.rush.value=j.rush,s.hit.value=j.hit,s.cap.value=j.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(j.focus);{p.material=d,n.setRenderTarget(h),n.render(v,y),p.material=m;for(let[S,A,F,k]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=S.texture,c.step.value.set(F/h.width,k/h.height),n.setRenderTarget(A),n.render(v,y);s.haze.value=h.texture,p.material=f,n.setRenderTarget(l[0]),n.render(v,y),p.material=m;for(let S of[1,2.6])for(let[A,F,k,D]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[A].texture,c.step.value.set(k*S/l[0].width,D*S/l[0].height),n.setRenderTarget(l[F]),n.render(v,y);p.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,y)},toScreen(X,$,Y){if(t.updateMatrixWorld(),!G)return $.copy(X).project(t),$.set(($.x+1)/2*N,(1-$.y)/2*B,0);$.copy(X).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let K=$.length(),Q=Math.acos(Gt.clamp(-$.z/K,-1,1)),pe=2*Math.tan(Math.min(Q,2.5)/2),se=Math.hypot($.x,$.y)+1e-9,S=$.x/se*pe,A=$.y/se*pe;return Y?.set(S,A),$.set(N/2+S*b*j.kick,B/2-A*b*j.kick,0)}};return j}var ns=8,_a=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),Tg=new ca(new Uint8Array(4*ns).fill(128),1,1,ns);Tg.needsUpdate=!0;var di={mic:{value:Tg},relief:{value:0},ampio:{value:1}},is=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform float relief,ampio;
 const vec3 LUX=vec3(0.,10.5,-3.75);
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=normalize(LUX-p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,Fp=null,Jh=()=>Fp||(Fp=(async()=>{let n=await fetch("./micro.webp?v=33");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*ns;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*ns).data,s=new Uint8Array(t*t*ns*4),o=t-1;for(let c=0;c<ns;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,f=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let p=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(f+v)*4])*1.5,x=p*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[p*4],s[x+3]=255}}}i.width=i.height=1;let l=new ca(s,t,t,ns);l.format=pn,l.wrapS=l.wrapT=kn,l.minFilter=Hi,l.magFilter=Sn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,di.mic.value=l})().catch(n=>{throw Fp=null,n}));var ba=-3.75,rs=2.43,Ma={netOn:{value:0},netCol:{value:new ke(.05,.04,.12)}};function Ag(n,e){let t=new Mn;t.visible=!1,t.position.z=ba,n.add(t);let i={hitAt:{value:new U(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(E,b)=>(E.onBeforeCompile=N=>{Object.assign(N.uniforms,i),N.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(b?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${b?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},E.customProgramCacheKey=()=>"rete"+b,E),a=E=>(Object.assign(E,{transparent:!0,depthWrite:!1,blending:_h,blendSrc:bh,blendDst:yl,blendSrcAlpha:Mh,blendDstAlpha:yl}),E),s=e(256,256,(E,b,N)=>{E.clearRect(0,0,b,N),E.fillStyle="#fff";for(let B=0;B<4;B++)E.fillRect(B*64,0,5,N),E.fillRect(0,B*64,b,5);E.fillStyle="rgba(255,255,255,1)";for(let B=0;B<4;B++)for(let G=0;G<4;G++)E.beginPath(),E.arc(B*64+2.5,G*64+2.5,5.5,0,7),E.fill()});s.wrapS=s.wrapT=kn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new St({map:s,color:"#0c0d11",roughness:.7,side:zt}),0)),l=e(128,128,(E,b,N)=>{E.fillStyle="#f3f2ec",E.fillRect(0,0,b,N);for(let B=0;B<b;B+=4)E.fillStyle=`rgba(60,60,70,${.05+.05*(B/4%2)})`,E.fillRect(B,0,2,N),E.fillRect(0,B,b,2)});l.wrapS=l.wrapT=kn,l.repeat.set(120,1);let c=r(new St({map:l,roughness:.75,side:zt}),0),h=(E,b,N,B,G=0,Z=120,ee=2)=>{let J=new Ze(new Jt(b,N,Z,ee),E);return J.position.set(0,B,G),t.add(J),J},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let E of[-.006,.006])h(c,9.5,.07,rs-.035,E);let d=h(c,9.5,.05,1.43),f=new St({color:"#c9ced6",metalness:.75,roughness:.32}),m=new St({color:"#2b1d78",roughness:.55}),v=new St({color:"#23262d",roughness:.5,metalness:.5}),p=(E,b,N,B,G)=>{let Z=new Ze(new Nr(E,E,b,24),G);return Z.position.set(N,B,0),Z.castShadow=!0,t.add(Z),Z};for(let E of[-1,1]){p(.045,2.55,E*5.15,1.275,f),p(.13,1.95,E*5.15,.98,m);for(let N of[2.4,1.43]){let B=new Ze(new Nr(.006,.006,.42,8),v);B.rotation.z=Math.PI/2,B.position.set(E*4.95,N,0),t.add(B)}for(let N=0;N<18;N++){let B=new Ze(new Nr(.005,.005,.1,8),new St({color:N%2?"#f4f4f0":"#d3202c",roughness:.4}));B.position.set(E*4.5,1.48+N*.1,.02),t.add(B)}let b=new Ze(new Jt(.05,1),c);b.position.set(E*4.5,1.93,.008),t.add(b)}let g=e(2048,512,(E,b,N)=>{let B=E.createLinearGradient(0,0,0,N);B.addColorStop(0,"#2a1d63"),B.addColorStop(1,"#150f36"),E.fillStyle=B,E.fillRect(0,0,b,N);for(let G=0;G<9e3;G++)E.fillStyle=`rgba(${G%2?"255,255,255":"0,0,0"},.028)`,E.fillRect(Math.random()*b,Math.random()*N,2,1);E.fillStyle="#cbbdff",E.globalAlpha=.9,E.fillRect(0,26,b,5),E.fillRect(0,N-34,b,5),E.globalAlpha=1,E.textAlign="center",E.textBaseline="middle",E.fillStyle="#fff",E.font='italic 900 300px "Sofia Extra",sans-serif',E.fillText("MIA!",b/2,N/2+16),E.fillStyle="#3dffa0",E.font='italic 900 74px "Sofia Extra",sans-serif';for(let G of[-1,1])E.fillText("PALLA NASCOSTA",b/2+G*640,N/2+8)});g.anisotropy=16;let y=new Jt(9.5,2.4,240,40),x=y.attributes.position;for(let E=0;E<x.count;E++){let b=x.getX(E),N=.5-x.getY(E)/2.4,B=Math.abs(Math.sin(b*Math.PI/.95));x.setZ(E,.05*N*Math.sin(b*4.1)+.03*(.2+N)*Math.sin(b*11.3+N*1.5)+.016*Math.sin(b*23+2*N)),x.setY(E,x.getY(E)-.03*B*(1-N)**2)}y.computeVertexNormals();let M=r(new St({map:g,roughness:.86,side:zt}),1),C=new Ze(y,M);C.position.set(0,1.215,.03),C.castShadow=!0,t.add(C);let T={group:t,veil:C,set black(E){m.color.set(E?"#12141b":"#2b1d78")},get mode(){return Ma.netOn.value},set mode(E){Ma.netOn.value=E,t.visible=E>0,C.visible=E>1,u.visible=d.visible=E<2},hit(E,b){i.hitAt.value.copy(E),i.amp.value=b,i.tm.value=0},update(E){i.tm.value+=E,i.clock.value+=E}};return T.mode=0,T}var Tt=-22,pr=11,Be=11,dr=(Tt+pr)/2,pi=pr-Tt,Rl=9.6,Jn={feet:Array.from({length:4},()=>new ct(0,-9,0,.16)),him:new ct(0,0,-7.5,1.78),ball:new ct(0,-9,0,.105)};function zx(){let t=new Uint16Array(49152),i=[];for(let o=Tt+3.7;o<pr;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=Tt+2;l<pr;l+=3)i.push([o*Be,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Tt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let f=[0,0,0];for(let m of i){let v=m[0]-o,p=m[1]-l,g=m[2]-c,y=v*v+p*p+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+p*u+g*d)/x),C=Math.max(0,-(v*m[3]+p*m[4]+g*m[5])/x),T=M*C/y*m[9];f[0]+=T*m[6],f[1]+=T*m[7],f[2]+=T*m[8]}return f},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let f=0;f<3;f++)t[d+f]=to.toHalfFloat(h[f]+u[f]);t[d+3]=to.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Be+2*Be*c,d=Tt+pi*h,f=Tt+pi*c,m=Rl*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,Rl-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Be+.05,m,f,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,Tt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new ui(t,256,48,pn,Yn);return s.minFilter=s.magFilter=Sn,s.needsUpdate=!0,s}var Or=.125,zp=-11.25,Bp=-.25,Op=-22.25,Kh=180,Qh=84,kp=268;function Bx(n){let e=new Uint8Array(Kh*Qh*kp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let f=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...f)||1e-6;l.push(m/2),o.push(f.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-zp)/Or)),Math.max(0,Math.ceil((s[1]-c[1]-Bp)/Or)),Math.max(0,Math.ceil((s[2]-c[2]-Op)/Or))],u=[Math.min(Kh-1,Math.floor((s[0]+c[0]-zp)/Or)),Math.min(Qh-1,Math.floor((s[1]+c[1]-Bp)/Or)),Math.min(kp-1,Math.floor((s[2]+c[2]-Op)/Or))];for(let d=h[2];d<=u[2];d++)for(let f=h[1];f<=u[1];f++){let m=Op+d*Or-s[2],v=Bp+f*Or-s[1],p=(d*Qh+f)*Kh+h[0];for(let g=h[0];g<=u[0];g++,p++){let y=zp+g*Or-s[0],x=0,M=-9;for(let E=0;E<3;E++){let b=Math.abs(y*o[E][0]+v*o[E][1]+m*o[E][2])-l[E];b>0&&(x+=b*b),b>M&&(M=b)}let C=M>0?Math.sqrt(x):M,T=(C+.2)*255;T<e[p]&&(e[p]=T<0?0:T)}}}let i=new Vs(e,Kh,Qh,kp);return i.format=eo,i.type=Wi,i.minFilter=i.magFilter=Sn,i.unpackAlignment=1,i.needsUpdate=!0,i}var Vp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,Ox=`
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
 float sunIn(vec3 p){float t=(p.x+${Be}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Tt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Be}.)/${2*Be}.,z=(p.z+${-Tt}.)/${pi}.,y=p.y/${Rl};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Be}.-abs(p.x),.50,n.x)*corner(p.z+${-Tt}.,.50,n.z)*corner(${pr}.-p.z,.5,n.z)*corner(${Rl}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Be}.:-${Be}.)-o.x)/r.x,tz=((r.z>0.?${pr}.:${Tt}.)-o.z)/r.z,ty=(${Rl}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Tt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Tt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function Eg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:zx()},feet:{value:Jn.feet},him:{value:Jn.him},balls:{value:Jn.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...Ma},r=(_,P=0,I=null,W=[6,3,1,6][P],V=!1)=>(_.userData={kind:P,cls:W,surf:V},_.onBeforeCompile=q=>{Object.assign(q.uniforms,i,di,{cls:{value:W}}),I&&(q.uniforms.tint={value:new ke(I)}),q.vertexShader=(V?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${V?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),q.fragmentShader="uniform float zone;"+(V?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+Ox+is+(P===1?"uniform sampler2D planks,boards,wear;"+(I?"uniform vec3 tint;":""):"")+`
`+q.fragmentShader.replace("#include <roughnessmap_fragment>",V?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",V?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Vp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${I?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Be}.)/${2*Be}.,(vW.z+${-Tt}.)/${pi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Be-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][P]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${P===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${P===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+P+!!I+V,_),a=(_,P,I={},W=0,V)=>r(new St({color:_,roughness:P,...I}),W,null,V),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),f=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:zt},0,6),v=a("#8c97a8",.5,{},0,0),p=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new hi({color:new ke("#cfe0ff").multiplyScalar(1.7)}),x=new hi({color:new ke("#fff6e0").multiplyScalar(5)}),M=new Map,C=new Le,T=new ot,E=new wn,b=(_,P,I,W,V,q,oe,he=0,me=0,le=!1)=>{let Se=_.uuid+le;M.has(Se)||M.set(Se,{mat:_,cast:le,list:[]}),M.get(Se).list.push(C.compose(new U(V,q,oe),T.setFromEuler(E.set(me,0,he)).clone(),new U(P,I,W)).clone())},N,B=e(512,1024,(_,P,I)=>{N=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,P,I)},!1),G=e(1024,2048,(_,P,I)=>{for(let W=0;W<P;W+=64)for(let V=-600;V<I;){let q=320+t()*620,oe=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${oe}%)`,_.fillRect(W,V,64,q),N.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,N.fillRect(W/2,V/2,32,q/2),N.fillStyle="rgb(128,128,255)",N.fillRect(W/2,V/2,32,1),N.fillRect(W/2,V/2,1,q/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(W,V,64,2.5),_.fillRect(W,V,2,q);for(let he=0;he<26;he++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(W+t()*62,V+t()*q*.7,1+t(),q*(.15+t()*.5));V+=q}});G.wrapS=G.wrapT=kn,G.anisotropy=16,B.wrapS=B.wrapT=kn,B.anisotropy=16,i.planks.value=G,i.boards.value=B,i.wear.value=e(1408,2112,(_,P,I)=>{_.fillStyle="#000",_.fillRect(0,0,P,I),_.globalCompositeOperation="lighter";let W=P/(2*Be),V=oe=>(oe+Be)*W,q=oe=>(oe-Tt)*W;_.lineCap="round";for(let oe=0;oe<520;oe++){let he=t()<.7,me=he?(t()+t()-1)*3.2:(t()-.5)*10,le=he?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Se=t()*6.28,we=.05+t()*.32,Me=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(V(me),q(le)),_.quadraticCurveTo(V(me+Math.cos(Se)*we/2-Math.sin(Se)*Me),q(le+Math.sin(Se)*we/2+Math.cos(Se)*Me),V(me+Math.cos(Se)*we),q(le+Math.sin(Se)*we)),_.stroke()}for(let oe=0;oe<46;oe++){let he=V((t()-.5)*9),me=q(-16+t()*22),le=_.createRadialGradient(he,me,0,he,me,9);le.addColorStop(0,"rgba(255,0,0,.13)"),le.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=le,_.fillRect(he-9,me-9,18,18)}_.fillStyle="#0f0";for(let[oe,he,me]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(V(oe),q(he)),_.rotate(me),_.fillRect(-.16*W,-.024*W,.32*W,.048*W),_.restore()},!1);let Z=new Map,ee=(_,P,I,W,V)=>{_.rotateX(-Math.PI/2).translate(I,W,V),Z.has(P)||Z.set(P,[]),Z.get(P).push(_)},J=_=>{let P=new pt,I=[],W=0;for(let V of _){for(let q of V.index.array)I.push(q+W);W+=V.attributes.position.count}for(let[V,q]of[["position",3],["normal",3],["uv",2]]){let oe=new Float32Array(W*q),he=0;for(let me of _)oe.set(me.attributes[V].array,he),he+=me.attributes[V].array.length;P.setAttribute(V,new et(oe,q))}return P.setIndex(I),P};ee(new Jt(2*Be,pi),r(new St({roughness:1}),1),0,0,dr);let te=r(new St({roughness:1}),1,"#235089"),re=r(new St({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])ee(new Jt(Be-5.2,pi),te,_*(5.2+(Be-5.2)/2),.0015,dr);let ne=(_,P,I,W)=>ee(new Jt(I,W),re,_,.004,P);for(let _ of[-4.5,4.5])ne(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])ne(0,_,9.05,.055);for(let _ of[-1,1])ne(_*5.2,dr,.05,pi);ee(new js(1.8,72),te,0,.0025,-7.5),ee(new fa(1.78,1.835,90),re,0,.0045,-7.5),ee(new fa(1.78,1.835,90),re,0,.0045,1.2),ee(new fa(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),re,0,.0045,-1.6),b(s,2*Be,9.5,.2,0,4.75,Tt-.1),b(s,2*Be,9.5,.2,0,4.75,pr+.1);for(let _ of[-1,1]){b(s,.2,9.5,pi,_*(Be+.1),4.75,dr),b(o,.05,1.5,pi,_*(Be-.01),2.55,dr);for(let P=Tt+2;P<pr;P+=3)b(y,.06,1.9,2.3,_*(Be-.02),6,P),b(h,.1,2,.07,_*(Be-.05),6,P),b(h,.1,.07,2.4,_*(Be-.05),6.95,P),b(h,.1,.07,2.4,_*(Be-.05),5.05,P),b(d,.28,9.5,.34,_*(Be-.12),4.75,P+1.5)}b(o,2*Be,1.5,.05,0,2.55,Tt+.02);for(let _=-Be+.8;_<Be;_+=1.6)b(l,1.54,1.8,.16,_,.9,Tt+.1);for(let _=Tt+1;_<pr;_+=2)b(l,.14,1.8,1.93,-Be+.08,.9,_);for(let _=-8;_<=8;_+=4)b(y,2.6,1.3,.06,_,6.2,Tt+.03),b(h,.07,1.3,.1,_,6.2,Tt+.06);for(let _ of[-7,-5.5,5.5,7]){for(let P of[-.45,.45])b(c,.07,3,.07,_+P,1.5,Tt+.26);for(let P=.3;P<3;P+=.2)b(c,.9,.045,.045,_,P,Tt+.29)}let j=null,X=[],$=(_,P)=>{let I=new qs([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(me=>new U(me[0],me[1],0))),W=P.length-1,V=[],q=[];for(let me of[0,1])for(let le=0;le<=_;le++){let Se=I.getPoint(le/_),we=I.getTangent(le/_),Me=-we.y,De=we.x;for(let Ye=0;Ye<=W;Ye++){let Qe=P[Ye],Te=le/_,Ue=.215*(1-.16*Math.pow(Math.abs(Te*2-1),6)),nt=.028*Qe*Qe,Wt=(me?-.013:.013)*(1-Math.pow(Math.abs(Qe),8))+nt;V.push(Se.x+Me*Wt,Se.y+De*Wt,Qe*Ue)}}let oe=(me,le,Se)=>me*(_+1)*(W+1)+le*(W+1)+Se;for(let me=0;me<_;me++)for(let le=0;le<W;le++)q.push(oe(0,me,le),oe(0,me,le+1),oe(0,me+1,le),oe(0,me,le+1),oe(0,me+1,le+1),oe(0,me+1,le),oe(1,me,le),oe(1,me+1,le),oe(1,me,le+1),oe(1,me,le+1),oe(1,me+1,le),oe(1,me+1,le+1));let he=new pt;return he.setAttribute("position",new Fe(V,3)),he.setIndex(q),he.computeVertexNormals(),he},Y=$(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),K=$(12,[-1,-.86,0,.86,1]),Q=null;for(let _=0;_<4;_++){b(d,.9,.42*(_+1),24,Be-.55-(3-_)*.9,.21*(_+1),-8);for(let P=-19.4;P<3.6;P+=.56)t()>.05&&X.push(C.makeTranslation(Be-.62-(3-_)*.9,.42*(_+1),P).clone())}{let _=Q=new lr(K,m,X.length);X.forEach((P,I)=>_.setMatrixAt(I,P)),_.receiveShadow=!0,_.computeBoundingSphere(),n.add(_);for(let P of X){let I=new U().setFromMatrixPosition(P);b(h,.05,.24,.05,I.x,I.y+.12,I.z)}}for(let _=0;_<4;_++)b(h,.012,.05,24,Be-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)b(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])b(u,.045,.045,23.9,7.36,_,-8);let pe=(_,P,I,W,V,q,oe,he=0)=>{let me=e(1024,Math.round(1024*P/_),oe),le=he?new hi({map:me,color:new ke(he,he,he)}):r(new St({map:me,roughness:.7})),Se=new Ze(new Jt(_,P),le);return Se.position.set(I,W,V),Se.rotation.y=q,n.add(Se),Se};b(h,3.3,1.5,.14,0,4.35,Tt+.12),pe(3.1,1.32,0,4.35,Tt+.2,0,(_,P,I)=>{_.fillStyle="#07090d",_.fillRect(0,0,P,I),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",P-190,62),_.fillText("SET",P/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",P-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",P/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",P/2,330)},1.5);{let I=Be-.33,W=4.05,V=-8.5,q;q=e(4096,369,(le,Se,we)=>{let Me=le.createLinearGradient(0,0,0,we);Me.addColorStop(0,"#14305f"),Me.addColorStop(1,"#0e2349"),le.fillStyle=Me,le.fillRect(0,0,Se,we),le.lineCap="round";for(let Ye=0;Ye<70;Ye++){let Qe=Ye<35,Te=Qe?t()*430:Se-430+t()*330,Ue=t()*we,nt=60+t()*170;le.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,le.lineWidth=2+t()*9,le.beginPath(),le.moveTo(Te,Ue),le.quadraticCurveTo(Te+nt*.5,Ue-30-t()*30,Te+nt,Ue-40-t()*60),le.stroke()}le.fillStyle="#f4f3ee",le.fillRect(0,14,Se,8),le.fillRect(0,we-22,Se,8),le.textAlign="center",le.textBaseline="middle",le.font='900 214px "Arial Black",Impact,system-ui,sans-serif',le.fillText("PAPIRO VOLLEY",Se/2,we/2-34),le.font="800 78px system-ui,sans-serif",le.fillText("F I U M E F R E D D O",Se/2,we-66);let De=new Image;De.onload=()=>{let Qe=322*De.width/De.height;for(let Te of[Se/2-1215,Se/2+1215])le.save(),le.shadowColor="rgba(0,0,0,.45)",le.shadowBlur=14,le.shadowOffsetY=5,le.drawImage(De,Te-Qe/2,(we-322)/2,Qe,322),le.restore();q.needsUpdate=!0},De.src="./logo.webp"});let oe=new Jt(15,1.35,180,8),he=oe.attributes.position;for(let le=0;le<he.count;le++){let Se=he.getX(le),we=he.getY(le),Me=.5-we/1.35,De=Math.cos((Se+V*0)/3*6.283);he.setZ(le,.022*Math.sin(Se*5.3+Me*1.2)*(.35+Me)+.03*Me*Math.sin(Se*1.7)),he.setY(le,we-.035*(1+De)*.5*(1-Me*.4))}oe.computeVertexNormals(),q.anisotropy=16;let me=new Ze(oe,r(new St({map:q,roughness:.72,side:zt})));me.position.set(I,W,V),me.rotation.y=-Math.PI/2,n.add(me),b(u,.03,.03,15+.2,I-.005,W+1.35/2-.01,V),j=[.05,1.35,15,I+.01,W,V]}for(let _ of[-9.4,9.4]){b(h,1.9,2.25,.1,_,1.12,Tt+.22);for(let P of[-.44,.44])b(v,.84,2.08,.06,_+P,1.06,Tt+.27),b(u,.62,.05,.06,_+P,1.02,Tt+.33);pe(.62,.26,_,2.44,Tt+.24,0,(P,I,W)=>{P.fillStyle="#0c8f4c",P.fillRect(0,0,I,W),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle",P.font="800 230px system-ui,sans-serif",P.fillText("USCITA",I/2,W/2+12)},1.35)}for(let _ of[-16,-3]){b(p,.05,1.05,1.8,-Be+.62,3.35,_),b(h,.055,.05,1.84,-Be+.62,3.86,_),b(h,.055,.05,1.84,-Be+.62,2.84,_);for(let I of[-.6,.6])b(u,.6,.06,.06,-Be+.32,3.35,_+I);let P=new Ze(new Ys(.225,.012,8,28),g);P.rotation.x=Math.PI/2,P.position.set(-Be+.9,3.05,_),n.add(P)}{for(let V of[-.42,.42])for(let q of[-.3,.3])b(u,.03,.95,.03,-8.6+q,.55,-7.2+V),b(h,.05,.07,.05,-8.6+q,.05,-7.2+V);for(let V of[.42,1.02])for(let q of[-.42,.42])b(u,.62,.025,.025,-8.6,V,-7.2+q);for(let V of[.42,1.02])for(let q of[-.3,.3])b(u,.025,.025,.86,-8.6+q,V,-7.2);let I=[];for(let V=0;V<2;V++)for(let q=0;q<3;q++)for(let oe=0;oe<4;oe++)I.push([-8.6-.2+q*.2+V*.03,.52+V*.19,-7.2-.31+oe*.207]);let W=new lr(new Li(.103,20,14),r(new St({map:e(256,128,(V,q,oe)=>{V.fillStyle="#e8a623",V.fillRect(0,0,q,oe),V.strokeStyle="#17206b",V.lineWidth=26;for(let he=0;he<4;he++)V.beginPath(),V.moveTo(he*q/4,-10),V.bezierCurveTo(he*q/4+60,oe*.35,he*q/4-20,oe*.65,he*q/4+40,oe+10),V.stroke()}),roughness:.5})),I.length);I.forEach((V,q)=>W.setMatrixAt(q,C.compose(new U(...V),T.setFromEuler(E.set(q*1.7,q*2.3,q)).clone(),new U(1,1,1)))),W.computeBoundingSphere(),n.add(W)}let se=e(256,256,(_,P)=>{for(let I=0;I<P;I+=16){let W=_.createLinearGradient(I,0,I+16,0);W.addColorStop(0,"#868c96"),W.addColorStop(.35,"#b2b8c0"),W.addColorStop(.6,"#a2a8b0"),W.addColorStop(1,"#848a94"),_.fillStyle=W,_.fillRect(I,0,16,P)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,P,3)});se.wrapS=se.wrapT=kn,se.repeat.set(11,9);let S=r(new St({map:se,color:"#aeb6c2",roughness:.8}),0,null,4);for(let _ of[-1,1]){let P=new Ze(new Jt(Be+.4,pi),S);P.rotation.set(Math.PI/2,_*.13,0,"XYZ"),P.position.set(_*Be/2,9.35,dr),n.add(P)}let A=_=>9.95-Math.abs(_)*.13,F=(_,P,I,W,V,q)=>b(u,Math.hypot(I-_,W-P),q,q,(_+I)/2,(P+W)/2,V,Math.atan2(W-P,I-_));for(let _=Tt+2;_<=pr;_+=3.4){F(-Be,A(Be),0,A(0),_,.13),F(0,A(0),Be,A(Be),_,.13),F(-Be,7.9,Be,7.9,_,.12);for(let P=-Be,I=0;P<Be-.1;P+=1.57,I++)F(P,I%2?A(P):7.9,Math.min(Be,P+1.57),I%2?7.9:A(Math.min(Be,P+1.57)),_,.055);for(let P of[-6,0,6])b(h,1.1,.08,.5,P,7.55,_+1.7),b(x,.95,.02,.38,P,7.5,_+1.7)}for(let _ of[-7,-3,3,7])b(u,.09,.09,pi,_,8.6,dr);b(f,.75,.6,pi,-4.6,8.35,dr);for(let _ of[-1,1])b(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);b(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let k=new Ir(1,1,1);for(let[_,P]of Z){let I=new Ze(J(P),_);I.receiveShadow=!0,n.add(I)}let D=new Map,O=new hi;for(let _ of M.values()){let P=_.mat.userData,I=_.mat.isMeshBasicMaterial?"luci":P.kind+"/"+_.cast;D.has(I)||D.set(I,{cast:_.cast,kind:P.kind,luci:I==="luci",L:[]}),D.get(I).L.push(_)}for(let _ of D.values()){let P=_.L.reduce((oe,he)=>oe+he.list.length,0),I=k.clone(),W=new Float32Array(P*3),V=new lr(I,_.luci?O:r(new St,_.kind,null,0,!0),P),q=0;for(let{mat:oe,list:he}of _.L)for(let me of he)V.setMatrixAt(q,me),V.setColorAt(q,oe.color),W.set([oe.roughness||0,oe.metalness||0,oe.userData.cls||0],q*3),q++;_.luci||I.setAttribute("aS",new or(W,3)),V.receiveShadow=!0,V.castShadow=_.cast,V.computeBoundingSphere(),n.add(V)}let R=[];for(let{list:_}of M.values())R.push(..._);let L=(_,P,I,W,V,q,oe=0)=>R.push(new Le().compose(new U(W,V,q),new ot().setFromEuler(new wn(0,0,oe)),new U(_,P,I)));for(let _ of X){let P=new U().setFromMatrixPosition(_);L(.4,.05,.42,P.x-.03,P.y+.245,P.z),L(.05,.32,.42,P.x+.215,P.y+.43,P.z)}L(.6,.42,.82,-8.6,.7,-7.2),L(...j),L(2*Be+1,.4,pi+1,0,-.2,dr);for(let _ of[-1,1])L(Be+.6,.3,pi+1,_*Be/2,9.53,dr,-_*.13);return i.field.value=Bx(R),{set vicino(_){Q.geometry=_?Y:K},set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,O.color.setScalar(1-.93*_)}}}var Pg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona"},eu=-3.75,Cg=1.72,Rg=12,Lg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function kx(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),f=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,f),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-f,d-f,2*f,2*f)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,f=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,p=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(f)),c.quadraticCurveTo(s(m+Math.cos(v)*p/2-Math.sin(v)*g),o(f+Math.sin(v)*p/2+Math.cos(v)*g),s(m+Math.cos(v)*p),o(f+Math.sin(v)*p)),c.stroke()}},!1);return l.flipY=!1,l}function Ig(n,e){let t=new Mn;t.visible=!1,n.add(t);let i=(p=[90,90,90,255])=>{let g=new ui(new Uint8Array(p),1,1);return g.needsUpdate=!0,g},r=(()=>{let p=new ui(new Float32Array(4).fill(1),1,1,pn,jn);return p.needsUpdate=!0,p})(),a={pano:{value:i()},zone:{value:0},half_:{value:new ye(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:kx(e)},lo:{value:new U(-30,0,-40)},hi:{value:new U(30,14,32)},wood:{value:0},feet:{value:Jn.feet},him:{value:Jn.him},balls:{value:Jn.ball},...Ma},s="mix(1.,.10,zone)",o=new an({uniforms:a,side:zt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone;${Lg}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${eu.toFixed(2)}))<half_.y)discard;
    gl_FragColor=vec4(hdr(texture2D(pano,vUv).rgb)*${s},1.);}`}),l=new St({roughness:1});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a,di),p.vertexShader=`varying vec3 vW;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=`varying vec3 vW;${is}uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,zone,vmax,span,netOn;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${Lg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Cg},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${eu.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+p.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Vp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${eu.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}`)},l.customProgramCacheKey=()=>"campo";let c=new Ze(new Jt(1,1),l);c.rotation.x=-Math.PI/2,c.position.z=eu,c.receiveShadow=!0,t.add(c);let h=Array.from({length:Rg},()=>{let p=new Ze(new pt,o);return p.geometry.setAttribute("position",new Fe([0,0,-5,.1,0,-5,0,.1,-5],3)),p.geometry.setAttribute("uv",new Fe([0,0,0,0,0,0],2)),t.add(p),p});function u(p){let g=Math.min(144,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=5,C=()=>(M=M*16807%2147483647)/2147483647,T=e(y,x,E=>{let b=.0715*g;for(let ne=0,j=0;ne<y;ne+=b,j++)for(let X=-C()*.5*g;X<x;){let $=(.38+C()*.16)*g,Y=C();E.fillStyle=`hsl(${29+C()*5},${29+C()*8}%,${Y<.1?56+C()*4:Y>.88?72+C()*3:63+C()*6}%)`,E.fillRect(ne,X,b+.6,$+.6);for(let K=0;K<4;K++)E.fillStyle=`rgba(${C()<.6?"120,78,40":"255,236,205"},${.04+C()*.08})`,E.fillRect(ne+C()*b,X,1,$);E.fillStyle="rgba(74,44,20,.34)",E.fillRect(ne,X,b,.8),E.fillStyle="rgba(74,44,20,.22)",E.fillRect(ne,X,.7,$),X+=$}let N=ne=>(ne+p.FX)*g,B=ne=>(ne+p.FZ)*g,G=(ne,j,...X)=>{E.strokeStyle=ne,E.lineWidth=j*g,E.beginPath(),X.forEach(([$,Y],K)=>K?E.lineTo(N($),B(Y)):E.moveTo(N($),B(Y))),E.stroke()},Z=(ne,j,X,$,Y,K,Q)=>{E.strokeStyle=ne,E.lineWidth=j*g,E.beginPath(),E.arc(N(X),B($),Y*g,K,Q),E.stroke()},ee="rgba(95,112,128,.38)",J="rgba(100,140,178,.55)",te="#eeece4",re="#b02a33";for(let ne of[-1.9,1.9])G(ee,.035,[ne,-7.5],[ne,7.5]);G(J,.05,[-1,6.4],[-1,-3.2]),G(J,.05,[1.1,5.9],[1.1,-3.8]),G(ee,.035,[-4.5,5.4],[4.4,5.4]),G(ee,.035,[-4.5,-5.4],[4.4,-5.4]),G(te,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),G(te,.05,[-7.25,0],[7.25,0]),Z(te,.05,0,0,1.8,0,7);for(let ne of[-1,1]){let j=ne*12.65,X=ne*(12.65-5.8);G(te,.05,[-2.45,j],[-2.45,X],[2.45,X],[2.45,j]),Z(te,.05,0,X,1.8,ne>0?Math.PI:0,ne>0?2*Math.PI:Math.PI);let $=ne*(12.65-1.575),Y=6.75,K=Math.acos(6.6/6.75);G(te,.05,[-6.6,j],[-6.6,$-ne*6.75*Math.sin(K)]),G(te,.05,[6.6,j],[6.6,$-ne*6.75*Math.sin(K)]),ne>0?Z(te,.05,0,$,Y,Math.PI+K,2*Math.PI-K):Z(te,.05,0,$,Y,K,Math.PI-K),Z(te,.05,0,$,1.25,ne>0?Math.PI:0,ne>0?2*Math.PI:Math.PI);for(let Q of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])G(te,.05,[Q*2.45,ne*(12.65-S)],[Q*2.6,ne*(12.65-S)]);E.fillStyle=te;let pe=Q>0?2.45:-2.61,se=ne>0?12.65-2.6:-12.65+2.2;E.fillRect(N(pe),B(se),.16*g,.4*g),G(te,.05,[Q*7.25,ne*4.3],[Q*7.4,ne*4.3])}}G(re,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let ne of[-1,1]){G(re,.055,[-4.5,ne*3],[4.5,ne*3]);for(let j of[-1,1])for(let X=0;X<5;X++)G(re,.055,[j*(4.7+X*.35),ne*3],[j*(4.85+X*.35),ne*3])}});return T.flipY=!1,T.anisotropy=16,T}function d(p){if(p.floor==="wood")return u(p);let g=Math.min(100,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=e(y,x,C=>{let T=(B,G,Z,ee,J)=>{C.fillStyle=B,C.fillRect((G+p.FX)*g,(Z+p.FZ)*g,ee*g,J*g)};T(p.out,-p.FX,-p.FZ,2*p.FX,2*p.FZ),p.tri?p.tri.forEach((B,G)=>T(B,-4.5+G*3,-9,3.01,18)):T(p.inn,-4.5,-9,9,18);let E=.05,b="#f6f6f2";for(let B of[-1,1]){T(b,B*4.5-(B>0?E:0),-9,E,18),T(b,-4.5,B*9-(B>0?E:0),9,E),T(b,-4.5,B*3-(B>0?0:E),9,E);for(let G=0;G<5;G++)for(let Z of[-1,1])T(b,Z>0?4.7+G*.35:-4.85-G*.35,B*3-(B>0?0:E),.15,E)}T(b,-4.5,-E/2,9,E),C.textAlign="center",C.textBaseline="middle";let N=(B,G,Z,ee,J)=>{C.save(),C.translate((Z+p.FX)*g,(ee+p.FZ)*g),C.rotate(J),C.font=`italic 900 ${G*g}px "Sofia Extra",sans-serif`,C.fillStyle=p.ink,C.globalAlpha=.94,C.fillText(B,0,0),C.restore()};N(p.name,1.35,0,-(9+p.FZ)/2-.2,0),N(p.name,1.35,0,(9+p.FZ)/2+.2,Math.PI);for(let B of[-1,1])N("MIA!",1.5,B*(4.5+p.FX)/2+B*.35,-6.2,B*Math.PI/2),N("MIA!",1.5,B*(4.5+p.FX)/2+B*.35,6.2,B*Math.PI/2)});return M.flipY=!1,M.anisotropy=16,M}let f=null,m=matchMedia("(pointer:coarse)").matches,v={pano:a.pano,set walls(p){for(let g of h)g.visible=p},group:t,parts:[c,...h],get name(){return f},get cfg(){return v.c},async load(p,g){if(p===f)return v.c;let y=async X=>{let $=await fetch(X);if(!$.ok)throw new Error(X+" "+$.status);return $},[x,M]=await Promise.all([y(`./venues/${p}.bin?v=33`).then(X=>X.arrayBuffer()),y(`./venues/${p}.webp?v=33`).then(X=>X.blob())]),C=new DataView(x).getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,C))),{gw:E,gh:b}=T,N=E*(b+1),B=new Uint16Array(x,4+C,N),G=new Float32Array(x.slice(4+C+2*(N+N%2))),Z=await createImageBitmap(M,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ee=Math.min(g.capabilities.maxTextureSize,m?4096:8192);if(Z.width>ee){let X=Z;Z=await createImageBitmap(X,{resizeWidth:ee,resizeHeight:Math.round(X.height*ee/X.width),resizeQuality:"high"}),X.close()}let J=_a(new rn(Z));J.flipY=!1,J.wrapS=kn,J.minFilter=Hi,J.anisotropy=4,J.generateMipmaps=!0,J.needsUpdate=!0,g.initTexture(J),a.pano.value.dispose(),a.pano.value=J;let te=new Float32Array(1024*4);for(let X=0;X<1024;X++)te[X*4]=G[X*3],te[X*4+1]=G[X*3+1],te[X*4+2]=G[X*3+2],te[X*4+3]=1;for(let X=0;X<16;X++)for(let $=0;$<128;$++){let Y=X*128+$,K=(31-X)*128+$,Q=te[Y];te[Y]=te[K],te[K]=Q}let re=new Uint16Array(te.length);for(let X=0;X<te.length;X++)re[X]=to.toHalfFloat(Math.min(60,te[X]));let ne=new ui(re,32,32,pn,Yn);ne.minFilter=ne.magFilter=Sn,ne.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=ne,a.paint.value.dispose(),a.paint.value=_a(d(T)),g.initTexture(a.paint.value),a.half_.value.set(T.FX,T.FZ),a.wood.value=T.floor==="wood"?1:0,a.span.value=T.span,a.vmax.value=T.vmax,a.lo.value.fromArray(T.box),a.hi.value.fromArray(T.box,3),c.scale.set(2*T.FX,2*T.FZ,1);let j=E/Rg;return h.forEach((X,$)=>{let Y=j+1,K=new Float32Array(Y*(b+1)*3),Q=new Float32Array(Y*(b+1)*2),pe=new Uint16Array(j*b*6),se=0,S=0,A=0;for(let k=0;k<=b;k++)for(let D=0;D<Y;D++){let O=($*j+D)/E,R=k/b,L=(.5-R*T.vmax)*Math.PI,_=(O-.5)*2*Math.PI,P=B[k*E+($*j+D)%E]/900,I=Math.cos(L);K[se++]=Math.sin(_)*I*P,K[se++]=Cg+Math.sin(L)*P,K[se++]=-Math.cos(_)*I*P,Q[S++]=O,Q[S++]=R}for(let k=0;k<b;k++)for(let D=0;D<j;D++){let O=k*Y+D;pe[A++]=O,pe[A++]=O+Y,pe[A++]=O+1,pe[A++]=O+1,pe[A++]=O+Y,pe[A++]=O+Y+1}X.geometry.dispose();let F=new pt;F.setAttribute("position",new et(K,3)),F.setAttribute("uv",new et(Q,2)),F.setIndex(new et(pe,1)),F.computeBoundingSphere(),X.geometry=F}),f=p,v.c=T,T},set zone(p){a.zone.value=p}};return v}var Vx=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},fr=-3.75,Vn=1/450,uo=1,Ll=1.68,Gx=.62,Dg=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Ug(n,e){let t=new Mn;t.visible=!1,n.add(t);let r={mats:{value:(()=>{let j=new ui(new Float32Array(768),64,3,pn,jn);return j.needsUpdate=!0,j})()},pano:e,vmax:{value:.625},half_:{value:new ye(9,15)},...Ma,...di},a={map:{value:new ui(new Uint8Array([200,200,200,255]),1,1)}};a.map.value.needsUpdate=!0;let s=new an({uniforms:r,side:zt,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*${(32767*Vn).toFixed(6)},1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano;uniform vec2 half_;uniform float vmax;${Dg}${is}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB);float d=length(cameraPosition-vW),k=vM.z;if(relief>.0)E*=rilievo(vW,N,int(vK+.5),d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);vec2 uv=vec2(atan(r.x,-r.z)/6.28318+.5,(.5-asin(clamp(r.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w;float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),o=new an({uniforms:a,side:zt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),l=new an({uniforms:di,side:zt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${is} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=normalize(LUX-vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),c={map:{value:a.map.value}},h=new an({uniforms:c,side:oi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;${Dg} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.),1.);}`}),u=j=>{let X=new Ze(new Li(1,32,20),j);return X.frustumCulled=!1,X.renderOrder=-5,X},d=(j,X)=>{let $=new pt;$.setAttribute("position",new Fe([0,0,-5,.1,0,-5,0,.1,-5],3)),$.setAttribute("uv",new Fe([0,0,0,0,0,0],2));for(let Y of["la","lb"])$.setAttribute(Y,new Fe([0,0,0,0,0,0,0,0,0],3));return $.setAttribute("mi",new Fe([0,0,0],1)),X&&$.setAttribute("tint",new or(new Float32Array(3),3)),X?new lr($,j,1):new Ze($,j)},f=[d(s),d(o),d(l,1),u(h)];t.add(...f);let m=null,v=null,p=null,g=9,y=15,x=null,M=null,C=(j,X)=>(Math.floor(j/uo)+200)*1e3+Math.floor(X/uo)+400,T=[new U,new U,new U],E=new Gi(...T),b=new Pr,N=new U,B=j=>{for(let X=0;X<3;X++){let $=M[j*3+X]*3;T[X].set(x[$]*Vn,x[$+1]*Vn,x[$+2]*Vn)}},G=!1,Z=(j,X)=>{if(X<-20||X>4||j<6.95)return 0;for(let $=3;$>=0;$--)if(j>10.45-.45-(3-$)*.9)return .42*($+1);return j>7.3?.42:0};function ee(j,X,$,Y=Gx){if(G)return Z(j,X);let K=Math.abs(j)<g&&Math.abs(X-fr)<y&&$+Y>=0?0:-1e9,Q=m.get(C(j,X));if(Q)for(let pe of Q){B(pe);let[se,S,A]=T,F=(S.z-A.z)*(se.x-A.x)+(A.x-S.x)*(se.z-A.z);if(Math.abs(F)<1e-6)continue;let k=((S.z-A.z)*(j-A.x)+(A.x-S.x)*(X-A.z))/F,D=((A.z-se.z)*(j-A.x)+(se.x-A.x)*(X-A.z))/F;if(k<-.002||D<-.002||k+D>1.002)continue;let O=k*se.y+D*S.y+(1-k-D)*A.y;O<=$+Y&&O>K&&(K=O)}return K}function J(j,X,$,Y,K){if(G)return Math.abs($)>10.55||Y<-21.4||Y>10.6?!0:Y>-20.2&&Y<4.2&&j<7.42!=$<7.42||j>7.42&&(Y<-19.8||Y>3.8);let Q=Math.hypot($-j,Y-X);if(Q<1e-6)return!1;let pe=($-j)/Q,se=(Y-X)/Q,S=Q+.28,A=new Set;for(let F of[0,.5,1])for(let k of[-.2,.2]){let D=m.get(C(j+pe*S*F-se*k,X+se*S*F+pe*k));if(D)for(let O of D)A.add(O)}for(let F of A){B(F);for(let k of[.7,1.15,1.6]){b.origin.set(j,K+k,X),b.direction.set(pe,0,se);let D=b.intersectTriangle(T[0],T[1],T[2],!1,N);if(D&&D.distanceTo(b.origin)<S)return!0}}return!1}let te=new U,re={group:t,get parts(){return f},pos:te,yaw:0,pitch:0,spots:[],on:!1,bob:0,gym(){G=!0,t.visible=!1,re.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(j){if(!(!p||p===j)){for(let X of f)t.remove(X),X.geometry.dispose(),X.dispose?.();f=[],a.map.value.dispose(),c.map.value.dispose(),m=v=x=M=null,p=null,re.spots=[]}},async load(j,X){if(G=!1,p===j)return;let[$,Y]=await Promise.all([fetch(`./venues/${j}_v.bin.gz?v=33`).then(Vx),fetch(`./venues/${j}_c.webp?v=33`).then(L=>{if(!L.ok)throw new Error(j);return L.blob()}).then(L=>createImageBitmap(L))]),K=new DataView($).getUint32(0,!0),Q=JSON.parse(new TextDecoder().decode(new Uint8Array($,4,K))),pe=4+K,se=(L,_)=>{let P=new L($,pe,_);return pe+=P.byteLength,pe+=(4-pe%4)%4,P};M=se(Uint32Array,Q.nf*3),x=se(Int16Array,Q.nv*3);let S=se(Uint8Array,Q.nv*3),A=se(Uint8Array,Q.nv*3),F=se(Uint8Array,Q.nv),k=new Float32Array(768);Q.mats.forEach((L,_)=>{k.set([...L.c,L.a],_*4),k.set([L.r,L.m,L.n,Math.min(14,L.e)],(64+_)*4),k.set([...L.ec,L.t||0],(128+_)*4)}),r.mats.value.image.data.set(k),r.mats.value.needsUpdate=!0;for(let L of f)t.remove(L),L.geometry.dispose(),L.dispose?.();f=[];let D=14,O=new Map;for(let L=0;L<Q.nf;L++){let _=M[L*3]*3,P=(Math.floor(x[_]*Vn/D)+9)*100+Math.floor((x[_+2]*Vn-fr)/D)+9,I=O.get(P);I||O.set(P,I=[]),I.push(M[L*3],M[L*3+1],M[L*3+2])}let R={position:new et(x,3,!0),la:new et(S,3,!0),lb:new et(A,3,!0),mi:new et(F,1)};for(let L of O.values()){let _=new pt;for(let W in R)_.setAttribute(W,R[W]);_.setIndex(new et(new Uint32Array(L),1));let P=new si;for(let W of L)P.expandByPoint(T[0].set(x[W*3]*Vn,x[W*3+1]*Vn,x[W*3+2]*Vn));_.boundingSphere=P.getBoundingSphere(new Dn);let I=new Ze(_,s);f.push(I)}if(Q.cards.length){let L=[],_=[],P=[],I=[];Q.cards.forEach((oe,he)=>{L.push(...oe.p);let[me,le,Se,we]=oe.u,Me=8e-4;_.push(me+Me,le+we-Me,me+Se-Me,le+we-Me,me+Se-Me,le+Me,me+Me,le+Me);for(let Ye=0;Ye<4;Ye++)P.push(...oe.l);let De=he*4;I.push(De,De+1,De+2,De,De+2,De+3)});let W=new pt;W.setAttribute("position",new Fe(L,3)),W.setAttribute("uv",new Fe(_,2)),W.setAttribute("la",new Fe(P,3)),W.setIndex(I);let V=_a(new rn(Y));V.flipY=!1,V.colorSpace=ln,V.anisotropy=8,V.needsUpdate=!0,a.map.value.dispose(),a.map.value=V;let q=new Ze(W,o);q.frustumCulled=!1,f.push(q)}if(Q.sky){let L=await fetch(`./venues/${j}_s.webp?v=33`).then(P=>{if(!P.ok)throw new Error(j);return P.blob()}).then(P=>createImageBitmap(P,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),_=_a(new rn(L));_.flipY=!1,_.wrapS=kn,_.minFilter=_.magFilter=Sn,_.generateMipmaps=!1,_.needsUpdate=!0,c.map.value.dispose(),c.map.value=_,X.initTexture(_),f.push(u(h))}if(v=null,Q.ni){let L=se(Int16Array,Q.ni*3),_=se(Uint16Array,Q.ni),P=se(Uint8Array,Q.ni*3),I=se(Uint8Array,Q.ni),W=new Map,V=new Le;if(Q.ni>2e3&&!Q.sky){v=new Map;for(let q=0;q<Q.ni;q++){let oe=C(L[q*3]*Vn,L[q*3+2]*Vn),he=v.get(oe);he||v.set(oe,he=[]),he.push(L[q*3+1]*Vn)}}for(let q=0;q<Q.ni;q++){let oe=I[q]+":"+Math.floor(L[q*3]*Vn/D)+":"+Math.floor(L[q*3+2]*Vn/D),he=W.get(oe);he||W.set(oe,he=[]),he.push(q)}for(let q of W.values()){let oe=Q.pro[I[q[0]]],he=new pt;he.setAttribute("position",new Fe(oe.v.flat(),3)),he.setIndex(oe.f.flat());let me=new lr(he,l,q.length),le=new Float32Array(q.length*3),Se=we=>{let Me=(we/255)**2;return Me/Math.max(.0045,1-Me)};q.forEach((we,Me)=>{V.makeRotationY(_[we]/1e4-Math.PI).setPosition(L[we*3]*Vn,L[we*3+1]*Vn,L[we*3+2]*Vn),me.setMatrixAt(Me,V);for(let De=0;De<3;De++)le[Me*3+De]=Se(P[we*3+De])*oe.mat.c[De]}),he.setAttribute("tint",new or(le,3)),me.computeBoundingSphere(),f.push(me)}}t.add(...f),m=new Map;for(let L=0;L<Q.nf;L++){B(L);let _=Math.min(T[0].x,T[1].x,T[2].x),P=Math.max(T[0].x,T[1].x,T[2].x),I=Math.min(T[0].z,T[1].z,T[2].z),W=Math.max(T[0].z,T[1].z,T[2].z);if(!(Math.min(T[0].y,T[1].y,T[2].y)>24))for(let V=Math.floor(_/uo);V<=Math.floor(P/uo);V++)for(let q=Math.floor(I/uo);q<=Math.floor(W/uo);q++){let oe=(V+200)*1e3+q+400,he=m.get(oe);he||m.set(oe,he=[]),he.push(L)}}p=j},place(j){g=j.FX-.25,y=j.FZ-.25,r.half_.value.set(j.FX,j.FZ),r.vmax.value=j.vmax;let X=(F,k,D)=>{let O=0;for(let[R,L]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])ee(F+R,k+L,D)>D-.8&&O++;return O>=3},$=(F,k,D)=>{let O=1e9,R=m.get(C(F,k));if(R)for(let L of R){B(L);let[_,P,I]=T,W=(P.z-I.z)*(_.x-I.x)+(I.x-P.x)*(_.z-I.z);if(Math.abs(W)<1e-6)continue;let V=((P.z-I.z)*(F-I.x)+(I.x-P.x)*(k-I.z))/W,q=((I.z-_.z)*(F-I.x)+(_.x-I.x)*(k-I.z))/W;if(V<0||q<0||V+q>1)continue;let oe=V*_.y+q*P.y+(1-V-q)*I.y;oe>D&&oe<O&&(O=oe)}return O},Y=new U,K=new U,Q=(F,k,D,O,R,L)=>{Y.set(F,k,D),K.set(O-F,R-k,L-D);let _=K.length();K.divideScalar(_);let P=new Set;for(let I=0;I<_;I+=.45){let W=m.get(C(F+K.x*I,D+K.z*I));if(W)for(let V of W){if(P.has(V))continue;P.add(V),B(V),b.origin.copy(Y),b.direction.copy(K);let q=b.intersectTriangle(T[0],T[1],T[2],!1,N);if(q&&q.distanceTo(Y)<_-.3)return!1}}return!0},pe=[];for(let F=0;F<48;F++){let k=F/48*6.2832,D=Math.sin(k),O=Math.cos(k);for(let R=5;R<66;R+=.4){let L=D*R,_=fr+O*R;if(Math.abs(L)<g+.8&&Math.abs(_-fr)<y+.8)continue;let P=ee(L,_,30,0);for(let I=0;I<8&&P>-1;I++){if(P<20&&(!v||[0,1,-1].some(W=>[0,1,-1].some(V=>v.get(C(L+W,_+V))?.some(q=>Math.abs(q-P)<.75))))&&$(L,_,P+.25)>P+2&&X(L,_,P)&&Q(L,P+Ll,_,0,1.2,fr)&&Q(L,P+Ll,_,2.5,1.2,fr+5)&&Q(L,P+Ll,_,-2.5,1.2,fr-5)){pe.push({p:[L,P,_],w:k,r:R});break}P=ee(L,_,P-.9,0)}}}let se=F=>Math.abs(Math.sin(F.w)),S=(F,k)=>{let D=pe.filter(O=>O.p[1]>.9&&!A.some(R=>Math.hypot(R.p[0]-O.p[0],R.p[2]-O.p[2])<4)).sort((O,R)=>k(R)-k(O));D.length&&A.push({name:F,p:D[0].p})},A=[{name:"Campo",p:[0,0,fr+6]}];S("Tribuna",F=>se(F)*8-Math.abs(F.p[1]-3.2)),S("In alto",F=>F.p[1]+se(F)*1.5-Math.abs(F.p[2]-fr)*.12),S("Curva",F=>-se(F)*8+Math.min(F.p[1],6)*.4),S("Di fronte",F=>F.p[0]*-Math.sign(A[1]?.p[0]||1)*.3-Math.abs(F.p[1]-4)),re.spots=A,re.count=pe.length},go(j){let X=re.spots[j];if(!X)return;te.set(X.p[0],X.p[1],X.p[2]);let $=-te.x,Y=fr-te.z;re.yaw=j?Math.atan2(-$,-Y):0,re.pitch=j?-Math.atan2(te.y+Ll-.5,Math.hypot($,Y))*.75:.06,ne=te.y},update(j,X,$,Y){let K=Math.hypot(X,$),Q=(Y?5.2:2.7)*Math.min(1,K),pe=0;if(K>.05){let se=Math.sin(re.yaw),S=Math.cos(re.yaw),A=(X*S-$*se)/K,F=(-X*se-$*S)/K,k=Q*j;for(let[D,O]of[[A,F],[A,0],[0,F]]){let R=te.x+D*k,L=te.z+O*k;if(Math.hypot(D,O)<.05||J(te.x,te.z,R,L,te.y))continue;let _=ee(R,L,te.y);if(!(_<te.y-.75)){te.set(R,_,L),pe=k*Math.hypot(D,O);break}}}return ne+=(te.y-ne)*(1-Math.exp(-j*11)),re.bob+=pe,pe},eye(j){return j.set(te.x,ne+Ll+Math.sin(re.bob*4.6)*.012,te.z)}},ne=0;return re}var Fg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],Hx=Object.fromEntries(Fg.map(n=>[n,fetch(`./snd/${n}.wav?v=33`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),je=null,Xi,iu,po,zg={},Il=0,Dl=null,tu=null,Bg=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Og(n){let e=je.sampleRate,t=n?Bg(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=je.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let p=v/i;o+=(Math.random()*2-1-o)*(.55-.45*p),s[v]=o*(1-p)**3.2}continue}let[l,c,h,u,d]=n,f=2*(c-1.7)/343;for(let v=0;v<i;v++){let p=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-p*2.6/t)),!(p<(d?.09:f))&&(s[v]=o*Math.exp(-6.9*p/t)*(d?.1:.5)*Math.min(1,(p-(d?.09:f))*30+.15))}let m=(v,p,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=p*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),C=0;for(let T=0;T<M&&y+T<i;T++)C+=(Math.random()*2-1-C)*Math.max(.12,.6-v*.004),s[y+T]+=C*x*(1-T/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var ru=!0,Wp=.8,Ul=null,fo=null,Nl=!1;var qp=!1,nu=()=>ru&&qp&&!Nl?.1:0,Gp=(n,e=.1)=>po?.gain.setTargetAtTime(n,je.currentTime,e),Rt={get on(){return ru},set on(n){ru=n,Gp(nu())},get room(){return po?po.gain.value:null},get state(){return je?.state},set live(n){qp=n,je&&(n&&je.resume().catch(()=>{}),Gp(nu(),n?.4:.18))},sleep(){je?.suspend()},get vol(){return Wp},set vol(n){Wp=n,Ul?.gain.setTargetAtTime(n/.8,je.currentTime,.03)},set space(n){Dl=n,Il=n?n[4]?.7:.5:0,!(!je||!fo)&&(tu.buffer=Og(n),Nl||fo.gain.setTargetAtTime(Il,je.currentTime,.1))},get space(){return Dl&&{size:Dl,rt:Bg(Dl)}},set zone(n){Nl!==n&&(Nl=n,!(!je||!Xi)&&(Gp(nu(),n?.5:.25),fo.gain.setTargetAtTime(n?Math.max(.55,Il*1.35):Il,je.currentTime,.2)))}},Wx=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{je?qp&&je.state!=="running"&&je.resume().catch(()=>{}):mo()},{capture:!0,passive:!0});function mo(){Wx();try{je=je||new AudioContext,je.resume().catch(()=>{})}catch{return}if(Xi)return;let n=je.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Ul=je.createGain(),Ul.gain.value=Wp/.8,n.connect(Ul).connect(je.destination),Xi=je.createGain(),Xi.connect(n),iu=je.createBuffer(1,je.sampleRate,je.sampleRate);let e=iu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;tu=je.createConvolver(),tu.buffer=Og(Dl),fo=je.createGain(),fo.gain.value=Nl?.55:Il,Xi.connect(fo).connect(tu).connect(n);for(let t of Fg)Hx[t].then(i=>i&&je.decodeAudioData(i.slice(0))).then(i=>{if(i&&(zg[t]=i,t==="room")){let r=je.createBufferSource();po=je.createGain(),po.gain.value=nu(),r.buffer=i,r.loop=!0,r.connect(po).connect(Ul),r.start()}}).catch(()=>{})}var kr=()=>je&&Xi&&ru;function as(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=zg[n];if(!s)return!1;let o=je.createBufferSource(),l=je.createGain(),c=je.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=je.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Xi),o.start(),!0}function Pl(n,e,t,i){let r=je.currentTime,a=je.createOscillator(),s=je.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Xi),a.start(r),a.stop(r+i+.05)}function Hp(n,e,t,i){let r=je.currentTime,a=je.createBufferSource(),s=je.createBiquadFilter(),o=je.createGain();a.buffer=iu,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Xi),a.start(r),a.stop(r+i+.1)}function Ng(n){let e=je.currentTime,t=je.createBufferSource(),i=je.createBiquadFilter(),r=je.createGain();t.buffer=iu,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Xi),t.start(e),t.stop(e+.5)}var Yt={hit(n,e,t){if(!kr())return;if(!t){as(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)as("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&as(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&as(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Pl(120,38,.42*h*h,.12+.16*h):n==="dig"&&Pl(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Ng((e-.55)*(n==="spike"?.6:.34))},bounce(n){kr()&&as("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){kr()&&(Pl(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&as("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!kr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=je.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=je.createOscillator(),h=je.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Xi),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){kr()&&(Pl(62,40,.3,.16),setTimeout(()=>kr()&&Pl(54,38,.2,.16),190))},net(n){kr()&&(Hp(1400,380,.3*n,.05),Ng(.26*n),as("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){kr()&&Hp(500,1200,.12,.12)},rush(n){kr()&&Hp(260,1500,.17,n)}};var fi={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},go=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],qx={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},kg={A:"Attacco",E:"Alzata",D:"Difesa"},jp=6,Ot={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${kg[n]} positiva al ${e}% (min. ${t})`,v:i=>Sa(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Sa(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Sa(t,"A")>=e?Hg(t,"A"):0,n})},sn=[{name:"Under 17",goals:[Ot.rally(6),Ot.att(3),Ot.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Ot.rally(12),Ot.shot("roll",2,"roll shot"),Ot.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Ot.rally(15),Ot.shot("topspin",3,"topspin"),Ot.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Ot.shot("cut",3,"diagonali strette"),Ot.combo("Cambio di ritmo",2),Ot.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Ot.zone(1),Ot.combo("Repertorio completo",1),Ot.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Ot.hard(5,48),Ot.combo("Giro perfetto",3),Ot.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Ot.zone(12),Ot.eff(60,10),Ot.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Ot.combo("Contrattacco",5),Ot.rally(50),Ot.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Ot.zone(24),Ot.hard(10,56),Ot.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Vg=n=>n/(sn.length-1);function Gg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Sa=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Hg=(n,e)=>{let t=Sa(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Xp=()=>({"#":0,"+":0,"-":0,"=":0}),su=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:go[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Xp(),E:Xp(),D:Xp()},prev:null}),Fl=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function Wg(n,e){let t=Fl(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=qx[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=fi[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:fi[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=jp&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Fl(n),i}function qg(n){n.kills++;let e=Fl(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Xg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function jg(n){let e=["A","E","D"].reduce((c,h)=>c+Sa(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:kg[c],n:Sa(n,c),h:n.tot[c]["#"],pos:Sa(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Sa(n,c)):0,err:n.tot[c]["="],eff:Hg(n,c)}))}}var Yp=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",au=n=>n>=100?3:n>=30?2:n>=8?1:0,Yg=[8,30,100],$g="vp-carriera",Xx=()=>({cat:0,sel:0,goals:sn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Zg(){let n=Xx();try{let e=JSON.parse(localStorage.getItem($g)||"null");e?n={...n,...e,goals:sn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function Vr(n){try{localStorage.setItem($g,JSON.stringify(n))}catch{}}function Jg(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};sn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=au(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],au(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<sn.length-1&&(n.cat++,n.sel=n.cat,t.promo=sn[n.cat].name),Vr(n),t}var Gn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var jx="MIA!";var $p="sites.smartlabdesign.it/mia",ie=n=>document.getElementById(n),_i=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),ss=(n,e,t)=>Math.max(e,Math.min(t,n)),os={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Kg={"#":"g","+":"p","-":"m","=":"e"},ls=matchMedia("(pointer:coarse)").matches,Qg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Yx={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},$x=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],ev=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],cs=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}].map(n=>n.id!=="palestra"&&$x.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),tv=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),Zx=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function nv({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=ie("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),f=null,m=0,v=0,p=0,g=null,y=0,x="",M=()=>{p=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=p*4*d,h.style.width=h.style.height=p*4+"px"};M(),addEventListener("resize",M);function C(H,w,fe,ue,ve=0){u.strokeStyle=fe;for(let[Ae,_e]of ve?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=ue*(Ae===1?1:_e*ve),u.lineWidth=w*Ae,u.beginPath(),u.arc(0,0,H,0,6.2832),u.stroke();u.globalAlpha=1}let T=0;function E(H,w){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,p*4,p*4);let fe=!1,ue=p*.5;if(H){fe=!0,h.style.transform=`translate(${H.x-p*2}px,${H.y-p*2}px)`,u.translate(p*2,p*2);let ve=H.left,Ae=Math.abs(ve)<=H.win,_e=Ae?1:ve>0?ss(1-(ve-H.win)/.34,0,1)**1.6*.75:0,Oe=!Ae&&ve<0,Mt=(Ut,bt,on)=>Math.round(Ut+(bt-Ut)*on),yt=Oe?os["-"]:`rgb(${Mt(255,61,_e)},255,${Mt(255,160,_e)})`,tn=1+Math.max(0,ve)*2.2-(ve<0?Math.min(.12,-ve):0);if(Ae){let Ut=1-Math.abs(ve)/H.win*.45,bt=u.createRadialGradient(0,0,0,0,0,ue*1.7);bt.addColorStop(0,"rgba(61,255,160,0)"),bt.addColorStop(.4,`rgba(61,255,160,${.05*Ut})`),bt.addColorStop(.6,`rgba(61,255,160,${.38*Ut})`),bt.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=bt,u.beginPath(),u.arc(0,0,ue*1.7,0,6.2832),u.fill()}C(ue,Ae?5:2,Ae?os["#"]:"#fff",Ae?1:.62,Ae?1:.35),u.strokeStyle=Ae?os["#"]:"#fff",u.lineWidth=Ae?6:3,u.lineCap="round";let Bt=Ae?ue*1.17:ue*1.3-ue*.1*_e;u.globalAlpha=Ae?1:.35+.5*_e;for(let Ut=0;Ut<4;Ut++){let bt=Ut*1.5708+.7854;u.beginPath(),u.arc(0,0,Bt,bt-.2,bt+.2),u.stroke()}u.globalAlpha=1,(tn>1.01||Oe)&&C(ue*tn,2.5+4*_e,yt,ss((.8-ve)*5,0,1),.5+.5*_e),Ae&&(fe="go")}if(g){g.t+=w;let ve=g.t/.42;ve>=1?g=null:H||(h.style.transform=`translate(${g.x-p*2}px,${g.y-p*2}px)`,u.translate(p*2,p*2),fe=!0,C(ue*(1+.75*(1-(1-ve)**3)),7*(1-ve)+1,g.c,(1-ve)**1.5,g.g))}h.style.opacity=fe?1:0,T+=((fe==="go"?1:0)-T)*(1-Math.exp(-w*(fe==="go"?40:7))),ie("edge").style.opacity=T*.85,document.body.classList.toggle("now",fe==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-w*11)),Math.abs(v-m)<3&&(m=v),ie("pts").textContent=_i(m)),y>0&&!ee&&(y-=w)<=0&&ie("judge").classList.remove("on")}let b=(H,w)=>{H.classList.remove(w),H.offsetWidth,H.classList.add(w)};function N(){let H=Fl(f);ie("mult").textContent="\xD7"+H,ie("mult").className=H>1?"up":"",ie("rally").textContent=f.rally,ie("left").innerHTML=[0,1,2].map(ve=>`<i class="${ve<f.balls?"":"off"}">${Qg}</i>`).join(""),ie("left").setAttribute("aria-label",`Palloni rimasti: ${f.balls}`),ie("flow").style.setProperty("--k",f.zone?1:Math.min(1,f.hash/jp));let w=sn[f.cat].goals,fe=w.findIndex((ve,Ae)=>!n.goals[f.cat][Ae]&&ve.v(f)<ve.n),ue=w[fe];ie("goal").hidden=!ue,ue&&(ie("gname").textContent=ue.t,ie("gbar").style.transform=`scaleX(${ss(ue.v(f)/ue.n,0,1)})`)}function B(H){let w=ie("strip"),fe=document.createElement("b");for(fe.className=Kg[H[1]]+" in",fe.textContent=H,w.append(fe);w.children.length>(innerWidth<600?8:14);)w.firstChild.remove()}let G=[],Z=["Tu","Avversario"],ee="",J=null,te=H=>[cs.find(w=>w.id===H.place)?.name,go[H.mode].name.toLowerCase(),H.tre?"tre tocchi":"un tocco a testa"].join(", ");function re(){let{mine:H,his:w,names:fe}=J,ue=(_e,Oe)=>{let Mt=_e?+Oe(_e):NaN;return Number.isFinite(Mt)?_i(Math.max(0,Math.min(999,Mt))):"\u2013"},ve=[["Attacchi perfetti",_e=>_e.tot?.A?.["#"]],["Alzate perfette",_e=>_e.tot?.E?.["#"]],["Difese perfette",_e=>_e.tot?.D?.["#"]],["Errori",_e=>(_e.tot?.A?.["="]||0)+(_e.tot?.E?.["="]||0)+(_e.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",_e=>_e.top]];ie("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+ve.map(([_e,Oe])=>`<tr><th>${_e}</th><td>${ue(H,Oe)}</td><td>${ue(w,Oe)}</td></tr>`).join("");let Ae=ie("erows").querySelectorAll("tr:first-child th");Ae[1].textContent=fe[0],Ae[2].textContent=fe[1]}function ne(){ie("dmodi").innerHTML=go.map((w,fe)=>`<button data-v="${fe}" aria-pressed="${n.mode===fe}">${w.name}</button>`).join(""),ie("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([w,fe,ue])=>`<button data-v="${w}" aria-pressed="${String(+!!n.tre)===w}"><b>${fe}</b><small>${ue}</small></button>`).join(""),ie("dv").textContent=`Si gioca in ${cs.find(w=>w.id===n.place)?.name}, con ${tv.find(w=>w.id===n.ball)?.name}`;let H=(w,fe)=>w.parentNode.querySelectorAll("button").forEach(ue=>ue.setAttribute("aria-pressed",ue===w));ie("dmodi").querySelectorAll("button").forEach(w=>w.onclick=async()=>{H(w),await o("mode",+w.dataset.v),ie("modes").querySelectorAll("button").forEach(fe=>fe.setAttribute("aria-pressed",+fe.dataset.id===n.mode)),c.change()}),ie("dtocchi").querySelectorAll("button").forEach(w=>w.onclick=()=>{H(w),n.tre=w.dataset.v==="1",c.change()})}let j="";async function X(){if(ls&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:j});return}catch(H){if(H.name==="AbortError")return}try{await navigator.clipboard.writeText(j),ie("dok").textContent="Link copiato"}catch{ie("dlink").select()}}ie("duel").onclick=()=>$.duel({}),ie("dx").onclick=()=>c.leave(),ie("dnome").oninput=H=>{n.nome=H.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ie("dok").onclick=()=>{let H=ie("sfida"),w=H.dataset.st;if(w==="arriva")H.dataset.st="pronto",ie("dok").disabled=!0,ie("dok").textContent="Preparo il campo\u2026",c.accept();else if(w==="scegli"){if(!c.can){ie("dn").textContent="Le sfide funzionano dal sito: "+$p;return}H.dataset.st="attesa",j=c.open({}),ie("dlink").value=j,ie("dt").textContent="Invito pronto",ie("dok").textContent=ls&&navigator.share?"Manda l'invito":"Copia il link",ie("dn").textContent="Preparo la stanza\u2026"}else w==="attesa"&&X()};let $={play(H){qt(),document.body.classList.remove("vs"),f=H,m=v=0,ie("pts").textContent="0",ie("strip").innerHTML="",ie("rcat").textContent=sn[H.cat].name,G=sn[H.cat].goals.map((w,fe)=>!!n.goals[H.cat][fe]),document.body.className="play"+(H.vs?" vs":"")+(ls&&n.runs<3?" guide":""),$.clear(),N()},cue(H,w=""){x!==H+w&&(x=H+w,ie("act").innerHTML=H?`${H}${w?` <span>${w}</span>`:""}`:"")},clear(){ie("judge").classList.remove("on"),y=0},say(H,w,fe,ue=1.15){let ve=ie("judge");ve.style.setProperty("--c",os[H]||"#fff"),ve.innerHTML=`<strong>${w}</strong><small>${fe}</small>`,b(ve,"on"),y=ue},touch(H,w,fe){fe.skill==="A"&&document.body.classList.remove("guide"),N(),B(fe.skill+fe.grade),v=H.pts,b(ie("pts"),"hit");let ue=fe.skill==="A"?fi[fe.shot].name:{E:"Alzata",D:"Difesa"}[fe.skill],ve=fe.clean?"pulita":fe.grade==="#"?"perfetta":fe.grade==="+"?fe.early?"in anticipo":"in ritardo":fe.early?"troppo presto":"troppo tardi",Ae=w.zoneOn?"In trance":w.tags.at(-1);$.say(fe.grade,Ae&&!w.zoneOn?Ae:`${ue} ${fe.grade}`,`+${_i(w.pts)}${fe.kmh?` \xB7 ${fe.kmh} km/h`:""}${w.same&&!Ae?" \xB7 colpo gi\xE0 letto":fe.grade==="#"?fe.clean?" \xB7 palla pulita":"":` \xB7 ${ve}`}`,Ae?1.6:1.1),g={t:0,x:parseFloat($.x||innerWidth/2),y:parseFloat($.y||innerHeight/2),c:os[fe.grade],g:fe.grade==="#"?1:.4},w.zoneOn&&(ie("zt").textContent="In trance",b(ie("zt"),"on")),document.body.classList.toggle("zone",!!H.zone),sn[H.cat].goals.forEach((_e,Oe)=>{!G[Oe]&&_e.v(H)>=_e.n&&!_e.t.includes("%")&&(G[Oe]=!0,ie("toast").innerHTML=`<b>Obiettivo centrato</b> ${_e.t}`,b(ie("toast"),"on"))})},point(H,w){N(),v=H.pts,b(ie("pts"),"hit"),$.say("#","Punto!",w.back?`+${_i(w.pts)} \xB7 pallone recuperato`:H.balls<3?`+${_i(w.pts)} \xB7 ${w.left===1?"ancora uno":"ancora "+w.left} e recuperi un pallone`:`+${_i(w.pts)}`,1.9)},tape(){$.say("-","Nastro!","la palla rallenta",.9)},miss(H){$.say("=",H,"")},ground(H){N(),document.body.classList.remove("zone");let w=H.code.at(-1);B(w),$.say("=",ie("judge").querySelector("strong")?.textContent||"Palla a terra",H.balls?`Palla a terra \xB7 ${H.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(H,w){document.body.className="visit"+(ls?" tch":""),ie("spots").innerHTML=H.map((fe,ue)=>`<button data-i="${ue}">${fe}</button>`).join("")+'<button id="vout">Esci</button>',ie("vout").onclick=i,ie("spots").querySelectorAll("[data-i]").forEach(fe=>fe.onclick=()=>{w(+fe.dataset.i),fe.blur()}),ie("vhelp").textContent=ls?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",ie("vname").textContent=cs.find(fe=>fe.id===n.place)?.name||""},at(H,w){$.x=H,$.y=w},marker:E,stick(H,w){let fe=ie("stick");if(fe.style.opacity=H?1:0,!H)return;fe.style.transform=`translate(${H[0]}px,${H[1]}px)`;let ue=w[0]-H[0],ve=w[1]-H[1],Ae=Math.max(1,Math.hypot(ue,ve)/44);fe.firstElementChild.style.transform=`translate(${ue/Ae}px,${ve/Ae}px)`},end(H,w){K(H,w)},panel:()=>!ie("sfida").hidden,hold(H){ee=H,ie("attesa").textContent=H,ie("attesa").hidden=!H},note(H){ie("toast").textContent=H,b(ie("toast"),"on")},score(H){let w=H.seat,fe=1-w;[[w,"sa"],[fe,"sb"]].forEach(([ue,ve])=>{let Ae=ie(ve),_e=Ae.children[1];Ae.classList.toggle("bt",H.serve===ue),_e.textContent!==String(H.score[ue])&&(_e.textContent=H.score[ue],b(_e,"hit"))}),ie("sn").textContent=Z[0],ie("so").textContent=Z[1],ie("vsb").setAttribute("aria-label",`${Z[0]} ${H.score[w]}, ${Z[1]} ${H.score[fe]}`)},tap(H,w){document.body.classList.remove("guide"),ie("rally").textContent=H.rally;let fe=w.skill==="A"?fi[w.shot].name:{E:"Alzata",D:"Difesa"}[w.skill],ue=w.grade==="#"?w.clean?"pulita":"perfetta":w.grade==="+"?w.early?"in anticipo":"in ritardo":w.early?"troppo presto":"troppo tardi";$.say(w.grade,`${fe} ${w.grade}`,(w.kmh?`${w.kmh} km/h \xB7 `:"")+ue,1),g={t:0,x:parseFloat($.x||innerWidth/2),y:parseFloat($.y||innerHeight/2),c:os[w.grade],g:w.grade==="#"?1:.4}},duel(H){let w=ie("sfida");if(!H){w.hidden=!0;return}w.hidden=!1,w.dataset.st=H.dead?"no":H.guest?"arriva":"scegli",ie("dt").textContent=H.dead?"Niente sfida":H.guest?"Sei stato sfidato":"Sfida un amico",ie("dn").textContent=H.dead||(H.guest?"Cerco la sfida\u2026":""),ie("dnome").value=n.nome||"",ie("dok").disabled=!1,ie("dok").textContent=H.guest?"Accetta la sfida":"Crea l'invito",H.guest&&!H.dead&&(ie("dok").disabled=!0,c.open(H)),ne()},duelNote(H){ie("dn").textContent=H},duelRoom(H,w,fe){Z=w;let ue=ie("sfida");if(ue.hidden)return;let ve=H.on[1-H.seat],Ae=ue.dataset.st,_e=H.cfg;fe?(ve?ie("dn").textContent=Ae==="pronto"?`Aspetto ${w[1]}\u2026`:`${w[1]} ti aspetta in campo: ${te(_e)}`:ie("dn").textContent=`${w[1]} si \xE8 allontanato un momento: appena torna si comincia`,Ae==="arriva"&&(ie("dok").disabled=!1),ie("dv").textContent=""):Ae==="attesa"&&(ie("dn").textContent=ve?`${w[1]} \xE8 arrivato, appena accetta si comincia`:"Manda il link al tuo avversario. Quando accetta si comincia da soli.")},endVs(H){document.body.className="end vsend",J=H;let w=H.score[H.seat]>H.score[1-H.seat];Z=H.names,ie("ehead").textContent=H.resa?`${H.names[1]} ha lasciato il campo`:w?"Hai vinto":`Ha vinto ${H.names[1]}`,ie("ehead").className=w?"promo":"",ie("evote").textContent=`${H.score[H.seat]}-${H.score[1-H.seat]}`,ie("ecat").textContent=te(H.cfg),ie("epts").innerHTML=`Scambio pi\xF9 lungo <b>${H.best}</b>`,ie("erally").textContent=ie("etop").textContent="";for(let fe of["ecode","egoals"])ie(fe).innerHTML="";ie("ecard").hidden=ie("share").hidden=!0,ie("again").textContent="Rivincita",ie("again").disabled=!1,ie("tomenu").textContent="Esci",ie("enext").textContent="",re()},hisStats(H){J&&(J.his=H,re())},rematch(H,w){let fe=!H||!H.on[1-H.seat];ie("enext").textContent=fe?`${w[1]} \xE8 uscito`:H.ready[1-H.seat]?`${w[1]} vuole la rivincita`:H.ready[H.seat]?`Aspetto ${w[1]}\u2026`:"",fe?ie("again").disabled=!0:H.ready[H.seat]||(ie("again").disabled=!1,ie("again").textContent="Rivincita")},ready(){ie("go").disabled=!1,ie("go").textContent="Scendi in campo",$.intro()},fail(H){qt(),ie("go").textContent=H},menu(H){document.body.className="menu",ie("resume").hidden=!H,ie("go").classList.toggle("ghost",H),ie("go").textContent=H?"Ricomincia":"Scendi in campo",D(),H||De()}},Y=null;ie("elogo").innerHTML=`<svg viewBox="${Gn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${Gn.word}"/><path fill="#3dffa0" d="${Gn.mark+Gn.ball}"/></svg>`;function K(H,w){let fe=jg(H);Y={r:H,R:fe},J=null,ie("share").hidden=!1,ie("again").disabled=!1,ie("again").textContent="Ancora",ie("tomenu").textContent="Menu",document.body.className="end";let ue=n.bestRally-H.bestRally,ve=sn[H.cat].goals.map((_e,Oe)=>({g:_e,i:Oe,ok:n.goals[H.cat][Oe],v:_e.v(H)})),Ae=ve.filter(_e=>!_e.ok).sort((_e,Oe)=>Oe.v/Oe.g.n-_e.v/_e.g.n)[0];ie("ehead").innerHTML=w.promo?`Promosso in ${w.promo}`:Yp(fe.vote),ie("ehead").className=w.promo?"promo":"",ie("evote").textContent=String(fe.vote).replace(".",","),ie("ecat").textContent=[sn[H.cat].name,Q(H)].filter(Boolean).join(" \xB7 "),ie("epts").innerHTML=`<b>${_i(H.pts)}</b> punti${w.record?" <em>record</em>":""}`,ie("erally").innerHTML=`<b>${H.bestRally}</b> tocchi di fila${w.rallyRecord?" <em>record</em>":""}`,ie("etop").innerHTML=`<b>${H.top}</b> km/h`,ie("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+fe.rows.map(_e=>`<tr><th>${_e.name}</th><td>${_e.n}</td><td class="g">${_e.h}</td><td>${_e.err}</td><td>${_e.pos}</td><td>${_e.eff}</td></tr>`).join(""),ie("ecode").innerHTML=H.code.slice(-36).map(_e=>`<b class="${Kg[_e[1]]}">${_e}</b>`).join(""),ie("egoals").innerHTML=ve.map(_e=>`<li class="${_e.ok?"ok":""}"><span>${_e.g.t}</span><i>${_e.ok?"fatto":`${_i(Math.min(_e.v,_e.g.n))} su ${_i(_e.g.n)}`}</i></li>`).join(""),ie("enext").textContent=w.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":w.stars.length?`${fi[w.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:ue>0&&ue<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${ue===1?"un tocco":ue+" tocchi"}.`:Ae?`Per salire di categoria manca: ${Ae.g.t}.`:"",ie("ecard").hidden=!0,ie("share").textContent="Condividi il tabellino"}let Q=H=>[H.mode?go[H.mode].name:"",H.place!=="palestra"?cs.find(w=>w.id===H.place)?.name:""].filter(Boolean).join(" \xB7 "),pe=()=>{let{r:H,R:w}=Y;return`${jx} ${sn[H.cat].name}${Q(H)?", "+Q(H):""}, voto ${String(w.vote).replace(".",",")}
${_i(H.pts)} punti, scambio di ${H.bestRally} tocchi
${H.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${$p}/`};function se(){let{r:H,R:w}=Y,fe=document.createElement("canvas");fe.width=1080,fe.height=1350;let ue=fe.getContext("2d"),ve="italic 900 ",Ae='"Sofia Extra",sans-serif',_e='"Sofia Text",sans-serif',Oe=ue.createLinearGradient(0,0,500,1350);Oe.addColorStop(0,"#23184f"),Oe.addColorStop(.45,"#0d0c18"),Oe.addColorStop(1,"#07080c"),ue.fillStyle=Oe,ue.fillRect(0,0,1080,1350);let Mt=ue.createRadialGradient(860,240,0,860,240,560);Mt.addColorStop(0,"#6d4cff88"),Mt.addColorStop(1,"#6d4cff00"),ue.fillStyle=Mt,ue.fillRect(0,0,1080,900);let yt=(Bt,Ut,bt,on,nr="#fff",Ia="left")=>{ue.font=on,ue.fillStyle=nr,ue.textAlign=Ia,ue.fillText(Bt,Ut,bt)};ue.save(),ue.translate(66,62),ue.scale(.352,.352),ue.translate(-Gn.box[0],-Gn.box[1]),ue.fillStyle="#fff",ue.fill(new Path2D(Gn.word),"evenodd"),ue.fillStyle="#3dffa0",ue.fill(new Path2D(Gn.mark+Gn.ball)),ue.restore(),yt(sn[H.cat].name,1008,398,"700 42px "+_e,"#b9a8ff","right"),yt(String(w.vote).replace(".",","),1008,250,ve+"270px "+Ae,"#3dffa0","right"),yt(Yp(w.vote),1008,340,"700 42px "+_e,"#fff","right"),yt(_i(H.pts),72,520,ve+"190px "+Ae),yt(`punti \xB7 scambio di ${H.bestRally} tocchi \xB7 ${H.top} km/h`,76,578,"700 42px "+_e,"#d9d6ea"),Q(H)&&yt(Q(H),76,630,"700 36px "+_e,"#b9a8ff");let tn=690;["Tot","#","Err","Pos%","Eff%"].forEach((Bt,Ut)=>yt(Bt,482+Ut*127,tn,"700 36px "+_e,"#a9a4c4","right"));for(let Bt of w.rows)tn+=86,ue.fillStyle="#ffffff14",ue.fillRect(72,tn-62,936,74),yt(Bt.name,92,tn-10,"700 46px "+_e),[Bt.n,Bt.h,Bt.err,Bt.pos,Bt.eff].forEach((Ut,bt)=>yt(String(Ut),482+bt*127,tn-8,ve+"60px "+Ae,bt===1?"#3dffa0":"#fff","right"));return tn=1040,H.code.slice(-24).forEach((Bt,Ut)=>yt(Bt,72+Ut%12*79,tn+Math.floor(Ut/12)*78,ve+"58px "+Ae,os[Bt[1]])),yt("La prossima \xE8 tua?",72,1242,ve+"84px "+Ae),yt($p,76,1300,"700 38px "+_e,"#b9a8ff"),fe}ie("share").onclick=async()=>{let H=se(),w=await new Promise(ve=>H.toBlob(ve,"image/png")),fe=new File([w],"tabellino.png",{type:"image/png"});if(ls&&navigator.canShare?.({files:[fe]}))try{await navigator.share({files:[fe],text:pe()});return}catch(ve){if(ve.name==="AbortError")return}let ue=!1;try{await navigator.clipboard.writeText(pe()),ue=!0}catch{}ie("ecard").src=H.toDataURL("image/png"),ie("ecard").hidden=!1,ie("share").textContent=ue?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",ie("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ie("again").onclick=()=>{if(!J){e();return}ie("again").disabled=!0,ie("again").textContent="Aspetto\u2026",c.again()},ie("tomenu").onclick=()=>{J?(J=null,c.leave()):$.menu(!1)};let S=n.sel,A=!1,F=null;function k(){let H=sn[S],w=S<=n.cat;ie("cgoals").innerHTML=H.goals.map((fe,ue)=>`<li class="${n.goals[S][ue]?"ok":""}">${fe.t}</li>`).join(""),ie("cnote").textContent=w?S===n.cat?S<sn.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${sn[S+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${sn[S-1].name}.`}function D(){S=n.sel,ie("cats").innerHTML=sn.map((ue,ve)=>`<button data-c="${ve}" aria-pressed="${ve===S}" class="${ve>n.cat?"lk":ve<n.cat?"dn":""}">${ue.name}</button>`).join(""),k(),ie("cats").querySelectorAll("button").forEach(ue=>ue.onclick=()=>{S=+ue.dataset.c,S<=n.cat&&(n.sel=S,s()),ie("cats").querySelectorAll("button").forEach(ve=>ve.setAttribute("aria-pressed",ve===ue)),k()});let H=ie("cats").querySelector("[aria-pressed=true]");H&&(ie("cats").scrollLeft=H.offsetLeft-ie("cats").clientWidth/2+H.offsetWidth/2),ie("tour").hidden=!ev.includes(n.place);let w={sc:n.place,bl:n.ball},fe=(ue,ve)=>`<button class="card ${ve}${w[ve]===ue.id&&ue.on?" on":""}" ${ue.on?`data-id="${ue.id}" aria-pressed="${w[ve]===ue.id}"`:"disabled"}>${ue.img?`<img src="${ue.img}" alt="" loading="lazy">`:ve==="sc"?Zx(ue.beach):`<span class="ph">${Qg}</span>`}<div><b>${ue.name}</b><small>${ue.sub}${ue.tag?`<br>${ue.tag}`:""}</small></div>${ue.on?"":"<em>In arrivo</em>"}</button>`;ie("scenes").innerHTML=cs.map(ue=>fe(ue,"sc")).join(""),ie("balls").innerHTML=tv.map(ue=>fe(ue,"bl")).join(""),ie("modes").innerHTML=go.map((ue,ve)=>`<button data-id="${ve}" aria-pressed="${n.mode===ve}"><b>${ue.name}${ue.k>1?` <i>punti \xD7${String(ue.k).replace(".",",")}</i>`:""}</b><small>${ue.sub}</small></button>`).join("");for(let[ue,ve]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Ae=[...ie(ue).querySelectorAll("[data-id]")],_e=Oe=>Ae.forEach(Mt=>{Mt.setAttribute("aria-pressed",Mt===Oe),ve!=="mode"&&Mt.classList.toggle("on",Mt===Oe)});Ae.forEach(Oe=>Oe.onclick=async()=>{if(A){F=Oe;return}if(Oe.getAttribute("aria-pressed")==="true")return;A=!0;let Mt=Ae.find(on=>on.getAttribute("aria-pressed")==="true"),yt=ie("go"),tn=ie("veil");_e(Oe),ie("resume").hidden||(ie("resume").hidden=!0,yt.classList.remove("ghost"),yt.textContent="Scendi in campo");let Bt=yt.textContent,Ut=setTimeout(()=>{yt.disabled=!0,yt.textContent=ve==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",Oe.classList.add("ld")},350);ve==="place"?(tn.classList.add("on"),await new Promise(on=>setTimeout(on,170))):await new Promise(on=>setTimeout(on,0));let bt=!0;try{await o(ve,ve==="mode"?+Oe.dataset.id:Oe.dataset.id)}catch{bt=!1}if(clearTimeout(Ut),Oe.classList.remove("ld"),yt.disabled=!1,yt.textContent=bt?Bt:"Non si carica, riprova",bt||_e(Mt),ie("tour").hidden=!ev.includes(n.place),requestAnimationFrame(()=>tn.classList.remove("on")),A=!1,F){let on=F;F=null,on.click()}})}ie("shots").innerHTML=Object.entries(fi).map(([ue,ve])=>{let Ae=n.shots[ue]||0,_e=au(Ae),Oe=Yg[Math.min(2,_e)],Mt=_e>=3?1:Ae/Oe;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Yx[ue]}"/></svg><div><b>${ve.name}</b><small>${ls?ve.how:ve.key}</small><span class="st" style="--p:${Mt}">${_e>=3?`${Ae} #, padronanza completa`:`${Ae} su ${Oe} #`}<i>${"\u2605".repeat(_e)}${"\u2606".repeat(3-_e)}</i></span></div></div>`}).join(""),ie("tot").innerHTML=n.runs?`Record <b>${_i(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${_i(n.total)}</b>`:""}ie("tour").onclick=async()=>{if(A)return;A=!0;let H=ie("tour"),w=H.textContent;H.disabled=!0,H.textContent="Apro le porte\u2026",await new Promise(fe=>setTimeout(fe,30));try{qt(),await l()}catch(fe){console.error(fe),H.textContent="Non si carica, riprova",H.disabled=!1,A=!1;return}H.textContent=w,H.disabled=!1,A=!1},ie("go").onclick=e,ie("resume").onclick=t,ie("esc").onclick=i,ie("vol").value=n.vol,ie("vol").oninput=H=>r(+H.target.value);for(let[H,w]of Object.entries(a))ie(H).onclick=fe=>{fe.currentTarget.textContent=w()};let[O,R]=Gn.c;ie("logo").innerHTML=`<svg viewBox="${Gn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Gn.word}"/><g clip-path="url(#lc)"><path d="${Gn.cut}"/></g><path d="${Gn.leg}"/></g><path class="x" d="${Gn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Gn.ball}"/></svg>`;let L=ie("logo"),_=L.querySelector(".w"),P=L.querySelector("rect"),I=_.children[1],W=_.children[2],V=L.querySelector(".x"),q=L.querySelector("circle"),oe=L.querySelector(".b"),he=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[O,R]],me=.72,le=H=>{let w=ss(H,0,.99999)*(he.length-1),fe=Math.floor(w),ue=w-fe,ve=Ae=>he[ss(Ae,0,he.length-1)];return[0,1].map(Ae=>{let _e=ve(fe-1)[Ae],Oe=ve(fe)[Ae],Mt=ve(fe+1)[Ae],yt=ve(fe+2)[Ae];return .5*(2*Oe+(Mt-_e)*ue+(2*_e-5*Oe+4*Mt-yt)*ue*ue+(3*Oe-_e-3*Mt+yt)*ue*ue*ue)})};function Se(H){let w=H<me,fe=ss(H/me,0,1),ue=1/(1+11*(1-fe)),ve=((ue-1/12)/(11/12))**.62,[Ae,_e]=w?le(ve):[O,R],Oe=H-me,Mt=(on,nr)=>w?0:Math.exp(-Oe*nr)*Math.sin(Oe*on),yt=58*Mt(19,5.6),tn=w?0:.15*Math.exp(-Oe*7)*Math.cos(Oe*19),Bt=Mt(23,6.5);oe.setAttribute("transform",`translate(${Ae+.31*yt} ${_e+.95*yt}) rotate(70) scale(${ue*(1-tn)} ${ue*(1+tn*.7)}) rotate(${-70+(w?-560*(1-ve):0)}) translate(${-O} ${-R})`),q.setAttribute("transform",`translate(${Ae} ${_e}) scale(${ue})`),q.style.display=w?"":"none",W.style.display=w?"":"none",P.setAttribute("x",w?Ae:1600),I.style.display=w?"":"none",_.setAttribute("transform",`translate(${22*Bt} ${15*Bt})`);let Ut=ss(Oe/.13,0,1),bt=(1-Ut)**2;return V.style.opacity=w?0:Math.min(1,Ut*4),V.setAttribute("transform",`translate(${70*bt+.31*yt*.35} ${-250*bt+.95*yt*.35})`),H<me+1.15}let we=matchMedia("(prefers-reduced-motion: reduce)").matches,Me=0;function De(H=.26){let w=++Me;return new Promise(fe=>{if(we){Se(9),fe();return}let ue=-H,ve=0;Se(0);let Ae=_e=>{if(w!==Me){fe();return}ue+=ve?Math.min(1/30,(_e-ve)/1e3):0,ve=_e,Se(Math.max(0,ue))?requestAnimationFrame(Ae):(Se(9),fe())};requestAnimationFrame(Ae)})}let Ye=ie("intro"),Qe=Ye.firstElementChild,Te=L.firstElementChild,Ue=!0,nt=ie("av");Se(0),Te.style.opacity=0,Qe.append(Te),$.busy=!1;let Wt=()=>new Promise(requestAnimationFrame),Bn=H=>new Promise(w=>setTimeout(w,H));function qt(){Ue&&(Ue=!1,$.busy=!1,Me++,Se(9),Te.style.opacity="",L.append(Te),Ye.remove())}$.intro=async()=>{let H=0,w=performance.now(),fe=w;for(;H<4&&w-fe<4e3;){let _e=await Wt();H=_e-w<70?H+1:0,w=_e}let ue=performance.now()-(window.avvioT||0);if(await Bn(we?0:Math.max(620,1500-ue)),!Ue||(Ye.classList.add("on","via"),await Bn(we?0:430),!Ue)||(Te.style.opacity="",nt?.remove(),$.busy=!0,await De(.05),!Ue)||(await Bn(we?500:380),!Ue))return;let ve=Qe.getBoundingClientRect(),Ae=L.getBoundingClientRect();Ye.classList.add("up"),we||await Qe.animate([{transform:"none"},{transform:`translate(${Ae.left-ve.left}px,${Ae.top-ve.top}px) scale(${Ae.width/ve.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),qt()};for(let H of["pointerdown","keydown"])addEventListener(H,w=>{Ue&&Ye.classList.contains("on")&&(w.stopImmediatePropagation(),w.preventDefault(),qt())},!0);let xn=0;ie("logo").addEventListener("pointerdown",()=>{xn=setTimeout(()=>{n.cat=sn.length-1,s(),D()},3e3)});for(let H of["pointerup","pointerleave","pointercancel"])ie("logo").addEventListener(H,()=>clearTimeout(xn));return $.logoAt=Se,D(),$}async function iv(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},f=async g=>{let y=[],x=[],M=+location.hash.split("=")[1]||6;for(let C=0;C<(M<6?1:4);C++)for(let T of C&1?[1,0]:[0,1]){n.relief(T),d(g);for(let E=0;E<M;E++)(T?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],p=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await f(n.playStep);n.stop(),await n.visit(g);let M=await f(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=p()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(M[0]).padStart(8)+m(M[1]).padStart(10)),l.textContent=p()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var rv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),Jx=rv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",Kx="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Zp=rv||location.hostname==="sites.smartlabdesign.it",av=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>Kx[n%32]).join(""),sv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,ov=n=>location.href.split("#")[0]+"#sfida-"+n;function lv(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),f())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(f,Math.min(4e3,400*2**a++))};function f(){let m=i=new WebSocket(`${Jx}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let p;try{p=JSON.parse(v.data)}catch{return}if(l=performance.now(),p.k==="q")h.tx({k:"e",t:p.t});else if(p.k==="e"){let g=(performance.now()-p.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else p.k==="no"&&(r=!0),t(p)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),f(),h}var Qx=n=>document.getElementById(n),Ke=(n=0,e=0,t=0)=>new U(n,e,t),tr=9.81,$l=1.78,e_=1.66,Hn=7.5,zn=new jh({antialias:!0,powerPreference:"high-performance"});zn.outputColorSpace=ln;zn.toneMapping=Lh;zn.toneMappingExposure=1.05;zn.shadowMap.enabled=!0;zn.shadowMap.type=xh;document.body.prepend(zn.domElement);var Dt=new da;Dt.background=new ke("#3a4048");Dt.fog=new tl("#a9a59c",20,90);var Kt=new bn(70,1,.03,160);Kt.position.set(0,e_,0);Kt.rotation.order="YXZ";Dt.add(Kt);var Ji=!0,Ve=wg(zn,Dt,Kt),Ao=()=>Ve.resize(Ji),Ki=n=>Ve.render(n);addEventListener("resize",Ao);Ao();var Su=n=>(n.layers.enable(1),Dt.add(n),n);function tc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new nl(r);return i&&(a.colorSpace=ln),a.anisotropy=8,a}var cv=7,Wr=()=>(cv=cv*16807%2147483647)/2147483647;{let n=new da;n.background=new ke("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new Ze(new Jt(a,s),new hi({color:new ke(l).multiplyScalar(o),side:zt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Dt.environment=new es(zn).fromScene(n,.03).texture,Dt.environmentIntensity=.62}Su(new ml("#dfe8ff","#6b4a30",.75));var mi=new Xa("#fff3e2",2.3);mi.position.set(-3.5,9,-1);mi.target.position.set(0,0,-3.6);mi.castShadow=!0;mi.shadow.mapSize.set(2048,2048);mi.shadow.bias=-4e-4;mi.shadow.normalBias=.02;Object.assign(mi.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});mi.shadow.radius=4;Su(mi);Dt.add(mi.target);var vu=new Xa("#ffdcae",1.5);vu.position.set(-9,8,-10);Su(vu);var nc=new Xa("#fff4e6",1.25);nc.position.set(2,4,6);nc.target.position.set(0,1,-6);Su(nc);Dt.add(nc.target);var wu=new Mn;Dt.add(wu);var Zl=Eg(wu,tc,Wr),Zr=Ig(Dt,tc),ni=Ag(Dt,tc),Qt=Ug(Dt,Zr.pano),vo={},ou={};function Iv(n){for(let a in vo)a!=="palestra"&&a!==n&&(ou[a].dispose(),delete vo[a],delete ou[a]);if(vo[n])return vo[n];let e=[];Dt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Dt;)s=s.parent;s!==wu&&s!==Zr.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new Hs(256,{type:Yn}),i=new Gs(.1,120,t);i.position.set(0,1.7,-3.5),Dt.add(i),i.update(zn,Dt),Dt.remove(i);let r=new es(zn);ou[n]=r.fromCubemap(t.texture),vo[n]=ou[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return vo[n]}var gr="palestra";async function Eo(n){Qt.free(n);let e=Pg[n]?n:null,t=e?await Zr.load(e,zn):null;gr=e||"palestra",wu.visible=!e,Zr.group.visible=!!e,Ve.place(t),ni.black=e==="fiume",mi.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),mi.color.set(e==="arena"?"#fff1dc":e?"#fff8ee":"#fff3e2"),mi.intensity=e?1.75:2.3,vu.intensity=e?1.15:1.5,vu.color.set(e==="arena"?"#8ea8ff":e?"#fff0dc":"#ffdcae"),nc.intensity=e?.95:1.25,Dt.environment=Iv(gr),Dt.environmentIntensity=e?1.1:1.25;{let i=t?.box;Rt.space=i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null}}Dt.environment=Iv("palestra");Dt.environmentIntensity=1.25;var Dv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},It=.105,Ee=new Ze(new Li(It,24,16),new St({color:"#e8a623",roughness:.46})),pu=null;async function Jl(n="v200w"){if(n===pu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=33`).then(f=>{if(!f.ok)throw new Error("pallone");return f.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(f,m)=>new m(e.slice(r+i[f][0],r+i[f][0]+i[f][1])),s=async(f,m)=>{let v=new rn(await createImageBitmap(new Blob([a(f,Uint8Array)],{type:"image/webp"})));return _a(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=ln),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new pt;h.setAttribute("position",new et(a("pos",Float32Array),3)),h.setAttribute("normal",new et(a("nor",Float32Array),3)),h.setAttribute("uv",new et(a("uv",Float32Array),2)),h.setIndex(new et(a("idx",Uint16Array),1));let u=pu&&[Ee.geometry,Ee.material];pu=n,Ee.geometry=h,Ee.material=Dv(new St({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new ye(1.5,-1.5):new ye(1,-1),roughness:1,envMapIntensity:1}));let d=new pt;d.setAttribute("position",new et(a("gp",Float32Array),3)),d.setAttribute("color",new et(a("gc",Float32Array),3)),d.setIndex(new et(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let f of yu)f.geometry=d,f.material.map=null,f.material.color.set("#fff"),f.material.vertexColors=!0,f.material.roughness=.6,f.material.needsUpdate=!0;if(u){u[0].dispose();for(let f of["map","normalMap","roughnessMap"])u[1][f]?.dispose();u[1].dispose()}}Ee.castShadow=!0;Dt.add(Ee);var yr={v:0,dir:Ke(0,0,1)},hv=new Le,Jp=new Le,uv=new ot;Ee.matrixAutoUpdate=!1;function Uv(){if(Ee.updateMatrix(),yr.v>.004){uv.setFromUnitVectors(Ke(0,0,1),yr.dir);let n=yr.v;Jp.makeRotationFromQuaternion(uv),hv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Jp).multiply(Jp.clone().invert());let e=Ee.position.clone();Ee.matrix.setPosition(0,0,0).premultiply(hv).setPosition(e.x,e.y,e.z)}}var t_=new Li(It,22,14),yu=Array.from({length:16},(n,e)=>{let t=new Ze(t_,Ee.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Dt.add(t),t}),fu=Ke();function n_(n){let e=Ji&&n>9.5&&Re==="play"&&Ct<=0&&li<=0;yu.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/yu.length;t.position.copy(Ee.position).addScaledVector(fu,-r*Math.min(.046-.016*jr,tt)),t.quaternion.copy(Ee.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*jr)*Math.min(1,(n-9.5)/3)})}var Kl=new Ze(new Jt(.5,.5),new hi({map:tc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Kl.rotation.x=-Math.PI/2;Dt.add(Kl);var ms=new Mn;ms.position.set(0,0,-Hn);Dt.add(ms);var _t=null,ut=null,gs=new Mn;gs.rotation.y=Math.PI;Dt.add(gs);async function i_(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new qa,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=33").then(dc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=ln,l.anisotropy=8;_t=new Cl(ms,t,$l),ms.updateMatrixWorld(!0),ut=new Cl(gs,t,$l,{lu:fs,lf:xu,half:.18}),gs.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new St({map:r,roughness:.62}),"skin"),s(new St({map:a,roughness:.82,side:zt}),"cloth"),s(new St({map:a,roughness:.76,side:zt}),"cloth"),new St({color:"#ecebe6",roughness:.5}),new St({color:"#131c3c",roughness:.9})];o.forEach(Dv),t.groups.forEach((l,c)=>{let h=new pt,u=l.count,d=(C,T)=>new et(new Float32Array(i,l[C],u*T),T);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new et(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new et(new Uint32Array(i,l.idx,l.ni),1));let f=new Dr(h,o[c]);f.bind(_t.skeleton,new Le),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,_t.root.add(f);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,p=v?l.ni:u,g=[],y=C=>{let T=m[C*4];return T>=3&&T<=13};for(let C=0;C<p;C+=3){let T=v?v[C]:C,E=v?v[C+1]:C+1,b=v?v[C+2]:C+2;!y(T)&&!y(E)&&!y(b)&&g.push(T,E,b)}let x=h.clone();x.setIndex(g);let M=new Dr(x,o[c]);M.bind(ut.skeleton,new Le),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,ut.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var Tu=new Mn;Dt.add(Tu);var dv=Ke(0,1,0),r_=Ke(1,0,0),fs=.296,xu=.258,lu=new ot,Co=[];function a_(n){let i=.636-(fs+xu),r=s=>s>=.636?s-i:s>=.334?fs+(s-.334)*xu/(.636-.334):s*fs/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function s_(){let n=a_(await mg(new URL("./arm/",location.href).href)),e=tc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Wr()*i,o=r*(.25+Wr()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+Wr()*.7})`,t.lineWidth=1+Wr()*3.2;let c=l*2.1-26,h=50+Wr()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Wr()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Wr()*i,Wr()*r,1,3)},!0);for(let t of[-1,1]){let i=new Un,r=new Un,a=new Un;i.add(r),r.position.y=fs,r.add(a),a.position.y=xu;let s={vmA:{value:new ye},vmP:{value:new U(1,.5,1)},vmR:{value:new We},vmE:{value:Ke()},vmS:{value:Ke()},vmC:{value:.72}},o=Ve.viewmodel(yg(n),s),l=new Dr(vg(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Tu.add(l),l.add(i);let c=gg(a),h=xg(n,t,i,r,a,l,c),u=o_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new ye(y,g)),f=new Ga(d,48),m=f.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),C=Math.atan2(M,y),T=1+.03*Math.sin(5*C+x*38)*At(x,-.03,.12)+.018*Math.sin(9*C-x*60)*At(x,-.02,.1);m.setXYZ(g,y*T,x,M*T*.96)}f.computeVertexNormals();let v=Ve.viewmodel(new St({map:e,roughness:.82,side:zt}),s,!0),p=new Ze(f,v);p.layers.enable(1),p.frustumCulled=!1,p.castShadow=!0,i.add(p),Co.push({sign:t,meshes:[l,p],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:Ke(),elbow:Ke(),wrist:Ke(),tip:Ke()})}Ve.rig=Co}function At(n,e,t){return Gt.smoothstep(n,e,t)}function o_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Un,s=[0,1,2].map(()=>new Un);a.position.y=fs,e.add(a);for(let p of s)t.add(p);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(p=>p.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,f=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let p=0;p<u.count;p++){let g=u.getY(p);if(g>=m[3]){for(let b=0;b<4;b++)d.getComponent(p,b)===1&&d.setComponent(p,b,r+3);continue}let y=(g-fs)/.085,x=At(-y,0,1),M=At(y,0,1),C=0;for(;C<2&&g>m[C+1];)C++;let T=At(g,m[C],m[C+1]),E=[[0,x],[r,1-x-M],[v[C],M*(1-T)],[v[C+1],M*T]];d.setXYZW(p,...E.map(b=>b[0])),f.setXYZW(p,...E.map(b=>b[1]))}return n.bind(new sr(l,c),new Le),{mid:a,tw:s}}var ic=new Ze(new Li(.115,20,14),new hi({colorWrite:!1,depthWrite:!1}));ic.castShadow=!0;ic.scale.set(.85,1.15,1);Dt.add(ic);var Wl=0,ji=Ke(),Qn=n=>n.set(-n.x,n.y,-n.z);function l_(n,e){let t=new wn().setFromQuaternion(n.W[2],"YXZ");return Qn(e.set(0,(.094-.034*Wl)*$l,(.07+.034*Wl)*$l).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var hs=Ke(),yo=Ke(),xo=Ke(),cu=Ke(),pv=Ke(),zl=Ke(),wa=Ke(),Gr=Ke(),Bl=new ot,fv=new ot,mv=new Le,Kp=new ot,hu=new ot,c_=Ke();function h_(){let n=ut.side.L.arm,e=ut.side.R.arm;for(let t of Co){let i=t.sign<0?n:e;xo.copy(i.shoulder),hs.copy(i.elbow),yo.copy(i.wrist),i.jolt&&(hs.y+=i.jolt*.55,yo.y+=i.jolt),Qn(xo),Qn(hs),Qn(yo),xo.y+=Kn,hs.y+=Kn,yo.y+=Kn,t.shoulder.copy(xo),t.elbow.copy(hs),t.wrist.copy(yo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),Qn(t.tip),t.tip.y+=Kn,wa.copy(i.g),Gr.copy(i.n).negate(),Qn(wa),Qn(Gr),Gr.addScaledVector(wa,-Gr.dot(wa)).normalize(),zl.crossVectors(wa,Gr),Bl.setFromRotationMatrix(mv.makeBasis(zl,wa,Gr)),cu.subVectors(yo,hs).normalize(),pv.subVectors(hs,xo).normalize(),wa.copy(dv).applyQuaternion(Bl),fv.setFromUnitVectors(wa,cu).multiply(Bl),t.arc.update(cu,Bl),Gr.copy(i.h),Qn(Gr);let r=(s,o)=>(zl.crossVectors(Gr,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(mv.makeBasis(zl,s,c_.crossVectors(zl,s))));r(pv,Kp),r(cu,hu),t.clavicle.position.copy(xo),t.clavicle.quaternion.copy(Kp),t.hinge.quaternion.copy(Kp).invert().multiply(hu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),lu.copy(hu).invert().multiply(fv);let a=2*Math.atan2(lu.y,lu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(dv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(hu).invert().multiply(Bl);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(lu.setFromAxisAngle(r_,-o*(c?1:.55))))}}}var Tf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],u_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],qe=Tf,ge=null,Ro=n=>{let e=qe[n].who;do n=(n+1)%6;while(qe[n].who!==e);return n},df=1,pf=0,ql=.07,Re="menu",Ge=0,tt=0,ze=1.5,mn=Ke(),Ht=Ke(),vt=Ke(),fn=!1,Pa=0,Af=0;var Ql=0,ds=0,ci=0,d_=0,Qp=0,ef=0,Ct=0,vn=0,gn=0,Rn=0,Cn=0,li=0,Hl=0,ff=0,Si=0,Ef=0,Xl=0,mf=0,us=9,Cf=Ke(),Rf=Ke(),Yi=null,ei=null,gf=0,$t={act:"set",t:9,id:"h0"},gt={act:"dig",t:9,id:"m0"},wo=()=>ut.mover,$e=Zg();$e.tre??=!0;var Xe=su($e.sel),Ii="drive",Qi="drive",rc=1,Lo=1,jr=0,vf=0,ps=null,vr=null,xr=!1,kt=Ke(0,-tr,0),Lf=()=>Vg(Xe.cat),p_=()=>Gt.lerp(1.3,.72,Lf()),yf=()=>Math.min(1,Xe.rally/45),f_=(n,e)=>e?(n==="set"?.2:.13)*Gt.lerp(1,.78,Math.max(Lf(),yf()*.7))*(1-.38*Math.min(1,Xe.rally/80)):(n==="set"?.078:.058)*p_()*(1-.28*yf()),bi=.415,Po=.5*tr*bi*bi,gv=n=>Math.abs(n)<bi?Po*(1-(n/bi)**2):0,Nv=0,Kn=0,qr=0,en=null,wi=null,Pt=0,vv=(n,e,t)=>Pt?Math.max(n.act==="spike"?gv(n.t):0,e==="spike"&&t<bi?gv(t):0):0,yv=(n,e,t,i)=>{if(!Pt)return n;let r=t==="spike"?At(i,bi+.42,bi+.16)*At(i,bi-.1,bi+.1):0,a=e.act==="spike"?At(e.t,bi-.04,bi+.07)*At(e.t,bi+.42,bi+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Fv=()=>{if(Pt<2||Ee.position.z>ba)return!1;let n=Kt.position,e=(ba-n.z)/(Ee.position.z-n.z);return n.y+(Ee.position.y-n.y)*e<rs},Au=()=>{let n=(ba-mn.z)/vt.z;return n>0&&n<ze?{k:n,h:mn.y+vt.y*n+.5*kt.y*n*n-rs-It}:null},To=(n,e)=>f_(n,e)*(Pt>1&&n==="dig"?1.35:1)*(ge?n==="dig"?ge.hard?.62:1:ge.q:1);function _u(n,e){let t=Au();if(!t||!e&&t.h>=n)return;let i=n-t.h;kt.y-=2*i/(t.k*(ze-t.k)),vt.copy(Ht).sub(mn).divideScalar(ze).addScaledVector(kt,-.5*ze)}function ac(n,e){n.act=e,n.t=0,n.id="c"+ ++gf,(!ge||n===gt)&&g_(n===gt?"me":"him")}var $i=(n,e)=>n+Math.random()*(e-n),Ln=Gt.clamp,m_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Pf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],Eu=Pf[0],Fn={me:[0,0],him:[0,0]},ti=[0,0],mu=9;function g_(n){let[e,t,i]=Eu[n],r=Fn[n];if(!(n==="me"&&mu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=$i(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var La=()=>{let n=Math.max(3,Hn-gn-Cn);_t.faceT=Math.atan2(-Rn-vn,n),ut.faceT=Math.atan2(-vn-Rn,n)};function v_(n){mu+=n;let e=Re==="play"&&qe[Ge].who==="me",t=Re==="play"&&qe[Ge].who==="him",i=1-Math.exp(-n*4.5);if(ti[0]||ti[1]){mu=0;let[r,a,s]=Eu.me,o=Fn.me;o[0]=Ln(o[0]-ti[0]*2.1*n,-r,r),o[1]=Ln(o[1]+ti[1]*2.1*n,a,s)}!e&&(gt.t>(Pt&&gt.act==="spike"?.46:.28)||mu<.1)&&(Rn+=(Fn.me[0]-Rn)*i,Cn+=(Fn.me[1]-Cn)*i),!t&&$t.t>(Pt&&$t.act==="spike"?.46:.28)&&Re==="play"&&(vn+=(Fn.him[0]-vn)*i,gn+=(Fn.him[1]-gn)*i),La()}function uu(n,e,t,i){let[r,a,s]=m_[n];return[e+$i(-r,r)*i,t+$i(a,s)*i]}function zv(n,e,t=1){Ge=n,tt=0,fn=!1,yn=null,en=null;let i=qe[n],r=Math.min(1,Pa/18),a=.7+.3*r;ze=Gt.lerp(i.T,i.min,r)*t,mn.copy(e);let s=ge?.free;ge&&(ge.free=!1),s&&i.act==="dig"&&(ze=1.45);let o=i.act==="dig"&&!s?i.who==="him"?Ii:Qi:null,l=o&&fi[o],c=o==="cut"?i.who==="him"?rc:Lo:0;if(i.who==="me"?(l&&(Cn=Ln(Cn+l.near,-1.6,1.7),Rn=Ln(Rn+c*.62,-2.2,2.2)),[Rn,Cn]=i.act==="dig"?uu("dig",Rn,Cn,a):uu(i.act,...Fn.me,a),Pt&&(i.act==="spike"?(Cn=$i(1.95,2.2),Rn*=.75):i.act==="set"&&(Cn+=.45)),La(),ei={act:i.act,p:ut.predict(i.act,Rn,Cn,It),r:It},Ht.copy(Qn(ei.p.clone())),Pt&&i.act==="spike"&&(Ht.y+=Po)):([vn,gn]=i.act==="dig"?uu("dig",vn,gn,a):uu(i.act,...Fn.him,a),l&&(vn=Ln(vn+(c?c*.95:Ql*.55),-2.4,2.4),gn=Ln(gn+l.near,-1.8,1.8),Ql=0),Pt&&(i.act==="spike"?(gn=$i(1.8,2.1),vn*=.75):i.act==="set"&&(gn+=.45)),La(),Ht.copy(_t.predict(i.act,vn,gn,It)),Yi={act:i.act,p:Ht.clone(),r:It},Ht.z-=Hn,Pt&&i.act==="spike"&&(Ht.y+=Po),wi&&Ht.set(Ln(vn+wi.s*$i(1,1.5),-4.2,4.2),It,Math.min(-8.2,-Hn+gn-$i(.1,.9)))),o&&(ze*=Ln(Math.hypot(Ht.x-mn.x,Ht.z-mn.z)/6.4,.85,1.3)*(i.who==="me"?Gt.lerp(1.12,.84,Lf())*(1-.1*yf()):1)/(l.speed||1)),o&&i.who==="him"&&pf&&(ze=Math.hypot(Ht.x-mn.x,Ht.z-mn.z)/(pf*(l.speed||1))),l?.time&&(ze=l.time*$i(.96,1.06)),ge&&o&&(ze=Math.max(.4,ze)),kt.set(0,-tr,0),l?(kt.y*=1+l.dip,kt.x=c*l.side,Ca=l.spin,Yr.set(-Math.sign(mn.z-Ht.z||1),0,0),c&&Yr.set(Yr.x*.55,-c*Math.sign(mn.z-Ht.z||1),0).normalize()):Yr.set(1,.2,0).normalize(),vt.copy(Ht).sub(mn).divideScalar(ze).addScaledVector(kt,-.5*ze),Pt&&i.act==="dig"&&i.who==="me"&&(_u(.05),Xe.cat>1&&Math.random()<.05)){_u(-.02,!0);let h=Au();h&&(en={k:h.k,kind:"tape",his:!0})}Ef=Si,Si=Math.round(vt.length()*3.6),i.who==="me"&&o&&!l.time&&Yt.rush(ze),!ge&&i.who==="him"&&i.act==="spike"&&(Qi=Gg(sn[Xe.cat].pool),Lo=Math.random()<.5?-1:1),Ne.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&Qi!=="drive"&&Xe.cat<4&&Pt<2?fi[Qi].name:"")}function xv(n){let e=ze-tt+(Ct>0?Ct:0),t=Ge;for(;qe[t].who!==n;)t=(t+1)%6,e+=Gt.lerp(qe[t].T,qe[t].min,Math.min(1,Pa/18));return[qe[t].act,e]}function If(n,e,t){if(n!=="set"){zv((Ge+1)%6,Ee.position.clone(),t),yr.v=n==="spike"?.24:.13,yr.dir.copy(vt).normalize();return}Ct=ql,df=t,Cf.copy(Ee.position),Rf.copy(Ee.position).add(Ke(0,.085,e==="me"?-.045:.045))}function Bv(n,e){return e.copy(mn).addScaledVector(vt,n).addScaledVector(kt,.5*n*n)}function y_(){Pt=$e.mode,ni.mode=Pt,Eu=Pf[Pt?1:0],ut.run=_t.run=Pt>0,wi=en=null,Pa=0,Xe=su($e.sel,Pt,gr),Ne.play(Xe),Fn.me=[0,Pt?-.4:0],Fn.him=[0,Pt?-.4:0],Rn=Cn=0,Re="dead",ci=.45,Ov()}var Zi=Ke();function Ov(){if(ge){E_();return}Ge=5,tt=0,ze=1,Ct=0,fn=!1,[vn,gn]=Fn.him,La(),Yi={act:"set",p:_t.predict("set",vn,gn,It),r:It},Zi.copy(Yi.p),Zi.z-=Hn,_t.mover.cut($t.act,$t.t,"set",1),Ne.cue("")}var x_=.8,yn=null,ec=!1,Ea=0,Aa=0,Df=()=>{if(Re==="play"&&qe[Ge].who==="me"&&qe[Ge].act!=="spike"){Nf(.5);return}ec=!0,Ea=0},Kr=()=>{ec=!1,Ea=0};function Uf(){if(!ec)return;let n=Ea;if(Kr(),qe[Ge].act==="spike"){let e=W_();Nf(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function Nf(n=.65,e="drive",t=1){if(Re!=="play"||fn||yn||Ct>0)return;let i=qe[Ge];if(i.who!=="me")return;let r=tt-ze;if(r<-.45)return;let a=Math.abs(r)<=To(i.act,1);if(Ii=e,rc=t,!a){fn=!0,Ne.miss(r<0?"Troppo presto":"Troppo tardi"),Yt.swing(),vt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),mn.copy(Ee.position),Ff();return}if(r<-.01){yn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}kv(n,r)}function kv(n,e){let t=qe[Ge],i=Math.abs(e),r=To(t.act,0),a=i<=r,s=a?"#":i<=r+(To(t.act,1)-r)*.6?"+":"-",o=O_(),l=fi[Ii];fn=!0,yn=null,d_=a?1:0,ge?(Bf(),ge.q={"#":1,"+":.88,"-":.74}[s]):Pa++,ei={act:t.act,p:Qn(Ee.position.clone()),r:It},ei.p.y-=Kn,ac(gt,t.act),wo().cut(gt.act,0,qe[Ro(Ge)].act,2),wo().off.fill(0,19),t.act!=="spike"&&wo().off.fill(0,9),jl=1,ut.snap=!0,ps=t.act==="spike"?Ii:null,Yt.hit(ps==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Ln(Si/60,.3,1):ps==="tip"?.3:ps==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(wi=Pt&&t.act==="spike"&&a&&(["drive","topspin"].includes(Ii)&&n>=.9&&c||Ii==="cut"&&n>=.6&&c||l.time&&Xe.fast&&["drive","topspin"].includes(Xe.last.at(-2)))?{s:Ii==="cut"?B_():Math.random()<.5?-1:1}:null,ge&&(ge.kill=!!wi,wi=null),If(t.act,"me",t.act==="spike"?(pf=Gt.lerp(8.2,18.2,n)*(a?1:.93),1):Gt.lerp(.84,1.26,n)),Pt&&t.act==="spike"){let d=Au();if(d){let f=Nv=d.h+(a?.12:-.04-.24*Ln((i-r)/(To(t.act,1)-r),0,1));f<-.13&&!wi?en={k:d.k,kind:"net"}:f<0&&!wi?(_u(-.02,!0),en={k:d.k,kind:"tape"}):_u(.03)}}if(t.act==="spike"){let d=l.time?0:n;Mv(l.time?.16:Gt.lerp(.32,1.15,d)*(a?1:.8),"spike",At(d,.22,1)*(a?1:.85))}else t.act==="dig"?Mv((a?1:.78)*Gt.lerp(.6,1.05,n)*Ln(o/42,.8,1.15),"dig",.8*At(o,38,64)):(cn.y.v+=.22,cn.pitch.v+=.35);if(ge&&(t.act==="set"?vs({k:"c"}):Wv(t.act)),en?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(ge){Xe.tot[h][s]++,t.act==="spike"&&(Xe.top=Math.max(Xe.top,Si)),a?Yt.note(Math.min(5,Xe.hash++)):Xe.hash=0,Ne.tap(Xe,{skill:h,grade:s,clean:c,shot:Ii,kmh:t.act==="spike"?Si:t.act==="dig"?o:0,early:e<0});return}let u=Wg(Xe,{skill:h,grade:s,clean:c,shot:Ii,p:n,kmh:Si,caught:o,his:Qi});Af=Xe.pts,a&&Yt.note(Xe.hash-1),u.zoneOn&&(Rt.zone=!0,vf=0),u.zoneOff&&(Rt.zone=!1),Ne.touch(Xe,u,{skill:h,grade:s,clean:c,shot:Ii,kmh:t.act==="spike"?Si:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var gu=[{x:0,v:0},{x:0,v:0}],Hr=new ye,_v=Ke(),xf=Ke(),tf=Ke(),Vv=Ke(),Gv=0,Ta=0,Hv=!1,_f=9;function Mv(n,e,t=0){let i=e==="spike";li=(i?.085:.075)*n,Xl=(i?.2:.17)*n,ff=(i?1.75:1.35)*n,Hl=(i?1.9:1.1)*n,mf=(i?1:.8)*n,us=0,xf.copy(Ee.position),Vv.copy(vt),_f=0,Hv=i,Ta=t,Gv=i?t**2.4:.45*t**2,yr.v=(i?.4:.34)*n,i?(cn.pitch.v-=6.4*n,cn.roll.v+=3.2*n,cn.yaw.v+=2.9*n,cn.y.v-=1.3*n,cn.z.v-=1.8*n,gu[1].v+=5*n):(cn.y.v-=2.9*n,cn.pitch.v-=4.2*n,cn.roll.v+=$i(-1.6,1.6),cn.z.v+=2.1*n,gu[0].v-=6.5*n,gu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function Ff(n){if(ge){A_(n||{spike:"A",set:"E",dig:"D"}[qe[Ge].act]);return}wi=en=null,Re="dead",ci=-.75,Ct=0,Pa=0,kt.set(0,-tr,0),Rt.zone=!1;let e=Xg(Xe,n||{spike:"A",set:"E",dig:"D"}[qe[Ge].act]);Ne.cue(""),Ne.ground(Xe),e||(zf=!0)}function __(){wi=null,Re="dead",ci=-.95,Ct=0,vt.addScaledVector(kt,tt),vt.y=-vt.y*.55,vt.x*=.7,vt.z*=.7,kt.set(0,-tr,0),Yt.bounce(1),Yt.crowd(1);let n=qg(Xe);Af=Xe.pts,Ne.cue(""),Ne.point(Xe,n)}function M_(){let n=en;if(en=null,Bv(n.k,Ee.position),ge&&n.kind==="net"&&qe[(Ge+5)%6].who==="him"){vt.set(vt.x*.1,-.4,-.55),Ee.position.z=ba-It*1.1,Ee.position.y=Math.min(Ee.position.y,rs-.12),ni.hit(Ee.position,.34),Yt.net(1),Re="dead",ci=-99,kt.set(0,-tr,0);return}if(n.kind==="net"){vt.set(vt.x*.1,-.4,(Ee.position.z>ba,1*.55)),Ee.position.z=ba+It*1.1,Ee.position.y=Math.min(Ee.position.y,rs-.12),ni.hit(Ee.position,.34),Yt.net(1),Ne.miss("In rete"),Ff("A");return}ni.hit(Ee.position,.13),Yt.net(.45),Ne.tape(),mn.copy(Ee.position),mn.y=Math.max(mn.y,rs+It),tt=0,ze=n.d||$i(.72,.86),ge&&qe[Ge].who==="him"&&(ge.due=Ti()+ze+ge.w.rtt),kt.set(0,-tr,0),vt.copy(Ht).sub(mn).divideScalar(ze).addScaledVector(kt,-.5*ze),Ca*=.3,Si=Math.round(vt.length()*3.6)}var zf=!1,Ti=()=>performance.now()/1e3,mr=n=>Math.round(n*1e3)/1e3,Pn=null,Jr=null,Mu=!1,Io=!1,Ol=null,nf=!1,vs=n=>Pn?.tx({n:ge?.n,...n}),bv=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),Xr=()=>{let n=Jr?.seat||0;return[bv(Jr?.names[n])||"Tu",bv(Jr?.names[1-n])||"Avversario"]},du=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),b_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&du(n.a,2,3)&&du(n.c,3,900)&&du(n.e,4,60)&&du(n.w,2,3)&&(!n.shot||Object.hasOwn(fi,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Bf=()=>{Xe.rally++,Xe.bestRally=Math.max(Xe.bestRally,Xe.rally),Pa=Xe.rally/2};function Wv(n){let e=qe[Ge],t=e.who==="me",i=t?[Rn,Cn]:[vn,gn],r=Math.max(0,Xl),a=t?Math.max(0,li)*.97+.68*(r>.17?r-.085:r*r/.34):0;en?.kind==="tape"&&(en.d=$i(.72,.86)),vs({k:"h",act:n,i:(Ge+3)%6,d:mr(ze),l:mr(a),a:i.map(mr),c:[-kt.x,kt.y,-kt.z].map(mr),e:[mr(Ca),-mr(Yr.x),mr(Yr.y),-mr(Yr.z)],shot:n==="spike"?Ii:0,cut:-rc,w:Fn.me.map(mr),net:en?{k:mr(en.k),kind:en.kind,d:en.d}:0,hard:n==="spike"&&ge.kill?1:0}),t||(ge.due=Ti()+ze+ge.w.rtt,ge.asked=0)}function S_(n,e){ge.rx.length&&(ge.due=Math.min(ge.due,Ti()+.045));let t=ze-tt,i=ge.due-Ti();return li>0?tt+e:i<=n?ze:tt+Ln(t*n/i,e*.4,Math.max(n*2.6,ge.rx.length?t*.5:0))}function Sv(n,e){Re="play",Bf(),ac($t,n),_t.mover.cut(n,0,qe[Ro(Ge)].act,2),vr=n==="spike"?e:null,Yt.hit(vr==="tip"?"set":n,vr==="roll"?.45:vr==="cut"?.75:.92,!1)}function w_(n){Ge=n.i,tt=0,fn=!1,yn=null,Ct=0,ge.hard=!!n.hard,qe[Ge].act==="dig"&&(ge.q=1);let e=qe[Ge];ze=n.d,mn.copy(Ee.position),[Fn.him[0],Fn.him[1]]=n.w,n.shot&&(Qi=n.shot,Lo=n.cut),e.who==="me"?([Rn,Cn]=n.a,La(),ei={act:e.act,p:ut.predict(e.act,Rn,Cn,It),r:It},Ht.copy(Qn(ei.p.clone()))):([vn,gn]=n.a,La(),Ht.copy(_t.predict(e.act,vn,gn,It)),Yi={act:e.act,p:Ht.clone(),r:It},Ht.z-=Hn,ge.due=Ti()+n.d+n.l,ge.asked=0),Pt&&e.act==="spike"&&(Ht.y+=Po),kt.set(...n.c),Ca=n.e[0],Yr.set(n.e[1],n.e[2],n.e[3]),vt.copy(Ht).sub(mn).divideScalar(ze).addScaledVector(kt,-.5*ze),en=n.net||null,Ef=Si,Si=Math.round(vt.length()*3.6);let t=e.act==="dig"&&n.shot&&fi[n.shot];e.who==="me"&&t&&!t.time&&Yt.rush(ze),n.act!=="set"&&(yr.v=n.act==="spike"?.24:.13,yr.dir.copy(vt).normalize()),Ne.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Pt<2?t.name:"")}function T_(){for(;;){let n=ge.rx[0];if(!n)return;if(n.n!==ge.n){ge.rx.shift();continue}let e=Re==="play"?qe[Ge].who==="him"&&Ct<=0&&tt>=ze-1e-4:Re==="dead"&&ci>=.45&&ge.serve!==ge.seat&&tt>=ze-.02;if(n.k==="c"){if(!e)return;ge.rx.shift(),Sv("set"),Ct=ql,Cf.copy(Ee.position),Rf.copy(Ee.position).add(Ke(0,.085,.045))}else{if(n.act==="set"){if(!(Re==="play"&&Ct>0&&Ct<=.001))return}else{if(!e)return;Sv(n.act,n.shot)}ge.rx.shift(),w_(n)}}}function A_(n){Re="dead",ci=-99,Ct=0,en=null,yn=null,kt.set(0,-tr,0),Xe.tot[n]["="]++,Xe.hash=0,Kr(),vs({k:"f",why:n}),Ne.cue("")}function E_(){let n=ge.serve===ge.seat;Ge=ge.tre?n?0:3:n?2:5,tt=0,ze=1,Ct=0,fn=!0,en=yn=null,ge.free=!0,ge.asked=0,ge.hard=!1,ge.q=1,Xe.rally=0,Pa=0,n?([Rn,Cn]=Fn.me,La(),ei={act:"set",p:ut.predict("set",Rn,Cn,It),r:It},Zi.copy(Qn(ei.p.clone())),wo().cut(gt.act,gt.t,"set",1)):([vn,gn]=Fn.him,La(),Yi={act:"set",p:_t.predict("set",vn,gn,It),r:It},Zi.copy(Yi.p),Zi.z-=Hn,_t.mover.cut($t.act,$t.t,"set",1)),Ne.cue("")}function C_(){Re="play",Ee.position.copy(Zi),Ca=2,Bf(),ei.p=Qn(Ee.position.clone()),ac(gt,"set"),wo().cut("set",0,qe[Ro(Ge)].act,2),ps=null,jl=1,Yt.hit("set",.5,!0),vs({k:"c"}),If("set","me",1)}function Mf(n){Re="dead",ci=-1e9,Ct=0,en=yn=null,ge.rx.length=0,Kr(),Ne.cue(""),Ne.clear(),Ne.hold(n)}function qv(n){ge.n=n.n,ge.serve=n.serve,ge.score=n.score,ge.rx.length=0,ge.over=!1,Re="dead",ci=-1.25,vt.set(0,0,0),kt.set(0,-tr,0),Ct=0,en=yn=wi=null,Kr(),Ne.hold(""),Ne.score(ge),Ne.say("+",n.serve===ge.seat?"Batti tu":`Batte ${Xr()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function R_(n){let e=Jr.cfg;Pt=e.mode,ni.mode=Pt,Eu=Pf[Pt?1:0],ut.run=_t.run=Pt>0,qe=e.tre?u_:Tf,ge={w:Pn,tre:e.tre,seat:Jr.seat,rx:[],q:1,hard:!1,free:!1,due:0,cfg:e,his:null},Pn.active=!0,Xe=su(3,Pt,gr),Xe.vs=!0,mo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,xr=!1,ut.onStep=Vf,_t.onStep=(t,i)=>Yt.step(i,!1),document.activeElement?.blur(),Fn.me=[0,Pt?-.4:0],Fn.him=[0,Pt?-.4:0],Rn=Cn=vn=gn=0,Ee.position.set(0,It,-Hn/2-.4),Ne.duel(null),Ne.play(Xe),qv(n)}function L_(n){let e=n.to===ge.seat;ge.n=n.n,ge.serve=n.serve,ge.score=n.score,ge.rx.length=0,Re==="play"&&(vt.addScaledVector(kt,tt),kt.set(0,-tr,0)),Re="dead",ci=n.win?-1.9:-1.35,Ct=0,en=yn=null,Kr(),ge.over=n.win,n.win&&vs({k:"s",tot:Xe.tot,top:Xe.top,best:Xe.bestRally}),Ne.cue(""),Ne.score(ge);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Ne.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${Xr()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function Xv(){Re="over",Rt.zone=!1,Rt.live=!1,Pn.active=!1,Ne.endVs({score:ge.score,seat:ge.seat,names:Xr(),mine:{tot:Xe.tot,top:Xe.top},his:ge.his,best:Xe.bestRally,cfg:ge.cfg,resa:ge.resa}),Ne.hold(""),!ge.resa&&ge.score[ge.seat]>ge.score[1-ge.seat]&&Yt.fanfare()}async function jv(n){if(n.place!==gr&&await Eo(n.place),await Jl(n.ball),Pt=n.mode,ni.mode=n.mode,Re==="menu"||Re==="over"){let e=ni.mode;Ra(1/60),Wf(),Ki(1/60),ni.mode=e}}async function Of(){if(nf=!0,!Ol){for(;nf;){nf=!1,Ol=jv(Jr.cfg);try{await Ol}catch(n){console.error(n),Ne.duelNote("La sala non si carica, riprova"),Ol=null;return}Ol=null}Pn&&Io&&!document.hidden&&Pn.tx({k:"ok"})}}function P_(n){if(n.k==="room"){Jr=n,Ne.duelRoom(n,Xr(),Mu),ge&&Re==="over"&&Ne.rematch(n,Xr()),Io&&!n.ready[n.seat]&&(n.phase!=="end"||ge?.bis)&&Of();return}if(n.k==="go"){if(!Jr)return;!ge||ge.over||Re==="over"?R_(n):qv(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];Pn=null,ge&&kf(),Ne.duel({guest:!0,dead:e});return}if(n.k==="bye"){ge&&Re==="over"&&Ne.rematch(null,Xr());return}if(!ge){n.k==="giu"&&Ne.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?Re!=="over"&&Mf("Linea caduta, mi ricollego"):n.k==="wait"?Re!=="over"&&Mf(n.who===ge.seat?"Riprendo la partita":n.off?`${Xr()[1]} si \xE8 scollegato, aspetto che torni`:`${Xr()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?b_(n)&&ge.rx.length<12?ge.rx.push(n):window.SCARTO=n:n.k==="p"?L_(n):n.k==="via"?(Re!=="over"&&(ge.resa=!0,Xv()),Ne.rematch(null,Xr())):n.k==="s"&&(ge.his=n,Re==="over"&&Ne.hisStats(n))}function I_(){document.hidden?(Pn.tx({k:"away"}),ge&&Re!=="over"&&Mf("")):(Pn.nudge(),ge&&(Rt.live=Re!=="over"),Io&&(Re!=="over"||ge?.bis)&&Of())}function D_({code:n,guest:e,name:t,tre:i}){Mu=!!e,Io=!e;let r=n||av();return Pn?.close(),Pn=lv(r,()=>({n:$e.nome||"",host:!Mu,cfg:{mode:$e.mode,tre:$e.tre,place:$e.place,ball:$e.ball}}),P_),ov(r)}function U_(){mo(),Io=!0,Pn?.tx({k:"nome",n:$e.nome||""}),Of()}function N_(){Vr($e),Pn&&!Mu&&!ge&&Pn.tx({k:"cfg",cfg:{mode:$e.mode,tre:$e.tre,place:$e.place,ball:$e.ball}})}function F_(){ge&&(ge.bis=!0,Pn?.tx({k:"ok"}))}async function kf(){let n=ge;Pn?.bye(),Pn=Jr=null,Io=!1,ge=null,qe=Tf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Ne.hold(""),Ne.duel(null),(n||gr!==$e.place||pu!==$e.ball||ni.mode!==$e.mode)&&(Re="menu",Rt.live=!1,Kr(),Gf(),sc(),Ne.menu(!1),Kn=qr=0,await jv($e).catch(()=>{}))}function z_(){zf=!1,Re="over",Rt.zone=!1,Rt.live=!1;let n=Jg($e,Xe);Ne.end(Xe,n),n.promo&&Yt.fanfare()}var B_=()=>rc,O_=()=>qe[Ge].act==="dig"?Si:Ef;function wv(){let n=qe[Ge];ac($t,n.act),_t.mover.cut(n.act,0,qe[Ro(Ge)].act,2),vr=n.act==="spike"?Qi:null,Yt.hit(vr==="tip"?"set":n.act,vr==="roll"?.45:vr==="cut"?.75:.92,!1),If(n.act,"him")}var kl=Ke();function k_(n){let e=qe[Ge],t=Re==="play"&&e.who==="me"&&!fn&&!yn&&Ct<=0&&ze-tt<.8&&!Fv();t&&(Ve.toScreen(Ht,kl),Ne.at(kl.x,kl.y)),Ne.marker(t?{x:kl.x,y:kl.y,left:ze-tt,win:To(e.act,0)}:null,n)}var V_=()=>Re!=="play",Vl=Ke(0,-9,0),Tv=Ke(),Av=Ke(),rf=0,af=Ke(),Yr=Ke(1,.2,0).normalize(),Gl=Ke(),Ca=3,sf=0,jl=0,of=0,_o=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),cn={y:_o(4.2,.72),pitch:_o(4.6,.7),roll:_o(4,.72),yaw:_o(4.4,.72),x:_o(3.6,.8),z:_o(3.4,.75)},Mi=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Vf(n,e){cn.y.v-=.14*e,cn.pitch.v-=.05*e,cn.roll.v+=n*.06*e,Yt.step(e,!0)}var Mo=(n,e,t,i)=>Math.sin(ds*n*.09+i)*.6+Math.sin(ds*e*.09+i*2.1)*.4;function G_(n,e,t,i){let r=Re==="play"&&qe[Ge].who==="me"&&t==="spike"&&!fn&&Ct<=0;ec&&r&&!yn&&(Ea=Math.min(1,Ea+e/x_));let a=r&&(ec||yn)?At(yn?yn.p:Ea,0,1):0;Aa+=(a-Aa)*(1-Math.exp(-e*(a>Aa?14:9)));let s=Aa*(1-At(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Ev(n,e,t,i){let r=At(e,.4,.85)*At(t,.35,.95),a=i?1:.4,s=Math.sin(ds*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(ds*1.9+i),n[1]+=r*(3+.7*a*Math.sin(ds*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(ds*1.9+i+.5),n}function Cv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=At(t.t,0,.07)*(1-At(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function H_(n,e,t){if(e!=="spike"||!fi[Qi].time||t>.6)return n;let i=At(.6-t,0,.28)*(Qi==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var Rv=(n,e,t)=>n+Gt.clamp(e-n,-9*t,14*t);function Ra(n){let e=n;li>0?(li-=n,e=n*.03):Xl>0&&(Xl-=n,e=n*Gt.lerp(1,.32,Ln(Xl/.17,0,1)));let t=(b,N)=>b&&N<.34?b==="tip"?.45:b==="roll"?.72:1:1;ge&&T_(),ds+=e,$t.t+=e*t(vr,$t.t),gt.t+=e*t(ps,gt.t);{let b=Xe.zone&&Re==="play"?1:0;jr+=(b-jr)*(1-Math.exp(-n*(b?2.2:5))),jr<.002&&(jr=0),Zl.zone=Zr.zone=Ve.zone=jr,b&&(vf-=n)<=0&&(vf=1.05,Yt.heart())}if(Re==="play"&&Ct>0){Ct-=e;let b=1-Math.max(0,Ct)/ql;Ee.position.lerpVectors(Cf,Rf,b*b),Ee.position.y-=Math.sin(Math.min(1,b*2)*Math.PI)*.018,Ct<=0&&ge&&qe[Ge].who==="him"?Ct=5e-4:Ct<=0&&(Ca=.8,zv((Ge+1)%6,Ee.position.clone(),df),df=1,ge&&Wv("set"))}else if(Re==="play"){let b=qe[Ge],N=ge&&b.who==="him";N?tt=S_(n,e):tt+=e*(yn?yn.rate:1);let B=(b.act==="dig"?.045:.12)/Math.hypot(vt.x+kt.x*ze,vt.y+kt.y*ze,vt.z);Bv(N&&tt>=ze?ze+B*(1-Math.exp(-Math.max(0,Ti()-ge.due)/B)):tt<=ze?tt:b.who==="me"?ze+B*(1-Math.exp((ze-tt)/B)):ze,af),Ee.position.copy(af),en&&tt>=en.k?M_():(b.who==="me"&&!fn&&tt>ze&&(ei.p.copy(Qn(af.clone())),ei.p.y-=Kn),yn&&tt>=ze?(tt=ze,Ee.position.copy(Ht),kv(yn.p,yn.err)):N?Ti()-Math.max(ge.due,ge.asked||0)>3.5&&(ge.asked=Ti(),vs({k:"x"})):b.who==="him"&&tt>=ze?(Ee.position.copy(Ht),wi?__():wv()):b.who==="me"&&!fn&&tt>ze+To(b.act,1)&&(fn=!0,ac(gt,b.act),gt.t=tt-ze,Ne.miss("Non l'hai toccata"),Yt.swing(),mn.copy(Ee.position),vt.addScaledVector(kt,tt),tt=0,Ff()))}else if(Re==="dead")if(ci+=e,ci<.45&&ci-e<=.45)vt.y-=tr*e,Ee.position.addScaledVector(vt,e),Ee.position.y<It&&(Ee.position.y=It,vt.y<-.6&&Yt.bounce(Math.min(1,-vt.y/6)),vt.y*=-.62,vt.x*=.8,vt.z*=.8);else{if(ge?.over){Xv();return}if(zf){z_();return}ci-e<.45&&(Ne.clear(),Ov()),tt+=e;let b=Math.min(1,tt/ze),N=b<.35?0:(b-.35)/.65;Ee.position.set(Zi.x,Zi.y,Zi.z);let B=1.08;b<.35?Ee.position.y=B:Ee.position.y=B+(Zi.y-B)*N+4*.55*N*(1-N);let G=ge&&ge.serve===ge.seat;Ee.position.z+=(G?-.1:.1)*(1-N),ge?b>=1&&G?C_():tt>ze+4&&Ti()-(ge.asked||0)>4&&(ge.asked=Ti(),vs({k:"x"})):b>=1&&(Re="play",Ee.position.copy(Zi),Ca=2,wv())}else Re==="menu"&&Ee.position.set(0,1.05,-Hn+.32);Ee.rotateOnWorldAxis(Yr,e*Ca),yr.v*=Math.exp(-e*26),Uv(),fu.copy(vt),Re==="play"&&fu.addScaledVector(kt,tt),n_(fu.length()),Kl.position.set(Ee.position.x,.006,Ee.position.z),Kl.material.opacity=Ji?0:Gt.clamp(1-Ee.position.y/4,.15,1),ni.update(e),v_(e);let i="set",r=9,a="spike",s=9;if(Re==="play"){if([i,r]=xv("him"),[a,s]=xv("me"),qe[Ge].who==="me"&&fn&&Ct>0)s=9;else if(qe[Ge].who==="me"&&!fn){let b=a==="spike"?.035:.012;s<b&&(s=b*Math.exp((s-b)/b*.5))}}else Re==="dead"&&ci>=.45&&(ge&&ge.serve===ge.seat?(a="set",s=Math.max(.001,ze-tt)):r=Math.max(.001,ze-tt));if(Re==="play"&&Ct>0)if(qe[Ge].who==="him"){let b=Ro(Ge);i=qe[b].act,r=9}else a=qe[Ro(Ge)].act,s=9;_t.feet(e,$t.act,$t.t,$t.id,i,r,"n"+gf+i+(Re==="dead"),vn,gn);{let b=vv($t,i,r),N=vv(gt,a,s);Kn>.05&&N<=.05&&Vf(1,1.5),qr>.05&&b<=.05&&Yt.step(1,!1),qr=b,Kn=N,ms.position.y=qr,gs.position.y=Kn,_t.air=At(qr,.02,Po*.75),ut.air=At(Kn,.02,Po*.75)}Gl.copy(Ee.position),Gl.z+=Hn,Gl.y-=qr;let o=Math.max(Yi&&i===Yi.act&&r<9?Up(i,0,r):0,$t.act&&$t.t<.2?1-At($t.t,$t.act==="set"?ql:0,$t.act==="set"?.18:.11):0);sf=Rv(sf,o,e);let l=Yi?{...Yi,p:$t.t<.2&&Ct>0&&qe[Ge].who==="him"?Gl:Yi.p}:null;_t.pose(yv(Cv(H_(Ev(_t.mover.update(e,$t.act,$t.t,i,r),$t.t,r,1.3),i,r),vr,$t,Lo),$t,i,r),e,Gl,l,sf);let c=Math.max(ei&&a===ei.act&&(!fn||Re==="dead"&&ge&&ci>=.45)&&s<9?Up(a,0,s):0,gt.t<.2?1-At(gt.t,gt.act==="set"?ql:0,gt.act==="set"?.2:.11):0);jl=Rv(jl,c,e),ut.feet(e,gt.act,gt.t,gt.id,a,s,"m"+gf+a+(Re==="dead"),Rn,Cn);let h=Ev(wo().update(e,gt.act,gt.t,a,s),gt.t,s,0),u=Qn(Ee.position.clone());u.y-=Kn,G_(h,e,a,s),Cv(h,ps,gt,rc),yv(h,gt,a,s),ut.pose(h,e,u,ei?{...ei,p:Ct>0&&qe[Ge].who==="me"?u:ei.p}:null,jl);for(let[b,N]of[[0,"L"],[1,"R"]]){let B=gu[b],G=n/4;for(let Z=0;Z<4;Z++)B.v+=(-7100*B.x-58*B.v)*G*(li>0?.12:1),B.x+=B.v*G*(li>0?.12:1);ut.side[N].arm.jolt=B.x}h_(),l_(ut,ji),ji.y+=Kn,ic.position.set(ji.x,ji.y+.02,ji.z+.17);for(let b in cn){let N=cn[b],B=4,G=e/B;for(let Z=0;Z<B;Z++)N.v+=(-N.k*N.x-N.c*N.v)*G,N.x+=N.v*G}let d=Ee.position.x-ji.x,f=Ee.position.y-ji.y,m=Math.max(.8,ji.z-Ee.position.z),v=Re==="play"&&qe[Ge].who==="me",p=v&&qe[Ge].act==="dig"&&!fn?At(-(ze-tt),-.45,-.12):gt.act==="dig"&&gt.t<.5?1-At(gt.t,.25,.5):0,g=Re==="menu"?-.03:Ln(Math.atan2(f,m)*.34-.05,-.26,.36);g+=(-.2-g)*p;let y=v&&gt.act==="set"&&Ct>0||v&&qe[Ge].act==="set"&&!fn?At(-(ze-tt),-.65,-.15):gt.act==="set"&&gt.t<.3?1-At(gt.t,.1,.3):0;g+=(.16-g)*y;{let b=ge?.tre&&v&&!fn&&qe[(Ge+5)%6].who==="me"&&Ct<=0?At(ze-tt,.1,.34):0;of+=(b-of)*(1-Math.exp(-e*9)),g+=(Ln(Math.atan2(f,m)*.62,-.1,.62)-g)*of}Wl+=(p-Wl)*(1-Math.exp(-e*9)),Ve.back=.4-.33*Wl-.12*y,Qp+=(g-Qp)*(1-Math.exp(-e*8)),ef+=(Ln((-Math.atan2(d,m)-ut.face)*(v&&qe[Ge].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-ef)*(1-Math.exp(-e*8));let x=At(ut.hip.distanceTo(Tv)/Math.max(e,.001),.6,2.2);Tv.copy(ut.hip),rf+=(x-rf)*(1-Math.exp(-e*7));let M=Mi*(9e-4+.0016*rf),C=new wn().setFromQuaternion(ut.W[2],"YXZ");{let b=Math.max(1-At(gt.t,.2,.45),v&&!fn?At(-(ze-tt),-.4,-.15):0),N=Vl.distanceTo(ji)>.6;Vl.lerp(ji,N?1:1-Math.exp(-e*Gt.lerp(11,60,b)))}Kt.position.set(Vl.x+cn.x.x*Mi+Mo(17,29,43,1)*M*.8,Vl.y+cn.y.x*Mi+Mo(19,31,47,2)*M*.9,Vl.z+cn.z.x*Mi+Mo(15,27,41,3)*M*.6),Kt.rotation.set(Qp+cn.pitch.x*Mi+Mo(21,33,52,4)*M,ut.face+ef+cn.yaw.x*Mi+Mo(18,31,49,5)*M,-C.z*.45*Mi+cn.roll.x*Mi+Mo(16,28,45,6)*M*1.2),li<=0&&(ff*=Math.exp(-n*6.2),Hl*=Math.exp(-n*Gt.lerp(9,4.6,Ta)),Hl<.06&&(Hl=0)),mf*=Math.exp(-n*(li>0?1:9)),us+=n,Ve.kick=1-Ln(.115*ff*Mi,0,.205)+.075*Aa*Mi,Ve.hit=mf*Mi,Ve.freeze=li>0;{let b=Gv*Mi,N=us/.6;Ve.toScreen(xf,_v,Hr),Ve.rings[0].set(Hr.x,Hr.y,.19+(.45+.85*b)*(1-Math.exp(-us*4.2)),N<1?b*At(us,0,.07)*(1-N)**1.4:0),li<=0&&(_f+=e),[.035,.08,.14].forEach((B,G)=>{let Z=_f-B,ee=Ve.rings[G+1];if(!Hv||b<=0||Z<=0||Z>.46){ee.w=0;return}tf.copy(xf).addScaledVector(Vv,B);let J=tf.distanceTo(Kt.position);Ve.toScreen(tf,_v,Hr),ee.set(Hr.x,Hr.y,(It*1.35+.5*(1-Math.exp(-Z*6)))/Math.max(.5,J),b*.95*At(Z,0,.08)*(1-Z/.46)**1.4)}),Ve.flutter.value.set(.0075*b*Math.exp(-us*5.5),us)}Ve.rush=(Ji?1:.6)*Mi*(.045+.06*Ta)*Hl,Ve.toScreen(ms.position.clone().setY(1.3),Av,Ve.focus);let T=gt.act!=="set"&&!V_()?(.45+1.05*Ta)*(1-At(gt.t,.1+.08*Ta,.34+.16*Ta)):0,E=v&&!fn&&qe[Ge].act==="spike"?At(-(ze-tt),-.15,-.03)*(.35+.95*Aa):0;{let b=Ee.position.distanceTo(Kt.position);Ve.toScreen(Ee.position,Av,Hr),Ve.keep.set(Hr.x,Hr.y,It/Math.max(.3,b)*1.25,li>0?1:0),Ve.him.copy(Jn.him)}Ve.shutter=.04*Math.max(T,E),Ve.cap=li>0?.05+.09*Ta:E>T?.08+.12*Aa:.07+.33*Ta,Ve.ball.set(Ee.position.x,Ee.position.y,Ee.position.z,It*(1-yr.v*.3)),[[_t,1],[ut,-1]].forEach(([b,N],B)=>["L","R"].forEach((G,Z)=>{let ee=b.side[G].foot.p;Jn.feet[B*2+Z].set(ee.x*N,ee.y+(b.side[G].foot.lift||0)+(B?qr:Kn)*1,ee.z*N-(B?0:Hn),.17)})),Ve.cull.length||Ve.cull.push({o:_t.root,s:new Dn(Ke(),1.5)},{o:ut.root,s:new Dn(Ke(),.86)}),Ve.cull[0].s.center.set(_t.hip.x,1.1+qr,_t.hip.z-Hn),Ve.cull[1].s.center.set(-ut.hip.x,.72+Kn,-ut.hip.z),Jn.him.set(_t.hip.x,0,_t.hip.z-Hn,$l),Jn.ball.set(Ee.position.x,Ee.position.y,Ee.position.z,It),k_(n)}var er=null,bf=0,Cu=null,$r=[],Do=new Set;function W_(){for(let o of["Down","Up","Left","Right"])if(Do.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=$r.findIndex(o=>n-o[0]<140),t=$r.at(-1),i=$r[Math.max(0,e-1)];if($r=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Gf=()=>{er=null,ti=[0,0]},hn=null,Lv=(n,e)=>{let t=n/(hn?44:70),i=-e/(hn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},sc=()=>{hn=null,ti=[0,0],Ne.stick(null)};addEventListener("pointerdown",n=>{if(Re==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(hn.o,hn.o);return}Di={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(Re==="menu"||Re==="over"||xr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(hn.o,hn.o);return}er===null&&(Cu=n.pointerId,er=n.clientX,bf=n.clientY,$r=[[performance.now(),er,bf]],Df())}});addEventListener("pointermove",n=>{if(hn&&n.pointerId===hn.id){ti=Lv(n.clientX-hn.o[0],n.clientY-hn.o[1]),Ne.stick(hn.o,[n.clientX,n.clientY]);return}if(Di&&n.pointerId===Di.id){let e=2.6/Math.min(innerWidth,innerHeight);Qt.yaw+=(n.clientX-Di.x)*e,Qt.pitch=Ln(Qt.pitch+(n.clientY-Di.y)*e,-1.2,1.25),Di.x=n.clientX,Di.y=n.clientY;return}er===null||n.pointerId!==Cu||($r.push([performance.now(),n.clientX,n.clientY]),$r.length>40&&$r.shift(),n.pointerType!=="touch"&&(ti=Lv(n.clientX-er,n.clientY-bf)),Math.abs(n.clientX-er)>42&&(Ql=Math.sign(n.clientX-er)))});addEventListener("pointerup",n=>{if(Di?.id===n.pointerId){Di=null;return}if(hn&&n.pointerId===hn.id){sc();return}n.pointerId===Cu&&er!==null&&($r.push([performance.now(),n.clientX,n.clientY]),er=null,hn||(ti=[0,0]),Uf())});addEventListener("pointercancel",n=>{Di?.id===n.pointerId&&(Di=null),hn&&n.pointerId===hn.id?sc():n.pointerId===Cu&&(er=null,hn||(ti=[0,0]),Kr())});var Uo=new Set,Sf={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Yv=()=>{let n=0,e=0;for(let i of Uo)n+=Sf[i][0],e+=Sf[i][1];let t=Math.hypot(n,e)||1;ti=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{$v=e.shiftKey});addEventListener("keydown",n=>{Sf[n.code]&&(Uo.add(n.code),Yv())});addEventListener("keyup",n=>{Uo.delete(n.code)&&Yv()});addEventListener("blur",()=>{Uo.clear(),Do.clear(),Gf(),Kr()});addEventListener("keydown",n=>{if(n.code==="Space"&&Re==="visit"){n.preventDefault();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((Re==="menu"||Re==="over")&&oc&&!xr&&!ge&&!Ne.panel()&&n.target.tagName!=="INPUT"?Ru():xr||Df())),n.code.startsWith("Arrow")&&(Do.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Ql=-1),n.code==="ArrowRight"&&(Ql=1),n.code==="Escape"&&!Ne.panel()&&(xr?Qv():lc())});addEventListener("keyup",n=>{n.code==="Space"&&Uf(),Do.delete(n.code)});var oc=!1;function Ru(){oc&&(mo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,xr=!1,ut.onStep=Vf,_t.onStep=(n,e)=>Yt.step(e,!1),document.activeElement?.blur(),y_())}function q_(n){Ji=n,mi.castShadow=Ji,Zl.fine=Ji,Ao(),Qx("q").textContent="Qualit\xE0: "+(Ji?"alta":"veloce")}var $v=!1,Di=null,lf=0,Zv=1,Jv=n=>{for(let e of[ms,gs,Tu,Ee,ic,Kl])e.visible=!n;if(n)for(let e of yu)e.visible=!1};async function Hf(){await Jh().catch(()=>{}),di.relief.value=Ji?1:0,di.ampio.value=matchMedia("(pointer:coarse)").matches&&($e.place==="panini"||$e.place==="mandela")?0:1,Zl.vicino=!0,gr==="palestra"?Qt.gym():(await Qt.load(gr,zn),Qt.place(Zr.cfg),gr==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{Qt.spots[t]&&(Qt.spots[t].name=e)})),mo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,Re="visit",xr=!1,Jv(!0);let n=gr!=="palestra";Qt.group.visible=n,Zr.walls=!n,ni.mode=1,jr=0,Zl.zone=Zr.zone=Ve.zone=0,Zv=Ve.dof,Ve.dof=0;for(let e of Jn.feet)e.set(0,-9,-900,.16);Jn.him.set(0,0,-900,1.78),Jn.ball.set(0,-9,-900,.1),Ve.him.copy(Jn.him),Ve.rig=null,Object.assign(Ve,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Ve.rings)e.w=0;Ve.keep.w=0,Qt.go(0),Ne.visit(Qt.spots.map(e=>e.name),e=>Qt.go(e)),document.activeElement?.blur()}function Kv(){Re="menu",Zl.vicino=!1,di.relief.value=0,Ve.kick=1,Jv(!1),Qt.group.visible=!1,Zr.walls=!0,ni.mode=$e.mode,Ve.dof=Zv,Ve.rig=Co,Rt.live=!1,Di=null,ti=[0,0],Uo.clear(),sc(),Ne.menu(!1),Ra(1/60)}function bu(n){ni.update(n);let e=Do,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);Qt.yaw+=t*1.7*n,Qt.pitch=Ln(Qt.pitch+i*1.2*n,-1.2,1.25);let r=Qt.update(n,ti[0],ti[1],$v);lf+=r,lf>.78&&(lf=0,Yt.step(.7,!0)),Qt.eye(Kt.position),Kt.rotation.set(Qt.pitch,Qt.yaw,0)}function lc(){if(Re==="visit"){Kv();return}if(ge){Ti()-(ge.esc||-9)<3?kf():(ge.esc=Ti(),Ne.note("Tocca di nuovo per abbandonare la sfida"));return}Re!=="play"&&Re!=="dead"||(xr=!0,Kr(),Gf(),sc(),Rt.zone=!1,Rt.live=!1,Ne.menu(!0))}function Qv(){xr=!1,Rt.live=!0,document.activeElement?.blur(),document.body.className="play"+(Xe.zone?" zone":""),Rt.zone=!!Xe.zone}var Ne=nv({save:$e,go:Ru,resume:Qv,pause:lc,onCat:()=>Vr($e),onVisit:()=>Hf(),duel:{can:Zp,open:D_,accept:U_,change:N_,leave:()=>kf(),again:F_},onPick:async(n,e)=>{n==="mode"?($e.mode=e,Vr($e),ni.mode=e):n==="place"?(await Eo(e),$e.place=e,Vr($e)):(await Jl(e),$e.ball=e,Vr($e)),oc&&(Ra(1/60),n!=="mode"&&Wf(),Ki(1/60))},audio:n=>{$e.vol=n,Vr($e),Rt.vol=n/100},toggles:{q:()=>(Ve.scale=1,So=0,q_(!Ji),"Qualit\xE0: "+(Ji?"alta":"veloce")),lens:()=>(Ve.wide=!Ve.wide,Ao(),"Ottica: "+(Ve.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(Pn){I_(),document.hidden&&Rt.sleep();return}document.hidden?(Re==="visit"?(Uo.clear(),Do.clear(),ti=[0,0]):lc(),Rt.sleep()):Re==="visit"&&(Rt.live=!0)});function Wf(){let n=[];Dt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Ve.warm=!0,Ki(1/60),Ki(1/60),Ve.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var cf=performance.now(),Yl=!1,So=0,Pv=0,bo=[];function wf(n){let e=(n-cf)/1e3,t=Math.min(.05,e);if(cf=n,(Re==="menu"||Re==="over")&&e<.08&&!Yl){cf=n-e*1e3,requestAnimationFrame(wf);return}if(Re==="visit"&&!Yl)bu(t),Ki(t);else if(!Yl&&!xr&&!Ne.busy&&Co.length&&(Ra(t),Ki(t),Re==="play"&&e<.25&&So<3&&(bo.push(e),bo.length>=150&&qe[Ge].who==="him"&&qe[Ge].act!=="dig"))){bo.sort((r,a)=>r-a);let i=bo[bo.length>>1];bo.length=0,So&&Math.abs(i-Pv)<.0012?(So=9,Ve.scale=1,Ao()):i>.025&&So<2&&(So++,Pv=i,Ve.scale*=.86,Ao())}requestAnimationFrame(wf)}var X_=async()=>{await Jl($e.ball).catch(()=>($e.ball="v200w",Jl())),$e.place!=="palestra"&&await Eo($e.place).catch(()=>($e.place="palestra",Eo("palestra"))),ni.mode=$e.mode},hf=0,uf=n=>n.then(e=>(hf++,window.avvio?.(.42+hf*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][hf]),e));window.avvio?.(.42);Promise.all([uf(s_()),uf(i_()),uf(X_())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),oc=!0,Ra(1/60),Wf();{let n=Zp&&sv();n&&Ne.duel({guest:!0,code:n})}if(Ne.ready(),requestAnimationFrame(wf),location.hash.startsWith("#misura")){let n=$e.place;Yl=!0,iv({gl:zn.getContext(),relief:e=>{di.relief.value=e},async play(e){await Jh(),await Eo(e),$e.place=e,Ru();for(let t=0;t<30;t++)Ra(1/60);for(let t=0;t<4;t++)Ki(1/60)},playStep(){Ra(1/900),Ki(1/60)},stop(){Re!=="menu"&&lc()},async visit(e){await Hf(),Qt.go(2);for(let t=0;t<4;t++)bu(1/60),Ki(1/60)},visitStep(){Qt.yaw+=.012,bu(1/60),Ki(1/60)},leave(){Kv(),$e.place=n}},cs.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Ne.fail("Errore di caricamento")});zn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(Vr($e),location.reload()):(lc(),Ne.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={vs:()=>ge,filo:()=>Pn,judged:()=>fn,due:()=>ge&&ge.due-Ti(),steps:()=>qe[Ge],setCharge:n=>{Ea=n},visit:Qt,micU:di,loadMicro:Jh,gl:()=>zn.getContext(),enter:Hf,stroll:(n,e=0,t=0)=>{ti=[e,t],bu(n)},audio:Rt,pickBall:Jl,lastNet:()=>Nv,place:Eo,mode:n=>{$e.mode=n},dbg:()=>({off:[+(-ut.hip.x+Rn).toFixed(2),+(ut.hip.z-Cn).toFixed(2)],hoff:[+(_t.hip.x-vn).toFixed(2),+(_t.hip.z-gn).toFixed(2)],jm:Kn,jh:qr,netAct:en,killAt:wi,kills:Xe.kills,balls:Xe.balls,cov:Fv(),from:mn.toArray(),to:Ht.toArray(),on:Au()}),room:()=>[Rt.room,Rt.state],run:()=>Xe,ui:()=>Ne,save:()=>$e,shots:()=>[Ii,Qi,Lo],setHis:(n,e=1)=>{Qi=n,Lo=e},ball:()=>Ee.position.toArray(),zone:()=>jr,over:()=>Re==="over",look:(n,e,t)=>{let i=_t;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of xa[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),f=d*d*(3-2*d);c.p.lerpVectors(u,Ke(h.x,0,h.z),f),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*f}}let r=i.predict(n,0,0,It),a=r.clone().add(Ke(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Ee.position.copy(a),Ee.position.z-=Hn,Uv(),i.pose(El(n,e,new Float64Array(29)),1,a,null,0);let s=Kt.position.clone(),o=Kt.fov;Ve.wide=!1,Kt.fov=34,Kt.aspect=innerWidth/innerHeight,Kt.updateProjectionMatrix(),t?Kt.position.set(4.2,1.15,-Hn+.2):Kt.position.set(0,1.25,-Hn+4.4),Kt.lookAt(0,1.1,-Hn+.15),Tu.visible=gs.visible=!1,zn.render(Dt,Kt)},start:()=>Ru(),hit:Nf,press:Df,letGo:Uf,charge:()=>[Ea,Aa],step:n=>Ra(n),cam:()=>[Kt,Ve],gap:()=>{let n=Al(gt.act,ut.side.L.arm,ut.side.R.arm,It),e=Qn(Ee.position.clone());return n.distanceTo(e)*100},pend:()=>yn,my:()=>gt,arms:()=>(Kt.updateMatrixWorld(),Ve.arms(1/60),Co),draw:n=>Ki(n),manual:n=>Yl=n,rig:()=>_t,self:()=>ut,CLIPS:xa,probe:()=>{let n=(e,t)=>new U(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[_t,ut])e.root.updateWorldMatrix(!0,!0);return{st:Re,step:Ge,kL:_t.side.L.foot.k,kR:_t.side.R.foot.k,sL:ut.side.L.foot.k,sR:ut.side.R.foot.k,fk:["L","R"].map(e=>n(_t,e)),sk:["L","R"].map(e=>n(ut,e)),w:_t.side.R.arm.wrist.toArray(),hip:_t.P[0].toArray(),mhip:ut.P[0].toArray(),mw:ut.side.R.arm.wrist.toArray(),eye:ji.toArray(),cam:Kt.position.toArray().concat(Kt.rotation.toArray().slice(0,3)),b:Ee.position.toArray(),kmh:Si,hs:li}},info:()=>({hold:Ct,state:Re,step:Ge,left:ze-tt,streak:Pa,score:Af,ready:oc,kmh:Si,tris:zn.info.render.triangles,calls:zn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
