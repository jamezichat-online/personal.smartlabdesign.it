var $n=Uint8Array,es=Uint16Array,Cv=Int32Array,Sf=new $n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wf=new $n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Rv=new $n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tf=function(n,e){for(var t=new es(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Cv(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Af=Tf(Sf,2),Ef=Af.b,Lv=Af.r;Ef[28]=258,Lv[258]=28;var Cf=Tf(wf,0),Pv=Cf.b,Jx=Cf.r,Mu=new es(32768);for(xt=0;xt<32768;++xt)nr=(xt&43690)>>1|(xt&21845)<<1,nr=(nr&52428)>>2|(nr&13107)<<2,nr=(nr&61680)>>4|(nr&3855)<<4,Mu[xt]=((nr&65280)>>8|(nr&255)<<8)>>1;var nr,xt,mo=(function(n,e,t){for(var i=n.length,r=0,a=new es(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new es(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new es(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Mu[u]>>l]=c}else for(o=new es(i),r=0;r<i;++r)n[r]&&(o[r]=Mu[s[n[r]-1]++]>>15-n[r]);return o}),go=new $n(288);for(xt=0;xt<144;++xt)go[xt]=8;var xt;for(xt=144;xt<256;++xt)go[xt]=9;var xt;for(xt=256;xt<280;++xt)go[xt]=7;var xt;for(xt=280;xt<288;++xt)go[xt]=8;var xt,Rf=new $n(32);for(xt=0;xt<32;++xt)Rf[xt]=5;var xt;var Iv=mo(go,9,1);var Dv=mo(Rf,5,1),xu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},xi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},_u=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Uv=function(n){return(n+7)/8|0},Nv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new $n(n.subarray(e,t))};var Fv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],_i=function(n,e,t){var i=new Error(e||Fv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,_i),!t)throw i;return i},zv=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,m=e.d,v=e.m,p=e.n;if(!r||h&&!f)return o?new $n(0):t.subarray(0,e.b||0);o&&(t=new $n(r*3));var g=function(O){var C=t.length;if(O>C){var I=new $n(Math.max(C*2,O));I.set(t),t=I}};do{if(!f){h=xi(n,u,1);var y=xi(n,u+1,3);if(u+=3,y)if(y==1)f=Iv,m=Dv,v=9,p=5;else if(y==2){var w=xi(n,u,31)+257,A=xi(n,u+10,15)+4,b=w+xi(n,u+5,31)+1;u+=14;for(var U=new $n(b),z=new $n(19),k=0;k<A;++k)z[Rv[k]]=xi(n,u+k*3,7);u+=A*3;for(var j=xu(z),ne=(1<<j)-1,K=mo(z,j,1),k=0;k<b;){var te=K[xi(n,u,ne)];u+=te&15;var x=te>>4;if(x<16)U[k++]=x;else{var ae=0,ee=0;for(x==16?(ee=3+xi(n,u,3),u+=2,ae=U[k-1]):x==17?(ee=3+xi(n,u,7),u+=3):x==18&&(ee=11+xi(n,u,127),u+=7);ee--;)U[k++]=ae}}var q=U.subarray(0,w),W=U.subarray(w);v=xu(q),p=xu(W),f=mo(q,v,1),m=mo(W,p,1)}else _i(1);else{var x=Uv(u)+4,M=n[x-4]|n[x-3]<<8,E=x+M;if(E>r){l&&_i(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(E,x+t.length-d)),d),e.b=d+=M,e.p=u=E*8,e.f=h;continue}if(u>s){l&&_i(0);break}}c&&g(d+131072);for(var $=(1<<v)-1,X=(1<<p)-1,Z=u;;Z=u){var ae=f[_u(n,u)&$],Q=ae>>4;if(u+=ae&15,u>s){l&&_i(0);break}if(ae||_i(2),Q<256)t[d++]=Q;else if(Q==256){Z=u,f=null;break}else{var pe=Q-254;if(Q>264){var k=Q-257,oe=Sf[k];pe=xi(n,u,(1<<oe)-1)+Ef[k],u+=oe}var S=m[_u(n,u)&X],T=S>>4;S||_i(3),u+=S&15;var W=Pv[T];if(T>3){var oe=wf[T];W+=_u(n,u)&(1<<oe)-1,u+=oe}if(u>s){l&&_i(0);break}c&&g(d+131072);var N=d+pe;if(d<W){var B=a-W,P=Math.min(W,N);for(B+d<0&&_i(3);d<P;++d)t[d]=i[B+d]}for(;d<N;++d)t[d]=t[d-W]}}e.l=f,e.p=Z,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=m,e.n=p)}while(!h&&(c||d<t.length));return d!=t.length&&o?Nv(t,0,d):t.subarray(0,d)};var Bv=new $n(0);var Ov=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&_i(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},kv=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Lf(n,e){var t=Ov(n),i=n.length-t-8,r=kv(n);return(i<0||r>i*1032)&&_i(6,"invalid gzip data"),zv(n.subarray(t,-8),{i:2},e&&e.out||new $n(r),e&&e.dictionary)}var Vv=typeof TextDecoder<"u"&&new TextDecoder,Gv=0;try{Vv.decode(Bv,{stream:!0}),Gv=1}catch{}var Wl=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Lf(e):e).slice().buffer};var um=0,ld=1,dm=2;var cd=1,Kc=2,Vi=3,Ls=0,Bn=1,Et=2,Xr=0,Zo=1,hd=2,ud=3,dd=4,Jc=5,Ps=100,pm=101,fm=102,mm=103,gm=104,Qc=200,vm=201,ym=202,xm=203,eh=204,Ko=205,_m=206,Mm=207,bm=208,Sm=209,wm=210,Tm=211,Am=212,Em=213,Cm=214,th=0,nh=1,ih=2,Jo=3,rh=4,ah=5,sh=6,oh=7,Rm=0,Lm=1,Pm=2,vr=0,Im=1,Dm=2,Um=3,lh=4,Nm=5,Fm=6,zm=7,Zu="attached",Bm="detached",pd=300,Sa=301,wa=302,ch=303,hh=304,Qo=306,xn=1e3,vs=1001,yc=1002,li=1003,Om=1004;var el=1005;var sn=1006,uh=1007;var Ti=1008;var Ai=1009,fd=1010,md=1011,Is=1012,dh=1013,jr=1014,Cn=1015,Rn=1016,ph=1017,fh=1018,Ds=1020,gd=35902,km=1021,Vm=1022,Kt=1023,Gm=1024,Hm=1025,ys=1026,ma=1027,Us=1028,mh=1029,Wm=1030,vd=1031;var yd=1033,gh=33776,vh=33777,yh=33778,xh=33779,xd=35840,_d=35841,Md=35842,bd=35843,Sd=36196,wd=37492,Td=37496,Ad=37808,Ed=37809,Cd=37810,Rd=37811,Ld=37812,Pd=37813,Id=37814,Dd=37815,Ud=37816,Nd=37817,Fd=37818,zd=37819,Bd=37820,Od=37821,_h=36492,kd=36494,Vd=36495,qm=36283,Gd=36284,Hd=36285,Wd=36286;var Ao=2300,xc=2301,vc=2302,Ku=2400,Ju=2401,Qu=2402;var Xm=3201;var jm=0,Ym=1,yr="",qt="srgb",ga="srgb-linear",Eo="linear",Tt="srgb";var fa=7680;var $m=512,Zm=513,Km=514,qd=515,Jm=516,Qm=517,e0=518,t0=519,ed=35044;var Xd="300 es",va=2e3,Co=2001,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=1234567,ms=Math.PI/180,xs=180/Math.PI;function Yr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(An[255&n]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[255&e]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[63&t|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[255&i]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function td(n,e){return(n%e+e)%e}function So(n,e,t){return(1-t)*n+t*e}function ps(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:ms,RAD2DEG:xs,generateUUID:Yr,clamp:Qe,euclideanModulo:td,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:So,damp:function(n,e,t,i){return So(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(td(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Pf=n);let e=Pf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ms},radToDeg:function(n){return n*xs},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Nn,denormalize:ps},ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=r[0],p=r[3],g=r[6],y=r[1],x=r[4],M=r[7],E=r[2],w=r[5],A=r[8];return a[0]=s*v+o*y+l*E,a[3]=s*p+o*x+l*w,a[6]=s*g+o*M+l*A,a[1]=c*v+h*y+u*E,a[4]=c*p+h*x+u*w,a[7]=c*g+h*M+u*A,a[2]=d*v+f*y+m*E,a[5]=d*p+f*x+m*w,a[8]=d*g+f*M+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bu.makeScale(e,t)),this}rotate(e){return this.premultiply(bu.makeRotation(-e)),this}translate(e,t){return this.premultiply(bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bu=new Be;function jd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n0(){let n=_s("canvas");return n.style.display="block",n}var If={};function Ta(n){n in If||(If[n]=!0,console.warn(n))}function i0(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function r0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function a0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Df=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hv(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Tt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Tt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Eo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ga]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var gt=Hv();function cr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function gs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ts,_c=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=_s("canvas")),ts.width=e.width,ts.height=e.height;let i=ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*cr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*cr(t[i]/255)):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wv=0,Ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Su(r[s].image)):a.push(Su(r[s]))}else a=Su(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qv=0,Vt=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Yr(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=pd,Vt.DEFAULT_ANISOTROPY=1;var et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(f+1)/2,E=(g+1)/2,w=(h+d)/4,A=(u+v)/4,b=(m+p)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=A/i):M>E?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=w/r,a=b/r):E<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),i=A/a,r=b/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Vt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ro(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},kr=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ms=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let E=Math.sqrt(x),w=Math.atan2(E,g*y);p=Math.sin(p*w)/E,o=Math.sin(o*w)/E}let M=o*y;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+v*M,p===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wu.copy(this).projectOnVector(e),this.sub(wu)}reflect(e){return this.sub(wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new D,Nf=new Ke,zn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Mi):Mi.fromBufferAttribute(a,s),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),Xl.subVectors(this.max,vo),ns.subVectors(e.a,vo),is.subVectors(e.b,vo),rs.subVectors(e.c,vo),Ir.subVectors(is,ns),Dr.subVectors(rs,is),ha.subVectors(ns,rs);let t=[0,-Ir.z,Ir.y,0,-Dr.z,Dr.y,0,-ha.z,ha.y,Ir.z,0,-Ir.x,Dr.z,0,-Dr.x,ha.z,0,-ha.x,-Ir.y,Ir.x,0,-Dr.y,Dr.x,0,-ha.y,ha.x,0];return!!Tu(t,ns,is,rs,Xl)&&(t=[1,0,0,0,1,0,0,0,1],!!Tu(t,ns,is,rs,Xl)&&(jl.crossVectors(Ir,Dr),t=[jl.x,jl.y,jl.z],Tu(t,ns,is,rs,Xl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Mi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ir=[new D,new D,new D,new D,new D,new D,new D,new D],Mi=new D,ql=new zn,ns=new D,is=new D,rs=new D,Ir=new D,Dr=new D,ha=new D,vo=new D,Xl=new D,jl=new D,ua=new D;function Tu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ua.fromArray(n,a);let o=r.x*Math.abs(ua.x)+r.y*Math.abs(ua.y)+r.z*Math.abs(ua.z),l=e.dot(ua),c=t.dot(ua),h=i.dot(ua);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xv=new zn,yo=new D,Au=new D,pn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Au)),this.expandByPoint(yo.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rr=new D,Eu=new D,Yl=new D,Ur=new D,Cu=new D,$l=new D,Ru=new D,dr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Eu.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Eu);let a=.5*e.distanceTo(t),s=-this.direction.dot(Yl),o=Ur.dot(this.direction),l=-Ur.dot(Yl),c=Ur.lengthSq(),h=Math.abs(1-s*s),u,d,f,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eu).addScaledVector(Yl,d),f}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,a){Cu.subVectors(t,e),$l.subVectors(i,e),Ru.crossVectors(Cu,$l);let s,o=this.direction.dot(Ru);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ur.subVectors(this.origin,e);let l=s*this.direction.dot($l.crossVectors(Ur,$l));if(l<0)return null;let c=s*this.direction.dot(Cu.cross(Ur));if(c<0||l+c>o)return null;let h=-s*Ur.dot(Ru);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),a=1/as.setFromMatrixColumn(e,1).length(),s=1/as.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jv,e,Yv)}lookAt(e,t,i){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Nr.crossVectors(i,Zn),Nr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Nr.crossVectors(i,Zn)),Nr.normalize(),Zl.crossVectors(Zn,Nr),r[0]=Nr.x,r[4]=Zl.x,r[8]=Zn.x,r[1]=Nr.y,r[5]=Zl.y,r[9]=Zn.y,r[2]=Nr.z,r[6]=Zl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],x=i[7],M=i[11],E=i[15],w=r[0],A=r[4],b=r[8],U=r[12],z=r[1],k=r[5],j=r[9],ne=r[13],K=r[2],te=r[6],ae=r[10],ee=r[14],q=r[3],W=r[7],$=r[11],X=r[15];return a[0]=s*w+o*z+l*K+c*q,a[4]=s*A+o*k+l*te+c*W,a[8]=s*b+o*j+l*ae+c*$,a[12]=s*U+o*ne+l*ee+c*X,a[1]=h*w+u*z+d*K+f*q,a[5]=h*A+u*k+d*te+f*W,a[9]=h*b+u*j+d*ae+f*$,a[13]=h*U+u*ne+d*ee+f*X,a[2]=m*w+v*z+p*K+g*q,a[6]=m*A+v*k+p*te+g*W,a[10]=m*b+v*j+p*ae+g*$,a[14]=m*U+v*ne+p*ee+g*X,a[3]=y*w+x*z+M*K+E*q,a[7]=y*A+x*k+M*te+E*W,a[11]=y*b+x*j+M*ae+E*$,a[15]=y*U+x*ne+M*ee+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,x=m*d*c-h*p*c-m*l*f+s*p*f+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*f-s*v*f-h*o*g+s*u*g,E=m*u*l-h*v*l-m*o*d+s*v*d+h*o*p-s*u*p,w=t*y+i*x+r*M+a*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(v*d*a-u*p*a-v*r*f+i*p*f+u*r*g-i*d*g)*A,e[2]=(o*p*a-v*l*a+v*r*c-i*p*c-o*r*g+i*l*g)*A,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*A,e[4]=x*A,e[5]=(h*p*a-m*d*a+m*r*f-t*p*f-h*r*g+t*d*g)*A,e[6]=(m*l*a-s*p*a-m*r*c+t*p*c+s*r*g-t*l*g)*A,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*A,e[8]=M*A,e[9]=(m*u*a-h*v*a-m*i*f+t*v*f+h*i*g-t*u*g)*A,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*A,e[12]=E*A,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*p+t*u*p)*A,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*p-t*o*p)*A,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,m=a*u,v=s*h,p=s*u,g=o*u,y=l*c,x=l*h,M=l*u,E=i.x,w=i.y,A=i.z;return r[0]=(1-(v+g))*E,r[1]=(f+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(d+g))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(m+x)*A,r[9]=(p-y)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=as.set(r[0],r[1],r[2]).length(),s=as.set(r[4],r[5],r[6]).length(),o=as.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],bi.copy(this);let l=1/a,c=1/s,h=1/o;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===va)f=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Co)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,m,v;if(o===va)m=(s+a)*u,v=-2*u;else{if(o!==Co)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},as=new D,bi=new Ee,jv=new D(0,0,0),Yv=new D(1,1,1),Nr=new D,Zl=new D,Zn=new D,Ff=new Ee,zf=new Ke,on=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},$v=0,Bf=new D,ss=new Ke,ar=new Ee,Kl=new D,xo=new D,Zv=new D,Kv=new Ke,Of=new D(1,0,0),kf=new D(0,1,0),Vf=new D(0,0,1),Gf={type:"added"},Jv={type:"removed"},os={type:"childadded",child:null},Lu={type:"childremoved",child:null},yn=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new on,i=new Ke,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Be}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kl.copy(e):Kl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(xo,Kl,this.up):ar.lookAt(Kl,xo,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(ar),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jv),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};yn.DEFAULT_UP=new D(0,1,0),yn.DEFAULT_MATRIX_AUTO_UPDATE=!0,yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new D,sr=new D,Pu=new D,or=new D,ls=new D,cs=new D,Hf=new D,Iu=new D,Du=new D,Uu=new D,Nu=new et,Fu=new et,zu=new et,wi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Si.subVectors(e,t),r.cross(Si);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Si.subVectors(r,t),sr.subVectors(i,t),Pu.subVectors(e,t);let s=Si.dot(Si),o=Si.dot(sr),l=Si.dot(Pu),c=sr.dot(sr),h=sr.dot(Pu),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,or)!==null&&or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,or.x),l.addScaledVector(s,or.y),l.addScaledVector(o,or.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Nu.setScalar(0),Fu.setScalar(0),zu.setScalar(0),Nu.fromBufferAttribute(e,t),Fu.fromBufferAttribute(e,i),zu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Nu,a.x),s.addScaledVector(Fu,a.y),s.addScaledVector(zu,a.z),s}static isFrontFacing(e,t,i,r){return Si.subVectors(i,t),sr.subVectors(e,t),Si.cross(sr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),.5*Si.cross(sr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ls.subVectors(r,i),cs.subVectors(a,i),Iu.subVectors(e,i);let l=ls.dot(Iu),c=cs.dot(Iu);if(l<=0&&c<=0)return t.copy(i);Du.subVectors(e,r);let h=ls.dot(Du),u=cs.dot(Du);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(ls,s);Uu.subVectors(e,a);let f=ls.dot(Uu),m=cs.dot(Uu);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(cs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Hf.subVectors(a,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Hf,o);let g=1/(p+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(ls,s).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function Bu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=td(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Bu(s,a,e+1/3),this.g=Bu(s,a,e),this.b=Bu(s,a,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=qt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=s0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return gt.fromWorkingColorSpace(En.copy(this),e),65536*Math.round(Qe(255*En.r,0,255))+256*Math.round(Qe(255*En.g,0,255))+Math.round(Qe(255*En.b,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,r=En.g,a=En.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=qt){gt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(Jl);let i=So(Fr.h,Jl.h,t),r=So(Fr.s,Jl.s,t),a=So(Fr.l,Jl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ne;Ne.NAMES=s0;var Qv=0,Vr=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lr=e1();function e1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function t1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Qe(n,-65504,65504),lr.floatView[0]=n;let e=lr.uint32View[0],t=e>>23&511;return lr.baseTable[t]+((8388607&e)>>lr.shiftTable[t])}function n1(n){let e=n>>10;return lr.uint32View[0]=lr.mantissaTable[lr.offsetTable[e]+(1023&n)]+lr.exponentTable[e],lr.floatView[0]}var Ns={toHalfFloat:t1,fromHalfFloat:n1},en=new D,Ql=new ve,qe=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ps(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),r=Nn(r,this.array),a=Nn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ed&&(e.usage=this.usage),e}};var Po=class extends qe{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends qe{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends qe{constructor(e,t,i){super(new Float32Array(e),t,i)}},i1=0,si=new Ee,Ou=new yn,hs=new D,Kn=new zn,_o=new zn,dn=new D,it=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Be().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Kn.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Kn.min,_o.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,_o.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(_o.min),Kn.expandByPoint(_o.max))}Kn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)dn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(dn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),dn.add(hs)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new D,l[b]=new D;let c=new D,h=new D,u=new D,d=new ve,f=new ve,m=new ve,v=new D,p=new D;function g(b,U,z){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,z),d.fromBufferAttribute(a,b),f.fromBufferAttribute(a,U),m.fromBufferAttribute(a,z),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(k),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(k),o[b].add(v),o[U].add(v),o[z].add(v),l[b].add(p),l[U].add(p),l[z].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,U=y.length;b<U;++b){let z=y[b],k=z.start;for(let j=k,ne=k+z.count;j<ne;j+=3)g(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let x=new D,M=new D,E=new D,w=new D;function A(b){E.fromBufferAttribute(r,b),w.copy(E);let U=o[b];x.copy(U),x.sub(E.multiplyScalar(E.dot(U))).normalize(),M.crossVectors(w,U);let z=M.dot(l[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,z)}for(let b=0,U=y.length;b<U;++b){let z=y[b],k=z.start;for(let j=k,ne=k+z.count;j<ne;j+=3)A(e.getX(j+0)),A(e.getX(j+1)),A(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new Ee,da=new dr,ec=new pn,qf=new D,tc=new D,nc=new D,ic=new D,ku=new D,rc=new D,Xf=new D,ac=new D,Ge=class extends yn{constructor(e=new it,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){rc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(ku.fromBufferAttribute(u,e),s?rc.addScaledVector(ku,h):rc.addScaledVector(ku.sub(t),h))}t.add(rc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(a),da.copy(e.ray).recast(e.near),ec.containsPoint(da.origin)===!1&&(da.intersectSphere(ec,qf)===null||da.origin.distanceToSquared(qf)>(e.far-e.near)**2))return;Wf.copy(a).invert(),da.copy(e.ray).applyMatrix4(Wf),i.boundingBox!==null&&da.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,da)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=sc(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);m<v;m+=3)r=sc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=sc(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);m<v;m+=3)r=sc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function sc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,tc),n.getVertexPosition(l,nc),n.getVertexPosition(c,ic);let h=(function(u,d,f,m,v,p,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,p,v,!0,y):m.intersectTriangle(v,p,g,d.side===0,y),x===null)return null;ac.copy(y),ac.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(ac);return M<f.near||M>f.far?null:{distance:M,point:ac.clone(),object:u}})(n,e,t,i,tc,nc,ic,Xf);if(h){let u=new D;wi.getBarycoord(Xf,tc,nc,ic,u),r&&(h.uv=wi.getInterpolatedAttribute(r,o,l,c,u,new ve)),a&&(h.uv1=wi.getInterpolatedAttribute(a,o,l,c,u,new ve)),s&&(h.normal=wi.getInterpolatedAttribute(s,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};wi.getNormal(tc,nc,ic,d.normal),h.face=d,h.barycoord=u}return h}var pr=class n extends it{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function m(v,p,g,y,x,M,E,w,A,b,U){let z=M/A,k=E/b,j=M/2,ne=E/2,K=w/2,te=A+1,ae=b+1,ee=0,q=0,W=new D;for(let $=0;$<ae;$++){let X=$*k-ne;for(let Z=0;Z<te;Z++){let Q=Z*z-j;W[v]=Q*y,W[p]=X*x,W[g]=K,c.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Z/A),u.push(1-$/b),ee+=1}}for(let $=0;$<b;$++)for(let X=0;X<A;X++){let Z=d+X+te*$,Q=d+X+te*($+1),pe=d+(X+1)+te*($+1),oe=d+(X+1)+te*$;l.push(Z,Q,oe),l.push(Q,pe,oe),q+=6}o.addGroup(f,q,U),f+=q,d+=ee}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Aa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Aa(n[t]);for(let r in i)e[r]=i[r]}return e}function Yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var o0={clone:Aa,merge:Ln},Gt=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Gr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=va}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new D,jf=new ve,Yf=new ve,an=class extends Gr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*xs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ms*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*xs*Math.atan(Math.tan(.5*ms*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,jf,Yf),t.subVectors(Yf,jf)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ms*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,bs=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an(us,1,e,t);r.layers=this.layers,this.add(r);let a=new an(us,1,e,t);a.layers=this.layers,this.add(a);let s=new an(us,1,e,t);s.layers=this.layers,this.add(s);let o=new an(us,1,e,t);o.layers=this.layers,this.add(o);let l=new an(us,1,e,t);l.layers=this.layers,this.add(l);let c=new an(us,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===va)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Co)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Do=class extends Vt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Sa,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Do(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pr(5,5,5),a=new Gt({name:"CubemapFromEquirect",uniforms:Aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ge(r,a),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=sn),new bs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Uo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var n_=new D;var i_=new D,r_=new D,a_=new D,s_=new ve,o_=new ve,l_=new Ee,c_=new D,h_=new D,u_=new D,d_=new ve,p_=new ve,f_=new ve;var m_=new D,g_=new D;var $f=new D,Zf=new et,Kf=new et,r1=new D,Jf=new Ee,oc=new D,Vu=new pn,Qf=new Ee,Gu=new dr,fr=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vu.copy(this.boundingSphere),Vu.applyMatrix4(r),e.ray.intersectsSphere(Vu)!==!1&&(Qf.copy(r).invert(),Gu.copy(e.ray).applyMatrix4(Qf),this.boundingBox!==null&&Gu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Zf.fromBufferAttribute(r.attributes.skinIndex,e),Kf.fromBufferAttribute(r.attributes.skinWeight,e),$f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Kf.getComponent(a);if(s!==0){let o=Zf.getComponent(a);Jf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(r1.copy($f).applyMatrix4(Jf),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},fn=class extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wn=class extends Vt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},em=new Ee,a1=new Ee,Bi=class n{constructor(e=[],t=[]){this.uuid=Yr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ee;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:a1;em.multiplyMatrices(o,t[a]),em.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wn(t,e,e,Kt,Cn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new fn),this.bones.push(s),this.boneInverses.push(new Ee().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Oi=class extends qe{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new Ee,tm=new Ee,lc=[],nm=new zn,s1=new Ee,Mo=new Ge,bo=new pn,ki=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,s1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ds),nm.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ds),bo.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ds),tm.multiplyMatrices(i,ds),Mo.matrixWorld=tm,Mo.raycast(e,lc);for(let s=0,o=lc.length;s<o;s++){let l=lc[s];l.instanceId=a,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(r*this.count),r,this.count,Us,Cn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Hu=new D,o1=new D,l1=new Be,zi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hu.subVectors(i,t).cross(o1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||l1.getNormalMatrix(e),r=this.coplanarPoint(Hu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pa=new pn,cc=new D,mr=class{constructor(e=new zi,t=new zi,i=new zi,r=new zi,a=new zi,s=new zi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],v=r[10],p=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,p-f,M-g).normalize(),i[1].setComponents(l+a,d+c,p+f,M+g).normalize(),i[2].setComponents(l+s,d+h,p+m,M+y).normalize(),i[3].setComponents(l-s,d-h,p-m,M-y).normalize(),i[4].setComponents(l-o,d-u,p-v,M-x).normalize(),t===va)i[5].setComponents(l+o,d+u,p+v,M+x).normalize();else{if(t!==Co)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pa)}intersectsSprite(e){return pa.center.set(0,0,0),pa.radius=.7071067811865476,pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(pa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},v_=new Ee,y_=new Ne(1,1,1),x_=new mr,__=new zn,M_=new pn,b_=new D,S_=new D,w_=new D,T_=new nd,A_=new Ge;var E_=new D,C_=new D,R_=new Ee,L_=new dr,P_=new pn,I_=new D,D_=new D;var U_=new D,N_=new D;var F_=new Ee,z_=new dr,B_=new pn,O_=new D;var tn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var No=class extends Vt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends Vt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==ys&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ys&&(i=jr),i===void 0&&h===ma&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ve:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new Ee;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qe(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Qe(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ws=class extends Jn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends ws{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var hc=new D,Wu=new $d,qu=new $d,Xu=new $d,Ts=class extends Jn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(hc.subVectors(r[0],r[1]).add(r[0]),o=hc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(hc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=hc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Wu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,p),qu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,p),Xu.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,p)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),qu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Xu.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Wu.calc(h),qu.calc(h),Xu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function im(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function wo(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function To(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var zo=class extends Jn{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(To(e,r.x,a.x,s.x,o.x),To(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends Jn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(To(e,r.x,a.x,s.x,o.x),To(e,r.y,a.y,s.y,o.y),To(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Jn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Jn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Jn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wo(e,r.x,a.x,s.x),wo(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Jn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wo(e,r.x,a.x,s.x),wo(e,r.y,a.y,s.y),wo(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(im(o,l.x,c.x,h.x,u.x),im(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Ts,CubicBezierCurve:zo,CubicBezierCurve3:Sc,EllipseCurve:ws,LineCurve:Bo,LineCurve3:wc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:ko,SplineCurve:Vo}),Ac=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Tc[r.type]().fromJSON(r))}return this}},As=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Oo(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new zo(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new ws(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ya=class n extends it{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Qe(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new D,d=new ve,f=new D,m=new D,v=new D,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*E,s.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let A=l[3*w+0]*M,b=l[3*w+1],U=l[3*w+0]*E;c.push(A,b,U)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,E=M,w=M+e.length,A=M+e.length+1,b=M+1;a.push(E,w,b),a.push(A,b,w)}this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ec=class n extends ya{constructor(e=1,t=1,i=4,r=8){let a=new As;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Es=class n extends it{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new ve;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gr=class n extends it{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;function y(x){let M=m,E=new ve,w=new D,A=0,b=x===!0?e:t,U=x===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,p*U,0),d.push(0,U,0),f.push(.5,.5),m++;let z=m;for(let k=0;k<=r;k++){let j=k/r*l+o,ne=Math.cos(j),K=Math.sin(j);w.x=b*K,w.y=p*U,w.z=b*ne,u.push(w.x,w.y,w.z),d.push(0,U,0),E.x=.5*ne+.5,E.y=.5*K*U+.5,f.push(E.x,E.y),m++}for(let k=0;k<r;k++){let j=M+k,ne=z+k;x===!0?h.push(ne,ne+1,j):h.push(ne+1,ne,j),A+=3}c.addGroup(g,A,x===!0?1:2),g+=A}(function(){let x=new D,M=new D,E=0,w=(t-e)/i;for(let A=0;A<=a;A++){let b=[],U=A/a,z=U*(t-e)+e;for(let k=0;k<=r;k++){let j=k/r,ne=j*l+o,K=Math.sin(ne),te=Math.cos(ne);M.x=z*K,M.y=-U*i+p,M.z=z*te,u.push(M.x,M.y,M.z),x.set(K,w,te).normalize(),d.push(x.x,x.y,x.z),f.push(j,1-U),b.push(m++)}v.push(b)}for(let A=0;A<r;A++)for(let b=0;b<a;b++){let U=v[b][A],z=v[b+1][A],k=v[b+1][A+1],j=v[b][A+1];(e>0||b!==0)&&(h.push(U,z,j),E+=3),(t>0||b!==a-1)&&(h.push(z,k,j),E+=3)}c.addGroup(g,E,0),g+=E})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cc=class n extends gr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class n extends it{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,m,v){let p=v+1,g=[];for(let y=0;y<=p;y++){g[y]=[];let x=d.clone().lerp(m,y/p),M=f.clone().lerp(m,y/p),E=p-y;for(let w=0;w<=E;w++)g[y][w]=w===0&&y===p?x:x.clone().lerp(M,w/E)}for(let y=0;y<p;y++)for(let x=0;x<2*(p-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let m=3*d;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(d,f,m,v){v<0&&d.x===1&&(s[f]=d.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new D,m=new D,v=new D;for(let p=0;p<t.length;p+=3)c(t[p+0],f),c(t[p+1],m),c(t[p+2],v),o(f,m,v,d)})(r),(function(d){let f=new D;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(d),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,p=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-p)}var f;(function(){let m=new D,v=new D,p=new D,g=new D,y=new ve,x=new ve,M=new ve;for(let E=0,w=0;E<a.length;E+=9,w+=6){m.set(a[E+0],a[E+1],a[E+2]),v.set(a[E+3],a[E+4],a[E+5]),p.set(a[E+6],a[E+7],a[E+8]),y.set(s[w+0],s[w+1]),x.set(s[w+2],s[w+3]),M.set(s[w+4],s[w+5]),g.copy(m).add(v).add(p).divideScalar(3);let A=u(g);h(y,w+0,m,A),h(x,w+2,v,A),h(M,w+4,p,A)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],p=s[m+2],g=s[m+4],y=Math.max(v,p,g),x=Math.min(v,p,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),p<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(a.slice(),3)),this.setAttribute("uv",new De(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Rc=class n extends Wr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},uc=new D,dc=new D,ju=new D,pc=new wi,Lc=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ms*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:p,c:g}=pc;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),pc.getNormal(ju),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],E=u[x],w=pc[h[y]],A=pc[h[x]],b=`${M}_${E}`,U=`${E}_${M}`;U in d&&d[U]?(ju.dot(d[U].normal)<=a&&(f.push(w.x,w.y,w.z),f.push(A.x,A.y,A.z)),d[U]=null):b in d||(d[b]={index0:c[y],index1:c[x],normal:ju.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:p}=d[m];uc.fromBufferAttribute(o,v),dc.fromBufferAttribute(o,p),f.push(uc.x,uc.y,uc.z),f.push(dc.x,dc.y,dc.z)}this.setAttribute("position",new De(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Go=class extends As{constructor(e){super(e),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new As().fromJSON(r))}return this}},c1=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=rm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(m,v,p,g){let y=[],x,M,E,w,A;for(x=0,M=v.length;x<M;x++)E=v[x]*g,w=x<M-1?v[x+1]*g:m.length,A=rm(m,E,w,g,!1),A===A.next&&(A.steiner=!0),y.push(v1(A));for(y.sort(f1),x=0;x<y.length;x++)p=m1(y[x],p);return p})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Ho(a,s,t,o,l,f,0),s};function rm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=am(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=am(a,n[a],n[a+1],s);return s&&Mh(s,s.next)&&(qo(s),s=s.next),s}function xa(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Mh(i,i.next)&&kt(i.prev,i,i.next)!==0)i=i.next;else{if(qo(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ho(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let m=h;do m.z===0&&(m.z=id(m.x,m.y,u,d,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let p,g,y,x,M,E,w,A,b=1;do{for(g=v,v=null,M=null,E=0;g;){for(E++,y=g,w=0,p=0;p<b&&(w++,y=y.nextZ,y);p++);for(A=b;w>0||A>0&&y;)w!==0&&(A===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,w--):(x=y,y=y.nextZ,A--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,b*=2}while(E>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?u1(n,i,r,a):h1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),qo(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Ho(n=d1(xa(n),e,t),e,t,i,r,a,2):s===2&&p1(n,e,t,i,r,a):Ho(xa(n),e,t,i,r,a,1);break}}function h1(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&fs(r,o,a,l,s,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function u1(n,e,t,i){let r=n.prev,a=n,s=n.next;if(kt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=id(f,m,e,t,i),y=id(v,p,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&fs(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&fs(o,h,l,u,c,d,M.x,M.y)&&kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&fs(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&fs(o,h,l,u,c,d,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function d1(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Mh(r,a)&&l0(r,i,i.next,a)&&Wo(r,a)&&Wo(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),qo(i),qo(i.next),i=n=a),i=i.next}while(i!==n);return xa(i)}function p1(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&y1(s,o)){let l=c0(s,o);return s=xa(s,s.next),l=xa(l,l.next),Ho(s,e,t,i,r,a,0),void Ho(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function f1(n,e){return n.x-e.x}function m1(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&fs(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Wo(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&g1(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=c0(t,n);return xa(i,i.next),xa(t,t.next)}function g1(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function id(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function v1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fs(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function y1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&l0(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Wo(n,e)&&Wo(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Mh(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mh(n,e){return n.x===e.x&&n.y===e.y}function l0(n,e,t,i){let r=mc(kt(n,e,t)),a=mc(kt(n,e,i)),s=mc(kt(t,i,n)),o=mc(kt(t,i,e));return r!==a&&s!==o||!(r!==0||!fc(n,t,e))||!(a!==0||!fc(n,i,e))||!(s!==0||!fc(t,n,i))||!(o!==0||!fc(t,e,i))}function fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function mc(n){return n>0?1:n<0?-1:0}function Wo(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function c0(n,e){let t=new rd(n.i,n.x,n.y),i=new rd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function am(n,e,t,i){let r=new rd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var hr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];sm(e),om(i,e);let s=e.length;t.forEach(sm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,om(i,t[l]);let o=c1(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function sm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function om(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Pc=class n extends it{constructor(e=new Go([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:x1,x,M,E,w,A,b=!1;g&&(x=g.getSpacedPoints(h),b=!0,d=!1,M=g.computeFrenetFrames(h,!1),E=new D,w=new D,A=new D),d||(p=0,f=0,m=0,v=0);let U=o.extractPoints(c),z=U.shape,k=U.holes;if(!hr.isClockWise(z)){z=z.reverse();for(let B=0,P=k.length;B<P;B++){let O=k[B];hr.isClockWise(O)&&(k[B]=O.reverse())}}let j=hr.triangulateShape(z,k),ne=z;for(let B=0,P=k.length;B<P;B++){let O=k[B];z=z.concat(O)}function K(B,P,O){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(P,O)}let te=z.length,ae=j.length;function ee(B,P,O){let C,I,_,R=B.x-P.x,L=B.y-P.y,H=O.x-B.x,V=O.y-B.y,G=R*R+L*L,le=R*V-L*H;if(Math.abs(le)>Number.EPSILON){let ue=Math.sqrt(G),ge=Math.sqrt(H*H+V*V),he=P.x-L/ue,Te=P.y+R/ue,be=((O.x-V/ge-he)*V-(O.y+H/ge-Te)*H)/(R*V-L*H);C=he+R*be-B.x,I=Te+L*be-B.y;let xe=C*C+I*I;if(xe<=2)return new ve(C,I);_=Math.sqrt(xe/2)}else{let ue=!1;R>Number.EPSILON?H>Number.EPSILON&&(ue=!0):R<-Number.EPSILON?H<-Number.EPSILON&&(ue=!0):Math.sign(L)===Math.sign(V)&&(ue=!0),ue?(C=-L,I=R,_=Math.sqrt(G)):(C=R,I=L,_=Math.sqrt(G/2))}return new ve(C/_,I/_)}let q=[];for(let B=0,P=ne.length,O=P-1,C=B+1;B<P;B++,O++,C++)O===P&&(O=0),C===P&&(C=0),q[B]=ee(ne[B],ne[O],ne[C]);let W=[],$,X=q.concat();for(let B=0,P=k.length;B<P;B++){let O=k[B];$=[];for(let C=0,I=O.length,_=I-1,R=C+1;C<I;C++,_++,R++)_===I&&(_=0),R===I&&(R=0),$[C]=ee(O[C],O[_],O[R]);W.push($),X=X.concat($)}for(let B=0;B<p;B++){let P=B/p,O=f*Math.cos(P*Math.PI/2),C=m*Math.sin(P*Math.PI/2)+v;for(let I=0,_=ne.length;I<_;I++){let R=K(ne[I],q[I],C);pe(R.x,R.y,-O)}for(let I=0,_=k.length;I<_;I++){let R=k[I];$=W[I];for(let L=0,H=R.length;L<H;L++){let V=K(R[L],$[L],C);pe(V.x,V.y,-O)}}}let Z=m+v;for(let B=0;B<te;B++){let P=d?K(z[B],X[B],Z):z[B];b?(w.copy(M.normals[0]).multiplyScalar(P.x),E.copy(M.binormals[0]).multiplyScalar(P.y),A.copy(x[0]).add(w).add(E),pe(A.x,A.y,A.z)):pe(P.x,P.y,0)}for(let B=1;B<=h;B++)for(let P=0;P<te;P++){let O=d?K(z[P],X[P],Z):z[P];b?(w.copy(M.normals[B]).multiplyScalar(O.x),E.copy(M.binormals[B]).multiplyScalar(O.y),A.copy(x[B]).add(w).add(E),pe(A.x,A.y,A.z)):pe(O.x,O.y,u/h*B)}for(let B=p-1;B>=0;B--){let P=B/p,O=f*Math.cos(P*Math.PI/2),C=m*Math.sin(P*Math.PI/2)+v;for(let I=0,_=ne.length;I<_;I++){let R=K(ne[I],q[I],C);pe(R.x,R.y,u+O)}for(let I=0,_=k.length;I<_;I++){let R=k[I];$=W[I];for(let L=0,H=R.length;L<H;L++){let V=K(R[L],$[L],C);b?pe(V.x,V.y+x[h-1].y,x[h-1].x+O):pe(V.x,V.y,u+O)}}}function Q(B,P){let O=B.length;for(;--O>=0;){let C=O,I=O-1;I<0&&(I=B.length-1);for(let _=0,R=h+2*p;_<R;_++){let L=te*_,H=te*(_+1);S(P+C+L,P+I+L,P+I+H,P+C+H)}}}function pe(B,P,O){l.push(B),l.push(P),l.push(O)}function oe(B,P,O){T(B),T(P),T(O);let C=r.length/3,I=y.generateTopUV(i,r,C-3,C-2,C-1);N(I[0]),N(I[1]),N(I[2])}function S(B,P,O,C){T(B),T(P),T(C),T(P),T(O),T(C);let I=r.length/3,_=y.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);N(_[0]),N(_[1]),N(_[3]),N(_[1]),N(_[2]),N(_[3])}function T(B){r.push(l[3*B+0]),r.push(l[3*B+1]),r.push(l[3*B+2])}function N(B){a.push(B.x),a.push(B.y)}(function(){let B=r.length/3;if(d){let P=0,O=te*P;for(let C=0;C<ae;C++){let I=j[C];oe(I[2]+O,I[1]+O,I[0]+O)}P=h+2*p,O=te*P;for(let C=0;C<ae;C++){let I=j[C];oe(I[0]+O,I[1]+O,I[2]+O)}}else{for(let P=0;P<ae;P++){let O=j[P];oe(O[2],O[1],O[0])}for(let P=0;P<ae;P++){let O=j[P];oe(O[0]+te*h,O[1]+te*h,O[2]+te*h)}}i.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,P=0;Q(ne,P),P+=ne.length;for(let O=0,C=k.length;O<C;O++){let I=k[O];Q(I,P),P+=I.length}i.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Tc[r.type]().fromJSON(r)),new n(i,e.options)}},x1={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ve(a,s),new ve(o,l),new ve(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],m=e[3*r+2],v=e[3*a],p=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ve(s,1-l),new ve(c,1-u),new ve(d,1-m),new ve(v,1-g)]:[new ve(o,1-l),new ve(h,1-u),new ve(f,1-m),new ve(p,1-g)]}},Ic=class n extends Wr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Dc=class n extends Wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ft=class n extends it{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;f.push(x,M,w),f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qr=class n extends it{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new D,m=new ve;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let g=a+p/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let g=0;g<i;g++){let y=g+p,x=y,M=y+i+1,E=y+i+2,w=y+1;o.push(x,M,w),o.push(M,E,w)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Uc=class n extends it{constructor(e=new Go([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;hr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];hr.isClockWise(y)===!0&&(m[p]=y.reverse())}let v=hr.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],x=y[0]+u,M=y[1]+u,E=y[2]+u;i.push(x,M,E),l+=3}}this.setIndex(i),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},ci=class n extends it{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(w+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||s>0)&&f.push(x,M,w),(g!==i-1||l<Math.PI)&&f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Nc=class n extends Wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Cs=class n extends it{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let v=m/r*a,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,p=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,y=(r+1)*f+m;s.push(v,p,y),s.push(p,g,y)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Fc=class n extends it{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,f=new D,m=new D,v=new D,p=new D,g=new D;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,f),y(M+.01,a,s,e,m),p.subVectors(m,f),g.addVectors(m,f),v.crossVectors(p,g),g.crossVectors(v,p),v.normalize(),g.normalize();for(let E=0;E<=r;++E){let w=E/r*Math.PI*2,A=-t*Math.cos(w),b=t*Math.sin(w);u.x=f.x+(A*g.x+b*v.x),u.y=f.y+(A*g.y+b*v.y),u.z=f.z+(A*g.z+b*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(E/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let E=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),A=(r+1)*x+M,b=(r+1)*(x-1)+M;o.push(E,w,b),o.push(w,A,b)}function y(x,M,E,w,A){let b=Math.cos(x),U=Math.sin(x),z=E/M*x,k=Math.cos(z);A.x=w*(2+k)*.5*b,A.y=w*(2+k)*U*.5,A.z=w*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},zc=class n extends it{constructor(e=new ko(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new ve,h=new D,u=[],d=[],f=[],m=[];function v(p){h=e.getPointAt(p/t,h);let g=s.normals[p],y=s.binormals[p];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,E=Math.sin(M),w=-Math.cos(M);l.x=w*g.x+E*y.x,l.y=w*g.y+E*y.y,l.z=w*g.z+E*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)v(p);v(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let y=(r+1)*(p-1)+(g-1),x=(r+1)*p+(g-1),M=(r+1)*p+g,E=(r+1)*(p-1)+g;m.push(y,x,E),m.push(x,M,E)}})()})(),this.setIndex(m),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Bc=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,m=d+u.count;f<m;f+=3)for(let v=0;v<3;v++){let p=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,g),lm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),lm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function lm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var k_=Object.freeze({__proto__:null,BoxGeometry:pr,CapsuleGeometry:Ec,CircleGeometry:Es,ConeGeometry:Cc,CylinderGeometry:gr,DodecahedronGeometry:Rc,EdgesGeometry:Lc,ExtrudeGeometry:Pc,IcosahedronGeometry:Ic,LatheGeometry:ya,OctahedronGeometry:Dc,PlaneGeometry:Ft,PolyhedronGeometry:Wr,RingGeometry:qr,ShapeGeometry:Uc,SphereGeometry:ci,TetrahedronGeometry:Nc,TorusGeometry:Cs,TorusKnotGeometry:Fc,TubeGeometry:zc,WireframeGeometry:Bc});var dt=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oc=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _a=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends _a{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ju:a=e,o=2*t-i;break;case Qu:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:s=e,l=2*i-t;break;case Qu:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let E=0;E!==o;++E)a[E]=g*s[h+E]+y*s[c+E]+x*s[l+E]+M*s[u+E];return a}},Gc=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Hc=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case vc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&_1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===vc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};oi.prototype.TimeBufferType=Float32Array,oi.prototype.ValueBufferType=Float32Array,oi.prototype.DefaultInterpolation=xc;var Br=class extends oi{constructor(e,t,i){super(e,t,i)}};Br.prototype.ValueTypeName="bool",Br.prototype.ValueBufferType=Array,Br.prototype.DefaultInterpolation=Ao,Br.prototype.InterpolantFactoryMethodLinear=void 0,Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends oi{};Wc.prototype.ValueTypeName="color";var qc=class extends oi{};qc.prototype.ValueTypeName="number";var Xc=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ke.slerpFlat(a,0,s,c-o,s,c,l);return a}},Xo=class extends oi{InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion",Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends oi{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="string",Or.prototype.ValueBufferType=Array,Or.prototype.DefaultInterpolation=Ao,Or.prototype.InterpolantFactoryMethodLinear=void 0,Or.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends oi{};jc.prototype.ValueTypeName="vector";var ad={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Yc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},h0=new Yc,Rs=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var $c=class extends Rs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ad.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=_s("img");function l(){h(),ad.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Ma=class extends Rs{constructor(e){super(e)}load(e,t,i,r){let a=new Vt,s=new $c(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},jo=class extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends jo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new Ee,cm=new D,hm=new D,sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var V_=new Ee,G_=new D,H_=new D;var $o=class extends Gr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=class extends sd{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new od}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var W_=new Ee,q_=new Ee,X_=new Ee;var Zc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var j_=new D,Y_=new Ke,$_=new D,Z_=new D;var K_=new D,J_=new Ke,Q_=new D,eM=new D;var Zd="\\[\\]\\.:\\/",M1=new RegExp("["+Zd+"]","g"),$u="[^"+Zd+"]",b1="[^"+Zd.replace("\\.","")+"]",S1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",$u)+/(WCOD+)?/.source.replace("WCOD",b1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u)+"$"),w1=["material","materials","bones","map"],Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=S1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);w1.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=class{constructor(n,e,t){let i=t||Ut.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray],Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);var nM=new Ee;var iM=new ve;var rM=new D,aM=new D;var sM=new D;var oM=new D,lM=new Ee,cM=new Ee;var hM=new D,uM=new Ne,dM=new Ne;var pM=new D,fM=new D,mM=new D;var gM=new D,vM=new Gr;var yM=new zn;var xM=new D;function Kd(n,e,t,i){let r=(function(a){switch(a){case Ai:case fd:return{byteLength:1,components:1};case Is:case md:case Rn:return{byteLength:2,components:1};case ph:case fh:return{byteLength:2,components:4};case jr:case dh:case Cn:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case Us:case mh:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case Kt:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function U0(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function A1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var tt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Gi={basic:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Ln([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Ln([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Ln([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Ln([Ae.lights,Ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Gi.physical={uniforms:Ln([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var bh={r:0,b:0,g:0},Ea=new on,E1=new Ee;function C1(n,e,t,i,r,a,s){let o=new Ne(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function m(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function v(p,g){p.getRGB(bh,Yd(n)),i.buffers.color.setClear(bh.r,bh.g,bh.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let g=!1,y=m(p);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(p,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Qo)?(c===void 0&&(c=new Ge(new pr(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Aa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ea.copy(g.backgroundRotation),Ea.x*=-1,Ea.y*=-1,Ea.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ea.y*=-1,Ea.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(Ea)),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==Tt,u===y&&d===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ge(new Ft(2,2),new Gt({name:"BackgroundMaterial",uniforms:Aa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function R1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let E=0;E<t;E++)y[E]=0,x[E]=0,M[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,E=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),E[g]!==y&&(n.vertexAttribDivisor(g,y),E[g]=y)}function f(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,E,w,A){A===!0?n.vertexAttribIPointer(g,y,x,E,w):n.vertexAttribPointer(g,y,x,M,E,w)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,E){let w=!1,A=(function(b,U,z){let k=z.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let ne=j[U.id];ne===void 0&&(ne={},j[U.id]=ne);let K=ne[k];return K===void 0&&(K=c(n.createVertexArray()),ne[k]=K),K})(M,x,y);a!==A&&(a=A,o(a.object)),w=(function(b,U,z,k){let j=a.attributes,ne=U.attributes,K=0,te=z.getAttributes();for(let ae in te)if(te[ae].location>=0){let ee=j[ae],q=ne[ae];if(q===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),ee===void 0||ee.attribute!==q||q&&ee.data!==q.data)return!0;K++}return a.attributesNum!==K||a.index!==k})(g,M,x,E),w&&(function(b,U,z,k){let j={},ne=U.attributes,K=0,te=z.getAttributes();for(let ae in te)if(te[ae].location>=0){let ee=ne[ae];ee===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));let q={};q.attribute=ee,ee&&ee.data&&(q.data=ee.data),j[ae]=q,K++}a.attributes=j,a.attributesNum=K,a.index=k})(g,M,x,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(b,U,z,k){h();let j=k.attributes,ne=z.getAttributes(),K=U.defaultAttributeValues;for(let te in ne){let ae=ne[te];if(ae.location>=0){let ee=j[te];if(ee===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let q=ee.normalized,W=ee.itemSize,$=e.get(ee);if($===void 0)continue;let X=$.buffer,Z=$.type,Q=$.bytesPerElement,pe=Z===n.INT||Z===n.UNSIGNED_INT||ee.gpuType===dh;if(ee.isInterleavedBufferAttribute){let oe=ee.data,S=oe.stride,T=ee.offset;if(oe.isInstancedInterleavedBuffer){for(let N=0;N<ae.locationSize;N++)d(ae.location+N,oe.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let N=0;N<ae.locationSize;N++)u(ae.location+N);n.bindBuffer(n.ARRAY_BUFFER,X);for(let N=0;N<ae.locationSize;N++)m(ae.location+N,W/ae.locationSize,Z,q,S*Q,(T+W/ae.locationSize*N)*Q,pe)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<ae.locationSize;oe++)d(ae.location+oe,ee.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<ae.locationSize;oe++)u(ae.location+oe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let oe=0;oe<ae.locationSize;oe++)m(ae.location+oe,W/ae.locationSize,Z,q,W*Q,W/ae.locationSize*oe*Q,pe)}}else if(K!==void 0){let q=K[te];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(ae.location,q);break;case 3:n.vertexAttrib3fv(ae.location,q);break;case 4:n.vertexAttrib4fv(ae.location,q);break;default:n.vertexAttrib1fv(ae.location,q)}}}}f()})(g,y,x,M),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let E in M)l(M[E].object),delete M[E];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let E in M)l(M[E].object),delete M[E];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let E in M)l(M[E].object),delete M[E];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function L1(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function P1(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===Kt||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ai&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Cn&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function I1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new zi,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,d,f){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,f!==!0||v===null){let p=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=p.clippingState||null;l.value=x,x=c(f,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function D1(n){let e=new WeakMap;function t(r,a){return a===ch?r.mapping=Sa:a===hh&&(r.mapping=wa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===ch||a===hh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Ss(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var u0=[.125,.215,.35,.446,.526,.582],tl=20,Jd=new $o,d0=new Ne,Qd=null,ep=0,tp=0,np=!1,Ra=(1+Math.sqrt(5))/2,Fs=1/Ra,p0=[new D(-Ra,Fs,0),new D(Ra,Fs,0),new D(-Fs,0,Ra),new D(Fs,0,Ra),new D(0,Ra,-Fs),new D(0,Ra,Fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],La=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Qd=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,ep,tp),this._renderer.xr.enabled=np,e.scissorTest=!1,Sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sa||e.mapping===wa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Rn,format:Kt,colorSpace:ga,depthBuffer:!1},r=f0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=f0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+u0.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let m=1/f;d>s-4?m=u0[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(f-2),p=-v,g=1+v,y=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,E=3,w=2,A=1,b=new Float32Array(E*M*x),U=new Float32Array(w*M*x),z=new Float32Array(A*M*x);for(let j=0;j<x;j++){let ne=j%3*2/3-1,K=j>2?0:-1,te=[ne,K,0,ne+2/3,K,0,ne+2/3,K+1,0,ne,K,0,ne+2/3,K+1,0,ne,K+1,0];b.set(te,E*M*j),U.set(y,w*M*j);let ae=[j,j,j,j,j,j];z.set(ae,A*M*j)}let k=new it;k.setAttribute("position",new qe(b,E)),k.setAttribute("uv",new qe(U,w)),k.setAttribute("faceIndex",new qe(z,A)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(tl),h=new D(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:tl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:dp(),fragmentShader:`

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
		`,blending:Xr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Jd)}_sceneToCubeUV(e,t,i,r){let a=new an(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(d0),l.toneMapping=vr,l.autoClear=!1;let u=new Hn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),d=new Ge(new pr,u),f=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,f=!0):(u.color.copy(d0),f=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):p===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;Sh(r,p*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Sa||e.mapping===wa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m0());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ge(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Sh(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Jd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=p0[(r-a-1)%p0.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ge(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/f,v=isFinite(a)?1+Math.floor(3*m):tl;v>tl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],g=0;for(let M=0;M<tl;++M){let E=M/m,w=Math.exp(-E*E/2);p.push(w),M===0?g+=w:M<v&&(g+=2*w)}for(let M=0;M<p.length;M++)p[M]=p[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-i;let x=this._sizeLods[r];Sh(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Jd)}};function f0(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function m0(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dp(),fragmentShader:`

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
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function g0(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function dp(){return`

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
	`}function U1(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===ch||a===hh,o=a===Sa||a===wa;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new La(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new La(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function N1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ta("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function F1(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let p=0,g=v.length;p<g;p+=3){let y=v[p+0],x=v[p+1],M=v[p+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let p=0,g=v.length/3-1;p<g;p+=3){let y=p+0,x=p+1,M=p+2;c.push(y,x,x,M,M,y)}}}let f=new(jd(c)?Io:Po)(c,1);f.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function z1(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function B1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function O1(n,e,t){let i=new WeakMap,r=new et;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let b=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),f===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*M*4*h),w=new kr(E,x,M,h);w.type=Cn,w.needsUpdate=!0;let A=4*y;for(let U=0;U<h;U++){let z=v[U],k=p[U],j=g[U],ne=x*M*4*U;for(let K=0;K<z.count;K++){let te=K*A;d===!0&&(r.fromBufferAttribute(z,K),E[ne+te+0]=r.x,E[ne+te+1]=r.y,E[ne+te+2]=r.z,E[ne+te+3]=0),f===!0&&(r.fromBufferAttribute(k,K),E[ne+te+4]=r.x,E[ne+te+5]=r.y,E[ne+te+6]=r.z,E[ne+te+7]=0),m===!0&&(r.fromBufferAttribute(j,K),E[ne+te+8]=r.x,E[ne+te+9]=r.y,E[ne+te+10]=r.z,E[ne+te+11]=j.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new ve(x,M)},i.set(s,u),s.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function k1(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var N0=new Vt,v0=new Fo(1,1),F0=new kr,z0=new Ms,B0=new Do,y0=[],x0=[],_0=new Float32Array(16),M0=new Float32Array(9),b0=new Float32Array(4);function Bs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=y0[r];if(a===void 0&&(a=new Float32Array(r),y0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function V1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),cn(t,i)}}function X1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;M0.set(i),n.uniformMatrix3fv(this.addr,!1,M0),cn(t,i)}}function j1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),cn(t,i)}}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function J1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(v0.compareFunction=qd,a=v0):a=N0,t.setTexture2D(e||a,r)}function iy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||z0,r)}function ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||B0,r)}function ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||F0,r)}function sy(n,e){n.uniform1fv(this.addr,e)}function oy(n,e){let t=Bs(e,this.size,2);n.uniform2fv(this.addr,t)}function ly(n,e){let t=Bs(e,this.size,3);n.uniform3fv(this.addr,t)}function cy(n,e){let t=Bs(e,this.size,4);n.uniform4fv(this.addr,t)}function hy(n,e){let t=Bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uy(n,e){let t=Bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dy(n,e){let t=Bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function py(n,e){n.uniform1iv(this.addr,e)}function fy(n,e){n.uniform2iv(this.addr,e)}function my(n,e){n.uniform3iv(this.addr,e)}function gy(n,e){n.uniform4iv(this.addr,e)}function vy(n,e){n.uniform1uiv(this.addr,e)}function yy(n,e){n.uniform2uiv(this.addr,e)}function xy(n,e){n.uniform3uiv(this.addr,e)}function _y(n,e){n.uniform4uiv(this.addr,e)}function My(n,e,t){let i=this.cache,r=e.length,a=Ah(t,r);ln(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||N0,a[s])}function by(n,e,t){let i=this.cache,r=e.length,a=Ah(t,r);ln(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||z0,a[s])}function Sy(n,e,t){let i=this.cache,r=e.length,a=Ah(t,r);ln(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||B0,a[s])}function wy(n,e,t){let i=this.cache,r=e.length,a=Ah(t,r);ln(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||F0,a[s])}var rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return V1;case 35664:return G1;case 35665:return H1;case 35666:return W1;case 35674:return q1;case 35675:return X1;case 35676:return j1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}})(t.type)}},ap=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return sy;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return fy;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return yy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}})(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function S0(n,e){n.seq.push(e),n.map[e.id]=e}function Ty(n,e,t){let i=n.name,r=i.length;for(ip.lastIndex=0;;){let a=ip.exec(i),s=ip.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){S0(t,c===void 0?new rp(o,n,e):new ap(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new sp(o),S0(t,h)),t=h}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Ty(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function w0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ay=0,T0=new Be;function A0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let m=f+1;h.push(`${m===l?">":" "} ${m}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Ey(n,e){let t=(function(i){gt._getMatrix(T0,gt.workingColorSpace,i);let r=`mat3( ${T0.elements.map((a=>a.toFixed(4)))} )`;switch(gt.getTransfer(i)){case Eo:return[r,"LinearTransferOETF"];case Tt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cy(n,e){let t;switch(e){case Im:t="Linear";break;case Dm:t="Reinhard";break;case Um:t="Cineon";break;case lh:t="ACESFilmic";break;case Fm:t="AgX";break;case zm:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wh=new D;function Ry(){return gt.getLuminanceCoefficients(wh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wh.x.toFixed(4)}, ${wh.y.toFixed(4)}, ${wh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nl(n){return n!==""}function E0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function C0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(Ly,Iy)}var Py=new Map;function Iy(n,e){let t=tt[e];if(t===void 0){let i=Py.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return op(t)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(n){return n.replace(Dy,Uy)}function Uy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function L0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ny(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(k){let j="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===cd?j="SHADOWMAP_TYPE_PCF":k.shadowMapType===Kc?j="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Vi&&(j="SHADOWMAP_TYPE_VSM"),j})(t),c=(function(k){let j="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Sa:case wa:j="ENVMAP_TYPE_CUBE";break;case Qo:j="ENVMAP_TYPE_CUBE_UV"}return j})(t),h=(function(k){let j="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===wa&&(j="ENVMAP_MODE_REFRACTION"),j})(t),u=(function(k){let j="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case Rm:j="ENVMAP_BLENDING_MULTIPLY";break;case Lm:j="ENVMAP_BLENDING_MIX";break;case Pm:j="ENVMAP_BLENDING_ADD"}return j})(t),d=(function(k){let j=k.envMapCubeUVHeight;if(j===null)return null;let ne=Math.log2(j)-2,K=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,ne),112)),texelHeight:K,maxMip:ne}})(t),f=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)})(t),m=(function(k){let j=[];for(let ne in k){let K=k[ne];K!==!1&&j.push("#define "+ne+" "+K)}return j.join(`
`)})(a),v=r.createProgram(),p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nl).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nl).join(`
`),g.length>0&&(g+=`
`)):(p=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),g=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vr?"#define TONE_MAPPING":"",t.toneMapping!==vr?tt.tonemapping_pars_fragment:"",t.toneMapping!==vr?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),s=op(s),s=E0(s,t),s=C0(s,t),o=op(o),o=E0(o,t),o=C0(o,t),s=R0(s),o=R0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+p+s,M=y+g+o,E=w0(r,r.VERTEX_SHADER,x),w=w0(r,r.FRAGMENT_SHADER,M);function A(k){if(n.debug.checkShaderErrors){let j=r.getProgramInfoLog(v).trim(),ne=r.getShaderInfoLog(E).trim(),K=r.getShaderInfoLog(w).trim(),te=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,w);else{let ee=A0(r,E,"vertex"),q=A0(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+ee+`
`+q)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):ne!==""&&K!==""||(ae=!1);ae&&(k.diagnostics={runnable:te,programLog:j,vertexShader:{log:ne,prefix:p},fragmentShader:{log:K,prefix:g}})}r.deleteShader(E),r.deleteShader(w),b=new zs(r,v),U=(function(j,ne){let K={},te=j.getProgramParameter(ne,j.ACTIVE_ATTRIBUTES);for(let ae=0;ae<te;ae++){let ee=j.getActiveAttrib(ne,ae),q=ee.name,W=1;ee.type===j.FLOAT_MAT2&&(W=2),ee.type===j.FLOAT_MAT3&&(W=3),ee.type===j.FLOAT_MAT4&&(W=4),K[q]={type:ee.type,location:j.getAttribLocation(ne,q),locationSize:W}}return K})(r,v)}let b,U;r.attachShader(v,E),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return b===void 0&&A(this),b},this.getAttributes=function(){return U===void 0&&A(this),U};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ay++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var Fy=0,lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cp(e),t.set(e,i)),i}},cp=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function zy(n,e,t,i,r,a,s){let o=new Lo,l=new lp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,y,x,M){let E=x.fog,w=M.geometry,A=p.isMeshStandardMaterial?x.environment:null,b=(p.isMeshStandardMaterial?t:e).get(p.envMap||A),U=b&&b.mapping===Qo?b.image.height:null,z=m[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let k=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,j=k!==void 0?k.length:0,ne,K,te,ae,ee=0;if(w.morphAttributes.position!==void 0&&(ee=1),w.morphAttributes.normal!==void 0&&(ee=2),w.morphAttributes.color!==void 0&&(ee=3),z){let ot=Gi[z];ne=ot.vertexShader,K=ot.fragmentShader}else ne=p.vertexShader,K=p.fragmentShader,l.update(p),te=l.getVertexShaderID(p),ae=l.getFragmentShaderID(p);let q=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),$=M.isInstancedMesh===!0,X=M.isBatchedMesh===!0,Z=!!p.map,Q=!!p.matcap,pe=!!b,oe=!!p.aoMap,S=!!p.lightMap,T=!!p.bumpMap,N=!!p.normalMap,B=!!p.displacementMap,P=!!p.emissiveMap,O=!!p.metalnessMap,C=!!p.roughnessMap,I=p.anisotropy>0,_=p.clearcoat>0,R=p.dispersion>0,L=p.iridescence>0,H=p.sheen>0,V=p.transmission>0,G=I&&!!p.anisotropyMap,le=_&&!!p.clearcoatMap,ue=_&&!!p.clearcoatNormalMap,ge=_&&!!p.clearcoatRoughnessMap,he=L&&!!p.iridescenceMap,Te=L&&!!p.iridescenceThicknessMap,be=H&&!!p.sheenColorMap,xe=H&&!!p.sheenRoughnessMap,Pe=!!p.specularMap,J=!!p.specularColorMap,ce=!!p.specularIntensityMap,ie=V&&!!p.transmissionMap,re=V&&!!p.thicknessMap,me=!!p.gradientMap,Se=!!p.alphaMap,we=p.alphaTest>0,Ie=!!p.alphaHash,Je=!!p.extensions,He=vr;p.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(He=n.toneMapping));let Y={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:ne,fragmentShader:K,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:X,batchingColor:X&&M._colorsTexture!==null,instancing:$,instancingColor:$&&M.instanceColor!==null,instancingMorph:$&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ga,alphaToCoverage:!!p.alphaToCoverage,map:Z,matcap:Q,envMap:pe,envMapMode:pe&&b.mapping,envMapCubeUVHeight:U,aoMap:oe,lightMap:S,bumpMap:T,normalMap:N,displacementMap:d&&B,emissiveMap:P,normalMapObjectSpace:N&&p.normalMapType===Ym,normalMapTangentSpace:N&&p.normalMapType===jm,metalnessMap:O,roughnessMap:C,anisotropy:I,anisotropyMap:G,clearcoat:_,clearcoatMap:le,clearcoatNormalMap:ue,clearcoatRoughnessMap:ge,dispersion:R,iridescence:L,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:H,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Pe,specularColorMap:J,specularIntensityMap:ce,transmission:V,transmissionMap:ie,thicknessMap:re,gradientMap:me,opaque:p.transparent===!1&&p.blending===Zo&&p.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:Ie,combine:p.combine,mapUv:Z&&v(p.map.channel),aoMapUv:oe&&v(p.aoMap.channel),lightMapUv:S&&v(p.lightMap.channel),bumpMapUv:T&&v(p.bumpMap.channel),normalMapUv:N&&v(p.normalMap.channel),displacementMapUv:B&&v(p.displacementMap.channel),emissiveMapUv:P&&v(p.emissiveMap.channel),metalnessMapUv:O&&v(p.metalnessMap.channel),roughnessMapUv:C&&v(p.roughnessMap.channel),anisotropyMapUv:G&&v(p.anisotropyMap.channel),clearcoatMapUv:le&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(p.sheenRoughnessMap.channel),specularMapUv:Pe&&v(p.specularMap.channel),specularColorMapUv:J&&v(p.specularColorMap.channel),specularIntensityMapUv:ce&&v(p.specularIntensityMap.channel),transmissionMapUv:ie&&v(p.transmissionMap.channel),thicknessMapUv:re&&v(p.thicknessMap.channel),alphaMapUv:Se&&v(p.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(N||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!w.attributes.uv&&(Z||Se),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:W,skinning:M.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ee,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Z&&p.map.isVideoTexture===!0&&gt.getTransfer(p.map.colorSpace)===Tt,decodeVideoTextureEmissive:P&&p.emissiveMap.isVideoTexture===!0&&gt.getTransfer(p.emissiveMap.colorSpace)===Tt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Et,flipSided:p.side===Bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Je&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&p.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Y.vertexUv1s=c.has(1),Y.vertexUv2s=c.has(2),Y.vertexUv3s=c.has(3),c.clear(),Y},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)g.push(y),g.push(p.defines[y]);return p.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,p),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=m[p.type],y;if(g){let x=Gi[g];y=o0.clone(x.uniforms)}else y=p.uniforms;return y},acquireProgram:function(p,g){let y;for(let x=0,M=h.length;x<M;x++){let E=h[x];if(E.cacheKey===g){y=E,++y.usedTimes;break}}return y===void 0&&(y=new Ny(n,g,p,a),h.push(y)),y},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function By(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Oy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function P0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I0(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Oy),i.length>1&&i.sort(o||P0),r.length>1&&r.sort(o||P0)}}}function ky(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new I0,n.set(e,[r])):t>=i.length?(r=new I0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var Gy=0;function Hy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wy(n){let e=new Vy,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Ee,s=new Ee;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,d=0,f=0,m=0,v=0,p=0,g=0,y=0,x=0,M=0,E=0;o.sort(Hy);for(let A=0,b=o.length;A<b;A++){let U=o[A],z=U.color,k=U.intensity,j=U.distance,ne=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=z.r*k,c+=z.g*k,h+=z.b*k;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],k);E++}else if(U.isDirectionalLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let te=U.shadow,ae=t.get(U);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,i.directionalShadow[u]=ae,i.directionalShadowMap[u]=ne,i.directionalShadowMatrix[u]=U.shadow.matrix,p++}i.directional[u]=K,u++}else if(U.isSpotLight){let K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(z).multiplyScalar(k),K.distance=j,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[f]=K;let te=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,te.updateMatrices(U),U.castShadow&&M++),i.spotLightMatrix[f]=te.matrix,U.castShadow){let ae=t.get(U);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,i.spotShadow[f]=ae,i.spotShadowMap[f]=ne,y++}f++}else if(U.isRectAreaLight){let K=e.get(U);K.color.copy(z).multiplyScalar(k),K.halfWidth.set(.5*U.width,0,0),K.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=K,m++}else if(U.isPointLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let te=U.shadow,ae=t.get(U);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,ae.shadowCameraNear=te.camera.near,ae.shadowCameraFar=te.camera.far,i.pointShadow[d]=ae,i.pointShadowMap[d]=ne,i.pointShadowMatrix[d]=U.shadow.matrix,g++}i.point[d]=K,d++}else if(U.isHemisphereLight){let K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(k),K.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[v]=K,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let w=i.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===f&&w.rectAreaLength===m&&w.hemiLength===v&&w.numDirectionalShadows===p&&w.numPointShadows===g&&w.numSpotShadows===y&&w.numSpotMaps===x&&w.numLightProbes===E||(i.directional.length=u,i.spot.length=f,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,w.directionalLength=u,w.pointLength=d,w.spotLength=f,w.rectAreaLength=m,w.hemiLength=v,w.numDirectionalShadows=p,w.numPointShadows=g,w.numSpotShadows=y,w.numSpotMaps=x,w.numLightProbes=E,i.version=Gy++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,m=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),f++}}},state:i}}function D0(n){let e=new Wy(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function qy(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new D0(n),e.set(t,[a])):i>=r.length?(a=new D0(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function Xy(n,e,t){let i=new mr,r=new ve,a=new ve,s=new et,o=new Oc({depthPacking:Xm}),l=new kc,c={},h=t.maxTextureSize,u={[Ls]:Bn,[Bn]:Ls,[Et]:Et},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new it;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let g=this.type;function y(w,A){let b=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,b,f,v,null)}function x(w,A,b,U){let z=null,k=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)z=k;else if(z=b.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let j=z.uuid,ne=A.uuid,K=c[j];K===void 0&&(K={},c[j]=K);let te=K[ne];te===void 0&&(te=z.clone(),K[ne]=te,A.addEventListener("dispose",E)),z=te}return z.visible=A.visible,z.wireframe=A.wireframe,z.side=U===Vi?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(n.properties.get(z).light=b),z}function M(w,A,b,U,z){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Vi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let j=e.update(w),ne=w.material;if(Array.isArray(ne)){let K=j.groups;for(let te=0,ae=K.length;te<ae;te++){let ee=K[te],q=ne[ee.materialIndex];if(q&&q.visible){let W=x(w,q,U,z);w.onBeforeShadow(n,w,A,b,j,W,ee),n.renderBufferDirect(b,null,j,W,w,ee),w.onAfterShadow(n,w,A,b,j,W,ee)}}}else if(ne.visible){let K=x(w,ne,U,z);w.onBeforeShadow(n,w,A,b,j,K,null),n.renderBufferDirect(b,null,j,K,w,null),w.onAfterShadow(n,w,A,b,j,K,null)}}let k=w.children;for(let j=0,ne=k.length;j<ne;j++)M(k[j],A,b,U,z)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let b=c[A],U=w.target.uuid;U in b&&(b[U].dispose(),delete b[U])}}this.render=function(w,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let U=n.getRenderTarget(),z=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),j=n.state;j.setBlending(Xr),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let ne=g!==Vi&&this.type===Vi,K=g===Vi&&this.type!==Vi;for(let te=0,ae=w.length;te<ae;te++){let ee=w[te],q=ee.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let W=q.getFrameExtents();if(r.multiply(W),a.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/W.x),r.x=a.x*W.x,q.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/W.y),r.y=a.y*W.y,q.mapSize.y=a.y)),q.map===null||ne===!0||K===!0){let X=this.type!==Vi?{minFilter:li,magFilter:li}:{};q.map!==null&&q.map.dispose(),q.map=new Fn(r.x,r.y,X),q.map.texture.name=ee.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let $=q.getViewportCount();for(let X=0;X<$;X++){let Z=q.getViewport(X);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),j.viewport(s),q.updateMatrices(ee,X),i=q.getFrustum(),M(A,b,q.camera,ee,this.type)}q.isPointLightShadow!==!0&&this.type===Vi&&y(q,b),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(U,z,k)}}var jy={[th]:nh,[ih]:sh,[rh]:oh,[Jo]:ah,[nh]:th,[sh]:ih,[oh]:rh,[ah]:Jo};function Yy(n,e){let t=new function(){let C=!1,I=new et,_=null,R=new et(0,0,0,0);return{setMask:function(L){_===L||C||(n.colorMask(L,L,L,L),_=L)},setLocked:function(L){C=L},setClear:function(L,H,V,G,le){le===!0&&(L*=G,H*=G,V*=G),I.set(L,H,V,G),R.equals(I)===!1&&(n.clearColor(L,H,V,G),R.copy(I))},reset:function(){C=!1,_=null,R.set(-1,0,0,0)}}},i=new function(){let C=!1,I=!1,_=null,R=null,L=null;return{setReversed:function(H){if(I!==H){let V=e.get("EXT_clip_control");I?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let G=L;L=null,this.setClear(G)}I=H},getReversed:function(){return I},setTest:function(H){H?pe(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(H){_===H||C||(n.depthMask(H),_=H)},setFunc:function(H){if(I&&(H=jy[H]),R!==H){switch(H){case th:n.depthFunc(n.NEVER);break;case nh:n.depthFunc(n.ALWAYS);break;case ih:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case rh:n.depthFunc(n.EQUAL);break;case ah:n.depthFunc(n.GEQUAL);break;case sh:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}R=H}},setLocked:function(H){C=H},setClear:function(H){L!==H&&(I&&(H=1-H),n.clearDepth(H),L=H)},reset:function(){C=!1,_=null,R=null,L=null,I=!1}}},r=new function(){let C=!1,I=null,_=null,R=null,L=null,H=null,V=null,G=null,le=null;return{setTest:function(ue){C||(ue?pe(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(ue){I===ue||C||(n.stencilMask(ue),I=ue)},setFunc:function(ue,ge,he){_===ue&&R===ge&&L===he||(n.stencilFunc(ue,ge,he),_=ue,R=ge,L=he)},setOp:function(ue,ge,he){H===ue&&V===ge&&G===he||(n.stencilOp(ue,ge,he),H=ue,V=ge,G=he)},setLocked:function(ue){C=ue},setClear:function(ue){le!==ue&&(n.clearStencil(ue),le=ue)},reset:function(){C=!1,I=null,_=null,R=null,L=null,H=null,V=null,G=null,le=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Ne(0,0,0),E=0,w=!1,A=null,b=null,U=null,z=null,k=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,K=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(te)[1]),ne=K>=1):te.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ne=K>=2);let ae=null,ee={},q=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),$=new et().fromArray(q),X=new et().fromArray(W);function Z(C,I,_,R){let L=new Uint8Array(4),H=n.createTexture();n.bindTexture(C,H),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<_;V++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,R,0,n.RGBA,n.UNSIGNED_BYTE,L):n.texImage2D(I+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,L);return H}let Q={};function pe(C){o[C]!==!0&&(n.enable(C),o[C]=!0)}function oe(C){o[C]!==!1&&(n.disable(C),o[C]=!1)}Q[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),pe(n.DEPTH_TEST),i.setFunc(Jo),B(!1),P(ld),pe(n.CULL_FACE),N(Xr);let S={[Ps]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[fm]:n.FUNC_REVERSE_SUBTRACT};S[mm]=n.MIN,S[gm]=n.MAX;let T={[Qc]:n.ZERO,[vm]:n.ONE,[ym]:n.SRC_COLOR,[eh]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[_m]:n.DST_ALPHA,[xm]:n.ONE_MINUS_SRC_COLOR,[Ko]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Am]:n.ONE_MINUS_CONSTANT_COLOR,[Em]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function N(C,I,_,R,L,H,V,G,le,ue){if(C!==Xr){if(d===!1&&(pe(n.BLEND),d=!0),C===Jc)L=L||I,H=H||_,V=V||R,I===m&&L===g||(n.blendEquationSeparate(S[I],S[L]),m=I,g=L),_===v&&R===p&&H===y&&V===x||(n.blendFuncSeparate(T[_],T[R],T[H],T[V]),v=_,p=R,y=H,x=V),G.equals(M)!==!1&&le===E||(n.blendColor(G.r,G.g,G.b,le),M.copy(G),E=le),f=C,w=!1;else if(C!==f||ue!==w){if(m===Ps&&g===Ps||(n.blendEquation(n.FUNC_ADD),m=Ps,g=Ps),ue)switch(C){case Zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hd:n.blendFunc(n.ONE,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}v=null,p=null,y=null,x=null,M.set(0,0,0),E=0,f=C,w=ue}}else d===!0&&(oe(n.BLEND),d=!1)}function B(C){A!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),A=C)}function P(C){C!==um?(pe(n.CULL_FACE),C!==b&&(C===ld?n.cullFace(n.BACK):C===dm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),b=C}function O(C,I,_){C?(pe(n.POLYGON_OFFSET_FILL),z===I&&k===_||(n.polygonOffset(I,_),z=I,k=_)):oe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:pe,disable:oe,bindFramebuffer:function(C,I){return l[C]!==I&&(n.bindFramebuffer(C,I),l[C]=I,C===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=I),C===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(C,I){let _=h,R=!1;if(C){_=c.get(I),_===void 0&&(_=[],c.set(I,_));let L=C.textures;if(_.length!==L.length||_[0]!==n.COLOR_ATTACHMENT0){for(let H=0,V=L.length;H<V;H++)_[H]=n.COLOR_ATTACHMENT0+H;_.length=L.length,R=!0}}else _[0]!==n.BACK&&(_[0]=n.BACK,R=!0);R&&n.drawBuffers(_)},useProgram:function(C){return u!==C&&(n.useProgram(C),u=C,!0)},setBlending:N,setMaterial:function(C,I){C.side===Et?oe(n.CULL_FACE):pe(n.CULL_FACE);let _=C.side===Bn;I&&(_=!_),B(_),C.blending===Zo&&C.transparent===!1?N(Xr):N(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),i.setFunc(C.depthFunc),i.setTest(C.depthTest),i.setMask(C.depthWrite),t.setMask(C.colorWrite);let R=C.stencilWrite;r.setTest(R),R&&(r.setMask(C.stencilWriteMask),r.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),r.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),O(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:P,setLineWidth:function(C){C!==U&&(ne&&n.lineWidth(C),U=C)},setPolygonOffset:O,setScissorTest:function(C){C?pe(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=n.TEXTURE0+j-1),ae!==C&&(n.activeTexture(C),ae=C)},bindTexture:function(C,I,_){_===void 0&&(_=ae===null?n.TEXTURE0+j-1:ae);let R=ee[_];R===void 0&&(R={type:void 0,texture:void 0},ee[_]=R),R.type===C&&R.texture===I||(ae!==_&&(n.activeTexture(_),ae=_),n.bindTexture(C,I||Q[C]),R.type=C,R.texture=I)},unbindTexture:function(){let C=ee[ae];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,I){let _=s.get(I);_===void 0&&(_=new WeakMap,s.set(I,_));let R=_.get(C);R===void 0&&(R=n.getUniformBlockIndex(I,C.name),_.set(C,R))},uniformBlockBinding:function(C,I){let _=s.get(I).get(C);a.get(I)!==_&&(n.uniformBlockBinding(I,_,C.__bindingPointIndex),a.set(I,_))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){$.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),$.copy(C))},viewport:function(C){X.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),X.copy(C))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ae=null,ee={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Ne(0,0,0),E=0,w=!1,A=null,b=null,U=null,z=null,k=null,$.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function $y(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,T){return f?new OffscreenCanvas(S,T):_s("canvas")}function v(S,T,N){let B=1,P=oe(S);if((P.width>N||P.height>N)&&(B=N/Math.max(P.width,P.height)),B<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let O=Math.floor(B*P.width),C=Math.floor(B*P.height);u===void 0&&(u=m(O,C));let I=T?m(O,C):u;return I.width=O,I.height=C,I.getContext("2d").drawImage(S,0,0,O,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+O+"x"+C+")."),I}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),S}return S}function p(S){return S.generateMipmaps}function g(S){n.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(S,T,N,B,P=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let O=T;if(T===n.RED&&(N===n.FLOAT&&(O=n.R32F),N===n.HALF_FLOAT&&(O=n.R16F),N===n.UNSIGNED_BYTE&&(O=n.R8)),T===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.R8UI),N===n.UNSIGNED_SHORT&&(O=n.R16UI),N===n.UNSIGNED_INT&&(O=n.R32UI),N===n.BYTE&&(O=n.R8I),N===n.SHORT&&(O=n.R16I),N===n.INT&&(O=n.R32I)),T===n.RG&&(N===n.FLOAT&&(O=n.RG32F),N===n.HALF_FLOAT&&(O=n.RG16F),N===n.UNSIGNED_BYTE&&(O=n.RG8)),T===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RG8UI),N===n.UNSIGNED_SHORT&&(O=n.RG16UI),N===n.UNSIGNED_INT&&(O=n.RG32UI),N===n.BYTE&&(O=n.RG8I),N===n.SHORT&&(O=n.RG16I),N===n.INT&&(O=n.RG32I)),T===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RGB8UI),N===n.UNSIGNED_SHORT&&(O=n.RGB16UI),N===n.UNSIGNED_INT&&(O=n.RGB32UI),N===n.BYTE&&(O=n.RGB8I),N===n.SHORT&&(O=n.RGB16I),N===n.INT&&(O=n.RGB32I)),T===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),N===n.UNSIGNED_INT&&(O=n.RGBA32UI),N===n.BYTE&&(O=n.RGBA8I),N===n.SHORT&&(O=n.RGBA16I),N===n.INT&&(O=n.RGBA32I)),T===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),T===n.RGBA){let C=P?Eo:gt.getTransfer(B);N===n.FLOAT&&(O=n.RGBA32F),N===n.HALF_FLOAT&&(O=n.RGBA16F),N===n.UNSIGNED_BYTE&&(O=C===Tt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_buffer_float"),O}function M(S,T){let N;return S?T===null||T===jr||T===Ds?N=n.DEPTH24_STENCIL8:T===Cn?N=n.DEPTH32F_STENCIL8:T===Is&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jr||T===Ds?N=n.DEPTH_COMPONENT24:T===Cn?N=n.DEPTH_COMPONENT32F:T===Is&&(N=n.DEPTH_COMPONENT16),N}function E(S,T){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==li&&S.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?T.mipmaps.length:1}function w(S){let T=S.target;T.removeEventListener("dispose",w),(function(N){let B=i.get(N);if(B.__webglInit===void 0)return;let P=N.source,O=d.get(P);if(O){let C=O[B.__cacheKey];C.usedTimes--,C.usedTimes===0&&b(N),Object.keys(O).length===0&&d.delete(P)}i.remove(N)})(T),T.isVideoTexture&&h.delete(T)}function A(S){let T=S.target;T.removeEventListener("dispose",A),(function(N){let B=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(B.__webglFramebuffer[O]))for(let C=0;C<B.__webglFramebuffer[O].length;C++)n.deleteFramebuffer(B.__webglFramebuffer[O][C]);else n.deleteFramebuffer(B.__webglFramebuffer[O]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[O])}else{if(Array.isArray(B.__webglFramebuffer))for(let O=0;O<B.__webglFramebuffer.length;O++)n.deleteFramebuffer(B.__webglFramebuffer[O]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let O=0;O<B.__webglColorRenderbuffer.length;O++)B.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[O]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let P=N.textures;for(let O=0,C=P.length;O<C;O++){let I=i.get(P[O]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),s.memory.textures--),i.remove(P[O])}i.remove(N)})(T)}function b(S){let T=i.get(S);n.deleteTexture(T.__webglTexture);let N=S.source;delete d.get(N)[T.__cacheKey],s.memory.textures--}let U=0;function z(S,T){let N=i.get(S);if(S.isVideoTexture&&(function(B){let P=s.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let B=S.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void ae(N,S,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+T)}let k={[xn]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},j={[li]:n.NEAREST,[Om]:n.NEAREST_MIPMAP_NEAREST,[el]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[uh]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ne={[$m]:n.NEVER,[t0]:n.ALWAYS,[Zm]:n.LESS,[qd]:n.LEQUAL,[Km]:n.EQUAL,[e0]:n.GEQUAL,[Jm]:n.GREATER,[Qm]:n.NOTEQUAL};function K(S,T){if(T.type!==Cn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==sn&&T.magFilter!==uh&&T.magFilter!==el&&T.magFilter!==Ti&&T.minFilter!==sn&&T.minFilter!==uh&&T.minFilter!==el&&T.minFilter!==Ti||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,k[T.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,k[T.wrapT]),S!==n.TEXTURE_3D&&S!==n.TEXTURE_2D_ARRAY||n.texParameteri(S,n.TEXTURE_WRAP_R,k[T.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,j[T.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===li||T.minFilter!==el&&T.minFilter!==Ti||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(S,T){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,T.addEventListener("dispose",w));let B=T.source,P=d.get(B);P===void 0&&(P={},d.set(B,P));let O=(function(C){let I=[];return I.push(C.wrapS),I.push(C.wrapT),I.push(C.wrapR||0),I.push(C.magFilter),I.push(C.minFilter),I.push(C.anisotropy),I.push(C.internalFormat),I.push(C.format),I.push(C.type),I.push(C.generateMipmaps),I.push(C.premultiplyAlpha),I.push(C.flipY),I.push(C.unpackAlignment),I.push(C.colorSpace),I.join()})(T);if(O!==S.__cacheKey){P[O]===void 0&&(P[O]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,N=!0),P[O].usedTimes++;let C=P[S.__cacheKey];C!==void 0&&(P[S.__cacheKey].usedTimes--,C.usedTimes===0&&b(T)),S.__cacheKey=O,S.__webglTexture=P[O].texture}return N}function ae(S,T,N){let B=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(B=n.TEXTURE_3D);let P=te(S,T),O=T.source;t.bindTexture(B,S.__webglTexture,n.TEXTURE0+N);let C=i.get(O);if(O.version!==C.__version||P===!0){t.activeTexture(n.TEXTURE0+N);let I=gt.getPrimaries(gt.workingColorSpace),_=T.colorSpace===yr?null:gt.getPrimaries(T.colorSpace),R=T.colorSpace===yr||I===_?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let L=v(T.image,!1,r.maxTextureSize);L=pe(T,L);let H=a.convert(T.format,T.colorSpace),V=a.convert(T.type),G,le=x(T.internalFormat,H,V,T.colorSpace,T.isVideoTexture);K(B,T);let ue=T.mipmaps,ge=T.isVideoTexture!==!0,he=C.__version===void 0||P===!0,Te=O.dataReady,be=E(T,L);if(T.isDepthTexture)le=M(T.format===ma,T.type),he&&(ge?t.texStorage2D(n.TEXTURE_2D,1,le,L.width,L.height):t.texImage2D(n.TEXTURE_2D,0,le,L.width,L.height,0,H,V,null));else if(T.isDataTexture)if(ue.length>0){ge&&he&&t.texStorage2D(n.TEXTURE_2D,be,le,ue[0].width,ue[0].height);for(let xe=0,Pe=ue.length;xe<Pe;xe++)G=ue[xe],ge?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,G.width,G.height,H,V,G.data):t.texImage2D(n.TEXTURE_2D,xe,le,G.width,G.height,0,H,V,G.data);T.generateMipmaps=!1}else ge?(he&&t.texStorage2D(n.TEXTURE_2D,be,le,L.width,L.height),Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,H,V,L.data)):t.texImage2D(n.TEXTURE_2D,0,le,L.width,L.height,0,H,V,L.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,le,ue[0].width,ue[0].height,L.depth);for(let xe=0,Pe=ue.length;xe<Pe;xe++)if(G=ue[xe],T.format!==Kt)if(H!==null)if(ge){if(Te)if(T.layerUpdates.size>0){let J=Kd(G.width,G.height,T.format,T.type);for(let ce of T.layerUpdates){let ie=G.data.subarray(ce*J/G.data.BYTES_PER_ELEMENT,(ce+1)*J/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,ce,G.width,G.height,1,H,ie)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,G.width,G.height,L.depth,H,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,le,G.width,G.height,L.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,G.width,G.height,L.depth,H,V,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,le,G.width,G.height,L.depth,0,H,V,G.data)}else{ge&&he&&t.texStorage2D(n.TEXTURE_2D,be,le,ue[0].width,ue[0].height);for(let xe=0,Pe=ue.length;xe<Pe;xe++)G=ue[xe],T.format!==Kt?H!==null?ge?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,G.width,G.height,H,G.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,le,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,G.width,G.height,H,V,G.data):t.texImage2D(n.TEXTURE_2D,xe,le,G.width,G.height,0,H,V,G.data)}else if(T.isDataArrayTexture)if(ge){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,le,L.width,L.height,L.depth),Te)if(T.layerUpdates.size>0){let xe=Kd(L.width,L.height,T.format,T.type);for(let Pe of T.layerUpdates){let J=L.data.subarray(Pe*xe/L.data.BYTES_PER_ELEMENT,(Pe+1)*xe/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,L.width,L.height,1,H,V,J)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,H,V,L.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,L.width,L.height,L.depth,0,H,V,L.data);else if(T.isData3DTexture)ge?(he&&t.texStorage3D(n.TEXTURE_3D,be,le,L.width,L.height,L.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,H,V,L.data)):t.texImage3D(n.TEXTURE_3D,0,le,L.width,L.height,L.depth,0,H,V,L.data);else if(T.isFramebufferTexture){if(he)if(ge)t.texStorage2D(n.TEXTURE_2D,be,le,L.width,L.height);else{let xe=L.width,Pe=L.height;for(let J=0;J<be;J++)t.texImage2D(n.TEXTURE_2D,J,le,xe,Pe,0,H,V,null),xe>>=1,Pe>>=1}}else if(ue.length>0){if(ge&&he){let xe=oe(ue[0]);t.texStorage2D(n.TEXTURE_2D,be,le,xe.width,xe.height)}for(let xe=0,Pe=ue.length;xe<Pe;xe++)G=ue[xe],ge?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,H,V,G):t.texImage2D(n.TEXTURE_2D,xe,le,H,V,G);T.generateMipmaps=!1}else if(ge){if(he){let xe=oe(L);t.texStorage2D(n.TEXTURE_2D,be,le,xe.width,xe.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H,V,L)}else t.texImage2D(n.TEXTURE_2D,0,le,H,V,L);p(T)&&g(B),C.__version=O.version,T.onUpdate&&T.onUpdate(T)}S.__version=T.version}function ee(S,T,N,B,P,O){let C=a.convert(N.format,N.colorSpace),I=a.convert(N.type),_=x(N.internalFormat,C,I,N.colorSpace),R=i.get(T),L=i.get(N);if(L.__renderTarget=T,!R.__hasExternalTextures){let H=Math.max(1,T.width>>O),V=Math.max(1,T.height>>O);P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?t.texImage3D(P,O,_,H,V,T.depth,0,C,I,null):t.texImage2D(P,O,_,H,V,0,C,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,P,L.__webglTexture,0,Z(T)):(P===n.TEXTURE_2D||P>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,P,L.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function q(S,T,N){if(n.bindRenderbuffer(n.RENDERBUFFER,S),T.depthBuffer){let B=T.depthTexture,P=B&&B.isDepthTexture?B.type:null,O=M(T.stencilBuffer,P),C=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=Z(T);Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,O,T.width,T.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,O,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,O,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,C,n.RENDERBUFFER,S)}else{let B=T.textures;for(let P=0;P<B.length;P++){let O=B[P],C=a.convert(O.format,O.colorSpace),I=a.convert(O.type),_=x(O.internalFormat,C,I,O.colorSpace),R=Z(T);N&&Q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,R,_,T.width,T.height):Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,R,_,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(S){let T=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==S.depthTexture){let B=S.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),B){let P=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,B.removeEventListener("dispose",P)};B.addEventListener("dispose",P),T.__depthDisposeCallback=P}T.__boundDepthTexture=B}if(S.depthTexture&&!T.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(P.depthTexture);O.__renderTarget=P,O.__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),z(P.depthTexture,0);let C=O.__webglTexture,I=Z(P);if(P.depthTexture.format===ys)Q(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,C,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,C,0);else{if(P.depthTexture.format!==ma)throw new Error("Unknown depthTexture format");Q(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,C,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,C,0)}})(T.__webglFramebuffer,S)}else if(N){T.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[B]),T.__webglDepthbuffer[B]===void 0)T.__webglDepthbuffer[B]=n.createRenderbuffer(),q(T.__webglDepthbuffer[B],S,!1);else{let P=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=T.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),q(T.__webglDepthbuffer,S,!1);else{let B=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,P)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let $=[],X=[];function Z(S){return Math.min(r.maxSamples,S.samples)}function Q(S){let T=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(S,T){let N=S.colorSpace,B=S.format,P=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==ga&&N!==yr&&(gt.getTransfer(N)===Tt?B===Kt&&P===Ai||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),T}function oe(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=U;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),U+=1,S},this.resetTextureUnits=function(){U=0},this.setTexture2D=z,this.setTexture2DArray=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?ae(N,S,T):t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?ae(N,S,T):t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?(function(B,P,O){if(P.image.length!==6)return;let C=te(B,P),I=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+O);let _=i.get(I);if(I.version!==_.__version||C===!0){t.activeTexture(n.TEXTURE0+O);let R=gt.getPrimaries(gt.workingColorSpace),L=P.colorSpace===yr?null:gt.getPrimaries(P.colorSpace),H=P.colorSpace===yr||R===L?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let V=P.isCompressedTexture||P.image[0].isCompressedTexture,G=P.image[0]&&P.image[0].isDataTexture,le=[];for(let ie=0;ie<6;ie++)le[ie]=V||G?G?P.image[ie].image:P.image[ie]:v(P.image[ie],!0,r.maxCubemapSize),le[ie]=pe(P,le[ie]);let ue=le[0],ge=a.convert(P.format,P.colorSpace),he=a.convert(P.type),Te=x(P.internalFormat,ge,he,P.colorSpace),be=P.isVideoTexture!==!0,xe=_.__version===void 0||C===!0,Pe=I.dataReady,J,ce=E(P,ue);if(K(n.TEXTURE_CUBE_MAP,P),V){be&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Te,ue.width,ue.height);for(let ie=0;ie<6;ie++){J=le[ie].mipmaps;for(let re=0;re<J.length;re++){let me=J[re];P.format!==Kt?ge!==null?be?Pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re,0,0,me.width,me.height,ge,he,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re,Te,me.width,me.height,0,ge,he,me.data)}}}else{if(J=P.mipmaps,be&&xe){J.length>0&&ce++;let ie=oe(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Te,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(G){be?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,le[ie].width,le[ie].height,ge,he,le[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Te,le[ie].width,le[ie].height,0,ge,he,le[ie].data);for(let re=0;re<J.length;re++){let me=J[re].image[ie].image;be?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re+1,0,0,me.width,me.height,ge,he,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re+1,Te,me.width,me.height,0,ge,he,me.data)}}else{be?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ge,he,le[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Te,ge,he,le[ie]);for(let re=0;re<J.length;re++){let me=J[re];be?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re+1,0,0,ge,he,me.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re+1,Te,ge,he,me.image[ie])}}}p(P)&&g(n.TEXTURE_CUBE_MAP),_.__version=I.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version})(N,S,T):t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(S,T,N){let B=i.get(S);T!==void 0&&ee(B.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&W(S)},this.setupRenderTarget=function(S){let T=S.texture,N=i.get(S),B=i.get(T);S.addEventListener("dispose",A);let P=S.textures,O=S.isWebGLCubeRenderTarget===!0,C=P.length>1;if(C||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=T.version,s.memory.textures++),O){N.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer[I]=[];for(let _=0;_<T.mipmaps.length;_++)N.__webglFramebuffer[I][_]=n.createFramebuffer()}else N.__webglFramebuffer[I]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)N.__webglFramebuffer[I]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(C)for(let I=0,_=P.length;I<_;I++){let R=i.get(P[I]);R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture(),s.memory.textures++)}if(S.samples>0&&Q(S)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let I=0;I<P.length;I++){let _=P[I];N.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[I]);let R=a.convert(_.format,_.colorSpace),L=a.convert(_.type),H=x(_.internalFormat,R,L,_.colorSpace,S.isXRRenderTarget===!0),V=Z(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,H,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,N.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),q(N.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),K(n.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let _=0;_<T.mipmaps.length;_++)ee(N.__webglFramebuffer[I][_],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,_);else ee(N.__webglFramebuffer[I],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);p(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(C){for(let I=0,_=P.length;I<_;I++){let R=P[I],L=i.get(R);t.bindTexture(n.TEXTURE_2D,L.__webglTexture),K(n.TEXTURE_2D,R),ee(N.__webglFramebuffer,S,R,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,0),p(R)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(I=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,B.__webglTexture),K(I,T),T.mipmaps&&T.mipmaps.length>0)for(let _=0;_<T.mipmaps.length;_++)ee(N.__webglFramebuffer[_],S,T,n.COLOR_ATTACHMENT0,I,_);else ee(N.__webglFramebuffer,S,T,n.COLOR_ATTACHMENT0,I,0);p(T)&&g(I),t.unbindTexture()}S.depthBuffer&&W(S)},this.updateRenderTargetMipmap=function(S){let T=S.textures;for(let N=0,B=T.length;N<B;N++){let P=T[N];if(p(P)){let O=y(S),C=i.get(P).__webglTexture;t.bindTexture(O,C),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(Q(S)===!1){let T=S.textures,N=S.width,B=S.height,P=n.COLOR_BUFFER_BIT,O=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=i.get(S),I=T.length>1;if(I)for(let _=0;_<T.length;_++)t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let _=0;_<T.length;_++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(P|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(P|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,C.__webglColorRenderbuffer[_]);let R=i.get(T[_]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,N,B,0,0,N,B,P,n.NEAREST),l===!0&&($.length=0,X.length=0,$.push(n.COLOR_ATTACHMENT0+_),S.depthBuffer&&S.resolveDepthBuffer===!1&&($.push(O),X.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let _=0;_<T.length;_++){t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,C.__webglColorRenderbuffer[_]);let R=i.get(T[_]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let T=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Q}function Zy(n,e){return{convert:function(t,i=yr){let r,a=gt.getTransfer(i);if(t===Ai)return n.UNSIGNED_BYTE;if(t===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(t===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===fd)return n.BYTE;if(t===md)return n.SHORT;if(t===Is)return n.UNSIGNED_SHORT;if(t===dh)return n.INT;if(t===jr)return n.UNSIGNED_INT;if(t===Cn)return n.FLOAT;if(t===Rn)return n.HALF_FLOAT;if(t===km)return n.ALPHA;if(t===Vm)return n.RGB;if(t===Kt)return n.RGBA;if(t===Gm)return n.LUMINANCE;if(t===Hm)return n.LUMINANCE_ALPHA;if(t===ys)return n.DEPTH_COMPONENT;if(t===ma)return n.DEPTH_STENCIL;if(t===Us)return n.RED;if(t===mh)return n.RED_INTEGER;if(t===Wm)return n.RG;if(t===vd)return n.RG_INTEGER;if(t===yd)return n.RGBA_INTEGER;if(t===gh||t===vh||t===yh||t===xh)if(a===Tt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===gh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===vh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===xh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===gh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===vh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===xh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===xd||t===_d||t===Md||t===bd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===xd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===_d)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Md)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===bd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Sd||t===wd||t===Td){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Sd||t===wd)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Td)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ad||t===Ed||t===Cd||t===Rd||t===Ld||t===Pd||t===Id||t===Dd||t===Ud||t===Nd||t===Fd||t===zd||t===Bd||t===Od){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ad)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ed)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Cd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Rd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ld)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Pd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Id)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Dd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ud)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Nd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Fd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===zd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Bd)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Od)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_h||t===kd||t===Vd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===_h)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===kd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Vd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===qm||t===Gd||t===Hd||t===Wd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Gd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Hd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ds?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Ky={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Vt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},up=class extends ur{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new hp,p=t.getContextAttributes(),g=null,y=null,x=[],M=[],E=new ve,w=null,A=new an;A.viewport=new et;let b=new an;b.viewport=new et;let U=[A,b],z=new Zc,k=null,j=null;function ne(X){let Z=M.indexOf(X.inputSource);if(Z===-1)return;let Q=x[Z];Q!==void 0&&(Q.update(X.inputSource,X.frame,c||s),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function K(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",te);for(let X=0;X<x.length;X++){let Z=M[X];Z!==null&&(M[X]=null,x[X].disconnect(Z))}k=null,j=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,y=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function te(X){for(let Z=0;Z<X.removed.length;Z++){let Q=X.removed[Z],pe=M.indexOf(Q);pe>=0&&(M[pe]=null,x[pe].disconnect(Q))}for(let Z=0;Z<X.added.length;Z++){let Q=X.added[Z],pe=M.indexOf(Q);if(pe===-1){for(let S=0;S<x.length;S++){if(S>=M.length){M.push(Q),pe=S;break}if(M[S]===null){M[S]=Q,pe=S;break}}if(pe===-1)break}let oe=x[pe];oe&&oe.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=x[X];return Z===void 0&&(Z=new il,x[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=x[X];return Z===void 0&&(Z=new il,x[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=x[X];return Z===void 0&&(Z=new il,x[X]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",K),r.addEventListener("inputsourceschange",te),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Z=null,Q=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=p.stencil?ma:ys,Q=p.stencil?Ds:jr);let oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fn(d.textureWidth,d.textureHeight,{format:Kt,type:Ai,depthTexture:new Fo(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fn(f.framebufferWidth,f.framebufferHeight,{format:Kt,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ae=new D,ee=new D;function q(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Z=X.near,Q=X.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),z.near=b.near=A.near=Z,z.far=b.far=A.far=Q,k===z.near&&j===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,j=z.far),A.layers.mask=2|X.layers.mask,b.layers.mask=4|X.layers.mask,z.layers.mask=A.layers.mask|b.layers.mask;let pe=X.parent,oe=z.cameras;q(z,pe);for(let S=0;S<oe.length;S++)q(oe[S],pe);oe.length===2?(function(S,T,N){ae.setFromMatrixPosition(T.matrixWorld),ee.setFromMatrixPosition(N.matrixWorld);let B=ae.distanceTo(ee),P=T.projectionMatrix.elements,O=N.projectionMatrix.elements,C=P[14]/(P[10]-1),I=P[14]/(P[10]+1),_=(P[9]+1)/P[5],R=(P[9]-1)/P[5],L=(P[8]-1)/P[0],H=(O[8]+1)/O[0],V=C*L,G=C*H,le=B/(-L+H),ue=le*-L;if(T.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(ue),S.translateZ(le),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),P[10]===-1)S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ge=C+le,he=I+le,Te=V-ue,be=G+(B-ue),xe=_*I/he*ge,Pe=R*I/he*ge;S.projectionMatrix.makePerspective(Te,be,xe,Pe,ge,he),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(z,A,b):z.projectionMatrix.copy(A.projectionMatrix),(function(S,T,N){N===null?S.matrix.copy(T.matrixWorld):(S.matrix.copy(N.matrixWorld),S.matrix.invert(),S.matrix.multiply(T.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*xs*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(X,z,pe)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let W=null,$=new U0;$.setAnimationLoop((function(X,Z){if(h=Z.getViewerPose(c||s),m=Z,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let pe=!1;Q.length!==z.cameras.length&&(z.cameras.length=0,pe=!0);for(let S=0;S<Q.length;S++){let T=Q[S],N=null;if(f!==null)N=f.getViewport(T);else{let P=u.getViewSubImage(d,T);N=P.viewport,S===0&&(e.setRenderTargetTextures(y,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(y))}let B=U[S];B===void 0&&(B=new an,B.layers.enable(S),B.viewport=new et,U[S]=B),B.matrix.fromArray(T.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(T.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(N.x,N.y,N.width,N.height),S===0&&(z.matrix.copy(B.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),pe===!0&&z.cameras.push(B)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let S=u.getDepthInformation(Q[0]);S&&S.isValid&&S.texture&&v.init(e,S,r.renderState)}}for(let Q=0;Q<x.length;Q++){let pe=M[Q],oe=x[Q];pe!==null&&oe!==void 0&&oe.update(pe,Z,c||s)}W&&W(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null})),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Ca=new on,Jy=new Ee;function Qy(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Bn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Bn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Ca.copy(l),Ca.x*=-1,Ca.y*=-1,Ca.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ca.y*=-1,Ca.z*=-1),r.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Ca)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Yd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Bn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function ex(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,m){let v=u.value,p=d+"_"+f;if(m[p]===void 0)return m[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[p];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[p]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(p){let g=p.uniforms,y=0,x=16;for(let E=0,w=g.length;E<w;E++){let A=Array.isArray(g[E])?g[E]:[g[E]];for(let b=0,U=A.length;b<U;b++){let z=A[b],k=Array.isArray(z.value)?z.value:[z.value];for(let j=0,ne=k.length;j<ne;j++){let K=c(k[j]),te=y%x,ae=te%K.boundary,ee=te+ae;y+=ae,ee!==0&&x-ee<K.storage&&(y+=x-ee),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=K.storage}}}let M=y%x;M>0&&(y+=x-M),p.__size=y,p.__cache={}})(u),f=(function(p){let g=(function(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=g;let y=n.createBuffer(),x=p.__size,M=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=f,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(p){let g=r[p.id],y=p.uniforms,x=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,E=y.length;M<E;M++){let w=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,b=w.length;A<b;A++){let U=w[A];if(l(U,M,A,x)===!0){let z=U.__offset,k=Array.isArray(U.value)?U.value:[U.value],j=0;for(let ne=0;ne<k.length;ne++){let K=k[ne],te=c(K);typeof K=="number"||typeof K=="boolean"?(U.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,z+j,U.__data)):K.isMatrix3?(U.__data[0]=K.elements[0],U.__data[1]=K.elements[1],U.__data[2]=K.elements[2],U.__data[3]=0,U.__data[4]=K.elements[3],U.__data[5]=K.elements[4],U.__data[6]=K.elements[5],U.__data[7]=0,U.__data[8]=K.elements[6],U.__data[9]=K.elements[7],U.__data[10]=K.elements[8],U.__data[11]=0):(K.toArray(U.__data,j),j+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Th=class{constructor(e={}){let{canvas:t=n0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let m=new Uint32Array(4),v=new Int32Array(4),p=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=vr,this.toneMappingExposure=1;let M=this,E=!1,w=0,A=0,b=null,U=-1,z=null,k=new et,j=new et,ne=null,K=new Ne(0),te=0,ae=t.width,ee=t.height,q=1,W=null,$=null,X=new et(0,0,ae,ee),Z=new et(0,0,ae,ee),Q=!1,pe=new mr,oe=!1,S=!1;this.transmissionResolutionScale=1;let T=new Ee,N=new Ee,B=new D,P=new et,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function I(){return b===null?q:1}let _,R,L,H,V,G,le,ue,ge,he,Te,be,xe,Pe,J,ce,ie,re,me,Se,we,Ie,Je,He,Y=i;function ot(F,se){return t.getContext(F,se)}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Wt,!1),t.addEventListener("webglcontextrestored",fi,!1),t.addEventListener("webglcontextcreationerror",Qi,!1),Y===null){let se="webgl2";if(Y=ot(se,F),Y===null)throw ot(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function ut(){_=new N1(Y),_.init(),Ie=new Zy(Y,_),R=new P1(Y,_,e,Ie),L=new Yy(Y,_),R.reverseDepthBuffer&&d&&L.buffers.depth.setReversed(!0),H=new B1(Y),V=new By,G=new $y(Y,_,L,V,R,Ie,H),le=new D1(M),ue=new U1(M),ge=new A1(Y),Je=new R1(Y,ge),he=new F1(Y,ge,H,Je),Te=new k1(Y,he,ge,H),me=new O1(Y,R,G),ce=new I1(V),be=new zy(M,le,ue,_,R,Je,ce),xe=new Qy(M,V),Pe=new ky,J=new qy(_),re=new C1(M,le,ue,L,Te,f,l),ie=new Xy(M,Te,R),He=new ex(Y,H,R,L),Se=new L1(Y,_,H),we=new z1(Y,_,H),H.programs=be.programs,M.capabilities=R,M.extensions=_,M.properties=V,M.renderLists=Pe,M.shadowMap=ie,M.state=L,M.info=H}ut();let Oe=new up(M,Y);function Wt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fi(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let F=H.autoReset,se=ie.enabled,fe=ie.autoUpdate,ye=ie.needsUpdate,de=ie.type;ut(),H.autoReset=F,ie.enabled=se,ie.autoUpdate=fe,ie.needsUpdate=ye,ie.type=de}function Qi(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function er(F){let se=F.target;se.removeEventListener("dispose",er),(function(fe){(function(ye){let de=V.get(ye).programs;de!==void 0&&(de.forEach((function(_e){be.releaseProgram(_e)})),ye.isShaderMaterial&&be.releaseShaderCache(ye))})(fe),V.remove(fe)})(se)}function uo(F,se,fe){F.transparent===!0&&F.side===Et&&F.forceSinglePass===!1?(F.side=Bn,F.needsUpdate=!0,Gl(F,se,fe),F.side=Ls,F.needsUpdate=!0,Gl(F,se,fe),F.side=Et):Gl(F,se,fe)}this.xr=Oe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let F=_.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=_.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(F){F!==void 0&&(q=F,this.setSize(ae,ee,!1))},this.getSize=function(F){return F.set(ae,ee)},this.setSize=function(F,se,fe=!0){Oe.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ae=F,ee=se,t.width=Math.floor(F*q),t.height=Math.floor(se*q),fe===!0&&(t.style.width=F+"px",t.style.height=se+"px"),this.setViewport(0,0,F,se))},this.getDrawingBufferSize=function(F){return F.set(ae*q,ee*q).floor()},this.setDrawingBufferSize=function(F,se,fe){ae=F,ee=se,q=fe,t.width=Math.floor(F*fe),t.height=Math.floor(se*fe),this.setViewport(0,0,F,se)},this.getCurrentViewport=function(F){return F.copy(k)},this.getViewport=function(F){return F.copy(X)},this.setViewport=function(F,se,fe,ye){F.isVector4?X.set(F.x,F.y,F.z,F.w):X.set(F,se,fe,ye),L.viewport(k.copy(X).multiplyScalar(q).round())},this.getScissor=function(F){return F.copy(Z)},this.setScissor=function(F,se,fe,ye){F.isVector4?Z.set(F.x,F.y,F.z,F.w):Z.set(F,se,fe,ye),L.scissor(j.copy(Z).multiplyScalar(q).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(F){L.setScissorTest(Q=F)},this.setOpaqueSort=function(F){W=F},this.setTransparentSort=function(F){$=F},this.getClearColor=function(F){return F.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(F=!0,se=!0,fe=!0){let ye=0;if(F){let de=!1;if(b!==null){let _e=b.texture.format;de=_e===yd||_e===vd||_e===mh}if(de){let _e=b.texture.type,Re=_e===Ai||_e===jr||_e===Is||_e===Ds||_e===ph||_e===fh,Le=re.getClearColor(),ze=re.getClearAlpha(),$e=Le.r,je=Le.g,Ze=Le.b;Re?(m[0]=$e,m[1]=je,m[2]=Ze,m[3]=ze,Y.clearBufferuiv(Y.COLOR,0,m)):(v[0]=$e,v[1]=je,v[2]=Ze,v[3]=ze,Y.clearBufferiv(Y.COLOR,0,v))}else ye|=Y.COLOR_BUFFER_BIT}se&&(ye|=Y.DEPTH_BUFFER_BIT),fe&&(ye|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",fi,!1),t.removeEventListener("webglcontextcreationerror",Qi,!1),re.dispose(),Pe.dispose(),J.dispose(),V.dispose(),le.dispose(),ue.dispose(),Te.dispose(),Je.dispose(),He.dispose(),be.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",$a),Oe.removeEventListener("sessionend",Za),mi.stop()},this.renderBufferDirect=function(F,se,fe,ye,de,_e){se===null&&(se=O);let Re=de.isMesh&&de.matrixWorld.determinant()<0,Le=(function(At,$t,Un,nt,Ye){$t.isScene!==!0&&($t=O),G.resetTextureUnits();let gi=$t.fog,fu=nt.isMeshStandardMaterial?$t.environment:null,Hl=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:ga,Lr=(nt.isMeshStandardMaterial?ue:le).get(nt.envMap||fu),Ni=nt.vertexColors===!0&&!!Un.attributes.color&&Un.attributes.color.itemSize===4,Ja=!!Un.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),tr=!!Un.morphAttributes.position,mu=!!Un.morphAttributes.normal,Qa=!!Un.morphAttributes.color,xf=vr;nt.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(xf=M.toneMapping));let _f=Un.morphAttributes.position||Un.morphAttributes.normal||Un.morphAttributes.color,Tv=_f!==void 0?_f.length:0,lt=V.get(nt),Av=g.state.lights;if(oe===!0&&(S===!0||At!==z)){let ai=At===z&&nt.id===U;ce.setState(nt,At,ai)}let vi=!1;nt.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==Av.state.version||lt.outputColorSpace!==Hl||Ye.isBatchedMesh&&lt.batching===!1?vi=!0:Ye.isBatchedMesh||lt.batching!==!0?Ye.isBatchedMesh&&lt.batchingColor===!0&&Ye.colorTexture===null||Ye.isBatchedMesh&&lt.batchingColor===!1&&Ye.colorTexture!==null||Ye.isInstancedMesh&&lt.instancing===!1?vi=!0:Ye.isInstancedMesh||lt.instancing!==!0?Ye.isSkinnedMesh&&lt.skinning===!1?vi=!0:Ye.isSkinnedMesh||lt.skinning!==!0?Ye.isInstancedMesh&&lt.instancingColor===!0&&Ye.instanceColor===null||Ye.isInstancedMesh&&lt.instancingColor===!1&&Ye.instanceColor!==null||Ye.isInstancedMesh&&lt.instancingMorph===!0&&Ye.morphTexture===null||Ye.isInstancedMesh&&lt.instancingMorph===!1&&Ye.morphTexture!==null||lt.envMap!==Lr||nt.fog===!0&&lt.fog!==gi?vi=!0:lt.numClippingPlanes===void 0||lt.numClippingPlanes===ce.numPlanes&&lt.numIntersection===ce.numIntersection?(lt.vertexAlphas!==Ni||lt.vertexTangents!==Ja||lt.morphTargets!==tr||lt.morphNormals!==mu||lt.morphColors!==Qa||lt.toneMapping!==xf||lt.morphTargetsCount!==Tv)&&(vi=!0):vi=!0:vi=!0:vi=!0:vi=!0:(vi=!0,lt.__version=nt.version);let ca=lt.currentProgram;vi===!0&&(ca=Gl(nt,$t,Ye));let Mf=!1,fo=!1,gu=!1,Zt=ca.getUniforms(),Pr=lt.uniforms;if(L.useProgram(ca.program)&&(Mf=!0,fo=!0,gu=!0),nt.id!==U&&(U=nt.id,fo=!0),Mf||z!==At){L.buffers.depth.getReversed()?(T.copy(At.projectionMatrix),r0(T),a0(T),Zt.setValue(Y,"projectionMatrix",T)):Zt.setValue(Y,"projectionMatrix",At.projectionMatrix),Zt.setValue(Y,"viewMatrix",At.matrixWorldInverse);let ai=Zt.map.cameraPosition;ai!==void 0&&ai.setValue(Y,B.setFromMatrixPosition(At.matrixWorld)),R.logarithmicDepthBuffer&&Zt.setValue(Y,"logDepthBufFC",2/(Math.log(At.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Zt.setValue(Y,"isOrthographic",At.isOrthographicCamera===!0),z!==At&&(z=At,fo=!0,gu=!0)}if(Ye.isSkinnedMesh){Zt.setOptional(Y,Ye,"bindMatrix"),Zt.setOptional(Y,Ye,"bindMatrixInverse");let ai=Ye.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Zt.setValue(Y,"boneTexture",ai.boneTexture,G))}Ye.isBatchedMesh&&(Zt.setOptional(Y,Ye,"batchingTexture"),Zt.setValue(Y,"batchingTexture",Ye._matricesTexture,G),Zt.setOptional(Y,Ye,"batchingIdTexture"),Zt.setValue(Y,"batchingIdTexture",Ye._indirectTexture,G),Zt.setOptional(Y,Ye,"batchingColorTexture"),Ye._colorsTexture!==null&&Zt.setValue(Y,"batchingColorTexture",Ye._colorsTexture,G));let vu=Un.morphAttributes;vu.position===void 0&&vu.normal===void 0&&vu.color===void 0||me.update(Ye,Un,ca),(fo||lt.receiveShadow!==Ye.receiveShadow)&&(lt.receiveShadow=Ye.receiveShadow,Zt.setValue(Y,"receiveShadow",Ye.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Pr.envMap.value=Lr,Pr.flipEnvMap.value=Lr.isCubeTexture&&Lr.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&$t.environment!==null&&(Pr.envMapIntensity.value=$t.environmentIntensity),fo&&(Zt.setValue(Y,"toneMappingExposure",M.toneMappingExposure),lt.needsLights&&(yi=gu,(Fi=Pr).ambientLightColor.needsUpdate=yi,Fi.lightProbe.needsUpdate=yi,Fi.directionalLights.needsUpdate=yi,Fi.directionalLightShadows.needsUpdate=yi,Fi.pointLights.needsUpdate=yi,Fi.pointLightShadows.needsUpdate=yi,Fi.spotLights.needsUpdate=yi,Fi.spotLightShadows.needsUpdate=yi,Fi.rectAreaLights.needsUpdate=yi,Fi.hemisphereLights.needsUpdate=yi),gi&&nt.fog===!0&&xe.refreshFogUniforms(Pr,gi),xe.refreshMaterialUniforms(Pr,nt,q,ee,g.state.transmissionRenderTarget[At.id]),zs.upload(Y,vf(lt),Pr,G));var Fi,yi;if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(zs.upload(Y,vf(lt),Pr,G),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Zt.setValue(Y,"center",Ye.center),Zt.setValue(Y,"modelViewMatrix",Ye.modelViewMatrix),Zt.setValue(Y,"normalMatrix",Ye.normalMatrix),Zt.setValue(Y,"modelMatrix",Ye.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let ai=nt.uniformsGroups;for(let yu=0,Ev=ai.length;yu<Ev;yu++){let bf=ai[yu];He.update(bf,ca),He.bind(bf,ca)}}return ca})(F,se,fe,ye,de);L.setMaterial(ye,Re);let ze=fe.index,$e=1;if(ye.wireframe===!0){if(ze=he.getWireframeAttribute(fe),ze===void 0)return;$e=2}let je=fe.drawRange,Ze=fe.attributes.position,at=je.start*$e,Pt=(je.start+je.count)*$e;_e!==null&&(at=Math.max(at,_e.start*$e),Pt=Math.min(Pt,(_e.start+_e.count)*$e)),ze!==null?(at=Math.max(at,0),Pt=Math.min(Pt,ze.count)):Ze!=null&&(at=Math.max(at,0),Pt=Math.min(Pt,Ze.count));let Tn=Pt-at;if(Tn<0||Tn===1/0)return;let Dt;Je.setup(de,ye,Le,fe,ze);let Nt=Se;if(ze!==null&&(Dt=ge.get(ze),Nt=we,Nt.setIndex(Dt)),de.isMesh)ye.wireframe===!0?(L.setLineWidth(ye.wireframeLinewidth*I()),Nt.setMode(Y.LINES)):Nt.setMode(Y.TRIANGLES);else if(de.isLine){let At=ye.linewidth;At===void 0&&(At=1),L.setLineWidth(At*I()),de.isLineSegments?Nt.setMode(Y.LINES):de.isLineLoop?Nt.setMode(Y.LINE_LOOP):Nt.setMode(Y.LINE_STRIP)}else de.isPoints?Nt.setMode(Y.POINTS):de.isSprite&&Nt.setMode(Y.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Nt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(_.get("WEBGL_multi_draw"))Nt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let At=de._multiDrawStarts,$t=de._multiDrawCounts,Un=de._multiDrawCount,nt=ze?ge.get(ze).bytesPerElement:1,Ye=V.get(ye).currentProgram.getUniforms();for(let gi=0;gi<Un;gi++)Ye.setValue(Y,"_gl_DrawID",gi),Nt.render(At[gi]/nt,$t[gi])}else if(de.isInstancedMesh)Nt.renderInstances(at,Tn,de.count);else if(fe.isInstancedBufferGeometry){let At=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,$t=Math.min(fe.instanceCount,At);Nt.renderInstances(at,Tn,$t)}else Nt.render(at,Tn)},this.compile=function(F,se,fe=null){fe===null&&(fe=F),g=J.get(fe),g.init(se),x.push(g),fe.traverseVisible((function(de){de.isLight&&de.layers.test(se.layers)&&(g.pushLight(de),de.castShadow&&g.pushShadow(de))})),F!==fe&&F.traverseVisible((function(de){de.isLight&&de.layers.test(se.layers)&&(g.pushLight(de),de.castShadow&&g.pushShadow(de))})),g.setupLights();let ye=new Set;return F.traverse((function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let _e=de.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Le=_e[Re];uo(Le,fe,de),ye.add(Le)}else uo(_e,fe,de),ye.add(_e)})),x.pop(),g=null,ye},this.compileAsync=function(F,se,fe=null){let ye=this.compile(F,se,fe);return new Promise((de=>{function _e(){ye.forEach((function(Re){V.get(Re).currentProgram.isReady()&&ye.delete(Re)})),ye.size!==0?setTimeout(_e,10):de(F)}_.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)}))};let Ya=null;function $a(){mi.stop()}function Za(){mi.start()}let mi=new U0;function la(F,se,fe,ye){if(F.visible===!1)return;if(F.layers.test(se.layers)){if(F.isGroup)fe=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(se);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||pe.intersectsSprite(F)){ye&&P.setFromMatrixPosition(F.matrixWorld).applyMatrix4(N);let _e=Te.update(F),Re=F.material;Re.visible&&p.push(F,_e,Re,fe,P.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||pe.intersectsObject(F))){let _e=Te.update(F),Re=F.material;if(ye&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),P.copy(F.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),P.copy(_e.boundingSphere.center)),P.applyMatrix4(F.matrixWorld).applyMatrix4(N)),Array.isArray(Re)){let Le=_e.groups;for(let ze=0,$e=Le.length;ze<$e;ze++){let je=Le[ze],Ze=Re[je.materialIndex];Ze&&Ze.visible&&p.push(F,_e,Ze,fe,P.z,je)}}else Re.visible&&p.push(F,_e,Re,fe,P.z,null)}}let de=F.children;for(let _e=0,Re=de.length;_e<Re;_e++)la(de[_e],se,fe,ye)}function Ka(F,se,fe,ye){let de=F.opaque,_e=F.transmissive,Re=F.transparent;g.setupLightsView(fe),oe===!0&&ce.setGlobalState(M.clippingPlanes,fe),ye&&L.viewport(k.copy(ye)),de.length>0&&Vl(de,se,fe),_e.length>0&&Vl(_e,se,fe),Re.length>0&&Vl(Re,se,fe),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function po(F,se,fe,ye){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ye.id]===void 0&&(g.state.transmissionRenderTarget[ye.id]=new Fn(1,1,{generateMipmaps:!0,type:_.has("EXT_color_buffer_half_float")||_.has("EXT_color_buffer_float")?Rn:Ai,minFilter:Ti,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let de=g.state.transmissionRenderTarget[ye.id],_e=ye.viewport||k;de.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);let Re=M.getRenderTarget();M.setRenderTarget(de),M.getClearColor(K),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),C&&re.render(fe);let Le=M.toneMapping;M.toneMapping=vr;let ze=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),g.setupLightsView(ye),oe===!0&&ce.setGlobalState(M.clippingPlanes,ye),Vl(F,fe,ye),G.updateMultisampleRenderTarget(de),G.updateRenderTargetMipmap(de),_.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let je=0,Ze=se.length;je<Ze;je++){let at=se[je],Pt=at.object,Tn=at.geometry,Dt=at.material,Nt=at.group;if(Dt.side===Et&&Pt.layers.test(ye.layers)){let At=Dt.side;Dt.side=Bn,Dt.needsUpdate=!0,gf(Pt,fe,ye,Tn,Dt,Nt),Dt.side=At,Dt.needsUpdate=!0,$e=!0}}$e===!0&&(G.updateMultisampleRenderTarget(de),G.updateRenderTargetMipmap(de))}M.setRenderTarget(Re),M.setClearColor(K,te),ze!==void 0&&(ye.viewport=ze),M.toneMapping=Le}function Vl(F,se,fe){let ye=se.isScene===!0?se.overrideMaterial:null;for(let de=0,_e=F.length;de<_e;de++){let Re=F[de],Le=Re.object,ze=Re.geometry,$e=ye===null?Re.material:ye,je=Re.group;Le.layers.test(fe.layers)&&gf(Le,se,fe,ze,$e,je)}}function gf(F,se,fe,ye,de,_e){F.onBeforeRender(M,se,fe,ye,de,_e),F.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),de.onBeforeRender(M,se,fe,ye,F,_e),de.transparent===!0&&de.side===Et&&de.forceSinglePass===!1?(de.side=Bn,de.needsUpdate=!0,M.renderBufferDirect(fe,se,ye,de,F,_e),de.side=Ls,de.needsUpdate=!0,M.renderBufferDirect(fe,se,ye,de,F,_e),de.side=Et):M.renderBufferDirect(fe,se,ye,de,F,_e),F.onAfterRender(M,se,fe,ye,de,_e)}function Gl(F,se,fe){se.isScene!==!0&&(se=O);let ye=V.get(F),de=g.state.lights,_e=g.state.shadowsArray,Re=de.state.version,Le=be.getParameters(F,de.state,_e,se,fe),ze=be.getProgramCacheKey(Le),$e=ye.programs;ye.environment=F.isMeshStandardMaterial?se.environment:null,ye.fog=se.fog,ye.envMap=(F.isMeshStandardMaterial?ue:le).get(F.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&F.envMap===null?se.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",er),$e=new Map,ye.programs=$e);let je=$e.get(ze);if(je!==void 0){if(ye.currentProgram===je&&ye.lightsStateVersion===Re)return yf(F,Le),je}else Le.uniforms=be.getUniforms(F),F.onBeforeCompile(Le,M),je=be.acquireProgram(Le,ze),$e.set(ze,je),ye.uniforms=Le.uniforms;let Ze=ye.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(Ze.clippingPlanes=ce.uniform),yf(F,Le),ye.needsLights=(function(at){return at.isMeshLambertMaterial||at.isMeshToonMaterial||at.isMeshPhongMaterial||at.isMeshStandardMaterial||at.isShadowMaterial||at.isShaderMaterial&&at.lights===!0})(F),ye.lightsStateVersion=Re,ye.needsLights&&(Ze.ambientLightColor.value=de.state.ambient,Ze.lightProbe.value=de.state.probe,Ze.directionalLights.value=de.state.directional,Ze.directionalLightShadows.value=de.state.directionalShadow,Ze.spotLights.value=de.state.spot,Ze.spotLightShadows.value=de.state.spotShadow,Ze.rectAreaLights.value=de.state.rectArea,Ze.ltc_1.value=de.state.rectAreaLTC1,Ze.ltc_2.value=de.state.rectAreaLTC2,Ze.pointLights.value=de.state.point,Ze.pointLightShadows.value=de.state.pointShadow,Ze.hemisphereLights.value=de.state.hemi,Ze.directionalShadowMap.value=de.state.directionalShadowMap,Ze.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Ze.spotShadowMap.value=de.state.spotShadowMap,Ze.spotLightMatrix.value=de.state.spotLightMatrix,Ze.spotLightMap.value=de.state.spotLightMap,Ze.pointShadowMap.value=de.state.pointShadowMap,Ze.pointShadowMatrix.value=de.state.pointShadowMatrix),ye.currentProgram=je,ye.uniformsList=null,je}function vf(F){if(F.uniformsList===null){let se=F.currentProgram.getUniforms();F.uniformsList=zs.seqWithValue(se.seq,F.uniforms)}return F.uniformsList}function yf(F,se){let fe=V.get(F);fe.outputColorSpace=se.outputColorSpace,fe.batching=se.batching,fe.batchingColor=se.batchingColor,fe.instancing=se.instancing,fe.instancingColor=se.instancingColor,fe.instancingMorph=se.instancingMorph,fe.skinning=se.skinning,fe.morphTargets=se.morphTargets,fe.morphNormals=se.morphNormals,fe.morphColors=se.morphColors,fe.morphTargetsCount=se.morphTargetsCount,fe.numClippingPlanes=se.numClippingPlanes,fe.numIntersection=se.numClipIntersection,fe.vertexAlphas=se.vertexAlphas,fe.vertexTangents=se.vertexTangents,fe.toneMapping=se.toneMapping}mi.setAnimationLoop((function(F){Ya&&Ya(F)})),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(F){Ya=F,Oe.setAnimationLoop(F),F===null?mi.stop():mi.start()},Oe.addEventListener("sessionstart",$a),Oe.addEventListener("sessionend",Za),this.render=function(F,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(se),se=Oe.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,se,b),g=J.get(F,x.length),g.init(se),x.push(g),N.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),pe.setFromProjectionMatrix(N),S=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,S),p=Pe.get(F,y.length),p.init(),y.push(p),Oe.enabled===!0&&Oe.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&la(_e,se,-1/0,M.sortObjects)}la(F,se,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(W,$),C=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,C&&re.addToRenderList(p,F),this.info.render.frame++,oe===!0&&ce.beginShadows();let fe=g.state.shadowsArray;ie.render(fe,F,se),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=p.opaque,de=p.transmissive;if(g.setupLights(),se.isArrayCamera){let _e=se.cameras;if(de.length>0)for(let Re=0,Le=_e.length;Re<Le;Re++)po(ye,de,F,_e[Re]);C&&re.render(F);for(let Re=0,Le=_e.length;Re<Le;Re++){let ze=_e[Re];Ka(p,F,ze,ze.viewport)}}else de.length>0&&po(ye,de,F,se),C&&re.render(F),Ka(p,F,se);b!==null&&A===0&&(G.updateMultisampleRenderTarget(b),G.updateRenderTargetMipmap(b)),F.isScene===!0&&F.onAfterRender(M,F,se),Je.resetDefaultState(),U=-1,z=null,x.pop(),x.length>0?(g=x[x.length-1],oe===!0&&ce.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),p=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(F,se,fe){V.get(F.texture).__webglTexture=se,V.get(F.depthTexture).__webglTexture=fe;let ye=V.get(F);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=fe===void 0,ye.__autoAllocateDepthBuffer||_.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,se){let fe=V.get(F);fe.__webglFramebuffer=se,fe.__useDefaultFramebuffer=se===void 0};let bv=Y.createFramebuffer();this.setRenderTarget=function(F,se=0,fe=0){b=F,w=se,A=fe;let ye=!0,de=null,_e=!1,Re=!1;if(F){let Le=V.get(F);if(Le.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(Y.FRAMEBUFFER,null),ye=!1;else if(Le.__webglFramebuffer===void 0)G.setupRenderTarget(F);else if(Le.__hasExternalTextures)G.rebindTextures(F,V.get(F.texture).__webglTexture,V.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let je=F.depthTexture;if(Le.__boundDepthTexture!==je){if(je!==null&&V.has(je)&&(F.width!==je.image.width||F.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(F)}}let ze=F.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Re=!0);let $e=V.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(de=Array.isArray($e[se])?$e[se][fe]:$e[se],_e=!0):de=F.samples>0&&G.useMultisampledRTT(F)===!1?V.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?$e[fe]:$e,k.copy(F.viewport),j.copy(F.scissor),ne=F.scissorTest}else k.copy(X).multiplyScalar(q).floor(),j.copy(Z).multiplyScalar(q).floor(),ne=Q;if(fe!==0&&(de=bv),L.bindFramebuffer(Y.FRAMEBUFFER,de)&&ye&&L.drawBuffers(F,de),L.viewport(k),L.scissor(j),L.setScissorTest(ne),_e){let Le=V.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le.__webglTexture,fe)}else if(Re){let Le=V.get(F.texture),ze=se;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Le.__webglTexture,fe,ze)}else if(F!==null&&fe!==0){let Le=V.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Le.__webglTexture,fe)}U=-1},this.readRenderTargetPixels=function(F,se,fe,ye,de,_e,Re){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){L.bindFramebuffer(Y.FRAMEBUFFER,Le);try{let ze=F.texture,$e=ze.format,je=ze.type;if(!R.textureFormatReadable($e))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=F.width-ye&&fe>=0&&fe<=F.height-de&&Y.readPixels(se,fe,ye,de,Ie.convert($e),Ie.convert(je),_e)}finally{let ze=b!==null?V.get(b).__webglFramebuffer:null;L.bindFramebuffer(Y.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(F,se,fe,ye,de,_e,Re){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){let ze=F.texture,$e=ze.format,je=ze.type;if(!R.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=F.width-ye&&fe>=0&&fe<=F.height-de){L.bindFramebuffer(Y.FRAMEBUFFER,Le);let Ze=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ze),Y.bufferData(Y.PIXEL_PACK_BUFFER,_e.byteLength,Y.STREAM_READ),Y.readPixels(se,fe,ye,de,Ie.convert($e),Ie.convert(je),0);let at=b!==null?V.get(b).__webglFramebuffer:null;L.bindFramebuffer(Y.FRAMEBUFFER,at);let Pt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await i0(Y,Pt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ze),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,_e),Y.deleteBuffer(Ze),Y.deleteSync(Pt),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,se=null,fe=0){F.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,F=arguments[1]);let ye=Math.pow(2,-fe),de=Math.floor(F.image.width*ye),_e=Math.floor(F.image.height*ye),Re=se!==null?se.x:0,Le=se!==null?se.y:0;G.setTexture2D(F,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,fe,0,0,Re,Le,de,_e),L.unbindTexture()};let Sv=Y.createFramebuffer(),wv=Y.createFramebuffer();this.copyTextureToTexture=function(F,se,fe=null,ye=null,de=0,_e=null){let Re,Le,ze,$e,je,Ze,at,Pt,Tn;F.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,F=arguments[1],se=arguments[2],_e=arguments[3]||0,fe=null),_e===null&&(de!==0?(Ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=de,de=0):_e=0);let Dt=F.isCompressedTexture?F.mipmaps[_e]:F.image;if(fe!==null)Re=fe.max.x-fe.min.x,Le=fe.max.y-fe.min.y,ze=fe.isBox3?fe.max.z-fe.min.z:1,$e=fe.min.x,je=fe.min.y,Ze=fe.isBox3?fe.min.z:0;else{let Ni=Math.pow(2,-de);Re=Math.floor(Dt.width*Ni),Le=Math.floor(Dt.height*Ni),ze=F.isDataArrayTexture?Dt.depth:F.isData3DTexture?Math.floor(Dt.depth*Ni):1,$e=0,je=0,Ze=0}ye!==null?(at=ye.x,Pt=ye.y,Tn=ye.z):(at=0,Pt=0,Tn=0);let Nt=Ie.convert(se.format),At=Ie.convert(se.type),$t;se.isData3DTexture?(G.setTexture3D(se,0),$t=Y.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(G.setTexture2DArray(se,0),$t=Y.TEXTURE_2D_ARRAY):(G.setTexture2D(se,0),$t=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,se.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,se.unpackAlignment);let Un=Y.getParameter(Y.UNPACK_ROW_LENGTH),nt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ye=Y.getParameter(Y.UNPACK_SKIP_PIXELS),gi=Y.getParameter(Y.UNPACK_SKIP_ROWS),fu=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Dt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,$e),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,je),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ze);let Hl=F.isDataArrayTexture||F.isData3DTexture,Lr=se.isDataArrayTexture||se.isData3DTexture;if(F.isDepthTexture){let Ni=V.get(F),Ja=V.get(se),tr=V.get(Ni.__renderTarget),mu=V.get(Ja.__renderTarget);L.bindFramebuffer(Y.READ_FRAMEBUFFER,tr.__webglFramebuffer),L.bindFramebuffer(Y.DRAW_FRAMEBUFFER,mu.__webglFramebuffer);for(let Qa=0;Qa<ze;Qa++)Hl&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,V.get(F).__webglTexture,de,Ze+Qa),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,V.get(se).__webglTexture,_e,Tn+Qa)),Y.blitFramebuffer($e,je,Re,Le,at,Pt,Re,Le,Y.DEPTH_BUFFER_BIT,Y.NEAREST);L.bindFramebuffer(Y.READ_FRAMEBUFFER,null),L.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(de!==0||F.isRenderTargetTexture||V.has(F)){let Ni=V.get(F),Ja=V.get(se);L.bindFramebuffer(Y.READ_FRAMEBUFFER,Sv),L.bindFramebuffer(Y.DRAW_FRAMEBUFFER,wv);for(let tr=0;tr<ze;tr++)Hl?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ni.__webglTexture,de,Ze+tr):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ni.__webglTexture,de),Lr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ja.__webglTexture,_e,Tn+tr):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ja.__webglTexture,_e),de!==0?Y.blitFramebuffer($e,je,Re,Le,at,Pt,Re,Le,Y.COLOR_BUFFER_BIT,Y.NEAREST):Lr?Y.copyTexSubImage3D($t,_e,at,Pt,Tn+tr,$e,je,Re,Le):Y.copyTexSubImage2D($t,_e,at,Pt,$e,je,Re,Le);L.bindFramebuffer(Y.READ_FRAMEBUFFER,null),L.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Lr?F.isDataTexture||F.isData3DTexture?Y.texSubImage3D($t,_e,at,Pt,Tn,Re,Le,ze,Nt,At,Dt.data):se.isCompressedArrayTexture?Y.compressedTexSubImage3D($t,_e,at,Pt,Tn,Re,Le,ze,Nt,Dt.data):Y.texSubImage3D($t,_e,at,Pt,Tn,Re,Le,ze,Nt,At,Dt):F.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,_e,at,Pt,Re,Le,Nt,At,Dt.data):F.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,_e,at,Pt,Dt.width,Dt.height,Nt,Dt.data):Y.texSubImage2D(Y.TEXTURE_2D,_e,at,Pt,Re,Le,Nt,At,Dt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Un),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,nt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ye),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,gi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,fu),_e===0&&se.generateMipmaps&&Y.generateMipmap($t),L.unbindTexture()},this.copyTextureToTexture3D=function(F,se,fe=null,ye=null,de=0){return F.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,ye=arguments[1]||null,F=arguments[2],se=arguments[3],de=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,se,fe,ye,de)},this.initRenderTarget=function(F){V.get(F).__webglFramebuffer===void 0&&G.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?G.setTextureCube(F,0):F.isData3DTexture?G.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?G.setTexture2DArray(F,0):G.setTexture2D(F,0),L.unbindTexture()},this.resetState=function(){w=0,A=0,b=null,L.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var tx=[.0091,.0097,.009,.0073];async function k0(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=31").then(Wl)]),i=e.vertexCount,r=e.parts,a=(u,d,f)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*f),s=new Ma,o=(u,d)=>new Promise((f,m)=>s.load(n+u,v=>{v.colorSpace=d?qt:yr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>f(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var pp=8,fp=.043;function V0(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new Ke,o=new D;for(let c=0;c<pp;c++)if(t.push(new Ee),c){let h=new fn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<pp;u++){let d=u/pp;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-fp*(1-d)*(1-d)).addScaledVector(a,fp*d*d).addScaledVector(r,fp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function G0(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new it;return l.setAttribute("position",new qe(i,3)),l.setAttribute("normal",new qe(r,3)),l.setAttribute("uv",new qe(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new qe(a,4)),l.setAttribute("skinWeight",new qe(s,4)),l.setIndex(new qe(o,1)),l}function H0(n,e={}){let t=new dt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new ve(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new et(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function O0(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new Ke,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),p=v.length(),g=new Ke().setFromUnitVectors(a,v.clone().normalize()),y=new fn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:p}),i.push(y),u=g}let f=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:f,spread:f?e*.68:e*[.111,.035,-.054,-.153][c],wide:(f?.0139:tx[c])*.77,anchor:h[0].clone()})}),s}function W0(n,e,t,i,r,a,s){let o=new fn,l=new fn,c=new fn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new fr(new it);u.add(o),O0(n,e,c,h),u.bind(new Bi(h));let d=[t,i,r],f=O0(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Bi(d,m),new Ee),f}var We=(n=0,e=0,t=0)=>new D(n,e,t),hi=Math.PI/180,Hs=It.clamp,Ws=(n,e,t)=>It.smoothstep(t,n,e),mp=We(1,0,0),Hi=We(0,1,0),nS=We(0,0,1);function rt(n,e,t=20,i=0,r=.4,a=null){let s=We(...n).normalize(),o=We(...e).normalize(),l=s.angleTo(o)/hi,c=a?We(...a):l>20?s.clone().cross(o):We(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var pt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Os=[.035,7,0,0,0,.5,0,0,0],ks=rt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),Pn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Vs=[-1,0,0],Zr={dig:{keys:[pt(-1,Os,ks),pt(-.72,[.1,16,0,0,0,.5,0,0,0],rt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),pt(-.44,[.25,32,0,0,0,.5,0,.02,.12],rt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Vs)),pt(-.25,[.27,34,0,0,0,.5,0,.03,.82],rt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Vs)),pt(-.11,[.245,28,0,0,0,.5,0,.04,1],rt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Vs)),pt(0,[.185,20,0,0,0,.5,0,.06,1],rt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Vs)),pt(.13,[.09,17,0,0,0,.5,0,.09,1],rt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Vs)),pt(.3,[.05,12,0,0,0,.5,0,.07,.8],rt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Vs)),pt(.52,[.04,9,0,0,0,.5,0,.02,.1],rt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),pt(.95,Os,ks)],steps:[Pn("L",-.74,-.52,.31,.1,8),Pn("R",-.66,-.44,-.31,-.02,-8),Pn("L",.34,.58,.17,.04),Pn("R",.55,.78,-.17,0)]},set:{keys:[pt(-1,Os,ks),pt(-.78,[.045,5,0,0,0,.5,0,0,0],rt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),pt(-.56,[.07,-1,0,0,0,.5,0,0,0],rt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),pt(-.34,[.13,-4,0,0,0,.5,0,.01,0],rt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),pt(-.1,[.165,-5,0,0,0,.5,0,.02,0],rt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),pt(0,[.13,-3,0,0,0,.5,0,.03,0],rt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),pt(.07,[.06,0,0,0,0,.5,0,.05,0],rt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),pt(.17,[-.02,2,0,0,0,.5,0,.07,0],rt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),pt(.34,[0,4,0,0,0,.5,0,.07,0],rt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),pt(.56,[.03,6,0,0,0,.5,0,.03,0],rt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),pt(.95,Os,ks)],steps:[Pn("L",-1.16,-1,.19,.02,0,.035),Pn("R",-1.02,-.86,-.19,.03,0,.035),Pn("L",-.8,-.58,.25,-.03,6),Pn("R",-.6,-.38,-.25,.08,-4),Pn("L",.42,.64,.17,.02),Pn("R",.62,.82,-.17,0)]},spike:{keys:[pt(-1.45,Os,ks),pt(-1.18,[.05,6,0,0,0,.5,0,0,0],rt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),pt(-.88,[.05,0,0,-4,-6,.58,0,0,0],rt([.16,.2,.97],[-.1,.9,.42],65,8,.3),rt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),pt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],rt([.08,.52,.85],[.02,.8,.6],72,4,.2),rt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),pt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],rt([.05,.6,.8],[.03,.76,.65],75,0,.18),rt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),pt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],rt([.1,.3,.95],[-.02,.55,.84],70,0,.25),rt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),pt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],rt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),rt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),pt(0,[.03,8,-9,4,12,.2,0,.12,0],rt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),rt([.44,.76,.47],[.05,.93,.36],4,8,.12)),pt(.07,[.035,15,-8,9,22,.16,0,.14,0],rt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),rt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),pt(.17,[.05,21,-5,12,30,.14,0,.15,0],rt([.25,-.88,.4],[-.3,0,.95],40,0,.7),rt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),pt(.32,[.06,20,-2,10,28,.22,0,.13,0],rt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),rt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),pt(.62,[.045,11,0,4,8,.45,0,.04,0],rt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),rt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),pt(1.05,Os,ks)],steps:[Pn("R",-1.12,-.86,-.17,-.16,-14),Pn("L",-.62,-.26,.13,.4,2,.07),Pn("R",.13,.44,-.17,.3,0,.075),Pn("L",.52,.76,.17,.1),Pn("R",.78,1,-.17,0),Pn("L",.98,1.18,.17,0)]}},Ei=29,Ch=9,j0=10;for(let n of Object.values(Zr)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(Ei));for(let i=0;i<Ei;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function sl(n,e,t){let i=Zr[n],r=i.keys;e=Hs(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,f=c-l;for(let m=0;m<Ei;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+f*s*i.m[a+1][m];return t}var gp=class{constructor(){this.out=new Float64Array(Ei),this.off=new Float64Array(Ei),this.a=new Float64Array(Ei),this.b=new Float64Array(Ei),this.fresh=!0}raw(e,t,i,r){sl(e,t,this.a),sl(i,-r,this.b);let a=Zr[i],s=Ws(a.start,a.start+.3,-r);for(let o=0;o<Ei;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<Ei;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<Ei;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},hn=We(),$r=We(),mn=We(),rl=new Ke,nx=new Ee,ix=()=>({u:We(),h:We(),f:We(),g:We(),n:We(),shoulder:We(),elbow:We(),wrist:We(),curl:.4,pron:0,ext:0});function rx(n,e,t,i,r,a,s){let o=e>0?Ch:Ch+j0;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Hi,a),s.h.applyAxisAngle(Hi,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*hi),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Y0(s,e),s}function Y0(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*hi),hn.crossVectors(n.f,$r.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(hn,n.ext*hi),n.n.applyAxisAngle(hn,n.ext*hi)}function vp(n,e,t,i,r){hn.copy(t).sub(n.shoulder);let a=Hs(hn.length(),Math.abs(i-r)+.02,(i+r)*.9985);hn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));mn.copy(n.h).addScaledVector(hn,-n.h.dot(hn)).normalize(),$r.crossVectors(hn,mn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(hn,s).addScaledVector($r,o),n.wrist.copy(n.shoulder).addScaledVector(hn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),mn.crossVectors(n.u,n.f),mn.lengthSq()>.004?(mn.normalize(),mn.dot(n.h)<0&&mn.negate(),n.h.copy(mn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Y0(n,e)}function q0(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=We(1,0,0).applyAxisAngle(Hi,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),f=Hs(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(f).addScaledVector(m,Math.sqrt(d*d-f*f));vp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function al(n,e,t,i,r=We()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Hi.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(hn.set(0,i*.5,i*.42))}var yp=(n,e,t)=>Math.max(n==="set"?Ws(-.48,-.04,-t):Ws(-.17,-.01,-t),0),Gs=(n,e,t)=>(hn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),$r.crossVectors(n,hn),t.setFromRotationMatrix(nx.makeBasis(n,hn,$r))),Eh=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],X0=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],ol=class{constructor(e,t,i,r=null){this.H=i,this.corrL=We(),this.corrR=We(),this.onStep=null;let a=t.joints,s=h=>We(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[We(0,.52,-.012),We(0,.585,-.012),We(0,.69,-.018),We(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new tn,this.root.scale.setScalar(i),e.add(this.root),this.bones=Eh.map(h=>{let u=new fn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=X0[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Bi(this.bones,l.map(h=>new Ee().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Eh.map(()=>new Ke),this.P=Eh.map(()=>We()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>Gs(h,u,new Ke).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],f=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),p=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(f).normalize(),f:v.clone().sub(m).normalize(),g:p.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},E=We(-1,0,0);this.side[h]={s:u,lu:r?r.lu:f.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,E),iff:c(M.f,E),ig:c(M.g,We(-u,0,0)),it:c(M.t,mp),is:c(M.s,mp),du:M.u,arm:ix(),foot:{p:We(u*.17,0,0),a:We(u*.17,0,0),b:We(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new gp,this.hip=We(0,0,0),this.anchor=We(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(p,g)=>g.set(p.x,0,p.z).applyAxisAngle(Hi,this.face).add($r.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[p,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,E]of Zr[p].steps.entries()){if(x!==E.t0<0||g<E.t0||g>E.t1)continue;let w=this.side[E.f].foot,A=y+":"+M;if(w.id===A)continue;w.id=A,w.goal={x:E.x,z:E.z,yaw:E.yaw*hi};let b=h(w.goal,We()),U=w.p.distanceTo(b);this.begin(w,b,w.goal.yaw+this.face,Math.max(E.t1-g,.13+U*.22),Math.max(.022,Math.min(E.h,.03+U*.16)))}let{L:d,R:f}=this.side,m=d.foot,v=f.foot;if(m.k>=1&&v.k>=1){let p=[m,v].map(y=>{let x=h(y.goal,We()).sub(y.p);return x.y=0,x}),g=p[0].clone().add(p[1]);if(Math.max(p[0].length(),p[1].length())>.085){let y=p[0].length()>p[1].length()+.05?0:p[1].length()>p[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=p[y].clampLength(0,this.run?1.05:.6),E=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+E*.105:(.14+E*.25)*u,.02+E*.07)}}for(let p of["L","R"]){let g=this.side[p].foot;if(g.k<1){g.tm+=e,g.k=Hs(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,mn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(p==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(Eh.map(($,X)=>[$,X])),f=h.L.foot,m=h.R.foot,v=e[0],p=e[1]*hi,g=e[2]*hi,y=e[3]*hi+this.face,x=e[4]*hi,M=e[5],E=We(e[6],0,e[7]-Math.sin(Math.max(0,p))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Hi,this.face),w=f.p.x+(m.p.x-f.p.x)*M+E.x,A=f.p.z+(m.p.z-f.p.z)*M+E.z,b=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(w-this.hip.x)*b,this.hip.z+=(A-this.hip.z)*b;let U=this.rest[0].y*c-v,z=new on(0,0,0,"YXZ");o[0].setFromEuler(z.set(p*.35,y,g*.4)),o[1].setFromEuler(z.set(p*.7,y+x*.5,g*.7)),o[2].setFromEuler(z.set(p,y+x,g)),l[0].set(this.hip.x,U,this.hip.z);let k=($,X)=>l[$].copy(u[$]).multiplyScalar(c).applyQuaternion(o[X]).add(l[X]);k(1,0),k(2,1),k(3,2),mn.copy(i).sub(l[3]);let j=this.face+Hs(Math.atan2(mn.x,Math.max(.15,mn.z))-this.face,-1,1),ne=Hs(-Math.atan2(mn.y-.1,Math.hypot(mn.x,mn.z)),-.85,.55),K=t>=1?1:1-Math.exp(-t*11);this.headY+=(j-this.headY)*K,this.headP+=(ne-this.headP)*K,o[3].setFromEuler(z.set(this.headP*.9,this.headY*.85,g*.3));let te=y+x;for(let $ of["L","R"]){let X=h[$],Z=d["up"+$],Q=X.s>0?Ch:Ch+j0,pe=Ws(-.3,.8,e[Q+1]),oe=Ws(.3,1,e[Q+2]);s[Z].position.copy(u[Z]).add(mn.set(-X.s*(this.med*pe+.022*e[8]),.026*pe,.016*oe+.02*e[8])),l[Z].copy(s[Z].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),rx(e,X.s,l[Z],X.lu,X.lf,te,X.arm)}let ae=h.L.arm,ee=h.R.arm,q=h.L.lu,W=h.L.lf;q0(ae,ee,e[8],q,W,te);{let $=We();r&&a>0&&$.copy(r.p).sub(al(r.act,ae,ee,r.r,We())).clampLength(0,.4).multiplyScalar(a);let X=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let Z=$.clone(),Q=$;if(r?.act==="spike"&&Z.set(0,0,0),r?.act==="set"&&a>0)for(let[pe,oe,S]of[[ae,1,Z],[ee,-1,Q]])S.set(oe*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(pe.wrist).addScaledVector(pe.g,-.09).addScaledVector(pe.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(Q,X),this.corrL.lerp(Z,X);for(let[pe,oe,S]of[[ae,1,this.corrL],[ee,-1,this.corrR]])if(S.lengthSq()>1e-7){let T=pe.wrist.clone().sub(pe.shoulder),N=T.length(),B=T.clone().add(S),P=B.length();vp(pe,oe,B.setLength(P+(N-P)*Math.min(1,e[8])).add(pe.shoulder),q,W)}if(r&&a>.6&&r.act!=="set")for(let pe=0;pe<4;pe++){let oe=r.p.clone().sub(al(r.act,ae,ee,r.r,We())).clampLength(0,.25).multiplyScalar(Ws(.6,1,a));if(r.act==="dig"){let S=ae.wrist.clone().add(ee.wrist).sub(ae.shoulder).sub(ee.shoulder).normalize();oe.addScaledVector(S,-oe.dot(S))}if(oe.lengthSq()<1e-6)break;for(let[S,T]of r.act==="spike"?[[ee,-1]]:[[ae,1],[ee,-1]]){let N=S.wrist.clone().sub(S.shoulder),B=N.length(),P=N.add(oe),O=P.length();vp(S,T,P.setLength(O+(B-O)*Math.min(1,e[8])).add(S.shoulder),q,W)}}e[8]>.01&&q0(ae,ee,Math.min(1,e[8]),q,W,te,!0)}for(let $ of["L","R"]){let X=h[$],Z=X.arm,Q=d["up"+$],pe=Gs(Z.u,Z.h,new Ke).multiply(X.iu),oe=We(X.s,0,0),S=new Ke().setFromUnitVectors(oe,Z.u).multiply(rl.setFromUnitVectors(X.du,oe));o[Q].copy(S).slerp(pe,.55),mn.copy(X.du).applyQuaternion(o[Q]),o[Q].premultiply(rl.setFromUnitVectors(mn,Z.u)),o[Q+1].copy(pe);let T=Gs(Z.f,Z.h,new Ke).multiply(X.iff);o[Q+2].copy(T),o[Q+3].copy(rl.setFromAxisAngle(Z.f,X.s*Z.pron*hi*.6)).multiply(T),o[Q+4].copy(Gs(Z.g,Z.n,new Ke).multiply(X.ig))}for(let $ of["L","R"]){let X=h[$],Z=X.foot,Q=d["thigh"+$],pe=new Ke().setFromAxisAngle(Hi,Z.yaw),oe=.066*c,S=.047*c;l[Q].copy(u[Q]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let T=Z.p.clone();this.air>0&&T.add($r.set(0,this.air*($==="R"?.24:.13),-this.air*($==="R"?.36:.2)).applyAxisAngle(Hi,this.face));let N=Z.lift,B=(X.lt+X.ls)*.993,P=We();for(let G=0;G<56&&(P.set(0,S*Math.cos(N)+oe*Math.sin(N),oe+S*Math.sin(N)-oe*Math.cos(N)).applyQuaternion(pe).add(T),P.z+=X.rz*.4,!(P.distanceTo(l[Q])<=B));G++)N+=.02;let O=Z.smooth??N;Z.smooth=O+(N-O)*(t>=1?1:1-Math.exp(-t*26)),N=Z.smooth+this.air*($==="R"?.85:.6),P.set(0,S*Math.cos(N)+oe*Math.sin(N),oe+S*Math.sin(N)-oe*Math.cos(N)).applyQuaternion(pe).add(T),P.z+=X.rz*.4,hn.copy(P).sub(l[Q]);let C=Math.min(hn.length(),B);hn.normalize();let I=hn.clone(),_=(X.lt**2-X.ls**2+C*C)/(2*C),R=Math.sqrt(Math.max(0,X.lt**2-_*_)),L=We(X.s*.16,0,1).applyAxisAngle(Hi,(Z.yaw+y)*.5);L.addScaledVector(I,-L.dot(I)).normalize();let H=l[Q].clone().addScaledVector(I,_).addScaledVector(L,R),V=L.clone().cross(I).normalize();o[Q].copy(Gs(H.clone().sub(l[Q]).normalize(),V,new Ke).multiply(X.it)),o[Q+1].copy(Gs(P.clone().sub(H).normalize(),V,new Ke).multiply(X.is)),o[Q+2].copy(pe).multiply(rl.setFromAxisAngle(mp,N))}s[0].position.copy(l[0]).divideScalar(c);for(let $=0;$<s.length;$++){let X=X0[$];X<0?s[$].quaternion.copy(o[$]):s[$].quaternion.copy(rl.copy(o[X]).invert()).multiply(o[$])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let p=this.side[v].foot;c[v]=[p.p.clone(),p.yaw,p.lift,p.smooth];let g=Zr[e].steps.filter(y=>y.f===v&&y.t0<0).pop();p.p.set(g.x,0,g.z).applyAxisAngle(Hi,this.face).add($r.set(t,0,i)),p.yaw=g.yaw*hi+this.face,p.lift=0}let f=sl(e,0,new Float64Array(Ei));this.pose(f,1,We(0,2,3),null,0);let m=al(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let p=this.side[v].foot;[p.yaw,p.lift]=[c[v][1],c[v][2]],p.p.copy(c[v][0]),p.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var Pa=21,xp=6;function $0(n,e,t){let i={type:Rn,samples:4},r=Array.from({length:6},()=>({rt:new Fn(16,16,i),cam:new an,q:new Ke,b:[0,0,0,0],on:!1})),a=new Fn(16,16,i),s={...Object.fromEntries(r.map((W,$)=>["v"+$,{value:W.rt.texture}])),vR:{value:r.map(()=>new Be)},vB:{value:r.map(()=>new et)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new et(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new ve(1,1)},dofK:{value:1},keep:{value:new et},him:{value:new et(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new ve(1,1)},kick:{value:1},rush:{value:0},focus:{value:new ve},px:{value:new ve},hit:{value:0},rings:{value:Array.from({length:4},()=>new et)},eye:{value:new D},eye0:{value:new D},rot:{value:new Be},rot0:{value:new Be},shut:{value:0},pt:{value:Array.from({length:xp},()=>new et)}},o=new Gt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${xp}];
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
    for(int i=0;i<${Pa};i++){vec2 q=p-v*((float(i)+j)/${Pa}.-.35);float w=float(i)/${Pa-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${Pa}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${xp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${Pa+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${Pa+4}.-.42)),vec4(12.));s/=${Pa+4}.;}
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
  }`}),l=[0,1].map(()=>new Fn(16,16,{type:Rn,depthBuffer:!1})),c={src:{value:null},step:{value:new ve}},h=new Fn(16,16,{type:Rn,depthBuffer:!1}),u=h.clone(),d=new Gt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),f=new Gt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Gt({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new Hr,p=new Ge(new Ft(2,2),o);p.frustumCulled=!1,v.add(p);for(let W of r)W.cam.matrixAutoUpdate=!1,W.cam.matrixWorldAutoUpdate=!1;let g=new Ee,y=new Gr,x=new an(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new ve},vmOn:{value:0},vmPx:{value:new ve},vmRes:{value:new ve},vmHalf:{value:new ve},vmEye:{value:new D},vmRot:{value:new Be},vmBall:{value:new et(0,-9,0,.1)}},E=[2,3,0,1,4,5].map(W=>r[W]),w=new mr,A=new Ee,b=200,U=1,z=1,k=!0,j=!0,ne=new D,K=new ve,te=new D,ae=new Be,ee=[],q={place(W){s.lo.value.fromArray(W?W.box:[-11,0,-22]),s.hi.value.fromArray(W?W.box.slice(3):[11,9.4,11]);let $=W?.hz;$&&$[0]?s.lamps.value.set($[0],$[1],$[2],$[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=$&&$[0]?$[4]:8,s.air_.value.set(W?$[0]?.75:0:1,W?0:1),s.dofK.value=W?.62:1},set zone(W){s.zone.value=W},set dof(W){s.dofK.value=W},get dof(){return s.dofK.value},get wide(){return k},set wide(W){k=W,j=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new ve,rig:null,cull:[],ball:M.vmBall.value,viewmodel(W,$,X=!1){let Z=W.onBeforeCompile;return W.onBeforeCompile=(Q,pe)=>{Z?.call(W,Q,pe),Object.assign(Q.uniforms,M,$),Q.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(X?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),X&&(Q.fragmentShader=Q.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),Q.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+Q.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},W.customProgramCacheKey=()=>"vm"+W.type+X,W},resize(W){U=innerWidth,z=innerHeight;let $=U/z,X=Math.min(devicePixelRatio||1,W?1.5:1);n.setPixelRatio(X),n.setSize(U,z),t.aspect=$,t.fov=$<.8?86:70,t.updateProjectionMatrix(),x.aspect=$,x.updateProjectionMatrix(),b=z*It.lerp(.285,.36,It.smoothstep($,.7,1.35));let Z=$<1;s.half_.value.set(U/2/b,z/2/b),s.px.value.set(1/(b*X),1/(b*X));let Q=U/2/b*1.27,pe=z/2/b*1.27,oe=Z?9:Math.min(.9,Q*.4),S=b*X*(W?1.12:.85)*q.scale;s.split.value=oe;let T=[],N=new D(1,0,0),B=new D(0,1,0),P=new D,O=new Ke,C=(R,L)=>{let H=R*R+L*L;return P.set(4*R,4*L,H-4).multiplyScalar(1/(4+H))};r.forEach((R,L)=>{let H=L>>1,V=L%2?-1:1;if(R.on=!Z||H===1,!R.on)return;let G=H===0?-Q:H===1?-Math.min(oe,Q):oe,le=H===0?-oe:H===1?Math.min(oe,Q):Q,ue=10,ge=10,he=null;for(let be=0;be<(H===1?1:6);be++)for(let xe=0;xe<7;xe++){let Pe=H===1?0:(H===0?1:-1)*(.6+be*.12),J=V*(.22+xe*.12),ce=new Ke().setFromAxisAngle(B,Pe).multiply(new Ke().setFromAxisAngle(N,J));O.copy(ce).invert();let ie=9,re=-9,me=9,Se=-9,we=9,Ie=!0,Je=(ot,ut)=>(C(ot,ut).applyQuaternion(O),P.z>-.12&&(Ie=!1),[P.x/-P.z,P.y/-P.z]);for(let ot=0;ot<=ue&&Ie;ot++)for(let ut=0;ut<=ge&&Ie;ut++){let Oe=G+(le-G)*ot/ue,Wt=V*pe*ut/ge,[fi,Qi]=Je(Oe,Wt);if(ie=Math.min(ie,fi),re=Math.max(re,fi),me=Math.min(me,Qi),Se=Math.max(Se,Qi),Math.abs(Oe)>U/2/b*1.02||Math.abs(Wt)>z/2/b*1.02)continue;let er=.004,uo=Je(Oe+er,Wt),Ya=Je(Oe,Wt+er),$a=(uo[0]-fi)/er,Za=(Ya[0]-fi)/er,mi=(uo[1]-Qi)/er,la=(Ya[1]-Qi)/er,Ka=$a*$a+Za*Za+mi*mi+la*la,po=$a*la-Za*mi;we=Math.min(we,Math.sqrt(Math.max(0,(Ka-Math.sqrt(Math.max(0,Ka*Ka-4*po*po)))/2)))}if(!Ie)continue;let He=(re-ie+.06)/we,Y=(Se-me+.06)/we;(!he||He*Y<he.a)&&(he={a:He*Y,w:He,t:Y,q:ce,b:[ie-.03,re+.03,me-.03,Se+.03],sv:we})}R.q.copy(he.q),R.b=he.b;let Te=S*(Z||H===1?1:.8);R.w=Math.min(4096,Math.max(16,Math.round(he.w*Te))),R.h=Math.min(4096,Math.max(16,Math.round(he.t*Te)));{let be=W?4:2;R.rt.samples!==be&&(R.rt.dispose(),R.rt.samples=be)}R.rt.setSize(R.w,R.h);{O.copy(he.q).invert();let be=1.045,xe=Math.max(G,-U/2/b*be),Pe=Math.min(le,U/2/b*be),J=z/2/b*be,ce=9,ie=-9,re=9,me=-9;for(let Y=0;Y<=24;Y++)for(let ot=0;ot<=24;ot++){C(xe+(Pe-xe)*Y/24,V*J*ot/24-V*.012).applyQuaternion(O);let ut=P.x/-P.z,Oe=P.y/-P.z;ce=Math.min(ce,ut),ie=Math.max(ie,ut),re=Math.min(re,Oe),me=Math.max(me,Oe)}let Se=R.b,we=R.w/(Se[1]-Se[0]),Ie=R.h/(Se[3]-Se[2]),Je=Math.max(0,Math.floor((ce-Se[0])*we)-3),He=Math.max(0,Math.floor((re-Se[2])*Ie)-3);R.cut=[Je,He,Math.min(R.w,Math.ceil((ie-Se[0])*we)+3)-Je,Math.min(R.h,Math.ceil((me-Se[2])*Ie)+3)-He]}s.vR.value[L].setFromMatrix4(new Ee().makeRotationFromQuaternion(O.copy(he.q).invert())),s.vB.value[L].set(he.b[0],he.b[2],1/(he.b[1]-he.b[0]),1/(he.b[3]-he.b[2]))});let I=R=>Math.min(4096,Math.max(16,Math.round(R)));for(let R of l)R.setSize(Math.max(16,Math.round(U/5)),Math.max(16,Math.round(z/5)));for(let R of[h,u])R.setSize(Math.max(16,Math.round(U/3)),Math.max(16,Math.round(z/3)));let _=X*Math.max(.7,q.scale);a.setSize(I(U*_),I(z*_)),M.vmRes.value.set(a.width,a.height),j=!0},arms(W){let $=t.matrixWorldInverse.copy(t.matrixWorld).invert(),X=q.back,Z=new D(0,0,-1),Q=new Ke,pe=new Ee,oe=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/U,2/z);for(let S of q.rig){let T=S.wrist.clone().applyMatrix4($),N=T.length(),B=T.clone().divideScalar(N),P=Math.min(1.15,Math.acos(It.clamp(-B.z,-1,1)));Q.setFromUnitVectors(B,Z);let O=b*q.kick*(1+Math.tan(P/2)**2)/Math.max(.4,N),C=q.toScreen(S.wrist,new D),I=C.x/U*2-1,_=1-C.y/z*2;S.u.vmR.value.setFromMatrix4(pe.makeRotationFromQuaternion(Q)),S.u.vmP.value.set(O,X,N),S.u.vmA.value.set(I,_),S.u.vmE.value.copy(S.elbow).applyMatrix4($).applyQuaternion(Q),S.u.vmS.value.copy(S.shoulder).applyMatrix4($).applyQuaternion(Q);{let R=S.u.vmE.value,L=S.u.vmS.value,H=Math.max(.12,X-R.z),V=O*(N+X)*2/U,G=O*(N+X)*2/z,le=.13*V/H,ue=.13*G/H,ge=.72,he=()=>{let Te=1/(H*(1-ge)),be=I+L.x*Te*V,xe=_+L.y*Te*G;return S.end=[be,xe],Math.abs(be)>1.02+le||Math.abs(xe)>1.02+ue};for(;!he()&&ge<.985;)ge+=.008;S.u.vmC.value=ge,S.out=he()}for(let R of["tip","wrist","elbow"]){ne.copy(S[R]).applyMatrix4($).applyQuaternion(Q);let L=O*(N+X)/Math.max(.2,X-ne.z),H=(I*U/2+ne.x*L)/b,V=(_*z/2+ne.y*L)/b,G=ee[oe]??={x:H,y:V,vx:0,vy:0};q.freeze?G.vx=G.vy=0:W>0&&(G.vx=j?0:(H-G.x)/W,G.vy=j?0:(V-G.y)/W),G.x=H,G.y=V,s.pt.value[oe++].set(H,V,G.vx*q.shutterArms,G.vy*q.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(W=1/60){let $=q.rig?q.rig.flatMap(S=>S.mats):[];if(!k){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let X=t.near,Z=t.far;for(let S of $)S.colorWrite=!1,S.depthWrite=!1;M.vmOn.value=0;let Q=q.kick>.985&&q.rush<=0&&q.shutter<=0&&!q.freeze&&!q.rings.some(S=>S.w>0),pe=!0,oe=q.rig?q.rig.flatMap(S=>S.meshes||[]):[];for(let S of E){if(!S.on)continue;let T=S.cam,N=S.b;if(T.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(S.q)),T.matrixWorldInverse.copy(T.matrixWorld).invert(),T.projectionMatrix.makePerspective(N[0]*X,N[1]*X,N[3]*X,N[2]*X,X,Z),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.near=X,T.far=Z,!pe&&!q.warm){w.setFromProjectionMatrix(A.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let B of q.cull)B.o.visible=w.intersectsSphere(B.s);for(let B of oe)B.visible=!1}pe=!1,Q&&S.rt.scissor.set(...S.cut),S.rt.scissorTest=Q,n.setRenderTarget(S.rt),n.render(e,T),n.shadowMap.needsUpdate=!1}for(let S of q.cull)S.o.visible=!0;for(let S of oe)S.visible=!0;for(let S of $)S.colorWrite=!0,S.depthWrite=!0;if(s.hasArms.value=q.rig?1:0,q.rig){q.arms(W),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(q.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let S=e.background,T=n.getClearAlpha(),N=n.getClearColor(new Ne);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=S,n.setClearColor(N,T)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!q.freeze||j)&&(s.eye0.value.copy(j?t.position:te),s.rot0.value.copy(j?s.rot.value:ae),s.shut.value=W>0?q.shutter/Math.max(W,1/240):0),te.copy(t.position),ae.copy(s.rot.value),j=!1,s.kick.value=q.kick,s.rush.value=q.rush,s.hit.value=q.hit,s.cap.value=q.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(q.focus);{p.material=d,n.setRenderTarget(h),n.render(v,y),p.material=m;for(let[S,T,N,B]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=S.texture,c.step.value.set(N/h.width,B/h.height),n.setRenderTarget(T),n.render(v,y);s.haze.value=h.texture,p.material=f,n.setRenderTarget(l[0]),n.render(v,y),p.material=m;for(let S of[1,2.6])for(let[T,N,B,P]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[T].texture,c.step.value.set(B*S/l[0].width,P*S/l[0].height),n.setRenderTarget(l[N]),n.render(v,y);p.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,y)},toScreen(W,$,X){if(t.updateMatrixWorld(),!k)return $.copy(W).project(t),$.set(($.x+1)/2*U,(1-$.y)/2*z,0);$.copy(W).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let Z=$.length(),Q=Math.acos(It.clamp(-$.z/Z,-1,1)),pe=2*Math.tan(Math.min(Q,2.5)/2),oe=Math.hypot($.x,$.y)+1e-9,S=$.x/oe*pe,T=$.y/oe*pe;return X?.set(S,T),$.set(U/2+S*b*q.kick,z/2-T*b*q.kick,0)}};return q}var Ia=8,Kr=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),Z0=new kr(new Uint8Array(4*Ia).fill(128),1,1,Ia);Z0.needsUpdate=!0;var qn={mic:{value:Z0},relief:{value:0},ampio:{value:1}},Da=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform float relief,ampio;
 const vec3 LUX=vec3(0.,10.5,-3.75);
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=normalize(LUX-p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,_p=null,Rh=()=>_p||(_p=(async()=>{let n=await fetch("./micro.webp?v=31");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*Ia;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*Ia).data,s=new Uint8Array(t*t*Ia*4),o=t-1;for(let c=0;c<Ia;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,f=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let p=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(f+v)*4])*1.5,x=p*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[p*4],s[x+3]=255}}}i.width=i.height=1;let l=new kr(s,t,t,Ia);l.format=Kt,l.wrapS=l.wrapT=xn,l.minFilter=Ti,l.magFilter=sn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,qn.mic.value=l})().catch(n=>{throw _p=null,n}));var Ua=-3.75,qs=2.43,Jr={netOn:{value:0},netCol:{value:new Ne(.05,.04,.12)}};function K0(n,e){let t=new tn;t.visible=!1,t.position.z=Ua,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(A,b)=>(A.onBeforeCompile=U=>{Object.assign(U.uniforms,i),U.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(b?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${b?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},A.customProgramCacheKey=()=>"rete"+b,A),a=A=>(Object.assign(A,{transparent:!0,depthWrite:!1,blending:Jc,blendSrc:eh,blendDst:Ko,blendSrcAlpha:Qc,blendDstAlpha:Ko}),A),s=e(256,256,(A,b,U)=>{A.clearRect(0,0,b,U),A.fillStyle="#fff";for(let z=0;z<4;z++)A.fillRect(z*64,0,5,U),A.fillRect(0,z*64,b,5);A.fillStyle="rgba(255,255,255,1)";for(let z=0;z<4;z++)for(let k=0;k<4;k++)A.beginPath(),A.arc(z*64+2.5,k*64+2.5,5.5,0,7),A.fill()});s.wrapS=s.wrapT=xn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new dt({map:s,color:"#0c0d11",roughness:.7,side:Et}),0)),l=e(128,128,(A,b,U)=>{A.fillStyle="#f3f2ec",A.fillRect(0,0,b,U);for(let z=0;z<b;z+=4)A.fillStyle=`rgba(60,60,70,${.05+.05*(z/4%2)})`,A.fillRect(z,0,2,U),A.fillRect(0,z,b,2)});l.wrapS=l.wrapT=xn,l.repeat.set(120,1);let c=r(new dt({map:l,roughness:.75,side:Et}),0),h=(A,b,U,z,k=0,j=120,ne=2)=>{let K=new Ge(new Ft(b,U,j,ne),A);return K.position.set(0,z,k),t.add(K),K},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let A of[-.006,.006])h(c,9.5,.07,qs-.035,A);let d=h(c,9.5,.05,1.43),f=new dt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new dt({color:"#2b1d78",roughness:.55}),v=new dt({color:"#23262d",roughness:.5,metalness:.5}),p=(A,b,U,z,k)=>{let j=new Ge(new gr(A,A,b,24),k);return j.position.set(U,z,0),j.castShadow=!0,t.add(j),j};for(let A of[-1,1]){p(.045,2.55,A*5.15,1.275,f),p(.13,1.95,A*5.15,.98,m);for(let U of[2.4,1.43]){let z=new Ge(new gr(.006,.006,.42,8),v);z.rotation.z=Math.PI/2,z.position.set(A*4.95,U,0),t.add(z)}for(let U=0;U<18;U++){let z=new Ge(new gr(.005,.005,.1,8),new dt({color:U%2?"#f4f4f0":"#d3202c",roughness:.4}));z.position.set(A*4.5,1.48+U*.1,.02),t.add(z)}let b=new Ge(new Ft(.05,1),c);b.position.set(A*4.5,1.93,.008),t.add(b)}let g=e(2048,512,(A,b,U)=>{let z=A.createLinearGradient(0,0,0,U);z.addColorStop(0,"#2a1d63"),z.addColorStop(1,"#150f36"),A.fillStyle=z,A.fillRect(0,0,b,U);for(let k=0;k<9e3;k++)A.fillStyle=`rgba(${k%2?"255,255,255":"0,0,0"},.028)`,A.fillRect(Math.random()*b,Math.random()*U,2,1);A.fillStyle="#cbbdff",A.globalAlpha=.9,A.fillRect(0,26,b,5),A.fillRect(0,U-34,b,5),A.globalAlpha=1,A.textAlign="center",A.textBaseline="middle",A.fillStyle="#fff",A.font='italic 900 300px "Sofia Extra",sans-serif',A.fillText("MIA!",b/2,U/2+16),A.fillStyle="#3dffa0",A.font='italic 900 74px "Sofia Extra",sans-serif';for(let k of[-1,1])A.fillText("PALLA NASCOSTA",b/2+k*640,U/2+8)});g.anisotropy=16;let y=new Ft(9.5,2.4,240,40),x=y.attributes.position;for(let A=0;A<x.count;A++){let b=x.getX(A),U=.5-x.getY(A)/2.4,z=Math.abs(Math.sin(b*Math.PI/.95));x.setZ(A,.05*U*Math.sin(b*4.1)+.03*(.2+U)*Math.sin(b*11.3+U*1.5)+.016*Math.sin(b*23+2*U)),x.setY(A,x.getY(A)-.03*z*(1-U)**2)}y.computeVertexNormals();let M=r(new dt({map:g,roughness:.86,side:Et}),1),E=new Ge(y,M);E.position.set(0,1.215,.03),E.castShadow=!0,t.add(E);let w={group:t,veil:E,set black(A){m.color.set(A?"#12141b":"#2b1d78")},get mode(){return Jr.netOn.value},set mode(A){Jr.netOn.value=A,t.visible=A>0,E.visible=A>1,u.visible=d.visible=A<2},hit(A,b){i.hitAt.value.copy(A),i.amp.value=b,i.tm.value=0},update(A){i.tm.value+=A,i.clock.value+=A}};return w.mode=0,w}var ft=-22,qi=11,Ue=11,Wi=(ft+qi)/2,Xn=qi-ft,ll=9.6,In={feet:Array.from({length:4},()=>new et(0,-9,0,.16)),him:new et(0,0,-7.5,1.78),ball:new et(0,-9,0,.105)};function ax(){let t=new Uint16Array(49152),i=[];for(let o=ft+3.7;o<qi;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=ft+2;l<qi;l+=3)i.push([o*Ue,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,ft,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let f=[0,0,0];for(let m of i){let v=m[0]-o,p=m[1]-l,g=m[2]-c,y=v*v+p*p+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+p*u+g*d)/x),E=Math.max(0,-(v*m[3]+p*m[4]+g*m[5])/x),w=M*E/y*m[9];f[0]+=w*m[6],f[1]+=w*m[7],f[2]+=w*m[8]}return f},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let f=0;f<3;f++)t[d+f]=Ns.toHalfFloat(h[f]+u[f]);t[d+3]=Ns.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ue+2*Ue*c,d=ft+Xn*h,f=ft+Xn*c,m=ll*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,ll-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ue+.05,m,f,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,ft+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Wn(t,256,48,Kt,Rn);return s.minFilter=s.magFilter=sn,s.needsUpdate=!0,s}var _r=.125,Mp=-11.25,bp=-.25,Sp=-22.25,Lh=180,Ph=84,wp=268;function sx(n){let e=new Uint8Array(Lh*Ph*wp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let f=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...f)||1e-6;l.push(m/2),o.push(f.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-Mp)/_r)),Math.max(0,Math.ceil((s[1]-c[1]-bp)/_r)),Math.max(0,Math.ceil((s[2]-c[2]-Sp)/_r))],u=[Math.min(Lh-1,Math.floor((s[0]+c[0]-Mp)/_r)),Math.min(Ph-1,Math.floor((s[1]+c[1]-bp)/_r)),Math.min(wp-1,Math.floor((s[2]+c[2]-Sp)/_r))];for(let d=h[2];d<=u[2];d++)for(let f=h[1];f<=u[1];f++){let m=Sp+d*_r-s[2],v=bp+f*_r-s[1],p=(d*Ph+f)*Lh+h[0];for(let g=h[0];g<=u[0];g++,p++){let y=Mp+g*_r-s[0],x=0,M=-9;for(let A=0;A<3;A++){let b=Math.abs(y*o[A][0]+v*o[A][1]+m*o[A][2])-l[A];b>0&&(x+=b*b),b>M&&(M=b)}let E=M>0?Math.sqrt(x):M,w=(E+.2)*255;w<e[p]&&(e[p]=w<0?0:w)}}}let i=new Ms(e,Lh,Ph,wp);return i.format=Us,i.type=Ai,i.minFilter=i.magFilter=sn,i.unpackAlignment=1,i.needsUpdate=!0,i}var Tp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,ox=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(ft+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-ft-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ue}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-ft-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ue}.)/${2*Ue}.,z=(p.z+${-ft}.)/${Xn}.,y=p.y/${ll};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ue}.-abs(p.x),.50,n.x)*corner(p.z+${-ft}.,.50,n.z)*corner(${qi}.-p.z,.5,n.z)*corner(${ll}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ue}.:-${Ue}.)-o.x)/r.x,tz=((r.z>0.?${qi}.:${ft}.)-o.z)/r.z,ty=(${ll}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-ft-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-ft-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function J0(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:ax()},feet:{value:In.feet},him:{value:In.him},balls:{value:In.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...Jr},r=(_,R=0,L=null,H=[6,3,1,6][R],V=!1)=>(_.userData={kind:R,cls:H,surf:V},_.onBeforeCompile=G=>{Object.assign(G.uniforms,i,qn,{cls:{value:H}}),L&&(G.uniforms.tint={value:new Ne(L)}),G.vertexShader=(V?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+G.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${V?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),G.fragmentShader="uniform float zone;"+(V?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+ox+Da+(R===1?"uniform sampler2D planks,boards,wear;"+(L?"uniform vec3 tint;":""):"")+`
`+G.fragmentShader.replace("#include <roughnessmap_fragment>",V?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",V?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Tp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${L?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ue}.)/${2*Ue}.,(vW.z+${-ft}.)/${Xn}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ue-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][R]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${R===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${R===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+R+!!L+V,_),a=(_,R,L={},H=0,V)=>r(new dt({color:_,roughness:R,...L}),H,null,V),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),f=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Et},0,6),v=a("#8c97a8",.5,{},0,0),p=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new Hn({color:new Ne("#cfe0ff").multiplyScalar(1.7)}),x=new Hn({color:new Ne("#fff6e0").multiplyScalar(5)}),M=new Map,E=new Ee,w=new Ke,A=new on,b=(_,R,L,H,V,G,le,ue=0,ge=0,he=!1)=>{let Te=_.uuid+he;M.has(Te)||M.set(Te,{mat:_,cast:he,list:[]}),M.get(Te).list.push(E.compose(new D(V,G,le),w.setFromEuler(A.set(ge,0,ue)).clone(),new D(R,L,H)).clone())},U,z=e(512,1024,(_,R,L)=>{U=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,R,L)},!1),k=e(1024,2048,(_,R,L)=>{for(let H=0;H<R;H+=64)for(let V=-600;V<L;){let G=320+t()*620,le=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${le}%)`,_.fillRect(H,V,64,G),U.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,U.fillRect(H/2,V/2,32,G/2),U.fillStyle="rgb(128,128,255)",U.fillRect(H/2,V/2,32,1),U.fillRect(H/2,V/2,1,G/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(H,V,64,2.5),_.fillRect(H,V,2,G);for(let ue=0;ue<26;ue++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(H+t()*62,V+t()*G*.7,1+t(),G*(.15+t()*.5));V+=G}});k.wrapS=k.wrapT=xn,k.anisotropy=16,z.wrapS=z.wrapT=xn,z.anisotropy=16,i.planks.value=k,i.boards.value=z,i.wear.value=e(1408,2112,(_,R,L)=>{_.fillStyle="#000",_.fillRect(0,0,R,L),_.globalCompositeOperation="lighter";let H=R/(2*Ue),V=le=>(le+Ue)*H,G=le=>(le-ft)*H;_.lineCap="round";for(let le=0;le<520;le++){let ue=t()<.7,ge=ue?(t()+t()-1)*3.2:(t()-.5)*10,he=ue?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Te=t()*6.28,be=.05+t()*.32,xe=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(V(ge),G(he)),_.quadraticCurveTo(V(ge+Math.cos(Te)*be/2-Math.sin(Te)*xe),G(he+Math.sin(Te)*be/2+Math.cos(Te)*xe),V(ge+Math.cos(Te)*be),G(he+Math.sin(Te)*be)),_.stroke()}for(let le=0;le<46;le++){let ue=V((t()-.5)*9),ge=G(-16+t()*22),he=_.createRadialGradient(ue,ge,0,ue,ge,9);he.addColorStop(0,"rgba(255,0,0,.13)"),he.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=he,_.fillRect(ue-9,ge-9,18,18)}_.fillStyle="#0f0";for(let[le,ue,ge]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(V(le),G(ue)),_.rotate(ge),_.fillRect(-.16*H,-.024*H,.32*H,.048*H),_.restore()},!1);let j=new Map,ne=(_,R,L,H,V)=>{_.rotateX(-Math.PI/2).translate(L,H,V),j.has(R)||j.set(R,[]),j.get(R).push(_)},K=_=>{let R=new it,L=[],H=0;for(let V of _){for(let G of V.index.array)L.push(G+H);H+=V.attributes.position.count}for(let[V,G]of[["position",3],["normal",3],["uv",2]]){let le=new Float32Array(H*G),ue=0;for(let ge of _)le.set(ge.attributes[V].array,ue),ue+=ge.attributes[V].array.length;R.setAttribute(V,new qe(le,G))}return R.setIndex(L),R};ne(new Ft(2*Ue,Xn),r(new dt({roughness:1}),1),0,0,Wi);let te=r(new dt({roughness:1}),1,"#235089"),ae=r(new dt({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])ne(new Ft(Ue-5.2,Xn),te,_*(5.2+(Ue-5.2)/2),.0015,Wi);let ee=(_,R,L,H)=>ne(new Ft(L,H),ae,_,.004,R);for(let _ of[-4.5,4.5])ee(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])ee(0,_,9.05,.055);for(let _ of[-1,1])ee(_*5.2,Wi,.05,Xn);ne(new Es(1.8,72),te,0,.0025,-7.5),ne(new qr(1.78,1.835,90),ae,0,.0045,-7.5),ne(new qr(1.78,1.835,90),ae,0,.0045,1.2),ne(new qr(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),ae,0,.0045,-1.6),b(s,2*Ue,9.5,.2,0,4.75,ft-.1),b(s,2*Ue,9.5,.2,0,4.75,qi+.1);for(let _ of[-1,1]){b(s,.2,9.5,Xn,_*(Ue+.1),4.75,Wi),b(o,.05,1.5,Xn,_*(Ue-.01),2.55,Wi);for(let R=ft+2;R<qi;R+=3)b(y,.06,1.9,2.3,_*(Ue-.02),6,R),b(h,.1,2,.07,_*(Ue-.05),6,R),b(h,.1,.07,2.4,_*(Ue-.05),6.95,R),b(h,.1,.07,2.4,_*(Ue-.05),5.05,R),b(d,.28,9.5,.34,_*(Ue-.12),4.75,R+1.5)}b(o,2*Ue,1.5,.05,0,2.55,ft+.02);for(let _=-Ue+.8;_<Ue;_+=1.6)b(l,1.54,1.8,.16,_,.9,ft+.1);for(let _=ft+1;_<qi;_+=2)b(l,.14,1.8,1.93,-Ue+.08,.9,_);for(let _=-8;_<=8;_+=4)b(y,2.6,1.3,.06,_,6.2,ft+.03),b(h,.07,1.3,.1,_,6.2,ft+.06);for(let _ of[-7,-5.5,5.5,7]){for(let R of[-.45,.45])b(c,.07,3,.07,_+R,1.5,ft+.26);for(let R=.3;R<3;R+=.2)b(c,.9,.045,.045,_,R,ft+.29)}let q=null,W=[],$=(_,R)=>{let L=new Ts([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(ge=>new D(ge[0],ge[1],0))),H=R.length-1,V=[],G=[];for(let ge of[0,1])for(let he=0;he<=_;he++){let Te=L.getPoint(he/_),be=L.getTangent(he/_),xe=-be.y,Pe=be.x;for(let J=0;J<=H;J++){let ce=R[J],ie=he/_,re=.215*(1-.16*Math.pow(Math.abs(ie*2-1),6)),me=.028*ce*ce,Se=(ge?-.013:.013)*(1-Math.pow(Math.abs(ce),8))+me;V.push(Te.x+xe*Se,Te.y+Pe*Se,ce*re)}}let le=(ge,he,Te)=>ge*(_+1)*(H+1)+he*(H+1)+Te;for(let ge=0;ge<_;ge++)for(let he=0;he<H;he++)G.push(le(0,ge,he),le(0,ge,he+1),le(0,ge+1,he),le(0,ge,he+1),le(0,ge+1,he+1),le(0,ge+1,he),le(1,ge,he),le(1,ge+1,he),le(1,ge,he+1),le(1,ge,he+1),le(1,ge+1,he),le(1,ge+1,he+1));let ue=new it;return ue.setAttribute("position",new De(V,3)),ue.setIndex(G),ue.computeVertexNormals(),ue},X=$(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),Z=$(12,[-1,-.86,0,.86,1]),Q=null;for(let _=0;_<4;_++){b(d,.9,.42*(_+1),24,Ue-.55-(3-_)*.9,.21*(_+1),-8);for(let R=-19.4;R<3.6;R+=.56)t()>.05&&W.push(E.makeTranslation(Ue-.62-(3-_)*.9,.42*(_+1),R).clone())}{let _=Q=new ki(Z,m,W.length);W.forEach((R,L)=>_.setMatrixAt(L,R)),_.receiveShadow=!0,_.computeBoundingSphere(),n.add(_);for(let R of W){let L=new D().setFromMatrixPosition(R);b(h,.05,.24,.05,L.x,L.y+.12,L.z)}}for(let _=0;_<4;_++)b(h,.012,.05,24,Ue-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)b(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])b(u,.045,.045,23.9,7.36,_,-8);let pe=(_,R,L,H,V,G,le,ue=0)=>{let ge=e(1024,Math.round(1024*R/_),le),he=ue?new Hn({map:ge,color:new Ne(ue,ue,ue)}):r(new dt({map:ge,roughness:.7})),Te=new Ge(new Ft(_,R),he);return Te.position.set(L,H,V),Te.rotation.y=G,n.add(Te),Te};b(h,3.3,1.5,.14,0,4.35,ft+.12),pe(3.1,1.32,0,4.35,ft+.2,0,(_,R,L)=>{_.fillStyle="#07090d",_.fillRect(0,0,R,L),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",R-190,62),_.fillText("SET",R/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",R-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",R/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",R/2,330)},1.5);{let L=Ue-.33,H=4.05,V=-8.5,G;G=e(4096,369,(he,Te,be)=>{let xe=he.createLinearGradient(0,0,0,be);xe.addColorStop(0,"#14305f"),xe.addColorStop(1,"#0e2349"),he.fillStyle=xe,he.fillRect(0,0,Te,be),he.lineCap="round";for(let J=0;J<70;J++){let ce=J<35,ie=ce?t()*430:Te-430+t()*330,re=t()*be,me=60+t()*170;he.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,he.lineWidth=2+t()*9,he.beginPath(),he.moveTo(ie,re),he.quadraticCurveTo(ie+me*.5,re-30-t()*30,ie+me,re-40-t()*60),he.stroke()}he.fillStyle="#f4f3ee",he.fillRect(0,14,Te,8),he.fillRect(0,be-22,Te,8),he.textAlign="center",he.textBaseline="middle",he.font='900 214px "Arial Black",Impact,system-ui,sans-serif',he.fillText("PAPIRO VOLLEY",Te/2,be/2-34),he.font="800 78px system-ui,sans-serif",he.fillText("F I U M E F R E D D O",Te/2,be-66);let Pe=new Image;Pe.onload=()=>{let ce=322*Pe.width/Pe.height;for(let ie of[Te/2-1215,Te/2+1215])he.save(),he.shadowColor="rgba(0,0,0,.45)",he.shadowBlur=14,he.shadowOffsetY=5,he.drawImage(Pe,ie-ce/2,(be-322)/2,ce,322),he.restore();G.needsUpdate=!0},Pe.src="./logo.webp"});let le=new Ft(15,1.35,180,8),ue=le.attributes.position;for(let he=0;he<ue.count;he++){let Te=ue.getX(he),be=ue.getY(he),xe=.5-be/1.35,Pe=Math.cos((Te+V*0)/3*6.283);ue.setZ(he,.022*Math.sin(Te*5.3+xe*1.2)*(.35+xe)+.03*xe*Math.sin(Te*1.7)),ue.setY(he,be-.035*(1+Pe)*.5*(1-xe*.4))}le.computeVertexNormals(),G.anisotropy=16;let ge=new Ge(le,r(new dt({map:G,roughness:.72,side:Et})));ge.position.set(L,H,V),ge.rotation.y=-Math.PI/2,n.add(ge),b(u,.03,.03,15+.2,L-.005,H+1.35/2-.01,V),q=[.05,1.35,15,L+.01,H,V]}for(let _ of[-9.4,9.4]){b(h,1.9,2.25,.1,_,1.12,ft+.22);for(let R of[-.44,.44])b(v,.84,2.08,.06,_+R,1.06,ft+.27),b(u,.62,.05,.06,_+R,1.02,ft+.33);pe(.62,.26,_,2.44,ft+.24,0,(R,L,H)=>{R.fillStyle="#0c8f4c",R.fillRect(0,0,L,H),R.fillStyle="#fff",R.textAlign="center",R.textBaseline="middle",R.font="800 230px system-ui,sans-serif",R.fillText("USCITA",L/2,H/2+12)},1.35)}for(let _ of[-16,-3]){b(p,.05,1.05,1.8,-Ue+.62,3.35,_),b(h,.055,.05,1.84,-Ue+.62,3.86,_),b(h,.055,.05,1.84,-Ue+.62,2.84,_);for(let L of[-.6,.6])b(u,.6,.06,.06,-Ue+.32,3.35,_+L);let R=new Ge(new Cs(.225,.012,8,28),g);R.rotation.x=Math.PI/2,R.position.set(-Ue+.9,3.05,_),n.add(R)}{for(let V of[-.42,.42])for(let G of[-.3,.3])b(u,.03,.95,.03,-8.6+G,.55,-7.2+V),b(h,.05,.07,.05,-8.6+G,.05,-7.2+V);for(let V of[.42,1.02])for(let G of[-.42,.42])b(u,.62,.025,.025,-8.6,V,-7.2+G);for(let V of[.42,1.02])for(let G of[-.3,.3])b(u,.025,.025,.86,-8.6+G,V,-7.2);let L=[];for(let V=0;V<2;V++)for(let G=0;G<3;G++)for(let le=0;le<4;le++)L.push([-8.6-.2+G*.2+V*.03,.52+V*.19,-7.2-.31+le*.207]);let H=new ki(new ci(.103,20,14),r(new dt({map:e(256,128,(V,G,le)=>{V.fillStyle="#e8a623",V.fillRect(0,0,G,le),V.strokeStyle="#17206b",V.lineWidth=26;for(let ue=0;ue<4;ue++)V.beginPath(),V.moveTo(ue*G/4,-10),V.bezierCurveTo(ue*G/4+60,le*.35,ue*G/4-20,le*.65,ue*G/4+40,le+10),V.stroke()}),roughness:.5})),L.length);L.forEach((V,G)=>H.setMatrixAt(G,E.compose(new D(...V),w.setFromEuler(A.set(G*1.7,G*2.3,G)).clone(),new D(1,1,1)))),H.computeBoundingSphere(),n.add(H)}let oe=e(256,256,(_,R)=>{for(let L=0;L<R;L+=16){let H=_.createLinearGradient(L,0,L+16,0);H.addColorStop(0,"#868c96"),H.addColorStop(.35,"#b2b8c0"),H.addColorStop(.6,"#a2a8b0"),H.addColorStop(1,"#848a94"),_.fillStyle=H,_.fillRect(L,0,16,R)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,R,3)});oe.wrapS=oe.wrapT=xn,oe.repeat.set(11,9);let S=r(new dt({map:oe,color:"#aeb6c2",roughness:.8}),0,null,4);for(let _ of[-1,1]){let R=new Ge(new Ft(Ue+.4,Xn),S);R.rotation.set(Math.PI/2,_*.13,0,"XYZ"),R.position.set(_*Ue/2,9.35,Wi),n.add(R)}let T=_=>9.95-Math.abs(_)*.13,N=(_,R,L,H,V,G)=>b(u,Math.hypot(L-_,H-R),G,G,(_+L)/2,(R+H)/2,V,Math.atan2(H-R,L-_));for(let _=ft+2;_<=qi;_+=3.4){N(-Ue,T(Ue),0,T(0),_,.13),N(0,T(0),Ue,T(Ue),_,.13),N(-Ue,7.9,Ue,7.9,_,.12);for(let R=-Ue,L=0;R<Ue-.1;R+=1.57,L++)N(R,L%2?T(R):7.9,Math.min(Ue,R+1.57),L%2?7.9:T(Math.min(Ue,R+1.57)),_,.055);for(let R of[-6,0,6])b(h,1.1,.08,.5,R,7.55,_+1.7),b(x,.95,.02,.38,R,7.5,_+1.7)}for(let _ of[-7,-3,3,7])b(u,.09,.09,Xn,_,8.6,Wi);b(f,.75,.6,Xn,-4.6,8.35,Wi);for(let _ of[-1,1])b(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);b(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let B=new pr(1,1,1);for(let[_,R]of j){let L=new Ge(K(R),_);L.receiveShadow=!0,n.add(L)}let P=new Map,O=new Hn;for(let _ of M.values()){let R=_.mat.userData,L=_.mat.isMeshBasicMaterial?"luci":R.kind+"/"+_.cast;P.has(L)||P.set(L,{cast:_.cast,kind:R.kind,luci:L==="luci",L:[]}),P.get(L).L.push(_)}for(let _ of P.values()){let R=_.L.reduce((le,ue)=>le+ue.list.length,0),L=B.clone(),H=new Float32Array(R*3),V=new ki(L,_.luci?O:r(new dt,_.kind,null,0,!0),R),G=0;for(let{mat:le,list:ue}of _.L)for(let ge of ue)V.setMatrixAt(G,ge),V.setColorAt(G,le.color),H.set([le.roughness||0,le.metalness||0,le.userData.cls||0],G*3),G++;_.luci||L.setAttribute("aS",new Oi(H,3)),V.receiveShadow=!0,V.castShadow=_.cast,V.computeBoundingSphere(),n.add(V)}let C=[];for(let{list:_}of M.values())C.push(..._);let I=(_,R,L,H,V,G,le=0)=>C.push(new Ee().compose(new D(H,V,G),new Ke().setFromEuler(new on(0,0,le)),new D(_,R,L)));for(let _ of W){let R=new D().setFromMatrixPosition(_);I(.4,.05,.42,R.x-.03,R.y+.245,R.z),I(.05,.32,.42,R.x+.215,R.y+.43,R.z)}I(.6,.42,.82,-8.6,.7,-7.2),I(...q),I(2*Ue+1,.4,Xn+1,0,-.2,Wi);for(let _ of[-1,1])I(Ue+.6,.3,Xn+1,_*Ue/2,9.53,Wi,-_*.13);return i.field.value=sx(C),{set vicino(_){Q.geometry=_?X:Z},set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,O.color.setScalar(1-.93*_)}}}var ng={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona"},Ih=-3.75,Q0=1.72,eg=12,tg="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function lx(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),f=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,f),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-f,d-f,2*f,2*f)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,f=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,p=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(f)),c.quadraticCurveTo(s(m+Math.cos(v)*p/2-Math.sin(v)*g),o(f+Math.sin(v)*p/2+Math.cos(v)*g),s(m+Math.cos(v)*p),o(f+Math.sin(v)*p)),c.stroke()}},!1);return l.flipY=!1,l}function ig(n,e){let t=new tn;t.visible=!1,n.add(t);let i=(p=[90,90,90,255])=>{let g=new Wn(new Uint8Array(p),1,1);return g.needsUpdate=!0,g},r=(()=>{let p=new Wn(new Float32Array(4).fill(1),1,1,Kt,Cn);return p.needsUpdate=!0,p})(),a={pano:{value:i()},zone:{value:0},half_:{value:new ve(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:lx(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},feet:{value:In.feet},him:{value:In.him},balls:{value:In.ball},...Jr},s="mix(1.,.10,zone)",o=new Gt({uniforms:a,side:Et,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone;${tg}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Ih.toFixed(2)}))<half_.y)discard;
    gl_FragColor=vec4(hdr(texture2D(pano,vUv).rgb)*${s},1.);}`}),l=new dt({roughness:1});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a,qn),p.vertexShader=`varying vec3 vW;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=`varying vec3 vW;${Da}uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,zone,vmax,span,netOn;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${tg}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Q0},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Ih.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+p.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Tp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Ih.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}`)},l.customProgramCacheKey=()=>"campo";let c=new Ge(new Ft(1,1),l);c.rotation.x=-Math.PI/2,c.position.z=Ih,c.receiveShadow=!0,t.add(c);let h=Array.from({length:eg},()=>{let p=new Ge(new it,o);return p.geometry.setAttribute("position",new De([0,0,-5,.1,0,-5,0,.1,-5],3)),p.geometry.setAttribute("uv",new De([0,0,0,0,0,0],2)),t.add(p),p});function u(p){let g=Math.min(144,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=5,E=()=>(M=M*16807%2147483647)/2147483647,w=e(y,x,A=>{let b=.0715*g;for(let ee=0,q=0;ee<y;ee+=b,q++)for(let W=-E()*.5*g;W<x;){let $=(.38+E()*.16)*g,X=E();A.fillStyle=`hsl(${29+E()*5},${29+E()*8}%,${X<.1?56+E()*4:X>.88?72+E()*3:63+E()*6}%)`,A.fillRect(ee,W,b+.6,$+.6);for(let Z=0;Z<4;Z++)A.fillStyle=`rgba(${E()<.6?"120,78,40":"255,236,205"},${.04+E()*.08})`,A.fillRect(ee+E()*b,W,1,$);A.fillStyle="rgba(74,44,20,.34)",A.fillRect(ee,W,b,.8),A.fillStyle="rgba(74,44,20,.22)",A.fillRect(ee,W,.7,$),W+=$}let U=ee=>(ee+p.FX)*g,z=ee=>(ee+p.FZ)*g,k=(ee,q,...W)=>{A.strokeStyle=ee,A.lineWidth=q*g,A.beginPath(),W.forEach(([$,X],Z)=>Z?A.lineTo(U($),z(X)):A.moveTo(U($),z(X))),A.stroke()},j=(ee,q,W,$,X,Z,Q)=>{A.strokeStyle=ee,A.lineWidth=q*g,A.beginPath(),A.arc(U(W),z($),X*g,Z,Q),A.stroke()},ne="rgba(95,112,128,.38)",K="rgba(100,140,178,.55)",te="#eeece4",ae="#b02a33";for(let ee of[-1.9,1.9])k(ne,.035,[ee,-7.5],[ee,7.5]);k(K,.05,[-1,6.4],[-1,-3.2]),k(K,.05,[1.1,5.9],[1.1,-3.8]),k(ne,.035,[-4.5,5.4],[4.4,5.4]),k(ne,.035,[-4.5,-5.4],[4.4,-5.4]),k(te,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),k(te,.05,[-7.25,0],[7.25,0]),j(te,.05,0,0,1.8,0,7);for(let ee of[-1,1]){let q=ee*12.65,W=ee*(12.65-5.8);k(te,.05,[-2.45,q],[-2.45,W],[2.45,W],[2.45,q]),j(te,.05,0,W,1.8,ee>0?Math.PI:0,ee>0?2*Math.PI:Math.PI);let $=ee*(12.65-1.575),X=6.75,Z=Math.acos(6.6/6.75);k(te,.05,[-6.6,q],[-6.6,$-ee*6.75*Math.sin(Z)]),k(te,.05,[6.6,q],[6.6,$-ee*6.75*Math.sin(Z)]),ee>0?j(te,.05,0,$,X,Math.PI+Z,2*Math.PI-Z):j(te,.05,0,$,X,Z,Math.PI-Z),j(te,.05,0,$,1.25,ee>0?Math.PI:0,ee>0?2*Math.PI:Math.PI);for(let Q of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])k(te,.05,[Q*2.45,ee*(12.65-S)],[Q*2.6,ee*(12.65-S)]);A.fillStyle=te;let pe=Q>0?2.45:-2.61,oe=ee>0?12.65-2.6:-12.65+2.2;A.fillRect(U(pe),z(oe),.16*g,.4*g),k(te,.05,[Q*7.25,ee*4.3],[Q*7.4,ee*4.3])}}k(ae,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let ee of[-1,1]){k(ae,.055,[-4.5,ee*3],[4.5,ee*3]);for(let q of[-1,1])for(let W=0;W<5;W++)k(ae,.055,[q*(4.7+W*.35),ee*3],[q*(4.85+W*.35),ee*3])}});return w.flipY=!1,w.anisotropy=16,w}function d(p){if(p.floor==="wood")return u(p);let g=Math.min(100,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=e(y,x,E=>{let w=(z,k,j,ne,K)=>{E.fillStyle=z,E.fillRect((k+p.FX)*g,(j+p.FZ)*g,ne*g,K*g)};w(p.out,-p.FX,-p.FZ,2*p.FX,2*p.FZ),p.tri?p.tri.forEach((z,k)=>w(z,-4.5+k*3,-9,3.01,18)):w(p.inn,-4.5,-9,9,18);let A=.05,b="#f6f6f2";for(let z of[-1,1]){w(b,z*4.5-(z>0?A:0),-9,A,18),w(b,-4.5,z*9-(z>0?A:0),9,A),w(b,-4.5,z*3-(z>0?0:A),9,A);for(let k=0;k<5;k++)for(let j of[-1,1])w(b,j>0?4.7+k*.35:-4.85-k*.35,z*3-(z>0?0:A),.15,A)}w(b,-4.5,-A/2,9,A),E.textAlign="center",E.textBaseline="middle";let U=(z,k,j,ne,K)=>{E.save(),E.translate((j+p.FX)*g,(ne+p.FZ)*g),E.rotate(K),E.font=`italic 900 ${k*g}px "Sofia Extra",sans-serif`,E.fillStyle=p.ink,E.globalAlpha=.94,E.fillText(z,0,0),E.restore()};U(p.name,1.35,0,-(9+p.FZ)/2-.2,0),U(p.name,1.35,0,(9+p.FZ)/2+.2,Math.PI);for(let z of[-1,1])U("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,-6.2,z*Math.PI/2),U("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,6.2,z*Math.PI/2)});return M.flipY=!1,M.anisotropy=16,M}let f=null,m=matchMedia("(pointer:coarse)").matches,v={pano:a.pano,set walls(p){for(let g of h)g.visible=p},group:t,parts:[c,...h],get name(){return f},get cfg(){return v.c},async load(p,g){if(p===f)return v.c;let y=async W=>{let $=await fetch(W);if(!$.ok)throw new Error(W+" "+$.status);return $},[x,M]=await Promise.all([y(`./venues/${p}.bin?v=31`).then(W=>W.arrayBuffer()),y(`./venues/${p}.webp?v=31`).then(W=>W.blob())]),E=new DataView(x).getUint32(0,!0),w=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,E))),{gw:A,gh:b}=w,U=A*(b+1),z=new Uint16Array(x,4+E,U),k=new Float32Array(x.slice(4+E+2*(U+U%2))),j=await createImageBitmap(M,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ne=Math.min(g.capabilities.maxTextureSize,m?4096:8192);if(j.width>ne){let W=j;j=await createImageBitmap(W,{resizeWidth:ne,resizeHeight:Math.round(W.height*ne/W.width),resizeQuality:"high"}),W.close()}let K=Kr(new Vt(j));K.flipY=!1,K.wrapS=xn,K.minFilter=Ti,K.anisotropy=4,K.generateMipmaps=!0,K.needsUpdate=!0,g.initTexture(K),a.pano.value.dispose(),a.pano.value=K;let te=new Float32Array(1024*4);for(let W=0;W<1024;W++)te[W*4]=k[W*3],te[W*4+1]=k[W*3+1],te[W*4+2]=k[W*3+2],te[W*4+3]=1;for(let W=0;W<16;W++)for(let $=0;$<128;$++){let X=W*128+$,Z=(31-W)*128+$,Q=te[X];te[X]=te[Z],te[Z]=Q}let ae=new Uint16Array(te.length);for(let W=0;W<te.length;W++)ae[W]=Ns.toHalfFloat(Math.min(60,te[W]));let ee=new Wn(ae,32,32,Kt,Rn);ee.minFilter=ee.magFilter=sn,ee.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=ee,a.paint.value.dispose(),a.paint.value=Kr(d(w)),g.initTexture(a.paint.value),a.half_.value.set(w.FX,w.FZ),a.wood.value=w.floor==="wood"?1:0,a.span.value=w.span,a.vmax.value=w.vmax,a.lo.value.fromArray(w.box),a.hi.value.fromArray(w.box,3),c.scale.set(2*w.FX,2*w.FZ,1);let q=A/eg;return h.forEach((W,$)=>{let X=q+1,Z=new Float32Array(X*(b+1)*3),Q=new Float32Array(X*(b+1)*2),pe=new Uint16Array(q*b*6),oe=0,S=0,T=0;for(let B=0;B<=b;B++)for(let P=0;P<X;P++){let O=($*q+P)/A,C=B/b,I=(.5-C*w.vmax)*Math.PI,_=(O-.5)*2*Math.PI,R=z[B*A+($*q+P)%A]/900,L=Math.cos(I);Z[oe++]=Math.sin(_)*L*R,Z[oe++]=Q0+Math.sin(I)*R,Z[oe++]=-Math.cos(_)*L*R,Q[S++]=O,Q[S++]=C}for(let B=0;B<b;B++)for(let P=0;P<q;P++){let O=B*X+P;pe[T++]=O,pe[T++]=O+X,pe[T++]=O+1,pe[T++]=O+1,pe[T++]=O+X,pe[T++]=O+X+1}W.geometry.dispose();let N=new it;N.setAttribute("position",new qe(Z,3)),N.setAttribute("uv",new qe(Q,2)),N.setIndex(new qe(pe,1)),N.computeBoundingSphere(),W.geometry=N}),f=p,v.c=w,w},set zone(p){a.zone.value=p}};return v}var cx=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Xi=-3.75,_n=1/450,Xs=1,cl=1.68,hx=.62,rg=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function ag(n,e){let t=new tn;t.visible=!1,n.add(t);let r={mats:{value:(()=>{let q=new Wn(new Float32Array(768),64,3,Kt,Cn);return q.needsUpdate=!0,q})()},pano:e,vmax:{value:.625},half_:{value:new ve(9,15)},...Jr,...qn},a={map:{value:new Wn(new Uint8Array([200,200,200,255]),1,1)}};a.map.value.needsUpdate=!0;let s=new Gt({uniforms:r,side:Et,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*${(32767*_n).toFixed(6)},1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano;uniform vec2 half_;uniform float vmax;${rg}${Da}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB);float d=length(cameraPosition-vW),k=vM.z;if(relief>.0)E*=rilievo(vW,N,int(vK+.5),d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);vec2 uv=vec2(atan(r.x,-r.z)/6.28318+.5,(.5-asin(clamp(r.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w;float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),o=new Gt({uniforms:a,side:Et,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),l=new Gt({uniforms:qn,side:Et,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${Da} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=normalize(LUX-vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),c={map:{value:a.map.value}},h=new Gt({uniforms:c,side:Bn,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;${rg} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.),1.);}`}),u=q=>{let W=new Ge(new ci(1,32,20),q);return W.frustumCulled=!1,W.renderOrder=-5,W},d=(q,W)=>{let $=new it;$.setAttribute("position",new De([0,0,-5,.1,0,-5,0,.1,-5],3)),$.setAttribute("uv",new De([0,0,0,0,0,0],2));for(let X of["la","lb"])$.setAttribute(X,new De([0,0,0,0,0,0,0,0,0],3));return $.setAttribute("mi",new De([0,0,0],1)),W&&$.setAttribute("tint",new Oi(new Float32Array(3),3)),W?new ki($,q,1):new Ge($,q)},f=[d(s),d(o),d(l,1),u(h)];t.add(...f);let m=null,v=null,p=null,g=9,y=15,x=null,M=null,E=(q,W)=>(Math.floor(q/Xs)+200)*1e3+Math.floor(W/Xs)+400,w=[new D,new D,new D],A=new wi(...w),b=new dr,U=new D,z=q=>{for(let W=0;W<3;W++){let $=M[q*3+W]*3;w[W].set(x[$]*_n,x[$+1]*_n,x[$+2]*_n)}},k=!1,j=(q,W)=>{if(W<-20||W>4||q<6.95)return 0;for(let $=3;$>=0;$--)if(q>10.45-.45-(3-$)*.9)return .42*($+1);return q>7.3?.42:0};function ne(q,W,$,X=hx){if(k)return j(q,W);let Z=Math.abs(q)<g&&Math.abs(W-Xi)<y&&$+X>=0?0:-1e9,Q=m.get(E(q,W));if(Q)for(let pe of Q){z(pe);let[oe,S,T]=w,N=(S.z-T.z)*(oe.x-T.x)+(T.x-S.x)*(oe.z-T.z);if(Math.abs(N)<1e-6)continue;let B=((S.z-T.z)*(q-T.x)+(T.x-S.x)*(W-T.z))/N,P=((T.z-oe.z)*(q-T.x)+(oe.x-T.x)*(W-T.z))/N;if(B<-.002||P<-.002||B+P>1.002)continue;let O=B*oe.y+P*S.y+(1-B-P)*T.y;O<=$+X&&O>Z&&(Z=O)}return Z}function K(q,W,$,X,Z){if(k)return Math.abs($)>10.55||X<-21.4||X>10.6?!0:X>-20.2&&X<4.2&&q<7.42!=$<7.42||q>7.42&&(X<-19.8||X>3.8);let Q=Math.hypot($-q,X-W);if(Q<1e-6)return!1;let pe=($-q)/Q,oe=(X-W)/Q,S=Q+.28,T=new Set;for(let N of[0,.5,1])for(let B of[-.2,.2]){let P=m.get(E(q+pe*S*N-oe*B,W+oe*S*N+pe*B));if(P)for(let O of P)T.add(O)}for(let N of T){z(N);for(let B of[.7,1.15,1.6]){b.origin.set(q,Z+B,W),b.direction.set(pe,0,oe);let P=b.intersectTriangle(w[0],w[1],w[2],!1,U);if(P&&P.distanceTo(b.origin)<S)return!0}}return!1}let te=new D,ae={group:t,get parts(){return f},pos:te,yaw:0,pitch:0,spots:[],on:!1,bob:0,gym(){k=!0,t.visible=!1,ae.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(q){if(!(!p||p===q)){for(let W of f)t.remove(W),W.geometry.dispose(),W.dispose?.();f=[],a.map.value.dispose(),c.map.value.dispose(),m=v=x=M=null,p=null,ae.spots=[]}},async load(q,W){if(k=!1,p===q)return;let[$,X]=await Promise.all([fetch(`./venues/${q}_v.bin.gz?v=31`).then(cx),fetch(`./venues/${q}_c.webp?v=31`).then(I=>{if(!I.ok)throw new Error(q);return I.blob()}).then(I=>createImageBitmap(I))]),Z=new DataView($).getUint32(0,!0),Q=JSON.parse(new TextDecoder().decode(new Uint8Array($,4,Z))),pe=4+Z,oe=(I,_)=>{let R=new I($,pe,_);return pe+=R.byteLength,pe+=(4-pe%4)%4,R};M=oe(Uint32Array,Q.nf*3),x=oe(Int16Array,Q.nv*3);let S=oe(Uint8Array,Q.nv*3),T=oe(Uint8Array,Q.nv*3),N=oe(Uint8Array,Q.nv),B=new Float32Array(768);Q.mats.forEach((I,_)=>{B.set([...I.c,I.a],_*4),B.set([I.r,I.m,I.n,Math.min(14,I.e)],(64+_)*4),B.set([...I.ec,I.t||0],(128+_)*4)}),r.mats.value.image.data.set(B),r.mats.value.needsUpdate=!0;for(let I of f)t.remove(I),I.geometry.dispose(),I.dispose?.();f=[];let P=14,O=new Map;for(let I=0;I<Q.nf;I++){let _=M[I*3]*3,R=(Math.floor(x[_]*_n/P)+9)*100+Math.floor((x[_+2]*_n-Xi)/P)+9,L=O.get(R);L||O.set(R,L=[]),L.push(M[I*3],M[I*3+1],M[I*3+2])}let C={position:new qe(x,3,!0),la:new qe(S,3,!0),lb:new qe(T,3,!0),mi:new qe(N,1)};for(let I of O.values()){let _=new it;for(let H in C)_.setAttribute(H,C[H]);_.setIndex(new qe(new Uint32Array(I),1));let R=new zn;for(let H of I)R.expandByPoint(w[0].set(x[H*3]*_n,x[H*3+1]*_n,x[H*3+2]*_n));_.boundingSphere=R.getBoundingSphere(new pn);let L=new Ge(_,s);f.push(L)}if(Q.cards.length){let I=[],_=[],R=[],L=[];Q.cards.forEach((le,ue)=>{I.push(...le.p);let[ge,he,Te,be]=le.u,xe=8e-4;_.push(ge+xe,he+be-xe,ge+Te-xe,he+be-xe,ge+Te-xe,he+xe,ge+xe,he+xe);for(let J=0;J<4;J++)R.push(...le.l);let Pe=ue*4;L.push(Pe,Pe+1,Pe+2,Pe,Pe+2,Pe+3)});let H=new it;H.setAttribute("position",new De(I,3)),H.setAttribute("uv",new De(_,2)),H.setAttribute("la",new De(R,3)),H.setIndex(L);let V=Kr(new Vt(X));V.flipY=!1,V.colorSpace=qt,V.anisotropy=8,V.needsUpdate=!0,a.map.value.dispose(),a.map.value=V;let G=new Ge(H,o);G.frustumCulled=!1,f.push(G)}if(Q.sky){let I=await fetch(`./venues/${q}_s.webp?v=31`).then(R=>{if(!R.ok)throw new Error(q);return R.blob()}).then(R=>createImageBitmap(R,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),_=Kr(new Vt(I));_.flipY=!1,_.wrapS=xn,_.minFilter=_.magFilter=sn,_.generateMipmaps=!1,_.needsUpdate=!0,c.map.value.dispose(),c.map.value=_,W.initTexture(_),f.push(u(h))}if(v=null,Q.ni){let I=oe(Int16Array,Q.ni*3),_=oe(Uint16Array,Q.ni),R=oe(Uint8Array,Q.ni*3),L=oe(Uint8Array,Q.ni),H=new Map,V=new Ee;if(Q.ni>2e3&&!Q.sky){v=new Map;for(let G=0;G<Q.ni;G++){let le=E(I[G*3]*_n,I[G*3+2]*_n),ue=v.get(le);ue||v.set(le,ue=[]),ue.push(I[G*3+1]*_n)}}for(let G=0;G<Q.ni;G++){let le=L[G]+":"+Math.floor(I[G*3]*_n/P)+":"+Math.floor(I[G*3+2]*_n/P),ue=H.get(le);ue||H.set(le,ue=[]),ue.push(G)}for(let G of H.values()){let le=Q.pro[L[G[0]]],ue=new it;ue.setAttribute("position",new De(le.v.flat(),3)),ue.setIndex(le.f.flat());let ge=new ki(ue,l,G.length),he=new Float32Array(G.length*3),Te=be=>{let xe=(be/255)**2;return xe/Math.max(.0045,1-xe)};G.forEach((be,xe)=>{V.makeRotationY(_[be]/1e4-Math.PI).setPosition(I[be*3]*_n,I[be*3+1]*_n,I[be*3+2]*_n),ge.setMatrixAt(xe,V);for(let Pe=0;Pe<3;Pe++)he[xe*3+Pe]=Te(R[be*3+Pe])*le.mat.c[Pe]}),ue.setAttribute("tint",new Oi(he,3)),ge.computeBoundingSphere(),f.push(ge)}}t.add(...f),m=new Map;for(let I=0;I<Q.nf;I++){z(I);let _=Math.min(w[0].x,w[1].x,w[2].x),R=Math.max(w[0].x,w[1].x,w[2].x),L=Math.min(w[0].z,w[1].z,w[2].z),H=Math.max(w[0].z,w[1].z,w[2].z);if(!(Math.min(w[0].y,w[1].y,w[2].y)>24))for(let V=Math.floor(_/Xs);V<=Math.floor(R/Xs);V++)for(let G=Math.floor(L/Xs);G<=Math.floor(H/Xs);G++){let le=(V+200)*1e3+G+400,ue=m.get(le);ue||m.set(le,ue=[]),ue.push(I)}}p=q},place(q){g=q.FX-.25,y=q.FZ-.25,r.half_.value.set(q.FX,q.FZ),r.vmax.value=q.vmax;let W=(N,B,P)=>{let O=0;for(let[C,I]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])ne(N+C,B+I,P)>P-.8&&O++;return O>=3},$=(N,B,P)=>{let O=1e9,C=m.get(E(N,B));if(C)for(let I of C){z(I);let[_,R,L]=w,H=(R.z-L.z)*(_.x-L.x)+(L.x-R.x)*(_.z-L.z);if(Math.abs(H)<1e-6)continue;let V=((R.z-L.z)*(N-L.x)+(L.x-R.x)*(B-L.z))/H,G=((L.z-_.z)*(N-L.x)+(_.x-L.x)*(B-L.z))/H;if(V<0||G<0||V+G>1)continue;let le=V*_.y+G*R.y+(1-V-G)*L.y;le>P&&le<O&&(O=le)}return O},X=new D,Z=new D,Q=(N,B,P,O,C,I)=>{X.set(N,B,P),Z.set(O-N,C-B,I-P);let _=Z.length();Z.divideScalar(_);let R=new Set;for(let L=0;L<_;L+=.45){let H=m.get(E(N+Z.x*L,P+Z.z*L));if(H)for(let V of H){if(R.has(V))continue;R.add(V),z(V),b.origin.copy(X),b.direction.copy(Z);let G=b.intersectTriangle(w[0],w[1],w[2],!1,U);if(G&&G.distanceTo(X)<_-.3)return!1}}return!0},pe=[];for(let N=0;N<48;N++){let B=N/48*6.2832,P=Math.sin(B),O=Math.cos(B);for(let C=5;C<66;C+=.4){let I=P*C,_=Xi+O*C;if(Math.abs(I)<g+.8&&Math.abs(_-Xi)<y+.8)continue;let R=ne(I,_,30,0);for(let L=0;L<8&&R>-1;L++){if(R<20&&(!v||[0,1,-1].some(H=>[0,1,-1].some(V=>v.get(E(I+H,_+V))?.some(G=>Math.abs(G-R)<.75))))&&$(I,_,R+.25)>R+2&&W(I,_,R)&&Q(I,R+cl,_,0,1.2,Xi)&&Q(I,R+cl,_,2.5,1.2,Xi+5)&&Q(I,R+cl,_,-2.5,1.2,Xi-5)){pe.push({p:[I,R,_],w:B,r:C});break}R=ne(I,_,R-.9,0)}}}let oe=N=>Math.abs(Math.sin(N.w)),S=(N,B)=>{let P=pe.filter(O=>O.p[1]>.9&&!T.some(C=>Math.hypot(C.p[0]-O.p[0],C.p[2]-O.p[2])<4)).sort((O,C)=>B(C)-B(O));P.length&&T.push({name:N,p:P[0].p})},T=[{name:"Campo",p:[0,0,Xi+6]}];S("Tribuna",N=>oe(N)*8-Math.abs(N.p[1]-3.2)),S("In alto",N=>N.p[1]+oe(N)*1.5-Math.abs(N.p[2]-Xi)*.12),S("Curva",N=>-oe(N)*8+Math.min(N.p[1],6)*.4),S("Di fronte",N=>N.p[0]*-Math.sign(T[1]?.p[0]||1)*.3-Math.abs(N.p[1]-4)),ae.spots=T,ae.count=pe.length},go(q){let W=ae.spots[q];if(!W)return;te.set(W.p[0],W.p[1],W.p[2]);let $=-te.x,X=Xi-te.z;ae.yaw=q?Math.atan2(-$,-X):0,ae.pitch=q?-Math.atan2(te.y+cl-.5,Math.hypot($,X))*.75:.06,ee=te.y},update(q,W,$,X){let Z=Math.hypot(W,$),Q=(X?5.2:2.7)*Math.min(1,Z),pe=0;if(Z>.05){let oe=Math.sin(ae.yaw),S=Math.cos(ae.yaw),T=(W*S-$*oe)/Z,N=(-W*oe-$*S)/Z,B=Q*q;for(let[P,O]of[[T,N],[T,0],[0,N]]){let C=te.x+P*B,I=te.z+O*B;if(Math.hypot(P,O)<.05||K(te.x,te.z,C,I,te.y))continue;let _=ne(C,I,te.y);if(!(_<te.y-.75)){te.set(C,_,I),pe=B*Math.hypot(P,O);break}}}return ee+=(te.y-ee)*(1-Math.exp(-q*11)),ae.bob+=pe,pe},eye(q){return q.set(te.x,ee+cl+Math.sin(ae.bob*4.6)*.012,te.z)}},ee=0;return ae}var og=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],ux=Object.fromEntries(og.map(n=>[n,fetch(`./snd/${n}.wav?v=31`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),ke=null,Ci,Nh,js,lg={},ul=0,dl=null,Dh=null,cg=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function hg(n){let e=ke.sampleRate,t=n?cg(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=ke.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let p=v/i;o+=(Math.random()*2-1-o)*(.55-.45*p),s[v]=o*(1-p)**3.2}continue}let[l,c,h,u,d]=n,f=2*(c-1.7)/343;for(let v=0;v<i;v++){let p=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-p*2.6/t)),!(p<(d?.09:f))&&(s[v]=o*Math.exp(-6.9*p/t)*(d?.1:.5)*Math.min(1,(p-(d?.09:f))*30+.15))}let m=(v,p,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=p*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),E=0;for(let w=0;w<M&&y+w<i;w++)E+=(Math.random()*2-1-E)*Math.max(.12,.6-v*.004),s[y+w]+=E*x*(1-w/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var Fh=!0,Cp=.8,pl=null,Ys=null,fl=!1;var Rp=!1,Uh=()=>Fh&&Rp&&!fl?.1:0,Ap=(n,e=.1)=>js?.gain.setTargetAtTime(n,ke.currentTime,e),zt={get on(){return Fh},set on(n){Fh=n,Ap(Uh())},get room(){return js?js.gain.value:null},get state(){return ke?.state},set live(n){Rp=n,ke&&(n&&ke.resume().catch(()=>{}),Ap(Uh(),n?.4:.18))},sleep(){ke?.suspend()},get vol(){return Cp},set vol(n){Cp=n,pl?.gain.setTargetAtTime(n/.8,ke.currentTime,.03)},set space(n){dl=n,ul=n?n[4]?.7:.5:0,!(!ke||!Ys)&&(Dh.buffer=hg(n),fl||Ys.gain.setTargetAtTime(ul,ke.currentTime,.1))},get space(){return dl&&{size:dl,rt:cg(dl)}},set zone(n){fl!==n&&(fl=n,!(!ke||!Ci)&&(Ap(Uh(),n?.5:.25),Ys.gain.setTargetAtTime(n?Math.max(.55,ul*1.35):ul,ke.currentTime,.2)))}},dx=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{ke?Rp&&ke.state!=="running"&&ke.resume().catch(()=>{}):zh()},{capture:!0,passive:!0});function zh(){dx();try{ke=ke||new AudioContext,ke.resume().catch(()=>{})}catch{return}if(Ci)return;let n=ke.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,pl=ke.createGain(),pl.gain.value=Cp/.8,n.connect(pl).connect(ke.destination),Ci=ke.createGain(),Ci.connect(n),Nh=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);let e=Nh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Dh=ke.createConvolver(),Dh.buffer=hg(dl),Ys=ke.createGain(),Ys.gain.value=fl?.55:ul,Ci.connect(Ys).connect(Dh).connect(n);for(let t of og)ux[t].then(i=>i&&ke.decodeAudioData(i.slice(0))).then(i=>{if(i&&(lg[t]=i,t==="room")){let r=ke.createBufferSource();js=ke.createGain(),js.gain.value=Uh(),r.buffer=i,r.loop=!0,r.connect(js).connect(pl),r.start()}}).catch(()=>{})}var Mr=()=>ke&&Ci&&Fh;function Na(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=lg[n];if(!s)return!1;let o=ke.createBufferSource(),l=ke.createGain(),c=ke.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=ke.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Ci),o.start(),!0}function hl(n,e,t,i){let r=ke.currentTime,a=ke.createOscillator(),s=ke.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ci),a.start(r),a.stop(r+i+.05)}function Ep(n,e,t,i){let r=ke.currentTime,a=ke.createBufferSource(),s=ke.createBiquadFilter(),o=ke.createGain();a.buffer=Nh,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ci),a.start(r),a.stop(r+i+.1)}function sg(n){let e=ke.currentTime,t=ke.createBufferSource(),i=ke.createBiquadFilter(),r=ke.createGain();t.buffer=Nh,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ci),t.start(e),t.stop(e+.5)}var gn={hit(n,e,t){if(!Mr())return;if(!t){Na(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)Na("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&Na(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&Na(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?hl(120,38,.42*h*h,.12+.16*h):n==="dig"&&hl(100,40,.32*h*h,.22),n!=="set"&&e>.55&&sg((e-.55)*(n==="spike"?.6:.34))},bounce(n){Mr()&&Na("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){Mr()&&(hl(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Na("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!Mr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=ke.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=ke.createOscillator(),h=ke.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Ci),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Mr()&&(hl(62,40,.3,.16),setTimeout(()=>Mr()&&hl(54,38,.2,.16),190))},net(n){Mr()&&(Ep(1400,380,.3*n,.05),sg(.26*n),Na("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Mr()&&Ep(500,1200,.12,.12)},rush(n){Mr()&&Ep(260,1500,.17,n)}};var Ri={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Oh=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],px={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},ug={A:"Attacco",E:"Alzata",D:"Difesa"},Pp=6,Rt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${ug[n]} positiva al ${e}% (min. ${t})`,v:i=>Qr(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Qr(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Qr(t,"A")>=e?fg(t,"A"):0,n})},Ht=[{name:"Under 17",goals:[Rt.rally(6),Rt.att(3),Rt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Rt.rally(12),Rt.shot("roll",2,"roll shot"),Rt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Rt.rally(15),Rt.shot("topspin",3,"topspin"),Rt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Rt.shot("cut",3,"diagonali strette"),Rt.combo("Cambio di ritmo",2),Rt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Rt.zone(1),Rt.combo("Repertorio completo",1),Rt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Rt.hard(5,48),Rt.combo("Giro perfetto",3),Rt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Rt.zone(12),Rt.eff(60,10),Rt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Rt.combo("Contrattacco",5),Rt.rally(50),Rt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Rt.zone(24),Rt.hard(10,56),Rt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],dg=n=>n/(Ht.length-1);function pg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Qr=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),fg=(n,e)=>{let t=Qr(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Lp=()=>({"#":0,"+":0,"-":0,"=":0}),Ip=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Oh[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Lp(),E:Lp(),D:Lp()},prev:null}),ml=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function mg(n,e){let t=ml(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=px[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=Ri[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:Ri[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Pp&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=ml(n),i}function gg(n){n.kills++;let e=ml(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function vg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function yg(n){let e=["A","E","D"].reduce((c,h)=>c+Qr(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:ug[c],n:Qr(n,c),h:n.tot[c]["#"],pos:Qr(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Qr(n,c)):0,err:n.tot[c]["="],eff:fg(n,c)}))}}var Dp=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Bh=n=>n>=100?3:n>=30?2:n>=8?1:0,xg=[8,30,100],_g="vp-carriera",fx=()=>({cat:0,sel:0,goals:Ht.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Mg(){let n=fx();try{let e=JSON.parse(localStorage.getItem(_g)||"null");e?n={...n,...e,goals:Ht.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function ea(n){try{localStorage.setItem(_g,JSON.stringify(n))}catch{}}function bg(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};Ht[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Bh(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Bh(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<Ht.length-1&&(n.cat++,n.sel=n.cat,t.promo=Ht[n.cat].name),ea(n),t}var Mn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var mx="MIA!";var Sg="sites.smartlabdesign.it/mia",Me=n=>document.getElementById(n),ui=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),Fa=(n,e,t)=>Math.max(e,Math.min(t,n)),$s={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},wg={"#":"g","+":"p","-":"m","=":"e"},gl=matchMedia("(pointer:coarse)").matches,Tg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',gx={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},vx=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],Ag=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],vl=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}].map(n=>n.id!=="palestra"&&vx.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),yx=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),xx=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function Eg({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l}){let c=Me("aim"),h=c.getContext("2d"),u=Math.min(2,devicePixelRatio||1),d=null,f=0,m=0,v=0,p=null,g=0,y="",x=()=>{v=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),c.width=c.height=v*4*u,c.style.width=c.style.height=v*4+"px"};x(),addEventListener("resize",x);function M(J,ce,ie,re,me=0){h.strokeStyle=ie;for(let[Se,we]of me?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])h.globalAlpha=re*(Se===1?1:we*me),h.lineWidth=ce*Se,h.beginPath(),h.arc(0,0,J,0,6.2832),h.stroke();h.globalAlpha=1}let E=0;function w(J,ce){h.setTransform(u,0,0,u,0,0),h.clearRect(0,0,v*4,v*4);let ie=!1,re=v*.5;if(J){ie=!0,c.style.transform=`translate(${J.x-v*2}px,${J.y-v*2}px)`,h.translate(v*2,v*2);let me=J.left,Se=Math.abs(me)<=J.win,we=Se?1:me>0?Fa(1-(me-J.win)/.34,0,1)**1.6*.75:0,Ie=!Se&&me<0,Je=(ut,Oe,Wt)=>Math.round(ut+(Oe-ut)*Wt),He=Ie?$s["-"]:`rgb(${Je(255,61,we)},255,${Je(255,160,we)})`,Y=1+Math.max(0,me)*2.2-(me<0?Math.min(.12,-me):0);if(Se){let ut=1-Math.abs(me)/J.win*.45,Oe=h.createRadialGradient(0,0,0,0,0,re*1.7);Oe.addColorStop(0,"rgba(61,255,160,0)"),Oe.addColorStop(.4,`rgba(61,255,160,${.05*ut})`),Oe.addColorStop(.6,`rgba(61,255,160,${.38*ut})`),Oe.addColorStop(1,"rgba(61,255,160,0)"),h.fillStyle=Oe,h.beginPath(),h.arc(0,0,re*1.7,0,6.2832),h.fill()}M(re,Se?5:2,Se?$s["#"]:"#fff",Se?1:.62,Se?1:.35),h.strokeStyle=Se?$s["#"]:"#fff",h.lineWidth=Se?6:3,h.lineCap="round";let ot=Se?re*1.17:re*1.3-re*.1*we;h.globalAlpha=Se?1:.35+.5*we;for(let ut=0;ut<4;ut++){let Oe=ut*1.5708+.7854;h.beginPath(),h.arc(0,0,ot,Oe-.2,Oe+.2),h.stroke()}h.globalAlpha=1,(Y>1.01||Ie)&&M(re*Y,2.5+4*we,He,Fa((.8-me)*5,0,1),.5+.5*we),Se&&(ie="go")}if(p){p.t+=ce;let me=p.t/.42;me>=1?p=null:J||(c.style.transform=`translate(${p.x-v*2}px,${p.y-v*2}px)`,h.translate(v*2,v*2),ie=!0,M(re*(1+.75*(1-(1-me)**3)),7*(1-me)+1,p.c,(1-me)**1.5,p.g))}c.style.opacity=ie?1:0,E+=((ie==="go"?1:0)-E)*(1-Math.exp(-ce*(ie==="go"?40:7))),Me("edge").style.opacity=E*.85,document.body.classList.toggle("now",ie==="go"),f!==m&&(f+=(m-f)*(1-Math.exp(-ce*11)),Math.abs(m-f)<3&&(f=m),Me("pts").textContent=ui(f)),g>0&&(g-=ce)<=0&&Me("judge").classList.remove("on")}let A=(J,ce)=>{J.classList.remove(ce),J.offsetWidth,J.classList.add(ce)};function b(){let J=ml(d);Me("mult").textContent="\xD7"+J,Me("mult").className=J>1?"up":"",Me("rally").textContent=d.rally,Me("left").innerHTML=[0,1,2].map(me=>`<i class="${me<d.balls?"":"off"}">${Tg}</i>`).join(""),Me("left").setAttribute("aria-label",`Palloni rimasti: ${d.balls}`),Me("flow").style.setProperty("--k",d.zone?1:Math.min(1,d.hash/Pp));let ce=Ht[d.cat].goals,ie=ce.findIndex((me,Se)=>!n.goals[d.cat][Se]&&me.v(d)<me.n),re=ce[ie];Me("goal").hidden=!re,re&&(Me("gname").textContent=re.t,Me("gbar").style.transform=`scaleX(${Fa(re.v(d)/re.n,0,1)})`)}function U(J){let ce=Me("strip"),ie=document.createElement("b");for(ie.className=wg[J[1]]+" in",ie.textContent=J,ce.append(ie);ce.children.length>(innerWidth<600?8:14);)ce.firstChild.remove()}let z=[],k={play(J){xe(),d=J,f=m=0,Me("pts").textContent="0",Me("strip").innerHTML="",Me("rcat").textContent=Ht[J.cat].name,z=Ht[J.cat].goals.map((ce,ie)=>!!n.goals[J.cat][ie]),document.body.className="play"+(gl&&n.runs<3?" guide":""),k.clear(),b()},cue(J,ce=""){y!==J+ce&&(y=J+ce,Me("act").innerHTML=J?`${J}${ce?` <span>${ce}</span>`:""}`:"")},clear(){Me("judge").classList.remove("on"),g=0},say(J,ce,ie,re=1.15){let me=Me("judge");me.style.setProperty("--c",$s[J]||"#fff"),me.innerHTML=`<strong>${ce}</strong><small>${ie}</small>`,A(me,"on"),g=re},touch(J,ce,ie){ie.skill==="A"&&document.body.classList.remove("guide"),b(),U(ie.skill+ie.grade),m=J.pts,A(Me("pts"),"hit");let re=ie.skill==="A"?Ri[ie.shot].name:{E:"Alzata",D:"Difesa"}[ie.skill],me=ie.clean?"pulita":ie.grade==="#"?"perfetta":ie.grade==="+"?ie.early?"in anticipo":"in ritardo":ie.early?"troppo presto":"troppo tardi",Se=ce.zoneOn?"In trance":ce.tags.at(-1);k.say(ie.grade,Se&&!ce.zoneOn?Se:`${re} ${ie.grade}`,`+${ui(ce.pts)}${ie.kmh?` \xB7 ${ie.kmh} km/h`:""}${ce.same&&!Se?" \xB7 colpo gi\xE0 letto":ie.grade==="#"?ie.clean?" \xB7 palla pulita":"":` \xB7 ${me}`}`,Se?1.6:1.1),p={t:0,x:parseFloat(k.x||innerWidth/2),y:parseFloat(k.y||innerHeight/2),c:$s[ie.grade],g:ie.grade==="#"?1:.4},ce.zoneOn&&(Me("zt").textContent="In trance",A(Me("zt"),"on")),document.body.classList.toggle("zone",!!J.zone),Ht[J.cat].goals.forEach((we,Ie)=>{!z[Ie]&&we.v(J)>=we.n&&!we.t.includes("%")&&(z[Ie]=!0,Me("toast").innerHTML=`<b>Obiettivo centrato</b> ${we.t}`,A(Me("toast"),"on"))})},point(J,ce){b(),m=J.pts,A(Me("pts"),"hit"),k.say("#","Punto!",ce.back?`+${ui(ce.pts)} \xB7 pallone recuperato`:J.balls<3?`+${ui(ce.pts)} \xB7 ${ce.left===1?"ancora uno":"ancora "+ce.left} e recuperi un pallone`:`+${ui(ce.pts)}`,1.9)},tape(){k.say("-","Nastro!","la palla rallenta",.9)},miss(J){k.say("=",J,"")},ground(J){b(),document.body.classList.remove("zone");let ce=J.code.at(-1);U(ce),k.say("=",Me("judge").querySelector("strong")?.textContent||"Palla a terra",J.balls?`Palla a terra \xB7 ${J.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(J,ce){document.body.className="visit"+(gl?" tch":""),Me("spots").innerHTML=J.map((ie,re)=>`<button data-i="${re}">${ie}</button>`).join("")+'<button id="vout">Esci</button>',Me("vout").onclick=i,Me("spots").querySelectorAll("[data-i]").forEach(ie=>ie.onclick=()=>{ce(+ie.dataset.i),ie.blur()}),Me("vhelp").textContent=gl?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",Me("vname").textContent=vl.find(ie=>ie.id===n.place)?.name||""},at(J,ce){k.x=J,k.y=ce},marker:w,stick(J,ce){let ie=Me("stick");if(ie.style.opacity=J?1:0,!J)return;ie.style.transform=`translate(${J[0]}px,${J[1]}px)`;let re=ce[0]-J[0],me=ce[1]-J[1],Se=Math.max(1,Math.hypot(re,me)/44);ie.firstElementChild.style.transform=`translate(${re/Se}px,${me/Se}px)`},end(J,ce){ne(J,ce)},ready(){Me("go").disabled=!1,Me("go").textContent="Scendi in campo",k.intro()},fail(J){xe(),Me("go").textContent=J},menu(J){document.body.className="menu",Me("resume").hidden=!J,Me("go").classList.toggle("ghost",J),Me("go").textContent=J?"Ricomincia":"Scendi in campo",X(),J||V()}},j=null;Me("elogo").innerHTML=`<svg viewBox="${Mn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${Mn.word}"/><path fill="#3dffa0" d="${Mn.mark+Mn.ball}"/></svg>`;function ne(J,ce){let ie=yg(J);j={r:J,R:ie},document.body.className="end";let re=n.bestRally-J.bestRally,me=Ht[J.cat].goals.map((we,Ie)=>({g:we,i:Ie,ok:n.goals[J.cat][Ie],v:we.v(J)})),Se=me.filter(we=>!we.ok).sort((we,Ie)=>Ie.v/Ie.g.n-we.v/we.g.n)[0];Me("ehead").innerHTML=ce.promo?`Promosso in ${ce.promo}`:Dp(ie.vote),Me("ehead").className=ce.promo?"promo":"",Me("evote").textContent=String(ie.vote).replace(".",","),Me("ecat").textContent=[Ht[J.cat].name,K(J)].filter(Boolean).join(" \xB7 "),Me("epts").innerHTML=`<b>${ui(J.pts)}</b> punti${ce.record?" <em>record</em>":""}`,Me("erally").innerHTML=`<b>${J.bestRally}</b> tocchi di fila${ce.rallyRecord?" <em>record</em>":""}`,Me("etop").innerHTML=`<b>${J.top}</b> km/h`,Me("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ie.rows.map(we=>`<tr><th>${we.name}</th><td>${we.n}</td><td class="g">${we.h}</td><td>${we.err}</td><td>${we.pos}</td><td>${we.eff}</td></tr>`).join(""),Me("ecode").innerHTML=J.code.slice(-36).map(we=>`<b class="${wg[we[1]]}">${we}</b>`).join(""),Me("egoals").innerHTML=me.map(we=>`<li class="${we.ok?"ok":""}"><span>${we.g.t}</span><i>${we.ok?"fatto":`${ui(Math.min(we.v,we.g.n))} su ${ui(we.g.n)}`}</i></li>`).join(""),Me("enext").textContent=ce.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":ce.stars.length?`${Ri[ce.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:re>0&&re<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${re===1?"un tocco":re+" tocchi"}.`:Se?`Per salire di categoria manca: ${Se.g.t}.`:"",Me("ecard").hidden=!0,Me("share").textContent="Condividi il tabellino"}let K=J=>[J.mode?Oh[J.mode].name:"",J.place!=="palestra"?vl.find(ce=>ce.id===J.place)?.name:""].filter(Boolean).join(" \xB7 "),te=()=>{let{r:J,R:ce}=j;return`${mx} ${Ht[J.cat].name}${K(J)?", "+K(J):""}, voto ${String(ce.vote).replace(".",",")}
${ui(J.pts)} punti, scambio di ${J.bestRally} tocchi
${J.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${Sg}/`};function ae(){let{r:J,R:ce}=j,ie=document.createElement("canvas");ie.width=1080,ie.height=1350;let re=ie.getContext("2d"),me="italic 900 ",Se='"Sofia Extra",sans-serif',we='"Sofia Text",sans-serif',Ie=re.createLinearGradient(0,0,500,1350);Ie.addColorStop(0,"#23184f"),Ie.addColorStop(.45,"#0d0c18"),Ie.addColorStop(1,"#07080c"),re.fillStyle=Ie,re.fillRect(0,0,1080,1350);let Je=re.createRadialGradient(860,240,0,860,240,560);Je.addColorStop(0,"#6d4cff88"),Je.addColorStop(1,"#6d4cff00"),re.fillStyle=Je,re.fillRect(0,0,1080,900);let He=(ot,ut,Oe,Wt,fi="#fff",Qi="left")=>{re.font=Wt,re.fillStyle=fi,re.textAlign=Qi,re.fillText(ot,ut,Oe)};re.save(),re.translate(66,62),re.scale(.352,.352),re.translate(-Mn.box[0],-Mn.box[1]),re.fillStyle="#fff",re.fill(new Path2D(Mn.word),"evenodd"),re.fillStyle="#3dffa0",re.fill(new Path2D(Mn.mark+Mn.ball)),re.restore(),He(Ht[J.cat].name,1008,398,"700 42px "+we,"#b9a8ff","right"),He(String(ce.vote).replace(".",","),1008,250,me+"270px "+Se,"#3dffa0","right"),He(Dp(ce.vote),1008,340,"700 42px "+we,"#fff","right"),He(ui(J.pts),72,520,me+"190px "+Se),He(`punti \xB7 scambio di ${J.bestRally} tocchi \xB7 ${J.top} km/h`,76,578,"700 42px "+we,"#d9d6ea"),K(J)&&He(K(J),76,630,"700 36px "+we,"#b9a8ff");let Y=690;["Tot","#","Err","Pos%","Eff%"].forEach((ot,ut)=>He(ot,482+ut*127,Y,"700 36px "+we,"#a9a4c4","right"));for(let ot of ce.rows)Y+=86,re.fillStyle="#ffffff14",re.fillRect(72,Y-62,936,74),He(ot.name,92,Y-10,"700 46px "+we),[ot.n,ot.h,ot.err,ot.pos,ot.eff].forEach((ut,Oe)=>He(String(ut),482+Oe*127,Y-8,me+"60px "+Se,Oe===1?"#3dffa0":"#fff","right"));return Y=1040,J.code.slice(-24).forEach((ot,ut)=>He(ot,72+ut%12*79,Y+Math.floor(ut/12)*78,me+"58px "+Se,$s[ot[1]])),He("La prossima \xE8 tua?",72,1242,me+"84px "+Se),He(Sg,76,1300,"700 38px "+we,"#b9a8ff"),ie}Me("share").onclick=async()=>{let J=ae(),ce=await new Promise(me=>J.toBlob(me,"image/png")),ie=new File([ce],"tabellino.png",{type:"image/png"});if(gl&&navigator.canShare?.({files:[ie]}))try{await navigator.share({files:[ie],text:te()});return}catch(me){if(me.name==="AbortError")return}let re=!1;try{await navigator.clipboard.writeText(te()),re=!0}catch{}Me("ecard").src=J.toDataURL("image/png"),Me("ecard").hidden=!1,Me("share").textContent=re?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",Me("ecard").scrollIntoView({block:"center",behavior:"smooth"})},Me("again").onclick=e,Me("tomenu").onclick=()=>k.menu(!1);let ee=n.sel,q=!1,W=null;function $(){let J=Ht[ee],ce=ee<=n.cat;Me("cgoals").innerHTML=J.goals.map((ie,re)=>`<li class="${n.goals[ee][re]?"ok":""}">${ie.t}</li>`).join(""),Me("cnote").textContent=ce?ee===n.cat?ee<Ht.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${Ht[ee+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${Ht[ee-1].name}.`}function X(){ee=n.sel,Me("cats").innerHTML=Ht.map((re,me)=>`<button data-c="${me}" aria-pressed="${me===ee}" class="${me>n.cat?"lk":me<n.cat?"dn":""}">${re.name}</button>`).join(""),$(),Me("cats").querySelectorAll("button").forEach(re=>re.onclick=()=>{ee=+re.dataset.c,ee<=n.cat&&(n.sel=ee,s()),Me("cats").querySelectorAll("button").forEach(me=>me.setAttribute("aria-pressed",me===re)),$()});let J=Me("cats").querySelector("[aria-pressed=true]");J&&(Me("cats").scrollLeft=J.offsetLeft-Me("cats").clientWidth/2+J.offsetWidth/2),Me("tour").hidden=!Ag.includes(n.place);let ce={sc:n.place,bl:n.ball},ie=(re,me)=>`<button class="card ${me}${ce[me]===re.id&&re.on?" on":""}" ${re.on?`data-id="${re.id}" aria-pressed="${ce[me]===re.id}"`:"disabled"}>${re.img?`<img src="${re.img}" alt="" loading="lazy">`:me==="sc"?xx(re.beach):`<span class="ph">${Tg}</span>`}<div><b>${re.name}</b><small>${re.sub}${re.tag?`<br>${re.tag}`:""}</small></div>${re.on?"":"<em>In arrivo</em>"}</button>`;Me("scenes").innerHTML=vl.map(re=>ie(re,"sc")).join(""),Me("balls").innerHTML=yx.map(re=>ie(re,"bl")).join(""),Me("modes").innerHTML=Oh.map((re,me)=>`<button data-id="${me}" aria-pressed="${n.mode===me}"><b>${re.name}${re.k>1?` <i>punti \xD7${String(re.k).replace(".",",")}</i>`:""}</b><small>${re.sub}</small></button>`).join("");for(let[re,me]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Se=[...Me(re).querySelectorAll("[data-id]")],we=Ie=>Se.forEach(Je=>{Je.setAttribute("aria-pressed",Je===Ie),me!=="mode"&&Je.classList.toggle("on",Je===Ie)});Se.forEach(Ie=>Ie.onclick=async()=>{if(q){W=Ie;return}if(Ie.getAttribute("aria-pressed")==="true")return;q=!0;let Je=Se.find(Wt=>Wt.getAttribute("aria-pressed")==="true"),He=Me("go"),Y=Me("veil");we(Ie),Me("resume").hidden||(Me("resume").hidden=!0,He.classList.remove("ghost"),He.textContent="Scendi in campo");let ot=He.textContent,ut=setTimeout(()=>{He.disabled=!0,He.textContent=me==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",Ie.classList.add("ld")},350);me==="place"?(Y.classList.add("on"),await new Promise(Wt=>setTimeout(Wt,170))):await new Promise(Wt=>setTimeout(Wt,0));let Oe=!0;try{await o(me,me==="mode"?+Ie.dataset.id:Ie.dataset.id)}catch{Oe=!1}if(clearTimeout(ut),Ie.classList.remove("ld"),He.disabled=!1,He.textContent=Oe?ot:"Non si carica, riprova",Oe||we(Je),Me("tour").hidden=!Ag.includes(n.place),requestAnimationFrame(()=>Y.classList.remove("on")),q=!1,W){let Wt=W;W=null,Wt.click()}})}Me("shots").innerHTML=Object.entries(Ri).map(([re,me])=>{let Se=n.shots[re]||0,we=Bh(Se),Ie=xg[Math.min(2,we)],Je=we>=3?1:Se/Ie;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${gx[re]}"/></svg><div><b>${me.name}</b><small>${gl?me.how:me.key}</small><span class="st" style="--p:${Je}">${we>=3?`${Se} #, padronanza completa`:`${Se} su ${Ie} #`}<i>${"\u2605".repeat(we)}${"\u2606".repeat(3-we)}</i></span></div></div>`}).join(""),Me("tot").innerHTML=n.runs?`Record <b>${ui(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${ui(n.total)}</b>`:""}Me("tour").onclick=async()=>{if(q)return;q=!0;let J=Me("tour"),ce=J.textContent;J.disabled=!0,J.textContent="Apro le porte\u2026",await new Promise(ie=>setTimeout(ie,30));try{xe(),await l()}catch(ie){console.error(ie),J.textContent="Non si carica, riprova",J.disabled=!1,q=!1;return}J.textContent=ce,J.disabled=!1,q=!1},Me("go").onclick=e,Me("resume").onclick=t,Me("esc").onclick=i,Me("vol").value=n.vol,Me("vol").oninput=J=>r(+J.target.value);for(let[J,ce]of Object.entries(a))Me(J).onclick=ie=>{ie.currentTarget.textContent=ce()};let[Z,Q]=Mn.c;Me("logo").innerHTML=`<svg viewBox="${Mn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Mn.word}"/><g clip-path="url(#lc)"><path d="${Mn.cut}"/></g><path d="${Mn.leg}"/></g><path class="x" d="${Mn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Mn.ball}"/></svg>`;let pe=Me("logo"),oe=pe.querySelector(".w"),S=pe.querySelector("rect"),T=oe.children[1],N=oe.children[2],B=pe.querySelector(".x"),P=pe.querySelector("circle"),O=pe.querySelector(".b"),C=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[Z,Q]],I=.72,_=J=>{let ce=Fa(J,0,.99999)*(C.length-1),ie=Math.floor(ce),re=ce-ie,me=Se=>C[Fa(Se,0,C.length-1)];return[0,1].map(Se=>{let we=me(ie-1)[Se],Ie=me(ie)[Se],Je=me(ie+1)[Se],He=me(ie+2)[Se];return .5*(2*Ie+(Je-we)*re+(2*we-5*Ie+4*Je-He)*re*re+(3*Ie-we-3*Je+He)*re*re*re)})};function R(J){let ce=J<I,ie=Fa(J/I,0,1),re=1/(1+11*(1-ie)),me=((re-1/12)/(11/12))**.62,[Se,we]=ce?_(me):[Z,Q],Ie=J-I,Je=(Wt,fi)=>ce?0:Math.exp(-Ie*fi)*Math.sin(Ie*Wt),He=58*Je(19,5.6),Y=ce?0:.15*Math.exp(-Ie*7)*Math.cos(Ie*19),ot=Je(23,6.5);O.setAttribute("transform",`translate(${Se+.31*He} ${we+.95*He}) rotate(70) scale(${re*(1-Y)} ${re*(1+Y*.7)}) rotate(${-70+(ce?-560*(1-me):0)}) translate(${-Z} ${-Q})`),P.setAttribute("transform",`translate(${Se} ${we}) scale(${re})`),P.style.display=ce?"":"none",N.style.display=ce?"":"none",S.setAttribute("x",ce?Se:1600),T.style.display=ce?"":"none",oe.setAttribute("transform",`translate(${22*ot} ${15*ot})`);let ut=Fa(Ie/.13,0,1),Oe=(1-ut)**2;return B.style.opacity=ce?0:Math.min(1,ut*4),B.setAttribute("transform",`translate(${70*Oe+.31*He*.35} ${-250*Oe+.95*He*.35})`),J<I+1.15}let L=matchMedia("(prefers-reduced-motion: reduce)").matches,H=0;function V(J=.26){let ce=++H;return new Promise(ie=>{if(L){R(9),ie();return}let re=-J,me=0;R(0);let Se=we=>{if(ce!==H){ie();return}re+=me?Math.min(1/30,(we-me)/1e3):0,me=we,R(Math.max(0,re))?requestAnimationFrame(Se):(R(9),ie())};requestAnimationFrame(Se)})}let G=Me("intro"),le=G.firstElementChild,ue=pe.firstElementChild,ge=!0,he=Me("av");R(0),ue.style.opacity=0,le.append(ue),k.busy=!1;let Te=()=>new Promise(requestAnimationFrame),be=J=>new Promise(ce=>setTimeout(ce,J));function xe(){ge&&(ge=!1,k.busy=!1,H++,R(9),ue.style.opacity="",pe.append(ue),G.remove())}k.intro=async()=>{let J=0,ce=performance.now(),ie=ce;for(;J<4&&ce-ie<4e3;){let we=await Te();J=we-ce<70?J+1:0,ce=we}let re=performance.now()-(window.avvioT||0);if(await be(L?0:Math.max(620,1500-re)),!ge||(G.classList.add("on","via"),await be(L?0:430),!ge)||(ue.style.opacity="",he?.remove(),k.busy=!0,await V(.05),!ge)||(await be(L?500:380),!ge))return;let me=le.getBoundingClientRect(),Se=pe.getBoundingClientRect();G.classList.add("up"),L||await le.animate([{transform:"none"},{transform:`translate(${Se.left-me.left}px,${Se.top-me.top}px) scale(${Se.width/me.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),xe()};for(let J of["pointerdown","keydown"])addEventListener(J,ce=>{ge&&G.classList.contains("on")&&(ce.stopImmediatePropagation(),ce.preventDefault(),xe())},!0);let Pe=0;Me("logo").addEventListener("pointerdown",()=>{Pe=setTimeout(()=>{n.cat=Ht.length-1,s(),X()},3e3)});for(let J of["pointerup","pointerleave","pointercancel"])Me("logo").addEventListener(J,()=>clearTimeout(Pe));return k.logoAt=R,X(),k}async function Cg(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},f=async g=>{let y=[],x=[],M=+location.hash.split("=")[1]||6;for(let E=0;E<(M<6?1:4);E++)for(let w of E&1?[1,0]:[0,1]){n.relief(w),d(g);for(let A=0;A<M;A++)(w?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],p=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await f(n.playStep);n.stop(),await n.visit(g);let M=await f(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=p()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(M[0]).padStart(8)+m(M[1]).padStart(10)),l.textContent=p()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var _x=n=>document.getElementById(n),Xe=(n=0,e=0,t=0)=>new D(n,e,t),ja=9.81,Cl=1.78,Mx=1.66,jn=7.5,vn=new Th({antialias:!0,powerPreference:"high-performance"});vn.outputColorSpace=qt;vn.toneMapping=lh;vn.toneMappingExposure=1.05;vn.shadowMap.enabled=!0;vn.shadowMap.type=Kc;document.body.prepend(vn.domElement);var bt=new Hr;bt.background=new Ne("#3a4048");bt.fog=new Uo("#a9a59c",20,90);var Bt=new an(70,1,.03,160);Bt.position.set(0,Mx,0);Bt.rotation.order="YXZ";bt.add(Bt);var Di=!0,Fe=$0(vn,bt,Bt),so=()=>Fe.resize(Di),$i=n=>Fe.render(n);addEventListener("resize",so);so();var au=n=>(n.layers.enable(1),bt.add(n),n);function Fl(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new No(r);return i&&(a.colorSpace=qt),a.anisotropy=8,a}var Rg=7,wr=()=>(Rg=Rg*16807%2147483647)/2147483647;{let n=new Hr;n.background=new Ne("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new Ge(new Ft(a,s),new Hn({color:new Ne(l).multiplyScalar(o),side:Et}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),bt.environment=new La(vn).fromScene(n,.03).texture,bt.environmentIntensity=.62}au(new Yo("#dfe8ff","#6b4a30",.75));var Yn=new ba("#fff3e2",2.3);Yn.position.set(-3.5,9,-1);Yn.target.position.set(0,0,-3.6);Yn.castShadow=!0;Yn.shadow.mapSize.set(2048,2048);Yn.shadow.bias=-4e-4;Yn.shadow.normalBias=.02;Object.assign(Yn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});Yn.shadow.radius=4;au(Yn);bt.add(Yn.target);var Jh=new ba("#ffdcae",1.5);Jh.position.set(-9,8,-10);au(Jh);var zl=new ba("#fff4e6",1.25);zl.position.set(2,4,6);zl.target.position.set(0,1,-6);au(zl);bt.add(zl.target);var su=new tn;bt.add(su);var Rl=J0(su,Fl,wr),Er=ig(bt,Fl),Ji=K0(bt,Fl),Ot=ag(bt,Er.pano),Zs={},kh={};function Zg(n){for(let a in Zs)a!=="palestra"&&a!==n&&(kh[a].dispose(),delete Zs[a],delete kh[a]);if(Zs[n])return Zs[n];let e=[];bt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==bt;)s=s.parent;s!==su&&s!==Er.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new Ss(256,{type:Rn}),i=new bs(.1,120,t);i.position.set(0,1.7,-3.5),bt.add(i),i.update(vn,bt),bt.remove(i);let r=new La(vn);kh[n]=r.fromCubemap(t.texture),Zs[n]=kh[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Zs[n]}var ka="palestra";async function Ll(n){Ot.free(n);let e=ng[n]?n:null,t=e?await Er.load(e,vn):null;ka=e||"palestra",su.visible=!e,Er.group.visible=!!e,Fe.place(t),Ji.black=e==="fiume",Yn.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),Yn.color.set(e==="arena"?"#fff1dc":e?"#fff8ee":"#fff3e2"),Yn.intensity=e?1.75:2.3,Jh.intensity=e?1.15:1.5,Jh.color.set(e==="arena"?"#8ea8ff":e?"#fff0dc":"#ffdcae"),zl.intensity=e?.95:1.25,bt.environment=Zg(ka),bt.environmentIntensity=e?1.1:1.25;{let i=t?.box;zt.space=i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null}}bt.environment=Zg("palestra");bt.environmentIntensity=1.25;var Kg=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Qt=.105,Ce=new Ge(new ci(Qt,24,16),new dt({color:"#e8a623",roughness:.46})),Up=null;async function Qh(n="v200w"){if(n===Up)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=31`).then(f=>{if(!f.ok)throw new Error("pallone");return f.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(f,m)=>new m(e.slice(r+i[f][0],r+i[f][0]+i[f][1])),s=async(f,m)=>{let v=new Vt(await createImageBitmap(new Blob([a(f,Uint8Array)],{type:"image/webp"})));return Kr(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=qt),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new it;h.setAttribute("position",new qe(a("pos",Float32Array),3)),h.setAttribute("normal",new qe(a("nor",Float32Array),3)),h.setAttribute("uv",new qe(a("uv",Float32Array),2)),h.setIndex(new qe(a("idx",Uint16Array),1));let u=Up&&[Ce.geometry,Ce.material];Up=n,Ce.geometry=h,Ce.material=Kg(new dt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new ve(1.5,-1.5):new ve(1,-1),roughness:1,envMapIntensity:1}));let d=new it;d.setAttribute("position",new qe(a("gp",Float32Array),3)),d.setAttribute("color",new qe(a("gc",Float32Array),3)),d.setIndex(new qe(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let f of eu)f.geometry=d,f.material.map=null,f.material.color.set("#fff"),f.material.vertexColors=!0,f.material.roughness=.6,f.material.needsUpdate=!0;if(u){u[0].dispose();for(let f of["map","normalMap","roughnessMap"])u[1][f]?.dispose();u[1].dispose()}}Ce.castShadow=!0;bt.add(Ce);var oa={v:0,dir:Xe(0,0,1)},Lg=new Ee,Np=new Ee,Pg=new Ke;Ce.matrixAutoUpdate=!1;function Jg(){if(Ce.updateMatrix(),oa.v>.004){Pg.setFromUnitVectors(Xe(0,0,1),oa.dir);let n=oa.v;Np.makeRotationFromQuaternion(Pg),Lg.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Np).multiply(Np.clone().invert());let e=Ce.position.clone();Ce.matrix.setPosition(0,0,0).premultiply(Lg).setPosition(e.x,e.y,e.z)}}var bx=new ci(Qt,22,14),eu=Array.from({length:16},(n,e)=>{let t=new Ge(bx,Ce.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,bt.add(t),t}),qh=Xe();function Sx(n){let e=Di&&n>9.5&&Ve==="play"&&rn<=0&&ei<=0;eu.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/eu.length;t.position.copy(Ce.position).addScaledVector(qh,-r*Math.min(.046-.016*Tr,_t)),t.quaternion.copy(Ce.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Tr)*Math.min(1,(n-9.5)/3)})}var Pl=new Ge(new Ft(.5,.5),new Hn({map:Fl(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Pl.rotation.x=-Math.PI/2;bt.add(Pl);var qa=new tn;qa.position.set(0,0,-jn);bt.add(qa);var wt=null,ct=null,Xa=new tn;Xa.rotation.y=Math.PI;bt.add(Xa);async function wx(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new Ma,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=31").then(Wl),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=qt,l.anisotropy=8;wt=new ol(qa,t,Cl),qa.updateMatrixWorld(!0),ct=new ol(Xa,t,Cl,{lu:Ga,lf:tu,half:.18}),Xa.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new dt({map:r,roughness:.62}),"skin"),s(new dt({map:a,roughness:.82,side:Et}),"cloth"),s(new dt({map:a,roughness:.76,side:Et}),"cloth"),new dt({color:"#ecebe6",roughness:.5}),new dt({color:"#131c3c",roughness:.9})];o.forEach(Kg),t.groups.forEach((l,c)=>{let h=new it,u=l.count,d=(E,w)=>new qe(new Float32Array(i,l[E],u*w),w);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new qe(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new qe(new Uint32Array(i,l.idx,l.ni),1));let f=new fr(h,o[c]);f.bind(wt.skeleton,new Ee),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,wt.root.add(f);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,p=v?l.ni:u,g=[],y=E=>{let w=m[E*4];return w>=3&&w<=13};for(let E=0;E<p;E+=3){let w=v?v[E]:E,A=v?v[E+1]:E+1,b=v?v[E+2]:E+2;!y(w)&&!y(A)&&!y(b)&&g.push(w,A,b)}let x=h.clone();x.setIndex(g);let M=new fr(x,o[c]);M.bind(ct.skeleton,new Ee),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,ct.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var ou=new tn;bt.add(ou);var Ig=Xe(0,1,0),Tx=Xe(1,0,0),Ga=.296,tu=.258,Vh=new Ke,oo=[];function Ax(n){let i=.636-(Ga+tu),r=s=>s>=.636?s-i:s>=.334?Ga+(s-.334)*tu/(.636-.334):s*Ga/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function Ex(){let n=Ax(await k0(new URL("./arm/",location.href).href)),e=Fl(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=wr()*i,o=r*(.25+wr()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+wr()*.7})`,t.lineWidth=1+wr()*3.2;let c=l*2.1-26,h=50+wr()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${wr()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(wr()*i,wr()*r,1,3)},!0);for(let t of[-1,1]){let i=new fn,r=new fn,a=new fn;i.add(r),r.position.y=Ga,r.add(a),a.position.y=tu;let s={vmA:{value:new ve},vmP:{value:new D(1,.5,1)},vmR:{value:new Be},vmE:{value:Xe()},vmS:{value:Xe()},vmC:{value:.72}},o=Fe.viewmodel(H0(n),s),l=new fr(G0(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,ou.add(l),l.add(i);let c=V0(a),h=W0(n,t,i,r,a,l,c),u=Cx(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new ve(y,g)),f=new ya(d,48),m=f.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),E=Math.atan2(M,y),w=1+.03*Math.sin(5*E+x*38)*yt(x,-.03,.12)+.018*Math.sin(9*E-x*60)*yt(x,-.02,.1);m.setXYZ(g,y*w,x,M*w*.96)}f.computeVertexNormals();let v=Fe.viewmodel(new dt({map:e,roughness:.82,side:Et}),s,!0),p=new Ge(f,v);p.layers.enable(1),p.frustumCulled=!1,p.castShadow=!0,i.add(p),oo.push({sign:t,meshes:[l,p],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:Xe(),elbow:Xe(),wrist:Xe(),tip:Xe()})}Fe.rig=oo}function yt(n,e,t){return It.smoothstep(n,e,t)}function Cx(n,e,t){let i=n.skeleton,r=i.bones.length,a=new fn,s=[0,1,2].map(()=>new fn);a.position.y=Ga,e.add(a);for(let p of s)t.add(p);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(p=>p.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,f=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let p=0;p<u.count;p++){let g=u.getY(p);if(g>=m[3]){for(let b=0;b<4;b++)d.getComponent(p,b)===1&&d.setComponent(p,b,r+3);continue}let y=(g-Ga)/.085,x=yt(-y,0,1),M=yt(y,0,1),E=0;for(;E<2&&g>m[E+1];)E++;let w=yt(g,m[E],m[E+1]),A=[[0,x],[r,1-x-M],[v[E],M*(1-w)],[v[E+1],M*w]];d.setXYZW(p,...A.map(b=>b[0])),f.setXYZW(p,...A.map(b=>b[1]))}return n.bind(new Bi(l,c),new Ee),{mid:a,tw:s}}var Bl=new Ge(new ci(.115,20,14),new Hn({colorWrite:!1,depthWrite:!1}));Bl.castShadow=!0;Bl.scale.set(.85,1.15,1);bt.add(Bl);var Tl=0,Li=Xe(),ni=n=>n.set(-n.x,n.y,-n.z);function Rx(n,e){let t=new on().setFromQuaternion(n.W[2],"YXZ");return ni(e.set(0,(.094-.034*Tl)*Cl,(.07+.034*Tl)*Cl).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var za=Xe(),Ks=Xe(),Js=Xe(),Gh=Xe(),Dg=Xe(),yl=Xe(),ta=Xe(),br=Xe(),xl=new Ke,Ug=new Ke,Ng=new Ee,Fp=new Ke,Hh=new Ke,Lx=Xe();function Px(){let n=ct.side.L.arm,e=ct.side.R.arm;for(let t of oo){let i=t.sign<0?n:e;Js.copy(i.shoulder),za.copy(i.elbow),Ks.copy(i.wrist),i.jolt&&(za.y+=i.jolt*.55,Ks.y+=i.jolt),ni(Js),ni(za),ni(Ks),Js.y+=On,za.y+=On,Ks.y+=On,t.shoulder.copy(Js),t.elbow.copy(za),t.wrist.copy(Ks),t.tip.copy(i.wrist).addScaledVector(i.g,.15),ni(t.tip),t.tip.y+=On,ta.copy(i.g),br.copy(i.n).negate(),ni(ta),ni(br),br.addScaledVector(ta,-br.dot(ta)).normalize(),yl.crossVectors(ta,br),xl.setFromRotationMatrix(Ng.makeBasis(yl,ta,br)),Gh.subVectors(Ks,za).normalize(),Dg.subVectors(za,Js).normalize(),ta.copy(Ig).applyQuaternion(xl),Ug.setFromUnitVectors(ta,Gh).multiply(xl),t.arc.update(Gh,xl),br.copy(i.h),ni(br);let r=(s,o)=>(yl.crossVectors(br,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(Ng.makeBasis(yl,s,Lx.crossVectors(yl,s))));r(Dg,Fp),r(Gh,Hh),t.clavicle.position.copy(Js),t.clavicle.quaternion.copy(Fp),t.hinge.quaternion.copy(Fp).invert().multiply(Hh),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Vh.copy(Hh).invert().multiply(Ug);let a=2*Math.atan2(Vh.y,Vh.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(Ig,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Hh).invert().multiply(xl);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Vh.setFromAxisAngle(Tx,-o*(c?1:.55))))}}}var mt=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],jp=1,Yp=0,Xh=.07,Ve="menu",ht=0,_t=0,st=1.5,un=Xe(),nn=Xe(),St=Xe(),bn=!1,lo=0,sf=0;var Il=0,Va=0,ra=0,Ix=0,zp=0,Bp=0,rn=0,Vn=0,kn=0,ri=0,ii=0,ei=0,Sl=0,$p=0,Cr=0,Qg=0,jh=0,Zp=0,Ba=9,ev=Xe(),tv=Xe(),aa=null,Pi=null,Kp=0,Xt={act:"set",t:9,id:"h0"},vt={act:"dig",t:9,id:"m0"},Yh=()=>ct.mover,Mt=Mg(),Lt=Ip(Mt.sel),ji="drive",Zi="drive",lu=1,Dl=1,Tr=0,Jp=0,io=null,ro=null,Rr=!1,wn=Xe(0,-ja,0),of=()=>dg(Lt.cat),Dx=()=>It.lerp(1.3,.72,of()),Qp=()=>Math.min(1,Lt.rally/45),Ux=(n,e)=>e?(n==="set"?.2:.13)*It.lerp(1,.78,Math.max(of(),Qp()*.7))*(1-.38*Math.min(1,Lt.rally/80)):(n==="set"?.078:.058)*Dx()*(1-.28*Qp()),ti=.415,Ul=.5*ja*ti*ti,Fg=n=>Math.abs(n)<ti?Ul*(1-(n/ti)**2):0,nv=0,On=0,na=0,pi=null,Ki=null,Jt=0,zg=(n,e,t)=>Jt?Math.max(n.act==="spike"?Fg(n.t):0,e==="spike"&&t<ti?Fg(t):0):0,Bg=(n,e,t,i)=>{if(!Jt)return n;let r=t==="spike"?yt(i,ti+.42,ti+.16)*yt(i,ti-.1,ti+.1):0,a=e.act==="spike"?yt(e.t,ti-.04,ti+.07)*yt(e.t,ti+.42,ti+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},iv=()=>{if(Jt<2||Ce.position.z>Ua)return!1;let n=Bt.position,e=(Ua-n.z)/(Ce.position.z-n.z);return n.y+(Ce.position.y-n.y)*e<qs},cu=()=>{let n=(Ua-un.z)/St.z;return n>0&&n<st?{k:n,h:un.y+St.y*n+.5*wn.y*n*n-qs-Qt}:null},ao=(n,e)=>Ux(n,e)*(Jt>1&&n==="dig"?1.35:1);function nu(n,e){let t=cu();if(!t||!e&&t.h>=n)return;let i=n-t.h;wn.y-=2*i/(t.k*(st-t.k)),St.copy(nn).sub(un).divideScalar(st).addScaledVector(wn,-.5*st)}function lf(n,e){n.act=e,n.t=0,n.id="c"+ ++Kp,Fx(n===vt?"me":"him")}var Yi=(n,e)=>n+Math.random()*(e-n),Sn=It.clamp,Nx={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},rv=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],cf=rv[0],Ii={me:[0,0],him:[0,0]},Dn=[0,0],$h=9;function Fx(n){let[e,t,i]=cf[n],r=Ii[n];if(!(n==="me"&&$h<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=Yi(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var iu=()=>{let n=Math.max(3,jn-kn-ii);wt.faceT=Math.atan2(-ri-Vn,n),ct.faceT=Math.atan2(-Vn-ri,n)};function zx(n){$h+=n;let e=Ve==="play"&&mt[ht].who==="me",t=Ve==="play"&&mt[ht].who==="him",i=1-Math.exp(-n*4.5);if(Dn[0]||Dn[1]){$h=0;let[r,a,s]=cf.me,o=Ii.me;o[0]=Sn(o[0]-Dn[0]*2.1*n,-r,r),o[1]=Sn(o[1]+Dn[1]*2.1*n,a,s)}!e&&(vt.t>(Jt&&vt.act==="spike"?.46:.28)||$h<.1)&&(ri+=(Ii.me[0]-ri)*i,ii+=(Ii.me[1]-ii)*i),!t&&Xt.t>(Jt&&Xt.act==="spike"?.46:.28)&&Ve==="play"&&(Vn+=(Ii.him[0]-Vn)*i,kn+=(Ii.him[1]-kn)*i),iu()}function Wh(n,e,t,i){let[r,a,s]=Nx[n];return[e+Yi(-r,r)*i,t+Yi(a,s)*i]}function av(n,e,t=1){ht=n,_t=0,bn=!1,Gn=null,pi=null;let i=mt[n],r=Math.min(1,lo/18),a=.7+.3*r;st=It.lerp(i.T,i.min,r)*t,un.copy(e);let s=i.act==="dig"?i.who==="him"?ji:Zi:null,o=s&&Ri[s],l=s==="cut"?i.who==="him"?lu:Dl:0;if(i.who==="me"?(o&&(ii=Sn(ii+o.near,-1.6,1.7),ri=Sn(ri+l*.62,-2.2,2.2)),[ri,ii]=i.act==="dig"?Wh("dig",ri,ii,a):Wh(i.act,...Ii.me,a),Jt&&(i.act==="spike"?(ii=Yi(1.95,2.2),ri*=.75):i.act==="set"&&(ii+=.45)),iu(),Pi={act:i.act,p:ct.predict(i.act,ri,ii,Qt),r:Qt},nn.copy(ni(Pi.p.clone())),Jt&&i.act==="spike"&&(nn.y+=Ul)):([Vn,kn]=i.act==="dig"?Wh("dig",Vn,kn,a):Wh(i.act,...Ii.him,a),o&&(Vn=Sn(Vn+(l?l*.95:Il*.55),-2.4,2.4),kn=Sn(kn+o.near,-1.8,1.8),Il=0),Jt&&(i.act==="spike"?(kn=Yi(1.8,2.1),Vn*=.75):i.act==="set"&&(kn+=.45)),iu(),nn.copy(wt.predict(i.act,Vn,kn,Qt)),aa={act:i.act,p:nn.clone(),r:Qt},nn.z-=jn,Jt&&i.act==="spike"&&(nn.y+=Ul),Ki&&nn.set(Sn(Vn+Ki.s*Yi(1,1.5),-4.2,4.2),Qt,Math.min(-8.2,-jn+kn-Yi(.1,.9)))),i.act==="dig"&&(st*=Sn(Math.hypot(nn.x-un.x,nn.z-un.z)/6.4,.85,1.3)*(i.who==="me"?It.lerp(1.12,.84,of())*(1-.1*Qp()):1)/(o.speed||1)),i.act==="dig"&&i.who==="him"&&Yp&&(st=Math.hypot(nn.x-un.x,nn.z-un.z)/(Yp*(o.speed||1))),o?.time&&(st=o.time*Yi(.96,1.06)),wn.set(0,-ja,0),o?(wn.y*=1+o.dip,wn.x=l*o.side,Al=o.spin,wl.set(-Math.sign(un.z-nn.z||1),0,0),l&&wl.set(wl.x*.55,-l*Math.sign(un.z-nn.z||1),0).normalize()):wl.set(1,.2,0).normalize(),St.copy(nn).sub(un).divideScalar(st).addScaledVector(wn,-.5*st),Jt&&i.act==="dig"&&i.who==="me"&&(nu(.05),Lt.cat>1&&Math.random()<.05)){nu(-.02,!0);let c=cu();c&&(pi={k:c.k,kind:"tape",his:!0})}Qg=Cr,Cr=Math.round(St.length()*3.6),i.who==="me"&&i.act==="dig"&&!o.time&&gn.rush(st),i.who==="him"&&i.act==="spike"&&(Zi=pg(Ht[Lt.cat].pool),Dl=Math.random()<.5?-1:1),Ct.cue(i.who==="me"?i.label:"",i.who==="me"&&o&&Zi!=="drive"&&Lt.cat<4&&Jt<2?Ri[Zi].name:"")}function Og(n){let e=st-_t+(rn>0?rn:0),t=ht;for(;mt[t].who!==n;)t=(t+1)%6,e+=It.lerp(mt[t].T,mt[t].min,Math.min(1,lo/18));return[mt[t].act,e]}function sv(n,e,t){if(n!=="set"){av((ht+1)%6,Ce.position.clone(),t),oa.v=n==="spike"?.24:.13,oa.dir.copy(St).normalize();return}rn=Xh,jp=t,ev.copy(Ce.position),tv.copy(Ce.position).add(Xe(0,.085,e==="me"?-.045:.045))}function ov(n,e){return e.copy(un).addScaledVector(St,n).addScaledVector(wn,.5*n*n)}function Bx(){Jt=Mt.mode,Ji.mode=Jt,cf=rv[Jt?1:0],ct.run=wt.run=Jt>0,Ki=pi=null,lo=0,Lt=Ip(Mt.sel,Jt,ka),Ct.play(Lt),Ii.me=[0,Jt?-.4:0],Ii.him=[0,Jt?-.4:0],ri=ii=0,Ve="dead",ra=.45,lv()}var Oa=Xe();function lv(){ht=5,_t=0,st=1,rn=0,bn=!1,[Vn,kn]=Ii.him,iu(),aa={act:"set",p:wt.predict("set",Vn,kn,Qt),r:Qt},Oa.copy(aa.p),Oa.z-=jn,wt.mover.cut(Xt.act,Xt.t,"set",1),Ct.cue("")}var Ox=.8,Gn=null,Nl=!1,Ha=0,sa=0,hf=()=>{if(Ve==="play"&&mt[ht].who==="me"&&mt[ht].act!=="spike"){df(.5);return}Nl=!0,Ha=0},hu=()=>{Nl=!1,Ha=0};function uf(){if(!Nl)return;let n=Ha;if(hu(),mt[ht].act==="spike"){let e=$x();df(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function df(n=.65,e="drive",t=1){if(Ve!=="play"||bn||Gn||rn>0)return;let i=mt[ht];if(i.who!=="me")return;let r=_t-st;if(r<-.45)return;let a=Math.abs(r)<=ao(i.act,1);if(ji=e,lu=t,!a){bn=!0,Ct.miss(r<0?"Troppo presto":"Troppo tardi"),gn.swing(),St.set((Math.random()-.5)*2,r<0?-1:1,-1.2),un.copy(Ce.position),pf();return}if(r<-.01){Gn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}cv(n,r)}function cv(n,e){let t=mt[ht],i=Math.abs(e),r=ao(t.act,0),a=i<=r,s=a?"#":i<=r+(ao(t.act,1)-r)*.6?"+":"-",o=Wx(),l=Ri[ji];bn=!0,Gn=null,Ix=a?1:0,lo++,Pi={act:t.act,p:ni(Ce.position.clone()),r:Qt},Pi.p.y-=On,lf(vt,t.act),Yh().cut(vt.act,0,mt[(ht+2)%6].act,2),Yh().off.fill(0,19),t.act!=="spike"&&Yh().off.fill(0,9),Kh=1,ct.snap=!0,io=t.act==="spike"?ji:null,gn.hit(io==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Sn(Cr/60,.3,1):io==="tip"?.3:io==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Ki=Jt&&t.act==="spike"&&a&&(["drive","topspin"].includes(ji)&&n>=.9&&c||ji==="cut"&&n>=.6&&c||l.time&&Lt.fast&&["drive","topspin"].includes(Lt.last.at(-2)))?{s:ji==="cut"?Hx():Math.random()<.5?-1:1}:null,sv(t.act,"me",t.act==="spike"?(Yp=It.lerp(8.2,18.2,n)*(a?1:.93),1):It.lerp(.84,1.26,n)),Jt&&t.act==="spike"){let d=cu();if(d){let f=nv=d.h+(a?.12:-.04-.24*Sn((i-r)/(ao(t.act,1)-r),0,1));f<-.13&&!Ki?pi={k:d.k,kind:"net"}:f<0&&!Ki?(nu(-.02,!0),pi={k:d.k,kind:"tape"}):nu(.03)}}if(t.act==="spike"){let d=l.time?0:n;Vg(l.time?.16:It.lerp(.32,1.15,d)*(a?1:.8),"spike",yt(d,.22,1)*(a?1:.85))}else t.act==="dig"?Vg((a?1:.78)*It.lerp(.6,1.05,n)*Sn(o/42,.8,1.15),"dig",.8*yt(o,38,64)):(jt.y.v+=.22,jt.pitch.v+=.35);if(pi?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act],u=mg(Lt,{skill:h,grade:s,clean:c,shot:ji,p:n,kmh:Cr,caught:o,his:Zi});sf=Lt.pts,a&&gn.note(Lt.hash-1),u.zoneOn&&(zt.zone=!0,Jp=0),u.zoneOff&&(zt.zone=!1),Ct.touch(Lt,u,{skill:h,grade:s,clean:c,shot:ji,kmh:t.act==="spike"?Cr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Zh=[{x:0,v:0},{x:0,v:0}],Sr=new ve,kg=Xe(),ef=Xe(),Op=Xe(),hv=Xe(),uv=0,ia=0,dv=!1,tf=9;function Vg(n,e,t=0){let i=e==="spike";ei=(i?.085:.075)*n,jh=(i?.2:.17)*n,$p=(i?1.75:1.35)*n,Sl=(i?1.9:1.1)*n,Zp=(i?1:.8)*n,Ba=0,ef.copy(Ce.position),hv.copy(St),tf=0,dv=i,ia=t,uv=i?t**2.4:.45*t**2,oa.v=(i?.4:.34)*n,i?(jt.pitch.v-=6.4*n,jt.roll.v+=3.2*n,jt.yaw.v+=2.9*n,jt.y.v-=1.3*n,jt.z.v-=1.8*n,Zh[1].v+=5*n):(jt.y.v-=2.9*n,jt.pitch.v-=4.2*n,jt.roll.v+=Yi(-1.6,1.6),jt.z.v+=2.1*n,Zh[0].v-=6.5*n,Zh[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function pf(n){Ki=pi=null,Ve="dead",ra=-.75,rn=0,lo=0,wn.set(0,-ja,0),zt.zone=!1;let e=vg(Lt,n||{spike:"A",set:"E",dig:"D"}[mt[ht].act]);Ct.cue(""),Ct.ground(Lt),e||(ff=!0)}function kx(){Ki=null,Ve="dead",ra=-.95,rn=0,St.addScaledVector(wn,_t),St.y=-St.y*.55,St.x*=.7,St.z*=.7,wn.set(0,-ja,0),gn.bounce(1),gn.crowd(1);let n=gg(Lt);sf=Lt.pts,Ct.cue(""),Ct.point(Lt,n)}function Vx(){let n=pi;if(pi=null,ov(n.k,Ce.position),n.kind==="net"){St.set(St.x*.1,-.4,(Ce.position.z>Ua,1*.55)),Ce.position.z=Ua+Qt*1.1,Ce.position.y=Math.min(Ce.position.y,qs-.12),Ji.hit(Ce.position,.34),gn.net(1),Ct.miss("In rete"),pf("A");return}Ji.hit(Ce.position,.13),gn.net(.45),Ct.tape(),un.copy(Ce.position),un.y=Math.max(un.y,qs+Qt),_t=0,st=Yi(.72,.86),wn.set(0,-ja,0),St.copy(nn).sub(un).divideScalar(st).addScaledVector(wn,-.5*st),Al*=.3,Cr=Math.round(St.length()*3.6)}var ff=!1;function Gx(){ff=!1,Ve="over",zt.zone=!1,zt.live=!1;let n=bg(Mt,Lt);Ct.end(Lt,n),n.promo&&gn.fanfare()}var Hx=()=>lu,Wx=()=>mt[ht].act==="dig"?Cr:Qg;function Gg(){let n=mt[ht];lf(Xt,n.act),wt.mover.cut(n.act,0,mt[(ht+2)%6].act,2),ro=n.act==="spike"?Zi:null,gn.hit(ro==="tip"?"set":n.act,ro==="roll"?.45:ro==="cut"?.75:.92,!1),sv(n.act,"him")}var _l=Xe();function qx(n){let e=mt[ht],t=Ve==="play"&&e.who==="me"&&!bn&&!Gn&&rn<=0&&st-_t<.8&&!iv();t&&(Fe.toScreen(nn,_l),Ct.at(_l.x,_l.y)),Ct.marker(t?{x:_l.x,y:_l.y,left:st-_t,win:ao(e.act,0)}:null,n)}var Xx=()=>Ve!=="play",Ml=Xe(0,-9,0),Hg=Xe(),Wg=Xe(),kp=0,Vp=Xe(),wl=Xe(1,.2,0).normalize(),bl=Xe(),Al=3,Gp=0,Kh=0,Qs=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),jt={y:Qs(4.2,.72),pitch:Qs(4.6,.7),roll:Qs(4,.72),yaw:Qs(4.4,.72),x:Qs(3.6,.8),z:Qs(3.4,.75)},Qn=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function pv(n,e){jt.y.v-=.14*e,jt.pitch.v-=.05*e,jt.roll.v+=n*.06*e,gn.step(e,!0)}var eo=(n,e,t,i)=>Math.sin(Va*n*.09+i)*.6+Math.sin(Va*e*.09+i*2.1)*.4;function jx(n,e,t,i){let r=Ve==="play"&&mt[ht].who==="me"&&t==="spike"&&!bn&&rn<=0;Nl&&r&&!Gn&&(Ha=Math.min(1,Ha+e/Ox));let a=r&&(Nl||Gn)?yt(Gn?Gn.p:Ha,0,1):0;sa+=(a-sa)*(1-Math.exp(-e*(a>sa?14:9)));let s=sa*(1-yt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function qg(n,e,t,i){let r=yt(e,.4,.85)*yt(t,.35,.95),a=i?1:.4,s=Math.sin(Va*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Va*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Va*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Va*1.9+i+.5),n}function Xg(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=yt(t.t,0,.07)*(1-yt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function Yx(n,e,t){if(e!=="spike"||!Ri[Zi].time||t>.6)return n;let i=yt(.6-t,0,.28)*(Zi==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var jg=(n,e,t)=>n+It.clamp(e-n,-9*t,14*t);function Wa(n){let e=n;ei>0?(ei-=n,e=n*.03):jh>0&&(jh-=n,e=n*It.lerp(1,.32,Sn(jh/.17,0,1)));let t=(b,U)=>b&&U<.34?b==="tip"?.45:b==="roll"?.72:1:1;Va+=e,Xt.t+=e*t(ro,Xt.t),vt.t+=e*t(io,vt.t);{let b=Lt.zone&&Ve==="play"?1:0;Tr+=(b-Tr)*(1-Math.exp(-n*(b?2.2:5))),Tr<.002&&(Tr=0),Rl.zone=Er.zone=Fe.zone=Tr,b&&(Jp-=n)<=0&&(Jp=1.05,gn.heart())}if(Ve==="play"&&rn>0){rn-=e;let b=1-Math.max(0,rn)/Xh;Ce.position.lerpVectors(ev,tv,b*b),Ce.position.y-=Math.sin(Math.min(1,b*2)*Math.PI)*.018,rn<=0&&(Al=.8,av((ht+1)%6,Ce.position.clone(),jp),jp=1)}else if(Ve==="play"){_t+=e*(Gn?Gn.rate:1);let b=mt[ht],U=(b.act==="dig"?.045:.12)/Math.hypot(St.x+wn.x*st,St.y+wn.y*st,St.z);ov(_t<=st?_t:b.who==="me"?st+U*(1-Math.exp((st-_t)/U)):st,Vp),Ce.position.copy(Vp),pi&&_t>=pi.k?Vx():(b.who==="me"&&!bn&&_t>st&&(Pi.p.copy(ni(Vp.clone())),Pi.p.y-=On),Gn&&_t>=st?(_t=st,Ce.position.copy(nn),cv(Gn.p,Gn.err)):b.who==="him"&&_t>=st?(Ce.position.copy(nn),Ki?kx():Gg()):b.who==="me"&&!bn&&_t>st+ao(b.act,1)&&(bn=!0,lf(vt,b.act),vt.t=_t-st,Ct.miss("Non l'hai toccata"),gn.swing(),un.copy(Ce.position),St.addScaledVector(wn,_t),_t=0,pf()))}else if(Ve==="dead")if(ra+=e,ra<.45&&ra-e<=.45)St.y-=ja*e,Ce.position.addScaledVector(St,e),Ce.position.y<Qt&&(Ce.position.y=Qt,St.y<-.6&&gn.bounce(Math.min(1,-St.y/6)),St.y*=-.62,St.x*=.8,St.z*=.8);else{if(ff){Gx();return}ra-e<.45&&(Ct.clear(),lv()),_t+=e;let b=Math.min(1,_t/st),U=b<.35?0:(b-.35)/.65;Ce.position.set(Oa.x,Oa.y,Oa.z);let z=1.08;b<.35?Ce.position.y=z:Ce.position.y=z+(Oa.y-z)*U+4*.55*U*(1-U),Ce.position.z+=.1*(1-U),b>=1&&(Ve="play",Ce.position.copy(Oa),Al=2,Gg())}else Ve==="menu"&&Ce.position.set(0,1.05,-jn+.32);Ce.rotateOnWorldAxis(wl,e*Al),oa.v*=Math.exp(-e*26),Jg(),qh.copy(St),Ve==="play"&&qh.addScaledVector(wn,_t),Sx(qh.length()),Pl.position.set(Ce.position.x,.006,Ce.position.z),Pl.material.opacity=Di?0:It.clamp(1-Ce.position.y/4,.15,1),Ji.update(e),zx(e);let i="set",r=9,a="spike",s=9;if(Ve==="play"){if([i,r]=Og("him"),[a,s]=Og("me"),mt[ht].who==="me"&&bn&&rn>0)s=9;else if(mt[ht].who==="me"&&!bn){let b=a==="spike"?.035:.012;s<b&&(s=b*Math.exp((s-b)/b*.5))}}else Ve==="dead"&&ra>=.45&&(r=st-_t);if(Ve==="play"&&rn>0)if(mt[ht].who==="him"){let b=(ht+2)%6;i=mt[b].act,r=9}else a=mt[(ht+2)%6].act,s=9;wt.feet(e,Xt.act,Xt.t,Xt.id,i,r,"n"+Kp+i+(Ve==="dead"),Vn,kn);{let b=zg(Xt,i,r),U=zg(vt,a,s);On>.05&&U<=.05&&pv(1,1.5),na>.05&&b<=.05&&gn.step(1,!1),na=b,On=U,qa.position.y=na,Xa.position.y=On,wt.air=yt(na,.02,Ul*.75),ct.air=yt(On,.02,Ul*.75)}bl.copy(Ce.position),bl.z+=jn,bl.y-=na;let o=Math.max(aa&&i===aa.act?yp(i,0,r):0,Xt.act&&Xt.t<.2?1-yt(Xt.t,Xt.act==="set"?Xh:0,Xt.act==="set"?.18:.11):0);Gp=jg(Gp,o,e);let l=aa?{...aa,p:Xt.t<.2&&rn>0&&mt[ht].who==="him"?bl:aa.p}:null;wt.pose(Bg(Xg(Yx(qg(wt.mover.update(e,Xt.act,Xt.t,i,r),Xt.t,r,1.3),i,r),ro,Xt,Dl),Xt,i,r),e,bl,l,Gp);let c=Math.max(Pi&&a===Pi.act&&!bn?yp(a,0,s):0,vt.t<.2?1-yt(vt.t,vt.act==="set"?Xh:0,vt.act==="set"?.2:.11):0);Kh=jg(Kh,c,e),ct.feet(e,vt.act,vt.t,vt.id,a,s,"m"+Kp+a+(Ve==="dead"),ri,ii);let h=qg(Yh().update(e,vt.act,vt.t,a,s),vt.t,s,0),u=ni(Ce.position.clone());u.y-=On,jx(h,e,a,s),Xg(h,io,vt,lu),Bg(h,vt,a,s),ct.pose(h,e,u,Pi?{...Pi,p:rn>0&&mt[ht].who==="me"?u:Pi.p}:null,Kh);for(let[b,U]of[[0,"L"],[1,"R"]]){let z=Zh[b],k=n/4;for(let j=0;j<4;j++)z.v+=(-7100*z.x-58*z.v)*k*(ei>0?.12:1),z.x+=z.v*k*(ei>0?.12:1);ct.side[U].arm.jolt=z.x}Px(),Rx(ct,Li),Li.y+=On,Bl.position.set(Li.x,Li.y+.02,Li.z+.17);for(let b in jt){let U=jt[b],z=4,k=e/z;for(let j=0;j<z;j++)U.v+=(-U.k*U.x-U.c*U.v)*k,U.x+=U.v*k}let d=Ce.position.x-Li.x,f=Ce.position.y-Li.y,m=Math.max(.8,Li.z-Ce.position.z),v=Ve==="play"&&mt[ht].who==="me",p=v&&mt[ht].act==="dig"&&!bn?yt(-(st-_t),-.45,-.12):vt.act==="dig"&&vt.t<.5?1-yt(vt.t,.25,.5):0,g=Ve==="menu"?-.03:Sn(Math.atan2(f,m)*.34-.05,-.26,.36);g+=(-.2-g)*p;let y=v&&mt[ht].act==="set"&&(rn>0||!bn)?yt(-(st-_t),-.65,-.15):vt.act==="set"&&vt.t<.3?1-yt(vt.t,.1,.3):0;g+=(.16-g)*y,Tl+=(p-Tl)*(1-Math.exp(-e*9)),Fe.back=.4-.33*Tl-.12*y,zp+=(g-zp)*(1-Math.exp(-e*8)),Bp+=(Sn((-Math.atan2(d,m)-ct.face)*(v&&mt[ht].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Bp)*(1-Math.exp(-e*8));let x=yt(ct.hip.distanceTo(Hg)/Math.max(e,.001),.6,2.2);Hg.copy(ct.hip),kp+=(x-kp)*(1-Math.exp(-e*7));let M=Qn*(9e-4+.0016*kp),E=new on().setFromQuaternion(ct.W[2],"YXZ");{let b=Math.max(1-yt(vt.t,.2,.45),v&&!bn?yt(-(st-_t),-.4,-.15):0),U=Ml.distanceTo(Li)>.6;Ml.lerp(Li,U?1:1-Math.exp(-e*It.lerp(11,60,b)))}Bt.position.set(Ml.x+jt.x.x*Qn+eo(17,29,43,1)*M*.8,Ml.y+jt.y.x*Qn+eo(19,31,47,2)*M*.9,Ml.z+jt.z.x*Qn+eo(15,27,41,3)*M*.6),Bt.rotation.set(zp+jt.pitch.x*Qn+eo(21,33,52,4)*M,ct.face+Bp+jt.yaw.x*Qn+eo(18,31,49,5)*M,-E.z*.45*Qn+jt.roll.x*Qn+eo(16,28,45,6)*M*1.2),ei<=0&&($p*=Math.exp(-n*6.2),Sl*=Math.exp(-n*It.lerp(9,4.6,ia)),Sl<.06&&(Sl=0)),Zp*=Math.exp(-n*(ei>0?1:9)),Ba+=n,Fe.kick=1-Sn(.115*$p*Qn,0,.205)+.075*sa*Qn,Fe.hit=Zp*Qn,Fe.freeze=ei>0;{let b=uv*Qn,U=Ba/.6;Fe.toScreen(ef,kg,Sr),Fe.rings[0].set(Sr.x,Sr.y,.19+(.45+.85*b)*(1-Math.exp(-Ba*4.2)),U<1?b*yt(Ba,0,.07)*(1-U)**1.4:0),ei<=0&&(tf+=e),[.035,.08,.14].forEach((z,k)=>{let j=tf-z,ne=Fe.rings[k+1];if(!dv||b<=0||j<=0||j>.46){ne.w=0;return}Op.copy(ef).addScaledVector(hv,z);let K=Op.distanceTo(Bt.position);Fe.toScreen(Op,kg,Sr),ne.set(Sr.x,Sr.y,(Qt*1.35+.5*(1-Math.exp(-j*6)))/Math.max(.5,K),b*.95*yt(j,0,.08)*(1-j/.46)**1.4)}),Fe.flutter.value.set(.0075*b*Math.exp(-Ba*5.5),Ba)}Fe.rush=(Di?1:.6)*Qn*(.045+.06*ia)*Sl,Fe.toScreen(qa.position.clone().setY(1.3),Wg,Fe.focus);let w=vt.act!=="set"&&!Xx()?(.45+1.05*ia)*(1-yt(vt.t,.1+.08*ia,.34+.16*ia)):0,A=v&&!bn&&mt[ht].act==="spike"?yt(-(st-_t),-.15,-.03)*(.35+.95*sa):0;{let b=Ce.position.distanceTo(Bt.position);Fe.toScreen(Ce.position,Wg,Sr),Fe.keep.set(Sr.x,Sr.y,Qt/Math.max(.3,b)*1.25,ei>0?1:0),Fe.him.copy(In.him)}Fe.shutter=.04*Math.max(w,A),Fe.cap=ei>0?.05+.09*ia:A>w?.08+.12*sa:.07+.33*ia,Fe.ball.set(Ce.position.x,Ce.position.y,Ce.position.z,Qt*(1-oa.v*.3)),[[wt,1],[ct,-1]].forEach(([b,U],z)=>["L","R"].forEach((k,j)=>{let ne=b.side[k].foot.p;In.feet[z*2+j].set(ne.x*U,ne.y+(b.side[k].foot.lift||0)+(z?na:On)*1,ne.z*U-(z?0:jn),.17)})),Fe.cull.length||Fe.cull.push({o:wt.root,s:new pn(Xe(),1.5)},{o:ct.root,s:new pn(Xe(),.86)}),Fe.cull[0].s.center.set(wt.hip.x,1.1+na,wt.hip.z-jn),Fe.cull[1].s.center.set(-ct.hip.x,.72+On,-ct.hip.z),In.him.set(wt.hip.x,0,wt.hip.z-jn,Cl),In.ball.set(Ce.position.x,Ce.position.y,Ce.position.z,Qt),qx(n)}var Ui=null,nf=0,uu=null,Ar=[],co=new Set;function $x(){for(let o of["Down","Up","Left","Right"])if(co.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=Ar.findIndex(o=>n-o[0]<140),t=Ar.at(-1),i=Ar[Math.max(0,e-1)];if(Ar=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var fv=()=>{Ui=null,Dn=[0,0]},Yt=null,Yg=(n,e)=>{let t=n/(Yt?44:70),i=-e/(Yt?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},du=()=>{Yt=null,Dn=[0,0],Ct.stick(null)};addEventListener("pointerdown",n=>{if(Ve==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!Yt&&n.clientX<innerWidth*.42){Yt={id:n.pointerId,o:[n.clientX,n.clientY]},Ct.stick(Yt.o,Yt.o);return}di={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(Ve==="menu"||Ve==="over"||Rr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!Yt&&n.clientX<innerWidth*.42){Yt={id:n.pointerId,o:[n.clientX,n.clientY]},Ct.stick(Yt.o,Yt.o);return}Ui===null&&(uu=n.pointerId,Ui=n.clientX,nf=n.clientY,Ar=[[performance.now(),Ui,nf]],hf())}});addEventListener("pointermove",n=>{if(Yt&&n.pointerId===Yt.id){Dn=Yg(n.clientX-Yt.o[0],n.clientY-Yt.o[1]),Ct.stick(Yt.o,[n.clientX,n.clientY]);return}if(di&&n.pointerId===di.id){let e=2.6/Math.min(innerWidth,innerHeight);Ot.yaw+=(n.clientX-di.x)*e,Ot.pitch=Sn(Ot.pitch+(n.clientY-di.y)*e,-1.2,1.25),di.x=n.clientX,di.y=n.clientY;return}Ui===null||n.pointerId!==uu||(Ar.push([performance.now(),n.clientX,n.clientY]),Ar.length>40&&Ar.shift(),n.pointerType!=="touch"&&(Dn=Yg(n.clientX-Ui,n.clientY-nf)),Math.abs(n.clientX-Ui)>42&&(Il=Math.sign(n.clientX-Ui)))});addEventListener("pointerup",n=>{if(di?.id===n.pointerId){di=null;return}if(Yt&&n.pointerId===Yt.id){du();return}n.pointerId===uu&&Ui!==null&&(Ar.push([performance.now(),n.clientX,n.clientY]),Ui=null,Yt||(Dn=[0,0]),uf())});addEventListener("pointercancel",n=>{di?.id===n.pointerId&&(di=null),Yt&&n.pointerId===Yt.id?du():n.pointerId===uu&&(Ui=null,Yt||(Dn=[0,0]),hu())});var ho=new Set,rf={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},mv=()=>{let n=0,e=0;for(let i of ho)n+=rf[i][0],e+=rf[i][1];let t=Math.hypot(n,e)||1;Dn=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{gv=e.shiftKey});addEventListener("keydown",n=>{rf[n.code]&&(ho.add(n.code),mv())});addEventListener("keyup",n=>{ho.delete(n.code)&&mv()});addEventListener("blur",()=>{ho.clear(),co.clear(),fv(),hu()});addEventListener("keydown",n=>{if(n.code==="Space"&&Ve==="visit"){n.preventDefault();return}n.code==="Space"&&(n.preventDefault(),n.repeat||((Ve==="menu"||Ve==="over")&&Ol&&!Rr?pu():Rr||hf())),n.code.startsWith("Arrow")&&(co.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Il=-1),n.code==="ArrowRight"&&(Il=1),n.code==="Escape"&&(Rr?_v():kl())});addEventListener("keyup",n=>{n.code==="Space"&&uf(),co.delete(n.code)});var Ol=!1;function pu(){Ol&&(zh(),zt.live=!0,zt.vol=Mt.vol/100,zt.zone=!1,Rr=!1,ct.onStep=pv,wt.onStep=(n,e)=>gn.step(e,!1),document.activeElement?.blur(),Bx())}function Zx(n){Di=n,Yn.castShadow=Di,Rl.fine=Di,so(),_x("q").textContent="Qualit\xE0: "+(Di?"alta":"veloce")}var gv=!1,di=null,Hp=0,vv=1,yv=n=>{for(let e of[qa,Xa,ou,Ce,Bl,Pl])e.visible=!n;if(n)for(let e of eu)e.visible=!1};async function mf(){await Rh().catch(()=>{}),qn.relief.value=Di?1:0,qn.ampio.value=matchMedia("(pointer:coarse)").matches&&(Mt.place==="panini"||Mt.place==="mandela")?0:1,Rl.vicino=!0,ka==="palestra"?Ot.gym():(await Ot.load(ka,vn),Ot.place(Er.cfg),ka==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{Ot.spots[t]&&(Ot.spots[t].name=e)})),zh(),zt.live=!0,zt.vol=Mt.vol/100,zt.zone=!1,Ve="visit",Rr=!1,yv(!0);let n=ka!=="palestra";Ot.group.visible=n,Er.walls=!n,Ji.mode=1,Tr=0,Rl.zone=Er.zone=Fe.zone=0,vv=Fe.dof,Fe.dof=0;for(let e of In.feet)e.set(0,-9,-900,.16);In.him.set(0,0,-900,1.78),In.ball.set(0,-9,-900,.1),Fe.him.copy(In.him),Fe.rig=null,Object.assign(Fe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Fe.rings)e.w=0;Fe.keep.w=0,Ot.go(0),Ct.visit(Ot.spots.map(e=>e.name),e=>Ot.go(e)),document.activeElement?.blur()}function xv(){Ve="menu",Rl.vicino=!1,qn.relief.value=0,Fe.kick=1,yv(!1),Ot.group.visible=!1,Er.walls=!0,Ji.mode=Mt.mode,Fe.dof=vv,Fe.rig=oo,zt.live=!1,di=null,Dn=[0,0],ho.clear(),du(),Ct.menu(!1),Wa(1/60)}function ru(n){Ji.update(n);let e=co,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);Ot.yaw+=t*1.7*n,Ot.pitch=Sn(Ot.pitch+i*1.2*n,-1.2,1.25);let r=Ot.update(n,Dn[0],Dn[1],gv);Hp+=r,Hp>.78&&(Hp=0,gn.step(.7,!0)),Ot.eye(Bt.position),Bt.rotation.set(Ot.pitch,Ot.yaw,0)}function kl(){if(Ve==="visit"){xv();return}Ve!=="play"&&Ve!=="dead"||(Rr=!0,hu(),fv(),du(),zt.zone=!1,zt.live=!1,Ct.menu(!0))}function _v(){Rr=!1,zt.live=!0,document.activeElement?.blur(),document.body.className="play"+(Lt.zone?" zone":""),zt.zone=!!Lt.zone}var Ct=Eg({save:Mt,go:pu,resume:_v,pause:kl,onCat:()=>ea(Mt),onVisit:()=>mf(),onPick:async(n,e)=>{n==="mode"?(Mt.mode=e,ea(Mt),Ji.mode=e):n==="place"?(await Ll(e),Mt.place=e,ea(Mt)):(await Qh(e),Mt.ball=e,ea(Mt)),Ol&&(Wa(1/60),n!=="mode"&&Mv(),$i(1/60))},audio:n=>{Mt.vol=n,ea(Mt),zt.vol=n/100},toggles:{q:()=>(Fe.scale=1,no=0,Zx(!Di),"Qualit\xE0: "+(Di?"alta":"veloce")),lens:()=>(Fe.wide=!Fe.wide,so(),"Ottica: "+(Fe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{document.hidden?(Ve==="visit"?(ho.clear(),co.clear(),Dn=[0,0]):kl(),zt.sleep()):Ve==="visit"&&(zt.live=!0)});function Mv(){let n=[];bt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Fe.warm=!0,$i(1/60),$i(1/60),Fe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Wp=performance.now(),El=!1,no=0,$g=0,to=[];function af(n){let e=(n-Wp)/1e3,t=Math.min(.05,e);if(Wp=n,(Ve==="menu"||Ve==="over")&&e<.08&&!El){Wp=n-e*1e3,requestAnimationFrame(af);return}if(Ve==="visit"&&!El)ru(t),$i(t);else if(!El&&!Rr&&!Ct.busy&&oo.length&&(Wa(t),$i(t),Ve==="play"&&e<.25&&no<3&&(to.push(e),to.length>=150&&mt[ht].who==="him"&&mt[ht].act!=="dig"))){to.sort((r,a)=>r-a);let i=to[to.length>>1];to.length=0,no&&Math.abs(i-$g)<.0012?(no=9,Fe.scale=1,so()):i>.025&&no<2&&(no++,$g=i,Fe.scale*=.86,so())}requestAnimationFrame(af)}var Kx=async()=>{await Qh(Mt.ball).catch(()=>(Mt.ball="v200w",Qh())),Mt.place!=="palestra"&&await Ll(Mt.place).catch(()=>(Mt.place="palestra",Ll("palestra"))),Ji.mode=Mt.mode},qp=0,Xp=n=>n.then(e=>(qp++,window.avvio?.(.42+qp*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][qp]),e));window.avvio?.(.42);Promise.all([Xp(Ex()),Xp(wx()),Xp(Kx())]).then(async()=>{if(window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),Ol=!0,Wa(1/60),Mv(),Ct.ready(),requestAnimationFrame(af),location.hash.startsWith("#misura")){let n=Mt.place;El=!0,Cg({gl:vn.getContext(),relief:e=>{qn.relief.value=e},async play(e){await Rh(),await Ll(e),Mt.place=e,pu();for(let t=0;t<30;t++)Wa(1/60);for(let t=0;t<4;t++)$i(1/60)},playStep(){Wa(1/900),$i(1/60)},stop(){Ve!=="menu"&&kl()},async visit(e){await mf(),Ot.go(2);for(let t=0;t<4;t++)ru(1/60),$i(1/60)},visitStep(){Ot.yaw+=.012,ru(1/60),$i(1/60)},leave(){xv(),Mt.place=n}},vl.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Ct.fail("Errore di caricamento")});vn.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(ea(Mt),location.reload()):(kl(),Ct.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={visit:Ot,micU:qn,loadMicro:Rh,gl:()=>vn.getContext(),enter:mf,stroll:(n,e=0,t=0)=>{Dn=[e,t],ru(n)},audio:zt,pickBall:Qh,lastNet:()=>nv,place:Ll,mode:n=>{Mt.mode=n},dbg:()=>({off:[+(-ct.hip.x+ri).toFixed(2),+(ct.hip.z-ii).toFixed(2)],hoff:[+(wt.hip.x-Vn).toFixed(2),+(wt.hip.z-kn).toFixed(2)],jm:On,jh:na,netAct:pi,killAt:Ki,kills:Lt.kills,balls:Lt.balls,cov:iv(),from:un.toArray(),to:nn.toArray(),on:cu()}),room:()=>[zt.room,zt.state],run:()=>Lt,ui:()=>Ct,save:()=>Mt,shots:()=>[ji,Zi,Dl],setHis:(n,e=1)=>{Zi=n,Dl=e},ball:()=>Ce.position.toArray(),zone:()=>Tr,over:()=>Ve==="over",look:(n,e,t)=>{let i=wt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Zr[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),f=d*d*(3-2*d);c.p.lerpVectors(u,Xe(h.x,0,h.z),f),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*f}}let r=i.predict(n,0,0,Qt),a=r.clone().add(Xe(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Ce.position.copy(a),Ce.position.z-=jn,Jg(),i.pose(sl(n,e,new Float64Array(29)),1,a,null,0);let s=Bt.position.clone(),o=Bt.fov;Fe.wide=!1,Bt.fov=34,Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),t?Bt.position.set(4.2,1.15,-jn+.2):Bt.position.set(0,1.25,-jn+4.4),Bt.lookAt(0,1.1,-jn+.15),ou.visible=Xa.visible=!1,vn.render(bt,Bt)},start:()=>pu(),hit:df,press:hf,letGo:uf,charge:()=>[Ha,sa],step:n=>Wa(n),cam:()=>[Bt,Fe],gap:()=>{let n=al(vt.act,ct.side.L.arm,ct.side.R.arm,Qt),e=ni(Ce.position.clone());return n.distanceTo(e)*100},pend:()=>Gn,my:()=>vt,arms:()=>(Bt.updateMatrixWorld(),Fe.arms(1/60),oo),draw:n=>$i(n),manual:n=>El=n,rig:()=>wt,self:()=>ct,CLIPS:Zr,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[wt,ct])e.root.updateWorldMatrix(!0,!0);return{st:Ve,step:ht,kL:wt.side.L.foot.k,kR:wt.side.R.foot.k,sL:ct.side.L.foot.k,sR:ct.side.R.foot.k,fk:["L","R"].map(e=>n(wt,e)),sk:["L","R"].map(e=>n(ct,e)),w:wt.side.R.arm.wrist.toArray(),hip:wt.P[0].toArray(),mhip:ct.P[0].toArray(),mw:ct.side.R.arm.wrist.toArray(),eye:Li.toArray(),cam:Bt.position.toArray().concat(Bt.rotation.toArray().slice(0,3)),b:Ce.position.toArray(),kmh:Cr,hs:ei}},info:()=>({hold:rn,state:Ve,step:ht,left:st-_t,streak:lo,score:sf,ready:Ol,kmh:Cr,tris:vn.info.render.triangles,calls:vn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
