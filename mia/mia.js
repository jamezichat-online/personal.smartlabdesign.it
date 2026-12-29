var zi=Uint8Array,Ws=Uint16Array,Kv=Int32Array,If=new zi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Df=new zi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Qv=new zi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Uf=function(n,e){for(var t=new Ws(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Kv(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},zf=Uf(If,2),Ff=zf.b,e2=zf.r;Ff[28]=258,e2[258]=28;var Nf=Uf(Df,0),t2=Nf.b,tM=Nf.r,f0=new Ws(32768);for(Bt=0;Bt<32768;++Bt)Xr=(Bt&43690)>>1|(Bt&21845)<<1,Xr=(Xr&52428)>>2|(Xr&13107)<<2,Xr=(Xr&61680)>>4|(Xr&3855)<<4,f0[Bt]=((Xr&65280)>>8|(Xr&255)<<8)>>1;var Xr,Bt,pl=(function(n,e,t){for(var i=n.length,r=0,a=new Ws(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Ws(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ws(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[f0[u]>>l]=c}else for(o=new Ws(i),r=0;r<i;++r)n[r]&&(o[r]=f0[s[n[r]-1]++]>>15-n[r]);return o}),fl=new zi(288);for(Bt=0;Bt<144;++Bt)fl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)fl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)fl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)fl[Bt]=8;var Bt,Bf=new zi(32);for(Bt=0;Bt<32;++Bt)Bf[Bt]=5;var Bt;var n2=pl(fl,9,1);var i2=pl(Bf,5,1),d0=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},lr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},p0=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},r2=function(n){return(n+7)/8|0},a2=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new zi(n.subarray(e,t))};var s2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],cr=function(n,e,t){var i=new Error(e||s2[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,cr),!t)throw i;return i},o2=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new zi(0):t.subarray(0,e.b||0);o&&(t=new zi(r*3));var g=function(R){var w=t.length;if(R>w){var z=new zi(Math.max(w*2,R));z.set(t),t=z}};do{if(!p){h=lr(n,u,1);var y=lr(n,u+1,3);if(u+=3,y)if(y==1)p=n2,m=i2,v=9,f=5;else if(y==2){var b=lr(n,u,31)+257,D=lr(n,u+10,15)+4,_=b+lr(n,u+5,31)+1;u+=14;for(var L=new zi(_),k=new zi(19),B=0;B<D;++B)k[Qv[B]]=lr(n,u+B*3,7);u+=D*3;for(var W=d0(k),j=(1<<W)-1,K=pl(k,W,1),B=0;B<_;){var J=K[lr(n,u,j)];u+=J&15;var x=J>>4;if(x<16)L[B++]=x;else{var Q=0,ae=0;for(x==16?(ae=3+lr(n,u,3),u+=2,Q=L[B-1]):x==17?(ae=3+lr(n,u,7),u+=3):x==18&&(ae=11+lr(n,u,127),u+=7);ae--;)L[B++]=Q}}var ce=L.subarray(0,b),pe=L.subarray(b);v=d0(ce),f=d0(pe),p=pl(ce,v,1),m=pl(pe,f,1)}else cr(1);else{var x=r2(u)+4,M=n[x-4]|n[x-3]<<8,C=x+M;if(C>r){l&&cr(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(C,x+t.length-d)),d),e.b=d+=M,e.p=u=C*8,e.f=h;continue}if(u>s){l&&cr(0);break}}c&&g(d+131072);for(var he=(1<<v)-1,Y=(1<<f)-1,ie=u;;ie=u){var Q=p[p0(n,u)&he],oe=Q>>4;if(u+=Q&15,u>s){l&&cr(0);break}if(Q||cr(2),oe<256)t[d++]=oe;else if(oe==256){ie=u,p=null;break}else{var X=oe-254;if(oe>264){var B=oe-257,de=If[B];X=lr(n,u,(1<<de)-1)+Ff[B],u+=de}var E=m[p0(n,u)&Y],T=E>>4;E||cr(3),u+=E&15;var pe=t2[T];if(T>3){var de=Df[T];pe+=p0(n,u)&(1<<de)-1,u+=de}if(u>s){l&&cr(0);break}c&&g(d+131072);var P=d+X;if(d<pe){var O=a-pe,F=Math.min(pe,P);for(O+d<0&&cr(3);d<F;++d)t[d]=i[O+d]}for(;d<P;++d)t[d]=t[d-pe]}}e.l=p,e.p=ie,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?a2(t,0,d):t.subarray(0,d)};var l2=new zi(0);var c2=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&cr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},h2=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Of(n,e){var t=c2(n),i=n.length-t-8,r=h2(n);return(i<0||r>i*1032)&&cr(6,"invalid gzip data"),o2(n.subarray(t,-8),{i:2},e&&e.out||new zi(r),e&&e.dictionary)}var u2=typeof TextDecoder<"u"&&new TextDecoder,d2=0;try{u2.decode(l2,{stream:!0}),d2=1}catch{}var Hc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Of(e):e).slice().buffer};var _m=0,td=1,Mm=2;var nd=1,Zh=2,Ir=3,Mo=0,Ai=1,Wt=2,za=0,$l=1,id=2,rd=3,ad=4,Fa=5,bo=100,bm=101,Sm=102,wm=103,Tm=104,sa=200,Na=201,Jh=202,Am=203,Kh=204,Yl=205,Em=206,Cm=207,Rm=208,Lm=209,Pm=210,Im=211,Dm=212,Um=213,zm=214,Qh=0,eu=1,tu=2,Zl=3,nu=4,iu=5,ru=6,au=7,Fm=0,Nm=1,Bm=2,oa=0,Om=1,km=2,Vm=3,su=4,Gm=5,Hm=6,Wm=7,H0="attached",qm="detached",sd=300,ys=301,xs=302,ou=303,lu=304,Jl=306,On=1e3,oo=1001,vh=1002,ji=1003,Xm=1004;var Kl=1005;var pn=1006,cu=1007;var Qn=1008;var mr=1009,od=1010,ld=1011,So=1012,hu=1013,Ba=1014,di=1015,En=1016,uu=1017,du=1018,wo=1020,cd=35902,jm=1021,$m=1022,xn=1023,Ym=1024,Zm=1025,lo=1026,hs=1027,To=1028,pu=1029,Jm=1030,hd=1031;var ud=1033,fu=33776,mu=33777,gu=33778,vu=33779,dd=35840,pd=35841,fd=35842,md=35843,gd=36196,vd=37492,yd=37496,xd=37808,_d=37809,Md=37810,bd=37811,Sd=37812,wd=37813,Td=37814,Ad=37815,Ed=37816,Cd=37817,Rd=37818,Ld=37819,Pd=37820,Id=37821,yu=36492,Dd=36494,Ud=36495,Km=36283,zd=36284,Fd=36285,Nd=36286;var wl=2300,yh=2301,gh=2302,W0=2400,q0=2401,X0=2402;var Qm=3201;var e1=0,t1=1,la="",yn="srgb",ta="srgb-linear",Tl="linear",qt="srgb";var cs=7680;var n1=512,i1=513,r1=514,Bd=515,a1=516,s1=517,o1=518,l1=519,j0=35044,Od=35048;var kd="300 es",us=2e3,Al=2001,na=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ao=Math.PI/180,co=180/Math.PI;function Oa(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ci[255&n]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[255&e]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[63&t|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[255&i]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function $0(n,e){return(n%e+e)%e}function Ml(n,e,t){return(1-t)*n+t*e}function io(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var en={DEG2RAD:ao,RAD2DEG:co,generateUUID:Oa,clamp:vt,euclideanModulo:$0,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ml,damp:function(n,e,t,i){return Ml(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs($0(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(kf=n);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ao},radToDeg:function(n){return n*co},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Si,denormalize:io},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],M=r[7],C=r[2],b=r[5],D=r[8];return a[0]=s*v+o*y+l*C,a[3]=s*f+o*x+l*b,a[6]=s*g+o*M+l*D,a[1]=c*v+h*y+u*C,a[4]=c*f+h*x+u*b,a[7]=c*g+h*M+u*D,a[2]=d*v+p*y+m*C,a[5]=d*f+p*x+m*b,a[8]=d*g+p*M+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(m0.makeScale(e,t)),this}rotate(e){return this.premultiply(m0.makeRotation(-e)),this}translate(e,t){return this.premultiply(m0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},m0=new Qe;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c1(){let n=ho("canvas");return n.style.display="block",n}var Vf={};function _s(n){n in Vf||(Vf[n]=!0,console.warn(n))}function h1(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function u1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function d1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Gf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p2(){let n={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===qt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===qt&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Tl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ta]:{primaries:e,whitePoint:i,transfer:Tl,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var Dt=p2();function Qr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function so(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var qs,xh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=ho("canvas")),qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Qr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Qr(t[i]/255)):t[i]=Qr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f2=0,El=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(g0(r[s].image)):a.push(g0(r[s]))}else a=g0(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function g0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m2=0,Zt=class n extends na{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Oa(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case oo:e.x=e.x<0?0:1;break;case vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case oo:e.y=e.y<0?0:1;break;case vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=sd,Zt.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,C=(g+1)/2,b=(h+d)/4,D=(u+v)/4,_=(m+f)/4;return x>M&&x>C?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=b/i,a=D/i):M>C?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=b/r,a=_/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=D/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_h=class extends na{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new El(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends _h{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ji,this.minFilter=ji,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ji,this.minFilter=ji,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),b=Math.atan2(C,g*y);f=Math.sin(f*b)/C,o=Math.sin(o*b)/C}let M=o*y;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+v*M,f===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return v0.copy(this).projectOnVector(e),this.sub(v0)}reflect(e){return this.sub(v0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},v0=new I,Wf=new ot,wi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,hr):hr.fromBufferAttribute(a,s),hr.applyMatrix4(e.matrixWorld),this.expandByPoint(hr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wc.copy(i.boundingBox)),Wc.applyMatrix4(e.matrixWorld),this.union(Wc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hr),hr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),qc.subVectors(this.max,ml),Xs.subVectors(e.a,ml),js.subVectors(e.b,ml),$s.subVectors(e.c,ml),Sa.subVectors(js,Xs),wa.subVectors($s,js),as.subVectors(Xs,$s);let t=[0,-Sa.z,Sa.y,0,-wa.z,wa.y,0,-as.z,as.y,Sa.z,0,-Sa.x,wa.z,0,-wa.x,as.z,0,-as.x,-Sa.y,Sa.x,0,-wa.y,wa.x,0,-as.y,as.x,0];return!!y0(t,Xs,js,$s,qc)&&(t=[1,0,0,0,1,0,0,0,1],!!y0(t,Xs,js,$s,qc)&&(Xc.crossVectors(Sa,wa),t=[Xc.x,Xc.y,Xc.z],y0(t,Xs,js,$s,qc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(hr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jr=[new I,new I,new I,new I,new I,new I,new I,new I],hr=new I,Wc=new wi,Xs=new I,js=new I,$s=new I,Sa=new I,wa=new I,as=new I,ml=new I,qc=new I,Xc=new I,ss=new I;function y0(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ss.fromArray(n,a);let o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var g2=new wi,gl=new I,x0=new I,Jn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):g2.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(gl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(x0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(x0)),this.expandByPoint(gl.copy(e.center).sub(x0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$r=new I,_0=new I,jc=new I,Ta=new I,M0=new I,$c=new I,b0=new I,ia=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_0.copy(e).add(t).multiplyScalar(.5),jc.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(_0);let a=.5*e.distanceTo(t),s=-this.direction.dot(jc),o=Ta.dot(this.direction),l=-Ta.dot(jc),c=Ta.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_0).addScaledVector(jc,d),p}intersectSphere(e,t){$r.subVectors(e.center,this.origin);let i=$r.dot(this.direction),r=$r.dot($r)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,i,r,a){M0.subVectors(t,e),$c.subVectors(i,e),b0.crossVectors(M0,$c);let s,o=this.direction.dot(b0);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ta.subVectors(this.origin,e);let l=s*this.direction.dot($c.crossVectors(Ta,$c));if(l<0)return null;let c=s*this.direction.dot(M0.cross(Ta));if(c<0||l+c>o)return null;let h=-s*Ta.dot(b0);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),a=1/Ys.setFromMatrixColumn(e,1).length(),s=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v2,e,y2)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Aa.crossVectors(i,Fi),Aa.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Aa.crossVectors(i,Fi)),Aa.normalize(),Yc.crossVectors(Fi,Aa),r[0]=Aa.x,r[4]=Yc.x,r[8]=Fi.x,r[1]=Aa.y,r[5]=Yc.y,r[9]=Fi.y,r[2]=Aa.z,r[6]=Yc.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],M=i[11],C=i[15],b=r[0],D=r[4],_=r[8],L=r[12],k=r[1],B=r[5],W=r[9],j=r[13],K=r[2],J=r[6],Q=r[10],ae=r[14],ce=r[3],pe=r[7],he=r[11],Y=r[15];return a[0]=s*b+o*k+l*K+c*ce,a[4]=s*D+o*B+l*J+c*pe,a[8]=s*_+o*W+l*Q+c*he,a[12]=s*L+o*j+l*ae+c*Y,a[1]=h*b+u*k+d*K+p*ce,a[5]=h*D+u*B+d*J+p*pe,a[9]=h*_+u*W+d*Q+p*he,a[13]=h*L+u*j+d*ae+p*Y,a[2]=m*b+v*k+f*K+g*ce,a[6]=m*D+v*B+f*J+g*pe,a[10]=m*_+v*W+f*Q+g*he,a[14]=m*L+v*j+f*ae+g*Y,a[3]=y*b+x*k+M*K+C*ce,a[7]=y*D+x*B+M*J+C*pe,a[11]=y*_+x*W+M*Q+C*he,a[15]=y*L+x*j+M*ae+C*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*c-v*d*c+v*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*p-s*v*p-h*o*g+s*u*g,C=m*u*l-h*v*l-m*o*d+s*v*d+h*o*f-s*u*f,b=t*y+i*x+r*M+a*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/b;return e[0]=y*D,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*D,e[2]=(o*f*a-v*l*a+v*r*c-i*f*c-o*r*g+i*l*g)*D,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*D,e[4]=x*D,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*D,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*D,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*D,e[8]=M*D,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*D,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*D,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*D,e[12]=C*D,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*D,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*f-t*o*f)*D,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=l*c,x=l*h,M=l*u,C=i.x,b=i.y,D=i.z;return r[0]=(1-(v+g))*C,r[1]=(p+M)*C,r[2]=(m-x)*C,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(d+g))*b,r[6]=(f+y)*b,r[7]=0,r[8]=(m+x)*D,r[9]=(f-y)*D,r[10]=(1-(d+v))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ys.set(r[0],r[1],r[2]).length(),s=Ys.set(r[4],r[5],r[6]).length(),o=Ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ur.copy(this);let l=1/a,c=1/s,h=1/o;return ur.elements[0]*=l,ur.elements[1]*=l,ur.elements[2]*=l,ur.elements[4]*=c,ur.elements[5]*=c,ur.elements[6]*=c,ur.elements[8]*=h,ur.elements[9]*=h,ur.elements[10]*=h,t.setFromRotationMatrix(ur),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===us)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Al)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,v;if(o===us)m=(s+a)*u,v=-2*u;else{if(o!==Al)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new I,ur=new Ne,v2=new I(0,0,0),y2=new I(1,1,1),Aa=new I,Yc=new I,Fi=new I,qf=new Ne,Xf=new ot,Tn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Cl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},x2=0,jf=new I,Zs=new ot,Yr=new Ne,Zc=new I,vl=new I,_2=new I,M2=new ot,$f=new I(1,0,0),Yf=new I(0,1,0),Zf=new I(0,0,1),Jf={type:"added"},b2={type:"removed"},Js={type:"childadded",child:null},S0={type:"childremoved",child:null},ni=class n extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Tn,i=new ot,r=new I(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Qe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zc.copy(e):Zc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(vl,Zc,this.up):Yr.lookAt(Zc,vl,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(Yr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b2),S0.child=e,this.dispatchEvent(S0),S0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,_2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,M2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ni.DEFAULT_UP=new I(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dr=new I,Zr=new I,w0=new I,Jr=new I,Ks=new I,Qs=new I,Kf=new I,T0=new I,A0=new I,E0=new I,C0=new Ze,R0=new Ze,L0=new Ze,pr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dr.subVectors(e,t),r.cross(dr);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){dr.subVectors(r,t),Zr.subVectors(i,t),w0.subVectors(e,t);let s=dr.dot(dr),o=dr.dot(Zr),l=dr.dot(w0),c=Zr.dot(Zr),h=Zr.dot(w0),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Jr)!==null&&Jr.x>=0&&Jr.y>=0&&Jr.x+Jr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Jr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Jr.x),l.addScaledVector(s,Jr.y),l.addScaledVector(o,Jr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return C0.setScalar(0),R0.setScalar(0),L0.setScalar(0),C0.fromBufferAttribute(e,t),R0.fromBufferAttribute(e,i),L0.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(C0,a.x),s.addScaledVector(R0,a.y),s.addScaledVector(L0,a.z),s}static isFrontFacing(e,t,i,r){return dr.subVectors(i,t),Zr.subVectors(e,t),dr.cross(Zr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),.5*dr.cross(Zr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ks.subVectors(r,i),Qs.subVectors(a,i),T0.subVectors(e,i);let l=Ks.dot(T0),c=Qs.dot(T0);if(l<=0&&c<=0)return t.copy(i);A0.subVectors(e,r);let h=Ks.dot(A0),u=Qs.dot(A0);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Ks,s);E0.subVectors(e,a);let p=Ks.dot(E0),m=Qs.dot(E0);if(m>=0&&p<=m)return t.copy(a);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Qs,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Kf.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Kf,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Ks,s).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ea={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function P0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=$0(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=P0(s,a,e+1/3),this.g=P0(s,a,e),this.b=P0(s,a,e-1/3)}return Dt.toWorkingColorSpace(this,r),this}setStyle(e,t=yn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=p1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Dt.fromWorkingColorSpace(hi.copy(this),e),65536*Math.round(vt(255*hi.r,0,255))+256*Math.round(vt(255*hi.g,0,255))+Math.round(vt(255*hi.b,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,a=hi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=yn){Dt.fromWorkingColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Ea),this.setHSL(Ea.h+e,Ea.s+t,Ea.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ea),e.getHSL(Jc);let i=Ml(Ea.h,Jc.h,t),r=Ml(Ea.s,Jc.s,t),a=Ml(Ea.l,Jc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ye;Ye.NAMES=p1;var S2=0,Ia=class extends na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ti=class extends Ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kr=w2();function w2(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function T2(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=vt(n,-65504,65504),Kr.floatView[0]=n;let e=Kr.uint32View[0],t=e>>23&511;return Kr.baseTable[t]+((8388607&e)>>Kr.shiftTable[t])}function A2(n){let e=n>>10;return Kr.uint32View[0]=Kr.mantissaTable[Kr.offsetTable[e]+(1023&n)]+Kr.exponentTable[e],Kr.floatView[0]}var ka={toHalfFloat:T2,fromHalfFloat:A2},Fn=new I,Kc=new Se,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=j0,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kc.fromBufferAttribute(this,t),Kc.applyMatrix3(e),this.setXY(t,Kc.x,Kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=io(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Si(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=io(t,this.array)),t}setX(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=io(t,this.array)),t}setY(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=io(t,this.array)),t}setW(e,t){return this.normalized&&(t=Si(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array),r=Si(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Si(t,this.array),i=Si(i,this.array),r=Si(r,this.array),a=Si(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==j0&&(e.usage=this.usage),e}};var Rl=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ll=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},E2=0,qi=new Ne,I0=new ni,eo=new I,Ni=new wi,yl=new wi,Zn=new I,dt=class n extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Ll:Rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return I0.lookAt(e),I0.updateMatrix(),this.applyMatrix4(I0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];yl.setFromBufferAttribute(o),this.morphTargetsRelative?(Zn.addVectors(Ni.min,yl.min),Ni.expandByPoint(Zn),Zn.addVectors(Ni.max,yl.max),Ni.expandByPoint(Zn)):(Ni.expandByPoint(yl.min),Ni.expandByPoint(yl.max))}Ni.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Zn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Zn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(eo.fromBufferAttribute(e,c),Zn.add(eo)),r=Math.max(r,i.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new I,l[_]=new I;let c=new I,h=new I,u=new I,d=new Se,p=new Se,m=new Se,v=new I,f=new I;function g(_,L,k){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,k),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,L),m.fromBufferAttribute(a,k),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let B=1/(p.x*m.y-m.x*p.y);isFinite(B)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(B),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(B),o[_].add(v),o[L].add(v),o[k].add(v),l[_].add(f),l[L].add(f),l[k].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,L=y.length;_<L;++_){let k=y[_],B=k.start;for(let W=B,j=B+k.count;W<j;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let x=new I,M=new I,C=new I,b=new I;function D(_){C.fromBufferAttribute(r,_),b.copy(C);let L=o[_];x.copy(L),x.sub(C.multiplyScalar(C.dot(L))).normalize(),M.crossVectors(b,L);let k=M.dot(l[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,k)}for(let _=0,L=y.length;_<L;++_){let k=y[_],B=k.start;for(let W=B,j=B+k.count;W<j;W+=3)D(e.getX(W+0)),D(e.getX(W+1)),D(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new Ne,os=new ia,Qc=new Jn,em=new I,eh=new I,th=new I,nh=new I,D0=new I,ih=new I,tm=new I,rh=new I,je=class extends ni{constructor(e=new dt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ih.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(D0.fromBufferAttribute(u,e),s?ih.addScaledVector(D0,h):ih.addScaledVector(D0.sub(t),h))}t.add(ih)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(a),os.copy(e.ray).recast(e.near),Qc.containsPoint(os.origin)===!1&&(os.intersectSphere(Qc,em)===null||os.origin.distanceToSquared(em)>(e.far-e.near)**2))return;Qf.copy(a).invert(),os.copy(e.ray).applyMatrix4(Qf),i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,os)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=ah(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=ah(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=ah(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)r=ah(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function ah(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,eh),n.getVertexPosition(l,th),n.getVertexPosition(c,nh);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;rh.copy(y),rh.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(rh);return M<p.near||M>p.far?null:{distance:M,point:rh.clone(),object:u}})(n,e,t,i,eh,th,nh,tm);if(h){let u=new I;pr.getBarycoord(tm,eh,th,nh,u),r&&(h.uv=pr.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.uv1=pr.getInterpolatedAttribute(a,o,l,c,u,new Se)),s&&(h.normal=pr.getInterpolatedAttribute(s,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};pr.getNormal(eh,th,nh,d.normal),h.face=d,h.barycoord=u}return h}var $i=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,M,C,b,D,_,L){let k=M/D,B=C/_,W=M/2,j=C/2,K=b/2,J=D+1,Q=_+1,ae=0,ce=0,pe=new I;for(let he=0;he<Q;he++){let Y=he*B-j;for(let ie=0;ie<J;ie++){let oe=ie*k-W;pe[v]=oe*y,pe[f]=Y*x,pe[g]=K,c.push(pe.x,pe.y,pe.z),pe[v]=0,pe[f]=0,pe[g]=b>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(ie/D),u.push(1-he/_),ae+=1}}for(let he=0;he<_;he++)for(let Y=0;Y<D;Y++){let ie=d+Y+J*he,oe=d+Y+J*(he+1),X=d+(Y+1)+J*(he+1),de=d+(Y+1)+J*he;l.push(ie,oe,de),l.push(oe,X,de),ce+=6}o.addGroup(p,ce,L),p+=ce,d+=ae}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pi(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let r in i)e[r]=i[r]}return e}function Gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var f1={clone:Ms,merge:pi},Ht=class extends Ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rr=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ca=new I,nm=new Se,im=new Se,wn=class extends Rr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*co*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ao*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*co*Math.atan(Math.tan(.5*ao*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ca.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ca.x,Ca.y).multiplyScalar(-e/Ca.z),Ca.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ca.x,Ca.y).multiplyScalar(-e/Ca.z)}getViewSize(e,t){return this.getViewBounds(e,nm,im),t.subVectors(im,nm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ao*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=-90,po=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wn(to,1,e,t);r.layers=this.layers,this.add(r);let a=new wn(to,1,e,t);a.layers=this.layers,this.add(a);let s=new wn(to,1,e,t);s.layers=this.layers,this.add(s);let o=new wn(to,1,e,t);o.layers=this.layers,this.add(o);let l=new wn(to,1,e,t);l.layers=this.layers,this.add(l);let c=new wn(to,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===us)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Al)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Pl=class extends Zt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ys,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Pl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $i(5,5,5),a=new Ht({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new je(r,a),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=pn),new po(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Il=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var aM=new I;var sM=new I,oM=new I,lM=new I,cM=new Se,hM=new Se,uM=new Ne,dM=new I,pM=new I,fM=new I,mM=new Se,gM=new Se,vM=new Se;var yM=new I,xM=new I;var rm=new I,am=new Ze,sm=new Ze,C2=new I,om=new Ne,sh=new I,U0=new Jn,lm=new Ne,z0=new ia,ra=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=H0,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sh),this.boundingBox.expandByPoint(sh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sh),this.boundingSphere.expandByPoint(sh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),U0.copy(this.boundingSphere),U0.applyMatrix4(r),e.ray.intersectsSphere(U0)!==!1&&(lm.copy(r).invert(),z0.copy(e.ray).applyMatrix4(lm),this.boundingBox!==null&&z0.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,z0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===H0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;am.fromBufferAttribute(r.attributes.skinIndex,e),sm.fromBufferAttribute(r.attributes.skinWeight,e),rm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=sm.getComponent(a);if(s!==0){let o=am.getComponent(a);om.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(C2.copy(rm).applyMatrix4(om),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Kn=class extends ni{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends Zt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new Ne,R2=new Ne,Pr=class n{constructor(e=[],t=[]){this.uuid=Oa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:R2;cm.multiplyMatrices(o,t[a]),cm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Nn(t,e,e,xn,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Kn),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},ui=class extends rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new Ne,hm=new Ne,oh=[],um=new wi,L2=new Ne,xl=new je,_l=new Jn,Yi=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,L2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),um.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),_l.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(_l)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(i),e.ray.intersectsSphere(_l)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,no),hm.multiplyMatrices(i,no),xl.matrixWorld=hm,xl.raycast(e,oh);for(let s=0,o=oh.length;s<o;s++){let l=oh[s];l.instanceId=a,l.object=this,t.push(l)}oh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(r*this.count),r,this.count,To,di));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},F0=new I,P2=new I,I2=new Qe,Cr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=F0.subVectors(i,t).cross(P2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(F0),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I2.getNormalMatrix(e),r=this.coplanarPoint(F0).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Jn,lh=new I,aa=class{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,a=new Cr,s=new Cr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,f-p,M-g).normalize(),i[1].setComponents(l+a,d+c,f+p,M+g).normalize(),i[2].setComponents(l+s,d+h,f+m,M+y).normalize(),i[3].setComponents(l-s,d-h,f-m,M-y).normalize(),i[4].setComponents(l-o,d-u,f-v,M-x).normalize(),t===us)i[5].setComponents(l+o,d+u,f+v,M+x).normalize();else{if(t!==Al)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(lh.x=r.normal.x>0?e.max.x:e.min.x,lh.y=r.normal.y>0?e.max.y:e.min.y,lh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Y0=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},_M=new Ne,MM=new Ye(1,1,1),bM=new aa,SM=new wi,wM=new Jn,TM=new I,AM=new I,EM=new I,CM=new Y0,RM=new je;var LM=new I,PM=new I,IM=new Ne,DM=new ia,UM=new Jn,zM=new I,FM=new I;var NM=new I,BM=new I;var OM=new Ne,kM=new ia,VM=new Jn,GM=new I;var An=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Dl=class extends Zt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ul=class extends Zt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==lo&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===lo&&(i=Ba),i===void 0&&h===hs&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ji,this.minFilter=l!==void 0?l:ji,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Se:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],a=[],s=[],o=new I,l=new Ne;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new I)}a[0]=new I,s[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(vt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(vt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends Bi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mh=class extends mo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ch=new I,N0=new Hd,B0=new Hd,O0=new Hd,go=class extends Bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(ch.subVectors(r[0],r[1]).add(r[0]),o=ch);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(ch.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),N0.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,f),B0.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,f),O0.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,f)}else this.curveType==="catmullrom"&&(N0.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),B0.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),O0.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(N0.calc(h),B0.calc(h),O0.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dm(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function bl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Sl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var zl=class extends Bi{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Sl(e,r.x,a.x,s.x,o.x),Sl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends Bi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Sl(e,r.x,a.x,s.x,o.x),Sl(e,r.y,a.y,s.y,o.y),Sl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Bi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends Bi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Bi{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bl(e,r.x,a.x,s.x),bl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Bi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bl(e,r.x,a.x,s.x),bl(e,r.y,a.y,s.y),bl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(dm(o,l.x,c.x,h.x,u.x),dm(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:go,CubicBezierCurve:zl,CubicBezierCurve3:bh,EllipseCurve:mo,LineCurve:Fl,LineCurve3:Sh,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:Bl,SplineCurve:Ol}),Th=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new wh[r.type]().fromJSON(r))}return this}},vo=class extends Th{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Nl(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new zl(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ol(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new mo(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ds=class n extends dt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=vt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new I,d=new Se,p=new I,m=new I,v=new I,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),C=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*M,u.y=e[b].y,u.z=e[b].x*C,s.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let D=l[3*b+0]*M,_=l[3*b+1],L=l[3*b+0]*C;c.push(D,_,L)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,C=M,b=M+e.length,D=M+e.length+1,_=M+1;a.push(C,b,_),a.push(D,_,b)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ah=class n extends ds{constructor(e=1,t=1,i=4,r=8){let a=new vo;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},yo=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new I,h=new Se;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fr=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let M=m,C=new Se,b=new I,D=0,_=x===!0?e:t,L=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,f*L,0),d.push(0,L,0),p.push(.5,.5),m++;let k=m;for(let B=0;B<=r;B++){let W=B/r*l+o,j=Math.cos(W),K=Math.sin(W);b.x=_*K,b.y=f*L,b.z=_*j,u.push(b.x,b.y,b.z),d.push(0,L,0),C.x=.5*j+.5,C.y=.5*K*L+.5,p.push(C.x,C.y),m++}for(let B=0;B<r;B++){let W=M+B,j=k+B;x===!0?h.push(j,j+1,W):h.push(j+1,j,W),D+=3}c.addGroup(g,D,x===!0?1:2),g+=D}(function(){let x=new I,M=new I,C=0,b=(t-e)/i;for(let D=0;D<=a;D++){let _=[],L=D/a,k=L*(t-e)+e;for(let B=0;B<=r;B++){let W=B/r,j=W*l+o,K=Math.sin(j),J=Math.cos(j);M.x=k*K,M.y=-L*i+f,M.z=k*J,u.push(M.x,M.y,M.z),x.set(K,b,J).normalize(),d.push(x.x,x.y,x.z),p.push(W,1-L),_.push(m++)}v.push(_)}for(let D=0;D<r;D++)for(let _=0;_<a;_++){let L=v[_][D],k=v[_+1][D],B=v[_+1][D+1],W=v[_][D+1];(e>0||_!==0)&&(h.push(L,k,W),C+=3),(t>0||_!==a-1)&&(h.push(k,B,W),C+=3)}c.addGroup(g,C,0),g+=C})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eh=class n extends fr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),M=p.clone().lerp(m,y/f),C=f-y;for(let b=0;b<=C;b++)g[y][b]=b===0&&y===f?x:x.clone().lerp(M,b/C)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new I,m=new I,v=new I;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new I;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new I;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new I,v=new I,f=new I,g=new I,y=new Se,x=new Se,M=new Se;for(let C=0,b=0;C<a.length;C+=9,b+=6){m.set(a[C+0],a[C+1],a[C+2]),v.set(a[C+3],a[C+4],a[C+5]),f.set(a[C+6],a[C+7],a[C+8]),y.set(s[b+0],s[b+1]),x.set(s[b+2],s[b+3]),M.set(s[b+4],s[b+5]),g.copy(m).add(v).add(f).divideScalar(3);let D=u(g);h(y,b+0,m,D),h(x,b+2,v,D),h(M,b+4,f,D)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ch=class n extends Da{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hh=new I,uh=new I,k0=new I,dh=new pr,Rh=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ao*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:f,c:g}=dh;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),dh.getNormal(k0),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],C=u[x],b=dh[h[y]],D=dh[h[x]],_=`${M}_${C}`,L=`${C}_${M}`;L in d&&d[L]?(k0.dot(d[L].normal)<=a&&(p.push(b.x,b.y,b.z),p.push(D.x,D.y,D.z)),d[L]=null):_ in d||(d[_]={index0:c[y],index1:c[x],normal:k0.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];hh.fromBufferAttribute(o,v),uh.fromBufferAttribute(o,f),p.push(hh.x,hh.y,hh.z),p.push(uh.x,uh.y,uh.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},kl=class extends vo{constructor(e){super(e),this.uuid=Oa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new vo().fromJSON(r))}return this}},D2=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=pm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,M,C,b,D;for(x=0,M=v.length;x<M;x++)C=v[x]*g,b=x<M-1?v[x+1]*g:m.length,D=pm(m,C,b,g,!1),D===D.next&&(D.steiner=!0),y.push(V2(D));for(y.sort(B2),x=0;x<y.length;x++)f=O2(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Vl(a,s,t,o,l,p,0),s};function pm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=fm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=fm(a,n[a],n[a+1],s);return s&&xu(s,s.next)&&(Hl(s),s=s.next),s}function ps(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!xu(i,i.next)&&dn(i.prev,i,i.next)!==0)i=i.next;else{if(Hl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Vl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Z0(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,M,C,b,D,_=1;do{for(g=v,v=null,M=null,C=0;g;){for(C++,y=g,b=0,f=0;f<_&&(b++,y=y.nextZ,y);f++);for(D=_;b>0||D>0&&y;)b!==0&&(D===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,b--):(x=y,y=y.nextZ,D--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,_*=2}while(C>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?z2(n,i,r,a):U2(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Hl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Vl(n=F2(ps(n),e,t),e,t,i,r,a,2):s===2&&N2(n,e,t,i,r,a):Vl(ps(n),e,t,i,r,a,1);break}}function U2(n){let e=n.prev,t=n,i=n.next;if(dn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ro(r,o,a,l,s,c,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function z2(n,e,t,i){let r=n.prev,a=n,s=n.next;if(dn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=Z0(p,m,e,t,i),y=Z0(v,f,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&ro(o,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&ro(o,h,l,u,c,d,M.x,M.y)&&dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&ro(o,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&ro(o,h,l,u,c,d,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function F2(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!xu(r,a)&&m1(r,i,i.next,a)&&Gl(r,a)&&Gl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Hl(i),Hl(i.next),i=n=a),i=i.next}while(i!==n);return ps(i)}function N2(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&G2(s,o)){let l=g1(s,o);return s=ps(s,s.next),l=ps(l,l.next),Vl(s,e,t,i,r,a,0),void Vl(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function B2(n,e){return n.x-e.x}function O2(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&ro(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Gl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&k2(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=g1(t,n);return ps(i,i.next),ps(t,t.next)}function k2(n,e){return dn(n.prev,n,e.prev)<0&&dn(e.next,n,n.next)<0}function Z0(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function V2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ro(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function G2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&m1(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Gl(n,e)&&Gl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(dn(n.prev,n,e.prev)||dn(n,e.prev,e))||xu(n,e)&&dn(n.prev,n,n.next)>0&&dn(e.prev,e,e.next)>0)}function dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xu(n,e){return n.x===e.x&&n.y===e.y}function m1(n,e,t,i){let r=fh(dn(n,e,t)),a=fh(dn(n,e,i)),s=fh(dn(t,i,n)),o=fh(dn(t,i,e));return r!==a&&s!==o||!(r!==0||!ph(n,t,e))||!(a!==0||!ph(n,i,e))||!(s!==0||!ph(t,n,i))||!(o!==0||!ph(t,e,i))}function ph(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fh(n){return n>0?1:n<0?-1:0}function Gl(n,e){return dn(n.prev,n,n.next)<0?dn(n,e,n.next)>=0&&dn(n,n.prev,e)>=0:dn(n,e,n.prev)<0||dn(n,n.next,e)<0}function g1(n,e){let t=new J0(n.i,n.x,n.y),i=new J0(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function fm(n,e,t,i){let r=new J0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Hl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function J0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ea=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];mm(e),gm(i,e);let s=e.length;t.forEach(mm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,gm(i,t[l]);let o=D2(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function mm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Lh=class n extends dt{constructor(e=new kl([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:H2,x,M,C,b,D,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,M=g.computeFrenetFrames(h,!1),C=new I,b=new I,D=new I),d||(f=0,p=0,m=0,v=0);let L=o.extractPoints(c),k=L.shape,B=L.holes;if(!ea.isClockWise(k)){k=k.reverse();for(let O=0,F=B.length;O<F;O++){let R=B[O];ea.isClockWise(R)&&(B[O]=R.reverse())}}let W=ea.triangulateShape(k,B),j=k;for(let O=0,F=B.length;O<F;O++){let R=B[O];k=k.concat(R)}function K(O,F,R){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(F,R)}let J=k.length,Q=W.length;function ae(O,F,R){let w,z,H,le=O.x-F.x,V=O.y-F.y,S=R.x-O.x,A=R.y-O.y,G=le*le+V*V,Z=le*A-V*S;if(Math.abs(Z)>Number.EPSILON){let $=Math.sqrt(G),ne=Math.sqrt(S*S+A*A),fe=F.x-V/$,ve=F.y+le/$,be=((R.x-A/ne-fe)*A-(R.y+S/ne-ve)*S)/(le*A-V*S);w=fe+le*be-O.x,z=ve+V*be-O.y;let re=w*w+z*z;if(re<=2)return new Se(w,z);H=Math.sqrt(re/2)}else{let $=!1;le>Number.EPSILON?S>Number.EPSILON&&($=!0):le<-Number.EPSILON?S<-Number.EPSILON&&($=!0):Math.sign(V)===Math.sign(A)&&($=!0),$?(w=-V,z=le,H=Math.sqrt(G)):(w=le,z=V,H=Math.sqrt(G/2))}return new Se(w/H,z/H)}let ce=[];for(let O=0,F=j.length,R=F-1,w=O+1;O<F;O++,R++,w++)R===F&&(R=0),w===F&&(w=0),ce[O]=ae(j[O],j[R],j[w]);let pe=[],he,Y=ce.concat();for(let O=0,F=B.length;O<F;O++){let R=B[O];he=[];for(let w=0,z=R.length,H=z-1,le=w+1;w<z;w++,H++,le++)H===z&&(H=0),le===z&&(le=0),he[w]=ae(R[w],R[H],R[le]);pe.push(he),Y=Y.concat(he)}for(let O=0;O<f;O++){let F=O/f,R=p*Math.cos(F*Math.PI/2),w=m*Math.sin(F*Math.PI/2)+v;for(let z=0,H=j.length;z<H;z++){let le=K(j[z],ce[z],w);X(le.x,le.y,-R)}for(let z=0,H=B.length;z<H;z++){let le=B[z];he=pe[z];for(let V=0,S=le.length;V<S;V++){let A=K(le[V],he[V],w);X(A.x,A.y,-R)}}}let ie=m+v;for(let O=0;O<J;O++){let F=d?K(k[O],Y[O],ie):k[O];_?(b.copy(M.normals[0]).multiplyScalar(F.x),C.copy(M.binormals[0]).multiplyScalar(F.y),D.copy(x[0]).add(b).add(C),X(D.x,D.y,D.z)):X(F.x,F.y,0)}for(let O=1;O<=h;O++)for(let F=0;F<J;F++){let R=d?K(k[F],Y[F],ie):k[F];_?(b.copy(M.normals[O]).multiplyScalar(R.x),C.copy(M.binormals[O]).multiplyScalar(R.y),D.copy(x[O]).add(b).add(C),X(D.x,D.y,D.z)):X(R.x,R.y,u/h*O)}for(let O=f-1;O>=0;O--){let F=O/f,R=p*Math.cos(F*Math.PI/2),w=m*Math.sin(F*Math.PI/2)+v;for(let z=0,H=j.length;z<H;z++){let le=K(j[z],ce[z],w);X(le.x,le.y,u+R)}for(let z=0,H=B.length;z<H;z++){let le=B[z];he=pe[z];for(let V=0,S=le.length;V<S;V++){let A=K(le[V],he[V],w);_?X(A.x,A.y+x[h-1].y,x[h-1].x+R):X(A.x,A.y,u+R)}}}function oe(O,F){let R=O.length;for(;--R>=0;){let w=R,z=R-1;z<0&&(z=O.length-1);for(let H=0,le=h+2*f;H<le;H++){let V=J*H,S=J*(H+1);E(F+w+V,F+z+V,F+z+S,F+w+S)}}}function X(O,F,R){l.push(O),l.push(F),l.push(R)}function de(O,F,R){T(O),T(F),T(R);let w=r.length/3,z=y.generateTopUV(i,r,w-3,w-2,w-1);P(z[0]),P(z[1]),P(z[2])}function E(O,F,R,w){T(O),T(F),T(w),T(F),T(R),T(w);let z=r.length/3,H=y.generateSideWallUV(i,r,z-6,z-3,z-2,z-1);P(H[0]),P(H[1]),P(H[3]),P(H[1]),P(H[2]),P(H[3])}function T(O){r.push(l[3*O+0]),r.push(l[3*O+1]),r.push(l[3*O+2])}function P(O){a.push(O.x),a.push(O.y)}(function(){let O=r.length/3;if(d){let F=0,R=J*F;for(let w=0;w<Q;w++){let z=W[w];de(z[2]+R,z[1]+R,z[0]+R)}F=h+2*f,R=J*F;for(let w=0;w<Q;w++){let z=W[w];de(z[0]+R,z[1]+R,z[2]+R)}}else{for(let F=0;F<Q;F++){let R=W[F];de(R[2],R[1],R[0])}for(let F=0;F<Q;F++){let R=W[F];de(R[0]+J*h,R[1]+J*h,R[2]+J*h)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,F=0;oe(j,F),F+=j.length;for(let R=0,w=B.length;R<w;R++){let z=B[R];oe(z,F),F+=z.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wh[r.type]().fromJSON(r)),new n(i,e.options)}},H2={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Se(s,1-l),new Se(c,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-l),new Se(h,1-u),new Se(p,1-m),new Se(f,1-g)]}},Ph=class n extends Da{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ih=class n extends Da{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xt=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),b=y+1+c*g;p.push(x,M,b),p.push(M,C,b)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ua=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new I,m=new Se;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,M=y+i+1,C=y+i+2,b=y+1;o.push(x,M,b),o.push(M,C,b)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dh=class n extends dt{constructor(e=new kl([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;ea.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];ea.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=ea.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,M=y[1]+u,C=y[2]+u;i.push(x,M,C),l+=3}}this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Zi=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(r+b*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+b*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],C=h[g+1][y],b=h[g+1][y+1];(g!==0||s>0)&&p.push(x,M,b),(g!==i-1||l<Math.PI)&&p.push(M,C,b)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Uh=class n extends Da{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xo=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},zh=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,m=new I,v=new I,f=new I,g=new I;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,p),y(M+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let C=0;C<=r;++C){let b=C/r*Math.PI*2,D=-t*Math.cos(b),_=t*Math.sin(b);u.x=p.x+(D*g.x+_*v.x),u.y=p.y+(D*g.y+_*v.y),u.z=p.z+(D*g.z+_*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(C/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let C=(r+1)*(x-1)+(M-1),b=(r+1)*x+(M-1),D=(r+1)*x+M,_=(r+1)*(x-1)+M;o.push(C,b,_),o.push(b,D,_)}function y(x,M,C,b,D){let _=Math.cos(x),L=Math.sin(x),k=C/M*x,B=Math.cos(k);D.x=b*(2+B)*.5*_,D.y=b*(2+B)*L*.5,D.z=b*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fh=class n extends dt{constructor(e=new Bl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,c=new Se,h=new I,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,C=Math.sin(M),b=-Math.cos(M);l.x=b*g.x+C*y.x,l.y=b*g.y+C*y.y,l.z=b*g.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),M=(r+1)*f+g,C=(r+1)*(f-1)+g;m.push(y,x,C),m.push(x,M,C)}})()})(),this.setIndex(m),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new wh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Nh=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),vm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),vm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function vm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var HM=Object.freeze({__proto__:null,BoxGeometry:$i,CapsuleGeometry:Ah,CircleGeometry:yo,ConeGeometry:Eh,CylinderGeometry:fr,DodecahedronGeometry:Ch,EdgesGeometry:Rh,ExtrudeGeometry:Lh,IcosahedronGeometry:Ph,LatheGeometry:ds,OctahedronGeometry:Ih,PlaneGeometry:Xt,PolyhedronGeometry:Da,RingGeometry:Ua,ShapeGeometry:Dh,SphereGeometry:Zi,TetrahedronGeometry:Uh,TorusGeometry:xo,TorusKnotGeometry:zh,TubeGeometry:Fh,WireframeGeometry:Nh});var Et=class extends Ia{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bh=class extends Ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oh=class extends Ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mh(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function W2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kh=class extends fs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W0,endingEnd:W0}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case q0:a=e,o=2*t-i;break;case X0:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case q0:s=e,l=2*i-t;break;case X0:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,M=p*f-p*v;for(let C=0;C!==o;++C)a[C]=g*s[h+C]+y*s[c+C]+x*s[l+C]+M*s[u+C];return a}},Vh=class extends fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Gh=class extends fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mh(t,this.TimeBufferType),this.values=mh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mh(e.times,Array),values:mh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wl:t=this.InterpolantFactoryMethodDiscrete;break;case yh:t=this.InterpolantFactoryMethodLinear;break;case gh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wl;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&W2(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===gh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xi.prototype.TimeBufferType=Float32Array,Xi.prototype.ValueBufferType=Float32Array,Xi.prototype.DefaultInterpolation=yh;var Ra=class extends Xi{constructor(e,t,i){super(e,t,i)}};Ra.prototype.ValueTypeName="bool",Ra.prototype.ValueBufferType=Array,Ra.prototype.DefaultInterpolation=wl,Ra.prototype.InterpolantFactoryMethodLinear=void 0,Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends Xi{};Hh.prototype.ValueTypeName="color";var Wh=class extends Xi{};Wh.prototype.ValueTypeName="number";var qh=class extends fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ot.slerpFlat(a,0,s,c-o,s,c,l);return a}},Wl=class extends Xi{InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}};Wl.prototype.ValueTypeName="quaternion",Wl.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Xi{constructor(e,t,i){super(e,t,i)}};La.prototype.ValueTypeName="string",La.prototype.ValueBufferType=Array,La.prototype.DefaultInterpolation=wl,La.prototype.InterpolantFactoryMethodLinear=void 0,La.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends Xi{};Xh.prototype.ValueTypeName="vector";var K0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},jh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},v1=new jh,_o=class{constructor(e){this.manager=e!==void 0?e:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var $h=class extends _o{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=K0.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=ho("img");function l(){h(),K0.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var ms=class extends _o{constructor(e){super(e)}load(e,t,i,r){let a=new Zt,s=new $h(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},ql=class extends ni{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xl=class extends ql{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},V0=new Ne,ym=new I,xm=new I,Q0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),xm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xm),t.updateMatrixWorld(),V0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(V0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(V0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var WM=new Ne,qM=new I,XM=new I;var jl=class extends Rr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends Q0{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vs=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var jM=new Ne,$M=new Ne,YM=new Ne;var Yh=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var ZM=new I,JM=new ot,KM=new I,QM=new I;var eb=new I,tb=new ot,nb=new I,ib=new I;var Wd="\\[\\]\\.:\\/",q2=new RegExp("["+Wd+"]","g"),G0="[^"+Wd+"]",X2="[^"+Wd.replace("\\.","")+"]",j2=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",G0)+/(WCOD+)?/.source.replace("WCOD",X2)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G0)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G0)+"$"),$2=["material","materials","bones","map"],on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q2,"")}static parseTrackName(e){let t=j2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);$2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=class{constructor(n,e,t){let i=t||on.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray],on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var ab=new Ne;var sb=new Se;var ob=new I,lb=new I;var cb=new I;var hb=new I,ub=new Ne,db=new Ne;var pb=new I,fb=new Ye,mb=new Ye;var gb=new I,vb=new I,yb=new I;var xb=new I,_b=new Rr;var Mb=new wi;var bb=new I;function qd(n,e,t,i){let r=(function(a){switch(a){case mr:case od:return{byteLength:1,components:1};case So:case ld:case En:return{byteLength:2,components:1};case uu:case du:return{byteLength:2,components:4};case Ba:case hu:case di:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case To:case pu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case xn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function V1(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Z2(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var yt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Dr={basic:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:pi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:pi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:pi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:pi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:pi([Fe.points,Fe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:pi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:pi([Fe.common,Fe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:pi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:pi([Fe.sprite,Fe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:pi([Fe.common,Fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:pi([Fe.lights,Fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Dr.physical={uniforms:pi([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var _u={r:0,b:0,g:0},bs=new Tn,J2=new Ne;function K2(n,e,t,i,r,a,s){let o=new Ye(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(_u,Gd(n)),i.buffers.color.setClear(_u.r,_u.g,_u.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Jl)?(c===void 0&&(c=new je(new $i(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Ms(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),bs.copy(g.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J2.makeRotationFromEuler(bs)),c.material.toneMapped=Dt.getTransfer(y.colorSpace)!==qt,u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new je(new Xt(2,2),new Ht({name:"BackgroundMaterial",uniforms:Ms(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:Mo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function Q2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let C=0;C<t;C++)y[C]=0,x[C]=0,M[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,C=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),C[g]!==y&&(n.vertexAttribDivisor(g,y),C[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,C,b,D){D===!0?n.vertexAttribIPointer(g,y,x,C,b):n.vertexAttribPointer(g,y,x,M,C,b)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,C){let b=!1,D=(function(_,L,k){let B=k.wireframe===!0,W=i[_.id];W===void 0&&(W={},i[_.id]=W);let j=W[L.id];j===void 0&&(j={},W[L.id]=j);let K=j[B];return K===void 0&&(K=c(n.createVertexArray()),j[B]=K),K})(M,x,y);a!==D&&(a=D,o(a.object)),b=(function(_,L,k,B){let W=a.attributes,j=L.attributes,K=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let ae=W[Q],ce=j[Q];if(ce===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),ae===void 0||ae.attribute!==ce||ce&&ae.data!==ce.data)return!0;K++}return a.attributesNum!==K||a.index!==B})(g,M,x,C),b&&(function(_,L,k,B){let W={},j=L.attributes,K=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let ae=j[Q];ae===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let ce={};ce.attribute=ae,ae&&ae.data&&(ce.data=ae.data),W[Q]=ce,K++}a.attributes=W,a.attributesNum=K,a.index=B})(g,M,x,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(b||s)&&(s=!1,(function(_,L,k,B){h();let W=B.attributes,j=k.getAttributes(),K=L.defaultAttributeValues;for(let J in j){let Q=j[J];if(Q.location>=0){let ae=W[J];if(ae===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){let ce=ae.normalized,pe=ae.itemSize,he=e.get(ae);if(he===void 0)continue;let Y=he.buffer,ie=he.type,oe=he.bytesPerElement,X=ie===n.INT||ie===n.UNSIGNED_INT||ae.gpuType===hu;if(ae.isInterleavedBufferAttribute){let de=ae.data,E=de.stride,T=ae.offset;if(de.isInstancedInterleavedBuffer){for(let P=0;P<Q.locationSize;P++)d(Q.location+P,de.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let P=0;P<Q.locationSize;P++)u(Q.location+P);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let P=0;P<Q.locationSize;P++)m(Q.location+P,pe/Q.locationSize,ie,ce,E*oe,(T+pe/Q.locationSize*P)*oe,X)}else{if(ae.isInstancedBufferAttribute){for(let de=0;de<Q.locationSize;de++)d(Q.location+de,ae.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let de=0;de<Q.locationSize;de++)u(Q.location+de);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let de=0;de<Q.locationSize;de++)m(Q.location+de,pe/Q.locationSize,ie,ce,pe*oe,pe/Q.locationSize*de*oe,X)}}else if(K!==void 0){let ce=K[J];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(Q.location,ce);break;case 3:n.vertexAttrib3fv(Q.location,ce);break;case 4:n.vertexAttrib4fv(Q.location,ce);break;default:n.vertexAttrib1fv(Q.location,ce)}}}}p()})(g,y,x,M),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let C in M)l(M[C].object),delete M[C];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let C in M)l(M[C].object),delete M[C];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function ey(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function ty(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===xn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==mr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==di&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function ny(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Cr,o=new Qe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function iy(n){let e=new WeakMap;function t(r,a){return a===ou?r.mapping=ys:a===lu&&(r.mapping=xs),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===ou||a===lu){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new fo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var y1=[.125,.215,.35,.446,.526,.582],Ql=20,Xd=new jl,x1=new Ye,jd=null,$d=0,Yd=0,Zd=!1,ws=(1+Math.sqrt(5))/2,Ao=1/ws,_1=[new I(-ws,Ao,0),new I(ws,Ao,0),new I(-Ao,0,ws),new I(Ao,0,ws),new I(0,ws,-Ao),new I(0,ws,Ao),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,$d,Yd),this._renderer.xr.enabled=Zd,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:En,format:xn,colorSpace:ta,depthBuffer:!1},r=M1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M1(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+y1.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=y1[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,M=6,C=3,b=2,D=1,_=new Float32Array(C*M*x),L=new Float32Array(b*M*x),k=new Float32Array(D*M*x);for(let W=0;W<x;W++){let j=W%3*2/3-1,K=W>2?0:-1,J=[j,K,0,j+2/3,K,0,j+2/3,K+1,0,j,K,0,j+2/3,K+1,0,j,K+1,0];_.set(J,C*M*W),L.set(y,b*M*W);let Q=[W,W,W,W,W,W];k.set(Q,D*M*W)}let B=new dt;B.setAttribute("position",new rt(_,C)),B.setAttribute("uv",new rt(L,b)),B.setAttribute("faceIndex",new rt(k,D)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Ql),h=new I(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Ql,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sp(),fragmentShader:`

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
		`,blending:za,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Xd)}_sceneToCubeUV(e,t,i,r){let a=new wn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(x1),l.toneMapping=oa,l.autoClear=!1;let u=new Ti({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),d=new je(new $i,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(x1),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;Mu(r,f*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ys||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b1());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Mu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Xd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_1[(r-a-1)%_1.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new je(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):Ql;v>Ql&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<Ql;++M){let C=M/m,b=Math.exp(-C*C/2);f.push(b),M===0?g+=b:M<v&&(g+=2*b)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];Mu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Xd)}};function M1(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=Jl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function b1(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sp(),fragmentShader:`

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
		`,blending:za,depthTest:!1,depthWrite:!1})}function S1(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:za,depthTest:!1,depthWrite:!1})}function sp(){return`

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
	`}function ry(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===ou||a===lu,o=a===ys||a===xs;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Ts(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ts(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function ay(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&_s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sy(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],M=v[f+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,M=f+2;c.push(y,x,x,M,M,y)}}}let p=new(Vd(c)?Ll:Rl)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function oy(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function ly(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function cy(n,e,t){let i=new WeakMap,r=new Ze;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*M*4*h),b=new Pa(C,x,M,h);b.type=di,b.needsUpdate=!0;let D=4*y;for(let L=0;L<h;L++){let k=v[L],B=f[L],W=g[L],j=x*M*4*L;for(let K=0;K<k.count;K++){let J=K*D;d===!0&&(r.fromBufferAttribute(k,K),C[j+J+0]=r.x,C[j+J+1]=r.y,C[j+J+2]=r.z,C[j+J+3]=0),p===!0&&(r.fromBufferAttribute(B,K),C[j+J+4]=r.x,C[j+J+5]=r.y,C[j+J+6]=r.z,C[j+J+7]=0),m===!0&&(r.fromBufferAttribute(W,K),C[j+J+8]=r.x,C[j+J+9]=r.y,C[j+J+10]=r.z,C[j+J+11]=W.itemSize===4?r.w:1)}}u={count:h,texture:b,size:new Se(x,M)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function hy(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var G1=new Zt,w1=new Ul(1,1),H1=new Pa,W1=new uo,q1=new Pl,T1=[],A1=[],E1=new Float32Array(16),C1=new Float32Array(9),R1=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=T1[r];if(a===void 0&&(a=new Float32Array(r),T1[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wu(n,e){let t=A1[e];t===void 0&&(t=new Int32Array(e),A1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2fv(this.addr,e),Gn(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;n.uniform3fv(this.addr,e),Gn(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4fv(this.addr,e),Gn(t,e)}}function my(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,i))return;R1.set(i),n.uniformMatrix2fv(this.addr,!1,R1),Gn(t,i)}}function gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,i))return;C1.set(i),n.uniformMatrix3fv(this.addr,!1,C1),Gn(t,i)}}function vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,i))return;E1.set(i),n.uniformMatrix4fv(this.addr,!1,E1),Gn(t,i)}}function yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2iv(this.addr,e),Gn(t,e)}}function _y(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3iv(this.addr,e),Gn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4iv(this.addr,e),Gn(t,e)}}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2uiv(this.addr,e),Gn(t,e)}}function wy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3uiv(this.addr,e),Gn(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4uiv(this.addr,e),Gn(t,e)}}function Ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(w1.compareFunction=Bd,a=w1):a=G1,t.setTexture2D(e||a,r)}function Ey(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||W1,r)}function Cy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||q1,r)}function Ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||H1,r)}function Ly(n,e){n.uniform1fv(this.addr,e)}function Py(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function Iy(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function Dy(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function Uy(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zy(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fy(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ny(n,e){n.uniform1iv(this.addr,e)}function By(n,e){n.uniform2iv(this.addr,e)}function Oy(n,e){n.uniform3iv(this.addr,e)}function ky(n,e){n.uniform4iv(this.addr,e)}function Vy(n,e){n.uniform1uiv(this.addr,e)}function Gy(n,e){n.uniform2uiv(this.addr,e)}function Hy(n,e){n.uniform3uiv(this.addr,e)}function Wy(n,e){n.uniform4uiv(this.addr,e)}function qy(n,e,t){let i=this.cache,r=e.length,a=wu(t,r);Vn(i,a)||(n.uniform1iv(this.addr,a),Gn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||G1,a[s])}function Xy(n,e,t){let i=this.cache,r=e.length,a=wu(t,r);Vn(i,a)||(n.uniform1iv(this.addr,a),Gn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||W1,a[s])}function jy(n,e,t){let i=this.cache,r=e.length,a=wu(t,r);Vn(i,a)||(n.uniform1iv(this.addr,a),Gn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||q1,a[s])}function $y(n,e,t){let i=this.cache,r=e.length,a=wu(t,r);Vn(i,a)||(n.uniform1iv(this.addr,a),Gn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||H1,a[s])}var Kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return uy;case 35664:return dy;case 35665:return py;case 35666:return fy;case 35674:return my;case 35675:return gy;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return xy;case 35668:case 35672:return _y;case 35669:case 35673:return My;case 5125:return by;case 36294:return Sy;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}})(t.type)}},Qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Ly;case 35664:return Py;case 35665:return Iy;case 35666:return Dy;case 35674:return Uy;case 35675:return zy;case 35676:return Fy;case 5124:case 35670:return Ny;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return ky;case 5125:return Vy;case 36294:return Gy;case 36295:return Hy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return $y}})(t.type)}},ep=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function L1(n,e){n.seq.push(e),n.map[e.id]=e}function Yy(n,e,t){let i=n.name,r=i.length;for(Jd.lastIndex=0;;){let a=Jd.exec(i),s=Jd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){L1(t,c===void 0?new Kd(o,n,e):new Qd(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new ep(o),L1(t,h)),t=h}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Yy(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function P1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zy=0,I1=new Qe;function D1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Jy(n,e){let t=(function(i){Dt._getMatrix(I1,Dt.workingColorSpace,i);let r=`mat3( ${I1.elements.map((a=>a.toFixed(4)))} )`;switch(Dt.getTransfer(i)){case Tl:return[r,"LinearTransferOETF"];case qt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ky(n,e){let t;switch(e){case Om:t="Linear";break;case km:t="Reinhard";break;case Vm:t="Cineon";break;case su:t="ACESFilmic";break;case Hm:t="AgX";break;case Wm:t="Neutral";break;case Gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bu=new I;function Qy(){return Dt.getLuminanceCoefficients(bu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${bu.x.toFixed(4)}, ${bu.y.toFixed(4)}, ${bu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ec(n){return n!==""}function U1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function tp(n){return n.replace(ex,nx)}var tx=new Map;function nx(n,e){let t=yt[e];if(t===void 0){let i=tx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return tp(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F1(n){return n.replace(ix,rx)}function rx(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function N1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ax(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(B){let W="SHADOWMAP_TYPE_BASIC";return B.shadowMapType===nd?W="SHADOWMAP_TYPE_PCF":B.shadowMapType===Zh?W="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===Ir&&(W="SHADOWMAP_TYPE_VSM"),W})(t),c=(function(B){let W="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case ys:case xs:W="ENVMAP_TYPE_CUBE";break;case Jl:W="ENVMAP_TYPE_CUBE_UV"}return W})(t),h=(function(B){let W="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===xs&&(W="ENVMAP_MODE_REFRACTION"),W})(t),u=(function(B){let W="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case Fm:W="ENVMAP_BLENDING_MULTIPLY";break;case Nm:W="ENVMAP_BLENDING_MIX";break;case Bm:W="ENVMAP_BLENDING_ADD"}return W})(t),d=(function(B){let W=B.envMapCubeUVHeight;if(W===null)return null;let j=Math.log2(W)-2,K=1/W;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:K,maxMip:j}})(t),p=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)})(t),m=(function(B){let W=[];for(let j in B){let K=B[j];K!==!1&&W.push("#define "+j+" "+K)}return W.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ec).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ec).join(`
`),g.length>0&&(g+=`
`)):(f=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),g=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oa?"#define TONE_MAPPING":"",t.toneMapping!==oa?yt.tonemapping_pars_fragment:"",t.toneMapping!==oa?Ky("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ec).join(`
`)),s=tp(s),s=U1(s,t),s=z1(s,t),o=tp(o),o=U1(o,t),o=z1(o,t),s=F1(s),o=F1(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,M=y+g+o,C=P1(r,r.VERTEX_SHADER,x),b=P1(r,r.FRAGMENT_SHADER,M);function D(B){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(v).trim(),j=r.getShaderInfoLog(C).trim(),K=r.getShaderInfoLog(b).trim(),J=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,b);else{let ae=D1(r,C,"vertex"),ce=D1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+ae+`
`+ce)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):j!==""&&K!==""||(Q=!1);Q&&(B.diagnostics={runnable:J,programLog:W,vertexShader:{log:j,prefix:f},fragmentShader:{log:K,prefix:g}})}r.deleteShader(C),r.deleteShader(b),_=new Eo(r,v),L=(function(W,j){let K={},J=W.getProgramParameter(j,W.ACTIVE_ATTRIBUTES);for(let Q=0;Q<J;Q++){let ae=W.getActiveAttrib(j,Q),ce=ae.name,pe=1;ae.type===W.FLOAT_MAT2&&(pe=2),ae.type===W.FLOAT_MAT3&&(pe=3),ae.type===W.FLOAT_MAT4&&(pe=4),K[ce]={type:ae.type,location:W.getAttribLocation(j,ce),locationSize:pe}}return K})(r,v)}let _,L;r.attachShader(v,C),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&D(this),_},this.getAttributes=function(){return L===void 0&&D(this),L};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(v,37297)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=b,this}var sx=0,np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ip(e),t.set(e,i)),i}},ip=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function ox(n,e,t,i,r,a,s){let o=new Cl,l=new np,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,M){let C=x.fog,b=M.geometry,D=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||D),L=_&&_.mapping===Jl?_.image.height:null,k=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let B=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,W=B!==void 0?B.length:0,j,K,J,Q,ae=0;if(b.morphAttributes.position!==void 0&&(ae=1),b.morphAttributes.normal!==void 0&&(ae=2),b.morphAttributes.color!==void 0&&(ae=3),k){let Gt=Dr[k];j=Gt.vertexShader,K=Gt.fragmentShader}else j=f.vertexShader,K=f.fragmentShader,l.update(f),J=l.getVertexShaderID(f),Q=l.getFragmentShaderID(f);let ce=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),he=M.isInstancedMesh===!0,Y=M.isBatchedMesh===!0,ie=!!f.map,oe=!!f.matcap,X=!!_,de=!!f.aoMap,E=!!f.lightMap,T=!!f.bumpMap,P=!!f.normalMap,O=!!f.displacementMap,F=!!f.emissiveMap,R=!!f.metalnessMap,w=!!f.roughnessMap,z=f.anisotropy>0,H=f.clearcoat>0,le=f.dispersion>0,V=f.iridescence>0,S=f.sheen>0,A=f.transmission>0,G=z&&!!f.anisotropyMap,Z=H&&!!f.clearcoatMap,$=H&&!!f.clearcoatNormalMap,ne=H&&!!f.clearcoatRoughnessMap,fe=V&&!!f.iridescenceMap,ve=V&&!!f.iridescenceThicknessMap,be=S&&!!f.sheenColorMap,re=S&&!!f.sheenRoughnessMap,Ae=!!f.specularMap,Ie=!!f.specularColorMap,Me=!!f.specularIntensityMap,_e=A&&!!f.transmissionMap,Ce=A&&!!f.thicknessMap,De=!!f.gradientMap,Xe=!!f.alphaMap,it=f.alphaTest>0,Ge=!!f.alphaHash,at=!!f.extensions,ut=oa;f.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(ut=n.toneMapping));let q={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:K,defines:f.defines,customVertexShaderID:J,customFragmentShaderID:Q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Y,batchingColor:Y&&M._colorsTexture!==null,instancing:he,instancingColor:he&&M.instanceColor!==null,instancingMorph:he&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ta,alphaToCoverage:!!f.alphaToCoverage,map:ie,matcap:oe,envMap:X,envMapMode:X&&_.mapping,envMapCubeUVHeight:L,aoMap:de,lightMap:E,bumpMap:T,normalMap:P,displacementMap:d&&O,emissiveMap:F,normalMapObjectSpace:P&&f.normalMapType===t1,normalMapTangentSpace:P&&f.normalMapType===e1,metalnessMap:R,roughnessMap:w,anisotropy:z,anisotropyMap:G,clearcoat:H,clearcoatMap:Z,clearcoatNormalMap:$,clearcoatRoughnessMap:ne,dispersion:le,iridescence:V,iridescenceMap:fe,iridescenceThicknessMap:ve,sheen:S,sheenColorMap:be,sheenRoughnessMap:re,specularMap:Ae,specularColorMap:Ie,specularIntensityMap:Me,transmission:A,transmissionMap:_e,thicknessMap:Ce,gradientMap:De,opaque:f.transparent===!1&&f.blending===$l&&f.alphaToCoverage===!1,alphaMap:Xe,alphaTest:it,alphaHash:Ge,combine:f.combine,mapUv:ie&&v(f.map.channel),aoMapUv:de&&v(f.aoMap.channel),lightMapUv:E&&v(f.lightMap.channel),bumpMapUv:T&&v(f.bumpMap.channel),normalMapUv:P&&v(f.normalMap.channel),displacementMapUv:O&&v(f.displacementMap.channel),emissiveMapUv:F&&v(f.emissiveMap.channel),metalnessMapUv:R&&v(f.metalnessMap.channel),roughnessMapUv:w&&v(f.roughnessMap.channel),anisotropyMapUv:G&&v(f.anisotropyMap.channel),clearcoatMapUv:Z&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:$&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(f.sheenRoughnessMap.channel),specularMapUv:Ae&&v(f.specularMap.channel),specularColorMapUv:Ie&&v(f.specularColorMap.channel),specularIntensityMapUv:Me&&v(f.specularIntensityMap.channel),transmissionMapUv:_e&&v(f.transmissionMap.channel),thicknessMapUv:Ce&&v(f.thicknessMap.channel),alphaMapUv:Xe&&v(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(P||z),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!b.attributes.uv&&(ie||Xe),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:M.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ae,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:ie&&f.map.isVideoTexture===!0&&Dt.getTransfer(f.map.colorSpace)===qt,decodeVideoTextureEmissive:F&&f.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(f.emissiveMap.colorSpace)===qt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Wt,flipSided:f.side===Ai,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:at&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&f.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=Dr[g];y=f1.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,M=h.length;x<M;x++){let C=h[x];if(C.cacheKey===g){y=C,++y.usedTimes;break}}return y===void 0&&(y=new ax(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function lx(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function B1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function O1(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||cx),i.length>1&&i.sort(o||B1),r.length>1&&r.sort(o||B1)}}}function hx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new O1,n.set(e,[r])):t>=i.length?(r=new O1,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function ux(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I}}return n[e.id]=t,t}}}var dx=0;function px(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fx(n){let e=new ux,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new I);let r=new I,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,M=0,C=0;o.sort(px);for(let D=0,_=o.length;D<_;D++){let L=o[D],k=L.color,B=L.intensity,W=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=k.r*B,c+=k.g*B,h+=k.b*B;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],B);C++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.directionalShadow[u]=Q,i.directionalShadowMap[u]=j,i.directionalShadowMatrix[u]=L.shadow.matrix,f++}i.directional[u]=K,u++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(k).multiplyScalar(B),K.distance=W,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[p]=K;let J=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,J.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[p]=J.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.spotShadow[p]=Q,i.spotShadowMap[p]=j,y++}p++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(k).multiplyScalar(B),K.halfWidth.set(.5*L.width,0,0),K.halfHeight.set(0,.5*L.height,0),i.rectArea[m]=K,m++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let J=L.shadow,Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=j,i.pointShadowMatrix[d]=L.shadow.matrix,g++}i.point[d]=K,d++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(B),K.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[v]=K,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===v&&b.numDirectionalShadows===f&&b.numPointShadows===g&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===C||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=v,b.numDirectionalShadows=f,b.numPointShadows=g,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=C,i.version=dx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function k1(n){let e=new fx(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function mx(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new k1(n),e.set(t,[a])):i>=r.length?(a=new k1(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function gx(n,e,t){let i=new aa,r=new Se,a=new Se,s=new Ze,o=new Bh({depthPacking:Qm}),l=new Oh,c={},h=t.maxTextureSize,u={[Mo]:Ai,[Ai]:Mo,[Wt]:Wt},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let g=this.type;function y(b,D){let _=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kn(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(D,null,_,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(D,null,_,p,v,null)}function x(b,D,_,L){let k=null,B=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)k=B;else if(k=_.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let W=k.uuid,j=D.uuid,K=c[W];K===void 0&&(K={},c[W]=K);let J=K[j];J===void 0&&(J=k.clone(),K[j]=J,D.addEventListener("dispose",C)),k=J}return k.visible=D.visible,k.wireframe=D.wireframe,k.side=L===Ir?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:u[D.side],k.alphaMap=D.alphaMap,k.alphaTest=D.alphaTest,k.map=D.map,k.clipShadows=D.clipShadows,k.clippingPlanes=D.clippingPlanes,k.clipIntersection=D.clipIntersection,k.displacementMap=D.displacementMap,k.displacementScale=D.displacementScale,k.displacementBias=D.displacementBias,k.wireframeLinewidth=D.wireframeLinewidth,k.linewidth=D.linewidth,_.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(n.properties.get(k).light=_),k}function M(b,D,_,L,k){if(b.visible===!1)return;if(b.layers.test(D.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===Ir)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let W=e.update(b),j=b.material;if(Array.isArray(j)){let K=W.groups;for(let J=0,Q=K.length;J<Q;J++){let ae=K[J],ce=j[ae.materialIndex];if(ce&&ce.visible){let pe=x(b,ce,L,k);b.onBeforeShadow(n,b,D,_,W,pe,ae),n.renderBufferDirect(_,null,W,pe,b,ae),b.onAfterShadow(n,b,D,_,W,pe,ae)}}}else if(j.visible){let K=x(b,j,L,k);b.onBeforeShadow(n,b,D,_,W,K,null),n.renderBufferDirect(_,null,W,K,b,null),b.onAfterShadow(n,b,D,_,W,K,null)}}let B=b.children;for(let W=0,j=B.length;W<j;W++)M(B[W],D,_,L,k)}function C(b){b.target.removeEventListener("dispose",C);for(let D in c){let _=c[D],L=b.target.uuid;L in _&&(_[L].dispose(),delete _[L])}}this.render=function(b,D,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let L=n.getRenderTarget(),k=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(za),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let j=g!==Ir&&this.type===Ir,K=g===Ir&&this.type!==Ir;for(let J=0,Q=b.length;J<Q;J++){let ae=b[J],ce=ae.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;r.copy(ce.mapSize);let pe=ce.getFrameExtents();if(r.multiply(pe),a.copy(ce.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/pe.x),r.x=a.x*pe.x,ce.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/pe.y),r.y=a.y*pe.y,ce.mapSize.y=a.y)),ce.map===null||j===!0||K===!0){let Y=this.type!==Ir?{minFilter:ji,magFilter:ji}:{};ce.map!==null&&ce.map.dispose(),ce.map=new kn(r.x,r.y,Y),ce.map.texture.name=ae.name+".shadowMap",ce.camera.updateProjectionMatrix()}n.setRenderTarget(ce.map),n.clear();let he=ce.getViewportCount();for(let Y=0;Y<he;Y++){let ie=ce.getViewport(Y);s.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),W.viewport(s),ce.updateMatrices(ae,Y),i=ce.getFrustum(),M(D,_,ce.camera,ae,this.type)}ce.isPointLightShadow!==!0&&this.type===Ir&&y(ce,_),ce.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(L,k,B)}}var vx={[Qh]:eu,[tu]:ru,[nu]:au,[Zl]:iu,[eu]:Qh,[ru]:tu,[au]:nu,[iu]:Zl};function yx(n,e){let t=new function(){let w=!1,z=new Ze,H=null,le=new Ze(0,0,0,0);return{setMask:function(V){H===V||w||(n.colorMask(V,V,V,V),H=V)},setLocked:function(V){w=V},setClear:function(V,S,A,G,Z){Z===!0&&(V*=G,S*=G,A*=G),z.set(V,S,A,G),le.equals(z)===!1&&(n.clearColor(V,S,A,G),le.copy(z))},reset:function(){w=!1,H=null,le.set(-1,0,0,0)}}},i=new function(){let w=!1,z=!1,H=null,le=null,V=null;return{setReversed:function(S){if(z!==S){let A=e.get("EXT_clip_control");z?A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT):A.clipControlEXT(A.LOWER_LEFT_EXT,A.NEGATIVE_ONE_TO_ONE_EXT);let G=V;V=null,this.setClear(G)}z=S},getReversed:function(){return z},setTest:function(S){S?X(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(S){H===S||w||(n.depthMask(S),H=S)},setFunc:function(S){if(z&&(S=vx[S]),le!==S){switch(S){case Qh:n.depthFunc(n.NEVER);break;case eu:n.depthFunc(n.ALWAYS);break;case tu:n.depthFunc(n.LESS);break;case Zl:n.depthFunc(n.LEQUAL);break;case nu:n.depthFunc(n.EQUAL);break;case iu:n.depthFunc(n.GEQUAL);break;case ru:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=S}},setLocked:function(S){w=S},setClear:function(S){V!==S&&(z&&(S=1-S),n.clearDepth(S),V=S)},reset:function(){w=!1,H=null,le=null,V=null,z=!1}}},r=new function(){let w=!1,z=null,H=null,le=null,V=null,S=null,A=null,G=null,Z=null;return{setTest:function($){w||($?X(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function($){z===$||w||(n.stencilMask($),z=$)},setFunc:function($,ne,fe){H===$&&le===ne&&V===fe||(n.stencilFunc($,ne,fe),H=$,le=ne,V=fe)},setOp:function($,ne,fe){S===$&&A===ne&&G===fe||(n.stencilOp($,ne,fe),S=$,A=ne,G=fe)},setLocked:function($){w=$},setClear:function($){Z!==$&&(n.clearStencil($),Z=$)},reset:function(){w=!1,z=null,H=null,le=null,V=null,S=null,A=null,G=null,Z=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,M=new Ye(0,0,0),C=0,b=!1,D=null,_=null,L=null,k=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,K=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=K>=1):J.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=K>=2);let Q=null,ae={},ce=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),he=new Ze().fromArray(ce),Y=new Ze().fromArray(pe);function ie(w,z,H,le){let V=new Uint8Array(4),S=n.createTexture();n.bindTexture(w,S),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let A=0;A<H;A++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(z+A,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return S}let oe={};function X(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function de(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}oe[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),X(n.DEPTH_TEST),i.setFunc(Zl),O(!1),F(td),X(n.CULL_FACE),P(za);let E={[bo]:n.FUNC_ADD,[bm]:n.FUNC_SUBTRACT,[Sm]:n.FUNC_REVERSE_SUBTRACT};E[wm]=n.MIN,E[Tm]=n.MAX;let T={[sa]:n.ZERO,[Na]:n.ONE,[Jh]:n.SRC_COLOR,[Kh]:n.SRC_ALPHA,[Pm]:n.SRC_ALPHA_SATURATE,[Rm]:n.DST_COLOR,[Em]:n.DST_ALPHA,[Am]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Cm]:n.ONE_MINUS_DST_ALPHA,[Im]:n.CONSTANT_COLOR,[Dm]:n.ONE_MINUS_CONSTANT_COLOR,[Um]:n.CONSTANT_ALPHA,[zm]:n.ONE_MINUS_CONSTANT_ALPHA};function P(w,z,H,le,V,S,A,G,Z,$){if(w!==za){if(d===!1&&(X(n.BLEND),d=!0),w===Fa)V=V||z,S=S||H,A=A||le,z===m&&V===g||(n.blendEquationSeparate(E[z],E[V]),m=z,g=V),H===v&&le===f&&S===y&&A===x||(n.blendFuncSeparate(T[H],T[le],T[S],T[A]),v=H,f=le,y=S,x=A),G.equals(M)!==!1&&Z===C||(n.blendColor(G.r,G.g,G.b,Z),M.copy(G),C=Z),p=w,b=!1;else if(w!==p||$!==b){if(m===bo&&g===bo||(n.blendEquation(n.FUNC_ADD),m=bo,g=bo),$)switch(w){case $l:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case id:n.blendFunc(n.ONE,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case $l:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case id:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,f=null,y=null,x=null,M.set(0,0,0),C=0,p=w,b=$}}else d===!0&&(de(n.BLEND),d=!1)}function O(w){D!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),D=w)}function F(w){w!==_m?(X(n.CULL_FACE),w!==_&&(w===td?n.cullFace(n.BACK):w===Mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),_=w}function R(w,z,H){w?(X(n.POLYGON_OFFSET_FILL),k===z&&B===H||(n.polygonOffset(z,H),k=z,B=H)):de(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:X,disable:de,bindFramebuffer:function(w,z){return l[w]!==z&&(n.bindFramebuffer(w,z),l[w]=z,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=z),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=z),!0)},drawBuffers:function(w,z){let H=h,le=!1;if(w){H=c.get(z),H===void 0&&(H=[],c.set(z,H));let V=w.textures;if(H.length!==V.length||H[0]!==n.COLOR_ATTACHMENT0){for(let S=0,A=V.length;S<A;S++)H[S]=n.COLOR_ATTACHMENT0+S;H.length=V.length,le=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,le=!0);le&&n.drawBuffers(H)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:P,setMaterial:function(w,z){w.side===Wt?de(n.CULL_FACE):X(n.CULL_FACE);let H=w.side===Ai;z&&(H=!H),O(H),w.blending===$l&&w.transparent===!1?P(za):P(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let le=w.stencilWrite;r.setTest(le),le&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),R(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:O,setCullFace:F,setLineWidth:function(w){w!==L&&(j&&n.lineWidth(w),L=w)},setPolygonOffset:R,setScissorTest:function(w){w?X(n.SCISSOR_TEST):de(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+W-1),Q!==w&&(n.activeTexture(w),Q=w)},bindTexture:function(w,z,H){H===void 0&&(H=Q===null?n.TEXTURE0+W-1:Q);let le=ae[H];le===void 0&&(le={type:void 0,texture:void 0},ae[H]=le),le.type===w&&le.texture===z||(Q!==H&&(n.activeTexture(H),Q=H),n.bindTexture(w,z||oe[w]),le.type=w,le.texture=z)},unbindTexture:function(){let w=ae[Q];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,z){let H=s.get(z);H===void 0&&(H=new WeakMap,s.set(z,H));let le=H.get(w);le===void 0&&(le=n.getUniformBlockIndex(z,w.name),H.set(w,le))},uniformBlockBinding:function(w,z){let H=s.get(z).get(w);a.get(z)!==H&&(n.uniformBlockBinding(z,H,w.__bindingPointIndex),a.set(z,H))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){he.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),he.copy(w))},viewport:function(w){Y.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),Y.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Q=null,ae={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,M=new Ye(0,0,0),C=0,b=!1,D=null,_=null,L=null,k=null,B=null,he.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function xx(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,T){return p?new OffscreenCanvas(E,T):ho("canvas")}function v(E,T,P){let O=1,F=de(E);if((F.width>P||F.height>P)&&(O=P/Math.max(F.width,F.height)),O<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(O*F.width),w=Math.floor(O*F.height);u===void 0&&(u=m(R,w));let z=T?m(R,w):u;return z.width=R,z.height=w,z.getContext("2d").drawImage(E,0,0,R,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+R+"x"+w+")."),z}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),E}return E}function f(E){return E.generateMipmaps}function g(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,T,P,O,F=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=T;if(T===n.RED&&(P===n.FLOAT&&(R=n.R32F),P===n.HALF_FLOAT&&(R=n.R16F),P===n.UNSIGNED_BYTE&&(R=n.R8)),T===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(R=n.R8UI),P===n.UNSIGNED_SHORT&&(R=n.R16UI),P===n.UNSIGNED_INT&&(R=n.R32UI),P===n.BYTE&&(R=n.R8I),P===n.SHORT&&(R=n.R16I),P===n.INT&&(R=n.R32I)),T===n.RG&&(P===n.FLOAT&&(R=n.RG32F),P===n.HALF_FLOAT&&(R=n.RG16F),P===n.UNSIGNED_BYTE&&(R=n.RG8)),T===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(R=n.RG8UI),P===n.UNSIGNED_SHORT&&(R=n.RG16UI),P===n.UNSIGNED_INT&&(R=n.RG32UI),P===n.BYTE&&(R=n.RG8I),P===n.SHORT&&(R=n.RG16I),P===n.INT&&(R=n.RG32I)),T===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(R=n.RGB8UI),P===n.UNSIGNED_SHORT&&(R=n.RGB16UI),P===n.UNSIGNED_INT&&(R=n.RGB32UI),P===n.BYTE&&(R=n.RGB8I),P===n.SHORT&&(R=n.RGB16I),P===n.INT&&(R=n.RGB32I)),T===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(R=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(R=n.RGBA16UI),P===n.UNSIGNED_INT&&(R=n.RGBA32UI),P===n.BYTE&&(R=n.RGBA8I),P===n.SHORT&&(R=n.RGBA16I),P===n.INT&&(R=n.RGBA32I)),T===n.RGB&&P===n.UNSIGNED_INT_5_9_9_9_REV&&(R=n.RGB9_E5),T===n.RGBA){let w=F?Tl:Dt.getTransfer(O);P===n.FLOAT&&(R=n.RGBA32F),P===n.HALF_FLOAT&&(R=n.RGBA16F),P===n.UNSIGNED_BYTE&&(R=w===qt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(R=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(R=n.RGB5_A1)}return R!==n.R16F&&R!==n.R32F&&R!==n.RG16F&&R!==n.RG32F&&R!==n.RGBA16F&&R!==n.RGBA32F||e.get("EXT_color_buffer_float"),R}function M(E,T){let P;return E?T===null||T===Ba||T===wo?P=n.DEPTH24_STENCIL8:T===di?P=n.DEPTH32F_STENCIL8:T===So&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ba||T===wo?P=n.DEPTH_COMPONENT24:T===di?P=n.DEPTH_COMPONENT32F:T===So&&(P=n.DEPTH_COMPONENT16),P}function C(E,T){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==ji&&E.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function b(E){let T=E.target;T.removeEventListener("dispose",b),(function(P){let O=i.get(P);if(O.__webglInit===void 0)return;let F=P.source,R=d.get(F);if(R){let w=R[O.__cacheKey];w.usedTimes--,w.usedTimes===0&&_(P),Object.keys(R).length===0&&d.delete(F)}i.remove(P)})(T),T.isVideoTexture&&h.delete(T)}function D(E){let T=E.target;T.removeEventListener("dispose",D),(function(P){let O=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(O.__webglFramebuffer[R]))for(let w=0;w<O.__webglFramebuffer[R].length;w++)n.deleteFramebuffer(O.__webglFramebuffer[R][w]);else n.deleteFramebuffer(O.__webglFramebuffer[R]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[R])}else{if(Array.isArray(O.__webglFramebuffer))for(let R=0;R<O.__webglFramebuffer.length;R++)n.deleteFramebuffer(O.__webglFramebuffer[R]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let R=0;R<O.__webglColorRenderbuffer.length;R++)O.__webglColorRenderbuffer[R]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[R]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let F=P.textures;for(let R=0,w=F.length;R<w;R++){let z=i.get(F[R]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),s.memory.textures--),i.remove(F[R])}i.remove(P)})(T)}function _(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let P=E.source;delete d.get(P)[T.__cacheKey],s.memory.textures--}let L=0;function k(E,T){let P=i.get(E);if(E.isVideoTexture&&(function(O){let F=s.render.frame;h.get(O)!==F&&(h.set(O,F),O.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&P.__version!==E.version){let O=E.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void Q(P,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+T)}let B={[On]:n.REPEAT,[oo]:n.CLAMP_TO_EDGE,[vh]:n.MIRRORED_REPEAT},W={[ji]:n.NEAREST,[Xm]:n.NEAREST_MIPMAP_NEAREST,[Kl]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[cu]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},j={[n1]:n.NEVER,[l1]:n.ALWAYS,[i1]:n.LESS,[Bd]:n.LEQUAL,[r1]:n.EQUAL,[o1]:n.GEQUAL,[a1]:n.GREATER,[s1]:n.NOTEQUAL};function K(E,T){if(T.type!==di||e.has("OES_texture_float_linear")!==!1||T.magFilter!==pn&&T.magFilter!==cu&&T.magFilter!==Kl&&T.magFilter!==Qn&&T.minFilter!==pn&&T.minFilter!==cu&&T.minFilter!==Kl&&T.minFilter!==Qn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,B[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,B[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,B[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,W[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ji||T.minFilter!==Kl&&T.minFilter!==Qn||T.type===di&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function J(E,T){let P=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",b));let O=T.source,F=d.get(O);F===void 0&&(F={},d.set(O,F));let R=(function(w){let z=[];return z.push(w.wrapS),z.push(w.wrapT),z.push(w.wrapR||0),z.push(w.magFilter),z.push(w.minFilter),z.push(w.anisotropy),z.push(w.internalFormat),z.push(w.format),z.push(w.type),z.push(w.generateMipmaps),z.push(w.premultiplyAlpha),z.push(w.flipY),z.push(w.unpackAlignment),z.push(w.colorSpace),z.join()})(T);if(R!==E.__cacheKey){F[R]===void 0&&(F[R]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,P=!0),F[R].usedTimes++;let w=F[E.__cacheKey];w!==void 0&&(F[E.__cacheKey].usedTimes--,w.usedTimes===0&&_(T)),E.__cacheKey=R,E.__webglTexture=F[R].texture}return P}function Q(E,T,P){let O=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=n.TEXTURE_3D);let F=J(E,T),R=T.source;t.bindTexture(O,E.__webglTexture,n.TEXTURE0+P);let w=i.get(R);if(R.version!==w.__version||F===!0){t.activeTexture(n.TEXTURE0+P);let z=Dt.getPrimaries(Dt.workingColorSpace),H=T.colorSpace===la?null:Dt.getPrimaries(T.colorSpace),le=T.colorSpace===la||z===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let V=v(T.image,!1,r.maxTextureSize);V=X(T,V);let S=a.convert(T.format,T.colorSpace),A=a.convert(T.type),G,Z=x(T.internalFormat,S,A,T.colorSpace,T.isVideoTexture);K(O,T);let $=T.mipmaps,ne=T.isVideoTexture!==!0,fe=w.__version===void 0||F===!0,ve=R.dataReady,be=C(T,V);if(T.isDepthTexture)Z=M(T.format===hs,T.type),fe&&(ne?t.texStorage2D(n.TEXTURE_2D,1,Z,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,Z,V.width,V.height,0,S,A,null));else if(T.isDataTexture)if($.length>0){ne&&fe&&t.texStorage2D(n.TEXTURE_2D,be,Z,$[0].width,$[0].height);for(let re=0,Ae=$.length;re<Ae;re++)G=$[re],ne?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,G.width,G.height,S,A,G.data):t.texImage2D(n.TEXTURE_2D,re,Z,G.width,G.height,0,S,A,G.data);T.generateMipmaps=!1}else ne?(fe&&t.texStorage2D(n.TEXTURE_2D,be,Z,V.width,V.height),ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,S,A,V.data)):t.texImage2D(n.TEXTURE_2D,0,Z,V.width,V.height,0,S,A,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Z,$[0].width,$[0].height,V.depth);for(let re=0,Ae=$.length;re<Ae;re++)if(G=$[re],T.format!==xn)if(S!==null)if(ne){if(ve)if(T.layerUpdates.size>0){let Ie=qd(G.width,G.height,T.format,T.type);for(let Me of T.layerUpdates){let _e=G.data.subarray(Me*Ie/G.data.BYTES_PER_ELEMENT,(Me+1)*Ie/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Me,G.width,G.height,1,S,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,G.width,G.height,V.depth,S,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Z,G.width,G.height,V.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,G.width,G.height,V.depth,S,A,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Z,G.width,G.height,V.depth,0,S,A,G.data)}else{ne&&fe&&t.texStorage2D(n.TEXTURE_2D,be,Z,$[0].width,$[0].height);for(let re=0,Ae=$.length;re<Ae;re++)G=$[re],T.format!==xn?S!==null?ne?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,G.width,G.height,S,G.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Z,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,G.width,G.height,S,A,G.data):t.texImage2D(n.TEXTURE_2D,re,Z,G.width,G.height,0,S,A,G.data)}else if(T.isDataArrayTexture)if(ne){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Z,V.width,V.height,V.depth),ve)if(T.layerUpdates.size>0){let re=qd(V.width,V.height,T.format,T.type);for(let Ae of T.layerUpdates){let Ie=V.data.subarray(Ae*re/V.data.BYTES_PER_ELEMENT,(Ae+1)*re/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,V.width,V.height,1,S,A,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,S,A,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,V.width,V.height,V.depth,0,S,A,V.data);else if(T.isData3DTexture)ne?(fe&&t.texStorage3D(n.TEXTURE_3D,be,Z,V.width,V.height,V.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,S,A,V.data)):t.texImage3D(n.TEXTURE_3D,0,Z,V.width,V.height,V.depth,0,S,A,V.data);else if(T.isFramebufferTexture){if(fe)if(ne)t.texStorage2D(n.TEXTURE_2D,be,Z,V.width,V.height);else{let re=V.width,Ae=V.height;for(let Ie=0;Ie<be;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Z,re,Ae,0,S,A,null),re>>=1,Ae>>=1}}else if($.length>0){if(ne&&fe){let re=de($[0]);t.texStorage2D(n.TEXTURE_2D,be,Z,re.width,re.height)}for(let re=0,Ae=$.length;re<Ae;re++)G=$[re],ne?ve&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,S,A,G):t.texImage2D(n.TEXTURE_2D,re,Z,S,A,G);T.generateMipmaps=!1}else if(ne){if(fe){let re=de(V);t.texStorage2D(n.TEXTURE_2D,be,Z,re.width,re.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,S,A,V)}else t.texImage2D(n.TEXTURE_2D,0,Z,S,A,V);f(T)&&g(O),w.__version=R.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ae(E,T,P,O,F,R){let w=a.convert(P.format,P.colorSpace),z=a.convert(P.type),H=x(P.internalFormat,w,z,P.colorSpace),le=i.get(T),V=i.get(P);if(V.__renderTarget=T,!le.__hasExternalTextures){let S=Math.max(1,T.width>>R),A=Math.max(1,T.height>>R);F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?t.texImage3D(F,R,H,S,A,T.depth,0,w,z,null):t.texImage2D(F,R,H,S,A,0,w,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),oe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,F,V.__webglTexture,0,ie(T)):(F===n.TEXTURE_2D||F>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,F,V.__webglTexture,R),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,T,P){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let O=T.depthTexture,F=O&&O.isDepthTexture?O.type:null,R=M(T.stencilBuffer,F),w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=ie(T);oe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,z,R,T.width,T.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,z,R,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,R,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,E)}else{let O=T.textures;for(let F=0;F<O.length;F++){let R=O[F],w=a.convert(R.format,R.colorSpace),z=a.convert(R.type),H=x(R.internalFormat,w,z,R.colorSpace),le=ie(T);P&&oe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,H,T.width,T.height):oe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,H,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,H,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(E){let T=i.get(E),P=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let F=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",F)};O.addEventListener("dispose",F),T.__depthDisposeCallback=F}T.__boundDepthTexture=O}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");(function(O,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let R=i.get(F.depthTexture);R.__renderTarget=F,R.__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),k(F.depthTexture,0);let w=R.__webglTexture,z=ie(F);if(F.depthTexture.format===lo)oe(F)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(F.depthTexture.format!==hs)throw new Error("Unknown depthTexture format");oe(F)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(T.__webglFramebuffer,E)}else if(P){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[O],E,!1);else{let F=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,R)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,E,!1);else{let O=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,F)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let he=[],Y=[];function ie(E){return Math.min(r.maxSamples,E.samples)}function oe(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function X(E,T){let P=E.colorSpace,O=E.format,F=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||P!==ta&&P!==la&&(Dt.getTransfer(P)===qt?O===xn&&F===mr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),T}function de(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=L;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),L+=1,E},this.resetTextureUnits=function(){L=0},this.setTexture2D=k,this.setTexture2DArray=function(E,T){let P=i.get(E);E.version>0&&P.__version!==E.version?Q(P,E,T):t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(E,T){let P=i.get(E);E.version>0&&P.__version!==E.version?Q(P,E,T):t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(E,T){let P=i.get(E);E.version>0&&P.__version!==E.version?(function(O,F,R){if(F.image.length!==6)return;let w=J(O,F),z=F.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+R);let H=i.get(z);if(z.version!==H.__version||w===!0){t.activeTexture(n.TEXTURE0+R);let le=Dt.getPrimaries(Dt.workingColorSpace),V=F.colorSpace===la?null:Dt.getPrimaries(F.colorSpace),S=F.colorSpace===la||le===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let A=F.isCompressedTexture||F.image[0].isCompressedTexture,G=F.image[0]&&F.image[0].isDataTexture,Z=[];for(let _e=0;_e<6;_e++)Z[_e]=A||G?G?F.image[_e].image:F.image[_e]:v(F.image[_e],!0,r.maxCubemapSize),Z[_e]=X(F,Z[_e]);let $=Z[0],ne=a.convert(F.format,F.colorSpace),fe=a.convert(F.type),ve=x(F.internalFormat,ne,fe,F.colorSpace),be=F.isVideoTexture!==!0,re=H.__version===void 0||w===!0,Ae=z.dataReady,Ie,Me=C(F,$);if(K(n.TEXTURE_CUBE_MAP,F),A){be&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,ve,$.width,$.height);for(let _e=0;_e<6;_e++){Ie=Z[_e].mipmaps;for(let Ce=0;Ce<Ie.length;Ce++){let De=Ie[Ce];F.format!==xn?ne!==null?be?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,De.width,De.height,ne,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,ve,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,De.width,De.height,ne,fe,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,ve,De.width,De.height,0,ne,fe,De.data)}}}else{if(Ie=F.mipmaps,be&&re){Ie.length>0&&Me++;let _e=de(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(G){be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z[_e].width,Z[_e].height,ne,fe,Z[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,Z[_e].width,Z[_e].height,0,ne,fe,Z[_e].data);for(let Ce=0;Ce<Ie.length;Ce++){let De=Ie[Ce].image[_e].image;be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,De.width,De.height,ne,fe,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,ve,De.width,De.height,0,ne,fe,De.data)}}else{be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne,fe,Z[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,ne,fe,Z[_e]);for(let Ce=0;Ce<Ie.length;Ce++){let De=Ie[Ce];be?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,ne,fe,De.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,ve,ne,fe,De.image[_e])}}}f(F)&&g(n.TEXTURE_CUBE_MAP),H.__version=z.version,F.onUpdate&&F.onUpdate(F)}O.__version=F.version})(P,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(E,T,P){let O=i.get(E);T!==void 0&&ae(O.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&pe(E)},this.setupRenderTarget=function(E){let T=E.texture,P=i.get(E),O=i.get(T);E.addEventListener("dispose",D);let F=E.textures,R=E.isWebGLCubeRenderTarget===!0,w=F.length>1;if(w||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=T.version,s.memory.textures++),R){P.__webglFramebuffer=[];for(let z=0;z<6;z++)if(T.mipmaps&&T.mipmaps.length>0){P.__webglFramebuffer[z]=[];for(let H=0;H<T.mipmaps.length;H++)P.__webglFramebuffer[z][H]=n.createFramebuffer()}else P.__webglFramebuffer[z]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){P.__webglFramebuffer=[];for(let z=0;z<T.mipmaps.length;z++)P.__webglFramebuffer[z]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(w)for(let z=0,H=F.length;z<H;z++){let le=i.get(F[z]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&oe(E)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let z=0;z<F.length;z++){let H=F[z];P.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[z]);let le=a.convert(H.format,H.colorSpace),V=a.convert(H.type),S=x(H.internalFormat,le,V,H.colorSpace,E.isXRRenderTarget===!0),A=ie(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,A,S,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,P.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(P.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(R){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),K(n.TEXTURE_CUBE_MAP,T);for(let z=0;z<6;z++)if(T.mipmaps&&T.mipmaps.length>0)for(let H=0;H<T.mipmaps.length;H++)ae(P.__webglFramebuffer[z][H],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,H);else ae(P.__webglFramebuffer[z],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);f(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let z=0,H=F.length;z<H;z++){let le=F[z],V=i.get(le);t.bindTexture(n.TEXTURE_2D,V.__webglTexture),K(n.TEXTURE_2D,le),ae(P.__webglFramebuffer,E,le,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,0),f(le)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,O.__webglTexture),K(z,T),T.mipmaps&&T.mipmaps.length>0)for(let H=0;H<T.mipmaps.length;H++)ae(P.__webglFramebuffer[H],E,T,n.COLOR_ATTACHMENT0,z,H);else ae(P.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,z,0);f(T)&&g(z),t.unbindTexture()}E.depthBuffer&&pe(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let P=0,O=T.length;P<O;P++){let F=T[P];if(f(F)){let R=y(E),w=i.get(F).__webglTexture;t.bindTexture(R,w),g(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(oe(E)===!1){let T=E.textures,P=E.width,O=E.height,F=n.COLOR_BUFFER_BIT,R=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(E),z=T.length>1;if(z)for(let H=0;H<T.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let H=0;H<T.length;H++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(F|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(F|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[H]);let le=i.get(T[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,P,O,0,0,P,O,F,n.NEAREST),l===!0&&(he.length=0,Y.length=0,he.push(n.COLOR_ATTACHMENT0+H),E.depthBuffer&&E.resolveDepthBuffer===!1&&(he.push(R),Y.push(R),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let H=0;H<T.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,w.__webglColorRenderbuffer[H]);let le=i.get(T[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=oe}function _x(n,e){return{convert:function(t,i=la){let r,a=Dt.getTransfer(i);if(t===mr)return n.UNSIGNED_BYTE;if(t===uu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===du)return n.UNSIGNED_SHORT_5_5_5_1;if(t===cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===od)return n.BYTE;if(t===ld)return n.SHORT;if(t===So)return n.UNSIGNED_SHORT;if(t===hu)return n.INT;if(t===Ba)return n.UNSIGNED_INT;if(t===di)return n.FLOAT;if(t===En)return n.HALF_FLOAT;if(t===jm)return n.ALPHA;if(t===$m)return n.RGB;if(t===xn)return n.RGBA;if(t===Ym)return n.LUMINANCE;if(t===Zm)return n.LUMINANCE_ALPHA;if(t===lo)return n.DEPTH_COMPONENT;if(t===hs)return n.DEPTH_STENCIL;if(t===To)return n.RED;if(t===pu)return n.RED_INTEGER;if(t===Jm)return n.RG;if(t===hd)return n.RG_INTEGER;if(t===ud)return n.RGBA_INTEGER;if(t===fu||t===mu||t===gu||t===vu)if(a===qt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===fu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===mu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===gu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===fu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===mu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===gu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===vu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===dd||t===pd||t===fd||t===md){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===dd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===pd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===fd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===md)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===gd||t===vd||t===yd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===gd||t===vd)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===yd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===xd||t===_d||t===Md||t===bd||t===Sd||t===wd||t===Td||t===Ad||t===Ed||t===Cd||t===Rd||t===Ld||t===Pd||t===Id){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===xd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===_d)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Md)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Sd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===wd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Td)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ad)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ed)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Cd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Rd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ld)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Pd)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Id)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===yu||t===Dd||t===Ud){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===yu)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Dd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ud)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Km||t===zd||t===Fd||t===Nd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===yu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===zd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Fd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Nd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===wo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Mx={type:"move"},tc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},rp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Zt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends na{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new rp,f=t.getContextAttributes(),g=null,y=null,x=[],M=[],C=new Se,b=null,D=new wn;D.viewport=new Ze;let _=new wn;_.viewport=new Ze;let L=[D,_],k=new Yh,B=null,W=null;function j(Y){let ie=M.indexOf(Y.inputSource);if(ie===-1)return;let oe=x[ie];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,c||s),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",J);for(let Y=0;Y<x.length;Y++){let ie=M[Y];ie!==null&&(M[Y]=null,x[Y].disconnect(ie))}B=null,W=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function J(Y){for(let ie=0;ie<Y.removed.length;ie++){let oe=Y.removed[ie],X=M.indexOf(oe);X>=0&&(M[X]=null,x[X].disconnect(oe))}for(let ie=0;ie<Y.added.length;ie++){let oe=Y.added[ie],X=M.indexOf(oe);if(X===-1){for(let E=0;E<x.length;E++){if(E>=M.length){M.push(oe),X=E;break}if(M[E]===null){M[E]=oe,X=E;break}}if(X===-1)break}let de=x[X];de&&de.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=x[Y];return ie===void 0&&(ie=new tc,x[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=x[Y];return ie===void 0&&(ie=new tc,x[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=x[Y];return ie===void 0&&(ie=new tc,x[Y]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",K),r.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ie=null,oe=null,X=null;f.depth&&(X=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?hs:lo,oe=f.stencil?wo:Ba);let de={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(de),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:xn,type:mr,depthTexture:new Ul(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Q=new I,ae=new I;function ce(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ie=Y.near,oe=Y.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),k.near=_.near=D.near=ie,k.far=_.far=D.far=oe,B===k.near&&W===k.far||(r.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,W=k.far),D.layers.mask=2|Y.layers.mask,_.layers.mask=4|Y.layers.mask,k.layers.mask=D.layers.mask|_.layers.mask;let X=Y.parent,de=k.cameras;ce(k,X);for(let E=0;E<de.length;E++)ce(de[E],X);de.length===2?(function(E,T,P){Q.setFromMatrixPosition(T.matrixWorld),ae.setFromMatrixPosition(P.matrixWorld);let O=Q.distanceTo(ae),F=T.projectionMatrix.elements,R=P.projectionMatrix.elements,w=F[14]/(F[10]-1),z=F[14]/(F[10]+1),H=(F[9]+1)/F[5],le=(F[9]-1)/F[5],V=(F[8]-1)/F[0],S=(R[8]+1)/R[0],A=w*V,G=w*S,Z=O/(-V+S),$=Z*-V;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX($),E.translateZ(Z),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),F[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ne=w+Z,fe=z+Z,ve=A-$,be=G+(O-$),re=H*z/fe*ne,Ae=le*z/fe*ne;E.projectionMatrix.makePerspective(ve,be,re,Ae,ne,fe),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(k,D,_):k.projectionMatrix.copy(D.projectionMatrix),(function(E,T,P){P===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(P.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*co*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Y,k,X)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)};let pe=null,he=new V1;he.setAnimationLoop((function(Y,ie){if(h=ie.getViewerPose(c||s),m=ie,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let X=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,X=!0);for(let E=0;E<oe.length;E++){let T=oe[E],P=null;if(p!==null)P=p.getViewport(T);else{let F=u.getViewSubImage(d,T);P=F.viewport,E===0&&(e.setRenderTargetTextures(y,F.colorTexture,d.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(y))}let O=L[E];O===void 0&&(O=new wn,O.layers.enable(E),O.viewport=new Ze,L[E]=O),O.matrix.fromArray(T.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(T.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(P.x,P.y,P.width,P.height),E===0&&(k.matrix.copy(O.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),X===!0&&k.cameras.push(O)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")){let E=u.getDepthInformation(oe[0]);E&&E.isValid&&E.texture&&v.init(e,E,r.renderState)}}for(let oe=0;oe<x.length;oe++){let X=M[oe],de=x[oe];X!==null&&de!==void 0&&de.update(X,ie,c||s)}pe&&pe(Y,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null})),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}},Ss=new Tn,bx=new Ne;function Sx(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ai&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ai&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Ss.copy(l),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),r.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(Ss)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Gd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ai&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function wx(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let C=0,b=g.length;C<b;C++){let D=Array.isArray(g[C])?g[C]:[g[C]];for(let _=0,L=D.length;_<L;_++){let k=D[_],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,j=B.length;W<j;W++){let K=c(B[W]),J=y%x,Q=J%K.boundary,ae=J+Q;y+=Q,ae!==0&&x-ae<K.storage&&(y+=x-ae),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=K.storage}}}let M=y%x;M>0&&(y+=x-M),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,C=y.length;M<C;M++){let b=Array.isArray(y[M])?y[M]:[y[M]];for(let D=0,_=b.length;D<_;D++){let L=b[D];if(l(L,M,D,x)===!0){let k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],W=0;for(let j=0;j<B.length;j++){let K=B[j],J=c(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,k+W,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Su=class{constructor(e={}){let{canvas:t=c1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=oa,this.toneMappingExposure=1;let M=this,C=!1,b=0,D=0,_=null,L=-1,k=null,B=new Ze,W=new Ze,j=null,K=new Ye(0),J=0,Q=t.width,ae=t.height,ce=1,pe=null,he=null,Y=new Ze(0,0,Q,ae),ie=new Ze(0,0,Q,ae),oe=!1,X=new aa,de=!1,E=!1;this.transmissionResolutionScale=1;let T=new Ne,P=new Ne,O=new I,F=new Ze,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function z(){return _===null?ce:1}let H,le,V,S,A,G,Z,$,ne,fe,ve,be,re,Ae,Ie,Me,_e,Ce,De,Xe,it,Ge,at,ut,q=i;function Gt(U,se){return t.getContext(U,se)}try{let U={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",an,!1),q===null){let se="webgl2";if(q=Gt(se,U),q===null)throw Gt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function rn(){H=new ay(q),H.init(),Ge=new _x(q,H),le=new ty(q,H,e,Ge),V=new yx(q,H),le.reverseDepthBuffer&&d&&V.buffers.depth.setReversed(!0),S=new ly(q),A=new lx,G=new xx(q,H,V,A,le,Ge,S),Z=new iy(M),$=new ry(M),ne=new Z2(q),at=new Q2(q,ne),fe=new sy(q,ne,S,at),ve=new hy(q,fe,ne,S),De=new cy(q,le,G),Me=new ny(A),be=new ox(M,Z,$,H,le,at,Me),re=new Sx(M,A),Ae=new hx,Ie=new mx(H),Ce=new K2(M,Z,$,V,ve,p,l),_e=new gx(M,ve,le),ut=new wx(q,S,le,V),Xe=new ey(q,H,S),it=new oy(q,H,S),S.programs=be.programs,M.capabilities=le,M.extensions=H,M.properties=A,M.renderLists=Ae,M.shadowMap=_e,M.state=V,M.info=S}rn();let st=new ap(M,q);function Tt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let U=S.autoReset,se=_e.enabled,me=_e.autoUpdate,Te=_e.needsUpdate,ge=_e.type;rn(),S.autoReset=U,_e.enabled=se,_e.autoUpdate=me,_e.needsUpdate=Te,_e.type=ge}function an(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function mn(U){let se=U.target;se.removeEventListener("dispose",mn),(function(me){(function(Te){let ge=A.get(Te).programs;ge!==void 0&&(ge.forEach((function(Le){be.releaseProgram(Le)})),Te.isShaderMaterial&&be.releaseShaderCache(Te))})(me),A.remove(me)})(se)}function $n(U,se,me){U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=Ai,U.needsUpdate=!0,Ee(U,se,me),U.side=Mo,U.needsUpdate=!0,Ee(U,se,me),U.side=Wt):Ee(U,se,me)}this.xr=st,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let U=H.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=H.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(U){U!==void 0&&(ce=U,this.setSize(Q,ae,!1))},this.getSize=function(U){return U.set(Q,ae)},this.setSize=function(U,se,me=!0){st.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=U,ae=se,t.width=Math.floor(U*ce),t.height=Math.floor(se*ce),me===!0&&(t.style.width=U+"px",t.style.height=se+"px"),this.setViewport(0,0,U,se))},this.getDrawingBufferSize=function(U){return U.set(Q*ce,ae*ce).floor()},this.setDrawingBufferSize=function(U,se,me){Q=U,ae=se,ce=me,t.width=Math.floor(U*me),t.height=Math.floor(se*me),this.setViewport(0,0,U,se)},this.getCurrentViewport=function(U){return U.copy(B)},this.getViewport=function(U){return U.copy(Y)},this.setViewport=function(U,se,me,Te){U.isVector4?Y.set(U.x,U.y,U.z,U.w):Y.set(U,se,me,Te),V.viewport(B.copy(Y).multiplyScalar(ce).round())},this.getScissor=function(U){return U.copy(ie)},this.setScissor=function(U,se,me,Te){U.isVector4?ie.set(U.x,U.y,U.z,U.w):ie.set(U,se,me,Te),V.scissor(W.copy(ie).multiplyScalar(ce).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(U){V.setScissorTest(oe=U)},this.setOpaqueSort=function(U){pe=U},this.setTransparentSort=function(U){he=U},this.getClearColor=function(U){return U.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(U=!0,se=!0,me=!0){let Te=0;if(U){let ge=!1;if(_!==null){let Le=_.texture.format;ge=Le===ud||Le===hd||Le===pu}if(ge){let Le=_.texture.type,Oe=Le===mr||Le===Ba||Le===So||Le===wo||Le===uu||Le===du,ke=Ce.getClearColor(),Ke=Ce.getClearAlpha(),mt=ke.r,pt=ke.g,gt=ke.b;Oe?(m[0]=mt,m[1]=pt,m[2]=gt,m[3]=Ke,q.clearBufferuiv(q.COLOR,0,m)):(v[0]=mt,v[1]=pt,v[2]=gt,v[3]=Ke,q.clearBufferiv(q.COLOR,0,v))}else Te|=q.COLOR_BUFFER_BIT}se&&(Te|=q.DEPTH_BUFFER_BIT),me&&(Te|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Ce.dispose(),Ae.dispose(),Ie.dispose(),A.dispose(),Z.dispose(),$.dispose(),ve.dispose(),at.dispose(),ut.dispose(),be.dispose(),st.dispose(),st.removeEventListener("sessionstart",oi),st.removeEventListener("sessionend",gn),N.stop()},this.renderBufferDirect=function(U,se,me,Te,ge,Le){se===null&&(se=R);let Oe=ge.isMesh&&ge.matrixWorld.determinant()<0,ke=(function(Yt,bn,bi,Mt,ft){bn.isScene!==!0&&(bn=R),G.resetTextureUnits();let ar=bn.fog,o0=Mt.isMeshStandardMaterial?bn.environment:null,Gc=_===null?M.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:ta,Ma=(Mt.isMeshStandardMaterial?$:Z).get(Mt.envMap||o0),Ar=Mt.vertexColors===!0&&!!bi.attributes.color&&bi.attributes.color.itemSize===4,Gs=!!bi.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),qr=!!bi.morphAttributes.position,l0=!!bi.morphAttributes.normal,Hs=!!bi.morphAttributes.color,Cf=oa;Mt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(Cf=M.toneMapping));let Rf=bi.morphAttributes.position||bi.morphAttributes.normal||bi.morphAttributes.color,Yv=Rf!==void 0?Rf.length:0,At=A.get(Mt),Zv=g.state.lights;if(de===!0&&(E===!0||Yt!==k)){let Wi=Yt===k&&Mt.id===L;Me.setState(Mt,Yt,Wi)}let sr=!1;Mt.version===At.__version?At.needsLights&&At.lightsStateVersion!==Zv.state.version||At.outputColorSpace!==Gc||ft.isBatchedMesh&&At.batching===!1?sr=!0:ft.isBatchedMesh||At.batching!==!0?ft.isBatchedMesh&&At.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&At.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&At.instancing===!1?sr=!0:ft.isInstancedMesh||At.instancing!==!0?ft.isSkinnedMesh&&At.skinning===!1?sr=!0:ft.isSkinnedMesh||At.skinning!==!0?ft.isInstancedMesh&&At.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&At.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&At.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&At.instancingMorph===!1&&ft.morphTexture!==null||At.envMap!==Ma||Mt.fog===!0&&At.fog!==ar?sr=!0:At.numClippingPlanes===void 0||At.numClippingPlanes===Me.numPlanes&&At.numIntersection===Me.numIntersection?(At.vertexAlphas!==Ar||At.vertexTangents!==Gs||At.morphTargets!==qr||At.morphNormals!==l0||At.morphColors!==Hs||At.toneMapping!==Cf||At.morphTargetsCount!==Yv)&&(sr=!0):sr=!0:sr=!0:sr=!0:sr=!0:(sr=!0,At.__version=Mt.version);let rs=At.currentProgram;sr===!0&&(rs=Ee(Mt,bn,ft));let Lf=!1,dl=!1,c0=!1,Sn=rs.getUniforms(),ba=At.uniforms;if(V.useProgram(rs.program)&&(Lf=!0,dl=!0,c0=!0),Mt.id!==L&&(L=Mt.id,dl=!0),Lf||k!==Yt){V.buffers.depth.getReversed()?(T.copy(Yt.projectionMatrix),u1(T),d1(T),Sn.setValue(q,"projectionMatrix",T)):Sn.setValue(q,"projectionMatrix",Yt.projectionMatrix),Sn.setValue(q,"viewMatrix",Yt.matrixWorldInverse);let Wi=Sn.map.cameraPosition;Wi!==void 0&&Wi.setValue(q,O.setFromMatrixPosition(Yt.matrixWorld)),le.logarithmicDepthBuffer&&Sn.setValue(q,"logDepthBufFC",2/(Math.log(Yt.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Sn.setValue(q,"isOrthographic",Yt.isOrthographicCamera===!0),k!==Yt&&(k=Yt,dl=!0,c0=!0)}if(ft.isSkinnedMesh){Sn.setOptional(q,ft,"bindMatrix"),Sn.setOptional(q,ft,"bindMatrixInverse");let Wi=ft.skeleton;Wi&&(Wi.boneTexture===null&&Wi.computeBoneTexture(),Sn.setValue(q,"boneTexture",Wi.boneTexture,G))}ft.isBatchedMesh&&(Sn.setOptional(q,ft,"batchingTexture"),Sn.setValue(q,"batchingTexture",ft._matricesTexture,G),Sn.setOptional(q,ft,"batchingIdTexture"),Sn.setValue(q,"batchingIdTexture",ft._indirectTexture,G),Sn.setOptional(q,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Sn.setValue(q,"batchingColorTexture",ft._colorsTexture,G));let h0=bi.morphAttributes;h0.position===void 0&&h0.normal===void 0&&h0.color===void 0||De.update(ft,bi,rs),(dl||At.receiveShadow!==ft.receiveShadow)&&(At.receiveShadow=ft.receiveShadow,Sn.setValue(q,"receiveShadow",ft.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(ba.envMap.value=Ma,ba.flipEnvMap.value=Ma.isCubeTexture&&Ma.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&bn.environment!==null&&(ba.envMapIntensity.value=bn.environmentIntensity),dl&&(Sn.setValue(q,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&(or=c0,(Er=ba).ambientLightColor.needsUpdate=or,Er.lightProbe.needsUpdate=or,Er.directionalLights.needsUpdate=or,Er.directionalLightShadows.needsUpdate=or,Er.pointLights.needsUpdate=or,Er.pointLightShadows.needsUpdate=or,Er.spotLights.needsUpdate=or,Er.spotLightShadows.needsUpdate=or,Er.rectAreaLights.needsUpdate=or,Er.hemisphereLights.needsUpdate=or),ar&&Mt.fog===!0&&re.refreshFogUniforms(ba,ar),re.refreshMaterialUniforms(ba,Mt,ce,ae,g.state.transmissionRenderTarget[Yt.id]),Eo.upload(q,$e(At),ba,G));var Er,or;if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Eo.upload(q,$e(At),ba,G),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Sn.setValue(q,"center",ft.center),Sn.setValue(q,"modelViewMatrix",ft.modelViewMatrix),Sn.setValue(q,"normalMatrix",ft.normalMatrix),Sn.setValue(q,"modelMatrix",ft.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){let Wi=Mt.uniformsGroups;for(let u0=0,Jv=Wi.length;u0<Jv;u0++){let Pf=Wi[u0];ut.update(Pf,rs),ut.bind(Pf,rs)}}return rs})(U,se,me,Te,ge);V.setMaterial(Te,Oe);let Ke=me.index,mt=1;if(Te.wireframe===!0){if(Ke=fe.getWireframeAttribute(me),Ke===void 0)return;mt=2}let pt=me.drawRange,gt=me.attributes.position,St=pt.start*mt,Qt=(pt.start+pt.count)*mt;Le!==null&&(St=Math.max(St,Le.start*mt),Qt=Math.min(Qt,(Le.start+Le.count)*mt)),Ke!==null?(St=Math.max(St,0),Qt=Math.min(Qt,Ke.count)):gt!=null&&(St=Math.max(St,0),Qt=Math.min(Qt,gt.count));let li=Qt-St;if(li<0||li===1/0)return;let sn;at.setup(ge,Te,ke,me,Ke);let cn=Xe;if(Ke!==null&&(sn=ne.get(Ke),cn=it,cn.setIndex(sn)),ge.isMesh)Te.wireframe===!0?(V.setLineWidth(Te.wireframeLinewidth*z()),cn.setMode(q.LINES)):cn.setMode(q.TRIANGLES);else if(ge.isLine){let Yt=Te.linewidth;Yt===void 0&&(Yt=1),V.setLineWidth(Yt*z()),ge.isLineSegments?cn.setMode(q.LINES):ge.isLineLoop?cn.setMode(q.LINE_LOOP):cn.setMode(q.LINE_STRIP)}else ge.isPoints?cn.setMode(q.POINTS):ge.isSprite&&cn.setMode(q.TRIANGLES);if(ge.isBatchedMesh)if(ge._multiDrawInstances!==null)cn.renderMultiDrawInstances(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount,ge._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))cn.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let Yt=ge._multiDrawStarts,bn=ge._multiDrawCounts,bi=ge._multiDrawCount,Mt=Ke?ne.get(Ke).bytesPerElement:1,ft=A.get(Te).currentProgram.getUniforms();for(let ar=0;ar<bi;ar++)ft.setValue(q,"_gl_DrawID",ar),cn.render(Yt[ar]/Mt,bn[ar])}else if(ge.isInstancedMesh)cn.renderInstances(St,li,ge.count);else if(me.isInstancedBufferGeometry){let Yt=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,bn=Math.min(me.instanceCount,Yt);cn.renderInstances(St,li,bn)}else cn.render(St,li)},this.compile=function(U,se,me=null){me===null&&(me=U),g=Ie.get(me),g.init(se),x.push(g),me.traverseVisible((function(ge){ge.isLight&&ge.layers.test(se.layers)&&(g.pushLight(ge),ge.castShadow&&g.pushShadow(ge))})),U!==me&&U.traverseVisible((function(ge){ge.isLight&&ge.layers.test(se.layers)&&(g.pushLight(ge),ge.castShadow&&g.pushShadow(ge))})),g.setupLights();let Te=new Set;return U.traverse((function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let Le=ge.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let ke=Le[Oe];$n(ke,me,ge),Te.add(ke)}else $n(Le,me,ge),Te.add(Le)})),x.pop(),g=null,Te},this.compileAsync=function(U,se,me=null){let Te=this.compile(U,se,me);return new Promise((ge=>{function Le(){Te.forEach((function(Oe){A.get(Oe).currentProgram.isReady()&&Te.delete(Oe)})),Te.size!==0?setTimeout(Le,10):ge(U)}H.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)}))};let Ui=null;function oi(){N.stop()}function gn(){N.start()}let N=new V1;function ee(U,se,me,Te){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)me=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||X.intersectsSprite(U)){Te&&F.setFromMatrixPosition(U.matrixWorld).applyMatrix4(P);let Le=ve.update(U),Oe=U.material;Oe.visible&&f.push(U,Le,Oe,me,F.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||X.intersectsObject(U))){let Le=ve.update(U),Oe=U.material;if(Te&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),F.copy(U.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),F.copy(Le.boundingSphere.center)),F.applyMatrix4(U.matrixWorld).applyMatrix4(P)),Array.isArray(Oe)){let ke=Le.groups;for(let Ke=0,mt=ke.length;Ke<mt;Ke++){let pt=ke[Ke],gt=Oe[pt.materialIndex];gt&&gt.visible&&f.push(U,Le,gt,me,F.z,pt)}}else Oe.visible&&f.push(U,Le,Oe,me,F.z,null)}}let ge=U.children;for(let Le=0,Oe=ge.length;Le<Oe;Le++)ee(ge[Le],se,me,Te)}function ye(U,se,me,Te){let ge=U.opaque,Le=U.transmissive,Oe=U.transparent;g.setupLightsView(me),de===!0&&Me.setGlobalState(M.clippingPlanes,me),Te&&V.viewport(B.copy(Te)),ge.length>0&&we(ge,se,me),Le.length>0&&we(Le,se,me),Oe.length>0&&we(Oe,se,me),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ue(U,se,me,Te){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Te.id]===void 0&&(g.state.transmissionRenderTarget[Te.id]=new kn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?En:mr,minFilter:Qn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let ge=g.state.transmissionRenderTarget[Te.id],Le=Te.viewport||B;ge.setSize(Le.z*M.transmissionResolutionScale,Le.w*M.transmissionResolutionScale);let Oe=M.getRenderTarget();M.setRenderTarget(ge),M.getClearColor(K),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),w&&Ce.render(me);let ke=M.toneMapping;M.toneMapping=oa;let Ke=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),g.setupLightsView(Te),de===!0&&Me.setGlobalState(M.clippingPlanes,Te),we(U,me,Te),G.updateMultisampleRenderTarget(ge),G.updateRenderTargetMipmap(ge),H.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let pt=0,gt=se.length;pt<gt;pt++){let St=se[pt],Qt=St.object,li=St.geometry,sn=St.material,cn=St.group;if(sn.side===Wt&&Qt.layers.test(Te.layers)){let Yt=sn.side;sn.side=Ai,sn.needsUpdate=!0,Pe(Qt,me,Te,li,sn,cn),sn.side=Yt,sn.needsUpdate=!0,mt=!0}}mt===!0&&(G.updateMultisampleRenderTarget(ge),G.updateRenderTargetMipmap(ge))}M.setRenderTarget(Oe),M.setClearColor(K,J),Ke!==void 0&&(Te.viewport=Ke),M.toneMapping=ke}function we(U,se,me){let Te=se.isScene===!0?se.overrideMaterial:null;for(let ge=0,Le=U.length;ge<Le;ge++){let Oe=U[ge],ke=Oe.object,Ke=Oe.geometry,mt=Te===null?Oe.material:Te,pt=Oe.group;ke.layers.test(me.layers)&&Pe(ke,se,me,Ke,mt,pt)}}function Pe(U,se,me,Te,ge,Le){U.onBeforeRender(M,se,me,Te,ge,Le),U.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ge.onBeforeRender(M,se,me,Te,U,Le),ge.transparent===!0&&ge.side===Wt&&ge.forceSinglePass===!1?(ge.side=Ai,ge.needsUpdate=!0,M.renderBufferDirect(me,se,Te,ge,U,Le),ge.side=Mo,ge.needsUpdate=!0,M.renderBufferDirect(me,se,Te,ge,U,Le),ge.side=Wt):M.renderBufferDirect(me,se,Te,ge,U,Le),U.onAfterRender(M,se,me,Te,ge,Le)}function Ee(U,se,me){se.isScene!==!0&&(se=R);let Te=A.get(U),ge=g.state.lights,Le=g.state.shadowsArray,Oe=ge.state.version,ke=be.getParameters(U,ge.state,Le,se,me),Ke=be.getProgramCacheKey(ke),mt=Te.programs;Te.environment=U.isMeshStandardMaterial?se.environment:null,Te.fog=se.fog,Te.envMap=(U.isMeshStandardMaterial?$:Z).get(U.envMap||Te.environment),Te.envMapRotation=Te.environment!==null&&U.envMap===null?se.environmentRotation:U.envMapRotation,mt===void 0&&(U.addEventListener("dispose",mn),mt=new Map,Te.programs=mt);let pt=mt.get(Ke);if(pt!==void 0){if(Te.currentProgram===pt&&Te.lightsStateVersion===Oe)return $t(U,ke),pt}else ke.uniforms=be.getUniforms(U),U.onBeforeCompile(ke,M),pt=be.acquireProgram(ke,Ke),mt.set(Ke,pt),Te.uniforms=ke.uniforms;let gt=Te.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(gt.clippingPlanes=Me.uniform),$t(U,ke),Te.needsLights=(function(St){return St.isMeshLambertMaterial||St.isMeshToonMaterial||St.isMeshPhongMaterial||St.isMeshStandardMaterial||St.isShadowMaterial||St.isShaderMaterial&&St.lights===!0})(U),Te.lightsStateVersion=Oe,Te.needsLights&&(gt.ambientLightColor.value=ge.state.ambient,gt.lightProbe.value=ge.state.probe,gt.directionalLights.value=ge.state.directional,gt.directionalLightShadows.value=ge.state.directionalShadow,gt.spotLights.value=ge.state.spot,gt.spotLightShadows.value=ge.state.spotShadow,gt.rectAreaLights.value=ge.state.rectArea,gt.ltc_1.value=ge.state.rectAreaLTC1,gt.ltc_2.value=ge.state.rectAreaLTC2,gt.pointLights.value=ge.state.point,gt.pointLightShadows.value=ge.state.pointShadow,gt.hemisphereLights.value=ge.state.hemi,gt.directionalShadowMap.value=ge.state.directionalShadowMap,gt.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,gt.spotShadowMap.value=ge.state.spotShadowMap,gt.spotLightMatrix.value=ge.state.spotLightMatrix,gt.spotLightMap.value=ge.state.spotLightMap,gt.pointShadowMap.value=ge.state.pointShadowMap,gt.pointShadowMatrix.value=ge.state.pointShadowMatrix),Te.currentProgram=pt,Te.uniformsList=null,pt}function $e(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=Eo.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function $t(U,se){let me=A.get(U);me.outputColorSpace=se.outputColorSpace,me.batching=se.batching,me.batchingColor=se.batchingColor,me.instancing=se.instancing,me.instancingColor=se.instancingColor,me.instancingMorph=se.instancingMorph,me.skinning=se.skinning,me.morphTargets=se.morphTargets,me.morphNormals=se.morphNormals,me.morphColors=se.morphColors,me.morphTargetsCount=se.morphTargetsCount,me.numClippingPlanes=se.numClippingPlanes,me.numIntersection=se.numClipIntersection,me.vertexAlphas=se.vertexAlphas,me.vertexTangents=se.vertexTangents,me.toneMapping=se.toneMapping}N.setAnimationLoop((function(U){Ui&&Ui(U)})),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(U){Ui=U,st.setAnimationLoop(U),U===null?N.stop():N.start()},st.addEventListener("sessionstart",oi),st.addEventListener("sessionend",gn),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(se),se=st.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,se,_),g=Ie.get(U,x.length),g.init(se),x.push(g),P.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),X.setFromProjectionMatrix(P),E=this.localClippingEnabled,de=Me.init(this.clippingPlanes,E),f=Ae.get(U,y.length),f.init(),y.push(f),st.enabled===!0&&st.isPresenting===!0){let Le=M.xr.getDepthSensingMesh();Le!==null&&ee(Le,se,-1/0,M.sortObjects)}ee(U,se,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(pe,he),w=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,w&&Ce.addToRenderList(f,U),this.info.render.frame++,de===!0&&Me.beginShadows();let me=g.state.shadowsArray;_e.render(me,U,se),de===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Te=f.opaque,ge=f.transmissive;if(g.setupLights(),se.isArrayCamera){let Le=se.cameras;if(ge.length>0)for(let Oe=0,ke=Le.length;Oe<ke;Oe++)ue(Te,ge,U,Le[Oe]);w&&Ce.render(U);for(let Oe=0,ke=Le.length;Oe<ke;Oe++){let Ke=Le[Oe];ye(f,U,Ke,Ke.viewport)}}else ge.length>0&&ue(Te,ge,U,se),w&&Ce.render(U),ye(f,U,se);_!==null&&D===0&&(G.updateMultisampleRenderTarget(_),G.updateRenderTargetMipmap(_)),U.isScene===!0&&U.onAfterRender(M,U,se),at.resetDefaultState(),L=-1,k=null,x.pop(),x.length>0?(g=x[x.length-1],de===!0&&Me.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(U,se,me){A.get(U.texture).__webglTexture=se,A.get(U.depthTexture).__webglTexture=me;let Te=A.get(U);Te.__hasExternalTextures=!0,Te.__autoAllocateDepthBuffer=me===void 0,Te.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,se){let me=A.get(U);me.__webglFramebuffer=se,me.__useDefaultFramebuffer=se===void 0};let Ft=q.createFramebuffer();this.setRenderTarget=function(U,se=0,me=0){_=U,b=se,D=me;let Te=!0,ge=null,Le=!1,Oe=!1;if(U){let ke=A.get(U);if(ke.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(q.FRAMEBUFFER,null),Te=!1;else if(ke.__webglFramebuffer===void 0)G.setupRenderTarget(U);else if(ke.__hasExternalTextures)G.rebindTextures(U,A.get(U.texture).__webglTexture,A.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let pt=U.depthTexture;if(ke.__boundDepthTexture!==pt){if(pt!==null&&A.has(pt)&&(U.width!==pt.image.width||U.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(U)}}let Ke=U.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Oe=!0);let mt=A.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(ge=Array.isArray(mt[se])?mt[se][me]:mt[se],Le=!0):ge=U.samples>0&&G.useMultisampledRTT(U)===!1?A.get(U).__webglMultisampledFramebuffer:Array.isArray(mt)?mt[me]:mt,B.copy(U.viewport),W.copy(U.scissor),j=U.scissorTest}else B.copy(Y).multiplyScalar(ce).floor(),W.copy(ie).multiplyScalar(ce).floor(),j=oe;if(me!==0&&(ge=Ft),V.bindFramebuffer(q.FRAMEBUFFER,ge)&&Te&&V.drawBuffers(U,ge),V.viewport(B),V.scissor(W),V.setScissorTest(j),Le){let ke=A.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke.__webglTexture,me)}else if(Oe){let ke=A.get(U.texture),Ke=se;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,ke.__webglTexture,me,Ke)}else if(U!==null&&me!==0){let ke=A.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ke.__webglTexture,me)}L=-1},this.readRenderTargetPixels=function(U,se,me,Te,ge,Le,Oe){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=A.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){V.bindFramebuffer(q.FRAMEBUFFER,ke);try{let Ke=U.texture,mt=Ke.format,pt=Ke.type;if(!le.textureFormatReadable(mt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(pt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=U.width-Te&&me>=0&&me<=U.height-ge&&q.readPixels(se,me,Te,ge,Ge.convert(mt),Ge.convert(pt),Le)}finally{let Ke=_!==null?A.get(_).__webglFramebuffer:null;V.bindFramebuffer(q.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(U,se,me,Te,ge,Le,Oe){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=A.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){let Ke=U.texture,mt=Ke.format,pt=Ke.type;if(!le.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=U.width-Te&&me>=0&&me<=U.height-ge){V.bindFramebuffer(q.FRAMEBUFFER,ke);let gt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,gt),q.bufferData(q.PIXEL_PACK_BUFFER,Le.byteLength,q.STREAM_READ),q.readPixels(se,me,Te,ge,Ge.convert(mt),Ge.convert(pt),0);let St=_!==null?A.get(_).__webglFramebuffer:null;V.bindFramebuffer(q.FRAMEBUFFER,St);let Qt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await h1(q,Qt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,gt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Le),q.deleteBuffer(gt),q.deleteSync(Qt),Le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,se=null,me=0){U.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,U=arguments[1]);let Te=Math.pow(2,-me),ge=Math.floor(U.image.width*Te),Le=Math.floor(U.image.height*Te),Oe=se!==null?se.x:0,ke=se!==null?se.y:0;G.setTexture2D(U,0),q.copyTexSubImage2D(q.TEXTURE_2D,me,0,0,Oe,ke,ge,Le),V.unbindTexture()};let Yn=q.createFramebuffer(),vn=q.createFramebuffer();this.copyTextureToTexture=function(U,se,me=null,Te=null,ge=0,Le=null){let Oe,ke,Ke,mt,pt,gt,St,Qt,li;U.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),Te=arguments[0]||null,U=arguments[1],se=arguments[2],Le=arguments[3]||0,me=null),Le===null&&(ge!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ge,ge=0):Le=0);let sn=U.isCompressedTexture?U.mipmaps[Le]:U.image;if(me!==null)Oe=me.max.x-me.min.x,ke=me.max.y-me.min.y,Ke=me.isBox3?me.max.z-me.min.z:1,mt=me.min.x,pt=me.min.y,gt=me.isBox3?me.min.z:0;else{let Ar=Math.pow(2,-ge);Oe=Math.floor(sn.width*Ar),ke=Math.floor(sn.height*Ar),Ke=U.isDataArrayTexture?sn.depth:U.isData3DTexture?Math.floor(sn.depth*Ar):1,mt=0,pt=0,gt=0}Te!==null?(St=Te.x,Qt=Te.y,li=Te.z):(St=0,Qt=0,li=0);let cn=Ge.convert(se.format),Yt=Ge.convert(se.type),bn;se.isData3DTexture?(G.setTexture3D(se,0),bn=q.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(G.setTexture2DArray(se,0),bn=q.TEXTURE_2D_ARRAY):(G.setTexture2D(se,0),bn=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,se.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,se.unpackAlignment);let bi=q.getParameter(q.UNPACK_ROW_LENGTH),Mt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ft=q.getParameter(q.UNPACK_SKIP_PIXELS),ar=q.getParameter(q.UNPACK_SKIP_ROWS),o0=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,sn.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,sn.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,mt),q.pixelStorei(q.UNPACK_SKIP_ROWS,pt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,gt);let Gc=U.isDataArrayTexture||U.isData3DTexture,Ma=se.isDataArrayTexture||se.isData3DTexture;if(U.isDepthTexture){let Ar=A.get(U),Gs=A.get(se),qr=A.get(Ar.__renderTarget),l0=A.get(Gs.__renderTarget);V.bindFramebuffer(q.READ_FRAMEBUFFER,qr.__webglFramebuffer),V.bindFramebuffer(q.DRAW_FRAMEBUFFER,l0.__webglFramebuffer);for(let Hs=0;Hs<Ke;Hs++)Gc&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,A.get(U).__webglTexture,ge,gt+Hs),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,A.get(se).__webglTexture,Le,li+Hs)),q.blitFramebuffer(mt,pt,Oe,ke,St,Qt,Oe,ke,q.DEPTH_BUFFER_BIT,q.NEAREST);V.bindFramebuffer(q.READ_FRAMEBUFFER,null),V.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ge!==0||U.isRenderTargetTexture||A.has(U)){let Ar=A.get(U),Gs=A.get(se);V.bindFramebuffer(q.READ_FRAMEBUFFER,Yn),V.bindFramebuffer(q.DRAW_FRAMEBUFFER,vn);for(let qr=0;qr<Ke;qr++)Gc?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ar.__webglTexture,ge,gt+qr):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ar.__webglTexture,ge),Ma?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gs.__webglTexture,Le,li+qr):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Gs.__webglTexture,Le),ge!==0?q.blitFramebuffer(mt,pt,Oe,ke,St,Qt,Oe,ke,q.COLOR_BUFFER_BIT,q.NEAREST):Ma?q.copyTexSubImage3D(bn,Le,St,Qt,li+qr,mt,pt,Oe,ke):q.copyTexSubImage2D(bn,Le,St,Qt,mt,pt,Oe,ke);V.bindFramebuffer(q.READ_FRAMEBUFFER,null),V.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ma?U.isDataTexture||U.isData3DTexture?q.texSubImage3D(bn,Le,St,Qt,li,Oe,ke,Ke,cn,Yt,sn.data):se.isCompressedArrayTexture?q.compressedTexSubImage3D(bn,Le,St,Qt,li,Oe,ke,Ke,cn,sn.data):q.texSubImage3D(bn,Le,St,Qt,li,Oe,ke,Ke,cn,Yt,sn):U.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Le,St,Qt,Oe,ke,cn,Yt,sn.data):U.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Le,St,Qt,sn.width,sn.height,cn,sn.data):q.texSubImage2D(q.TEXTURE_2D,Le,St,Qt,Oe,ke,cn,Yt,sn);q.pixelStorei(q.UNPACK_ROW_LENGTH,bi),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Mt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ft),q.pixelStorei(q.UNPACK_SKIP_ROWS,ar),q.pixelStorei(q.UNPACK_SKIP_IMAGES,o0),Le===0&&se.generateMipmaps&&q.generateMipmap(bn),V.unbindTexture()},this.copyTextureToTexture3D=function(U,se,me=null,Te=null,ge=0){return U.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,Te=arguments[1]||null,U=arguments[2],se=arguments[3],ge=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,se,me,Te,ge)},this.initRenderTarget=function(U){A.get(U).__webglFramebuffer===void 0&&G.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?G.setTextureCube(U,0):U.isData3DTexture?G.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?G.setTexture2DArray(U,0):G.setTexture2D(U,0),V.unbindTexture()},this.resetState=function(){b=0,D=0,_=null,V.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Tx=[.0091,.0097,.009,.0073];async function j1(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=66").then(Hc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new ms,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?yn:la,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var op=8,lp=.043;function $1(n){let e=[],t=[],i=new I,r=new I,a=new I(0,1,0),s=new ot,o=new I;for(let c=0;c<op;c++)if(t.push(new Ne),c){let h=new Kn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<op;u++){let d=u/op;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-lp*(1-d)*(1-d)).addScaledVector(a,lp*d*d).addScaledVector(r,lp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function Y1(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new dt;return l.setAttribute("position",new rt(i,3)),l.setAttribute("normal",new rt(r,3)),l.setAttribute("uv",new rt(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new rt(a,4)),l.setAttribute("skinWeight",new rt(s,4)),l.setIndex(new rt(o,1)),l}function Z1(n,e={}){let t=new Et({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Se(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Ze(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function X1(n,e,t,i){let r=n.meta.rig,a=new I(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new I(e*m[0],m[1]-r.wrist[1],m[2])),u=new ot,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new ot().setFromUnitVectors(a,v.clone().normalize()),y=new Kn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new I(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:Tx[c])*.77,anchor:h[0].clone()})}),s}function J1(n,e,t,i,r,a,s){let o=new Kn,l=new Kn,c=new Kn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new ra(new dt);u.add(o),X1(n,e,c,h),u.bind(new Pr(h));let d=[t,i,r],p=X1(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Pr(d,m),new Ne),p}var lt=(n=0,e=0,t=0)=>new I(n,e,t),Ki=Math.PI/180,Do=en.clamp,Uo=(n,e,t)=>en.smoothstep(t,n,e),cp=lt(1,0,0),Ur=lt(0,1,0),iS=lt(0,0,1);function bt(n,e,t=20,i=0,r=.4,a=null){let s=lt(...n).normalize(),o=lt(...e).normalize(),l=s.angleTo(o)/Ki,c=a?lt(...a):l>20?s.clone().cross(o):lt(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var Rt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Ro=[.035,7,0,0,0,.5,0,0,0],Lo=bt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),fi=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Po=[-1,0,0],Ga={dig:{keys:[Rt(-1,Ro,Lo),Rt(-.72,[.1,16,0,0,0,.5,0,0,0],bt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),Rt(-.44,[.25,32,0,0,0,.5,0,.02,.12],bt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Po)),Rt(-.25,[.27,34,0,0,0,.5,0,.03,.82],bt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Po)),Rt(-.11,[.245,28,0,0,0,.5,0,.04,1],bt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Po)),Rt(0,[.185,20,0,0,0,.5,0,.06,1],bt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Po)),Rt(.13,[.09,17,0,0,0,.5,0,.09,1],bt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Po)),Rt(.3,[.05,12,0,0,0,.5,0,.07,.8],bt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Po)),Rt(.52,[.04,9,0,0,0,.5,0,.02,.1],bt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),Rt(.95,Ro,Lo)],steps:[fi("L",-.74,-.52,.31,.1,8),fi("R",-.66,-.44,-.31,-.02,-8),fi("L",.34,.58,.17,.04),fi("R",.55,.78,-.17,0)]},set:{keys:[Rt(-1,Ro,Lo),Rt(-.78,[.045,5,0,0,0,.5,0,0,0],bt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),Rt(-.56,[.07,-1,0,0,0,.5,0,0,0],bt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),Rt(-.34,[.13,-4,0,0,0,.5,0,.01,0],bt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),Rt(-.1,[.165,-5,0,0,0,.5,0,.02,0],bt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),Rt(0,[.13,-3,0,0,0,.5,0,.03,0],bt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),Rt(.07,[.06,0,0,0,0,.5,0,.05,0],bt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),Rt(.17,[-.02,2,0,0,0,.5,0,.07,0],bt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),Rt(.34,[0,4,0,0,0,.5,0,.07,0],bt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),Rt(.56,[.03,6,0,0,0,.5,0,.03,0],bt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),Rt(.95,Ro,Lo)],steps:[fi("L",-1.16,-1,.19,.02,0,.035),fi("R",-1.02,-.86,-.19,.03,0,.035),fi("L",-.8,-.58,.25,-.03,6),fi("R",-.6,-.38,-.25,.08,-4),fi("L",.42,.64,.17,.02),fi("R",.62,.82,-.17,0)]},spike:{keys:[Rt(-1.45,Ro,Lo),Rt(-1.18,[.05,6,0,0,0,.5,0,0,0],bt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),Rt(-.88,[.05,0,0,-4,-6,.58,0,0,0],bt([.16,.2,.97],[-.1,.9,.42],65,8,.3),bt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),Rt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],bt([.08,.52,.85],[.02,.8,.6],72,4,.2),bt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),Rt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],bt([.05,.6,.8],[.03,.76,.65],75,0,.18),bt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),Rt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],bt([.1,.3,.95],[-.02,.55,.84],70,0,.25),bt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),Rt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],bt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),bt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),Rt(0,[.03,8,-9,4,12,.2,0,.12,0],bt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),bt([.44,.76,.47],[.05,.93,.36],4,8,.12)),Rt(.07,[.035,15,-8,9,22,.16,0,.14,0],bt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),bt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),Rt(.17,[.05,21,-5,12,30,.14,0,.15,0],bt([.25,-.88,.4],[-.3,0,.95],40,0,.7),bt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),Rt(.32,[.06,20,-2,10,28,.22,0,.13,0],bt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),bt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),Rt(.62,[.045,11,0,4,8,.45,0,.04,0],bt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),bt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),Rt(1.05,Ro,Lo)],steps:[fi("R",-1.12,-.86,-.17,-.16,-14),fi("L",-.62,-.26,.13,.4,2,.07),fi("R",.13,.44,-.17,.3,0,.075),fi("L",.52,.76,.17,.1),fi("R",.78,1,-.17,0),fi("L",.98,1.18,.17,0)]}},gr=29,Au=9,eg=10;for(let n of Object.values(Ga)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(gr));for(let i=0;i<gr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function rc(n,e,t){let i=Ga[n],r=i.keys;e=Do(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<gr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var hp=class{constructor(){this.out=new Float64Array(gr),this.off=new Float64Array(gr),this.a=new Float64Array(gr),this.b=new Float64Array(gr),this.fresh=!0}raw(e,t,i,r){rc(e,t,this.a),rc(i,-r,this.b);let a=Ga[i],s=Uo(a.start,a.start+.3,-r);for(let o=0;o<gr;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<gr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<gr;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Hn=lt(),Va=lt(),ei=lt(),nc=new ot,Ax=new Ne,Ex=()=>({u:lt(),h:lt(),f:lt(),g:lt(),n:lt(),shoulder:lt(),elbow:lt(),wrist:lt(),curl:.4,pron:0,ext:0});function Cx(n,e,t,i,r,a,s){let o=e>0?Au:Au+eg;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Ur,a),s.h.applyAxisAngle(Ur,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Ki),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),tg(s,e),s}function tg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Ki),Hn.crossVectors(n.f,Va.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Hn,n.ext*Ki),n.n.applyAxisAngle(Hn,n.ext*Ki)}function up(n,e,t,i,r){Hn.copy(t).sub(n.shoulder);let a=Do(Hn.length(),Math.abs(i-r)+.02,(i+r)*.9985);Hn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));ei.copy(n.h).addScaledVector(Hn,-n.h.dot(Hn)).normalize(),Va.crossVectors(Hn,ei).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Hn,s).addScaledVector(Va,o),n.wrist.copy(n.shoulder).addScaledVector(Hn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),ei.crossVectors(n.u,n.f),ei.lengthSq()>.004?(ei.normalize(),ei.dot(n.h)<0&&ei.negate(),n.h.copy(ei)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),tg(n,e)}function K1(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=lt(1,0,0).applyAxisAngle(Ur,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=Do(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));up(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function ic(n,e,t,i,r=lt()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Ur.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Hn.set(0,i*.5,i*.42))}var dp=(n,e,t)=>Math.max(n==="set"?Uo(-.48,-.04,-t):Uo(-.17,-.01,-t),0),Io=(n,e,t)=>(Hn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Va.crossVectors(n,Hn),t.setFromRotationMatrix(Ax.makeBasis(n,Hn,Va))),Tu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],Q1=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],ac=class{constructor(e,t,i,r=null){this.H=i,this.corrL=lt(),this.corrR=lt(),this.onStep=null;let a=t.joints,s=h=>lt(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[lt(0,.52,-.012),lt(0,.585,-.012),lt(0,.69,-.018),lt(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new An,this.root.scale.setScalar(i),e.add(this.root),this.bones=Tu.map(h=>{let u=new Kn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=Q1[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Pr(this.bones,l.map(h=>new Ne().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Tu.map(()=>new ot),this.P=Tu.map(()=>lt()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>Io(h,u,new ot).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},C=lt(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,C),iff:c(M.f,C),ig:c(M.g,lt(-u,0,0)),it:c(M.t,cp),is:c(M.s,cp),du:M.u,arm:Ex(),foot:{p:lt(u*.17,0,0),a:lt(u*.17,0,0),b:lt(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new hp,this.hip=lt(0,0,0),this.anchor=lt(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Ur,this.face).add(Va.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,C]of Ga[f].steps.entries()){if(x!==C.t0<0||g<C.t0||g>C.t1)continue;let b=this.side[C.f].foot,D=y+":"+M;if(b.id===D)continue;b.id=D,b.goal={x:C.x,z:C.z,yaw:C.yaw*Ki};let _=h(b.goal,lt()),L=b.p.distanceTo(_);this.begin(b,_,b.goal.yaw+this.face,Math.max(C.t1-g,.13+L*.22),Math.max(.022,Math.min(C.h,.03+L*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,lt()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=f[y].clampLength(0,this.run?1.05:.6),C=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+C*.105:(.14+C*.25)*u,.02+C*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Do(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,ei),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(Tu.map((he,Y)=>[he,Y])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*Ki,g=e[2]*Ki,y=e[3]*Ki+this.face,x=e[4]*Ki,M=e[5],C=lt(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Ur,this.face),b=p.p.x+(m.p.x-p.p.x)*M+C.x,D=p.p.z+(m.p.z-p.p.z)*M+C.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(b-this.hip.x)*_,this.hip.z+=(D-this.hip.z)*_;let L=this.rest[0].y*c-v,k=new Tn(0,0,0,"YXZ");o[0].setFromEuler(k.set(f*.35,y,g*.4)),o[1].setFromEuler(k.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(k.set(f,y+x,g)),l[0].set(this.hip.x,L,this.hip.z);let B=(he,Y)=>l[he].copy(u[he]).multiplyScalar(c).applyQuaternion(o[Y]).add(l[Y]);B(1,0),B(2,1),B(3,2),ei.copy(i).sub(l[3]);let W=this.face+Do(Math.atan2(ei.x,Math.max(.15,ei.z))-this.face,-1,1),j=Do(-Math.atan2(ei.y-.1,Math.hypot(ei.x,ei.z)),-.85,.55),K=t>=1?1:1-Math.exp(-t*11);this.headY+=(W-this.headY)*K,this.headP+=(j-this.headP)*K,o[3].setFromEuler(k.set(this.headP*.9,this.headY*.85,g*.3));let J=y+x;for(let he of["L","R"]){let Y=h[he],ie=d["up"+he],oe=Y.s>0?Au:Au+eg,X=Uo(-.3,.8,e[oe+1]),de=Uo(.3,1,e[oe+2]);s[ie].position.copy(u[ie]).add(ei.set(-Y.s*(this.med*X+.022*e[8]),.026*X,.016*de+.02*e[8])),l[ie].copy(s[ie].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),Cx(e,Y.s,l[ie],Y.lu,Y.lf,J,Y.arm)}let Q=h.L.arm,ae=h.R.arm,ce=h.L.lu,pe=h.L.lf;K1(Q,ae,e[8],ce,pe,J);{let he=lt();r&&a>0&&he.copy(r.p).sub(ic(r.act,Q,ae,r.r,lt())).clampLength(0,.4).multiplyScalar(a);let Y=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let ie=he.clone(),oe=he;if(r?.act==="spike"&&ie.set(0,0,0),r?.act==="set"&&a>0)for(let[X,de,E]of[[Q,1,ie],[ae,-1,oe]])E.set(de*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(X.wrist).addScaledVector(X.g,-.09).addScaledVector(X.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(oe,Y),this.corrL.lerp(ie,Y);for(let[X,de,E]of[[Q,1,this.corrL],[ae,-1,this.corrR]])if(E.lengthSq()>1e-7){let T=X.wrist.clone().sub(X.shoulder),P=T.length(),O=T.clone().add(E),F=O.length();up(X,de,O.setLength(F+(P-F)*Math.min(1,e[8])).add(X.shoulder),ce,pe)}if(r&&a>.6&&r.act!=="set")for(let X=0;X<4;X++){let de=r.p.clone().sub(ic(r.act,Q,ae,r.r,lt())).clampLength(0,.25).multiplyScalar(Uo(.6,1,a));if(r.act==="dig"){let E=Q.wrist.clone().add(ae.wrist).sub(Q.shoulder).sub(ae.shoulder).normalize();de.addScaledVector(E,-de.dot(E))}if(de.lengthSq()<1e-6)break;for(let[E,T]of r.act==="spike"?[[ae,-1]]:[[Q,1],[ae,-1]]){let P=E.wrist.clone().sub(E.shoulder),O=P.length(),F=P.add(de),R=F.length();up(E,T,F.setLength(R+(O-R)*Math.min(1,e[8])).add(E.shoulder),ce,pe)}}e[8]>.01&&K1(Q,ae,Math.min(1,e[8]),ce,pe,J,!0)}for(let he of["L","R"]){let Y=h[he],ie=Y.arm,oe=d["up"+he],X=Io(ie.u,ie.h,new ot).multiply(Y.iu),de=lt(Y.s,0,0),E=new ot().setFromUnitVectors(de,ie.u).multiply(nc.setFromUnitVectors(Y.du,de));o[oe].copy(E).slerp(X,.55),ei.copy(Y.du).applyQuaternion(o[oe]),o[oe].premultiply(nc.setFromUnitVectors(ei,ie.u)),o[oe+1].copy(X);let T=Io(ie.f,ie.h,new ot).multiply(Y.iff);o[oe+2].copy(T),o[oe+3].copy(nc.setFromAxisAngle(ie.f,Y.s*ie.pron*Ki*.6)).multiply(T),o[oe+4].copy(Io(ie.g,ie.n,new ot).multiply(Y.ig))}for(let he of["L","R"]){let Y=h[he],ie=Y.foot,oe=d["thigh"+he],X=new ot().setFromAxisAngle(Ur,ie.yaw),de=.066*c,E=.047*c;l[oe].copy(u[oe]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let T=ie.p.clone();this.air>0&&T.add(Va.set(0,this.air*(he==="R"?.24:.13),-this.air*(he==="R"?.36:.2)).applyAxisAngle(Ur,this.face));let P=ie.lift,O=(Y.lt+Y.ls)*.993,F=lt();for(let G=0;G<56&&(F.set(0,E*Math.cos(P)+de*Math.sin(P),de+E*Math.sin(P)-de*Math.cos(P)).applyQuaternion(X).add(T),F.z+=Y.rz*.4,!(F.distanceTo(l[oe])<=O));G++)P+=.02;let R=ie.smooth??P;ie.smooth=R+(P-R)*(t>=1?1:1-Math.exp(-t*26)),P=ie.smooth+this.air*(he==="R"?.85:.6),F.set(0,E*Math.cos(P)+de*Math.sin(P),de+E*Math.sin(P)-de*Math.cos(P)).applyQuaternion(X).add(T),F.z+=Y.rz*.4,Hn.copy(F).sub(l[oe]);let w=Math.min(Hn.length(),O);Hn.normalize();let z=Hn.clone(),H=(Y.lt**2-Y.ls**2+w*w)/(2*w),le=Math.sqrt(Math.max(0,Y.lt**2-H*H)),V=lt(Y.s*.16,0,1).applyAxisAngle(Ur,(ie.yaw+y)*.5);V.addScaledVector(z,-V.dot(z)).normalize();let S=l[oe].clone().addScaledVector(z,H).addScaledVector(V,le),A=V.clone().cross(z).normalize();o[oe].copy(Io(S.clone().sub(l[oe]).normalize(),A,new ot).multiply(Y.it)),o[oe+1].copy(Io(F.clone().sub(S).normalize(),A,new ot).multiply(Y.is)),o[oe+2].copy(X).multiply(nc.setFromAxisAngle(cp,P))}s[0].position.copy(l[0]).divideScalar(c);for(let he=0;he<s.length;he++){let Y=Q1[he];Y<0?s[he].quaternion.copy(o[he]):s[he].quaternion.copy(nc.copy(o[Y]).invert()).multiply(o[he])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;c[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Ga[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Ur,this.face).add(Va.set(t,0,i)),f.yaw=g.yaw*Ki+this.face,f.lift=0}let p=rc(e,0,new Float64Array(gr));this.pose(p,1,lt(0,2,3),null,0);let m=ic(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[c[v][1],c[v][2]],f.p.copy(c[v][0]),f.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var sc=(...n)=>({value:new I(...n)}),Fr={orSole:sc(1,1,1),orVetri:sc(1,1,1),orScena:sc(1,1,1),orCielo:sc(1,1,1),orMare:sc(1,1,1)},zo={arena:"giorno",roma:"sera",cervia:"sera"},zr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Eu=Math.PI/180,Fo=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(Fo=n)}catch{}function Rx(){if(!Fo)return new Date;if(/^\d+(\.\d+)?$/.test(Fo)){let e=new Date,t=+Fo;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(Fo);return isNaN(n)?new Date:n}function ng(n=Rx()){let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,l=(o-12)*15*Eu,c=-23.44*Eu*Math.cos(2*Math.PI*(t+10)/365),h=42.5*Eu;return Math.asin(Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(l))/Eu}var ig=n=>{Fo=n==null?null:String(n)},ca=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),Lx=()=>ng()<1.5,pp=n=>zo[n]&&zo[n]==="sera"===Lx()?"2":"",Cu={el:40,sera:!1};function rg(n,e=""){let t=ng(),i=Fr,r=(c,h)=>i[c].value.set(...h),a=!!zo[n]&&zo[n]==="sera"==(e==="2");Cu.el=t,Cu.sera=t<1.5;let s=zr(-1,9,t),o=ca([1.05,.5,.2],[1,1,1],zr(3,24,t));r("orSole",zo[n]?a?[0,0,0]:o:o.map(c=>c*s));let l=ca([.8,.45,.23],[1,1,1],zr(4,19,t));if(l=ca([.16,.21,.4],l,zr(-3,6,t)),l=ca([.006,.009,.02],l,zr(-9,-3,t)),r("orVetri",l),!zo[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let c=ca([.05,.075,.105],[1,1,1],zr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",c),r("orVetri",c),r("orMare",ca([.05,.06,.08],[.16,.2,.3],zr(-11,-3,t)))}else{let c=ca([.98,.66,.42],[1,1,1],zr(2,20,t));r("orScena",c),r("orVetri",ca([.96,.74,.58],[1,1,1],zr(2,20,t)).map((h,u)=>h/c[u])),r("orCielo",ca([.96,.74,.58],[1,1,1],zr(2,20,t))),r("orMare",c)}}var As=21,fp=6,Px=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],Ix=[[50.13,0],[49.37,11.21],[47.11,22.09],[43.42,32.3],[38.42,41.53]],Dx=Ix.flatMap(([n,e])=>[[1,1],[1,-1],[-1,1],[-1,-1]].filter(([,t])=>e||t>0).map(([t,i])=>{let r=Math.hypot(n,25.75,.78*e);return[t*n,25.75,-3.75+i*e,-t*n/r,-25.75/r,-i*.78*e/r]})),Ux={arena:{q:[1.21,.31,.175,1.1],l:Dx},roma2:{q:[1.37,.76,.25,1.9],l:[[-37.6,26.92,-18.6,.781,-.563,.27],[-37.6,26.92,11.1,.781,-.563,-.27],[26.9,26.92,-19.5,-.661,-.669,.34],[26.9,26.92,12.05,-.661,-.669,-.34]]},cervia2:{q:[.7,.17,.36,.42],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},zx={panini:[[-7.975,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23]],palaverde:[[-10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18]],barton:[[-7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25]],trento:[[-11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[-11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[-11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[-11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[-11.445,12.256,-21.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-14.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-7.55,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,.05,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,6.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,13.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[11.445,12.256,-21.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-14.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-7.55,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,.05,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,6.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,13.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[-5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17]],civitanova:[[-7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225]],dozza:[[13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26]],mandela:[[-11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[-22,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,8.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,16.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,24.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225]],fiume:[[8.186,7.416,-15.25,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-12.15,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-8.95,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-5.35,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-1.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,1.45,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,4.75,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,7.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[-8.186,7.376,-15.25,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-11.85,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-8.55,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-5.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-1.95,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,1.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,4.65,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,7.85,.732,-.682,0,-.682,-.732,0,.09,.135]]},Fx={fiume:.42,barton:.3,palaverde:.24,panini:.18,trento:.24,civitanova:.22,dozza:.3,mandela:.24},ag={palestra:[0,6,1],panini:[2.9,7.3,1.5],civitanova:[7.2,7.2,1.25,[-26.5,9.15,.55,-33.75,5.45,1.9,11,.22,.88,-.4,.26]],trento:[3.4,8.6,1.4,[-24.3,10.6,1.2,-28.25,7,.85,7,.24,.9,-.36,.244]],fiume:[8.2,8.2,1.2,[8.6,6.42,.67,-15.65,6.02,1.75,4,.55,-.66,-.7,.27,1.1]],palaverde:[10.4,10.4,1.1],barton:[11.5,11.5,1.5],dozza:[8,12,1.5,[-35,12,.9,-28.75,5,1.2,10,.24,.88,-.4,.26]],mandela:[11.5,12.3,1.5]},Nx=new I;function sg(n,e,t){let i={type:En,samples:4},r=Array.from({length:6},()=>({rt:new kn(16,16,i),cam:new wn,q:new ot,b:[0,0,0,0],on:!1})),a=new kn(16,16,i),s={velo:{value:0},...Object.fromEntries(r.map((he,Y)=>["v"+Y,{value:he.rt.texture}])),vR:{value:r.map(()=>new Qe)},vB:{value:r.map(()=>new Ze)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Fr.orSole,macchia:{value:0},shaft:{value:new Ze(-11,6,.95,-20)},shaftB:{value:new Ze(3,1.15,10,1)},sunD:{value:new I(.575,-.78,.247)},lampB:{value:new Se(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new Ze)},fD:{value:Array.from({length:48},()=>new Ze)},fS:{value:Array.from({length:48},()=>new Ze)},esterno:{value:0},fQ:{value:new Ze(1,.3,.2,1)},zone:{value:0},lo:{value:new I(-11,0,-22)},hi:{value:new I(11,9.4,11)},lamps:{value:new Ze(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Se(1,1)},dofK:{value:1},keep:{value:new Ze},him:{value:new Ze(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Se(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Se},px:{value:new Se},hit:{value:0},rings:{value:Array.from({length:4},()=>new Ze)},eye:{value:new I},eye0:{value:new I},rot:{value:new Qe},rot0:{value:new Qe},shut:{value:0},pt:{value:Array.from({length:fp},()=>new Ze)}},o=new Ht({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick,velo;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${fp}];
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
    for(int i=0;i<${As};i++){vec2 q=p-v*((float(i)+j)/${As}.-.35);float w=float(i)/${As-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${As}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${fp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${As+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${As+4}.-.42)),vec4(12.));s/=${As+4}.;}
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
  }`}),l=[0,1].map(()=>new kn(16,16,{type:En,depthBuffer:!1})),c={src:{value:null},step:{value:new Se}},h=new Nn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new kn(16,16,{type:En,depthBuffer:!1}),d=u.clone(),p=new Ht({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Ht({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new Ht({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new Lr,g=new je(new Xt(2,2),o);g.frustumCulled=!1,f.add(g);for(let he of r)he.cam.matrixAutoUpdate=!1,he.cam.matrixWorldAutoUpdate=!1;let y=new Ne,x=new Rr,M=new wn(60,1,.05,6);M.layers.set(1);let C={vmF:{value:new Se},vmOn:{value:0},vmPx:{value:new Se},vmRes:{value:new Se},vmHalf:{value:new Se},vmEye:{value:new I},vmRot:{value:new Qe},vmBall:{value:new Ze(0,-9,0,.1)}},b=[2,3,0,1,4,5].map(he=>r[he]),D=new aa,_=new Ne,L=200,k=1,B=1,W=!0,j=!0,K=new I,J=new Se,Q=new I,ae=new Qe,ce=[],pe={finestre:s,get mezzo(){return 2*Math.atan(s.half_.value.x/2)},place(he,Y,ie=""){let oe=Ux[Y+ie],X=zx[Y],de=(oe?.l||X||[]).filter(z=>!he?.accesi||Math.abs(z[2]+3.75)<he.accesi);pe.fari=de,s.velo.value=he?.velo||0,s.nF.value=de.length,s.esterno.value=oe?1:0,oe?s.fQ.value.set(...oe.q):X&&s.fQ.value.set(0,0,.27,Fx[Y]*(he?.aria??1)),de.forEach((z,H)=>{let le=Nx.set(z[3],z[4],z[5]).normalize(),V=z.slice(9),S=z.slice(6,9);if(oe){let A=Math.hypot(le.x,le.z);S=[-le.z/A,0,le.x/A],V=oe.q}s.fP.value[H].set(z[0],z[1],z[2],V[0]),s.fD.value[H].set(le.x,le.y,le.z,V[1]),s.fS.value[H].set(S[0],S[1],S[2],0)});let[E,T,P,O]=ag[Y]||ag.palestra;s.lo.value.fromArray(he?he.box:[-11,0,-22]),s.hi.value.fromArray(he?he.box.slice(3):[11,9.4,11]);let F=he?.hz,R=!he||!!F?.[0];F&&F[0]?s.lamps.value.set(E,F[1],F[2],F[3]):s.lamps.value.set(E,3.4,7.5,-18.3),s.lampN.value=F&&F[0]?F[4]:8,s.lampB.value.set(T,P);let w=O||Px;s.shaft.value.set(...w.slice(0,4)),s.shaftB.value.set(...w.slice(4,8)),s.sunD.value.set(...w.slice(8,11)).normalize(),s.air_.value.set(R?P:0,!he||O?w[7]:0),s.macchia.value=O?.[11]||0,s.dofK.value=he?.62:1},set zone(he){s.zone.value=he},set dof(he){s.dofK.value=he},get dof(){return s.dofK.value},get wide(){return W},set wide(he){W=he,j=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:C.vmF,focus:new Se,rig:null,cull:[],ball:C.vmBall.value,viewmodel(he,Y,ie=!1){let oe=he.onBeforeCompile;return he.onBeforeCompile=(X,de)=>{oe?.call(he,X,de),Object.assign(X.uniforms,C,Y),X.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(ie?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),ie&&(X.fragmentShader=X.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),X.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+X.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},he.customProgramCacheKey=()=>"vm"+he.type+ie,he},resize(he){k=innerWidth,B=innerHeight;let Y=k/B,ie=Math.min(devicePixelRatio||1,he?1.5:1);n.setPixelRatio(ie),n.setSize(k,B),t.aspect=Y,t.fov=Y<.8?86:70,t.updateProjectionMatrix(),M.aspect=Y,M.updateProjectionMatrix(),L=B*en.lerp(.285,.36,en.smoothstep(Y,.7,1.35));let oe=Y<1;s.half_.value.set(k/2/L,B/2/L),s.px.value.set(1/(L*ie),1/(L*ie));let X=k/2/L*1.27,de=B/2/L*1.27,E=oe?9:Math.min(.9,X*.4),T=L*ie*(he?1.12:.85)*pe.scale;s.split.value=E;let P=[],O=new I(1,0,0),F=new I(0,1,0),R=new I,w=new ot,z=(V,S)=>{let A=V*V+S*S;return R.set(4*V,4*S,A-4).multiplyScalar(1/(4+A))};r.forEach((V,S)=>{let A=S>>1,G=S%2?-1:1;if(V.on=!oe||A===1,!V.on)return;let Z=A===0?-X:A===1?-Math.min(E,X):E,$=A===0?-E:A===1?Math.min(E,X):X,ne=10,fe=10,ve=null;for(let re=0;re<(A===1?1:6);re++)for(let Ae=0;Ae<7;Ae++){let Ie=A===1?0:(A===0?1:-1)*(.6+re*.12),Me=G*(.22+Ae*.12),_e=new ot().setFromAxisAngle(F,Ie).multiply(new ot().setFromAxisAngle(O,Me));w.copy(_e).invert();let Ce=9,De=-9,Xe=9,it=-9,Ge=9,at=!0,ut=(rn,st)=>(z(rn,st).applyQuaternion(w),R.z>-.12&&(at=!1),[R.x/-R.z,R.y/-R.z]);for(let rn=0;rn<=ne&&at;rn++)for(let st=0;st<=fe&&at;st++){let Tt=Z+($-Z)*rn/ne,Nt=G*de*st/fe,[an,mn]=ut(Tt,Nt);if(Ce=Math.min(Ce,an),De=Math.max(De,an),Xe=Math.min(Xe,mn),it=Math.max(it,mn),Math.abs(Tt)>k/2/L*1.02||Math.abs(Nt)>B/2/L*1.02)continue;let $n=.004,Ui=ut(Tt+$n,Nt),oi=ut(Tt,Nt+$n),gn=(Ui[0]-an)/$n,N=(oi[0]-an)/$n,ee=(Ui[1]-mn)/$n,ye=(oi[1]-mn)/$n,ue=gn*gn+N*N+ee*ee+ye*ye,we=gn*ye-N*ee;Ge=Math.min(Ge,Math.sqrt(Math.max(0,(ue-Math.sqrt(Math.max(0,ue*ue-4*we*we)))/2)))}if(!at)continue;let q=(De-Ce+.06)/Ge,Gt=(it-Xe+.06)/Ge;(!ve||q*Gt<ve.a)&&(ve={a:q*Gt,w:q,t:Gt,q:_e,b:[Ce-.03,De+.03,Xe-.03,it+.03],sv:Ge})}V.q.copy(ve.q),V.b=ve.b;let be=T*(oe||A===1?1:.8);V.w=Math.min(4096,Math.max(16,Math.round(ve.w*be))),V.h=Math.min(4096,Math.max(16,Math.round(ve.t*be)));{let re=he?4:2;V.rt.samples!==re&&(V.rt.dispose(),V.rt.samples=re)}V.rt.setSize(V.w,V.h);{w.copy(ve.q).invert();let re=1.045,Ae=Math.max(Z,-k/2/L*re),Ie=Math.min($,k/2/L*re),Me=B/2/L*re,_e=9,Ce=-9,De=9,Xe=-9;for(let Gt=0;Gt<=24;Gt++)for(let rn=0;rn<=24;rn++){z(Ae+(Ie-Ae)*Gt/24,G*Me*rn/24-G*.012).applyQuaternion(w);let st=R.x/-R.z,Tt=R.y/-R.z;_e=Math.min(_e,st),Ce=Math.max(Ce,st),De=Math.min(De,Tt),Xe=Math.max(Xe,Tt)}let it=V.b,Ge=V.w/(it[1]-it[0]),at=V.h/(it[3]-it[2]),ut=Math.max(0,Math.floor((_e-it[0])*Ge)-3),q=Math.max(0,Math.floor((De-it[2])*at)-3);V.cut=[ut,q,Math.min(V.w,Math.ceil((Ce-it[0])*Ge)+3)-ut,Math.min(V.h,Math.ceil((Xe-it[2])*at)+3)-q]}s.vR.value[S].setFromMatrix4(new Ne().makeRotationFromQuaternion(w.copy(ve.q).invert())),s.vB.value[S].set(ve.b[0],ve.b[2],1/(ve.b[1]-ve.b[0]),1/(ve.b[3]-ve.b[2]))});let H=V=>Math.min(4096,Math.max(16,Math.round(V)));for(let V of l)V.setSize(Math.max(16,Math.round(k/5)),Math.max(16,Math.round(B/5)));for(let V of[u,d])V.setSize(Math.max(16,Math.round(k/3)),Math.max(16,Math.round(B/3)));let le=ie*Math.max(.7,pe.scale);a.setSize(H(k*le),H(B*le)),C.vmRes.value.set(a.width,a.height),j=!0},arms(he){let Y=t.matrixWorldInverse.copy(t.matrixWorld).invert(),ie=pe.back,oe=new I(0,0,-1),X=new ot,de=new Ne,E=0;M.position.copy(t.position),M.quaternion.copy(t.quaternion),M.updateMatrixWorld(),C.vmPx.value.set(2/k,2/B);for(let T of pe.rig){let P=T.wrist.clone().applyMatrix4(Y),O=P.length(),F=P.clone().divideScalar(O),R=Math.min(1.15,Math.acos(en.clamp(-F.z,-1,1)));X.setFromUnitVectors(F,oe);let w=L*pe.kick*(1+Math.tan(R/2)**2)/Math.max(.4,O),z=pe.toScreen(T.wrist,new I),H=z.x/k*2-1,le=1-z.y/B*2;T.u.vmR.value.setFromMatrix4(de.makeRotationFromQuaternion(X)),T.u.vmP.value.set(w,ie,O),T.u.vmA.value.set(H,le),T.u.vmE.value.copy(T.elbow).applyMatrix4(Y).applyQuaternion(X),T.u.vmS.value.copy(T.shoulder).applyMatrix4(Y).applyQuaternion(X);{let V=T.u.vmE.value,S=T.u.vmS.value,A=Math.max(.12,ie-V.z),G=w*(O+ie)*2/k,Z=w*(O+ie)*2/B,$=.13*G/A,ne=.13*Z/A,fe=.72,ve=()=>{let be=1/(A*(1-fe)),re=H+S.x*be*G,Ae=le+S.y*be*Z;return T.end=[re,Ae],Math.abs(re)>1.02+$||Math.abs(Ae)>1.02+ne};for(;!ve()&&fe<.985;)fe+=.008;T.u.vmC.value=fe,T.out=ve()}for(let V of["tip","wrist","elbow"]){K.copy(T[V]).applyMatrix4(Y).applyQuaternion(X);let S=w*(O+ie)/Math.max(.2,ie-K.z),A=(H*k/2+K.x*S)/L,G=(le*B/2+K.y*S)/L,Z=ce[E]??={x:A,y:G,vx:0,vy:0};pe.freeze?Z.vx=Z.vy=0:he>0&&(Z.vx=j?0:(A-Z.x)/he,Z.vy=j?0:(G-Z.y)/he),Z.x=A,Z.y=G,s.pt.value[E++].set(A,G,Z.vx*pe.shutterArms,Z.vy*pe.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(he=1/60){let Y=pe.rig?pe.rig.flatMap(T=>T.mats):[];if(!W){C.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let ie=t.near,oe=t.far;for(let T of Y)T.colorWrite=!1,T.depthWrite=!1;C.vmOn.value=0;let X=pe.kick>.985&&pe.rush<=0&&pe.shutter<=0&&!pe.freeze&&!pe.rings.some(T=>T.w>0),de=!0,E=pe.rig?pe.rig.flatMap(T=>T.meshes||[]):[];for(let T of b){if(!T.on)continue;let P=T.cam,O=T.b;if(P.matrixWorld.copy(t.matrixWorld).multiply(y.makeRotationFromQuaternion(T.q)),P.matrixWorldInverse.copy(P.matrixWorld).invert(),P.projectionMatrix.makePerspective(O[0]*ie,O[1]*ie,O[3]*ie,O[2]*ie,ie,oe),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.near=ie,P.far=oe,!de&&!pe.warm){D.setFromProjectionMatrix(_.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));for(let F of pe.cull)F.o.visible=D.intersectsSphere(F.s);for(let F of E)F.visible=!1}de=!1,X&&T.rt.scissor.set(...T.cut),T.rt.scissorTest=X,n.setRenderTarget(T.rt),n.render(e,P),n.shadowMap.needsUpdate=!1}for(let T of pe.cull)T.o.visible=!0;for(let T of E)T.visible=!0;for(let T of Y)T.colorWrite=!0,T.depthWrite=!0;if(s.hasArms.value=pe.rig?1:0,pe.rig){pe.arms(he),C.vmOn.value=1,C.vmHalf.value.copy(s.half_.value).divideScalar(pe.kick),C.vmEye.value.copy(t.position),C.vmRot.value.setFromMatrix4(t.matrixWorld);let T=e.background,P=n.getClearAlpha(),O=n.getClearColor(new Ye);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,M),e.background=T,n.setClearColor(O,P)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!pe.freeze||j)&&(s.eye0.value.copy(j?t.position:Q),s.rot0.value.copy(j?s.rot.value:ae),s.shut.value=he>0?pe.shutter/Math.max(he,1/240):0),Q.copy(t.position),ae.copy(s.rot.value),j=!1,s.kick.value=pe.kick,s.rush.value=pe.rush,s.hit.value=pe.hit,s.cap.value=pe.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(pe.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,x),g.material=v;for(let[T,P,O,F]of[[u,d,.55,0],[d,u,0,.55]])c.src.value=T.texture,c.step.value.set(O/u.width,F/u.height),n.setRenderTarget(P),n.render(f,x);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(l[0]),n.render(f,x),g.material=v;for(let T of[1,2.6])for(let[P,O,F,R]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[P].texture,c.step.value.set(F*T/l[0].width,R*T/l[0].height),n.setRenderTarget(l[O]),n.render(f,x);g.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(f,x)},toScreen(he,Y,ie){if(t.updateMatrixWorld(),!W)return Y.copy(he).project(t),Y.set((Y.x+1)/2*k,(1-Y.y)/2*B,0);Y.copy(he).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let oe=Y.length(),X=Math.acos(en.clamp(-Y.z/oe,-1,1)),de=2*Math.tan(Math.min(X,2.5)/2),E=Math.hypot(Y.x,Y.y)+1e-9,T=Y.x/E*de,P=Y.y/E*de;return ie?.set(T,P),Y.set(k/2+T*L*pe.kick,B/2-P*L*pe.kick,0)}};return pe}var Es=8,Qi=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),og=new Pa(new Uint8Array(4*Es).fill(128),1,1,Es);og.needsUpdate=!0;var hn={mic:{value:og},relief:{value:0},ampio:{value:1},sole:{value:new Ze(0,1,0,0)},sab:{value:null},...Fr};hn.sab.value=(()=>{let n=new Nn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var mp=null,lg=n=>mp||(mp=fetch("./sabbia.webp?v=66").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=Qi(new Zt(e));t.flipY=!1,t.wrapS=t.wrapT=On,t.minFilter=Qn,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),hn.sab.value=t}).catch(e=>{throw mp=null,e})),Cs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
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
`,gp=null,Ru=()=>gp||(gp=(async()=>{let n=await fetch("./micro.webp?v=66");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*Es;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*Es).data,s=new Uint8Array(t*t*Es*4),o=t-1;for(let c=0;c<Es;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let l=new Pa(s,t,t,Es);l.format=xn,l.wrapS=l.wrapT=On,l.minFilter=Qn,l.magFilter=pn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,hn.mic.value=l})().catch(n=>{throw gp=null,n}));var Ha=-3.75,Rs=2.43,ha={netOn:{value:0},netCol:{value:new Ye(.05,.04,.12)},netX:{value:1}};function cg(n,e){let t=new An;t.visible=!1,t.position.z=Ha,n.add(t);let i={hitAt:{value:new I(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,L)=>(_.onBeforeCompile=k=>{Object.assign(k.uniforms,i),k.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(L?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${L?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+L,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:Fa,blendSrc:Kh,blendDst:Yl,blendSrcAlpha:sa,blendDstAlpha:Yl}),_),s=e(256,256,(_,L,k)=>{_.clearRect(0,0,L,k),_.fillStyle="#fff";for(let B=0;B<4;B++)_.fillRect(B*64,0,5,k),_.fillRect(0,B*64,L,5);_.fillStyle="rgba(255,255,255,1)";for(let B=0;B<4;B++)for(let W=0;W<4;W++)_.beginPath(),_.arc(B*64+2.5,W*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=On,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new Et({map:s,color:"#0c0d11",roughness:.7,side:Wt}),0)),l=e(128,128,(_,L,k)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,L,k);for(let B=0;B<L;B+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(B/4%2)})`,_.fillRect(B,0,2,k),_.fillRect(0,B,L,2)});l.wrapS=l.wrapT=On,l.repeat.set(120,1);let c=r(new Et({map:l,roughness:.75,side:Wt}),0),h=(_,L,k,B,W=0,j=120,K=2)=>{let J=new je(new Xt(L,k,j,K),_);return J.position.set(0,B,W),t.add(J),J},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(c,9.5,.07,Rs-.035,_);let d=h(c,9.5,.05,1.43),p=new Et({color:"#c9ced6",metalness:.75,roughness:.32}),m=new Et({color:"#2b1d78",roughness:.55}),v=new Et({color:"#23262d",roughness:.5,metalness:.5}),f=(_,L,k,B,W)=>{let j=new je(new fr(_,_,L,24),W);return j.position.set(k,B,0),j.castShadow=!0,t.add(j),j};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let k of[2.4,1.43]){let B=new je(new fr(.006,.006,.42,8),v);B.rotation.z=Math.PI/2,B.position.set(_*4.95,k,0),t.add(B)}for(let k=0;k<18;k++){let B=new je(new fr(.005,.005,.1,8),new Et({color:k%2?"#f4f4f0":"#d3202c",roughness:.4}));B.position.set(_*4.5,1.48+k*.1,.02),t.add(B)}let L=new je(new Xt(.05,1),c);L.position.set(_*4.5,1.93,.008),t.add(L)}let g=e(2048,512,(_,L,k)=>{let B=_.createLinearGradient(0,0,0,k);B.addColorStop(0,"#2a1d63"),B.addColorStop(1,"#150f36"),_.fillStyle=B,_.fillRect(0,0,L,k);for(let W=0;W<9e3;W++)_.fillStyle=`rgba(${W%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*L,Math.random()*k,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,L,5),_.fillRect(0,k-34,L,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",L/2,k/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let W of[-1,1])_.fillText("PALLA NASCOSTA",L/2+W*640,k/2+8)});g.anisotropy=16;let y=new Xt(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let L=x.getX(_),k=.5-x.getY(_)/2.4,B=Math.abs(Math.sin(L*Math.PI/.95));x.setZ(_,.05*k*Math.sin(L*4.1)+.03*(.2+k)*Math.sin(L*11.3+k*1.5)+.016*Math.sin(L*23+2*k)),x.setY(_,x.getY(_)-.03*B*(1-k)**2)}y.computeVertexNormals();let M=r(new Et({map:g,roughness:.86,side:Wt}),1),C=new je(y,M);C.position.set(0,1.215,.03),C.castShadow=!0,t.add(C);let b={group:t,veil:C,set beach(_){t.scale.x=ha.netX.value=_?.895:1,c.color.set(_?.tape||"#ffffff"),D.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return ha.netOn.value},set mode(_){ha.netOn.value=_,t.visible=_>0,C.visible=_>1,u.visible=d.visible=_<2},hit(_,L){i.hitAt.value.copy(_),i.amp.value=L,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},D=new An;D.visible=!1,t.add(D);{let _=[],L=(ce,pe,he)=>{let Y=new I(...ce),ie=new I(...pe).sub(Y),oe=new $i(he,ie.length(),he);oe.applyQuaternion(new ot().setFromUnitVectors(new I(0,1,0),ie.clone().normalize())),oe.translate(Y.x+ie.x/2,Y.y+ie.y/2,Y.z+ie.z/2),_.push(oe)};for(let ce of[-.42,.42]){for(let pe of[-.42,.42])L([ce*1.15,-.05,pe*1.15],[ce*.8,1.85,pe*.8],.05),L([ce*1.05,1.85,pe*1.05],[ce*1.05,2.75,pe*1.05],.04);L([ce*.92,1.1,-.39],[ce*.92,1.1,.39],.04)}for(let ce=0;ce<6;ce++)L([.62-.05*ce,.28*(ce+1),-.26],[.62-.05*ce,.28*(ce+1),.26],.035);L([.66,0,-.28],[.36,1.85,-.28],.04),L([.66,0,.28],[.36,1.85,.28],.04);for(let ce of[2.35,2.75]){for(let pe of[-.44,.44])L([-.44,ce,pe],[.44,ce,pe],.035);L([.44,ce,-.44],[.44,ce,.44],.035)}let k=0;for(let ce of _)k+=ce.attributes.position.count;let B=new Float32Array(k*3),W=new Float32Array(k*3),j=[],K=0;for(let ce of _){B.set(ce.attributes.position.array,K*3),W.set(ce.attributes.normal.array,K*3);for(let pe of ce.index.array)j.push(pe+K);K+=ce.attributes.position.count,ce.dispose()}let J=new dt;J.setAttribute("position",new rt(B,3)),J.setAttribute("normal",new rt(W,3)),J.setIndex(j);let Q=new je(J,new Et({color:"#ecebe6",roughness:.45})),ae=new je(new $i(.95,.06,.95),m);ae.position.y=1.85,Q.castShadow=ae.castShadow=!0,D.add(Q,ae),D.position.x=6.95}return b.mode=0,b}var Lt=-22,Br=11,He=11,Nr=(Lt+Br)/2,Pi=Br-Lt,oc=9.6,mi={feet:Array.from({length:4},()=>new Ze(0,-9,0,.16)),him:new Ze(0,0,-7.5,1.78),ball:new Ze(0,-9,0,.105)};function Bx(){let t=new Uint16Array(49152),i=[];for(let o=Lt+3.7;o<Br;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=Lt+2;l<Br;l+=3)i.push([o*He,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Lt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-l,g=m[2]-c,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+f*u+g*d)/x),C=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),b=M*C/y*m[9];p[0]+=b*m[6],p[1]+=b*m[7],p[2]+=b*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=ka.toHalfFloat(h[p]+u[p]);t[d+3]=ka.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-He+2*He*c,d=Lt+Pi*h,p=Lt+Pi*c,m=oc*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,oc-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-He+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,Lt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Nn(t,256,48,xn,En);return s.minFilter=s.magFilter=pn,s.needsUpdate=!0,s}var ua=.125,vp=-11.25,yp=-.25,xp=-22.25,Lu=180,Pu=84,_p=268;function Ox(n){let e=new Uint8Array(Lu*Pu*_p).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-vp)/ua)),Math.max(0,Math.ceil((s[1]-c[1]-yp)/ua)),Math.max(0,Math.ceil((s[2]-c[2]-xp)/ua))],u=[Math.min(Lu-1,Math.floor((s[0]+c[0]-vp)/ua)),Math.min(Pu-1,Math.floor((s[1]+c[1]-yp)/ua)),Math.min(_p-1,Math.floor((s[2]+c[2]-xp)/ua))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=xp+d*ua-s[2],v=yp+p*ua-s[1],f=(d*Pu+p)*Lu+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=vp+g*ua-s[0],x=0,M=-9;for(let D=0;D<3;D++){let _=Math.abs(y*o[D][0]+v*o[D][1]+m*o[D][2])-l[D];_>0&&(x+=_*_),_>M&&(M=_)}let C=M>0?Math.sqrt(x):M,b=(C+.2)*255;b<e[f]&&(e[f]=b<0?0:b)}}}let i=new uo(e,Lu,Pu,_p);return i.format=To,i.type=mr,i.minFilter=i.magFilter=pn,i.unpackAlignment=1,i.needsUpdate=!0,i}var Mp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,kx=`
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
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${He}.)/${2*He}.,z=(p.z+${-Lt}.)/${Pi}.,y=p.y/${oc};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${He}.-abs(p.x),.50,n.x)*corner(p.z+${-Lt}.,.50,n.z)*corner(${Br}.-p.z,.5,n.z)*corner(${oc}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${He}.:-${He}.)-o.x)/r.x,tz=((r.z>0.?${Br}.:${Lt}.)-o.z)/r.z,ty=(${oc}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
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
`,No={ora:null};function hg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:Bx()},feet:{value:mi.feet},him:{value:mi.him},balls:{value:mi.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...ha},r=(S,A=0,G=null,Z=[6,3,1,6][A],$=!1)=>(S.userData={kind:A,cls:Z,surf:$},S.onBeforeCompile=ne=>{Object.assign(ne.uniforms,i,hn,{cls:{value:Z}}),G&&(ne.uniforms.tint={value:new Ye(G)}),ne.vertexShader=($?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+ne.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${$?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),ne.fragmentShader="uniform float zone;"+($?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+kx+Cs+(A===1?"uniform sampler2D planks,boards,wear;"+(G?"uniform vec3 tint;":""):"")+`
`+ne.fragmentShader.replace("#include <roughnessmap_fragment>",$?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",$?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Mp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${G?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${He}.)/${2*He}.,(vW.z+${-Lt}.)/${Pi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${He-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][A]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${A===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${A===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},S.customProgramCacheKey=()=>"gym"+A+!!G+$,S),a=(S,A,G={},Z=0,$)=>r(new Et({color:S,roughness:A,...G}),Z,null,$),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Wt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new Ti({color:new Ye("#cfe0ff").multiplyScalar(1.7)}),x=new Ti({color:new Ye("#fff6e0").multiplyScalar(5)}),M=new Map,C=new Ne,b=new ot,D=new Tn,_=(S,A,G,Z,$,ne,fe,ve=0,be=0,re=!1)=>{let Ae=S.uuid+re;M.has(Ae)||M.set(Ae,{mat:S,cast:re,list:[]}),M.get(Ae).list.push(C.compose(new I($,ne,fe),b.setFromEuler(D.set(be,0,ve)).clone(),new I(A,G,Z)).clone())},L,k=e(512,1024,(S,A,G)=>{L=S,S.fillStyle="rgb(128,128,90)",S.fillRect(0,0,A,G)},!1),B=e(1024,2048,(S,A,G)=>{for(let Z=0;Z<A;Z+=64)for(let $=-600;$<G;){let ne=320+t()*620,fe=57+t()*11;S.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${fe}%)`,S.fillRect(Z,$,64,ne),L.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,L.fillRect(Z/2,$/2,32,ne/2),L.fillStyle="rgb(128,128,255)",L.fillRect(Z/2,$/2,32,1),L.fillRect(Z/2,$/2,1,ne/2),S.fillStyle="rgba(70,38,14,.42)",S.fillRect(Z,$,64,2.5),S.fillRect(Z,$,2,ne);for(let ve=0;ve<26;ve++)S.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,S.fillRect(Z+t()*62,$+t()*ne*.7,1+t(),ne*(.15+t()*.5));$+=ne}});B.wrapS=B.wrapT=On,B.anisotropy=16,k.wrapS=k.wrapT=On,k.anisotropy=16,i.planks.value=B,i.boards.value=k,i.wear.value=e(1408,2112,(S,A,G)=>{S.fillStyle="#000",S.fillRect(0,0,A,G),S.globalCompositeOperation="lighter";let Z=A/(2*He),$=fe=>(fe+He)*Z,ne=fe=>(fe-Lt)*Z;S.lineCap="round";for(let fe=0;fe<520;fe++){let ve=t()<.7,be=ve?(t()+t()-1)*3.2:(t()-.5)*10,re=ve?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Ae=t()*6.28,Ie=.05+t()*.32,Me=(t()-.5)*.25;S.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,S.lineWidth=1+t()*2.6,S.beginPath(),S.moveTo($(be),ne(re)),S.quadraticCurveTo($(be+Math.cos(Ae)*Ie/2-Math.sin(Ae)*Me),ne(re+Math.sin(Ae)*Ie/2+Math.cos(Ae)*Me),$(be+Math.cos(Ae)*Ie),ne(re+Math.sin(Ae)*Ie)),S.stroke()}for(let fe=0;fe<46;fe++){let ve=$((t()-.5)*9),be=ne(-16+t()*22),re=S.createRadialGradient(ve,be,0,ve,be,9);re.addColorStop(0,"rgba(255,0,0,.13)"),re.addColorStop(1,"rgba(255,0,0,0)"),S.fillStyle=re,S.fillRect(ve-9,be-9,18,18)}S.fillStyle="#0f0";for(let[fe,ve,be]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])S.save(),S.translate($(fe),ne(ve)),S.rotate(be),S.fillRect(-.16*Z,-.024*Z,.32*Z,.048*Z),S.restore()},!1);let W=new Map,j=(S,A,G,Z,$)=>{S.rotateX(-Math.PI/2).translate(G,Z,$),W.has(A)||W.set(A,[]),W.get(A).push(S)},K=S=>{let A=new dt,G=[],Z=0;for(let $ of S){for(let ne of $.index.array)G.push(ne+Z);Z+=$.attributes.position.count}for(let[$,ne]of[["position",3],["normal",3],["uv",2]]){let fe=new Float32Array(Z*ne),ve=0;for(let be of S)fe.set(be.attributes[$].array,ve),ve+=be.attributes[$].array.length;A.setAttribute($,new rt(fe,ne))}return A.setIndex(G),A};j(new Xt(2*He,Pi),r(new Et({roughness:1}),1),0,0,Nr);let J=r(new Et({roughness:1}),1,"#235089"),Q=r(new Et({roughness:1}),1,"#e9e6de");for(let S of[-1,1])j(new Xt(He-5.2,Pi),J,S*(5.2+(He-5.2)/2),.0015,Nr);let ae=(S,A,G,Z)=>j(new Xt(G,Z),Q,S,.004,A);for(let S of[-4.5,4.5])ae(S,-4.5,.055,18);for(let S of[4.5,-1.5,-4.5,-7.5,-13.5])ae(0,S,9.05,.055);for(let S of[-1,1])ae(S*5.2,Nr,.05,Pi);j(new yo(1.8,72),J,0,.0025,-7.5),j(new Ua(1.78,1.835,90),Q,0,.0045,-7.5),j(new Ua(1.78,1.835,90),Q,0,.0045,1.2),j(new Ua(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),Q,0,.0045,-1.6),_(s,2*He,9.5,.2,0,4.75,Lt-.1),_(s,2*He,9.5,.2,0,4.75,Br+.1);for(let S of[-1,1]){_(s,.2,9.5,Pi,S*(He+.1),4.75,Nr),_(o,.05,1.5,Pi,S*(He-.01),2.55,Nr);for(let A=Lt+2;A<Br;A+=3)_(y,.06,1.9,2.3,S*(He-.02),6,A),_(h,.1,2,.07,S*(He-.05),6,A),_(h,.1,.07,2.4,S*(He-.05),6.95,A),_(h,.1,.07,2.4,S*(He-.05),5.05,A),_(d,.28,9.5,.34,S*(He-.12),4.75,A+1.5)}_(o,2*He,1.5,.05,0,2.55,Lt+.02);for(let S=-He+.8;S<He;S+=1.6)_(l,1.54,1.8,.16,S,.9,Lt+.1);for(let S=Lt+1;S<Br;S+=2)_(l,.14,1.8,1.93,-He+.08,.9,S);for(let S=-8;S<=8;S+=4)_(y,2.6,1.3,.06,S,6.2,Lt+.03),_(h,.07,1.3,.1,S,6.2,Lt+.06);for(let S of[-7,-5.5,5.5,7]){for(let A of[-.45,.45])_(c,.07,3,.07,S+A,1.5,Lt+.26);for(let A=.3;A<3;A+=.2)_(c,.9,.045,.045,S,A,Lt+.29)}let ce=null,pe=[],he=(S,A)=>{let G=new go([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(be=>new I(be[0],be[1],0))),Z=A.length-1,$=[],ne=[];for(let be of[0,1])for(let re=0;re<=S;re++){let Ae=G.getPoint(re/S),Ie=G.getTangent(re/S),Me=-Ie.y,_e=Ie.x;for(let Ce=0;Ce<=Z;Ce++){let De=A[Ce],Xe=re/S,it=.215*(1-.16*Math.pow(Math.abs(Xe*2-1),6)),Ge=.028*De*De,at=(be?-.013:.013)*(1-Math.pow(Math.abs(De),8))+Ge;$.push(Ae.x+Me*at,Ae.y+_e*at,De*it)}}let fe=(be,re,Ae)=>be*(S+1)*(Z+1)+re*(Z+1)+Ae;for(let be=0;be<S;be++)for(let re=0;re<Z;re++)ne.push(fe(0,be,re),fe(0,be,re+1),fe(0,be+1,re),fe(0,be,re+1),fe(0,be+1,re+1),fe(0,be+1,re),fe(1,be,re),fe(1,be+1,re),fe(1,be,re+1),fe(1,be,re+1),fe(1,be+1,re),fe(1,be+1,re+1));let ve=new dt;return ve.setAttribute("position",new Ve($,3)),ve.setIndex(ne),ve.computeVertexNormals(),ve},Y=he(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),ie=he(12,[-1,-.86,0,.86,1]),oe=null;for(let S=0;S<4;S++){_(d,.9,.42*(S+1),24,He-.55-(3-S)*.9,.21*(S+1),-8);for(let A=-19.4;A<3.6;A+=.56)t()>.05&&pe.push(C.makeTranslation(He-.62-(3-S)*.9,.42*(S+1),A).clone())}{let S=oe=new Yi(ie,m,pe.length);pe.forEach((A,G)=>S.setMatrixAt(G,A)),S.receiveShadow=!0,S.computeBoundingSphere(),n.add(S);for(let A of pe){let G=new I().setFromMatrixPosition(A);_(h,.05,.24,.05,G.x,G.y+.12,G.z)}}for(let S=0;S<4;S++)_(h,.012,.05,24,He-1.006-(3-S)*.9,.42*(S+1)-.03,-8);for(let S=-19.6;S<4;S+=2.4)_(u,.045,1,.045,7.36,.5,S);for(let S of[.55,1])_(u,.045,.045,23.9,7.36,S,-8);let X=(S,A,G,Z,$,ne,fe,ve=0)=>{let be=e(1024,Math.round(1024*A/S),fe),re=ve?new Ti({map:be,color:new Ye(ve,ve,ve)}):r(new Et({map:be,roughness:.7})),Ae=new je(new Xt(S,A),re);return Ae.position.set(G,Z,$),Ae.rotation.y=ne,n.add(Ae),Ae};_(h,3.3,1.5,.14,0,4.35,Lt+.12),X(3.1,1.32,0,4.35,Lt+.2,0,(S,A,G)=>{S.fillStyle="#07090d",S.fillRect(0,0,A,G),S.textAlign="center",S.textBaseline="middle",S.fillStyle="#c9d2e2",S.font="700 58px system-ui,sans-serif",S.fillText("CASA",190,62),S.fillText("OSPITI",A-190,62),S.fillText("SET",A/2,62),S.fillStyle="#ff4a2e",S.font="800 210px ui-monospace,monospace",S.fillText("21",190,235),S.fillText("18",A-190,235),S.fillStyle="#ffc23a",S.font="800 120px ui-monospace,monospace",S.fillText("2",A/2,190),S.font="800 84px ui-monospace,monospace",S.fillText("12:47",A/2,330)},1.5);{let G=He-.33,Z=4.05,$=-8.5,ne;ne=e(4096,369,(re,Ae,Ie)=>{let Me=re.createLinearGradient(0,0,0,Ie);Me.addColorStop(0,"#14305f"),Me.addColorStop(1,"#0e2349"),re.fillStyle=Me,re.fillRect(0,0,Ae,Ie),re.lineCap="round";for(let Ce=0;Ce<70;Ce++){let De=Ce<35,Xe=De?t()*430:Ae-430+t()*330,it=t()*Ie,Ge=60+t()*170;re.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,re.lineWidth=2+t()*9,re.beginPath(),re.moveTo(Xe,it),re.quadraticCurveTo(Xe+Ge*.5,it-30-t()*30,Xe+Ge,it-40-t()*60),re.stroke()}re.fillStyle="#f4f3ee",re.fillRect(0,14,Ae,8),re.fillRect(0,Ie-22,Ae,8),re.textAlign="center",re.textBaseline="middle",re.font='900 214px "Arial Black",Impact,system-ui,sans-serif',re.fillText("PAPIRO VOLLEY",Ae/2,Ie/2-34),re.font="800 78px system-ui,sans-serif",re.fillText("F I U M E F R E D D O",Ae/2,Ie-66);let _e=new Image;_e.onload=()=>{let De=322*_e.width/_e.height;for(let Xe of[Ae/2-1215,Ae/2+1215])re.save(),re.shadowColor="rgba(0,0,0,.45)",re.shadowBlur=14,re.shadowOffsetY=5,re.drawImage(_e,Xe-De/2,(Ie-322)/2,De,322),re.restore();ne.needsUpdate=!0},_e.src="./logo.webp"});let fe=new Xt(15,1.35,180,8),ve=fe.attributes.position;for(let re=0;re<ve.count;re++){let Ae=ve.getX(re),Ie=ve.getY(re),Me=.5-Ie/1.35,_e=Math.cos((Ae+$*0)/3*6.283);ve.setZ(re,.022*Math.sin(Ae*5.3+Me*1.2)*(.35+Me)+.03*Me*Math.sin(Ae*1.7)),ve.setY(re,Ie-.035*(1+_e)*.5*(1-Me*.4))}fe.computeVertexNormals(),ne.anisotropy=16;let be=new je(fe,r(new Et({map:ne,roughness:.72,side:Wt})));be.position.set(G,Z,$),be.rotation.y=-Math.PI/2,n.add(be),_(u,.03,.03,15+.2,G-.005,Z+1.35/2-.01,$),ce=[.05,1.35,15,G+.01,Z,$]}for(let S of[-9.4,9.4]){_(h,1.9,2.25,.1,S,1.12,Lt+.22);for(let A of[-.44,.44])_(v,.84,2.08,.06,S+A,1.06,Lt+.27),_(u,.62,.05,.06,S+A,1.02,Lt+.33);X(.62,.26,S,2.44,Lt+.24,0,(A,G,Z)=>{A.fillStyle="#0c8f4c",A.fillRect(0,0,G,Z),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",A.font="800 230px system-ui,sans-serif",A.fillText("USCITA",G/2,Z/2+12)},1.35)}let de=r(new Et({color:"#efeee8",roughness:.8}));for(let S of[-16,-3]){for(let ne of[3.05,3.5])_(h,.012,.04,.63,-He+.655,ne,S);for(let ne of[-.295,.295])_(h,.012,.45,.04,-He+.655,3.275,S+ne);_(g,.24,.1,.14,-He+.75,3.02,S),_(f,.05,1.05,1.8,-He+.62,3.35,S),_(h,.055,.05,1.84,-He+.62,3.86,S),_(h,.055,.05,1.84,-He+.62,2.84,S);for(let ne of[-.6,.6])_(u,.6,.06,.06,-He+.32,3.35,S+ne);let A=new je(new xo(.225,.012,8,28),g);A.rotation.x=Math.PI/2,A.position.set(-He+.9,3.05,S),n.add(A);let G=[],Z=new I(0,1,0);for(let ne=0;ne<12;ne++)for(let fe of[-1,1]){let ve=ne*Math.PI/6,be=ve+fe*.7,re=new I(.222*Math.cos(ve),0,.222*Math.sin(ve)),Ae=new I(.13*Math.cos(be),-.42,.13*Math.sin(be)),Ie=Ae.clone().sub(re);G.push(new Ne().compose(re.clone().add(Ae).multiplyScalar(.5),new ot().setFromUnitVectors(Z,Ie.clone().normalize()),new I(1,Ie.length(),1)))}let $=new Yi(new fr(.0042,.0042,1,5),de,24);G.forEach((ne,fe)=>$.setMatrixAt(fe,ne)),$.position.set(-He+.9,3.04,S),$.computeBoundingSphere(),n.add($)}{for(let $ of[-.42,.42])for(let ne of[-.3,.3])_(u,.03,.95,.03,-8.6+ne,.55,-7.2+$),_(h,.05,.07,.05,-8.6+ne,.05,-7.2+$);for(let $ of[.42,1.02])for(let ne of[-.42,.42])_(u,.62,.025,.025,-8.6,$,-7.2+ne);for(let $ of[.42,1.02])for(let ne of[-.3,.3])_(u,.025,.025,.86,-8.6+ne,$,-7.2);let G=[];for(let $=0;$<2;$++)for(let ne=0;ne<3;ne++)for(let fe=0;fe<4;fe++)G.push([-8.6-.2+ne*.2+$*.03,.52+$*.19,-7.2-.31+fe*.207]);let Z=new Yi(new Zi(.103,20,14),r(new Et({map:e(256,128,($,ne,fe)=>{$.fillStyle="#e8a623",$.fillRect(0,0,ne,fe),$.strokeStyle="#17206b",$.lineWidth=26;for(let ve=0;ve<4;ve++)$.beginPath(),$.moveTo(ve*ne/4,-10),$.bezierCurveTo(ve*ne/4+60,fe*.35,ve*ne/4-20,fe*.65,ve*ne/4+40,fe+10),$.stroke()}),roughness:.5})),G.length);G.forEach(($,ne)=>Z.setMatrixAt(ne,C.compose(new I(...$),b.setFromEuler(D.set(ne*1.7,ne*2.3,ne)).clone(),new I(1,1,1)))),Z.computeBoundingSphere(),n.add(Z)}let E=e(256,256,(S,A)=>{for(let G=0;G<A;G+=16){let Z=S.createLinearGradient(G,0,G+16,0);Z.addColorStop(0,"#868c96"),Z.addColorStop(.35,"#b2b8c0"),Z.addColorStop(.6,"#a2a8b0"),Z.addColorStop(1,"#848a94"),S.fillStyle=Z,S.fillRect(G,0,16,A)}S.fillStyle="rgba(30,34,40,.45)",S.fillRect(0,0,A,3)});E.wrapS=E.wrapT=On,E.repeat.set(11,9);let T=r(new Et({map:E,color:"#aeb6c2",roughness:.8}),0,null,4);for(let S of[-1,1]){let A=new je(new Xt(He+.4,Pi),T);A.rotation.set(Math.PI/2,S*.13,0,"XYZ"),A.position.set(S*He/2,9.35,Nr),n.add(A)}let P=S=>9.95-Math.abs(S)*.13,O=(S,A,G,Z,$,ne)=>_(u,Math.hypot(G-S,Z-A),ne,ne,(S+G)/2,(A+Z)/2,$,Math.atan2(Z-A,G-S));for(let S=Lt+2;S<=Br;S+=3.4){O(-He,P(He),0,P(0),S,.13),O(0,P(0),He,P(He),S,.13),O(-He,7.9,He,7.9,S,.12);for(let A=-He,G=0;A<He-.1;A+=1.57,G++)O(A,G%2?P(A):7.9,Math.min(He,A+1.57),G%2?7.9:P(Math.min(He,A+1.57)),S,.055);for(let A of[-6,0,6])_(h,1.1,.08,.5,A,7.55,S+1.7),_(x,.95,.02,.38,A,7.5,S+1.7)}for(let S of[-7,-3,3,7])_(u,.09,.09,Pi,S,8.6,Nr);_(p,.75,.6,Pi,-4.6,8.35,Nr);for(let S of[-1,1])_(h,.07,.44,.3,-8.4+S,.22,-12,0,0,!0);_(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let F=new $i(1,1,1);for(let[S,A]of W){let G=new je(K(A),S);G.receiveShadow=!0,n.add(G)}let R=new Map,w=new Ti,z=new Ti,H=0;No.ora=S=>{S&&(No.c=S);let A=No.c||{x:1,y:1,z:1};z.color.setRGB(A.x,A.y,A.z,ta).multiplyScalar(1-.93*H)};for(let S of M.values()){let A=S.mat.userData,G=S.mat===y?"vetri":S.mat.isMeshBasicMaterial?"luci":A.kind+"/"+S.cast;R.has(G)||R.set(G,{cast:S.cast,kind:A.kind,luci:G==="luci"||G==="vetri",vetri:G==="vetri",L:[]}),R.get(G).L.push(S)}for(let S of R.values()){let A=S.L.reduce((fe,ve)=>fe+ve.list.length,0),G=F.clone(),Z=new Float32Array(A*3),$=new Yi(G,S.vetri?z:S.luci?w:r(new Et,S.kind,null,0,!0),A),ne=0;for(let{mat:fe,list:ve}of S.L)for(let be of ve)$.setMatrixAt(ne,be),$.setColorAt(ne,fe.color),Z.set([fe.roughness||0,fe.metalness||0,fe.userData.cls||0],ne*3),ne++;S.luci||G.setAttribute("aS",new ui(Z,3)),$.receiveShadow=!0,$.castShadow=S.cast,$.computeBoundingSphere(),n.add($)}let le=[];for(let{list:S}of M.values())le.push(...S);let V=(S,A,G,Z,$,ne,fe=0)=>le.push(new Ne().compose(new I(Z,$,ne),new ot().setFromEuler(new Tn(0,0,fe)),new I(S,A,G)));for(let S of pe){let A=new I().setFromMatrixPosition(S);V(.4,.05,.42,A.x-.03,A.y+.245,A.z),V(.05,.32,.42,A.x+.215,A.y+.43,A.z)}V(.6,.42,.82,-8.6,.7,-7.2),V(...ce),V(2*He+1,.4,Pi+1,0,-.2,Nr);for(let S of[-1,1])V(He+.6,.3,Pi+1,S*He/2,9.53,Nr,-S*.13);return i.field.value=Ox(le),{set vicino(S){oe.geometry=S?Y:ie},set fine(S){i.fine.value=S?1:0},set zone(S){i.zone.value=S,w.color.setScalar(1-.93*S),H=S,No.ora()}}}var gi={rifMap:{value:null},rifM:{value:new Ne},rifOn:{value:0},rifPass:{value:0},rifVero:{value:1},rifDue:{value:0},rifM2:{value:new Ne},rifLato:{value:new Se}};function ug(n,e,t,i){let r=matchMedia("(pointer:coarse)").matches,a=!0,s=new kn(r?512:1024,r?384:768,{type:En,generateMipmaps:!0,minFilter:Qn,magFilter:pn}),o=new wn(104,4/3,.05,160),l=new Tn(0,0,0,"YXZ"),c=new I,h=new Ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);gi.rifMap.value=s.texture;let u=0,d=!1,p=r?512:1024,m=r?384:768;return{get on(){return u},set on(v){u=+v||0,gi.rifOn.value=u,a=!r||u>=1,gi.rifVero.value=a?r?.6:1:0},render(v=.8){if(!u||!a)return;let f=v>1;f!==d&&(d=f,s.setSize(d?p*2:p,m)),gi.rifDue.value=d?1:0,t.updateMatrixWorld(),t.getWorldDirection(c);let g=i().filter(M=>M.visible);for(let M of g)M.visible=!1;let y=n.shadowMap.autoUpdate,x=n.shadowMap.needsUpdate;if(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,gi.rifPass.value=1,gi.rifMap.value=null,n.setRenderTarget(s),o.position.set(t.position.x,-t.position.y,t.position.z),d){let M=Math.atan2(-c.x,-c.z),C=.035,b=Math.min(1.13,Math.max(.8,(v+.1+C)/2+.02)),D=Math.tan(b)*.05;gi.rifLato.value.set(Math.cos(M),-Math.sin(M)),s.scissorTest=!0;for(let _=0;_<2;_++){l.set(0,M+(_?-1:1)*(b-C),0),o.quaternion.setFromEuler(l),o.updateMatrixWorld(),o.projectionMatrix.makePerspective(-D,D,2.6*.05,-.14*.05,.05,160),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),(_?gi.rifM2:gi.rifM).value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),s.viewport.set(_*p,0,p,m),s.scissor.set(_*p,0,p,m),n.setRenderTarget(s),_||(s.scissorTest=!1,n.setRenderTarget(s),n.clear(),s.scissorTest=!0,n.setRenderTarget(s));let L=n.autoClear;n.autoClear=!1,s.texture.generateMipmaps=!!_,n.render(e,o),n.autoClear=L}s.scissorTest=!1,s.viewport.set(0,0,p*2,m)}else l.set(.62+Math.max(0,-Math.asin(c.y))*.45,Math.atan2(-c.x,-c.z),0),o.quaternion.setFromEuler(l),o.updateMatrixWorld(),o.updateProjectionMatrix(),gi.rifM.value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),n.clear(),n.render(e,o);gi.rifMap.value=s.texture,gi.rifPass.value=0;for(let M of g)M.visible=!0;n.shadowMap.autoUpdate=y,n.shadowMap.needsUpdate=x}}}var Vx=new Set(["civitanova","barton","fiume","trento","dozza","arena","roma","cervia"]),fg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},lc=-3.75,Iu=1.72,dg=12,pg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Gx(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(p)),c.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),c.stroke()}},!1);return l.flipY=!1,l}async function Hx(n){let e=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,a=t.width,s=t.height,o=new Uint16Array(r.length),l=new Uint16Array(256);for(let u=0;u<256;u++){let d=(u/255)**2;l[u]=ka.toHalfFloat(d/Math.max(.0045,1-d))}let c=ka.toHalfFloat(1);for(let u=0;u<s;u++)for(let d=0;d<a*4;d++)o[u*a*4+d]=d%4===3?c:l[r[(s-1-u)*a*4+d]];let h=new Nn(o,a,s,xn,En);return h.minFilter=h.magFilter=pn,h.needsUpdate=!0,e.close(),h}function mg(n,e){let t=new An;t.visible=!1,n.add(t);let i=(b=[90,90,90,255])=>{let D=new Nn(new Uint8Array(b),1,1);return D.needsUpdate=!0,D},r=(()=>{let b=new Nn(new Float32Array(4).fill(1),1,1,xn,di);return b.needsUpdate=!0,b})(),a={...Fr,...gi,vetri:{value:i()},macchia:{value:0},shaft:{value:new Ze},shaftB:{value:new Ze},sunD:{value:new I(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Se(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Gx(e)},lo:{value:new I(-30,0,-40)},hi:{value:new I(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:mi.feet},him:{value:mi.him},balls:{value:mi.ball},...ha},s="mix(1.,.10,zone)",o=new Ht({uniforms:a,side:Wt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${pg}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${lc.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${Iu},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${s},1.);}`}),l={map:{value:i()},ora:a.ora,sole:hn.sole,cieloq:a.cieloq,luce:{value:1.3},zone:a.zone},c=new Ht({uniforms:l,side:Wt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${s},1.);}`}),h=new vs;{let b=new Xt(1,1,18,5);h.setIndex(b.index),h.setAttribute("position",b.attributes.position),h.setAttribute("uv",b.attributes.uv),h.setAttribute("posto",new ui(new Float32Array(80),4)),h.instanceCount=1}let u=new je(h,c);u.frustumCulled=!1,u.visible=!1,t.add(u);let d=null,p=new Et({roughness:1});p.onBeforeCompile=b=>{Object.assign(b.uniforms,a,hn),b.vertexShader=`varying vec3 vW;
`+b.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),b.fragmentShader=`varying vec3 vW;${Cs}uniform sampler2D pano,irr,paint,wear,vetri;uniform float macchia,rifOn,rifVero,rifDue;uniform sampler2D rifMap;uniform mat4 rifM,rifM2;uniform vec2 rifLato;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${pg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Iu},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${lc.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
   // riflesso dal panorama, nitido: raggio corretto sul volume della sala, fari e tribune al loro posto; compagno, rete e palla come sopra
   vec3 lucido(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+r*t,d=normalize(h-vec3(0.,${Iu},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);float q=sqrt(clamp(h.y/9.,0.,1.)),l=1.5+1.6*q+.25*max(ro,0.)+.4*(1.-wood),st=(.003+.010*q)*(1.+.4*(1.-wood));vec3 c=vec3(0.);
    for(int i=0;i<3;i++){float k=float(i)-1.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*st,.01,.985)),l).rgb),vec3(6.))*(1.-.35*abs(k));}
    c*=.435*mix(vec3(1.),orVetri,textureLod(vetri,uv,2.).r);
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,s=.05;
    if(netOn>1.5){float tn=((${lc.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);return c;}
   // riflesso vero: nitido dove l'oggetto tocca terra, sempre pi\xF9 sfocato e allungato con l'altezza
   vec3 specchio(vec3 o,vec3 N,vec3 c,float ro){vec2 p;float w,obl=0.;
    if(rifDue>.5){ // due riprese affiancate: la direzione del raggio, gi\xE0 piegata dalle ondulazioni, sceglie quella giusta
     vec3 E=vec3(cameraPosition.x,-cameraPosition.y,cameraPosition.z),D=normalize(o-E),R_=normalize(vec3(-D.z,0.,D.x));D+=R_*N.x*1.3+cross(R_,D)*N.z*1.3;float dx=step(0.,dot(D.xz,rifLato));
     vec4 q=(dx>.5?rifM2:rifM)*vec4(E+D*8.,1.);if(q.w<=0.)return c;p=q.xy/q.w;obl=log2(max(1.,8.*length(D)/q.w));
     float fuori=dx>.5?1.-p.x:p.x;w=smoothstep(0.,.05,fuori)*smoothstep(0.,.03,p.y)*smoothstep(1.,.86,p.y);if(w<=0.)return c;p.x=(clamp(p.x,0.,1.)+dx)*.5;}
    else{vec4 q=rifM*vec4(o,1.);if(q.w<=0.)return c;p=q.xy/q.w+N.xz*vec2(.55,.55);vec2 b=smoothstep(vec2(0.),vec2(.07),p)*smoothstep(vec2(1.),vec2(.93),p);w=b.x*b.y;if(w<=0.)return c;}
    
    float a0=textureLod(rifMap,p,2.).a,a1=textureLod(rifMap,p,3.2).a,a2=textureLod(rifMap,p,4.4).a,a=mix((a0+a1+a2)/3.,.6*a0+.4*a1,wood);a=mix(a,.07,mix((smoothstep(.95,.99,a0)+smoothstep(.93,.985,a1)+smoothstep(.91,.98,a2))/3.,smoothstep(.965,.99,a0),wood)); // la sfocatura sfuma da un oggetto all'altro, senza bordi strappati
    float l=1.3+4.2*sqrt(clamp(a,0.,1.))+.35*max(ro,0.)+.45*(1.-wood)+obl*1.1,st=(.004+.050*a)*(1.+.5*(1.-wood))*exp2(obl);vec3 s=vec3(0.);float k=0.;for(int i=-3;i<=3;i++){float x=float(i),g=exp(-x*x*.22);s+=min(textureLod(rifMap,p+vec2(0.,x*st),l).rgb,vec3(6.))*g;k+=g;}vec3 R=s/k;if(rifVero<.75){vec3 r=reflect(normalize(o-cameraPosition),N);vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,h=.05;if(tc>0.&&tc<40.){float gg=length(e+r.xz*tc);R=mix(R,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+h*.6,.13,gg)*smoothstep(him.w+h,him.w-.12-h,y)*.9);}}
    return mix(c,R,w);}
  `+b.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Mp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${lc.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);float ro_=mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g;vec3 H_;if(rifOn>0.){H_=rifVero>.5?specchio(vW,N,lucido(vW,rr,ro_),ro_):lucido(vW,rr,ro_);F=min(1.,F*(1.+.7*rifOn));}else H_=hall(vW,rr,ro_);reflectedLight.indirectSpecular=H_*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},p.customProgramCacheKey=()=>"campo";let m=new je(new Xt(1,1),p);m.rotation.x=-Math.PI/2,m.position.z=lc,m.receiveShadow=!0,t.add(m);let v=Array.from({length:dg},()=>{let b=new je(new dt,o);return b.geometry.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),b.geometry.setAttribute("uv",new Ve([0,0,0,0,0,0],2)),t.add(b),b});function f(b){let D=Math.min(144,4096/(2*b.FZ)),_=Math.round(2*b.FX*D),L=Math.round(2*b.FZ*D),k=5,B=()=>(k=k*16807%2147483647)/2147483647,W=e(_,L,j=>{let K=.0715*D;for(let oe=0,X=0;oe<_;oe+=K,X++)for(let de=-B()*.5*D;de<L;){let E=(.38+B()*.16)*D,T=B();j.fillStyle=b.listelli?`hsl(${31+B()*3},${24+B()*4}%,${T<.08?62+B()*2:T>.92?68.5+B()*1.5:64+B()*3.2}%)`:`hsl(${29+B()*5},${29+B()*8}%,${T<.1?56+B()*4:T>.88?72+B()*3:63+B()*6}%)`,j.fillRect(oe,de,K+.6,E+.6);for(let P=0;P<4;P++)j.fillStyle=`rgba(${B()<.6?"120,78,40":"255,236,205"},${.04+B()*.08})`,j.fillRect(oe+B()*K,de,1,E);j.fillStyle=`rgba(74,44,20,${b.listelli?.19:.34})`,j.fillRect(oe,de,K,.8),j.fillStyle=`rgba(74,44,20,${b.listelli?.12:.22})`,j.fillRect(oe,de,.7,E),de+=E}let J=oe=>(oe+b.FX)*D,Q=oe=>(oe+b.FZ)*D,ae=(oe,X,...de)=>{j.strokeStyle=oe,j.lineWidth=X*D,j.beginPath(),de.forEach(([E,T],P)=>P?j.lineTo(J(E),Q(T)):j.moveTo(J(E),Q(T))),j.stroke()},ce=(oe,X,de,E,T,P,O)=>{j.strokeStyle=oe,j.lineWidth=X*D,j.beginPath(),j.arc(J(de),Q(E),T*D,P,O),j.stroke()},pe="rgba(95,112,128,.38)",he="rgba(100,140,178,.55)",Y="#eeece4",ie="#b02a33";for(let oe of[-1.9,1.9])ae(pe,.035,[oe,-7.5],[oe,7.5]);ae(he,.05,[-1,6.4],[-1,-3.2]),ae(he,.05,[1.1,5.9],[1.1,-3.8]),ae(pe,.035,[-4.5,5.4],[4.4,5.4]),ae(pe,.035,[-4.5,-5.4],[4.4,-5.4]),ae(Y,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),ae(Y,.05,[-7.25,0],[7.25,0]),ce(Y,.05,0,0,1.8,0,7);for(let oe of[-1,1]){let X=oe*12.65,de=oe*(12.65-5.8);ae(Y,.05,[-2.45,X],[-2.45,de],[2.45,de],[2.45,X]),ce(Y,.05,0,de,1.8,oe>0?Math.PI:0,oe>0?2*Math.PI:Math.PI);let E=oe*(12.65-1.575),T=6.75,P=Math.acos(6.6/6.75);ae(Y,.05,[-6.6,X],[-6.6,E-oe*6.75*Math.sin(P)]),ae(Y,.05,[6.6,X],[6.6,E-oe*6.75*Math.sin(P)]),oe>0?ce(Y,.05,0,E,T,Math.PI+P,2*Math.PI-P):ce(Y,.05,0,E,T,P,Math.PI-P),ce(Y,.05,0,E,1.25,oe>0?Math.PI:0,oe>0?2*Math.PI:Math.PI);for(let O of[-1,1]){for(let w of[1.75,2.95,3.8,4.65])ae(Y,.05,[O*2.45,oe*(12.65-w)],[O*2.6,oe*(12.65-w)]);j.fillStyle=Y;let F=O>0?2.45:-2.61,R=oe>0?12.65-2.6:-12.65+2.2;j.fillRect(J(F),Q(R),.16*D,.4*D),ae(Y,.05,[O*7.25,oe*4.3],[O*7.4,oe*4.3])}}ae(ie,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let oe of[-1,1]){ae(ie,.055,[-4.5,oe*3],[4.5,oe*3]);for(let X of[-1,1])for(let de=0;de<5;de++)ae(ie,.055,[X*(4.7+de*.35),oe*3],[X*(4.85+de*.35),oe*3])}});return W.flipY=!1,W.anisotropy=16,W}function g(b){let D=Math.min(110,4096/(2*b.FZ)),_=Math.round(2*b.FX*D),L=Math.round(2*b.FZ*D),k=e(_,L,B=>{B.fillStyle=b.out,B.fillRect(0,0,_,L);let W=Q=>(Q+b.FX)*D,j=Q=>(Q+b.FZ)*D,K=.08;B.fillStyle=b.nastro||"#1f56b8";let J=(Q,ae,ce,pe)=>{let he=Math.ceil(Math.hypot(ce-Q,pe-ae)/.5);B.beginPath();for(let Y of[-1,1])for(let ie=0;ie<=he;ie++){let oe=(Y<0?ie:he-ie)/he,X=.012*Math.sin(oe*he*1.7+Q*3+ae)+Y*K/2,de=pe===ae?0:1,E=W(Q+(ce-Q)*oe+X*de),T=j(ae+(pe-ae)*oe+X*(1-de));B[Y<0&&!ie?"moveTo":"lineTo"](E,T)}B.fill()};J(-4,-8,4,-8),J(-4,8,4,8),J(-4,-8,-4,8),J(4,-8,4,8)});return k.flipY=!1,k.anisotropy=16,k}function y(b){if(b.floor==="wood")return f(b);if(b.floor==="sand")return g(b);let D=Math.min(100,4096/(2*b.FZ)),_=Math.round(2*b.FX*D),L=Math.round(2*b.FZ*D),k=e(_,L,B=>{let W=(Q,ae,ce,pe,he)=>{B.fillStyle=Q,B.fillRect((ae+b.FX)*D,(ce+b.FZ)*D,pe*D,he*D)};W(b.out,-b.FX,-b.FZ,2*b.FX,2*b.FZ),b.tri?b.tri.forEach((Q,ae)=>b.trasv?W(Q,-4.5,3-ae*6,9,6.01):W(Q,-4.5+ae*3,-9,3.01,18)):W(b.inn,-4.5,-9,9,18),b.zona&&W(b.zona,-4.5,-3,9,6);let j=.05,K="#f6f6f2";for(let Q of[-1,1]){W(K,Q*4.5-(Q>0?j:0),-9,j,18),W(K,-4.5,Q*9-(Q>0?j:0),9,j),W(K,-4.5,Q*3-(Q>0?0:j),9,j);for(let ae=0;ae<5;ae++)for(let ce of[-1,1])W(K,ce>0?4.7+ae*.35:-4.85-ae*.35,Q*3-(Q>0?0:j),.15,j)}W(K,-4.5,-j/2,9,j),B.textAlign="center",B.textBaseline="middle";let J=(Q,ae,ce,pe,he)=>{B.save(),B.translate((ce+b.FX)*D,(pe+b.FZ)*D),B.rotate(he),B.font=`italic 900 ${ae*D}px "Sofia Extra",sans-serif`,B.fillStyle=b.ink,B.globalAlpha=.94,B.fillText(Q,0,0),B.restore()};J(b.name,1.35,0,-(9+b.FZ)/2-.2,0),J(b.name,1.35,0,(9+b.FZ)/2+.2,Math.PI);for(let Q of[-1,1])J("MIA!",1.5,Q*(4.5+b.FX)/2+Q*.35,-6.2,Q*Math.PI/2),J("MIA!",1.5,Q*(4.5+b.FX)/2+Q*.35,6.2,Q*Math.PI/2)});return k.flipY=!1,k.anisotropy=16,k}let x=null,M=matchMedia("(pointer:coarse)").matches,C={pano:a.pano,campo:{paint:a.paint,irr:a.irr,span:a.span,lo:a.lo,hi:a.hi,vetri:a.vetri},tick(b){(a.mare.value||u.visible)&&(a.ora.value=(a.ora.value+b)%3600)},get ora(){return a.ora},flags:u,set walls(b){for(let D of v)D.visible=b},group:t,parts:[m,...v],get name(){return x},get cfg(){return C.c},async load(b,D,_=""){let L=b+_;if(L===x)return C.c;["roma","cervia"].includes(b)&&await lg(D);let k=async P=>{let O=await fetch(P);if(!O.ok)throw new Error(P+" "+O.status);return O},[B,W,j]=await Promise.all([k(`./venues/${L}.bin?v=66`).then(P=>P.arrayBuffer()),k(`./venues/${L}.webp?v=66`).then(P=>P.blob()),Vx.has(b)?k(`./venues/${L}_g.webp?v=66`).then(P=>P.blob()).then(P=>createImageBitmap(P,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),K=new DataView(B).getUint32(0,!0),J=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,K))),{gw:Q,gh:ae}=J,ce=Q*(ae+1),pe=new Uint16Array(B,4+K,ce),he=new Float32Array(B.slice(4+K+2*(ce+ce%2))),Y=await createImageBitmap(W,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ie=Math.min(D.capabilities.maxTextureSize,M?4096:8192);if(Y.width>ie){let P=Y;Y=await createImageBitmap(P,{resizeWidth:ie,resizeHeight:Math.round(P.height*ie/P.width),resizeQuality:"high"}),P.close()}let oe=Qi(new Zt(Y));if(oe.flipY=!1,oe.wrapS=On,oe.minFilter=Qn,oe.anisotropy=4,oe.generateMipmaps=!0,oe.needsUpdate=!0,D.initTexture(oe),a.pano.value.dispose(),a.pano.value=oe,a.vetri.value.dispose(),j){let P=Qi(new Zt(j));P.flipY=!1,P.wrapS=On,P.minFilter=Qn,P.anisotropy=4,P.needsUpdate=!0,a.vetri.value=P,D.initTexture(P)}else a.vetri.value=i();let X=new Float32Array(1024*4);for(let P=0;P<1024;P++)X[P*4]=he[P*3],X[P*4+1]=he[P*3+1],X[P*4+2]=he[P*3+2],X[P*4+3]=1;for(let P=0;P<16;P++)for(let O=0;O<128;O++){let F=P*128+O,R=(31-P)*128+O,w=X[F];X[F]=X[R],X[R]=w}let de=new Uint16Array(X.length);for(let P=0;P<X.length;P++)de[P]=ka.toHalfFloat(Math.min(60,X[P]));let E=new Nn(de,32,32,xn,En);if(E.minFilter=E.magFilter=pn,E.needsUpdate=!0,J.luceAlta&&(E=await Hx(await k(`./venues/${L}_i.webp?v=66`).then(P=>P.blob()))),a.irr.value.dispose(),a.irr.value=E,a.paint.value.dispose(),a.paint.value=Qi(y(J)),D.initTexture(a.paint.value),a.mare.value=J.mare||0,u.visible=!!J.bandiere,J.bandiere){h.attributes.posto.array.set(J.bandiere.flat().slice(0,80)),h.attributes.posto.needsUpdate=!0,h.instanceCount=Math.min(20,J.bandiere.length);let P=0;for(let O=0;O<1024;O++)P+=he[O*3+1];l.luce.value=P/1024,d||(d=Qi(new Zt(await k("./bandiere.webp?v=66").then(O=>O.blob()).then(O=>createImageBitmap(O,{colorSpaceConversion:"none"})))),d.flipY=!1,d.anisotropy=4,d.minFilter=Qn,d.needsUpdate=!0,l.map.value=d,D.initTexture(d))}a.half_.value.set(J.FX,J.FZ),a.wood.value=J.floor==="wood"?1:0,a.sand.value=J.floor==="sand"?1:0,a.cieloq.value=J.cieloq??.3,J.sole?hn.sole.value.set(...J.sole,1):hn.sole.value.set(0,1,0,0),a.span.value=J.span,a.vmax.value=J.vmax,a.lo.value.fromArray(J.box),a.hi.value.fromArray(J.box,3),m.scale.set(2*J.FX,2*J.FZ,1);let T=Q/dg;return v.forEach((P,O)=>{let F=T+1,R=new Float32Array(F*(ae+1)*3),w=new Float32Array(F*(ae+1)*2),z=new Uint16Array(T*ae*6),H=0,le=0,V=0;for(let A=0;A<=ae;A++)for(let G=0;G<F;G++){let Z=(O*T+G)/Q,$=A/ae,ne=(.5-$*J.vmax)*Math.PI,fe=(Z-.5)*2*Math.PI,ve=pe[A*Q+(O*T+G)%Q]/900,be=Math.cos(ne);R[H++]=Math.sin(fe)*be*ve,R[H++]=Iu+Math.sin(ne)*ve,R[H++]=-Math.cos(fe)*be*ve,w[le++]=Z,w[le++]=$}for(let A=0;A<ae;A++)for(let G=0;G<T;G++){let Z=A*F+G;z[V++]=Z,z[V++]=Z+F,z[V++]=Z+1,z[V++]=Z+1,z[V++]=Z+F,z[V++]=Z+F+1}P.geometry.dispose();let S=new dt;S.setAttribute("position",new rt(R,3)),S.setAttribute("uv",new rt(w,2)),S.setIndex(new rt(z,1)),S.computeBoundingSphere(),P.geometry=S}),x=L,C.c=J,J},sole(b,D){for(let _ of["shaft","shaftB","sunD"])a[_].value.copy(b[_].value);a.macchia.value=D},set zone(b){a.zone.value=b}};return C}var Du=96,Wx=matchMedia("(pointer:coarse)").matches;function gg(n,e){let t=new vs;t.setAttribute("position",new Ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=new ui(new Float32Array(Du*4),4),r=new ui(new Float32Array(Du),1);r.setUsage(Od),t.setAttribute("posto",i),t.setAttribute("luce",r);let a=new ui(new Float32Array(Du),1);t.setAttribute("semi",a),t.instanceCount=0;let s={img:{value:null},taglia:{value:1},forza:{value:1}},o=new Ht({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fa,blendSrc:Na,blendDst:Na,blendSrcAlpha:sa,blendDstAlpha:Na,vertexShader:`uniform float taglia;attribute vec4 posto;attribute float luce,semi;varying vec2 p;varying float k,s;
   void main(){p=position.xy;k=luce;s=posto.w;vec3 d=posto.xyz-cameraPosition;float l=length(d);d/=l;vec3 r=normalize(cross(d,vec3(0.,1.,0.))),u=cross(r,d);
    float a=.115*taglia*l*(.55+.45*smoothstep(26.,7.,l))+semi*1.7;gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(posto.xyz+(r*p.x+u*p.y)*a,1.);}`,fragmentShader:"uniform float forza;uniform sampler2D img;varying vec2 p;varying float k,s;void main(){if(dot(p,p)>=1.)discard;float a=(fract(s*.618)-.5)*.9;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 c=texture2D(img,q*.5+.5).rgb;gl_FragColor=vec4(c*k*forza,0.);}"}),l=new kn(256,256,{type:En,depthBuffer:!1,minFilter:Qn,generateMipmaps:!0});s.img.value=l.texture;{let m=new je(new Xt(2,2),new Ht({depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;const float s=3.;
   float h(float x){return fract(sin(x*127.1+s*31.7)*43758.5453);}
   float n(float a,float f){float x=a*f,i=floor(x),t=fract(x);t=t*t*(3.-2.*t);return mix(h(mod(i,f)+f),h(mod(i+1.,f)+f),t);}
   void main(){float r=length(p);if(r>=1.)discard;float a=atan(p.y,p.x)/6.2831853+.5,b=1.-smoothstep(.55,1.,r);
    float raggi=pow(n(a,46.),5.)*exp(-r*(5.+5.*n(a,17.)))*2.6+pow(n(a,19.),4.)*exp(-r*7.)*1.5;
    vec3 c=vec3(1.,.985,.96)*(5.*exp(-r*r*110.)+.95*exp(-r*7.5)+.13*exp(-r*2.7)+raggi);
    // sbavatura iridescente sulla diagonale dell'obiettivo
    vec2 q=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float e=exp(-pow((q.x-.27)/.17,2.)-pow(q.y/.11,2.)),o=exp(-pow((q.x+.27)/.13,2.)-pow(q.y/.04,2.));
    c+=mix(vec3(.62,.95,1.),.5+.5*cos(6.2831853*(q.x*2.6+vec3(.02,.30,.52))),.38)*(e*.30+o*.18)*(.7+.5*n(a,60.));
    gl_FragColor=vec4(c*b,1.);}`})),v=new Lr;m.frustumCulled=!1,v.add(m);let f=e.getRenderTarget();e.setRenderTarget(l),e.render(v,new Rr),e.setRenderTarget(f),m.geometry.dispose(),m.material.dispose()}let c=new je(t,o);c.frustumCulled=!1,c.renderOrder=30,c.visible=!1,n.add(c);let h=[],u=[],d=0,p=new I(0,-99,0);return{mesh:c,get stato(){return[h.length,u.reduce((m,v)=>m+v,0),Math.max(0,...r.array.slice(0,h.length))]},set(m){h=m.slice(0,Du);{let v=h.length,f=v?Math.min(1.9,Math.max(1,h.reduce((g,y)=>g+y[1],0)/v/13.5)):1;s.taglia.value=(v<=8?1:Math.max(.37,Math.min(.5,Math.sqrt(10/v))))*f*f,s.forza.value=v<=8?1:Math.max(.54,(8/v)**.36)}u=h.map(()=>0),h.forEach((v,f)=>{i.setXYZW(f,v[0],v[1],v[2],f+1),a.setX(f,v.length<8?.58+.42*v[6]:Math.max(0,Math.min(1.2,Math.max(v[9]||0,v[10]||0))-.14))}),a.needsUpdate=!0,i.needsUpdate=!0,t.instanceCount=h.length,c.visible=!!h.length,d=0,p.y=-99},tick(m,v,f=1/60){if(!h.length)return;let g=p.distanceToSquared(m)>1;p.copy(m);for(let y=g?h.length:Wx?1:Math.ceil(h.length/14);y>0;y--){let x=h[d];u[d]=!v||v(m,x)?1:0,d=(d+1)%h.length}h.forEach((y,x)=>{let M=m.x-y[0],C=m.y-y[1],b=m.z-y[2],D=Math.hypot(M,C,b)||1,_=(M*y[3]+C*y[4]+b*y[5])/D/(Math.hypot(y[3],y[4],y[5])||1),L=u[x]*Math.min(1,Math.max(0,(_+.05)/.45));r.array[x]+=(L-r.array[x])*(1-Math.exp(-f*14))}),r.needsUpdate=!0}}}var vg={panini:[[-8.7,12.35,-12.6,0,-1,0,.24],[-7.25,12.35,-12.6,0,-1,0,.24],[-5.8,12.35,-12.6,0,-1,0,.24],[-4.35,12.35,-12.6,0,-1,0,.24],[-2.9,12.35,-12.6,0,-1,0,.24],[-1.45,12.35,-12.6,0,-1,0,.24],[0,12.35,-12.6,0,-1,0,.24],[1.45,12.35,-12.6,0,-1,0,.24],[2.9,12.35,-12.6,0,-1,0,.24],[4.35,12.35,-12.6,0,-1,0,.24],[5.8,12.35,-12.6,0,-1,0,.24],[7.25,12.35,-12.6,0,-1,0,.24],[8.7,12.35,-12.6,0,-1,0,.24],[-8.7,12.35,-10.1,0,-1,0,.24],[-7.25,12.35,-10.1,0,-1,0,.24],[-5.8,12.35,-10.1,0,-1,0,.24],[-4.35,12.35,-10.1,0,-1,0,.24],[-2.9,12.35,-10.1,0,-1,0,.24],[-1.45,12.35,-10.1,0,-1,0,.24],[0,12.35,-10.1,0,-1,0,.24],[1.45,12.35,-10.1,0,-1,0,.24],[2.9,12.35,-10.1,0,-1,0,.24],[4.35,12.35,-10.1,0,-1,0,.24],[5.8,12.35,-10.1,0,-1,0,.24],[7.25,12.35,-10.1,0,-1,0,.24],[8.7,12.35,-10.1,0,-1,0,.24],[-8.7,12.35,2.6,0,-1,0,.24],[-7.25,12.35,2.6,0,-1,0,.24],[-5.8,12.35,2.6,0,-1,0,.24],[-4.35,12.35,2.6,0,-1,0,.24],[-2.9,12.35,2.6,0,-1,0,.24],[-1.45,12.35,2.6,0,-1,0,.24],[0,12.35,2.6,0,-1,0,.24],[1.45,12.35,2.6,0,-1,0,.24],[2.9,12.35,2.6,0,-1,0,.24],[4.35,12.35,2.6,0,-1,0,.24],[5.8,12.35,2.6,0,-1,0,.24],[7.25,12.35,2.6,0,-1,0,.24],[8.7,12.35,2.6,0,-1,0,.24],[-8.7,12.35,5.1,0,-1,0,.24],[-7.25,12.35,5.1,0,-1,0,.24],[-5.8,12.35,5.1,0,-1,0,.24],[-4.35,12.35,5.1,0,-1,0,.24],[-2.9,12.35,5.1,0,-1,0,.24],[-1.45,12.35,5.1,0,-1,0,.24],[0,12.35,5.1,0,-1,0,.24],[1.45,12.35,5.1,0,-1,0,.24],[2.9,12.35,5.1,0,-1,0,.24],[4.35,12.35,5.1,0,-1,0,.24],[5.8,12.35,5.1,0,-1,0,.24],[7.25,12.35,5.1,0,-1,0,.24],[8.7,12.35,5.1,0,-1,0,.24]],palaverde:[[-10.4,14.5,-18.75,0,-1,0,1.05],[-10.4,14.5,-16.45,0,-1,0,1.05],[-10.4,14.5,-14.15,0,-1,0,1.05],[-10.4,14.5,-11.85,0,-1,0,1.05],[-10.4,14.5,-9.55,0,-1,0,1.05],[-10.4,14.5,-7.25,0,-1,0,1.05],[-10.4,14.5,-4.95,0,-1,0,1.05],[-10.4,14.5,-2.65,0,-1,0,1.05],[-10.4,14.5,-.35,0,-1,0,1.05],[-10.4,14.5,1.95,0,-1,0,1.05],[-10.4,14.5,4.25,0,-1,0,1.05],[-10.4,14.5,6.55,0,-1,0,1.05],[-10.4,14.5,8.85,0,-1,0,1.05],[-10.4,14.5,11.15,0,-1,0,1.05],[10.4,14.5,-18.75,0,-1,0,1.05],[10.4,14.5,-16.45,0,-1,0,1.05],[10.4,14.5,-14.15,0,-1,0,1.05],[10.4,14.5,-11.85,0,-1,0,1.05],[10.4,14.5,-9.55,0,-1,0,1.05],[10.4,14.5,-7.25,0,-1,0,1.05],[10.4,14.5,-4.95,0,-1,0,1.05],[10.4,14.5,-2.65,0,-1,0,1.05],[10.4,14.5,-.35,0,-1,0,1.05],[10.4,14.5,1.95,0,-1,0,1.05],[10.4,14.5,4.25,0,-1,0,1.05],[10.4,14.5,6.55,0,-1,0,1.05],[10.4,14.5,8.85,0,-1,0,1.05],[10.4,14.5,11.15,0,-1,0,1.05]],barton:[[-7.6,12.45,-22.45,0,-1,0,.63],[-7.6,12.45,-19.05,0,-1,0,.63],[-7.6,12.45,-15.65,0,-1,0,.63],[-7.6,12.45,-12.25,0,-1,0,.63],[-7.6,12.45,-8.85,0,-1,0,.63],[-7.6,12.45,-5.45,0,-1,0,.63],[-7.6,12.45,-2.05,0,-1,0,.63],[-7.6,12.45,1.35,0,-1,0,.63],[-7.6,12.45,4.75,0,-1,0,.63],[-7.6,12.45,8.15,0,-1,0,.63],[-7.6,12.45,11.55,0,-1,0,.63],[-7.6,12.45,14.95,0,-1,0,.63],[7.6,12.45,-22.45,0,-1,0,.63],[7.6,12.45,-19.05,0,-1,0,.63],[7.6,12.45,-15.65,0,-1,0,.63],[7.6,12.45,-12.25,0,-1,0,.63],[7.6,12.45,-8.85,0,-1,0,.63],[7.6,12.45,-5.45,0,-1,0,.63],[7.6,12.45,-2.05,0,-1,0,.63],[7.6,12.45,1.35,0,-1,0,.63],[7.6,12.45,4.75,0,-1,0,.63],[7.6,12.45,8.15,0,-1,0,.63],[7.6,12.45,11.55,0,-1,0,.63],[7.6,12.45,14.95,0,-1,0,.63]],trento:[[-12.45,13.3,-26.75,0,-1,0,.28],[-12.45,13.3,-24.75,0,-1,0,.28],[-12.45,13.3,-22.75,0,-1,0,.28],[-12.45,13.3,-20.75,0,-1,0,.28],[-12.45,13.3,-18.75,0,-1,0,.28],[-12.45,13.3,-16.75,0,-1,0,.28],[-12.45,13.3,-14.75,0,-1,0,.28],[-12.45,13.3,-12.75,0,-1,0,.28],[-12.45,13.3,-10.75,0,-1,0,.28],[-12.45,13.3,-8.75,0,-1,0,.28],[-12.45,13.3,-6.75,0,-1,0,.28],[-12.45,13.3,-4.75,0,-1,0,.28],[-12.45,13.3,-2.75,0,-1,0,.28],[-12.45,13.3,-.75,0,-1,0,.28],[-12.45,13.3,1.25,0,-1,0,.28],[-12.45,13.3,3.25,0,-1,0,.28],[-12.45,13.3,5.25,0,-1,0,.28],[-12.45,13.3,7.25,0,-1,0,.28],[-12.45,13.3,9.25,0,-1,0,.28],[-12.45,13.3,11.25,0,-1,0,.28],[-12.45,13.3,13.25,0,-1,0,.28],[-12.45,13.3,15.25,0,-1,0,.28],[-12.45,13.3,17.25,0,-1,0,.28],[-12.45,13.3,19.25,0,-1,0,.28],[-11.44,12.27,-21.25,-.34,-.94,0,.5],[-11.44,12.27,-14.25,-.34,-.94,0,.5],[-11.44,12.27,-7.55,-.34,-.94,0,.5],[-11.44,12.27,.05,-.34,-.94,0,.5],[-11.44,12.27,6.75,-.34,-.94,0,.5],[-11.44,12.27,13.75,-.34,-.94,0,.5],[12.45,13.3,-26.75,0,-1,0,.28],[12.45,13.3,-24.75,0,-1,0,.28],[12.45,13.3,-22.75,0,-1,0,.28],[12.45,13.3,-20.75,0,-1,0,.28],[12.45,13.3,-18.75,0,-1,0,.28],[12.45,13.3,-16.75,0,-1,0,.28],[12.45,13.3,-14.75,0,-1,0,.28],[12.45,13.3,-12.75,0,-1,0,.28],[12.45,13.3,-10.75,0,-1,0,.28],[12.45,13.3,-8.75,0,-1,0,.28],[12.45,13.3,-6.75,0,-1,0,.28],[12.45,13.3,-4.75,0,-1,0,.28],[12.45,13.3,-2.75,0,-1,0,.28],[12.45,13.3,-.75,0,-1,0,.28],[12.45,13.3,1.25,0,-1,0,.28],[12.45,13.3,3.25,0,-1,0,.28],[12.45,13.3,5.25,0,-1,0,.28],[12.45,13.3,7.25,0,-1,0,.28],[12.45,13.3,9.25,0,-1,0,.28],[12.45,13.3,11.25,0,-1,0,.28],[12.45,13.3,13.25,0,-1,0,.28],[12.45,13.3,15.25,0,-1,0,.28],[12.45,13.3,17.25,0,-1,0,.28],[12.45,13.3,19.25,0,-1,0,.28],[11.44,12.27,-21.25,.34,-.94,0,.5],[11.44,12.27,-14.25,.34,-.94,0,.5],[11.44,12.27,-7.55,.34,-.94,0,.5],[11.44,12.27,.05,.34,-.94,0,.5],[11.44,12.27,6.75,.34,-.94,0,.5],[11.44,12.27,13.75,.34,-.94,0,.5],[-9.8,13.19,-28.25,0,-1,0,.24],[-5.2,13.19,-28.25,0,-1,0,.24],[5.2,13.19,-28.25,0,-1,0,.24],[9.8,13.19,-28.25,0,-1,0,.24],[-9.8,13.19,-21.25,0,-1,0,.24],[-5.2,13.19,-21.25,0,-1,0,.24],[5.2,13.19,-21.25,0,-1,0,.24],[9.8,13.19,-21.25,0,-1,0,.24],[-9.8,13.19,-14.25,0,-1,0,.24],[-5.2,13.19,-14.25,0,-1,0,.24],[5.2,13.19,-14.25,0,-1,0,.24],[9.8,13.19,-14.25,0,-1,0,.24],[-9.8,13.19,-7.25,0,-1,0,.24],[-5.2,13.19,-7.25,0,-1,0,.24],[5.2,13.19,-7.25,0,-1,0,.24],[9.8,13.19,-7.25,0,-1,0,.24],[-9.8,13.19,-.25,0,-1,0,.24],[-5.2,13.19,-.25,0,-1,0,.24],[5.2,13.19,-.25,0,-1,0,.24],[9.8,13.19,-.25,0,-1,0,.24],[-9.8,13.19,6.75,0,-1,0,.24],[-5.2,13.19,6.75,0,-1,0,.24],[5.2,13.19,6.75,0,-1,0,.24],[9.8,13.19,6.75,0,-1,0,.24],[-9.8,13.19,13.75,0,-1,0,.24],[-5.2,13.19,13.75,0,-1,0,.24],[5.2,13.19,13.75,0,-1,0,.24],[9.8,13.19,13.75,0,-1,0,.24],[-9.8,13.19,20.75,0,-1,0,.24],[-5.2,13.19,20.75,0,-1,0,.24],[5.2,13.19,20.75,0,-1,0,.24],[9.8,13.19,20.75,0,-1,0,.24]],civitanova:[[-7.2,10.6,-23.09,0,-1,0,.88],[-7.2,10.6,-18.65,0,-1,0,.88],[-7.2,10.6,-14.21,0,-1,0,.88],[-7.2,10.6,-9.77,0,-1,0,.88],[-7.2,10.6,-5.33,0,-1,0,.88],[-7.2,10.6,-.89,0,-1,0,.88],[-7.2,10.6,3.55,0,-1,0,.88],[-7.2,10.6,7.99,0,-1,0,.88],[-7.2,10.6,12.43,0,-1,0,.88],[-7.2,10.6,16.87,0,-1,0,.88],[7.2,10.6,-23.09,0,-1,0,.88],[7.2,10.6,-18.65,0,-1,0,.88],[7.2,10.6,-14.21,0,-1,0,.88],[7.2,10.6,-9.77,0,-1,0,.88],[7.2,10.6,-5.33,0,-1,0,.88],[7.2,10.6,-.89,0,-1,0,.88],[7.2,10.6,3.55,0,-1,0,.88],[7.2,10.6,7.99,0,-1,0,.88],[7.2,10.6,12.43,0,-1,0,.88],[7.2,10.6,16.87,0,-1,0,.88]],dozza:[[13.26,21.59,-1.84,0,-1,0,.31],[12.86,21.59,.03,0,-1,0,.31],[12.19,21.59,1.82,0,-1,0,.31],[11.27,21.59,3.49,0,-1,0,.31],[10.13,21.59,5.03,0,-1,0,.31],[8.78,21.59,6.38,0,-1,0,.31],[7.24,21.59,7.52,0,-1,0,.31],[5.57,21.59,8.44,0,-1,0,.31],[3.78,21.59,9.11,0,-1,0,.31],[1.91,21.59,9.51,0,-1,0,.31],[-1.91,21.59,9.51,0,-1,0,.31],[-3.78,21.59,9.11,0,-1,0,.31],[-5.57,21.59,8.44,0,-1,0,.31],[-7.24,21.59,7.52,0,-1,0,.31],[-8.78,21.59,6.38,0,-1,0,.31],[-10.13,21.59,5.03,0,-1,0,.31],[-11.27,21.59,3.49,0,-1,0,.31],[-12.19,21.59,1.82,0,-1,0,.31],[-12.86,21.59,.03,0,-1,0,.31],[-13.26,21.59,-1.84,0,-1,0,.31],[-13.26,21.59,-5.66,0,-1,0,.31],[-12.86,21.59,-7.53,0,-1,0,.31],[-12.19,21.59,-9.32,0,-1,0,.31],[-11.27,21.59,-10.99,0,-1,0,.31],[-10.13,21.59,-12.53,0,-1,0,.31],[-8.78,21.59,-13.88,0,-1,0,.31],[-7.24,21.59,-15.02,0,-1,0,.31],[-5.57,21.59,-15.94,0,-1,0,.31],[-3.78,21.59,-16.61,0,-1,0,.31],[-1.91,21.59,-17.01,0,-1,0,.31],[1.91,21.59,-17.01,0,-1,0,.31],[3.78,21.59,-16.61,0,-1,0,.31],[5.57,21.59,-15.94,0,-1,0,.31],[7.24,21.59,-15.02,0,-1,0,.31],[8.78,21.59,-13.88,0,-1,0,.31],[10.13,21.59,-12.53,0,-1,0,.31],[11.27,21.59,-10.99,0,-1,0,.31],[12.19,21.59,-9.32,0,-1,0,.31],[12.86,21.59,-7.53,0,-1,0,.31],[13.26,21.59,-5.66,0,-1,0,.31]],mandela:[[-11.9,14.05,-20.25,0,-1,0,.65],[-11.9,14.05,-17.25,0,-1,0,.65],[-11.9,14.05,-14.25,0,-1,0,.65],[-11.9,14.05,-11.25,0,-1,0,.65],[-11.9,14.05,-8.25,0,-1,0,.65],[-11.9,14.05,-5.25,0,-1,0,.65],[-11.9,14.05,-2.25,0,-1,0,.65],[-11.9,14.05,.75,0,-1,0,.65],[-11.9,14.05,3.75,0,-1,0,.65],[-11.9,14.05,6.75,0,-1,0,.65],[-11.9,14.05,9.75,0,-1,0,.65],[-11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,-22.25,0,-1,0,.25],[-4.5,14.05,-22.25,0,-1,0,.25],[-1.5,14.05,-22.25,0,-1,0,.25],[1.5,14.05,-22.25,0,-1,0,.25],[4.5,14.05,-22.25,0,-1,0,.25],[7.5,14.05,-22.25,0,-1,0,.25],[11.9,14.05,-20.25,0,-1,0,.65],[11.9,14.05,-17.25,0,-1,0,.65],[11.9,14.05,-14.25,0,-1,0,.65],[11.9,14.05,-11.25,0,-1,0,.65],[11.9,14.05,-8.25,0,-1,0,.65],[11.9,14.05,-5.25,0,-1,0,.65],[11.9,14.05,-2.25,0,-1,0,.65],[11.9,14.05,.75,0,-1,0,.65],[11.9,14.05,3.75,0,-1,0,.65],[11.9,14.05,6.75,0,-1,0,.65],[11.9,14.05,9.75,0,-1,0,.65],[11.9,14.05,12.75,0,-1,0,.65],[-7.5,14.05,14.75,0,-1,0,.25],[-4.5,14.05,14.75,0,-1,0,.25],[-1.5,14.05,14.75,0,-1,0,.25],[1.5,14.05,14.75,0,-1,0,.25],[4.5,14.05,14.75,0,-1,0,.25],[7.5,14.05,14.75,0,-1,0,.25],[-22,14.2,-31.75,0,-1,0,.22],[-22,14.2,-23.75,0,-1,0,.22],[-22,14.2,-15.75,0,-1,0,.22],[-22,14.2,-7.75,0,-1,0,.22],[-22,14.2,.25,0,-1,0,.22],[-22,14.2,8.25,0,-1,0,.22],[-22,14.2,16.25,0,-1,0,.22],[-22,14.2,24.25,0,-1,0,.22],[-31,14.6,-31.75,0,-1,0,.22],[-31,14.6,-23.75,0,-1,0,.22],[-31,14.6,-15.75,0,-1,0,.22],[-31,14.6,-7.75,0,-1,0,.22],[-31,14.6,.25,0,-1,0,.22],[-31,14.6,8.25,0,-1,0,.22],[-31,14.6,16.25,0,-1,0,.22],[-31,14.6,24.25,0,-1,0,.22],[21,14.2,-31.75,0,-1,0,.22],[21,14.2,-23.75,0,-1,0,.22],[21,14.2,-15.75,0,-1,0,.22],[21,14.2,-7.75,0,-1,0,.22],[21,14.2,.25,0,-1,0,.22],[21,14.2,8.25,0,-1,0,.22],[21,14.2,16.25,0,-1,0,.22],[21,14.2,24.25,0,-1,0,.22]]};var qx=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Cn=1/450,yg=null,xg=null,_g={value:32767/450},er=-3.75,Bo=1,cc=1.68,Xx=.62,bp=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Mg(n,e,t){let i=new An;i.visible=!1,n.add(i);let r=()=>{let R=new Nn(new Float32Array(768),64,3,xn,di);return R.needsUpdate=!0,R},a=()=>{let R=new Nn(new Uint8Array([0,0,0,255]),1,1);return R.needsUpdate=!0,R},s={luce:{value:a()},luceOn:{value:0},rifPass:gi.rifPass,mats:{value:r()},pano:e,...t,vmax:{value:.625},half_:{value:new Se(9,15)},cieloq:{value:.3},...ha,...hn,qs:_g},o={map:{value:new Nn(new Uint8Array([200,200,200,255]),1,1)}};o.map.value.needsUpdate=!0;let l=new Ht({uniforms:s,side:Wt,vertexShader:`attribute vec3 la,lb;attribute vec2 lu;attribute float mi;varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vLu=lu;vec4 w=vec4(position*qs,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri,luce;uniform float luceOn,rifPass;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${bp}${Cs}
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
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,mix(.25,.09,luceOn),dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,rifPass>.5?clamp(vW.y/8.,.02,.96):1.);}`}),c=new Ht({uniforms:o,side:Wt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),h=new Ht({uniforms:{...hn,luceOn:s.luceOn},side:Wt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float luceOn;varying vec3 vT,vW,vP;${Cs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   // la seduta guarda i fari del campo, il retro dello schienale resta in ombra: \xE8 questo che d\xE0 volume alle file
   float vf=.42+.62*up;if(luceOn>.5){vec3 Lc=normalize(vec3(0.,11.,-3.75)-vW*vec3(.75,1.,.75));vf=.14+.80*pow(max(0.,dot(N,Lc)*.5+.5),1.9);o*=mix(.62,1.,smoothstep(.30,.60,vP.y+.25*(N.y-.2)));}
   vec3 K=vT*orScena*.88*R*vf*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),u={transparent:!0,depthWrite:!1,side:Wt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:Fa,blendSrc:sa,blendDst:Jh,blendSrcAlpha:sa,blendDstAlpha:Na},d=new Ht({...u,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),p=new Ht({...u,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),m={map:{value:o.map.value},orCielo:hn.orCielo},v=new Ht({uniforms:m,side:Ai,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${bp} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),f={map:m.map,ora:{value:0},sole:hn.sole,orCielo:hn.orCielo,orMare:hn.orMare,orSole:hn.orSole},g=new Ht({uniforms:f,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${bp}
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
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),y=()=>{let R=[28.4,31,35,42,55,80,130,260,600,1500,4e3],w=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],z=[],H=[];for(let S of R)for(let A of w)z.push(S,-.3,A);for(let S=0;S<R.length-1;S++)for(let A=0;A<w.length-1;A++){let G=S*w.length+A,Z=G+w.length;H.push(G,G+1,Z,Z,G+1,Z+1)}let le=new dt;le.setAttribute("position",new Ve(z,3)),le.setIndex(H);let V=new je(le,g);return V.frustumCulled=!1,V.renderOrder=2,V},x=R=>{let w=new je(new Zi(1,32,20),R);return w.frustumCulled=!1,w.renderOrder=-5,w},M=(R,w)=>{let z=new dt;z.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),z.setAttribute("uv",new Ve([0,0,0,0,0,0],2));for(let H of["la","lb"])z.setAttribute(H,new Ve([0,0,0,0,0,0,0,0,0],3));return z.setAttribute("mi",new Ve([0,0,0],1)),w&&z.setAttribute("tint",new ui(new Float32Array(3),3)),z.setAttribute("s",new Ve([0,0,0],1)),w?new Yi(z,R,1):new je(z,R)},C=new Xt(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),b=[M(l),M(c),M(h,1),M(d,1),M(p),x(v),M(g)];i.add(...b);let D=null,_=null,L=null,k=9,B=15,W=null,j=null,K=(R,w)=>(Math.floor(R/Bo)+200)*1e3+Math.floor(w/Bo)+400,J=[new I,new I,new I],Q=new pr(...J),ae=new ia,ce=new I,pe=R=>{for(let w=0;w<3;w++){let z=j[R*3+w]*3;J[w].set(W[z]*Cn,W[z+1]*Cn,W[z+2]*Cn)}},he=!1,Y=(R,w)=>{if(w<-20||w>4||R<6.95)return 0;for(let z=3;z>=0;z--)if(R>10.45-.45-(3-z)*.9)return .42*(z+1);return R>7.3?.42:0};function ie(R,w,z,H=Xx){if(he)return Y(R,w);let le=Math.abs(R)<k&&Math.abs(w-er)<B&&z+H>=0?0:-1e9,V=D.get(K(R,w));if(V)for(let S of V){pe(S);let[A,G,Z]=J,$=(G.z-Z.z)*(A.x-Z.x)+(Z.x-G.x)*(A.z-Z.z);if(Math.abs($)<1e-6)continue;let ne=((G.z-Z.z)*(R-Z.x)+(Z.x-G.x)*(w-Z.z))/$,fe=((Z.z-A.z)*(R-Z.x)+(A.x-Z.x)*(w-Z.z))/$;if(ne<-.002||fe<-.002||ne+fe>1.002)continue;let ve=ne*A.y+fe*G.y+(1-ne-fe)*Z.y;ve<=z+H&&ve>le&&(le=ve)}return le}function oe(R,w,z,H,le){if(he)return Math.abs(z)>10.55||H<-21.4||H>10.6?!0:O?!1:H>-20.2&&H<4.2&&R<7.42!=z<7.42||R>7.42&&(H<-19.8||H>3.8);let V=Math.hypot(z-R,H-w);if(V<1e-6)return!1;let S=(z-R)/V,A=(H-w)/V,G=V+.28,Z=new Set;for(let $ of[0,.5,1])for(let ne of[-.2,.2]){let fe=D.get(K(R+S*G*$-A*ne,w+A*G*$+S*ne));if(fe)for(let ve of fe)Z.add(ve)}for(let $ of Z){pe($);for(let ne of[.7,1.15,1.6]){ae.origin.set(R,le+ne,w),ae.direction.set(S,0,A);let fe=ae.intersectTriangle(J[0],J[1],J[2],!1,ce);if(fe&&fe.distanceTo(ae.origin)<G)return!0}}return!1}let X=new I,de={group:i,get parts(){return b},pos:X,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(he)return X.y<.1?"campo":"pietra";if(Math.abs(X.x)<k&&Math.abs(X.z-er)<B&&Math.abs(X.y)<.05)return"campo";let R=-1e9,w=null;for(let le of D.get(K(X.x,X.z))||[]){pe(le);let[V,S,A]=J,G=(S.z-A.z)*(V.x-A.x)+(A.x-S.x)*(V.z-A.z);if(Math.abs(G)<1e-6)continue;let Z=((S.z-A.z)*(X.x-A.x)+(A.x-S.x)*(X.z-A.z))/G,$=((A.z-V.z)*(X.x-A.x)+(V.x-A.x)*(X.z-A.z))/G;if(Z<-.002||$<-.002||Z+$>1.002)continue;let ne=Z*V.y+$*S.y+(1-Z-$)*A.y;ne<=X.y+.05&&ne>R&&(R=ne,w=xg[yg[j[le*3]]])}if(!w)return"pietra";let z=w.t||0,H=w.c;return z===8?"sabbia":z===9||z===10?"erba":z===6?"tappeto":z===3?"legno":z===4?"metallo":z<=2&&H[0]>.2&&H[0]>2.6*H[1]?"terra":"pietra"},gym(){he=!0,i.visible=!1,de.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(R){if(!(!L||L===R)){for(let w of b)i.remove(w),w.geometry.dispose(),w.dispose?.();b=[],o.map.value.dispose(),m.map.value.dispose(),D=_=W=j=null,L=null,de.spots=[]}},async load(R,w,z=""){let H=R+z;if(he=!1,L===H)return;let[le,V]=await Promise.all([fetch(`./venues/${H}_v.bin.gz?v=66`).then(qx),fetch(`./venues/${H}_c.webp?v=66`).then(Me=>{if(!Me.ok)throw new Error(H);return Me.blob()}).then(Me=>createImageBitmap(Me))]),S=new DataView(le).getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(new Uint8Array(le,4,S))),G=4+S,Z=(Me,_e)=>{let Ce=new Me(le,G,_e);return G+=Ce.byteLength,G+=(4-G%4)%4,Ce};Cn=1/(A.q||450),_g.value=32767*Cn,j=Z(Uint32Array,A.nf*3),W=Z(Int16Array,A.nv*3);let $=Z(Uint8Array,A.nv*3),ne=Z(Uint8Array,A.nv*3),fe=Z(Uint8Array,A.nv);yg=fe,xg=A.mats;let ve=A.lm?Z(Uint16Array,A.nv*2):null;s.luce.value.dispose(),s.luceOn.value=ve?1:0,s.luce.value=ve?await fetch(`./venues/${H}_l.webp?v=66`).then(Me=>{if(!Me.ok)throw new Error(H);return Me.blob()}).then(Me=>createImageBitmap(Me,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(async Me=>{if(matchMedia("(pointer:coarse)").matches&&Me.height>2048){let Ce=Me;Me=await createImageBitmap(Ce,{resizeWidth:Math.round(Ce.width*.707),resizeHeight:Math.round(Ce.height*.707),resizeQuality:"high"}),Ce.close()}let _e=Qi(new Zt(Me));return _e.flipY=!1,_e.generateMipmaps=!1,_e.minFilter=_e.magFilter=pn,_e.needsUpdate=!0,w.initTexture(_e),_e}):a();let be=new Float32Array(768);A.mats.forEach((Me,_e)=>{be.set([...Me.c,Me.a],_e*4),be.set([Me.r,Me.m,Me.n,Math.min(14,Me.e)],(64+_e)*4),be.set([...Me.ec,Me.t||0],(128+_e)*4)}),s.mats.value.image.data.set(be),s.mats.value.needsUpdate=!0;for(let Me of b)i.remove(Me),Me.geometry.dispose(),Me.dispose?.();b=[];let re=14,Ae=new Map;for(let Me=0;Me<A.nf;Me++){let _e=j[Me*3]*3,Ce=(Math.floor(W[_e]*Cn/re)+9)*100+Math.floor((W[_e+2]*Cn-er)/re)+9,De=Ae.get(Ce);De||Ae.set(Ce,De=[]),De.push(j[Me*3],j[Me*3+1],j[Me*3+2])}let Ie={position:new rt(W,3,!0),la:new rt($,3,!0),lb:new rt(ne,3,!0),mi:new rt(fe,1),...ve?{lu:new rt(ve,2,!0)}:{}};for(let Me of Ae.values()){let _e=new dt;for(let Xe in Ie)_e.setAttribute(Xe,Ie[Xe]);_e.setIndex(new rt(new Uint32Array(Me),1));let Ce=new wi;for(let Xe of Me)Ce.expandByPoint(J[0].set(W[Xe*3]*Cn,W[Xe*3+1]*Cn,W[Xe*3+2]*Cn));_e.boundingSphere=Ce.getBoundingSphere(new Jn);let De=new je(_e,l);b.push(De)}if(A.cards.length){let Me=[],_e=[],Ce=[],De=[];A.cards.forEach((at,ut)=>{Me.push(...at.p);let[q,Gt,rn,st]=at.u,Tt=8e-4;if(_e.push(q+Tt,Gt+st-Tt,q+rn-Tt,Gt+st-Tt,q+rn-Tt,Gt+Tt,q+Tt,Gt+Tt),at.l.length>3)Ce.push(...at.l);else for(let an=0;an<4;an++)Ce.push(...at.l);let Nt=ut*4;De.push(Nt,Nt+1,Nt+2,Nt,Nt+2,Nt+3)});let Xe=new dt;Xe.setAttribute("position",new Ve(Me,3)),Xe.setAttribute("uv",new Ve(_e,2)),Xe.setAttribute("la",new Ve(Ce,3)),Xe.setIndex(De);let it=Qi(new Zt(V));it.flipY=!1,it.colorSpace=yn,it.anisotropy=8,it.needsUpdate=!0,o.map.value.dispose(),o.map.value=it;let Ge=new je(Xe,c);Ge.frustumCulled=!1,b.push(Ge)}if(R==="cervia"&&b.push(y()),A.sky){let Me=await fetch(`./venues/${H}_s.webp?v=66`).then(Ce=>{if(!Ce.ok)throw new Error(H);return Ce.blob()}).then(Ce=>createImageBitmap(Ce,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),_e=Qi(new Zt(Me));_e.flipY=!1,_e.wrapS=On,_e.minFilter=_e.magFilter=pn,_e.generateMipmaps=!1,_e.needsUpdate=!0,m.map.value.dispose(),m.map.value=_e,w.initTexture(_e),b.push(x(v))}if(_=null,A.ni){let Me=Z(Int16Array,A.ni*3),_e=Z(Uint16Array,A.ni),Ce=Z(Uint8Array,A.ni*3),De=Z(Uint8Array,A.ni),Xe=new Map,it=new Ne;if(A.ni>2e3&&!A.sky){_=new Map;for(let Ge=0;Ge<A.ni;Ge++){let at=K(Me[Ge*3]*Cn,Me[Ge*3+2]*Cn),ut=_.get(at);ut||_.set(at,ut=[]),ut.push(Me[Ge*3+1]*Cn)}}for(let Ge=0;Ge<A.ni;Ge++){let at=De[Ge]+":"+Math.floor(Me[Ge*3]*Cn/re)+":"+Math.floor(Me[Ge*3+2]*Cn/re),ut=Xe.get(at);ut||Xe.set(at,ut=[]),ut.push(Ge)}for(let Ge of Xe.values()){let at=A.pro[De[Ge[0]]],ut=new dt;ut.setAttribute("position",new Ve(at.v.flat(),3)),ut.setIndex(at.f.flat());let q=new Yi(ut,h,Ge.length),Gt=new Float32Array(Ge.length*3),rn=Tt=>{let Nt=(Tt/255)**2;return Nt/Math.max(.0045,1-Nt)};Ge.forEach((Tt,Nt)=>{it.makeRotationY(_e[Tt]/1e4-Math.PI).setPosition(Me[Tt*3]*Cn,Me[Tt*3+1]*Cn,Me[Tt*3+2]*Cn),q.setMatrixAt(Nt,it);let an=.9+.14*(Math.sin(Tt*12.9898)*43758.5453%1+1)%1;for(let mn=0;mn<3;mn++)Gt[Nt*3+mn]=an*rn(Ce[Tt*3+mn])*at.mat.c[mn]}),ut.setAttribute("tint",new ui(Gt,3)),q.computeBoundingSphere(),b.push(q);let st=new Yi(C,d,Ge.length);st.instanceMatrix=q.instanceMatrix,st.boundingSphere=q.boundingSphere,st.renderOrder=1,A.lm||b.push(st)}}if(A.nc){let Me=Z(Int16Array,A.nc*6),_e=Z(Int8Array,A.nc*3),Ce=new Map;for(let De=0;De<A.nc;De++){let Xe=Math.floor(Me[De*6]*Cn/re)+":"+Math.floor(Me[De*6+2]*Cn/re),it=Ce.get(Xe);it||Ce.set(Xe,it=[]),it.push(De)}for(let De of Ce.values()){let Xe=[],it=[],Ge=[];for(let q of De){let[Gt,rn,st,Tt,Nt,an]=[0,1,2,3,4,5].map(ee=>Me[q*6+ee]*Cn),mn=_e[q*3]/127,$n=_e[q*3+1]/127,Ui=Math.min(_e[q*3+2]/127,.34),oi=.18+.55*Math.min(_e[q*3+2]/127,.6),gn=.006,N=Xe.length/3;Xe.push(Gt,rn+gn,st,Tt,Nt+gn,an,Tt+mn*oi,Nt+gn,an+$n*oi,Gt+mn*oi,rn+gn,st+$n*oi,Gt+mn*gn,rn,st+$n*gn,Tt+mn*gn,Nt,an+$n*gn,Tt+mn*gn,Nt+Ui,an+$n*gn,Gt+mn*gn,rn+Ui,st+$n*gn),it.push(1,1,0,0,.8,.8,0,0),Ge.push(N,N+1,N+2,N,N+2,N+3,N+4,N+5,N+6,N+4,N+6,N+7)}let at=new dt;at.setAttribute("position",new Ve(Xe,3)),at.setAttribute("s",new Ve(it,1)),at.setIndex(Ge);let ut=new je(at,p);ut.renderOrder=1,b.push(ut)}}i.add(...b),D=new Map;for(let Me=0;Me<A.nf;Me++){pe(Me);let _e=Math.min(J[0].x,J[1].x,J[2].x),Ce=Math.max(J[0].x,J[1].x,J[2].x),De=Math.min(J[0].z,J[1].z,J[2].z),Xe=Math.max(J[0].z,J[1].z,J[2].z);if(!(Math.min(J[0].y,J[1].y,J[2].y)>24))for(let it=Math.floor(_e/Bo);it<=Math.floor(Ce/Bo);it++)for(let Ge=Math.floor(De/Bo);Ge<=Math.floor(Xe/Bo);Ge++){let at=(it+200)*1e3+Ge+400,ut=D.get(at);ut||D.set(at,ut=[]),ut.push(Me)}}L=H},place(R){k=R.FX-.25,B=R.FZ-.25,s.half_.value.set(R.FX,R.FZ),s.vmax.value=R.vmax,s.cieloq.value=R.cieloq??.3;let w=($,ne,fe)=>{let ve=0;for(let[be,re]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])ie($+be,ne+re,fe)>fe-.8&&ve++;return ve>=3},z=($,ne,fe)=>{let ve=1e9,be=D.get(K($,ne));if(be)for(let re of be){pe(re);let[Ae,Ie,Me]=J,_e=(Ie.z-Me.z)*(Ae.x-Me.x)+(Me.x-Ie.x)*(Ae.z-Me.z);if(Math.abs(_e)<1e-6)continue;let Ce=((Ie.z-Me.z)*($-Me.x)+(Me.x-Ie.x)*(ne-Me.z))/_e,De=((Me.z-Ae.z)*($-Me.x)+(Ae.x-Me.x)*(ne-Me.z))/_e;if(Ce<0||De<0||Ce+De>1)continue;let Xe=Ce*Ae.y+De*Ie.y+(1-Ce-De)*Me.y;Xe>fe&&Xe<ve&&(ve=Xe)}return ve},H=new I,le=new I,V=($,ne,fe,ve,be,re)=>{H.set($,ne,fe),le.set(ve-$,be-ne,re-fe);let Ae=le.length();le.divideScalar(Ae);let Ie=new Set;for(let Me=0;Me<Ae;Me+=.45){let _e=D.get(K($+le.x*Me,fe+le.z*Me));if(_e)for(let Ce of _e){if(Ie.has(Ce))continue;Ie.add(Ce),pe(Ce),ae.origin.copy(H),ae.direction.copy(le);let De=ae.intersectTriangle(J[0],J[1],J[2],!1,ce);if(De&&De.distanceTo(H)<Ae-.3)return!1}}return!0},S=[];for(let $=0;$<48;$++){let ne=$/48*6.2832,fe=Math.sin(ne),ve=Math.cos(ne);for(let be=5;be<66;be+=.4){let re=fe*be,Ae=er+ve*be;if(Math.abs(re)<k+.8&&Math.abs(Ae-er)<B+.8)continue;let Ie=ie(re,Ae,30,0);for(let Me=0;Me<8&&Ie>-1;Me++){if(Ie<(R.vista?.[1]??20)&&(!R.vista||Math.abs(re)<R.vista[0]&&Math.abs(Ae-er)<R.vista[2])&&(!_||[0,1,-1].some(_e=>[0,1,-1].some(Ce=>_.get(K(re+_e,Ae+Ce))?.some(De=>Math.abs(De-Ie)<.75))))&&z(re,Ae,Ie+.25)>Ie+2&&w(re,Ae,Ie)&&V(re,Ie+cc,Ae,0,1.2,er)&&V(re,Ie+cc,Ae,2.5,1.2,er+5)&&V(re,Ie+cc,Ae,-2.5,1.2,er-5)){S.push({p:[re,Ie,Ae],w:ne,r:be});break}Ie=ie(re,Ae,Ie-.9,0)}}}let A=$=>Math.abs(Math.sin($.w)),G=($,ne)=>{let fe=S.filter(ve=>ve.p[1]>.9&&!Z.some(be=>Math.hypot(be.p[0]-ve.p[0],be.p[2]-ve.p[2])<4)).sort((ve,be)=>ne(be)-ne(ve));fe.length&&Z.push({name:$,p:fe[0].p})},Z=[{name:"Campo",p:[0,0,er+6]}];G("Tribuna",$=>A($)*8-Math.abs($.p[1]-3.2)),G("In alto",$=>$.p[1]+A($)*1.5-Math.abs($.p[2]-er)*.12),G("Curva",$=>-A($)*8+Math.min($.p[1],6)*.4),G("Di fronte",$=>$.p[0]*-Math.sign(Z[1]?.p[0]||1)*.3-Math.abs($.p[1]-4)),de.spots=Z,de.count=S.length},jump(){if(!O){if(F&&!E(X.y+1.1)){X.copy(F),T=X.y;return}O=!0,P=4.9}},vede(R,w){if(!D)return!0;ae.origin.copy(R),ae.direction.set(w[0]-R.x,w[1]-R.y,w[2]-R.z);let z=ae.direction.length();ae.direction.divideScalar(z);let H=new Set;for(let le=0;le<z-.6;le+=.45){let V=D.get(K(R.x+ae.direction.x*le,R.z+ae.direction.z*le));if(V)for(let S of V){if(H.has(S))continue;H.add(S),pe(S);let A=ae.intersectTriangle(J[0],J[1],J[2],!1,ce);if(A&&A.distanceTo(R)<z-.6)return!1}}return!0},metti(R,w,z){O=!1,X.copy(R),T=R.y,de.yaw=w,de.pitch=z},go(R){O=!1,F=null;let w=de.spots[R];if(!w)return;X.set(w.p[0],w.p[1],w.p[2]);let z=-X.x,H=er-X.z;de.yaw=R?Math.atan2(-z,-H):0,de.pitch=R?-Math.atan2(X.y+cc-.5,Math.hypot(z,H))*.75:.06,T=X.y},update(R,w,z,H){f.ora.value=(f.ora.value+R)%3600;let le=Math.hypot(w,z),V=(H?5.2:2.7)*Math.min(1,le),S=0;if(le>.05){let G=Math.sin(de.yaw),Z=Math.cos(de.yaw),$=(w*Z-z*G)/le,ne=(-w*G-z*Z)/le,fe=V*R;for(let[ve,be]of[[$,ne],[$,0],[0,ne]]){let re=X.x+ve*fe,Ae=X.z+be*fe;if(Math.hypot(ve,be)<.05||oe(X.x,X.z,re,Ae,X.y))continue;let Ie=ie(re,Ae,X.y);if(!(O?Ie<-1e8:Ie<X.y-.75)){X.set(re,O?X.y:Ie,Ae),S=fe*Math.hypot(ve,be);break}}}let A=!1;if(O){P-=10*R,X.y+=P*R;let G=ie(X.x,X.z,X.y,.35);P<0&&G>-1e8&&X.y<=G?(X.y=G,O=!1,A=!0):X.y<-3&&(O=!1,F&&X.copy(F)),T=X.y,S=0}else S&&E(X.y)>=5&&(F??=new I).copy(X);return A&&(de.atterrato=!0),T+=(X.y-T)*(1-Math.exp(-R*11)),de.bob+=S,S},eye(R){return R.set(X.x,T+cc+Math.sin(de.bob*4.6)*.012,X.z)}};function E(R){let w=0;for(let z=0;z<8;z++){let H=z*.7854,le=X.x+Math.sin(H)*.3,V=X.z+Math.cos(H)*.3;!oe(X.x,X.z,le,V,R)&&ie(le,V,R)>-1e8&&w++}return w}let T=0,P=0,O=!1,F=null;return de}var wg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],jx=Object.fromEntries(wg.map(n=>[n,fetch(`./snd/${n}.wav?v=66`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Re=null,Ii,pc,ko,Tg={},hc=0,uc=null,zu=null,Ag=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Eg(n){let e=Re.sampleRate,t=n?Ag(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Re.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[l,c,h,u,d]=n,p=2*(c-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),C=0;for(let b=0;b<M&&y+b<i;b++)C+=(Math.random()*2-1-C)*Math.max(.12,.6-v*.004),s[y+b]+=C*x*(1-b/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var Ei=null,Vo=null,fc=!0,Ap=.8,Wa=null,Go=null,Ho=!1;var Fu=!1,dc=()=>fc&&Fu&&!Ho&&!Ei?.1:0,Uu=(n,e=.1)=>{ko?.gain.setTargetAtTime(n,Re.currentTime,e);let t=fc&&Fu&&!Ho&&Ei;Vo?.brezza.gain.setTargetAtTime(t?Ei==="mare"?.03:.045:0,Re.currentTime,e),Vo?.mare.gain.setTargetAtTime(t&&Ei==="mare"?.58:0,Re.currentTime,e),Vo?.cicale.gain.setTargetAtTime(t&&Ei==="brezza"?1:0,Re.currentTime,e)};function Cg(){let n=Re.sampleRate*9,e=Re.createBuffer(2,n,Re.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,c[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;c[u]=c[u]*d+c[n-4e3+u]*(1-d)}}let t=(l,c)=>{let h=Re.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Re.sampleRate,h.playbackRate.value=l,h.start(0,Math.random()*6),h},i=(l,c,h)=>{let u=Re.createOscillator(),d=Re.createGain();u.frequency.value=c,d.gain.value=h,u.connect(d).connect(l),u.start()},r=Re.createGain(),a=Re.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Wa);let s=Re.createGain();s.gain.value=0,s.connect(Wa),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([l,c,h,u])=>{let d=Re.createGain(),p=Re.createBiquadFilter(),m=Re.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let D=0;D<v;D++){let _=D/(v-1),L=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[D]=c*Math.max(0,L)+.004,g[D]=h*(.55+.9*L)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(l*Re.sampleRate),x=Re.createBuffer(1,y,Re.sampleRate),M=x.getChannelData(0),C=0;for(let D=0;D<y;D++){let _=D/y*(v-1),L=Math.min(v-2,_|0),k=f[L]+(f[L+1]-f[L])*(_-L),B=Math.min(.6,g[L]/Re.sampleRate*6.28);C+=(Math.random()*2-1-C)*B,M[D]=C*k*3.2}let b=Re.createBufferSource();b.buffer=x,b.loop=!0,d.gain.value=1,p.frequency.value=5200,b.connect(p).connect(d).connect(m).connect(s),b.start(0,Math.random()*l)});{let c=Math.ceil(6.7*Re.sampleRate),h=Re.createBuffer(1,c,Re.sampleRate),u=h.getChannelData(0),d=Re.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<c;y++)f--<=0&&(f=Math.round(Re.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(c-y)/3e3);let g=Re.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Re.createGain();return o.gain.value=0,o.connect(Wa),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([l,c,h,u])=>{let d=Math.ceil(l*Re.sampleRate),p=Re.createBuffer(1,d,Re.sampleRate),m=p.getChannelData(0),v=0;for(let M=0;M<d;M++){let C=M/Re.sampleRate,b=M/d,D=Math.sin(Math.PI*Math.min(1,b*1.25))**.6*(b<.8?1:0);v+=h*(1+.03*Math.sin(C*2.1))/Re.sampleRate;let _=v%1;m[M]=(Math.random()*2-1)*Math.exp(-_*4.2)*D*(.8+.2*Math.sin(C*5.3))}let f=Re.createBufferSource(),g=Re.createBiquadFilter(),y=Re.createGain(),x=Re.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=c,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*l)}),{brezza:r,mare:s,cicale:o}}var Ut={get on(){return fc},set on(n){fc=n,Uu(dc())},set sand(n){Ei=n||null,!(!Re||!Ii)&&(Ei&&!Vo&&(Vo=Cg()),Ei&&Nu(["sabbia"]),Uu(dc()))},get sand(){return Ei},get room(){return ko?ko.gain.value:null},get state(){return Re?.state},set live(n){Fu=n,Re&&(n&&Re.resume().catch(()=>{}),Uu(dc(),n?.4:.18))},sleep(){Re?.suspend()},get vol(){return Ap},set vol(n){Ap=n,Wa?.gain.setTargetAtTime(n/.8,Re.currentTime,.03)},set space(n){uc=n,hc=n?n[4]?n[5]??.7:.5:0,!(!Re||!Go)&&(zu.buffer=Eg(n),Ho||Go.gain.setTargetAtTime(hc,Re.currentTime,.1))},get space(){return uc&&{size:uc,rt:Ag(uc)}},set zone(n){Ho!==n&&(Ho=n,!(!Re||!Ii)&&(Uu(dc(),n?.5:.25),Go.gain.setTargetAtTime(n?Math.max(.55,hc*1.35):hc,Re.currentTime,.2)))}},$x=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Re?Fu&&Re.state!=="running"&&Re.resume().catch(()=>{}):Wo()},{capture:!0,passive:!0});function Wo(){$x();try{Re=Re||new AudioContext,Re.resume().catch(()=>{})}catch{return}if(Ii)return;let n=Re.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Wa=Re.createGain(),Wa.gain.value=Ap/.8,n.connect(Wa).connect(Re.destination),Ii=Re.createGain(),Ii.connect(n),pc=Re.createBuffer(1,Re.sampleRate,Re.sampleRate);let e=pc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;zu=Re.createConvolver(),zu.buffer=Eg(uc),Go=Re.createGain(),Go.gain.value=Ho?.55:hc,Ii.connect(Go).connect(zu).connect(n),Ei&&(Vo=Cg(),Nu(["sabbia"]));for(let t of wg)jx[t].then(i=>i&&Re.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Tg[t]=i,t==="room")){let r=Re.createBufferSource();ko=Re.createGain(),ko.gain.value=dc(),r.buffer=i,r.loop=!0,r.connect(ko).connect(Wa),r.start()}}).catch(()=>{})}var Or=()=>Re&&Ii&&fc,Rg={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},Lg={},Sp=new Set,bg=null;function Nu(n){if(Re){for(let e of n)if(!Sp.has(e)){Sp.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=66`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Re.decodeAudioData(i)).then(i=>(Lg[e]??=[]).push(i)).catch(()=>Sp.delete(e))}}}function Yx(n,e){let t=n==="tappeto",i=t?"pietra":n,r=Lg[i];if(!r?.length){Nu([i]);return}let a=r[Math.random()*r.length|0];a===bg&&(a=r[(r.indexOf(a)+1)%r.length]),bg=a;let s=Re.createBufferSource(),o=Re.createGain(),l=Re.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*Rg[i]*(.85+Math.random()*.3)*(t?.7:1),l.pan.value=(Math.random()-.5)*.44;let c=s.connect(o);if(t){let h=Re.createBiquadFilter();h.type="lowpass",h.frequency.value=900,c=c.connect(h)}c.connect(l).connect(Ii),s.start()}var wp={},Zx=n=>{let e=Tg[n];if(!e||!Ei)return e;if(wp[n])return wp[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let c=0;c+r<Math.min(i.length,t*.3);c+=r){let h=0;for(let u=0;u<r;u++)h+=i[c+u]*i[c+u];h>s&&(s=h,a=c)}let o=Math.min(i.length,a+Math.round(t*.42)),l=Re.createBuffer(e.numberOfChannels,o,t);for(let c=0;c<e.numberOfChannels;c++){let h=e.getChannelData(c),u=l.getChannelData(c),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return wp[n]=l};function Jx(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createBiquadFilter(),l=Re.createGain(),c=Re.createStereoPanner();a.buffer=pc,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,c.pan.value=i,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)l.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(l).connect(c).connect(Ii),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function Ls(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=Zx(n);if(!s)return!1;let o=Re.createBufferSource(),l=Re.createGain(),c=Re.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Re.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Ii),o.start(),!0}function Oo(n,e,t,i){let r=Re.currentTime,a=Re.createOscillator(),s=Re.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ii),a.start(r),a.stop(r+i+.05)}function Tp(n,e,t,i){let r=Re.currentTime,a=Re.createBufferSource(),s=Re.createBiquadFilter(),o=Re.createGain();a.buffer=pc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ii),a.start(r),a.stop(r+i+.1)}function Sg(n){let e=Re.currentTime,t=Re.createBufferSource(),i=Re.createBiquadFilter(),r=Re.createGain();t.buffer=pc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ii),t.start(e),t.stop(e+.5)}var jt={hit(n,e,t){if(!Or())return;if(!t){Ls(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(Ei?.86:1),{cut:Ei?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)Ls("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&Ls(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&Ls(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Oo(120,38,.42*h*h,.12+.16*h):n==="dig"&&Oo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Sg((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Or()&&Ei){Oo(90,42,.34*n,.1),Jx(.2*n,1500,.16,0);return}Or()&&Ls("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Or()){if(Ei&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){Yx(t,n*(e?1:.34));return}Oo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Ls("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Nu(Object.keys(Rg))},note(n,e=.07){if(!Or())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Re.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Re.createOscillator(),h=Re.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Ii),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Or()&&(Oo(62,40,.3,.16),setTimeout(()=>Or()&&Oo(54,38,.2,.16),190))},net(n){Or()&&(Tp(1400,380,.3*n,.05),Sg(.26*n),Ls("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Or()&&Tp(500,1200,.12,.12)},rush(n){Or()&&Tp(260,1500,.17,n)}};var Ci={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Xa=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],Kx={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Pg={A:"Attacco",E:"Alzata",D:"Difesa"},Cp=6,Jt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Pg[n]} positiva al ${e}% (min. ${t})`,v:i=>qa(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/qa(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>qa(t,"A")>=e?Ug(t,"A"):0,n})},fn=[{name:"Under 17",goals:[Jt.rally(6),Jt.att(3),Jt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Jt.rally(12),Jt.shot("roll",2,"roll shot"),Jt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Jt.rally(15),Jt.shot("topspin",3,"topspin"),Jt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Jt.shot("cut",3,"diagonali strette"),Jt.combo("Cambio di ritmo",2),Jt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Jt.zone(1),Jt.combo("Repertorio completo",1),Jt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Jt.hard(5,48),Jt.combo("Giro perfetto",3),Jt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Jt.zone(12),Jt.eff(60,10),Jt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Jt.combo("Contrattacco",5),Jt.rally(50),Jt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Jt.zone(24),Jt.hard(10,56),Jt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Ig=n=>n/(fn.length-1);function Dg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var qa=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Ug=(n,e)=>{let t=qa(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Ep=()=>({"#":0,"+":0,"-":0,"=":0}),Ou=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Xa[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Ep(),E:Ep(),D:Ep()},prev:null}),mc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function zg(n,e){let t=mc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=Kx[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Ci[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Ci[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Cp&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=mc(n),i}function Fg(n){n.kills++;let e=mc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Ng(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Bg(n){let e=["A","E","D"].reduce((c,h)=>c+qa(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:Pg[c],n:qa(n,c),h:n.tot[c]["#"],pos:qa(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/qa(n,c)):0,err:n.tot[c]["="],eff:Ug(n,c)}))}}var Rp=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Bu=n=>n>=100?3:n>=30?2:n>=8?1:0,Og=[8,30,100],kg="vp-carriera",Qx=()=>({cat:0,sel:0,goals:fn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Vg(){let n=Qx();try{let e=JSON.parse(localStorage.getItem(kg)||"null");e?n={...n,...e,goals:fn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function da(n){try{localStorage.setItem(kg,JSON.stringify(n))}catch{}}function Gg(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};fn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Bu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Bu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<fn.length-1&&(n.cat++,n.sel=n.cat,t.promo=fn[n.cat].name),da(n),t}var ii={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var e_="MIA!";var Lp="sites.smartlabdesign.it/mia",te=n=>document.getElementById(n),Oi=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Ps=(n,e,t)=>Math.max(e,Math.min(t,n)),Is={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Hg={"#":"g","+":"p","-":"m","=":"e"},ri=matchMedia("(pointer:coarse)").matches,Wg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',qg={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},t_=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Xg=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Ds=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&t_.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),jg=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),n_=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function $g({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=te("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",M=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};M(),addEventListener("resize",M);function C(N,ee,ye,ue,we=0){u.strokeStyle=ye;for(let[Pe,Ee]of we?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=ue*(Pe===1?1:Ee*we),u.lineWidth=ee*Pe,u.beginPath(),u.arc(0,0,N,0,6.2832),u.stroke();u.globalAlpha=1}let b=0;function D(N,ee){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let ye=!1,ue=f*.5;if(N){ye=!0,h.style.transform=`translate(${N.x-f*2}px,${N.y-f*2}px)`,u.translate(f*2,f*2);let we=N.left,Pe=Math.abs(we)<=N.win,Ee=Pe?1:we>0?Ps(1-(we-N.win)/.34,0,1)**1.6*.75:0,$e=!Pe&&we<0,$t=(U,se,me)=>Math.round(U+(se-U)*me),Ft=$e?Is["-"]:`rgb(${$t(255,61,Ee)},255,${$t(255,160,Ee)})`,Yn=1+Math.max(0,we)*2.2-(we<0?Math.min(.12,-we):0);if(Pe){let U=1-Math.abs(we)/N.win*.45,se=u.createRadialGradient(0,0,0,0,0,ue*1.7);se.addColorStop(0,"rgba(61,255,160,0)"),se.addColorStop(.4,`rgba(61,255,160,${.05*U})`),se.addColorStop(.6,`rgba(61,255,160,${.38*U})`),se.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=se,u.beginPath(),u.arc(0,0,ue*1.7,0,6.2832),u.fill()}C(ue,Pe?5:2,Pe?Is["#"]:"#fff",Pe?1:.62,Pe?1:.35),u.strokeStyle=Pe?Is["#"]:"#fff",u.lineWidth=Pe?6:3,u.lineCap="round";let vn=Pe?ue*1.17:ue*1.3-ue*.1*Ee;u.globalAlpha=Pe?1:.35+.5*Ee;for(let U=0;U<4;U++){let se=U*1.5708+.7854;u.beginPath(),u.arc(0,0,vn,se-.2,se+.2),u.stroke()}u.globalAlpha=1,(Yn>1.01||$e)&&C(ue*Yn,2.5+4*Ee,Ft,Ps((.8-we)*5,0,1),.5+.5*Ee),Pe&&(ye="go")}if(g){g.t+=ee;let we=g.t/.42;we>=1?g=null:N||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),ye=!0,C(ue*(1+.75*(1-(1-we)**3)),7*(1-we)+1,g.c,(1-we)**1.5,g.g))}h.style.opacity=ye?1:0,b+=((ye==="go"?1:0)-b)*(1-Math.exp(-ee*(ye==="go"?40:7))),te("edge").style.opacity=b*.85,document.body.classList.toggle("now",ye==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-ee*11)),Math.abs(v-m)<3&&(m=v),te("pts").textContent=Oi(m)),y>0&&!ae&&(y-=ee)<=0&&te("judge").classList.remove("on")}let _=(N,ee)=>{N.classList.remove(ee),N.offsetWidth,N.classList.add(ee)};function L(){let N=mc(p);te("mult").textContent="\xD7"+N,te("mult").className=N>1?"up":"",te("rally").textContent=p.rally,te("left").innerHTML=[0,1,2].map(we=>`<i class="${we<p.balls?"":"off"}">${Wg}</i>`).join(""),te("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),te("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/Cp));let ee=fn[p.cat].goals,ye=ee.findIndex((we,Pe)=>!n.goals[p.cat][Pe]&&we.v(p)<we.n),ue=ee[ye];te("goal").hidden=!ue,ue&&(te("gname").textContent=ue.t,te("gbar").style.transform=`scaleX(${Ps(ue.v(p)/ue.n,0,1)})`)}function k(N){let ee=te("strip"),ye=document.createElement("b");for(ye.className=Hg[N[1]]+" in",ye.textContent=N,ee.append(ye);ee.children.length>(innerWidth<600?8:14);)ee.firstChild.remove()}let B=document.title,W=N=>N==="Avversario"?"Il tuo avversario":N,j=0;function K(N,ee){let ye=te("dpres");ye.hidden=!1,[N.seat,1-N.seat].forEach((ue,we)=>{let Pe=ye.children[we],Ee=N.on[ue],$e=Ee&&N.ready[ue];Pe.className=$e?"ok":Ee?"on":"",Pe.children[1].textContent=ee[we],Pe.children[2].textContent=$e?ue?"Ha accettato":"Pronto":Ee?we?ue?"Sta per accettare":"Fuori dalla pagina":ue?"Tocca a te":"Ti preparo il campo":ue?"Non ancora arrivato":"Fuori dalla pagina"})}let J=[],Q=["Tu","Avversario"],ae="",ce=null,pe=N=>[Ds.find(ee=>ee.id===N.place)?.name,Xa[N.mode].name.toLowerCase(),N.tre?"tre tocchi":"un tocco a testa"].join(", ");function he(){let{mine:N,his:ee,names:ye}=ce,ue=(Ee,$e)=>{let $t=Ee?+$e(Ee):NaN;return Number.isFinite($t)?Oi(Math.max(0,Math.min(999,$t))):"\u2013"},we=[["Attacchi perfetti",Ee=>Ee.tot?.A?.["#"]],["Alzate perfette",Ee=>Ee.tot?.E?.["#"]],["Difese perfette",Ee=>Ee.tot?.D?.["#"]],["Errori",Ee=>(Ee.tot?.A?.["="]||0)+(Ee.tot?.E?.["="]||0)+(Ee.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Ee=>Ee.top]];te("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+we.map(([Ee,$e])=>`<tr><th>${Ee}</th><td>${ue(N,$e)}</td><td>${ue(ee,$e)}</td></tr>`).join("");let Pe=te("erows").querySelectorAll("tr:first-child th");Pe[1].textContent=ye[0],Pe[2].textContent=ye[1]}function Y(){te("dmodi").innerHTML=Xa.map((ee,ye)=>`<button data-v="${ye}" aria-pressed="${n.mode===ye}">${ee.name}</button>`).join(""),te("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([ee,ye,ue])=>`<button data-v="${ee}" aria-pressed="${String(+!!n.tre)===ee}"><b>${ye}</b><small>${ue}</small></button>`).join(""),te("dv").textContent=`Si gioca in ${Ds.find(ee=>ee.id===n.place)?.name}, con ${jg.find(ee=>ee.id===n.ball)?.name}`;let N=(ee,ye)=>ee.parentNode.querySelectorAll("button").forEach(ue=>ue.setAttribute("aria-pressed",ue===ee));te("dmodi").querySelectorAll("button").forEach(ee=>ee.onclick=async()=>{N(ee),await o("mode",+ee.dataset.v),te("modes").querySelectorAll("button").forEach(ye=>ye.setAttribute("aria-pressed",+ye.dataset.id===n.mode)),c.change()}),te("dtocchi").querySelectorAll("button").forEach(ee=>ee.onclick=()=>{N(ee),n.tre=ee.dataset.v==="1",c.change()})}let ie="";async function oe(){if(ri&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:ie});return}catch(N){if(N.name==="AbortError")return}try{await navigator.clipboard.writeText(ie),te("dok").textContent="Link copiato"}catch{te("dlink").select()}}te("davv").onclick=async()=>{let N="";try{N=await Notification.requestPermission()}catch{}te("davv").hidden=!0,N==="granted"&&(te("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},te("duel").onclick=()=>X.duel({}),te("dx").onclick=()=>c.leave(),te("dnome").oninput=N=>{n.nome=N.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},te("dok").onclick=()=>{let N=te("sfida"),ee=N.dataset.st;if(ee==="arriva")N.dataset.st="pronto",te("dok").disabled=!0,te("dok").textContent="Preparo il campo\u2026",c.accept();else if(ee==="scegli"){if(!c.can){te("dn").textContent="Le sfide funzionano dal sito: "+Lp;return}N.dataset.st="attesa",ie=c.open({}),te("dlink").value=ie,te("dt").textContent="Invito pronto",te("dok").textContent=ri&&navigator.share?"Manda l'invito":"Copia il link",te("dn").textContent="Preparo la stanza\u2026",te("davv").hidden=ri||window.Notification?.permission!=="default"}else ee==="attesa"&&oe()};let X={play(N){oi(),document.body.classList.remove("vs"),p=N,m=v=0,te("pts").textContent="0",te("strip").innerHTML="",te("rcat").textContent=fn[N.cat].name,J=fn[N.cat].goals.map((ee,ye)=>!!n.goals[N.cat][ye]),document.body.className="play"+(N.vs?" vs":"")+(ri&&n.runs<3?" guide":""),X.clear(),L()},cue(N,ee=""){x!==N+ee&&(x=N+ee,te("act").innerHTML=N?`${N}${ee?` <span>${ee}</span>`:""}`:"")},clear(){te("judge").classList.remove("on"),y=0},say(N,ee,ye,ue=1.15){let we=te("judge");we.style.setProperty("--c",Is[N]||"#fff"),we.innerHTML=`<strong>${ee}</strong><small>${ye}</small>`,_(we,"on"),y=ue},touch(N,ee,ye){ye.skill==="A"&&document.body.classList.remove("guide"),L(),k(ye.skill+ye.grade),v=N.pts,_(te("pts"),"hit");let ue=ye.skill==="A"?Ci[ye.shot].name:{E:"Alzata",D:"Difesa"}[ye.skill],we=ye.clean?"pulita":ye.grade==="#"?"perfetta":ye.grade==="+"?ye.early?"in anticipo":"in ritardo":ye.early?"troppo presto":"troppo tardi",Pe=ee.zoneOn?"In trance":ee.tags.at(-1);X.say(ye.grade,Pe&&!ee.zoneOn?Pe:`${ue} ${ye.grade}`,`+${Oi(ee.pts)}${ye.kmh?` \xB7 ${ye.kmh} km/h`:""}${ee.same&&!Pe?" \xB7 colpo gi\xE0 letto":ye.grade==="#"?ye.clean?" \xB7 palla pulita":"":` \xB7 ${we}`}`,Pe?1.6:1.1),g={t:0,x:parseFloat(X.x||innerWidth/2),y:parseFloat(X.y||innerHeight/2),c:Is[ye.grade],g:ye.grade==="#"?1:.4},ee.zoneOn&&(te("zt").textContent="In trance",_(te("zt"),"on")),document.body.classList.toggle("zone",!!N.zone),fn[N.cat].goals.forEach((Ee,$e)=>{!J[$e]&&Ee.v(N)>=Ee.n&&!Ee.t.includes("%")&&(J[$e]=!0,te("toast").innerHTML=`<b>Obiettivo centrato</b> ${Ee.t}`,_(te("toast"),"on"))})},point(N,ee){L(),v=N.pts,_(te("pts"),"hit"),X.say("#","Punto!",ee.back?`+${Oi(ee.pts)} \xB7 pallone recuperato`:N.balls<3?`+${Oi(ee.pts)} \xB7 ${ee.left===1?"ancora uno":"ancora "+ee.left} e recuperi un pallone`:`+${Oi(ee.pts)}`,1.9)},tape(){X.say("-","Nastro!","la palla rallenta",.9)},miss(N){X.say("=",N,"")},ground(N){L(),document.body.classList.remove("zone");let ee=N.code.at(-1);k(ee),X.say("=",te("judge").querySelector("strong")?.textContent||"Palla a terra",N.balls?`Palla a terra \xB7 ${N.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(N,ee,ye){document.body.className="visit"+(ri?" tch":""),te("spots").innerHTML=N.map((ue,we)=>`<button data-i="${we}">${ue}</button>`).join("")+(ri?'<button id="vjump">Salta</button>':"")+'<button id="vout">Esci</button>',ri&&(te("vjump").onclick=ue=>{ye(),ue.currentTarget.blur()}),te("vout").onclick=i,te("spots").querySelectorAll("[data-i]").forEach(ue=>ue.onclick=()=>{ee(+ue.dataset.i),ue.blur()}),te("vhelp").textContent=ri?"Pollice sinistro per camminare, destro per guardare, Salta per scavalcare":"WASD per camminare, trascina per guardare, Maiusc per correre, Spazio per saltare, Esc per uscire",te("vname").textContent=Ds.find(ue=>ue.id===n.place)?.name||""},at(N,ee){X.x=N,X.y=ee},marker:D,stick(N,ee){let ye=te("stick");if(ye.style.opacity=N?1:0,!N)return;ye.style.transform=`translate(${N[0]}px,${N[1]}px)`;let ue=ee[0]-N[0],we=ee[1]-N[1],Pe=Math.max(1,Math.hypot(ue,we)/44);ye.firstElementChild.style.transform=`translate(${ue/Pe}px,${we/Pe}px)`},end(N,ee){E(N,ee)},panel:()=>!te("sfida").hidden,titolo(N){document.title=N?`(1) ${N} \xB7 MIA!`:B},notifica(N,ee){try{if(window.Notification?.permission==="granted"){let ye=new Notification(N,{body:ee,icon:"favicon-64.png",tag:"mia-sfida"});ye.onclick=()=>{window.focus(),ye.close()}}}catch{}},contro(N,ee,ye){clearInterval(j);let ue=te("contro");if(!N){ue.hidden=!0;return}te("c1").textContent=N[0],te("c2").textContent=N[1],te("c3").textContent=pe(ee),ue.hidden=!1;let we=3,Pe=()=>{we>0?(te("c4").textContent=we,_(te("c4"),"on"),ye(we),we--):(clearInterval(j),ue.hidden=!0,ye(0))};Pe(),j=setInterval(Pe,1e3)},hold(N){ae=N,te("attesa").textContent=N,te("attesa").hidden=!N},note(N){te("toast").textContent=N,_(te("toast"),"on")},score(N){let ee=N.seat,ye=1-ee;[[ee,"sa"],[ye,"sb"]].forEach(([ue,we])=>{let Pe=te(we),Ee=Pe.children[1];Pe.classList.toggle("bt",N.serve===ue),Ee.textContent!==String(N.score[ue])&&(Ee.textContent=N.score[ue],_(Ee,"hit"))}),te("sn").textContent=Q[0],te("so").textContent=Q[1],te("vsb").setAttribute("aria-label",`${Q[0]} ${N.score[ee]}, ${Q[1]} ${N.score[ye]}`)},tap(N,ee){document.body.classList.remove("guide"),te("rally").textContent=N.rally;let ye=ee.skill==="A"?Ci[ee.shot].name:{E:"Alzata",D:"Difesa"}[ee.skill],ue=ee.grade==="#"?ee.clean?"pulita":"perfetta":ee.grade==="+"?ee.early?"in anticipo":"in ritardo":ee.early?"troppo presto":"troppo tardi";X.say(ee.grade,`${ye} ${ee.grade}`,(ee.kmh?`${ee.kmh} km/h \xB7 `:"")+ue,1),g={t:0,x:parseFloat(X.x||innerWidth/2),y:parseFloat(X.y||innerHeight/2),c:Is[ee.grade],g:ee.grade==="#"?1:.4}},duel(N){let ee=te("sfida");if(!N){ee.hidden=!0;return}ee.hidden=!1,ee.dataset.st=N.dead?"no":N.guest?"arriva":"scegli",te("dt").textContent=N.dead?"Niente sfida":N.guest?"Sei stato sfidato":"Sfida un amico",te("dn").textContent=N.dead||(N.guest?"Cerco la sfida\u2026":""),te("dnome").value=n.nome||"",te("dpres").hidden=!0,te("davv").hidden=!0,te("dok").disabled=!1,te("dok").textContent=N.guest?"Accetta la sfida":"Crea l'invito",N.guest&&!N.dead&&(te("dok").disabled=!0,c.open(N)),Y()},duelNote(N){te("dn").textContent=N},duelRoom(N,ee,ye){Q=ee;let ue=te("sfida");if(ue.hidden)return;K(N,ee);let we=N.on[1-N.seat],Pe=ue.dataset.st,Ee=N.cfg;ye?(we?te("dn").textContent=Pe==="pronto"?N.ready[1-N.seat]?"Si comincia":`Hai accettato. ${ee[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ee[1]} ti aspetta in campo: ${pe(Ee)}`:te("dn").textContent=Pe==="pronto"?`Hai accettato. ${ee[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ee[1]} ti ha sfidato: ${pe(Ee)}`,Pe==="arriva"?te("dok").disabled=!1:Pe==="pronto"&&N.ready[N.seat]&&(te("dok").textContent="Accettata"),te("dv").textContent=""):Pe==="attesa"&&(te("dn").textContent=we?N.ready[1-N.seat]?`${W(ee[1])} ha accettato, si comincia`:`${W(ee[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(N){document.body.className="end vsend",ce=N;let ee=N.score[N.seat]>N.score[1-N.seat];Q=N.names,te("ehead").textContent=N.resa?`${N.names[1]} ha lasciato il campo`:ee?"Hai vinto":`Ha vinto ${N.names[1]}`,te("ehead").className=ee?"promo":"",te("evote").textContent=`${N.score[N.seat]}-${N.score[1-N.seat]}`,te("ecat").textContent=pe(N.cfg),te("epts").innerHTML=`Scambio pi\xF9 lungo <b>${N.best}</b>`,te("erally").textContent=te("etop").textContent="";for(let ye of["ecode","egoals"])te(ye).innerHTML="";te("ecard").hidden=te("share").hidden=!0,te("again").textContent="Rivincita",te("again").disabled=!1,te("tomenu").textContent="Esci",te("enext").textContent="",he();{let ye=N.fluido,ue=N.solo;te("eflu").hidden=!ye,ye&&(te("eflu").textContent=`Fluidit\xE0: ${ye.fps} fotogrammi al secondo, ${ye.salti} saltati al minuto${ue?`. Da solo: ${ue.fps} e ${ue.salti}`:""}`)}},hisStats(N){ce&&(ce.his=N,he())},rematch(N,ee){let ye=!N||!N.on[1-N.seat];te("enext").textContent=ye?`${ee[1]} \xE8 uscito`:N.ready[1-N.seat]?`${ee[1]} vuole la rivincita`:N.ready[N.seat]?`Aspetto ${ee[1]}\u2026`:"",ye?te("again").disabled=!0:N.ready[N.seat]||(te("again").disabled=!1,te("again").textContent="Rivincita")},ready(){te("go").disabled=!1,te("go").textContent="Scendi in campo",X.intro()},fail(N){oi(),te("go").textContent=N},menu(N){document.body.className="menu",te("resume").hidden=!N,te("go").classList.toggle("ghost",N),te("go").textContent=N?"Ricomincia":"Scendi in campo",H(),N||rn()}},de=null;te("elogo").innerHTML=`<svg viewBox="${ii.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${ii.word}"/><path fill="#3dffa0" d="${ii.mark+ii.ball}"/></svg>`;function E(N,ee){let ye=Bg(N);de={r:N,R:ye},ce=null,te("eflu").hidden=!0,te("share").hidden=!1,te("again").disabled=!1,te("again").textContent="Ancora",te("tomenu").textContent="Menu",document.body.className="end";let ue=n.bestRally-N.bestRally,we=fn[N.cat].goals.map((Ee,$e)=>({g:Ee,i:$e,ok:n.goals[N.cat][$e],v:Ee.v(N)})),Pe=we.filter(Ee=>!Ee.ok).sort((Ee,$e)=>$e.v/$e.g.n-Ee.v/Ee.g.n)[0];te("ehead").innerHTML=ee.promo?`Promosso in ${ee.promo}`:Rp(ye.vote),te("ehead").className=ee.promo?"promo":"",te("evote").textContent=String(ye.vote).replace(".",","),te("ecat").textContent=[fn[N.cat].name,T(N)].filter(Boolean).join(" \xB7 "),te("epts").innerHTML=`<b>${Oi(N.pts)}</b> punti${ee.record?" <em>record</em>":""}`,te("erally").innerHTML=`<b>${N.bestRally}</b> tocchi di fila${ee.rallyRecord?" <em>record</em>":""}`,te("etop").innerHTML=`<b>${N.top}</b> km/h`,te("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ye.rows.map(Ee=>`<tr><th>${Ee.name}</th><td>${Ee.n}</td><td class="g">${Ee.h}</td><td>${Ee.err}</td><td>${Ee.pos}</td><td>${Ee.eff}</td></tr>`).join(""),te("ecode").innerHTML=N.code.slice(-36).map(Ee=>`<b class="${Hg[Ee[1]]}">${Ee}</b>`).join(""),te("egoals").innerHTML=we.map(Ee=>`<li class="${Ee.ok?"ok":""}"><span>${Ee.g.t}</span><i>${Ee.ok?"fatto":`${Oi(Math.min(Ee.v,Ee.g.n))} su ${Oi(Ee.g.n)}`}</i></li>`).join(""),te("enext").textContent=ee.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":ee.stars.length?`${Ci[ee.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:ue>0&&ue<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${ue===1?"un tocco":ue+" tocchi"}.`:Pe?`Per salire di categoria manca: ${Pe.g.t}.`:"",te("ecard").hidden=!0,te("share").textContent="Condividi il tabellino"}let T=N=>[N.mode?Xa[N.mode].name:"",N.place!=="palestra"?Ds.find(ee=>ee.id===N.place)?.name:""].filter(Boolean).join(" \xB7 "),P=()=>{let{r:N,R:ee}=de;return`${e_} ${fn[N.cat].name}${T(N)?", "+T(N):""}, voto ${String(ee.vote).replace(".",",")}
${Oi(N.pts)} punti, scambio di ${N.bestRally} tocchi
${N.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${Lp}/`};function O(){let{r:N,R:ee}=de,ye=document.createElement("canvas");ye.width=1080,ye.height=1350;let ue=ye.getContext("2d"),we="italic 900 ",Pe='"Sofia Extra",sans-serif',Ee='"Sofia Text",sans-serif',$e=ue.createLinearGradient(0,0,500,1350);$e.addColorStop(0,"#23184f"),$e.addColorStop(.45,"#0d0c18"),$e.addColorStop(1,"#07080c"),ue.fillStyle=$e,ue.fillRect(0,0,1080,1350);let $t=ue.createRadialGradient(860,240,0,860,240,560);$t.addColorStop(0,"#6d4cff88"),$t.addColorStop(1,"#6d4cff00"),ue.fillStyle=$t,ue.fillRect(0,0,1080,900);let Ft=(vn,U,se,me,Te="#fff",ge="left")=>{ue.font=me,ue.fillStyle=Te,ue.textAlign=ge,ue.fillText(vn,U,se)};ue.save(),ue.translate(66,62),ue.scale(.352,.352),ue.translate(-ii.box[0],-ii.box[1]),ue.fillStyle="#fff",ue.fill(new Path2D(ii.word),"evenodd"),ue.fillStyle="#3dffa0",ue.fill(new Path2D(ii.mark+ii.ball)),ue.restore(),Ft(fn[N.cat].name,1008,398,"700 42px "+Ee,"#b9a8ff","right"),Ft(String(ee.vote).replace(".",","),1008,250,we+"270px "+Pe,"#3dffa0","right"),Ft(Rp(ee.vote),1008,340,"700 42px "+Ee,"#fff","right"),Ft(Oi(N.pts),72,520,we+"190px "+Pe),Ft(`punti \xB7 scambio di ${N.bestRally} tocchi \xB7 ${N.top} km/h`,76,578,"700 42px "+Ee,"#d9d6ea"),T(N)&&Ft(T(N),76,630,"700 36px "+Ee,"#b9a8ff");let Yn=690;["Tot","#","Err","Pos%","Eff%"].forEach((vn,U)=>Ft(vn,482+U*127,Yn,"700 36px "+Ee,"#a9a4c4","right"));for(let vn of ee.rows)Yn+=86,ue.fillStyle="#ffffff14",ue.fillRect(72,Yn-62,936,74),Ft(vn.name,92,Yn-10,"700 46px "+Ee),[vn.n,vn.h,vn.err,vn.pos,vn.eff].forEach((U,se)=>Ft(String(U),482+se*127,Yn-8,we+"60px "+Pe,se===1?"#3dffa0":"#fff","right"));return Yn=1040,N.code.slice(-24).forEach((vn,U)=>Ft(vn,72+U%12*79,Yn+Math.floor(U/12)*78,we+"58px "+Pe,Is[vn[1]])),Ft("La prossima \xE8 tua?",72,1242,we+"84px "+Pe),Ft(Lp,76,1300,"700 38px "+Ee,"#b9a8ff"),ye}te("share").onclick=async()=>{let N=O(),ee=await new Promise(we=>N.toBlob(we,"image/png")),ye=new File([ee],"tabellino.png",{type:"image/png"});if(ri&&navigator.canShare?.({files:[ye]}))try{await navigator.share({files:[ye],text:P()});return}catch(we){if(we.name==="AbortError")return}let ue=!1;try{await navigator.clipboard.writeText(P()),ue=!0}catch{}te("ecard").src=N.toDataURL("image/png"),te("ecard").hidden=!1,te("share").textContent=ue?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",te("ecard").scrollIntoView({block:"center",behavior:"smooth"})},te("again").onclick=()=>{if(!ce){e();return}te("again").disabled=!0,te("again").textContent="Aspetto\u2026",c.again()},te("tomenu").onclick=()=>{ce?(ce=null,c.leave()):X.menu(!1)};let F=n.sel,R=!1,w=null;function z(){let N=fn[F],ee=F<=n.cat;te("cgoals").innerHTML=N.goals.map((ye,ue)=>`<li class="${n.goals[F][ue]?"ok":""}">${ye.t}</li>`).join(""),te("cnote").textContent=ee?F===n.cat?F<fn.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${fn[F+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${fn[F-1].name}.`}function H(){F=n.sel,te("cats").innerHTML=fn.map((ue,we)=>`<button data-c="${we}" aria-pressed="${we===F}" class="${we>n.cat?"lk":we<n.cat?"dn":""}">${ue.name}</button>`).join(""),z(),te("cats").querySelectorAll("button").forEach(ue=>ue.onclick=()=>{F=+ue.dataset.c,F<=n.cat&&(n.sel=F,s()),te("cats").querySelectorAll("button").forEach(we=>we.setAttribute("aria-pressed",we===ue)),z()});let N=te("cats").querySelector("[aria-pressed=true]");N&&(te("cats").scrollLeft=N.offsetLeft-te("cats").clientWidth/2+N.offsetWidth/2),te("tour").hidden=!Xg.includes(n.place);let ee={sc:n.place,bl:n.ball},ye=(ue,we)=>`<button class="card ${we}${ee[we]===ue.id&&ue.on?" on":""}" ${ue.on?`data-id="${ue.id}" aria-pressed="${ee[we]===ue.id}"`:"disabled"}>${ue.img?`<img src="${ue.img}" alt="" decoding="sync">`:we==="sc"?n_(ue.beach):`<span class="ph">${Wg}</span>`}<div><b>${ue.name}</b><small>${ue.sub}${ue.tag?`<br>${ue.tag}`:""}</small></div>${ue.on?"":"<em>In arrivo</em>"}</button>`;te("scenes").innerHTML=Ds.map(ue=>ye(ue,"sc")).join(""),te("balls").innerHTML=jg.map(ue=>ye(ue,"bl")).join(""),te("modes").innerHTML=Xa.map((ue,we)=>`<button data-id="${we}" aria-pressed="${n.mode===we}"><b>${ue.name}${ue.k>1?` <i>punti \xD7${String(ue.k).replace(".",",")}</i>`:""}</b><small>${ue.sub}</small></button>`).join("");for(let[ue,we]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Pe=[...te(ue).querySelectorAll("[data-id]")],Ee=$e=>Pe.forEach($t=>{$t.setAttribute("aria-pressed",$t===$e),we!=="mode"&&$t.classList.toggle("on",$t===$e)});Pe.forEach($e=>$e.onclick=async()=>{if(R){w=$e;return}if($e.getAttribute("aria-pressed")==="true")return;R=!0;let $t=Pe.find(me=>me.getAttribute("aria-pressed")==="true"),Ft=te("go"),Yn=te("veil");Ee($e),te("resume").hidden||(te("resume").hidden=!0,Ft.classList.remove("ghost"),Ft.textContent="Scendi in campo");let vn=Ft.textContent,U=setTimeout(()=>{Ft.disabled=!0,Ft.textContent=we==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",$e.classList.add("ld")},350);we==="place"?(Yn.classList.add("on"),await new Promise(me=>setTimeout(me,170))):await new Promise(me=>setTimeout(me,0));let se=!0;try{await o(we,we==="mode"?+$e.dataset.id:$e.dataset.id)}catch{se=!1}if(clearTimeout(U),$e.classList.remove("ld"),Ft.disabled=!1,Ft.textContent=se?vn:"Non si carica, riprova",se||Ee($t),te("tour").hidden=!Xg.includes(n.place),requestAnimationFrame(()=>Yn.classList.remove("on")),R=!1,w){let me=w;w=null,me.click()}})}te("shots").innerHTML=Object.entries(Ci).map(([ue,we])=>{let Pe=n.shots[ue]||0,Ee=Bu(Pe),$e=Og[Math.min(2,Ee)],$t=Ee>=3?1:Pe/$e;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${qg[ue]}"/></svg><div><b>${we.name}</b><small>${ri?we.how:we.key}</small><span class="st" style="--p:${$t}">${Ee>=3?`${Pe} #, padronanza completa`:`${Pe} su ${$e} #`}<i>${"\u2605".repeat(Ee)}${"\u2606".repeat(3-Ee)}</i></span></div></div>`}).join(""),te("tot").innerHTML=n.runs?`Record <b>${Oi(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Oi(n.total)}</b>`:""}te("tour").onclick=async()=>{if(R)return;R=!0;let N=te("tour"),ee=N.textContent;N.disabled=!0,N.textContent="Apro le porte\u2026",await new Promise(ye=>setTimeout(ye,30));try{oi(),await l()}catch(ye){console.error(ye),N.textContent="Non si carica, riprova",N.disabled=!1,R=!1;return}N.textContent=ee,N.disabled=!1,R=!1};let le=te("tut"),V=ri?"Tocca":"Clic o spazio",S={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},A={drive:"Tieni premuto e rilascia, senza frustate",topspin:ri?"Frusta il dito in gi\xF9 al rilascio":"Frusta in gi\xF9 o tieni \u2193",cut:ri?"Frusta di lato al rilascio":"Frusta di lato o tieni \u2190 \u2192",roll:ri?"Frusta in su al rilascio":"Frusta in su o tieni \u2191",tip:ri?"Tocco secco, senza caricare":"Clic secco, senza caricare"},G=[["Varia i colpi: il terzo uguale di fila viene letto e vale la met\xE0.","Sei voti <b>#</b> di fila: entri in trance, punti doppi finch\xE9 non sbagli il tempo."],["Si attacca in salto. Forte e in ritardo finisce in rete: il topspin perdona di pi\xF9.","Bordata a piena carica, diagonale stretta o tocco morbido dopo due colpi forti, se puliti, chiudono il punto. Ogni tre punti recuperi un pallone."],["Un telo copre la rete: il compagno non lo vedi.","Ascolta il suo colpo e cerca la palla quando spunta da sopra il telo. In difesa hai un po' di margine in pi\xF9."]],Z=N=>`<svg class="rg${N?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${N?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function $(){let N=Xa[n.mode]||Xa[0],ee=[["Schiacciata",n.mode?"in salto":"attacco","<b>Tieni premuto</b> per caricare, <b>rilascia</b> sul verde",1],["Palleggio","alzata",`<b>${V}</b> sul verde: alzi per il compagno`,0],["Bagher","difesa",`<b>${V}</b> sul verde quando attacca lui`,0]];le.innerHTML=`<div class="pan"><p class="tk">Come si gioca</p><h2 id="th">${N.name}</h2><p class="ts">Il compagno ti alza la palla e cominci tu. Premi quando l'anello si chiude e diventa <em>verde</em>.</p>
   <ol class="tst">${ee.map(([ye,ue,we,Pe],Ee)=>`<li>${Z(Pe)}<div><b>${ye}</b><i>${ue}</i><p>${we}</p></div></li>`).join("")}</ol>
   <h3>Mosse aggiuntive <small>sulla schiacciata, al rilascio</small></h3>
   <ul class="tsh">${Object.entries(Ci).map(([ye,ue])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${qg[ye]}"/></svg><b>${ue.name}${S[ye]?`<kbd>${S[ye]}</kbd>`:""}</b><small>${A[ye]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${ri?"<b>Muoviti</b> con il pollice sinistro, <b>colpisci</b> con il destro, anche insieme.":"<b>Muoviti</b> con WASD o trascinando, <b>Esc</b> per la pausa."}</li>${G[n.mode].map(ye=>`<li>${ye}</li>`).join("")}<li>Hai <b>tre palloni</b>. Voti: <b class="g">#</b> perfetto, <b>+</b> positivo, <b>-</b> sporco, <b class="r">=</b> errore.</li></ul>
   <div class="act"><button id="tgo" class="main">Gioca</button><button id="tback">Menu</button></div></div>`,le.hidden=!1,le.scrollTop=0,te("tgo").onclick=()=>{ne(),e()},te("tback").onclick=ne,ri||te("tgo").focus({preventScroll:!0})}let ne=()=>{le.hidden=!0,le.innerHTML=""},fe=()=>{if(!te("resume").hidden){e();return}le.hidden&&$()};addEventListener("keydown",N=>{le.hidden||!["Space","Enter","Escape"].includes(N.code)||(N.stopImmediatePropagation(),N.preventDefault(),!N.repeat&&(N.code==="Escape"||document.activeElement?.id==="tback"&&N.code==="Enter"?ne():(ne(),e())))},!0),te("go").onclick=fe,te("resume").onclick=t,te("esc").onclick=i,te("vol").value=n.vol,te("vol").oninput=N=>r(+N.target.value);for(let[N,ee]of Object.entries(a))te(N).onclick=ye=>{ye.currentTarget.textContent=ee()};let[ve,be]=ii.c;te("logo").innerHTML=`<svg viewBox="${ii.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${ii.word}"/><g clip-path="url(#lc)"><path d="${ii.cut}"/></g><path d="${ii.leg}"/></g><path class="x" d="${ii.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${ii.ball}"/></svg>`;let re=te("logo"),Ae=re.querySelector(".w"),Ie=re.querySelector("rect"),Me=Ae.children[1],_e=Ae.children[2],Ce=re.querySelector(".x"),De=re.querySelector("circle"),Xe=re.querySelector(".b"),it=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ve,be]],Ge=.72,at=N=>{let ee=Ps(N,0,.99999)*(it.length-1),ye=Math.floor(ee),ue=ee-ye,we=Pe=>it[Ps(Pe,0,it.length-1)];return[0,1].map(Pe=>{let Ee=we(ye-1)[Pe],$e=we(ye)[Pe],$t=we(ye+1)[Pe],Ft=we(ye+2)[Pe];return .5*(2*$e+($t-Ee)*ue+(2*Ee-5*$e+4*$t-Ft)*ue*ue+(3*$e-Ee-3*$t+Ft)*ue*ue*ue)})};function ut(N){let ee=N<Ge,ye=Ps(N/Ge,0,1),ue=1/(1+11*(1-ye)),we=((ue-1/12)/(11/12))**.62,[Pe,Ee]=ee?at(we):[ve,be],$e=N-Ge,$t=(me,Te)=>ee?0:Math.exp(-$e*Te)*Math.sin($e*me),Ft=58*$t(19,5.6),Yn=ee?0:.15*Math.exp(-$e*7)*Math.cos($e*19),vn=$t(23,6.5);Xe.setAttribute("transform",`translate(${Pe+.31*Ft} ${Ee+.95*Ft}) rotate(70) scale(${ue*(1-Yn)} ${ue*(1+Yn*.7)}) rotate(${-70+(ee?-560*(1-we):0)}) translate(${-ve} ${-be})`),De.setAttribute("transform",`translate(${Pe} ${Ee}) scale(${ue})`),De.style.display=ee?"":"none",_e.style.display=ee?"":"none",Ie.setAttribute("x",ee?Pe:1600),Me.style.display=ee?"":"none",Ae.setAttribute("transform",`translate(${22*vn} ${15*vn})`);let U=Ps($e/.13,0,1),se=(1-U)**2;return Ce.style.opacity=ee?0:Math.min(1,U*4),Ce.setAttribute("transform",`translate(${70*se+.31*Ft*.35} ${-250*se+.95*Ft*.35})`),N<Ge+1.15}let q=matchMedia("(prefers-reduced-motion: reduce)").matches,Gt=0;function rn(N=.26){let ee=++Gt;return new Promise(ye=>{if(q){ut(9),ye();return}let ue=-N,we=0;ut(0);let Pe=Ee=>{if(ee!==Gt){ye();return}ue+=we?Math.min(1/30,(Ee-we)/1e3):0,we=Ee,ut(Math.max(0,ue))?requestAnimationFrame(Pe):(ut(9),ye())};requestAnimationFrame(Pe)})}let st=te("intro"),Tt=st.firstElementChild,Nt=re.firstElementChild,an=!0,mn=te("av");ut(0),Nt.style.opacity=0,Tt.append(Nt),X.busy=!1;let $n=()=>new Promise(requestAnimationFrame),Ui=N=>new Promise(ee=>setTimeout(ee,N));function oi(){an&&(an=!1,X.busy=!1,Gt++,ut(9),Nt.style.opacity="",re.append(Nt),st.remove())}X.intro=async()=>{let N=0,ee=performance.now(),ye=ee;for(;N<4&&ee-ye<4e3;){let Ee=await $n();N=Ee-ee<70?N+1:0,ee=Ee}let ue=performance.now()-(window.avvioT||0);if(await Ui(q?0:Math.max(620,1500-ue)),!an||(st.classList.add("on","via"),await Ui(q?0:430),!an)||(Nt.style.opacity="",mn?.remove(),X.busy=!0,await rn(.05),!an)||(await Ui(q?500:380),!an))return;let we=Tt.getBoundingClientRect(),Pe=re.getBoundingClientRect();st.classList.add("up"),q||await Tt.animate([{transform:"none"},{transform:`translate(${Pe.left-we.left}px,${Pe.top-we.top}px) scale(${Pe.width/we.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),oi()};for(let N of["pointerdown","keydown"])addEventListener(N,ee=>{an&&st.classList.contains("on")&&(ee.stopImmediatePropagation(),ee.preventDefault(),oi())},!0);let gn=0;te("logo").addEventListener("pointerdown",()=>{gn=setTimeout(()=>{n.cat=fn.length-1,s(),H()},3e3)});for(let N of["pointerup","pointerleave","pointercancel"])te("logo").addEventListener(N,()=>clearTimeout(gn));return X.logoAt=ut,X.start=fe,H(),X}async function Yg(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},p=async g=>{let y=[],x=[],M=+location.hash.split("=")[1]||6;for(let C=0;C<(M<6?1:4);C++)for(let b of C&1?[1,0]:[0,1]){n.relief(b),d(g);for(let D=0;D<M;D++)(b?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],f=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await p(n.playStep);n.stop(),await n.visit(g);let M=await p(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=f()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(M[0]).padStart(8)+m(M[1]).padStart(10)),l.textContent=f()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var Zg=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),i_=Zg?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",r_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Pp=Zg||location.hostname==="sites.smartlabdesign.it",Jg=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>r_[n%32]).join(""),Kg=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,Qg=n=>location.href.split("#")[0]+"#sfida-"+n;function ev(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${i_}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(l=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var a_=n=>document.getElementById(n),ht=(n=0,e=0,t=0)=>new I(n,e,t),Tr=9.81,Cc=1.78,s_=1.66,ai=7.5,Bn=new Su({antialias:!0,powerPreference:"high-performance"});Bn.outputColorSpace=yn;Bn.toneMapping=su;Bn.toneMappingExposure=1.05;Bn.shadowMap.enabled=!0;Bn.shadowMap.type=Zh;document.body.prepend(Bn.domElement);var It=new Lr;It.background=new Ye("#3a4048");It.fog=new Il("#a9a59c",20,90);var o_=matchMedia("(pointer:coarse)").matches,nn=new wn(70,1,.03,160);nn.position.set(0,s_,0);nn.rotation.order="YXZ";It.add(nn);var br=!0,qe=sg(Bn,It,nn),tl=()=>qe.resize(br),rr=n=>{nl?.tick(nn.position,ze==="visit"?Ot.vede:null,n),e0?.render(qe.mezzo),qe.render(n)},e0=null,nl=null;addEventListener("resize",tl);tl();var t0=n=>(n.layers.enable(1),It.add(n),n);function zc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Dl(r);return i&&(a.colorSpace=yn),a.anisotropy=8,a}var tv=7,ma=()=>(tv=tv*16807%2147483647)/2147483647;{let n=new Lr;n.background=new Ye("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new je(new Xt(a,s),new Ti({color:new Ye(l).multiplyScalar(o),side:Wt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),It.environment=new Ts(Bn).fromScene(n,.03).texture,It.environmentIntensity=.62}t0(new Xl("#dfe8ff","#6b4a30",.75));var Dn=new gs("#fff3e2",2.3);Dn.position.set(-3.5,9,-1);Dn.target.position.set(0,0,-3.6);Dn.castShadow=!0;Dn.shadow.mapSize.set(2048,2048);Dn.shadow.bias=-4e-4;Dn.shadow.normalBias=.02;Object.assign(Dn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});Dn.shadow.radius=4;t0(Dn);It.add(Dn.target);var Ko=new gs("#ffdcae",1.5);Ko.position.set(-9,8,-10);t0(Ko);var il=new gs("#fff4e6",1.25);il.position.set(2,4,6);il.target.position.set(0,1,-6);t0(il);It.add(il.target);var n0=new An;It.add(n0);var Rc=hg(n0,zc,ma),Li=mg(It,zc),si=cg(It,zc),Ot=Mg(It,Li.pano,Li.campo);e0=ug(Bn,It,nn,()=>o_?[Li.parts[0],ks,nl.mesh,es,ts,Fc,ll,...Pc]:[Li.parts[0],ks,nl.mesh]);nl=gg(It,Bn);var qo={},ku={};function Tv(n){for(let a in qo)a!=="palestra"&&a!==n&&(ku[a].dispose(),delete qo[a],delete ku[a]);if(qo[n])return qo[n];let e=[];It.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==It;)s=s.parent;s!==n0&&s!==Li.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new fo(256,{type:En}),i=new po(.1,120,t);i.position.set(0,1.7,-3.5),It.add(i),i.update(Bn,It),It.remove(i);let r=new Ts(Bn);ku[n]=r.fromCubemap(t.texture),qo[n]=ku[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return qo[n]}var Xn="palestra",Zu=!1,Fs="",Xp=null;function Av(){if(rg(Xn,Fs),document.documentElement.classList.toggle("chiaro",Xn==="arena"?Fs==="2":Zu&&!Fs),No.ora?.(Fr.orVetri.value),Li.sole(qe.finestre,qe.finestre.macchia.value),Xp&&(Dn.color.set(Xp.lsole),!Fs==(Xn!=="arena"))){let n=Fr.orScena.value;Dn.color.r*=n.x,Dn.color.g*=n.y,Dn.color.b*=n.z}}setInterval(()=>{ze==="menu"&&pp(Xn)!==Fs?Qa(Xn).catch(()=>{}):Av()},2e4);async function Qa(n){let e=pp(n);Ot.free(n+e);let t=fg[n]?n:null,i=t?await Li.load(t,Bn,e):null;Xn=t||"palestra",Fs=e,n0.visible=!t,Li.group.visible=!!t,qe.place(i,Xn,e),si.black=t==="fiume",Dn.position.set(...t==="arena"?[-5.5,9,-1]:t?[-1.6,10,-2.2]:[-3.5,9,-1]),Dn.color.set(t==="arena"?"#fff1dc":t?"#fff8ee":"#fff3e2"),Dn.intensity=t?1.75:2.3,Ko.intensity=t?1.15:1.5,Ko.color.set(t==="arena"?"#8ea8ff":t?"#fff0dc":"#ffdcae"),il.intensity=t?.95:1.25,i?.sole&&(Dn.position.set(i.sole[0]*10.5,i.sole[1]*10.5,i.sole[2]*10.5-3.6),Dn.color.set(i.lsole),Dn.intensity=i.isole,Ko.color.set(i.lrim),Ko.intensity=i.irim,il.intensity=i.ifill),Xp=i?.sole?i:null,Zu=i?.floor==="sand",Av(),si.beach=i?.rete||null,Ut.sand=Zu?Xn==="cervia"?"mare":"brezza":null,e0.on=i?.riflesso||0,nl.set(vg[Xn]||qe.fari||[]),It.environment=Tv(Xn),It.environmentIntensity=t?1.1:1.25;{let r=i?.box;Ut.space=i?.eco===0?null:i?.eco||(r?[r[3]-r[0],r[4],r[5]-r[2],-r[2],t==="arena"]:null)}}It.environment=Tv("palestra");It.environmentIntensity=1.25;var Ev=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Vt=.105,Ue=new je(new Zi(Vt,24,16),new Et({color:"#e8a623",roughness:.46})),Xu=null;async function Lc(n="v200w"){if(n===Xu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=66`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Zt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return Qi(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=yn),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new dt;h.setAttribute("position",new rt(a("pos",Float32Array),3)),h.setAttribute("normal",new rt(a("nor",Float32Array),3)),h.setAttribute("uv",new rt(a("uv",Float32Array),2)),h.setIndex(new rt(a("idx",Uint16Array),1));let u=Xu&&[Ue.geometry,Ue.material];Xu=n,Ue.geometry=h,Ue.material=Ev(new Et({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new Se(1.5,-1.5):new Se(1,-1),roughness:1,envMapIntensity:1}));let d=new dt;d.setAttribute("position",new rt(a("gp",Float32Array),3)),d.setAttribute("color",new rt(a("gc",Float32Array),3)),d.setIndex(new rt(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Pc)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Ue.castShadow=!0;It.add(Ue);var Gr={v:0,dir:ht(0,0,1)},nv=new Ne,Ip=new Ne,iv=new ot;Ue.matrixAutoUpdate=!1;function Cv(){if(Ue.updateMatrix(),Gr.v>.004){iv.setFromUnitVectors(ht(0,0,1),Gr.dir);let n=Gr.v;Ip.makeRotationFromQuaternion(iv),nv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Ip).multiply(Ip.clone().invert());let e=Ue.position.clone();Ue.matrix.setPosition(0,0,0).premultiply(nv).setPosition(e.x,e.y,e.z)}}var l_=new Zi(Vt,22,14),Pc=Array.from({length:16},(n,e)=>{let t=new je(l_,Ue.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,It.add(t),t}),ju=ht();function c_(n){let e=br&&n>9.5&&ze==="play"&&zt<=0&&Ri<=0;Pc.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Pc.length;t.position.copy(Ue.position).addScaledVector(ju,-r*Math.min(.046-.016*va,ct)),t.quaternion.copy(Ue.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*va)*Math.min(1,(n-9.5)/3)})}var ks=new je(new Xt(.5,.5),new Ti({map:zc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));ks.rotation.x=-Math.PI/2;It.add(ks);var es=new An;es.position.set(0,0,-ai);It.add(es);var Ct=null,_t=null,ts=new An;ts.rotation.y=Math.PI;It.add(ts);async function h_(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new ms,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=66").then(Hc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=yn,l.anisotropy=8;Ct=new ac(es,t,Cc),es.updateMatrixWorld(!0),_t=new ac(ts,t,Cc,{lu:Os,lf:Ju,half:.18}),ts.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new Et({map:r,roughness:.62}),"skin"),s(new Et({map:a,roughness:.82,side:Wt}),"cloth"),s(new Et({map:a,roughness:.76,side:Wt}),"cloth"),new Et({color:"#ecebe6",roughness:.5}),new Et({color:"#131c3c",roughness:.9})];o.forEach(Ev),t.groups.forEach((l,c)=>{let h=new dt,u=l.count,d=(C,b)=>new rt(new Float32Array(i,l[C],u*b),b);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new rt(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new rt(new Uint32Array(i,l.idx,l.ni),1));let p=new ra(h,o[c]);p.bind(Ct.skeleton,new Ne),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Ct.root.add(p);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=v?l.ni:u,g=[],y=C=>{let b=m[C*4];return b>=3&&b<=13};for(let C=0;C<f;C+=3){let b=v?v[C]:C,D=v?v[C+1]:C+1,_=v?v[C+2]:C+2;!y(b)&&!y(D)&&!y(_)&&g.push(b,D,_)}let x=h.clone();x.setIndex(g);let M=new ra(x,o[c]);M.bind(_t.skeleton,new Ne),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,_t.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var Fc=new An;It.add(Fc);var rv=ht(0,1,0),u_=ht(1,0,0),Os=.296,Ju=.258,Vu=new ot,rl=[];function d_(n){let i=.636-(Os+Ju),r=s=>s>=.636?s-i:s>=.334?Os+(s-.334)*Ju/(.636-.334):s*Os/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function p_(){let n=d_(await j1(new URL("./arm/",location.href).href)),e=zc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=ma()*i,o=r*(.25+ma()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+ma()*.7})`,t.lineWidth=1+ma()*3.2;let c=l*2.1-26,h=50+ma()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${ma()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(ma()*i,ma()*r,1,3)},!0);for(let t of[-1,1]){let i=new Kn,r=new Kn,a=new Kn;i.add(r),r.position.y=Os,r.add(a),a.position.y=Ju;let s={vmA:{value:new Se},vmP:{value:new I(1,.5,1)},vmR:{value:new Qe},vmE:{value:ht()},vmS:{value:ht()},vmC:{value:.72}},o=qe.viewmodel(Z1(n),s),l=new ra(Y1(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Fc.add(l),l.add(i);let c=$1(a),h=J1(n,t,i,r,a,l,c),u=f_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new Se(y,g)),p=new ds(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),C=Math.atan2(M,y),b=1+.03*Math.sin(5*C+x*38)*Pt(x,-.03,.12)+.018*Math.sin(9*C-x*60)*Pt(x,-.02,.1);m.setXYZ(g,y*b,x,M*b*.96)}p.computeVertexNormals();let v=qe.viewmodel(new Et({map:e,roughness:.82,side:Wt}),s,!0),f=new je(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),rl.push({sign:t,meshes:[l,f],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:ht(),elbow:ht(),wrist:ht(),tip:ht()})}qe.rig=rl}function Pt(n,e,t){return en.smoothstep(n,e,t)}function f_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Kn,s=[0,1,2].map(()=>new Kn);a.position.y=Os,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-Os)/.085,x=Pt(-y,0,1),M=Pt(y,0,1),C=0;for(;C<2&&g>m[C+1];)C++;let b=Pt(g,m[C],m[C+1]),D=[[0,x],[r,1-x-M],[v[C],M*(1-b)],[v[C+1],M*b]];d.setXYZW(f,...D.map(_=>_[0])),p.setXYZW(f,...D.map(_=>_[1]))}return n.bind(new Pr(l,c),new Ne),{mid:a,tw:s}}var ll=new je(new Zi(.115,20,14),new Ti({colorWrite:!1,depthWrite:!1}));ll.castShadow=!0;ll.scale.set(.85,1.15,1);It.add(ll);var Sc=0,vr=ht(),yi=n=>n.set(-n.x,n.y,-n.z);function m_(n,e){let t=new Tn().setFromQuaternion(n.W[2],"YXZ");return yi(e.set(0,(.094-.034*Sc)*Cc,(.07+.034*Sc)*Cc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Us=ht(),Xo=ht(),jo=ht(),Gu=ht(),av=ht(),gc=ht(),ja=ht(),pa=ht(),vc=new ot,sv=new ot,ov=new Ne,Dp=new ot,Hu=new ot,g_=ht();function v_(){let n=_t.side.L.arm,e=_t.side.R.arm;for(let t of rl){let i=t.sign<0?n:e;jo.copy(i.shoulder),Us.copy(i.elbow),Xo.copy(i.wrist),i.jolt&&(Us.y+=i.jolt*.55,Xo.y+=i.jolt),yi(jo),yi(Us),yi(Xo),jo.y+=vi,Us.y+=vi,Xo.y+=vi,t.shoulder.copy(jo),t.elbow.copy(Us),t.wrist.copy(Xo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),yi(t.tip),t.tip.y+=vi,ja.copy(i.g),pa.copy(i.n).negate(),yi(ja),yi(pa),pa.addScaledVector(ja,-pa.dot(ja)).normalize(),gc.crossVectors(ja,pa),vc.setFromRotationMatrix(ov.makeBasis(gc,ja,pa)),Gu.subVectors(Xo,Us).normalize(),av.subVectors(Us,jo).normalize(),ja.copy(rv).applyQuaternion(vc),sv.setFromUnitVectors(ja,Gu).multiply(vc),t.arc.update(Gu,vc),pa.copy(i.h),yi(pa);let r=(s,o)=>(gc.crossVectors(pa,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(ov.makeBasis(gc,s,g_.crossVectors(gc,s))));r(av,Dp),r(Gu,Hu),t.clavicle.position.copy(jo),t.clavicle.quaternion.copy(Dp),t.hinge.quaternion.copy(Dp).invert().multiply(Hu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Vu.copy(Hu).invert().multiply(sv);let a=2*Math.atan2(Vu.y,Vu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(rv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Hu).invert().multiply(vc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Vu.setFromAxisAngle(u_,-o*(c?1:.55))))}}}var of=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],y_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],et=of,xe=null,al=n=>{let e=et[n].who;do n=(n+1)%6;while(et[n].who!==e);return n},jp=1,$p=0,wc=.07,ze="menu",Je=0,ct=0,We=1.5,Ln=ht(),tn=ht(),xt=ht(),Rn=!1,is=0,lf=0;var Ic=0,Ns=0,_i=0,x_=0,Up=0,zp=0,zt=0,In=0,Pn=0,qn=0,Wn=0,Ri=0,bc=0,Yp=0,Gi=0,cf=0,Tc=0,Zp=0,zs=9,hf=ht(),uf=ht(),xr=null,xi=null,Jp=0,ln={act:"set",t:9,id:"h0"},wt={act:"dig",t:9,id:"m0"},Qo=()=>_t.mover,nt=Vg();nt.tre??=!0;var tt=Ou(nt.sel),tr="drive",Sr="drive",Nc=1,sl=1,va=0,Kp=0,Bs=null,Vr=null,Hr=!1,Kt=ht(0,-Tr,0),df=()=>Ig(tt.cat),__=()=>en.lerp(1.3,.72,df()),Qp=()=>Math.min(1,tt.rally/45),M_=(n,e)=>e?(n==="set"?.2:.13)*en.lerp(1,.78,Math.max(df(),Qp()*.7))*(1-.38*Math.min(1,tt.rally/80)):(n==="set"?.078:.058)*__()*(1-.28*Qp()),Vi=.415,ol=.5*Tr*Vi*Vi,lv=n=>Math.abs(n)<Vi?ol*(1-(n/Vi)**2):0,Rv=0,vi=0,ga=0,un=null,Hi=null,kt=0,cv=(n,e,t)=>kt?Math.max(n.act==="spike"?lv(n.t):0,e==="spike"&&t<Vi?lv(t):0):0,hv=(n,e,t,i)=>{if(!kt)return n;let r=t==="spike"?Pt(i,Vi+.42,Vi+.16)*Pt(i,Vi-.1,Vi+.1):0,a=e.act==="spike"?Pt(e.t,Vi-.04,Vi+.07)*Pt(e.t,Vi+.42,Vi+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Lv=()=>{if(kt<2||Ue.position.z>Ha)return!1;let n=nn.position,e=(Ha-n.z)/(Ue.position.z-n.z);return n.y+(Ue.position.y-n.y)*e<Rs},i0=()=>{let n=(Ha-Ln.z)/xt.z;return n>0&&n<We?{k:n,h:Ln.y+xt.y*n+.5*Kt.y*n*n-Rs-Vt}:null},el=(n,e)=>M_(n,e)*(kt>1&&n==="dig"?1.35:1)*(xe?n==="dig"?xe.hard?.62:1:xe.q:1);function Ku(n,e){let t=i0();if(!t||!e&&t.h>=n)return;let i=n-t.h;Kt.y-=2*i/(t.k*(We-t.k)),xt.copy(tn).sub(Ln).divideScalar(We).addScaledVector(Kt,-.5*We)}function Bc(n,e){n.act=e,n.t=0,n.id="c"+ ++Jp,(!xe||n===wt)&&S_(n===wt?"me":"him")}var _r=(n,e)=>n+Math.random()*(e-n),Un=en.clamp,b_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},pf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],r0=pf[0],ti={me:[0,0],him:[0,0]},Mi=[0,0],$u=9;function S_(n){let[e,t,i]=r0[n],r=ti[n];if(!(n==="me"&&$u<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=_r(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var ns=()=>{let n=Math.max(3,ai-Pn-Wn);Ct.faceT=Math.atan2(-qn-In,n),_t.faceT=Math.atan2(-In-qn,n)};function w_(n){$u+=n;let e=ze==="play"&&et[Je].who==="me",t=ze==="play"&&et[Je].who==="him",i=1-Math.exp(-n*4.5);if(Mi[0]||Mi[1]){$u=0;let[r,a,s]=r0.me,o=ti.me;o[0]=Un(o[0]-Mi[0]*2.1*n,-r,r),o[1]=Un(o[1]+Mi[1]*2.1*n,a,s)}!e&&(wt.t>(kt&&wt.act==="spike"?.46:.28)||$u<.1)&&(qn+=(ti.me[0]-qn)*i,Wn+=(ti.me[1]-Wn)*i),!t&&ln.t>(kt&&ln.act==="spike"?.46:.28)&&ze==="play"&&(In+=(ti.him[0]-In)*i,Pn+=(ti.him[1]-Pn)*i),ns()}function Wu(n,e,t,i){let[r,a,s]=b_[n];return[e+_r(-r,r)*i,t+_r(a,s)*i]}function Pv(n,e,t=1){Je=n,ct=0,Rn=!1,zn=null,un=null;let i=et[n],r=Math.min(1,is/18),a=.7+.3*r;We=en.lerp(i.T,i.min,r)*t,Ln.copy(e);let s=xe?.free;xe&&(xe.free=!1),s&&i.act==="dig"&&(We=1.45);let o=i.act==="dig"&&!s?i.who==="him"?tr:Sr:null,l=o&&Ci[o],c=o==="cut"?i.who==="him"?Nc:sl:0;if(i.who==="me"?(l&&(Wn=Un(Wn+l.near,-1.6,1.7),qn=Un(qn+c*.62,-2.2,2.2)),[qn,Wn]=i.act==="dig"?Wu("dig",qn,Wn,a):Wu(i.act,...ti.me,a),kt&&(i.act==="spike"?(Wn=_r(1.95,2.2),qn*=.75):i.act==="set"&&(Wn+=.45)),ns(),xi={act:i.act,p:_t.predict(i.act,qn,Wn,Vt),r:Vt},tn.copy(yi(xi.p.clone())),kt&&i.act==="spike"&&(tn.y+=ol)):([In,Pn]=i.act==="dig"?Wu("dig",In,Pn,a):Wu(i.act,...ti.him,a),l&&(In=Un(In+(c?c*.95:Ic*.55),-2.4,2.4),Pn=Un(Pn+l.near,-1.8,1.8),Ic=0),kt&&(i.act==="spike"?(Pn=_r(1.8,2.1),In*=.75):i.act==="set"&&(Pn+=.45)),ns(),tn.copy(Ct.predict(i.act,In,Pn,Vt)),xr={act:i.act,p:tn.clone(),r:Vt},tn.z-=ai,kt&&i.act==="spike"&&(tn.y+=ol),Hi&&tn.set(Un(In+Hi.s*_r(1,1.5),-4.2,4.2),Vt,Math.min(-8.2,-ai+Pn-_r(.1,.9)))),o&&(We*=Un(Math.hypot(tn.x-Ln.x,tn.z-Ln.z)/6.4,.85,1.3)*(i.who==="me"?en.lerp(1.12,.84,df())*(1-.1*Qp()):1)/(l.speed||1)),o&&i.who==="him"&&$p&&(We=Math.hypot(tn.x-Ln.x,tn.z-Ln.z)/($p*(l.speed||1))),l?.time&&(We=l.time*_r(.96,1.06)),xe&&o&&(We=Math.max(.4,We)),Kt.set(0,-Tr,0),l?(Kt.y*=1+l.dip,Kt.x=c*l.side,Ja=l.spin,ya.set(-Math.sign(Ln.z-tn.z||1),0,0),c&&ya.set(ya.x*.55,-c*Math.sign(Ln.z-tn.z||1),0).normalize()):ya.set(1,.2,0).normalize(),xt.copy(tn).sub(Ln).divideScalar(We).addScaledVector(Kt,-.5*We),kt&&i.act==="dig"&&i.who==="me"&&(Ku(.05),tt.cat>1&&Math.random()<.05)){Ku(-.02,!0);let h=i0();h&&(un={k:h.k,kind:"tape",his:!0})}cf=Gi,Gi=Math.round(xt.length()*3.6),i.who==="me"&&o&&!l.time&&jt.rush(We),!xe&&i.who==="him"&&i.act==="spike"&&(Sr=Dg(fn[tt.cat].pool),sl=Math.random()<.5?-1:1),Be.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&Sr!=="drive"&&tt.cat<4&&kt<2?Ci[Sr].name:"")}function uv(n){let e=We-ct+(zt>0?zt:0),t=Je;for(;et[t].who!==n;)t=(t+1)%6,e+=en.lerp(et[t].T,et[t].min,Math.min(1,is/18));return[et[t].act,e]}function ff(n,e,t){if(n!=="set"){Pv((Je+1)%6,Ue.position.clone(),t),Gr.v=n==="spike"?.24:.13,Gr.dir.copy(xt).normalize();return}zt=wc,jp=t,hf.copy(Ue.position),uf.copy(Ue.position).add(ht(0,.085,e==="me"?-.045:.045))}function Iv(n,e){return e.copy(Ln).addScaledVector(xt,n).addScaledVector(Kt,.5*n*n)}function T_(){kt=nt.mode,si.mode=kt,r0=pf[kt?1:0],_t.run=Ct.run=kt>0,Hi=un=null,is=0,tt=Ou(nt.sel,kt,Xn),Be.play(tt),ti.me=[0,kt?-.4:0],ti.him=[0,kt?-.4:0],qn=Wn=0,ze="dead",_i=.45,Dv()}var Mr=ht();function Dv(){if(xe){U_();return}Je=5,ct=0,We=1,zt=0,Rn=!1,[In,Pn]=ti.him,ns(),xr={act:"set",p:Ct.predict("set",In,Pn,Vt),r:Vt},Mr.copy(xr.p),Mr.z-=ai,Ct.mover.cut(ln.act,ln.t,"set",1),Be.cue("")}var A_=.8,zn=null,Dc=!1,Za=0,Ya=0,mf=()=>{if(ze==="play"&&et[Je].who==="me"&&et[Je].act!=="spike"){vf(.5);return}Dc=!0,Za=0},_a=()=>{Dc=!1,Za=0};function gf(){if(!Dc)return;let n=Za;if(_a(),et[Je].act==="spike"){let e=J_();vf(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function vf(n=.65,e="drive",t=1){if(ze!=="play"||Rn||zn||zt>0)return;let i=et[Je];if(i.who!=="me")return;let r=ct-We;if(r<-.45)return;let a=Math.abs(r)<=el(i.act,1);if(tr=e,Nc=t,!a){Rn=!0,Be.miss(r<0?"Troppo presto":"Troppo tardi"),jt.swing(),xt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),Ln.copy(Ue.position),yf();return}if(r<-.01){zn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}Uv(n,r)}function Uv(n,e){let t=et[Je],i=Math.abs(e),r=el(t.act,0),a=i<=r,s=a?"#":i<=r+(el(t.act,1)-r)*.6?"+":"-",o=X_(),l=Ci[tr];Rn=!0,zn=null,x_=a?1:0,xe?(_f(),xe.q={"#":1,"+":.88,"-":.74}[s]):is++,xi={act:t.act,p:yi(Ue.position.clone()),r:Vt},xi.p.y-=vi,Bc(wt,t.act),Qo().cut(wt.act,0,et[al(Je)].act,2),Qo().off.fill(0,19),t.act!=="spike"&&Qo().off.fill(0,9),Ac=1,_t.snap=!0,Bs=t.act==="spike"?tr:null,jt.hit(Bs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Un(Gi/60,.3,1):Bs==="tip"?.3:Bs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Hi=kt&&t.act==="spike"&&a&&(["drive","topspin"].includes(tr)&&n>=.9&&c||tr==="cut"&&n>=.6&&c||l.time&&tt.fast&&["drive","topspin"].includes(tt.last.at(-2)))?{s:tr==="cut"?q_():Math.random()<.5?-1:1}:null,xe&&(xe.kill=!!Hi,Hi=null),ff(t.act,"me",t.act==="spike"?($p=en.lerp(8.2,18.2,n)*(a?1:.93),1):en.lerp(.84,1.26,n)),kt&&t.act==="spike"){let d=i0();if(d){let p=Rv=d.h+(a?.12:-.04-.24*Un((i-r)/(el(t.act,1)-r),0,1));p<-.13&&!Hi?un={k:d.k,kind:"net"}:p<0&&!Hi?(Ku(-.02,!0),un={k:d.k,kind:"tape"}):Ku(.03)}}if(t.act==="spike"){let d=l.time?0:n;pv(l.time?.16:en.lerp(.32,1.15,d)*(a?1:.8),"spike",Pt(d,.22,1)*(a?1:.85))}else t.act==="dig"?pv((a?1:.78)*en.lerp(.6,1.05,n)*Un(o/42,.8,1.15),"dig",.8*Pt(o,38,64)):(_n.y.v+=.22,_n.pitch.v+=.35);if(xe&&(t.act==="set"?Vs({k:"c"}):Bv(t.act)),un?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(xe){tt.tot[h][s]++,t.act==="spike"&&(tt.top=Math.max(tt.top,Gi)),a?jt.note(Math.min(5,tt.hash++)):tt.hash=0,Be.tap(tt,{skill:h,grade:s,clean:c,shot:tr,kmh:t.act==="spike"?Gi:t.act==="dig"?o:0,early:e<0});return}let u=zg(tt,{skill:h,grade:s,clean:c,shot:tr,p:n,kmh:Gi,caught:o,his:Sr});lf=tt.pts,a&&jt.note(tt.hash-1),u.zoneOn&&(Ut.zone=!0,Kp=0),u.zoneOff&&(Ut.zone=!1),Be.touch(tt,u,{skill:h,grade:s,clean:c,shot:tr,kmh:t.act==="spike"?Gi:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Yu=[{x:0,v:0},{x:0,v:0}],fa=new Se,dv=ht(),ef=ht(),Fp=ht(),zv=ht(),Fv=0,$a=0,Nv=!1,tf=9;function pv(n,e,t=0){let i=e==="spike";Ri=(i?.085:.075)*n,Tc=(i?.2:.17)*n,Yp=(i?1.75:1.35)*n,bc=(i?1.9:1.1)*n,Zp=(i?1:.8)*n,zs=0,ef.copy(Ue.position),zv.copy(xt),tf=0,Nv=i,$a=t,Fv=i?t**2.4:.45*t**2,Gr.v=(i?.4:.34)*n,i?(_n.pitch.v-=6.4*n,_n.roll.v+=3.2*n,_n.yaw.v+=2.9*n,_n.y.v-=1.3*n,_n.z.v-=1.8*n,Yu[1].v+=5*n):(_n.y.v-=2.9*n,_n.pitch.v-=4.2*n,_n.roll.v+=_r(-1.6,1.6),_n.z.v+=2.1*n,Yu[0].v-=6.5*n,Yu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function yf(n){if(xe){D_(n||{spike:"A",set:"E",dig:"D"}[et[Je].act]);return}Hi=un=null,ze="dead",_i=-.75,zt=0,is=0,Kt.set(0,-Tr,0),Ut.zone=!1;let e=Ng(tt,n||{spike:"A",set:"E",dig:"D"}[et[Je].act]);Be.cue(""),Be.ground(tt),e||(xf=!0)}function E_(){Hi=null,ze="dead",_i=-.95,zt=0,xt.addScaledVector(Kt,ct),xt.y=-xt.y*.55,xt.x*=.7,xt.z*=.7,Kt.set(0,-Tr,0),jt.bounce(1),jt.crowd(1);let n=Fg(tt);lf=tt.pts,Be.cue(""),Be.point(tt,n)}function C_(){let n=un;if(un=null,Iv(n.k,Ue.position),xe&&n.kind==="net"&&et[(Je+5)%6].who==="him"){xt.set(xt.x*.1,-.4,-.55),Ue.position.z=Ha-Vt*1.1,Ue.position.y=Math.min(Ue.position.y,Rs-.12),si.hit(Ue.position,.34),jt.net(1),ze="dead",_i=-99,Kt.set(0,-Tr,0);return}if(n.kind==="net"){xt.set(xt.x*.1,-.4,(Ue.position.z>Ha,1*.55)),Ue.position.z=Ha+Vt*1.1,Ue.position.y=Math.min(Ue.position.y,Rs-.12),si.hit(Ue.position,.34),jt.net(1),Be.miss("In rete"),yf("A");return}si.hit(Ue.position,.13),jt.net(.45),Be.tape(),Ln.copy(Ue.position),Ln.y=Math.max(Ln.y,Rs+Vt),ct=0,We=n.d||_r(.72,.86),xe&&et[Je].who==="him"&&Mf(We+xe.w.rtt),Kt.set(0,-Tr,0),xt.copy(tn).sub(Ln).divideScalar(We).addScaledVector(Kt,-.5*We),Ja*=.3,Gi=Math.round(xt.length()*3.6)}var xf=!1,ir=()=>performance.now()/1e3,kr=n=>Math.round(n*1e3)/1e3,jn=null,Wr=null,Uc=!1,cl=!1,yc=null,Np=!1,Vs=n=>jn?.tx({n:xe?.n,...n}),fv=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),Di=()=>{let n=Wr?.seat||0;return[fv(Wr?.names[n])||"Tu",fv(Wr?.names[1-n])||"Avversario"]},qu=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),R_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&qu(n.a,2,3)&&qu(n.c,3,900)&&qu(n.e,4,60)&&qu(n.w,2,3)&&(!n.shot||Object.hasOwn(Ci,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),_f=()=>{tt.rally++,tt.bestRally=Math.max(tt.bestRally,tt.rally),is=tt.rally/2};function Bv(n){let e=et[Je],t=e.who==="me",i=t?[qn,Wn]:[In,Pn],r=Math.max(0,Tc),a=t?Math.max(0,Ri)*.97+.68*(r>.17?r-.085:r*r/.34):0;un?.kind==="tape"&&(un.d=_r(.72,.86)),Vs({k:"h",act:n,i:(Je+3)%6,d:kr(We),l:kr(a),a:i.map(kr),c:[-Kt.x,Kt.y,-Kt.z].map(kr),e:[kr(Ja),-kr(ya.x),kr(ya.y),-kr(ya.z)],shot:n==="spike"?tr:0,cut:-Nc,w:ti.me.map(kr),net:un?{k:kr(un.k),kind:un.kind,d:un.d}:0,hard:n==="spike"&&xe.kill?1:0}),t||Mf(We+xe.w.rtt)}function L_(n,e){let t=We-ct;xe.rx.length&&!xe.visto&&(xe.visto=!0,xe.media+=(Un(ir()-xe.nom,-.04,.16)-xe.media)*.3,xe.due=Math.min(xe.due,ir()+Math.max(.03,t/1.5)));let i=xe.due-ir();return Ri>0?ct+e:i<=n?Math.min(We,ct+n*1.7):Math.min(We,ct+Un(t*n/i,e*.4,n*1.7))}function Mf(n){xe.nom=ir()+n,xe.due=xe.nom+Un(xe.media+.02,0,.13),xe.visto=!1,xe.asked=0}function mv(n,e){ze="play",_f(),Bc(ln,n),Ct.mover.cut(n,0,et[al(Je)].act,2),Vr=n==="spike"?e:null,jt.hit(Vr==="tip"?"set":n,Vr==="roll"?.45:Vr==="cut"?.75:.92,!1)}function P_(n){Je=n.i,ct=0,Rn=!1,zn=null,zt=0,xe.hard=!!n.hard,et[Je].act==="dig"&&(xe.q=1);let e=et[Je];We=n.d,Ln.copy(Ue.position),[ti.him[0],ti.him[1]]=n.w,n.shot&&(Sr=n.shot,sl=n.cut),e.who==="me"?([qn,Wn]=n.a,ns(),xi={act:e.act,p:_t.predict(e.act,qn,Wn,Vt),r:Vt},tn.copy(yi(xi.p.clone()))):([In,Pn]=n.a,ns(),tn.copy(Ct.predict(e.act,In,Pn,Vt)),xr={act:e.act,p:tn.clone(),r:Vt},tn.z-=ai,Mf(n.d+n.l)),kt&&e.act==="spike"&&(tn.y+=ol),Kt.set(...n.c),Ja=n.e[0],ya.set(n.e[1],n.e[2],n.e[3]),xt.copy(tn).sub(Ln).divideScalar(We).addScaledVector(Kt,-.5*We),un=n.net||null,cf=Gi,Gi=Math.round(xt.length()*3.6);let t=e.act==="dig"&&n.shot&&Ci[n.shot];e.who==="me"&&t&&!t.time&&jt.rush(We),n.act!=="set"&&(Gr.v=n.act==="spike"?.24:.13,Gr.dir.copy(xt).normalize()),Be.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&kt<2?t.name:"")}function I_(){for(;;){let n=xe.rx[0];if(!n)return;if(n.n!==xe.n){xe.rx.shift();continue}let e=ze==="play"?et[Je].who==="him"&&zt<=0&&ct>=We-1e-4:ze==="dead"&&_i>=.45&&xe.serve!==xe.seat&&ct>=We-.02;if(n.k==="c"){if(!e)return;xe.rx.shift(),mv("set"),zt=wc,hf.copy(Ue.position),uf.copy(Ue.position).add(ht(0,.085,.045))}else{if(n.act==="set"){if(!(ze==="play"&&zt>0&&zt<=.001))return}else{if(!e)return;mv(n.act,n.shot)}xe.rx.shift(),P_(n)}}}function D_(n){ze="dead",_i=-99,zt=0,un=null,zn=null,Kt.set(0,-Tr,0),tt.tot[n]["="]++,tt.hash=0,_a(),Vs({k:"f",why:n}),Be.cue("")}function U_(){let n=xe.serve===xe.seat;Je=xe.tre?n?0:3:n?2:5,ct=0,We=1,zt=0,Rn=!0,un=zn=null,xe.free=!0,xe.asked=0,xe.hard=!1,xe.q=1,tt.rally=0,is=0,n?([qn,Wn]=ti.me,ns(),xi={act:"set",p:_t.predict("set",qn,Wn,Vt),r:Vt},Mr.copy(yi(xi.p.clone())),Qo().cut(wt.act,wt.t,"set",1)):([In,Pn]=ti.him,ns(),xr={act:"set",p:Ct.predict("set",In,Pn,Vt),r:Vt},Mr.copy(xr.p),Mr.z-=ai,Ct.mover.cut(ln.act,ln.t,"set",1)),Be.cue("")}function z_(){ze="play",Ue.position.copy(Mr),Ja=2,_f(),xi.p=yi(Ue.position.clone()),Bc(wt,"set"),Qo().cut("set",0,et[al(Je)].act,2),Bs=null,Ac=1,jt.hit("set",.5,!0),Vs({k:"c"}),ff("set","me",1)}function nf(n){Be.contro(null),ze="dead",_i=-1e9,zt=0,un=zn=null,xe.rx.length=0,_a(),Be.cue(""),Be.clear(),Be.hold(n)}function Ov(n){xe.n=n.n,xe.serve=n.serve,xe.score=n.score,xe.rx.length=0,xe.over=!1,ze="dead",_i=-1.25,xt.set(0,0,0),Kt.set(0,-Tr,0),zt=0,un=zn=Hi=null,_a(),Be.hold(""),Be.score(xe),Be.say("+",n.serve===xe.seat?"Batti tu":`Batte ${Di()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function F_(n){let e=Wr.cfg;kt=e.mode,si.mode=kt,r0=pf[kt?1:0],_t.run=Ct.run=kt>0,et=e.tre?y_:of,xe={w:jn,tre:e.tre,seat:Wr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},jn.active=!0,tt=Ou(3,kt,Xn),tt.vs=!0,Wo(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,Hr=!1,_t.onStep=wf,Ct.onStep=(t,i)=>jt.step(i,!1),document.activeElement?.blur(),ti.me=[0,kt?-.4:0],ti.him=[0,kt?-.4:0],qn=Wn=In=Pn=0,Ue.position.set(0,Vt,-ai/2-.4),Be.duel(null),Be.titolo(""),(document.hidden||!document.hasFocus())&&Be.notifica(`${Di()[1]} ha accettato`,"La partita sta per cominciare."),Be.play(tt),Ov(n),_i=-2.95,Be.clear(),Be.contro(Di(),e,t=>{jt.note(t?4:9,t?.11:.14),t||Be.say("+",n.serve===xe?.seat?"Batti tu":`Batte ${Di()[1]}`,"Si va a 7, con due di scarto",1.6)})}function N_(n){let e=n.to===xe.seat;xe.n=n.n,xe.serve=n.serve,xe.score=n.score,xe.rx.length=0,ze==="play"&&(xt.addScaledVector(Kt,ct),Kt.set(0,-Tr,0)),ze="dead",_i=n.win?-1.9:-1.35,zt=0,un=zn=null,_a(),xe.over=n.win,n.win&&Vs({k:"s",tot:tt.tot,top:tt.top,best:tt.bestRally}),Be.cue(""),Be.score(xe);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Be.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${Di()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function kv(){ze="over",Ut.zone=!1,Ut.live=!1,jn.active=!1,Be.endVs({score:xe.score,seat:xe.seat,names:Di(),mine:{tot:tt.tot,top:tt.top},his:xe.his,best:tt.bestRally,cfg:xe.cfg,resa:xe.resa,fluido:$v(),solo:nt.fluido}),Be.hold(""),!xe.resa&&xe.score[xe.seat]>xe.score[1-xe.seat]&&jt.fanfare()}async function Vv(n){if(n.place!==Xn&&await Qa(n.place),await Lc(n.ball),kt=n.mode,si.mode=n.mode,ze==="menu"||ze==="over"){let e=si.mode;Ka(1/60),Ef(),rr(1/60),si.mode=e}}async function bf(){if(Np=!0,!yc){for(;Np;){Np=!1,yc=Vv(Wr.cfg);try{await yc}catch(n){console.error(n),Be.duelNote("La sala non si carica, riprova"),yc=null;return}yc=null}jn&&cl&&!document.hidden&&jn.tx({k:"ok"})}}function B_(n){if(n.k==="room"){let e=1-n.seat,t=Wr,i=n.on[e],r=i&&n.ready[e];Wr=n,!xe&&!Uc&&n.phase==="lobby"&&(r&&!t?.ready[e]?gv(1):i&&!t?.on[e]?gv(0):!i&&t?.on[e]&&Be.titolo("")),Be.duelRoom(n,Di(),Uc),xe&&ze==="over"&&Be.rematch(n,Di()),cl&&!n.ready[n.seat]&&(n.phase!=="end"||xe?.bis)&&bf();return}if(n.k==="go"){if(!Wr)return;!xe||xe.over||ze==="over"?F_(n):Ov(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];jn=null,xe&&Sf(),Be.duel({guest:!0,dead:e});return}if(n.k==="bye"){xe&&ze==="over"&&Be.rematch(null,Di());return}if(!xe){n.k==="giu"&&Be.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?ze!=="over"&&nf("Linea caduta, mi ricollego"):n.k==="wait"?ze!=="over"&&nf(n.who===xe.seat?"Riprendo la partita":n.off?`${Di()[1]} si \xE8 scollegato, aspetto che torni`:`${Di()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?R_(n)&&xe.rx.length<12?xe.rx.push(n):window.SCARTO=n:n.k==="p"?N_(n):n.k==="via"?(ze!=="over"&&(xe.resa=!0,kv()),Be.rematch(null,Di())):n.k==="s"&&(xe.his=n,ze==="over"&&Be.hisStats(n))}function gv(n){let e=Di()[1]==="Avversario"?"Il tuo avversario":Di()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>jt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Be.titolo(t),(document.hidden||!document.hasFocus())&&Be.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function O_(){document.hidden?(jn.tx({k:"away"}),xe&&ze!=="over"&&nf("")):(jn.nudge(),xe&&(Ut.live=ze!=="over"),cl&&(ze!=="over"||xe?.bis)&&bf())}function k_({code:n,guest:e,name:t,tre:i}){Uc=!!e,cl=!e;let r=n||Jg();return jn?.close(),jn=ev(r,()=>({n:nt.nome||"",host:!Uc,cfg:{mode:nt.mode,tre:nt.tre,place:nt.place,ball:nt.ball}}),B_),Qg(r)}function V_(){Wo(),cl=!0,jn?.tx({k:"nome",n:nt.nome||""}),bf()}function G_(){da(nt),jn&&!Uc&&!xe&&jn.tx({k:"cfg",cfg:{mode:nt.mode,tre:nt.tre,place:nt.place,ball:nt.ball}})}function H_(){xe&&(xe.bis=!0,jn?.tx({k:"ok"}))}async function Sf(){let n=xe;jn?.bye(),jn=Wr=null,cl=!1,xe=null,Be.contro(null),Be.titolo(""),et=of,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Be.hold(""),Be.duel(null),(n||Xn!==nt.place||Xu!==nt.ball||si.mode!==nt.mode)&&(ze="menu",Ut.live=!1,_a(),Tf(),Oc(),Be.menu(!1),vi=ga=0,await Vv(nt).catch(()=>{}))}function W_(){xf=!1,ze="over",Ut.zone=!1,Ut.live=!1;let n=Gg(nt,tt);Be.end(tt,n),n.promo&&jt.fanfare()}var q_=()=>Nc,X_=()=>et[Je].act==="dig"?Gi:cf;function vv(){let n=et[Je];Bc(ln,n.act),Ct.mover.cut(n.act,0,et[al(Je)].act,2),Vr=n.act==="spike"?Sr:null,jt.hit(Vr==="tip"?"set":n.act,Vr==="roll"?.45:Vr==="cut"?.75:.92,!1),ff(n.act,"him")}var xc=ht();function j_(n){let e=et[Je],t=ze==="play"&&e.who==="me"&&!Rn&&!zn&&zt<=0&&We-ct<.8&&!Lv();t&&(qe.toScreen(tn,xc),Be.at(xc.x,xc.y)),Be.marker(t?{x:xc.x,y:xc.y,left:We-ct,win:el(e.act,0)}:null,n)}var $_=()=>ze!=="play",_c=ht(0,-9,0),yv=ht(),xv=ht(),Bp=0,Op=ht(),ya=ht(1,.2,0).normalize(),Mc=ht(),Ja=3,kp=0,Ac=0,Vp=0,$o=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),_n={y:$o(4.2,.72),pitch:$o(4.6,.7),roll:$o(4,.72),yaw:$o(4.4,.72),x:$o(3.6,.8),z:$o(3.4,.75)},ki=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function wf(n,e){_n.y.v-=.14*e,_n.pitch.v-=.05*e,_n.roll.v+=n*.06*e,jt.step(e,!0)}var Yo=(n,e,t,i)=>Math.sin(Ns*n*.09+i)*.6+Math.sin(Ns*e*.09+i*2.1)*.4;function Y_(n,e,t,i){let r=ze==="play"&&et[Je].who==="me"&&t==="spike"&&!Rn&&zt<=0;Dc&&r&&!zn&&(Za=Math.min(1,Za+e/A_));let a=r&&(Dc||zn)?Pt(zn?zn.p:Za,0,1):0;Ya+=(a-Ya)*(1-Math.exp(-e*(a>Ya?14:9)));let s=Ya*(1-Pt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function _v(n,e,t,i){let r=Pt(e,.4,.85)*Pt(t,.35,.95),a=i?1:.4,s=Math.sin(Ns*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Ns*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Ns*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Ns*1.9+i+.5),n}function Mv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Pt(t.t,0,.07)*(1-Pt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function Z_(n,e,t){if(e!=="spike"||!Ci[Sr].time||t>.6)return n;let i=Pt(.6-t,0,.28)*(Sr==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var bv=(n,e,t)=>n+en.clamp(e-n,-9*t,14*t);function Ka(n){let e=n;Ri>0?(Ri-=n,e=n*.03):Tc>0&&(Tc-=n,e=n*en.lerp(1,.32,Un(Tc/.17,0,1)));let t=(_,L)=>_&&L<.34?_==="tip"?.45:_==="roll"?.72:1:1;xe&&I_(),Ns+=e,ln.t+=e*t(Vr,ln.t),wt.t+=e*t(Bs,wt.t);{let _=tt.zone&&ze==="play"?1:0;va+=(_-va)*(1-Math.exp(-n*(_?2.2:5))),va<.002&&(va=0),Rc.zone=Li.zone=qe.zone=va,_&&(Kp-=n)<=0&&(Kp=1.05,jt.heart())}if(ze==="play"&&zt>0){zt-=e;let _=1-Math.max(0,zt)/wc;Ue.position.lerpVectors(hf,uf,_*_),Ue.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,zt<=0&&xe&&et[Je].who==="him"?zt=5e-4:zt<=0&&(Ja=.8,Pv((Je+1)%6,Ue.position.clone(),jp),jp=1,xe&&Bv("set"))}else if(ze==="play"){let _=et[Je],L=xe&&_.who==="him";L?ct=L_(n,e):ct+=e*(zn?zn.rate:1);let k=(_.act==="dig"?.045:.12)/Math.hypot(xt.x+Kt.x*We,xt.y+Kt.y*We,xt.z);Iv(L&&ct>=We?We+k*(1-Math.exp(-Math.max(0,ir()-xe.due)/k)):ct<=We?ct:_.who==="me"?We+k*(1-Math.exp((We-ct)/k)):We,Op),Ue.position.copy(Op),un&&ct>=un.k?C_():(_.who==="me"&&!Rn&&ct>We&&(xi.p.copy(yi(Op.clone())),xi.p.y-=vi),zn&&ct>=We?(ct=We,Ue.position.copy(tn),Uv(zn.p,zn.err)):L?ir()-Math.max(xe.due,xe.asked||0)>3.5&&(xe.asked=ir(),Vs({k:"x"})):_.who==="him"&&ct>=We?(Ue.position.copy(tn),Hi?E_():vv()):_.who==="me"&&!Rn&&ct>We+el(_.act,1)&&(Rn=!0,Bc(wt,_.act),wt.t=ct-We,Be.miss("Non l'hai toccata"),jt.swing(),Ln.copy(Ue.position),xt.addScaledVector(Kt,ct),ct=0,yf()))}else if(ze==="dead")if(_i+=e,_i<.45&&_i-e<=.45)xt.y-=Tr*e,Ue.position.addScaledVector(xt,e),Ue.position.y<Vt&&(Ue.position.y=Vt,xt.y<-.6&&jt.bounce(Math.min(1,-xt.y/6)),Zu?(xt.y*=-.16,xt.x*=.35,xt.z*=.35):(xt.y*=-.62,xt.x*=.8,xt.z*=.8));else{if(xe?.over){kv();return}if(xf){W_();return}_i-e<.45&&(Be.clear(),Dv()),ct+=e;let _=Math.min(1,ct/We),L=_<.35?0:(_-.35)/.65;Ue.position.set(Mr.x,Mr.y,Mr.z);let k=1.08;_<.35?Ue.position.y=k:Ue.position.y=k+(Mr.y-k)*L+4*.55*L*(1-L);let B=xe&&xe.serve===xe.seat;Ue.position.z+=(B?-.1:.1)*(1-L),xe?_>=1&&B?z_():ct>We+4&&ir()-(xe.asked||0)>4&&(xe.asked=ir(),Vs({k:"x"})):_>=1&&(ze="play",Ue.position.copy(Mr),Ja=2,vv())}else ze==="menu"&&Ue.position.set(0,1.05,-ai+.32);Ue.rotateOnWorldAxis(ya,e*Ja),Gr.v*=Math.exp(-e*26),Cv(),ju.copy(xt),ze==="play"&&ju.addScaledVector(Kt,ct),c_(ju.length()),ks.position.set(Ue.position.x,.006,Ue.position.z),ks.material.opacity=br?0:en.clamp(1-Ue.position.y/4,.15,1),si.update(e),Li.tick(e),w_(e);let i="set",r=9,a="spike",s=9;if(ze==="play"){if([i,r]=uv("him"),[a,s]=uv("me"),et[Je].who==="me"&&Rn&&zt>0)s=9;else if(et[Je].who==="me"&&!Rn){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else ze==="dead"&&_i>=.45&&(xe&&xe.serve===xe.seat?(a="set",s=Math.max(.001,We-ct)):r=Math.max(.001,We-ct));if(ze==="play"&&zt>0)if(et[Je].who==="him"){let _=al(Je);i=et[_].act,r=9}else a=et[al(Je)].act,s=9;Ct.feet(e,ln.act,ln.t,ln.id,i,r,"n"+Jp+i+(ze==="dead"),In,Pn);{let _=cv(ln,i,r),L=cv(wt,a,s);vi>.05&&L<=.05&&wf(1,1.5),ga>.05&&_<=.05&&jt.step(1,!1),ga=_,vi=L,es.position.y=ga,ts.position.y=vi,Ct.air=Pt(ga,.02,ol*.75),_t.air=Pt(vi,.02,ol*.75)}Mc.copy(Ue.position),Mc.z+=ai,Mc.y-=ga;let o=Math.max(xr&&i===xr.act&&r<9?dp(i,0,r):0,ln.act&&ln.t<.2?1-Pt(ln.t,ln.act==="set"?wc:0,ln.act==="set"?.18:.11):0);kp=bv(kp,o,e);let l=xr?{...xr,p:ln.t<.2&&zt>0&&et[Je].who==="him"?Mc:xr.p}:null;Ct.pose(hv(Mv(Z_(_v(Ct.mover.update(e,ln.act,ln.t,i,r),ln.t,r,1.3),i,r),Vr,ln,sl),ln,i,r),e,Mc,l,kp);let c=Math.max(xi&&a===xi.act&&(!Rn||ze==="dead"&&xe&&_i>=.45)&&s<9?dp(a,0,s):0,wt.t<.2?1-Pt(wt.t,wt.act==="set"?wc:0,wt.act==="set"?.2:.11):0);Ac=bv(Ac,c,e),_t.feet(e,wt.act,wt.t,wt.id,a,s,"m"+Jp+a+(ze==="dead"),qn,Wn);let h=_v(Qo().update(e,wt.act,wt.t,a,s),wt.t,s,0),u=yi(Ue.position.clone());u.y-=vi,Y_(h,e,a,s),Mv(h,Bs,wt,Nc),hv(h,wt,a,s),_t.pose(h,e,u,xi?{...xi,p:zt>0&&et[Je].who==="me"?u:xi.p}:null,Ac);for(let[_,L]of[[0,"L"],[1,"R"]]){let k=Yu[_],B=n/4;for(let W=0;W<4;W++)k.v+=(-7100*k.x-58*k.v)*B*(Ri>0?.12:1),k.x+=k.v*B*(Ri>0?.12:1);_t.side[L].arm.jolt=k.x}v_(),m_(_t,vr),vr.y+=vi,ll.position.set(vr.x,vr.y+.02,vr.z+.17);for(let _ in _n){let L=_n[_],k=4,B=e/k;for(let W=0;W<k;W++)L.v+=(-L.k*L.x-L.c*L.v)*B,L.x+=L.v*B}let d=Ue.position.x-vr.x,p=Ue.position.y-vr.y,m=Math.max(.8,vr.z-Ue.position.z),v=ze==="play"&&et[Je].who==="me",f=v&&et[Je].act==="dig"&&!Rn?Pt(-(We-ct),-.45,-.12):wt.act==="dig"&&wt.t<.5?1-Pt(wt.t,.25,.5):0,g=ze==="menu"?-.03:Un(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&wt.act==="set"&&zt>0||v&&et[Je].act==="set"&&!Rn?Pt(-(We-ct),-.65,-.15):wt.act==="set"&&wt.t<.3?1-Pt(wt.t,.1,.3):0;g+=(.16-g)*y;{let _=xe?.tre&&v&&!Rn&&et[(Je+5)%6].who==="me"&&zt<=0?Pt(We-ct,.1,.34):0;Vp+=(_-Vp)*(1-Math.exp(-e*9)),g+=(Un(Math.atan2(p,m)*.62,-.1,.62)-g)*Vp}Sc+=(f-Sc)*(1-Math.exp(-e*9)),qe.back=.4-.33*Sc-.12*y,Up+=(g-Up)*(1-Math.exp(-e*8)),zp+=(Un((-Math.atan2(d,m)-_t.face)*(v&&et[Je].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-zp)*(1-Math.exp(-e*8));let x=Pt(_t.hip.distanceTo(yv)/Math.max(e,.001),.6,2.2);yv.copy(_t.hip),Bp+=(x-Bp)*(1-Math.exp(-e*7));let M=ki*(9e-4+.0016*Bp),C=new Tn().setFromQuaternion(_t.W[2],"YXZ");{let _=Math.max(1-Pt(wt.t,.2,.45),v&&!Rn?Pt(-(We-ct),-.4,-.15):0),L=_c.distanceTo(vr)>.6;_c.lerp(vr,L?1:1-Math.exp(-e*en.lerp(11,60,_)))}nn.position.set(_c.x+_n.x.x*ki+Yo(17,29,43,1)*M*.8,_c.y+_n.y.x*ki+Yo(19,31,47,2)*M*.9,_c.z+_n.z.x*ki+Yo(15,27,41,3)*M*.6),nn.rotation.set(Up+_n.pitch.x*ki+Yo(21,33,52,4)*M,_t.face+zp+_n.yaw.x*ki+Yo(18,31,49,5)*M,-C.z*.45*ki+_n.roll.x*ki+Yo(16,28,45,6)*M*1.2),Ri<=0&&(Yp*=Math.exp(-n*6.2),bc*=Math.exp(-n*en.lerp(9,4.6,$a)),bc<.06&&(bc=0)),Zp*=Math.exp(-n*(Ri>0?1:9)),zs+=n,qe.kick=1-Un(.115*Yp*ki,0,.205)+.075*Ya*ki,qe.hit=Zp*ki,qe.freeze=Ri>0;{let _=Fv*ki,L=zs/.6;qe.toScreen(ef,dv,fa),qe.rings[0].set(fa.x,fa.y,.19+(.45+.85*_)*(1-Math.exp(-zs*4.2)),L<1?_*Pt(zs,0,.07)*(1-L)**1.4:0),Ri<=0&&(tf+=e),[.035,.08,.14].forEach((k,B)=>{let W=tf-k,j=qe.rings[B+1];if(!Nv||_<=0||W<=0||W>.46){j.w=0;return}Fp.copy(ef).addScaledVector(zv,k);let K=Fp.distanceTo(nn.position);qe.toScreen(Fp,dv,fa),j.set(fa.x,fa.y,(Vt*1.35+.5*(1-Math.exp(-W*6)))/Math.max(.5,K),_*.95*Pt(W,0,.08)*(1-W/.46)**1.4)}),qe.flutter.value.set(.0075*_*Math.exp(-zs*5.5),zs)}qe.rush=(br?1:.6)*ki*(.045+.06*$a)*bc,qe.toScreen(es.position.clone().setY(1.3),xv,qe.focus);let b=wt.act!=="set"&&!$_()?(.45+1.05*$a)*(1-Pt(wt.t,.1+.08*$a,.34+.16*$a)):0,D=v&&!Rn&&et[Je].act==="spike"?Pt(-(We-ct),-.15,-.03)*(.35+.95*Ya):0;{let _=Ue.position.distanceTo(nn.position);qe.toScreen(Ue.position,xv,fa),qe.keep.set(fa.x,fa.y,Vt/Math.max(.3,_)*1.25,Ri>0?1:0),qe.him.copy(mi.him)}qe.shutter=.04*Math.max(b,D),qe.cap=Ri>0?.05+.09*$a:D>b?.08+.12*Ya:.07+.33*$a,qe.ball.set(Ue.position.x,Ue.position.y,Ue.position.z,Vt*(1-Gr.v*.3)),[[Ct,1],[_t,-1]].forEach(([_,L],k)=>["L","R"].forEach((B,W)=>{let j=_.side[B].foot.p;mi.feet[k*2+W].set(j.x*L,j.y+(_.side[B].foot.lift||0)+(k?ga:vi)*1,j.z*L-(k?0:ai),.17)})),qe.cull.length||qe.cull.push({o:Ct.root,s:new Jn(ht(),1.5)},{o:_t.root,s:new Jn(ht(),.86)}),qe.cull[0].s.center.set(Ct.hip.x,1.1+ga,Ct.hip.z-ai),qe.cull[1].s.center.set(-_t.hip.x,.72+vi,-_t.hip.z),mi.him.set(Ct.hip.x,0,Ct.hip.z-ai,Cc),mi.ball.set(Ue.position.x,Ue.position.y,Ue.position.z,Vt),j_(n)}var wr=null,rf=0,a0=null,xa=[],hl=new Set;function J_(){for(let o of["Down","Up","Left","Right"])if(hl.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=xa.findIndex(o=>n-o[0]<140),t=xa.at(-1),i=xa[Math.max(0,e-1)];if(xa=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Tf=()=>{wr=null,Mi=[0,0]},Mn=null,Sv=(n,e)=>{let t=n/(Mn?44:70),i=-e/(Mn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Oc=()=>{Mn=null,Mi=[0,0],Be.stick(null)};addEventListener("pointerdown",n=>{if(ze==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!Mn&&n.clientX<innerWidth*.42){Mn={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(Mn.o,Mn.o);return}nr={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(ze==="menu"||ze==="over"||Hr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!Mn&&n.clientX<innerWidth*.42){Mn={id:n.pointerId,o:[n.clientX,n.clientY]},Be.stick(Mn.o,Mn.o);return}wr===null&&(a0=n.pointerId,wr=n.clientX,rf=n.clientY,xa=[[performance.now(),wr,rf]],mf())}});addEventListener("pointermove",n=>{if(Mn&&n.pointerId===Mn.id){Mi=Sv(n.clientX-Mn.o[0],n.clientY-Mn.o[1]),Be.stick(Mn.o,[n.clientX,n.clientY]);return}if(nr&&n.pointerId===nr.id){let e=2.6/Math.min(innerWidth,innerHeight);Ot.yaw-=(n.clientX-nr.x)*e,Ot.pitch=Un(Ot.pitch-(n.clientY-nr.y)*e,-1.2,1.25),nr.x=n.clientX,nr.y=n.clientY;return}wr===null||n.pointerId!==a0||(xa.push([performance.now(),n.clientX,n.clientY]),xa.length>40&&xa.shift(),n.pointerType!=="touch"&&(Mi=Sv(n.clientX-wr,n.clientY-rf)),Math.abs(n.clientX-wr)>42&&(Ic=Math.sign(n.clientX-wr)))});addEventListener("pointerup",n=>{if(nr?.id===n.pointerId){nr=null;return}if(Mn&&n.pointerId===Mn.id){Oc();return}n.pointerId===a0&&wr!==null&&(xa.push([performance.now(),n.clientX,n.clientY]),wr=null,Mn||(Mi=[0,0]),gf())});addEventListener("pointercancel",n=>{nr?.id===n.pointerId&&(nr=null),Mn&&n.pointerId===Mn.id?Oc():n.pointerId===a0&&(wr=null,Mn||(Mi=[0,0]),_a())});var ul=new Set,af={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Gv=()=>{let n=0,e=0;for(let i of ul)n+=af[i][0],e+=af[i][1];let t=Math.hypot(n,e)||1;Mi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{Hv=e.shiftKey});addEventListener("keydown",n=>{af[n.code]&&(ul.add(n.code),Gv())});addEventListener("keyup",n=>{ul.delete(n.code)&&Gv()});addEventListener("blur",()=>{ul.clear(),hl.clear(),Tf(),_a()});addEventListener("keydown",n=>{if(n.code==="Space"&&ze==="visit"){n.preventDefault(),n.repeat||Ot.jump();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((ze==="menu"||ze==="over")&&kc&&!Hr&&!xe&&!Be.panel()&&n.target.tagName!=="INPUT"?ze==="menu"?Be.start():s0():Hr||mf())),n.code.startsWith("Arrow")&&(hl.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Ic=-1),n.code==="ArrowRight"&&(Ic=1),n.code==="Escape"&&!Be.panel()&&(Hr?jv():Vc())});addEventListener("keyup",n=>{n.code==="Space"&&gf(),hl.delete(n.code)});var kc=!1;function s0(){kc&&(Wo(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,Hr=!1,_t.onStep=wf,Ct.onStep=(n,e)=>jt.step(e,!1),document.activeElement?.blur(),T_())}function K_(n){br=n,Dn.castShadow=br,Rc.fine=br,tl(),a_("q").textContent="Qualit\xE0: "+(br?"alta":"veloce")}var Hv=!1,nr=null,Gp=0,Wv=1,qv=n=>{for(let e of[es,ts,Fc,Ue,ll,ks])e.visible=!n;if(n)for(let e of Pc)e.visible=!1};async function Af(){await Ru().catch(()=>{}),hn.relief.value=br?1:0,hn.ampio.value=matchMedia("(pointer:coarse)").matches&&(nt.place==="panini"||nt.place==="mandela")?0:1,Rc.vicino=!0,Xn==="palestra"?Ot.gym():(await Ot.load(Xn,Bn,Fs),Ot.place(Li.cfg),Xn==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{Ot.spots[t]&&(Ot.spots[t].name=e)})),Wo(),jt.passi(),Ut.live=!0,Ut.vol=nt.vol/100,Ut.zone=!1,ze="visit",Hr=!1,qv(!0);let n=Xn!=="palestra";Ot.group.visible=n,Li.walls=!n,si.mode=1,va=0,Rc.zone=Li.zone=qe.zone=0,Wv=qe.dof,qe.dof=0;for(let e of mi.feet)e.set(0,-9,-900,.16);mi.him.set(0,0,-900,1.78),mi.ball.set(0,-9,-900,.1),qe.him.copy(mi.him),qe.rig=null,Object.assign(qe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of qe.rings)e.w=0;qe.keep.w=0,Ot.go(0),Be.visit(Ot.spots.map(e=>e.name),e=>Ot.go(e),()=>Ot.jump()),document.activeElement?.blur()}function Xv(){ze="menu",Rc.vicino=!1,hn.relief.value=0,qe.kick=1,qv(!1),Ot.group.visible=!1,Li.walls=!0,si.mode=nt.mode,qe.dof=Wv,qe.rig=rl,Ut.live=!1,nr=null,Mi=[0,0],ul.clear(),Oc(),Be.menu(!1),Ka(1/60)}function Qu(n){si.update(n),Li.tick(n);let e=hl,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);Ot.yaw+=t*1.7*n,Ot.pitch=Un(Ot.pitch+i*1.2*n,-1.2,1.25);let r=Ot.update(n,Mi[0],Mi[1],Hv);Gp+=r,Ot.atterrato&&(Ot.atterrato=!1,jt.step(1,!0,Ot.sotto())),Gp>.78&&(Gp=0,jt.step(.7,!0,Ot.sotto())),Ot.eye(nn.position),nn.rotation.set(Ot.pitch,Ot.yaw,0)}function Vc(){if(ze==="visit"){Xv();return}if(xe){ir()-(xe.esc||-9)<3?Sf():(xe.esc=ir(),Be.note("Tocca di nuovo per abbandonare la sfida"));return}ze!=="play"&&ze!=="dead"||(Hr=!0,_a(),Tf(),Oc(),Ut.zone=!1,Ut.live=!1,Be.menu(!0))}function jv(){Hr=!1,Ut.live=!0,document.activeElement?.blur(),document.body.className="play"+(tt.zone?" zone":""),Ut.zone=!!tt.zone}var Be=$g({save:nt,go:s0,resume:jv,pause:Vc,onCat:()=>da(nt),onVisit:()=>Af(),duel:{can:Pp,open:k_,accept:V_,change:G_,leave:()=>Sf(),again:H_},onPick:async(n,e)=>{n==="mode"?(nt.mode=e,da(nt),si.mode=e):n==="place"?(await Qa(e),nt.place=e,da(nt)):(await Lc(e),nt.ball=e,da(nt)),kc&&(Ka(1/60),n!=="mode"&&Ef(),rr(1/60))},audio:n=>{nt.vol=n,da(nt),Ut.vol=n/100},toggles:{q:()=>(qe.scale=1,Jo=0,K_(!br),"Qualit\xE0: "+(br?"alta":"veloce")),lens:()=>(qe.wide=!qe.wide,tl(),"Ottica: "+(qe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(jn){O_(),document.hidden&&xe&&Ut.sleep();return}document.hidden?(ze==="visit"?(ul.clear(),hl.clear(),Mi=[0,0]):Vc(),Ut.sleep()):ze==="visit"&&(Ut.live=!0)});function Ef(){let n=[];It.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),qe.warm=!0,rr(1/60),rr(1/60),qe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Hp=performance.now(),Ec=!1,Jo=0,wv=0,Zo=[],yr={n:0,s:0,k:0,di:null},$v=()=>yr.n>300?{fps:Math.round(yr.n/yr.s),salti:Math.round(yr.k/yr.s*60)}:null;function Q_(n){let e=xe||"solo";if(yr.di!==e){let t=yr.di==="solo"&&$v();t&&(nt.fluido=t),Object.assign(yr,{n:0,s:0,k:0,di:e})}yr.n++,yr.s+=n,n>.025&&yr.k++}function sf(n){let e=(n-Hp)/1e3,t=Math.min(.05,e);if(Hp=n,(ze==="menu"||ze==="over")&&e<.08&&!Ec){Hp=n-e*1e3,requestAnimationFrame(sf);return}if(ze==="visit"&&!Ec)Qu(t),rr(t);else if(!Ec&&!Hr&&!Be.busy&&rl.length&&(ze==="play"&&e<.5&&Q_(e),Ka(t),rr(t),ze==="play"&&e<.25&&Jo<3&&(Zo.push(e),Zo.length>=150&&et[Je].who==="him"&&et[Je].act!=="dig"))){Zo.sort((r,a)=>r-a);let i=Zo[Zo.length>>1];Zo.length=0,Jo&&Math.abs(i-wv)<.0012?(Jo=9,qe.scale=1,tl()):i>.025&&Jo<2&&(Jo++,wv=i,qe.scale*=.86,tl())}requestAnimationFrame(sf)}var eM=async()=>{await Lc(nt.ball).catch(()=>(nt.ball="v200w",Lc())),nt.place!=="palestra"&&await Qa(nt.place).catch(()=>(nt.place="palestra",Qa("palestra"))),si.mode=nt.mode},Wp=0,qp=n=>n.then(e=>(Wp++,window.avvio?.(.42+Wp*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][Wp]),e));window.avvio?.(.42);Promise.all([qp(p_()),qp(h_()),qp(eM())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),kc=!0,Ka(1/60),Ef();{let n=Pp&&Kg();n&&Be.duel({guest:!0,code:n})}if(Be.ready(),requestAnimationFrame(sf),location.hash.startsWith("#misura")){let n=nt.place;Ec=!0,Yg({gl:Bn.getContext(),relief:e=>{hn.relief.value=e},async play(e){await Ru(),await Qa(e),nt.place=e,s0();for(let t=0;t<30;t++)Ka(1/60);for(let t=0;t<4;t++)rr(1/60)},playStep(){Ka(1/900),rr(1/60)},stop(){ze!=="menu"&&Vc()},async visit(e){await Af(),Ot.go(2);for(let t=0;t<4;t++)Qu(1/60),rr(1/60)},visitStep(){Ot.yaw+=.012,Qu(1/60),rr(1/60)},leave(){Xv(),nt.place=n}},Ds.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Be.fail("Errore di caricamento")});Bn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(da(nt),location.reload()):(Vc(),Be.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={flare:nl,get specchio(){return e0},scene:It,disegna:()=>rr(1/60),ora:async n=>(ig(n),await Qa(Xn),Cu.el),vs:()=>xe,filo:()=>jn,judged:()=>Rn,due:()=>xe&&xe.due-ir(),steps:()=>et[Je],setCharge:n=>{Za=n},visit:Ot,micU:hn,loadMicro:Ru,gl:()=>Bn.getContext(),enter:Af,stroll:(n,e=0,t=0)=>{Mi=[e,t],Qu(n)},audio:Ut,pickBall:Lc,lastNet:()=>Rv,place:Qa,mode:n=>{nt.mode=n},dbg:()=>({off:[+(-_t.hip.x+qn).toFixed(2),+(_t.hip.z-Wn).toFixed(2)],hoff:[+(Ct.hip.x-In).toFixed(2),+(Ct.hip.z-Pn).toFixed(2)],jm:vi,jh:ga,netAct:un,killAt:Hi,kills:tt.kills,balls:tt.balls,cov:Lv(),from:Ln.toArray(),to:tn.toArray(),on:i0()}),room:()=>[Ut.room,Ut.state],run:()=>tt,ui:()=>Be,save:()=>nt,shots:()=>[tr,Sr,sl],setHis:(n,e=1)=>{Sr=n,sl=e},ball:()=>Ue.position.toArray(),zone:()=>va,over:()=>ze==="over",look:(n,e,t)=>{let i=Ct;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Ga[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,ht(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,Vt),a=r.clone().add(ht(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Ue.position.copy(a),Ue.position.z-=ai,Cv(),i.pose(rc(n,e,new Float64Array(29)),1,a,null,0);let s=nn.position.clone(),o=nn.fov;qe.wide=!1,nn.fov=34,nn.aspect=innerWidth/innerHeight,nn.updateProjectionMatrix(),t?nn.position.set(4.2,1.15,-ai+.2):nn.position.set(0,1.25,-ai+4.4),nn.lookAt(0,1.1,-ai+.15),Fc.visible=ts.visible=!1,Bn.render(It,nn)},start:()=>s0(),hit:vf,press:mf,letGo:gf,charge:()=>[Za,Ya],step:n=>Ka(n),cam:()=>[nn,qe],gap:()=>{let n=ic(wt.act,_t.side.L.arm,_t.side.R.arm,Vt),e=yi(Ue.position.clone());return n.distanceTo(e)*100},pend:()=>zn,my:()=>wt,arms:()=>(nn.updateMatrixWorld(),qe.arms(1/60),rl),draw:n=>rr(n),manual:n=>Ec=n,rig:()=>Ct,self:()=>_t,CLIPS:Ga,probe:()=>{let n=(e,t)=>new I(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Ct,_t])e.root.updateWorldMatrix(!0,!0);return{st:ze,step:Je,kL:Ct.side.L.foot.k,kR:Ct.side.R.foot.k,sL:_t.side.L.foot.k,sR:_t.side.R.foot.k,fk:["L","R"].map(e=>n(Ct,e)),sk:["L","R"].map(e=>n(_t,e)),w:Ct.side.R.arm.wrist.toArray(),hip:Ct.P[0].toArray(),mhip:_t.P[0].toArray(),mw:_t.side.R.arm.wrist.toArray(),eye:vr.toArray(),cam:nn.position.toArray().concat(nn.rotation.toArray().slice(0,3)),b:Ue.position.toArray(),kmh:Gi,hs:Ri}},info:()=>({hold:zt,state:ze,step:Je,left:We-ct,streak:is,score:lf,ready:kc,kmh:Gi,tris:Bn.info.render.triangles,calls:Bn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
